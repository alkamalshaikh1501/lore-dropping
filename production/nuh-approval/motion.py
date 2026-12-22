"""Procedural ornaments, generated pigment field and moving typography."""
from functools import lru_cache
import math
import numpy as np
from PIL import Image,ImageDraw,ImageFont

W,H=1280,720
G=(232,190,116); I=(255,243,212); M=(175,222,204)
R=np.random.default_rng(308)
dust=R.uniform(size=(2300,7))
X,Y=np.meshgrid(np.linspace(-1,1,400,dtype='f4'),np.linspace(-1,1,225,dtype='f4'))
GRAIN=R.normal(0,.75,(225,400,1)).astype('f4')
def e(u):
 a=max(0.,min(1.,u));return a*a*(3-2*a)
def polar(x,y,r,a):return x+r*math.cos(a),y+r*math.sin(a)

@lru_cache(maxsize=35)
def font(size,style):
 path=('/usr/share/fonts/truetype/noto/NotoNaskhArabic-Regular.ttf' if style=='arabic' else
       '/usr/share/fonts/opentype/urw-base35/'+{'bold':'NimbusRoman-Bold.otf','serif':'NimbusRoman-Regular.otf','sans':'NimbusSans-Regular.otf'}[style])
 return ImageFont.truetype(path,size)
@lru_cache(maxsize=120)
def textmask(s,size,style):
 ft=font(size,style); raqm=dict(direction='rtl',language='ar') if style=='arabic' else {}
 a,b,c,d=ft.getbbox(s,**raqm)
 mask=Image.new('L',(c-a+8,d-b+8))
 ImageDraw.Draw(mask).text((4-a,4-b),s,font=ft,fill=255,**raqm)
 return mask
@lru_cache(maxsize=255)
def opacity(n):return [int(x*n/255) for x in range(256)]
def put(im,text,y,size,style='serif',color=I,a=1,x=640):
 if a<=0:return
 m=textmask(text,size,style); n=round(a*255)
 if n<255:m=m.point(opacity(n))
 ox,oy=round(x-m.width/2),round(y-m.height/2)
 im.paste(color,(ox,oy,ox+m.width,oy+m.height),m)

def space(d,s,x,y,size=18,color=G,gap=4.1):
 ft=font(size,'sans'); lens=[ft.getlength(c) for c in s]; start=x-(sum(lens)+gap*(len(s)-1))*.5
 for c,w in zip(s,lens):
  d.text((start+.5*w,y),c,font=ft,fill=color,anchor='mm'); start+=w+gap

def bg(t,green=False):
 a=t*.53
 p=np.exp(-((X-.41*math.sin(a*.72))**2*2.15+(Y+.53*math.cos(a*.51))**2*3.0))
 q=np.exp(-((X+.78-.24*math.sin(a*.41))**2*7.1+(Y+.37)**2*3.94))
 rays=np.maximum(0.,1-np.abs(X+.49*Y-.40*math.sin(a*.81))/.48)**2
 v=np.clip(1-.38*(X*X+Y*Y),.28,1.)
 c=np.array([3,18,22] if green else [6,12,33])+p[:,:,None]*np.array([12,51,42] if green else [19,37,75])
 c+=q[:,:,None]*np.array([27,22,7] if green else [28,12,31])
 c+=rays[:,:,None]*(.41+.59*p[:,:,None])*np.array([17,20,14])
 return Image.fromarray(np.uint8(np.clip(c*v[:,:,None]+GRAIN,0,255))).resize((W,H),Image.Resampling.BICUBIC)

@lru_cache(maxsize=55)
def petal(x,y,r,angle,order):
 a=np.linspace(0,math.tau,188)
 k=r*(.754+.199*np.cos(a*order)+.047*np.cos(a*order*2))
 return list(zip(x+k*np.cos(a+angle),y+k*np.sin(a+angle)))
def stroke(d,path,f,alpha):
 if f<=0:return
 num=max(2,min(len(path),int(len(path)*f)))
 d.line(path[:num],fill=(*G,alpha),width=1,joint='curve')
def flower(d,x,y,r,t,angle=0,alpha=150):
 for j,w in enumerate((1.,.88,.74,.63)):
  p=petal(x,y,round(r*w,2),angle+j*math.pi/16,8+(j%2)*4)
  stroke(d,p,e(t*(1.03-.062*j)),int(alpha*(1-.115*j)))
