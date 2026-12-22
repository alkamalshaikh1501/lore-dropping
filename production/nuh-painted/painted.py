"""Layered painted 2D compositing. The canvas and scenery camera stay fixed."""
import io,json,math,zipfile
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageOps

W,H=1280,720
B=Image.Resampling.BICUBIC
RNG=np.random.default_rng(9019)
SEEDS=RNG.uniform(size=(600,7))
TAU=2*math.pi
def ease(x):
    v=max(0.,min(1.,x));return v*v*(3-2*v)
def poly(points,blur=2):
    im=Image.new('L',(W,H));ImageDraw.Draw(im).polygon([(x*W,y*H) for x,y in points],fill=255)
    return im.filter(ImageFilter.GaussianBlur(blur))
def crop(im,box):
    p=im.crop(box)
    return p.crop(p.getbbox()) if p.mode=='RGBA' else p
def pace(s):
    q=s%1
    if q<.56:return .5-q/.56
    return -.5+ease((q-.56)/.44)
def clip(x,lo,hi):return max(lo,min(hi,x))
def blend(im,p,xy):
    im.paste(p,(int(xy[0]),int(xy[1])),p)

class Rig:
    """Painted costume parts on a planar shoulder, elbow, hip and ankle rig."""
    def __init__(self,art):
        canvas=art.resize((210,400),Image.Resampling.LANCZOS)
        self.canvas=canvas
        self.parts={}
        shapes={
            'head':[(34,0),(192,0),(194,77),(113,111),(42,99)],
            'torso':[(18,79),(146,69),(175,130),(194,255),(173,319),(124,335),(43,333),(14,373),(4,343)],
            'arm':[(82,110),(132,107),(153,162),(133,210),(89,194),(76,153)],
            'forearm':[(91,170),(144,176),(153,257),(130,284),(105,264),(90,219)],
            'backleg':[(20,312),(106,305),(129,375),(105,399),(11,400)],
            'frontleg':[(94,305),(183,302),(209,378),(208,399),(101,400),(84,364)],
        }
        for name,shape in shapes.items():
            mask=Image.new('L',canvas.size)
            ImageDraw.Draw(mask).polygon(shape,fill=255)
            matte=np.minimum(np.asarray(mask),np.asarray(canvas.getchannel('A')))
            p=canvas.copy()
            p.putalpha(Image.fromarray(matte).filter(ImageFilter.GaussianBlur(.8)))
            self.parts[name]=p
    @lru_cache(maxsize=650)
    def pose(self,phase,walk,gesture,flip):
        # Transform individual painted parts around anatomical anchors.
        t=phase/24.;theta=t*TAU
        dst=Image.new('RGBA',(282,436))
        def add(part,angle,centre,off=(0,0)):
            p=self.parts[part].rotate(angle,B,center=centre)
            dst.alpha_composite(p,(34+int(off[0]),15+int(off[1])))
        if walk:
            swing=17*math.sin(theta);offset=6*math.sin(theta*2)
            for k,name in enumerate(('backleg','frontleg')):
                q=(t+.5*k)%1
                lift=(math.sin(math.pi*(q-.56)/.44)*16 if q>.56 else 0.)
                add(name,swing*(-1 if k else 1),(110,315),(24*pace(q),-lift))
            add('torso',2.1*math.sin(theta),(109,314),(0,offset))
            add('arm',-swing*.63,(104,130),(0,offset))
            add('forearm',-swing*.72-4,(111,183),(0,offset-1))
            add('head',1.8*math.sin(theta+.56),(106,91),(1,offset))
        else:
            add('backleg',0,(111,315));add('frontleg',0,(111,315))
            add('torso',1.55*math.sin(theta),(103,315))
            lift=(37*max(0,math.sin(theta+.37)) if gesture else 2*math.sin(theta))
            add('arm',lift*.53,(105,123))
            add('forearm',lift*1.0,(110,189),(3+4*math.sin(theta),-lift*.32))
            add('head',3.8*math.sin(theta-.35),(102,94))
        if flip:dst=ImageOps.mirror(dst)
        return dst

