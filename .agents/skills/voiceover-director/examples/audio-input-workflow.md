# Example Workflow — Audio Input (MP3/WAV)

Demonstrates turning a **voiceover audio file** (`public/vo-nalanda-demo.mp3`, ~14.2s) plus optional BGM (`public/music.mp3`) into `voice-analysis.json`, `continuity-bible.json`, and `timeline.json`.

> *Note:* Timestamps below are illustrative example output showing the exact contract and schema structure.

---

## Step 1 — Preflight & Direct Audio Analysis (Antigravity-First)

1. Inspect audio metadata locally:
   ```bash
   ffprobe -v quiet -print_format json -show_format -show_streams public/vo-nalanda-demo.mp3
   ```
2. Extract BGM beats (reusing existing project script):
   ```bash
   .venv/bin/python scripts/extract_beats.py public/music.mp3 30
   ```
3. Analyze the voiceover directly with Antigravity's active model if it supports audio input, using the prompt in [`../references/voice-intelligence.md`](../references/voice-intelligence.md).
   - **If direct audio input is supported:** extract transcript, timestamps, pauses, emphasis, speaker changes, and vocal delivery (`timing_source: "direct_audio_ai"`), cross-checking pause gaps with `ffmpeg silencedetect`.
   - **If direct audio input is unavailable:** disclose the limitation clearly, run `ffmpeg -i public/vo-nalanda-demo.mp3 -af silencedetect=noise=-35dB:d=0.35 -f null -`, and pair with a user-supplied transcript/`.srt` (`timing_source: "hybrid_local"`). Never invent audio observations or timestamps.

### Example `voice-analysis.json` (excerpt)

```json
{
  "schema_version": "1.0.0",
  "project_id": "nalanda-dawn-demo",
  "mode": "audio",
  "timing_source": "direct_audio_ai",
  "language": "en",
  "duration_sec": 14.2,
  "estimated_wpm": null,
  "audio": {
    "file_path": "public/vo-nalanda-demo.mp3",
    "format": "mp3",
    "sample_rate_hz": 44100,
    "channels": 1,
    "codec": "mp3"
  },
  "transcript": "Before modern universities existed, scholars walked for months to reach one walled city of brick and silence. At dawn, thousands of oil lamps burned out across Nalanda's courtyards — and the debates began.",
  "speakers": [
    { "speaker_id": "spk_1", "label": "Narrator", "voice_profile": "warm baritone documentary" }
  ],
  "speaker_changes": [
    { "speaker_id": "spk_1", "start_sec": 0.0, "end_sec": 14.2 }
  ],
  "sentences": [
    {
      "id": "sent_1",
      "text": "Before modern universities existed, scholars walked for months to reach one walled city of brick and silence.",
      "start_sec": 0.35,
      "end_sec": 7.1,
      "speaker_id": "spk_1",
      "paragraph_index": 0,
      "words_range": [0, 16],
      "confidence": 0.98,
      "emotion_delivery": {
        "primary_emotion": "reverence",
        "secondary_emotion": "wonder",
        "valence": 0.4,
        "arousal": 0.35,
        "pace_wpm": 136,
        "energy": "medium",
        "delivery_style": "measured",
        "is_inferred": false,
        "notes": "Drops slightly lower on 'brick and silence'."
      }
    },
    {
      "id": "sent_2",
      "text": "At dawn, thousands of oil lamps burned out across Nalanda's courtyards — and the debates began.",
      "start_sec": 8.4,
      "end_sec": 13.9,
      "speaker_id": "spk_1",
      "paragraph_index": 0,
      "words_range": [17, 31],
      "confidence": 0.97,
      "emotion_delivery": {
        "primary_emotion": "anticipation",
        "secondary_emotion": "awe",
        "valence": 0.7,
        "arousal": 0.62,
        "pace_wpm": 152,
        "energy": "high",
        "delivery_style": "rising",
        "is_inferred": false,
        "notes": "Noticeable lift on 'debates began'."
      }
    }
  ],
  "words": [
    { "word": "Before", "start_sec": 0.35, "end_sec": 0.72, "speaker_id": "spk_1", "confidence": 0.99 },
    { "word": "modern", "start_sec": 0.74, "end_sec": 1.12, "speaker_id": "spk_1", "confidence": 0.99 }
  ],
  "pauses": [
    { "start_sec": 7.1, "end_sec": 8.4, "duration_sec": 1.3, "kind": "dramatic_pause" }
  ],
  "emphasis": [
    { "text": "brick and silence", "start_sec": 5.9, "end_sec": 7.05, "type": "slow_down", "intensity": "high", "reason": "Deliberate weight before dramatic pause" },
    { "text": "debates began", "start_sec": 12.6, "end_sec": 13.85, "type": "pitch_peak", "intensity": "high", "reason": "Climactic turn" }
  ],
  "metadata": {
    "provider": "antigravity_active_model",
    "model": "<active-audio-capable-model>",
    "created_at": "2026-12-15T00:00:00Z",
    "warnings": []
  }
}
```

