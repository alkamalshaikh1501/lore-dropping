# Hazrat Nuh opening approval cut

This cut is limited to frames 0–1799 at 30 fps. Each shot uses a fixed camera. Scripture is typeset intact with Noto Naskh Arabic and RAQM. The verse and name sequences use drawn ornamental paths, moving light fields, and particles. The world uses independently animated geometry and GLSL materials. The only sampled illustration pixels are small repeatable material swatches. The chronology is an illustrative reconstruction.

Install Python 3.11+, NumPy, Pillow with RAQM, moderngl 5.12, glcontext 3.0, FFmpeg, the Ubuntu Noto and URW fonts, and a working EGL backend. Then run:

```sh
EGL_PLATFORM=surfaceless python render.py output
```

The renderer fetches the first sixty seconds of the verified narration track from the previously published episode. The original delivery and timing are preserved with its light existing ambience. The program checks the voice waveform and exact frame count and extracts review frames from the encoded file. An included material atlas can be placed in the output folder to reuse it. The approval render has no continuation beyond 60 seconds.
