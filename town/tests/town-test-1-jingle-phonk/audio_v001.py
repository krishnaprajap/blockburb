#!/usr/bin/env python3
"""TOWN-TEST 1 "Jingle Bell Phonk": music + SFX stems (render.ps1 step 3 runs it; mix.py: a music short ("format": "music") plays
the music at the voice's own level, SFX 6 dB under it).
Music = the owner's own track (jingle_bells_funk.mp3, sent 11 Dec 2026 for this test; 129.0 BPM, measured in script.md), not one
of the 6 library songs: the owner chose it. Under 60 s (17.43 s). Silent under the first sentence, then the drop lands on frame 62
(the track's first kick, 6.044 s) and plays 8 bars without a stop; bar 9's downbeat = the last hit (everyone freezes), its
tail dies in a beat, hard cut. A -14 dB 2 kHz pocket under "Even him." (= a narrated episode's 6 dB level gap + its 8 dB pocket, in the
speech band only) keeps the line on top without killing the drop: the kick and the bass stay at full level.
SFX: frame 0 = sleigh bells + a deep boom (the hook hit), f36 = the monster's neck creaks round, f520 = his extra snap (a bone click)."""
import os, sys, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, write_wav
from music import pocket
NF = 523; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(29)   # NF = episode.json "frames"
BEAT = 60.0 / 129.0
DROP_V, DROP_T = 62 / 30.0, 6.044        # video time of the drop (frame 62, right after "phonk." in take 2) <- the track's first kick
HIT_T = 20.928                            # bar 9's downbeat in the track: the last hit (video 16.951 s = frame 508.5)
EVEN0, EVEN1 = 2.50, 2.94                 # "Even him." (work/words.json: 2.54-2.88 s)

# ---------------------------------------------------------------- music: the owner's track, cut to the drop + 8 bars + the hit
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, "jingle_bells_funk.mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                     capture_output=True, check=True).stdout
trk = np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64)
off = DROP_T - DROP_V                      # track time = video time + off
a = int(round((DROP_V - 0.002) * SR)); p = int(round((DROP_T - 0.002) * SR))
seg = trk[:, p:p + (N - a)].copy()
k = int(0.002 * SR); seg[:, :k] *= np.sin(0.5 * np.pi * (np.arange(k) + 0.5) / k) ** 2           # 2 ms fade-in: the kick stays sharp
th = HIT_T - DROP_T + 0.10                 # after the hit's attack: the tail dies inside one beat (exp, then a 40 ms raised-cosine out)
t = np.arange(seg.shape[1]) / SR; env = np.where(t < th, 1.0, np.exp(-(t - th) / 0.11))
e1 = th + 0.34; m = (t > e1); env[m] *= np.clip(1 - (t[m] - e1) / 0.04, 0, 1)
seg *= env
mus = np.zeros((2, N)); mus[:, a:a + seg.shape[1]] = seg[:, :N - a]
w = np.zeros(N); i0, i1 = ns(EVEN0), ns(EVEN1); r = ns(0.06)                                       # the voice pocket under "Even him."
w[i0:i1] = 1.0; w[i0 - r:i0] = np.sin(0.5 * np.pi * np.arange(r) / r) ** 2; w[i1:i1 + r] = np.cos(0.5 * np.pi * np.arange(r) / r) ** 2
mus = mus * (1 - w) + pocket(mus, -14.0) * w

# ---------------------------------------------------------------- SFX
sfx = np.zeros((2, N))
def S(x, f, g=1.0, pn=0.0):
    if F(f) < DUR: place(sfx, pan(x, pn) if np.ndim(x) == 1 else x, F(f), g)
def boom(a=1.0):   # deep sub hit with a soft noise body
    t = tt(1.1); y = np.sin(phase(42 * (1 + 1.2 * np.exp(-t / 0.03)))) * np.exp(-t / 0.35) + 0.25 * lp(R.standard_normal(len(t)), 300) * np.exp(-t / 0.12)
    return a * fades(y / np.abs(y).max(), 0.001, 0.1)
def sleigh(dur=0.55, a=1.0):   # a shake of small bells: many short metal pings, denser at the start
    y = np.zeros(ns(dur + 0.3))
    for j in range(46):
        s = ns(dur * (R.random() ** 1.6)); f0 = R.uniform(2600, 5200)
        b = modal(0.25, [(f0, 1, 0.05), (f0 * 1.51, 0.5, 0.03), (f0 * 2.37, 0.25, 0.02)]) * R.uniform(0.4, 1.0)
        n = min(len(b), len(y) - s); y[s:s + n] += b[:n]
    y += 0.15 * hp(R.standard_normal(len(y)), 5000) * np.exp(-np.arange(len(y)) / SR / 0.12)
    return a * fades(y / np.abs(y).max(), 0.002, 0.08)
def creak(a=1.0, dur=0.55):   # a slow neck creak
    t = tt(dur); f = 120 + 90 * np.sin(np.pi * 1.3 * t / dur) ** 2; y = bp(np.sign(np.sin(phase(f))) * (0.6 + 0.4 * np.sin(2 * np.pi * 27 * t)), 250, 2200)
    return a * fades(y * np.sin(np.pi * t / dur) / (np.abs(y).max() + 1e-9), 0.02, 0.1)
def click(a=1.0):   # a dry bone click (knuckle crack): a tiny noise snap + a hollow knock
    t = tt(0.18); y = bp(R.standard_normal(len(t)), 1500, 5000) * np.exp(-t / 0.006) + 0.5 * modal(0.18, [(820, 1, 0.03), (1730, 0.5, 0.02)])
    return a * fades(y / np.abs(y).max(), 0.0005, 0.03)
S(boom(1.0), 0); S(sleigh(0.55, 0.55), 0, pn=0.15)       # frame 0: the hook hit (on topic: sleigh bells), under "In this town"
S(creak(0.45), 32, pn=0.25)                              # the monster's head creaks round to the camera (f32-48)
S(click(0.8), 515, pn=0.2)                               # after the last hit: his one extra snap (story.js b 32.5 = f515.5)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s; music from", round(DROP_V, 3), "s (track", DROP_T, "s), last hit at", round(HIT_T - off, 3), "s")
