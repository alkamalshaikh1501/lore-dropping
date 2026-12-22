"""Painted 2D stage shared by the settlement, centuries and flood."""
import base64
import io
import json
import math
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

from painted import PaintedWorld, W, H, B, TAU, SEEDS, blend, ease, poly

ROOT=Path(__file__).resolve().parent
PAINT=(243,213,154)

# These are distances measured on the same dry terraces in both painted states.
BUILDINGS=[
    (.325,.438,.411,.500,.05),(.409,.399,.477,.485,.15),
    (.534,.333,.637,.453,.22),(.630,.305,.731,.425,.34),
    (.729,.267,.847,.385,.47),(.833,.302,.944,.414,.57),
    (.643,.446,.764,.601,.37),(.754,.414,.889,.612,.52),
    (.873,.392,1,.690,.65)]
FARM=[
    (.222,.499,.331,.562,.024),(.334,.513,.438,.591,.11),
    (.439,.489,.535,.605,.18),(.525,.505,.649,.615,.30)]
PATHS=[
    (.745,.686,.886,.708,114),(.833,.754,.945,.804,133),
    (.569,.622,.649,.640,77),(.402,.575,.478,.582,64),
    (.497,.593,.585,.606,73),(.654,.665,.728,.680,93),
    (.899,.819,.963,.857,143)]

