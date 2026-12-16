# THE LAST STARKEEPER — Director's Shot & Prompt Pack

- **Format:** 1920×1080 @ 30fps · 30.0s exact (`900` frames)
- **Mode:** Script-only (`timing_source: "estimated"`, 124 WPM theatrical cadence aligned to your 5 chapter marks)
- **Visual Direction:** Premium theatrical painterly 2.5D/3D hybrid feature animation — deep midnight `#0B0F17`, celestial cyan `#38BDF8`, ancient amber-gold `#F59E0B`
- **Structure:** 5 semantic scenes · 10 cinematic shots · 0 childish tropes · 0 slideshow cuts

---

## Scene Breakdown Summary

| Scene | Window | Frames | Arc Beat | Shots | Key Visual Transition |
|---|---|---:|---|---|---|
| `scn_01` — The Silent Kingdom | `00:00–00:05` | `0–150` | `hook` | `sh_01_01` (3.0s) · `sh_01_02` (2.0s) | J-cut into dark hush |
| `scn_02` — The Fall | `00:05–00:10` | `150–300` | `setup` | `sh_02_01` (2.6s) · `sh_02_02` (2.4s) | **Match cut:** lone star → Mara's brass lantern |
| `scn_03` — The Discovery | `00:10–00:16` | `300–480` | `development` | `sh_03_01` (3.0s) · `sh_03_02` (3.0s) | Cut on action toward fingertips |
| `scn_04` — The Revelation | `00:16–00:23` | `480–690` | `climax` | `sh_04_01` (3.2s) · `sh_04_02` (3.8s) | Flash cut on ignition → L-cut wind into summit |
| `scn_05` — The Epic Promise | `00:23–00:30` | `690–900` | `resolution` | `sh_05_01` (3.4s) · `sh_05_02` (3.6s) | Clean title hold (`Space Grotesk`, ≥1.6s) |

---

## Shot-by-Shot Video Generation Prompts

All full structured prompts, negative prompts, continuity anchor IDs, lens language, lighting IDs, and SFX cues are stored canonically in [`timeline.json`](timeline.json) and linked to [`continuity-bible.json`](continuity-bible.json).

### Notes for Asset Generation & Remotion Assembly
1. Generate shots `sh_01_01` through `sh_05_01` (plus the **text-free background plate** for `sh_05_02`) using your preferred video model, placing finalized clips under `public/clips/the-last-starkeeper/`.
2. Render the final title card **`THE LAST STARKEEPER`** inside Remotion (`motion_graphics` layer, `Space Grotesk`, referencing `video-shotcraft`'s `letterspace-materialize` recipe) — never let an AI video generator bake text into the pixels.
3. For SFX, reuse `.agents/skills/video-shotcraft/assets/scripts/sfx-source.py` with the `sfx_cues[].query` entries inside `timeline.json`.
4. Per studio rules, build and render a **10-second test composition** (e.g., `scn_01` + `scn_02`, 300 frames at 30fps) before assembling the full 30-second cut.
5. Once real voiceover audio is recorded, re-run Stage 1 in `audio+script` mode and update `start_sec` / `duration_sec` / `start_frame` / `duration_frames` inside `timeline.json` without changing the continuity bible or shot prompts.
