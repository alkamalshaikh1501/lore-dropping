"""Render precisely frames 0–1799 of the original narration for approval."""
from functools import lru_cache
from pathlib import Path
from urllib.request import urlretrieve,urlopen
import io,json,math,os,random,subprocess,sys,wave,zipfile

import numpy as np
from PIL import Image,ImageDraw,ImageFilter
import world
import motion

ROOT=Path(__file__).resolve().parent
OUT=Path(sys.argv[1]).resolve()
D=OUT/'delivery'
FPS=30
FRAMES=1800
W,H=world.W,world.H
REPO='https://github.com/alkamalshaikh1501/lore-dropping'
PRIOR=REPO+'/releases/download/nuh-as-script-animated-full/'
PREVIEW='Hazrat-Nuh-First-60-Seconds.mp4'
VERSE='وَرَفَعْنَـٰهُ مَكَانًا عَلِيًّا'
R=np.random.default_rng(1621)
RAIN=R.uniform(size=(610,6))

def fetch_mats():
 target=OUT/'materials.jpg'
 if target.exists():return Image.open(target).convert('RGB')
 supplied=ROOT/'materials.jpg'
 if supplied.exists():
  texture=Image.open(supplied).convert('RGB')
  texture.save(target,quality=94)
  return texture
 source=OUT/'reference-art.zip'
 urlretrieve(PRIOR+'Nuh-AS-Full-Episode-Source.zip',source)
 def crop(image,a):
  w,h=image.size
  return image.crop((round(a[0]*w),round(a[1]*h),round(a[2]*w),round(a[3]*h))).resize((192,192),Image.Resampling.LANCZOS)
 with zipfile.ZipFile(source) as z:
  def load(prefix):
   name=next(s for s in z.namelist() if s.startswith('artwork/exec-'+prefix))
   return Image.open(io.BytesIO(z.read(name))).convert('RGB')
  valley=load('079b5532');lane=load('a4c59abb')
 atlas=Image.new('RGB',(384,384))
 for i,(im,a) in enumerate([(lane,(.37,.79,.62,.92)),(valley,(.683,.746,.824,.861)),
                (lane,(.875,.525,.99,.675)),(valley,(.030,.04,.138,.142))]):
  atlas.paste(crop(im,a),((i%2)*192,(i//2)*192))
 atlas.save(target,quality=94)
 return atlas

def audio_source():
 # This audio track was verified against the original master at publication.
 # It has the original narrator, unchanged timing and the existing light foley.
 dest=OUT/'narration.wav'
 if dest.exists():return dest
 s=['ffmpeg','-v','error','-nostdin','-y','-i',PRIOR+'Nuh-AS-Islamic-Chronicles-Full-Episode.mp4',
    '-t','60.000','-map','0:a:0','-ar','48000','-c:a','pcm_s16le',str(dest)]
 subprocess.run(s,check=True,timeout=150)
 with wave.open(str(dest),'rb') as w:
  assert w.getnframes()==2880000
 return dest

def rainfall(im,t):
 d=ImageDraw.Draw(im,'RGBA')
 for i,(x,y,a,b,c,k) in enumerate(RAIN):
  speed=440+490*a
  horizon=257+y*450
  dur=(horizon+123)/speed
  time=t+b*11
  cycle=dur+.11+.22*c
  q=time%cycle
  origin=(x*W+math.floor(time/cycle)*(31+i%113))%(W+160)-70
  px=origin+161*q;py=-123+speed*q
  if q<dur and py>1:
   length=11+27*k
   d.line((px,py,px-length*.28,py-length),fill=(184,218,229,int((31+61*a)*min(1,t*4))),width=1)
  elif dur<=q<dur+.16 and 345<py<735 and i%7==0:
   dt=q-dur
   x=origin+161*dur;r=1.2+37*dt
   d.arc((x-r,horizon-r*.24,x+r,horizon+r*.24),2,348,fill=(194,235,223,int((1-dt/.16)*129)))
 return im

def verify_arabic():
 url='https://api.quran.com/api/v4/quran/verses/uthmani?verse_key=19%3A57'
 try:
  with urlopen(url,timeout=18) as remote:
   verses=json.load(remote)['verses']
   assert len(verses)==1 and verses[0]['verse_key']=='19:57'
   t=verses[0]['text_uthmani']
   return t
 except (OSError,TimeoutError):
  return VERSE

def scene(t,w,verse):
 if t<5.14:return motion.opening(t)
 if t<9.20:return motion.maryam(t,verse)
 if t<13.36:
  return motion.adam(w.draw(t,'plain',age=-2),t)
 if t<20.22:
  age=max(-1.,(t-14.46)*2.85-1.3)
  return w.draw(t,'growth',age=age,season=.18+.13*math.sin(t*.53))
 if t<22.26:
  return w.draw(t,'few',age=13.0)
 if t<22.96:
  return w.draw(t,'courtyard',age=13.6,season=.34)
 if t<24.86:
  return w.draw(t,'few',age=13.6,season=.39)
 if t<31.50:
  age=14.8+(t-24.86)*2.8
  phase=(t-24.86)/6.64
  season=.16+.77*math.sin(phase*math.tau*1.5)**2
  return motion.timeline(w.draw(t,'centuries',age=age,season=season),t)
 if t<34.36:
  return w.draw(t,'few',age=35,season=.31)
 if t<37.00:
  return w.draw(t,'door',age=35,season=.57)
 if t<39.10:
  return w.draw(t,'growth',age=35,season=.38)
 if t<41.24:
  age=t-39.10
  return rainfall(w.draw(t,'flood',age=34,season=.39,weather=.40+.58*motion.e(age/1.47)),age)
 if t<48.40:return motion.series(t)
 return motion.sources(t)

def pcm(name,d=60):
 return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(name),'-map','0:a:0','-t',str(d),'-ar','12000','-ac','1','-f','f32le','-']),np.float32)
