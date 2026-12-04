"""Channel background music (owner, 4 Dec 2026: "from the next video keep this as the background music"): from v1.04 on
(v1.03 keeps its own score). New episodes copy engine/template/audio.py. Every episode's music bed = engine/music/in_this_town.mp3: 93.82 BPM, 4/4, a 4-bar chord loop inside an 8-bar loop, 182 s,
fades out after ~175 s. Measured 4 Dec 2026: downbeats at 0.697 s + k x 2.558 s (onset comb + chord changes).

In audio_vXXX.py (sys.path already points at engine/):
    from music import bed, in_key, gated_db
    B = bed(DUR, [(0.0, 16.3), (21.1, DUR)])   # video stretches where the music plays; silent in between
    mus += B                                    # synth stings only where the bed is silent (keys never clash)
    S(ding(0.3, in_key(1568, F(404), B)), 404)   # a pitched SFX moved onto a note the music is playing there
Each stretch starts on the song's first downbeat ("1"); (t0, t1, bar) starts it on bar 0-7 instead. Entrances land on
a downbeat (15 ms fade), stops fade over 0.2 s ending at t1, the video's last stretch fades over 0.6 s.
The track is dense, so bed() cuts a -8 dB "voice pocket" around 2 kHz (1-4 kHz, where words are understood). Measured with v1.03's voice:
the voice's lead over the music in that band went from 9.9 to 13.1 dB median (the old synth score: 15.5); deeper dips only
darken the track, because mix.py then raises the whole stem. The level is set later by mix.py (EU rule: music exactly 6 dB
under the voice), so only the balance inside the music stem matters here.
Needs ffmpeg (mix.py uses it too)."""
import os, subprocess
import numpy as np
from scipy.signal import lfilter
from dsp import SR

TRACK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "music", "in_this_town.mp3")
BPM = 93.8219; BEAT = 60.0 / BPM; BAR = 4 * BEAT
BAR0 = 0.68     # 17 ms before the first downbeat hit (0.697 s), so an entrance's fade-in is done when it lands
END = 174.0     # last usable second (the track fades out after this)
_x = []

def track():
    """The whole track as a (2, n) float array at SR."""
    if not _x:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", TRACK, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                             capture_output=True, check=True).stdout
        _x.append(np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64))
    return _x[0]

def _ramp(k, up):   # raised-cosine fade of k samples
    r = np.sin(0.5 * np.pi * (np.arange(k) + 0.5) / k) ** 2
    return r if up else r[::-1]

def pocket(x, db=-8.0, f0=2000.0, q=0.6):
    """Peaking EQ (RBJ biquad): db at f0 Hz, q 0.6 = about 1-4 kHz."""
    A = 10 ** (db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    b = np.array([1 + al * A, -2 * c, 1 - al * A]); a = np.array([1 + al / A, -2 * c, 1 - al / A])
    return lfilter(b / a[0], a / a[0], x, axis=-1)

def bed(dur, stretches, fin=0.015, fout=0.2, tail=0.6, voice_pocket=-8.0):
    """Music for a dur-second video: the track plays in each (t0, t1[, bar]) stretch, silence elsewhere. Returns (2, N).
    voice_pocket = the dip around 2 kHz in dB (0 = the track untouched, e.g. a stretch with no talking)."""
    x = track(); N = int(round(dur * SR)); y = np.zeros((2, N))
    for s in stretches:
        t0, t1 = float(s[0]), min(float(s[1]), dur); bar = int(s[2]) if len(s) > 2 else 0
        a, b = int(round(t0 * SR)), int(round(t1 * SR)); p = int(round((BAR0 + bar * BAR) * SR))
        if t1 <= t0: continue
        if p + (b - a) > END * SR: raise ValueError(f"stretch {s} runs past the track's clean part ({END} s); start it on an earlier bar")
        seg = x[:, p:p + b - a].copy()
        k = min(int(fin * SR), seg.shape[1] // 2); seg[:, :k] *= _ramp(k, True)
        k = min(int((tail if t1 >= dur - 1e-6 else fout) * SR), seg.shape[1] // 2); seg[:, -k:] *= _ramp(k, False)
        y[:, a:b] += seg
    return pocket(y, voice_pocket) if voice_pocket else y

def gated_db(x, block=0.1):
    """Gated RMS in dB, the same measure mix.py uses (100 ms blocks, gate 30 dB under the 95th percentile, floor -50 dBFS)."""
    m = x.mean(0) if np.ndim(x) == 2 else x; n = int(block * SR); k = len(m) // n
    L = 10 * np.log10(np.mean(m[:k * n].reshape(k, n) ** 2, axis=1) + 1e-12); g = max(-50.0, np.percentile(L, 95) - 30.0)
    return 10 * np.log10(np.mean(10 ** (L[L > g] / 10)))

def in_key(f, t, y, win=1.0):
    """The pitch nearest f (Hz) that belongs to the chord the music y plays around video time t (the best-matching major or
    minor triad), so a ding/glock never clashes with the track. Use it for every pitched SFX over the bed. Silent -> f unchanged."""
    a, b = max(0, int((t - win) * SR)), min(y.shape[-1], int((t + win) * SR))
    m = y[:, a:b].mean(0) if np.ndim(y) == 2 else y[a:b]
    if len(m) < 256 or np.abs(m).max() < 1e-4: return f
    P = np.abs(np.fft.rfft(m * np.hanning(len(m)))) ** 2; fr = np.fft.rfftfreq(len(m), 1.0 / SR); sel = (fr > 60) & (fr < 2500)
    pc = np.round(12 * np.log2(fr[sel] / 440.0)).astype(int) % 12   # 0 = A
    C = np.array([P[sel][pc == k].sum() for k in range(12)])
    r, q = max(((r, q) for r in range(12) for q in (3, 4)), key=lambda c: C[c[0]] + C[(c[0] + c[1]) % 12] + C[(c[0] + 7) % 12])
    chord = {r, (r + q) % 12, (r + 7) % 12}
    m0 = 12 * np.log2(f / 440.0); best = min((k for k in range(int(m0) - 7, int(m0) + 8) if k % 12 in chord), key=lambda k: abs(k - m0))
    return 440.0 * 2 ** (best / 12)
