#!/usr/bin/env python3
"""videocheck.py out/<title>.mp4 : the FINAL video check (run in the episode folder; finish.sh runs it on the PC after every render).
Writes out/videocheck.txt and prints a red DON'T POST / green READY banner. Checks:
  format 1080x1920, 30 fps, H.264 yuv420p, AAC 48 kHz | length = episode.json frames, audio as long as the video
  loudness -14 +-1.5 LUFS, true peak <= -0.5 dBTP | no black frames, no freeze >= 1 s (except the end card)
  frames/ complete (no gaps, no broken files, none older than story.js) | video frames = frames/fNNNN.jpg (not shifted, not stale)
  captions burned in where words are spoken and inside the video | the voice in the video lines up with the voice file (+-1 frame)
Plain ASCII output on purpose (Windows console)."""
import json, os, re, subprocess, sys
import numpy as np
from PIL import Image

OUT = sys.argv[1] if len(sys.argv) > 1 else None
P, N = [], []
run = lambda a: subprocess.run(a, capture_output=True, text=True, encoding="utf-8", errors="replace")
ep = json.load(open("episode.json")) if os.path.exists("episode.json") else {}
NF = int(ep.get("frames") or 0)
clean = bool(OUT and OUT.endswith("-clean.mp4"))
if not OUT or not os.path.exists(OUT): print(f"no video: {OUT}"); sys.exit(1)

