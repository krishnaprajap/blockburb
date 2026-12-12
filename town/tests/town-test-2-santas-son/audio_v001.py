#!/usr/bin/env python3
"""TOWN-TEST 2 "Sorry About My Son": music + SFX stems (render.ps1 step 3 runs it; mix.py: a music short ("format": "music") plays the
music at the voice's own level, SFX 6 dB under it).
Music = TEST 1's song again (jingle_bells_funk.mp3, the owner's track, 129.0 BPM, bar = 1.8605 s; measured in TEST 1's script.md), one
variable at a time. The edit, on the track's own bar lines (drop 1 = track 6.044 s = bar 0):
  video 0.000-9.302 s (bars 1-5)  = track 6.044-15.346   drop 1, the beat from frame 0 (the hook hit)
  video 9.302-16.744 s (bars 6-9) = track 50.700-58.140  the breakdown (exactly 24 bars after the drop): Santa, the present, the dads, the hand
  video 16.744-18.605 (bar 10)    = track 58.140-60.000  drop 2, then the last hit (track 60.0 = bar 29) and a tail that dies in a beat
Each join is a 6 ms crossfade on the downbeat. A speech-band pocket (-12 dB at ~2 kHz, -3 dB broadband) under every line keeps the voice
on top of the drop (TEST 1 had silence under its first line: this one has the beat from 0.0, the fix for its 2.1 s leak).
SFX (frames): 0 the grab (a whoosh + a cloth snatch over the drop's kick), the snowball throws + catches, the SLURP, the sleigh bells,
the crash + skid, the ear boing, Dad's landing thud, the present's pop + a tiny bleat, the last hit."""
import os, sys, json, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, write_wav
from music import pocket
NF = 567; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(31)   # NF = episode.json "frames"
BAR = 4 * 60.0 / 129.0                     # 1.8605 s
DROP_T, BRK_T, DROP2_T = 6.044, 50.70, 58.14
V5, V9, VHIT = 5 * BAR, 9 * BAR, 10 * BAR  # 9.302, 16.744, 18.605 s
bar = lambda i: int(np.ceil(i * BAR * 30))   # = story.js BAR(i)
half = lambda i: int(np.ceil(i * BAR * 30 + 2 * BAR / 4 * 30))

# ---------------------------------------------------------------- music: the owner's track, three pieces on its bar lines
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, "jingle_bells_funk.mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
trk = np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64)
mus = np.zeros((2, N)); XF = ns(0.006)
def piece(v0, v1, t0, fin=True):   # track from t0 into video v0..v1 (+ XF overlap), raised-cosine edges
    a, b, s = ns(v0), ns(v1), ns(t0) - 0
    seg = trk[:, max(0, s - XF): s + (b - a) + XF].copy()
    n = seg.shape[1]; e = np.ones(n); r = 0.5 - 0.5 * np.cos(np.pi * np.arange(2 * XF) / (2 * XF))
    if fin and v0 > 0: e[:2 * XF] = r
    e[-2 * XF:] = r[::-1]; seg *= e
    o = a - XF if v0 > 0 else 0
    if v0 == 0: seg = seg[:, XF:]
    m = min(seg.shape[1], N - o); mus[:, o:o + m] += seg[:, :m]
piece(0.0, V5, DROP_T)
piece(V5, V9, BRK_T)
th = VHIT + 0.10                           # the last hit's attack, then the tail dies inside one beat
piece(V9, min(DUR, th + 0.45), DROP2_T)
t = np.arange(N) / SR; env = np.where(t < th, 1.0, np.exp(-(t - th) / 0.11)); m = t > th + 0.32; env[m] *= np.clip(1 - (t[m] - th - 0.32) / 0.04, 0, 1)
mus *= env
k = int(0.002 * SR); mus[:, :k] *= np.sin(0.5 * np.pi * (np.arange(k) + 0.5) / k) ** 2   # 2 ms in: the first kick stays sharp

# the voice pocket: every spoken line (work/words.json, the lines = words with gaps under 0.5 s)
W = json.load(open(os.path.join(HERE, "work", "words.json"))); W = W.get("words", W) if isinstance(W, dict) else W
lines = []
for w in W:
    s0, s1 = w.get("start", w.get("s")), w.get("end", w.get("e"))
    if lines and s0 - lines[-1][1] < 0.5: lines[-1][1] = s1
    else: lines.append([s0, s1])
wgt = np.zeros(N); r = ns(0.06)
for a0, a1 in lines:
    i0, i1 = max(0, ns(a0) - r), min(N, ns(a1) + r); wgt[i0:i1] = 1.0
wgt = np.convolve(wgt, np.hanning(2 * r) / np.hanning(2 * r).sum(), mode="same")
mus = mus * (1 - wgt) * 1.0 + (pocket(mus, -12.0) * 10 ** (-3 / 20)) * wgt

# ---------------------------------------------------------------- SFX
sfx = np.zeros((2, N))
def S(x, f, g=1.0, pn=0.0):
    if F(f) < DUR: place(sfx, pan(x, pn) if np.ndim(x) == 1 else x, F(f), g)
def whoosh(dur=0.35, lo=300, hi=2500, a=1.0):
    n = ns(dur); u = np.arange(n) / n; y = bp(R.standard_normal(n), lo, hi) * np.sin(np.pi * u) ** 1.5; return a * y / (np.abs(y).max() + 1e-9)
