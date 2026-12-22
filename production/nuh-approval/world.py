"""Standalone EGL renderer for the approval cut. All world motion is geometry or shader time."""
import math, random
import moderngl
import numpy as np
from PIL import Image

W,H,TAU=1280,720,math.tau
def f(a): return np.asarray(a,dtype='f4')
def smooth(a,b,t):
 q=np.clip((t-a)/(b-a),0,1);return q*q*(3-2*q)
def river(z):return -5+3.3*np.sin(z*.104)+1.22*np.sin(z*.22)
def land(x,z):
 d=np.abs(x-river(z))
 a=.34+.33*np.sin(z*.134)+.25*np.cos(x*.4-z*.12)
 peaks=(14*np.exp(-((x+32+.24*z)/16)**2-((z+48)/19)**2)+13*np.exp(-((x-33-.20*z)/21)**2-((z+40)/27)**2)+9*np.exp(-((x+38)/23)**2-((z+17)/36)**2))
 height=a+smooth(12,36,d)*(peaks+.70*np.sin(z*.42+x*.49)+.35*np.sin(z*.79))
 q=smooth(2.6,5.35,d)
 return -.88*(1-q)+height*q
def projection(eye,target,angle):
 o=f(eye);v=f(target)-o;v/=np.linalg.norm(v);r=np.cross(v,[0,1,0]);r/=np.linalg.norm(r);u=np.cross(r,v)
 p=np.eye(4);p[:3,:3]=[r,u,-v];p[:3,3]=-p[:3,:3]@o
 l=math.tan(math.radians(angle)/2);n=.15;a=220
 k=np.array(((1/(l*W/H),0,0,0),(0,1/l,0,0),(0,0,-(a+n)/(a-n),-2*a*n/(a-n)),(0,0,-1,0)))
 return f(k@p).T.copy(),r,u,v,l

