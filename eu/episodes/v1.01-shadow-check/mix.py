#!/usr/bin/env python3
"""mix.py voice.mp3 work/music.wav work/sfx.wav -> work/mix.wav (+ work/music_lvl.wav, work/sfx_lvl.wav for checking)
Music = exactly 50 % (-6.02 dB) of the voice's gated RMS. SFX = 50 % of the voice's gated RMS, then peaks capped at 0.7 x the voice
peak (so SFX ends at or slightly below 50 %). Voice untouched. No ducking, no compression."""
import sys, os, subprocess, numpy as np
from dsp import read_wav, write_wav, SR, ns

voice_src, mus_p, sfx_p = sys.argv[1:4]
os.makedirs("work", exist_ok=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", voice_src, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", "work/voice48.wav"], check=True)
V, _ = read_wav("work/voice48.wav"); M, _ = read_wav(mus_p); S, _ = read_wav(sfx_p)
n = V.shape[1]
fit = lambda x: np.pad(x, ((0, 0), (0, max(0, n - x.shape[1]))))[:, :n]
M, S = fit(M), fit(S)

def gated_rms_db(x, block=0.1):
    m = x.mean(0); b = ns(block); k = len(m) // b
    p = (m[: k * b].reshape(k, b) ** 2).mean(1)
    L = 10 * np.log10(p + 1e-20)
    gate = max(-50.0, np.percentile(L, 95) - 30.0)
    keep = L > gate
    return 10 * np.log10(p[keep].mean() + 1e-20)

def limit(x, ceiling, look=0.004, rel=0.08):
    """lookahead peak limiter on a stereo signal"""
    a = np.abs(x).max(0)
    L = ns(look)
    # running max over the lookahead window
    from scipy.ndimage import maximum_filter1d
    pk = maximum_filter1d(a, size=2 * L + 1)
    g = np.minimum(1.0, ceiling / (pk + 1e-12))
    # smooth release (attack is instant thanks to the lookahead max)
    out = np.empty_like(g); cur = 1.0; r = np.exp(-1.0 / (rel * SR))
    for i in range(len(g)):
        cur = g[i] if g[i] < cur else g[i] + (cur - g[i]) * r
        out[i] = cur
    return x * out

vg = gated_rms_db(V); vpk = np.abs(V).max(); tgt = vg - 6.0206
# the gate has an absolute floor (-50 dBFS), so a gain change can move it: iterate until the level sits on target
for _ in range(12):
    d = gated_rms_db(M) - tgt
    if abs(d) < 0.01: break
    M = M * 10 ** (-d / 20)
for _ in range(12):
    d = gated_rms_db(S) - tgt
    if abs(d) < 0.01: break
    S = S * 10 ** (-d / 20)
S = limit(S, 0.7 * vpk)
for _ in range(12):  # the peak cap may only lower it; never let it sit above -6 dB
    d = gated_rms_db(S) - tgt
    if d <= 0: break
    S = S * 10 ** (-(d + 0.02) / 20)
mix = V + M + S
write_wav("work/mix.wav", mix)
write_wav("work/music_lvl.wav", M); write_wav("work/sfx_lvl.wav", S)
print(f"voice gated RMS {vg:6.2f} dBFS, peak {20*np.log10(vpk):6.2f} dBFS")
print(f"music gated RMS {gated_rms_db(M)-vg:+6.2f} dB vs voice (target -6.0)")
print(f"sfx   gated RMS {gated_rms_db(S)-vg:+6.2f} dB vs voice (target <= -6.0), sfx peak {np.abs(S).max()/vpk:.2f} x voice peak (cap 0.70)")
print(f"mix peak {20*np.log10(np.abs(mix).max()):6.2f} dBFS")
