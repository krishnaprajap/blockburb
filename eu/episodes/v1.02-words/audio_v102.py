#!/usr/bin/env python3
"""Score + SFX stems for Earth Update v1.02 "10,000 Words a Day" (846 frames = 28.2 s). Writes work/music.wav and work/sfx.wav.
Hit on frame 0, curious A-minor music box, brighter street, tense "one day, two days", then warm F major at the lake.
All sound is synthesised here (numpy/scipy), no samples. Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav

NF = 846; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(7)
mid = lambda m: 440.0 * 2 ** ((m - 69) / 12)
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def M(x, t, g=1.0, p=0.0):
    if t < DUR: place(mus, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def S(x, f, g=1.0, p=0.0):
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

# ---------------------------------------------------------------- instruments
def musicbox(m, a=1.0, dur=1.6):
    f = mid(m); return a * fades(modal(dur, [(f, 1.0, 0.9), (f * 3.0, 0.35, 0.25), (f * 5.04, 0.12, 0.1), (f * 2.0, 0.2, 0.5)]), 0.001, 0.08)
def pad(ms, dur, a=1.0, bright=1.0):
    t = tt(dur); y = np.zeros_like(t)
    for m in ms:
        f = mid(m)
        for d in (-0.004, 0.0, 0.004): y += np.sin(phase(f * (1 + d) * (1 + 0.002 * np.sin(TAU * 0.25 * t)))) + 0.25 * bright * np.sin(phase(2 * f * (1 + d)))
    y = lp(y, 900 + 1500 * bright)
    return a * fades(y / (len(ms) * 3.5), min(1.2, dur / 3), min(1.2, dur / 3))
def drone(m, dur, a=1.0):
    t = tt(dur); f = mid(m)
    y = np.sin(TAU * f * t) + 0.5 * np.sin(TAU * f * 1.498 * t + 1) + 0.3 * lp(colored(len(t), R, 1.0), 250)
    return a * y * (1 + 0.2 * np.sin(TAU * 0.18 * t)) * fades(np.ones_like(t), 1.5, 1.0)
def heartbeat(a=1.0):
    def thump(f0):
        t = tt(0.25); return np.sin(phase(f0 * (1 + 0.5 * np.exp(-t / 0.02)))) * np.exp(-t / 0.07)
    y = np.zeros(ns(0.6)); y[: ns(0.25)] += thump(55); k = ns(0.22); y[k: k + ns(0.25)] += 0.7 * thump(50)
    return a * y
def piano(m, a=1.0, dur=2.0):
    f = mid(m); return a * fades(modal(dur, [(f, 1.0, 1.2), (f * 2.001, 0.45, 0.7), (f * 3.003, 0.2, 0.4), (f * 4.01, 0.1, 0.25)]), 0.003, 0.1)

# ---------------------------------------------------------------- score
# A: hook + mystery (0-5.5 s): A-minor pad, music box motif
M(pad([57, 60, 64], 5.8, 0.5, 0.5), 0.0); M(drone(45, 5.8, 0.35), 0.0)
for t, m in [(0.25, 76), (0.75, 72), (1.25, 74), (1.75, 69), (2.6, 76), (3.1, 79), (3.6, 77), (4.1, 72), (4.8, 74)]: M(musicbox(m, 0.3), t, p=0.15)
# B: the update + the street (5.5-10.9 s): brighter C - G - Am - F, quick music box
for t, ch in [(5.5, [60, 64, 67]), (6.85, [59, 62, 67]), (8.2, [57, 60, 64]), (9.55, [57, 60, 65])]: M(pad(ch, 1.9, 0.5, 0.9), t); M(piano(ch[0] - 12, 0.35, 1.6), t)
for k in range(21): M(musicbox([72, 76, 79, 76, 74, 79, 77][k % 7], 0.24), 5.6 + k * 0.255, p=0.2 if k % 2 else -0.2)
# C: Grandpa stops talking (10.9-17.9 s): sparse, tense, heartbeat under the week
M(pad([57, 60, 64], 3.6, 0.5, 0.4), 10.9); M(pad([53, 57, 60], 3.6, 0.5, 0.4), 14.3); M(drone(45, 7.0, 0.4), 10.9)
for t, m in [(11.0, 76), (11.9, 72), (14.6, 74), (15.4, 72), (16.1, 69)]: M(musicbox(m, 0.28), t, p=-0.15)
for k in range(6): M(heartbeat(0.7), 12.4 + k * 0.72)
# D: the lake (17.9-28.2 s): warm F - C - Dm - Bb - F, piano + music box in major
prog = [(17.9, [53, 57, 60], 41), (20.0, [52, 55, 60], 36), (22.0, [50, 53, 57], 38), (24.0, [50, 53, 58], 34), (25.9, [53, 57, 60], 41)]
for i, (t, ch, root) in enumerate(prog):
    d = (prog[i + 1][0] - t + 0.6) if i + 1 < len(prog) else DUR - t
    M(pad(ch, d, 0.62, 1.0), t); M(piano(root, 0.5, d), t)
    for k, m in enumerate(ch): M(piano(m + 12, 0.22, 1.6), t + 0.12 * k, p=-0.2 + 0.2 * k)
for t, m in [(18.3, 77), (18.9, 81), (19.5, 79), (20.1, 76), (20.8, 79), (21.4, 84), (22.0, 81), (22.9, 77), (23.5, 81), (24.1, 77),
             (24.9, 74), (25.5, 77), (26.1, 81), (26.8, 84), (27.4, 81)]:
    M(musicbox(m, 0.3), t, p=0.1)
mus = convolve_st(mus, make_ir(2.4, 3))[:, :N] * 0.9 + mus * 0.35

# ---------------------------------------------------------------- SFX
def whoosh(dur=0.35, lo=300, hi=2500, a=1.0, rev=False):
    n = ns(dur); u = np.arange(n) / n; env = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    y = bp(R.standard_normal(n), min(lo, hi), max(lo, hi)) * env
    return a * y / (np.abs(y).max() + 1e-9)
def step(a=1.0, f0=110):
    t = tt(0.12); y = np.sin(phase(f0 * (1 + 0.6 * np.exp(-t / 0.01)))) * np.exp(-t / 0.035) + 0.5 * bp(R.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.012)
    return a * y / np.abs(y).max()
def ding(a=1.0, f0=1320): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def blip(f0, f1, dur=0.08, a=1.0):
    t = tt(dur); y = np.sin(phase(f0 * (f1 / f0) ** (t / dur))) * np.exp(-t / (dur * 0.6)); return a * fades(y, 0.002, 0.01)
def tick(a=1.0): return a * modal(0.08, [(3200, 1, 0.01), (5100, 0.4, 0.006)])
def bell(a=1.0, f0=196): return a * fades(modal(4.0, [(f0, 1, 2.2), (f0 * 2.0, 0.5, 1.2), (f0 * 2.76, 0.35, 0.8), (f0 * 5.4, 0.12, 0.3)]), 0.002, 0.3)
def fwip(a=1.0): return whoosh(0.28, 1800, 7000, a, rev=True)
def buzz(a=1.0, dur=0.12):
    t = tt(dur); return a * np.sign(np.sin(TAU * 120 * t)) * 0.4 * np.exp(-t / dur) + a * 0.2 * hp(R.standard_normal(len(t)), 3000) * np.exp(-t / 0.02)
def creak(a=1.0, dur=0.9):
    t = tt(dur); f = 180 + 120 * np.sin(TAU * 0.9 * t) ** 2; y = bp(np.sign(np.sin(phase(f))) * (0.6 + 0.4 * np.sin(TAU * 31 * t)), 300, 2500)
    return a * fades(y * np.sin(np.pi * t / dur), 0.02, 0.1) / (np.abs(y).max() + 1e-9)
def drip(a=1.0): t = tt(0.15); return a * np.sin(phase(900 * (1 + 1.5 * np.exp(-t / 0.01)))) * np.exp(-t / 0.03)
def err(a=1.0):
    t = tt(0.45); y = (np.sin(TAU * 140 * t) + 0.5 * np.sign(np.sin(TAU * 210 * t))) * np.exp(-t / 0.25); return a * lp(y, 2500) * 0.6
def thunk(a=1.0, f0=70): t = tt(0.6); return a * np.sin(phase(f0 * (1 + 0.8 * np.exp(-t / 0.02)))) * np.exp(-t / 0.18)
def shimmer(a=1.0):
    y = np.zeros(ns(1.6))
    for i, f in enumerate([1760, 2217, 2637, 3520, 4434]): b = ding(0.5, f); k = ns(0.06 * i); m = min(len(b), len(y) - k); y[k:k + m] += b[:m]
    return a * y / np.abs(y).max()
def key(a=1.0): return a * modal(0.05, [(2600 + 400 * R.random(), 1, 0.006), (4100, 0.4, 0.004)])
def stamp(a=1.0):
    y = thunk(a, 95); n = bp(R.standard_normal(ns(0.08)), 400, 3000) * np.exp(-tt(0.08) / 0.015); y[: len(n)] += 0.5 * a * n; return y
def cricket(a=1.0):
    t = tt(0.25); return a * np.sin(TAU * 4300 * t) * (np.sin(TAU * 30 * t) > 0) * np.exp(-t / 0.15) * 0.5

def water(dur, a=1.0):
    n = ns(dur); y = lp(colored(n, R, 1.2), 900) * (0.7 + 0.3 * np.sin(TAU * 0.4 * tt(dur))); return a * fades(y / (np.abs(y).max() + 1e-9), 0.4, 0.4)
def bird(a=1.0):
    t = tt(0.18); return a * fades(np.sin(phase(3200 + 900 * np.sin(TAU * 22 * t))) * np.exp(-t / 0.08), 0.005, 0.03)

# 1 HOOK: sound hit on frame 0 (low thunk + whoosh + shimmer), the hook text pops
S(thunk(1.0, 55), 0); S(whoosh(0.35, 200, 2500, 0.55), 0); S(shimmer(0.35), 1); S(blip(700, 1400, 0.07, 0.35), 2)
S(tick(0.35), 92); S(tick(0.3), 120)
# 2 Earth update 1.02 on the phone
S(whoosh(0.3, 600, 3000, 0.35), 166); S(ding(0.55, 1320), 170)
for f in range(172, 190, 5): S(blip(1100, 1300, 0.05, 0.18), f, p=0.2)
S(ding(0.6, 1568), 190); S(ding(0.35, 2093), 193)
# 3 the street: day air, birds, counters ticking down as people talk
day = lp(colored(ns(3.4), R, 1.0), 1500) * 0.08; place(sfx, np.stack([day, np.roll(day, 700)]), F(221), 1.0)
for f in (230, 262, 296): S(bird(0.25), f, p=0.5)
for f in range(224, 283, 5): S(tick(0.2), f, p=-0.3 if f % 2 else 0.3)
# 4 Patch's counter spins to 0, then the empty buzz
for f in range(283, 312, 2): S(blip(1500 - (f - 283) * 25, 1400 - (f - 283) * 25, 0.04, 0.22), f, p=-0.2)
S(err(0.6), 312); S(thunk(0.6, 60), 312)
# 5 But Grandpa... (one soft tick on the frozen counter)
S(whoosh(0.5, 200, 1200, 0.3), 323); S(tick(0.4), 345)
# 6 one day / two days / a whole week: whoosh + rising counter ding on every cut
for f, p0 in [(372, 1047), (388, 1175), (404, 1397)]: S(whoosh(0.25, 400, 2500, 0.3), f - 3); S(ding(0.45, p0), f + 2)
# 7-8 patch notes, KNOWN ISSUE, he looks up
S(blip(1400, 1800, 0.06, 0.3), 436); S(blip(1800, 1400, 0.06, 0.25), 439)
for f in (442, 450, 458): S(blip(1500, 1500, 0.05, 0.25), f, p=0.2)
S(err(0.55), 478); S(thunk(0.7, 65), 478); S(whoosh(0.25, 2500, 500, 0.35), 475); S(shimmer(0.35), 500)
# 9-11 the lake: water lapping, birds at sunset, crickets at night, birds at dawn; the counter running down; it hits 0
place(sfx, pan(water(10.4, 0.25), 0.0), F(540), 1.0)
for f in (548, 570): S(bird(0.2), f, p=-0.5)
for f in range(596, 624, 7): S(cricket(0.14), f, p=0.6 if (f // 7) % 2 else -0.6)
S(shimmer(0.3), 624)
for f in range(598, 700, 6): S(tick(0.14), f, p=0.2)
for f in (640, 668, 690): S(bird(0.22), f, p=0.5)
S(ding(0.4, 880), 700)
# 12 the Developer: typing, the stamp
for k, f in enumerate(range(720, 740, 2)): S(key(0.35), f + (k % 3) * 0.4, p=0.15)
S(stamp(0.8), 740)
# end card
S(ding(0.45, 1397), 778); S(ding(0.3, 2093), 781)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
