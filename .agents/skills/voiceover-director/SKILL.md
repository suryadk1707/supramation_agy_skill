---
name: voiceover-director
description: Direct a cinematic video production plan and Remotion-ready timeline from either an uploaded voiceover audio file (MP3/WAV) or a pasted voiceover script. Uses Antigravity's active model directly for audio analysis when supported (transcript, timestamps, pauses, emphasis, speaker changes, vocal emotion/delivery) with model-agnostic local audio-analysis fallbacks (ffprobe, ffmpeg silencedetect, librosa) and no mandatory external API keys or SDKs. Groups narration into meaningful cinematic scenes (not one scene per sentence), builds a visual continuity bible, compiles model-agnostic AI video/image prompts, routes each shot to the best medium (AI video, AI image, stock, motion graphics, 3D), and produces structured JSON artifacts (voice-analysis.json, continuity-bible.json, timeline.json) while reusing video-shotcraft, remotion-best-practices, and librosa beat extraction.
---

# Voiceover Director

A directorial orchestration skill that turns a **voiceover audio file (MP3/WAV)** or a **pasted voiceover script** into a cohesive, timestamped, continuity-locked cinematic production plan ready to execute with this studio's existing Remotion, `video-shotcraft`, and audio tooling.

## Non-Negotiable Principles

1. **Dual-input parity:** Handle both MP3/WAV audio and pasted scripts through the same downstream schema (`voice-analysis.json` → `continuity-bible.json` → `timeline.json`). Mark audio-only fields explicitly when running in script-only mode—never fabricate acoustic data.
2. **Semantic scenes, never 1-sentence-1-scene:** Group consecutive lines into dramatic beats driven by **location shift, subject shift, time jump, or emotional turn**. A scene may contain 1 to 6+ shots; each shot serves a clear visual purpose.
3. **Continuity before prompts:** Lock `continuity-bible.json` (characters, locations, hero objects, lighting scheme, color palette, visual style) *before* compiling any shot prompt.
4. **Reuse before building:** Do not duplicate shot recipes, SFX tools, beat tracking, or Remotion markup guides. Always reuse the existing project skills and scripts documented in [`references/remotion-and-skill-reuse.md`](references/remotion-and-skill-reuse.md).
5. **Antigravity-first, model-agnostic voice intelligence:** Use the active Antigravity model's direct audio understanding first when supported. Require **no** separate API key, SDK, or external audio-analysis service. If direct audio understanding is unavailable, disclose the limitation clearly and fall back to local tools (`ffprobe`, `ffmpeg`, `librosa`, optional user-supplied transcript/`.srt`). Follow [`references/voice-intelligence.md`](references/voice-intelligence.md).
6. **Respect studio rules:** Build and render a **10-second test composition** before any full-length render; snap music cuts to `src/beats.json` via `scripts/extract_beats.py`; place external clips in `public/clips/` and load via `staticFile()`; drive 3D animations strictly with `useCurrentFrame()` (never `useFrame()`); pass `--gl=swangle` for headless Linux 3D renders.

## Input Modes

| Input | Mode | How Timing & Delivery Are Obtained |
|---|---|---|
| MP3 / WAV voiceover file | `audio` | Probe duration/format with `ffprobe`; analyze directly using Antigravity's active model if it supports audio input (`timing_source: "direct_audio_ai"`), or fall back transparently to local analysis (`ffprobe` + `ffmpeg silencedetect` + `librosa` + optional transcript/SRT, `timing_source: "hybrid_local"`). Never invent audio observations or timestamps. |
| Pasted voiceover script | `script` | Normalize text into clauses/paragraphs, estimate spoken duration from configurable WPM (default `145` WPM), infer *implied* narrative tone/energy, set acoustic-only fields to `null`, and mark `timing_source: "estimated"`. |

If the user supplies **both** audio and a script, use **audio** for timing/pauses/emphasis/delivery and the **script** for spelling accuracy and proper nouns (`mode: "audio+script"`).

## Workflow Overview

Execute these stages in order. Write all run outputs into a dedicated folder such as `production/<project-slug>/` (never overwrite existing Remotion compositions in `src/scenes/` unless explicitly asked).

### Stage 1 — Ingest & Voice Intelligence
- Detect input mode (`audio`, `script`, or `audio+script`).
- For `audio` / `audio+script`:
  - Read [`references/voice-intelligence.md`](references/voice-intelligence.md).
  - Run `ffprobe` for exact container duration, codec, channels, and sample rate.
  - **Primary path:** If the active Antigravity model supports direct audio input, inspect/listen to the audio directly (e.g., via `read_file` or attached audio) and extract transcript, word/sentence timestamps, pauses, emphasis, speaker changes, and vocal emotion/delivery (`timing_source: "direct_audio_ai"`). Mark any unverified or approximate fields honestly with `confidence` / `warnings`.
  - **Fallback path:** If direct audio understanding is unavailable, **do not invent observations**. Disclose the limitation clearly, extract local acoustic signals (`ffmpeg silencedetect` pause map, optional `librosa` RMS energy/tempo), and combine with a user-supplied transcript/`.srt` (`timing_source: "hybrid_local"`) or switch cleanly to `mode: "script"` if requested.
