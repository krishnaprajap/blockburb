#!/usr/bin/env python3
"""LAB-TEST 4 Flat 2D ("30 Nights Awake"): music + SFX stems (from engine/template/audio.py). It writes work/music.wav and
work/sfx.wav (render.ps1 step 3 runs it; then mix.py puts both 6 dB under the voice).
Music = numbers (script.md "Music"): one steady warm groove (light comedy, a count of nights) from frame 0, a touch up under the
countdown (NIGHT 27, frame 848), cut to silence on "Mom hadn't slept since Benji was born" (frame 1091): only a clock and the
monitor's hiss are left; back on its downbeat at "Babies sleep 16 hours" (frame 1560) so the groove carries the last 2 lines into the hard cut.
SFX are synthesised here (numpy/scipy); pitched ones over the music go through in_key(). Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, curve, phase, modal, pan, place, write_wav
from music import bed, in_key

NF = 1736; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(44)   # NF = episode.json "frames"
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

# ---------------------------------------------------------------- music
TRACK = "numbers"   # C# major, 93.83 BPM, one steady warm groove (script.md "Music")
CUT = 1091 / 30.0; BACK = 1560 / 30.0 - 0.017
music_bed = bed(DUR, [(0.0, CUT, 2), (BACK, DUR, 20)], TRACK)
music_bed *= curve(N, [(0.0, 0.9), (F(840), 0.9), (F(856), 1.05), (CUT, 1.05), (BACK, 0.95), (DUR, 0.95)])
mus += music_bed

# ---------------------------------------------------------------- SFX: sounds
def tick(a=1.0, f0=3000): return a * modal(0.06, [(f0, 1, 0.01), (f0 * 1.6, 0.4, 0.006)])
def ding(a=1.0, f0=1320): return a * fades(modal(0.9, [(f0, 1, 0.35), (f0 * 2.0, 0.35, 0.2), (f0 * 1.5, 0.25, 0.25)]), 0.001, 0.08)
def boom(a=1.0):   # frame 0: a soft low hit under the alarm-clock clack
    t = tt(1.4); y = np.sin(phase(46 * (1 + 0.8 * np.exp(-t / 0.04)))) * np.exp(-t / 0.35) + 0.3 * lp(R.standard_normal(len(t)), 200) * np.exp(-t / 0.15)
    return a * fades(y / np.abs(y).max(), 0.001, 0.2)
def clack(a=1.0):   # the alarm clock flips to 3:00: a plastic clack + a tiny beep
    y = np.zeros(ns(0.4)); c = bp(R.standard_normal(ns(0.04)), 1200, 6000) * np.exp(-tt(0.04) / 0.006); y[:len(c)] += c / np.abs(c).max()
    t = tt(0.12); b = 0.35 * np.sign(np.sin(TAU * 2100 * t)) * fades(np.ones(len(t)), 0.003, 0.02); b = lp(b, 5000); y[ns(0.1):ns(0.1) + len(b)] += b
    return a * y / np.abs(y).max()
def coins(a=1.0, n=5):   # coins into a tin
    y = np.zeros(ns(0.7))
    for k in range(n):
        f0 = 3200 + 2400 * R.random(); c = modal(0.25, [(f0, 1, 0.05), (f0 * 1.47, 0.6, 0.04), (f0 * 2.1, 0.3, 0.03)]); i = ns(0.06 * k + 0.03 * R.random()); m = min(len(c), len(y) - i); y[i:i + m] += (0.5 + 0.5 * R.random()) * c[:m]
    return a * y / np.abs(y).max()
def snore(dur=1.6, a=1.0):   # a deep standing-up snore: a rattling inhale
    t = tt(dur); env = np.sin(np.pi * t / dur) ** 1.5; rattle = 0.5 + 0.5 * np.sign(np.sin(TAU * 28 * t))
    y = lp(R.standard_normal(len(t)), 500) * rattle * env + 0.4 * np.sin(phase(95 + 20 * t / dur)) * env * rattle
    return a * fades(y / np.abs(y).max(), 0.05, 0.2)
def whistle(a=1.0):   # the coach's whistle: a trilled high tone
    t = tt(0.55); f = 2750 * (1 + 0.04 * np.sign(np.sin(TAU * 32 * t))); y = np.sin(phase(f)) + 0.2 * bp(R.standard_normal(len(t)), 2000, 5000)
    return a * fades(y / np.abs(y).max(), 0.01, 0.06)
def groan(a=1.0):   # a small crowd: "awww" (formant noise gliding down)
    t = tt(1.4); y = np.zeros(len(t))
    for k in range(6):
        f0 = 180 + 120 * R.random(); v = np.sin(phase(f0 * (1 - 0.25 * t / 1.4))); y += bp(v + 0.3 * R.standard_normal(len(t)), 500, 1600) * (0.6 + 0.4 * R.random())
    y *= np.sin(np.pi * np.minimum(1, t / 1.4)) ** 1.2; return a * fades(y / np.abs(y).max(), 0.08, 0.3)
def purr(dur=2.0, a=1.0):   # the cat: a low motor at ~25 Hz
    t = tt(dur); y = lp(R.standard_normal(len(t)), 300) * (0.4 + 0.6 * np.abs(np.sin(TAU * 12.5 * t))) * (0.6 + 0.4 * np.sin(TAU * t / 1.6) ** 2)
    return a * fades(y / np.abs(y).max(), 0.2, 0.3)
def step(a=1.0):   # a socked foot on wood
    t = tt(0.12); y = lp(R.standard_normal(len(t)), 900) * np.exp(-t / 0.03); return a * y / np.abs(y).max()
def spin(dur=0.6, a=1.0):   # the clock hands racing: a fast ticking whirr
    y = np.zeros(ns(dur)); n = int(dur * 28)
    for k in range(n):
        c = tick(1.0, 2600 + 400 * (k % 2)); i = ns(k * dur / n); m = min(len(c), len(y) - i); y[i:i + m] += c[:m]
    return a * fades(y / np.abs(y).max(), 0.05, 0.1)
def beep(a=1.0, f0=1800, d=0.09):
    t = tt(d); return a * fades(np.sin(TAU * f0 * t), 0.004, 0.02)
def giggle(a=1.0):   # a baby's giggle: three bright "he"s
    y = np.zeros(ns(0.7))
    for k, f0 in enumerate((620, 700, 660)):
        t = tt(0.13); v = np.sin(phase(f0 * (1 + 0.15 * np.sin(np.pi * t / 0.13)))) + 0.4 * np.sin(phase(2 * f0)); v = bp(v + 0.2 * R.standard_normal(len(t)), 500, 3500) * np.sin(np.pi * t / 0.13)
        i = ns(0.2 * k); y[i:i + len(v)] += v
    return a * y / np.abs(y).max()
def fridge_open(a=1.0):   # the seal unsticks + the door swings
    y = np.zeros(ns(0.8)); s = bp(R.standard_normal(ns(0.08)), 300, 2500) * np.exp(-tt(0.08) / 0.02); y[:len(s)] += s / np.abs(s).max()
    w = bp(R.standard_normal(ns(0.6)), 200, 1200) * np.sin(np.pi * tt(0.6) / 0.6) ** 2; y[ns(0.1):ns(0.1) + len(w)] += 0.5 * w / np.abs(w).max(); return a * y
def hum(dur, a=1.0):   # the fridge motor
    t = tt(dur); y = sum(np.sin(TAU * f * t) / k for k, f in enumerate((60, 120, 180), 1)) + 0.15 * lp(R.standard_normal(len(t)), 400)
    return a * fades(y / np.abs(y).max(), 0.2, 0.2)
def thunk(a=1.0):   # the cereal box on the shelf
    t = tt(0.2); y = np.sin(phase(150 * (1 + 0.5 * np.exp(-t / 0.01)))) * np.exp(-t / 0.05) + 0.5 * bp(R.standard_normal(len(t)), 400, 2000) * np.exp(-t / 0.02)
    return a * y / np.abs(y).max()
def squeak(a=1.0):   # a sneaker squeak
    t = tt(0.16); y = np.sin(phase(1900 + 900 * t / 0.16)) * np.sin(np.pi * t / 0.16) * (0.7 + 0.3 * np.sign(np.sin(TAU * 60 * t)))
    return a * fades(lp(y, 6000), 0.005, 0.02)
def horn(a=1.0, d=0.5):   # a car horn: two detuned square tones
    t = tt(d); y = lp(np.sign(np.sin(TAU * 410 * t)) + np.sign(np.sin(TAU * 515 * t)), 2500); return a * fades(y / np.abs(y).max(), 0.01, 0.05)
def chirp_x(a=1.0):   # the crossing's "walk" chirp
    y = np.zeros(ns(0.6))
    for k in range(3):
        t = tt(0.06); c = np.sin(phase(2600 + 1400 * t / 0.06)) * np.sin(np.pi * t / 0.06); i = ns(0.2 * k); y[i:i + len(c)] += c
    return a * y
def shimmer(dur, a=1.0, f0=2400, rate=14, rise=0.0):   # the sleep flowing: soft glassy pings
    y = np.zeros(ns(dur))
    for k in range(int(dur * rate)):
        t0 = dur * R.random(); f = f0 * 2 ** ((R.random() * 12 + rise * 12 * t0 / dur) / 12); c = modal(0.4, [(f, 1, 0.12), (f * 2, 0.3, 0.08)])
        i = ns(t0); m = min(len(c), len(y) - i); y[i:i + m] += (0.3 + 0.7 * R.random()) * c[:m]
    return a * fades(y / (np.abs(y).max() + 1e-9), 0.3, 0.4)
def hiss(dur, a=1.0):   # the baby monitor's quiet hiss
    y = bp(R.standard_normal(ns(dur)), 2500, 8000); return a * fades(y / np.abs(y).max(), 0.2, 0.2)
def clock_ticks(dur, a=1.0):
    y = np.zeros(ns(dur))
    for k in range(int(dur)):
        c = tick(1.0, 2400 if k % 2 else 2800); i = ns(k); m = min(len(c), len(y) - i); y[i:i + m] += c[:m]
    return a * y
def whoosh(dur=0.5, lo=300, hi=2600, a=1.0, rev=False):
    n = ns(dur); u = np.arange(n) / n; e = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    y = bp(R.standard_normal(n), lo, hi) * e; return a * y / (np.abs(y).max() + 1e-9)
def beat(a=1.0):   # a heartbeat: lub-dub
    y = np.zeros(ns(0.6))
    for s, g in ((0.0, 1.0), (0.22, 0.7)):
        t = tt(0.25); h = np.sin(phase(52 * (1 + 0.4 * np.exp(-t / 0.02)))) * np.exp(-t / 0.07); i = ns(s); y[i:i + len(h)] += g * h
    return a * y / np.abs(y).max()
def bird(f0, a=1.0, notes=4):
    y = np.zeros(ns(0.12 * notes + 0.1))
    for k in range(notes):
        d = 0.06 + 0.02 * R.random(); t = tt(d); f = f0 * (1 + 0.08 * ((k % 2) * 2 - 1)) * (1 + 0.25 * np.sin(np.pi * t / d)); c = fades(np.sin(phase(f)) * np.sin(np.pi * t / d), 0.003, 0.01)
        i = ns(0.12 * k); y[i:i + len(c)] += c
    return a * y / np.abs(y).max()

# ---------------------------------------------------------------- cues (frame numbers)
S(boom(0.9), 0); S(clack(0.6), 1, p=-0.3)                            # FRAME 0 hit: the clock flips to 3:00
S(tick(0.3, 2600), 161)                                               # the calendar
S(coins(0.4), 292, p=-0.2); S(snore(1.4, 0.45), 304, p=0.25)          # $3 a handshake -> he's asleep standing
S(whistle(0.35), 330, p=0.2); S(groan(0.4), 404)                      # the coach; 9-0
S(purr(2.0, 0.35), 440, p=0.25); S(purr(1.5, 0.3), 500, p=0.2)        # the cat
for k in range(7): S(step(0.25), 548 + 9 * k, p=-0.2 + 0.06 * k)     # the hall at 3:00
S(clock_ticks(2.0, 0.3), 560, p=0.3); S(spin(0.65, 0.4), 612, p=0.2)  # the clock races to 4:00
S(beep(0.2, in_key(1800, F(640), music_bed)), 640)                    # the monitor
S(giggle(0.35), 778, p=-0.15)                                          # Benji grabs the finger
for f in (848, 941, 1022, 1421): S(tick(0.35, 2600), f)              # the night labels
S(fridge_open(0.45), 852, p=0.1); S(hum(2.6, 0.12), 856); S(thunk(0.35), 918, p=-0.2)   # night 27: the fridge
S(ding(0.18, in_key(1320, F(1000), music_bed)), 1000, p=0.3)          # good morning, lamp
S(squeak(0.3), 1058, p=-0.2); S(squeak(0.3), 1070, p=0.2)             # 2 left shoes (the same squeak twice)
S(clock_ticks(3.8, 0.28), 1092, p=0.25); S(hiss(3.6, 0.06), 1092)    # music cut: only a clock + the monitor hiss
S(chirp_x(0.25), 1165, p=0.3); S(horn(0.35, 0.45), 1192, p=-0.3); S(horn(0.3, 0.3), 1204, p=-0.35)   # Dad asleep at the green light
S(shimmer(2.6, 0.3, 2000, 12), 1220, p=0.1)                           # his sleep flowing into Benji
S(ding(0.2, 1760), 1306, p=0.3)                                        # the water (a glass ting)
S(beep(0.15, 1500), 1336)                                              # the silent monitor
S(beat(0.45), 1385); S(beat(0.3), 1404)                               # the miracle was me
S(whoosh(1.2, 150, 900, 0.3), 1458)                                    # his eyes close
S(giggle(0.3), 1500, p=0.1); S(shimmer(1.8, 0.32, 1800, 14, rise=1.0), 1505, p=-0.1)   # Benji gives it back
for f, f0, p in ((1572, 4300, 0.45), (1606, 3700, -0.4), (1650, 4700, 0.35), (1690, 4000, -0.3)):
    S(bird(in_key(f0, F(f), music_bed), 0.16, 3 + (f % 3)), f, p=p)   # morning

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
