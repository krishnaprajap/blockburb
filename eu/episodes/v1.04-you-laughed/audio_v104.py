#!/usr/bin/env python3
"""v1.04 "You Laughed? You Lost." music + SFX stems (from engine/template/audio.py). Writes work/music.wav and work/sfx.wav
(render.ps1 step 3 runs it; then mix.py puts both 6 dB under the voice).
Music: fallen_down (script.md says why). It plays from the first frames, its bass + strings swell in on "60 years" (bar 16),
it stops dead on the cut to the clock (frame 1284: the next downbeat never comes, only the ticks), and that downbeat (bar 26)
lands with the monster's burst on "broke" (frame 1432), where the 5th tick would have been.
Music = ONE song from the channel library, picked for the script (owner, 5 Dec 2026; engine/music/README.md, or
`python3 engine/music.py` for the table). It may stop for a sad line or a crash and come back on its downbeat with the next
big line; synth stings only inside those silences. Never a track with sung lyrics under the narration (hey_kids).
SFX are synthesised here (numpy/scipy); pitched ones over the music go through in_key(). Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db, downbeats, info, PRE   # the channel's music library

NF = 1499; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(13)   # NF = episode.json "frames"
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
# Where the track plays, in video seconds. Stretch 1 starts at T1 so that bar 26's hit falls exactly on the cut to the clock (frame 1284 =
# 42.800 s; it would hit 17 ms later) and is never heard; stretch 2 plays bar 26 from its hit at the burst (frame 1432). Bar 0 hits
# at 0.29 s, bar 16 (the swell) at 26.46 s, right after "60 years."
TRACK = "fallen_down"; TI = info(TRACK)
T1 = 42.800 - 26 * TI["BAR"]
music_bed = bed(DUR, [(T1, 42.800), (F(1432) - PRE, DUR, 26)], TRACK)
# bars 0-15 are the melody alone, 6 dB under the full part: +4 dB there, so the hook and the set-up carry, easing back to 0 dB
# across bar 15 (the bass creeping in) so the swell on "60 years" still lands
g = np.ones(N); a, b = ns(T1 + PRE + 15 * TI["BAR"]), ns(T1 + PRE + 16 * TI["BAR"]); g[:a] = 10 ** (4 / 20); g[a:b] = np.linspace(10 ** (4 / 20), 1.0, b - a)
music_bed *= g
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
def verb(x, rt=1.6, wet=0.35, seed=7):   # x + a reverb tail (padded so the tail is kept), stereo out
    x = np.concatenate([x, np.zeros(ns(rt * 1.3))]); return st_(x) * (1 - wet) + wet * convolve_st(x, make_ir(rt, seed))
def st_(x): return np.stack([x, x])
def boom(a=1.0, f0=38, dur=1.8):   # cinematic low hit: sub drop + a dark noise body
    t = tt(dur); y = np.sin(phase(f0 * (1 + 1.2 * np.exp(-t / 0.05)))) * np.exp(-t / 0.45)
    y += 0.5 * lp(R.standard_normal(len(t)), 380) * np.exp(-t / 0.2); return a * y / np.abs(y).max()
def rumble(dur, a=1.0):   # deep water/earth rumble swelling up to its end
    t = tt(dur); y = lp(R.standard_normal(len(t)), 110, 4) + 0.6 * np.sin(phase(34 + 6 * t / dur)); y /= np.abs(y).max()
    return a * y * (t / dur) ** 1.6 * fades(np.ones_like(t), 0.05, 0.04)
def bubbles(dur, a=1.0, n=14, seed=3):
    r = rng(seed); y = np.zeros(ns(dur) + ns(0.15))
    for k in range(n):
        f0 = 300 + 500 * r.random(); t = tt(0.1); d = np.sin(phase(f0 * (1 + 0.8 * t / 0.1))) * np.exp(-t / 0.025); i = int(r.random() * ns(dur)); y[i:i + len(d)] += (0.4 + 0.6 * r.random()) * d
    return a * y / np.abs(y).max()
def rain(dur, a=1.0, seed=5):   # spray falling back: hiss + scattered drops, dying away
    r = rng(seed); t = tt(dur); y = 0.5 * bp(r.standard_normal(len(t)), 1500, 7000) * np.exp(-t / (0.45 * dur))
    for k in range(30):
        i = int(len(t) * r.random() ** 1.6); d = drop(0.3 + 0.4 * r.random()); m = min(len(d), len(y) - i); y[i:i + m] += d[:m] * np.exp(-i / SR / (0.5 * dur))
    return a * y / np.abs(y).max()
def crackle(dur, a=1.0, seed=9):   # a burning flame: soft roar + pops
    r = rng(seed); n = ns(dur); y = np.zeros(n); k = r.random(n) > 0.9988; y[k] = r.standard_normal(k.sum())
    y = bp(np.convolve(y, np.exp(-np.arange(160) / 25.0), "same"), 900, 5500) * 1.4 + 0.35 * lp(r.standard_normal(n), 420)
    return a * fades(y / np.abs(y).max(), 0.15, 0.25)
def whoomp(a=1.0):   # fire lighting up
    return a * (0.7 * whoosh(0.5, 150, 1400) + 0.5 * np.pad(thunk(1.0, 85, 0.45), (0, ns(0.5) - ns(0.45))))
def fizzle(a=1.0, dur=0.7):   # a flame dying: sputtering pops into a hiss
    t = tt(dur); r = rng(11); y = hp(r.standard_normal(len(t)), 2500) * np.exp(-t / (0.4 * dur)) * (0.4 + 0.6 * (r.random(len(t)) > 0.995))
    y += 0.5 * lp(r.standard_normal(len(t)), 600) * np.exp(-t / 0.12); return a * fades(y / np.abs(y).max(), 0.005, 0.1)
def powerdown(a=1.0, f0=620, f1=140, dur=0.4):   # a power switching off: a falling tone
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur); return a * fades(np.sin(phase(f)) * (1 - t / dur) ** 0.5, 0.005, 0.06)
def blow(a=1.0, dur=0.5):   # a breath blowing out candles
    t = tt(dur); y = bp(R.standard_normal(len(t)), 350, 2200) * np.sin(np.pi * t / dur) ** 0.7; return a * y / np.abs(y).max()
def chirp(a=1.0):   # one cricket chirp (3 pulses): the comic silence after "nothing."
    y = np.zeros(ns(0.2))
    for k in range(3): t = tt(0.035); p = np.sin(TAU * 4400 * t) * np.sin(np.pi * t / 0.035); i = ns(0.05 * k); y[i:i + len(p)] += p
    return a * y
def chime(f0, a=1.0): return a * fades(modal(1.2, [(f0, 1, 0.5), (f0 * 2.0, 0.25, 0.3), (f0 * 3.0, 0.08, 0.15)]), 0.002, 0.1)
def smack(a=1.0):   # face into a wall: hard body hit + a crack
    y = thunk(1.0, 62, 0.5); n = ns(0.05); y[:n] += 0.9 * bp(R.standard_normal(n), 1800, 6500) * np.exp(-tt(0.05) / 0.01); return a * y / np.abs(y).max()
def sneeze(a=1.0):   # a short breathy "tchh"
    t = tt(0.22); y = bp(R.standard_normal(len(t)), 2500, 7000) * np.exp(-t / 0.06) + 0.4 * bp(R.standard_normal(len(t)), 500, 1500) * np.exp(-t / 0.03)
    return a * fades(y / np.abs(y).max(), 0.004, 0.05)
def tock(a=1.0):   # the tower clock's mechanism: a hard wooden knock + a low iron ring, in a big tail (verb)
    t = tt(0.9); y = np.sin(phase(170 * (1 + 0.6 * np.exp(-t / 0.004)))) * np.exp(-t / 0.05) + 0.6 * bp(R.standard_normal(len(t)), 1200, 5000) * np.exp(-t / 0.008)
    y += 0.3 * modal(0.9, [(110, 1, 0.5), (293, 0.6, 0.35), (742, 0.25, 0.2)]); return a * y / np.abs(y).max()
def roar(dur, a=1.0, f0=58.0, seed=21):   # the lake monster: a rough low saw through two vowel bands + breath, swelling then dying
    r = rng(seed); t = tt(dur); f = f0 * (1 + 0.22 * np.sin(np.pi * t / dur)) * (1 + 0.05 * np.sin(TAU * 6.5 * t))
    saw = 2 * ((np.cumsum(f) / SR) % 1.0) - 1; br = lp(r.standard_normal(len(t)), 1800) * (0.6 + 0.4 * np.abs(np.sin(TAU * 13 * t)))
    y = saw + 0.7 * br; y = bp(y, 60, 1600) + 0.8 * bp(y, 380, 720) + 0.4 * bp(y, 900, 1300)
    env = np.minimum(1, t / (0.25 * dur)) ** 1.4 * np.minimum(1, (dur - t) / (0.4 * dur)); y *= env; return a * y / np.abs(y).max()

# ---------------------------------------------------------------- cues (frame numbers, from story.js)
K = lambda f, fr: in_key(f, F(fr), music_bed)   # a pitch moved onto the chord the song plays at frame fr
# 1 (0-49) FRAME 0, slow motion: a low hit in the first frames (hook rule) + slowed air, the mailman's falling whistle, the baker's fire fizzling
S(boom(1.0), 0); S(whoosh(1.4, 120, 800, 0.6), 0); S(whistle(760, 330, 1.6, 0.16), 2, p=0.35); S(sizzle(1.4, 0.10), 4, p=-0.35)
S(whoosh(0.35, 500, 3500, 0.45), 46)                                  # 2 (50) cut to the panicking street
S(rumble(1.0, 0.7), 80); S(bubbles(0.9, 0.18), 84, p=-0.2)          # 3a (82) eyes glowing above the lake
S(whoosh(1.2, 150, 900, 0.22), 109)                                   # 3b (109) push in on the stuck clock
S(whoosh(1.6, 250, 2200, 0.5), 151, p=-0.2); S(whoosh(0.4, 1500, 6500, 0.4), 172, p=0.3)   # 4 the mailman flies over, Sam's speed streak
S(whoomp(0.55), 203); S(crackle(1.5, 0.7), 205)                      # 5 the baker's fire hands
S(blow(0.45), 301); S(puff(0.25), 307); S(puff(0.2), 311, p=0.2); S(sizzle(0.8, 0.05), 312)   # 7 he blows out the candles: smoke
S(chirp(0.1), 340, p=0.4); S(chirp(0.08), 352, p=0.4)                 #   "nothing." a cricket
S(puff(0.3), 361); S(whoosh(0.25, 300, 1500, 0.3), 377); S(thunk(0.45, 95, 0.3), 389)   # 8 a pathetic "fire", a hop, the landing
S(chime(K(1480, 615), 0.2), 615); S(chime(K(1976, 622), 0.14), 622)  # 13 Ava takes his hand
for fr, p in ((828, -0.4), (836, -0.1), (844, 0.15), (850, 0.4)): S(powerdown(0.22), fr, p=p)   # 16 powers going out one by one
S(fizzle(0.3), 828, p=-0.4); S(thunk(0.4, 80, 0.4), 842, p=-0.1); S(clank(0.08), 844, p=0.15); S(zap(0.3), 850, p=0.4)
S(sneeze(0.25), 866)                                                  # 17 Patch sneezes; the candles relight behind him (nobody sees)
for k, fr in enumerate(range(869, 874)): S(chime(K(1175 * 2 ** (k / 6), fr), 0.07), fr, p=0.3)
S(whistle(1800, 520, 1.0, 0.3), 904); S(splash(1.0), 935); S(thunk(0.6, 70, 0.6), 935); S(rain(1.4, 0.22), 939)   # 18 the mailman into the fountain
S(whoosh(1.0, 900, 4500, 0.4), 964, p=-0.3); S(powerdown(0.25, 900, 220, 0.3), 980)   # 19 Sam's speed dies mid-run...
S(smack(1.0), 994); S(boing(0.22, 200), 995); S(thunk(0.55, 70, 0.5), 1011)            #   ...SMACK into the wall, then flat on his back
for k, fr in enumerate(range(1008, 1021, 4)): S(chime(K(2350 * (1, 1.26, 1.5)[k % 3], fr), 0.05), fr, p=0.2 * (-1) ** k)   # dizzy stars
S(crackle(0.9, 0.7), 1021); S(fizzle(0.5, 0.9), 1045); S(sizzle(1.0, 0.07), 1049)   # 20 the baker's fire sputters and dies
S(whoosh(0.35, 500, 3500, 0.4), 1070); S(alarm(2.6, 0.06), 1076, p=0.55)              # 21 the street panics (a car alarm far off)
S(whoomp(0.4), 1156); S(crackle(4.2, 0.6, seed=4), 1158)                              # 22-23 Ava's flame still burns (to the cut)
for fr in (1312, 1342): S(verb(tock(1.0), 2.4, 0.35), fr, 2.5)                             # 24 music stops; the clock's first ticks in 60 years
for fr in (1372, 1402): S(verb(tock(0.75), 1.5, 0.3), fr, 1.6)                             # 25 still ticking, off screen (shorter tail: the whisper stays clear)
S(rumble(0.87, 0.7), 1406); S(bubbles(0.85, 0.25, 18, 6), 1408)                       # 26 the lake bulges...
S(boom(1.0, 34, 2.0), 1432); S(crash(0.8), 1432); S(splash(0.9), 1433); S(rain(1.9, 0.35, 8), 1440)   # ...BURST (the 5th tick, bar 26)
S(roar(0.7, 0.22), 1442); S(roar(1.25, 0.75, 52.0, 22), 1461)        # it growls as its eyes open, roars after "lake."
S(ding(0.25, K(1397, NF - 28)), NF - 28)                               # end card

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
