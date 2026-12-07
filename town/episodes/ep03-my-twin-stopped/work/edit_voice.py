# Voice edit for ep03 (7 Dec 2026): cut "upside-down" from line 1, a short beat after "copies you" (first sentence done by ~2 s),
# shorten long pauses so the voice fits under 59 s. Input work/voice_owner_original.wav (owner Voice FX file) + work/words_original.json, output voice_edit_voicefx.wav.
import numpy as np, wave, json
w = wave.open("work/voice_owner_original.wav"); sr = w.getframerate(); n = w.getnframes()
x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float64) / 32768.0
W = json.load(open("work/words_original.json"))
def fade(a, ms=12):
    k = int(sr * ms / 1000); a = a.copy()
    if len(a) > 2 * k: a[:k] *= np.linspace(0, 1, k); a[-k:] *= np.linspace(1, 0, k)
    return a
S = lambda t: int(round(t * sr))
sil = lambda d: np.zeros(S(d))
# 1) line 1: keep 0..1.24 ("In my town, your"), drop "upside-down" (1.10-1.75, whisper-checked: "your twin"), beat after "copies you" at 2.90
head = np.concatenate([fade(x[:S(0.80)]), sil(0.08), fade(x[S(0.93):S(1.10)]), sil(0.02), fade(x[S(1.75):S(2.90)]), sil(0.14), fade(x[S(2.90):S(3.62)])])   # comma pause 0.17 -> 0.08
rest = x[S(3.62):]   # from the pause after "die." on
# 2) shorten pauses in the rest: 10 ms RMS, silent < -42 dB (re peak), runs > 0.30 s -> target (default 0.24 s)
hop = S(0.01); e = np.array([np.sqrt(np.mean(rest[i:i + hop] ** 2)) for i in range(0, len(rest) - hop, hop)])
q = 20 * np.log10(e + 1e-9) < -40
keep = {"Why?": 0.36, "days.": 0.30, "Alone.": 0.42, "now.": 0.32, "die.": 0.22, "3:12.": 0.30, "YOU.": 0.28}
def target(t):   # t = absolute time (s, original file) where the pause starts: the word just before it decides
    prev = max((v for v in W if v["e"] <= t + 0.12), key=lambda v: v["e"], default=None)
    if prev and prev["w"] == "die." and prev["e"] > 59: return 0.50   # before "Mine stopped so I wouldn't."
    return keep.get(prev["w"], 0.20) if prev else 0.20
out, i, cut, runs = [], 0, 0.0, 0
j = 0
while j < len(q):
    if q[j]:
        k = j
        while k < len(q) and q[k]: k += 1
        d = (k - j) * 0.01
        if d > 0.24:
            t0 = 3.62 + j * 0.01; tg = target(t0)
            if d > tg:
                a, b = j * hop, k * hop; m = S(tg / 2)
                out.append(fade(rest[i:a + m], 6)); i = b - m; cut += d - tg; runs += 1
        j = k
    else: j += 1
out.append(rest[i:])
y = np.concatenate([head] + out)
y = np.concatenate([y, sil(0.05)])
wo = wave.open("voice_edit_voicefx.wav", "w"); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(sr)
wo.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); wo.close()
print(f"line1 {len(head)/sr:.2f} s, shortened {runs} pauses by {cut:.2f} s, total {len(y)/sr:.2f} s (was {n/sr:.2f})")
