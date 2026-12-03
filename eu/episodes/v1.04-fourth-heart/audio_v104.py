#!/usr/bin/env python3
"""Score + SFX stems for Earth Update v1.04 "The Fourth Heart" (871 frames = 29.03 s). Writes work/music.wav and work/sfx.wav.
Hit + heart pops on frame 0 over a heartbeat pulse, bright pops when the update shows the hearts, a curious count, one lonely note
for the Boss's single heart, a playful bounce for the laughing, suspense for the known issue and the taps, then a tender piano
flashback (ball, kids, horn, screech, air brakes) and warm F major from the floating hearts to the end card.
All sound is synthesised here (numpy/scipy), no samples. Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav

NF = 871; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(7)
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
# A: hook (0-4.1 s): D-minor pad, low drone, music box, a soft heartbeat pulse under it all
M(pad([50, 53, 57], 4.3, 0.45, 0.4), 0.0); M(drone(38, 4.3, 0.3), 0.0)
for t, m in [(0.2, 74), (0.75, 77), (1.3, 76), (1.9, 69), (2.5, 74), (3.1, 72), (3.6, 69)]: M(musicbox(m, 0.28), t, p=0.15)
for t in (0.3, 1.3, 2.3, 3.3): M(heartbeat(0.5), t)
# B: the update + hearts popping (4.1-7.6 s): bright F - C, quick music box
for t, ch in [(4.1, [53, 57, 60]), (5.9, [52, 55, 60])]: M(pad(ch, 2.0, 0.5, 0.9), t); M(piano(ch[0] - 12, 0.35, 1.8), t)
for k in range(12): M(musicbox([77, 81, 84, 81][k % 4], 0.2), 4.2 + k * 0.27, p=0.2 if k % 2 else -0.2)
# C: counting (7.6-10.8 s): curious Bb - F, plucks; then ONE lonely note for the Boss's single heart
M(pad([46, 50, 53], 1.7, 0.45, 0.7), 7.6); M(pad([53, 57, 60], 1.6, 0.45, 0.7), 9.2)
for t, m in [(7.7, 70), (8.0, 74), (8.3, 77), (8.8, 74), (9.3, 77), (9.6, 81), (9.9, 84)]: M(piano(m, 0.22, 0.9), t, p=-0.1)
M(pad([57], 1.0, 0.35, 0.3), 10.8); M(musicbox(81, 0.35, 2.0), 10.8)
# D: laughing (11.6-13.9 s): playful bouncing staccato in F
for k, m in enumerate([65, 72, 69, 72, 65, 72, 70, 74, 65, 72, 69, 77]): M(piano(m, 0.3, 0.25), 11.6 + k * 0.19, p=0.25 if k % 2 else -0.25)
for t in (11.6, 12.36, 13.12): M(piano(41, 0.35, 0.5), t)
# E: known issue + the taps (13.9-20.2 s): suspense, D-minor drone, a rising music box
M(drone(38, 6.4, 0.38), 13.9); M(pad([50, 53, 57], 3.2, 0.4, 0.35), 13.9); M(pad([50, 53, 58], 3.2, 0.4, 0.45), 17.1)
for k, m in enumerate([69, 70, 72, 74, 72, 74, 76, 77, 76, 77, 79, 81]): M(musicbox(m, 0.18 + 0.01 * k), 14.2 + k * 0.5, p=0.15 if k % 2 else -0.15)
# F: the flashback (20.2-23.5 s): tender piano Dm - Bb - F, music box; tension swell under the truck
for t, ch, root in [(20.2, [50, 53, 57], 38), (21.3, [46, 50, 53], 34), (22.4, [53, 57, 60], 41)]:
    M(pad(ch, 1.4, 0.5, 0.6), t); M(piano(root, 0.45, 1.4), t)
    for k, m in enumerate(ch): M(piano(m + 12, 0.2, 1.2), t + 0.14 * k, p=-0.2 + 0.2 * k)
for t, m in [(20.4, 74), (20.9, 77), (21.5, 74), (22.0, 70), (22.6, 72)]: M(musicbox(m, 0.22), t, p=0.1)
M(drone(38, 1.3, 0.5), 22.8)
# G + H: the hearts float to the kids, the Developer, the end card (23.5-29 s): warm F - C - Dm - Bb - F
prog = [(23.5, [53, 57, 60], 41), (25.0, [52, 55, 60], 36), (26.2, [50, 53, 57], 38), (27.2, [50, 53, 58], 34), (28.2, [53, 57, 60], 41)]
for i, (t, ch, root) in enumerate(prog):
    d = (prog[i + 1][0] - t + 0.6) if i + 1 < len(prog) else DUR - t
    M(pad(ch, d, 0.6, 1.0), t); M(piano(root, 0.5, d), t)
    for k, m in enumerate(ch): M(piano(m + 12, 0.22, 1.6), t + 0.12 * k, p=-0.2 + 0.2 * k)
for t, m in [(23.7, 81), (24.2, 84), (24.8, 81), (25.4, 79), (26.0, 77), (26.6, 81), (27.2, 84), (27.9, 81), (28.5, 77)]: M(musicbox(m, 0.28), t, p=0.1)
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

def pop(a=1.0, f0=900):   # a heart appearing
    y = blip(f0 * 1.6, f0, 0.06, a); c = 0.4 * a * modal(0.05, [(f0 * 3.1, 1, 0.006)]); n = min(len(y), len(c)); y[:n] += c[:n]; return y
def boing(a=1.0):   # rubber ball bounce
    t = tt(0.22); y = np.sin(phase(150 + 90 * np.exp(-t / 0.04))) * np.exp(-t / 0.07); th = thunk(1.0, 120); y[: len(th)] += 0.4 * th[: len(y)]; return a * y
def horn(a=1.0, dur=0.7):
    t = tt(dur); y = lp(np.sign(np.sin(TAU * 311 * t)) + np.sign(np.sin(TAU * 370 * t)), 1800); return a * 0.4 * fades(y, 0.02, 0.08)
def rumble(dur, a=1.0):
    t = tt(dur); y = 0.6 * np.sin(TAU * 46 * t) + lp(R.standard_normal(len(t)), 160) * 3; return a * fades(y * (0.4 + 0.6 * t / dur), 0.1, 0.05) / 2
def screech(dur, a=1.0):
    t = tt(dur); y = np.sin(phase(2900 + 300 * np.sin(TAU * 7 * t))) * 0.6 + bp(R.standard_normal(len(t)), 2200, 4500) * 0.8
    return a * fades(y, 0.03, 0.15) / 1.6
def airbrake(a=1.0): t = tt(0.7); return a * hp(R.standard_normal(len(t)), 2500) * np.exp(-t / 0.25) * 0.6

# 1 HOOK: sound hit on frame 0 (low thunk + whoosh + shimmer) + a row of heart pops; the Boss's slow steps
S(thunk(1.0, 50), 0); S(whoosh(0.35, 200, 2500, 0.55), 0); S(shimmer(0.3), 1)
for k, f in enumerate([2, 4, 6, 8]): S(pop(0.35, 700 + 120 * k), f, p=-0.4 + 0.25 * k)
for f in (24, 72, 118): S(step(0.4, 100), f, p=0.05)
# 2 Earth update 1.04 on the phone, then the hearts pop over Patch (4) and Ava (3)
S(whoosh(0.3, 600, 3000, 0.35), 124); S(ding(0.55, 1175), 128)
for f in range(130, 150, 5): S(blip(1000, 1200, 0.05, 0.18), f, p=0.2)
for k, f in enumerate([188, 191, 194]): S(pop(0.5, 800 + 150 * k), f, p=-0.1)
S(pop(0.45, 1500), 197); S(shimmer(0.25), 198)
for k, f in enumerate([194, 197, 200]): S(pop(0.25, 900 + 100 * k), f, p=0.4)
# 3 "Most people had three" (3 ticks) ... "Patch had four" (3 ticks + the gold one shimmers)
for k, f in enumerate([232, 240, 248]): S(pop(0.35, 900 + 120 * k), f)
for k, f in enumerate([266, 271, 276]): S(pop(0.35, 900 + 120 * k), f)
S(ding(0.4, 1760), 282); S(shimmer(0.3), 283)
# 4 the Boss walks in; "One heart": one low heartbeat
for f in (300, 320, 340): S(step(0.45, 98), f, p=0.05)
S(heartbeat(0.7), 323)
# 5 laughing: Sam points (fwip), Patch joins in
S(fwip(0.3), 350); S(whoosh(0.2, 1500, 3000, 0.2), 386)
# 6 known issue
S(err(0.5), 421); S(thunk(0.6, 65), 421); S(whoosh(0.25, 2500, 500, 0.3), 418)
# 7 Patch taps the extra heart: arm whoosh, tap, the gold heart lights, the tag pops, a low hit
S(whoosh(0.25, 400, 2000, 0.3), 488); S(click(0.5), 503); S(shimmer(0.45), 503); S(pop(0.5, 1200), 525); S(ding(0.45, 1568), 526); S(thunk(0.6, 55), 528)
# 8 Sam taps his: same sounds, then "Same name": a deeper hit
S(whoosh(0.25, 400, 2000, 0.3), 562); S(click(0.5), 574); S(shimmer(0.4), 574); S(pop(0.5, 1200), 580); S(ding(0.45, 1568), 581)
S(thunk(0.8, 45), 586); S(heartbeat(0.6), 590)
# 9a flashback in: a reverse whoosh; the ball bounces, little running steps
S(whoosh(0.6, 3000, 300, 0.4, rev=True), 600)
for k, f in enumerate([614, 630, 643, 653, 661, 667]): S(boing(0.5 - 0.06 * k), f, p=0.1 + 0.05 * k)
for f in range(618, 684, 7): S(step(0.25, 150), f, p=-0.25 if (f // 7) % 2 else 0.25)
# 9b the truck: horn, engine rumble, the Boss's running steps, tyres screech
S(horn(0.6, 0.8), 684); S(rumble(1.4, 0.7), 684)
for f in (686, 691, 696, 701): S(step(0.55, 95), f, p=-0.2)
S(screech(0.9, 0.5), 694)
# 9c safe: air brakes, then the two hearts float down (shimmer) and land (two soft dings)
S(airbrake(0.5), 705); S(thunk(0.5, 60), 705); S(shimmer(0.4), 709); S(ding(0.4, 1397), 720); S(ding(0.35, 1760), 722)
# 10 the Developer: typing, the stamp on "working as intended"
for k, f in enumerate(range(730, 758, 2)): S(key(0.35), f + (k % 3) * 0.4, p=0.15)
S(stamp(0.8), 760)
# end card: the three walk together (three sets of soft steps), the card ding
for f in range(796, 868, 17): S(step(0.25, 115), f, p=-0.35); S(step(0.25, 95), f + 6, p=0.0); S(step(0.22, 105), f + 11, p=0.35)
S(ding(0.45, 1397), 794); S(ding(0.3, 2093), 797)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
