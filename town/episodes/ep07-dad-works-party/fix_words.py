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
W[:] = [x for x in W if not (x["w"].lower().startswith(("huss", "pssssh")) and x["w"] != "sighs," and not (30.5 < x["s"] < 33))]   # idempotent
i = find("hard", 2.0) + 1; ins(i, [("Huss,", 2.93, 3.12), ("huss,", 3.14, 3.32), ("huss,", 3.33, 3.54)])
j = find("so", 2.0); W[j]["s"], W[j]["e"] = 3.56, 3.62
h2 = find("he", 3.0); W[h2]["s"], W[h2]["e"] = 3.62, 3.74
W.sort(key=lambda x: x["s"])
i = find("it's", 15.0); W[i].update(w="it", s=16.06, e=16.2)
k = find("size", 15.0); W[k].update(w="sighs,", s=16.2, e=16.6); ins(k + 1, [("pssh,", 16.62, 16.95)])
a = find("and", 16.3); W[a].update(s=16.96, e=17.08)
W[:] = [x for x in W if not (27.9 < x["s"] < 28.95)]   # whisper hears junk around the meme hits
a = find("whole", 28.9)
ins(a, [("Huss,", 28.08, 28.29), ("huss,", 28.30, 28.50), ("huss,", 28.51, 28.71), ("and", 28.72, 28.82), ("the", 28.83, 28.95)])
# "per hundred huss" stays the narrator's own spoken word (owner, 15 Dec 2026): no meme sound, no caption patch
f = find("floor", 35.0); ins(f - 1, [("Pssssh.", 35.59, 36.09)])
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
json.dump({"duration": 58.38}, open("work/phrases.json", "w"))   # captions.py (also run by finish.sh on the PC) never ends a chunk past the 58.40 s video
