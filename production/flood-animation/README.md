# LORE DROPPING flood animation

A ten-second visual and sound demonstration for the flood mention in the Nuh documentary. The camera stays fixed. In an episode, place the insert at the approved spoken flood cue and use the original narration track. This standalone demo carries the storm mix.

## Render and verify

Use Python 3.10 or newer and FFmpeg with libx264. Install the three Python dependencies from requirements.txt in your project's Python environment. Put the supplied artwork from the source bundle in `assets/`.

```sh
python render.py build
python verify.py build/Lore-Dropping-Flood-Animation.mp4
```

The MP4 is 1280×720 at 30 fps. Use `--preview` for four review frames and `--frames N` to benchmark a shorter clip.

## Scene components

- The terrain is cropped from the approved painterly flood artwork. The original mountains and distant farmland anchor the locked view.
- Separate sky textures move and reveal each other through evolving cloud opacity and storm lighting.
- The renderer shades an analytic directional wave field with moving shear, surface normals, capillary ripples, crest breakup, advancing shore coverage, and spray emitted from the crest mask. It uses a perspective projection of the surface and an authored bank profile. It does not solve a 3D fluid volume or calculate erosion.
- Wind deforms individual reed clumps around grounded roots. Rain is depth-scaled and generates ripples at water contact. The stereo mix shares the surge and lightning timings defined in `water.py`.

The asset bundle contains the original technique reference as a terrain input and generated art plates for this composition. No human figure, physical Qur’an, or religious lettering appears.
