# Example Workflow — Pasted Script Input (No Audio)

Demonstrates turning a **pasted voiceover script** into `voice-analysis.json`, `continuity-bible.json`, and `timeline.json` **without fabricating acoustic data**.

---

## Input Script

> Most people think software speed comes from faster chips.
>
> It doesn't. It comes from eliminating invisible waiting. Every wasted millisecond inside a cold start, a bloated query, or a blocked thread compounds across millions of requests.
>
> Watch what happens when you cut latency in half.

---

## Step 1 — Script Normalization & Estimated Timing (`voice-analysis.json`)

- `mode`: `"script"`
- `timing_source`: `"estimated"`
- Speaking rate: `145` WPM (~2.42 words/sec) + structural pauses (`+0.35s` sentence end, `+0.80s` paragraph break).
- Acoustic-only fields (`words`, `pauses`, `speaker_changes`, `audio`, `valence`, `arousal`) are explicitly **`null`**.
- `emotion_delivery.is_inferred` is **`true`** for every sentence.

```json
{
  "schema_version": "1.0.0",
  "project_id": "invisible-latency-short",
  "mode": "script",
  "timing_source": "estimated",
  "language": "en",
  "duration_sec": 19.6,
  "estimated_wpm": 145,
  "audio": null,
  "transcript": "Most people think software speed comes from faster chips. It doesn't. It comes from eliminating invisible waiting. Every wasted millisecond inside a cold start, a bloated query, or a blocked thread compounds across millions of requests. Watch what happens when you cut latency in half.",
  "speakers": [
    { "speaker_id": "spk_1", "label": "Narrator", "voice_profile": null }
  ],
  "speaker_changes": null,
  "sentences": [
    {
      "id": "sent_1",
      "text": "Most people think software speed comes from faster chips.",
      "start_sec": 0.0,
      "end_sec": 3.9,
      "speaker_id": "spk_1",
      "paragraph_index": 0,
      "words_range": null,
      "confidence": null,
      "emotion_delivery": {
        "primary_emotion": "curiosity",
        "secondary_emotion": null,
        "valence": null,
        "arousal": null,
        "pace_wpm": 145,
        "energy": "medium",
        "delivery_style": "conversational_hook",
        "is_inferred": true,
        "notes": "Inferred from opening misconception setup."
      }
    },
    {
      "id": "sent_2",
      "text": "It doesn't.",
      "start_sec": 4.7,
      "end_sec": 5.9,
      "speaker_id": "spk_1",
      "paragraph_index": 1,
      "words_range": null,
      "confidence": null,
      "emotion_delivery": {
        "primary_emotion": "contrast",
        "secondary_emotion": "conviction",
        "valence": null,
        "arousal": null,
        "pace_wpm": 120,
        "energy": "high",
        "delivery_style": "crisp_reversal",
        "is_inferred": true,
        "notes": "Short two-word paragraph break suggests deliberate beat."
      }
    },
    {
      "id": "sent_3",
      "text": "It comes from eliminating invisible waiting.",
      "start_sec": 6.25,
      "end_sec": 8.95,
      "speaker_id": "spk_1",
      "paragraph_index": 1,
      "words_range": null,
      "confidence": null,
      "emotion_delivery": {
        "primary_emotion": "clarity",
        "secondary_emotion": null,
        "valence": null,
        "arousal": null,
        "pace_wpm": 140,
        "energy": "medium",
        "delivery_style": "measured",
        "is_inferred": true,
        "notes": "Thesis statement."
      }
    },
    {
      "id": "sent_4",
      "text": "Every wasted millisecond inside a cold start, a bloated query, or a blocked thread compounds across millions of requests.",
      "start_sec": 9.3,
      "end_sec": 16.4,
      "speaker_id": "spk_1",
      "paragraph_index": 1,
      "words_range": null,
      "confidence": null,
      "emotion_delivery": {
        "primary_emotion": "urgency",
        "secondary_emotion": "tension",
        "valence": null,
        "arousal": null,
        "pace_wpm": 152,
        "energy": "high",
        "delivery_style": "accelerating",
        "is_inferred": true,
        "notes": "Parallel triad implies escalating rhythm."
      }
    },
    {
      "id": "sent_5",
      "text": "Watch what happens when you cut latency in half.",
      "start_sec": 17.2,
      "end_sec": 19.6,
      "speaker_id": "spk_1",
      "paragraph_index": 2,
      "words_range": null,
      "confidence": null,
      "emotion_delivery": {
        "primary_emotion": "anticipation",
        "secondary_emotion": "payoff",
        "valence": null,
        "arousal": null,
        "pace_wpm": 145,
        "energy": "high",
        "delivery_style": "confident_cta",
        "is_inferred": true,
        "notes": "Visual payoff setup."
      }
    }
  ],
  "words": null,
  "pauses": null,
  "emphasis": [
    {
      "text": "It doesn't.",
      "start_sec": 4.7,
      "end_sec": 5.9,
      "type": "textual_cue",
      "intensity": "high",
      "reason": "Short standalone contradiction sentence"
    },
    {
      "text": "millions of requests",
      "start_sec": 14.9,
      "end_sec": 16.4,
      "type": "textual_cue",
      "intensity": "high",
      "reason": "Scale escalation at climax of triad"
    }
  ],
  "metadata": {
    "provider": "script_estimator",
    "model": null,
    "created_at": "2026-12-15T00:00:00Z",
    "warnings": [
      "No audio file supplied: all timestamps and emotion cues are estimated/inferred at 145 WPM."
    ]
  }
}
```

---

## Step 2 — Meaningful Scene Grouping (5 Sentences → 3 Scenes)

Notice we do **not** create 5 scenes for 5 sentences:

| Scene | Sentences Grouped | Arc Beat | Why It's One Scene | Asset Modes Used |
|---|---|---|---|---|
| `scn_01` ("The Chip Myth") | `sent_1` (0.0–4.7s) | `hook` | Single misconception visual before the turn | `ai_video` (macro silicon die) |
| `scn_02` ("Invisible Waiting") | `sent_2`, `sent_3`, `sent_4` (4.7–17.2s) | `turning_point` → `climax` | One escalating visual argument inside the same dark technical world | `motion_graphics` (`crash-zoom-punch` typography hit on *"It doesn't"* + `DigitRoll` millisecond counter) → `3d_remotion` (blocked thread queue visual) |
| `scn_03` ("Latency Cut in Half") | `sent_5` (17.2–19.6s) | `resolution` | Distinct payoff state: clean parallel flow & crisp metric | `motion_graphics` (before/after comparison bar using `#38BDF8` & `#F59E0B`) |

---

## Step 3 — Sample `continuity-bible.json` Style Direction

Uses the studio brand defaults directly:
- Background: `#0B0F17`
- Primary Accent: `#38BDF8` (healthy fast flow)
- Secondary Accent: `#F59E0B` (bottleneck / wasted milliseconds)
- Typography: `Space Grotesk` (headlines) + `Inter` (body)
- Motion style: Crisp spring physics, zero generic fade-ins.

---

## Step 4 — Upgrade Path Once Real Voiceover Is Recorded

When the real MP3/WAV voiceover arrives later:
1. Run Stage 1 in `audio+script` mode using the same script for proper-noun accuracy.
2. Replace estimated `start_sec` / `duration_sec` in `timeline.json` with verified `direct_audio_ai` (or `hybrid_local`) timings and recompute `start_frame` / `duration_frames`.
3. Reuse the exact same `continuity-bible.json`, scene structure, and shot prompts without rewriting them.
