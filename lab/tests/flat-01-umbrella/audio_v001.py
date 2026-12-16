#!/usr/bin/env python3
"""FLAT-01 "The Umbrella" PART 1: music + SFX stems (engine/template/audio.py). Writes work/music.wav and work/sfx.wav
(render.ps1 step 3 runs it; mix.py then puts both 6 dB under the voice).
Music = the OWNER'S OWN track "White Fantasy / Golden Brown (slowed)" (see the music section below), quiet under the voice; it is cut dead (0.35 s fade)
after "...and took a long breath." (frame 1612) so "I'm so sorry." lands on rain and nothing else. Synth only as soft SFX (pitched ones through in_key()).
The rain is a constant bed, so it rides in the MUSIC stem (mix.py sets each stem to -6 dB under the voice; a constant bed in the sparse SFX stem would be pushed up and
cover the words): bright outside, muffled behind the glass in the room and the doctor's office. Cue times are video frames (30 fps)."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py + music.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, curve, phase, modal, pan, place, write_wav
from music import in_key, gated_db

NF = 1684; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(52)   # NF = episode.json "frames"
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)
def env(pts): return curve(N, [(F(f), v) for f, v in pts])   # an automation line over the whole video, (frame, value)

# ---------------------------------------------------------------- music
# The owner's own track for the Flat Animation channel (15-16 Dec 2026): lab/styles/music/white_fantasy_golden_brown_slowed.mp3, slowed, 50 BPM, beat 1.196 s,
# the loop phrase 16 beats = 19.156 s. Only its instrumental intro (0-36 s) is used: it plays from 0.5 s and, at 36 s, jumps back one phrase (19.156 s) with a
# 1.5 s equal-power crossfade, so the bed runs the whole video without the later part (sung / fuller). Cut dead (0.35 s fade) after "...took a long breath." (frame 1612).
import subprocess
from music import pocket
TRK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "styles", "music", "white_fantasy_golden_brown_slowed.mp3")
raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", TRK, "-t", "40", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).T.astype(np.float64)
PH, XF, S0, S1 = 19.156, 1.5, 0.5, 36.0
def cf(a, b, k): w = np.sin(np.linspace(0, np.pi / 2, k)) ; return a[:, -k:] * w[::-1] + b[:, :k] * w   # equal-power crossfade
loop = raw[:, int(S0 * SR):int(S1 * SR)]; k = int(XF * SR); beds = loop
while beds.shape[1] < N + k:
    nxt = raw[:, int((S1 - PH) * SR):int(S1 * SR)]
    beds = np.concatenate([beds[:, :-k], cf(beds, nxt, k), nxt[:, k:]], axis=1)
CUT = 1612 / 30.0
music_bed = beds[:, :N].copy(); music_bed[:, int(CUT * SR):] = 0
kf = int(0.35 * SR); music_bed[:, int(CUT * SR) - kf:int(CUT * SR)] *= np.linspace(1, 0, kf); music_bed[:, :int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
music_bed = pocket(music_bed, -8.0)   # the voice pocket (dip at 2 kHz) like every bed
# quiet and close under the memories; a touch fuller for "One small room" and "Fifty years", softer for the doctor's office
music_bed *= env([(0, 0.85), (826, 0.85), (842, 1.0), (1270, 1.0), (1300, 1.05), (1366, 1.05), (1380, 0.8), (1590, 0.7), (1612, 0.7)])
mus += music_bed

# ---------------------------------------------------------------- the rain bed
def pocket(y): return y - 0.7 * bp(y, 1000, 4200)            # a dip where the voice lives, so the rain never covers a word
def rain_hiss(): y = bp(colored(N, R, 0.7), 350, 7000); return pocket(y / np.abs(y).max())
def rain_patter(rate):
    imp = (R.random(N) < rate / SR) * (0.3 + 0.7 * R.random(N)); y = bp(imp, 1800, 6500) + 0.5 * bp(imp, 700, 1800); return pocket(y / (np.abs(y).max() + 1e-9))
def canopy_patter(rate):   # drops on taut cloth: soft low taps
    imp = (R.random(N) < rate / SR) * (0.4 + 0.6 * R.random(N)); k = modal(0.03, [(520, 1, 0.008), (1150, 0.4, 0.005)]); y = lp(np.convolve(imp, k)[:N], 2600); return pocket(y / (np.abs(y).max() + 1e-9))
# 1 = out in the street; the room (frames 841-968) + the office (1366-1656) are behind glass: duller and lower
street = env([(0, 1.0), (840, 1.0), (850, 0.35), (962, 0.35), (975, 1.0), (1362, 1.0), (1376, 0.0), (NF, 0.0)])
glass = env([(0, 0.0), (840, 0.0), (850, 0.5), (962, 0.5), (975, 0.0), (1362, 0.0), (1376, 0.6), (1650, 0.5), (1670, 0.3), (NF, 0.0)])
umb = env([(0, 1.0), (222, 0.0), (240, 0.0), (262, 1.0), (840, 1.0), (850, 0.0), (975, 0.0), (985, 1.0), (1270, 1.0), (1290, 0.7), (1362, 0.0), (NF, 0.0)])
amb = np.stack([street * (rain_hiss() * 0.55 + rain_patter(260) * 0.6) for _ in (0, 1)])
amb += np.stack([glass * lp(rain_hiss(), 2200) * 0.7 for _ in (0, 1)])
amb += pan(canopy_patter(30) * umb * 0.5, 0.0)
RAIN_DB = -17.0
amb *= 10 ** ((gated_db(music_bed) + RAIN_DB - gated_db(amb)) / 20)
mus += amb

# ---------------------------------------------------------------- SFX
def whump(a=1.0):   # frame 0: the umbrella catches the wind and snaps taut: cloth snap + a soft low thump
    t = tt(0.9); y = lp(R.standard_normal(len(t)), 1800) * np.exp(-t / 0.06) + 0.9 * np.sin(phase(70 * (1 + 0.8 * np.exp(-t / 0.05)))) * np.exp(-t / 0.22)
    y += 0.4 * bp(R.standard_normal(len(t)), 1500, 5000) * np.exp(-t / 0.02); return a * fades(y / np.abs(y).max(), 0.001, 0.2)
def splash_step(a=1.0):   # a foot in a puddle
    t = tt(0.22); y = lp(R.standard_normal(len(t)), 1400) * np.exp(-t / 0.045) + 0.5 * bp(R.standard_normal(len(t)), 2500, 6500) * np.exp(-t / 0.03); return a * fades(y / np.abs(y).max(), 0.002, 0.05)
def plink(a=1.0, f0=900):   # a drop falling off the cloth into a puddle
    t = tt(0.16); y = np.sin(phase(f0 * (1 + 1.2 * np.exp(-t / 0.012)))) * np.exp(-t / 0.045); return a * y / np.abs(y).max()
def engine(dur, a=1.0):   # the bus pulling in: a low diesel rumble that rises then settles
    t = tt(dur); y = sum(np.sin(phase(f * (1 + 0.04 * np.sin(TAU * 7 * t)))) / k for k, f in enumerate((46, 92, 138), 1)) + 0.25 * lp(R.standard_normal(len(t)), 300)
    return a * fades(y / np.abs(y).max() * np.sin(np.pi * np.minimum(1, t / dur)) ** 0.7, 0.3, 0.5)
def airbrake(a=1.0):   # pssh
    t = tt(0.8); y = hp(R.standard_normal(len(t)), 2500) * np.exp(-t / 0.22); return a * fades(y / np.abs(y).max(), 0.005, 0.2)
def whoosh(dur, a=1.0):   # time passing: a slow rising wash that falls away
    t = tt(dur); y = bp(R.standard_normal(len(t)), 250, 3500) * np.sin(np.pi * t / dur) ** 2; return a * fades(y / np.abs(y).max(), 0.1, 0.3)
def tock(a=1.0, f0=1500):   # the office clock
    return a * modal(0.09, [(f0, 1, 0.012), (f0 * 1.9, 0.35, 0.008)])
def inhale(dur, a=1.0):   # the doctor's long breath in
    t = tt(dur); y = bp(R.standard_normal(len(t)), 500, 3200) * (t / dur) ** 1.6; return a * fades(y / np.abs(y).max(), 0.05, 0.12)
def sink(a=1.0, dur=1.1):   # a low heart-sink under "I'm so sorry"
    t = tt(dur); y = np.sin(phase(58 * (1 - 0.35 * t / dur))) * np.exp(-t / 0.5); return a * fades(y / np.abs(y).max(), 0.02, 0.3)
def bell(a=1.0, f0=370):   # the end card: one soft bell
    return a * fades(modal(1.2, [(f0, 1, 0.5), (f0 * 2.0, 0.3, 0.3), (f0 * 3.0, 0.12, 0.2)]), 0.002, 0.3)

# ---------------------------------------------------------------- cues (frame numbers)
S(whump(1.0), 0)                                              # FRAME 0 hit: the umbrella snaps open over her
for f, p in ((236, -0.3), (243, -0.2), (251, -0.1), (259, 0.0), (267, 0.1)): S(splash_step(0.28), f, p=p)   # Henry runs/walks in through the puddles
S(whump(0.5), 258, p=0.1)                                     # and the canopy swings over her (the rain stops on her)
S(engine(3.8, 0.55), 392, p=0.4); S(airbrake(0.5), 448, p=0.4)   # the bus pulls in, brakes
for i, f in enumerate(range(552, 592, 13)): S(plink(0.25, 780 + 90 * (i % 3)), f, p=0.3)   # drops off his sleeve
for k in range(7): S(splash_step(0.24), 968 + k * 12, p=-0.2 if k % 2 else 0.2)              # walking home in the rain
for i, f in enumerate((1062, 1081, 1100, 1118, 1133)): S(plink(0.35, in_key(760 + 70 * (i % 3), F(f), music_bed)), f, p=0.3)   # his shoulder drips
S(whoosh(3.1, 0.5), 1272)                                     # "Fifty years went by just like that."
for i in range(8): S(tock(0.18, 1500 - 120 * (i % 2)), 1380 + i * 28, p=-0.4)               # the office clock
S(inhale(1.0, 0.3), 1566)                                     # the doctor's long breath
S(sink(0.55), 1617)                                           # the music is gone; the floor drops
S(bell(0.3), 1656)                                            # PART 2

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
