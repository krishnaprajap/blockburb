#!/usr/bin/env python3
"""fix_words.py: run after voice.py (whisper writes digits for the spoken numbers): puts the script's words back, then rebuilds the captions."""
import json, subprocess, sys
W = json.load(open("work/words.json"))
for x in W:
    if x["w"] == "7": x["w"] = "Seven"
    if x["w"] == "3.": x["w"] = "three."
    if x["w"] == "Then" and False: pass
json.dump(W, open("work/words.json", "w"), indent=1)
subprocess.run([sys.executable, "../../../engine/captions.py", "work/words.json", "work/captions.ass"], check=True)
