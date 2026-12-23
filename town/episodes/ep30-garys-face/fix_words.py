#!/usr/bin/env python3
"""fix_words.py: run after `python3 ../../../engine/voice.py work/voice_joined.wav --raw --fit 58.6`. The script's spelling where whisper wrote digits
("20" = "twenty" / "Twenty"), then rebuilds the captions; no caption runs past the video's END (hq/MISTAKES.md I2)."""
import json, subprocess, sys, re
END = 1768                  # story.js END = episode.json frames
W = json.load(open("work/words.json"))
for i, w in enumerate(W):
    if w["w"].startswith("20"): w["w"] = ("Twenty" if i and W[i - 1]["w"].endswith(".") else "twenty") + w["w"][2:]
for a, b in zip(W, W[1:]):
    if a["e"] > b["s"]: a["e"] = b["s"]
json.dump(W, open("work/words.json", "w"), indent=1)
DUR = END / 30 - 0.05
json.dump({"duration": DUR}, open("work/phrases.json", "w"))
subprocess.run([sys.executable, "../../../engine/captions.py", "work/words.json", "work/captions.ass"], check=True)
t = open("work/captions.ass").read()
def clamp(m):
    h, mi, s = int(m.group(2)), int(m.group(3)), float(m.group(4)); v = h * 3600 + mi * 60 + s
    return m.group(1) + ("%d:%02d:%05.2f," % (int(DUR // 3600), int(DUR % 3600 // 60), DUR % 60) if v > DUR else m.group(0)[len(m.group(1)):])
t = re.sub(r"(Dialogue: \d+,[\d:.]+,)(\d+):(\d\d):([\d.]+),", clamp, t)
open("work/captions.ass", "w").write(t)
print(len(W), "words, last:", W[-1], "| END", END, "=", END / 30, "s")
