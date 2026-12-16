#!/usr/bin/env python3
"""TEMPLATE: music + SFX stems for an episode. Copy to the episode folder as audio_vXXX.py, set NF, the music stretches and the
cues; it writes work/music.wav and work/sfx.wav (render.ps1 step 3 runs it; then mix.py puts both 6 dB under the voice).
Music = ONE song from the channel library, picked for the script (owner, 5 Dec 2026; engine/music/README.md, or
`python3 engine/music.py` for the table). It may stop for a sad line or a crash and come back on its downbeat with the next
big line; synth stings only inside those silences. Never a track with sung lyrics under the narration (hey_kids).
SFX are synthesised here (numpy/scipy); pitched ones over the music go through in_key(). Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db, downbeats, PRE   # the channel's music library

NF = 1662; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)   # NF = episode.json "frames"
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
# TRACK numbers (light, everyday groove: breakfast in a tiny town). Plays from frame 0, STOPS dead on "Free surprise inside." (f1126),
# and comes back on a downbeat as the town is lifted into the light (f1344). Under 60 s (the song is copyrighted).
TRACK = "numbers"
STOP, BACK = 1126 / 30.0, 1344 / 30.0
music_bed = bed(DUR, [(0.0, STOP, 0), (BACK - PRE, DUR, 40)], TRACK)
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
def thump(a=1.0): return bedthump(a)
def bedthump(a=1.0): t = tt(0.5); return a * (np.sin(phase(75 * (1 + 0.3 * np.exp(-t / 0.03)))) * np.exp(-t / 0.12) + 0.3 * lp(R.standard_normal(len(t)), 400) * np.exp(-t / 0.08))


def snore(dur=1.0, a=1.0, f0=58, rough=24):   # a human snore: rattling low saw + breath noise, swelling in
    t = tt(dur); ph = phase(f0 * (1 + 0.15 * np.sin(TAU * 1.5 * t))); saw = 2 * ((ph / TAU) % 1) - 1
    y = lp(saw * (0.6 + 0.4 * np.sign(np.sin(TAU * rough * t))), 900) + 0.5 * lp(R.standard_normal(len(t)), 1800)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.8; return a * y * env / (np.abs(y).max() + 1e-9)
def snore_cut(a=1.0, f0=55):   # a huge snore cut off mid-breath: fast attack, hard stop (6 ms fade)
    d = 0.27; t = tt(d); ph = phase(f0 * (1 + 0.1 * np.sin(TAU * 2 * t))); saw = 2 * ((ph / TAU) % 1) - 1
    y = lp(saw * (0.6 + 0.4 * np.sign(np.sin(TAU * 26 * t))), 1000) + 0.5 * lp(R.standard_normal(len(t)), 2000); y = y / (np.abs(y).max() + 1e-9)
    k = ns(0.006); y[-k:] *= np.linspace(1, 0, k); y[:ns(0.01)] *= np.linspace(0, 1, ns(0.01)); return a * y
def kitten(a=1.0): t = tt(0.5); y = np.sin(phase(520 * (1 + 0.08 * np.sin(TAU * 11 * t)))) * 0.5 + 0.4 * lp(R.standard_normal(len(t)), 3000); return a * y * np.sin(np.pi * t / 0.5) ** 2 / 1.2
def goose(a=1.0, dur=0.7):   # a honk: buzzy saw with a falling formant
    t = tt(dur); ph = phase(310 * (1 + 0.25 * np.exp(-t / 0.15))); saw = 2 * ((ph / TAU) % 1) - 1; y = bp(saw, 500, 1800) * (0.7 + 0.3 * np.sign(np.sin(TAU * 60 * t)))
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.02, 0.2)
def scratch(dur=0.9, a=1.0):   # claws dragged down glass: a screechy rising squeal
    t = tt(dur); f = 2400 + 1400 * t / dur; y = bp(R.standard_normal(len(t)), 2200, 7000) * (0.5 + 0.5 * np.sin(TAU * 55 * t)) + 0.4 * np.sin(phase(f * (1 + 0.02 * np.sin(TAU * 23 * t))))
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.03, 0.2)
def laugh(a=1.0):   # the monster: three low rasps, "heh heh heh"
    y = np.zeros(ns(1.4))
    for k in range(4):
        d = 0.24; t = tt(d); s = ns(0.3 * k); g = lp(np.sign(np.sin(phase(70 * np.ones_like(t) * (1 - 0.1 * k)))) * 0.6 + R.standard_normal(len(t)) * 0.5, 900) * np.sin(np.pi * t / d)
        y[s:s + len(g)] += g
    return a * y / (np.abs(y).max() + 1e-9)
def glasscrack(a=1.0):
    n = ns(0.5); t = tt(0.5); y = hp(R.standard_normal(n), 2500) * np.exp(-t / 0.05) + 0.4 * modal(0.5, [(2400, 1, 0.2), (3700, 0.6, 0.15), (5100, 0.4, 0.1)]); return a * y / (np.abs(y).max() + 1e-9)
def breath(dur=1.6, a=1.0): t = tt(dur); y = lp(R.standard_normal(len(t)), 700); return a * y * np.sin(np.pi * t / dur) ** 2 / (np.abs(y).max() + 1e-9)
def clocktick(a=1.0): return a * modal(0.08, [(1900, 1, 0.012), (3100, 0.5, 0.008)])
def rain(dur, a=1.0): n = ns(dur); y = hp(R.standard_normal(n), 2500) * (0.5 + 0.5 * (R.random(n) > 0.6)); return a * fades(y / np.abs(y).max(), 0.3, 0.4)

def zipper(dur=0.9, a=1.0):   # a zipper ripping open: a fast rising ratchet of ticks + a rasp
    n = ns(dur); t = tt(dur); y = np.zeros(n); f = 40 + 90 * (t / dur)
    ph = phase(f * 8); y = (np.sign(np.sin(ph)) * 0.5 + 0.5 * hp(R.standard_normal(n), 2500)) * (0.5 + 0.5 * np.sign(np.sin(ph))) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.6
    return a * y / (np.abs(y).max() + 1e-9)
def shower(dur, a=1.0): n = ns(dur); y = hp(R.standard_normal(n), 1800) * (0.55 + 0.45 * (R.random(n) > 0.5)); return a * fades(y / np.abs(y).max(), 0.25, 0.4)
def rumble(dur, a=1.0): t = tt(dur); y = lp(R.standard_normal(len(t)), 90) * (0.7 + 0.3 * np.sin(TAU * 7 * t)); return a * fades(y / np.abs(y).max(), 0.05, 0.3)
def buzz(dur=0.5, a=1.0): t = tt(dur); y = np.sign(np.sin(phase(160 * np.ones_like(t)))) * (0.5 + 0.5 * np.sign(np.sin(TAU * 14 * t))); return a * fades(lp(y, 1800) / 1.2, 0.01, 0.05)
def rip(a=1.0): t = tt(0.4); return a * hp(R.standard_normal(len(t)), 1500) * np.exp(-t / 0.12)
def chime(a=1.0, f0=880): return a * fades(modal(0.9, [(f0, 1, 0.4), (f0 * 2.0, 0.4, 0.2), (f0 * 3.0, 0.2, 0.1)]), 0.001, 0.08)
def cheer(dur=1.2, a=1.0): t = tt(dur); y = bp(R.standard_normal(len(t)), 500, 2500) * (0.6 + 0.4 * np.sin(TAU * 9 * t)); return a * fades(y / (np.abs(y).max() + 1e-9), 0.1, 0.4)
def gulp(a=1.0): t = tt(0.25); return a * np.sin(phase(220 * (1 - 0.5 * t / 0.25))) * np.exp(-t / 0.08)

# ---------------------------------------------------------------- new sounds
def pour(dur=2.0, a=1.0):   # cereal flakes pouring: a crunchy hiss with random ticks
    n = ns(dur); t = tt(dur); y = hp(R.standard_normal(n), 2200) * (0.4 + 0.6 * (R.random(n) > 0.55)) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.5
    y += 0.5 * lp(R.standard_normal(n), 400) * np.sin(np.pi * np.clip(t / dur, 0, 1)); return a * y / (np.abs(y).max() + 1e-9)
def rattle(dur=0.9, a=1.0):   # a box of cereal shaken: dry clicky noise bursts
    n = ns(dur); t = tt(dur); gate = (np.sin(TAU * 11 * t) > -0.2) * 1.0; y = bp(R.standard_normal(n), 1500, 7000) * gate * np.exp(-t / 0.9)
    return a * y / (np.abs(y).max() + 1e-9)
def womp(a=1.0):   # the deadpan "womp womp" for the choking hazard
    t = tt(0.9); f = np.where(t < 0.45, 180 * (1 - 0.18 * t / 0.45), 150 * (1 - 0.3 * (t - 0.45) / 0.45)); y = np.sign(np.sin(phase(f))) * 0.4 + np.sin(phase(f)); return a * fades(lp(y, 900) / 1.4, 0.01, 0.2)
def riser(dur, a=1.0):   # a rising swell for the lift into the light
    t = tt(dur); f = 220 * (4 ** (t / dur)); y = np.sin(phase(f)) * 0.6 + bp(R.standard_normal(len(t)), 1000, 5000) * (t / dur) * 0.5; return a * fades(y, 0.05, 0.1) * (t / dur) ** 1.4
def crunchy(a=1.0): t = tt(0.25); return a * (hp(R.standard_normal(len(t)), 1500) * np.exp(-t / 0.05) + 0.4 * np.sin(TAU * 140 * t) * np.exp(-t / 0.08))

# ---------------------------------------------------------------- cues (frame numbers)
S(rattle(0.9, 0.8), 0); S(pour(2.4, 0.5), 0); S(rumble(2.6, 0.5), 0)                       # FRAME 0: the cereal rattles, flakes pour, the hand rumbles (the hook sound hit)
S(thunk(0.6, 55, 0.5), 60)                                                                 # the fingers dip
S(whoosh(0.5, 300, 1800, 0.35), 120)                                                       # "Every morning, the sky tips"
S(pour(3.0, 0.7), 140); S(rumble(3.2, 0.6), 140); S(crunchy(0.5), 200); S(crunchy(0.4), 214)   # a mountain of flakes pours out
S(chime(0.3, 1320), 218)                                                                   # "We call it breakfast"
S(ding(0.25, 1760), 252)                                                                   # "See that guy on top?"
S(gulp(0.5), 330)                                                                          # "He's breakfast tomorrow"
S(chime(0.3, 1568), 366)                                                                   # "My name is Hex"
S(boing(0.35, 130), 404)                                                                   # the raisin
S(whoosh(0.9, 200, 1500, 0.3), 460)                                                        # the sky, backwards
S(ding(0.2, 1320), 520); S(ding(0.2, 1568), 548)                                           # the words
S(clank(0.3), 620)                                                                         # "it's a warning"
S(chime(0.3, 1760), 660); S(chime(0.25, 2093), 700)                                        # the little mirror
S(thunk(0.8, 48, 0.8), 740); S(rumble(2.0, 0.6), 740); S(crunchy(0.5), 748); S(crunchy(0.5), 790); S(crunchy(0.5), 822)   # the hand digs deeper
S(ding(0.3, 1320), 839); S(ding(0.3, 1100), 859); S(ding(0.35, 880), 893)                   # seven, three, one
S(thump(0.3), 940); S(thump(0.3), 960); S(thump(0.3), 984); S(thump(0.3), 1004)            # the town runs into the flakes
S(whoosh(0.9, 400, 3000, 0.4, True), 1058)                                                 # the mirror rises
S(chime(0.5, 1568), 1126); S(ding(0.35, 2093), 1136)                                       # "Free surprise inside."
S(thunk(0.8, 45, 0.9), 1164); S(rumble(2.0, 0.6), 1170)                                    # the hand wasn't looking for breakfast
S(thunk(0.6, 60, 0.5), 1248)                                                               # "We're the surprise."
S(thump(0.3), 1290); S(thump(0.3), 1300); S(thump(0.3), 1310)                              # up the flakes
S(ding(0.35, 1760), 1322)                                                                  # the wave
S(whoosh(0.5, 200, 1200, 0.5, True), 1336); S(riser(2.8, 0.5), 1352); S(rumble(2.4, 0.5), 1352)   # lifted into the light
S(ding(0.3, 1568), 1429)                                                                   # the kid looks
S(boing(0.4, 150), 1538)                                                                   # "a town in my cereal!"
S(chime(0.3, 880), 1564)                                                                   # "Now we live on his desk."
S(womp(0.5), 1640)                                                                         # "a choking hazard."

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
