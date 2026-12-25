#!/usr/bin/env python3
"""TOWN Ep31 "Santa Is a Balloon": music + SFX stems (render.ps1 step 3; mix.py puts both under the voice).
Music = `numbers` (warm, light comedy): stops dead on "go" (f152), back with "You're hired!" (f181), stops while Santa turns red (f588), back when he
floats down (f625), stops for the last sip (f776): silence, slurp, "This cocoa's cold. You're fi" CUT. 28 s, far under 60 s.
SFX = engine/sfx (CC0) + synth rubber squeaks, string twang, air rushing through the string, a raspberry, the slurp. Cues = video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, pan, place, write_wav, read_wav
from music import bed
NF = 842; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(31)
SFX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine", "sfx")
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)
def lib(name):
    x, sr = read_wav(os.path.join(SFX, name + ".wav")); assert sr == SR, (name, sr)
    x = x.mean(0) if x.shape[0] > 1 else x[0]; return x / (np.abs(x).max() + 1e-9)
def hit(x, f, g=1.0, p=0.0):
    pk = int(np.argmax(np.abs(x))); t = F(f) - pk / SR
    if t < 0: x, t = x[-ns(t):], 0.0
    if t < DUR: place(sfx, pan(x, p), t, g)
def cut(x, a, b=None, fin=0.01, fout=0.12):
    y = x[ns(a): ns(b) if b else len(x)].copy(); return fades(y, fin, min(fout, len(y) / SR / 2))
def nz(d): return R.standard_normal(ns(d))
def sweep(f0, f1, d): t = tt(d); return phase(f0 * (f1 / f0) ** (t / d))
def squeak(f0, f1, d=0.22):   # rubber: a stick-slip chirp
    t = tt(d); y = np.sin(sweep(f0, f1, d)) * (0.6 + 0.4 * np.sign(np.sin(TAU * 46 * t))) + 0.35 * np.sin(2 * sweep(f0, f1, d)); return fades(lp(y, 5200) / 1.6, 0.012, 0.05)
def twang(f0=150, d=0.8): t = tt(d); return fades(sum(np.sin(TAU * f0 * k * t * (1 + 0.012 * np.exp(-t / 0.05))) * np.exp(-t * (3 + 2.2 * k)) / k for k in range(1, 7)), 0.002, 0.1) * 0.7
def air(d, a=1.0): t = tt(d); y = bp(nz(d), 700, 4200) * np.sin(np.pi * t / d) ** 0.7; return a * fades(y / np.abs(y).max(), 0.02, 0.04)
def raspberry(d): t = tt(d); fr = 78 - 26 * t / d; y = np.clip(np.sin(phase(fr)) * 3 + 0.3 * nz(d), -1, 1) * (0.7 + 0.3 * np.sin(TAU * 5.5 * t)); return fades(bp(y, 120, 1500) / 1.2, 0.03, 0.2)
def slurp(d=0.55): t = tt(d); y = bp(nz(d), 900, 3600) * (0.5 + 0.5 * np.sign(np.sin(TAU * (24 + 18 * t / d) * t))); return fades(y / np.abs(y).max(), 0.04, 0.04)
mus += bed(DUR, [(0.0, F(152)), (F(181), F(588), 8), (F(625), F(776), 24)], "numbers")
BOING, POP, UP, SPARK, BELLS, BOOM = lib("cartoon/boing"), lib("cartoon/pop"), lib("cartoon/slide_whistle_up"), lib("cartoon/sparkle"), lib("christmas/sleigh_bells"), lib("meme/deep_boom")
SWISH, THUD, AWW, STEP = lib("whoosh/swish_fast"), lib("impact/thud"), lib("crowd/aww"), lib("people/snow_steps")
S(squeak(420, 760, 0.3), 0, 0.75, 0.2); S(twang(130), 0, 0.7, -0.2); S(cut(BELLS, 0, 1.0), 1, 0.3)      # frame 0: rubber + string
S(squeak(700, 480, 0.18), 18, 0.35, 0.2); hit(BOING, 47, 0.6, 0.1); S(twang(170, 0.5), 43, 0.5, -0.1)      # the bored tug
S(slurp(0.3), 62, 0.45); S(squeak(300, 360, 0.25), 108, 0.3)
S(squeak(900, 1300, 0.1), 151, 0.4, -0.2); S(cut(UP, 0, 0.6), 155, 0.7, 0.1); S(SWISH, 156, 0.5); hit(BOING, 171, 0.7); S(twang(95, 1.0), 170, 0.9)   # so I let go ... TWANG
for i, (a, b, g) in enumerate([(198, 210, 0.45), (305, 316, 0.55), (404, 415, 0.65)]):                      # each title: squeak, air down the string, BOING
    S(squeak(900 + 160 * i, 520, 0.3), a - 2, 0.45, 0.2); S(air(F(b - a) + 0.05), a, g); hit(BOING, b + 1, 0.75 + 0.1 * i, -0.2)
hit(POP, 272, 0.8, 0.2); S(cut(SWISH, 0), 274, 0.35, 0.3)                                                    # the bobble flies off
S(cut(UP, 0, 0.35), 317, 0.35, -0.2); hit(POP, 417, 0.6, -0.2); S(squeak(500, 900, 0.3), 419, 0.4, -0.2)     # the big hat; antlers, lift-off
for f, a, b in [(347, 620, 840), (361, 660, 900)]: S(squeak(a, b, 0.16), f, 0.5, -0.1)                       # he pokes himself
S(squeak(380, 520, 0.35), 470, 0.25, 0.3); S(squeak(560, 430, 0.2), 519, 0.3, -0.3); S(squeak(430, 560, 0.2), 527, 0.3, -0.3)
S(squeak(1000, 300, 0.45), 588, 0.6, 0.2); S(air(0.5), 589, 0.95); hit(BOOM, 604, 0.85); hit(BOING, 606, 0.8, -0.2); S(cut(SPARK, 0, 0.9), 606, 0.4)   # FWOOMP
S(raspberry(1.05), 627, 0.4, 0.2); hit(THUD, 663, 0.55, -0.1); S(cut(STEP, 0, 0.5), 664, 0.5)               # the last of his air; he lands
for i, f in enumerate([686, 692, 699, 705]): S(squeak(520 + 90 * (i % 2), 700, 0.09), f, 0.3)                # toes
S(cut(AWW, 0, 1.2), 710, 0.4); S(squeak(300, 380, 0.3), 758, 0.3, 0.2)
S(slurp(0.52), 777, 0.8); S(squeak(300, 370, 0.3), 822, 0.3)
mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8); write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
