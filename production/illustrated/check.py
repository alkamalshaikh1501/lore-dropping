"""Decode and verify the 20-second illustration edit and review the six narrative beats."""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

work,source,review=map(Path,sys.argv[1:4])
video=work/"Nuh-AS-Illustrated-Opening.mp4"
def call(args):
    return subprocess.check_output(args)
stats=json.loads(call(["ffprobe","-v","error","-show_streams","-of","json",str(video)]))["streams"]
v,a=stats
assert (v["width"],v["height"],v["r_frame_rate"],int(v["nb_frames"]))==(1280,720,"30/1",600)
assert abs(float(a["duration"])-20)<.025
def pcm(path):
    return np.frombuffer(call(["ffmpeg","-v","error","-i",str(path),"-map","0:a:0","-t","20",
                               "-ar","16000","-ac","1","-f","f32le","-"]),dtype=np.float32).astype(float)
raw,rendered=map(pcm,(source,video))
assert len(raw)==len(rendered)==320000
scores=[np.corrcoef(raw[160:-160],rendered[160+d:len(rendered)-160+d])[0,1] for d in range(-12,13)]
assert max(scores)>.99 and abs(np.argmax(scores)-12)<=2
assert np.max(np.abs(rendered))<.99
marks=[30,101,225,336,455,577]
expr="+".join(f"eq(n,{n})" for n in marks)
subprocess.run(["ffmpeg","-v","error","-xerror","-threads","2","-i",str(video),"-vf",
     f"select='{expr}',scale=480:270,tile=3x2","-frames:v","1","-q:v","3","-threads","1","-y",str(review)],check=True)
subprocess.run(["ffmpeg","-v","error","-xerror","-threads","2","-i",str(video),"-f","null","-"],check=True)
print(f"Verified 600 frames, 20.000s, narration correlation {max(scores):.5f}, offset {(np.argmax(scores)-12)/16000:.6f}s.")
