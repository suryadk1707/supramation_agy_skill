# Agent Instructions — Antigravity & Claude Code

`voiceover-director` lives in the shared skills directory:

- **Google Antigravity path:** `.agents/skills/voiceover-director/`
- **Claude Code path:** `.claude/skills/voiceover-director/` *(via existing symlink `.claude/skills -> ../.agents/skills`)*

No extra setup or duplication is required for either agent.

---

## How to Invoke in Google Antigravity

Invoke explicitly with `/voiceover-director` or describe your task naturally:

**Audio input (MP3/WAV):**
```text
/voiceover-director
Analyze public/voiceover.mp3 and build a cinematic production plan (voice-analysis.json, continuity-bible.json, timeline.json) for a 1920x1080 30fps documentary video. Save outputs under production/my-video/.
```

**Script input (pasted text):**
```text
/voiceover-director
Turn this pasted voiceover script into a cinematic shot breakdown, continuity bible, and timeline.json with model-agnostic AI video prompts. Estimate timing at 145 WPM.

<paste script here>
```

**Combined with existing skills:**
```text
/voiceover-director /video-shotcraft /remotion-best-practices
Build a 10-second test plan from public/voiceover.mp3 using public/music.mp3 beat timing. Reuse ClipCard and shot-card camera grammar where appropriate.
```

Antigravity automatically enforces `.agents/rules/video-production.md`. If you have AI image shots, Antigravity can optionally delegate still frame generation to its built-in `image-generator` subagent using the locked prompts from `timeline.json`.

---

## How to Invoke in Claude Code

Claude Code discovers the skill via `.claude/skills/voiceover-director/SKILL.md` and enforces `CLAUDE.md`.

**Direct invocation:**
```text
Use the voiceover-director skill to analyze <audio path or pasted script> and produce voice-analysis.json, continuity-bible.json, and timeline.json under production/<slug>/.
```

**Key reminders when running in Claude Code:**
1. Follow `CLAUDE.md`: read `SKILL.md` and relevant references before acting.
2. Do not require external API keys or SDKs. Use the active model's direct audio understanding when supported, or follow the local fallback workflow in `references/voice-intelligence.md`.
3. For 3D Remotion scenes (`@remotion/three`), animate strictly with `useCurrentFrame()` (never `useFrame()`) and pass `--gl=swangle` on headless Linux.
4. Keep existing skills and compositions untouched unless the user explicitly asks to edit them.

---

## Recommended Output Directory Convention

Keep every production run isolated so existing compositions stay clean:

```text
production/<project-slug>/
├── voice-analysis.json
├── continuity-bible.json
├── timeline.json
├── prompts/
│   └── shot-prompts.md        # Optional human-readable export of prompts from timeline.json
└── notes.md                   # Optional directorial assumptions & fallback disclosures
```

When generated video/image clips are ready for Remotion rendering, place them in `public/clips/<project-slug>/` and reference them via `staticFile("clips/<project-slug>/...")` in accordance with studio rules.

---

## Constraints & Guardrails

- **No silent dependency installs:** Never run `npm install` or `pip install` automatically. Report missing optional packages (e.g., `@remotion/captions`, `faster-whisper`, or `jsonschema`) and ask first.
- **No fabricated audio timestamps:** In script-only mode, always set `timing_source: "estimated"` and keep acoustic-only fields `null`.
- **No duplicated recipes:** Reference `video-shotcraft` shot card IDs by name and `remotion-best-practices` rules by reference instead of copying them into `production/` or into this skill.
