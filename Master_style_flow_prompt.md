Read `.agents/rules/video-production.md`, `.agents/skills/lemo-opuscar/SKILL.md`, `.agents/skills/remotion-markup/SKILL.md`, and `.agents/skills/voiceover-director/SKILL.md`.

Save the following Studio Ghibli Animated Film Standard permanently to `.agents/rules/ghibli-film-style.md` and add a reference to it in `CLAUDE.md` so every future video generation in `/home/surya/Documents/projects/studio` automatically follows this exact style, architecture, and workflow without needing to re-explain it:

---
# Studio Ghibli Code-Animation Standard (`lemo-opuscar` + Remotion)

## 1. Visual & Architectural Style Lock
- **Aesthetic:** Hand-painted Studio Ghibli background art (Kazuo Oga gouache/watercolor style via `lemo-opuscar`) using SVG paper-grain and displacement filters (`feTurbulence` + `feDisplacementMap`), warm terracotta/earth tones, golden rim lighting, atmospheric depth haze, and cel-shaded silhouettes (`1920x1080` at `30fps`, unless `1080x1920` Shorts is explicitly requested).
- **Dense, Multi-Complex Architecture:** Build rich, interconnected complexes—stepped-pyramid stupas with corner *panchayatana* towers, horizontal brick mouldings, *chaitya* arch niches, ringed *chattravali* spires, multi-courtyard *Vihara* colonnades, and clustered votive stupas.
- **Painterly Nature & Sky:** Use multi-tone cumulus clouds (warm golden-amber sunlit top rims, cream bodies, cool slate-violet shadowed undersides) and asymmetrical, gnarled trees built from layered leaf-brush clusters.
- **Continuous Procedural Motion (Zero Static Images):** Every scene must be 100% pure-code animation (`asset_mode: "motion_graphics"` or `"3d"`) featuring 4–5 plane 2.5D parallax depth, drifting mist ribbons, wind-swaying Bezier grass/foliage/banners, shimmering water reflections, floating dust motes/embers/petals, flickering lamp/torch light, and step-animated silhouettes.

## 2. Strict DO NOT Rules
- **DO NOT** use static AI-generated images (`ai_image`) with basic Ken Burns zoom/pan.
- **DO NOT** place single isolated buildings in empty fields, or draw round church-like domes and single crossbar finials.
- **DO NOT** draw flat uniform vector clouds or round "lollipop" trees.
- **DO NOT** use React Three Fiber's `useFrame()`—drive all 2D and 3D animations strictly via `useCurrentFrame()` and deterministic seeded PRNG (`createRng`).

## 3. Existing Repository Components to Reuse & Extend
- **Ghibli Gouache (`src/scenes/NalandaGhibli.tsx`):** `GreatStupaComplex`, `ViharaMonasteryWing`, `VotiveStupaCluster`, `GhibliCloud`, `PaintedTree`, `MorningMist`, `DawnSunbeams`, `GoldenDustParticles`, `ScholarFigure`
- **Atmosphere & Sky (`src/scenes/ancient-city/Atmosphere.tsx` & `Starkeeper10s.tsx`):** `StarField`, `SkyLanterns`, `RiverReflection`, `BirdFlock`, `StardustField`, `CinemaVignette`
- **Architecture & Miniatures (`CityArchitecture.tsx` & `AncientIndianCityMiniature.tsx`):** `DistantHills`, `FarTempleSkyline`, `MidPalaceComplex`, `ForegroundGhats`, `MiniShikhara`, `MiniChhatri`, `MiniGopuram`, `MiniTree`
- **3D & Utilities (`Nalanda3D.tsx`, `TitleOverlay.tsx`, `prng.ts`):** `NalandaScene3D`, `SariputtaStupa3D`, `MonasticVihara3D`, `VotiveStupa`, `Tree3D`, `CameraRig`, `TitleOverlay`, `createRng`, `range`

## 4. Standard Production & Render Flow
1. **Plan & Schema:** Convert any pasted visual prompts, script, or `public/clips/<audio>.mp3` into `production/<project-id>/timeline.json` (`schema_version: "1.0.0"`, validated against `.agents/skills/voiceover-director/schemas/timeline.schema.json`), trimming any trailing audio silence/artifacts.
2. **Code & Register:** Build modular scene components in `src/scenes/<project-id>/`, load audio via `staticFile("clips/...")`, and register compositions in both `src/Root.tsx` and `src/nalanda-entry.tsx` (offline-safe).
3. **Test Before Full Render:** Render a 10-second (`300f`) test slice with `--gl=swangle` and export a mid-scene PNG still for visual check before rendering the full MP4 to `out/<project-id>.mp4`.
---

Once you have saved `.agents/rules/ghibli-film-style.md` and updated `CLAUDE.md`, reply with "Ghibli style and pipeline locked" and wait for my visual prompts or audio file.