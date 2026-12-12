# Supramation Studio — Skills & Workflow Guide

A complete reference for every skill, rule, script, and sample composition installed in this Antigravity + Remotion video studio.

---

## 1. Quick Setup on a New Laptop

Clone the repo and run the setup script for your OS:

**macOS / Linux:**
```bash
git clone https://github.com/suryadk1707/supramation_agy_skill.git studio
cd studio && ./setup.sh
```

**Windows (PowerShell):**
```powershell
git clone https://github.com/suryadk1707/supramation_agy_skill.git studio
cd studio
.\setup.ps1
```

Both scripts install Node dependencies, download Remotion's Headless Chrome, create `.venv` with `librosa`, `soundfile`, and `numpy`, create `public/clips/`, and optionally clone the Lemo Opuscar library into `~/lemo-opuscar`.

---

## 2. Installed Skills (`.agents/skills/`)

Type `/` in Antigravity chat to invoke any skill directly, or simply describe what you want and Antigravity loads the matching skill automatically.

### A. Lemo Opuscar — 99 Code-Driven Film Styles
- **Skill:** `.agents/skills/lemo-opuscar/` (invoked via `/lemo-opuscar`)
- **Browse & pick a style:** https://lemomo-ai.github.io/lemo-opuscar/opuscar98/#styles
- **Local style library:** `~/lemo-opuscar/styles/`
- **License note:** Non-commercial restriction on the style prompts — check `~/lemo-opuscar/LICENSE` before monetizing videos built directly from those prompts.
- **How to use:**
  1. Open the style gallery link above and pick a style (e.g. *Watercolor Brush*, *Cel Anime 80s*, *Ink Wash*, *Ukiyo-e*, *MGM Silver B&W 3D Lobby*, *Brick Toy*, *Art Deco*, *Blueprint*).
  2. Prompt Antigravity:
     ```text
     /lemo-opuscar /remotion-create
     Create a 10-second animation of <your topic> in <style name> style.
     ```

### B. Video ShotCraft — 124+ Motion-Graphic Shot Recipes
- **Skill:** `.agents/skills/video-shotcraft/` (Apache-2.0 — **safe for commercial use**)
- **Browse animated shot previews:** https://vincentwei1021.github.io/video-shotcraft/library.html
- **What it does:** Ready-to-use Remotion shot recipes, camera moves, Ink Press promo template, beat sync, and Freesound SFX sourcing.
- **How to use:**
  - Pick shot card names from the gallery and ask:
    ```text
    /video-shotcraft Build a 10-second promo using spotlight-hero-card and deck-deal-flyin with our brand colors.
    ```
  - Or ask for SFX candidates / beat alignment for an existing video.

### C. Official Remotion Skills (14 Skills)

| Skill | When to Use It |
|---|---|
| `/remotion-best-practices` | Router skill — automatically points Antigravity to the right Remotion guide |
| `/remotion-create` | Creating a new Remotion project or composition |
| `/remotion-markup` | React/TSX animation, springs, timing, 3D (`3d.md`), transitions, effects, Google Fonts |
| `/remotion-interactivity` | Making layers, text, colors, and timing editable inside Remotion Studio |
| `/remotion-captions` | Transcribing, styling, and animating captions / subtitles |
| `/remotion-maps` | Animated maps, flyovers, routes, and GeoJSON explainers |
| `/remotion-elements` | Installing reusable Remotion Elements (titles, charts, backgrounds) |
| `/remotion-multimedia` | Video/audio metadata, trimming, and cropping |
| `/remotion-studio` | Launching and previewing compositions in Remotion Studio |
| `/remotion-render` | Exporting MP4 videos, PNG stills, or timelines |
| `/remotion-docs` | Searching up-to-date Remotion API docs |
| `/remotion-saas` | Building apps with `<Player>`, Lambda, or server-side rendering |
| `/remotion-license` | Checking Remotion licensing details |
| `/remotion-upgrade` | Upgrading Remotion packages and skills together |

---

## 3. Built-In Rules & Tools

