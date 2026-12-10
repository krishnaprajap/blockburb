# TOWN ep06: whisper dropped "Silent." (14.6-15.1 s) and the last word "bud.", and heard "snored it" as "snorted". Run after voice.py, then captions.py.
import json, subprocess, sys
w = json.load(open("work/words.json"))
if not any(x["w"].startswith("Silent") for x in w):
    i = next(k for k, x in enumerate(w) if x["w"] == "cups."); w.insert(i + 1, {"w": "Silent.", "s": 14.6, "e": 15.1})
i = next((k for k, x in enumerate(w) if x["w"] == "snorted"), None)
if i is not None:
    s, e = w[i]["s"], w[i]["e"]; m = round(s + (e - s) * 0.55, 2)
    w[i:i + 1] = [{"w": "snored", "s": s, "e": m}, {"w": "it", "s": m, "e": e}]
if w[-1]["w"] != 'bud."': w.append({"w": 'bud."', "s": 56.5, "e": 56.78})
json.dump(w, open("work/words.json", "w"), indent=1)
subprocess.run([sys.executable, "../../../engine/captions.py", "work/words.json", "work/captions.ass"], check=True)
