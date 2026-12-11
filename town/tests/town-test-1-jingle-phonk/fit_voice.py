#!/usr/bin/env python3
"""fit_voice.py (TOWN-TEST 1): the owner's take -> voice.wav with engine/voicefit.py's own method, in two parts.
Why two parts: the gate wants "phonk." done by 2.2 s (the take ends it at 2.54 s), but the gap BEFORE "Even him." must stay ~0.6 s:
the track drops on "phonk." and the dance needs a beat on screen before the camera goes to the monster. voicefit.fit() squeezes
every pause alike, so it runs once per part:
  part A "In this town, everyone dances to jingle bell phonk."  lead trimmed to 5 ms, the comma pause after "town" cut to 0.06 s
          (PROCESS box 6: no pause after "town"; voicefit sees only 0.14 s of it because the room tone has two -50 dB blips, so
          comma_cut() takes the whole 0.22 s run under the threshold + 1 dB, the same cut: middle of the silence, 10 ms crossfade),
          then the atempo cap x1.08 (never more, hq/MISTAKES.md I1). Cuts sit in silence only.
  part B "Even him."  the same x1.08, so both parts run at one speed.
Then A + silence + B with the gap "phonk." -> "Even" = GAP s. The voice itself is never stretched past x1.08.
Writes voice.wav (48 kHz, 24-bit) + work/voicefit.json (read by the gate's audio check). Then: python3 ../../../engine/voice.py work/voice_fit.wav --raw
Usage (in this folder): python3 fit_voice.py [EVEN_T]   (first run without it: it prints where "phonk." ends; pick the drop frame
right after it, EVEN_T = drop/30 + 60/129 s, run again with it)"""
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import voicefit as vf

# take 2 (owner, 11 Dec 2026: the line again, faster): 2.80 s, "phonk." ends 2.11 s raw, so NO speed-up is needed (x1.0 = the cleanest sound).
# Take 1 (work/voice_owner_original.mp3, 3.63 s) needed x1.08 and still ended "phonk." at 2.38 s (the gate's limit is 2.2 s).
SRC, SPLIT, TEMPO, COMMA, LEAD = "work/voice_owner_take2.mp3", 2.185, 1.0, 0.06, 0.005   # SPLIT = mid of the 0.15 s pause before "Even" (measured)
EVEN_T = float(sys.argv[1]) if len(sys.argv) > 1 else None   # where "Even" must start (s): the beat after the drop (story.js EVEN), set from the printed "phonk." end
SR = vf.SR
x = vf._load(SRC)
os.makedirs("work/fit", exist_ok=True)
def save(p, y): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", p], input=y.astype(np.float64).tobytes(), check=True)
k = int(SPLIT * SR); save("work/fit/b_in.wav", x[k:])

def comma_cut(y, keep, lo=0.5, hi=1.1):   # the pause after "town,": the longest run of 10 ms frames under voicefit's threshold + 1 dB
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
save("work/fit/a_in.wav", comma_cut(x[:k], COMMA))

def target_for(path, floor, lead):   # the target that puts every pause on the floor and the tempo exactly at TEMPO (no "re-record" warning)
    y = vf._load(path); P, _ = vf.pauses(y)
    first = P[0][1] if P and P[0][0] == 0 else 0
    last = P[-1][0] if P and P[-1][1] >= len(y) - SR // 100 else len(y)
    y = y[max(0, first - int(lead * SR)): min(len(y), last + int(0.25 * SR))]
    P, _ = vf.pauses(y); P = [(a, b) for a, b in P if a > 0 and b < len(y)]
    slack = sum(max(0.0, (b - a) / SR - floor) for a, b in P)
    return (len(y) / SR - slack) / TEMPO

def fitpart(src, out, floor, rep, lead=0.03):   # voicefit skips cuts under 0.02 s, so nudge the target up until it fits under the cap with no warning
    T = target_for(src, floor, lead)
    for _ in range(40):
        r = vf.fit(src, out, T, floor=floor, lead=lead, report=rep)
        if not r["warn"] and r["tempo"] <= 1.08: return r
        T *= 1.002
    return r
ra = fitpart("work/fit/a_in.wav", "work/fit/a.wav", COMMA, "work/fit/a.json", LEAD)
rb = fitpart("work/fit/b_in.wav", "work/fit/b.wav", 0.14, "work/fit/b.json")
A, B = vf._load("work/fit/a.wav"), vf._load("work/fit/b.wav")

def edges(y):   # first / last sample above the speech threshold (voicefit's own: 95th pct - 35 dB, >= -55 dBFS)
    hop = SR // 100; n = len(y) // hop; e = 10 * np.log10((y[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    on = np.where(e >= max(np.percentile(e, 95) - 35.0, -55.0))[0]; return on[0] * hop, (on[-1] + 1) * hop
a_end, b_start = edges(A)[1], edges(B)[0]
GAP = (EVEN_T - a_end / SR) if EVEN_T else 0.5   # 'phonk.' (energy end) -> 'Even' (energy start)
fill = max(0, int(round(GAP * SR)) - (len(A) - a_end) - b_start)
y = np.concatenate([A, np.zeros(fill), B])
save("work/voice_fit.wav", y)
rep = {"source_s": round(len(x) / SR, 2), "trimmed_s": round(ra["trimmed_s"] + rb["trimmed_s"], 2), "after_pauses_s": round(ra["after_pauses_s"] + rb["after_pauses_s"], 2),
       "final_s": round(len(y) / SR, 2), "pauses": ra["pauses"] + rb["pauses"], "pause_alpha": 0.0, "pause_floor_s": COMMA,
       "tempo": max(ra["tempo"], rb["tempo"]), "method": f"pause-tighten + atempo, in two parts (gap before 'Even him.' set to {GAP} s: 'Even' on the beat after the drop)",
       "warn": ra["warn"] or rb["warn"], "parts": [ra, rb]}
json.dump(rep, open("work/voicefit.json", "w"), indent=1)
print(f"work/voice_fit.wav {len(y) / SR:.2f} s: 'phonk.' ends ~{a_end / SR:.2f} s, 'Even' starts ~{(len(A) + fill + b_start) / SR:.2f} s, x{rep['tempo']}")
