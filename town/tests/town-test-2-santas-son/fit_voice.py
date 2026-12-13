#!/usr/bin/env python3
"""fit_voice.py (TOWN-TEST 2): the owner's take (work/voice_owner.mp3, 5.49 s, 4 lines) -> voice.wav, each line on its bar.
Never stretched (x1.0, hq/MISTAKES.md I1). Cuts only in the take's own silences (engine/voicefit.pauses), 10 ms fades:
  L1 "In this town, a monster eats one dad a year."  at 0.00 s (the comma pause after "town" 0.16 -> 0.06 s: no pause after "town")
  L2 "This year, he picked mine."                    right after it, the take's own 0.25 s gap
  L3 "He never ate them."                            at L3_T (bar 8: the dads step out)
  L4 "He just missed his dad."                       at L4_T (bar 9: the teary eyes)
The owner's 2nd take (work/voice_owner_extra.mp3, 5.75 s, 12 Dec 2026) fills bars 2-6 (the gate: no voice gap over 1.5 s), cut at its own pauses:
  E1 "He juggles my snowballs and lifts Dad up like candy."  at E1_T (the juggling)
  E2 "One lick."                                              at E2_T (on the lick, bar 4)
  E3 "Then a sleigh crash-lands, and Santa grabs his ear."    at E3_T (bar 5: the sleigh comes down)
Writes voice.wav (48 kHz, 24-bit) + work/voicefit.json. Then: python3 ../../../engine/voice.py voice.wav --raw"""
import json, os, sys, subprocess
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import voicefit as vf
SR = vf.SR
BAR = 4 * 60 / 129.0
L3_T, L4_T = 7 * BAR + 0.10, 8 * BAR + 0.10          # 13.12 s, 14.98 s (bars 8 + 9 start at 13.02 / 14.88 s)
E1_T, E2_T, E3_T = 4.00, 7.60, 9.45
x = vf._load("work/voice_owner.mp3")
P, _ = vf.pauses(x, 0.12)
S = lambda t: int(round(t * SR))
def pause_at(t):   # the measured pause around time t
    for a, b in P:
        if a <= S(t) <= b: return a, b
    raise SystemExit(f"no pause at {t}")
def fade(y, n=int(0.01 * SR)):
    y = y.copy(); r = np.sin(np.linspace(0, np.pi / 2, n)) ** 2; y[:n] *= r; y[-n:] *= r[::-1]; return y
c0, c1 = pause_at(0.66)                     # the comma after "town"
p12 = pause_at(2.2); p23 = pause_at(3.6); p34 = pause_at(4.37)
keep = S(0.06)
L1 = np.concatenate([x[:c0 + keep // 2], x[c1 - keep // 2: p12[0] + S(0.04)]])
L1[c0 + keep // 2 - S(0.005): c0 + keep // 2] *= np.linspace(1, 0, S(0.005)); L1[c0 + keep // 2: c0 + keep // 2 + S(0.005)] *= np.linspace(0, 1, S(0.005))
gap12 = x[p12[0] + S(0.04): p12[1] - S(0.03)]           # the take's own gap (room tone kept)
L2 = x[p12[1] - S(0.03): p23[0] + S(0.05)]
L3 = fade(x[p23[1] - S(0.03): p34[0] + S(0.05)])
L4 = fade(x[p34[1] - S(0.03): len(x)])
head = np.concatenate([L1, gap12, fade(L2)])
y = np.zeros(S(L4_T) + len(L4) + S(0.1))
y[:len(head)] = head
y[S(L3_T) - S(0.03): S(L3_T) - S(0.03) + len(L3)] += L3
y[S(L4_T) - S(0.03): S(L4_T) - S(0.03) + len(L4)] += L4
xe = vf._load("work/voice_owner_extra.mp3") * 10 ** (-1.6 / 20)   # the 2nd take is 1.6 dB louder (speech RMS): matched to the first
Pe, _ = vf.pauses(xe, 0.12); Se = [(a / SR, b / SR) for a, b in Pe]
pe = lambda t: next((a, b) for a, b in Pe if a <= S(t) <= b)
q1, q2 = pe(2.3), pe(3.05)
E1 = fade(xe[S(0.0): q1[0] + S(0.05)]); E2 = fade(xe[q1[1] - S(0.03): q2[0] + S(0.05)]); E3 = fade(xe[q2[1] - S(0.03): min(len(xe), S(5.53) + S(0.05))])
for T, E in ((E1_T, E1), (E2_T, E2), (E3_T, E3)):
    y[S(T) - S(0.03): S(T) - S(0.03) + len(E)] += E
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", "voice.wav"], input=y.tobytes(), check=True)
rep = {"source_s": round(len(x) / SR, 2), "final_s": round(len(y) / SR, 2), "tempo": 1.0, "warn": False, "pause_floor_s": 0.06,
       "method": "lines placed on bars, cuts in the take's own silences only, x1.0 (no stretch)",
       "lines_at_s": [0.0, round(len(L1) / SR + len(gap12) / SR, 3), E1_T, E2_T, E3_T, round(L3_T, 3), round(L4_T, 3)], "L1_end_s": round((p12[0] - (c1 - c0 - keep)) / SR, 3)}
json.dump(rep, open("work/voicefit.json", "w"), indent=1)
print(rep)
