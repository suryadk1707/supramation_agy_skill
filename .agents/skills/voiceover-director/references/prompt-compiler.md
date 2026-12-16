# Model-Agnostic Video & Image Prompt Compiler

Every `ai_video` and `ai_image` shot in `timeline.json` receives a **model-agnostic, production-ready prompt** that works cleanly across modern video/image generators (e.g., Veo, Runway, Kling, Luma, Sora, Seedance, Imagen, Flux, Nano Banana) without vendor-specific syntax lock-in.

---

## 1. Canonical Prompt Structure

Assemble every prompt in this exact visual priority order:

1. **Shot Framing & Lens:** Shot size, camera angle, focal length feel, depth of field.
2. **Subject & Verbatim Continuity Anchors:** Paste `prompt_anchor` from `continuity-bible.json` for every `character_id` and `object_id` in frame.
3. **Action / Motion Arc (for video):** Single clear physical action evolving smoothly over `duration_sec` (avoid packing 3 unrelated events into a 4-second clip).
4. **Environment & Location Anchor:** Paste `prompt_anchor` from `continuity-bible.json` for `location_id`.
5. **Camera Movement:** Exact motivated move, speed, and stabilization style (e.g., *smooth slow dolly push-in at steady pace*).
6. **Lighting & Color Palette:** Key/fill/rim direction, practical light sources, color temperature, and palette hex/descriptors from `continuity-bible.json`.
7. **Atmosphere & Texture:** Volumetric haze, dust motes, rain, wind physics, surface wear, subtle film grain.
8. **Style Lock:** Verbatim `style.prompt_anchor` from `continuity-bible.json`.

### Template (Plain Text, Model-Agnostic)

```text
[SHOT_SIZE, ANGLE, LENS/DOF]. [SUBJECT + CHARACTER/OBJECT ANCHORS], [SINGLE CLEAR ACTION]. Set in [LOCATION ANCHOR]. Camera: [MOVEMENT + PACE]. Lighting: [LIGHT_ID DESCRIPTION + PRACTICALS + COLOR CONTRAST]. Atmosphere: [WEATHER/PARTICLES/TEXTURE]. Style: [STYLE ANCHOR].
```

---

## 2. Prompt Metadata Stored Alongside Each Prompt

In `timeline.json`, store structured prompt parameters alongside the compiled `prompt` string:

- `prompt`: Full natural-language prompt string.
- `negative_prompt`: Explicit defects and continuity violations to avoid (e.g., modern objects in historical scenes, warped hands, baked-in text/subtitles/watermarks, sudden zooms, flickering lighting, oversaturated neon if excluded).
- `aspect_ratio`: e.g. `"16:9"` or `"9:16"`.
- `duration_sec`: Requested clip duration (keep aligned with shot duration plus optional `+0.5s` trim handle when supported).
- `motion_intensity`: `"low" | "medium" | "high"`.
- `camera_motion_tag`: Short normalized tag (e.g. `"slow_push_in"`, `"orbit_cw"`, `"static_locked"`).
- `continuity_refs`: `{ characters: [], locations: [], objects: [], lighting: "" }`.
- `reference_image_strategy`: `"none" | "style_ref" | "first_frame" | "character_sheet" | "last_frame_match"`.
- `notes`: Any adapter hint for converting to a specific vendor's UI/API later.

---

## 3. Prompt Quality Rules

1. **One visual beat per clip:** Keep AI video prompts focused on a single continuous camera move + one primary subject action. Split multi-action moments into two shots.
2. **Concrete nouns over buzzwords:** Prefer *"cracked terracotta brickwork dusted with warm dawn light, fine airborne silt"* over *"ultra realistic 8k masterpiece trending"*.
3. **Never request readable UI or subtitles inside AI video:** Put titles, dates, stats, captions, and logos on a Remotion `motion_graphics` layer instead.
4. **Match clip energy to vocal emotion:** High arousal / urgency → dynamic framing & brisk motion; intimate / reverent / low arousal → locked or glacial push-in with soft breathing atmosphere.
5. **Preserve lighting direction across consecutive shots in the same scene:** State consistent light side (e.g., *"warm low-angle key light from frame-left"*).
6. **Plan edit handles:** Note a `+0.5s` tail when transitions use `cross_dissolve`, `j_cut`, or `l_cut`.
7. **Always include continuity anchor IDs** so any future batch script or artist can fetch the right reference images before generating.

---

## 4. `ai_image` vs `ai_video` Prompt Difference

- For **`ai_image`**: Omit temporal verbs and camera movement; emphasize crisp composition, focal separation, clean negative space for motion/parallax, and high-resolution detail suitable for Remotion Ken Burns / 2.5D parallax.
- For **`ai_video`**: Describe *beginning state → motion progression → resting state*, plus camera speed and physical secondary motion (fabric, foliage, smoke, water ripples).
