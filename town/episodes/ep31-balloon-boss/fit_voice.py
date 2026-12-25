#!/usr/bin/env python3
"""Ep31: the owner's 2 takes (one fish.audio voice, 25 Dec 2026) -> voice.wav + words, lip sync, captions. Run this alone (voice.py is not needed).
1. Cuts the spoken stage labels out ("Elf," x3, "Santa, full tantrum,", "Cut!"): every cut lies in a silence.
2. Sets the pauses the picture needs (every one under 1.5 s). No time stretch anywhere.
3. PITCH FOLLOWS THE AIR (semitones, tempo untouched): Santa is deep when full and squeaky when empty; the elf's last line is as deep as Santa's first."""
import json, subprocess, sys
import numpy as np
SR = 48000; E = "../../../engine/"
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
P = {1: load("voice_parts/p1.mp3"), 2: load("voice_parts/p2.mp3")}
def pitch(x, st):
    if not st: return x
    y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"rubberband=pitch={2 ** (st / 12):.5f}:formant=shifted:pitchq=quality", "-f", "f32le", "-"],
        input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).astype(np.float64)
    return np.pad(y, (0, max(0, len(x) - len(y))))[:len(x)]
# (take, from, to, semitones, pause after, [(word, start, end)...]) times = seconds in the take
SEG = [
 (1, 0.0, 1.98, 0, 0.30, "Santa:0:.24 is:.24:.46 a:.46:.58 balloon.:.58:.95 I:1.16:1.28 hold:1.28:1.44 the:1.44:1.56 string.:1.56:1.9"),
 (1, 2.27, 4.12, -5, 0.50, "This:2.32:2.46 cocoa's:2.46:2.92 cold.:2.92:3.3 You're:3.44:3.64 fired.:3.64:4.06"),
 (1, 4.98, 5.66, 0, 0.72, "So:5.0:5.14 I:5.14:5.24 let:5.24:5.36 go.:5.36:5.61"),
 (1, 5.86, 7.09, -3, 0.55, "You're:5.9:6.08 hired!:6.08:6.36 You're:6.46:6.62 hired!:6.62:7.03"),
 (1, 7.40, 9.00, 0, 0.30, "He:7.44:7.54 shrank.:7.54:7.94 My:8.1:8.2 sweater:8.2:8.44 got:8.44:8.62 tight.:8.62:8.94"),
 (1, 9.21, 9.80, 2, 0.72, "Head:9.26:9.42 elf!:9.42:9.74"),
 (1, 10.65, 12.12, 0, 0.30, "Turns:10.7:10.82 out,:10.82:11.04 titles:11.16:11.34 are:11.34:11.52 mostly:11.52:11.72 air.:11.72:12.07"),
 (1, 12.32, 13.17, 4, 0.72, "Lead:12.37:12.56 reindeer!:12.56:13.1"),
 (1, 13.39, 15.92, 0, 0.35, "He:13.44:13.5 came:13.5:13.66 down.:13.66:13.98 I:14.12:14.24 went:14.24:14.38 up.:14.38:14.6 We:14.82:14.9 passed:14.9:15.1 each:15.1:15.26 other:15.26:15.34 at:15.34:15.46 the:15.46:15.56 chimney.:15.56:15.84"),
 (1, 16.04, 16.94, 0, 0.42, "I:16.08:16.16 should've:16.16:16.36 stopped:16.36:16.54 there.:16.54:16.88"),
 (2, 1.44, 2.70, 6, 1.00, "Fine!:1.49:1.85 You're:2.0:2.24 Santa!:2.24:2.63"),
 (2, 3.60, 4.68, 0, 0.20, "That:3.64:3.72 was:3.72:3.82 the:3.82:3.96 last:3.96:4.12 of:4.12:4.24 his:4.24:4.34 air.:4.34:4.62"),
 (2, 4.74, 5.29, 0, 0.25, "He:4.8:4.88 landed.:4.88:5.23"),
 (2, 5.42, 6.80, 0, 0.25, "He:5.46:5.54 hadn't:5.54:5.72 seen:5.72:5.84 his:5.84:6.0 feet:6.0:6.16 in:6.16:6.32 years.:6.32:6.74"),
 (2, 6.90, 8.24, 0, 0.55, "Same:6.95:7.16 string.:7.16:7.56 Other:7.76:7.9 end.:7.9:8.17"),
 (2, 8.50, 9.52, -5, 0.10, "This:8.54:8.66 cocoa's:8.66:9.1 cold.:9.1:9.47"),
 (1, 3.41, 3.845, -5, 0.0, "You're:3.44:3.64 fi...:3.64:3.84"),   # take 2 said "fu-": the same words from take 1, cut inside "fired" (= the boss's own line)
]
out, W, SEGF, t = [], [], [], 0.0
for take, a, b, st, gap, ws in SEG:
    x = P[take][int(a * SR):int(b * SR)].copy(); n = int(0.012 * SR); x[:n] *= np.linspace(0, 1, n) if (take, a) != (1, 0.0) else 1; x[-n:] *= np.linspace(1, 0, n)
    out += [pitch(x, st), np.zeros(int(gap * SR))]; SEGF.append(round(t * 30))
    for w in ws.split():
        k, s, e = w.rsplit(":", 2); W.append({"w": k, "s": round(t + float(s) - a, 2), "e": round(t + float(e) - a, 2)})
    t += (b - a) + gap
y = np.concatenate(out); y *= 0.89 / np.abs(y).max()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", "voice.wav"], input=y.astype(np.float32).tobytes(), check=True)
END = int(round(len(y) / SR * 30)) + 3
json.dump(W, open("work/words_whisper.json", "w"), indent=1); json.dump(W, open("work/words.json", "w"), indent=1); json.dump({"duration": END / 30 - 0.03}, open("work/phrases.json", "w"))
subprocess.run([sys.executable, E + "lipsync.py", "voice.wav", "work/mouth.json"], check=True); subprocess.run([sys.executable, E + "captions.py", "work/words.json", "work/captions.ass"], check=True)
print(f"voice {len(y) / SR:.2f} s, {len(W)} words ({len(W) / (len(y) / SR):.2f}/s), END {END} = {END / 30:.2f} s\nsegment start frames {SEGF}")
print(" ".join(f"{w['w']}@{int(w['s'] * 30)}" for w in W))
