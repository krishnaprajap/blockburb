#!/usr/bin/env python3
"""TOWN ep04 Room 404: music + SFX stems (writes work/music.wav + work/sfx.wav; render.ps1 step 3 runs it, mix.py puts both under
the voice). Song: 7_weeks_3_days (dark, driving, bittersweet: suspense and a build to a reveal; script.md "Audio").
Music: quiet intro from bar 7 under the rule + the proofs, so the full section (bar 16) lands just before "Monday" (16.6 s) and drives
the countdown; it stops as "My hand opened it" starts (33.0 s: a low drone + the door creak + the dark's rumble only), comes back
on the build (bar 36) with "The knocks" (41.73 s), goes full (bar 40) on "Not even me / Now I do", stops again for "I closed it"
(the slam alone) and returns on bar 44 with the last line (52.8 s). SFX: knocks at frame 0 (hook hit), the countdown hits,
the 7 NOT FOUND stamps, the note sliding, crying through the door, the door, and one last knock on the final frames (it loops
to frame 0's knocks). Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db, downbeats, PRE   # the channel's music library

NF = 1702; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)   # NF = episode.json "frames"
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
STR = [(0.0, 33.0, 7), (41.73 - PRE, 51.25, 36), (52.8 - PRE, DUR, 44)]
music_bed = bed(DUR, STR, TRACK)
# the only sting: a low D drone in the long silence (33.0-41.73), gone before the song comes back
M(pad([38, 45, 50], 8.6, 1.0, 0.25), 33.1)
if np.abs(mus).max() > 0:
    mus = convolve_st(mus, make_ir(1.8, 5))[:, :N] * 0.7 + mus * 0.5
    # the drone sits 8 dB under the song's full section (gated RMS, measured where each plays): the song stopping must be felt
    mus *= 10 ** ((gated_db(music_bed[:, ns(17.0):ns(32.5)]) - 8.0 - gated_db(mus)) / 20)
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
def knockw(a=1.0):   # a knuckle on a wooden door: low thump + woody body + click
    t = tt(0.3); y = 0.9 * np.sin(phase(95 * (1 + 0.5 * np.exp(-t / 0.01)))) * np.exp(-t / 0.05)
    y += 0.6 * modal(0.3, [(210, 1, 0.05), (470, 0.6, 0.03), (830, 0.35, 0.02)]) + 0.3 * lp(R.standard_normal(len(t)), 2500) * np.exp(-t / 0.008)
    return a * y / np.abs(y).max()
def stamp(a=1.0): t = tt(0.2); y = thunk(1.0, 120, 0.2) + 0.5 * bp(R.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.015); return a * y / np.abs(y).max()
def paper(dur=1.4, a=1.0): n = ns(dur); u = np.arange(n) / n; y = bp(R.standard_normal(n), 1800, 6500) * np.sin(np.pi * u) ** 0.8 * (0.7 + 0.3 * np.sin(TAU * 7 * u)); return a * y / np.abs(y).max()
def sob(a=1.0, dur=0.55):   # muffled crying through a door: a breathy falling wail, low-passed
    t = tt(dur); env = np.sin(np.pi * t / dur) ** 2 * (0.75 + 0.25 * np.sin(TAU * 7 * t)); f0 = 330 * (1 - 0.25 * t / dur)
    y = (0.5 * np.sin(phase(f0)) + 0.25 * np.sin(phase(2 * f0)) + 0.4 * bp(R.standard_normal(len(t)), 500, 1600)) * env
    return a * lp(y, 1100) / (np.abs(y).max() + 1e-9)
def heart(a=1.0): y = thunk(1.0, 52, 0.22); return a * y / np.abs(y).max()
def slam(a=1.0): y = thunk(1.0, 60, 0.9); n = ns(0.3); y[:n] += 0.7 * modal(0.3, [(150, 1, 0.08), (340, 0.6, 0.05)]) + 0.4 * lp(R.standard_normal(n), 3000) * np.exp(-tt(0.3) / 0.02); return a * y / np.abs(y).max()

# ---------------------------------------------------------------- cues (frame numbers)
ss = lambda u: u * u * (3 - 2 * u)
for f in (0, 8): S(knockw(0.95), f, p=-0.15)                                                      # FRAME 0: it knocks (hook hit)
S(boom(0.9, 40, 1.8), 2)
S(whoosh(0.3, 300, 2200, 0.4), 55)                                                                # insert: the plate
for f in (105, 111, 117): S(knockw(0.8), f, p=-0.2)                                               # it knocks again
S(whoosh(0.3, 300, 2200, 0.35), 142); S(thunk(0.45, 90, 0.4), 152); S(thunk(0.4, 85, 0.4), 170)   # the janitor's bricks
S(whoosh(0.5, 200, 1500, 0.55, rev=True), 190); S(boom(0.6, 48, 1.2), 198)                         # it just moves
# the register: one stamp per NOT FOUND (story: k = ss(ramp(f, 236, 286)), stamp s starts at k = (s-1)/7)
for s in range(1, 8):
    u = next(i / 500 for i in range(501) if ss(i / 500) >= (s - 1) / 7 + 0.02); S(stamp(0.5), round(236 + 50 * u))
S(whoosh(0.45, 700, 3200, 0.3, rev=True), 343)                                                    # kids: a held breath
S(boom(0.45, 50, 1.2), 419); S(tick(0.4), 424)                                                     # "five days"
for f in (482, 500, 518): S(heart(0.55), f); S(heart(0.4), f + 7)                                 # the hand creeps to the knob
for f in (529, 597, 694, 816, 926): S(boom(0.55, 60, 0.6), f); S(tick(0.4, 2600), f)              # the countdown: MONDAY..FRIDAY
for f in (597, 604, 611, 633, 640, 647, 655, 662, 669): S(knockw(0.6), f, p=-0.25)                 # three knocks, every hour
for f in (632, 647, 662, 677): S(tick(0.3, 3000), f)                                               # 1:00 .. 4:00 AM
S(paper(1.5, 0.35), 700, p=-0.2)                                                                   # the note slides out
for f, g in ((870, 0.3), (886, 0.25), (903, 0.32), (917, 0.22)): S(sob(g), f, p=-0.3)              # someone crying behind it
S(tick(0.5, 1800), 1001); S(creak(0.5, 1.2), 1004); S(rumble(6.0, 0.4), 1010); S(roar(1.8, 0.45), 1030)   # my hand opened it: the dark
S(rumble(5.5, 0.3), 1190)
for f in (1246, 1272, 1291): S(whoosh(0.3, 400, 2600, 0.35), f)                                    # the payoff cuts
for f in (1252, 1258, 1264): S(knockw(0.55), f, p=-0.2)                                            # the knocks (flash)
S(paper(0.6, 0.25), 1274); S(sob(0.28), 1295, p=0.2)                                               # the note, the crying
S(whoosh(0.7, 150, 1200, 0.45, rev=True), 1334)                                                   # into the memory
for f in (1346, 1352, 1358, 1380, 1386, 1392): S(knockw(0.5), f, p=-0.15)                          # six years ago it knocked for me
S(creak(0.45, 0.8), 1410); S(boom(0.6, 44, 1.4), 1414)                                             # he opened it first
S(whoosh(0.4, 300, 1800, 0.35), 1436)
S(creak(0.4, 0.7), 1538); S(slam(1.0), 1558); S(boom(0.7, 40, 1.6), 1559)                         # I closed it (the music stops)
S(whoosh(0.4, 300, 1800, 0.3), 1584)                                                               # back at school
S(knockw(0.5), 1688, p=-0.2)                                                                       # one knock where the door was (loops to frame 0)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
