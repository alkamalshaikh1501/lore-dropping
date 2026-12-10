from pathlib import Path
import json
import subprocess
import sys
import wave
from array import array
from hashlib import sha256

RATE=48000
CHANNELS=2
ROOT=Path(__file__).resolve().parent

def run(*args):
    subprocess.run(args,check=True)

def read(*args):
    return subprocess.check_output(args)

def transform(raw, points):
    for (start,new_start),(end,new_end) in zip(points,points[1:]):
        left,right=round(start*RATE),round(end*RATE)
        old_size=right-left
        new_size=round(new_end*RATE)-round(new_start*RATE)
        # Signed 16-bit stereo. Put boundaries in the quiet between phrases.
        segment=raw[left*4:right*4]
        if len(segment)<old_size*4:
            segment=segment.ljust(old_size*4,b'\x00')
        factor=old_size/new_size
        if abs(factor-1)>.0001:
            result=subprocess.run(
                ['ffmpeg','-v','error','-f','s16le','-ar',str(RATE),'-ac',str(CHANNELS),'-i','pipe:0',
                 '-af',f'atempo={factor:.9f},apad=whole_len={new_size},atrim=end_sample={new_size}',
                 '-f','s16le','pipe:1'],input=segment,stdout=subprocess.PIPE,check=True)
            segment=result.stdout
        assert len(segment)==new_size*4
        yield segment

def video_hash(path):
    return read('ffmpeg','-v','error','-i',str(path),'-map','0:v:0','-c','copy','-f','hash','-')

def main(kind):
    points=json.loads((ROOT/'sync.json').read_text())[kind]
    source=Path(f'{kind}.mp4')
    out=Path(f'idris-{kind}-voice-synced.mp4')
    raw=read('ffmpeg','-v','error','-i',f'{kind}-voice.mp3','-ar',str(RATE),'-ac',str(CHANNELS),'-f','s16le','-')
    with wave.open(f'{kind}-adjusted.wav','wb') as wav:
        wav.setparams((CHANNELS,2,RATE,0,'NONE','not compressed'))
        for pcm in transform(raw,points):
            wav.writeframesraw(pcm)
    duration=points[-1][1]
    mix=f'[1:a]loudnorm=I=-14:TP=-1.5,apad=whole_dur={duration},asplit[v1][v2];[2:a]volume=0.55[s];[s][v2]sidechaincompress=threshold=0.04:ratio=6:attack=15:release=300[sd];[v1][sd]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,atrim=0:{duration}[a]'
    run('ffmpeg','-y','-v','error','-i',str(source),'-i',f'{kind}-adjusted.wav','-i',f'{kind}-sfx.wav','-filter_complex',mix,
        '-map','0:v:0','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',str(out))
    assert video_hash(source)==video_hash(out),'The video packets changed'
    probe=json.loads(read('ffprobe','-v','error','-show_entries','format=duration','-of','json',str(out)))
    assert abs(float(probe['format']['duration'])-duration)<.04
    print(f'{out} verified with identical video packets')

if __name__=='__main__':
    main(sys.argv[1])
