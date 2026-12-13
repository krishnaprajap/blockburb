#!/usr/bin/env python3
"""TOWN-TEST 3 "We Live Inside a Snow Globe": music + SFX stems (render.ps1 step 3 runs it; mix.py: a music short ("format": "music") plays
the music at the voice's own level, SFX 6 dB under it).
Music = the owner's own track (jingle_bell_rock.mp3, 44 beats = 21.84 s measured in script.md), cut from track 1.48 s (= video 0 s: the singing
starts at video 6.08 s, so lines 1-3 sit over the intro) to the track's last hit at 23.32 s (= video 21.84 s = frame 655.2); the tail dies inside one
beat, hard cut at frame 670. Under 60 s (22.33 s). A -12 dB 2 kHz pocket under each voice line (speech band only; the line 4 + 5 sit in the song's gaps).
SFX: f0 boom + sleigh bells (hook hit, on topic); f87 the shake (rattle + whoosh); f193.6 / 223.4 / 253.1 / 282.9 Dad's bonks = glass dings on the
sung beats (in_key); f425 the globe set down (soft thud); f496 the paper rips; f510 a chime; f549 Santa's house shakes; f655 the last hit."""
import os, sys, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, write_wav
from music import pocket, in_key
NF = 670; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(31)   # NF = episode.json "frames"
TRK0 = 1.48                    # track time at video 0
HIT_T = 23.32                  # the track's last hit = video 21.84 s
VOICE = [(0.0, 5.30), (17.45, 18.40), (21.20, 21.65)]   # work/words.json: lines 1-3, "Merry Christmas, Santa.", "Worth it."

# ---------------------------------------------------------------- music: the owner's track
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, "jingle_bell_rock.mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                     capture_output=True, check=True).stdout
trk = np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64)
seg = trk[:, int(TRK0 * SR):int(TRK0 * SR) + N].copy()
if seg.shape[1] < N: seg = np.pad(seg, ((0, 0), (0, N - seg.shape[1])))
k = int(0.004 * SR); seg[:, :k] *= np.sin(0.5 * np.pi * (np.arange(k) + 0.5) / k) ** 2
th = HIT_T - TRK0 + 0.10       # after the hit's attack: the tail dies inside one beat (exp, then a 40 ms raised-cosine out)
t = np.arange(N) / SR; env = np.where(t < th, 1.0, np.exp(-(t - th) / 0.14))
e1 = th + 0.42; m = (t > e1); env[m] *= np.clip(1 - (t[m] - e1) / 0.04, 0, 1)
mus = seg * env
w = np.zeros(N); r = ns(0.06)
for v0, v1 in VOICE:
    i0, i1 = ns(v0), ns(v1)
    if i0 >= r: w[i0 - r:i0] = np.maximum(w[i0 - r:i0], np.sin(0.5 * np.pi * np.arange(r) / r) ** 2)
    w[i0:i1] = 1.0; w[i1:i1 + r] = np.maximum(w[i1:i1 + r], np.cos(0.5 * np.pi * np.arange(r) / r) ** 2)
mus = mus * (1 - w) + pocket(mus, -12.0) * w

# ---------------------------------------------------------------- SFX
sfx = np.zeros((2, N))
def S(x, f, g=1.0, pn=0.0):
    if F(f) < DUR: place(sfx, pan(x, pn) if np.ndim(x) == 1 else x, F(f), g)
def boom(a=1.0):
    t = tt(1.1); y = np.sin(phase(46 * (1 + 1.0 * np.exp(-t / 0.03)))) * np.exp(-t / 0.35) + 0.25 * lp(R.standard_normal(len(t)), 300) * np.exp(-t / 0.12)
    return a * fades(y / np.abs(y).max(), 0.001, 0.1)
