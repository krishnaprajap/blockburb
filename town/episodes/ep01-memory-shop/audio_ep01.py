#!/usr/bin/env python3
"""Score + SFX stems for TOWN Ep01 "Memory Shop" (840 frames = 28.0 s). Writes work/music.wav and work/sfx.wav.
Hit + glass ting on frame 0, warm mysterious shop music, THE LULLABY (planted at 8.5 s as Grandpa's hum), music drops out at
"It was me" (14.2 s), then the lullaby carries the ending. All sound is synthesised here (numpy/scipy). Cue times = video frames (30 fps)."""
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
def musicbox(m, a=1.0, dur=1.8):
    f = mid(m); return a * fades(modal(dur, [(f, 1.0, 1.0), (f * 3.0, 0.35, 0.25), (f * 5.04, 0.12, 0.1), (f * 2.0, 0.2, 0.5)]), 0.001, 0.08)
def pad(ms, dur, a=1.0, bright=1.0):
    t = tt(dur); y = np.zeros_like(t)
    for m in ms:
        f = mid(m)
        for d in (-0.004, 0.0, 0.004): y += np.sin(phase(f * (1 + d) * (1 + 0.002 * np.sin(TAU * 0.25 * t)))) + 0.25 * bright * np.sin(phase(2 * f * (1 + d)))
    y = lp(y, 900 + 1500 * bright)
    return a * fades(y / (len(ms) * 3.5), min(1.2, dur / 3), min(1.2, dur / 3))
def piano(m, a=1.0, dur=2.0):
    f = mid(m); return a * fades(modal(dur, [(f, 1.0, 1.2), (f * 2.001, 0.45, 0.7), (f * 3.003, 0.2, 0.4), (f * 4.01, 0.1, 0.25)]), 0.003, 0.1)
def hum(m, dur, a=1.0, low=False):
    """closed-mouth hum: harmonics with vibrato through a soft 'mm' formant"""
    t = tt(dur); f = mid(m) * (0.5 if low else 1.0) * (1 + 0.006 * np.sin(TAU * 5.2 * t))
    y = sum(np.sin(phase(f * k)) / k ** 1.3 for k in range(1, 7))
    y = bp(y, 120, 1100) + 0.4 * lp(y, 400)
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.06, 0.12)

# THE LULLABY (original melody, F major, 3/4). (midi, beats)
LULL = [(72, 1), (69, 1), (65, 1), (67, 1), (69, 1), (70, 1), (69, 2), (65, 1), (62, 2), (60, 1),
        (65, 1), (67, 1), (69, 1), (67, 1), (64, 1), (60, 1), (65, 3)]
def lullaby(t0, beat, inst, a, until=DUR, p=0.0, **kw):
    t = t0
    for m, b in LULL:
        if t >= until: break
        d = b * beat
        if inst == "box": M(musicbox(m, a, max(1.2, d + 0.6)), t, p=p)
        else: M(hum(m, min(d * 0.95, until - t), a, **kw), t, p=p)
        t += d
    return t

