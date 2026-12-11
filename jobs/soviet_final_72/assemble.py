import json
from pathlib import Path
import subprocess
import sys

ffmpeg = sys.argv[1]
count = int(sys.argv[2])
job = Path(__file__).resolve().parent
meta = json.loads((job/'meta.json').read_text())
frames, fps = meta['frames'], meta['fps']
duration = frames / fps
segments = [Path(f'segments/chunk-{i:03d}.mp4') for i in range(count)]
assert all(segment.is_file() and segment.stat().st_size for segment in segments)
with open('segments.ffconcat','w') as file:
    file.write('ffconcat version 1.0\n')
    for i, segment in enumerate(segments):
        span = (frames*(i+1)//count - frames*i//count)/fps
        file.write(f"file '{segment.as_posix()}'\nduration {span:.7f}\n")
mix = (
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo,'
    'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,'
    f'apad=whole_dur={duration},asplit=2[narration][side];'
    '[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.46[fx];'
    '[fx][side]sidechaincompress=threshold=0.06:ratio=3:attack=16:release=215[quietfx];'
    '[narration][quietfx]amix=inputs=2:normalize=0:duration=first,'
    f'alimiter=limit=0.95:level=false:latency=true,atrim=duration={duration}[mix]'
)
target = 'the-soviet-unions-final-72-hours.mp4'
subprocess.run([
    ffmpeg,'-v','error','-xerror','-y','-f','concat','-safe','0','-i','segments.ffconcat',
    '-i',str(job/'voice.mp3'),'-i',str(job/'sfx.flac'),'-filter_complex',mix,
    '-map','0:v:0','-map','[mix]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000',
    '-movflags','+faststart',target
],check=True)
print(Path(target).name, Path(target).stat().st_size,'bytes')
