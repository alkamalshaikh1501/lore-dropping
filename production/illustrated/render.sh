#!/bin/bash
set -euo pipefail
assets=$(realpath "$1")
voice=$(realpath "$2")
root=$(cd "$(dirname "$0")" && pwd)
name=Nuh-AS-Illustrated-Opening.mp4
export OPENBLAS_NUM_THREADS=1
export XDG_CACHE_HOME="$assets/cache"
python "$root/prepare.py" "$assets"
python "$root/animate.py" "$assets" |
  ffmpeg -nostdin -v error -y -progress "$assets/progress.txt" -stats_period 4 \
    -f rawvideo -pix_fmt bgr24 -s 1280x720 -framerate 30 -i - \
    -i "$voice" -i "$assets/bed.wav" -filter_complex_threads 1 \
    -filter_complex "[0:v]ass=$assets/titles.ass:shaping=complex[v];[1:a]atrim=0:20,asetpts=PTS-STARTPTS,aresample=48000[voice];[voice][2:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.97:level=0:latency=1[a]" \
    -map '[v]' -map '[a]' -t 20 -c:v libx264 -preset veryfast -crf 17 -threads 2 \
    -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "$assets/$name"
