#!/usr/bin/env python3
"""Synthesized score + SFX stems for "Earth Update v1.02 — On My Way". Writes work/music.wav and work/sfx.wav (48 kHz stereo).
Length = the padded voice (voice + tail, 822 frames). Levels against the voice are set later by mix.py; only the balance
inside each stem is decided here. Cue times are video frames (30 fps) so they stay locked to the picture."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))   # shared dsp.py
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, smooth_noise, ramp, fades, phase, modal, pan, st, place, widen, write_wav

NF = 822
DUR = NF / 30.0
N = ns(DUR)
F = lambda f: f / 30.0
R = rng(11)
mid = lambda m: 440.0 * 2 ** ((m - 69) / 12)

# ================================================================ instruments
def kick(a=1.0):
    t = tt(0.4); f = 48 + 100 * np.exp(-t / 0.03)
    return a * (np.sin(phase(f)) * np.exp(-t / 0.15) + 0.25 * lp(R.standard_normal(len(t)), 2500) * np.exp(-t / 0.006))
def clap(a=1.0):
    y = np.zeros(ns(0.3))
    for d in (0.0, 0.011, 0.022):
        t = tt(0.25); b = bp(R.standard_normal(len(t)), 900, 6000) * np.exp(-t / (0.06 if d == 0.022 else 0.01)); k = ns(d); y[k:k + len(b)] += b[: len(y) - k]
    return a * y / np.abs(y).max() * 0.8
def hat(a=1.0):
    t = tt(0.05); return a * hp(R.standard_normal(len(t)), 7000) * np.exp(-t / 0.01) * 0.45
def tick(a=1.0):
    t = tt(0.06); return a * hp(R.standard_normal(len(t)), 5000) * np.exp(-t / 0.012) * 0.5
def snare(a=1.0, tone=200):
    t = tt(0.3); n = bp(R.standard_normal(len(t)), 1500, 8000) * np.exp(-t / 0.07)
    return a * (0.9 * n / (np.abs(n).max() + 1e-9) + 0.4 * np.sin(TAU * tone * t) * np.exp(-t / 0.04))
def timp(m, a=1.0, dur=1.4):
    f = mid(m); t = tt(dur)
    return a * (np.sin(TAU * f * t + 0.6 * np.exp(-t / 0.03)) * np.exp(-t / 0.55) + 0.4 * np.sin(TAU * 1.5 * f * t) * np.exp(-t / 0.3)
                + 0.3 * lp(R.standard_normal(len(t)), 400) * np.exp(-t / 0.04))
def pluck(m, a=1.0, dur=0.5, bright=1.0):
    f = mid(m); t = tt(dur); y = np.zeros_like(t)
    for k in range(1, 10):
        if k * f > SR * 0.4: break
        y += (1 / k) * np.exp(-t / (0.3 / (k ** (0.6 / bright)))) * np.sin(TAU * k * f * t)
    return a * fades(y, 0.002, 0.03)
def glock(m, a=1.0, dur=1.1):
    f = mid(m)
    return a * fades(modal(dur, [(f, 1.0, 0.6), (f * 2.76, 0.3, 0.2), (f * 5.4, 0.1, 0.08)]), 0.001, 0.05)
def brass(ms, dur, a=1.0, att=0.03, rel=0.12, bright=1.0, vib=0.004, glide=0.0):
    t = tt(dur + rel); y = np.zeros_like(t)
    env = np.minimum(1, t / att) * np.where(t < dur, 1.0, np.exp(-(t - dur) / (rel / 3)))
    cut = (700 + 2400 * bright * np.exp(-t / 0.18) + 800 * bright) * (0.6 + 0.4 * env)
    for m in ms:
        f = mid(m) * (1 + 0.002 * R.standard_normal()) * (1 + glide * t / max(dur, 1e-3))
        v = 1 + vib * np.sin(TAU * 5.5 * t) * np.minimum(1, t / 0.2)
        ph = phase(f * v)
        for k in range(1, 20):
            if np.max(k * f) > 9000: break
            y += (1 / k / (1 + (k * f / cut) ** 2)) * np.sin(k * ph)
    return a * y * env / len(ms) ** 0.5
def pad(ms, dur, a=1.0):
    t = tt(dur); y = np.zeros_like(t)
    for m in ms:
        f = mid(m)
        for d in (-0.003, 0.003): y += np.sin(phase(f * (1 + d) * (1 + 0.002 * np.sin(TAU * 0.3 * t)))) + 0.3 * np.sin(phase(2 * f * (1 + d)))
    return a * fades(y / len(ms) / 2.6, min(0.5, dur / 3), min(0.6, dur / 3))
def drone(m, dur, a=1.0):
    t = tt(dur); f = mid(m)
    y = np.sin(TAU * f * t) + 0.4 * np.sin(TAU * f * 1.5 * t + 1) + 0.25 * np.sin(TAU * f * 2 * t + 2) + 0.2 * lp(colored(len(t), R, 1.0), 300)
    return a * y * (1 + 0.15 * np.sin(TAU * 0.25 * t)) * fades(np.ones_like(t), 0.3, 0.4)
def cymbal(a=1.0, dur=1.8):
    t = tt(dur); return a * hp(R.standard_normal(len(t)), 4500) * np.exp(-t / 0.55) * 0.35
def shaker(a=1.0):
    t = tt(0.07); return a * bp(R.standard_normal(len(t)), 5000, 11000) * np.sin(np.pi * np.minimum(1, t / 0.07)) * 0.35

# ================================================================ score
mus = np.zeros((2, N))
def put(x, t, g=1.0, p=0.0):
    if t < DUR: place(mus, pan(x, p) if np.ndim(x) == 1 else x, t, g)

BPM = 112.0; BEAT = 60 / BPM
CH = {"C": [60, 64, 67], "Am": [57, 60, 64], "F": [57, 60, 65], "G": [55, 59, 62], "Em": [55, 59, 64], "Dm": [57, 62, 65], "E": [56, 59, 64]}
ROOT = {"C": 36, "Am": 45, "F": 41, "G": 43, "Em": 40, "Dm": 38, "E": 40}
MEL = [[(0, 76), (0.5, 79), (1, 84), (2, 83), (3, 79)], [(0, 81), (1, 79), (1.5, 76), (2, 72), (3, 76)],
       [(0, 77), (0.5, 81), (1, 84), (2, 81), (3, 77)], [(0, 79), (1, 83), (2, 86), (3, 83)]]

def groove(t0, t1, prog, drums=1.0, bass=1.0, chords=1.0, glk=0.0, mel=MEL, fill_last=False, arp=False):
    bar = 4 * BEAT; nb = int(np.ceil((t1 - t0) / bar))
    for b in range(nb):
        c = prog[b % len(prog)]; tb = t0 + b * bar
        for e in range(8):
            te = tb + e * BEAT / 2
            if te >= t1 - 0.02: break
            q = e // 2
            if drums:
                if e in (0, 4) or (e == 7 and b % 2 == 1): put(kick(0.85 * drums), te)
                if e in (2, 6): put(clap(0.5 * drums), te, p=0.05)
                put(hat((0.5 if e % 2 else 0.3) * drums), te, p=0.35)
            if bass and e in (0, 3, 4, 6):
                put(pluck(ROOT[c] + (12 if e == 3 else 0), 0.9 * bass, 0.35, 0.7), te, p=-0.1)
            if chords:
                if arp: put(pluck(CH[c][e % 3] + 12, 0.38 * chords, 0.4, 1.3), te, p=0.25 * (-1) ** e)
                elif e in (1, 3, 5, 7): put(pluck(CH[c][0] + 12, 0.24 * chords, 0.22, 1.2), te, p=0.2); put(pluck(CH[c][1] + 12, 0.24 * chords, 0.22, 1.2), te, p=-0.2); put(pluck(CH[c][2] + 12, 0.22 * chords, 0.22, 1.2), te)
        if glk:
            for (bt, m) in mel[b % len(mel)]:
                tm = tb + bt * BEAT
                if tm < t1 - 0.05: put(glock(m, 0.42 * glk), tm, p=0.2)
        if fill_last and b == nb - 1:
            for i in range(4): put(snare(0.25 + 0.1 * i), tb + 3 * BEAT + i * BEAT / 4, p=0.1)


PROG = ["C", "Am", "F", "G"]
# A  install (f 0-104): pop-up arpeggio, pad, pluck build, resolve on "two" (f 83)
for i, m in enumerate([72, 76, 79, 84]): put(glock(m, 0.45), F(1) + i * 0.06, p=0.2)
put(pad([60, 64, 67, 72], F(104) - F(4), 0.32), F(4))
for i in range(int((F(83) - F(12)) / (BEAT / 2))): put(pluck([60, 64, 67, 72][i % 4] + 12, 0.18 + 0.12 * i / 14, 0.3, 1.2), F(12) + i * BEAT / 2, p=0.2 * (-1) ** i)
put(glock(84, 0.5), F(83)); put(glock(91, 0.4), F(83) + 0.05); put(pluck(48, 0.9, 0.6), F(83))
# B  the feature (f 104-253): light groove; glock zip on the teleport (f 195)
put(cymbal(0.35), F(104))
groove(F(104), F(196), PROG, drums=0.55, bass=0.85, chords=1.0)
for i, m in enumerate([72, 76, 79, 84, 88, 91, 96]): put(glock(m, 0.18), F(195) + i * 0.025, p=0.3)
groove(F(200), F(253), ["F", "G"], drums=0.75, bass=0.9, chords=1.0, glk=0.7, mel=MEL[2:])
# C  day one / day two (f 253-414): full groove + tune, fill into the loophole
groove(F(253), F(414), PROG, drums=0.8, bass=0.9, chords=0.9, glk=0.7, fill_last=True)
# D  loophole (f 414-459): drums out, sneaky staccato plucks, idea sparkle
for i in range(int((F(459) - F(414)) / (BEAT / 2))): put(pluck([45, 52, 45, 48][i % 4] + 12, 0.45, 0.16, 0.8), F(414) + i * BEAT / 2, p=0.15 * (-1) ** i); put(tick(0.4), F(414) + i * BEAT / 2, p=0.3)
for i, m in enumerate([79, 84, 88, 91, 96]): put(glock(m, 0.38), F(432) + i * 0.04, p=0.3)
# E  "send it again ... and again" (f 459-566): driving arpeggio groove that climbs, rising pad
groove(F(459), F(527), ["C", "F", "G", "C"], drums=0.85, bass=0.9, chords=0.9, arp=True)
groove(F(527), F(562), ["Dm", "G"], drums=0.75, bass=0.85, chords=0.85, arp=True)
put(brass([60, 64, 67], F(562) - F(527), 0.22, att=0.3, bright=0.6, glide=0.05), F(527))
# F  KNOWN ISSUE (f 565): dead stop on a short sting before "Known", low drone under the Developer
put(timp(36, 0.8, 1.6), F(564)); put(brass([48, 54, 60, 63], 0.22, 0.75, att=0.005, bright=1.3, rel=0.08), F(564)); put(cymbal(0.3, 1.4), F(564))
put(drone(36, F(671) - F(570), 0.35), F(570))
for f in (604, 644): put(pluck(37, 0.6, 0.8, 0.6), F(f))
# G  stuck (f 671-822): lounge plucks on a soft maj7 pad (waiting-room calm), tiny button at the end
put(pad([60, 64, 67, 71], F(822) - F(671), 0.3), F(671))
for i in range(int((F(812) - F(675)) / BEAT)):
    t = F(675) + i * BEAT; c = [[60, 64, 71], [57, 64, 67], [53, 60, 64], [55, 59, 62]][(i // 4) % 4]
    put(pluck(c[i % 3] + 12, 0.32, 0.5, 0.9), t, p=0.25 * (-1) ** i)
    if i % 4 == 0: put(pluck([36, 33, 29, 31][(i // 4) % 4], 0.7, 0.8, 0.6), t)
put(pluck(36, 0.8, 0.5), F(812)); put(glock(84, 0.35), F(812)); put(glock(79, 0.3), F(812) + 0.08)
mus = mus[:, :N]
mus[:, -ns(0.2):] *= ramp(ns(0.2))[::-1]

# ================================================================ SFX
sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)

def whoosh(dur=0.35, lo=300, hi=2500, a=1.0, rev=False):
    n = ns(dur); t = np.arange(n) / SR; u = t / dur
    env = np.sin(np.pi * u) ** 1.5 if not rev else u ** 3
    x = R.standard_normal(n); fc = lo + (hi - lo) * (u if not rev else u ** 2)
    y = np.zeros(n); seg = 512
    for s in range(0, n, seg):
        c = fc[s]; y[s:s + seg] = bp(x[max(0, s - 2048):s + seg], c * 0.6, min(c * 1.6, 20000))[-len(x[s:s + seg]):]
    return a * y * env / (np.abs(y).max() + 1e-9)
def blip(f0, f1, dur=0.09, a=1.0, sq=False):
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur); ph = phase(f)
    y = np.sin(ph) + (0.25 * np.sign(np.sin(ph)) if sq else 0.15 * np.sin(2 * ph))
    return a * fades(y * np.exp(-t / (dur * 0.6)), 0.002, 0.01)
def pop(a=1.0, f0=900):
    t = tt(0.12); y = np.sin(phase(f0 * (1 + 1.2 * np.exp(-t / 0.012)))) * np.exp(-t / 0.035) + 0.3 * bp(R.standard_normal(len(t)), 1500, 6000) * np.exp(-t / 0.004)
    return a * y / np.abs(y).max()
def click(a=1.0):
    return a * modal(0.1, [(2100, 1, 0.01), (3500, 0.5, 0.007), (1000, 0.3, 0.015)])
def tap(a=1.0):
    return a * modal(0.06, [(3000, 1, 0.005), (5200, 0.5, 0.003)])
def ting(a=1.0, f0=2600):
    return a * fades(modal(1.2, [(f0, 1, 0.5), (f0 * 2.01, 0.45, 0.28), (f0 * 3.2, 0.2, 0.12), (f0 * 1.5, 0.3, 0.35)]), 0.001, 0.1)
def sparkle(a=1.0):
    y = np.zeros(ns(1.2))
    for i, f in enumerate([2800, 3500, 4200, 5200, 6100]):
        b = ting(0.6, f); k = ns(0.035 * i); y[k:] += b[: len(y) - k]
    return a * y / np.abs(y).max()
def thunk(a=1.0, low=75):
    t = tt(0.45); y = np.sin(phase(low * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.1) + 0.4 * lp(R.standard_normal(len(t)), 3000) * np.exp(-t / 0.008)
    return a * y / np.abs(y).max()
def splash(a=1.0):
    t = tt(0.9); n = R.standard_normal(len(t))
    y = lp(n, 2600) * (np.exp(-t / 0.12) + 0.35 * np.exp(-t / 0.45)) + 0.5 * hp(n, 3000) * np.exp(-t / 0.08)
    for k in range(6):
        d = 0.08 + 0.1 * k + 0.03 * R.random(); g = blip(500 + 400 * R.random(), 1100 + 600 * R.random(), 0.06, 0.35)
        i = ns(d); y[i:i + len(g)] += g[: len(y) - i]
    return a * y / np.abs(y).max()
def yawn(a=1.0, dur=1.1):
    t = tt(dur); f0 = 210 * (1 + 0.25 * np.sin(np.pi * t / dur)) * (1 - 0.35 * t / dur)
    src = np.sign(np.sin(phase(f0))) * 0.4 + 0.6 * bp(R.standard_normal(len(t)), 300, 3000)
    y = bp(src, 500, 1300) + 0.6 * bp(src, 900, 2400) * (t / dur)
    return a * y * np.sin(np.pi * t / dur) ** 1.2 / (np.abs(y).max() + 1e-9)
def snore(a=1.0, dur=0.6):
    t = tt(dur); buzz = np.sign(np.sin(TAU * 58 * t)) * 0.5 + np.sin(TAU * 116 * t) * 0.3
    y = lp(buzz, 650) + 0.4 * bp(R.standard_normal(len(t)), 300, 1400)
    return a * y * np.sin(np.pi * t / dur) ** 1.5
def alarm(a=1.0, beeps=4):
    y = np.zeros(ns(0.16 * beeps * 2))
    for k in range(beeps):
        b = blip(2000, 2000, 0.12, 1.0, sq=True); i = ns(k * 0.3); y[i:i + len(b)] += b[: len(y) - i]
    return a * lp(y, 5000)
def errbuzz(a=1.0):
    y = np.concatenate([blip(330, 320, 0.18, 1, sq=True), np.zeros(ns(0.04)), blip(220, 210, 0.32, 1, sq=True)])
    return a * lp(y, 2500)
def slap(a=1.0):
    t = tt(0.2); y = bp(R.standard_normal(len(t)), 700, 5000) * np.exp(-t / 0.025) + 0.5 * np.sin(phase(140 * (1 + np.exp(-t / 0.01)))) * np.exp(-t / 0.05)
    return a * y / np.abs(y).max()
def msg_ding(a=1.0):
    y = np.zeros(ns(1.0)); b1 = glock_s(88, 0.9); b2 = glock_s(84, 0.9)
    y[: len(b1)] += b1[: len(y)]; i = ns(0.12); y[i:i + len(b2)] += b2[: len(y) - i]
    return a * y / np.abs(y).max()
def glock_s(m, dur):
    f = mid(m); return fades(modal(dur, [(f, 1.0, 0.4), (f * 2.76, 0.3, 0.15)]), 0.001, 0.05)
def chirp(a=1.0):
    t = tt(0.08); f = 3200 + 1600 * np.sin(np.pi * t / 0.08); return a * np.sin(phase(f)) * np.sin(np.pi * t / 0.08) ** 2
def bed(dur, lo, hi, a=1.0, rate=0.4, seed=1):
    r = rng(seed); n = ns(dur)
    y = bp(colored(n, r, 1.0), lo, hi) * (0.6 + 0.4 * smooth_noise(n, r, rate))
    return a * widen(y / (np.abs(y).max() + 1e-9), r, 13, 0.8)
def car_pass(a=1.0, dur=2.2):
    t = tt(dur); u = t / dur; n = colored(len(t), R, 1.5)
    y = lp(n, 350) + (lp(n, 1200) - lp(n, 350)) * np.sin(np.pi * u) ** 3
    y = y * np.sin(np.pi * u) ** 2
    return a * y / (np.abs(y).max() + 1e-9)


def zap(a=1.0):
    y = np.concatenate([blip(400, 2400, 0.12, 1.0), np.zeros(ns(0.02))]); w = whoosh(0.18, 800, 5000, 0.8)
    out = np.zeros(max(len(y), len(w))); out[:len(y)] += y; out[:len(w)] += w * 0.7
    return a * out / np.abs(out).max()
def poofsnd(a=1.0, f0=1.0):
    t = tt(0.35); n = lp(R.standard_normal(len(t)), 2200 * f0) * np.exp(-t / 0.09); y = n + 0.6 * np.sin(phase(160 * f0 * (1 + np.exp(-t / 0.02)))) * np.exp(-t / 0.06)
    return a * y / np.abs(y).max()
def honk(a=1.0, f=415):
    t = tt(0.22); y = np.sign(np.sin(TAU * f * t)) + 0.7 * np.sign(np.sin(TAU * f * 1.26 * t)); return a * lp(y, 1800) * fades(np.ones_like(t), 0.005, 0.03) * 0.5
def freeze(a=1.0):
    t = tt(0.5); f = 900 * np.exp(-t / 0.18) + 60; return a * np.sin(phase(f)) * np.exp(-t / 0.3)
def clocktick(a=1.0):
    return a * modal(0.05, [(3200, 1, 0.006), (1800, 0.5, 0.01)])
def footstep(a=1.0):
    t = tt(0.18); y = np.sin(phase(80 + 40 * np.exp(-t / 0.015))) * np.exp(-t / 0.05) + 0.4 * bp(R.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.02)
    return a * y / np.abs(y).max()

# beds
place(sfx, bed(F(136), 80, 900, 0.10, 0.25, 3), 0)                       # city hum
S(car_pass(0.2), 20, p=-0.6)
place(sfx, bed(F(200) - F(136), 100, 700, 0.035, 0.2, 5), F(136))        # kitchen room tone
place(sfx, bed(F(414) - F(200), 80, 900, 0.09, 0.25, 4), F(200))        # street
place(sfx, bed(F(374) - F(332), 40, 260, 0.12, 0.3, 8), F(332))         # idling engines
place(sfx, bed(F(459) - F(414), 100, 700, 0.035, 0.2, 6), F(414))       # bedroom
place(sfx, bed(F(527) - F(459), 80, 900, 0.08, 0.25, 9), F(459))        # street
place(sfx, bed(F(568) - F(527), 100, 700, 0.035, 0.2, 10), F(527))      # office
place(sfx, bed(F(671) - F(568), 40, 300, 0.08, 0.15, 11), F(568))       # space hum
place(sfx, bed(DUR - F(671), 100, 700, 0.035, 0.2, 12), F(671))         # office
# 1 the update
S(whoosh(0.25, 500, 3000, 0.45), 0); S(pop(0.8, 700), 2); S(blip(600, 1200, 0.1, 0.5), 4, p=0.1)
for i in range(6): S(tap(0.25), 14 + i * 11, p=0.2)
S(sparkle(0.4), 83, p=0.1); S(blip(880, 1320, 0.14, 0.3), 84)
S(whoosh(0.2, 700, 2600, 0.45), 101); S(pop(0.7, 900), 105)
# 2 text "on my way" -> teleport halfway
S(pop(0.4, 800), 140, p=-0.2); S(pop(0.4, 950), 144, p=0.3)
for k in range(9): S(tap(0.35), 149 + k * 2.3, p=0.3)
S(whoosh(0.22, 900, 4500, 0.5), 166, p=0.3); S(blip(900, 1600, 0.1, 0.4), 168, p=0.3)
S(zap(0.75), 194); S(poofsnd(0.6), 196)
S(whoosh(0.2, 4000, 900, 0.4), 198); S(poofsnd(0.6, 1.2), 201); S(blip(700, 1400, 0.12, 0.45), 213, p=0.2)
# 3 day one: everyone poofs in on time
for k, f in enumerate([282, 291, 300, 308]): S(zap(0.3), f, p=-0.45 + 0.3 * k); S(poofsnd(0.35, 1.0 + 0.1 * k), f + 2, p=-0.45 + 0.3 * k)
S(sparkle(0.5), 312, p=0.0); S(blip(800, 1600, 0.14, 0.4), 313)
# 4 day two: the jam honks, then every car poofs away
for k, f in enumerate([334, 342, 349, 357, 364]): S(honk(0.32, [415, 370, 466, 392, 440][k]), f, p=0.5 * (-1) ** k)
for i in range(14): S(poofsnd(0.4, 0.8 + 0.05 * i), 375 + i * 1.6, p=-0.5 + i / 14)
S(chirp(0.2), 403, p=0.4); S(chirp(0.16), 406, p=0.4)
# 5 loophole
S(blip(500, 300, 0.12, 0.35), 417); S(click(0.4), 431); S(ting(0.3, 2900), 432, p=0.2); S(sparkle(0.18), 434, p=0.2)
S(tap(0.25), 446); S(tap(0.25), 449); S(zap(0.4), 453); S(poofsnd(0.4), 455)
# 6 again x3
S(poofsnd(0.55, 1.1), 459); S(zap(0.4), 460); S(blip(700, 1100, 0.1, 0.35), 465, p=0.2)
for f in (482, 485): S(tap(0.4), f)
S(zap(0.6), 489); S(poofsnd(0.5), 491)
S(poofsnd(0.55, 1.15), 495); S(zap(0.4), 496)
for k in range(8): S(blip(900 + 90 * k, 900 + 90 * k, 0.05, 0.3), 500 + k * 2.9, p=0.25)
S(zap(0.6), 520); S(poofsnd(0.5), 522)
S(poofsnd(0.55, 1.2), 527); S(zap(0.4), 528)
for k in range(14): S(blip(800 + 110 * k, 800 + 110 * k, 0.045, 0.28), 531 + k * 2.6, p=-0.2)
S(freeze(0.5), 557)
# 7 KNOWN ISSUE
S(errbuzz(0.45), 564); S(thunk(0.6, 70), 564); S(whoosh(0.2, 2500, 600, 0.35), 561)
for f in range(582, 668, 15): S(blip(1500, 1500, 0.08, 0.16, sq=True), f, p=0.4)
S(click(0.5), 605, p=0.3); S(slap(0.7), 644, p=-0.3)
# 8 stuck since Tuesday: clock ticks, cobweb shimmer, the boss walks in, sticky note
for f in range(676, 822, 15): S(clocktick(0.35), f, p=0.35)
S(sparkle(0.18), 701, p=-0.3)
for f in (773, 780, 787): S(footstep(0.35), f, p=0.4)
S(paper(0.6) if False else hp(R.standard_normal(ns(0.12)), 1500) * np.exp(-tt(0.12) / 0.03) * 0.6, 798, p=0.1); S(thunk(0.35, 140), 799, p=0.1)
sfx = sfx[:, :N]

write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
