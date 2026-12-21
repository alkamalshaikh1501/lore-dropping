"""Build the shot plan, timed titles and a quiet physical ambience track."""
import json
from pathlib import Path
import sys
import wave

import numpy as np
from scipy.signal import butter, sosfilt

root=Path(sys.argv[1])
root.mkdir(exist_ok=True)
beats=[
 (0,77,"Greeting and reference to the previous episode","Open archival manuscript and a turning page.","Slow desk-height dolly revealing the archive.","Archive, neutral editorial setting."),
 (77,142,"Hazrat Idris Alayhis Salam","Move through carved arches with the Idris recap title.","Track toward the arch's centre.","Same archive."),
 (142,278,"The Quran says He raised him to a high station","An abstract architectural ascent accompanies Maryam 19:57.","Climb the axis between successive arches.","Symbolic light well; no physical event or person depicted."),
 (278,396,"Before that, Hazrat Adam Alayhis Salam, the first human and prophet","Archive chamber and earlier chapter title.","Hold visual continuity through the arch framing.","Archive, earlier chapter."),
 (396,497,"Humanity grew and generations passed","Widen out over an illustrative early settlement.","Elevated lateral dolly across houses and terrain.","Illustrative Wadi setting with no exact location or date claimed."),
 (497,600,"Something happened for the first time in human history","Lower moving view into a quiet lane as the narration builds suspense.","Low forward track toward the horizon.","Same settlement, without revealing the coming event."),
]
shots=[]
for a,b,spoken,visual,camera,continuity in beats:
    shots.append(dict(start_frame=a,end_frame=b,spoken_cue=spoken,visual_action=visual,
                      camera_intent=camera,continuity=continuity,source_status="Supplied Part 1 voice",
                      prophet_depiction=False,reveals=[dict(name=spoken,spoken_frame=a,first_frame=a)]))
(root/"demo-plan.json").write_text(json.dumps(dict(frames=600,fps=30,orientation="16:9",
                        islamic=True,shots=shots),indent=2)+"\n")

verse=json.loads((root/"maryam57.json").read_text())["data"]
assert verse["surah"]["number"]==19 and verse["numberInSurah"]==57
ass="""[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Main,DejaVu Serif,35,&H00D6EBFC,&H00FFFFFF,&H00191612,&H70191612,-1,0,0,0,100,100,1.15,0,1,1.6,1.6,2,30,30,70,1
Style: Note,DejaVu Sans,15,&H00D8ECFC,&H00FFFFFF,&H0017130E,&H70191612,-1,0,0,0,100,100,2.2,0,1,1.2,1.1,2,30,30,40,1
Style: Arabic,Noto Naskh Arabic,57,&H00E2F0FF,&H00FFFFFF,&H0013100D,&H8017130E,0,0,0,0,100,100,0,0,1,1.5,1.7,2,30,30,97,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
notes=[
 ("0:00:00.30","0:00:02.30","Note",r"{\fad(280,180)}THE ISLAMIC CHRONICLES"),
 ("0:00:02.62","0:00:04.64","Main",r"{\fad(220,160)}HAZRAT IDRIS ALAYHIS SALAM"),
 ("0:00:05.34","0:00:09.10","Note",r"{\fad(250,150)}SURAH MARYAM  •  19:57"),
 ("0:00:06.87","0:00:09.10","Arabic",r"{\fad(240,155)}"+verse["text"]),
 ("0:00:09.42","0:00:13.12","Main",r"{\fad(220,160)}HAZRAT ADAM ALAYHIS SALAM"),
]
for a,b,sty,v in notes:
    ass+=f"Dialogue: 0,{a},{b},{sty},,0,0,0,,{v}\n"
(root/"demo.ass").write_text(ass,encoding="utf-8")

rate=24000
t=np.arange(rate*20)/rate
rng=np.random.default_rng(196)
def noise(lo,hi):
    return sosfilt(butter(2,(lo,hi),btype="bandpass",fs=rate,output="sos"),rng.standard_normal(len(t)))
def ramp(a,b,r=.40):return np.minimum(np.clip((t-a)/r,0,1),np.clip((b-t)/r,0,1))
page=np.exp(-((t-1.20)/.36)**2)*noise(560,3300)*.020
archive=noise(115,290)*.017*ramp(0,13.6)
valley=noise(240,780)*.016*ramp(13.03,20)
bed=(page+archive+valley)*ramp(0,20)
with wave.open(str(root/"bed.wav"),"wb") as out:
    out.setparams((1,2,rate,0,"NONE",""));out.writeframes((bed*32767).astype("<i2").tobytes())
