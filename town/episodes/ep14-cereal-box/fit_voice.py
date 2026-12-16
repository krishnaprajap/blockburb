#!/usr/bin/env python3
"""fit_voice.py: join the owner's 3 takes (16 Dec 2026, fish.audio rant voice) -> work/voice_joined.wav. Cuts only in silence, 0.30 s between takes,
no stretch at all. Then: python3 ../../../engine/voice.py work/voice_joined.wav --raw"""
import sys
import numpy as np
sys.path.insert(0, "../../../engine")
import voicefit
SR = voicefit.SR
parts = []
for i in (1, 2, 3):
    x = voicefit._load(f"work/take{i}.mp3")
    P, _ = voicefit.pauses(x)
    a = P[0][1] if P and P[0][0] == 0 else 0
    b = P[-1][0] if P and P[-1][1] >= len(x) - SR // 100 else len(x)
    x = x[max(0, a - int(0.03 * SR)): min(len(x), b + int(0.12 * SR))]
    n = int(SR * 0.008); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    parts += [x, np.zeros(int(0.30 * SR))]
y = np.concatenate(parts[:-1])
voicefit._save("work/voice_joined.wav", y)
print(f"joined {len(y) / SR:.2f} s")
