#!/usr/bin/env python3
"""Score + SFX stems for TOWN Ep01 "Memory Shop" (840 frames = 28.0 s). Writes work/music.wav and work/sfx.wav.
Glass hit on frame 0, A-minor mystery, the LULLABY (the plant) at 8.5 s, silence on "It was me", heartbeat, then the lullaby returns warm in F major.
All sound is synthesised here (numpy/scipy), no samples. Cue times are video frames (30 fps). Original melody."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
NF = 840; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(11)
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
LULL = [(81, 1), (79, 1), (77, 2), (72, 2), (74, 1), (77, 1), (81, 1), (79, 1), (77, 1), (81, 1), (84, 2), (79, 1), (77, 3)]   # original lullaby (beats)
def lullaby(t0, beat=0.42, inst="box", a=0.3, shift=0, upto=99):
    t = t0
    for k, (m, b) in enumerate(LULL[:upto]):
        if inst == "box": M(musicbox(m + shift, a, 1.8), t, p=0.1)
        else: M(piano(m + shift, a, 2.2), t, p=-0.1)
        t += b * beat
    return t
# A mystery (0-8.5 s): A-minor pad + drone + sparse music box
M(pad([57, 60, 64], 4.4, 0.5, 0.5), 0.0); M(pad([53, 57, 60], 4.6, 0.5, 0.5), 4.1); M(drone(45, 8.6, 0.32), 0.0)
for t, m in [(0.3, 76), (0.9, 72), (1.5, 74), (2.1, 69), (3.0, 76), (3.6, 79), (4.4, 77), (5.2, 72), (6.2, 74), (7.0, 72), (7.7, 69)]: M(musicbox(m, 0.26), t, p=0.15)
# B THE PLANT (8.5-11.3 s): the lullaby alone on a music box over a soft F pad (Grandpa hums it)
M(pad([53, 57, 60], 3.2, 0.45, 0.6), 8.5); lullaby(8.55, 0.33, "box", 0.32, upto=9)
# C to the shop (11.3-14.15 s): Dm tension, slow heartbeat
M(pad([50, 53, 57], 3.0, 0.5, 0.4), 11.3); M(drone(38, 2.9, 0.35), 11.3)
for k in range(3): M(heartbeat(0.55), 11.6 + k * 0.85)
# D "It was me" (14.17 s): music drops out; only a high glassy tone
M(fades(modal(2.2, [(1760, 0.25, 1.2), (2640, 0.1, 0.8)]), 0.3, 0.6), 14.2, 0.6)
# E the jars (15-21 s): heartbeat under Am -> F -> Dm -> E, building
for t, ch in [(15.0, [57, 60, 64]), (16.5, [53, 57, 60]), (18.0, [50, 53, 57]), (19.5, [52, 56, 59])]: M(pad(ch, 1.8, 0.55, 0.6), t)
M(drone(45, 6.0, 0.4), 15.0)
for k in range(8): M(heartbeat(0.6 + 0.05 * k), 15.2 + k * 0.72)
# F the truth + the song (21-28 s): warm F - C - Dm - Bb - F, the lullaby on piano, music box on top at the end
prog = [(21.0, [53, 57, 60], 41), (22.6, [52, 55, 60], 36), (24.2, [50, 53, 57], 38), (25.6, [50, 53, 58], 34), (26.8, [53, 57, 60], 41)]
for i, (t, ch, root) in enumerate(prog):
    d = (prog[i + 1][0] - t + 0.6) if i + 1 < len(prog) else DUR - t
    M(pad(ch, d, 0.6, 1.0), t); M(piano(root, 0.45, d), t)
lullaby(21.0, 0.42, "piano", 0.42, shift=-12)
lullaby(24.0, 0.42, "box", 0.24, upto=9)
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

# 1 HOOK: glass hit on frame 0 (thunk + whoosh + glass ting + shimmer)
S(thunk(1.0, 55), 0); S(whoosh(0.35, 200, 2500, 0.55), 0); S(ding(0.6, 2093), 1); S(ding(0.35, 3136), 3); S(shimmer(0.4), 2)
# 2 Sam sells his: the counter bell, a jar set down
S(ding(0.45, 1568), 70); S(thunk(0.35, 140), 90)
# 3 the wall of jars
S(whoosh(0.4, 300, 2000, 0.3), 131); S(shimmer(0.35), 136)
# 4-5 the bench: birds by day, crickets at dusk
S(whoosh(0.3, 500, 2500, 0.25), 178)
for f in (190, 225): S(bird(0.2), f, p=-0.5)
for f in range(258, 338, 8): S(cricket(0.12), f, p=0.6 if (f // 8) % 2 else -0.6)
# 6 the walk: footsteps
for k, f in enumerate(range(342, 396, 9)): S(step(0.45, 105 if k % 2 else 118), f, p=0.15 if k % 2 else -0.15)
# 7 shop door bell, the lid pops, glow
S(ding(0.45, 1568), 396); S(ding(0.35, 1976), 399); S(blip(400, 1200, 0.1, 0.4), 405); S(shimmer(0.5), 407)
# 8-10 into the memories and back
S(whoosh(0.4, 2500, 300, 0.4), 423); S(shimmer(0.4), 425)
for f in (447, 467): S(whoosh(0.3, 400, 2800, 0.35), f); S(shimmer(0.25), f + 2)
S(whoosh(0.35, 2500, 200, 0.45), 488); S(thunk(0.7, 60), 490)
# 11 the sum counts up
for f in range(540, 570, 2): S(tick(0.22), f, p=0.2)
S(ding(0.55, 1397), 570); S(thunk(0.5, 70), 570)
# 12 the bill, PAID IN FULL stamp
S(fwip(0.4), 584); S(stamp(0.8), 606)
# 13-14 night bench: crickets, the end bubble
for f in range(632, 840, 9): S(cricket(0.1), f, p=0.6 if (f // 9) % 2 else -0.6)
S(ding(0.4, 1397), 768); S(ding(0.28, 2093), 771)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
