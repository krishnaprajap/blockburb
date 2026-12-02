#!/usr/bin/env python3
"""lipsync.py voice.wav [work/mouth.json] [--fps 30] -> one mouth shape per video frame.

Shapes: "" (rest: the character's expression mouth), M (closed lips), E (wide, small opening), O (round), A (open), F (teeth on lip).
Loudness picks how open the mouth is; the spectrum picks the shape (bright = E/F, dark = O). Changes are smoothed so the
mouth never flickers faster than every 2 frames. Free and local (numpy only)."""
import sys, json, subprocess, numpy as np

args = [a for a in sys.argv[1:] if not a.startswith("--")]
src, dst = args[0], (args[1] if len(args) > 1 else "work/mouth.json")
fps = int(sys.argv[sys.argv.index("--fps") + 1]) if "--fps" in sys.argv else 30
SR = 16000
raw = subprocess.run(["ffmpeg", "-v", "quiet", "-i", src, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
hop = SR // fps; n = len(x) // hop
rms = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2) + 1e-12) for i in range(n)])
db = 20 * np.log10(rms + 1e-9); top = np.percentile(db, 95)
cent = []
for i in range(n):
    seg = x[i * hop:(i + 1) * hop] * np.hanning(hop); sp = np.abs(np.fft.rfft(seg)); fr = np.fft.rfftfreq(hop, 1 / SR)
    cent.append(float((sp * fr).sum() / (sp.sum() + 1e-9)))
cent = np.array(cent)
shapes = []
for i in range(n):
    lv = db[i] - top
    if lv < -32: s = ""                      # silence: rest face
    elif lv < -20: s = "M"
    elif cent[i] > 3200: s = "F" if lv < -12 else "E"
    elif cent[i] < 1300: s = "O"
    else: s = "A" if lv > -9 else "E"
    shapes.append(s)
for i in range(1, n - 1):                     # no single-frame flicker
    if shapes[i] != shapes[i - 1] and shapes[i] != shapes[i + 1]: shapes[i] = shapes[i - 1]
json.dump(shapes, open(dst, "w"))
from collections import Counter
print(f"{dst}: {n} frames ({n / fps:.1f} s)", dict(Counter(shapes)))
