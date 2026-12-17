#!/usr/bin/env python3
"""fix_words.py: run after `python3 ../../../engine/voice.py work/voice_joined.wav --raw`. Drops whisper's made-up tail ("It's cold." at 57.32 s,
zero length: not in the take), then rebuilds the captions; no caption runs past the 58.0 s video."""
import json, subprocess, sys, re
W = json.load(open("work/words.json"))
W[:] = [x for x in W if not (x["s"] >= 57.3 and x["e"] - x["s"] < 0.1)]
for a, b in zip(W, W[1:]):
    if a["e"] > b["s"]: a["e"] = b["s"]
json.dump(W, open("work/words.json", "w"), indent=1)
DUR = 57.75   # the video is 1734 frames = 57.80 s; captions end inside it (videocheck: <= length + 0.05)
json.dump({"duration": DUR}, open("work/phrases.json", "w"))
subprocess.run([sys.executable, "../../../engine/captions.py", "work/words.json", "work/captions.ass"], check=True)
t = open("work/captions.ass").read()
t = re.sub(r"(Dialogue: \d+,[\d:.]+,)0:00:(5[6-9]\.\d\d),", lambda m: m.group(1) + ("0:00:%.2f," % DUR if float(m.group(2)) > DUR else "0:00:" + m.group(2) + ","), t)
open("work/captions.ass", "w").write(t)
print(len(W), "words, last:", W[-1])
