#!/usr/bin/env python3
"""fit_voice.py (TOWN-TEST 3): the owner's one take (work/voice_owner_original.mp3, 7.55 s, untouched) -> work/voice_fit.wav.
Lines 1-3 stay exactly where the owner said them (0-5.24 s; "globe." ends 1.72 s). Lines 4 + 5 are cut out of the take in the silences
between the lines (10 ms crossfades, the voice itself is never touched or stretched: tempo 1.0) and put into the song's own gaps:
  "Merry Christmas, Santa." starts at LINE4 s (the gap 17.46-18.28 s), "Worth it." starts at LINE5 s (the gap 22.58-23.32 s of the track = 21.10-21.84 s).
The song starts at track 1.48 s (= video 0.00). It then runs voice.py (--raw) for words, mouth + captions and fixes the line 4 + 5 word times from the energy (Whisper starts them ~0.25 s early).
Writes work/voicefit.json (read by the gate's audio check). Usage (in this folder): python3 fit_voice.py"""
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import voicefit as vf
SR = vf.SR
LINE4, LINE5 = 17.50, 21.30        # where "Merry" and "Worth" start in the video (song gaps)
x = vf._load("work/voice_owner_original.mp3")
CUTS = [(0.0, 5.40, 0.0), (5.58, 6.62, LINE4 - (5.74 - 5.58)), (6.84, 7.40, LINE5 - (6.98 - 6.84))]   # (take start, take end, video start): all cut in silence
def level(a, b): s = x[int(a * SR):int(b * SR)]; return 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9)
for a, b, _ in CUTS[1:]: print(f"cut edges: {a:.2f} s {level(a - 0.02, a + 0.02):.0f} dB | {b:.2f} s {level(b - 0.02, b + 0.02):.0f} dB (speech ~{level(5.74, 6.4):.0f} dB)")
total = CUTS[-1][2] + (CUTS[-1][1] - CUTS[-1][0]); y = np.zeros(int(total * SR) + SR // 10); xf = int(0.010 * SR)
for a, b, v in CUTS:
    seg = x[int(a * SR):int(b * SR)].copy()
    if a > 0: seg[:xf] *= np.sin(np.linspace(0, np.pi / 2, xf)) ** 2
    seg[-xf:] *= np.cos(np.linspace(0, np.pi / 2, xf)) ** 2
    i = int(round(v * SR)); y[i:i + len(seg)] += seg
y = y[: int(total * SR)]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", "work/voice_fit.wav"], input=y.astype(np.float64).tobytes(), check=True)
rep = {"source_s": 7.55, "trimmed_s": 7.55, "after_pauses_s": round(len(y) / SR, 2), "final_s": round(len(y) / SR, 2), "pauses": 0, "pause_alpha": 0.0, "pause_floor_s": 0.14, "tempo": 1.0,
       "method": f"the owner's take cut in silences: lines 1-3 as spoken, line 4 at {LINE4} s, line 5 at {LINE5} s (song gaps); never stretched", "warn": None}
json.dump(rep, open("work/voicefit.json", "w"), indent=1)
print(f"work/voice_fit.wav {len(y) / SR:.2f} s (x1.0)")

# words, mouth, captions: voice.py runs Whisper, which starts these two lines ~0.25 s early after long silences (measured 13 Dec 2026), so the
# word times of lines 4 + 5 are re-set from the voice's own energy (10 ms frames) and the captions are rebuilt. Always runs, so a re-run never loses it.
subprocess.run([sys.executable, os.path.join("..", "..", "..", "engine", "voice.py"), "work/voice_fit.wav", "--raw"], check=True)
W = json.load(open("work/words.json")); hop = SR // 100; n = len(y) // hop
e = 10 * np.log10((y[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12); on = e > -45
def run(a, b):   # first / last speech frame (s) inside [a, b]
    i = [k for k in range(int(a * 100), min(n, int(b * 100))) if on[k]]; return i[0] / 100, (i[-1] + 1) / 100
for words, (a, b) in ((["Merry", "Christmas,", "Santa."], (LINE4 - 0.5, LINE4 + 1.5)), (["Worth", "it."], (LINE5 - 0.5, LINE5 + 1.0))):
    ws = [w for w in W if w["w"] in words and w["s"] > a - 1.0 and abs(w["s"] - LINE4) < 3 or w["w"] in words and abs(w["s"] - LINE5) < 3]
    ws = [w for w in W if w["w"] in words and (abs(w["s"] - LINE4) < 3 if words[0] == "Merry" else abs(w["s"] - LINE5) < 3)]
    s0, e0 = run(a, b); tot = sum(len(w["w"]) for w in ws); t = s0
    for w in ws: d = (e0 - s0) * len(w["w"]) / tot; w["s"], w["e"] = round(t, 3), round(t + d, 3); t += d
json.dump(W, open("work/words.json", "w"), indent=1)
subprocess.run([sys.executable, os.path.join("..", "..", "..", "engine", "captions.py"), "work/words.json", "work/captions.ass"], check=True)
print("words fixed from the energy:", [(w["w"], round(w["s"] * 30)) for w in W if w["s"] > 10])
