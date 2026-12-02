#!/bin/bash
# Lazy machine setup for Blockburb (cloud session or Linux/WSL). Safe to run again; a quick check when everything is there.
#   bash setup.sh                 quick check: installs only what is missing for rendering + audio (no render, no Whisper)
#   bash setup.sh --render-test   also renders ONE test still (do this once, right before the first real render)
#   bash setup.sh --whisper       also installs faster-whisper (only when word timings are needed)
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$ROOT/eu/episodes/v1.01-shadow-check"      # shared engine location (web/ + tools)
say() { echo "[setup] $*"; }

python3 -c "import numpy, scipy, PIL" 2>/dev/null || { say "installing numpy scipy pillow"; pip install -q numpy scipy pillow; }
command -v ffmpeg >/dev/null || { say "installing ffmpeg"; (sudo apt-get install -y -qq ffmpeg || apt-get install -y -qq ffmpeg); }
if ! fc-match Anton | grep -qi anton; then say "installing the Anton font"; mkdir -p ~/.fonts && cp "$ENGINE/web/Anton.ttf" ~/.fonts/Anton-Regular.ttf && fc-cache -f >/dev/null; fi
if ! node -e "require('playwright')" 2>/dev/null && ! [ -d "$(npm root -g)/playwright" ]; then
  say "installing playwright + chromium"; (cd "$ENGINE" && npm i playwright >/dev/null && npx playwright install chromium)
fi

for a in "$@"; do case "$a" in
  --whisper) python3 -c "import faster_whisper" 2>/dev/null || { say "installing faster-whisper"; pip install -q faster-whisper; }
             say "run Whisper with HF_HUB_DISABLE_XET=1" ;;
  --render-test) say "test render (one still)"; (cd "$ENGINE" && node render.mjs work/setup_check "20" | tail -1)
             [ -s "$ENGINE/work/setup_check/f0020.jpg" ] && say "render OK" || { say "test render FAILED"; exit 1; } ;;
  *) say "unknown option $a" ;;
esac; done
say "ready"
