# LORE DROPPING documentary production

The production runner keeps ingestion, narration alignment, picture decisions, rendering and release separate. The existing repository renderer and publishing workflows remain available.

## Profiles

| Profile | Components | Gate |
|---|---|---|
| Offline documentary | Blender Python, FFmpeg, faster-whisper | Timed storyboard, rendered frames, technical and editorial review |
| Motion graphics and maps | Remotion and `@remotion/three`, React Three Fiber, Drei, Three.js, postprocessing, d3-geo, deck.gl, GSAP | Locked dependencies and runtime import/projection benchmark. Browser composition and renderer need an individual integration test before use |
| Media utilities | yt-dlp, auto-editor, MediaPipe | Isolated Python env. Use approved sources, cuts and licensed models |
| Optional research | HyperFrames, video-use, ClipsAI | Keep outside the default pipeline until render or transcribe tests and service credentials are approved |

See `upstream-review.tsv` for verified repo identities and detected licenses. Check published license terms independently; repository availability does not grant commercial Remotion or GSAP rights. No paid service is needed for the offline profile. video-use's documented transcription flow uses ElevenLabs credentials. ClipsAI's diarization path requires the applicable model access. HyperFrames' local CLI and its hosted integration are separate surfaces.

## Run

Use Python 3.12, Blender 4.3+, FFmpeg with libass/libx264, Noto Naskh Arabic and DejaVu fonts, and Node 22.19+ for browser tooling. On a new host install only the profiles needed by that project. Run `npm ci` for the committed package lock. Run `node smoke.mjs` to validate the compatible JavaScript modules locally. Keep Python packages and model caches isolated.

`python pipeline.py transcribe ORIGINAL.wav WORDS.json --model /path/to/offline/model --language hi` exports word timestamps and recognition confidence. `python pipeline.py plan PLAN.json` validates frame coverage, reveal timing and religious constraints. `python pipeline.py verify PLAN.json VIDEO.mp4` checks playback decode, duration, geometry, and flags dark/frozen sequences and audio peaks. Investigate the flags and manually or with an approved multimodal verifier compare every cut to its dialogue. For Islamic shot plans, set `"prophet_depiction": false` on every shot. The validator rejects physical depictions including silhouettes. The validator does not judge whether a landscape is historically accurate or dynamically relevant.

`blender -b --python demo.py -- SCRATCH eevee` generates the verified scene layout. `workbench` provides a software-render fallback when GPU rendering is impractical. The Nuh opening uses the first 20 seconds of the supplied Part 1, with camera markers at the actual narration beats. The illustrator's archive and settlement are symbolic, with no depiction of a prophet. Use `finish-demo.sh SCRATCH` after rendering all 600 numbered PNGs from frame 1 at 30 FPS into `SCRATCH/final-frames` and obtaining the approved audio and 19:57 verse payload. Expected inputs are `audio-0.wav` and `maryam57.json` from the AlQuran Cloud Uthmani edition. Open `demo_finish.py` for the cue plan. Raw narration and render outputs are excluded from Git.

Run `bash render-demo.sh SCRATCH ORIGINAL_PART_1_AUDIO VERIFIED_19_57_JSON` for the standalone Workbench demo path with editorial set dressing. The separate media utility environment uses `requirements-media.txt`.

Frame dimensions are picked per shot budget. Use 3840×2160 or 2160×3840 only when the target composition and reference render are verified. Reframe vertical output independently. Keep a deterministic seed, source timestamps, speech review notes and render receipts for revision.

The [flood animation renderer](flood-animation/) demonstrates the stationary-camera test with separately driven water, storm sky, rainfall, and wind-bent vegetation.
