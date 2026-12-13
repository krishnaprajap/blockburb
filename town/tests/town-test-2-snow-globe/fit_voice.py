#!/usr/bin/env python3
"""fit_voice.py (TOWN-TEST 2): the owner's one take (all 4 lines) -> voice.wav, each line placed on its beat. Built on TEST 1's.
The take (work/voice_owner_original.mp3, measured in script.md) is cut in the middle of its 3 silences (1.88 / 3.71 / 5.05 s) into:
  1 "In this town, we live inside a snow globe."   lead trimmed to 5 ms, the 0.22 s pause after "town," cut to 0.06 s
                                                   (PROCESS box 6; TEST 1's comma_cut: the middle of the silence, 10 ms crossfade)
  2 "Every Christmas Eve, somebody shakes it."     starts on the drop (the first shake)
  3 "Even Santa goes flying."                       starts on bar 2's downbeat (the sleigh tumbles in)
  4 "AGAIN!"                                        CUT (owner, 12 Dec 2026: "Cut AGAIN!", the gate's 1.5 s dead-air rule): not placed
Every line keeps the owner's own speed (x1.0: no stretch at all, hq/MISTAKES.md I1) and its own inner pauses; only the silence
between the lines changes. voicefit.fit() trims each line's lead/tail (a target far over its length = no pause cut, no tempo).
Writes voice.wav (48 kHz, 24-bit) + work/voicefit.json (read by the gate's audio check). Then: python3 ../../../engine/voice.py work/voice_fit.wav --raw
Usage (in this folder): python3 fit_voice.py   (the start times = story.js's frames, below: keep them in step)"""
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import voicefit as vf

SRC, COMMA, LEAD = "work/voice_owner_original.mp3", 0.06, 0.005
SPLITS = [1.88, 3.71, 5.05]                       # mid-silence (measured: energy gaps 1.72-2.04, 3.57-3.85, 4.95-5.15 s)
BEAT = 1800 / 129                                  # frames per beat (129.0 BPM)
DROP = 57                                          # story.js DROP: the track's first kick
BAR = lambda i: DROP + 4 * i * BEAT
START = [LEAD, (DROP + 3) / 30, (BAR(1) + 2) / 30, (BAR(7) + 2 * BEAT + 1) / 30]   # where each line's first sound lands (s)
SR = vf.SR
x = vf._load(SRC)
os.makedirs("work/fit", exist_ok=True)
def save(p, y): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", p], input=y.astype(np.float64).tobytes(), check=True)

def comma_cut(y, keep, lo=0.3, hi=0.8):   # the pause after "town,": the longest run of 10 ms frames under voicefit's threshold + 1 dB
    hop = SR // 100; n = len(y) // hop
    e = 10 * np.log10((y[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    thr = max(np.percentile(e, 95) - 35.0, -55.0) + 1.0
    best, i = (0, 0), int(lo * 100)
    while i < int(hi * 100):
        if e[i] < thr:
            j = i
            while j < n and e[j] < thr: j += 1
            if j - i > best[1] - best[0]: best = (i, j)
            i = j
        else: i += 1
    a, b = best[0] * hop, best[1] * hop
    h, xf = int(keep * SR / 2), int(0.010 * SR); cf = np.sin(np.linspace(0, np.pi / 2, xf)) ** 2
    p1, p2 = y[: a + h + xf], y[b - h:]
    print(f"comma pause {a / SR:.2f}-{b / SR:.2f} s ({(b - a) / SR:.2f} s) -> {keep} s")
    return np.concatenate([p1[:-xf], p1[-xf:] * cf[::-1] + p2[:xf] * cf, p2[xf:]])

def edges(y):   # first / last sample above the speech threshold (voicefit's own: 95th pct - 35 dB, >= -55 dBFS)
    hop = SR // 100; n = len(y) // hop; e = 10 * np.log10((y[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    on = np.where(e >= max(np.percentile(e, 95) - 35.0, -55.0))[0]; return on[0] * hop, (on[-1] + 1) * hop

cuts = [0] + [int(s * SR) for s in SPLITS] + [len(x)]
parts, reps = [], []
PLACED = 3                                         # lines 1-3 only ("AGAIN!" cut by the owner, 12 Dec 2026)
for i in range(PLACED):
    seg = x[cuts[i]:cuts[i + 1]]
    if i == 0: seg = comma_cut(seg, COMMA)
    save(f"work/fit/l{i + 1}_in.wav", seg)
    r = vf.fit(f"work/fit/l{i + 1}_in.wav", f"work/fit/l{i + 1}.wav", 999.0, floor=0.14, lead=LEAD if i == 0 else 0.03, report=f"work/fit/l{i + 1}.json")
    assert r["tempo"] <= 1.0005 and not r["warn"], r      # x1.0: the owner's own speed
    parts.append(vf._load(f"work/fit/l{i + 1}.wav")); reps.append(r)

out = np.zeros(int(18.0 * SR)); end = 0
for i, (p, t) in enumerate(zip(parts, START)):
    a, b = edges(p); o = max(0, int(round(t * SR)) - a)
    assert o >= end - int(0.005 * SR) or i == 0, f"line {i + 1} would overlap line {i}"
    out[o:o + len(p)] += p; end = o + len(p)
    print(f"line {i + 1}: {(o + a) / SR:.2f}-{(o + b) / SR:.2f} s")
y = out[:end]
save("work/voice_fit.wav", y)
rep = {"source_s": round(len(x) / SR, 2), "trimmed_s": round(sum(r["trimmed_s"] for r in reps), 2), "after_pauses_s": round(sum(r["after_pauses_s"] for r in reps), 2),
       "final_s": round(len(y) / SR, 2), "pauses": sum(r["pauses"] for r in reps), "pause_alpha": 1.0, "pause_floor_s": COMMA,
       "tempo": 1.0, "method": "3 lines placed on their beats (x1.0, no stretch; only the comma pause after 'town,' cut to 0.06 s)",
       "warn": None, "parts": reps}
json.dump(rep, open("work/voicefit.json", "w"), indent=1)
print(f"work/voice_fit.wav {len(y) / SR:.2f} s, x1.0")
