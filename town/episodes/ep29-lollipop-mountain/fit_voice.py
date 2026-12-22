#!/usr/bin/env python3
"""fit_voice.py: the owner's 7 voice parts for Ep29 (part5b = the line re-recorded on its own) (fish.audio "roblox rant" voice, 22 Dec 2026) -> work/voice_joined.wav.
Same method as Ep26: trims each part's lead/tail silence and joins them with a short gap (no stretch).
Then (the build chat): python3 ../../../engine/voice.py work/voice_joined.wav --raw ; then a fix_words.py like Ep26's."""
import subprocess
import numpy as np
SR = 48000
def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def trim(x, thr_db=-42, pad=0.04):
    hop = SR // 100; k = len(x) // hop; e = 10 * np.log10((x[:k * hop].reshape(k, hop) ** 2).mean(1) + 1e-12)
    on = np.where(e > e.max() + thr_db)[0]; a = max(0, on[0] * hop - int(pad * SR)); b = min(len(x), (on[-1] + 1) * hop + int(pad * SR))
    return x[a:b]
P = ["voice_parts/part1_in-this-town.mp3", "voice_parts/part2_biting.mp3", "voice_parts/part3_grandma.mp3",
     "voice_parts/part4_by-morning.mp3", "voice_parts/part5_middle-split.mp3", "voice_parts/part5b_grandmas-words.mp3", "voice_parts/part6_dads-tongue.mp3"]
GAIN_DB = {"voice_parts/part5b_grandmas-words.mp3": 2.0}  # recorded later, 2 dB quieter (EBU R128: -20.4 vs -18.4 LUFS for part 5)
parts = [trim(load(p)) * 10 ** (GAIN_DB.get(p, 0) / 20) for p in P]
for p, x in zip(P, parts): print(f"{p}: {len(x) / SR:.2f} s after trim")
GAP = np.zeros(int(0.32 * SR))
joined = np.concatenate(sum([[x, GAP] for x in parts[:-1]], []) + [parts[-1]])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", "work/voice_joined.wav"], input=joined.astype(np.float32).tobytes(), check=True)
print(f"joined {len(joined) / SR:.2f} s")
