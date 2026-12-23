#!/usr/bin/env python3
"""fit_voice.py: the owner's 7 voice parts (fish.audio rant voice, 20 Dec 2026) -> work/voice_joined.wav.
Trims each part's lead/tail silence and joins them with a short gap (no stretch: the takes already run ~3.9 words/s).
Then: python3 ../../../engine/voice.py work/voice_joined.wav --raw ; python3 fix_words.py"""
import subprocess
import numpy as np
SR = 48000
def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def trim(x, thr_db=-42, pad=0.04):
    hop = SR // 100; k = len(x) // hop; e = 10 * np.log10((x[:k * hop].reshape(k, hop) ** 2).mean(1) + 1e-12)
    on = np.where(e > e.max() + thr_db)[0]; a = max(0, on[0] * hop - int(pad * SR)); b = min(len(x), (on[-1] + 1) * hop + int(pad * SR))
    return x[a:b]
P = ["voice_parts/part1_in-this-town.mp3", "voice_parts/part2_mom-wants.mp3", "voice_parts/part3_every-brush.mp3", "voice_parts/part4_the-whole-town.mp3",
     "voice_parts/part5_i-brushed.mp3", "voice_parts/part6_shed-been-selling.mp3", "voice_parts/part7_garys-in-a-frame.mp3"]
parts = [trim(load(p)) for p in P]
def shorten_gap(x, lo, hi, cut, xf=0.006):
    """cut `cut` seconds out of the quietest stretch of the window lo..hi (seconds from the start): silence only, 6 ms crossfade, never a stretch."""
    hop = int(0.005 * SR); a, b = int(lo * SR) // hop, int(hi * SR) // hop
    e = 10 * np.log10((x[:(len(x) // hop) * hop].reshape(-1, hop) ** 2).mean(1) + 1e-12)
    w = int(cut / 0.005) + 2; best = min(range(a, b - w), key=lambda i: e[i:i + w].max()); ps = best * hop + int(0.003 * SR); n = int(cut * SR); f = int(xf * SR)
    assert e[best:best + w].max() < e.max() - 45, "no real silence in the window: " + str(e[best:best + w].max() - e.max())
    head, tail = x[:ps], x[ps + n:]; r = np.linspace(0, 1, f); head[-f:] = head[-f:] * (1 - r) + tail[:f] * r
    return np.concatenate([head, tail[f:]])
parts[0] = shorten_gap(parts[0], 0.5, 0.85, 0.10)   # the 0.2 s pause after "In this town," -> 0.1 s: line 1 ends at ~2.12 s (the gate wants <= 2.2)
for p, x in zip(P, parts): print(f"{p}: {len(x) / SR:.2f} s after trim")
GAP = np.zeros(int(0.32 * SR))
joined = np.concatenate(sum([[x, GAP] for x in parts[:-1]], []) + [parts[-1]])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", "work/voice_joined.wav"], input=joined.astype(np.float32).tobytes(), check=True)
print(f"joined {len(joined) / SR:.2f} s")
