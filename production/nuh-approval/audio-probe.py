import subprocess as s, tempfile
from pathlib import Path
from urllib.request import urlretrieve
import numpy as np
from scipy.signal import correlate
repo='alkamalshaikh1501/lore-dropping'
def pcm(path,t=0,d=72):
    cmd=['ffmpeg','-v','error','-ss',str(t),'-i',str(path),'-t',str(d),'-vn','-ac','1','-ar','8000','-f','f32le','-']
    return np.frombuffer(s.check_output(cmd),np.float32)
with tempfile.TemporaryDirectory() as folder:
    p=Path(folder)
    full=p/'ref.mp4'
    urlretrieve(f'https://github.com/{repo}/releases/download/nuh-illustrated-opening/Nuh-AS-Illustrated-Opening.mp4',full)
    ref=pcm(full,3,14);ref=ref-ref.mean()
    second=p/'second.mp4'
    urlretrieve(f'https://github.com/{repo}/releases/download/nuh-script-synchronised-one-minute/Nuh-AS-Script-Synchronised-One-Minute.mp4',second)
    ref2=pcm(second,2,14);ref2=ref2-ref2.mean()
    for job in ('nuh_long','nuh_v3'):
        dest=p/f'{job}.mp3'
        try:
            urlretrieve(f'https://raw.githubusercontent.com/{repo}/main/jobs/{job}/voice.mp3',dest)
            print(job, dest.stat().st_size)
            for expected,target,take in ((3,ref,(0,38)),(93.02,ref2,(78,55))):
                start,length=take
                sample=pcm(dest,start,length)
                if len(sample)<len(target) or len(target)<8000: continue
                c=correlate(sample,target,mode='valid',method='fft')
                sums=np.r_[0.,np.cumsum(sample.astype('f8')**2)]
                norm=np.sqrt(np.dot(target,target)*np.maximum(1e-9,sums[len(target):]-sums[:-len(target)]))
                score=c/norm
                i=int(np.argmax(score))
                print('reference',expected,'matched at',round(start+i/8000,5),'correlation',round(float(score[i]),6),flush=True)
        except Exception as ex:
            print(job,type(ex).__name__,str(ex))
