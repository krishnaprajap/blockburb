#!/bin/bash
# stills.sh "0,80,140,..." : run in the episode folder. ONE command for a review round:
# renders one still per frame into work/test, makes review copies with the REAL captions burned in (as in the final video) and the
# Shorts/Reels UI zones outlined in red (top bar, title area, Like/Share buttons), builds work/sheet.jpg (8 per row, in order),
# then runs the GATE (engine/gate.sh stills: selftest, hook rules, every-2nd-frame clip + look check, owner's notes, allow.txt,
# changes since the owner's OK). 🔴 Show the owner the sheet ONLY when the gate is GREEN (the SendUserFile hook enforces it).
# Allowed contacts/poses: one regex per line in the episode's allow.txt (also written in script.md).
set -e
E="$(cd "$(dirname "$0")" && pwd)"; FR="$1"; [ -z "$FR" ] && { echo 'usage: stills.sh "0,80,140"'; exit 1; }
rm -rf work/test; mkdir -p work/test work/fonts; cp "$E/web/Anton.ttf" work/fonts/ 2>/dev/null || true
node "$E/render.mjs" work/test "$FR" 2>&1 | grep -E "DONE|PAGEERROR|Error" || true
echo "$FR" > work/test/frames.txt
ZONES="drawbox=x=0:y=0:w=iw:h=ih*0.08:color=red@0.55:t=5,drawbox=x=0:y=ih*0.8:w=iw*0.89:h=ih*0.2:color=red@0.55:t=5,drawbox=x=iw*0.89:y=ih*0.4:w=iw*0.11:h=ih*0.6:color=red@0.55:t=5"
for s in work/test/f*.jpg; do
  b=$(basename "$s" .jpg); F=$((10#${b#f}))
  CAP=""; [ -f work/captions.ass ] && CAP="setpts=PTS+$F/30/TB,ass=work/captions.ass:fontsdir=work/fonts,"
  ffmpeg -loglevel error -y -loop 1 -framerate 30 -i "$s" -vf "${CAP}${ZONES}" -frames:v 1 -q:v 3 "work/test/r${b#f}.jpg" || cp "$s" "work/test/r${b#f}.jpg"
done
N=$(echo "$FR" | tr ',' '\n' | wc -l); COLS=$(( N < 8 ? N : 8 ))
ffmpeg -loglevel error -y -pattern_type glob -i 'work/test/r*.jpg' -vf "scale=300:-1,tile=${COLS}x$(( (N + COLS - 1) / COLS )):padding=4:color=white" -frames:v 1 -q:v 3 work/sheet.jpg
echo "sheet: work/sheet.jpg ($N stills, captions burned in, UI zones in red)"
bash "$E/gate.sh" stills
