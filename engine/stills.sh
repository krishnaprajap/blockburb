#!/bin/bash
# stills.sh "0,80,140,..." : run in the episode folder. ONE command for a review round:
# renders one still per frame into work/test, builds work/sheet.jpg (8 per row, in order), runs the exact clip check
# (every 2nd frame of the episode; FRAMES="..." to change) and shows a 🔴 banner for every hit that is not allowed.
# Allowed contacts: one regex per line in the episode's allow.txt (e.g. "patchdad into prop@-4990.5" = lying on his bed), also written in script.md.
set -e
E="$(cd "$(dirname "$0")" && pwd)"; FR="$1"; [ -z "$FR" ] && { echo 'usage: stills.sh "0,80,140"'; exit 1; }
rm -rf work/test; mkdir -p work/test
node "$E/render.mjs" work/test "$FR" 2>&1 | grep -E "DONE|PAGEERROR|Error" || true
N=$(echo "$FR" | tr ',' '\n' | wc -l); COLS=$(( N < 8 ? N : 8 ))
ffmpeg -loglevel error -y -pattern_type glob -i 'work/test/f*.jpg' -vf "scale=300:-1,tile=${COLS}x$(( (N + COLS - 1) / COLS )):padding=4:color=white" -frames:v 1 -q:v 3 work/sheet.jpg
echo "sheet: work/sheet.jpg ($N stills)"
if [ -z "$FRAMES" ]; then NF=$(python3 -c "import json; print(json.load(open('episode.json'))['frames'])" 2>/dev/null || echo 840); export FRAMES="0-$((NF - 1)):2"; fi
[ -f allow.txt ] && ALLOW="$(grep -vE '^\s*(#|$)' allow.txt | paste -sd'|')"
echo "clip check: frames $FRAMES (characters, H.actor props, feet in the ground, floating)"
node "$E/clipcheck.mjs" . > work/clips.txt 2>&1 || true
grep -h "PAGEERROR" work/clips.txt | head -3 || true
HITS="$(grep -E '^f[0-9]+ ' work/clips.txt | grep -vE "${ALLOW:-^NO_ALLOWED_CONTACTS$}" || true)"
if [ -n "$HITS" ]; then
  printf '\033[41;97m 🔴 %s HITS: something goes through something / sinks / floats. Fix EVERY one before the owner sees anything. \033[0m\n' "$(echo "$HITS" | wc -l)"
  echo "$HITS" | sed -E 's/^f([0-9]+) /\1 /; s/ depth .*//; s/ hovering .*/ hovering/' | awk '{f=$1; $1=""; k=$0; if (!(k in a)) a[k]=f; b[k]=f; n[k]++} END {for (k in a) print n[k] "x" k "  (frames " a[k] "-" b[k] ")"}' | sort -rn | head -20
  echo "details: work/clips.txt (DETAIL=1 for which part)"
else echo "✅ clip check clean (allowed: ${ALLOW:-none})"; fi
