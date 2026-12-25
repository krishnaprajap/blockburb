#!/bin/bash
# usage: work/rr.sh "f1,f2,..." [cols] [width]  -> work/rr.jpg
cd /home/user/blockburb/town/episodes/ep25-graveyard-toothbrushes
bash work/src/make.sh | tail -1
rm -rf work/r2 && mkdir -p work/r2
node ../../../engine/render.mjs work/r2 "$1" 2>&1 | tail -1
python3 work/sheet.py work/r2 work/rr.jpg ${2:-4} ${3:-500}