### Persistent Brand & Workflow Rules
- **File:** `.agents/rules/video-production.md` (`trigger: always_on`)
- Enforces:
  1. Read skill `SKILL.md` / README / demos before using them
  2. Always build and render a **10-second test composition** first
  3. Snap music cuts to `src/beats.json` via `scripts/extract_beats.py`
  4. Put external clips in `public/clips/` and load with `staticFile()`
  5. Edit the **Channel Brand Identity** section (colors, fonts, resolution) to match your channel

### Audio Beat Sync (Librosa)
Drop your background track at `public/music.mp3`, then run:
```bash
# macOS / Linux
.venv/bin/python scripts/extract_beats.py public/music.mp3 30

# Windows (PowerShell)
.venv\Scripts\python.exe scripts\extract_beats.py public\music.mp3 30
```
Outputs frame-exact beat timestamps to `src/beats.json`.

### 3D & Physics Stack (Pre-installed in `package.json`)
- `@remotion/three`, `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`
- **Rule:** Always drive 3D animations with `useCurrentFrame()` (never `useFrame()`).
- **Headless Linux rendering:** Pass `--gl=swangle` when rendering 3D scenes via CLI:
  ```bash
  npx remotion render src/index.ts MGMSilverLobby out/mgm-silver-lobby-10s.mp4 --gl=swangle
  ```

---

## 4. Sample Compositions Included

Run `npm run dev` to preview and scrub all compositions in Remotion Studio:

| Composition ID | Style | File |
|---|---|---|
| `AncientIndianCity` | Twilight 2.5D parallax (Pataliputra) | `src/scenes/ancient-city/AncientIndianCity.tsx` |
| `AncientIndianCityMiniature` | Tilt-shift museum diorama (Pataliputra) | `src/scenes/ancient-city/AncientIndianCityMiniature.tsx` |
| `NalandaGhibli` | Watercolor / Ghibli sky (Nalanda University) | `src/scenes/NalandaGhibli.tsx` |
| `Nalanda3D` | Procedural 3D orbital crane (Nalanda University) | `src/scenes/Nalanda3D.tsx` |
| `MGMSilverLobby` | 1930s MGM Silver B&W 3D Art Deco lobby | `src/scenes/MGMSilverLobby.tsx` |

### Quick Render Commands
```bash
# Preview UI
npm run dev

# Render a still frame for visual QA
npx remotion still src/index.ts NalandaGhibli out/preview.png --frame=150

# Render a 2D composition
npx remotion render src/index.ts NalandaGhibli out/nalanda-ghibli-10s.mp4

# Render a 3D composition (headless Linux)
npx remotion render src/index.ts Nalanda3D out/nalanda-3d-10s.mp4 --gl=swangle

# Lint & typecheck
npm run lint
```

---

## 5. Dual-Agent Support (Antigravity + Claude Code)

Both agents share the exact same skills with zero collision:

| Agent | Skills Path | Rules Path |
|---|---|---|
| **Google Antigravity** | `.agents/skills/` | `.agents/rules/video-production.md` |
| **Claude Code** | `.claude/skills/` *(symlink → `../.agents/skills`)* | `CLAUDE.md` |

- On **macOS / Linux**, Git preserves the `.claude/skills -> ../.agents/skills` symlink automatically.
- On **Windows**, `setup.ps1` automatically converts a plain-text symlink into a native directory junction (`mklink /J`).

---

## 6. Recommended Repeatable Video Workflow

1. Drop `voiceover.mp3` and `music.mp3` into `public/` (optional).
2. Run `extract_beats.py` to generate `src/beats.json`.
3. Pick a style from [Lemo Opuscar](https://lemomo-ai.github.io/lemo-opuscar/opuscar98/#styles) or shot cards from [Video ShotCraft](https://vincentwei1021.github.io/video-shotcraft/library.html).
4. Start with `/plan` and outline the shot-by-shot script first.
5. Render and visually inspect a **10-second test** before building the full video.
6. Render the final MP4 and save any winning visual/motion rules into `.agents/rules/video-production.md`.
