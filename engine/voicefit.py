#!/usr/bin/env python3
"""voicefit.py: fit a narrator take to a length WITHOUT smearing the voice (owner, 8 Dec 2026: LAB-TEST 1 sounded crackly).

Old way: the whole take went through rubberband at x1.1-1.2. A big time-stretch on speech sounds phasey/crackly.
New way, in this order:
  1. trim the silence before the first word (voice from frame 0) and after the last one (0.25 s kept),
  2. shorten the pauses between phrases (ElevenLabs leaves long ones): every pause keeps its edges and a natural minimum,
     cut points sit in silence with a 10 ms crossfade, so the voice itself is never touched,
  3. a small, clean tempo change (ffmpeg atempo, WSOLA): up to x1.04 before the pauses are squeezed to the minimum, never over x1.08.
     Over that = re-record faster.
Writes work/voicefit.json (what was done) for the audio check in the gate.
Usage: voicefit.fit("work/voice_raw.wav", "voice.wav", target=57.5)"""
import json, subprocess, sys
import numpy as np

SR = 48000
MAX_TEMPO = 1.08


def _load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def _save(path, x, tempo=1.0):
    af = f"atempo={tempo:.5f}," if tempo > 1.0005 else ""
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-af", af + "anull", "-ar", str(SR), "-c:a", "pcm_s24le", path],
                   input=x.astype(np.float32).tobytes(), check=True)


def pauses(x, min_len=0.12):
    """silent runs (start, end) in samples: 10 ms frames under max(speech level - 35 dB, -55 dBFS)"""
    hop = SR // 100
    k = len(x) // hop
    e = 10 * np.log10((x[: k * hop].reshape(k, hop) ** 2).mean(1) + 1e-12)
    thr = max(np.percentile(e, 95) - 35.0, -55.0)
    quiet = e < thr
    runs, i = [], 0
    while i < k:
        if quiet[i]:
            j = i
            while j < k and quiet[j]: j += 1
            runs.append((i * hop, j * hop)); i = j
        else:
            i += 1
    return [(a, b) for a, b in runs if b - a >= min_len * SR], thr


def fit(src, out, target=57.5, floor=0.14, lead=0.03, tail=0.25, report="work/voicefit.json"):
    x = _load(src)
    P, thr = pauses(x)
    d0 = len(x) / SR
    # 1. lead / tail
    first = P[0][1] if P and P[0][0] == 0 else 0
    last = P[-1][0] if P and P[-1][1] >= len(x) - SR // 100 else len(x)
    x = x[max(0, first - int(lead * SR)): min(len(x), last + int(tail * SR))]
    P, _ = pauses(x)
    P = [(a, b) for a, b in P if a > 0 and b < len(x)]           # inner pauses only
    lens = np.array([(b - a) / SR for a, b in P])
    d1 = len(x) / SR
    # 2. shrink pauses: new = floor + (old - floor) * alpha, alpha in [0, 1] to hit the target
    t0 = min(1.04, max(1.0, d1 / target))                        # a gentle x1.04 first keeps some of the pause rhythm (beats, punchlines)
    over = d1 - target * t0
    slack = float(np.clip(lens - floor, 0, None).sum()) if len(lens) else 0.0
    alpha = 1.0 if over <= 0 else (max(0.0, 1.0 - over / slack) if slack > 0 else 1.0)
    keep = [min(l, floor + max(0.0, l - floor) * alpha) for l in lens]
    xf, cf = int(0.010 * SR), np.sin(np.linspace(0, np.pi / 2, int(0.010 * SR))) ** 2
    parts, pos = [], 0
    for (a, b), k in zip(P, keep):
        if (b - a) / SR - k < 0.02: continue                     # nothing worth cutting
        h = int(k * SR / 2)
        parts.append(x[pos: a + h + xf])
        pos = b - h
    parts.append(x[pos:])
    y = parts[0]
    for p in parts[1:]:                                          # equal-power crossfade inside silence
        y = np.concatenate([y[:-xf], y[-xf:] * cf[::-1] + p[:xf] * cf, p[xf:]])
    d2 = len(y) / SR
    # 3. small tempo only if still over
    tempo = max(1.0, d2 / target)
    warn = None
    if tempo > MAX_TEMPO:
        warn = f"still {d2 - target * MAX_TEMPO:.1f} s too long after tight pauses + x{MAX_TEMPO}: re-record a bit faster"
        tempo = MAX_TEMPO
    _save(out, y, tempo)
    d3 = len(y) / SR / tempo
    rep = {"source_s": round(d0, 2), "trimmed_s": round(d1, 2), "after_pauses_s": round(d2, 2), "final_s": round(d3, 2),
           "pauses": len(P), "pause_alpha": round(alpha, 3), "pause_floor_s": floor, "tempo": round(tempo, 4),
           "method": "pause-tighten + atempo" if tempo > 1.0005 else "pause-tighten only", "warn": warn}
    json.dump(rep, open(report, "w"), indent=1)
    print(f"voice fit: {d0:.1f} s -> trim {d1:.1f} s -> pauses ({len(P)}, alpha {alpha:.2f}) {d2:.1f} s -> "
          f"x{tempo:.3f} tempo -> {d3:.1f} s (voice itself untouched{'' if tempo <= 1.0005 else ', tempo via atempo'})")
    if warn: print("WARNING: " + warn)
    return rep


if __name__ == "__main__":
    fit(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 57.5)
