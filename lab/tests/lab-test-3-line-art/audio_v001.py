#!/usr/bin/env python3
"""LAB-TEST 3 Line Art ("212 Days of Rain"): music + SFX stems (from engine/template/audio.py). It writes work/music.wav and
work/sfx.wav (render.ps1 step 3 runs it; then mix.py puts both 6 dB under the voice).
Music = school_rooftop (script.md "Music"): low under the hook, proofs and clues, a little higher under the countdown, silent from
"Thursday." (frame 1171) so only the rain is left, back with "Friday, I asked him to the lake" (frame 1530).
The rain is its own bed (in the music stem, under the song; see RAIN_DB) for the whole video and stops dead on "The rain stopped." (frame 1610, the biggest sound beat);
birds come back after it. SFX are synthesised here (numpy/scipy); pitched ones over the music go through in_key().
Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, curve, phase, modal, pan, place, make_ir, convolve_st, write_wav
from music import bed, in_key, gated_db

NF = 1734; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(31)   # NF = episode.json "frames"
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

# ---------------------------------------------------------------- music
TRACK = "school_rooftop"   # B major, sparse ambient pad: calm, airy, a bit lonely (script.md "Music")
# from its swell at 7.0 s (lands with the thunder), cut on "Thursday." (frame 1171 = 39.03 s);
# back from 57.3 s on "Friday," (frame 1530) so its next swell (60.5 s) lands right after "The rain stopped."
FRI = 1530 / 30.0 - 0.017
music_bed = bed(DUR, [(0.0, 1171 / 30.0, 6.8), (FRI, DUR, 57.3)], TRACK)
# low under the hook + proofs + clues, a little higher for the countdown (Monday, frame 764), a touch lower after Friday
music_bed *= curve(N, [(0.0, 0.8), (F(750), 0.8), (F(770), 1.0), (F(1171), 1.0), (FRI, 0.92), (DUR, 0.92)])
mus += music_bed

# ---------------------------------------------------------------- SFX: sounds
def env(pts): return curve(N, [(F(f), v) for f, v in pts])   # an automation line over the whole video, (frame, value)
def pocket(y): return y - 0.75 * bp(y, 1000, 4200)            # a dip where the voice lives, so the rain never covers a word

def rain_hiss():   # the wash: soft pink noise, no harsh top
    y = bp(colored(N, R, 0.7), 350, 7000); return pocket(y / np.abs(y).max())
def rain_patter(rate):   # single drops on the ground: random ticks, rate per second at level 1
    imp = (R.random(N) < rate / SR) * (0.3 + 0.7 * R.random(N))
    y = bp(imp, 1800, 6500) + 0.5 * bp(imp, 700, 1800); return pocket(y / (np.abs(y).max() + 1e-9))
def umbrella_patter(rate):   # drops on the canopy: soft low taps on taut cloth
    imp = (R.random(N) < rate / SR) * (0.4 + 0.6 * R.random(N)); k = modal(0.03, [(520, 1, 0.008), (1150, 0.4, 0.005)])
    y = np.convolve(imp, k)[:N]; y = lp(y, 2600); return pocket(y / (np.abs(y).max() + 1e-9))
def thunder(a=1.0):   # frame 0: a bright crack, then a long rolling rumble
    t = tt(3.2); n = len(t)
    crack = bp(R.standard_normal(ns(0.18)), 900, 9000) * np.exp(-tt(0.18) / 0.03)
    roll = lp(colored(n, R, 2.0), 260) * (0.5 + 0.5 * np.abs(np.sin(TAU * 1.7 * t + 0.4))) * np.exp(-t / 1.1)
    y = 0.8 * roll / np.abs(roll).max(); y[:len(crack)] += crack / np.abs(crack).max()
    y += 0.6 * np.sin(phase(48 * (1 + 0.5 * np.exp(-t / 0.05)))) * np.exp(-t / 0.35)
    return a * fades(y / np.abs(y).max(), 0.001, 0.6)
def rumble(dur=1.8, a=1.0):   # a small cloud being born
    t = tt(dur); y = lp(colored(len(t), R, 2.0), 180) * np.sin(np.pi * t / dur) ** 1.5
    return a * fades(y / np.abs(y).max(), 0.05, 0.2)
def plink(a=1.0, f0=1400):   # one fat drop
    t = tt(0.14); return a * fades(np.sin(phase(f0 * (1 + 1.2 * np.exp(-t / 0.012)))) * np.exp(-t / 0.035), 0.001, 0.02)
def buzz(a=1.0):   # a phone on a hand: two short buzzes
    y = np.zeros(ns(0.7))
    for s in (0.0, 0.38):
        t = tt(0.24); b = lp(np.sign(np.sin(TAU * 165 * t)), 900) * fades(np.ones(len(t)), 0.01, 0.03); i = ns(s); y[i:i + len(b)] += b
    return a * y / np.abs(y).max()
def ding(a=1.0, f0=1320): return a * fades(modal(0.9, [(f0, 1, 0.35), (f0 * 2.0, 0.35, 0.2), (f0 * 1.5, 0.25, 0.25)]), 0.001, 0.08)
def tick(a=1.0, f0=3000): return a * modal(0.06, [(f0, 1, 0.01), (f0 * 1.6, 0.4, 0.006)])
def flap(a=1.0):   # a towel shaken out
    t = tt(0.45); y = bp(R.standard_normal(len(t)), 250, 3200) * (0.4 + 0.6 * np.abs(np.sin(TAU * 7 * t))) * np.sin(np.pi * t / 0.45)
    return a * fades(y / np.abs(y).max(), 0.01, 0.06)
def slosh(dur=1.4, a=1.0):   # the boat rocking: water against the hull
    t = tt(dur); y = lp(R.standard_normal(len(t)), 900) * np.sin(np.pi * t / dur) ** 2 + 0.25 * hp(R.standard_normal(len(t)), 2500) * np.sin(np.pi * t / dur) ** 4
    return a * fades(y / np.abs(y).max(), 0.05, 0.1)
def lake(dur, a=1.0):   # calm lake: soft laps
    t = tt(dur); sw = 0.5 + 0.5 * np.sin(TAU * t / 2.6) ** 2; y = lp(R.standard_normal(len(t)), 600) * sw + 0.15 * bp(R.standard_normal(len(t)), 1500, 4000) * sw ** 4
    return a * fades(y / np.abs(y).max(), 0.3, 0.3)
def chirp(f0, a=1.0, d=0.07):   # one bird note: a quick rising-falling sweep
    t = tt(d); f = f0 * (1 + 0.25 * np.sin(np.pi * t / d)); return a * fades(np.sin(phase(f)) * np.sin(np.pi * t / d), 0.003, 0.01)
def bird(f0, a=1.0, notes=4):   # a little phrase
    y = np.zeros(ns(0.12 * notes + 0.1))
    for k in range(notes):
        c = chirp(f0 * (1 + 0.08 * ((k % 2) * 2 - 1)), 1.0, 0.06 + 0.02 * R.random()); i = ns(0.12 * k); y[i:i + len(c)] += c
    return a * y / np.abs(y).max()
def steps(dur, rate=6.0, a=1.0):   # friends walking on grass: soft scuffs
    y = np.zeros(ns(dur))
    for k in range(int(dur * rate)):
        t = tt(0.09); d = lp(R.standard_normal(len(t)), 1200) * np.exp(-t / 0.025); s = ns(k / rate + 0.05 * R.random())
        m = min(len(d), len(y) - s); y[s:s + m] += (0.5 + 0.5 * R.random()) * d[:m] if m > 0 else 0
    return a * y / (np.abs(y).max() + 1e-9)
def hail(dur, a=1.0):   # ice on the canopy and the sidewalk: hard bright ticks, a few heavy "tonk"s on the umbrella
    y = np.zeros(ns(dur)); n = int(dur * 70)
    for k in range(n):
        s = ns(dur * R.random() ** 1.4); f0 = 2600 + 3500 * R.random()
        h = modal(0.05, [(f0, 1, 0.006), (f0 * 1.7, 0.5, 0.004)]) + 0.4 * bp(R.standard_normal(ns(0.05)), 3000, 9000) * np.exp(-tt(0.05) / 0.006)
        m = min(len(h), len(y) - s); y[s:s + m] += (0.3 + 0.7 * R.random()) * h[:m]
    for k in range(9):
        s = ns(dur * 0.8 * R.random()); t = tt(0.12); h = np.sin(phase(330 * (1 + 0.4 * np.exp(-t / 0.01)))) * np.exp(-t / 0.03)
        m = min(len(h), len(y) - s); y[s:s + m] += 0.8 * h[:m]
    y *= np.linspace(1, 0.35, len(y)) ** 0.7
    return a * fades(y / np.abs(y).max(), 0.005, 0.25)
def whoosh(dur=0.5, lo=300, hi=2600, a=1.0, rev=False):
    n = ns(dur); u = np.arange(n) / n; e = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    y = bp(R.standard_normal(n), lo, hi) * e; return a * y / (np.abs(y).max() + 1e-9)
def beat(a=1.0):   # a heartbeat: lub-dub
    y = np.zeros(ns(0.6))
    for s, g in ((0.0, 1.0), (0.22, 0.7)):
        t = tt(0.25); h = np.sin(phase(52 * (1 + 0.4 * np.exp(-t / 0.02)))) * np.exp(-t / 0.07); i = ns(s); y[i:i + len(h)] += g * h
    return a * y / np.abs(y).max()
def sneeze(a=1.0):   # Eli's tiny sneeze: a short breathy "tchu"
    t = tt(0.22); y = bp(R.standard_normal(len(t)), 1200, 6000) * np.exp(-t / 0.05) + 0.4 * lp(np.sign(np.sin(TAU * 240 * t)), 1500) * np.exp(-t / 0.04)
    return a * fades(y / np.abs(y).max(), 0.004, 0.05)
def inhale(a=1.0, dur=0.3):   # "ah-"
    t = tt(dur); y = bp(R.standard_normal(len(t)), 600, 3000) * (t / dur) ** 2; return a * fades(y / np.abs(y).max(), 0.02, 0.02)
def breeze(dur, a=1.0):
    t = tt(dur); y = bp(R.standard_normal(len(t)), 200, 1200) * (0.6 + 0.4 * np.sin(TAU * 0.3 * t)); return a * fades(y / np.abs(y).max(), 0.6, 0.6)

# ---------------------------------------------------------------- the rain bed (frame, level): 1 = her own cloud, full
STOP = 1610   # "The rain stopped." (rain visibly gone 1607-1612): the sound stops dead here
lvl = env([(0, 1.0), (190, 1.0), (191, 0.45), (266, 0.45), (267, 0.55), (400, 0.55), (401, 1.25), (497, 1.25), (498, 0.0),
           (615, 0.0), (630, 0.0), (630, 1.0), (763, 1.0), (764, 0.8), (844, 0.8), (845, 1.0), (1170, 1.0), (1171, 0.85),
           (1332, 0.85), (1333, 0.75), (1529, 0.75), (1530, 1.0), (STOP, 1.0), (STOP + 2, 0.0), (NF, 0.0)])
umb = env([(0, 1.0), (190, 1.0), (191, 0.0), (629, 0.0), (630, 1.0), (763, 1.0), (764, 0.3), (844, 0.3), (845, 1.0),
           (1170, 1.0), (1171, 0.5), (1332, 0.5), (1333, 0.9), (STOP, 0.9), (STOP + 2, 0.0), (NF, 0.0)])
# The rain is a constant bed, so it rides in the MUSIC stem (mix.py sets each stem to -6 dB under the voice: a constant bed in the
# sparse SFX stem would be pushed up to that level and cover the words). RAIN_DB = the rain's level under the song's own level;
# while the song is silent (Thursday..Friday) it comes up a little, so "only the rain is left".
RAIN_DB = -21.0
amb = np.stack([0.7 * lvl * (rain_hiss() * 0.55 + rain_patter(260) * 0.6) for _ in (0, 1)])   # two takes = a wide stereo wash
amb += pan(umbrella_patter(32) * umb * 0.55, 0.0)
amb *= 10 ** ((gated_db(music_bed) + RAIN_DB - gated_db(amb)) / 20)
amb *= env([(0, 1.0), (1168, 1.0), (1176, 1.5), (1525, 1.5), (1533, 1.0), (NF, 1.0)])
mus += amb

# ---------------------------------------------------------------- cues (frame numbers)
S(thunder(1.0), 0)                                            # FRAME 0 hit: the thunder crack over the hook
S(buzz(0.35), 233, p=0.15); S(ding(0.3, in_key(1320, F(240), music_bed)), 240, p=0.15)   # Tyler's phone: read 2:14 AM + the weather banner
S(flap(0.45), 380, p=-0.1)                                    # Mr. Pruitt's towel
S(slosh(1.6, 0.35), 410, p=0.2); S(slosh(1.4, 0.3), 462, p=-0.2)    # Grandma's boat rocking in her rain
for f, p in ((401, -0.2), (418, 0.3), (436, -0.35), (447, 0.1), (470, 0.35), (488, -0.1)):
    S(plink(0.25, 900 + 600 * R.random()), f, p=p)            # heavy drops on the lake
S(lake(4.0, 0.09), 498)                                       # DAY 1: the lake, no rain yet
for f, f0, p in ((505, 4200, 0.5), (532, 3600, -0.45), (560, 4600, 0.4), (586, 3900, -0.3)):
    S(bird(in_key(f0, F(f), music_bed), 0.16, 3 + (f % 3)), f, p=p)   # birds (they come back at the end)
S(steps(0.9, 7, 0.26), 589, p=-0.25); S(steps(0.8, 6, 0.22), 596, p=0.3)   # 9 friends walking in on the grass
S(rumble(1.8, 0.4), 608)                                      # her cloud is born
for f, p in ((618, 0.0), (622, 0.1), (625, -0.1), (628, 0.05)): S(plink(0.4, 1500 + 400 * R.random()), f, p=p)   # the first drops
for f in (498, 764, 923, 1050, 1171, 1530): S(tick(0.35, 2600), f)   # the day labels
S(hail(1.7, 0.75), 985); S(hail(1.1, 0.4), 1008, p=0.2)      # Hail. (4 dents)
S(whoosh(0.7, 250, 2600, 0.4, rev=True), 1150)                # into the Thursday flashback
S(beat(0.5), 1379); S(beat(0.35), 1400)                       # It was mine.
S(inhale(0.18, 0.3), 1508, p=0.25); S(sneeze(0.4), 1518, p=0.25)   # Eli hates rain: a tiny sneeze
for f, p in ((STOP + 8, 0.2), (STOP + 21, -0.15)): S(plink(0.3, 1700), f, p=p)   # the last drops off the umbrella
S(breeze(4.2, 0.1), 1612)
for f, f0, p in ((1624, 4300, 0.45), (1648, 3700, -0.4), (1672, 4700, 0.35), (1694, 4000, -0.3), (1716, 4400, 0.4)):
    S(bird(in_key(f0, F(f), music_bed), 0.2, 3 + (f % 3)), f, p=p)   # the sun is out: the birds are back

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