def sleigh(dur=0.55, a=1.0):
    y = np.zeros(ns(dur + 0.3))
    for j in range(46):
        s = ns(dur * (R.random() ** 1.6)); f0 = R.uniform(2600, 5200)
        b = modal(0.25, [(f0, 1, 0.05), (f0 * 1.51, 0.5, 0.03), (f0 * 2.37, 0.25, 0.02)]) * R.uniform(0.4, 1.0)
        n = min(len(b), len(y) - s); y[s:s + n] += b[:n]
    y += 0.15 * hp(R.standard_normal(len(y)), 5000) * np.exp(-np.arange(len(y)) / SR / 0.12)
    return a * fades(y / np.abs(y).max(), 0.002, 0.08)
def whoosh(dur=0.5, a=1.0, f0=400, f1=3000):   # a band of noise sweeping up
    t = tt(dur); x = R.standard_normal(len(t)); y = np.zeros(len(t)); nb = 6
    for i in range(nb):
        c0 = f0 * (f1 / f0) ** (i / nb); y += bp(x, c0, c0 * 1.6) * np.sin(np.pi * np.clip(t / dur * (1 + 0.3 * i / nb), 0, 1)) ** 2
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.01, 0.1)
def rattle(dur=0.7, a=1.0):   # glass + beads rattling: many tiny clicks
    y = np.zeros(ns(dur + 0.1))
    for j in range(60):
        s = ns(dur * R.random()); b = modal(0.1, [(R.uniform(1800, 4800), 1, 0.012)]) * R.uniform(0.3, 1.0); n = min(len(b), len(y) - s); y[s:s + n] += b[:n]
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.002, 0.1)
def ding(a=1.0, f0=1175):   # a glass tink
    return a * fades(modal(0.9, [(f0, 1, 0.35), (f0 * 2.76, 0.4, 0.15), (f0 * 5.4, 0.2, 0.06)]), 0.0005, 0.2)
def thud(a=1.0):
    t = tt(0.5); y = np.sin(phase(70 * (1 + 0.8 * np.exp(-t / 0.05)))) * np.exp(-t / 0.15) + 0.3 * lp(R.standard_normal(len(t)), 500) * np.exp(-t / 0.05)
    return a * fades(y / np.abs(y).max(), 0.001, 0.08)
def rip(a=1.0):   # paper tearing: gritty noise bursts
    t = tt(0.45); x = hp(R.standard_normal(len(t)), 1800) * (0.5 + 0.5 * (R.random(len(t)) > 0.6)); y = x * np.sin(np.pi * np.clip(t / 0.45, 0, 1)) ** 0.5 * np.exp(-t / 0.3)
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.003, 0.1)
def hit(a=1.0):   # the last hit: boom + a glass shimmer
    b, g = boom(a), 0.5 * sleigh(0.3, a); b[:len(g)] += g[:len(b)]; return b

S(boom(1.0), 0); S(sleigh(0.55, 0.55), 0, pn=0.15)            # frame 0: the hook hit, under "In this town"
S(whoosh(0.35, 0.5, 300, 2500), 62, pn=-0.2)                  # Santa lifts the globe (f62-78)
S(rattle(0.8, 0.6), 87, pn=0.1); S(whoosh(0.5, 0.6, 250, 3500), 86, pn=0.2)   # SHAKE 1 on "shakes"
for fb, base, p in [(193.6, 1175, -0.25), (223.4, 1397, 0.25), (253.1, 1319, -0.15), (282.9, 1568, 0.2)]:   # Dad's bonks on the sung beats
    S(ding(0.5, in_key(base, F(fb), mus)), fb, pn=p); S(thud(0.35), fb, pn=p)
S(thud(0.7), 425)                                             # Santa sets the globe down
S(rip(0.8), 496); S(ding(0.35, in_key(1568, F(510), mus)), 510)   # the paper rips; a chime on the tiny globe
S(whoosh(0.6, 0.6, 200, 1800), 549); S(rattle(1.0, 0.6), 549) # shake 2: Santa's own house shakes
S(hit(0.9), 655.2)                                            # the last hit

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s; music from track", TRK0, "s; last hit at", round(HIT_T - TRK0, 3), "s")
