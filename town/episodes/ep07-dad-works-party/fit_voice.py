#!/usr/bin/env python3
"""fit_voice.py: build the narrator track from the owner's 3 takes (15 Dec 2026) and put the owner's HUSS meme sound where the voice said "huss".
take1/2/3 (work/) + work/huss_sfx.mp3 -> work/voice_joined.wav (cuts only in silence, voicefit pauses, max x1.08). Then: python3 ../../../engine/voice.py work/voice_joined.wav --raw"""
import subprocess, sys, json
import numpy as np
sys.path.insert(0, "../../../engine")
import voicefit
SR = 48000
def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def quiet_at(x, a, b):
    """quietest 10 ms frame start (seconds) in [a, b]"""
    hop = SR // 100; best = (1e9, a)
    t = a
    while t + 0.01 <= b:
        i = int(t * SR); e = float((x[i:i + hop] ** 2).mean()) + 1e-12
        if e < best[0]: best = (e, t)
        t += 0.005
    return best[1], 10 * np.log10(best[0])
sfx = load("work/huss_sfx.mp3")
HIT1 = sfx[int(0.07 * SR):int(0.36 * SR)]            # one HUSS
GRP_A = sfx[int(0.07 * SR):int(0.72 * SR)]           # HUSS HUSS HUSS (0.65 s)
GRP_AB = sfx[int(0.07 * SR):int(1.70 * SR)]          # six hits: the kids' chant
def fade(x, ms=6):
    n = int(SR * ms / 1000); x = x.copy(); r = np.linspace(0, 1, n); x[:n] *= r; x[-n:] *= r[::-1]; return x
# the voice's loudness vs the SFX: put the SFX at the voice's speech level
def rms_active(x):
    hop = SR // 100; k = len(x) // hop; f = x[:k * hop].reshape(k, hop); e = (f ** 2).mean(1); return float(np.sqrt(e[e > e.max() * 0.05].mean()))
T = [load(f"work/take{i}.mp3") for i in (1, 2, 3)]
voice_lvl = np.mean([rms_active(t) for t in T])
GAIN = voice_lvl / rms_active(GRP_A) * 1.15
print(f"voice level {voice_lvl:.3f}, sfx gain x{GAIN:.2f}")
# (take, [(prev word end, huss first word start, huss last word end, next word start, sfx)])
EDITS = {
    0: [(2.82, 3.02, 3.70, 3.96, GRP_A)],
    1: [(8.66, 9.10, 10.08, 10.26, GRP_A), (None, 13.045, 13.45, None, HIT1)],
    2: [(3.56, 3.94, 4.88, 5.18, GRP_AB)],
}
parts, log = [], []
for ti, x in enumerate(T):
    pos = 0.0; out = []
    for (pe, s0, e1, ns, snd) in EDITS.get(ti, []):
        if pe is None: cs, ce, db1, db2 = s0, e1, 0, 0   # no silence between 'hundred' and 'huss': exact cut at the dip (13.045)
        else: cs, db1 = quiet_at(x, pe + 0.02, s0 - 0.005); ce, db2 = quiet_at(x, e1 + 0.01, ns - 0.02)
        log.append((ti + 1, round(cs, 3), round(ce, 3), round(db1), round(db2)))
        out.append(x[int(pos * SR):int(cs * SR)]); out.append(fade(snd * GAIN)); pos = ce
    out.append(x[int(pos * SR):]); parts.append(np.concatenate(out))
print("cuts (take, from, to, dB at the cut):", log)
GAP = np.zeros(int(0.35 * SR))
joined = np.concatenate([parts[0], GAP, parts[1], GAP, parts[2]])
raw = "work/voice_joined_raw.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", raw], input=joined.astype(np.float32).tobytes(), check=True)
print(f"joined {len(joined) / SR:.2f} s")
voicefit.fit(raw, "work/voice_joined.wav", float(sys.argv[1]) if len(sys.argv) > 1 else 58.3)
print(open("work/voicefit.json").read()[:600])
