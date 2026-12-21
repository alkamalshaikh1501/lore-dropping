"""Painted layers, independently animated environmental detail, and narration-timed reveals."""
from pathlib import Path
import argparse
import json
import math
import sys

import cv2
import numpy as np

W,H,FPS=1280,720,30
RATE=FPS
cv2.setNumThreads(1)
parser=argparse.ArgumentParser()
parser.add_argument("assets",type=Path)
parser.add_argument("--first",type=int,default=0)
parser.add_argument("--end",type=int,default=600)
args=parser.parse_args()
base=args.assets
layout=json.loads((base/"layout.json").read_text())
rng=np.random.default_rng(574)
def image(name):
    im=cv2.imread(str(base/name))
    if im is None:raise ValueError(name)
    return cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)
def mask(vertices,blur=9):
    a=np.zeros((H,W),np.uint8)
    xy=np.array(vertices,np.float32)*np.array((W,H),np.float32)
    cv2.fillPoly(a,[np.round(xy).astype(np.int32)],255)
    return cv2.GaussianBlur(a,(0,0),blur).astype(np.float32)/255
def clamp(x):return min(1,max(0,x))
def ease(x):
    x=clamp(x)
    return x*x*(3-2*x)
def over(a,b,w):
    if isinstance(w,np.ndarray):
        w=w[:,:,None]
    return np.ascontiguousarray(np.rint(a.astype(np.float32)*(1-w)+b.astype(np.float32)*w).clip(0,255).astype(np.uint8))
def pan(frame,s,x,y):
    c=(W*.5,H*.5)
    m=cv2.getRotationMatrix2D(c,0,s)
    m[:,2]+=(x,y)
    return cv2.warpAffine(frame,m,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT101)
def point(f,x,y):
    return (round(x*W),round(y*H))

series=image("series.png")
surah=image("surah.png")
valley=image("valley.png")
early=image("early.png")
civilisation=[mask(poly,12) for poly in layout["growth"]]
water=mask(layout["water"],5)
foreground=mask(layout["foliage"],6)
fabric=mask(layout["fabric"],2.1)
# Keep the same painted hills, sky and water in every state. Only the settled
# ground is replaced with the corresponding undecorated slopes in the early plate.
growth_union=np.maximum.reduce(civilisation)
early=over(valley,early,growth_union)
yy,xx=np.indices((H,W),dtype=np.float32)
water_weight=water*np.minimum(1,((yy/H+.05)*1.4))
tint=(np.float32([-.007,.022,.060]))[None,None,:]
stars=rng.uniform(0,1,(54,6))
cloud_alpha=[]
for x,y,w,h in layout["clouds"]:
    d=((xx/W-x)/w)**2+((yy/H-y)/h)**2
    cloud_alpha.append(np.maximum(0,np.exp(-1.9*d)-.043)*.11)
paths=layout["people"]

def flying(f,t,level=1):
    for k in range(6):
        x=.08+.055*k+.047*(t-9.2)
        y=.22-.012*k+.016*math.sin(.72*t+k*.47)
        flap=math.sin(t*11+k*1.16)
        px,py=point(f,x,y)
        s=(5+k%3)*level
        col=(55,57,53)
        points=np.array([(px-s,py-round(s*.60*flap)),
                         (px-round(s*.55),py-round(s*.42*(flap+.2))),
                         (px,py),(px+round(s*.59),py-round(s*.24*(flap+.1))),
                         (px+s,py-round(s*.49*flap)),(px+round(s*.40),py+1),(px,py+2),
                         (px-round(s*.41),py+1)],np.int32)
        cv2.fillPoly(f,[points],col,cv2.LINE_AA)

