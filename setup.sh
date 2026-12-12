#!/usr/bin/env bash
set -euo pipefail

echo "=== Supramation Studio Setup (macOS / Linux) ==="

# 1. Check required system tools
MISSING=()
for tool in node npm python3 ffmpeg git; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    MISSING+=("$tool")
  fi
done

if [ ${#MISSING[@]} -gt 0 ]; then
  echo "ERROR: Missing required tools: ${MISSING[*]}"
  echo "Please install them before running setup.sh."
  exit 1
fi

echo "Found: $(node -v) | npm $(npm -v) | $(python3 --version) | $(ffmpeg -version | head -n 1)"

# 2. Install Node dependencies & Remotion Chrome Headless Shell
echo ""
echo ">>> Installing npm dependencies..."
npm install

echo ""
echo ">>> Ensuring Remotion Headless Chrome..."
npx remotion browser ensure

# 3. Create Python virtual environment & install audio beat-sync packages
echo ""
echo ">>> Setting up Python virtual environment (.venv)..."
if [ ! -d ".venv" ]; then
  python3 -m venv .venv
fi

if command -v uv >/dev/null 2>&1; then
  uv pip install --python .venv/bin/python librosa soundfile numpy
else
  .venv/bin/pip install --upgrade pip
  .venv/bin/pip install librosa soundfile numpy
fi

# 4. Ensure public/clips directory exists
mkdir -p public/clips

# 5. Optional: Clone Lemo Opuscar style library (non-commercial license)
LEMO_DIR="$HOME/lemo-opuscar"
echo ""
if [ -d "$LEMO_DIR/.git" ]; then
  echo ">>> Lemo Opuscar library already present at $LEMO_DIR"
else
  read -r -p "Clone Lemo Opuscar style library (~107 MB, non-commercial license) to $LEMO_DIR? [y/N] " REPLY
  if [[ "${REPLY:-N}" =~ ^[Yy]$ ]]; then
    git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar.git "$LEMO_DIR"
    echo ">>> Cloned Lemo Opuscar to $LEMO_DIR"
  else
    echo ">>> Skipping Lemo Opuscar clone (you can clone it later to $LEMO_DIR)."
  fi
fi

echo ""
echo "=== Setup Complete! ==="
echo "Next steps:"
echo "  1. Open this folder in Google Antigravity"
echo "  2. Run 'npm run dev' to launch Remotion Studio"
echo "  3. Optional music sync: .venv/bin/python scripts/extract_beats.py public/music.mp3 30"