def thunk(a=1.0, f0=70, dur=0.6): t = tt(dur); return a * np.sin(phase(f0 * (1 + 0.8 * np.exp(-t / 0.02)))) * np.exp(-t / 0.18)
def snatch(a=1.0):   # a fist closing on cloth: a short noise rip + a low grab
    t = tt(0.25); y = bp(R.standard_normal(len(t)), 800, 5000) * np.exp(-t / 0.05) + 0.6 * thunk(1.0, 95, 0.25); return a * y / np.abs(y).max()
def pat(a=1.0): t = tt(0.15); y = lp(R.standard_normal(len(t)), 1200) * np.exp(-t / 0.03) + 0.4 * thunk(1.0, 140, 0.15); return a * y / np.abs(y).max()
def slurp(a=1.0, dur=0.9):   # a long wet lick: a gliding nasal tone through noise, bubbling
    t = tt(dur); f = 260 + 520 * (t / dur) ** 0.7; buzz = np.sign(np.sin(phase(f))) * 0.4 + np.sin(phase(2 * f)) * 0.3
    wet = bp(R.standard_normal(len(t)), 600, 3500) * (0.5 + 0.5 * np.sin(TAU * 23 * t) ** 2)
    y = bp(buzz, 300, 3000) * 0.7 + wet * 0.6; y *= np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.6; return a * fades(y / np.abs(y).max(), 0.02, 0.08)
def squeak(a=1.0): t = tt(0.22); f = 900 + 700 * np.sin(np.pi * t / 0.22); return a * fades(np.sin(phase(f)) * np.sin(np.pi * t / 0.22), 0.01, 0.03)
def sleigh(dur=0.9, a=1.0):   # a shake of small bells (TEST 1)
    y = np.zeros(ns(dur + 0.3))
    for j in range(70):
        s = ns(dur * R.random()); f0 = R.uniform(2600, 5200)
        b = modal(0.25, [(f0, 1, 0.05), (f0 * 1.51, 0.5, 0.03), (f0 * 2.37, 0.25, 0.02)]) * R.uniform(0.4, 1.0)
        n = min(len(b), len(y) - s); y[s:s + n] += b[:n]
    return a * fades(y / np.abs(y).max(), 0.002, 0.08)
def crash(a=1.0):   # the sleigh hits the road: a big low hit + wood/metal + snow
    y = thunk(1.0, 45, 1.2); n = ns(0.9); t = tt(0.9)
    y[:n] += 0.8 * lp(R.standard_normal(n), 2500) * np.exp(-t / 0.22) + 0.4 * modal(0.9, [(410, 1, 0.25), (980, 0.5, 0.15), (1730, 0.3, 0.1)])
    return a * y / np.abs(y).max()
def skid(dur=0.35, a=1.0): t = tt(dur); y = bp(R.standard_normal(len(t)), 1200, 6000) * (0.7 + 0.3 * np.sin(TAU * 60 * t)); return a * fades(y / np.abs(y).max(), 0.01, 0.12)
def boing(a=1.0, f0=180): t = tt(0.6); return a * np.sin(phase(f0 * (1 + 0.6 * np.sin(TAU * 9 * t) * np.exp(-t / 0.2)))) * np.exp(-t / 0.25)
def pop(a=1.0): t = tt(0.12); y = np.sin(phase(420 * (1 + 2.5 * np.exp(-t / 0.008)))) * np.exp(-t / 0.03) + 0.5 * hp(R.standard_normal(len(t)), 2500) * np.exp(-t / 0.01); return a * y / np.abs(y).max()
def bleat(a=1.0): t = tt(0.4); f = 620 * (1 + 0.05 * np.sin(TAU * 14 * t)); y = bp(np.sign(np.sin(phase(f))), 500, 3000) * np.sin(np.pi * t / 0.4); return a * fades(y / np.abs(y).max(), 0.02, 0.06)
def boom(a=1.0):
    t = tt(1.1); y = np.sin(phase(42 * (1 + 1.2 * np.exp(-t / 0.03)))) * np.exp(-t / 0.35) + 0.25 * lp(R.standard_normal(len(t)), 300) * np.exp(-t / 0.12); return a * fades(y / np.abs(y).max(), 0.001, 0.1)

S(boom(0.9), 0); S(whoosh(0.3, 200, 1800, 0.7), 0, pn=0.2); S(snatch(0.9), 1, pn=0.25)    # frame 0: the grab on the drop's first kick
for i in range(3):                                                                         # bar 3: three throws + three catches
    t0 = bar(2) + 3 + 9 * i; S(whoosh(0.28, 500, 3500, 0.6), t0, pn=-0.2); S(pat(0.7), t0 + 12, pn=0.1)
S(slurp(1.0), bar(4) + 2, pn=0.1); S(squeak(0.5), bar(4) + 26, pn=0.15)                  # bar 5: SLURP, Dad's hair springs up
S(sleigh(1.0, 0.9), bar(5), pn=0.3)                                                        # bar 6: sleigh bells out of the sky
S(crash(1.0), bar(5) + 19, pn=0.1); S(skid(0.4, 0.5), bar(5) + 19, pn=0.0)                # it hits the road + skids
S(boing(0.7, 170), half(5) + 1, pn=0.15)                                                   # Santa grabs the ear
S(thunk(0.7, 80, 0.4), half(5) - 4 + 8, pn=0.2)                                            # Dad lands on his feet
S(pop(0.8), half(6) + 2, pn=0.0); S(bleat(0.45), half(6) + 6, pn=0.05)                    # bar 7: the lid pops, the baby reindeer
S(boom(0.7), int(round(VHIT * 30)))                                                        # the last hit

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s; lines", [[round(a, 2), round(b, 2)] for a, b in lines], "; last hit", round(VHIT, 3), "s")
