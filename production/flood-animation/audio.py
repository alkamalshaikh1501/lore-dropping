"""Procedural stereo storm sound. The surge and thunder use the render clock."""
import wave

import numpy as np
from scipy.signal import butter, sosfilt
from water import FLASH_TIME, SURGE_TIME

RATE=48000

def sound(path, seconds):
    t=np.arange(round(RATE*seconds))/RATE
    rng=np.random.default_rng(322)
    def band(lo,hi):
        x=sosfilt(butter(2,[lo,hi],btype="bandpass",fs=RATE,output="sos"),rng.normal(size=t.size))
        return np.clip(x/np.std(x),-4,4)
    opening=np.minimum(t/.35,1)
    close=np.minimum(np.maximum((seconds-t)/.5,0),1)
    rush=np.exp(-((t-SURGE_TIME-.15)/.72)**2)
    rain=band(1250,7500)
    flow=band(180,990)
    wind=band(43,190)
    thunder_time=FLASH_TIME+.42
    dt=t-thunder_time
    rumble=np.where(dt>=0,(1-np.exp(-np.maximum(dt,0)*6))*np.exp(-np.maximum(dt,0)*.91),0)
    center=.029*rain+.050*flow+.051*wind + rush*(.088*flow+.024*rain)+rumble*(.125*band(29,130)+.052*band(93,420))
    stereo=band(690,2800)*(.012+.014*rush)
    taps=np.zeros(t.size)
    for moment in rng.uniform(.11,seconds-.03,145):
        start=int(moment*RATE)
        length=min(int(.017*RATE),len(t)-start)
        rt=np.arange(length)/RATE
        taps[start:start+length]+=rng.uniform(.015,.038)*np.exp(-rt*255)*np.sin(2*np.pi*rng.uniform(820,3500)*rt)
    left=(center+stereo+taps)*opening*close
    right=(center-.75*stereo+np.roll(taps,89))*opening*close
    signal=np.tanh(np.stack([left,right],axis=-1)*1.25)*.88
    with wave.open(str(path),"wb") as wav:
        wav.setparams((2,2,RATE,0,"NONE","not compressed"))
        wav.writeframes(np.int16(signal*32767).tobytes())