- For `script`:
  - Normalize the script and run narrative pacing analysis with estimated durations (`timing_source: "estimated"`).
- **Output:** `voice-analysis.json` conforming to [`schemas/voice-analysis.schema.json`](schemas/voice-analysis.schema.json).

### Stage 2 — Narrative Arc & Meaningful Scene Breakdown
- Read [`references/narrative-and-scenes.md`](references/narrative-and-scenes.md).
- Map the overall emotional progression (e.g., hook → setup → rising tension → turning point → climax → resolution).
- Group transcript segments into **meaningful cinematic scenes** (not one scene per sentence).
- Assign each shot an **asset mode** (`ai_video`, `ai_image`, `stock_footage`, `motion_graphics`, `3d_remotion`, `3d_blender`, or `map`).
- If background music is provided (`public/music.mp3`), run the existing beat extractor before locking cut frames:
  ```bash
  .venv/bin/python scripts/extract_beats.py public/music.mp3 30
  ```
  (On Windows: `.venv\Scripts\python.exe scripts\extract_beats.py public\music.mp3 30`.)

### Stage 3 — Visual Continuity Bible
- Read [`references/continuity-and-cinematography.md`](references/continuity-and-cinematography.md).
- Define locked IDs for every recurring character, location, hero object/prop, lighting setup, color palette, typography pairing, and visual style.
- Include explicit **do / do-not** visual drift guards and reference-image slots.
- Respect channel brand defaults from `.agents/rules/video-production.md` / `CLAUDE.md` when the user has not specified a custom look.
- **Output:** `continuity-bible.json` conforming to [`schemas/continuity-bible.schema.json`](schemas/continuity-bible.schema.json).

### Stage 4 — Shot Design & Model-Agnostic Prompt Compilation
- For each shot inside every scene, specify:
  - Exact duration (`duration_sec` and `duration_frames` at target `fps`)
  - Camera movement, framing/composition, and lens language (focal length / DoF / perspective)
  - Lighting, atmosphere, color accents, and transition in/out
  - Reference `video-shotcraft` shot card names when a motion-graphic or camera move maps to an existing recipe (do **not** copy recipe text into this skill)
- Read [`references/prompt-compiler.md`](references/prompt-compiler.md) and compile a detailed, **model-agnostic** prompt (plus negative prompt, aspect ratio, motion intensity, and continuity IDs) for every shot that requires `ai_video` or `ai_image`.

### Stage 5 — Production Timeline Compilation
- Assemble all scenes, shots, voiceover spans, beat-snapped transition frames, SFX cues, caption references, continuity links, and asset paths into `timeline.json`.
- Validate mentally (or with available JSON validator) against [`schemas/timeline.schema.json`](schemas/timeline.schema.json).
- **Output:** `timeline.json` and a human-readable shot list / prompt pack if requested.

### Stage 6 — Reuse & Remotion Handoff
- Read [`references/remotion-and-skill-reuse.md`](references/remotion-and-skill-reuse.md).
- Load `remotion-best-practices` when turning `timeline.json` into Remotion code.
- Load `video-shotcraft` for shot cards, `aesthetic-rules.md`, Freesound SFX (`sfx-source.py`), and final review (`final-review.md`).
- Load `remotion-captions` when rendering subtitles from timestamps.
- Always build and render a **10-second test composition** before any full-length render.

## Reference Map

| Task | Read |
|---|---|
| Audio ingestion, Antigravity-first Voice Intelligence & local fallbacks | [`references/voice-intelligence.md`](references/voice-intelligence.md) |
| Emotional arc, semantic scene grouping, asset-mode routing | [`references/narrative-and-scenes.md`](references/narrative-and-scenes.md) |
| Continuity bible, shot composition, lens/camera/lighting/transitions | [`references/continuity-and-cinematography.md`](references/continuity-and-cinematography.md) |
| Model-agnostic video/image prompt structure & continuity injection | [`references/prompt-compiler.md`](references/prompt-compiler.md) |
| Reusing `video-shotcraft`, `remotion-best-practices`, `librosa`, helpers | [`references/remotion-and-skill-reuse.md`](references/remotion-and-skill-reuse.md) |
| Invocation instructions for Antigravity and Claude Code | [`references/agent-instructions.md`](references/agent-instructions.md) |
| JSON schema: voice/script analysis | [`schemas/voice-analysis.schema.json`](schemas/voice-analysis.schema.json) |
| JSON schema: visual continuity bible | [`schemas/continuity-bible.schema.json`](schemas/continuity-bible.schema.json) |
| JSON schema: timestamped production timeline | [`schemas/timeline.schema.json`](schemas/timeline.schema.json) |
| Worked example: MP3/WAV audio input | [`examples/audio-input-workflow.md`](examples/audio-input-workflow.md) |
| Worked example: pasted script input | [`examples/script-input-workflow.md`](examples/script-input-workflow.md) |
