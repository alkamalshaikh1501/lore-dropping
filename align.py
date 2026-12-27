"""Word-level timestamps for jobs/NAME/voice.mp3 -> jobs/NAME/words.json (chunked so no speech is skipped)"""
import sys,json
import numpy as np
from faster_whisper import WhisperModel, decode_audio
SR=16000
def cuts(a,lo=18,hi=28):
    """cut at the quietest 0.2 s between lo and hi seconds"""
    out=[0]; win=int(.2*SR)
    while len(a)-out[-1]>hi*SR:
        s=out[-1]+lo*SR; e=out[-1]+hi*SR
        en=[float(np.abs(a[i:i+win]).mean()) for i in range(s,e,win//4)]
        out.append(s+int(np.argmin(en))*(win//4)+win//2)
    out.append(len(a)); return out
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
for job in sys.argv[1:]:
    a=decode_audio(f"jobs/{job}/voice.mp3",sampling_rate=SR); c=cuts(a); w=[]
    for s0,s1 in zip(c,c[1:]):
        off=s0/SR
        segs,_=m.transcribe(a[s0:s1],language="hi",word_timestamps=True,condition_on_previous_text=False,beam_size=5)
        for s in segs:
            for x in s.words: w.append([round(off+x.start,2),round(off+x.end,2),x.word.strip()])
            print(round(off+s.end,1),s.text,flush=True)
    json.dump(w,open(f"jobs/{job}/words.json","w"),ensure_ascii=False)
