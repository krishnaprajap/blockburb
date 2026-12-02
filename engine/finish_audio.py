#!/usr/bin/env python3
"""one linear gain on the whole mix to -14 LUFS integrated, then a -1 dBFS (4x oversampled) lookahead peak limiter"""
import numpy as np
from scipy import signal
from dsp import read_wav, write_wav, integrated, true_peak, SR, ns
from scipy.ndimage import maximum_filter1d

x, _ = read_wav("work/mix.wav")
L0 = integrated(x)
x = x * 10 ** ((-14.0 - L0) / 20)
ceil = 10 ** (-1.2 / 20)
up = np.abs(signal.resample_poly(x, 4, 1, axis=-1)).max(0).reshape(-1, 4).max(1)[: x.shape[1]]
pk = maximum_filter1d(up, size=2 * ns(0.004) + 1)
g = np.minimum(1.0, ceil / (pk + 1e-12))
out = np.empty_like(g); cur = 1.0; r = np.exp(-1.0 / (0.08 * SR))
for i in range(len(g)):
    cur = g[i] if g[i] < cur else g[i] + (cur - g[i]) * r
    out[i] = cur
y = x * out
write_wav("work/final.wav", y)
print(f"mix {L0:.2f} LUFS -> gain {(-14.0 - L0):+.2f} dB; final {integrated(y):.2f} LUFS, true peak {true_peak(y):.2f} dBTP, limiter max GR {20*np.log10(out.min()):.2f} dB")
