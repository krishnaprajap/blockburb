#!/usr/bin/env python3
"""TOWN Ep30 "I Stole Gary's Face": music + SFX stems (render.ps1 step 3 runs it; mix.py puts both under the voice).
Music = `numbers`, the channel's own "In This Town" song: bright, cheeky, a town where a door decides who you are (script.md says why).
It plays from frame 0 to "They loaded me into the cannon." (f1303), stops for the cannon (a lone drum roll while Doug tugs at the
glued mustache), and comes back on its downbeat with "Boom." (f1493). Hard cut on the church BONG (f1752). Under 60 s (copyright: README).
SFX = the channel library engine/sfx/ (CC0; LICENSES.csv) + small synth bits (razor buzz, lid snap, splash, drum roll).
Cue times = video frames (30 fps); the words are in work/words.json."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav, read_wav
from music import bed, in_key, gated_db

NF = 1768; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(30)   # NF = episode.json "frames"
SFX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine", "sfx")
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def S(x, f, g=1.0, p=0.0):   # an SFX into the sfx stem at video frame f
    if F(f) < DUR: place(sfx, pan(x, p) if np.ndim(x) == 1 else x, F(f), g)
def lib(name):               # a library sound as a mono 1-D array (48 kHz mono, checked here)
    x, sr = read_wav(os.path.join(SFX, name + ".wav")); assert sr == SR, (name, sr)
    x = x.mean(0) if x.shape[0] > 1 else x[0]; return x / (np.abs(x).max() + 1e-9)
def hit(x, f, g=1.0, p=0.0):  # place x so its loudest sample lands exactly on frame f
    pk = int(np.argmax(np.abs(x))); t = F(f) - pk / SR
    if t < 0: x, t = x[-ns(t):], 0.0
    if t < DUR: place(sfx, pan(x, p), t, g)
def cut(x, a, b=None, fin=0.01, fout=0.15):
    y = x[ns(a): ns(b) if b else len(x)].copy(); return fades(y, fin, min(fout, len(y) / SR / 2))
def nz(d): return R.standard_normal(ns(d))

# ---------------------------------------------------------------- music
TRACK = "numbers"
music_bed = bed(DUR, [(0.0, F(1303)), (F(1493), DUR, 16)], TRACK)
mus += music_bed

# ---------------------------------------------------------------- SFX
DING, BUZZ, BOOM, BARK, BELL = lib("cartoon/ding_correct"), lib("cartoon/buzzer_wrong"), lib("meme/deep_boom"), lib("animal/dog_bark"), lib("town/church_bell")
CHEER, CHANT, CLANG, BONK, POP = lib("crowd/kids_cheer"), lib("crowd/chant_big"), lib("impact/metal_clang"), lib("impact/bonk"), lib("cartoon/pop")
SWISH, SWOOSH, HORN, THUD = lib("whoosh/swish_fast"), lib("whoosh/swoosh_transition"), lib("town/car_horn"), lib("impact/thud")
def razor(d=1.0):   # electric razor buzz
    t = tt(d); y = np.sign(np.sin(TAU * 118 * t)) * 0.5 + 0.3 * np.sin(TAU * 236 * t); y = bp(y + 0.2 * nz(d), 300, 3500)
    return fades(y / np.abs(y).max(), 0.03, 0.08)
def snap(a=1.0): t = tt(0.12); return a * (hp(nz(0.12), 2000) * np.exp(-t / 0.015) + 0.6 * np.sin(phase(160 * (1 + np.exp(-t / 0.01)))) * np.exp(-t / 0.05))
def splash(a=1.0): t = tt(0.8); return a * lp(nz(0.8), 2600) * (np.exp(-t / 0.18) + 0.25 * np.exp(-t / 0.5))
def roll(d, a=1.0):  # snare drum roll, swelling
    t = tt(d); y = hp(nz(d), 1500) * (0.6 + 0.4 * np.abs(np.sin(TAU * 7.5 * t))) * (0.35 + 0.65 * t / d); return a * fades(y / np.abs(y).max(), 0.2, 0.03)
def wind(d, a=1.0): t = tt(d); y = bp(nz(d), 300, 1400) * (0.6 + 0.4 * np.sin(TAU * 0.7 * t)); return a * fades(y / np.abs(y).max(), 0.3, 0.3)

# ---------------------------------------------------------------- cues (frame numbers)
hit(DING, 2, 0.75); S(snap(0.35), 6)                                  # frame 0: Gary's door flashes green for Doug, swings open
hit(DING, 88, 0.45, -0.2); hit(DING, 142, 0.45, 0.2)                  # the lady's door, the stranger's door
hit(BUZZ, 253, 0.55)                                                  # the bowl cut: red, locked out
S(HORN[:ns(0.35)], 378, 0.25, -0.3); S(splash(0.4), 400, p=0.3)        # the red car, the pool
S(cut(CHEER, 0, 1.6), 424, 0.35); hit(BOOM, 440, 0.9); S(SWOOSH, 444, 0.4)   # human cannonball
hit(BONK, 506, 0.35)                                                  # always in bandages
S(snap(0.5), 590); S(razor(1.1), 604, 0.22)                           # the suitcase snaps shut, the razor
S(razor(0.9), 724, 0.22); hit(THUD, 764, 0.3); hit(POP, 814, 0.35)     # Doug's head, the curls drop, the glue
hit(DING, 868, 0.7); S(snap(0.3), 870)                                # Gary's door went green
S(HORN[:ns(0.3)], 900, 0.3, -0.2); S(splash(0.45), 921, p=0.2)
hit(BARK, 974, 0.8, 0.2); hit(BARK, 994, 0.9, 0.2)                    # dogs don't check paintings
hit(BUZZ, 1028, 0.3, -0.3); hit(BUZZ, 1110, 0.35, 0.3)                # no door opens for him
S(SWISH, 1126, 0.35)
S(cut(CHANT, 0, F(1303 - 1236)), 1236, 0.55)                          # the town chants "Gary"
hit(CLANG, 1312, 0.4)                                                 # loaded into the cannon (music stops)
S(wind(1.6, 0.18), 1339); S(roll(F(1490 - 1415)), 1415, 0.3)          # the view out of the barrel, the drum roll
hit(BOOM, 1494, 1.0); S(cut(CHEER, 0, 1.2), 1494, 0.4); S(SWOOSH, 1498, 0.45)   # Boom.
S(wind(2.4, 0.22), 1512); hit(DING, 1562, 0.35, -0.2)                 # flying over the town, my door went green
S(SWOOSH, 1716, 0.4); S(wind(1.3, 0.3), 1712)
hit(BELL, 1753, 1.0); hit(CLANG, 1753, 0.6); hit(BONK, 1753, 0.5)      # BONG (hard cut at 1768)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
