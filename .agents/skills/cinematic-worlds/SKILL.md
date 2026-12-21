---
name: cinematic-worlds
description: Build scene-specific 3D sets, physical effects, camera choreography and map sequences for LORE DROPPING.
---

Start from the dialogue beat and research its terrain, date, building materials and continuity. Keep an asset list with provenance and uncertainty. Build landscapes, erosion, buildings and terrain with procedural instancing and repeatable seeds. Give scenes layered depth, stable sun direction, physically plausible material response, atmosphere and detailed foregrounds only where they serve the beat. Use independently composed coverage in 16:9 and 9:16.

Use Blender Python with procedural geometry, shaders, camera rigs and keyed animation. Bake weather/water/fire where relevant; cache the simulation and benchmark the densest shot at its intended delivery rate. Design aerial moves, orbital paths, low tracking, macro focus and practical lens choices from editorial intent. Avoid unmotivated movements and decorative effects. Use d3-geo for geographic projections and deck.gl for separate map layers; verify projection, territorial uncertainty and historical borders.

For Islamic episodes follow AGENTS.md. Exclude all physical forms of prophets, including silhouettes, glowing figures, and shadows. Historical or symbolic illustrative sets must not imply documented locations or events.

## Illustrated production revision

Choose the rendering medium after a look test. Build layered compositions and a per-scene color script, and make vegetation, water, fabric or ordinary activity move independently of the camera when narratively relevant. Keep a location continuous while its subject continues. Story-driven visual growth is preferable to generic cutaways.

Construct the scene as a system of independent environmental and character components. Use illustrated textures and art-directed depth. Drive human and animal poses with rigs, joint motion, contact, and readable weight shifts. Assign vegetation, fabric, weather, lighting, and water distinct movement controls. For flood shots drive the waterline, wave shape, whitewater, and rainfall interaction from the same scene clock as the sound. Use the flood renderer as the reference implementation. Produce a stationary-camera pass to show local movement before adding cinematic camera work.
