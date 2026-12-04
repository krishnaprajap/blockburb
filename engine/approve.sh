#!/bin/bash
# approve.sh ["frames"] : run in the episode folder RIGHT AFTER the owner OKs the stills ("ok", "go on", "looks good").
# Saves what the owner approved: approved/fNNNN.jpg (small renders of the stills they saw + every 25th frame), approved/frames.txt,
# approved/hash.txt. From then on gate.sh re-renders these frames and lists every one that changed (work/changes.jpg, before | after):
# nothing the owner approved can change silently. Commit approved/ with the episode.
set -e
E="$(cd "$(dirname "$0")" && pwd)"; [ -f story.js ] || { echo "run approve.sh in an episode folder"; exit 2; }
NF=$(python3 -c "import json; print(json.load(open('episode.json'))['frames'])" 2>/dev/null || echo 0)
[ "$NF" -gt 0 ] || { echo "episode.json needs \"frames\" first"; exit 2; }
FR=$(python3 - "${1:-$(cat work/test/frames.txt 2>/dev/null)}" "$NF" <<'PY'
import sys
fs = set(range(0, int(sys.argv[2]), 25)) | {int(sys.argv[2]) - 1}
for part in sys.argv[1].replace(" ", "").split(","):
    if not part: continue
    rng, _, st = part.partition(":")
    a, _, b = rng.partition("-"); fs |= set(range(int(a), int(b or a) + 1, int(st or 1)))
print(",".join(str(f) for f in sorted(f for f in fs if 0 <= f < int(sys.argv[2]))))
PY
)
rm -rf approved; mkdir -p approved
SCALE=0.25 Q=0.8 node "$E/render.mjs" approved "$FR" 2>&1 | grep -E "DONE|PAGEERROR|Error" || true
echo "$FR" > approved/frames.txt; node "$E/gatehash.mjs" . > approved/hash.txt; date -u "+%F %H:%M UTC" > approved/date.txt
echo "approved: $(ls approved/f*.jpg | wc -l) frames saved in approved/ (commit them). gate.sh now flags every change to these."
