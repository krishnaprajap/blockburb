"""The channel's background music library (owner, 5 Dec 2026: six songs, "whichever suits the script better").
Every episode from v1.04 on picks ONE of these per script (v1.03 keeps its own synth score). New episodes copy
engine/template/audio.py and set TRACK there. The table + when to use each: engine/music/README.md (`python3 engine/music.py` prints it).
All six are commercial recordings the owner supplied (copyrighted, none under a free licence; see the README).

Measured 5 Dec 2026 (onset comb over the whole track for the tempo, the attacks folded on the beat period for the phase,
the bass-note changes per beat for the bar line): each track's downbeats sit at db0 + k x bar. hey_kids has SUNG LYRICS.

In audio_vXXX.py (sys.path already points at engine/):
    from music import bed, in_key, gated_db, downbeats
    TRACK = "fallen_down"
    B = bed(DUR, [(0.0, 16.3), (21.1, DUR, 12)], TRACK)   # video stretches where the music plays (silent in between)
    mus += B                                             # synth stings only where the bed is silent (keys never clash)
    S(ding(0.3, in_key(1568, F(404), B)), 404)            # a pitched SFX moved onto a note the music is playing there
Each stretch starts on the song's first downbeat ("1"); (t0, t1, bar) starts it on that bar instead (the README lists each
track's sections by bar). Free-time tracks (bpm None) take the start second instead of a bar. Entrances land on the
downbeat (15 ms fade, started PRE before the hit), stops fade over 0.2 s ending at t1, the video's last stretch fades over 0.6 s.
The tracks are dense, so bed() cuts a -8 dB "voice pocket" around 2 kHz (1-4 kHz, where words are understood). Measured with
v1.03's voice: the voice's lead over the music in that band went from 9.9 to 13.1 dB median; deeper dips only darken the track,
because mix.py then raises the whole stem. The level is set later by mix.py (EU rule: music exactly 6 dB under the voice),
so only the balance inside the music stem matters here. Needs ffmpeg (mix.py uses it too)."""
import os, subprocess, sys
import numpy as np
from scipy.signal import lfilter
from dsp import SR

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "music")
PRE = 0.017   # an entrance starts this long before the downbeat hit, so its fade-in is done when the hit lands

# name: file, bpm, beats per bar, db0 = first downbeat hit (s), end = last clean second (the track fades/stops after it),
# key, sections (by bar, from db0; dB = RMS), mood = when it suits a script, vocals = sung words (never under the narration)
TRACKS = {
    "numbers": dict(file="numbers.mp3", bpm=93.8293, bpb=4, db0=0.060, end=174.0, key="C# major", vocals=False,
        sections="one steady groove, -20 dB from bar 0 to the end (4-bar chord loop inside an 8-bar loop); fades after 175 s",
        mood="warm, everyday, easy-going: slice-of-life, light comedy, a normal day in town before the twist"),
    "fallen_down": dict(file="fallen_down.mp3", bpm=110.0494, bpb=3, db0=0.024, end=52.3, key="F# minor", vocals=False,
        sections="3/4. bars 0-15 the melody alone, quiet (-19 dB; 8-16 repeat 0-7); bar 15 the bass creeps in; 16-31 full, "
                 "bass + strings (-13 dB); 32-34 outro, dies away (57.8 s)",
        mood="sad, tender, nostalgic music-box lullaby: being laughed at, loneliness, a kind gesture, an old mystery, 'not again'"),
    "7_weeks_3_days": dict(file="7_weeks_3_days.mp3", bpm=129.999, bpb=4, db0=0.0, end=150.0, key="D major", vocals=False,
        sections="bars 0-15 quiet intro (-23 dB); 16-31 full (-12 dB); 32-35 break (-24); 36-39 build (-17); 40-47 full; "
                 "48-55 break (-23/-20); 56-79 full; 80+ outro (-20)",
        mood="dark, driving, bittersweet: suspense, a chase, a build to a reveal, something big coming"),
    "hey_kids": dict(file="hey_kids.mp3", bpm=68.1809, bpb=4, db0=2.364, end=294.0, key="G major", vocals=True,
        sections="slowed + reverb, SUNG LYRICS. bars 0-7 intro (-21 dB); 8-35 full (-14); 36-51 (-15); 52-63 quiet (-22); 64-79 full",
        mood="dreamy, wistful 'edit' sound: only where NOBODY talks (a wordless montage, an end card); never under the narration"),
    "comfort_chain": dict(file="comfort_chain.mp3", bpm=109.9774, bpb=4, db0=2.173, end=161.0, key="A major", vocals=False,
        sections="silent until 2.17 s; bars 0-7 fade-in (-35 to -27 dB); 8-31 main (-18); 32-39 dip (-24); 40-71 full (-16); 72+ outro",
        mood="soft, warm, hazy lo-fi: friendship, comfort, a quiet happy ending, cosy night, 'everything is fine' (before it isn't)"),
    "school_rooftop": dict(file="school_rooftop.mp3", bpm=None, bpb=None, db0=0.507, end=80.0, key="B major", vocals=False,
        sections="free time (no steady beat): sparse ambient pad, -24 to -20 dB all the way (85.5 s); a stretch's 3rd value = start second",
        mood="calm, airy, nostalgic, a bit lonely: memories, looking at the sky, the quiet before or after something happens"),
}
_cache = {}

