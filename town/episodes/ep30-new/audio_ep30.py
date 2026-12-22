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
from music import bed, in_key, gated_db, downbeats   # the channel's music library

NF = 620; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)   # NF = episode.json "frames"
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
# Where the track plays, in video seconds. Example (v1.03): from frame 0 to just after a line ends, silent for the sad beat,
# back on its first downbeat with the next big line: [(0.0, 16.34), (21.08, DUR)]. One stretch = [(0.0, DUR)].
TRACK = "numbers"   # the song that suits THIS script (README: mood + sections by bar); say which + why in script.md
music_bed = bed(DUR, [(0.0, 8.0), (332 / 30, DUR)], TRACK)   # stops for "Dad froze", back on its downbeat with "And waved back."
# optional stings, ONLY where music_bed is silent (keys clash otherwise), e.g. a lone sad piano:
#   for t, m in [(16.5, 57), (16.5, 64), (17.2, 60)]: M(piano(m, 0.4, 2.2), t, p=-0.1)
if np.abs(mus).max() > 0:
    mus = convolve_st(mus, make_ir(1.8, 5))[:, :N] * 0.7 + mus * 0.5
    # stings 1.5 dB over the bed (gated RMS); measure the bed where it plays and the stings where they play
    mus *= 10 ** ((gated_db(music_bed[:, :ns(min(DUR, 16.0))]) + 1.5 - gated_db(mus)) / 20)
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

# ---------------------------------------------------------------- cues (frame numbers)
S(thunk(1.0, 50, 0.9), 0); S(whoosh(0.4, 200, 1800, 0.7), 1, 1.0, 0.2)            # frame 0: the giant's stomp + its arm swings
S(whoosh(0.22, 500, 2600, 0.3), 78); S(whoosh(0.22, 500, 2600, 0.3), 92)            # Dad waves
for f, g in [(156, 0.6), (170, 0.8), (184, 1.0), (196, 1.0)]: S(thunk(g, 46, 0.8), f); S(puff(0.4 * g), f + 1)   # its steps
S(tick(0.6), 243); S(squeak(0.35, 0.25), 246)                                      # Dad freezes
S(creak(0.55, 1.4), 276); S(whoosh(0.9, 150, 900, 0.5), 288, 1.0, 0.2)             # the hand goes up
S(boing(0.5, 230), 333); S(ding(0.3, in_key(1397, F(340), music_bed)), 340)        # the little wave
for k, f in enumerate([386, 394, 401, 409, 417, 428, 440, 450]): S(drop(0.3), f, 1.0, 0.3 * (-1) ** k)   # tears
S(ding(0.35, in_key(1568, F(490), music_bed)), 490); S(cymbal(0.5), 531); S(kick(0.8), 531)          # Sunday / the dance battle
S(whistle(620, 300, 0.55, 0.35), 594)                                              # "never won"

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