V="""#version 330
in vec3 vertex,normal,origin,ax,ay,az,pigment;
in float surface, born;
uniform mat4 view,light;
uniform float time,age,weather;
out vec3 w,N,C; out vec4 lp; flat out float m;
void main(){
 vec3 pt=ax*vertex.x+ay*vertex.y+az*vertex.z;
 N=normalize(ax*normal.x/max(.001,dot(ax,ax))+ay*normal.y/max(.001,dot(ay,ay))+az*normal.z/max(.001,dot(az,az)));
 w=origin+pt;
 if(born>=0.){
  float q=smoothstep(born,born+1.42,age);
  w.y+=q>.002?-(1.-q)*(.7+abs(ay.y)*.5):-90.;
 }
 if(surface>2.5&&surface<3.5){
  float bend=(sin(time*2.21+w.z*.63)+.43*sin(time*5.4+origin.x*.73))*(.16+weather*.38);
  w.x+=bend*(.30+.67*max(0.,vertex.y+.5));w.z+=.27*bend;
 }
 if(surface>3.5&&surface<4.5){
  float a=sin(w.x*.77+w.z*2.8-time*4.6+1.7*sin(w.x*1.54+w.z*.46));
  float b=sin(w.x*3.32-w.z*5.14+time*6.5);
  w.y+=(a+b*.28)*(.032+weather*.53)+weather*.53;
 }
 C=pigment;m=surface;lp=light*vec4(w,1);gl_Position=view*vec4(w,1);
}
"""
F="""#version 330
in vec3 w,N,C; in vec4 lp; flat in float m;
uniform sampler2D shadows,swatch;
uniform vec3 eye;uniform float time,season,weather;
out vec4 frag;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return .55*n(p)+.27*n(p*2.09+8.)+.12*n(p*4.02-5.)+.06*n(p*8.37);}
vec3 texturePaint(vec2 p,float a){
 vec2 tile=vec2(mod(a,2.),floor(.5*a));vec2 uv=abs(fract(p*.5)*2.-1.);
 return texture(swatch,(tile+uv*.92+.04)*.5).rgb;
}
void main(){
 vec3 p=w,v=normalize(eye-p),norm=normalize(N),sun=normalize(vec3(-.56,.73,.32));
 float d=length(eye-p), mist=1.-exp(-d*(.0056+.006*weather));
 float grain=.72*n(p.xz*31.+p.y*19.)+.28*n(p.zy*63.);
 vec3 c=C;
 if(m<.5){
  float e=fb(p.xz*.37);
  float channel=-5.+3.3*sin(p.z*.104)+1.22*sin(p.z*.22);
  vec3 grass=mix(vec3(.144,.322,.188),vec3(.45,.54,.265),smoothstep(.28,.73,e));
  vec3 soil=vec3(.48,.377,.269)*(.64+texturePaint(p.xz*.63,0.)*.80);
  c=grass*(.72+.79*texturePaint(p.xz*.77,1.));
  float foot=1.-smoothstep(.65,1.32,abs(p.x-11.6-.36*sin(p.z*.35)));
  foot*=smoothstep(-17.,-10.,p.z)*(1.-smoothstep(16.,19.,p.z));
  c=mix(c,soil,max(foot,1.-smoothstep(5.3,6.3,abs(p.x-channel))));
  float plot=smoothstep(7.,8.,p.x)*(1.-smoothstep(25.,27.,p.x))*smoothstep(-26.,-24.,p.z)*(1.-smoothstep(-11.,-9.,p.z));
  float row=sin(p.x*9.2+p.z*.35);
  c=mix(c,mix(vec3(.17,.27,.102),vec3(.58,.60,.23),smoothstep(-.35,.75,row)),plot*.85);
  c=mix(c,vec3(.46,.39,.30)*(.72+e*.43),smoothstep(5.,14.,p.y)*.8);
  c*=mix(vec3(1.),vec3(1.23,.87,.62),season*.49);
 }else if(m<1.5){
  vec2 uv=(abs(norm.y)>.78?p.xz:abs(norm.x)>.75?p.zy:p.xy)*vec2(2.22,4.2);
  uv.x+=.5*mod(floor(uv.y),2.);vec2 r=fract(uv);
  float mortar=1.-smoothstep(.009,.038,min(min(r.x,1.-r.x),min(r.y,1.-r.y)));
  c*=.68+.24*h(floor(uv))+.21*grain+.31*texturePaint(uv*.23,2.).r;
  c=mix(c,c*.59,mortar*.68);
 }else if(m<2.5){c*=.79+.32*fb(p.xy*16.+p.z*4.)+.09*grain;}
 else if(m<3.5){
  float b=fb(p.xz*7.8+p.y*vec2(10.2,-8.4));
  c*=.62+.53*b+.26*texturePaint(p.xz*.9+p.y*.9,3.).g;
  c=mix(c,c*vec3(1.49,1.06,.47),season*.75);
 }else if(m<4.5){
  float shear=fb(p.xz*.42+vec2(-time*.12,time*.24));
  float a=p.x*.77+p.z*2.8-time*4.6+3.1*shear+1.*sin(p.x*1.54+p.z*.46);
  float b=p.x*3.32-p.z*5.14+time*6.5+2.9*shear;
  vec3 nm=normalize(vec3(-.19*cos(a)-.08*cos(b),1.,-.27*cos(a)+.21*cos(b)));
  float glint=pow(max(.0,dot(nm,normalize(v+sun))),38.);
  float f=pow(1.-max(0.,dot(nm,v)),3.);
  float foam=smoothstep(.83,.996,sin(a))*smoothstep(.38,.72,fb(p.xz*1.7+time*.25));
  c=mix(mix(vec3(.025,.26,.29),vec3(.09,.55,.47),shear),vec3(.35,.63,.69),f*.57);
  c+=vec3(.73,.69,.35)*glint*.69+vec3(.48,.66,.60)*foam*(.10+.78*weather);
  c*=1.-weather*.38;
  frag=vec4(mix(c,vec3(.35,.51,.57),mist*.39),1);return;
 }
 vec3 l=lp.xyz/lp.w*.5+.5;float sh=0.;
 if(all(greaterThan(l,vec3(0)))&&all(lessThan(l,vec3(1)))){
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
   sh+=step(texture(shadows,l.xy+vec2(i,j)/1380.).r+.00095,l.z)/9.;
 }
 float lam=max(0.,dot(norm,sun))*(1.-sh*.88);
 vec3 c2=c*(.47+.19*norm.y+lam*.79)*vec3(1.13,1.02,.89)+sh*c*vec3(.01,.093,.16);
 c2*=.85+.20*grain;
 c2=mix(c2,c2*vec3(.43,.55,.76),weather*.8);
 frag=vec4(mix(c2,mix(vec3(.58,.77,.83),vec3(.29,.37,.43),weather),mist*.78),1);
}
"""
SV="""#version 330
in vec2 p;out vec2 uv;void main(){uv=p;gl_Position=vec4(p,0,1);}
"""
SF="""#version 330
in vec2 uv;out vec4 c;
uniform float t,lens,rain;
uniform vec3 side,up,front;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return .51*n(p)+.25*n(p*2.09)+.126*n(p*4.07)+.074*n(p*8.16)+.04*n(p*16.2);}
void main(){
 vec3 d=normalize(front+uv.x*side*lens*1.7777778+uv.y*up*lens);
 vec3 sky=mix(vec3(.83,.89,.81),vec3(.16,.43,.76),smoothstep(-.12,.58,d.y));
 vec2 p=d.xz/max(.13,d.y+.25)*4.+vec2(-t*.039,t*.021);
 float s=fb(p*.91+fb(p*.48)*.87);
 float a=smoothstep(.44-rain*.13,.70-rain*.18,s)*smoothstep(-.07,.21,d.y);
 vec3 cloud=mix(vec3(.67,.71,.74),vec3(1.,.92,.73),smoothstep(.4,.85,s+.3*d.y));
 sky=mix(sky,cloud,a)+vec3(.47,.29,.12)*pow(max(0.,dot(d,normalize(vec3(-.82,.30,.18)))),30.);
 sky=mix(sky,mix(vec3(.11,.203,.29),vec3(.41,.49,.52),s),rain*.81);c=vec4(sky,1);
}
"""
def tri(v,a,b,c):
 n=np.cross(np.subtract(b,a),np.subtract(c,a));n/=max(1e-9,np.linalg.norm(n))
 v.extend([(*a,*n),(*b,*n),(*c,*n)])
