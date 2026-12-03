#!/bin/bash
# stills.sh "0,80,140,..." : run in the episode folder. ONE command for a review round:
# renders one still per frame into work/test, builds work/sheet.jpg (8 per row, in order), runs the exact clip check,
# and lists clip hits (allowed contacts are filtered with ALLOW="regex", e.g. ALLOW="prop@-4990.5,0.0,-6.2" = Patch's bed).
set -e
E="$(cd "$(dirname "$0")" && pwd)"; FR="$1"; [ -z "$FR" ] && { echo 'usage: stills.sh "0,80,140"'; exit 1; }
rm -rf work/test; mkdir -p work/test
node "$E/render.mjs" work/test "$FR" 2>&1 | grep -E "DONE|PAGEERROR|Error" || true
N=$(echo "$FR" | tr ',' '\n' | wc -l); COLS=$(( N < 8 ? N : 8 ))
ffmpeg -loglevel error -y -pattern_type glob -i 'work/test/f*.jpg' -vf "scale=300:-1,tile=${COLS}x$(( (N + COLS - 1) / COLS )):padding=4:color=white" -frames:v 1 -q:v 3 work/sheet.jpg
echo "sheet: work/sheet.jpg ($N stills)"
node "$E/clipcheck.mjs" . 2>&1 | grep -vE "${ALLOW:-^NO_ALLOWED_CONTACTS$}" | tail -15
