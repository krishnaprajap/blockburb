#!/usr/bin/env python3
"""mix.py voice.mp3 work/music.wav work/sfx.wav -> work/mix.wav (+ work/music_lvl.wav, work/sfx_lvl.wav for checking)
Music = exactly 50 % (-6.02 dB) of the voice's gated RMS. SFX = 50 % of the voice's gated RMS, then peaks capped at 0.7 x the voice
peak (so SFX ends at or slightly below 50 %) with the click-free dsp.limit_smooth. Voice untouched. No ducking, no compression.
Music shorts ("format": "music" in episode.json): the music plays at the voice's own level (0 dB), see below."""
import sys, os, json, subprocess, numpy as np
from dsp import read_wav, write_wav, SR, ns, limit_smooth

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

# music shorts ("format": "music", TOWN-TEST 1, 11 Dec 2026): one hook line, then the music IS the video. At -6 dB the dance sat ~8 LU
# under the line, and reaching -14 LUFS made finish_audio's limiter pull 5.8 dB off the voice (final -15.4 LUFS: RED, a crushed voice).
# So there the music plays at the voice's own level; where they overlap, the audio script cuts a deep 2 kHz pocket (the voice stays on top).
try: FMT = json.load(open("episode.json")).get("format", "")
except Exception: FMT = ""
MUS_DB = 0.0 if FMT == "music" else -6.0206
vg = gated_rms_db(V); vpk = np.abs(V).max(); tgt = vg - 6.0206; tgt_m = vg + MUS_DB
# the gate has an absolute floor (-50 dBFS), so a gain change can move it: iterate until the level sits on target
for _ in range(12):
    d = gated_rms_db(M) - tgt_m
    if abs(d) < 0.01: break
    M = M * 10 ** (-d / 20)
for _ in range(12):
    d = gated_rms_db(S) - tgt
    if abs(d) < 0.01: break
    S = S * 10 ** (-d / 20)
S = limit_smooth(S, 0.7 * vpk, look=0.004, rel=0.08, oversample=0)[0]   # click-free (8 Dec 2026)
for _ in range(12):  # the peak cap may only lower it; never let it sit above -6 dB
    d = gated_rms_db(S) - tgt
    if d <= 0: break
    S = S * 10 ** (-(d + 0.02) / 20)
mix = V + M + S
mpk = np.abs(mix).max()
if mpk > 0.98: mix = mix * (0.98 / mpk)   # never clip the 24-bit file (finish_audio sets the final level anyway)
write_wav("work/mix.wav", mix)
write_wav("work/music_lvl.wav", M); write_wav("work/sfx_lvl.wav", S)
print(f"voice gated RMS {vg:6.2f} dBFS, peak {20*np.log10(vpk):6.2f} dBFS")
print(f"music gated RMS {gated_rms_db(M)-vg:+6.2f} dB vs voice (target {MUS_DB:+.1f})")
print(f"sfx   gated RMS {gated_rms_db(S)-vg:+6.2f} dB vs voice (target <= -6.0), sfx peak {np.abs(S).max()/vpk:.2f} x voice peak (cap 0.70)")
print(f"mix peak {20*np.log10(np.abs(mix).max()):6.2f} dBFS")
