---
name: documentary-sync
description: Align LORE DROPPING narration to precise visual beats and enforce spoiler-free timing.
---

Ingest the complete approved script and original voice. Obtain word timestamps with the offline faster-whisper profile. Use exact script alignment and check low-confidence words and code switches against the recording. Preserve the original edit, with pauses and source part boundaries recorded.

For every sentence assign beat start and end, spoken cue, explicit action or subject, first allowed reveal frame, world location/time, camera intent and sound. Avoid a premature event in any foreground or background layer. A sentence about building an ark uses changing construction stages. A sentence about rising water uses measured ascent in the same geography. Each shot must pass the semantic review against the spoken words. Reframe shorts shot by shot and recheck narration after any recut.

Use the production CLI to validate the shot plan and reject gaps, unmapped beats, early reveals and incorrect output frame counts. Capture evidence at the start, midpoint and end of each shot and compare before approving it.

## Illustrated production revision

Mark Surah references for a full-screen scripture plate, source and verify exact Arabic separately, and hold the composition long enough to read. Cut off any depiction of an event before its first spoken mention. For Islamic episodes, keep physical Qur’ans and simulated scripture books out of the picture. Set `prophet_depiction: false` on every Islamic shot. Exclude all physical forms, silhouettes, shadows, and glowing figures.

Time-code actions within a shot as well as its cuts. Feed animation triggers and sound cues the same clock. Validate the original narration cue before each reveal.
