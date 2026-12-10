#!/usr/bin/env python3
"""LAB-TEST 5 Iso Miniature ("1 Meter Every Night"): music + SFX stems (from engine/template/audio.py). It writes work/music.wav and
work/sfx.wav (render.ps1 step 3 runs it; then mix.py puts both 6 dB under the voice).
Music = fallen_down (script.md "Music"): the quiet melody (bars 0-15) from frame 0 under the hook, the proofs, the clues and the
countdown; cut to silence on "He was sawing off the edge" (frame 913): only the wind and the saw are left; back on its downbeat with
the full section (bar 16) at "He laid each one on the air" (frame 1140), to the hard cut (it loops to frame 0).
SFX are synthesised here (numpy/scipy); pitched ones over the music go through in_key(). Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, curve, phase, modal, pan, place, write_wav
from music import bed, in_key

NF = 1736; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(55)   # NF = episode.json "frames"
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

# ---------------------------------------------------------------- music
TRACK = "fallen_down"   # F# minor, 3/4, 110.05 BPM: a sad, tender lullaby for an old mystery and a kind gesture (script.md "Music")
CUT = 913 / 30.0; BACK = 1140 / 30.0 - 0.02
music_bed = bed(DUR, [(0.0, CUT, 0), (BACK, DUR, 16)], TRACK)
music_bed *= curve(N, [(0.0, 1.0), (CUT, 1.0), (BACK, 0.85), (F(1500), 0.85), (F(1585), 0.95), (DUR, 0.95)])
mus += music_bed

# ---------------------------------------------------------------- SFX: sounds
def tick(a=1.0, f0=3000): return a * modal(0.06, [(f0, 1, 0.01), (f0 * 1.6, 0.4, 0.006)])
def ding(a=1.0, f0=1320, d=0.9): return a * fades(modal(d, [(f0, 1, 0.35), (f0 * 2.0, 0.35, 0.2), (f0 * 1.5, 0.25, 0.25)]), 0.001, 0.08)
def boom(a=1.0):   # frame 0: a deep soft hit under the stone crack
    t = tt(1.6); y = np.sin(phase(42 * (1 + 0.8 * np.exp(-t / 0.05)))) * np.exp(-t / 0.4) + 0.3 * lp(R.standard_normal(len(t)), 180) * np.exp(-t / 0.18)
    return a * fades(y / np.abs(y).max(), 0.001, 0.25)
def crack(a=1.0):   # a slab of ground snapping off: a sharp rock crack + crumbles
    y = np.zeros(ns(0.9)); c = bp(R.standard_normal(ns(0.05)), 900, 7000) * np.exp(-tt(0.05) / 0.008); y[:len(c)] += c / np.abs(c).max()
    for k in range(9):
        g = bp(R.standard_normal(ns(0.03)), 1500, 6000) * np.exp(-tt(0.03) / 0.006); i = ns(0.05 + 0.08 * k + 0.03 * R.random()); y[i:i + len(g)] += (0.5 - 0.04 * k) * g / np.abs(g).max()
    return a * y / np.abs(y).max()
def grind(dur, a=1.0):   # stone slowly sliding against stone (a tile sinking)
    t = tt(dur); y = bp(R.standard_normal(len(t)), 80, 900) * (0.6 + 0.4 * np.abs(np.sin(TAU * 7 * t + 3 * np.sin(TAU * 0.7 * t))))
    return a * fades(y / np.abs(y).max(), 0.3, 0.5)
def wind(dur, a=1.0, lo=120, hi=900):   # high-altitude wind: slow gusts
    t = tt(dur); y = bp(R.standard_normal(len(t)), lo, hi) * (0.55 + 0.45 * np.sin(TAU * t / 3.1 + 1.0) * np.sin(TAU * t / 5.3))
    return a * fades(y / np.abs(y).max(), 0.6, 0.8)
def creak(a=1.0):   # a sign swinging on its post
    t = tt(0.5); y = np.sin(phase(380 + 120 * np.sin(np.pi * t / 0.5))) * (0.5 + 0.5 * np.sign(np.sin(TAU * 45 * t))) * np.sin(np.pi * t / 0.5)
    return a * fades(bp(y, 200, 3000), 0.01, 0.05)
def bird(f0, a=1.0, notes=4):
    y = np.zeros(ns(0.12 * notes + 0.1))
    for k in range(notes):
        d = 0.06 + 0.02 * R.random(); t = tt(d); f = f0 * (1 + 0.08 * ((k % 2) * 2 - 1)) * (1 + 0.25 * np.sin(np.pi * t / d)); c = fades(np.sin(phase(f)) * np.sin(np.pi * t / d), 0.003, 0.01)
        i = ns(0.12 * k); y[i:i + len(c)] += c
    return a * y / np.abs(y).max()
def snore(dur=1.5, a=1.0):   # a deep snore: a rattling inhale
    t = tt(dur); env = np.sin(np.pi * t / dur) ** 1.5; rattle = 0.5 + 0.5 * np.sign(np.sin(TAU * 26 * t))
    y = lp(R.standard_normal(len(t)), 500) * rattle * env + 0.4 * np.sin(phase(92 + 18 * t / dur)) * env * rattle
    return a * fades(y / np.abs(y).max(), 0.05, 0.2)
def whistle(a=1.0):   # the referee's whistle: a trilled high tone
    t = tt(0.5); f = 2750 * (1 + 0.04 * np.sign(np.sin(TAU * 32 * t))); y = np.sin(phase(f)) + 0.2 * bp(R.standard_normal(len(t)), 2000, 5000)
    return a * fades(y / np.abs(y).max(), 0.01, 0.06)
def kick(a=1.0):   # a foot on a ball: a round thump
    t = tt(0.25); y = np.sin(phase(110 * (1 + 1.2 * np.exp(-t / 0.01)))) * np.exp(-t / 0.05) + 0.4 * bp(R.standard_normal(len(t)), 300, 2500) * np.exp(-t / 0.015)
    return a * y / np.abs(y).max()
def swish(a=1.0):   # the ball into the net
    n = ns(0.55); u = np.arange(n) / n; y = bp(R.standard_normal(n), 1200, 6500) * np.sin(np.pi * u) ** 0.6 * (0.6 + 0.4 * np.abs(np.sin(TAU * 18 * u)))
    return a * fades(y / np.abs(y).max(), 0.01, 0.15)
def bell(f0, a=1.0):   # the town clock strikes 1
    return a * fades(modal(3.0, [(f0, 1, 1.4), (f0 * 2.0, 0.5, 0.9), (f0 * 2.76, 0.35, 0.6), (f0 * 0.5, 0.4, 1.8)]), 0.002, 0.4)
def squeak(a=1.0, f0=1700):   # the wheelbarrow's dry wheel
    t = tt(0.2); y = np.sin(phase(f0 + 500 * np.sin(np.pi * t / 0.2))) * np.sin(np.pi * t / 0.2) * (0.7 + 0.3 * np.sign(np.sin(TAU * 70 * t)))
    return a * fades(lp(y, 6000), 0.005, 0.03)
def rain(dur, a=1.0):   # rain on the roof + window
    y = bp(R.standard_normal(ns(dur)), 900, 9000); y = y * (0.8 + 0.2 * np.sin(TAU * tt(dur) / 2.3)); return a * fades(y / np.abs(y).max(), 0.3, 0.4)
def thunder(a=1.0):   # a close crack, then the long roll
    t = tt(3.2); y = lp(R.standard_normal(len(t)), 250) * (np.exp(-t / 0.9) * (0.6 + 0.4 * np.sin(TAU * 1.7 * t) ** 2)); c = bp(R.standard_normal(ns(0.08)), 600, 5000) * np.exp(-tt(0.08) / 0.02); y[:len(c)] += 0.8 * c / np.abs(c).max() * np.abs(y).max()
    return a * fades(y / np.abs(y).max(), 0.005, 0.6)
def clink(f0, a=1.0):   # a teacup set down on a saucer
    return a * fades(modal(0.6, [(f0, 1, 0.12), (f0 * 2.41, 0.5, 0.08), (f0 * 3.9, 0.3, 0.05)]), 0.001, 0.05)
def footstep(a=1.0):   # a shoe on a stone step
    t = tt(0.14); y = lp(R.standard_normal(len(t)), 1200) * np.exp(-t / 0.025) + 0.3 * np.sin(phase(140)) * np.exp(-t / 0.03); return a * y / np.abs(y).max()
def saw_stroke(dur=0.42, a=1.0, up=True):   # a hand saw through packed earth + stone: a rough rasp
    t = tt(dur); f = 55 if up else 48; y = bp(R.standard_normal(len(t)), 700, 5500) * (0.55 + 0.45 * np.abs(np.sin(TAU * f * t))) * np.sin(np.pi * t / dur) ** 0.8
    return a * fades(y / np.abs(y).max(), 0.01, 0.04)
def thud(a=1.0, f0=70):   # a heavy slab set down
    t = tt(0.6); y = np.sin(phase(f0 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.12) + 0.5 * lp(R.standard_normal(len(t)), 600) * np.exp(-t / 0.04)
    return a * fades(y / np.abs(y).max(), 0.001, 0.2)
def whoosh(dur=0.5, lo=300, hi=2600, a=1.0):
    n = ns(dur); u = np.arange(n) / n; y = bp(R.standard_normal(n), lo, hi) * np.sin(np.pi * u) ** 1.5; return a * y / (np.abs(y).max() + 1e-9)
def shimmer(dur, a=1.0, f0=2000, rate=12, rise=0.0):   # a slab floating on the air: soft glassy pings
    y = np.zeros(ns(dur))
    for k in range(int(dur * rate)):
        t0 = dur * R.random(); f = f0 * 2 ** ((R.random() * 12 + rise * 12 * t0 / dur) / 12); c = modal(0.4, [(f, 1, 0.12), (f * 2, 0.3, 0.08)])
        i = ns(t0); m = min(len(c), len(y) - i); y[i:i + m] += (0.3 + 0.7 * R.random()) * c[:m]
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.3, 0.4)
def lap(dur, a=1.0):   # small waves on the lake shore
    y = np.zeros(ns(dur))
    for k in range(int(dur / 1.3)):
        w = bp(R.standard_normal(ns(1.0)), 300, 3000) * np.sin(np.pi * tt(1.0) / 1.0) ** 2; i = ns(1.3 * k + 0.3 * R.random()); m = min(len(w), len(y) - i); y[i:i + m] += w[:m]
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.3, 0.4)
def breath(a=1.0, dur=0.9):   # a tired breath out (Grandpa's arms give out)
    t = tt(dur); y = bp(R.standard_normal(len(t)), 300, 2200) * np.sin(np.pi * t / dur) ** 2 * (1 - 0.4 * t / dur); return a * fades(y / np.abs(y).max(), 0.05, 0.2)

# ---------------------------------------------------------------- cues (frame numbers)
S(boom(0.9), 0); S(crack(0.7), 0, p=-0.2)                             # FRAME 0 hit: a meter of town snaps off (and never lands)
S(grind(2.2, 0.22), 4, p=-0.2); S(wind(4.6, 0.16), 2)                  # it sinks; wind at the edge. No landing sound: the clue
S(creak(0.25), 152, p=0.3)                                              # the FOR SALE board
S(bird(in_key(3800, F(305), music_bed), 0.14, 4), 305, p=0.4)           # Okafor's sunny garden
S(snore(1.5, 0.35), 376, p=-0.2)                                       # he sleeps next to it
S(whistle(0.3), 414, p=0.3)                                            # the 9-meter pitch
S(kick(0.5), 478, p=-0.1); S(swish(0.4), 490, p=0.3); S(whistle(0.22), 500, p=0.3)   # every kick's a goal
S(bell(in_key(370, F(514), music_bed), 0.32), 514, p=-0.3)              # "At 1": the town clock strikes once
for k in range(6): S(squeak(0.2, 1650 + 80 * (k % 2)), 530 + 9 * k, p=-0.3 + 0.1 * k)   # the wheelbarrow
S(squeak(0.18, 1720), 600, p=0.1); S(squeak(0.18, 1650), 612, p=0.1)  # "exercise"
S(rain(1.5, 0.2), 636); S(thunder(0.55), 646, p=0.2)                   # Grandma fell in the storm (the flash at 646)
S(clink(in_key(2100, F(690), music_bed), 0.3), 690, p=-0.2); S(clink(in_key(2100, F(706), music_bed), 0.3), 706, p=0.2)   # 2 teas
for f in (736, 797, 848): S(tick(0.3, 2600), f)                        # the night labels
S(grind(1.8, 0.25), 742, p=0.2); S(grind(1.5, 0.25), 802, p=0.2)       # the bench, then the mailbox, sink
for k in range(4): S(footstep(0.16), 874 + 8 * k, p=0.15)              # I followed him
S(wind(7.8, 0.2), 913)                                                  # music cut: wind + the saw only
for k in range(4): S(saw_stroke(0.4, 0.42, k % 2 == 0), 914 + 13 * k, p=0.1)   # sawing off the edge: one stroke per 13 frames, as in story.js
S(crack(0.35), 962, p=0.1); S(grind(0.9, 0.2), 975, p=0.0)             # the meter comes free, up onto his hands
S(whoosh(1.6, 120, 900, 0.3), 1040)                                     # the whole town floats
S(shimmer(1.4, 0.24, 1900, 10), 1146, p=0.15); S(thud(0.3, 75), 1183)  # he laid it on the air (music back at 1140)
for k in range(8): S(footstep(0.12), 1200 + 8 * k, p=-0.2 + 0.05 * k)  # 90 steps down
S(ding(0.22, in_key(1480, F(1270), music_bed), 1.6), 1270, p=0.25)      # Grandma's lamp
S(lap(2.2, 0.14), 1298, p=-0.2)                                         # she landed in a lake
S(clink(in_key(2100, F(1372), music_bed), 0.28), 1372, p=0.2)           # the second tea
for k in range(5): S(footstep(0.13), 1414 + 9 * k, p=0.1)              # he was expecting her
for k in range(5): S(footstep(0.15), 1456 + 10 * k, p=-0.1)            # the last step, the heaviest
S(thud(0.42, 65), 1519, p=0.1); S(breath(0.22), 1526, p=0.1)           # his arms gave out
S(whoosh(0.6, 200, 1400, 0.22), 1560, p=-0.1)                           # mine didn't
S(shimmer(1.6, 0.24, 2100, 11, rise=0.6), 1590, p=-0.1); S(thud(0.3, 75), 1627)   # the last step floats into place
for f, f0, p in ((1650, 4300, 0.4), (1680, 3700, -0.35), (1712, 4600, 0.3)):
    S(bird(in_key(f0, F(f), music_bed), 0.12, 3 + (f % 3)), f, p=p)   # dawn

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
