"""Render an illustrated landscape whose storm evolves with a locked camera."""
import argparse
from pathlib import Path
import math
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

from audio import sound
from water import FLASH_TIME, SURGE_TIME, FloodWater, noise, smooth

W,H,FPS,SECONDS=1280,720,30,10
RESAMPLE=Image.Resampling.BILINEAR
ASSETS=Path(__file__).parent/"assets"

def load(name):
    return Image.open(ASSETS/name)

def mask(values):
    return Image.fromarray(np.uint8(np.clip(values,0,1)*255))

class Storm:
    def __init__(self):
        self.terrain=ImageOps.fit(load("terrain.jpg").convert("RGB"),(W,H),Image.Resampling.LANCZOS)
        self.cloud=load("clouds.jpg").convert("RGB").resize((W+205,364),Image.Resampling.LANCZOS)
        x,y=np.meshgrid(np.arange(W)/W,np.arange(286)/H)
        self.sky_grid=(x.astype(np.float32),y.astype(np.float32))
        # Trace the original mountain skyline. The storm has its own texture
        # layers and extends behind this fixed opaque land silhouette.
        self.ridge=np.interp(x[0],
          [0,.034,.08,.13,.19,.24,.29,.34,.39,.43,.49,.54,.58,.63,.68,.72,.76,.82,.87,.91,.95,1],
          [.269,.277,.287,.302,.31,.31,.30,.285,.264,.263,.292,.265,.24,.21,.234,.20,.20,.222,.217,.218,.20,.169])
        self.terrain_key=mask(smooth(-.012,.016,y-self.ridge[None,:]))
        self.water=FloodWater(W,H,220)
        self.bank=self.make_bank()
        self.plants=self.make_plants()
        rng=np.random.default_rng(178)
        self.rain=rng.uniform(size=(6,1900)).astype(np.float32)
        self.spray=rng.uniform(size=(5,245)).astype(np.float32)

    def make_bank(self):
        # Fix the solid rock silhouette while the foreground plants are articulated.
        crop=self.terrain.crop((0,567,566,H))
        alpha=Image.new("L",crop.size)
        d=ImageDraw.Draw(alpha)
        d.polygon([(0,44),(39,20),(76,21),(97,45),(137,62),(178,80),
                   (207,94),(229,78),(273,84),(306,98),(340,109),(385,163),(0,163)],fill=255)
        crop.putalpha(alpha.filter(ImageFilter.GaussianBlur(.8)))
        return crop

    def make_plants(self):
        atlas=load("reeds.png").convert("RGBA")
        clips=[(0,0,754,820),(756,55,1430,820),(1432,110,1920,820)]
        clumps=[]
        for box in clips:
            sprite=atlas.crop(box)
            clumps.append(sprite.crop(sprite.getbbox()))
        # Coordinates are roots in camera space. Every plant has its own response.
        specs=[(2,345,666,80,.9,False),(2,382,710,112,2.8,True),
               (1,198,710,155,3.2,False),(0,56,678,295,.2,False),
               (0,15,745,319,3.3,False),(1,276,747,223,1.6,False),
               (2,522,749,128,4.4,False),(1,670,783,163,2.5,True)]
        plants=[]
        for kind,x,y,height,phase,mirror in specs:
            sprite=clumps[kind]
            if mirror:
                sprite=ImageOps.mirror(sprite)
            sprite=sprite.resize((round(height*sprite.width/sprite.height),height),Image.Resampling.LANCZOS)
            padded=Image.new("RGBA",(sprite.width+76,height+4))
            padded.paste(sprite,(26,0))
            plants.append((padded,x-26,y-height,phase,mirror))
        return plants

    def sky(self,t,flash):
        x,y=self.sky_grid
        base=self.cloud.transform((W,286),Image.Transform.EXTENT,(55+t*2.8,16,55+t*2.8+W,315),RESAMPLE)
        front=self.cloud.transform((W,286),Image.Transform.EXTENT,(105-t*5.4,3+t*.8,105-t*5.4+W,280+t*.8),RESAMPLE)
        density=noise(4.7*x+t*.095,13*y-t*.23)
        edge=smooth(.29,.72,density)*(1-smooth(.16,.40,y))
        rgb=np.asarray(Image.composite(front,base,mask(edge*.83))).astype(np.float32)
        beam=np.exp(-((x-.82+t*.003)/.22)**2)*smooth(.12,.38,y)
        rgb+=beam[...,None]*np.array([19,15,7])+flash*np.array([54,72,91])
        return Image.fromarray(np.uint8(np.clip(rgb,0,255)))

    def wind_plants(self,im,t):
        for sprite,x,y,phase,mirror in self.plants:
            w,h=sprite.size
            gust=.55+.25*math.sin(t*2.6+phase)+.20*math.sin(t*4.8+phase*.67)
            gust+=.48*math.exp(-((t-SURGE_TIME)/1.28)**2)
            direction=-.7 if mirror else 1
            def displacement(yy):
                rel=(1-yy/h)
                return direction*(12+36*gust)*(h/300)*rel**1.85+3.7*math.sin(t*10+rel*6+phase)*rel**2
            mesh=[]
            for lo in range(0,h,9):
                hi=min(lo+9,h)
                a,b=displacement(lo),displacement(hi)
                mesh.append(((0,lo,w,hi),(-a,lo,-b,hi,w-b,hi,w-a,lo)))
            pose=sprite.transform(sprite.size,Image.Transform.MESH,mesh,RESAMPLE)
            im.paste(pose,(x,y),pose)

    def rainfall(self,im,t,close):
        a,b,c,d,e,f=self.rain
        draw=ImageDraw.Draw(im,"RGBA")
        for i in range(1170 if close else 1900,1900 if close else 1170):
            depth=.67+.74*b[i] if close else .27+.39*b[i]
            brightness=(20+58*e[i])*depth
            fall=(560+390*c[i])*depth
            impact_y=302+430*d[i]
            duration=(impact_y+110)/fall
            cycle=duration+.10+f[i]*.42
            clock=t+a[i]*17
            age=clock%cycle
            index=math.floor(clock/cycle)
            root=(b[i]*W+index*(19+i%103))%(W+185)-70
            xx=root+age*(119*depth+8*math.sin(t*2.7))
            yy=-110+age*fall
            if age<duration and yy>=0:
                length=depth*(8+e[i]*25)
                draw.line((xx,yy,xx-0.30*length,yy-length),
                          fill=(174,202,216,int(brightness)),width=1 if depth<1.25 else 2)
            elif not close and 0<age-duration<.21 and impact_y>363 and i%5==0:
                at=age-duration
                px=root+duration*(119*depth+8*math.sin(t*2.7))
                radius=1+at*(12+23*depth)
                level=int((1-at/.21)*85)
                draw.arc((px-radius,impact_y-radius*.23,px+radius,impact_y+radius*.23),
                         3,345,fill=(191,218,213,level))
                draw.line((px,impact_y,px-1,impact_y-3*(1-at/.21)),fill=(199,219,213,level))

    def mist_and_spray(self,im,t,crests):
        layer=Image.new("RGBA",(W,H))
        d=ImageDraw.Draw(layer)
        surge=math.exp(-((t-SURGE_TIME)/1.2)**2)
        # Sprites emerge at the same crests used by the water shader. Their
        # velocity and gravity are separate from the advancing surface.
        for i,(x,y,rate,size,phase) in enumerate(self.spray.T):
            px=int(x*(W-1))
            base=int(110+y*(crests.shape[0]-111))
            if crests[base,px]<.19:
                continue
            life=.28+size*.30
            age=(t+phase*5)%(.5+rate*.28)
            if age>life:
                continue
            strength=.56+.65*surge
            xx=px+age*(22+119*rate)
            yy=self.water.rows.start+base-(42+147*size)*age*strength+213*age*age
            radius=.55+1.55*size
            opacity=int((1-age/life)*160*strength)
            d.ellipse((xx-radius,yy-radius,xx+radius,yy+radius),fill=(224,234,218,opacity))
        for i in range(10):
            x=(i*171+t*(23+i%5))%(W+310)-205
            y=260+i%4*27+11*math.sin(t*.9+i)
            d.ellipse((x,y,x+136+i*9,y+13+i%4*9),fill=(174,209,209,16+i%4))
        im.paste(layer,(0,0),layer.filter(ImageFilter.GaussianBlur(.65)).getchannel("A"))

    def frame(self,t):
        flash=.32*math.exp(-((t-FLASH_TIME)/.19)**2)+.13*math.exp(-((t-FLASH_TIME-.25)/.21)**2)
        im=self.terrain.copy()
        sky=Image.composite(im.crop((0,0,W,286)),self.sky(t,flash),self.terrain_key)
        im.paste(sky,(0,0))
        surface,alpha,crests=self.water.render(t,flash)
        im.paste(Image.fromarray(surface),(0,self.water.rows.start),Image.fromarray(alpha))
        self.mist_and_spray(im,t,crests)
        self.rainfall(im,t,False)
        im.paste(self.bank,(0,567),self.bank)
        self.wind_plants(im,t)
        self.rainfall(im,t,True)
        return im

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("output",type=Path)
    cli.add_argument("--frames",type=int,default=FPS*SECONDS)
    cli.add_argument("--preview",action="store_true")
    args=cli.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    storm=Storm()
    if args.preview:
        contact=Image.new("RGB",(1280,720))
        for i,t in enumerate((1.20,3.75,5.65,8.90)):
            frame=storm.frame(t)
            contact.paste(frame.resize((640,360),RESAMPLE),(i%2*640,i//2*360))
        contact.save(args.output/"flood-preview.jpg",quality=94)
        return
    audio=args.output/"storm.wav"
    sound(audio,args.frames/FPS)
    video=args.output/"Lore-Dropping-Flood-Animation.mp4"
    cmd=["ffmpeg","-nostdin","-v","warning","-y","-f","rawvideo","-pixel_format","rgb24","-video_size",f"{W}x{H}",
         "-framerate",str(FPS),"-i","pipe:0","-i",str(audio),"-map","0:v","-map","1:a","-c:v","libx264",
         "-c:a","aac","-b:a","192k","-threads","2","-preset","veryfast","-crf","17","-pix_fmt","yuv420p",
         "-movflags","+faststart",str(video)]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
        for i in range(args.frames):
            proc.stdin.write(storm.frame(i/FPS).tobytes())
            if i%60==0:
                print(f"Rendered frame {i+1}/{args.frames}",flush=True)
        proc.stdin.close()
        if proc.wait():
            sys.exit("FFmpeg export failed")
if __name__=="__main__":
    main()
