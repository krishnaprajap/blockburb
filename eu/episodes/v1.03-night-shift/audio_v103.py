#!/usr/bin/env python3
"""Score + SFX stems for Earth Update v1.03 "The Night Shift" (840 frames = 28.0 s). Writes work/music.wav and work/sfx.wav.
Hit on frame 0, eerie D-minor music box at night, the clock stops at 11:59, a frozen silent town with footsteps, then warm F major
from the hat tip to the end.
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
# A: hook + the stopped clock (0-5.4 s): D-minor pad, low drone, slow music box
M(pad([50, 53, 57], 5.6, 0.5, 0.4), 0.0); M(drone(38, 5.6, 0.35), 0.0)
for t, m in [(0.25, 74), (0.8, 69), (1.4, 72), (2.0, 65), (2.7, 74), (3.3, 77), (3.9, 76), (4.5, 69)]: M(musicbox(m, 0.3), t, p=0.15)
# B: the update (5.4-8.1 s): brighter Bb - F, quick music box
for t, ch in [(5.4, [58, 62, 65]), (6.75, [57, 60, 65])]: M(pad(ch, 1.9, 0.5, 0.9), t); M(piano(ch[0] - 12, 0.35, 1.6), t)
for k in range(10): M(musicbox([74, 77, 81, 77, 74][k % 5], 0.22), 5.5 + k * 0.255, p=0.2 if k % 2 else -0.2)
# C: the skipped night (8.1-19.6 s): the music drains away; drone + sparse box + heartbeat (the frozen town is almost silent)
M(pad([50, 53, 57], 3.0, 0.45, 0.3), 8.1); M(drone(38, 11.5, 0.42), 8.1); M(pad([46, 50, 53], 5.0, 0.35, 0.3), 14.5)
for t, m in [(9.3, 69), (10.6, 65), (13.0, 62), (16.0, 69), (17.4, 68)]: M(musicbox(m, 0.24), t, p=-0.15)
# D: the hat tip to the end (19.6-28 s): warm F - C - Dm - Bb - F, piano + music box in major
prog = [(19.6, [53, 57, 60], 41), (21.1, [52, 55, 60], 36), (22.4, [50, 53, 57], 38), (23.4, [50, 53, 58], 34), (25.0, [53, 57, 60], 41)]
for i, (t, ch, root) in enumerate(prog):
    d = (prog[i + 1][0] - t + 0.6) if i + 1 < len(prog) else DUR - t
    M(pad(ch, d, 0.62, 1.0), t); M(piano(root, 0.5, d), t)
    for k, m in enumerate(ch): M(piano(m + 12, 0.22, 1.6), t + 0.12 * k, p=-0.2 + 0.2 * k)
for t, m in [(19.9, 77), (20.5, 81), (21.2, 79), (21.8, 76), (22.5, 79), (23.1, 84), (23.7, 81), (24.4, 77), (25.2, 81), (25.9, 84), (26.6, 81), (27.3, 77)]:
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

def click(a=1.0): return a * modal(0.06, [(1800, 1, 0.008), (900, 0.6, 0.012)])
def freeze(a=1.0): return whoosh(0.6, 3000, 300, a, rev=True)

# 1 HOOK: sound hit on frame 0 (low thunk + whoosh + shimmer), the hook text pops; night air + crickets that stop
S(thunk(1.0, 50), 0); S(whoosh(0.35, 200, 2500, 0.55), 0); S(shimmer(0.3), 1); S(blip(700, 1400, 0.07, 0.3), 2)
for f in range(4, 46, 7): S(cricket(0.12), f, p=0.6 if (f // 7) % 2 else -0.6)
# 2 the town hall clock: tick-tock, the last tick, then it freezes at 11:59 (bell hit)
for k, f in enumerate(range(53, 98, 15)): S(tick(0.45 if k % 2 else 0.35), f, p=0.2)
S(bell(0.45, 147), 98); S(freeze(0.35), 96)
# 3 the shadow's footsteps on the empty sidewalk (it stops at f140); a low hit on "Why?"
for f in range(112, 140, 9): S(step(0.55, 105), f, p=-0.15)
S(thunk(0.55, 55), 146); S(whoosh(0.3, 2500, 400, 0.25), 160)
# 4 Earth update 1.03 on the phone
S(whoosh(0.3, 600, 3000, 0.35), 166); S(ding(0.55, 1175), 170)
for f in range(172, 190, 5): S(blip(1000, 1200, 0.05, 0.18), f, p=0.2)
S(ding(0.6, 1397), 190); S(ding(0.35, 1760), 193)
# 5 the whole town skips: lights clicking off, far to near, then a soft freeze
for k, f in enumerate(range(248, 274, 3)): S(click(0.3 + 0.03 * k), f, p=-0.4 + 0.1 * k)
S(freeze(0.3), 272)
# 6 except Patch: heartbeat under the blanket
for k in range(3): S(heartbeat(0.55), 282 + k * 20)
# 7 frozen streets, the fountain stopped mid-splash: almost silence, a thin ice shimmer
S(freeze(0.3), 317); S(shimmer(0.2), 352)
# 8 then footsteps: two loud steps with an echo, heartbeat
S(step(0.8, 95), 392); S(step(0.45, 95), 397); S(step(0.8, 95), 404); S(step(0.45, 95), 409); S(heartbeat(0.6), 400)
# 9 it walks every street, then stops at a window
for f in range(418, 452, 9): S(step(0.55, 105), f, p=0.2)
# 10 it stops at Patch's house
S(step(0.6, 100), 479); S(thunk(0.5, 60), 486)
# 11 known issue
S(err(0.5), 522); S(thunk(0.6, 65), 522); S(whoosh(0.25, 2500, 500, 0.3), 519)
# 12 the hat tip: a warm shimmer, the night turns kind
S(whoosh(0.4, 300, 1800, 0.3), 594); S(shimmer(0.4), 600)
# 13 walking together: two sets of steps, slower
for k, f in enumerate(range(636, 702, 10)): S(step(0.4, 115), f, p=-0.3); S(step(0.35, 92), f + 5, p=0.3)
# 14 the Developer: typing, the stamp
for k, f in enumerate(range(702, 722, 2)): S(key(0.35), f + (k % 3) * 0.4, p=0.15)
S(stamp(0.8), 722)
# end card (+ the walk continues softly)
for f in range(752, 836, 10): S(step(0.25, 115), f, p=-0.3); S(step(0.22, 92), f + 5, p=0.3)
S(ding(0.45, 1397), 756); S(ding(0.3, 2093), 759)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
