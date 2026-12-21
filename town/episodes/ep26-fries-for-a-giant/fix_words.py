#!/usr/bin/env python3
"""fix_words.py: run after `python3 ../../../engine/voice.py work/voice_joined.wav --raw`. Puts the script's spelling back where whisper
heard it differently ("catch up" = "ketchup", "drive -through" = "drive-thru", "2"/"3"/"300" = words), then rebuilds the captions;
no caption runs past the video's END (hq/MISTAKES.md I2)."""
import json, subprocess, sys, re
END = 3822                  # story.js END = episode.json frames (the last word "milkshake." ends at 126.88 s; hard cut ~0.5 s later, it loops)
W = json.load(open("work/words.json"))
out = []; i = 0
while i < len(W):
    w = W[i]; n = W[i + 1] if i + 1 < len(W) else None
    if w["w"].lower() == "catch" and n and n["w"].lower().startswith("up"):
        out.append({"w": "ketchup,", "s": w["s"], "e": n["e"]}); i += 2; continue
    if w["w"].lower() == "drive" and n and "through" in n["w"].lower():
        out.append({"w": "drive-thru.", "s": w["s"], "e": n["e"]}); i += 2; continue
    if w["w"] == "2.": w = dict(w, w="two.")
    if w["w"] == "3": w = dict(w, w="three")
    if w["w"] == "300": w = dict(w, w="three hundred")
    out.append(w); i += 1
W = out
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
