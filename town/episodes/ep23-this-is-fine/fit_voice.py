#!/usr/bin/env python3
"""fit_voice.py: the owner's 3 voice parts (fish.audio rant voice, 17 Dec 2026) -> work/voice_joined.wav.
Trims each part's lead/tail silence, joins them with a short gap, then voicefit (cuts only in silence, max x1.08).
Then: python3 ../../../engine/voice.py work/voice_joined.wav --raw"""
import subprocess, sys
import numpy as np
sys.path.insert(0, "../../../engine")
import voicefit
SR = 48000
def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def trim(x, thr_db=-42, pad=0.04):
    hop = SR // 100; k = len(x) // hop; e = 10 * np.log10((x[:k * hop].reshape(k, hop) ** 2).mean(1) + 1e-12)
    on = np.where(e > e.max() + thr_db)[0]; a = max(0, on[0] * hop - int(pad * SR)); b = min(len(x), (on[-1] + 1) * hop + int(pad * SR))
    return x[a:b]
P = ["voice_parts/part1_in-this-town.mp3", "voice_parts/part2_the-fires-get-bigger.mp3", "voice_parts/part3_the-nurses-stopped.mp3"]
parts = [trim(load(p)) for p in P]
for p, x in zip(P, parts): print(f"{p}: {len(x) / SR:.2f} s after trim")
GAP = np.zeros(int(0.30 * SR))
joined = np.concatenate([parts[0], GAP, parts[1], GAP, parts[2]])
raw = "work/voice_joined_raw.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", raw], input=joined.astype(np.float32).tobytes(), check=True)
print(f"joined {len(joined) / SR:.2f} s")
voicefit.fit(raw, "work/voice_joined.wav", float(sys.argv[1]) if len(sys.argv) > 1 else 57.5)
print(open("work/voicefit.json").read()[:500])
