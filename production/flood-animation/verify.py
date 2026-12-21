"""Measure independent motion in consecutive decoded frames of the locked shot."""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

path=Path(sys.argv[1])
info=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-of","json",str(path)]))
v,a=info["streams"]
assert (v["codec_name"],v["width"],v["height"],v["r_frame_rate"],int(v["nb_frames"]))==("h264",1280,720,"30/1",300)
assert abs(float(a["duration"])-10)<.025
rois={"clouds":(48,18,552,72),"water":(522,405,1195,641),
      "reeds":(50,422,259,620),"rock":(26,684,100,718)}
for seconds in (1,4.8,7.4):
    raw=subprocess.check_output(["ffmpeg","-v","error","-xerror","-ss",str(seconds),"-i",str(path),
          "-map","0:v","-frames:v","9","-pix_fmt","gray","-threads","1","-f","rawvideo","-"])
    frames=np.frombuffer(raw,dtype=np.uint8).reshape(9,720,1280).astype(np.int16)
    delta=np.abs(np.diff(frames,axis=0))
    rates={k:round(float(delta[:,y0:y1,x0:x1].mean()),3) for k,(x0,y0,x1,y1) in rois.items()}
    assert rates["water"]>2.0 and rates["reeds"]>.5 and rates["clouds"]>.35, rates
    assert rates["rock"]<rates["water"]*.7, rates
    print(f"Consecutive frames at {seconds:.1f}s. Luma motion {rates}")
raw=subprocess.check_output(["ffmpeg","-v","error","-xerror","-i",str(path),"-map","0:a","-f","f32le","-"])
audio=np.frombuffer(raw,dtype=np.float32).reshape(-1,2)
assert .04 < np.max(np.abs(audio)) < 1.0
level=lambda start,end: float(np.std(audio[round(start*48000):round(end*48000)]))
assert level(5.3,6.05)>1.2*level(3.8,4.8)
assert level(6.8,7.45)>level(3.8,4.8)
subprocess.run(["ffmpeg","-v","error","-xerror","-threads","2","-i",str(path),"-f","null","-"],check=True)
print("Verified 10.000 seconds, 300 video frames, complete decode, non-clipping stereo, and surge/thunder peaks.")
