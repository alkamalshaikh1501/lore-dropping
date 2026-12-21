#!/bin/bash
set -euo pipefail
root=$(cd "$(dirname "$0")" && pwd)
cd "$root"
for tool in blender ffmpeg ffprobe node npm; do command -v "$tool" >/dev/null; done
npm ci --no-audit --no-fund
node smoke.mjs
python3 -m venv .venv
.venv/bin/pip install 'faster-whisper==1.2.1' 'numpy<3' 'scipy<2'
mkdir -p .cache/upstream
sync_skills() {
    local name=$1 repo=$2 revision=$3 dir
    dir=".cache/upstream/$name"
    if [[ ! -d "$dir/.git" ]]; then git clone --no-checkout "$repo" "$dir"; fi
    git -C "$dir" fetch --quiet --depth 1 origin "$revision"
    git -C "$dir" checkout --quiet --detach "$revision"
}
sync_skills remotion https://github.com/remotion-dev/skills 2d814248b8204fd4ee081ec67a8d334f020a3b88
sync_skills three https://github.com/CloudAI-X/threejs-skills 0e181866f095b5f06d005133876e926515390d95
echo "Verified production dependencies. Download an approved Whisper model separately."
