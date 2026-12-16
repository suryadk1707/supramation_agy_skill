# Reusing Existing Project Skills, Scripts & Remotion Infrastructure

`voiceover-director` is an **orchestrator**. It must reuse existing workspace capabilities instead of duplicating code, shot recipes, audio tools, or documentation.

---

## 1. Reuse Matrix (Verified Workspace Paths)

| Need | Existing Capability to Reuse | Exact Path | How `voiceover-director` Uses It |
|---|---|---|---|
| **Shot recipes, camera moves, transitions, openings, typography** | `video-shotcraft` (125 recipe docs, Apache-2.0) | `.agents/skills/video-shotcraft/references/shots/` | Record shot card slugs in `timeline.json` (`shotcraft_ref`); load the card + its demo TSX only when building that shot. **Never copy recipe text into this skill.** |
| **Visual craft & pacing guardrails** | `video-shotcraft` aesthetic rules | `.agents/skills/video-shotcraft/references/aesthetic-rules.md` | Reference during Stage 4 shot design (e.g., hold times, single-hero-action rule, max slam count). |
| **Music beat sync methodology** | `video-shotcraft` beat sync guide | `.agents/skills/video-shotcraft/references/music-beat-sync.md` | Snap cut frames to real beats/transients when BGM is present. |
| **Beat extraction (BPM & beat frames)** | `librosa` Python script | `scripts/extract_beats.py` | Run `.venv/bin/python scripts/extract_beats.py public/music.mp3 30` to generate `src/beats.json` and align `timeline.json` transitions. |
| **SFX discovery, CC0/CC-BY verification & download** | `video-shotcraft` Freesound CLI | `.agents/skills/video-shotcraft/assets/scripts/sfx-source.py` | Populate `sfx_cues[]` with action/material queries; download frozen MP3s to `public/audio/sfx/` via `sfx-source.py` when building. |
| **Bundled BGM options** | 5 MP3 tracks in `video-shotcraft` | `.agents/skills/video-shotcraft/assets/audio/bgm/` | Optional background music selection (check `assets/audio/ATTRIBUTION.md`). |
| **Remotion routing & best practices** | `remotion-best-practices` | `.agents/skills/remotion-best-practices/SKILL.md` | Load before creating or rendering any Remotion composition from `timeline.json`. |
| **Caption display / `.srt` / `Caption` JSON** | `remotion-captions` | `.agents/skills/remotion-captions/SKILL.md` | Map `voice-analysis.json` word/sentence timestamps to Remotion `Caption[]` JSON when subtitles are needed *(note: `@remotion/captions` must be installed separately when user approves)*. |
| **Video clip looping & framing helper** | `ClipCard.tsx` (crossfading `OffthreadVideo` wrapper) | `.agents/skills/video-shotcraft/assets/lib/ClipCard.tsx` | Copy into project when implementing `ai_video` / `stock_footage` shots that need seamless looping or card framing. |
| **Camera, shake, motion & PRNG helpers** | `video-shotcraft` helpers + project PRNG | `.agents/skills/video-shotcraft/assets/lib/helpers/` & `src/scenes/ancient-city/prng.ts` | Reuse deterministic Mulberry32 PRNG (`createRng`, `range`)—never use `Math.random()` or `Date.now()`. |
| **Geographic map animations** | `remotion-maps` | `.agents/skills/remotion-maps/SKILL.md` | Delegate `asset_mode: "map"` shots (MapLibre requires no API key). |
| **Rendering via JSON props** | `remotion-render` | `.agents/skills/remotion-render/SKILL.md` | Pass `timeline.json` via `--props=./production/<slug>/timeline.json` and pass `--gl=swangle` for headless Linux 3D scenes. |
| **Independent QA review** | `video-shotcraft` final review checklist | `.agents/skills/video-shotcraft/references/final-review.md` | Run clean-context review subagent against rendered frames, checking VO sync, continuity bible compliance, and caption legibility. |
| **AI image still generation (interactive)** | Antigravity built-in `image-generator` subagent | Runtime built-in subagent | Optional: generate `ai_image` plates or continuity reference sheets directly from `timeline.json` prompts. |
| **Optional stylized film library** | `lemo-opuscar` | `.agents/skills/lemo-opuscar/SKILL.md` | Optional only—library `~/lemo-opuscar` is not pre-cloned and carries a non-commercial restriction on style prompts. Check license before commercial use. |

---

## 2. Studio Brand & Technical Rules to Honor

From `.agents/rules/video-production.md` and `CLAUDE.md`:
- **Default resolution:** `1920x1080` at `30fps` (or `1080x1920` for Shorts/Reels).
- **Default palette:** Background `#0B0F17`, Primary `#38BDF8`, Secondary `#F59E0B`.
- **Default typography:** Inter (body), Space Grotesk (headlines).
- **Motion style:** Crisp spring physics, zero generic fade-ins, high-contrast typography.
- **10-second test rule:** Always build and render a **10-second test composition** before producing a full-length video.
- **Asset path rule:** Place rendered/external video clips and images in `public/clips/` and import via `staticFile()`.
- **3D animation rule:** Drive all `@remotion/three` animations strictly with `useCurrentFrame()` (never `useFrame()`).

---

## 3. Remotion Handoff Contract

Do **not** modify existing sample compositions (`MGMSilverLobby`, `Nalanda3D`, `NalandaGhibli`, `AncientIndianCity`, `AncientIndianCityMiniature`).

When the user explicitly asks to build the video from `timeline.json`:
1. Create a new composition (e.g., `src/scenes/<project-slug>/`) that reads `timeline.json` as input props.
2. Convert `start_sec` / `duration_sec` to exact integer frames using `fps` from `timeline.json`.
3. Map each shot's `asset_mode` cleanly:
   - `ai_video` / `stock_footage` / `3d_blender` → `<OffthreadVideo src={staticFile(shot.asset_path)} />` (or copied `ClipCard`)
   - `ai_image` → `<Img src={staticFile(shot.asset_path)} />` with subtle interpolated camera push/pan/parallax
   - `motion_graphics` → React/TSX layer using referenced `video-shotcraft` shot card
   - `3d_remotion` → `<ThreeCanvas>` driven strictly by `useCurrentFrame()`
   - `map` → `remotion-maps` component
4. Mount the voiceover track (`<Audio src={staticFile(...)} />`) and optional beat-synced BGM + SFX cues.
5. Start with a 10-second test render, inspect stills with `npx remotion still`, then proceed to full render once approved.
