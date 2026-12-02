#!/usr/bin/env python3
"""Score + SFX stems for Earth Update v1.01 "Shadow Check" (840 frames = 28 s). Writes work/music.wav and work/sfx.wav (48 kHz stereo).
Eerie D-minor drone + music box until the hat reveal (f498), then the same music-box tune turns warm (F major) for Grandpa.
All sound is synthesised here (numpy/scipy), no samples. Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav

NF = 840; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(7)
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
# A: night, eerie (0-16.6 s): D drone + sparse music box in D minor, heartbeat under "Except Patch's"
M(drone(38, 16.8, 0.55), 0.0)
M(pad([50, 53, 57], 7.0, 0.5, 0.5), 0.0); M(pad([50, 53, 58], 6.0, 0.5, 0.5), 7.0); M(pad([49, 52, 57], 4.2, 0.55, 0.4), 12.6)
box = [(0.3, 74), (0.9, 77), (1.5, 76), (2.1, 72), (3.6, 74), (4.2, 69), (5.4, 70), (6.0, 69), (6.6, 65)]
for t, m in box: M(musicbox(m, 0.32), t, p=0.15)
for t, m in [(9.0, 74), (9.6, 73), (10.2, 70), (11.4, 69), (12.0, 70), (12.6, 65), (13.8, 64), (14.4, 61)]: M(musicbox(m, 0.3), t, p=-0.15)
for k in range(7): M(heartbeat(0.9), 7.4 + k * 0.78)
# B: the reveal turns warm (16.6-28 s): F - C - Dm - Bb, the music-box tune now in major, piano underneath
prog = [(16.6, [53, 57, 60], 41), (19.0, [52, 55, 60], 36), (21.4, [50, 53, 57], 38), (23.6, [50, 53, 58], 34), (25.6, [53, 57, 60], 41)]
for i, (t, ch, root) in enumerate(prog):
    d = (prog[i + 1][0] - t + 0.6) if i + 1 < len(prog) else DUR - t
    M(pad(ch, d, 0.62, 1.0), t); M(piano(root, 0.5, d), t)
    for k, m in enumerate(ch): M(piano(m + 12, 0.22, 1.6), t + 0.12 * k, p=-0.2 + 0.2 * k)
for t, m in [(17.0, 77), (17.6, 81), (18.2, 79), (18.8, 76), (19.6, 79), (20.2, 84), (20.8, 81), (21.8, 77), (22.4, 81), (23.0, 77),
             (24.0, 74), (24.6, 77), (25.2, 81), (26.0, 84), (26.6, 81), (27.2, 77)]:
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

# night air
air = lp(colored(N, R, 1.5), 700) * 0.12; place(sfx, np.stack([air, np.roll(air, 900)]), 0.0, 1.0)
# 1 footsteps (Patch walking), 2 the pop-up
for f in range(4, 52, 11): S(step(0.55), f, p=0.1 if (f // 11) % 2 else -0.1)
S(whoosh(0.3, 600, 3000, 0.35), 52); S(ding(0.55, 1320), 58)
for f in range(62, 94, 6): S(blip(1100, 1300, 0.05, 0.18), f, p=0.2)
S(ding(0.6, 1568), 96); S(ding(0.35, 2093), 99)
# 3 the clock: ticks, the midnight bell, shadows switch off one by one
for f in range(150, 168, 9): S(tick(0.5), f, p=0.3)
S(bell(0.8, 147), 168); S(bell(0.4, 220), 168)
for f, p in [(176, -0.6), (183, 0.6), (190, 0.4)]: S(fwip(0.6), f - 6, p=p); S(blip(900, 300, 0.12, 0.3), f, p=p)
# 4 Except Patch's: low hit, the lamp flickers
S(thunk(0.9, 52), 223); S(whoosh(0.9, 80, 600, 0.5, rev=True), 196)
for f in range(239, 258, 4): S(buzz(0.25), f, p=0.5)
# 5 followed him home: fast steps + an echo a beat behind
for f in range(258, 286, 7): S(step(0.6, 120), f, p=0.1); S(step(0.25, 90), f + 3, p=-0.3)
# 6 bathroom: door creak, drips
S(creak(0.45), 288, p=0.3)
for f in (300, 318, 331): S(drip(0.3), f, p=-0.3)
# 7-8 the bed, the phone
S(whoosh(0.6, 100, 900, 0.4), 336); S(thunk(0.5, 60), 338)
S(blip(1400, 1800, 0.06, 0.3), 381); S(blip(1800, 1400, 0.06, 0.25), 384)
for f in (386, 395, 404): S(blip(1500, 1500, 0.05, 0.25), f, p=0.2)
# 9 KNOWN ISSUE
S(err(0.55), 428); S(thunk(0.7, 65), 428); S(whoosh(0.25, 2500, 500, 0.35), 425)
# 10 the hat: shimmer as it fades in, a soft ding on the photo
S(shimmer(0.45), 500); S(ding(0.35, 1047), 531)
# 11 flashback: crickets, slow steps
for f in range(560, 636, 9): S(cricket(0.15), f, p=0.6 if (f // 9) % 2 else -0.6)
for f in range(560, 636, 16): S(step(0.25, 100), f, p=-0.1); S(step(0.18, 140), f + 8, p=0.1)
# 13 the Developer: typing, the stamp
for k, f in enumerate(range(706, 735, 2)): S(key(0.35), f + (k % 3) * 0.4, p=0.15)
S(stamp(0.8), 726)
# 14 end card
S(ding(0.45, 1397), 768); S(ding(0.3, 2093), 771)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
