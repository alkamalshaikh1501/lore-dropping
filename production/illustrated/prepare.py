"""Prepare typed verse cards and quiet water/wind from the original voice reference."""
from pathlib import Path
import json
import sys
import wave
import numpy as np
from scipy.signal import butter,sosfilt

work=Path(sys.argv[1])
record=json.loads((work/"maryam57.json").read_text())["data"]
assert record["surah"]["number"]==19 and record["numberInSurah"]==57
arabic=record["text"]
ass="""[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,DejaVu Serif,49,&H00D6E9FF,&H00FFFFFF,&H00251A10,&H80201813,-1,0,0,0,100,100,2.6,0,1,1.1,2.0,5,30,30,30,1
Style: Name,DejaVu Serif,60,&H00D6E9FF,&H00FFFFFF,&H00251A10,&H80201813,-1,0,0,0,100,100,4.0,0,1,1.2,2.1,5,30,30,30,1
Style: Small,DejaVu Sans,21,&H00D1E7FB,&H00FFFFFF,&H00251A10,&H80201813,-1,0,0,0,100,100,4.6,0,1,1.1,1.5,5,30,30,30,1
Style: Ref,DejaVu Sans,30,&H0099DBF9,&H00FFFFFF,&H00181310,&H801B1410,-1,0,0,0,100,100,4.3,0,1,.6,1,5,30,30,30,1
Style: Arabic,Noto Naskh Arabic,86,&H00E1F1FF,&H00FFFFFF,&H0013130B,&H8016130D,0,0,0,0,100,100,0,0,1,1,1.8,5,30,30,30,1
Style: Meaning,DejaVu Serif,25,&H00DDEBFA,&H00FFFFFF,&H0017130F,&H8016120D,0,0,0,0,100,100,.3,0,1,.6,1,5,30,30,30,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
cues=[
 ("0:00:00.18","0:00:02.57","Title",640,335,320,130,"THE ISLAMIC CHRONICLES"),
 ("0:00:00.48","0:00:02.57","Small",640,394,350,130,"A LORE DROPPING SERIES"),
 ("0:00:02.58","0:00:04.78","Small",640,271,235,75,"PREVIOUS EPISODE"),
 ("0:00:02.58","0:00:04.78","Name",640,358,235,75,"HAZRAT IDRIS"),
 ("0:00:02.58","0:00:04.78","Small",640,419,270,75,"ALAYHIS SALAM"),
 ("0:00:04.78","0:00:09.26","Title",640,232,230,0,"SURAH MARYAM"),
 ("0:00:04.78","0:00:09.26","Ref",640,297,220,0,"19:57"),
 ("0:00:04.90","0:00:09.26","Arabic",640,393,260,0,arabic),
 ("0:00:05.28","0:00:09.26","Meaning",640,476,270,0,"And We raised him to a high station."),
 ("0:00:09.26","0:00:13.13","Name",479,476,285,310,"HAZRAT ADAM"),
 ("0:00:09.26","0:00:13.13","Small",479,540,355,310,"ALAYHIS SALAM"),
]
for start,end,style,x,y,fade_in,fade_out,v in cues:
    ass+=rf"Dialogue: 0,{start},{end},{style},,0,0,0,,{{\pos({x},{y})\fad({fade_in},{fade_out})}}{v}"+"\n"
(work/"titles.ass").write_text(ass)
fs=24000
t=np.arange(20*fs)/fs
rng=np.random.default_rng(1957)
def noise(low,high):
    return sosfilt(butter(2,(low,high),btype="bandpass",fs=fs,output="sos"),rng.standard_normal(len(t)))
def span(a,b,attack=.5,release=.4):
    return np.minimum(np.clip((t-a)/attack,0,1),np.clip((b-t)/release,0,1))
wind=noise(130,510)
water=noise(475,2150)
bed=(.007*wind+.007*water)*span(9.26,20)
bed+=.007*noise(150,440)*span(0,4.78)
for a in (10.85,12.7,16.2,18.3):
    e=np.exp(-((t-a)/.079)**2)
    bed+=.004*e*np.sin(2*np.pi*(2180*(t-a)+1700*(t-a)**2))
with wave.open(str(work/"bed.wav"),"wb") as out:
    out.setparams((1,2,fs,0,"NONE",""))
    out.writeframes((bed*32767).astype("<i2").tobytes())
