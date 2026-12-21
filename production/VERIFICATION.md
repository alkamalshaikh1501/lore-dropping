# Production verification

| Component | Evidence |
|---|---|
| Blender Python and FFmpeg | Blender 4.3.2 rendered all 600 scene frames, with FFmpeg 7.1.5 encoding and decoding the 20-second MP4. Workbench used for the final CPU run. EEVEE verified on a single frame only. |
| faster-whisper | Local multilingual model decoded opening narration and produced word timestamps without a hosted service. |
| Remotion and Three | Locked React 19, matching Remotion 4.0.551 packages and Three 0.179.1. Runtime imports checked for ThreeCanvas, Remotion, R3F, Drei and postprocessing. Browser rendering remains a separate gate. |
| d3-geo, deck.gl and GSAP | Geodesic, Web Mercator viewport projection and animation parameter smoke tests passed. |
| Upstream skills | Remotion skills and threejs-skills source cloned. Bootstrap pins the two reviewed revisions. Four project-level skills and root AGENTS.md are committed. |
| yt-dlp and auto-editor | Isolated packages installed; CLI startup tested. Media rights and content edits need project approval and checks. |
| MediaPipe | Installed and imported; native image test blocked by missing libGLESv2.so.2 on the current host. |
| HyperFrames | Local CLI installed and version command tested. Full browser render and hosted MCP path unverified. |
| browser-use/video-use and ClipsAI | Upstreams reviewed. Video-use's standard service path requires ElevenLabs credentials; ClipsAI diarization requires its model access and a separate environment. Neither is enabled in the default runtime. |

The demo uses original Part 1 timing at 30 FPS, 16:9, 960×540. Decode passed for the whole MP4, with no black/freeze flags at the configured thresholds. The speech track aligned with source at zero measured sample offset and exceeded 0.998 correlation after adding low-level ambience. The engineered picture beats and the verified 19:57 verse were reviewed with rendered frame samples. This is a CPU-rendered demonstration, not a validated 4K/GPU or autonomous semantic regeneration profile.
