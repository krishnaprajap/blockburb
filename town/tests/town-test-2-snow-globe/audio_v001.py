#!/usr/bin/env python3
"""TOWN-TEST 2 "We Live Inside a Snow Globe": music + SFX stems (render.ps1 step 3 runs it; mix.py: a music short ("format": "music")
plays the music at the voice's own level, SFX 6 dB under it).
Music = TEST 1's track (jingle_bells_funk.mp3, the owner: "use same song", 12 Dec 2026; 129.0 BPM, G minor / B-flat major measured).
Under 60 s (17.27 s). Silent under the first sentence (only the globe's own music box plays, in the SFX stem), then the drop lands on
frame 57 (the track's first kick, 6.044 s) and plays 8 bars without a stop; bar 9's downbeat = the last hit (frame 503.5, he shakes
it AGAIN), its tail dies inside one beat, hard cut. -14 dB 2 kHz pockets under lines 2-3 and "AGAIN!" (TEST 1's: the speech band
only, the kick and the bass stay at full level).
SFX (all on the picture): frame 0 = the globe's music box (Jingle Bells, B-flat, tinkly) + a glass knock and a low boom as the claws
close (the hook hit) + the glass creaking under them; f42 the lift whoosh; the music box warbles as he lifts it; bar 2 = four bonks
(a reindeer hits the glass on every beat); bar 3 = a present plops down a chimney, the girl's catch, Dad's BWOMP into the chimney;
bar 4 = the slide + the squish against the glass; bar 5 = the snow poof + Santa's pop; the last hit = the glass rattles."""
import os, sys, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, write_wav
from music import pocket, in_key
NF = 518; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(31)   # NF = episode.json "frames"
BEAT_S = 60.0 / 129.0; BEAT = 1800 / 129; DROP = 57
BAR = lambda i: int(np.ceil(DROP + 4 * i * BEAT))
DROP_V, DROP_T = DROP / 30.0, 6.044       # video time of the drop (frame 57, right after "globe.") <- the track's first kick
HIT_T = 20.928                             # bar 9's downbeat in the track: the last hit (video 16.784 s = frame 503.5)
POCKETS = [(1.96, 4.92)]   # lines 2-3 "Every Christmas Eve ... goes flying." 2.02-4.86 s (work/words.json; "AGAIN!" cut by the owner, 12 Dec 2026)

# ---------------------------------------------------------------- music: the owner's track, cut to the drop + 8 bars + the hit
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, "jingle_bells_funk.mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                     capture_output=True, check=True).stdout
trk = np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64)
off = DROP_T - DROP_V                       # track time = video time + off
a = int(round((DROP_V - 0.002) * SR)); p = int(round((DROP_T - 0.002) * SR))
seg = trk[:, p:p + (N - a)].copy()
k = int(0.002 * SR); seg[:, :k] *= np.sin(0.5 * np.pi * (np.arange(k) + 0.5) / k) ** 2           # 2 ms fade-in: the kick stays sharp
th = HIT_T - DROP_T + 0.10                  # after the hit's attack: the tail dies inside one beat (exp, then a 40 ms raised-cosine out)
t = np.arange(seg.shape[1]) / SR; env = np.where(t < th, 1.0, np.exp(-(t - th) / 0.11))
e1 = th + 0.34; m = (t > e1); env[m] *= np.clip(1 - (t[m] - e1) / 0.04, 0, 1)
seg *= env
mus = np.zeros((2, N)); mus[:, a:a + seg.shape[1]] = seg[:, :N - a]
w = np.zeros(N); r = ns(0.06)
for s0, s1 in POCKETS:
    i0, i1 = ns(s0), ns(s1); w[i0:i1] = 1.0
    w[i0 - r:i0] = np.maximum(w[i0 - r:i0], np.sin(0.5 * np.pi * np.arange(r) / r) ** 2); w[i1:i1 + r] = np.maximum(w[i1:i1 + r], np.cos(0.5 * np.pi * np.arange(r) / r) ** 2)
mus = mus * (1 - w) + pocket(mus, -14.0) * w

# ---------------------------------------------------------------- SFX
sfx = np.zeros((2, N))
def S(x, f, g=1.0, pn=0.0):
    if F(f) < DUR: place(sfx, pan(x, pn) if np.ndim(x) == 1 else x, F(f), g)
