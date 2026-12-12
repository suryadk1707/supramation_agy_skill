---
trigger: always_on
---

# Video Production Rules

## Mandatory Workflow
1. Before using any skill or library, read its `SKILL.md`, README, and example demos first.
2. Always build and render a 10-second test composition before generating a full-length video.
3. Never guess music cut timing. Run `.venv/bin/python scripts/extract_beats.py public/music.mp3 30` and snap scene transitions to `src/beats.json`.
4. Render external Manim or Blender assets into `public/clips/` and import them in Remotion via `staticFile()`.

## Channel Brand Identity (Replace with yours)
- Resolution: 1920x1080 at 30fps (or 1080x1920 for Shorts/Reels)
- Background: `#0B0F17` | Primary Accent: `#38BDF8` | Secondary: `#F59E0B`
- Typography: Inter (body), Space Grotesk (headlines)
- Motion style: Crisp spring physics, zero generic fade-ins, high-contrast typography.