# ---------------------------------------------------------------- score
# A (0-8.5 s): the shop. Warm, curious: Dm - Bb - F - C pad, sparse music box
for t, ch in [(0.0, [62, 65, 69]), (2.2, [58, 62, 65]), (4.4, [53, 57, 60]), (6.4, [55, 60, 64])]: M(pad(ch, 2.6, 0.5, 0.6), t); M(piano(ch[0] - 12, 0.35, 2.2), t)
for t, m in [(0.3, 81), (0.9, 77), (1.5, 74), (2.4, 79), (3.0, 77), (3.7, 74), (4.6, 72), (5.3, 77), (6.6, 76), (7.3, 72)]: M(musicbox(m, 0.26), t, p=0.15)
# B (8.5-11.3 s): PLANT. Grandpa hums the lullaby (first phrase), pad underneath
M(pad([53, 57, 60], 3.2, 0.35, 0.4), 8.5)
lullaby(8.55, 0.42, "hum", 0.55, until=11.25, low=True)
# C (11.3-14.2 s): the walk + opening the jar: low pulse, tension, rising
M(pad([50, 53, 57], 3.0, 0.45, 0.3), 11.3)
for k in range(6): M(piano(38, 0.35, 0.6), 11.35 + k * 0.48)
# "It was me" (14.2 s): music drops out. Only the memory: a faint music-box lullaby inside the jar (14.2-17.5)
lullaby(14.25, 0.36, "box", 0.18, until=17.5, p=-0.1)
# D (17.5-21 s): the math + the bill: piano pulse, tension
M(pad([50, 53, 57], 1.9, 0.45, 0.5), 17.5); M(pad([46, 50, 53], 1.9, 0.45, 0.5), 19.4)
for k in range(7): M(piano(50 if k % 2 else 45, 0.3, 0.5), 17.55 + k * 0.5)
# E (21-28 s): the ending. Warm F major pad, music-box lullaby; Grandpa hums (21-23.6), Patch hums along (23.6-25.3); end bubble at 25.6
M(pad([53, 57, 60], 3.4, 0.55, 0.8), 21.0); M(pad([46, 50, 53], 3.4, 0.55, 0.8), 24.0); M(pad([53, 57, 60], 3.0, 0.5, 0.8), 25.0)
M(piano(41, 0.4, 3.0), 21.0); M(piano(34, 0.4, 3.0), 24.0); M(piano(41, 0.45, 3.0), 25.0)
lullaby(21.05, 0.46, "box", 0.28, p=0.1)
lullaby(21.05, 0.46, "hum", 0.35, until=23.6, low=True, p=-0.15)
lullaby(23.65, 0.46, "hum", 0.3, until=25.35, p=0.15)
mus = convolve_st(mus, make_ir(2.6, 3))[:, :N] * 0.9 + mus * 0.35

# ---------------------------------------------------------------- SFX
def whoosh(dur=0.35, lo=300, hi=2500, a=1.0, rev=False):
    n = ns(dur); u = np.arange(n) / n; env = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    y = bp(R.standard_normal(n), min(lo, hi), max(lo, hi)) * env
    return a * y / (np.abs(y).max() + 1e-9)
def step(a=1.0, f0=110):
    t = tt(0.12); y = np.sin(phase(f0 * (1 + 0.6 * np.exp(-t / 0.01)))) * np.exp(-t / 0.035) + 0.5 * bp(R.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.012)
    return a * y / np.abs(y).max()
def ding(a=1.0, f0=1320): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def glass(a=1.0, f0=2350): return a * fades(modal(1.6, [(f0, 1, 0.9), (f0 * 2.32, 0.5, 0.5), (f0 * 3.9, 0.25, 0.3)]), 0.001, 0.1)
def tick(a=1.0): return a * modal(0.08, [(3200, 1, 0.01), (5100, 0.4, 0.006)])
def thunk(a=1.0, f0=70): t = tt(0.6); return a * np.sin(phase(f0 * (1 + 0.8 * np.exp(-t / 0.02)))) * np.exp(-t / 0.18)
def shimmer(a=1.0):
    y = np.zeros(ns(1.6))
    for i, f in enumerate([1760, 2217, 2637, 3520, 4434]): b = ding(0.5, f); k = ns(0.06 * i); m = min(len(b), len(y) - k); y[k:k + m] += b[:m]
    return a * y / np.abs(y).max()
def pop(a=1.0):   # jar lid
    t = tt(0.12); return a * (np.sin(phase(420 * (1 + 2 * np.exp(-t / 0.008)))) * np.exp(-t / 0.03) + 0.3 * bp(R.standard_normal(len(t)), 1500, 6000) * np.exp(-t / 0.01))
