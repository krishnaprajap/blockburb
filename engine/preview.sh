#!/bin/bash
# quick look (no gate; run in the episode folder: bash ../../../engine/preview.sh "0,120,480" 6): render the frames, burn captions + UI zones, tile into work/pv.jpg
E="$(cd "$(dirname "$0")" && pwd)"; FR="$1"; COLS=${2:-6}
rm -rf work/pv; mkdir -p work/pv work/fonts; cp "$E/web/Anton.ttf" work/fonts/ 2>/dev/null || true
node "$E/render.mjs" work/pv "$FR" 2>&1 | grep -E "PAGEERROR|Error" | head -5
ZONES="drawbox=x=0:y=0:w=iw:h=ih*0.08:color=red@0.55:t=5,drawbox=x=0:y=ih*0.8:w=iw*0.89:h=ih*0.2:color=red@0.55:t=5,drawbox=x=iw*0.89:y=ih*0.4:w=iw*0.11:h=ih*0.6:color=red@0.55:t=5"
for s in work/pv/f*.jpg; do b=$(basename "$s" .jpg); F=$((10#${b#f}))
  ffmpeg -loglevel error -y -loop 1 -framerate 30 -i "$s" -vf "setpts=PTS+$F/30/TB,ass=work/captions.ass:fontsdir=work/fonts,${ZONES}" -frames:v 1 -q:v 3 "work/pv/r${b#f}.jpg"; done
N=$(ls work/pv/r*.jpg | wc -l)
ffmpeg -loglevel error -y -pattern_type glob -i 'work/pv/r*.jpg' -vf "scale=300:-1,tile=${COLS}x$(( (N + COLS - 1) / COLS )):padding=4:color=white" -frames:v 1 -q:v 3 work/pv.jpg && echo "work/pv.jpg ($N)"
