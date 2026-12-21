#!/usr/bin/env python3
"""TOWN Ep26 "We Make Fries for a Giant": music + SFX stems (render.ps1 step 3 runs it; mix.py puts both under the voice).
Music = `numbers`, the channel's own "In This Town" song (175 s, so it covers all 2:07 without a loop), as Ep24 (FORMAT-LONG.md).
It plays from frame 0 (bar 0), stops for "Steve nodded." (f2625: the brave nod in silence), comes back on "I held up my bag" (bar 38),
stops dead for "Crunch." and the speaker's "Finally. Small fries." (f2852), comes back on "He never said all the fries" (bar 40),
stops for the honk (f3097: the horn alone), comes back on "and the clouds moved" (bar 42) and stops before the last line (f3758: hard cut).
⚠ The song is copyrighted and the video is over 60 s: YouTube blocks a claimed Short over 1 minute worldwide (engine/music/README.md).
USE_SONG = False brings back the original loop made here (an untouched C-major pizzicato bed, never claimed).
SFX = the channel library engine/sfx/ (CC0; LICENSES.csv) + small synth bits (fryer sizzle, peeler zip, knife chop, speaker crackle,
crunch, squish, salt shaker, ka-ching); pitched bits go through in_key(). Cue times = video frames (30 fps); the words are in work/words.json."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav, read_wav

NF = 3822; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(26)   # NF = episode.json "frames"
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
def cut(x, a, b=None, fin=0.01, fout=0.2):   # seconds a..b of a sound, short fade in, fade out
    y = x[ns(a): ns(b) if b else len(x)].copy(); return fades(y, fin, min(fout, len(y) / SR / 2))
def hit(x, f, g=1.0, p=0.0):                 # place x so its loudest sample lands exactly on frame f
    pk = int(np.argmax(np.abs(x))); t = F(f) - pk / SR
    if t < 0: x, t = x[-ns(t):], 0.0
    if t < DUR: place(sfx, pan(x, p), t, g)
def nz(dur): return R.standard_normal(ns(dur))
def norm(y): return y / (np.abs(y).max() + 1e-9)
def madd(y, x, t, g=1.0):   # add mono x into mono y at t seconds
    i = ns(t); m = min(len(x), len(y) - i)
    if m > 0: y[i:i + m] += g * x[:m]

# ---------------------------------------------------------------- music: the owner's song, or the original loop made here
USE_SONG = True; TRACK = "numbers"
BPM = 112; BEAT = 60.0 / BPM; BAR = 4 * BEAT
def hz(n): return 440.0 * 2 ** ((n - 69) / 12.0)
_pl, _bs = {}, {}
def pluck(n):   # a pizzicato / marimba-ish pluck
    if n not in _pl:
        f = hz(n); _pl[n] = norm(fades(modal(0.55, [(f, 1, 0.16), (2 * f, 0.45, 0.07), (3 * f, 0.18, 0.04), (4.02 * f, 0.10, 0.025)]), 0.002, 0.05))
    return _pl[n]
def bass(n):
    if n not in _bs:
        f = hz(n); _bs[n] = norm(fades(modal(0.6, [(f, 1, 0.28), (2 * f, 0.35, 0.12), (3 * f, 0.08, 0.06)]), 0.004, 0.08))
    return _bs[n]
SHK = fades(hp(nz(0.07), 6000) * np.exp(-tt(0.07) / 0.018), 0.001, 0.01); SHK = norm(SHK)
CH = [(48, [60, 64, 67, 72]), (43, [59, 62, 67, 71]), (45, [57, 60, 64, 69]), (41, [57, 60, 65, 69])]   # C  G  Am  F
ARP = [0, 1, 2, 1, 3, 2, 1, 2]                                   # 8th notes over each bar
MEL = [76, None, 74, 72, 74, None, 79, None,  74, None, 71, 74, 79, None, 74, None,
       72, None, 76, 74, 72, None, 69, None,  72, None, 69, 72, 77, None, 76, None]   # a little tune on top, every other pass
def music(a, b, soft=1.0):   # the loop from second a to second b, bar 1 at a (sections restart on the downbeat)
    y = np.zeros((2, N)); t0 = a; k = 0
    while t0 + k * BEAT / 2 < b:
        t = t0 + k * BEAT / 2; bar = (k // 8) % 4; root, ch = CH[bar]; e = k % 8; tune = (k // 32) % 2 == 1
        place(y, pan(pluck(ch[ARP[e]]), -0.3), t, 0.30 * soft)
        if e in (0, 4): place(y, pan(bass(root), 0.0), t, 0.55 * soft)
        if e in (2, 6): place(y, pan(bass(root + 7), 0.0), t, 0.30 * soft)
        if e % 2 == 1: place(y, pan(SHK, 0.35), t, 0.10 * soft)
        if tune and MEL[k % 32] is not None: place(y, pan(pluck(MEL[k % 32] + 12), 0.25), t, 0.22 * soft)
        k += 1
    n0, n1 = ns(a), min(N, ns(b)); env = np.zeros(N); env[n0:n1] = 1.0
    fo = min(ns(0.12), n1 - n0); env[n1 - fo:n1] *= np.linspace(1, 0, fo)
    return y * env
SECTIONS = [(0.0, F(2625)), (F(2765), F(2852)), (F(2981), F(3097)), (F(3124), F(3758))]
if USE_SONG:
    from music import bed, in_key, gated_db, PRE
    music_bed = bed(DUR, [(0.0, F(2625), 0), (F(2765) - PRE, F(2852), 38), (F(2981) - PRE, F(3097), 40), (F(3124) - PRE, F(3758), 42)], TRACK)
    mus = convolve_st(music_bed, make_ir(1.8, 5))[:, :N] * 0.7 + music_bed * 0.5
    mus *= 10 ** ((gated_db(music_bed[:, :ns(16.0)]) + 1.5 - gated_db(mus)) / 20); mus += music_bed
    def K(f0, fr): return in_key(f0, F(fr), music_bed)   # a pitched SFX snapped into the song's key at that frame
else:
    for a, b in SECTIONS: mus += music(a, b)
    mus = convolve_st(mus, make_ir(1.2, 5))[:, :N] * 0.35 + mus
    def K(f0, fr): return f0

# ---------------------------------------------------------------- synth bits
def ding(a=1.0, f0=1046.5): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def squelch(a=1.0, dur=0.32, f0=900):   # a wet tomato squash: a bandpassed noise burst with a falling resonance
    t = tt(dur); y = nz(dur) * np.exp(-t / (dur * 0.35)); out = np.zeros_like(y); seg = len(y) // 8
    for i in range(8):
        fc = f0 * (1 - 0.6 * i / 8); s = slice(i * seg, (i + 1) * seg if i < 7 else len(y)); out[s] = bp(y, fc * 0.6, fc * 1.6)[s]
    thump = modal(dur, [(95, 1, 0.06), (160, 0.5, 0.04)])
    return a * fades(norm(out) * 0.8 + norm(thump) * 0.6, 0.002, 0.06)
def crunch(a=1.0, dur=0.45):            # a crispy bite: dense tiny clicks, highpassed
    n = ns(dur); y = np.zeros(n); idx = R.integers(0, n - 200, 90)
    for i in idx: y[i:i + 120] += R.standard_normal(120) * np.exp(-np.arange(120) / 25) * R.uniform(0.3, 1)
    y = hp(y, 1500) * np.exp(-tt(dur) / (dur * 0.5)); return a * fades(norm(y), 0.001, 0.05)
def plip(a=1.0):                         # one drop: a quick upward blip
    t = tt(0.18); f = 700 + 1500 * (t / 0.18) ** 0.6; y = np.sin(phase(f)) * np.exp(-t / 0.05); return a * fades(y, 0.001, 0.02)
def toot(a=1.0, dur=0.9):                # a cartoon elephant trumpet (no real recording): a buzzy rising-then-falling brass tone
    t = tt(dur); f = 420 + 260 * np.sin(np.pi * t / dur) ** 0.5 * (1 + 0.04 * np.sin(TAU * 9 * t)); ph = phase(f); saw = 2 * ((ph / TAU) % 1) - 1
    return a * fades(bp(saw, 300, 2400) / 0.6, 0.04, 0.25)
def rumble(dur, a=1.0):                  # a big low rumble (steamroller engine / the sky opening)
    y = lp(nz(dur), 140) + 0.4 * lp(nz(dur), 60); return a * fades(norm(y), 0.15, 0.4)
def rustle(a=1.0, dur=0.5): y = bp(nz(dur), 1800, 6500) * np.exp(-tt(dur) / 0.16); return a * fades(norm(y), 0.003, 0.08)
def glug(a=1.0, n=4):                    # pouring: low bubbles
    y = np.zeros(ns(0.16 * n + 0.2))
    for i in range(n): b = modal(0.15, [(220 + 60 * R.random(), 1, 0.03), (440, 0.3, 0.02)], glide=0.4); madd(y, b, i * 0.16)
    return a * fades(norm(y), 0.002, 0.05)
def roll(dur, a=1.0):                    # a snare roll (drumroll before the prize)
    y = np.zeros(ns(dur)); k = 0
    while k * 0.045 < dur - 0.06:
        h = bp(nz(0.06), 1500, 7000) * np.exp(-tt(0.06) / 0.015); madd(y, h, k * 0.045, 0.5 + 0.5 * k * 0.045 / dur); k += 1
    return a * fades(norm(y), 0.01, 0.05)
def squeal(a=1.0, dur=0.45): t = tt(dur); return a * fades(np.sin(TAU * 2300 * t) * (0.5 + 0.5 * np.sin(TAU * 6 * t)), 0.05, 0.12)   # megaphone feedback

WS, SW = lib("whoosh/swish_fast"), lib("whoosh/swoosh_transition")
POP, BOING, SPARK = lib("cartoon/pop"), lib("cartoon/boing"), lib("cartoon/sparkle")
DING, BUZZ, TROMB, SCR = lib("cartoon/ding_correct"), lib("cartoon/buzzer_wrong"), lib("cartoon/sad_trombone"), lib("cartoon/record_scratch")
BOOM, CRICK, RIM = cut(lib("meme/deep_boom"), 0, 1.5, 0.003, 0.6), cut(lib("meme/crickets"), 0, 1.4, 0.01, 0.4), cut(lib("meme/rimshot"), 0, 1.2, 0.003, 0.4)
THUD, BONK, CLANG = lib("impact/thud"), lib("impact/bonk"), lib("impact/metal_clang")

# ---------------------------------------------------------------- synth bits
def ding(a=1.0, f0=1046.5): return a * fades(modal(1.0, [(f0, 1, 0.45), (f0 * 2.0, 0.4, 0.25), (f0 * 1.5, 0.3, 0.3)]), 0.001, 0.08)
def squelch(a=1.0, dur=0.32, f0=900):   # a wet tomato squash: a bandpassed noise burst with a falling resonance
    t = tt(dur); y = nz(dur) * np.exp(-t / (dur * 0.35)); out = np.zeros_like(y); seg = len(y) // 8
    for i in range(8):
        fc = f0 * (1 - 0.6 * i / 8); s = slice(i * seg, (i + 1) * seg if i < 7 else len(y)); out[s] = bp(y, fc * 0.6, fc * 1.6)[s]
    thump = modal(dur, [(95, 1, 0.06), (160, 0.5, 0.04)])
    return a * fades(norm(out) * 0.8 + norm(thump) * 0.6, 0.002, 0.06)
def crunch(a=1.0, dur=0.45):            # a crispy bite: dense tiny clicks, highpassed
    n = ns(dur); y = np.zeros(n); idx = R.integers(0, n - 200, 90)
    for i in idx: y[i:i + 120] += R.standard_normal(120) * np.exp(-np.arange(120) / 25) * R.uniform(0.3, 1)
    y = hp(y, 1500) * np.exp(-tt(dur) / (dur * 0.5)); return a * fades(norm(y), 0.001, 0.05)
def plip(a=1.0):                         # one drop: a quick upward blip
    t = tt(0.18); f = 700 + 1500 * (t / 0.18) ** 0.6; y = np.sin(phase(f)) * np.exp(-t / 0.05); return a * fades(y, 0.001, 0.02)
def toot(a=1.0, dur=0.9):                # a cartoon elephant trumpet (no real recording): a buzzy rising-then-falling brass tone
    t = tt(dur); f = 420 + 260 * np.sin(np.pi * t / dur) ** 0.5 * (1 + 0.04 * np.sin(TAU * 9 * t)); ph = phase(f); saw = 2 * ((ph / TAU) % 1) - 1
    return a * fades(bp(saw, 300, 2400) / 0.6, 0.04, 0.25)
def rumble(dur, a=1.0):                  # a big low rumble (steamroller engine / the sky opening)
    y = lp(nz(dur), 140) + 0.4 * lp(nz(dur), 60); return a * fades(norm(y), 0.15, 0.4)
def rustle(a=1.0, dur=0.5): y = bp(nz(dur), 1800, 6500) * np.exp(-tt(dur) / 0.16); return a * fades(norm(y), 0.003, 0.08)
def glug(a=1.0, n=4):                    # pouring: low bubbles
    y = np.zeros(ns(0.16 * n + 0.2))
    for i in range(n): b = modal(0.15, [(220 + 60 * R.random(), 1, 0.03), (440, 0.3, 0.02)], glide=0.4); madd(y, b, i * 0.16)
    return a * fades(norm(y), 0.002, 0.05)
def roll(dur, a=1.0):                    # a snare roll (drumroll before the prize)
    y = np.zeros(ns(dur)); k = 0
    while k * 0.045 < dur - 0.06:
        h = bp(nz(0.06), 1500, 7000) * np.exp(-tt(0.06) / 0.015); madd(y, h, k * 0.045, 0.5 + 0.5 * k * 0.045 / dur); k += 1
    return a * fades(norm(y), 0.01, 0.05)
def squeal(a=1.0, dur=0.45): t = tt(dur); return a * fades(np.sin(TAU * 2300 * t) * (0.5 + 0.5 * np.sin(TAU * 6 * t)), 0.05, 0.12)   # megaphone feedback


def sizzle(dur, a=1.0):                  # a fryer: hiss + random oil pops
    y = hp(nz(dur), 3000) * 0.35; n = len(y)
    for i in R.integers(0, max(1, n - 300), int(dur * 40)): y[i:i + 240] += R.standard_normal(240) * np.exp(-np.arange(240) / 40) * R.uniform(0.3, 1.2)
    return a * fades(norm(hp(y, 1200)), 0.05, 0.25)
def zip_(a=1.0, dur=0.16):               # a peeler stroke: a rising bandpassed scrape
    t = tt(dur); y = nz(dur) * np.sin(np.pi * t / dur); out = bp(y, 2500, 7000); return a * fades(norm(out), 0.004, 0.03)
def chop(a=1.0):                         # a knife on a board: a dry knock + click
    k = modal(0.12, [(180, 1, 0.025), (420, 0.5, 0.012)]); c = hp(nz(0.02), 4000) * np.exp(-tt(0.02) / 0.004)
    y = norm(k); y[:len(c)] += 0.7 * norm(c); return a * fades(norm(y), 0.001, 0.02)
def crackle(dur, a=1.0):                 # an old speaker: crackle bursts in a narrow band
    y = np.zeros(ns(dur)); n = len(y)
    for i in R.integers(0, max(1, n - 400), int(dur * 60)): y[i:i + 300] += R.standard_normal(300) * np.exp(-np.arange(300) / 60) * R.uniform(0.2, 1)
    y += 0.25 * bp(nz(dur), 700, 2600); return a * fades(norm(bp(y, 500, 3500)), 0.02, 0.1)
def rip(a=1.0, dur=0.6):                 # wallpaper tearing: a long crackly scrape, falling
    t = tt(dur); y = nz(dur) * (0.5 + 0.5 * (R.random(len(t)) > 0.7)); out = np.zeros_like(y); seg = len(y) // 6
    for i in range(6): s = slice(i * seg, (i + 1) * seg if i < 5 else len(y)); out[s] = bp(y, 1500 - 150 * i, 6000 - 600 * i)[s]
    return a * fades(norm(out), 0.01, 0.1)
def shaker(a=1.0, n=4):                  # a salt shaker
    y = np.zeros(ns(0.13 * n + 0.1))
    for i in range(n): madd(y, hp(nz(0.08), 5000) * np.exp(-tt(0.08) / 0.03), i * 0.13)
    return a * fades(norm(y), 0.002, 0.03)
def kaching(a=1.0, fr=0):                # exact change: two quick bells
    y = np.zeros(ns(0.9)); madd(y, ding(1.0, K(2093, fr)), 0.0); madd(y, ding(0.8, K(2637, fr)), 0.09); return a * norm(y)

WS, SW = lib("whoosh/swish_fast"), lib("whoosh/swoosh_transition")
POP, BOING, SPARK = lib("cartoon/pop"), lib("cartoon/boing"), lib("cartoon/sparkle")
DING, BUZZ, TROMB, SCR = lib("cartoon/ding_correct"), lib("cartoon/buzzer_wrong"), lib("cartoon/sad_trombone"), lib("cartoon/record_scratch")
BOOM, CRICK, RIM = cut(lib("meme/deep_boom"), 0, 1.5, 0.003, 0.6), cut(lib("meme/crickets"), 0, 1.4, 0.01, 0.4), cut(lib("meme/rimshot"), 0, 1.2, 0.003, 0.4)
THUD, BONK, CLANG = lib("impact/thud"), lib("impact/bonk"), lib("impact/metal_clang")
HORN = cut(lib("town/car_horn"), 0, 0.9, 0.01, 0.25)
BIGHORN = convolve_st(np.stack([lp(HORN, 900)] * 2), make_ir(2.4, 7))[:, :ns(3.2)]; BIGHORN = BIGHORN / (np.abs(BIGHORN).max() + 1e-9)
BARK = cut(lib("animal/dog_bark"), 0, 0.8, 0.01, 0.2)

# ---------------------------------------------------------------- ambience: birds over the town, footsteps, the night, wind on the deck
S(fades(loop(lib("nature/birds_loop"), F(1714)), 0.01, 1.0), 0, 0.10)
S(fades(loop(lib("nature/birds_loop"), F(2524 - 1798)), 0.5, 1.0), 1798, 0.08)
S(fades(loop(lib("people/footsteps_walk"), F(630 - 548)), 0.05, 0.3), 548, 0.22)
S(fades(loop(lib("people/footsteps_run"), F(2524 - 2302)), 0.05, 0.3), 2302, 0.35)
S(fades(loop(lib("nature/wind_loop"), F(2852 - 2524)), 0.6, 0.8), 2524, 0.2)
S(fades(CRICK, 0.2, 0.4), 1714, 0.25); S(fades(CRICK, 0.2, 0.4), 1756, 0.2)

# ---------------------------------------------------------------- cues
S(WS, 0, 0.7); S(crunch(1.0, 0.5), 0, 0.85); S(sizzle(1.4, 0.5), 0); S(POP, 2, 0.35)        # FRAME 0: a hit at 0.0 s (a crunch + the fryer)
S(sizzle(1.0, 0.35), 32)                                                                     # fries
S(cut(lib("home/page_flip"), 0.6, 1.4, 0.01, 0.2), 84, 0.45)                                 # he ordered in 1726 (the scroll)
for f in (140, 149, 158, 167): S(zip_(0.5), f, 0.6)                                          # my dad's still peeling
S(RIM, 194, 0.35)                                                                            # nobody's ever seen his face
S(POP, 214, 0.4)                                                                             # see that guy?
S(THUD, 252, 0.25)                                                                           # one box
S(cut(lib("magic/rewind"), 0, 1.0, 0.01, 0.3), 277, 0.35)                                    # since 1996
S(RIM, 326, 0.35)                                                                            # he's halfway
S(SW, 350, 0.45)                                                                             # my name is Hex
S(cut(lib("magic/rewind"), 0, 1.0, 0.01, 0.3), 373, 0.4)                                     # in 1726
S(crackle(1.4, 0.55), 414); S(crackle(1.1, 0.4), 466)                                        # a crackly voice / "All the fries."
S(sizzle(1.2, 0.5), 521)                                                                     # our whole town makes fries
hit(SPARK, 611, 0.4); S(POP, 641, 0.4)                                                       # as big as a stadium / full of potatoes
for f in (677, 686, 705, 709, 713, 717): S(zip_(0.55), f, 0.6)                              # Dad peels. He can't stop.
S(zip_(0.6, 0.2), 728, 0.6); S(zip_(0.6, 0.2), 747, 0.6); S(rip(0.8), 764, 0.6)              # apples, oranges, the wallpaper
for f in (791, 798, 805): S(chop(0.8), f, 0.6)                                               # Mom cuts
for f in (836, 840, 844, 848): S(chop(0.7), f, 0.55); S(TROMB, 850, 0.25)                   # my birthday cake into fries
S(sizzle(1.6, 0.8), 865); S(cut(lib("nature/bubbles"), 0, 1.2, 0.02, 0.3), 893, 0.4)          # we fry them in the lake / the lake is oil
S(CRICK, 925, 0.3)                                                                           # nobody swims
hit(SPARK, 975, 0.4); S(CLANG, 1006, 0.45); S(BONK, 1040, 0.3)                               # frozen fries / jail / a freezer
S(cut(lib("cartoon/slide_whistle_up"), 0, 0.9, 0.01, 0.2), 1060, 0.35); S(kaching(0.4, 1084), 1084)   # a curly fry buys a house
S(RIM, 1137, 0.35)                                                                           # he has two
S(BIGHORN, 1168, 0.55); S(WS, 1174, 0.35)                                                    # the mountain honks (birds burst out)
S(WS, 1229, 0.35)                                                                            # it means hurry
S(CRICK, 1270, 0.3)                                                                          # Grandma never works
for f in (1304, 1313, 1324): S(crunch(0.5, 0.3), f)                                          # the crunchy bits
S(ding(0.25, K(1318.5, 1385)), 1385)                                                         # the small ones are the best
S(WS, 1409, 0.4); S(TROMB, 1478, 0.3)                                                        # and me? / too small
for f in (1499, 1510, 1521): S(fades(bp(nz(0.22), 1200, 5000), 0.03, 0.1) * 0.5, f, 0.6)    # I sweep up the tiny bits
S(rustle(0.7), 1566)                                                                         # in a bag
S(ding(0.3, K(1568, 1600)), 1600); S(POP, 1652, 0.4); S(squelch(0.6, 0.3, 900), 1671, 0.5)  # Steve / a pea / he's flat
S(RIM, 1695, 0.3)                                                                            # long story
S(ding(0.15, K(1318.5, 1768)), 1768); S(ding(0.12, K(1046.5, 1784)), 1784)                    # "Nobody's making you ketchup, Steve."
S(TROMB, 1830, 0.3); hit(SPARK, 1856, 0.35)                                                  # the hall ran out / one potato left
S(squeal(0.18), 1928); S(BOOM, 1956, 0.55)                                                   # the mayor: "That's it. All the fries."
for f in (2035, 2041, 2047): S(zip_(0.5), f, 0.55)                                           # Dad peeled
for f in (2059, 2064, 2069): S(chop(0.7), f, 0.5)                                            # Mom cut
S(cut(lib("nature/bubbles"), 0, 1.2, 0.02, 0.3), 2080, 0.4); S(sizzle(1.0, 0.4), 2084)      # the lake bubbled
S(SW, 2109, 0.45); S(SW, 2160, 0.4)                                                          # three days / like a river
S(SCR, 2238, 0.4)                                                                            # one fry short
S(WS, 2266, 0.35, -0.4); S(WS, 2274, 0.35, 0.4); S(BOOM, 2287, 0.55)                         # everybody looked at my bag
S(WS, 2302, 0.4)                                                                             # I ran.
S(cut(lib("crowd/chant_big"), 0, 3.0, 0.1, 0.8), 2326, 0.25)                                 # the whole town ran after me
S(zip_(0.6), 2382, 0.6); S(shaker(0.6), 2412, 0.5)                                           # Dad's peeler / the mayor's salt
for f in (2440, 2450, 2460, 2470): S(CLANG, f, 0.18)                                         # Lopez hops in his freezer
S(SW, 2500, 0.4)                                                                             # to the top of the mountain
S(BOOM, 2530, 0.7); S(rumble(F(2572 - 2526), 0.5), 2526)                                     # a hand came out of the clouds
S(ding(0.2, K(1568, 2650)), 2650)                                                            # Steve nodded (the music is out)
S(squelch(0.7, 0.4, 800), 2676, 0.6); S(plip(0.6), 2692)                                     # he squeezed / just a little
S(DING, 2745, 0.3)                                                                           # without ketchup
S(rustle(0.6), 2782); S(WS, 2838, 0.5)                                                       # my bag / the hand took it
S(crunch(1.0, 0.7), 2852); S(BONK, 2853, 0.3)                                                # CRUNCH. (the music is out)
S(crackle(1.5, 0.45), 2884); S(ding(0.5, K(1318.5, 2936)), 2936); S(ding(0.4, K(1046.5, 2942)), 2942)   # the mountain spoke, clear: a chime
S(CRICK, 2964, 0.35)                                                                         # "Finally. Small fries."
S(DING, 3040, 0.4)                                                                           # he said "small fries" (the S lights up)
S(crackle(1.0, 0.5), 3062); S(POP, 3070, 0.25)                                               # the speaker's just old (a spark)
S(BIGHORN, 3104, 1.0); S(BOOM, 3106, 0.6); S(WS, 3108, 0.4)                                  # THEN THE MOUNTAIN HONKED (music out)
S(SW, 3126, 0.55); S(rumble(F(3156 - 3124), 0.5), 3124)                                      # the clouds moved
S(crunch(0.35, 0.3), 3160); S(crunch(0.35, 0.3), 3172)                                       # the giant chewing
S(SCR, 3184, 0.4); S(BOOM, 3192, 0.6)                                                        # it was a car
S(kaching(0.35, 3240), 3240)                                                                 # we're a drive-thru
S(HORN, 3300, 0.18, 0.5); S(HORN, 3318, 0.14, -0.4)                                          # a line of cars
S(cut(lib("magic/rewind"), 0, 1.0, 0.01, 0.3), 3351, 0.4)                                    # the very first shot
S(CLANG, 3436, 0.8); S(BOOM, 3437, 0.6); S(THUD, 3437, 0.5)                                  # one coin (CLANG)
S(kaching(0.5, 3464), 3464)                                                                  # exact change
S(BARK, 3561, 0.55); S(BARK, 3592, 0.6)                                                      # his dog / the dog's huge
S(ding(0.3, K(1318.5, 3671)), 3671)                                                          # the small ones are the best
S(squelch(0.45, 0.3, 700), 3713, 0.4); S(CRICK, 3748, 0.3)                                   # smaller now / not talking to me
hit(cut(lib("home/coffee_slurp"), 1.0, 2.3, 0.03, 0.2), 3800, 0.5)                           # a milkshake (hard cut)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