def bell(a=1.0): return a * fades(modal(1.2, [(2637, 1, 0.5), (3951, 0.5, 0.35), (5274, 0.3, 0.2)]), 0.001, 0.1)
def beep(a=1.0): t = tt(0.12); return a * np.sin(TAU * 1000 * t) * fades(np.ones_like(t), 0.005, 0.03)
def rustle(dur=0.4, a=1.0): n = ns(dur); return a * fades(hp(R.standard_normal(n), 2500) * (0.5 + 0.5 * np.abs(np.sin(TAU * 9 * tt(dur)))), 0.02, 0.1) * 0.5
def stamp(a=1.0):
    y = thunk(a, 95); n = bp(R.standard_normal(ns(0.08)), 400, 3000) * np.exp(-tt(0.08) / 0.015); y[: len(n)] += 0.5 * a * n; return y
def water(dur, a=1.0):
    n = ns(dur); y = lp(colored(n, R, 1.2), 900) * (0.7 + 0.3 * np.sin(TAU * 0.4 * tt(dur))); return a * fades(y / (np.abs(y).max() + 1e-9), 0.15, 0.15)
def bird(a=1.0): t = tt(0.18); return a * fades(np.sin(phase(3200 + 900 * np.sin(TAU * 22 * t))) * np.exp(-t / 0.08), 0.005, 0.03)
def cricket(a=1.0): t = tt(0.25); return a * np.sin(TAU * 4300 * t) * (np.sin(TAU * 30 * t) > 0) * np.exp(-t / 0.15) * 0.5
def room(dur, a=1.0): n = ns(dur); y = lp(colored(n, R, 1.0), 700); return a * fades(y / (np.abs(y).max() + 1e-9), 0.2, 0.2)

# 1 HOOK: hit on frame 0 (low thunk + whoosh + glass ting + shimmer), hook text pops
S(thunk(1.0, 55), 0); S(whoosh(0.35, 200, 2500, 0.5), 0); S(glass(0.55), 1); S(shimmer(0.3), 2)
place(sfx, pan(room(6.0, 0.06), 0.0), F(0), 1.0)
# 2 Sam's sale: counter bell + till
S(bell(0.4), 72, p=-0.3); S(glass(0.3, 2100), 96, p=-0.2); S(tick(0.3), 118); S(ding(0.35, 1760), 121)
# 3 the GRANDPA wall: soft whoosh + a shimmer
S(whoosh(0.5, 300, 1800, 0.3), 131); S(shimmer(0.25), 136)
# 4 the bench, day: birds
for f in (190, 228): S(bird(0.18), f, p=0.5)
# 5 dusk, humming (score carries it); one soft cricket
for f in (300, 322): S(cricket(0.08), f, p=0.6)
# 6 walk down Main St: footsteps
for k, f in enumerate(range(340, 394, 10)): S(step(0.35, 105 if k % 2 else 118), f, p=-0.15 if k % 2 else 0.15)
# 7 the jar lid pops, glow swells
S(pop(0.6), 402); S(shimmer(0.35), 404); S(whoosh(0.6, 2000, 400, 0.25, rev=True), 412)
# 8 inside the jar: hospital monitor beeps
for f in range(428, 449, 15): S(beep(0.12), f, p=-0.3)
# 9 memory cuts: whoosh in, lake water, street birds
S(whoosh(0.3, 500, 3000, 0.35), 447); place(sfx, pan(water(0.7, 0.18), 0.0), F(449), 1.0); S(whoosh(0.3, 500, 3000, 0.35), 467); S(bird(0.2), 472, p=0.4)
# 10 "They were all me": low hit
S(thunk(0.8, 50), 490); S(whoosh(0.4, 2500, 300, 0.35), 488)
# 11 the math: ticks while the card counts up, ding at $30,000
for f in range(535, 568, 3): S(tick(0.18), f, p=0.2)
S(ding(0.5, 1568), 568); S(ding(0.3, 2093), 571)
# 12 the bill: paper rustle + stamp
S(rustle(0.4, 0.6), 584); S(stamp(0.8), 606)
# 13-14 night bench: crickets; end bubble ding
for f in range(640, 760, 17): S(cricket(0.07), f, p=0.6 if (f // 17) % 2 else -0.6)
S(ding(0.4, 1397), 768); S(ding(0.28, 2093), 771)

mus = mus[:, :N]; sfx = sfx[:, :N]
os.makedirs("work", exist_ok=True)
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