def quad(v,a,b,c,d):tri(v,a,b,c);tri(v,a,c,d)
def cube():
 v=[]
 for j in range(3):
  for q in [-1,1]:
   axis=(j+1)%3; k=(j+2)%3;ps=[]
   for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]:
    p=[0.,0.,0.];p[j]=q/2;p[axis]=a/2;p[k]=b/2;ps.append(p)
   if q<0:ps.reverse()
   quad(v,*ps)
 return f(v)
def tube(large,small,segments=9):
 v=[]
 for i in range(segments):
  a=i*TAU/segments;b=(i+1)*TAU/segments
  def p(s,y,j):return (s*math.cos(j),y,s*math.sin(j))
  A=p(large,-.5,a);B=p(large,-.5,b);C=p(small,.5,b);D=p(small,.5,a)
  quad(v,A,D,C,B);tri(v,(0,.5,0),C,D);tri(v,(0,-.5,0),A,B)
 return f(v)
def globe(r=5,c=9):
 v=[]
 def p(i,j):
  a=-math.pi/2+math.pi*i/r;b=TAU*j/c
  z=(math.cos(a)*math.cos(b),math.sin(a),math.cos(a)*math.sin(b))
  return (*(i*.5 for i in z),*z)
 for i in range(r):
  for j in range(c):v.extend((p(i,j),p(i+1,j),p(i+1,j+1),p(i,j),p(i+1,j+1),p(i,j+1)))
 return f(v)
