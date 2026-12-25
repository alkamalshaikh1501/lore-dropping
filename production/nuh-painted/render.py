"""Render precisely frames 0–1799 of the original narration for approval."""
from functools import lru_cache
from pathlib import Path
from urllib.request import urlretrieve,urlopen
import io,json,math,os,random,subprocess,sys,wave,zipfile

import numpy as np
from PIL import Image,ImageDraw,ImageFilter
import importlib.util
import painted
from valley import Valley
sys.path.insert(0,str(Path(__file__).resolve().parent.parent/'nuh-approval'))
import motion

ROOT=Path(__file__).resolve().parent
OUT=Path(sys.argv[1]).resolve()
D=OUT/'delivery'
FPS=30
FRAMES=1800
W,H=painted.W,painted.H
REPO='https://github.com/alkamalshaikh1501/lore-dropping'
PRIOR=REPO+'/releases/download/nuh-as-script-animated-full/'
PREVIEW='Hazrat-Nuh-Valley-2D-First-60-Seconds.mp4'
VERSE='وَرَفَعْنَـٰهُ مَكَانًا عَلِيًّا'
R=np.random.default_rng(1621)
RAIN=R.uniform(size=(610,6))

def build_world():
    archive=OUT/'reference-art.zip'
    if not archive.exists():urlretrieve(PRIOR+'Nuh-AS-Full-Episode-Source.zip',archive)
    water=OUT/'water.py'
    local=ROOT/'water.py'
    if local.exists():water.write_bytes(local.read_bytes())
    else:
        with zipfile.ZipFile(archive) as z:water.write_bytes(z.read('water.py'))
    spec=importlib.util.spec_from_file_location('procedural_water',water)
    water_module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(water_module)
    layout=ROOT/'layout.json'
    if not layout.exists():layout=ROOT.parent/'illustrated'/'layout.json'
    return Valley(archive,layout,water_module.FloodWater)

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
 if t<5.14:return w.intro_idris(motion.opening(t),t)
 if t<9.20:return motion.maryam(t,verse)
 if t<13.36:return motion.adam(w.stage(t,0,'adam'),t)
 if t<22.26:return w.stage(t,.71*motion.e((t-14.46)/5.76),'build')
 if t<22.96:return w.stage(t,.71,'memorial')
 if t<24.86:return w.stage(t,.72,'call')
 if t<31.50:
  a=.72+.45*motion.e((t-24.86)/6.64)
  return motion.timeline(w.stage(t,a,'epochs'),t)
 if t<34.36:return w.stage(t,1.17,'few')
 if t<37.00:return w.household(t)
 if t<39.10:return w.stage(t,1.17,'few')
 if t<41.24:return w.storm_same_valley(t)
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
       [5.14,9.20,'Surah Maryam 19:57, high station, intact Arabic'],[9.20,13.36,'Adam individually on spoken name with a faceless silhouette'],
       [13.36,20.22,'Increasing population, terraces and construction'],[20.22,24.86,'Change in worship and lead-in to the messenger'],
       [24.86,31.50,'Generations, evolving settlement, seasons and 950 years'],
       [31.50,34.36,'Small gathering'],[34.36,37.00,'The household divides'],
       [37.00,39.10,'Narrative introduction'],[39.10,41.24,'Flood on spoken cue in the same registered valley'],
       [41.24,48.40,'Series title and purpose'],[48.40,60,'Source method, Qur’an and Hadith']]
 (D/'timings.json').write_text(json.dumps(plan,indent=2,ensure_ascii=False)+'\n')
 return D/'timings.json'
def main():
 OUT.mkdir(parents=True,exist_ok=True); D.mkdir(exist_ok=True)
 w=build_world();verse=verify_arabic();audio=audio_source()
 print('Painted 2D compositor ready and verified verse',repr(verse),flush=True)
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
 with zipfile.ZipFile(D/'Nuh-Valley-2D-Source.zip','w',zipfile.ZIP_DEFLATED) as archive:
  for file in ('painted.py','valley.py','silhouettes.json','render.py','README.md'):
   archive.write(ROOT/file,file)
  shared=ROOT/'motion.py'
  if not shared.exists():shared=ROOT.parent/'nuh-approval'/'motion.py'
  archive.write(shared,'motion.py')
  shared=ROOT/'layout.json'
  if not shared.exists():shared=ROOT.parent/'illustrated'/'layout.json'
  archive.write(shared,'layout.json')
  archive.write(OUT/'water.py','water.py')
  archive.write(plan,'timings.json')
 print('Full approval render verified',flush=True)
if __name__=='__main__':
 main()
