#!/usr/bin/env python3
"""Synthesized score + SFX stems for "Earth Update v1.01 — Screen Time". Writes work/music.wav and work/sfx.wav (48 kHz stereo).
Length = the padded voice (voice + 2 s tail, 1170 frames). Levels against the voice are set later by mix.py; only the balance
inside each stem is decided here. Cue times are video frames (30 fps) so they stay locked to the picture."""
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, smooth_noise, ramp, fades, phase, modal, pan, st, place, widen, write_wav

NF = 1170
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
# A  boot / install (f 0-99): pop-up arpeggio, pad, light pulse; resolves on "one" (f 81)
for i, m in enumerate([72, 76, 79, 84]): put(glock(m, 0.45), F(1) + i * 0.06, p=0.2)
put(pad([60, 64, 67, 72], F(99) - F(4), 0.32), F(4))
for i in range(int((F(81) - F(12)) / (BEAT / 2))): put(pluck([60, 64, 67, 72][i % 4] + 12, 0.18 + 0.12 * i / 14, 0.3, 1.2), F(12) + i * BEAT / 2, p=0.2 * (-1) ** i)
put(glock(84, 0.5), F(81)); put(glock(91, 0.4), F(81) + 0.05); put(pluck(48, 0.9, 0.6), F(81))
# B  the feature (f 99-316): groove
groove(F(99), F(316), PROG, drums=0.8, bass=0.9, chords=1.0, glk=0.0)
put(cymbal(0.4), F(99))
# C  phones into lakes (f 316-432): groove + glock tune, fill into the cut
groove(F(316), F(432), ["F", "G", "C", "Am"], drums=1.0, bass=1.0, chords=1.0, glk=0.9, mel=MEL[2:] + MEL[:2], fill_last=True)
# D  the loophole (f 432-563): drums drop, sneaky staccato plucks; idea sparkle; groove back for the fine print
for i in range(int((F(482) - F(432)) / (BEAT / 2))): put(pluck([45, 52, 45, 48][i % 4] + 12, 0.45, 0.16, 0.8), F(432) + i * BEAT / 2, p=0.15 * (-1) ** i); put(tick(0.4), F(432) + i * BEAT / 2, p=0.3)
for i, m in enumerate([79, 84, 88, 91, 96]): put(glock(m, 0.38), F(445) + i * 0.04, p=0.3)
groove(F(482), F(563), ["F", "G", "C", "C"], drums=0.6, bass=0.85, chords=0.9, glk=0.6, arp=True)
# E  night (f 563-694): lullaby glock over a soft pad, then the time-lapse ticks + rising arpeggio
put(pad([57, 60, 64], F(647) - F(563) + 0.4, 0.4), F(563))
for k, (f, m) in enumerate([(566, 76), (588, 72), (606, 74), (626, 69), (640, 72)]): put(glock(m + 12, 0.32, 1.6), F(f), p=0.3 * (-1) ** k)
for i in range(int((F(684) - F(647)) / 0.0667)):
    put(tick(0.35 + 0.4 * i / 17), F(647) + i * 0.0667, p=0.3 * (-1) ** i)
    if i % 2 == 0: put(pluck(60 + [0, 4, 7, 12, 16, 19, 24, 28, 31][(i // 2) % 9], 0.25 + 0.2 * i / 17, 0.25, 1.3), F(647) + i * 0.0667, p=0.2)
put(pad([60, 64, 67], F(694) - F(650), 0.28), F(650))
# F  morning (f 694-803): bright groove with tune
put(glock(84, 0.5), F(694)); put(cymbal(0.5), F(694))
groove(F(694), F(803), PROG, drums=1.0, bass=1.0, chords=1.0, glk=1.0)
# G  KNOWN ISSUE (f 803): dead stop, sting, low drone under the Developer
put(timp(36, 0.8, 1.6), F(800)); put(brass([48, 54, 60, 63], 0.22, 0.75, att=0.005, bright=1.3, rel=0.08), F(800)); put(cymbal(0.3, 1.4), F(800))
put(drone(36, F(921) - F(808), 0.35), F(808))
for f in (834, 867): put(pluck(37, 0.6, 0.8, 0.6), F(f))
# H  last night (f 921-1053): minor ostinato, ticking, low pulse
mo = [57, 60, 64, 60, 57, 60, 65, 60]
for i in range(int((F(1053) - F(921)) / (BEAT / 2))):
    te = F(921) + i * BEAT / 2
    put(pluck(mo[i % 8], 0.32, 0.25, 1.1), te, p=0.2 * (-1) ** i); put(tick(0.35), te, p=0.35)
    if i % 4 == 0: put(kick(0.45), te); put(pluck(33 if (i // 8) % 2 == 0 else 29, 0.8, 0.5, 0.6), te)
put(pad([57, 60, 64], F(1053) - F(921), 0.22), F(921))
# I  "going back to 2014" (f 1053-1093): roll + rising brass, hit on "fourteen"
nroll = int((F(1092) - F(1053)) / 0.0625)
for i in range(nroll): put(snare(0.06 + 0.3 * (i / nroll) ** 1.6), F(1053) + i * 0.0625, p=0.1)
put(brass([57, 60, 64], F(1092) - F(1053), 0.4, att=0.4, bright=0.6, glide=0.06), F(1053))
nroll2 = int((F(1110) - F(1100)) / 0.0625)
for i in range(nroll2): put(snare(0.2 + 0.25 * i / nroll2), F(1100) + i * 0.0625, p=0.1)
put(glock(81, 0.3), F(1093)); put(pluck(45, 0.5, 0.4), F(1093))
put(timp(33, 1.1, 2.0), F(1110)); put(brass([45, 57, 60, 63], 0.3, 1.1, att=0.005, bright=1.4), F(1110)); put(cymbal(0.6, 2.0), F(1110))
# J  tail: sad trombone on the horror face, tiny button at the end
for k, (m, d) in enumerate([(55, 0.3), (54, 0.3), (53, 0.3), (52, 0.62)]):
    put(brass([m], d, 0.85, att=0.03, bright=0.55, vib=0.012 if k == 3 else 0.004), F(1120) + sum(x[1] + 0.04 for x in [(55, 0.3), (54, 0.3), (53, 0.3)][:k]), p=0.05)
put(pluck(36, 0.8, 0.5), F(1160)); put(glock(72, 0.35), F(1160))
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

# beds (quiet; keep them well under the spot effects)
place(sfx, bed(F(316), 80, 900, 0.10, 0.25, 3), 0)                     # city hum
S(car_pass(0.22), 20, p=-0.6); S(car_pass(0.16, 2.6), 150, p=0.6)
place(sfx, bed(F(432) - F(316), 300, 2500, 0.05, 0.6, 4), F(316))      # park air
for k, f in enumerate([322, 331, 352, 390, 401, 418]): S(chirp(0.18), f, p=0.5 * (-1) ** k); S(chirp(0.14), f + 3, p=0.5 * (-1) ** k)
place(sfx, bed(F(803) - F(432), 100, 700, 0.035, 0.2, 5), F(432))     # room tone
place(sfx, bed(F(921) - F(803), 40, 300, 0.08, 0.15, 6), F(803))       # space hum
place(sfx, bed(DUR - F(921), 100, 700, 0.035, 0.2, 7), F(921))        # room tone
# 1 the update
S(whoosh(0.25, 500, 3000, 0.45), 0); S(pop(0.8, 700), 2); S(blip(600, 1200, 0.1, 0.5), 4, p=0.1)
for i in range(6): S(tap(0.25), 14 + i * 11, p=0.2)
S(sparkle(0.7), 81, p=0.1); S(blip(880, 1320, 0.14, 0.45), 82)
S(whoosh(0.2, 700, 2600, 0.45), 96); S(pop(0.7, 900), 100)
# 2 every minute ... from your sleep
for i, f in enumerate([129, 146, 170, 181, 205]): S(blip(700 - 60 * i, 380 - 40 * i, 0.16, 0.55), f, p=0.25); S(pop(0.3, 600), f, p=0.25)
for f in range(134, 222, 14): S(tap(0.3), f, p=-0.1)
# 3 exhausted
S(whoosh(0.3, 300, 1500, 0.3), 225); S(yawn(0.7, 1.1), 283, p=-0.4); S(snore(0.45), 288, p=0.3); S(snore(0.4), 310, p=0.3)
# 4 phones into lakes: throw whooshes + splashes (landing = throw + 1 + 18)
for tf, p in [(350, 0.3), (367, -0.25), (384, 0.0), (396, -0.6), (409, 0.6)]:
    S(whoosh(0.3, 400, 3000, 0.55), tf - 2, p=p); S(splash(0.75 if tf < 400 else 0.45), tf + 19, p=p * 0.7)
# 5 the loophole
S(whoosh(0.25, 300, 2000, 0.3), 430); S(click(0.4), 443); S(ting(0.45, 2900), 444, p=-0.1); S(sparkle(0.28), 446, p=-0.1)
S(pop(0.5, 800), 478); S(whoosh(0.22, 700, 2600, 0.4), 481); S(pop(0.7, 950), 485, p=0.2); S(blip(600, 1200, 0.1, 0.4), 487, p=0.2)
# 6 sleep-scrolling
for f in range(570, 646, 9): S(tap(0.22), f, p=-0.05)
for f in (575, 618): S(snore(0.5, 0.7), f)
for f in (592, 612, 628): S(pop(0.4, 1100), f, p=-0.2)
# 7 eight hours: time-lapse whoosh, battery ding, alarm
S(whoosh(0.9, 200, 4000, 0.35), 648); S(blip(900, 1350, 0.15, 0.5), 652, p=0.3); S(alarm(0.4, 3), 684, p=0.2)
# 8 fully rested / updated
S(whoosh(0.3, 300, 2000, 0.3), 692); S(blip(700, 1400, 0.14, 0.5), 700); S(sparkle(0.4), 702)
for k, f in enumerate([742, 754, 766, 780]): S(pop(0.6, 800 + 120 * k), f, p=0.4 * (-1) ** (k + 1)); S(blip(800 + 150 * k, 1300 + 150 * k, 0.09, 0.35), f + 1, p=0.4 * (-1) ** (k + 1))
# 9 KNOWN ISSUE
S(errbuzz(0.45), 800); S(thunk(0.6, 70), 800); S(whoosh(0.2, 2500, 600, 0.35), 797)
for f in range(818, 915, 15): S(blip(1500, 1500, 0.08, 0.16, sq=True), f, p=0.4)
S(slap(0.7), 862, p=-0.3); S(click(0.6), 892, p=0.3); S(blip(300, 200, 0.2, 0.3, sq=True), 894, p=0.3)
# 10 the feed: swipes + likes, the long scroll, the 2014 like
for a in (954, 974, 994, 1014): S(whoosh(0.18, 1500, 4000, 0.3), a); S(tap(0.4), a - 1)
for k, f in enumerate([947, 966, 988, 1008, 1029, 1066, 1074]): S(pop(0.55, 850 + 40 * k), f); S(blip(900 + 60 * k, 1500 + 60 * k, 0.08, 0.3), f + 1)
S(whoosh(1.0, 800, 5000, 0.45), 1054)
S(pop(0.6, 700), 1093); S(blip(700, 1400, 0.16, 0.35), 1094)
# 11 morning: wake, horror, typing, message
S(whoosh(0.25, 400, 1800, 0.3), 1099); S(blip(500, 900, 0.07, 0.3), 1104); S(whoosh(0.35, 300, 3500, 0.5), 1107); S(thunk(0.6, 110), 1110)
S(pop(0.6, 900), 1119)
for f in range(1122, 1140, 5): S(tap(0.3), f, p=0.2)
S(msg_ding(0.8), 1141, p=0.1)
sfx = sfx[:, :N]

write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
