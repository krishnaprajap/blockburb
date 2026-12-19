#!/usr/bin/env python3
"""TOWN Ep24 "Nobody Has Ever Tasted Ketchup": music + SFX stems (render.ps1 step 3 runs it; mix.py puts both under the voice).
Music (owner, 19 Dec 2026: "use our background music") = `numbers`, the channel's own "In This Town" song (C# major, 93.83 BPM, one steady
warm groove for 175 s, so it covers all 2:07 without a loop). It plays from frame 0 (bar 0), stops dead for "Plip." (f2832-2850),
comes back on "The bottle was full" (bar 38), stops for "Crunch." (f3110-3141), comes back on "Then the clouds moved" (bar 42) and
stops before the last line "It's empty." (f3786: the deadpan lands in silence, hard cut).
⚠ The song is copyrighted and the video is over 60 s: YouTube blocks a claimed Short over 1 minute worldwide (engine/music/README.md).
USE_SONG = False brings back the original loop made here (an untouched C-major pizzicato bed, never claimed).
SFX = the channel library engine/sfx/ (CC0; LICENSES.csv) + small synth bits (squelch, crunch, plip, elephant toot, rumble);
pitched bits go through in_key() so they sit in the song's key. Cue times = video frames (30 fps); the words are in work/words.json."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "engine"))
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal, pan, place, make_ir, convolve_st, write_wav, read_wav

NF = 3820; DUR = NF / 30.0; N = ns(DUR); F = lambda f: f / 30.0; R = rng(24)   # NF = episode.json "frames"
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
SECTIONS = [(0.0, F(2832)), (F(2850), F(3110)), (F(3141), F(3786))]
if USE_SONG:
    from music import bed, in_key, gated_db, PRE
    music_bed = bed(DUR, [(0.0, F(2832), 0), (F(2850) - PRE, F(3110), 38), (F(3141) - PRE, F(3786), 42)], TRACK)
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

# ---------------------------------------------------------------- ambience: birds over the town, wind over the dead fields, feet in the chase
birds = loop(lib("nature/birds_loop"), F(2830)); S(fades(birds, 0.01, 1.0), 0, 0.10)
S(fades(loop(lib("nature/wind_loop"), F(2400 - 2210)), 0.8, 0.8), 2210, 0.22)
S(fades(loop(lib("people/footsteps_walk"), F(640 - 578)), 0.05, 0.3), 578, 0.25)
S(fades(loop(lib("people/footsteps_run"), F(2670 - 2450)), 0.05, 0.3), 2450, 0.35)

# ---------------------------------------------------------------- cues
S(WS, 0, 0.7); S(squelch(1.0, 0.36, 1100), 0, 0.9); S(POP, 2, 0.4)                          # FRAME 0: a hit at 0.0 s (a ketchup squelch + whoosh)
S(glug(0.5, 3), 92)                                                                          # we've been filling it
S(ding(0.35, K(1046.5, 151)), 151); hit(SPARK, 186, 0.45)                                                    # full / the sky gives us a prize
S(CRICK, 214, 0.35)                                                                          # nobody knows
S(POP, 252, 0.4)                                                                             # see that guy?
S(squelch(0.7), 284, 0.6, -0.2); S(squelch(0.6, 0.3, 800), 296, 0.5, 0.2)                    # squashing
S(cut(lib("magic/rewind"), 0, 1.0, 0.01, 0.3), 316, 0.4)                                     # in 1996
S(RIM, 386, 0.35)                                                                            # one cup
S(SW, 408, 0.45)                                                                             # my name is Hex
for i, f in enumerate((468, 474, 480, 486, 492)): S(squelch(0.5, 0.28, 950 - 40 * i), f, 0.45, (-0.5, 0.3, -0.1, 0.5, -0.3)[i])   # the whole town squashing
S(cut(lib("cartoon/slide_whistle_up"), 0, 0.9, 0.01, 0.2), 527, 0.35)                        # grow a tomato
S(squelch(1.0, 0.4, 1000), 557, 0.8); S(THUD, 558, 0.3)                                      # squash it
S(POP, 667, 0.5); S(ding(0.25, K(1568, 669)), 669)                                                   # a sticker
S(DING, 703, 0.35); S(BUZZ, 724, 0.3)                                                        # a hot dog / with no ketchup
S(cut(lib("crowd/groan"), 0, 1.4, 0.02, 0.4), 780, 0.3)                                      # nobody has ever tasted ketchup
S(cut(lib("town/car_horn"), 0, 0.6, 0.01, 0.15), 820, 0.35); S(CLANG, 836, 0.35)             # sold our car / for a steamroller
S(rumble(F(872 - 850), 0.5), 850); S(cut(lib("town/car_start"), 0, 1.2, 0.02, 0.3), 846, 0.3)   # drives it to work
S(CRICK, 898, 0.3)                                                                           # Mom isn't talking to him
for f, g in ((924, 0.7), (940, 0.75), (956, 0.8), (970, 0.85)): S(squelch(g, 0.34, 1000), f, 0.7)   # bare hands, like she's mad
S(RIM, 996, 0.4)                                                                             # It's Dad.
S(toot(0.6), 1036); S(squelch(1.0, 0.5, 700), 1055, 0.85); S(THUD, 1056, 0.5)                # an elephant / to sit on his tomatoes
S(cut(lib("animal/dog_bark"), 0, 0.8, 0.01, 0.2), 1144, 0.3)                                 # the doghouse
for i, f in enumerate(range(1164, 1192, 7)): S(ding(0.12, K((784, 659, 784, 659)[i % 4], f)), f)  # Lopez tiptoes (pizzicato sneak)
S(glug(0.6, 5), 1210)                                                                        # poured in tomato soup
S(CLANG, 1245, 0.45)                                                                         # he's in jail
S(cut(lib("nature/bubbles"), 0, 1.2, 0.02, 0.3), 1270, 0.3)                                  # the soup's still in there
S(SW, 1310, 0.45); hit(SPARK, 1344, 0.35)                                                    # up the Golden Tower
S(crunch(0.5), 1370); S(crunch(0.55), 1382); S(crunch(0.9, 0.55), 1396)                      # the floor goes crunch
hit(cut(lib("home/coffee_slurp"), 1.0, 2.3, 0.03, 0.2), 1484, 0.5)                           # she licks the Golden Tower
S(cut(lib("nature/splash"), 0, 1.0, 0.02, 0.4), 1536, 0.25)                                  # like the beach
S(WS, 1556, 0.4)                                                                             # and me?
hit(BOING, 1610, 0.6); S(cut(lib("cartoon/slide_whistle_up"), 0, 0.8, 0.01, 0.2), 1630, 0.35); S(rustle(0.8), 1652); S(THUD, 1654, 0.3)   # bounce into a bush
S(cut(lib("crowd/aww"), 0, 1.6, 0.02, 0.4), 1742, 0.3); S(ding(0.3, K(1568, 1773)), 1773)            # the size of a pea / Steve
S(cut(lib("home/chair_creak"), 0, 0.6, 0.01, 0.2), 1802, 0.3)                               # the sock drawer
S(ding(0.15, K(1318.5, 1880)), 1880); S(ding(0.12, K(1046.5, 1903)), 1903)                                     # "Nobody's squashing you, Steve."
S(SW, 1926, 0.4); S(glug(0.4, 2), 1960)                                                      # last week, almost full
S(squeal(0.18), 1990)                                                                        # the mayor's megaphone
for i, f in enumerate(range(2066, 2112, 5)): S(squelch(0.55, 0.3, 1000 - 20 * (i % 5)), f, 0.5, ((i * 0.37) % 1.2) - 0.6)   # the whole town at once
S(rumble(F(2136 - 2114), 0.5), 2114); S(toot(0.55), 2140); S(squelch(0.9, 0.4), 2160, 0.75)   # steamrollers, elephants, Mom
S(WS, 2208, 0.35); S(WS, 2229, 0.35); S(WS, 2253, 0.35)                                      # red, brown, dirt
S(plip(0.35), 2296); hit(TROMB, 2330, 0.35)                                                  # one drop from the top
S(WS, 2408, 0.35, -0.4); S(WS, 2416, 0.35, 0.4); S(BOOM, 2432, 0.6)                          # everybody looked at my pocket
S(SCR, 2452, 0.4)                                                                            # I ran.
S(cut(lib("crowd/chant_big"), 0, 3.0, 0.1, 0.8), 2474, 0.25)                                 # the whole town ran after me
S(rumble(F(2540 - 2518), 0.5), 2518); S(toot(0.55), 2546); S(cut(lib("meme/cartoon_scream"), 0, 1.0, 0.01, 0.3), 2566, 0.3)   # the steamroller, the elephant, Mom
S(ding(0.2, K(1568, 2728)), 2728)                                                                     # Steve nodded
S(THUD, 2754, 0.35); S(cut(lib("magic/power_up"), 0, 1.4, 0.02, 0.3), 2778, 0.3)            # I sat down / heavy enough
S(plip(0.9), 2839)                                                                           # Plip. (the music is out)
S(DING, 2858, 0.5); hit(SPARK, 2866, 0.55)                                                   # the bottle was full
S(BOOM, 2889, 0.8); S(rumble(F(2950 - 2895), 0.55), 2895)                                    # a hand as big as the town
S(cut(lib("impact/wood_crash"), 0, 1.4, 0.01, 0.4), 2972, 0.55); S(rumble(F(3010 - 2965), 0.5), 2965)   # pulled the tower out of the ground
S(SCR, 3014, 0.4); S(BOOM, 3056, 0.6)                                                        # it wasn't a tower / a french fry
S(squelch(0.8, 0.45, 600), 3095, 0.7)                                                        # dipped it in our bottle
S(crunch(1.0, 0.6), 3118); S(BONK, 3119, 0.3)                                                # CRUNCH. (the music is out)
S(SW, 3146, 0.6); S(BOOM, 3197, 0.7)                                                         # the clouds moved / on a plate
S(RIM, 3263, 0.4)                                                                            # a side dish
S(cut(lib("magic/rewind"), 0, 1.0, 0.01, 0.3), 3279, 0.4)                                    # the very first shot
S(cut(lib("crowd/gasp"), 0, 1.0, 0.02, 0.3), 3366, 0.3)                                      # the mayor was still inside
S(fades(hp(nz(0.5), 5000) * (R.random(ns(0.5)) > 0.9), 0.02, 0.15), 3398, 0.25)             # salty
S(roll(F(3450 - 3426), 0.5), 3426); S(BOOM, 3452, 0.75); S(THUD, 3453, 0.5)                  # our prize? ... one fry
S(cut(lib("crowd/kids_cheer"), 0, 2.2, 0.03, 0.6), 3540, 0.35)                               # we finally tasted ketchup
S(squelch(0.5, 0.3, 700), 3572, 0.4); S(CRICK, 3612, 0.3)                                    # Steve's flat / not talking to me
S(cut(lib("home/page_flip"), 0.6, 1.4, 0.01, 0.2), 3640, 0.45); S(POP, 3670, 0.35)           # the giant sent a note
S(BOOM, 3735, 0.55)                                                                          # a mayo jar as tall as a mountain
S(CRICK, 3798, 0.35)                                                                         # It's empty. (hard cut)

mus = mus[:, :N]; sfx = sfx[:, :N]
write_wav("work/music.wav", mus / (np.abs(mus).max() + 1e-9) * 0.8)
write_wav("work/sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.8)
print("stems written", round(DUR, 3), "s")