def stems(d,t,x,y,sx,sy):
 for i in range(11):
  g=e(t-i*.073)
  if not g:continue
  E=np.linspace(0,g,19)
  p=list(zip(x+sx*(22*i+22*E),y+sy*(i*.90+13.*np.sin(E*math.pi))))
  q=list(zip(x+sx*(22*i+6+18*E),y+sy*(i*.9+23.*np.sin(E*2.76)**1.4)))
  stroke(d,p,1,114);stroke(d,q,1,142)
  if g>.99 and i%3==1:
   px=x+sx*(22*i+19);py=y+sy*(i*.90+18)
   d.polygon([(px-3,py),(px,py-4),(px+3,py),(px,py+4)],fill=(*G,163))
def flecks(d,t,count=2180,clamp_at_center=True):
 A=dust[:count]
 x=(A[:,0]*W+t*(14+31*A[:,2])*np.where(A[:,3]<.5,-.47,.77))%W
 y=(A[:,1]*H+t*(8+12*A[:,4])*np.where(A[:,5]<.5,-.60,.41)+np.sin(t*1.2+A[:,3]*6.28)*9)%H
 a=29+72*(.5+.5*np.sin(t*(1.17+A[:,4])+A[:,6]*6.28))**2
 if clamp_at_center:a*=.23+.77*np.minimum(1,abs(x-640)/590+abs(y-360)/304)
 r=.41+1.03*A[:,2]**2
 for xx,yy,aa,rr in zip(x,y,a,r):
  d.ellipse((xx-rr,yy-rr,xx+rr,yy+rr),fill=(247,211,151,int(aa)))
def ornate(im,t,center=False):
 d=ImageDraw.Draw(im,'RGBA')
 for x,y,sx,sy in [(92,89,1,1),(1188,89,-1,1),(92,631,1,-1),(1188,631,-1,-1)]:
  flower(d,x,y,66,t/1.7,0,174)
  for j in range(3):
   flower(d,x+sx*(48+j*37),y+sy*(27+j*12),22-j*3,(t-.15*j)/1.5,math.pi/8,123)
  stems(d,t/1.5,x+57*sx,y-18*sy,sx,-sy)
  stems(d,t/1.8,x-16*sx,y+39*sy,sx,sy)
 if center:
  for i in range(3):
   a=t*.043*(-1 if i%2 else 1)+i*.29
   flower(d,640,360,170+53*i,t/1.3,a,42)
 flecks(d,t)
 return d
def rule(d,x,y,t,r=175):
 q=r*e(t/.74)
 if q<12:return
 d.line((x-q,y,x-11,y),fill=(*G,190),width=1);d.line((x+11,y,x+q,y),fill=(*G,190),width=1)
 d.polygon([(x-5,y),(x,y-5),(x+5,y),(x,y+5)],fill=(*G,231))
@lru_cache(maxsize=8)
def targets(s,size,y):
 m=np.asarray(textmask(s,size,'bold'));a,b=np.where(m>145)
 j=np.random.default_rng(11).choice(len(a),size=min(840,len(a)),replace=False)
 return b[j]+640-m.shape[1]/2,a[j]+y-m.shape[0]/2
def assemble(d,s,size,y,t,span):
 if t<0 or t>span+.27:return
 px,py=targets(s,size,y);r=dust[:len(px)]
 q=e(t/span); a=(1-e((t-span*.76)/(.27+span*.24)))*183
 for i,(x,z,c,u,v,w,j) in enumerate(r):
  X0=640+(x-.5)*(880+u*371);Y0=355+(z-.5)*(480+v*233)
  cn=math.sin(math.pi*min(1,t/span))
  dx=X0+(px[i]-X0)*q+cn*(u-.5)*235
  dy=Y0+(py[i]-Y0)*q+cn*(v-.5)*228
  s=.55+c*.96
  d.ellipse((dx-s,dy-s,dx+s,dy+s),fill=(255,220,147,int(a*(.31+.67*w))))

