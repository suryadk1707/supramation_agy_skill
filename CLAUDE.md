# Supramation Studio — Claude Code Instructions

This workspace works cleanly in **both Google Antigravity and Claude Code** without colliding:
- **Shared skills:** `.claude/skills` links directly to `../.agents/skills` (16 skills: 14 Remotion + `video-shotcraft` + `lemo-opuscar`).
- **Rules separation:** Claude Code reads this `CLAUDE.md`; Antigravity reads `.agents/rules/video-production.md`. Keep workflow/brand changes in sync across both.

## Mandatory Workflow
1. Before using any skill or library, read its `SKILL.md`, README, and example demos first.
2. Always build and render a 10-second test composition before generating a full-length video.
3. Never guess music cut timing. Run `.venv/bin/python scripts/extract_beats.py public/music.mp3 30` (or `.venv\Scripts\python.exe scripts\extract_beats.py public\music.mp3 30` on Windows) and snap scene transitions to `src/beats.json`.
4. Render external Manim or Blender assets into `public/clips/` and import them in Remotion via `staticFile()`.
5. For 3D scenes (`@remotion/three` + Three.js + R3F), drive all animations strictly with `useCurrentFrame()` (never `useFrame()`). On headless Linux, pass `--gl=swangle`.

## Channel Brand Identity
- Resolution: 1920x1080 at 30fps (or 1080x1920 for Shorts/Reels)
- Background: `#0B0F17` | Primary Accent: `#38BDF8` | Secondary: `#F59E0B`
- Typography: Inter (body), Space Grotesk (headlines)
- Motion style: Crisp spring physics, zero generic fade-ins, high-contrast typography.

## Style & Shot References
- **Lemo Opuscar style picker (99 styles, non-commercial license):** https://lemomo-ai.github.io/lemo-opuscar/opuscar98/#styles (local library: `~/lemo-opuscar/styles/`)
- **Video ShotCraft shot gallery (124+ recipes, Apache-2.0):** https://vincentwei1021.github.io/video-shotcraft/library.html
- **Full studio reference:** See `SKILLS_GUIDE.md`
