#!/usr/bin/env python3
"""Music + SFX stems for Earth Update v1.03 "It Rained 300 Dads Today" (750 frames = 25.0 s). Writes work/music.wav and work/sfx.wav.
Music = the channel track (engine/music.py, owner 4 Dec 2026) from frame 0; it stops after "grabbed one." and comes back on a
downbeat with the dad's "Sorry". In that gap: a lone sad piano at "Except me" and a tension swell into the roof crash (synth stings).
Car CRUNCH + alarm on frame 0. SFX are synthesised here (numpy/scipy); pitched ones over the music are moved into its key (in_key).
Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db   # the channel's background track

NF = 750; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)
mid = lambda m: 440.0 * 2 ** ((m - 69) / 12)
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def M(x, t, g=1.0, p=0.0):
    if t < DUR: place(mus, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def S(x, f, g=1.0, p=0.0):
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

# ---------------------------------------------------------------- instruments
def piano(m, a=1.0, dur=2.0):
    f = mid(m); return a * fades(modal(dur, [(f, 1.0, 1.2), (f * 2.001, 0.45, 0.7), (f * 3.003, 0.2, 0.4), (f * 4.01, 0.1, 0.25)]), 0.003, 0.1)
def pad(ms, dur, a=1.0, bright=1.0):
    t = tt(dur); y = np.zeros_like(t)
    for m in ms:
        f = mid(m)
        for d in (-0.004, 0.0, 0.004): y += np.sin(phase(f * (1 + d) * (1 + 0.002 * np.sin(TAU * 0.25 * t)))) + 0.25 * bright * np.sin(phase(2 * f * (1 + d)))
    y = lp(y, 900 + 1500 * bright)
    return a * fades(y / (len(ms) * 3.5), min(1.0, dur / 3), min(1.0, dur / 3))
def glock(m, a=1.0): f = mid(m); return a * fades(modal(1.2, [(f, 1, 0.6), (f * 2.76, 0.3, 0.2), (f * 5.4, 0.1, 0.08)]), 0.001, 0.08)

# ---------------------------------------------------------------- music
# The channel track from frame 0 (its first downbeat) until "grabbed one." ends (16.14 s): a 0.2 s stop, then silence for
# "Except me". It comes back on its first downbeat right on "Sorry" (21.1 s) and fades out with the end card.
music_bed = bed(DUR, [(0.0, 16.34), (21.08, DUR)])
# B: "Except me. I don't have a dad." (16.5-18.1 s): lone sad piano in A minor
for t, m in [(16.5, 57), (16.5, 64), (17.2, 60), (17.8, 59)]: M(piano(m, 0.4, 2.2), t, p=-0.1)
M(pad([57, 60, 64], 2.2, 0.35, 0.3), 16.5)
# C: the crash (18.1-21.1 s): a rising tension swell into the hit, glittery reveal on the milk
t = tt(1.0); sw = np.sin(phase(mid(45) * (1 + 0.5 * t))) * t ** 2; M(lp(sw, 1200) * 0.4, 18.2)
for k, m in enumerate([84, 88, 91, 96]): M(glock(m, 0.25), 19.9 + 0.08 * k, p=0.2)
mus = convolve_st(mus, make_ir(1.8, 5))[:, :N] * 0.7 + mus * 0.5
# stings 1.5 dB over the bed (gated RMS): as loud next to the voice as in the first mix, after mix.py sets the stem to -6 dB
mus *= 10 ** ((gated_db(music_bed[:, :ns(16.0)]) + 1.5 - gated_db(mus[:, ns(16.4):ns(21.0)])) / 20)
mus += music_bed

# ---------------------------------------------------------------- SFX
def whoosh(dur=0.35, lo=300, hi=2500, a=1.0, rev=False):
    n = ns(dur); u = np.arange(n) / n; env = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    y = bp(R.standard_normal(n), min(lo, hi), max(lo, hi)) * env
    return a * y / (np.abs(y).max() + 1e-9)
def thunk(a=1.0, f0=70, dur=0.6): t = tt(dur); return a * np.sin(phase(f0 * (1 + 0.8 * np.exp(-t / 0.02)))) * np.exp(-t / 0.18)
def crunch(a=1.0):   # car roof dent: low hit + metal bend + glass rattle
    y = thunk(1.0, 52, 0.9); n = ns(0.5); t = tt(0.5)
    y[:n] += 0.8 * bp(R.standard_normal(n), 300, 3000) * np.exp(-t / 0.08)
    y[:n] += 0.35 * modal(0.5, [(610, 1, 0.2), (1460, 0.6, 0.12), (2330, 0.4, 0.08)])
    return a * y / np.abs(y).max()
def alarm(dur, a=1.0):   # two-tone car alarm
    t = tt(dur); f = np.where((t * 3.2) % 1 < 0.5, 950, 760); y = np.sign(np.sin(phase(f))) * 0.5 + np.sin(phase(f))
    return a * lp(y, 3500) * fades(np.ones_like(t), 0.02, 0.4) / 1.5
def whistle(f0, f1, dur, a=1.0):   # cartoon falling slide whistle
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur); y = np.sin(phase(f * (1 + 0.012 * np.sin(TAU * 6 * t))))
    return a * fades(y, 0.03, 0.08)
def splash(a=1.0):
    t = tt(0.9); y = lp(R.standard_normal(len(t)), 3500) * np.exp(-t / 0.22) + 0.6 * thunk(1.0, 90, 0.9)
    for k in range(10): d = drop(0.5); s = ns(0.1 + 0.07 * k); m = min(len(d), len(y) - s); y[s:s + m] += 0.3 * d[:m]
    return a * y / np.abs(y).max()
def drop(a=1.0): t = tt(0.12); return a * np.sin(phase(900 * (1 + 1.5 * np.exp(-t / 0.01)))) * np.exp(-t / 0.03)
def boing(a=1.0, f0=180):
    t = tt(0.6); return a * np.sin(phase(f0 * (1 + 0.6 * np.sin(TAU * 9 * t) * np.exp(-t / 0.2)))) * np.exp(-t / 0.25)
def squeak(a=1.0, dur=0.3):   # chalk
    t = tt(dur); y = bp(R.standard_normal(len(t)), 2500, 6000) * (0.6 + 0.4 * np.sin(TAU * 40 * t)); return a * fades(y / np.abs(y).max(), 0.02, 0.05)
def tick(a=1.0, f0=3200): return a * modal(0.06, [(f0, 1, 0.01), (f0 * 1.6, 0.4, 0.006)])
def puff(a=1.0): t = tt(0.15); return a * lp(R.standard_normal(len(t)), 700) * np.exp(-t / 0.04)
def sizzle(dur, a=1.0): n = ns(dur); y = hp(R.standard_normal(n), 3500) * (0.6 + 0.4 * (R.random(n) > 0.97)); return a * fades(y / np.abs(y).max(), 0.1, 0.15)
def clank(a=1.0): return a * fades(modal(0.6, [(1250, 1, 0.12), (2870, 0.6, 0.08), (4400, 0.3, 0.05)]), 0.001, 0.05)
def zap(a=1.0): t = tt(0.12); return a * (np.sign(np.sin(TAU * 140 * t)) * 0.3 + hp(R.standard_normal(len(t)), 3000) * 0.5) * np.exp(-t / 0.05)
def snare(a=1.0): t = tt(0.25); return a * (hp(R.standard_normal(len(t)), 1500) * np.exp(-t / 0.06) + 0.5 * np.sin(TAU * 190 * t) * np.exp(-t / 0.04))
def kick(a=1.0): return thunk(a, 60, 0.3)
def cymbal(a=1.0): t = tt(1.0); return a * hp(R.standard_normal(len(t)), 6000) * np.exp(-t / 0.35) * 0.6
def ding(a=1.0, f0=1320): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def creak(a=1.0, dur=0.6):
    t = tt(dur); f = 160 + 120 * np.sin(TAU * 0.9 * t) ** 2; y = bp(np.sign(np.sin(phase(f))) * (0.6 + 0.4 * np.sin(TAU * 31 * t)), 300, 2500)
    return a * fades(y * np.sin(np.pi * t / dur), 0.02, 0.1) / (np.abs(y).max() + 1e-9)
def crash(a=1.0):   # roof + ceiling breaking: big hit, wood crack, plaster rubble
    y = thunk(1.0, 45, 1.4); n = ns(1.2); t = tt(1.2)
    y[:n] += 0.9 * lp(R.standard_normal(n), 2500) * np.exp(-t / 0.3)
    y[:ns(0.2)] += 0.6 * bp(R.standard_normal(ns(0.2)), 1500, 6000) * np.exp(-tt(0.2) / 0.03)
    return a * y / np.abs(y).max()
def bedthump(a=1.0): t = tt(0.5); return a * (np.sin(phase(75 * (1 + 0.3 * np.exp(-t / 0.03)))) * np.exp(-t / 0.12) + 0.3 * lp(R.standard_normal(len(t)), 400) * np.exp(-t / 0.08))

# 1 FRAME 0: falling whistle into the CRUNCH at f5, then the car alarm under "300 dads"; more dads whistling down
S(whistle(1800, 900, 0.2, 0.25), 0); S(crunch(1.0), 5); S(alarm(1.7, 0.18), 8, p=-0.3)
for f, p0 in [(10, 0.5), (24, -0.5), (38, 0.3)]: S(whistle(2200, 700, 0.9, 0.12), f, p=p0)
# 2 the fountain splash
S(whistle(2000, 900, 0.3, 0.15), 57); S(splash(0.75), 65)
# 3 the Boss's umbrella: whistle, BOING, flip
S(whistle(1900, 800, 0.4, 0.15), 95); S(boing(0.7), 107); S(whoosh(0.2, 800, 3000, 0.3), 108)
# 4 the one falling toward Patch's house
S(whistle(2400, 600, 0.95, 0.22), 128, p=-0.2)
# 5 the chalk board
S(squeak(0.35, 0.25), 165); S(squeak(0.3, 0.3), 175)
# 6 cereal: a crunchy patter on the umbrella and the street
for k in range(70): S(tick(0.05 + 0.08 * R.random(), 2600 + 2000 * R.random()), 234 + R.random() * 24, p=R.random() - 0.5)
# 7 socks: soft little flops
for k in range(16): S(puff(0.2 + 0.15 * R.random()), 259 + R.random() * 34, p=R.random() - 0.5)
# 8 "Today... dads": the superhero landing
S(whistle(2000, 700, 0.3, 0.18), 294); S(thunk(0.9, 50, 0.7), 303); S(puff(0.4), 304)
# 9 they landed everywhere: thuds all over
for f, p0 in [(330, -0.5), (338, 0.4), (345, -0.2), (352, 0.6)]: S(thunk(0.35, 60 + R.random() * 20, 0.4), f, p=p0)
# 10 grilling
S(sizzle(0.5, 0.25), 359)
# 11 fixing stuff: clanks + sparks
for f in (376, 384, 392): S(clank(0.35), f, p=0.3); S(zap(0.25), f + 2, p=0.3)
# 12 the joke + the rimshot
S(ding(0.25, in_key(1568, F(404), music_bed)), 404); S(ding(0.25, in_key(1175, F(420), music_bed)), 420)
S(snare(0.5), 426); S(kick(0.4), 430); S(snare(0.45), 430); S(cymbal(0.45), 434)
# 13 the kids walk off happy
S(ding(0.2, in_key(2093, F(444), music_bed)), 444)
# 15 the roof: creak, then the CRASH, rubble, the dad hits the bed
S(creak(0.35, 0.5), 556); S(crash(1.0), 563); S(bedthump(0.9), 575)
for k in range(10): S(thunk(0.18 + 0.1 * R.random(), 120 + R.random() * 80, 0.25), 566 + R.random() * 16, p=R.random() - 0.5)
# 16 the milk
S(ding(0.35, 1760), 597)
# end card
S(ding(0.35, in_key(1397, F(722), music_bed)), 722); S(ding(0.25, in_key(2093, F(725), music_bed)), 725)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
