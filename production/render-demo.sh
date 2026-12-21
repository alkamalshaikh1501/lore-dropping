#!/bin/bash
# Usage: render-demo.sh SCRATCH ORIGINAL_PART_1_AUDIO VERIFIED_19_57_JSON
set -euo pipefail
root=$(cd "$(dirname "$0")" && pwd)
scratch=$(realpath -m "$1")
mkdir -p "$scratch/final-frames"
cp "$2" "$scratch/audio-0.wav"
cp "$3" "$scratch/maryam57.json"
export XDG_CACHE_HOME="$scratch/cache"
export BLENDER_USER_CONFIG="$scratch/config"
export LIBGL_ALWAYS_SOFTWARE=1
blender -b -t 2 --python-exit-code 1 --python "$root/demo.py" -- "$scratch" workbench
blender -b "$scratch/opening.blend" -t 2 --python-exit-code 1 \
  --python "$root/polish.py" \
  --python-expr 'import bpy; s=bpy.context.scene; s.render.engine="BLENDER_WORKBENCH"; s.render.resolution_percentage=75; s.display.render_aa="FXAA"' \
  -o "$scratch/final-frames/" -F PNG -a
bash "$root/finish-demo.sh" "$scratch"