class Valley(PaintedWorld):
    def __init__(self,archive,layout,waterclass):
        super().__init__(archive,layout,waterclass)
        encoded=json.loads((ROOT/'silhouettes.json').read_text())
        self.figures={name:Image.open(io.BytesIO(base64.b64decode(body))).convert('RGBA')
                      for name,body in encoded.items()}
        conf=json.loads(Path(layout).read_text())
        self.leafmask=poly(conf['foliage'],7)
        self.start_stage=self._stage()
        self.land_stage=self._ground()
        self.storm_shore=self._shore()
        self.wave=waterclass(424,238,87)
        self.stones=self._stone_paint()
        self.ground_texture=self.assets['valley'].crop((977,510,1204,615))
        self.cloud_width=1490
        self.storm_cloud=self.assets['clouds'].resize((self.cloud_width,318),Image.Resampling.LANCZOS)
        self.rain_mask=np.asarray(self.leafmask.resize((W,H)),dtype=np.uint8)
        self.sky_y=218
        ridge=np.interp(np.linspace(0,1,W),[0,.1,.23,.35,.47,.59,.70,.80,.88,1],
                         [.25,.237,.215,.232,.191,.167,.203,.181,.211,.165])
        yy=np.arange(self.sky_y,dtype='f4')[:,None]/H
        gate=np.uint8(np.clip((yy-ridge+.006)/.025,0,1)*255)
        self.sky_mask=Image.fromarray(np.maximum(gate,self.rain_mask[:self.sky_y]*.55).astype('uint8'))
    def _ground(self):
        # Equalize the land and water so only the authored settlement region changes.
        mask=Image.new('L',(W,H))
        for patch in self.plots:
            mask=Image.fromarray(np.maximum(np.asarray(mask),np.asarray(patch)))
        start=self.assets['valley'].copy()
        start.paste(self.assets['early'],(0,0),mask)
        return start
    def _stage(self):
        layers=[]
        land=self.assets['valley']
        for n,(a,b,c,d,cue) in enumerate(FARM+BUILDINGS):
            xy=(int(a*W),int(b*H),int(c*W),int(d*H))
            grass=FARM.__len__()>n
            w,h=xy[2]-xy[0],xy[3]-xy[1]
            rows,cols=np.indices((h,w),dtype='f4')
            # The planting strips spread sideways. Masonry is revealed in courses
            # from the base of each painted building up toward its roof.
            edge=((cols/max(1,w))*.8+.2*(rows/max(1,h))) if grass else (1-rows/max(1,h))
            if grass:edge+=.09*np.cos(rows/4.9+cols*.012)
            else:edge+=.038*np.sin(cols*.1+n)+.022*np.floor(rows/14)
            boxmask=np.minimum(np.minimum((cols+1)/8,(w-cols)/8),np.minimum((rows+1)/8,(h-rows)/8))
            boxmask=np.clip(boxmask,0,1)
            layers.append((xy,land.crop(xy),edge,boxmask,cue,grass))
        return layers
    def show_districts(self,im,age):
        for box,layer,edge,mask,cue,grass in self.start_stage:
            t=ease((age-cue)/(.34 if grass else .28))
            if t<.005:continue
            alpha=np.uint8(255*mask*np.clip((t-edge+.035)/.076,0,1))
            if t>.997:alpha=np.uint8(mask*255)
            im.paste(layer,(box[0],box[1]),Image.fromarray(alpha))
    def _stone_paint(self):
        # Stone markers are illustrated objects, distinct from any prophet outline.
        return [(.731,.634,48),(.754,.626,57),(.775,.631,67),(.798,.631,52)]
    @lru_cache(maxsize=120)
    def figure_pose(self,name,h,bob,flip):
        p=self.figures[name]
        if flip:p=ImageOps.mirror(p)
        p=p.resize((round(h*p.width/p.height),h),Image.Resampling.LANCZOS)
        src=Image.new('RGBA',(p.width+16,p.height+12));src.alpha_composite(p,(8,3))
        return src.rotate(bob*.18,B,center=(src.width/2,src.height-7))
    def figure(self,im,name,x,y,h,t,flip=False,veil=1.):
        if veil<=.015:return
        p=self.figure_pose(name,h,round(4*math.sin(t*2.76)),flip)
        if veil<.999:
            p=p.copy();p.putalpha(p.getchannel('A').point([round(i*veil) for i in range(256)]))
        if veil>.25:
            d=ImageDraw.Draw(im,'RGBA')
            r=h*.141
            d.ellipse((x-r,y-3,x+r,y+7),fill=(86,59,35,62))
        blend(im,p,(x-p.width*.50,y-p.height+7))
    def intro_idris(self,im,t):
        # This graphic stage lives behind the existing name reveal and ends before the verse.
        a=ease((t-2.98)/.43)
        self.figure(im,'idris',881,528,172,t,False,a)
        return im
    def cloth(self,im,t,age):
        if age<.30:return
        d=ImageDraw.Draw(im,'RGBA')
        for j in range(14):
            u=j/14;v=(j+1)/14
            x0=839+u*126;x1=839+v*126
            y0=348-13*u;y1=348-13*v
            flutter=lambda a: math.sin(t*8.6-a*6.7)*3.2+math.sin(t*4.9-a*2.3)*2.2
            lower=lambda a:12+11*math.sin(a*math.pi)+flutter(a)
            green=98+12*((j%3)==0)
            d.polygon([(x0,y0),(x1,y1),(x1+2,y1+lower(v)),(x0+2,y0+lower(u))],
                      fill=(192+17*(j%2),green,48,177))
            d.line((x0+1,y0+3,x0+1,y0+lower(u)-2),fill=(242,166,89,95),width=1)
    def tools(self,d,t,phase):
        # The construction beats have readable task motion at both ends of the path.
        if phase=='build':
            for x,y,i in ((829,445,0),(1024,466,1)):
                reach=math.sin(t*8.7+i*2.8)
                d.line((x-30,y+12,x+28,y+10),fill=(98,65,40,138),width=3)
                d.line((x-26,y+12,x-19,y+42),fill=(93,64,37,166),width=2)
                d.line((x+25,y+11,x+22,y+42),fill=(93,64,37,166),width=2)
                d.line((x+1,y-17-7*reach,x+13,y+2),fill=(108,63,38,157),width=2)
                if reach<-.56:
                    for j in range(5):
                        xx=x+(j-2)*6; yy=y+3+math.sin(t*14+j)*4
                        d.ellipse((xx,yy,xx+2,yy+2),fill=(249,203,133,172))
    def farmers(self,im,t,age):
        if age<.08:return
        for i,(x,y,g,b,h) in enumerate(PATHS[:2+round(5*min(1,age))]):
            # Move in short grounded take-length paths, away from the wet area.
            u=(t*.080+i*.084)%1
            if u<.07 or u>.94:continue
            self.human(im,(x+(g-x)*u)*W,(y+(b-y)*u)*H,h,t,i,True,False,flip=g<x)
    def villagers(self,im,t,phase):
        if phase=='memorial':
            d=ImageDraw.Draw(im,'RGBA')
            veil=ease((t-22.26)/.29)
            for i,(x,y,h) in enumerate(self.stones):
                px,py=x*W,y*H
                d.polygon([(px-14,py),(px-13,py-h*.74),(px-5,py-h),(px+6,py-h*.91),(px+15,py-h*.48),(px+15,py)],
                          fill=(142,118,84,round(231*veil)))
                d.line((px-12,py-2,px-10,py-h*.70,px-5,py-h+1),fill=(225,196,139,round(191*veil)),width=2)
            for i,x in enumerate((.687,.818,.851)):
                self.human(im,x*W,(.689-i*.011)*H,95+i*6,t,i,False,True,i>0)
        if phase=='call':
            a=ease((t-23.98)/.61)
            self.figure(im,'nuh',.832*W,.713*H,132,t,False,a)
            for i,x in enumerate((.701,.736,.767)):
                self.human(im,x*W,(.696+i*.009)*H,87+i*9,t,i,False,True,False)
        if phase=='few':
            p=ease((t-31.5)/2.9)
            self.figure(im,'nuh',.840*W,.713*H,133,t)
            self.human(im,(.684+.063*p)*W,.716*H,114,t,1,True,False)
            self.human(im,(.909-.111*p)*W,.752*H,127,t,0,True,False,True)
            self.human(im,.783*W,.742*H,128,t,2,False,True)
    def epoch_grade(self,im,t):
        q=ease((t-24.86)/6.64)
        # Three seasonal lighting states across the time count. The geometry and
        # landmarks are uninterrupted while the light and crop tones change.
        keys=[(0.,(238,183,106),.10),(.28,(116,166,145),.09),
              (.56,(212,147,79),.29),(.76,(160,192,225),.22),(1.,(243,187,103),.10)]
        for j in range(len(keys)-1):
            p,c,s=keys[j];n,d,z=keys[j+1]
            if p<=q<=n:
                k=ease((q-p)/(n-p))
                col=tuple(round(x+(y-x)*k) for x,y in zip(c,d))
                return Image.blend(im,Image.new('RGB',(W,H),col),s+(z-s)*k)
        return im
    def stage(self,t,age,phase):
        im=self.land_stage.copy()
        self.show_districts(im,age)
        if phase=='epochs':im=self.epoch_grade(im,t)
        self.brushwater(im,t)
        self.cloth(im,t,age)
        self.air(im,t)
        if phase=='adam':
            self.figure(im,'adam',.801*W,.753*H,143,t,False,ease((t-10.40)/.58))
        elif phase in ('build','epochs'):
            self.farmers(im,t,age)
            self.tools(ImageDraw.Draw(im,'RGBA'),t,phase)
        elif phase in ('call','few','memorial'):
            self.villagers(im,t,phase)
        self.plants(im,t)
        return im
    def household(self,t):
        im=self.village(t,'house')
        # The household remains in the painted river-valley, with the white
        # outline outside the pair of ordinary people at the doorway.
        self.figure(im,'nuh',.518*W,.914*H,179,t,True,ease((t-34.36)/.42))
        return im
    def _shore(self):
        w,h=424,151
        mask=np.asarray(self.water.resize((w,238),Image.Resampling.BILINEAR))[87:238,:]
        X,Y=np.meshgrid(np.linspace(0,1,w,dtype='f4'),np.linspace(87/238,1,h,dtype='f4'))
        start=np.array([((np.flatnonzero(row>80)[-1]/(w-1)) if np.any(row>80) else .22) for row in mask],dtype='f4')
        shore=np.interp(Y[:,0],[.36,.47,.53,.60,.68,.77,.88,1],[.26,.44,.63,.80,.95,1.06,1.1,1.2]).astype('f4')
        return X,Y,start[:,None],shore[:,None],mask/255.
    def storm_same_valley(self,t):
        local=t-39.10
        wet=ease(local/1.83)
        im=self.stage(t,1.09,'water')
        # All foreground houses, terraces, trees and mountains stay registered
        # to the dry frame. Only light, sky and the shore waterline advance.
        im=Image.blend(im,Image.new('RGB',(W,H),(22,42,70)),.69*ease(local/.64))
        left=25+int(24*local)
        sky=self.storm_cloud.crop((left,36,1280+left,36+self.sky_y))
        sky=Image.blend(sky,Image.new('RGB',sky.size,(21,29,48)),.26)
        matte=self.sky_mask.point([round((255-i)*ease(local/.68)) for i in range(256)])
        im.paste(sky,(0,0),matte)
        X,Y,start,shore,original=self.storm_shore
        crest_noise=(.009+.010*wet)*np.sin(Y*44-local*7.8)+.010*np.sin(Y*106-local*13.+X*16)
        advance=start+(shore-start)*(.094+.906*wet)+crest_noise
        rise=np.clip((advance-X)*80,0,1)
        valid=np.clip((Y-(.43+.044*(1-wet)))*80,0,1)*np.clip((X-.126)*50,0,1)
        wetmask=np.maximum(original*.86,rise*valid)*min(1.,.22+local*2.13)
        rgb,_,foam=self.wave.render(3.69+local*1.34,.02)
        rgb=Image.fromarray(rgb).resize((W,H-263),Image.Resampling.BILINEAR)
        alpha=Image.fromarray(np.uint8(wetmask*255)).resize((W,H-263),Image.Resampling.BILINEAR)
        im.paste(rgb,(0,263),alpha)
        curve=np.clip((1-np.abs(advance-X)*186)*valid,0,1)*wet
        shimmer=(.3+.7*np.maximum(0,np.sin(Y*123-local*7+X*71)))**2
        lines=Image.fromarray(np.uint8(147*curve*shimmer)).resize((W,H-263),Image.Resampling.BILINEAR)
        im.paste((181,210,206),(0,263,W,H),lines)
        d=ImageDraw.Draw(im,'RGBA')
        flash=math.exp(-((local-.93)/.058)**2)+.56*math.exp(-((local-1.02)/.062)**2)
        if flash>.08:
            p=[(.763,.0),(.734,.105),(.756,.153),(.699,.252),(.721,.271),(.678,.413)]
            d.line([(x*W,y*H) for x,y in p],fill=(235,240,241,int(213*flash)),width=2)
        for i,(a,b,c,r,v,z,k) in enumerate(SEEDS):
            speed=549+417*c;g=277+b*469
            fall=(g+116)/speed;clock=local+r*11
            cycle=fall+.13+.22*v; age=clock%cycle
            origin=(a*W+math.floor(clock/cycle)*(69+i%151))%(W+140)-42
            x=origin+age*152;y=-116+speed*age
            if age<fall and y>0:
                l=9+24*z
                d.line((x,y,x-.32*l,y-l),fill=(201,223,229,int((37+61*k)*ease(local/.37))),width=1)
            elif i%6==0 and 0<age-fall<.24 and 0<x<W:
                q=age-fall;x=origin+152*fall;rr=1.7+34*q
                atx,aty=int(x*423/W),int((g-263)*150/(H-263))
                if 0<=atx<424 and 0<=aty<151 and wetmask[aty,atx]>.45:
                    d.arc((x-rr,g-.29*rr,x+rr,g+.29*rr),0,342,fill=(195,229,220,int(127*(1-q/.24))))
        self.plants(im,t,True)
        return im