# ---- format + length
pr = json.loads(run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", OUT]).stdout or "{}")
vs = next((s for s in pr.get("streams", []) if s.get("codec_type") == "video"), {}); au = next((s for s in pr.get("streams", []) if s.get("codec_type") == "audio"), {})
if (vs.get("width"), vs.get("height")) != (1080, 1920): P.append(f"size is {vs.get('width')}x{vs.get('height')} (must be 1080x1920)")
if vs.get("r_frame_rate") != "30/1": P.append(f"frame rate {vs.get('r_frame_rate')} (must be 30/1)")
if vs.get("codec_name") != "h264" or vs.get("pix_fmt") != "yuv420p": P.append(f"video codec {vs.get('codec_name')} {vs.get('pix_fmt')} (must be h264 yuv420p)")
if not au: P.append("no audio track")
elif au.get("codec_name") != "aac" or au.get("sample_rate") != "48000": P.append(f"audio {au.get('codec_name')} {au.get('sample_rate')} Hz (must be aac 48000)")
vn = int(vs.get("nb_frames") or 0); vd = float(vs.get("duration") or 0); ad = float(au.get("duration") or 0)
if NF and vn != NF: P.append(f"video has {vn} frames, episode.json says {NF}")
if au and abs(ad - vd) > 0.1: P.append(f"audio is {ad:.2f} s, video is {vd:.2f} s")
if os.path.getsize(OUT) < 1_000_000: P.append(f"file is only {os.path.getsize(OUT) // 1000} KB (broken encode?)")

# ---- loudness, black, freeze
lo = run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr
summ = lo[lo.rfind("Summary:"):] if "Summary:" in lo else ""
mI = re.search(r"I:\s+(-?[\d.]+) LUFS", summ); mP = re.search(r"True peak:\s+Peak:\s+(-?[\d.]+|-inf) dBFS", summ)
I = float(mI.group(1)) if mI else None; TP = float(mP.group(1)) if mP and mP.group(1) != "-inf" else None
if I is None or not -15.5 <= I <= -12.5: P.append(f"loudness {I} LUFS (must be -14 +-1.5)")
if TP is not None and TP > -0.5: P.append(f"true peak {TP} dBTP (max -0.5: clipping on phones)")
fz = run(["ffmpeg", "-hide_banner", "-i", OUT, "-vf", "freezedetect=n=0.002:d=1.0,blackdetect=d=0.1:pix_th=0.10", "-an", "-f", "null", "-"]).stderr
for m in re.finditer(r"black_start:\s*([\d.]+)\s+black_end:\s*([\d.]+)", fz): P.append(f"black frames {float(m.group(1)):.2f}-{float(m.group(2)):.2f} s")
for m in re.finditer(r"freeze_start:\s*([\d.]+)", fz):
    s = float(m.group(1))
    if s < vd - 1.1: P.append(f"picture frozen for 1 s+ from {s:.2f} s (dead shot or missing frames)")

# ---- frames folder
fr = sorted(f for f in os.listdir("frames") if re.match(r"f\d{4}\.jpg$", f)) if os.path.isdir("frames") else []
idx = {int(f[1:5]) for f in fr}
if not os.path.isdir("frames"): N.append("note: no frames/ folder here (frame checks skipped; they run on the PC)")
elif NF:
    miss = [i for i in range(NF) if i not in idx]
    if miss: P.append(f"frames/ is missing {len(miss)} frames (first f{miss[0]:04d})")
    extra = [i for i in idx if i >= NF]
    if extra: N.append(f"note: frames/ has {len(extra)} old frames past the end (ignored)")
small = [f for f in fr if int(f[1:5]) < (NF or 1e9) and os.path.getsize("frames/" + f) < 2000]
if small: P.append(f"{len(small)} broken frame files (first {small[0]})")
if os.path.exists("story.js") and fr:
    t = os.path.getmtime("story.js"); old = [f for f in fr if int(f[1:5]) < (NF or 1e9) and os.path.getmtime("frames/" + f) < t]
    if old: P.append(f"{len(old)} frames are older than story.js (rendered before the last change: render again, not -FinishOnly)")

# ---- video frames vs frames/ (shift, stale) + captions burned in
W = json.load(open("work/words.json")) if os.path.exists("work/words.json") else []
K = sorted({k for k in [0, NF // 4, NF // 2, 3 * NF // 4, NF - 2] if 0 < k + 1 < NF} | {min(NF - 2, max(1, round((w["s"] + w["e"]) / 2 * 30))) for w in (W[:1] + W[len(W) // 2: len(W) // 2 + 1] + W[-1:])}) if NF > 2 else []
if K and fr:
    sel = "+".join(f"eq(n\\,{k})" for k in K); tmp = "work/vc"; os.makedirs(tmp, exist_ok=True)
    for f in os.listdir(tmp): os.remove(os.path.join(tmp, f))
    r = run(["ffmpeg", "-y", "-loglevel", "error", "-i", OUT, "-vf", f"select='{sel}',scale=270:480", "-fps_mode", "passthrough", f"{tmp}/v%02d.png"])
    if r.returncode: run(["ffmpeg", "-y", "-loglevel", "error", "-i", OUT, "-vf", f"select='{sel}',scale=270:480", "-vsync", "0", f"{tmp}/v%02d.png"])
    vids = sorted(os.listdir(tmp))
    ld = lambda p: np.asarray(Image.open(p).convert("L").resize((270, 480)), dtype=np.float32)
    band = lambda a: np.concatenate([a[: int(0.45 * 480)].ravel(), a[int(0.76 * 480):].ravel()])  # outside the caption band
    for k, v in zip(K, vids):
        a = ld(os.path.join(tmp, v)); dd = {}
        for j in (k - 1, k, k + 1):
            if os.path.exists(f"frames/f{j:04d}.jpg"): dd[j] = np.abs(band(a) - band(ld(f"frames/f{j:04d}.jpg"))).mean()
        if k in dd and dd[k] > 6: P.append(f"video frame {k} does not match frames/f{k:04d}.jpg (diff {dd[k]:.1f}: stale or wrong frames)")
        elif k in dd and min(dd, key=dd.get) != k and dd[k] - min(dd.values()) > 1.0: P.append(f"video frame {k} looks like frame {min(dd, key=dd.get)} (picture shifted by a frame)")
        t = k / 30
        if W and not clean and any(w["s"] <= t <= w["e"] for w in W) and os.path.exists(f"frames/f{k:04d}.jpg"):
            c = lambda x: x[int(0.645 * 480): int(0.705 * 480), int(0.25 * 270): int(0.75 * 270)]
            if np.abs(c(a) - c(ld(f"frames/f{k:04d}.jpg"))).mean() < 8: P.append(f"no captions on screen at {t:.2f} s while a word is spoken")
ass = open("work/captions.ass", encoding="utf-8").read() if os.path.exists("work/captions.ass") else ""
ends = [sum(float(x) * m for x, m in zip(l.split(",")[2].split(":"), (3600, 60, 1))) for l in ass.splitlines() if l.startswith("Dialogue:")]
if ends and max(ends) > vd + 0.05: P.append(f"captions run past the end ({max(ends):.2f} s > {vd:.2f} s)")

# ---- voice lined up (cross-correlation of the voice file with the video's audio, first 12 s)
vf = next((f for f in ("work/voice28.wav", "voice.wav") if os.path.exists(f)), None)
pcm = lambda src: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-t", "12", "-ac", "1", "-ar", "8000", "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
if vf and au:
    x, y = pcm(vf), pcm(OUT); n = min(len(x), len(y))
    if n > 8000:
        x, y = x[:n] - x[:n].mean(), y[:n] - y[:n].mean(); L = 1 << int(np.ceil(np.log2(2 * n)))
        cc = np.fft.irfft(np.fft.rfft(y, L) * np.conj(np.fft.rfft(x, L)), L); lim = 4000
        c2 = np.concatenate([cc[-lim:], cc[: lim + 1]]); lag = (int(np.argmax(np.abs(c2))) - lim) / 8000
        st = np.abs(c2).max() / (np.linalg.norm(x) * np.linalg.norm(y) + 1e-9)
        if st < 0.2: P.append(f"can't find the voice in the video's sound (match {st:.2f}): wrong voice file or muted")
        elif abs(lag) > 0.04: P.append(f"voice is {lag * 1000:+.0f} ms off the picture (max 40)")
        else: N.append(f"note: voice lined up ({lag * 1000:+.0f} ms, match {st:.2f})")
N.append(f"note: {vn} frames, {vd:.2f} s, {I} LUFS, true peak {TP} dBTP")

txt = "\n".join(N + P + [f"{len(P)} problems"])
open("out/videocheck.txt", "w", encoding="utf-8").write(("RED\n" if P else "GREEN\n") + txt + "\n")
print(txt)
if P: print(f"\033[41;97m VIDEO CHECK: {len(P)} PROBLEMS - DON'T POST. Send Claude a screenshot of this. \033[0m")
else: print("\033[42;30m VIDEO CHECK: all good - ready to post. \033[0m")