def tine(f0, dur=1.1, a=1.0, bend=0.0):   # one music-box tine: a bright pluck, inharmonic partials, a tiny click; bend = semitones of droop
    t = tt(dur); f = f0 * 2 ** (bend * np.clip(t / 0.5, 0, 1) / 12)
    y = np.sin(phase(f)) * np.exp(-t / 0.55) + 0.28 * np.sin(phase(3.01 * f)) * np.exp(-t / 0.18) + 0.08 * np.sin(phase(5.43 * f)) * np.exp(-t / 0.06)
    y += 0.05 * hp(R.standard_normal(len(t)), 6000) * np.exp(-t / 0.004)
    return a * fades(y / np.abs(y).max(), 0.0008, 0.08)
def boom(a=1.0):   # deep sub hit with a soft noise body
    t = tt(1.1); y = np.sin(phase(42 * (1 + 1.2 * np.exp(-t / 0.03)))) * np.exp(-t / 0.35) + 0.25 * lp(R.standard_normal(len(t)), 300) * np.exp(-t / 0.12)
    return a * fades(y / np.abs(y).max(), 0.001, 0.1)
def knock(a=1.0, f0=1900):   # a claw / an antler on thick glass: a hard tick + a short glassy ring
    t = tt(0.5); y = bp(R.standard_normal(len(t)), 2000, 7000) * np.exp(-t / 0.004) + 0.6 * modal(0.5, [(f0, 1, 0.16), (f0 * 2.32, 0.5, 0.09), (f0 * 3.9, 0.25, 0.05)])
    return a * fades(y / np.abs(y).max(), 0.0005, 0.05)
def creak(a=1.0, dur=0.9):   # glass straining under the fingers: a slow, high, rough squeal
    t = tt(dur); f = 700 + 260 * np.sin(np.pi * 1.2 * t / dur) ** 2; y = bp(np.sign(np.sin(phase(f))) * (0.6 + 0.4 * np.sin(2 * np.pi * 31 * t)), 600, 4200)
    return a * fades(y * np.sin(np.pi * t / dur) / (np.abs(y).max() + 1e-9), 0.03, 0.12)
def whoosh(dur=0.45, lo=250, hi=2200, a=1.0):
    n = ns(dur); x = R.standard_normal(n); env = np.sin(np.pi * np.arange(n) / n) ** 2; f = np.linspace(lo, hi, n)
    y = np.zeros(n); B = 2048
    for i in range(0, n, B): y[i:i + B] = bp(x[i:i + B], max(80, f[i] * 0.7), f[i] * 1.4)
    return a * fades(y * env / (np.abs(y).max() + 1e-9), 0.01, 0.05)
def bonk(a=1.0, f0=1046.5):   # cartoon bonk: a woody thunk + a bright ding
    t = tt(0.6); y = np.sin(phase(170 * (1 + 0.9 * np.exp(-t / 0.015)))) * np.exp(-t / 0.07) + 0.5 * modal(0.6, [(f0, 1, 0.3), (f0 * 2, 0.35, 0.18), (f0 * 3, 0.15, 0.1)])
    return a * fades(y / np.abs(y).max(), 0.0005, 0.05)
def boing(a=1.0, f0=220, dur=0.5):   # a spring: a wobbling sine sweeping up
    t = tt(dur); f = f0 * (1 + 0.6 * t / dur) * (1 + 0.08 * np.sin(2 * np.pi * 22 * t))
    return a * fades(np.sin(phase(f)) * np.exp(-t / (dur * 0.45)), 0.002, 0.05)
def plop(a=1.0):   # a present dropping into a soot chimney: a hollow drop + a soft thud
    t = tt(0.4); y = np.sin(phase(600 * (1 + 1.5 * np.exp(-t / 0.012)))) * np.exp(-t / 0.04) + 0.6 * lp(R.standard_normal(len(t)), 500) * np.exp(-t / 0.05)
    return a * fades(y / np.abs(y).max(), 0.0005, 0.05)
