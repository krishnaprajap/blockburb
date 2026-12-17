#!/usr/bin/env python3
"""TOWN Ep23 "Fire Only Burns You If You Panic": music + SFX stems (render.ps1 step 3 runs it; mix.py puts both under the voice).
Music = comfort_chain (soft, warm "everything is fine" lo-fi: the song IS the joke). It plays from frame 0 (bar 8, the main
section), STOPS dead on "Then the baby cried" (f1184) and comes back softly (bar 32, the dip) on "And the fire went out." (f1418).
SFX = the channel library engine/sfx/ (CC0; LICENSES.csv) + a few synth bits from the template. Cue times = video frames (30 fps).
The fire crackle runs under every burning shot, sized by the same heat curve as story.js, and dies into the extinguish hiss at f1424."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav, read_wav
from music import bed, in_key, gated_db, PRE

NF = 1734; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(23)   # NF = episode.json "frames"
SFX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine", "sfx")
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)
def lib(name):               # a library sound as a mono 1-D array (all files are 48 kHz mono, checked here)
    x, sr = read_wav(os.path.join(SFX, name + ".wav")); assert sr == SR, (name, sr)
    x = x.mean(0) if x.shape[0] > 1 else x[0]; return x / (np.abs(x).max() + 1e-9)
def loop(x, dur, xf=0.05):   # tile a loop to dur seconds with short crossfades (no clicks at the seams)
    n, k = ns(dur), ns(xf); y = np.zeros(n); pos = 0; r = np.linspace(0, 1, k)
    while pos < n:
        seg = x.copy(); seg[:k] *= r; seg[-k:] *= r[::-1]; m = min(len(seg), n - pos); y[pos:pos + m] += seg[:m]; pos += len(x) - k
    return y

# ---------------------------------------------------------------- music
TRACK = "comfort_chain"
STOP, BACK = 1184 / 30.0, 1418 / 30.0
music_bed = bed(DUR, [(0.0, STOP, 8), (BACK - PRE, DUR, 32)], TRACK)
mus += music_bed
if np.abs(mus).max() > 0:
    mus = convolve_st(mus, make_ir(1.8, 5))[:, :N] * 0.7 + mus * 0.5
    mus *= 10 ** ((gated_db(music_bed[:, :ns(min(DUR, 16.0))]) + 1.5 - gated_db(mus)) / 20)
mus += music_bed

# ---------------------------------------------------------------- synth bits (template)
def ding(a=1.0, f0=1320): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def chime(a=1.0, f0=880): return a * fades(modal(0.9, [(f0, 1, 0.4), (f0 * 2.0, 0.4, 0.2), (f0 * 3.0, 0.2, 0.1)]), 0.001, 0.08)
def tick(a=1.0, f0=3200): return a * modal(0.06, [(f0, 1, 0.01), (f0 * 1.6, 0.4, 0.006)])
def clank(a=1.0): return a * fades(modal(0.6, [(1250, 1, 0.12), (2870, 0.6, 0.08), (4400, 0.3, 0.05)]), 0.001, 0.05)
def breath(dur=1.6, a=1.0): t = tt(dur); y = lp(R.standard_normal(len(t)), 700); return a * y * np.sin(np.pi * t / dur) ** 2 / (np.abs(y).max() + 1e-9)
def sizzle(dur, a=1.0): n = ns(dur); y = hp(R.standard_normal(n), 3500) * (0.6 + 0.4 * (R.random(n) > 0.97)); return a * fades(y / np.abs(y).max(), 0.05, 0.15)
def scream(a=1.0, dur=0.9):   # a cartoon panic yell: a rising-then-falling buzzy vowel (no real voice)
    t = tt(dur); f = 330 + 260 * np.sin(np.pi * t / dur); ph = phase(f * (1 + 0.03 * np.sin(TAU * 7 * t))); saw = 2 * ((ph / TAU) % 1) - 1
    return a * fades(bp(saw, 500, 2600) / 0.6, 0.03, 0.2)

# ---------------------------------------------------------------- the fire bed: crackle under every burning shot, sized by heat
def heat(f):   # the same curve as story.js (kitchen + hospital); the street + hospital outside burn at 1
    k = lambda a, b: min(1, max(0, (f - a) / (b - a))); sm = lambda x: x * x * (3 - 2 * x)
    if f >= 1433: return 0.0
    if f >= 1424: return 2.3 * (1 - sm(k(1424, 1433)))
    if f >= 1289: return 1.5 + 0.8 * sm(k(1289, 1330))
    if f >= 1183: return 0.85 + 0.65 * sm(k(1210, 1250))
    if f >= 1033: return 0.85
    if f >= 951: return 0.95 + (0.38 - 0.95) * sm(k(992, 1012))
    if f >= 906: return 0.95
    if f >= 766: return 1.0
    if f >= 666: return 1.0 + 1.1 * sm(k(670, 760))
    return 1.0
INSERT = [(122, 142), (361, 421), (601, 666), (801, 834)]   # calendar, photos, mug + kettle close-ups: the fire is quieter there
env = np.zeros(NF)
for f in range(NF):
    h = heat(f); q = 0.55 if any(a <= f < b for a, b in INSERT) else 1.0
    env[f] = 0.16 * min(h, 2.3) * q
envS = np.interp(np.arange(N) / SR * 30.0, np.arange(NF), env)
cr = lib("fire/crackle_loop"); crack = loop(cr, DUR) * envS
cr2 = loop(np.roll(cr, ns(4.1)), DUR) * envS   # a second, offset copy: a wide stereo fire
sfx += np.stack([crack * 0.9 + cr2 * 0.35, cr2 * 0.9 + crack * 0.35])

# ---------------------------------------------------------------- cues (frame numbers; the words are in work/words.json)
# The library files are real CC0 recordings (the owner's PC session, 17 Dec 2026): several BUILD to their peak (the big whoosh peaks at 0.76 s,
# the hiss at 1.61 s, the slurp at 1.58 s). cut() crops each one around its hit and caps its length, and hit() places it so the PEAK lands on the cue frame.
def cut(x, a, b=None, fin=0.01, fout=0.2):   # seconds a..b of a sound, short fade in, fade out
    y = x[ns(a): ns(b) if b else len(x)].copy(); return fades(y, fin, min(fout, len(y) / SR / 2))
def hit(x, f, g=1.0, p=0.0):                 # place x so its loudest sample lands exactly on frame f
    pk = int(np.argmax(np.abs(x))); t = F(f) - pk / SR
    if t < 0: x, t = x[-ns(t):], 0.0
    if t < DUR: place(sfx, pan(x, p), t, g)
WB, WS, HISS = lib("fire/whoosh_big"), lib("fire/whoosh_small"), lib("fire/extinguish_hiss")
WBH = cut(WB, 0.55, 1.95, 0.02, 0.5)               # the big whoosh from just before its peak (peak 0.21 s in), 1.4 s
SLURP = cut(lib("home/coffee_slurp"), 1.0, 2.3, 0.03, 0.2)
BOOM, CRICK, RIM = cut(lib("meme/deep_boom"), 0, 1.5, 0.003, 0.6), cut(lib("meme/crickets"), 0, 1.4, 0.01, 0.4), cut(lib("meme/rimshot"), 0, 1.2, 0.003, 0.4)
FLIP = cut(lib("home/page_flip"), 0.6, 1.4, 0.01, 0.2)
S(WS, 0, 0.7); S(WBH, 0, 0.8); S(sizzle(0.5, 0.25), 0); S(SLURP, 10, 0.55)                  # FRAME 0: a hit at 0.0 s, the kitchen WHOOSHes up (peak 0.21 s), Dad sips
S(SLURP, 84, 0.5)                                                                           # "My dad hasn't panicked": another sip
hit(FLIP, 126, 0.6); S(ding(0.3, in_key(1320, F(152), music_bed)), 152)                    # On Friday / Mom has the baby
S(WS, 169, 0.6); S(lib("meme/cartoon_scream"), 172, 0.55, -0.2); S(lib("cartoon/slide_whistle_up"), 178, 0.3)   # every dad panics: hair on fire
S(lib("whoosh/swish_fast"), 209, 0.6)                                                       # "See that guy?"
S(WS, 231, 0.5); hit(FLIP, 266, 0.45)                                                       # Doyle on fire, turning a page
POP = cut(lib("cartoon/pop"), 0.55, 1.05, 0.005, 0.15); hit(POP, 336, 0.5); hit(POP, 344, 0.4, 0.3)   # marshmallows
S(cut(lib("magic/rewind"), 0, 1.2, 0.01, 0.4), 361, 0.4)                                    # 1979
S(BOOM, 446, 0.85)                                                                          # "no eyebrows"
S(WS, 472, 0.4)                                                                             # so nobody panics
S(RIM, 538, 0.35)                                                                           # "This is fine."
for f in (573, 578, 584, 590): S(tick(0.45, 2600), f)                                       # forty times a day: the tally
S(sizzle(0.6, 0.3), 604); S(SLURP, 612, 0.55)                                               # always hot (the flame in his palm)
S(clank(0.35), 640)                                                                         # the kettle, never used
hit(WBH, 686, 0.6); S(WS, 716, 0.6); hit(WBH, 732, 0.8)                                     # Mondays / tax day / report-card day
S(chime(0.3, in_key(880, F(806), music_bed)), 806)                                          # "on fire since he was nine"
tk = lib("home/clock_tick"); S(cut(tk, 0, 2.3, 0.005, 0.8), 834, 0.35)                     # four days
S(breath(1.4, 0.5), 908); S(breath(1.4, 0.45), 932)                                         # Monday: breathing
hit(FLIP, 968, 0.6); hit(cut(HISS, 1.2, 2.0, 0.05, 0.3), 1004, 0.35)                        # Tuesday: the bills hidden, the fire shrinks
S(cut(lib("town/siren"), 1.2, 2.6, 0.08, 0.6), 1033, 0.25)                                  # Friday, the hospital
mb = lib("hospital/monitor_beep"); S(loop(mb, F(1184 - 1064)), 1064, 0.22)                 # the monitor, until the baby cries
hit(lib("people/baby_cry"), 1204, 0.7)                                                     # THEN THE BABY CRIED (the music stops; the cry peaks on "cried")
hit(WBH, 1224, 0.95)                                                                        # Dad's sleeve went up
S(CRICK, 1250, 0.45)                                                                        # the nurses stopped saying it
hb = lib("spooky/heartbeat"); S(loop(hb, F(1358 - 1290)), 1290, 0.5); hit(WBH, 1334, 0.9)  # Dad panicked
S(lib("whoosh/swish_fast"), 1366, 0.5)                                                      # I took my sister
hit(cut(HISS, 1.25, 2.2, 0.05, 0.35), 1426, 0.95); S(lib("cartoon/sparkle"), 1430, 0.5)    # AND THE FIRE WENT OUT (the hiss peaks as the flames vanish)
hit(cut(lib("people/baby_coo"), 0.6, 1.6, 0.02, 0.3), 1450, 0.3)                            # she coos
S(chime(0.3, in_key(1320, F(1477), music_bed)), 1477)                                       # "Out."
S(SLURP, 1692, 0.6)                                                                         # his coffee's cold

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