def passers(f,t):
    for k,(a,b,size,col,start) in enumerate(paths):
        p=(t-start)*(.13-.011*k)
        if not 0<p<1:
            continue
        px,py=point(f,a[0]+p*(b[0]-a[0]),a[1]+p*(b[1]-a[1]))
        s=max(6,round(size*(.91+p*.22)))
        step=math.sin((t-start)*11+k)*s*.18
        bob=round(math.sin((t-start)*22+k)*.48)
        color=tuple(col)
        cv2.ellipse(f,(px+1,py),(max(2,s//5),1),0,0,360,(65,76,61),-1,cv2.LINE_AA)
        cv2.line(f,(px-1,py-s//4),(px+round(step),py),color,2,cv2.LINE_AA)
        cv2.line(f,(px+1,py-s//4),(px-round(step),py),color,2,cv2.LINE_AA)
        robe=np.array([(px-2,py-round(s*.73)+bob),(px+2,py-round(s*.73)+bob),
                       (px+3,py-round(s*.22)),(px-3,py-round(s*.22))],np.int32)
        cv2.fillPoly(f,[robe],color,cv2.LINE_AA)
        cv2.ellipse(f,(px,py-round(s*.82)+bob),(2,max(2,s//8)),0,0,360,(114,144,180),-1,cv2.LINE_AA)
        elbow=(px+int(step*.6)+2,py-round(s*.48)+bob)
        cv2.line(f,(px+1,py-round(s*.65)+bob),elbow,color,1,cv2.LINE_AA)
        if k%2==0:cv2.ellipse(f,(elbow[0]+1,elbow[1]),(2,2),0,0,360,(51,90,147),-1,cv2.LINE_AA)

def twinkle(f,t,sacred=False):
    layer=f.copy()
    strength=.29 if sacred else .60
    for i,(sx,sy,d,e,v,amp) in enumerate(stars):
        x=(sx+(t*.003 if i%2 else -t*.002)*(.3+v))%1
        y=(sy-t*(.001+e*.007))%1
        if sacred and .24<x<.76 and .19<y<.82:
            continue
        a=(.5+.5*math.sin(t*(1.9+v)+i*1.13))*.68+.20
        col=(max(50,round(145*a)),max(80,round(210*a)),max(130,round(255*a)))
        cv2.circle(layer,point(f,x,y),1+int(d>.89),col,-1,cv2.LINE_AA)
        if i%11==0 and a>.53:
            px,py=point(f,x,y)
            cv2.line(layer,(px-3,py),(px+3,py),col,1,cv2.LINE_AA)
            cv2.line(layer,(px,py-3),(px,py+3),col,1,cv2.LINE_AA)
    cv2.addWeighted(layer,strength,f,1-strength,0,dst=f)
    return f

def card(t):
    if t<4.78:
        f=pan(series,1.026+.027*ease(t/4.78),3*math.sin(t*.63),-3*ease(t/4.78))
        return twinkle(f,t)
    u=t-4.78
    f=pan(surah,1.001+.013*ease(u/4.48),0,0)
    light=np.exp(-(((xx-W*(.26+.46*ease(u/4.45)))/(W*.19))**2+((yy-H*.48)/(H*.52))**2))
    # Light only the geometric border; title area is kept stable for reading.
    outer=np.clip(np.maximum(abs(xx/W-.5)*2,abs(yy/H-.5)*2)-.59,0,.37)
    f=np.clip(f.astype(np.float32)+(light*outer*22)[:,:,None]*np.array([.41,.75,1.2]),0,255).astype(np.uint8)
    return twinkle(f,u,True)

def settlement(t):
    f=early.copy()
    for i,m in enumerate(civilisation):
        # Begin settlement expansion at the spoken increase and then the
        # explicit reference to generations, keeping the coast fixed.
        gate=13.94 if i==0 else 15.82+max(i-1,0)*.30
        w=ease((t-gate)/(1.53 if i==0 else 1.02))
        if w>0:f=over(f,valley,m*w)
    drift=(np.sin(xx*.032+yy*.057-t*3.6)*1.31+np.sin(xx*.062-t*2.1)*.42)*water_weight
    rippled=cv2.remap(f,xx+drift,yy+drift*.34,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT101)
    gleam=np.maximum(0,np.sin(xx*.058+yy*.19-t*3.9))**11
    f=np.clip(rippled.astype(np.float32)+(gleam*water*7.5)[:,:,None],0,255).astype(np.uint8)
    # Move the accent light in the sky rather than the terrain underneath it.
    for k,a in enumerate(cloud_alpha):
        s=cv2.warpAffine(a,np.float32([[1,0,(t-9.26)*(1.35+.54*k)],[0,1,0]]),(W,H))
        f=over(f,np.full_like(f,(240,243,246)),s)
    if t>16.22:
        cloth=cv2.remap(f,xx,yy+np.sin(t*8.4+xx*.16)*fabric*2.6,cv2.INTER_LINEAR,
                        borderMode=cv2.BORDER_REFLECT101)
        f=over(f,cloth,fabric*ease((t-16.22)/.70))
    flying(f,t,.83)
    passers(f,t)
    close=cv2.remap(f,xx+(np.sin(t*2.15+yy*.029)*3.5)*foreground,yy,cv2.INTER_LINEAR,
                    borderMode=cv2.BORDER_REFLECT101)
    f=over(f,close,foreground)
    u=ease((t-9.26)/10.74)
    f=pan(f,1.019+.058*u,-15*u,7*u)
    if t<13.12:
        # Temporary lower-third contrast while introducing Adam by name.
        a=np.clip((yy/H-.49)*.95,0,.28)*ease((t-9.26)/.30)*ease((13.20-t)/.63)
        f=np.rint(f.astype(np.float32)*(1-a[:,:,None])).astype(np.uint8)
    return np.ascontiguousarray(f)

for n in range(args.first,args.end):
    t=n/RATE
    frame=card(t) if t<9.26 else settlement(t)
    sys.stdout.buffer.write(frame.tobytes())
