# Voice Intelligence — Antigravity-First & Model-Agnostic

This document defines how `voiceover-director` analyzes voiceover audio (MP3/WAV) using **Google Antigravity's built-in AI capabilities first**, with **zero mandatory API keys, SDKs, or external audio-analysis services**.

The contract is strictly **model-agnostic**: any audio-capable model (current or future) or local transcription workflow can populate `voice-analysis.json` as long as it conforms to [`../schemas/voice-analysis.schema.json`](../schemas/voice-analysis.schema.json).

---

## 1. Capability Order (No Mandatory External APIs)

Follow this priority order whenever an MP3/WAV voiceover file is provided:

1. **Tier 1 — Direct Audio Analysis (Primary):**
   Use the active Antigravity model directly (e.g., via `read_file` on the audio file or user-attached audio) **if and only if** the active model genuinely supports audio input in the current session.
   - Set `timing_source: "direct_audio_ai"`.
   - Record the provider/model name in `metadata` (without inventing precision it does not have).
2. **Tier 2 — Local Signal Analysis + Transcript/SRT Hybrid (Fallback):**
   If direct audio input is unavailable (or word-level timing precision is limited), extract what **can** be measured accurately on disk:
   - Container metadata (`duration_sec`, `sample_rate_hz`, `channels`, `codec`) via `ffprobe`.
   - Pause/silence intervals via `ffmpeg silencedetect`.
   - Energy/RMS curve and tempo/beats via the existing `.venv` (`librosa`, `soundfile`, `numpy`).
   - Combine with a user-supplied transcript/`.srt` (or an *optional, user-approved* local STT tool such as `faster-whisper` or `@remotion/whisper-webgpu`).
   - Set `timing_source: "hybrid_local"`.
3. **Tier 3 — Optional External Audio-Capable Model (User-Opt-In Only):**
   Only if the user explicitly configures an external audio-capable model/API or supplies exported JSON from another tool. Never require API keys or SDKs.
   - Set `timing_source: "direct_audio_ai"` (or `"manual"` if imported).
4. **Tier 4 — Script-Only Mode:**
   If no audio is provided (or audio cannot be transcribed yet), normalize the pasted script using estimated WPM pacing in [`narrative-and-scenes.md`](narrative-and-scenes.md).
   - Set `mode: "script"` and `timing_source: "estimated"`, with acoustic-only fields set to `null`.

---

## 2. What to Extract (When Supported)

Populate `voice-analysis.json`:

| Field | Direct Audio AI | Local Tools (`ffprobe`/`ffmpeg`/`librosa`) | Script-Only Mode |
|---|---|---|---|
| **Container metadata** (`duration_sec`, `sample_rate_hz`, `channels`) | Use `ffprobe` for exact values | Exact (`ffprobe`) | `audio: null` |
| **Transcript** | Verbatim speech (reconciled with script spelling if provided) | Requires user transcript/`.srt` or optional STT | Provided text |
| **Sentence timestamps** | Extracted from audio (note confidence) | From `.srt` or aligned pause map | Estimated via WPM |
| **Word timestamps** | Extracted when supported (otherwise `null` + warning) | Requires optional STT | `null` |
| **Pauses** (`micro_beat`, `breath`, `dramatic_pause`, `section_break`) | Verified against `ffmpeg silencedetect` | Exact (`ffmpeg silencedetect`) | `null` |
| **Emphasis** (stress, pitch peak, loudness, slow-down) | Extracted from audio delivery | Energy/loudness peaks only (`librosa` RMS) | `textual_cue` only |
| **Speaker changes** | Diarized turns (`spk_1`, `spk_2`, ...) | Not supported locally without diarizer | `null` |
| **Vocal emotion & delivery** | `primary_emotion`, `delivery_style`, `energy`, `valence`, `arousal` | Not supported locally (energy only) | `is_inferred: true` |

> **Honesty Rule:** If a field cannot be reliably observed with the active model or local tools, set it to `null` and add a concise note to `metadata.warnings`. **Never invent audio observations or fake millisecond timestamps.**

---

## 3. Exact Local Commands (Zero New Dependencies)

These work out of the box in the current studio environment:

```bash
# 1. Exact audio metadata (duration, sample rate, channels, codec)
ffprobe -v quiet -print_format json -show_format -show_streams "<audio_path>"

# 2. Objective pause / silence detection (adjust dB and min duration as needed)
ffmpeg -i "<audio_path>" -af silencedetect=noise=-35dB:d=0.35 -f null -

# 3. Optional background-music beat grid (existing project script)
.venv/bin/python scripts/extract_beats.py public/music.mp3 30
```

*(On Windows, substitute `.venv\Scripts\python.exe scripts\extract_beats.py public\music.mp3 30`.)*

---

## 4. Model-Agnostic Direct Audio Analysis Prompt

Use this instruction whenever analyzing audio directly with Antigravity's active audio-capable model (or any future audio-capable model):

```text
Listen carefully to the voiceover audio (exact duration from ffprobe: {{duration_sec}}s).

Return ONLY valid JSON matching schemas/voice-analysis.schema.json:
- mode: "audio" (or "audio+script" if a reference script is provided)
- timing_source: "direct_audio_ai"
- Verbatim transcript (if reference script supplied, keep exact proper-noun spelling)
- Sentence segments with start_sec and end_sec
- Word-level timestamps if reliably audible (otherwise set words: null and explain in metadata.warnings)
- Meaningful pauses >= 0.25s classified as micro_beat | breath | dramatic_pause | section_break
- Emphasized words/phrases (stress, pitch_peak, loudness, elongation, slow_down)
- Speaker registry and speaker turn changes (spk_1, spk_2, ...)
- Per-sentence emotion_delivery: primary_emotion, secondary_emotion, valence (-1..1),
  arousal (0..1), pace_wpm, energy (low | medium | high), delivery_style, is_inferred: false

Rules:
1. Never invent speech, speakers, or acoustic cues that are not present in the audio.
2. Keep all timestamps monotonically ordered inside [0, {{duration_sec}}].
3. Prefer lowering confidence (0..1) or setting a field to null over guessing.
```

---

## 5. Post-Validation Checklist

Before passing `voice-analysis.json` to Stage 2:
- `0 <= start_sec <= end_sec <= duration_sec` for every sentence, word, pause, and emphasis span.
- No negative durations or overlapping words for the same `speaker_id`.
- `timing_source` truthfully reflects the method used (`direct_audio_ai`, `hybrid_local`, `estimated`, or `manual`).
- `metadata.provider` names the actual analyzer used (e.g., `antigravity_active_model`, `local_hybrid`, `script_estimator`).
- Acoustic-only fields are `null` whenever unmeasured.
