"""Verify picture cues and audio timing against the supplied opening."""
import json
import subprocess
import sys
from pathlib import Path
import numpy as np

root=Path(sys.argv[1])
mp4=root/"LORE-DROPPING-Nuh-Opening-Demo.mp4"
def audio(path,offset,duration):
    return np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-ss",str(offset),"-i",str(path),
        "-t",str(duration),"-ar","16000","-ac","1","-f","f32le","-"]),dtype=np.float32).astype(float)
a=audio(root/"audio-0.wav",0,20)
b=audio(mp4,0,20)
assert len(a)==len(b)==320000
r=float(np.corrcoef(a,b)[0,1])
assert r>.95,r
lag_test=[float(np.corrcoef(a[160:-160],b[160+i:len(b)-160+i])[0,1]) for i in range(-12,13)]
offset=(np.argmax(lag_test)-12)/16000
assert abs(offset)<.0006
assert float(np.max(np.abs(b)))<1.0
print(json.dumps({"voice_correlation":r,"sample_offset_seconds":offset,
                 "sample_peak_dbfs":float(20*np.log10(np.max(np.abs(b))))}))
choices="+".join(f"eq(n,{i})" for i in (21,96,235,332,452,576))
subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(mp4),"-an","-filter_threads","1",
                "-vf",f"select='{choices}',scale=245:138,tile=3x2","-frames:v","1","-threads","1","-q:v","7",
                "-y","work/lore-production/final-review.jpg"],check=True)