def bwomp(a=1.0):   # Dad stuck in the chimney: a low hollow thud with a pitch drop
    t = tt(0.7); y = np.sin(phase(150 * (0.55 + 0.45 * np.exp(-t / 0.12)))) * np.exp(-t / 0.22) + 0.3 * lp(R.standard_normal(len(t)), 260) * np.exp(-t / 0.1)
    return a * fades(y / np.abs(y).max(), 0.001, 0.08)
def squeak(a=1.0, dur=0.35):   # faces squished against glass: a rubbery rising squeak
    t = tt(dur); f = 900 + 700 * (t / dur) ** 1.5
    return a * fades(bp(np.sign(np.sin(phase(f))), 700, 3500) * np.sin(np.pi * t / dur), 0.01, 0.05)
def poof(a=1.0):   # into the snowbank: a soft white-noise puff
    t = tt(0.45); y = lp(R.standard_normal(len(t)), 1400) * np.exp(-t / 0.09)
    return a * fades(y / np.abs(y).max(), 0.004, 0.08)
def rattle(a=1.0, dur=0.6):   # the whole globe rattles on the last hit: many glassy knocks
    y = np.zeros(ns(dur + 0.5))
    for j in range(14):
        s = ns(dur * R.random() ** 1.4); b = knock(R.uniform(0.3, 1.0), R.uniform(1500, 2600)); n = min(len(b), len(y) - s); y[s:s + n] += b[:n]
    return a * fades(y / np.abs(y).max(), 0.001, 0.1)

# the globe's music box, frame 0 -> the drop: "Jingle bells, jingle bells" in the track's key (B-flat major: the tune starts on D),
# a low B-flat under each "jingle"; the last note droops as he lifts the globe (f42)
D6, BB4 = 1174.66, 466.16
for k, tq in enumerate([0, 0.5, 1, 2, 2.5, 3]):   # beats of the track: eighth, eighth, quarter (x2) = 1.86 s, then the drop
    ts = tq * BEAT_S
    place(sfx, pan(tine(D6, 1.2, 0.9 if k % 3 == 0 else 0.7, bend=-0.6 if k == 5 else 0.0), 0.1), ts, 1.0)
    if k in (0, 3): place(sfx, pan(tine(BB4, 1.4, 0.45), -0.1), ts, 1.0)
S(boom(0.75), 0); S(knock(0.8, 1900), 0, pn=0.25); S(knock(0.55, 2100), 5, pn=-0.3)   # frame 0: the claws close on the glass (the hook hit)
S(creak(0.35, 1.0), 8, pn=0.2)                                                          # the glass strains under the fingers
S(whoosh(0.5, 200, 1800, 0.6), 42)                                                      # the lift (cut outside)
for i in range(4):                                                                      # bar 2: a reindeer bonks the glass on every beat
    f = BAR(1) + i * BEAT; S(bonk(0.8, in_key(1046.5 * (1.12 ** (i % 2)), F(f), mus)), f, pn=[-0.3, 0.2, -0.1, 0.3][i])
S(plop(0.7), BAR(2) + 2, pn=-0.3)                                                       # bar 3 beat 1: the present down the chimney
S(boing(0.45, in_key(330, F(BAR(2) + BEAT), mus), 0.35), int(BAR(2) + BEAT), pn=-0.2)    # beat 2: the girl's catch
S(bwomp(0.9), 197)                                                                      # beat 3: Dad, head-first into the chimney
S(whoosh(0.6, 300, 2600, 0.55), BAR(3), pn=0.2)                                         # bar 4: everyone slides to the front glass
S(squeak(0.5), int(BAR(3) + 2 * BEAT) - 1)                                              # ... and squishes against it
S(whoosh(0.4, 2400, 400, 0.45), BAR(4), pn=-0.3)                                        # bar 5: the slide back
S(poof(0.8), int(BAR(4) + BEAT), pn=-0.3)                                               # into the snowbank
S(boing(0.5, in_key(262, F(BAR(4) + 2 * BEAT), mus), 0.45), int(BAR(4) + 2 * BEAT), pn=-0.2)   # Santa pops out
S(rattle(0.8), 503)                                                                     # the last hit: he shakes it AGAIN

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s; music from", round(DROP_V, 3), "s (track", DROP_T, "s), last hit at", round(HIT_T - off, 3), "s")