---

## Step 2 — Continuity Bible (`continuity-bible.json`, excerpt)

```json
{
  "schema_version": "1.0.0",
  "project_id": "nalanda-dawn-demo",
  "aspect_ratio": "16:9",
  "style": {
    "name": "Cinematic Historical Dawn",
    "medium": "naturalistic live-action film look",
    "texture": "subtle 35mm grain, tactile weathered brick",
    "camera_character": "anamorphic gentle halation, disciplined steady motion",
    "prompt_anchor": "photorealistic cinematic historical film, subtle 35mm grain, naturalistic depth of field, restrained warm-cool contrast",
    "negative_anchor": "modern clothing, power lines, plastic textures, baked-in text, watermarks, oversaturated neon, warped hands"
  },
  "palette": {
    "background": "#0B0F17",
    "primary_accent": "#38BDF8",
    "secondary_accent": "#F59E0B",
    "neutrals": ["#B8553B", "#261B16", "#EDE4D4"],
    "mood_summary": "Cool indigo pre-dawn transitioning into warm saffron-amber brick highlights."
  },
  "typography": {
    "headline_font": "Space Grotesk",
    "body_font": "Inter",
    "accent_color": "#F59E0B"
  },
  "characters": [
    {
      "char_id": "char_monk_traveler",
      "name": "Traveling Scholar",
      "description": "Young South Asian monk seen primarily from behind or 3/4 silhouette, barefoot on dusty path",
      "wardrobe": "worn deep-ochre cotton robe, simple cloth satchel across shoulder",
      "color_anchors": ["deep ochre", "dusty terracotta"],
      "signature_props": ["rolled palm-leaf manuscript bundle"],
      "reference_images": [],
      "prompt_anchor": "young South Asian traveling scholar in a worn deep-ochre cotton robe carrying a cloth satchel and rolled palm-leaf manuscripts"
    }
  ],
  "locations": [
    {
      "loc_id": "loc_nalanda_courtyard",
      "name": "Nalanda Brick Courtyard",
      "era_or_setting": "5th-century ancient India",
      "materials": "weathered red kiln-fired brick, worn stone paving, lime plaster remnants",
      "landmarks": ["tiered brick stupas", "arched monastic portico"],
      "default_time_of_day": "pre-dawn to sunrise",
      "screen_direction_note": "Traveler moves left-to-right toward the east portico.",
      "reference_images": [],
      "prompt_anchor": "vast ancient Indian Nalanda monastery courtyard with weathered red kiln-fired brick walls, tiered brick stupas, and stone paving at dawn"
    }
  ],
  "objects": [
    {
      "obj_id": "obj_oil_lamp",
      "name": "Clay Diya Oil Lamp",
      "material": "hand-thrown matte terracotta",
      "scale": "palm-sized",
      "wear_or_patina": "soot-rimmed lip, melted ghee pool",
      "reference_images": [],
      "prompt_anchor": "small hand-thrown matte terracotta oil lamp with soot-rimmed lip and dying amber flame"
    }
  ],
  "lighting_setups": [
    {
      "light_id": "light_dawn_contrast",
      "name": "Blue Hour Into Warm Rim",
      "key_direction": "low frame-left sunrise horizon",
      "quality": "soft atmospheric haze with warm rim edge",
      "color_contrast": "cool indigo shadows (#0B0F17) vs amber-gold key (#F59E0B)",
      "practical_sources": ["flickering terracotta oil lamps"],
      "prompt_anchor": "cool pre-dawn indigo shadows balanced by low warm amber sunrise key light from frame-left and tiny practical oil-lamp glows"
    }
  ],
  "do_list": ["Preserve red brick architecture across all exterior shots", "Maintain left-to-right progression toward the portico"],
  "do_not_list": ["No modern crowds or tourist railings", "No readable text generated inside AI video clips"]
}
```

