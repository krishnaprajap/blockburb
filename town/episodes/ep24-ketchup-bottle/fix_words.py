#!/usr/bin/env python3
"""fix_words.py: run after `python3 ../../../engine/voice.py work/voice_joined.wav --raw`. Adds the short "Crunch." whisper missed
(measured in voice.wav: 103.95-104.40 s, between "bottle." and "Then"), then rebuilds the captions; no caption runs past the video's END."""
import json, subprocess, sys, re
END = 3820                  # story.js END = episode.json frames (the last word "empty." ends at ~126.6 s; a hard cut ~0.7 s later, it loops)
W = json.load(open("work/words.json"))
if not any(w["w"].lower().startswith("crunch") and w["s"] > 100 for w in W):
    i = next(k for k, w in enumerate(W) if w["s"] > 103.9)
    W.insert(i, {"w": "Crunch.", "s": 103.95, "e": 104.40})
for a, b in zip(W, W[1:]):
    if a["e"] > b["s"]: a["e"] = b["s"]
json.dump(W, open("work/words.json", "w"), indent=1)
DUR = END / 30 - 0.05       # captions end inside the video (videocheck + hookcheck: <= length + 0.05)
json.dump({"duration": DUR}, open("work/phrases.json", "w"))
subprocess.run([sys.executable, "../../../engine/captions.py", "work/words.json", "work/captions.ass"], check=True)
t = open("work/captions.ass").read()
def clamp(m):
    h, mi, s = int(m.group(2)), int(m.group(3)), float(m.group(4)); v = h * 3600 + mi * 60 + s
    return m.group(1) + ("%d:%02d:%05.2f," % (int(DUR // 3600), int(DUR % 3600 // 60), DUR % 60) if v > DUR else m.group(0)[len(m.group(1)):])
t = re.sub(r"(Dialogue: \d+,[\d:.]+,)(\d+):(\d\d):([\d.]+),", clamp, t)
open("work/captions.ass", "w").write(t)
print(len(W), "words, last:", W[-1], "| END", END, "=", END / 30, "s")
