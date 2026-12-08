#!/usr/bin/env python3
"""one linear gain on the whole mix to -14 LUFS integrated, then a click-free -1.2 dBTP lookahead limiter (dsp.limit_smooth).
8 Dec 2026 (owner: LAB-TEST 1 sounded crackly): the old limiter dropped the gain in one sample on every peak = a click each time.
The gain now ramps; this script fails if the gain ever jumps (> 0.05 dB between two samples) or the limiter works too hard (> 6 dB)."""
import sys
import numpy as np
from dsp import read_wav, write_wav, integrated, true_peak, limit_smooth, gain_jumps_db

x, _ = read_wav("work/mix.wav")
L0 = integrated(x)
x = x * 10 ** ((-14.0 - L0) / 20)
y, g = limit_smooth(x, 10 ** (-1.2 / 20), look=0.005, rel=0.12, oversample=4)
write_wav("work/final.wav", y)
gr, jump = 20 * np.log10(g.min()), gain_jumps_db(g)
busy = 100 * float((g < 10 ** (-0.5 / 20)).mean())
print(f"mix {L0:.2f} LUFS -> gain {(-14.0 - L0):+.2f} dB; final {integrated(y):.2f} LUFS, true peak {true_peak(y):.2f} dBTP, "
      f"limiter max GR {gr:.2f} dB, {busy:.1f}% of the time over 0.5 dB, largest gain step {jump:.3f} dB")
bad = []
if jump > 0.05: bad.append(f"limiter gain jumps {jump:.3f} dB between two samples (clicks; must stay <= 0.05)")
if gr < -6.0: bad.append(f"limiter pulls {gr:.1f} dB (max 6): the mix is too peaky, lower the SFX/music peaks instead of crushing them")
if bad:
    print("AUDIO RED: " + "; ".join(bad)); sys.exit(1)
