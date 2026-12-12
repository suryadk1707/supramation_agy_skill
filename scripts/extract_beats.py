import json
import sys
import librosa


def main() -> None:
    if len(sys.argv) < 3:
        print("Usage: python scripts/extract_beats.py <audio_path> <fps>", file=sys.stderr)
        sys.exit(1)

    audio_path = sys.argv[1]
    fps = int(sys.argv[2])

    y, sr = librosa.load(audio_path)
    tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
    beat_times = librosa.frames_to_time(beat_frames, sr=sr)

    data = {
        "bpm": float(tempo[0] if hasattr(tempo, "__len__") else tempo),
        "fps": fps,
        "beat_frames": [round(float(t) * fps) for t in beat_times],
    }

    with open("src/beats.json", "w") as f:
        json.dump(data, f, indent=2)

    print(f"Saved {len(data['beat_frames'])} beats at {data['bpm']:.1f} BPM")


if __name__ == "__main__":
    main()
