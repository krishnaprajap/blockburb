#!/usr/bin/env python3
"""TOWN ep03 My Twin Stopped: music + SFX stems (writes work/music.wav + work/sfx.wav; render.ps1 step 3 runs it, mix.py puts both under
the voice). Song: 7_weeks_3_days (dark, driving, bittersweet: suspense and a build to a reveal; script.md "Audio").
Music: quiet intro from bar 3 under the rule + the funny examples, so the full section (bar 16) lands on "Monday" (24.02 s);
it stops as "My floor cracked" starts (39.65 s: a low drone sting + the rumble only) and comes back on bar 40 with "The staring"
(45.34 s) to the end. SFX: the drip + boom at frame 0 (hook hit), the day-by-day countdown ticks, the break-in, and the drip again
on the empty puddle (the last image echoes the first). Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db, downbeats, PRE   # the channel's music library

NF = 1770; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)   # NF = episode.json "frames"
mid = lambda m: 440.0 * 2 ** ((m - 69) / 12)
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def M(x, t, g=1.0, p=0.0):   # a synth sting into the music stem at t seconds
    if t < DUR: place(mus, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

# ---------------------------------------------------------------- instruments
def pad(ms, dur, a=1.0, bright=1.0):
    t = tt(dur); y = np.zeros_like(t)
    for m in ms:
        f = mid(m)
        for d in (-0.004, 0.0, 0.004): y += np.sin(phase(f * (1 + d) * (1 + 0.002 * np.sin(TAU * 0.25 * t)))) + 0.25 * bright * np.sin(phase(2 * f * (1 + d) * np.ones_like(t)))
    y = lp(y, 900 + 1500 * bright)
    return a * fades(y / (len(ms) * 3.5), min(1.0, dur / 3), min(1.0, dur / 3))

# ---------------------------------------------------------------- music
TRACK = "7_weeks_3_days"
music_bed = bed(DUR, [(0.0, 39.65, 3), (45.34 - PRE, DUR, 40)], TRACK)
# the only sting: a low D drone in the silence of the break-in (39.65-45.34), gone before the song comes back
M(pad([38, 45, 50], 5.3, 1.0, 0.25), 39.75)
if np.abs(mus).max() > 0:
    mus = convolve_st(mus, make_ir(1.8, 5))[:, :N] * 0.7 + mus * 0.5
    # the drone sits 8 dB under the song's full section (gated RMS, measured where each plays): the song stopping must be felt
    mus *= 10 ** ((gated_db(music_bed[:, ns(24.2):ns(39.5)]) - 8.0 - gated_db(mus)) / 20)
mus += music_bed

# ---------------------------------------------------------------- SFX
def whoosh(dur=0.35, lo=300, hi=2500, a=1.0, rev=False):
    n = ns(dur); u = np.arange(n) / n; env = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    y = bp(R.standard_normal(n), min(lo, hi), max(lo, hi)) * env
    return a * y / (np.abs(y).max() + 1e-9)
def thunk(a=1.0, f0=70, dur=0.6): t = tt(dur); return a * np.sin(phase(f0 * (1 + 0.8 * np.exp(-t / 0.02)))) * np.exp(-t / 0.18)
def boom(a=1.0, f0=42, dur=1.6):   # deep hit: sub drop + a low noise burst
    y = thunk(1.0, f0, dur); n = ns(0.6); t = tt(0.6)
    y[:n] += 0.5 * lp(R.standard_normal(n), 400) * np.exp(-t / 0.12)
    return a * y / np.abs(y).max()
def drop(a=1.0): t = tt(0.12); return a * np.sin(phase(900 * (1 + 1.5 * np.exp(-t / 0.01)))) * np.exp(-t / 0.03)
def drip(a=1.0):   # one water drop into a puddle + its small ring
    y = np.zeros(ns(0.5)); d = drop(1.0); y[:len(d)] += d; d2 = drop(0.35); s = ns(0.09); y[s:s + len(d2)] += d2 * 0.6
    return a * y / np.abs(y).max()
def tick(a=1.0, f0=3200): return a * modal(0.06, [(f0, 1, 0.01), (f0 * 1.6, 0.4, 0.006)])
def squeak(a=1.0, dur=0.3):   # a finger on wet glass
    t = tt(dur); y = bp(R.standard_normal(len(t)), 2500, 6000) * (0.6 + 0.4 * np.sin(TAU * 40 * t)); return a * fades(y / np.abs(y).max(), 0.02, 0.05)
def zap(a=1.0): t = tt(0.12); return a * (np.sign(np.sin(TAU * 140 * t)) * 0.3 + hp(R.standard_normal(len(t)), 3000) * 0.5) * np.exp(-t / 0.05)
def ding(a=1.0, f0=1320): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def creak(a=1.0, dur=0.6):
    t = tt(dur); f = 160 + 120 * np.sin(TAU * 0.9 * t) ** 2; y = bp(np.sign(np.sin(phase(f))) * (0.6 + 0.4 * np.sin(TAU * 31 * t)), 300, 2500)
    return a * fades(y * np.sin(np.pi * t / dur), 0.02, 0.1) / (np.abs(y).max() + 1e-9)
def crash(a=1.0):   # the floor breaking: big hit, wood crack, rubble
    y = thunk(1.0, 45, 1.4); n = ns(1.2); t = tt(1.2)
    y[:n] += 0.9 * lp(R.standard_normal(n), 2500) * np.exp(-t / 0.3)
    y[:ns(0.2)] += 0.6 * bp(R.standard_normal(ns(0.2)), 1500, 6000) * np.exp(-tt(0.2) / 0.03)
    return a * y / np.abs(y).max()
def crack(a=1.0): t = tt(0.25); y = hp(R.standard_normal(len(t)), 1200) * np.exp(-t / 0.03) + 0.5 * thunk(1.0, 90, 0.25); return a * y / np.abs(y).max()
def bedthump(a=1.0): t = tt(0.5); return a * (np.sin(phase(75 * (1 + 0.3 * np.exp(-t / 0.03)))) * np.exp(-t / 0.12) + 0.3 * lp(R.standard_normal(len(t)), 400) * np.exp(-t / 0.08))
def mower(dur, a=1.0):   # a small engine across the lawn
    t = tt(dur); ph = phase(38 * (1 + 0.03 * np.sin(TAU * 0.7 * t)))
    y = np.sign(np.sin(ph)) * 0.4 + np.sin(2 * ph) * 0.3 + 0.2 * bp(R.standard_normal(len(t)), 200, 1800)
    y = lp(y, 1400) * (0.75 + 0.25 * np.sin(TAU * 11 * t))
    return a * fades(y / np.abs(y).max(), 0.4, 0.5)
def murmur(dur, a=1.0):   # a speech heard through a hall: mumbled syllables, no words
    n = ns(dur); t = tt(dur); y = np.zeros(n)
    for k in range(5):
        env = np.clip(np.sin(TAU * (3.1 + 0.7 * k) * t + R.uniform(0, TAU)), 0, 1) ** 2
        y += bp(R.standard_normal(n), 250 + 60 * k, 900 + 120 * k) * env
    return a * fades(y / np.abs(y).max(), 0.5, 0.6)
def bark(a=1.0, f0=420, dark=False):   # woof; the twin's is lower and muffled (from under the water)
    t = tt(0.22); f = f0 * (1 + 0.25 * np.exp(-t / 0.03)) * (1 - 0.35 * t / 0.22)
    y = (np.sin(phase(f)) + 0.5 * np.sin(phase(2 * f)) + 0.3 * np.sign(np.sin(phase(f)))) * np.exp(-t / 0.07)
    y += 0.4 * bp(R.standard_normal(len(t)), 500, 2500) * np.exp(-t / 0.04)
    y = bp(y, 250, 3000)
    if dark: y = lp(y, 900)
    return a * fades(y / np.abs(y).max(), 0.004, 0.03)
def flicker(dur, a=1.0):   # street lights: mains hum + crackling drop-outs
    t = tt(dur); y = 0.6 * np.sin(TAU * 120 * t) + 0.3 * np.sin(TAU * 240 * t) + 0.2 * np.sign(np.sin(TAU * 60 * t))
    gate = (R.random(len(t) // 600 + 1) > 0.35).repeat(600)[:len(t)]
    y = y * (0.3 + 0.7 * gate) + 0.25 * hp(R.standard_normal(len(t)), 2500) * (1 - gate)
    return a * fades(y / np.abs(y).max(), 0.05, 0.2)
def rumble(dur, a=1.0):   # deep ground rumble with slow swells
    t = tt(dur); y = lp(R.standard_normal(len(t)), 110) * (0.6 + 0.4 * np.sin(TAU * 0.6 * t) ** 2)
    y = y / np.abs(y).max() + 0.3 * np.sin(phase(34 + 4 * np.sin(TAU * 0.3 * t)))
    return a * fades(y / np.abs(y).max(), 0.3, 0.8)
def roar(dur, a=1.0):   # the thing rising: a low growl that swells and fades
    t = tt(dur); f = 52 + 14 * (t / dur); y = np.sign(np.sin(phase(f))) * 0.5 + np.sin(phase(f * 1.5)) * 0.4
    y = lp(y, 500) * (0.5 + 0.5 * np.sin(TAU * 7 * t) ** 2) + 0.4 * lp(R.standard_normal(len(t)), 300)
    return a * fades(y / np.abs(y).max() * np.sin(np.pi * t / dur) ** 0.6, 0.2, 0.4)

# ---------------------------------------------------------------- cues (frame numbers; script beats in story.js's timing table)
# FRAME 0 (hook hit in the first 0.5 s): a drip into the puddle + a deep boom as the twin reaches up
S(drip(0.8), 0, p=0.1); S(boom(0.95, 40, 1.8), 2)
S(whoosh(0.3, 300, 2200, 0.45), 92); S(tick(0.45), 127); S(boom(0.45, 55, 0.9), 127)       # cut to the red close-up; "3:12"
S(whoosh(0.3, 300, 2200, 0.35), 198)                                                          # they live under the street
S(mower(3.9, 0.3), 281, p=-0.2)                                                               # Mr. Doyle's mower
S(murmur(4.2, 0.14), 398)                                                                     # the mayor's speech, far off
for f in (525, 545, 566, 587): S(bark(0.55, 430), f, p=0.15)                                  # dogs bark at puddles
for f in (530, 550, 571, 592): S(bark(0.4, 300, dark=True), f, p=-0.15)                       # ...their twins bark back
S(boom(0.45, 50, 1.2), 655); S(tick(0.4), 674)                                                # "about to die" / "5 days, tops"
for f in (722, 805, 946, 1026, 1144): S(boom(0.55, 60, 0.6), f); S(tick(0.4, 2600), f)       # the countdown: MONDAY..FRIDAY
for f in (880, 889, 898, 907): S(squeak(0.22, 0.25), f)                                       # NOT YOU written from below
S(boom(0.6, 48, 1.2), 911)                                                                    # "NOT YOU"
S(flicker(2.6, 0.3), 950)                                                                     # every light on the street flickers
for f in (958, 975, 993, 1008): S(zap(0.3), f)
S(creak(0.45, 0.9), 1096); S(bedthump(0.6), 1108); S(bedthump(0.5), 1122)                     # both hands pressed up
for f in (1150, 1162, 1174, 1186): S(tick(0.4), f)                                           # Friday, 3:12
S(crash(1.0), 1194); S(rumble(5.5, 0.55), 1194)                                               # my floor cracked (music stops)
for f, g in ((1200, 0.7), (1209, 0.6), (1216, 0.8)): S(crack(g), f)
S(roar(1.6, 0.7), 1226)                                                                       # something huge came up
S(whoosh(0.5, 200, 1500, 0.6, rev=True), 1272); S(thunk(0.7, 70, 0.5), 1300)                 # the twin comes up, grabs it
S(whoosh(1.1, 120, 900, 0.7), 1318); S(boom(0.8, 38, 1.6), 1350)                             # drags it back down; the floor shuts
for f in (1383, 1420, 1465): S(whoosh(0.3, 400, 2600, 0.35), f)                              # payoff cuts (music back at 1360)
S(rumble(3.6, 0.25), 1469)                                                                    # the under-world
S(drip(0.6), 1592, p=0.1)                                                                     # the puddles are empty now (frame 0's drip)
S(ding(0.25, in_key(1175, F(1742), music_bed)), 1742)                                         # "...so I wouldn't."

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