def planes(water=False):
 x,z=np.meshgrid(np.linspace(-1 if water else -75,1 if water else 75,33 if water else 169),np.linspace(-69,62,261 if water else 150))
 if water:
  x=river(z)+x*5.25
  j=np.stack((x,np.full_like(x,-.10),z),-1)
  n=np.zeros_like(j);n[:,:,1]=1.
 else:
  y=land(x,z);j=np.stack((x,y,z),-1)
  dx=(land(x+.08,z)-land(x-.08,z))/.16;dz=(land(x,z+.08)-land(x,z-.08))/.16
  n=np.stack((-dx,np.ones_like(dx),-dz),-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
 idx=np.arange(x.size).reshape(x.shape)
 A,B,C,D=idx[:-1,:-1],idx[1:,:-1],idx[1:,1:],idx[:-1,1:]
 return f(np.concatenate((j,n),-1).reshape(-1,6)[np.stack((A,B,C,A,C,D),-1).reshape(-1)])
def inst(p,k,col,m,b=-1,a=0,axes=None):
 if axes is None:
  x,y,z=k;u,v=math.cos(a),math.sin(a)
  axes=((u*x,0,-v*x),(0,y,0),(v*z,0,u*z))
 return (*p,*axes[0],*axes[1],*axes[2],*col,m,b)
def bone(a,b,width,depth,col,m=2,birth=-1):
 dy=f(b)-f(a);length=max(.004,np.linalg.norm(dy));e=dy/length
 side=np.cross(e,[0,0,1]);side=side/max(.001,np.linalg.norm(side));back=np.cross(side,e)
 return inst((f(a)+f(b))*.5,None,col,m,birth,axes=(side*width,dy,back*depth))
VIEWS={
 'plain':((38,18,22),(0,.16,-11),49),
 'growth':((31,14.8,29),(3,.7,-8),48),
 'centuries':((30,15.6,31),(3,.7,-7),50),
 'courtyard':((19.2,6.95,15.8),(12.2,1.05,4.5),46),
 'few':((17.5,3.8,8.2),(12.02,1.14,5.52),48),
 'door':((13.5,2.75,14),(9.5,1.46,9.8),48),
 'flood':((6.42,8.1,15.6),(-6.0,.25,-2.3),46),
}
class World:
 def __init__(self,paint):
  self.c=moderngl.create_standalone_context(backend='egl',require=330)
  self.fb=self.c.simple_framebuffer((W,H),components=3)
  self.depth=self.c.depth_texture((1400,1400));self.depth.compare_func=''
  self.sun=self.c.framebuffer(depth_attachment=self.depth)
  self.tex=self.c.texture(paint.size,3,paint.tobytes());self.tex.build_mipmaps()
  self.pr=self.c.program(vertex_shader=V,fragment_shader=F)
  self.sh=self.c.program(vertex_shader=V,fragment_shader='#version 330\nvoid main(){}')
  self.sp=self.c.program(vertex_shader=SV,fragment_shader=SF)
  self.sky=self.c.vertex_array(self.sp,[(self.c.buffer(f([[-1,-1],[3,-1],[-1,3]]).tobytes()),'2f','p')])
  self.mat={k:projection(*j) for k,j in VIEWS.items()}
  self.light=projection((-46,58,29),(1,0,-3),55)[0];self.table={}
  self.base={k:[] for k in ('cube','tube','hem','leaf','body','land','river')}
  self.build()
  for k,mesh in {'cube':cube(),'tube':tube(.5,.42),'hem':tube(.61,.27,12),'leaf':globe(4,8),'body':globe(6,10),'land':planes(),'river':planes(True)}.items():
   buf=self.c.buffer(mesh.tobytes());static=self.c.buffer(f(self.base[k]).tobytes()) if self.base[k] else None
   def pair(data):
    vao=self.c.vertex_array(self.pr,[(buf,'3f 3f','vertex','normal'),(data,'3f 3f 3f 3f 3f 1f 1f /i','origin','ax','ay','az','pigment','surface','born')])
    sh=self.c.vertex_array(self.sh,[(buf,'3f 12x','vertex'),(data,'3f 3f 3f 3f 12x 1f 1f /i','origin','ax','ay','az','surface','born')])
    return vao,sh
   dynamic=self.c.buffer(reserve=26000,dynamic=True)
   self.table[k]=(pair(static) if static else None,pair(dynamic),dynamic)
 def build(self):
  rng=random.Random(45);R=rng.uniform
  rows=self.base
  def put(k,p,d,c,m,b=-1,a=0):rows[k].append(inst(p,d,c,m,b,a))
  put('land',(0,0,0),(1,1,1),(0,0,0),0);put('river',(0,0,0),(1,1,1),(0,0,0),4)
  for i in range(445):
   x,z=R(-58,53),R(-64,49)
   if abs(x-river(z))<5.1 or 4.8<x<26 and -25<z<19:continue
   y=land(x,z);s=R(.44,1.2);height=s*R(2.3,4.3);top=(x+R(-.42,.42),y+height,z+R(-.28,.28))
   rows['tube'].append(bone((x,y,z),top,.17*s,.18*s,(.31,.225,.113)))
   for j in range(8):
    a=j*2.399;d=s*.19*j
    p=top[0]+math.cos(a)*d,top[1]-.10*j+.22*math.sin(j*2.3),top[2]+math.sin(a)*d
    if j%2==0:rows['tube'].append(bone((x,y+height*.54,z),p,.08*s,.07*s,(.35,.25,.144)))
    put('leaf',p,(s*(1.46+.13*math.sin(j)),s*(1.08+.19*math.cos(j)),s*1.36),(.18+.015*(j%3),.38+.026*(j%5),.12+.01*(j%2)),3)
  for i in range(1750):
   z=R(-35,44);edge=i<810
   x=river(z)+rng.choice([-1,1])*R(5.2,7.3) if edge else R(4,27)
   if abs(x-river(z))<4.95 or not edge and 10.38<x<13.1:continue
   y=land(x,z);size=R(.12,.68) if edge else R(.07,.33)
   put('hem',(x,y+size*.39,z),(.085,size,.10),(.19+.10*rng.random(),.40+.17*rng.random(),.09),3,a=R(-2,2))
   if i%9==1:
    put('leaf',(x,y+size*.85,z),(.15,.075,.15),((.89,.55,.13) if i%2 else (.56,.15,.35)),3)
  for i in range(29):
   r,j=divmod(i,6)
   if i in (2,3,8,9):continue
   x=6.7+j*3.5+R(-.56,.56);z=9.4-r*6.8+R(-.44,.44)
   if i==1:x,z=9.5,8.5
   y=land(x,z)-.18;a=R(-.09,.09);w,d,h=R(2.2,3.4),R(2.5,3.9),R(2.05,3.38)
   t=0.1 if i in (0,1) else 1.5+i*.78
   c=f(((.78,.54,.32),(.74,.49,.31),(.78,.64,.42),(.69,.49,.35))[i%4])*R(.84,1.14)
   for Q in range(4):put('cube',(x,y+h*(Q+.5)/4,z),(w-Q*.022,h/4,d-Q*.031),c*(1+.02*Q),1,t+.16*Q,a)
   put('cube',(x,y+h,z),(w+.17,.16,d+.23),c*.68,1,t+.91,a)
   put('cube',(x,y+h+.20,z-d*.485),(w,.45,.20),c,1,t+1.08,a)
   for sg in (-1,1):
    put('cube',(x+sg*w*.49,y+h+.16,z),(.17,.31,d),c*.96,1,t+1.08,a)
    put('cube',(x+sg*w*.29,y+h*.64,z+d*.51),(.40,.46,.067),(.14,.135,.101),2,t+.88,a)
    put('cube',(x+sg*w*.29,y+h*.64-.25,z+d*.53),(.49,.085,.17),c*.97,1,t+.9,a)
   put('cube',(x-w*.11,y+.72,z+d*.512),(.63,1.44,.080),(.132,.245,.25) if i%2 else (.219,.167,.10),2,t+.9,a)
   put('cube',(x-w*.11,y+1.45,z+d*.555),(.82,.12,.19),(.30,.211,.118),2,t+.93,a)
   if i%3==0:
    for j in range(5):put('cube',(x-.91+j*.37,y+h+.10,z),(.15,.15,d+.27),(.29,.19,.102),2,t+.91,a)
    for sg in (-1,1):rows['tube'].append(bone((x+sg*w*.37,y,z+d*.91),(x+sg*w*.37,y+1.67,z+d*.91),.091,.084,(.33,.205,.102),2,t+1.14))
    # Cloth awning made of separately deforming bands.
    for j in range(11):
     k=(j-5)*w*.069
     put('cube',(x+k,y+1.72+.025*math.sin(j),z+d*.705),(w*.075,.032,d*.43),
         (.39,.19,.109) if j%2 else ((.63,.21,.12) if i%2==0 else (.16,.40,.45)),2,t+1.18,a)
   for j in range(3):
    xx=x+w*.44+.31*j;zz=z+d*.62+.16*j;yy=land(xx,zz)
    put('body',(xx,yy+.24,zz),(.34,.55,.35),(.61,.31+.04*j,.16),2,t+1.10)
    put('tube',(xx,yy+.51,zz),(.20,.105,.20),(.58,.27,.12),2,t+1.1)
  for i in range(66):
   z=17.4-(i%22)*1.47;x=river(z)+5.6+(i//22)*.18+R(-.17,.43)
   y=land(x,z)
   put('leaf',(x,y+.12,z),(R(.22,.64),R(.2,.44),R(.31,.80)),(.44,.395,.32),2,a=R(-4,4))
  for i,(x,z) in enumerate(((4.3,21.0),(19.5,18.8),(6.1,-9.2),(22.6,-8),(5.4,10.4),(17.1,-11.2))):
   y=land(x,z);top=(x+.39,y+4.8,z);rows['tube'].append(bone((x,y,z),top,.26,.26,(.42,.26,.109)))
   for j in range(13):
    a=j*TAU/13+i*.24
    for d in range(4):
     n=.49+d*.43
     put('leaf',(top[0]+math.cos(a)*n,top[1]+.29*math.sin(n*1.7)-n*.34,top[2]+math.sin(a)*n),
         (.27-d*.046,.10,1.08-d*.13),(.18+.018*(j%6),.345+.043*(j%4),.105),3,a=a+math.pi/2)
 def actor(self,o,x,z,t,i,heading,walking,gesture):
  h=.87+.11*math.sin(i*2.31);terrain=land(x,z);u,v=math.cos(heading),math.sin(heading)
  skin=(.51+.038*(i%4),.295+.028*(i%4),.194+.018*(i%4))
  cloth=((.61,.24,.14),(.225,.407,.429),(.61,.49,.25),(.27,.28,.42),(.44,.37,.19))[i%5]
  def pt(a,b,c):return (x+(u*a+v*c)*h,terrain+b*h,z+(-v*a+u*c)*h)
  phase=t*TAU*1.62+i*.86
  bob=.03*math.cos(phase*2) if walking else .012*math.sin(t*2.2+i)
  put=lambda key,p,d,col,m=2:o[key].append(inst(p,d,col,m,a=heading))
  put('body',pt(0,1.39+bob,0),(.42*h,.55*h,.294*h),cloth)
  put('hem',pt(0,1.01+bob,0),(.51*h,.65*h,.441*h),cloth)
  put('body',pt(0,1.81+bob,.031),(.235*h,.283*h,.229*h),skin)
  put('body',pt(0,1.944+bob,.002),(.254*h,.097*h,.247*h),(.24,.17,.106))
  put('body',pt(0,1.77+bob,.139),(.087*h,.06*h,.087*h),skin)
  for side in [-1,1]:
   q=phase+(side>0)*math.pi;k=(q/TAU)%1
   stride=.70*.54/(h*1.62)
   foot=(stride*(.5-k/.54) if k<.54 else stride*(smooth(.54,1,k)-.5)) if walking else side*.035
   lift=.22*math.sin(math.pi*(k-.54)/.46) if walking and k>.54 else 0.
   hip=pt(side*.105,.821+bob,0);knee=pt(side*.12,.442+lift*.45,.10+foot*.58);ankle=pt(side*.12,.096+lift,foot)
   o['tube'] += [bone(hip,knee,.144*h,.13*h,cloth),bone(knee,ankle,.091*h,.093*h,skin)]
   put('body',pt(side*.12,.052+lift,foot+.059),(.109*h,.088*h,.23*h),(.21,.132,.077))
   sw=.26*math.sin(q) if walking else .05*math.sin(t*2.9+i)
   g=(.16+.14*math.sin(t*3.3+i)) if gesture and side>0 else 0
   shoulder=pt(side*.182,1.54+bob,0); elbow=pt(side*(.25+g*.52),1.25+bob+g,sw*.49+.075)
   hand=pt(side*(.27+g*.35),1.06+bob+g*1.71,sw+.08+g*.76)
   o['tube'] += [bone(shoulder,elbow,.124*h,.116*h,cloth),bone(elbow,hand,.092*h,.097*h,skin)]
   put('body',hand,(.092*h,.13*h,.099*h),skin)
 def draw(self,time,key,age=25,season=0,weather=0):
  eye=VIEWS[key][0];pv,right,up,front,lens=self.mat[key]
  o={k:[] for k in self.base}
  if key in ('growth','centuries'):
   for i in range(2+int(min(13,age/1.55))):
    x=11.6+.88*math.sin(i*2.3);z=15.-((time*.7+i*2.65)%25.4)
    self.actor(o,x,z,time,i,math.pi,True,False)
   for i in range(int(min(5,age/3.2))):
    self.actor(o,8.4+i*1.72,-13.59-.35*math.sin(i),time,i+15,-.58,False,True)
  if key in ('courtyard','few','door'):
   for i in range({'courtyard':11,'few':4,'door':2}[key]):
    a=i*2.4
    x,z=(9.55+i*.63,10.8+i*.19) if key=='door' else (11.2+2.45*math.cos(a),5.9+1.95*math.sin(a))
    self.actor(o,x,z,time,i,math.atan2(11.2-x,4.1-z),False,True)
   if key=='courtyard':
    for i in range(4):
     x,z=10.2+i*1.12,4.15-.12*i;y=land(x,z);size=1.13+.32*math.sin(i*1.3)
     o['hem'].append(inst((x,y+size*.5,z),(.78,size,.64),(.44,.392,.301),1,a=.26*i))
     o['leaf'].append(inst((x,y+size*.95,z),(.39,.37,.365),(.46,.423,.324),2,a=i))
  if weather<.35:
   for i in range(7):
    x=-18+(time*.74+i*1.48)%46;z=-19+i*.73;y=9.1+.66*math.sin(time*1.1+i*.51)
    beat=.29*math.sin(time*13.1+i*.67)
    for sg in [-1,1]:o['tube'].append(bone((x,y,z),(x+sg*.53,y+beat,z+.065),.028,.145,(.12,.21,.24)))
  for k,items in o.items():
   if items:self.table[k][2].write(f(items).tobytes())
  self.sun.use();self.sun.clear(depth=1.);self.c.enable(moderngl.DEPTH_TEST)
  p=self.sh;p['view'].write(self.light.tobytes());p['time'].value=time;p['age'].value=age;p['weather'].value=weather
  for k,(base,dyn,_) in self.table.items():
   if base and k!='river':base[1].render(moderngl.TRIANGLES,instances=len(self.base[k]))
   if o[k]:dyn[1].render(moderngl.TRIANGLES,instances=len(o[k]))
  self.fb.use();self.fb.clear(0,0,0,1);self.c.disable(moderngl.DEPTH_TEST)
  p=self.sp
  for name,value in [('side',right),('up',up),('front',front)]:p[name].value=tuple(value)
  p['lens'].value=lens;p['t'].value=time;p['rain'].value=weather
  self.sky.render();self.c.enable(moderngl.DEPTH_TEST)
  p=self.pr;p['view'].write(pv.tobytes());p['light'].write(self.light.tobytes())
  self.depth.use(0);p['shadows'].value=0;self.tex.use(1);p['swatch'].value=1
  p['eye'].value=eye;p['time'].value=time;p['age'].value=age;p['season'].value=season;p['weather'].value=weather
  for k,(base,dyn,_) in self.table.items():
   if base:base[0].render(moderngl.TRIANGLES,instances=len(self.base[k]))
   if o[k]:dyn[0].render(moderngl.TRIANGLES,instances=len(o[k]))
  return Image.frombytes('RGB',(W,H),self.fb.read(components=3,alignment=1)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