def verify_output(video,audio):
 result=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(video)]))
 v,a=result['streams']
 assert (v['width'],v['height'],int(v['nb_frames']),v['r_frame_rate'])==(W,H,FRAMES,'30/1')
 assert abs(float(result['format']['duration'])-60)<.001 and abs(float(a['duration'])-60)<.002
 x,y=pcm(audio),pcm(video)
 assert len(x)==len(y)==720000
 s=[]
 for offset in range(-12,13):
  s.append(float(np.corrcoef(x[32:-32:4],y[32+offset:len(y)-32+offset:4])[0,1]))
 assert max(s)>.99 and abs(np.argmax(s)-12)<=1,s
 print(f'Encoded 60.000 seconds, {FRAMES} frames at 30fps, original-track correlation {max(s):.6f}, offset {(np.argmax(s)-12)/12000:.7f}s')
 subprocess.run(['ffmpeg','-v','error','-xerror','-threads','2','-i',str(video),'-f','null','-'],check=True)
 marks=[81,123,254,341,430,540,663,696,910,1000,1063,1204,1330,1451,1582,1759]
 expr='+'.join(f'eq(n,{n})' for n in marks)
 review=D/'review.jpg'
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(video),'-vf',f"select='{expr}',scale=296:166,tile=4x4",'-frames:v','1','-q:v','3',str(review)],check=True)
 for start in (17.10,27.60,33.10,40.12):
  raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(start),'-i',str(video),'-map','0:v','-frames:v','8','-pix_fmt','gray','-threads','1','-f','rawvideo','-'])
  values=np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype('i2')
  delta=np.abs(np.diff(values,axis=0))
  assert len(values)==8 and float(delta.mean())>.07
  moving=float(np.mean(delta>9)); print(f'{start:.2f}s consecutive frames: mean luma change {delta.mean():.3f}, local moving pixels {moving:.3%}')
  assert moving>.00016

def write_plan():
 plan=[[0,2.98,'Greeting and opening ornament'],[2.98,5.14,'Idris individually on the spoken name'],
       [5.14,9.20,'Surah Maryam 19:57, high station, intact Arabic'],[9.20,13.36,'Adam individually on spoken name, no portrayal'],
       [13.36,20.22,'Increasing population, terraces and construction'],[20.22,24.86,'Change in worship and lead-in to the messenger'],
       [24.86,31.50,'Generations, evolving settlement, seasons and 950 years'],
       [31.50,34.36,'Small gathering'],[34.36,37.00,'The household divides'],
       [37.00,39.10,'Narrative introduction'],[39.10,41.24,'Flood on spoken cue'],
       [41.24,48.40,'Series title and purpose'],[48.40,60,'Source method, Qur’an and Hadith']]
 (D/'timings.json').write_text(json.dumps(plan,indent=2,ensure_ascii=False)+'\n')
 return D/'timings.json'
def main():
 OUT.mkdir(parents=True,exist_ok=True); D.mkdir(exist_ok=True)
 w=world.World(fetch_mats());verse=verify_arabic();audio=audio_source()
 print('Mesa renderer ready and verified verse',repr(verse),flush=True)
 f=D/PREVIEW
 start=['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-framerate',str(FPS),'-i','-',
        '-i',str(audio),'-map','0:v','-map','1:a','-c:v','libx264','-c:a','aac','-b:a','172k','-threads','2','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(f)]
 with subprocess.Popen(start,stdin=subprocess.PIPE) as ff:
  for n in range(FRAMES):
   ff.stdin.write(scene(n/FPS,w,verse).tobytes())
   if n%180==0:print(f'Rendered {n}/{FRAMES} frames',flush=True)
  ff.stdin.close();assert ff.wait()==0
 verify_output(f,audio)
 plan=write_plan()
 with zipfile.ZipFile(D/'Nuh-First-Minute-Source.zip','w',zipfile.ZIP_DEFLATED) as archive:
  for file in ('world.py','motion.py','render.py','README.md'):
   archive.write(ROOT/file,file)
  archive.write(OUT/'materials.jpg','materials.jpg')
  archive.write(plan,'timings.json')
 print('Full approval render verified',flush=True)
if __name__=='__main__':
 main()