---

## Step 3 — Meaningful Scene Breakdown & `timeline.json` (excerpt)

Notice the **1.3s dramatic pause at `7.1–8.4s`** drives the scene shift (not just sentence boundaries). Scene 1 uses **2 shots** of visual coverage for a single sentence:

```json
{
  "schema_version": "1.0.0",
  "project_id": "nalanda-dawn-demo",
  "title": "Nalanda at Dawn",
  "fps": 30,
  "width": 1920,
  "height": 1080,
  "timing_source": "direct_audio_ai",
  "total_duration_sec": 14.2,
  "total_frames": 426,
  "refs": {
    "voice_analysis": "production/nalanda-dawn-demo/voice-analysis.json",
    "continuity_bible": "production/nalanda-dawn-demo/continuity-bible.json",
    "beats_json": "src/beats.json"
  },
  "audio": {
    "voiceover_path": "public/vo-nalanda-demo.mp3",
    "music_path": "public/music.mp3",
    "music_bpm": 88.0,
    "captions_enabled": true
  },
  "scenes": [
    {
      "scene_id": "scn_01",
      "title": "The Long Arrival",
      "arc_beat": "hook",
      "start_sec": 0.0,
      "end_sec": 8.4,
      "duration_sec": 8.4,
      "start_frame": 0,
      "duration_frames": 252,
      "emotion": "reverence",
      "energy": "medium",
      "location_id": "loc_nalanda_courtyard",
      "sentence_ids": ["sent_1"],
      "narration_summary": "Scholars cross vast distance to reach the quiet walled brick city.",
      "shots": [
        {
          "shot_id": "sh_01_01",
          "start_sec": 0.0,
          "duration_sec": 4.2,
          "start_frame": 0,
          "duration_frames": 126,
          "beat_snapped_frame": 0,
          "asset_mode": "ai_video",
          "asset_path": null,
          "visual_purpose": "Establish monumental scale and lonely dawn pilgrimage.",
          "narration_anchor": "Before modern universities existed, scholars walked for months",
          "on_screen_text": null,
          "shotcraft_ref": "crane-rise-reveal",
          "continuity_refs": {
            "characters": ["char_monk_traveler"],
            "locations": ["loc_nalanda_courtyard"],
            "objects": [],
            "lighting": "light_dawn_contrast"
          },
          "cinematography": {
            "shot_size": "ELS",
            "composition": "Low-horizon rule of thirds, monk small at lower-left moving right toward massive brick gate",
            "camera_movement": "slow_crane_rise",
            "lens_language": "24mm anamorphic equivalent, deep focus",
            "lighting": "light_dawn_contrast",
            "atmosphere": "Thin ground mist, still air, drifting dawn dust"
          },
          "transition_in": "none",
          "transition_out": "cut_on_action",
          "generation_prompt": {
            "prompt": "Extreme long shot, slightly low angle, 24mm anamorphic lens, deep focus. A young South Asian traveling scholar in a worn deep-ochre cotton robe carrying a cloth satchel and rolled palm-leaf manuscripts walks steadily from left to right across a misty path toward a vast ancient Indian Nalanda monastery courtyard with weathered red kiln-fired brick walls, tiered brick stupas, and stone paving at dawn. Camera: slow smooth crane rise revealing the walled city horizon. Lighting: cool pre-dawn indigo shadows balanced by low warm amber sunrise key light from frame-left and tiny practical oil-lamp glows. Atmosphere: thin drifting ground mist and faint golden haze. Style: photorealistic cinematic historical film, subtle 35mm grain, naturalistic depth of field, restrained warm-cool contrast.",
            "negative_prompt": "modern clothing, power lines, plastic textures, baked-in text, watermarks, oversaturated neon, warped hands, rapid zoom",
            "aspect_ratio": "16:9",
            "duration_sec": 4.7,
            "motion_intensity": "low",
            "camera_motion_tag": "crane_rise",
            "reference_image_strategy": "style_ref"
          },
          "sfx_cues": [
            { "at_sec": 0.2, "query": "soft morning wind courtyard distant ambient", "purpose": "Atmosphere bed", "asset_path": null }
          ]
        },
        {
          "shot_id": "sh_01_02",
          "start_sec": 4.2,
          "duration_sec": 4.2,
          "start_frame": 126,
          "duration_frames": 126,
          "beat_snapped_frame": 126,
          "asset_mode": "ai_image",
          "asset_path": null,
          "visual_purpose": "Hold stillness on the emphasized phrase 'brick and silence'.",
          "narration_anchor": "one walled city of brick and silence",
          "on_screen_text": null,
          "shotcraft_ref": null,
          "continuity_refs": {
            "characters": [],
            "locations": ["loc_nalanda_courtyard"],
            "objects": ["obj_oil_lamp"],
            "lighting": "light_dawn_contrast"
          },
          "cinematography": {
            "shot_size": "INSERT",
            "composition": "Foreground terracotta lamp offset right, arched red-brick corridor receding into cool mist",
            "camera_movement": "slow_push_in (Remotion parallax/scale)",
            "lens_language": "85mm equivalent, shallow depth of field",
            "lighting": "light_dawn_contrast",
            "atmosphere": "Soft wisp of lamp smoke rising straight upward"
          },
          "transition_in": "cut_on_action",
          "transition_out": "j_cut",
          "generation_prompt": {
            "prompt": "Intimate insert shot, 85mm lens, shallow depth of field. In the sharp foreground rests a small hand-thrown matte terracotta oil lamp with soot-rimmed lip and dying amber flame on ancient stone paving; behind it in soft bokeh recedes a vast ancient Indian Nalanda monastery courtyard with weathered red kiln-fired brick walls, tiered brick stupas, and stone paving at dawn. Lighting: cool pre-dawn indigo shadows balanced by low warm amber sunrise key light from frame-left and tiny practical oil-lamp glows. Atmosphere: serene dust motes and a delicate vertical wisp of smoke. Style: photorealistic cinematic historical film, subtle 35mm grain, naturalistic depth of field, restrained warm-cool contrast.",
            "negative_prompt": "modern objects, baked-in text, watermarks, harsh flash lighting",
            "aspect_ratio": "16:9",
            "duration_sec": 4.2,
            "motion_intensity": "low",
            "camera_motion_tag": "static_plate_for_remotion_push",
            "reference_image_strategy": "style_ref"
          },
          "sfx_cues": []
        }
      ]
    }
  ]
}
```

---

## Step 4 — Remotion Execution (When Approved)

1. Generate/collect clips into `public/clips/nalanda-dawn-demo/`.
2. Download SFX via `.agents/skills/video-shotcraft/assets/scripts/sfx-source.py`.
3. Build a **10-second test composition** first (300 frames at 30fps), reusing `ClipCard.tsx` and `remotion-best-practices`.
4. Render preview stills with `npx remotion still` and verify continuity against `continuity-bible.json` using `video-shotcraft/references/final-review.md`.
