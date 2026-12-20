#!/usr/bin/env python3
"""TOWN Ep25 "We Clean Graveyards With Toothbrushes": music + SFX stems (render.ps1 step 3 runs it; mix.py puts both under the voice).
Music = `numbers`, the channel's own "In This Town" song (C# major, 93.83 BPM, one steady warm groove for 175 s, so it covers all 2:09 without a loop).
It plays from frame 0 (bar 0), stops dead for "Gary held on." (f2577: two seconds of silence + one tiny bristle creak), comes back on
"But moss was still stuck in the letters" (bar 34), stops for "Mrs. Bristle was Grandma." (f3012: a single cookie crunch), comes back on "She's 340."
(bar 40) and stops before the last line "She says Grandpa took his pizza recipe to the grave." (f3786: the deadpan lands in silence, hard cut).
The song is copyrighted and the video is over 60 s: upload Private first and read the copyright Checks (post.md); USE_SONG = False brings back
the original loop made here (an untouched C-major pizzicato bed, never claimed).
SFX = the channel library engine/sfx/ (CC0; LICENSES.csv) + small synth bits (scrub, bzzzz, washer, plink, creak, grind, crunch); pitched bits go
through in_key() so they sit in the song's key. Cue times = video frames (30 fps); the words are in work/words.json."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav, read_wav

NF = 3870; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(25)   # NF = episode.json "frames"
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
NO_MUSIC = os.environ.get("EP25_MUSIC") == "none"   # render with NO background music at all (voice + sound effects only)
USE_SONG = not NO_MUSIC; TRACK = "numbers"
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
SECTIONS = [(0.0, F(2577)), (F(2610), F(3012)), (F(3046), F(3786))]
if USE_SONG:
    from music import bed, in_key, gated_db, PRE
    music_bed = bed(DUR, [(0.0, F(2577), 0), (F(2613) - PRE, F(3012), 34), (F(3046) - PRE, F(3786), 40)], TRACK)
    mus = convolve_st(music_bed, make_ir(1.8, 5))[:, :N] * 0.7 + music_bed * 0.5
    mus *= 10 ** ((gated_db(music_bed[:, :ns(16.0)]) + 1.5 - gated_db(mus)) / 20); mus += music_bed
    def K(f0, fr): return in_key(f0, F(fr), music_bed)   # a pitched SFX snapped into the song's key at that frame
else:
    if not NO_MUSIC:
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

def scrub(a=1.0, dur=1.0, rate=3.6):     # a toothbrush scrubbing stone: bristles rasping back and forth
    t = tt(dur); y = bp(nz(dur), 2200, 9500); env = 0.3 + 0.7 * np.abs(np.sin(TAU * rate * t)) ** 1.4; env *= 1 + 0.15 * R.standard_normal(len(t))
    return a * fades(norm(y * np.clip(env, 0, None)), 0.01, 0.08)
def buzz(a=1.0, dur=1.0):                # Dad's electric toothbrush, no electricity: "bzzzz"
    t = tt(dur); f = 175 * (1 + 0.025 * np.sin(TAU * 6.5 * t)); ph = phase(f); saw = 2 * ((ph / TAU) % 1) - 1
    y = bp(saw + 0.4 * np.sign(np.sin(2 * ph)), 140, 2600) * (0.8 + 0.2 * np.sin(TAU * 31 * t)); return a * fades(norm(y), 0.03, 0.12)
def washer(a=1.0, dur=1.0):              # Mr. Lopez's power washer: a hard hissing jet
    y = hp(nz(dur), 1800) * 0.8 + lp(nz(dur), 300) * 0.5; return a * fades(norm(y), 0.03, 0.2)
def plink(f0=2093.0, a=1.0):             # a bristle pinging out of the head
    return a * fades(modal(0.45, [(f0, 1, 0.10), (f0 * 2.76, 0.30, 0.04), (f0 * 5.4, 0.10, 0.02)]), 0.001, 0.06)
def creak(a=1.0, dur=0.4):               # one tiny bristle creak
    t = tt(dur); f = 330 + 190 * (t / dur) ** 0.7 + 12 * np.sin(TAU * 31 * t); y = np.sin(phase(f)) * (0.6 + 0.4 * np.sin(TAU * 23 * t)) * np.sin(np.pi * t / dur) ** 0.6
    return a * fades(y, 0.02, 0.1)
def grind(a=1.0, dur=1.0):               # a stone letter grinding clean
    t = tt(dur); y = lp(nz(dur), 450) * (0.6 + 0.4 * np.sin(TAU * 9 * t)) + 0.3 * bp(nz(dur), 800, 2400) * np.exp(-t / dur); return a * fades(norm(y), 0.05, 0.2)

WS, SW = lib("whoosh/swish_fast"), lib("whoosh/swoosh_transition")
POP, BOING, SPARK = lib("cartoon/pop"), lib("cartoon/boing"), lib("cartoon/sparkle")
DING, BUZZ, TROMB, SCR = lib("cartoon/ding_correct"), lib("cartoon/buzzer_wrong"), lib("cartoon/sad_trombone"), lib("cartoon/record_scratch")
BOOM, CRICK, RIM = cut(lib("meme/deep_boom"), 0, 1.5, 0.003, 0.6), cut(lib("meme/crickets"), 0, 1.4, 0.01, 0.4), cut(lib("meme/rimshot"), 0, 1.2, 0.003, 0.4)
THUD, BONK, CLANG = lib("impact/thud"), lib("impact/bonk"), lib("impact/metal_clang")

# ---------------------------------------------------------------- ambience: birds over the valley, the town's scrubbing, feet in the chase, wind on the hill
birds = loop(lib("nature/birds_loop"), F(3780)); S(fades(birds, 0.01, 1.0), 0, 0.09)
S(fades(loop(lib("people/footsteps_run"), F(2504 - 2357)), 0.05, 0.3), 2357, 0.33)
S(fades(loop(lib("nature/wind_loop"), F(2520 - 2450)), 0.6, 0.6), 2450, 0.2)

# ---------------------------------------------------------------- cues
S(scrub(1.0, 1.5, 3.8), 0, 0.85); S(WS, 0, 0.6); S(POP, 2, 0.35)                              # FRAME 0: a loud skritch-skritch + the whole town scrubbing (a hit at 0.0 s)
S(fades(loop(scrub(1.0, 1.4, 3.4), F(63)), 0.1, 0.2), 20, 0.25, -0.5)                         # the crowd keeps scrubbing behind line 1
S(POP, 82, 0.35); hit(SPARK, 118, 0.5)                                                        # looking for Grandma / the cookie recipe (the portrait)
S(cut(lib("crowd/gasp"), 0, 1.0, 0.02, 0.3), 139, 0.3); S(THUD, 148, 0.4)                     # Mom gasps at the RECIPE stone
S(POP, 156, 0.4); S(scrub(0.9, 2.6, 2.6), 180, 0.35, 0.4)                                     # See that guy? / brushing since 1996
S(SCR, 258, 0.45); S(THUD, 262, 0.35)                                                         # It's a rock.
S(SW, 283, 0.45)                                                                              # My name is Hex
S(WS, 312, 0.4); S(CRICK, 380, 0.35)                                                          # 10 thousand graveyards / nobody's ever been to a funeral
S(POP, 464, 0.45); hit(SPARK, 470, 0.3)                                                       # the speech bubble: Use a toothbrush
S(scrub(0.9, 1.0, 5.0), 495, 0.6); S(crunch(0.45, 0.3), 497, 0.4); S(crunch(0.4, 0.3), 505, 0.4)   # it gets in the cracks
S(fades(loop(scrub(1.0, 1.4, 3.6), F(58)), 0.1, 0.2), 526, 0.35)                              # So everybody brushes (the wide crane)
S(POP, 566, 0.3); S(buzz(0.8, 1.4), 666, 0.65)                                                # Dad's electric toothbrush: "Bzzzz."
S(cut(lib("fire/whoosh_big"), 0, 1.2, 0.01, 0.4), 760, 0.4); S(fades(hp(nz(0.9), 3000) * np.exp(-tt(0.9) / 0.3), 0.01, 0.4), 766, 0.15)   # Everything she bakes catches fire
hit(DING, 790, 0.3); S(POP, 808, 0.3)                                                         # bristles are money
hit(SPARK, 898, 0.5); S(ding(0.22, K(1318.5, 902)), 902)                                      # the rich cousin's hairbrush
S(washer(0.8, 1.3), 950, 0.55); S(CLANG, 1040, 0.4)                                           # the power washer / He's in jail
S(cut(lib("home/doorbell"), 0, 1.2, 0.01, 0.4), 1128, 0.35)                                   # Mrs. Bristle's shop
S(cut(lib("home/chair_creak"), 0, 0.6, 0.01, 0.2), 1190, 0.3)                                 # her knees are 300 years old
S(crunch(0.5, 0.3), 1287, 0.4); S(POP, 1300, 0.3)                                             # free cookie / the mayor
for f in (1372, 1384, 1394): S(crunch(0.55, 0.3), f, 0.45)                                    # he just likes the cookies
S(WS, 1409, 0.4)                                                                              # And me?
for i, f in enumerate((1478, 1483, 1488)): S(plink(K(2093.0 * (1, 1.12, 1.26)[i], f), 0.8), f)      # 3 bristles: plink plink plink
for i, f in enumerate((1503, 1513, 1523)): S(ding(0.18, K((784, 880, 988)[i], f)), f)         # Larry, Barry and Gary
S(ding(0.2, K(1046.5, 1562)), 1562)                                                           # Steve
S(squelch(0.5, 0.25, 1100), 1628, 0.4); S(RIM, 1654, 0.35)                                    # He's flat. / Long story.
S(ding(0.12, K(784, 1712)), 1712); S(ding(0.1, K(659, 1736)), 1736)                           # Hold on, guys.
S(SW, 1869, 0.45); S(fades(loop(scrub(1.0, 1.4, 3.6), F(2020 - 1915)), 0.1, 0.3), 1915, 0.5)  # Tonight. The whole town brushed at once
S(buzz(0.7, 1.0), 1948, 0.5); S(cut(lib("fire/whoosh_small"), 0, 0.8, 0.01, 0.3), 1982, 0.35); S(WS, 1990, 0.3)   # Dad bzzzz / Mom in circles
S(cut(lib("impact/metal_clang"), 0, 0.8, 0.01, 0.3), 2012, 0.4)                                # let Mr. Lopez out
for i, f in enumerate(range(2046, 2098, 5)): S(plink(K(2093.0 * (1, 1.12, 1.26, 1.5)[i % 4], f), 0.55), f, 0.5, ((i * 0.41) % 1.2) - 0.6)   # bristles fall like snow
S(DING, 2140, 0.4); S(cut(lib("crowd/applause"), 0, 1.0, 0.03, 0.4), 2146, 0.2)               # Mrs. Bristle sold out in an hour
hit(TROMB, 2244, 0.3)                                                                          # every toothbrush in town was bald
S(cut(lib("crowd/gasp"), 0, 1.0, 0.02, 0.3), 2284, 0.35); S(BOOM, 2310, 0.4)                   # the whole town looked at Larry, Barry and Gary
S(SCR, 2337, 0.4); S(buzz(0.6, 1.6), 2410, 0.35)                                               # I ran / the whole way: bzzzz
S(cut(lib("crowd/chant_big"), 0, 3.0, 0.1, 0.8), 2362, 0.2)                                    # the whole town ran after me
S(scrub(0.9, 0.9, 4.2), 2522, 0.75); S(crunch(0.4, 0.25), 2530, 0.4)                           # I brushed.
S(plink(K(2093.0, 2549), 0.9), 2549); S(POP, 2550, 0.25); S(plink(K(2349.0, 2570), 0.9), 2570); S(POP, 2571, 0.25)   # Larry fell out. Then Barry.
S(creak(0.5, 0.45), 2596)                                                                      # Gary held on. (the music is out: one tiny bristle creak)
S(ding(0.2, K(1318.5, 2723)), 2723)                                                            # Steve nodded
S(cut(lib("cartoon/slide_whistle_down"), 0, 0.6, 0.01, 0.2), 2764, 0.3); S(scrub(0.7, 0.9, 6.0), 2770, 0.5)   # he slid right into the cracks
S(grind(0.8, 1.0), 2796, 0.55); hit(SPARK, 2838, 0.5); hit(SPARK, 2866, 0.5)                    # NOT DEAD. GONE TO WORK.
S(cut(lib("crowd/gasp"), 0, 1.0, 0.02, 0.3), 2903, 0.45); S(BOOM, 2910, 0.45)                   # The whole town turned around
hit(SPARK, 2940, 0.4); S(ding(0.22, K(1568, 2942)), 2942)                                       # Mrs. Bristle winked
S(crunch(1.0, 0.6), 3022); S(BONK, 3023, 0.3)                                                  # CRUNCH. Mrs. Bristle was Grandma. (the music is out)
S(BOOM, 3052, 0.4); S(SW, 3086, 0.4); S(RIM, 3144, 0.35)                                       # She's 340 / 300 years
S(cut(lib("meme/crickets"), 0, 1.2, 0.01, 0.4), 3185, 0.3); S(THUD, 3166, 0.4)                  # Every grave was empty
S(POP, 3200, 0.4); hit(SPARK, 3262, 0.5)                                                       # she built them to sell toothbrushes / the free cookie was the recipe
for f in (3316, 3326, 3336): S(crunch(0.55, 0.3), f, 0.45)                                      # we'd been eating it every day
S(cut(lib("magic/rewind"), 0, 1.0, 0.01, 0.3), 3354, 0.4); S(POP, 3366, 0.4); hit(SPARK, 3372, 0.3)   # the very first shot / the red circle
S(scrub(0.9, 2.0, 2.4), 3422, 0.35, -0.3); hit(SPARK, 3482, 0.45)                              # the rock guy / a nice rock
S(cut(lib("crowd/aww"), 0, 1.6, 0.02, 0.4), 3516, 0.28); S(RIM, 3606, 0.45)                     # Mom begs / Buy a toothbrush.
S(ding(0.16, K(1046.5, 3640)), 3640); S(CRICK, 3712, 0.3)                                       # Gary's in a frame / Steve's not talking to me
S(POP, 3738, 0.4); S(CLANG, 3748, 0.3); S(CLANG, 3758, 0.25); S(CLANG, 3768, 0.3)                # the shovel shop opens / shovels
S(THUD, 3846, 0.4)                                                                             # ...to the grave (a shovelful of dirt; hard cut)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
