# Visual Continuity Bible & Cinematography Grammar

Lock visual identity **before** compiling prompts so every shot across a multi-scene video looks like it came from the same director, cinematographer, and colorist.

---

## 1. Visual Continuity Bible (`continuity-bible.json`)

Schema: [`../schemas/continuity-bible.schema.json`](../schemas/continuity-bible.schema.json).

Every recurring visual element receives a **stable ID** referenced by shots in `timeline.json`:

- **Style Lock (`style`):** Overall medium (e.g., anamorphic live-action, painterly 2.5D watercolor, Art Deco monochrome 3D), film grain/texture, rendering fidelity, and explicit **avoid/negative constraints**.
- **Color Palette (`palette`):** Background, primary accent, secondary accent, skin/warm neutrals, highlight/shadow tints. *(When the user specifies no custom palette, default to studio brand tokens from `.agents/rules/video-production.md`: `#0B0F17`, `#38BDF8`, `#F59E0B`, Inter + Space Grotesk.)*
- **Characters (`characters[]`):** `char_id`, age/build, hair/face traits, wardrobe, color anchors, recurring posture/props, `reference_images[]`, and `prompt_anchor` (compact locked phrase injected verbatim into prompts).
- **Locations (`locations[]`):** `loc_id`, architecture/geography, era, materials, key landmarks, spatial orientation (screen direction), weather/time-of-day defaults, `reference_images[]`, and `prompt_anchor`.
- **Objects / Props (`objects[]`):** `obj_id`, silhouette, material, wear/patina, scale, recurring color cue, and `prompt_anchor`.
- **Lighting Setups (`lighting_setups[]`):** `light_id`, key/fill/rim direction, softness, color temperature (Kelvin or warm/cool contrast), motivated practical sources (sun, lantern, skylight, screen glow).
- **Do / Do-Not Drift Guards (`do_list`, `do_not_list`):** Concrete rules preventing accidental anachronisms, wardrobe changes, inconsistent aspect ratios, or unmotivated palette shifts.

### Continuity Rules During Shot Design
1. **Screen-direction consistency:** If a character moves left-to-right in Shot A, preserve left-to-right travel across direct cuts unless an establishing shot or neutral head-on shot resets the axis.
2. **Color-script progression:** Shift palette temperature intentionally across acts (e.g., cool twilight `#0B0F17`/`#38BDF8` during mystery → warm amber `#F59E0B` during revelation), keeping accent saturation disciplined.
3. **Anchor verbatim:** Always copy each referenced entity's `prompt_anchor` verbatim into downstream prompts rather than paraphrasing it differently per shot.

---

## 2. Cinematography Specification (Per Shot)

Every shot in `timeline.json` must specify:

| Field | Options / Guidance |
|---|---|
| `shot_size` | `ELS` (extreme long), `WS` (wide), `MS` (medium), `MCU` (medium close-up), `CU` (close-up), `ECU` (extreme close-up), `INSERT` (detail/object), `AERIAL` |
| `composition` | Rule of thirds, centered symmetry, leading lines, foreground framing/frame-within-frame, negative space for lower-third/title, depth layers (FG/MG/BG) |
| `camera_movement` | `static_locked`, `slow_push_in`, `slow_pull_back`, `dolly_left/right`, `pan_left/right`, `tilt_up/down`, `crane_rise/descend`, `orbit_cw/ccw`, `tracking_follow`, `handheld_subtle`, `crash_zoom` |
| `lens_language` | Focal length equivalent (`18mm` expansive/dynamic, `24–35mm` environmental/documentary, `50mm` natural human perspective, `85mm` portrait compression, `135mm+` telephoto isolation), aperture/DoF (`deep_focus`, `shallow_dof`, `tilt_shift`), perspective notes |
| `lighting` | Reference `light_id` from `continuity-bible.json` plus shot-specific mood note |
| `atmosphere` | Dust motes, volumetric haze, light rain, mist over river, flickering embers, crisp sterile studio air, heat shimmer, bokeh |
| `transition_in` / `transition_out` | `hard_cut`, `cut_on_action`, `j_cut`, `l_cut`, `match_cut`, `whip_pan`, `iris`, `wipe`, `flash_cut`, `cross_dissolve` *(avoid generic fade-ins for brand/motion-graphics per studio rules)* |

### Motivated Movement Rule
Every camera move needs a dramatic reason:
- **Push in** → intimacy, realization, rising tension.
- **Pull back** → isolation, scale reveal, ending release.
- **Crane rise** → grandeur, transition from micro detail to macro world.
- **Orbit** → hero reveal, monumentality, pivotal moment.
- **Locked static** → gravity, precision, letting performance/narration carry the beat.

### Reusing Existing Shot Grammar
When a shot uses motion graphics, product UI, stylized camera moves, or stylized transitions, record the matching `video-shotcraft` shot card slug in `shotcraft_ref` (e.g., `crane-rise-reveal`, `crash-zoom-punch`, `steep-tilt-glide`, `circle-match-iris`, `spotlight-hero-card`, `text-as-mask`) and read that card directly from `.agents/skills/video-shotcraft/references/shots/` during implementation—never duplicate its recipe text inside `voiceover-director`.
