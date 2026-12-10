# TOWN ep06 (10 Dec 2026, same as ep05): the gate scores the hook on what is said in the first 5.0 s. Shrink only the SILENT gaps (< -50 dB) in the first 5.6 s
# of the fitted voice to 50 ms (5 ms fades at each cut). No word is touched, no stretch. In: work/voice_fit.wav  Out: work/voice_edit.wav
import numpy as np, subprocess, json
info = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=sample_rate,channels,codec_name", "-of", "json", "work/voice_fit.wav"], capture_output=True, text=True).stdout)["streams"][0]
sr, ch, codec = int(info["sample_rate"]), int(info["channels"]), info["codec_name"]
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "work/voice_fit.wav", "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32).reshape(-1, ch).copy()
mono = x.mean(1); win = int(sr * 0.01)
db = np.array([20 * np.log10(np.sqrt(np.mean(mono[i * win:(i + 1) * win] ** 2)) + 1e-9) for i in range(int(5.6 * sr) // win)])
runs, st = [], None
for i, d in enumerate(np.append(db, 0)):
    if d < -50 and st is None: st = i
    elif d >= -50 and st is not None:
        if i - st >= 10: runs.append((st * win, i * win))
        st = None
keep = int(0.05 * sr); fade = int(0.005 * sr); out = []; pos = 0; cut = 0
for a, b in runs:
    m = (a + b) // 2; c0, c1 = m - keep // 2 + (b - a - keep) // 2 * 0, m + keep // 2   # keep 70 ms centred in the gap
    c0 = a + keep // 2; c1 = b - keep // 2
    seg = x[pos:c0].copy(); seg[-fade:] *= np.linspace(1, 0, fade)[:, None]
    out.append(seg); pos = c1; cut += c1 - c0
    nxt = x[pos:pos + fade].copy()
rest = x[pos:].copy(); rest[:fade] *= np.linspace(0, 1, fade)[:, None]; out.append(rest)
y = np.concatenate(out).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", str(ch), "-i", "-", "-c:a", codec, "work/voice_edit.wav"], input=y.tobytes(), check=True)   # same codec as the fitted file
print("gaps", [(round(a / sr, 2), round(b / sr, 2)) for a, b in runs], "cut %.2f s" % (cut / sr), "-> %.2f s" % (len(y) / sr))
