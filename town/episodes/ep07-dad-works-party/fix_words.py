#!/usr/bin/env python3
"""fix_words.py: run after `python3 ../../../engine/voice.py work/voice_joined.wav --raw` (it rebuilds work/words.json from whisper, which never
hears the owner's HUSS meme sound): puts the Huss / pssh / Pssssh caption words back at their measured times, then rebuilds the captions."""
import json, subprocess, sys
W = json.load(open("work/words.json"))
def find(w, after=0.0):
    for i, x in enumerate(W):
        if x["w"].lower().strip('.,?!"') == w.lower() and x["s"] >= after - 0.01: return i
    raise SystemExit("not found: " + w)
def ins(i, ws): W[i:i] = [{"w": w, "s": s, "e": e} for w, s, e in ws]
W[:] = [x for x in W if not (x["w"].lower().startswith(("huss", "pssssh")) and x["w"] != "sighs,")]   # idempotent
i = find("hard", 2.0) + 1; ins(i, [("Huss,", 2.93, 3.12), ("huss,", 3.14, 3.32), ("huss,", 3.33, 3.54)])
j = find("so", 2.0); W[j]["s"], W[j]["e"] = 3.56, 3.62
i = find("it's", 15.0); W[i].update(w="it", s=16.06, e=16.2)
k = find("size", 15.0); W[k].update(w="sighs,", s=16.2, e=16.6); ins(k + 1, [("pssh,", 16.62, 16.95)])
a = find("and", 16.3); W[a].update(s=16.96, e=17.08)
a = find("and", 28.0); W[a].update(s=28.78, e=28.88); W[a + 1].update(s=28.88, e=28.98)
ins(a, [("Huss,", 28.14, 28.35), ("huss,", 28.36, 28.56), ("huss,", 28.57, 28.77)])
h = find("hundred", 31.0); W[h]["e"] = 31.54; ins(h + 1, [("huss.", 31.55, 31.84)])
th = find("That's", 31.0); W[th].update(s=31.98, e=32.14)
f = find("floor", 35.0); ins(f - 1, [("Pssssh.", 35.55, 36.05)])
fl = find("floor", 46.0); ins(fl - 1, [("Huss,", 44.70, 44.95), ("huss,", 45.10, 45.50), ("huss.", 45.60, 46.15)])
W.sort(key=lambda x: x["s"])
for a, b in zip(W, W[1:]):
    if a["e"] > b["s"]: a["e"] = b["s"]
json.dump(W, open("work/words.json", "w"), indent=1)
subprocess.run([sys.executable, "../../../engine/captions.py", "work/words.json", "work/captions.ass"], check=True)
# the video is 58.40 s: no caption may run past it (videocheck)
import re
t = open("work/captions.ass").read()
t = re.sub(r"(Dialogue: \d+,[\d:.]+,)0:00:(5[89]\.\d\d),", lambda m: m.group(1) + ("0:00:58.38," if float(m.group(2)) > 58.38 else "0:00:" + m.group(2) + ","), t)
open("work/captions.ass", "w").write(t)
