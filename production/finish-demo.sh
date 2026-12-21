#!/bin/bash
set -euo pipefail
lore=$1
root=$(dirname "$0")
python "$root/demo_finish.py" "$lore"
python "$root/pipeline.py" plan "$lore/demo-plan.json"
export XDG_CACHE_HOME="$lore/cache"
ffmpeg -nostdin -v error -y -framerate 30 -i "$lore/final-frames/%04d.png" \
    -i "$lore/audio-0.wav" -i "$lore/bed.wav" \
    -filter_complex "[0:v]eq=contrast=1.075:saturation=1.12:gamma=1.06,vignette=PI/7,ass=$lore/demo.ass:shaping=complex[v];[1:a]atrim=0:20,asetpts=PTS-STARTPTS,aresample=48000[voice];[2:a]aresample=48000[bed];[voice][bed]amix=inputs=2:duration=first:normalize=0,alimiter=limit=.97:level=0:latency=1[a]" \
    -map '[v]' -map '[a]' -t 20 -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p \
    -c:a aac -b:a 160k -movflags +faststart "$lore/LORE-DROPPING-Nuh-Opening-Demo.mp4"
python "$root/pipeline.py" verify "$lore/demo-plan.json" "$lore/LORE-DROPPING-Nuh-Opening-Demo.mp4"
