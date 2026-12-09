#!/usr/bin/env python3
"""TOWN ep05 Mom's Battery: music + SFX stems (writes work/music.wav + work/sfx.wav; render.ps1 step 3 runs it, mix.py puts both under
the voice). Song: comfort_chain (soft warm lo-fi, "everything is fine" before it isn't = Mom's everyday comedy; script.md "Music").
Music: the main section (bar 8) from frame 0 through the proofs, the puns and the countdown; it stops as "Friday, she didn't get up"
starts (38.6 s: a soft low pad only, the flashbacks + the realisation play in that quiet) and comes back on bar 40 (the full section)
with "I laughed until I cried" (50.6 s) to the hard cut. SFX: the low-battery beep at frame 0 (hook hit), power-down blips when a bar
drops, a charge chime every +1%, ticks on the day tags, the stair thump, and the charge sweep to 100. Cue times are video frames (30 fps),
on the final voice (the hook gaps shortened: frame = story frame - 17 after 148)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db, downbeats, PRE   # the channel's music library

NF = 1723; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)   # NF = episode.json "frames"
mid = lambda m: 440.0 * 2 ** ((m - 69) / 12)
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def M(x, t, g=1.0, p=0.0):   # a synth sting into the music stem at t seconds
    if t < DUR: place(mus, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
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
TRACK = "comfort_chain"
STOP, BACK = 1160 / 30.0, 1519 / 30.0
music_bed = bed(DUR, [(0.0, STOP, 8), (BACK - PRE, DUR, 40)], TRACK)
# the only sting: a soft low A pad in the quiet (Friday -> the realisation), gone before the song comes back
M(pad([45, 52, 57], BACK - STOP - 0.3, 1.0, 0.3), STOP + 0.15)
if np.abs(mus).max() > 0:
    mus = convolve_st(mus, make_ir(1.8, 5))[:, :N] * 0.7 + mus * 0.5
    # the pad sits 9 dB under the song's main section (gated RMS): the song stopping must be felt
    mus *= 10 ** ((gated_db(music_bed[:, ns(4.0):ns(STOP - 0.5)]) - 9.0 - gated_db(mus)) / 20)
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

def beep(f0=1760, dur=0.11, a=1.0): t = tt(dur); return a * fades(np.sign(np.sin(phase(f0 * np.ones_like(t)))) * 0.35 + np.sin(phase(f0 * np.ones_like(t))) * 0.65, 0.004, 0.02)
def lowbat(a=1.0):   # the phone low-battery double beep
    y = np.zeros(ns(0.4)); b = beep(1568, 0.1); y[:len(b)] += b; b2 = beep(1175, 0.14); s = ns(0.17); y[s:s + len(b2)] += b2; return a * y
def powerdown(dur=0.6, a=1.0, f0=900, f1=180):   # a falling tone (a bar draining)
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur); return a * fades(np.sin(phase(f)) * 0.7 + 0.3 * np.sign(np.sin(phase(f))) * 0.3, 0.01, 0.12)
def chime(a=1.0, f0=1760): return a * fades(modal(0.7, [(f0, 1, 0.3), (f0 * 1.5, 0.5, 0.22), (f0 * 2.0, 0.3, 0.15)]), 0.001, 0.06)
def charge(dur=0.8, a=1.0, f0=300, f1=1400):   # a rising sweep (the bar filling)
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur); return a * fades(np.sin(phase(f)) * (0.5 + 0.5 * t / dur), 0.02, 0.05)
def thump(a=1.0): return bedthump(a)

# ---------------------------------------------------------------- cues (frame numbers, final voice)
S(lowbat(1.0), 0); S(thunk(0.8, 60, 0.5), 0); S(lowbat(0.55), 40)              # FRAME 0 hook hit: Mom on 1%
S(chime(0.35, in_key(1760, F(95), music_bed)), 95)                               # "Mine never drops" (100%)
S(whoosh(0.4, 400, 2600, 0.5), 252)                                              # cut to the night street
S(powerdown(1.6, 0.5, 700, 160), 283)                                            # Mr. Doyle drains 30%
S(whoosh(0.3, 800, 3000, 0.5), 363); S(tick(0.8, 2600), 401); S(powerdown(0.7, 0.55, 800, 220), 407)   # the mayor: SENT, -12%
for k, f in enumerate([498, 514, 532, 548]): S(powerdown(0.25, 0.5, 600 - 40 * k, 300 - 20 * k), f + 2)   # Ruiz: -1% per "are we there yet"
S(sizzle(1.6, 0.25), 577)                                                        # Mom's pancakes
S(chime(0.4, in_key(1760, F(699), music_bed)), 699)                              # +1% (Hex laughed): the rewatch clue
S(sizzle(1.2, 0.2), 725)                                                         # the pancake face
S(thump(0.9), 783); S(boing(0.45, 200), 786)                                      # she "falls" down the stairs
for f in (834, 940, 1005, 1084): S(tick(0.9, 2400), f); S(tick(0.6, 1800), f + 3)   # MONDAY .. THURSDAY
S(powerdown(0.8, 0.45, 520, 200), 979); S(powerdown(0.8, 0.45, 480, 180), 1053); S(powerdown(0.9, 0.5, 440, 150), 1123)   # 0.8 / 0.5 / 0.2
for f in range(1090, 1150, 9): S(tick(0.25, 4200), f)                            # scrolling
S(thump(0.6), 1084)
S(lowbat(0.7), 1162); S(thunk(0.7, 48, 1.2), 1160)                               # FRIDAY: the song stops, 0.1%
S(chime(0.35, 1760), 1217); S(chime(0.35, 1760), 1269); S(thump(0.5), 1261)       # flashbacks: +1% each laugh
S(chime(0.5, 1980), 1375)                                                        # "Make someone laugh, you charge"
S(charge(0.9, 0.55), 1571); S(ding(0.4, in_key(1760, F(1595), music_bed)), 1595)  # her bar fills to 100
S(chime(0.3, in_key(1760, F(1682), music_bed)), 1682)                            # "Unless I laugh" (hard cut, loops)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