def info(name):
    """The TRACKS entry, with BEAT and BAR (seconds) added. Unknown name -> a clear error naming the six."""
    if name not in TRACKS: raise ValueError(f"unknown track {name!r}; pick one of {', '.join(TRACKS)} (engine/music/README.md)")
    t = dict(TRACKS[name]); t["name"] = name
    t["BEAT"] = 60.0 / t["bpm"] if t["bpm"] else None; t["BAR"] = t["BEAT"] * t["bpb"] if t["bpm"] else None
    return t

def track(name):
    """The whole track as a (2, n) float array at SR."""
    if name not in _cache:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(DIR, info(name)["file"]), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                             capture_output=True, check=True).stdout
        _cache[name] = np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64)
    return _cache[name]

def start_of(name, s):
    """Where in the track a stretch s = (t0, t1[, bar or second]) starts (seconds, PRE before its first hit)."""
    T = info(name)
    if T["bpm"]: return max(0.0, T["db0"] - PRE + (int(s[2]) if len(s) > 2 else 0) * T["BAR"])
    return max(0.0, float(s[2]) - PRE) if len(s) > 2 else max(0.0, T["db0"] - PRE)

def downbeats(name, s, upto=None):
    """Video times of the downbeats a stretch s = (t0, t1[, bar]) plays (to put a hit on the music's "1")."""
    T = info(name); t0, t1 = float(s[0]), float(upto if upto is not None else s[1])
    if not T["bpm"]: return [t0 + PRE]
    return [t for t in (t0 + PRE + k * T["BAR"] for k in range(int((t1 - t0) / T["BAR"]) + 1)) if t < t1]

def _ramp(k, up):   # raised-cosine fade of k samples
    r = np.sin(0.5 * np.pi * (np.arange(k) + 0.5) / k) ** 2
    return r if up else r[::-1]

def pocket(x, db=-8.0, f0=2000.0, q=0.6):
    """Peaking EQ (RBJ biquad): db at f0 Hz, q 0.6 = about 1-4 kHz."""
    A = 10 ** (db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    b = np.array([1 + al * A, -2 * c, 1 - al * A]); a = np.array([1 + al / A, -2 * c, 1 - al / A])
    return lfilter(b / a[0], a / a[0], x, axis=-1)

def bed(dur, stretches, name, fin=0.015, fout=0.2, tail=0.6, voice_pocket=-8.0):
    """Music for a dur-second video: track `name` plays in each (t0, t1[, bar]) stretch, silence elsewhere. Returns (2, N).
    voice_pocket = the dip around 2 kHz in dB (0 = the track untouched, e.g. a stretch with no talking)."""
    T = info(name); x = track(name); N = int(round(dur * SR)); y = np.zeros((2, N))
    for s in stretches:
        t0, t1 = float(s[0]), min(float(s[1]), dur)
        a, b = int(round(t0 * SR)), int(round(t1 * SR)); p = int(round(start_of(name, s) * SR))
        if t1 <= t0: continue
        if p + (b - a) > T["end"] * SR: raise ValueError(f"stretch {s} runs past {name}'s clean part ({T['end']} s); start it on an earlier bar")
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

if __name__ == "__main__":   # python3 engine/music.py = the library, to pick a track for a script
    for n in TRACKS:
        T = info(n); g = f"{T['bpm']:.2f} BPM, {T['bpb']}/4, bar {T['BAR']:.3f} s, first downbeat {T['db0']:.3f} s" if T["bpm"] else "free time"
        print(f"{n:15s} {T['key']:9s} {g}; clean to {T['end']} s{'; SUNG LYRICS' if T['vocals'] else ''}\n   suits: {T['mood']}\n   {T['sections']}")
