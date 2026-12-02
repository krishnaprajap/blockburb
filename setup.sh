#!/bin/bash
# One-time setup for a fresh machine (cloud session or Linux/WSL). Safe to run again.
# Installs what the Blockburb render pipeline needs, then renders one test still to prove it works.
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
EP="$ROOT/eu/episodes/v1.01-shadow-check"
say() { echo "[setup] $*"; }

# python libs (numpy/scipy for the audio, pillow for sheets, faster-whisper for word timings)
python3 -c "import numpy, scipy, PIL" 2>/dev/null || { say "installing numpy scipy pillow"; pip install -q numpy scipy pillow; }
python3 -c "import faster_whisper" 2>/dev/null || { say "installing faster-whisper (optional)"; pip install -q faster-whisper || say "faster-whisper failed (optional, skipped)"; }

# ffmpeg with libass (captions)
command -v ffmpeg >/dev/null || { say "installing ffmpeg"; (sudo apt-get install -y -qq ffmpeg || apt-get install -y -qq ffmpeg); }

# caption font
if ! fc-match Anton | grep -qi anton; then
  say "installing the Anton font"; mkdir -p ~/.fonts && cp "$EP/web/Anton.ttf" ~/.fonts/Anton-Regular.ttf && fc-cache -f >/dev/null
fi

# Playwright + Chromium (cloud sessions already have both globally)
if ! node -e "require('playwright')" 2>/dev/null && ! [ -d "$(npm root -g)/playwright" ]; then
  say "installing playwright + chromium"; (cd "$EP" && npm i playwright >/dev/null && npx playwright install chromium)
fi

# smoke test: one still of the v1.01 street shot
say "test render (frame 20 of v1.01)"
(cd "$EP" && node render.mjs work/setup_check "20" | tail -1)
[ -s "$EP/work/setup_check/f0020.jpg" ] && say "OK - pipeline works. Test still: $EP/work/setup_check/f0020.jpg" || { say "test render FAILED"; exit 1; }