class PaintedWorld:
    def __init__(self,archive,layout,waterclass):
        cfg=json.loads(Path(layout).read_text())
        self.assets={}
        with zipfile.ZipFile(archive) as z:
            def read(prefix,alpha=False):
                key=next(k for k in z.namelist() if Path(k).name.startswith('exec-'+prefix))
                return Image.open(io.BytesIO(z.read(key))).convert('RGBA' if alpha else 'RGB')
            for name,prefix in {
                'valley':'079b5532','early':'967608b2','lane':'a4c59abb',
                'house':'43dc2dd8','flood':'ec60fa7b',
                'clouds':'c6ac084d'}.items():
                self.assets[name]=ImageOps.fit(read(prefix),(W,H),Image.Resampling.LANCZOS)
            triptych=read('636177f9')
            cut=triptych.crop((0,round(triptych.height*2/3)+4,triptych.width,triptych.height-4))
            self.assets['courtyard']=ImageOps.fit(cut,(W,H),Image.Resampling.LANCZOS)
            body=read('09cdf04c',True)
            reeds=read('06d5f1f2',True)
        # Framed scenery is a fixed matte. Every acting member is isolated.
        self.rigs=[Rig(crop(body,q)) for q in ((790,490,1140,1024),(1140,490,1536,1024))]
        self.rope_actor=self.rigs[0]
        self.reeds=[crop(reeds,q) for q in ((0,0,754,819),(756,39,1430,819),(1432,95,1920,819))]
        self.roots=((0,715,203,0,0.1),(139,742,196,1,.53),(315,748,94,2,1.2),(846,778,137,1,2.4))
        self.water=poly(cfg['water'],3)
        self.wm=np.asarray(self.water.resize((384,216),Image.Resampling.BILINEAR),dtype=np.float32)/255
        self.uvx,self.uvy=np.meshgrid(np.linspace(0,1,384,dtype='f4'),np.linspace(0,1,216,dtype='f4'))
        self.plots=[poly(p,3) for p in cfg['growth']]
        self.terrace=[(p,np.array(p.resize((512,288),Image.Resampling.BILINEAR),dtype='f4')/255) for p in self.plots]
        fades=[(p,(p.getbbox()[1],p.getbbox()[3])) for p in self.plots]
        self.plot_phases=fades
        self.flood=waterclass(416,234,71)
        self.matters=self.assets['clouds'].resize((1430,286))
        yy=np.arange(246)[:,None]/H
        ridge=np.interp(np.linspace(0,1,W),np.linspace(0,1,12),[.29,.33,.31,.32,.272,.232,.203,.205,.205,.231,.216,.167])
        self.sky_hold=Image.fromarray(np.uint8(255*np.clip((yy-ridge+.01)/.028,0,1)))
        self.rock=self.assets['flood'].crop((0,584,333,720))
        rock=Image.new('L',self.rock.size)
        ImageDraw.Draw(rock).polygon([(0,54),(43,30),(91,36),(139,57),(181,92),(211,107),(258,136),(0,136)],fill=255)
        self.rock.putalpha(rock)

        self.spray=self.fog_masks()
        self.house_arm=self.isolate_house_arm()
        self.awning=Image.new('RGBA',(182,65))
        d=ImageDraw.Draw(self.awning)
        d.polygon([(3,18),(134,6),(176,25),(39,54)],fill=(149,53,24,205))
        for x in range(3,163,9):
            d.line((x,18-x*.075,x+37,52-x*.13),fill=(199,112,53,139),width=3)
    def isolate_house_arm(self):
        # Separate one painted gesture and keep the doorway positions grounded.
        contour=[(.605,.345),(.634,.332),(.658,.359),(.669,.401),(.702,.395),
                 (.735,.356),(.746,.373),(.728,.422),(.694,.458),(.670,.466),
                 (.640,.442),(.615,.406)]
        mask=poly(contour,1.0)
        sprite=self.assets['house'].convert('RGBA');sprite.putalpha(mask)
        return sprite
    def fog_masks(self):
        emit=[]
        for width,height in [(184,20),(218,34),(124,23),(254,32)]:
            sx,sy=np.meshgrid(np.linspace(-1,1,width),np.linspace(-1,1,height))
            intensity=np.exp(-(3.7*sx*sx+5.1*sy*sy))*28
            emit.append(Image.fromarray(np.uint8(intensity)).filter(ImageFilter.GaussianBlur(2)))
        return emit
    @lru_cache(maxsize=160)
    def tree_pose(self,k,height,ang,mirrored=False):
        source=self.reeds[k]
        width=round(height*source.width/source.height)
        paint=source.resize((width,height),Image.Resampling.LANCZOS)
        if mirrored:paint=ImageOps.mirror(paint)
        padded=Image.new('RGBA',(width+36,height+16));padded.alpha_composite(paint,(18,2))
        # Each loose clump is a real, separately hinged painted foreground object.
        return padded.rotate(ang*.43,B,center=(padded.width*.37,height-2))
    def plants(self,im,t,storm=False):
        roots=self.roots if storm else ((-61,753,191,0,.2),(72,773,153,1,1.02),(292,766,101,2,2.02))
        for i,(x,y,h,k,delay) in enumerate(roots):
            a=int((11 if storm else 6)*math.sin(t*3+delay)+5*math.sin(t*7.3+delay))
            p=self.tree_pose(k,h,a,i%2==1)
            blend(im,p,(x,y-p.height))
    @lru_cache(maxsize=880)
    def sprite(self,k,height,phase,walk,gesture,flip):
        p=self.rigs[k%2].pose(phase,walk,gesture,flip)
        return p.resize((round(height*p.width/p.height),height),Image.Resampling.LANCZOS)
    def human(self,im,x,y,h,t,k,walk=False,gesture=True,flip=False):
        h=int(h)
        phase=int((t*(1.22 if walk else .59)+k*.17)*24)%24
        p=self.sprite(k,h,phase,walk,gesture,flip)
        d=ImageDraw.Draw(im,'RGBA')
        d.ellipse((x-h*.20,y-h*.047,x+h*.26,y+h*.038),fill=(60,40,23,69))
        rise=math.sin(t*14+k)*h*.007 if walk else 0
        blend(im,p,(x-p.width*.50,y-p.height+rise))
    def bird(self,d,x,y,scale,t,k):
        a=math.sin(t*12.9+k*1.1)
        b=math.sin(t*12.9+k*1.1+.18)
        d.polygon([(x-8*scale,y+a*5*scale),(x-4*scale,y-2*scale+a*4*scale),(x,y),
                   (x+4*scale,y-2*scale+b*4*scale),(x+8*scale,y+b*5*scale),(x+3*scale,y+scale),
                   (x,y+2.1*scale),(x-3*scale,y+scale)],fill=(39,64,57,185))
    def air(self,im,t,wide=True):
        d=ImageDraw.Draw(im,'RGBA')
        if wide:
            for i in range(8):
                x=(184+t*(32.4+i*.57)+i*25)%1178
                y=75+i*5+.50*i*math.sin(t*1.3+i)
                self.bird(d,x,y,.68+i*.039,t,i)
        for j,(x,y,v,r,k,p,u) in enumerate(SEEDS[:119 if wide else 80]):
            n=(x*W+(11+32*v)*t)%W
            m=(y*H-t*(8+11*r)+7*math.sin(t+j))%H
            if m<118:continue
            a=int(54*(.32+.68*math.sin(3*t+k*TAU)**2))
            rad=.62+1.28*r**2
            d.ellipse((n-rad,m-rad,n+rad,m+rad),fill=(255,218,145,a))
    def brushwater(self,im,t):
        x,y=self.uvx,self.uvy
        sway=np.sin(x*32+y*61+t*2.13)+.5*np.sin(x*73-y*29+t*1.03)
        phase=348*y-20*x+sway*5.8+t*8.91
        g=np.maximum(0,np.sin(phase))**16
        f=.21+.79*np.maximum(0,np.sin(x*105+y*71+t*2.9))**3
        alpha=np.uint8(76*g*f*self.wm)
        im.paste((164,224,212),(0,0,W,H),Image.fromarray(alpha).resize((W,H),Image.Resampling.BILINEAR))
        d=ImageDraw.Draw(im,'RGBA')
        for i,(a,b,c,k,_,__,___) in enumerate(SEEDS[:80]):
            q=(t*.92+b*11)%1.
            y=.434+a*.547;xp=.17+.59*(y-.436)**1.45+(.072+.27*(y-.43))*(c-.5)+.032*q
            xx,yy=round(xp*383),round(y*215)
            if not(0<=xx<384 and 0<=yy<216 and self.wm[yy,xx]>.95):continue
            x0=xp*W; y0=y*H
            strength=int(85*math.sin(math.pi*q)**2);dist=2+19*k*(y-.29)
            d.arc((x0-dist,y0-4,x0+dist,y0+4),12,172,fill=(194,243,235,strength))
    def growth(self,t,level,epoch=False):
        base=self.assets['early'].copy()
        # Each district and individual building rises in stitched courses.
        lt=np.arange(H,dtype='f4')[:,None]
        for i,(mask,(top,bottom)) in enumerate(self.plot_phases):
            q=ease((level-i*.21)/.60)
            if q<=0:continue
            edge=bottom-(bottom-top)*q
            reveal=np.uint8(np.clip((lt-edge+3)/9,0,1)*np.asarray(mask,dtype='f4'))
            base.paste(self.assets['valley'],(0,0),Image.fromarray(reveal))
        if epoch:
            q=.10+.10*math.sin(t*2.7)
            light=Image.new('RGB',(W,H),(231,136,60) if math.sin(t*2.7)>0 else (74,139,186))
            base=Image.blend(base,light,max(0,q))
        self.brushwater(base,t);self.air(base,t)
        if level>.01:
            paths=[(.49,.602,.535,.617,0),(.607,.672,.726,.681,1),(.828,.675,.743,.692,2),
                   (.486,.571,.524,.580,3),(.741,.698,.797,.726,4),(.868,.694,.831,.698,5),
                   (.644,.720,.659,.717,6),(.681,.757,.705,.777,7)]
            for x,y,u,v,k in paths[:1+int(7*min(1,level))]:
                clock=t*.23+k*.091
                p=clock%1
                if p<.06 or p>.96:continue
                h=19+(k%3)*3
                self.human(base,(x+(u-x)*p)*W,(y+(v-y)*p)*H,h,t,k,True,flip=u<x)
        self.plants(base,t)
        return base
    def village(self,t,kind):
        im=self.assets['lane' if kind=='few' else kind].copy()
        self.air(im,t,False)
        # Foreground paths take moving, jointed actors. Figures in the brush plate
        # sit behind the active foreground.
        if kind=='lane':
            for k,(a,b,y,ht) in enumerate(((.34,.66,.949,190),(.767,.576,.845,136),(.53,.49,.707,92))):
                p=(t*.14+.29*k)%1.
                if .06<p<.92:self.human(im,W*(a+(b-a)*p),H*(y-.055*p),int(ht*(1-.14*p)),t,k,True,flip=b<a)
        if kind=='courtyard':
            self.human(im,.28*W,.905*H,170,t,0,False,True,False)
            self.human(im,.62*W,.855*H,153,t,1,False,True,True)
            self.human(im,(.155+.024*t)*W,.768*H,120,t,3,True)
        if kind=='few':
            self.human(im,.413*W,.927*H,195,t,0,False,True,False)
            self.human(im,.583*W,.897*H,183,t,1,False,True,True)
            clock=max(0.,min(2.86,t-31.50))
            self.human(im,(.697-.049*clock)*W,(.898-.028*clock)*H,182,t,2,True,False,True)
        if kind=='house':
            wave=2.2*math.sin((t-34.36)*4.)
            arm=self.house_arm.rotate(wave,B,center=(.613*W,.365*H))
            blend(im,arm,(0,0))
        d=ImageDraw.Draw(im,'RGBA')
        if kind=='lane':
            for j in range(28):
                p=(t*.38+j*.22)%1.
                x=.22*W+p*263
                y=.32*H+math.sin(p*math.pi)*12+4*math.sin(t*2+j)
                d.arc((x,y,x+9,y+10),3,101,fill=(254,193,82,int((1-p)*88)))
        return im
    def storm(self,t):
        im=self.assets['flood'].copy()
        sky1=self.matters.crop((38+int(t*13),0,1318+int(t*13),246))
        sky2=self.matters.crop((89-int(t*9),33,1369-int(t*9),279))
        sky=Image.blend(sky1,sky2,.58+.16*math.sin(t*1.9))
        ground=im.crop((0,0,W,246))
        im.paste(Image.composite(ground,sky,self.sky_hold),(0,0))
        pix,matte,crest=self.flood.render(3.6+t*1.38,.042*max(0,math.sin(t*3.91))**24)
        channel=Image.fromarray(matte).resize((W,504),Image.Resampling.BILINEAR)
        im.paste(Image.fromarray(pix).resize((W,504),Image.Resampling.BILINEAR),(0,216),channel)
        for i,layer in enumerate(self.spray):
            x=int((i*301+t*(34+i*14))%(W+200))-100
            y=236+i*35
            ww,hh=layer.size
            im.paste((182,214,207),(x,y,x+ww,y+hh),layer)
        d=ImageDraw.Draw(im,'RGBA')
        for i,(a,b,c,r,v,z,k) in enumerate(SEEDS):
            speed=550+424*c
            yy=288+b*464
            duration=(yy+124)/speed
            total=duration+.14+v*.26
            clock=t+r*18; age=clock%total
            origin=(a*W+math.floor(clock/total)*(70+i%203))%(W+170)-54
            x=origin+age*133;y=-124+age*speed
            if age<duration and y>0:
                tail=11+25*z
                d.line((x,y,x-.25*tail,y-tail),fill=(187,219,227,int(38+67*k)),width=1)
            elif i%7==0 and 0<age-duration<.18 and yy>350:
                q=age-duration;px=origin+133*duration;s=1.8+39*q
                d.arc((px-s,yy-s*.28,px+s,yy+s*.28),5,351,fill=(188,227,219,int((1-q/.18)*138)))
        for i,(a,b,c,r,v,z,k) in enumerate(SEEDS[:108]):
            x=int(a*(crest.shape[1]-1));y=int((.35+.64*b)*(crest.shape[0]-1))
            if crest[y,x]<.22:continue
            p=(t+c*1.33)%1
            if p>.48:continue
            xp=x*W/crest.shape[1]+p*(41+120*r);yp=216+504*y/crest.shape[0]-(68+110*v)*p+p*p*181
            s=.75+1.45*k
            d.ellipse((xp-s,yp-s,xp+s,yp+s),fill=(222,238,225,int(170*(1-p/.48))))
        blend(im,self.rock,(0,584));self.plants(im,t,True)
        return im