def opening(t):
 im=bg(t);d=ornate(im,t,True)
 if t<2.98:
  flower(d,640,344,155,t/1.8,.3+t*.08,146)
  space(d,'LORE DROPPING',640,566,20,(*G,int(232*e(t/.58))),5)
 else:
  h=t-2.98
  space(d,'PREVIOUS EPISODE',640,247,17,(*G,int(235*e(h/.40))),4.5)
  assemble(d,'Prophet Idris',79,344,h,.53)
  put(im,'Prophet Idris',344,79,'bold',I,e((h-.12)/.43))
  rule(d,640,406,h-.23)
  put(im,'Alayhis Salam',456,41,'serif',M,e((h-.37)/.52))
 return im

def maryam(t,arabic):
 q=t-5.14;im=bg(q,True);d=ornate(im,q)
 flower(d,640,130,39,q/.85,.09,174)
 assemble(d,'Surah Maryam',81,230,q-.06,.98)
 put(im,'Surah Maryam',230,81,'bold',I,e((q-.53)/.52))
 rule(d,640,295,q-.27,213)
 put(im,'19:57',340,34,'sans',G,e((q-.90)/.39))
 # Reveal the pre-shaped Arabic as an intact glyph run.
 put(im,arabic,454,73,'arabic',I,e((t-7.34)/.56))
 put(im,'Allah raised Idris to a high station',543,33,'serif',M,e((t-7.81)/.53))
 return im

def series(t):
 q=t-41.24;im=bg(q);d=ornate(im,q,True)
 space(d,'LORE DROPPING',640,220,20,(*G,int(249*e((q-.45)/.7))),6)
 assemble(d,'The Islamic Chronicles',88,345,q-.11,1.11)
 put(im,'The Islamic Chronicles',345,88,'bold',I,e((q-.52)/.62))
 rule(d,640,418,q-.35,233)
 put(im,'Stories of the Prophets',478,38,'serif',M,e((t-47.18)/.57))
 return im

def sources(t):
 q=t-48.40;im=bg(q,True);d=ornate(im,q)
 space(d,'THE SOURCES',640,184,19,(*G,int(241*e(q/.60))),5)
 rule(d,640,226,q-.21,153)
 if t<51.34:
  put(im,'How we tell these stories',388,58,'bold',I,e(q/.60)*(1-e((t-50.77)/.53)))
 for x,start,title in ((421,51.34,'Qur’an'),(859,52.22,'Hadith')):
  a=e((t-start)/.62)
  if a>0:flower(d,x,348,56,(t-start)/.81,.2+q*.015,int(193*a))
  put(im,title,455,58,'bold',I,a,x)
 put(im,'We check where each report comes from',556,30,'serif',M,e((t-53.82)/.64))
 if t>=56.44:
  rule(d,859,498,t-56.44,77)
 if t>=58.70:
  put(im,'Authenticity checked',611,23,'sans',G,e((t-58.70)/.45))
 return im
@lru_cache(maxsize=2)
def shade():
 Y,X=np.indices((H,W),dtype='f4')
 return Image.fromarray(np.uint8(195*np.maximum(0,1.-X/(.76*W))**1.75))
def adam(im,t):
 im.paste((5,21,28),(0,0,W,H),shade())
 d=ImageDraw.Draw(im,'RGBA');a=e((t-9.96)/.54)
 put(im,'Hazrat Adam',319,75,'bold',I,a,x=326)
 rule(d,326,382,t-10.40,164)
 put(im,'Alayhis Salam',447,43,'serif',M,e((t-10.76)/.55),x=326)
 return im
def timeline(im,t):
 im.paste((8,27,25),(0,0,W,H),shade())
 d=ImageDraw.Draw(im,'RGBA')
 space(d,'ACROSS GENERATIONS',309,130,19,G,3.8)
 if t>=27.24:
  years=int(round(950*e((t-27.24)/1.88)))
  put(im,str(years),244,117,'bold',I,e((t-27.24)/.27),x=309)
  put(im,'YEARS',335,27,'sans',M,e((t-28.40)/.34),x=309)
 else:
  put(im,'The passage of time',269,51,'bold',I,e((t-24.86)/.53),x=309)
 age=e((t-24.86)/4.9);a,b=108,510
 d.line((a,382,b,382),fill=(*G,86),width=1);d.line((a,382,a+(b-a)*age,382),fill=(*G,235),width=2)
 for i in range(11):
  x=a+(b-a)*i*.1; h=7 if i%5==0 else 3
  d.line((x,382-h,x,382+h),fill=(*G,236 if age>i*.1 else 78),width=1)
 return im
