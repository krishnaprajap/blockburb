"""grab.py - runs on the owner's PC through research.cmd (YouTube blocks Claude's cloud machine, not a home PC).

Two sources, the same results:
  research-videos/  (repo root, gitignored) video files the owner already has: any name, any subfolder (a subfolder's
                    name = the channel). Results -> hq/script-school/viral/local/. The videos never leave the PC.
  targets.txt       YouTube ids, or links (YouTube, Instagram reels, TikTok). Results -> hq/script-school/viral/raw/ (downloaded small, deleted right after).
Per video:
  <id>.info.json   title, channel, length (YouTube also: views, likes, comments, upload date, description, tags)
  <id>.txt         the transcript, one line per sentence with its time   (Whisper on this PC: YouTube's own
  <id>.words.json  every word with its start/end time                      caption server answers 429 to downloaders)
  <id>.jpg         contact sheet: the first 5 s frame by frame (the hook) + one frame every 5 s (the story)
  <id>.f0.jpg      frame 0, big: the hook text, the face, the composition
  <id>.shots.jpg   the animation: the first 2 s densely, then every shot as its first | last frame (+ the camera move)
  <id>.shots.json  every cut, each shot's length, camera move (zoom/pan per second), light + colour; the sound in 0-3 s
and index.tsv (one line per video). Done videos are skipped, so running it again only does what is missing.
(YouTube videos done before the shot finder, 10 Dec 2026, have no f0/shots files and are not downloaded again for them.)

  python engine/research/grab.py                    # research-videos/ + everything in targets.txt
  python engine/research/grab.py --browser firefox  # only if a site asks to sign in (uses that browser's login)
  python engine/research/grab.py --study a.mp4 ... [--out DIR] [--no-transcript]   # any files, e.g. our own renders
  python engine/research/grab.py --selftest [audio] # offline check (no YouTube): targets, sheets, cut + camera finder
"""
import argparse, hashlib, json, os, random, re, shutil, statistics, subprocess, sys, tempfile, time, unicodedata, zipfile
from pathlib import Path

os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")      # the repo's Whisper note (setup.sh)
ROOT = Path(__file__).resolve().parents[2]
TARGETS = Path(__file__).with_name("targets.txt")
OUT = ROOT / "hq" / "script-school" / "viral" / "raw"
VIDEOS = ROOT / "research-videos"                     # the owner's own video files (gitignored: never pushed)
FOLDERS = Path(__file__).with_name("videos.txt")      # more folders of the owner's videos (e.g. ~/Downloads/...)
LOCAL = ROOT / "hq" / "script-school" / "viral" / "local"
VIDEO_EXT = (".mp4", ".mov", ".m4v", ".webm", ".mkv", ".avi", ".3gp", ".ts", ".flv", ".wmv", ".mpg", ".mpeg", ".m2ts", ".mts", ".ogv")
MODEL = "small.en"                                    # ~500 MB, downloaded once; runs on the CPU
HOOK_TIMES = [0, 0.5, 1, 1.5, 2, 3, 4, 5]             # the first 5 s, big thumbs
STORY_STEP = 5                                        # then one small thumb every 5 s
BIG, SMALL, PER_ROW = (180, 320), (120, 213), 12      # sheet = 1440 px wide
KEEP = ("id", "title", "channel", "channel_id", "channel_follower_count", "view_count", "like_count",
        "comment_count", "duration", "upload_date", "description", "tags", "webpage_url")
# The animation (shots.*): every frame at 30 fps, tiny and grey, is enough to find the cuts and the camera moves.
AFPS, AW, AH = 30, 72, 128
# A cut = the picture jumps: mean change >= 10 (of 255), >= 4x the frames around it, >= 40% of the pixels change.
# Measured on our ep06 (30 known cuts, a dark episode): cuts 21-90 / 7.5-55x / 61-98%; everything else <= 6.1 / 3.0x / 15%.
CUT_DIFF, CUT_RATIO, CUT_SHARE = 10.0, 4.0, 0.4
STRIP = [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1.0, 1.3, 1.6, 2.0]   # the first 2 s, densely: pop-ins, punch-ins, the first cut
THUMB, SHOTS_PER_ROW, MAX_SHOTS = (108, 192), 5, 100        # shot sheet = 1100 px wide
LOCAL_FILES = ("info.json", "txt", "jpg", "f0.jpg", "shots.json", "shots.jpg")

try: sys.stdout.reconfigure(errors="replace")
except Exception: pass


def say(*a): print(*a, flush=True)


def first_line(e): return (str(e).strip().splitlines() or ["?"])[0][:180]
def is_429(msg): m = msg.lower(); return "429" in m or "too many requests" in m
def is_bot(msg): m = msg.lower(); return any(k in m for k in ("not a bot", "sign in to confirm", "login required", "log in", "--cookies"))


def tempdir():
    try: return tempfile.TemporaryDirectory(ignore_cleanup_errors=True)   # Windows: never stop on a locked temp file
    except TypeError: return tempfile.TemporaryDirectory()


YT = re.compile(r"(?:youtu\.be/|youtube\.com/(?:shorts/|watch\?v=|embed/|live/))([A-Za-z0-9_-]{11})")


def target(s):
    """A targets.txt line's first field (a YouTube id or a link) -> (file name key, url); key None = not understood."""
    if re.fullmatch(r"[A-Za-z0-9_-]{11}", s): return s, f"https://www.youtube.com/shorts/{s}"
    m = YT.search(s)
    if m: return m.group(1), f"https://www.youtube.com/shorts/{m.group(1)}"
    m = re.search(r"instagram\.com/(?:[^/?#]+/)?(?:reels?|p|tv)/([A-Za-z0-9_-]+)", s)
    if m: return "ig_" + m.group(1), s
    m = re.search(r"tiktok\.com/.*?/video/(\d+)", s)
    if m: return "tt_" + m.group(1), s
    if s.startswith("http"): return "web_" + hashlib.sha1(s.encode()).hexdigest()[:10], s   # short links etc.: yt-dlp follows them
    return None, s


def read_targets(path=TARGETS):
    out = []
    for line in path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if not s or s.startswith("#"): continue
        parts = [p.strip() for p in s.split("|")]
        key, url = target(parts[0])
        out.append((key, url, parts[-1]))
    return out


class Quiet:   # yt-dlp's own messages off: one clear line per video instead
    def debug(self, m): pass
    def info(self, m): pass
    def warning(self, m): pass
    def error(self, m): pass


def ydl_opts(tmp, browser=None):
    o = {"quiet": True, "no_warnings": True, "noprogress": True, "noplaylist": True, "logger": Quiet(),
         "color": {"stdout": "no_color", "stderr": "no_color"},
         "retries": 3, "extractor_retries": 2, "sleep_interval_requests": 0.75, "socket_timeout": 30,
         "js_runtimes": {"node": {}, "deno": {}}, "remote_components": ["ejs:github"],
         "format": "bv*[height<=640]+ba/b[height<=640]/bv*+ba/b",
         "outtmpl": {"default": str(Path(tmp) / "video.%(ext)s")}}
    if browser: o["cookiesfrombrowser"] = (browser,)
    return o


def frame(video, t, dest):
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1",
                        "-q:v", "3", str(dest)], capture_output=True)
    return dest if r.returncode == 0 and dest.exists() and dest.stat().st_size > 0 else None


def font(size=16):
    from PIL import ImageFont
    try: return ImageFont.load_default(size=size)
    except TypeError: return ImageFont.load_default()


def tag(d, x, y, text, f, fill=(255, 230, 0)):
    w = d.textlength(text, font=f) if hasattr(d, "textlength") else 8 * len(text)
    d.rectangle([x, y, x + w + 6, y + 18], fill=(0, 0, 0))
    d.text((x + 3, y + 1), text, fill=fill, font=f)


def make_sheet(video, duration, header, dest, tmp):
    from PIL import Image, ImageDraw, ImageOps
    f = font(16)
    duration = float(duration or 0)
    hook = [t for t in HOOK_TIMES if not duration or t < duration - 0.05]
    story = [float(t) for t in range(10, int(duration) + 1, STORY_STEP) if t < duration - 0.3]
    if duration > 10 and (not story or duration - 0.4 - story[-1] > 1.5): story.append(round(duration - 0.4, 1))
    shots = []
    for i, t in enumerate(hook): shots.append((t, BIG, frame(video, t, Path(tmp) / f"h{i:02d}.jpg")))
    for i, t in enumerate(story): shots.append((t, SMALL, frame(video, t, Path(tmp) / f"s{i:03d}.jpg")))
    shots = [s for s in shots if s[2]]
    if not shots: return False
    W, top = BIG[0] * len(HOOK_TIMES), 34
    small_rows = -(-sum(1 for s in shots if s[1] == SMALL) // PER_ROW)
    H = top + BIG[1] + small_rows * SMALL[1]
    sheet = Image.new("RGB", (W, H), (20, 20, 20))
    d = ImageDraw.Draw(sheet)
    d.text((8, 8), header.encode("ascii", "ignore").decode()[:150], fill=(255, 255, 255), font=f)
    bx = sx = sy = 0
    for t, size, path in shots:
        with Image.open(path) as src: im = ImageOps.pad(src.convert("RGB"), size, color=(20, 20, 20))
        if size == BIG: x, y = bx * BIG[0], top; bx += 1
        else:
            x, y = sx * SMALL[0], top + BIG[1] + sy * SMALL[1]; sx += 1
            if sx == PER_ROW: sx, sy = 0, sy + 1
        sheet.paste(im, (x, y))
        label = f"{t:g}s"
        d.rectangle([x, y, x + 9 * len(label) + 6, y + 20], fill=(0, 0, 0))
        d.text((x + 3, y + 2), label, fill=(255, 230, 0), font=f)
    sheet.save(dest, quality=70)
    return True


_model = None
def whisper():
    global _model
    if _model is None:
        from faster_whisper import WhisperModel
        say(f"  loading the speech-to-text model ({MODEL}; the first time it downloads ~500 MB)...")
        _model = WhisperModel(MODEL, device="cpu", compute_type="int8")
    return _model


def stamp(t): return f"{int(t // 60)}:{t % 60:04.1f}"


def audio16k(media):
    """The sound as 16 kHz mono floats, decoded by ffmpeg (faster-whisper's own decoder breaks on new PyAV versions)."""
    import numpy as np
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(media), "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                       capture_output=True)
    if r.returncode != 0: raise RuntimeError("ffmpeg could not read the sound: " + r.stderr.decode(errors="replace")[:200])
    return np.frombuffer(r.stdout, dtype=np.float32).copy()


def transcribe(media, base, audio=None):
    """<base>.words.json (every word with its time) + <base>.txt (one line per sentence). Returns the word count."""
    segs, _ = whisper().transcribe(audio16k(media) if audio is None else audio, language="en", word_timestamps=True,
                                   condition_on_previous_text=False)
    out, lines, n = [], [], 0
    for s in segs:
        words = [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2), "p": round(w.probability, 2)}
                 for w in (s.words or [])]
        n += len(words)
        out.append({"s": round(s.start, 2), "e": round(s.end, 2), "text": s.text.strip(), "words": words})
        lines.append(f"[{stamp(s.start)}] {s.text.strip()}")
    Path(f"{base}.words.json").write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    Path(f"{base}.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    return n


# ---------------------------------------------------------------- the animation: cuts, camera, light, first sound
def gray_frames(video):
    """Every frame at 30 fps as a tiny grey picture: array (frames, 128, 72) of 0-255."""
    import numpy as np
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-an", "-sn", "-vf",
                        f"fps={AFPS},scale={AW}:{AH}:flags=area,format=gray", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                       capture_output=True)
    n = len(r.stdout) // (AW * AH)
    if r.returncode != 0 or n < 2: raise RuntimeError("ffmpeg could not read the picture: " + r.stderr.decode(errors="replace")[:200])
    return np.frombuffer(r.stdout[: n * AW * AH], np.uint8).reshape(n, AH, AW)


def find_cuts(g):
    """(cuts, flashes, change, share): cuts = frame numbers where a new shot starts; a flash = the picture jumps and
    comes straight back within 5 frames (an effect, not a cut); change/share = per frame: mean change, share of pixels."""
    import numpy as np
    f = g.astype(np.int16)
    d = np.abs(np.diff(f, axis=0))
    diff, share = d.mean(axis=(1, 2)), (d > 6).mean(axis=(1, 2))
    n, cuts, flashes, i = len(diff), [], 0, 0
    while i < n:
        around = np.concatenate([diff[max(0, i - 6):i], diff[i + 1:min(n, i + 7)]])
        base = float(np.median(around)) if len(around) else 0.0
        if diff[i] >= CUT_DIFF and diff[i] >= CUT_RATIO * (base + 1) and share[i] >= CUT_SHARE:
            back = min(((float(np.abs(f[i] - f[i + k]).mean()), k) for k in range(2, 6) if i + k < len(f)), default=(1e9, 0))
            if back[0] < 0.35 * diff[i]:
                flashes += 1; i += back[1]; continue
            if not cuts or i + 1 - cuts[-1] >= 6:          # a flash between two shots = one cut
                cuts.append(i + 1)
        i += 1
    return cuts, flashes, diff, share


def cam_move(a, b):
    """The camera move that best turns grey frame a into grey frame b: zoom (1.05 = 5% closer), dx/dy in pixels of the
    72x128 frame (dx > 0 = the camera turns right, dy > 0 = down), the error before (still) and after the move (fit)."""
    import numpy as np
    from PIL import Image
    H, W = a.shape; m = 14
    tb = b[m:H - m, m:W - m].astype(np.float32); th, tw = tb.shape
    A, cache = Image.fromarray(np.ascontiguousarray(a)), {}
    def err(s, dx, dy):
        if s not in cache:
            w2, h2 = round(W * s), round(H * s)
            cache[s] = (np.asarray(A.resize((w2, h2), Image.BILINEAR), np.float32), (w2 - W) // 2, (h2 - H) // 2)
        im, ox, oy = cache[s]
        y0, x0 = oy + m + dy, ox + m + dx
        if y0 < 0 or x0 < 0 or y0 + th > im.shape[0] or x0 + tw > im.shape[1]: return 1e9
        return float(np.abs(im[y0:y0 + th, x0:x0 + tw] - tb).mean())
    grid = {}
    def look_at(keys):
        for k in keys:
            if k not in grid: grid[k] = err(*k)
    look_at((s, dx, dy) for s in (0.88, 0.91, 0.94, 0.97, 1.0, 1.03, 1.06, 1.09, 1.12)
            for dx in range(-12, 13, 3) for dy in range(-12, 13, 3))
    s0, x0, y0 = min(grid, key=grid.get)
    look_at((round(s0 + ds, 3), x0 + ex, y0 + ey) for ds in (-0.02, -0.01, 0, 0.01, 0.02) for ex in (-1, 0, 1) for ey in (-1, 0, 1))
    _, px, py = min((k for k in grid if k[0] == 1.0), key=grid.get)
    look_at((1.0, px + ex, py + ey) for ex in (-2, -1, 0, 1, 2) for ey in (-2, -1, 0, 1, 2))
    zs = min((k for k in grid if k[1] == 0 and k[2] == 0), key=grid.get)[0]
    look_at((round(zs + ds, 3), 0, 0) for ds in (-0.02, -0.01, 0.01, 0.02))
    best = min(grid, key=grid.get); e = grid[best]
    pan_only = min((k for k in grid if k[0] == 1.0), key=grid.get)
    zoom_only = min((k for k in grid if k[1] == 0 and k[2] == 0), key=grid.get)
    for simple in [(1.0, 0, 0)] + sorted([pan_only, zoom_only], key=grid.get):   # the simplest move that explains it
        if grid[simple] <= 1.05 * e + 0.1: best = simple; break
    s, dx, dy = best; e = grid[best]; still = grid[(1.0, 0, 0)]
    return {"zoom": s, "dx": dx, "dy": dy, "still": round(still, 2), "fit": round(e, 2)}


def pick_frames(video, idx, size=THUMB):
    """The frames with these numbers (30 fps, the same count as gray_frames) as small RGB pictures, in one pass."""
    from PIL import Image
    w, h = size; want = set(idx); got = {}; need = w * h * 3
    if not want: return got
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(video), "-an", "-sn", "-vf",
                          f"fps={AFPS},scale={w}:{h}:force_original_aspect_ratio=decrease,pad={w}:{h}:(ow-iw)/2:(oh-ih)/2",
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    try:
        i, last = 0, max(want)
        while i <= last:
            buf = p.stdout.read(need)
            if len(buf) < need: break
            if i in want: got[i] = Image.frombytes("RGB", (w, h), buf)
            i += 1
    finally:
        p.stdout.close(); p.kill(); p.wait()
    return got


def look(ims):
    """Light + colour of a shot (0-255): brightness, contrast, saturation, warm (red minus blue)."""
    from PIL import ImageStat
    vals = []
    for im in ims:
        L = ImageStat.Stat(im.convert("L")); S = ImageStat.Stat(im.convert("HSV").split()[1]); r, _, b = ImageStat.Stat(im).mean
        vals.append((L.mean[0], L.stddev[0], S.mean[0], r - b))
    m = [sum(v[k] for v in vals) / len(vals) for k in range(4)]
    return {"luma": round(m[0]), "contrast": round(m[1]), "sat": round(m[2]), "warm": round(m[3])}


def audio_head(audio, sr=16000):
    """The sound in the first 3 s: loudness every 50 ms (dBFS), when it starts (> -35 dB), the loudest 50 ms in 0-0.5 s."""
    import numpy as np
    if audio is None or not len(audio): return None
    step, db = sr // 20, []
    for k in range(60):
        c = audio[k * step:(k + 1) * step].astype(np.float64)
        if not len(c): break
        db.append(round(float(20 * np.log10(np.sqrt(np.mean(c ** 2)) + 1e-9)), 1))
    return {"rms50": db, "first_sound": next((round(k * 0.05, 2) for k, v in enumerate(db) if v > -35), None),
            "peak_0_05": max(db[:10]) if db else None}


def cam_text(s):
    if not s.get("cam"): return ""
    out, z, sec = [], s["zoom"], max(s["over_s"], 1e-9)
    if z >= 1.02: out.append(f"in {round((z - 1) * 100 / sec)}%/s")
    elif z <= 0.98: out.append(f"out {round((1 - z) * 100 / sec)}%/s")
    if abs(s["pan_x"]) >= 2.7: out.append("pan " + ("R" if s["pan_x"] > 0 else "L"))
    if abs(s["pan_y"]) >= 1.5: out.append("tilt " + ("D" if s["pan_y"] > 0 else "U"))
    return "CAM " + " ".join(out)


def make_shot_sheet(strip, shots, frames, header, dest):
    from PIL import Image, ImageDraw
    f, tw, th, gap = font(14), THUMB[0], THUMB[1], 4
    cell = 2 * tw + gap; W = SHOTS_PER_ROW * cell; top = 30
    show = shots[:MAX_SHOTS]; rows = -(-len(show) // SHOTS_PER_ROW)
    y0 = top + th + 30
    H = y0 + rows * (th + gap) + (24 if len(shots) > MAX_SHOTS else 0)
    sheet = Image.new("RGB", (W, H), (20, 20, 20)); d = ImageDraw.Draw(sheet)
    d.text((8, 7), header.encode("ascii", "ignore").decode()[:160], fill=(255, 255, 255), font=f)
    step = W // len(strip)
    for j, (t, i) in enumerate(strip):
        if i in frames: sheet.paste(frames[i], (j * step, top))
        tag(d, j * step, top, f"{t:g}s", f)
    d.text((8, top + th + 8), "every shot: its first | last frame.   #n start +length.   CAM = the camera moves (in/out = zoom, %/s)",
           fill=(170, 170, 170), font=f)
    for k, s in enumerate(show):
        x, y = (k % SHOTS_PER_ROW) * cell, y0 + (k // SHOTS_PER_ROW) * (th + gap)
        for j, i in enumerate((s["f1"], s["f2"])):
            if i in frames: sheet.paste(frames[i], (x + j * tw, y))
        tag(d, x, y, f"#{s['n']} {s['s']:.1f}s +{s['len']:.1f}", f)
        if cam_text(s): tag(d, x, y + th - 19, cam_text(s), f, fill=(120, 230, 255))
    if len(shots) > MAX_SHOTS: d.text((8, H - 20), f"+{len(shots) - MAX_SHOTS} more shots (in shots.json)", fill=(255, 255, 255), font=f)
    sheet.save(dest, quality=65)


def study(media, base, title, audio=None):
    """The animation of one video -> <base>.shots.json, <base>.shots.jpg, <base>.f0.jpg. Returns ('34 shots', seconds)."""
    import numpy as np
    g = gray_frames(media)
    n = len(g); dur = n / AFPS
    cuts, flashes, diff, _ = find_cuts(g)
    edges, shots = [0] + cuts + [n], []
    for k, (a, b) in enumerate(zip(edges, edges[1:])):
        ln = b - a; pad = int(0.15 * ln); mid = (a + b) // 2
        s = {"n": k + 1, "s": round(a / AFPS, 2), "len": round(ln / AFPS, 2), "f1": a + pad, "f2": max(a + pad, b - 1 - pad),
             "motion": round(float(np.median(diff[a:b - 1])), 2) if b - 1 > a else 0.0}
        c1, c2 = max(a + pad, mid - 15), min(b - 1 - pad, mid + 15)      # the camera: over ~1 s in the middle of the shot
        if c2 - c1 >= 4:
            c = cam_move(g[c1], g[c2])
            moves = c["still"] >= 1.0 and c["fit"] <= 0.85 * c["still"] and (abs(c["zoom"] - 1) >= 0.02 or abs(c["dx"]) >= 2 or abs(c["dy"]) >= 2)
            s.update({"cam": bool(moves), "zoom": c["zoom"], "pan_x": round(100 * c["dx"] / AW, 1), "pan_y": round(100 * c["dy"] / AH, 1),
                      "over_s": round((c2 - c1) / AFPS, 2), "err": [c["still"], c["fit"]]})
        shots.append(s)
    strip = [(t, min(n - 1, round(t * AFPS))) for t in STRIP if t * AFPS < n]
    frames = pick_frames(media, {i for _, i in strip} | {s["f1"] for s in shots[:MAX_SHOTS]} | {s["f2"] for s in shots[:MAX_SHOTS]})
    for s in shots:
        ims = [frames[i] for i in (s["f1"], s["f2"]) if i in frames]
        if ims: s.update(look(ims))
    lens, cams = [s["len"] for s in shots], [s for s in shots if "cam" in s]
    def wavg(k):
        w = [(s[k], s["len"]) for s in shots if k in s]
        return round(sum(v * l for v, l in w) / sum(l for _, l in w)) if w else None
    st = {"shots": len(shots), "avg_len": round(dur / len(shots), 2), "median_len": round(statistics.median(lens), 2),
          "longest": max(lens), "first_cut": round(cuts[0] / AFPS, 2) if cuts else None,
          "cuts_0_3": sum(1 for c in cuts if c < 3 * AFPS), "flashes": flashes,
          "cam_moves": round(sum(1 for s in cams if s["cam"]) / len(cams), 2) if cams else None,
          "luma": wavg("luma"), "contrast": wavg("contrast"), "sat": wavg("sat"), "warm": wavg("warm")}
    out = {"title": title, "fps": AFPS, "frames": n, "seconds": round(dur, 2), "stats": st,
           "cuts": [round(c / AFPS, 3) for c in cuts], "shots": shots, "audio": audio_head(audio),
           "change10": [round(float(diff[i:i + 3].max()), 1) for i in range(0, len(diff), 3)]}
    Path(f"{base}.shots.json").write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    head = (f"{title[:70]} | {dur:.1f}s | {st['shots']} shots, avg {st['avg_len']:.1f}s | first cut {st['first_cut']}s | "
            f"{st['cuts_0_3']} cuts in 0-3s | camera moves in {round(100 * (st['cam_moves'] or 0))}% | {flashes} flashes")
    make_shot_sheet(strip, shots, frames, head, Path(f"{base}.shots.jpg"))
    big = pick_frames(media, [0], (540, 960)).get(0)
    if big: big.save(f"{base}.f0.jpg", quality=80)
    return f"{st['shots']} shots", dur


# ---------------------------------------------------------------- the owner's own video files (research-videos/)
def probe(path):
    """Length, size, fps, title/comment tags and whether there is sound (ffprobe; blanks if it is missing)."""
    out = {"duration": 0.0, "width": None, "height": None, "fps": 0.0, "title": "", "comment": "", "audio": True}
    try:
        r = subprocess.run(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)],
                           capture_output=True)
        j = json.loads(r.stdout.decode("utf-8", errors="replace") or "{}")
    except Exception:
        return out
    fmt, streams = j.get("format") or {}, j.get("streams") or []
    v = next((s for s in streams if s.get("codec_type") == "video"), {})
    tags = {str(k).lower(): str(x) for k, x in (fmt.get("tags") or {}).items()}
    def num(x):
        try: return float(x)
        except (TypeError, ValueError): return 0.0
    def rate(x):
        try: a, b = str(x).split("/"); return round(float(a) / float(b), 3)
        except (ValueError, ZeroDivisionError): return 0.0
    out.update({"duration": round(num(fmt.get("duration")) or num(v.get("duration")), 2), "width": v.get("width"),
                "height": v.get("height"), "fps": rate(v.get("avg_frame_rate")) or rate(v.get("r_frame_rate")),
                "title": tags.get("title", "").strip(), "comment": (tags.get("comment") or tags.get("description") or "")[:800],
                "audio": any(s.get("codec_type") == "audio" for s in streams) if streams else True})
    return out


def videos_folder():
    """research-videos/ in the repo (also found if it was named "Research Videos", "research_videos", ...)."""
    if VIDEOS.is_dir(): return VIDEOS
    for p in ROOT.iterdir():
        if p.is_dir() and re.sub(r"[^a-z]", "", p.name.lower()) == "researchvideos": return p
    return VIDEOS


def local_videos(folder=VIDEOS, deep=True):
    if not folder.is_dir(): return []
    return sorted((p for p in (folder.rglob("*") if deep else folder.iterdir())
                   if p.is_file() and p.suffix.lower() in VIDEO_EXT and not p.name.startswith(".")), key=lambda p: str(p).lower())


def unzip_videos(folder, deep=True):
    """Videos inside .zip files (e.g. a Google Drive download) are unpacked once, into a folder named like the zip.
    Returns those folders."""
    dests, n = [], 0
    for z in (folder.rglob("*.zip") if deep else folder.glob("*.zip")):
        dest = z.with_suffix("")
        if dest.is_dir(): dests.append(dest); continue
        try:
            with zipfile.ZipFile(z) as zf:
                items = [i for i in zf.infolist() if not i.is_dir() and Path(i.filename).suffix.lower() in VIDEO_EXT]
                if not items: continue
                dest.mkdir()
                for i in items:                                   # flat: no paths from inside the zip
                    with zf.open(i) as src, open(dest / Path(i.filename).name, "wb") as out: shutil.copyfileobj(src, out)
                    n += 1
                dests.append(dest)
        except (zipfile.BadZipFile, OSError) as e: say(f"  could not open {z.name}: {first_line(e)}")
    if n: say(f"  unpacked {n} videos from zip files in {folder}")
    return dests


def folder_report(folder, deep=True):
    files = [p for p in (folder.rglob("*") if deep else folder.iterdir()) if p.is_file()] if folder.is_dir() else []
    if not files: return "it is empty"
    kinds = {}
    for p in files: kinds[p.suffix.lower() or "(no extension)"] = kinds.get(p.suffix.lower() or "(no extension)", 0) + 1
    return f"{len(files)} files, none of them a video: " + ", ".join(f"{k} x{v}" for k, v in sorted(kinds.items(), key=lambda kv: -kv[1])[:6])


def read_video_folders(path=FOLDERS):
    """videos.txt: [(folder, expected count or None)]; '~' = the user folder."""
    out = []
    if not path.exists(): return out
    for line in path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if not s or s.startswith("#"): continue
        f, _, n = s.partition("|")
        out.append((Path(os.path.expanduser(f.strip().strip('"'))), int(n) if n.strip().isdigit() else None))
    return out


def gather(folder, expect=None, deep=True):
    """[(video, folder)] for one folder of the owner's videos (zips unpacked). Far more than expected = list + ask first."""
    if not folder.is_dir(): say(f"{folder} : not found"); return []
    dests = unzip_videos(folder, deep)
    vids = local_videos(folder, deep) + ([] if deep else [v for d in dests for v in local_videos(d)])
    if not vids: say(f"{folder} : no videos ({folder_report(folder, deep)})"); return []
    if expect and len(vids) > expect + 5:
        by = {}
        for v in vids: k = v.parent.relative_to(folder).as_posix(); k = "(the folder itself)" if k == "." else k; by[k] = by.get(k, 0) + 1
        say(f"{folder} : {len(vids)} videos, far more than the {expect} expected:")
        for k, n in sorted(by.items(), key=lambda kv: -kv[1])[:12]: say(f"   {n:4d}  {k}")
        try: ok = input(f"Study ALL {len(vids)} of them? Their transcripts + frames go to GitHub. (y/n) ")
        except EOFError: ok = "n"
        if not ok.strip().lower().startswith("y"):
            say("  skipped them. Next, pick the folder that holds ONLY the videos to study (only that folder is read, not its"
                " subfolders), or send Claude a screenshot of this list."); return []
    say(f"{len(vids)} videos in {folder} -> {LOCAL.relative_to(ROOT)}  (frames, shots, transcript; the videos stay on this PC)")
    return [(v, folder) for v in vids]


def pick_folder():
    """A normal Windows folder window: the owner picks the folder that holds the videos. None if cancelled / no window."""
    try:
        import tkinter as tk
        from tkinter import filedialog
        root = tk.Tk(); root.withdraw(); root.attributes("-topmost", True); root.update()
        p = filedialog.askdirectory(parent=root, mustexist=True, title="Pick the folder with your videos (Cancel = none)")
        root.destroy()
        return Path(p) if p else None
    except Exception as e:
        say(f"  (no folder window on this PC: {first_line(e)[:80]})")
        return None


def local_id(p):
    """A readable id that stays the same for the same file: the name as a slug + 6 characters of its fingerprint."""
    slug = unicodedata.normalize("NFKD", p.stem).encode("ascii", "ignore").decode().lower()
    slug = re.sub(r"[^a-z0-9]+", "-", slug).strip("-")[:40].strip("-") or "video"
    h = hashlib.sha1(str(p.stat().st_size).encode())
    with open(p, "rb") as fh: h.update(fh.read(1 << 20))
    return f"{slug}-{h.hexdigest()[:6]}"


def grab_local(path, out=LOCAL, transcript=True, root=VIDEOS):
    """One video file -> the same results as a YouTube video. Returns (id, 'skip' / 'ok: ...')."""
    vid = local_id(path); base = out / vid
    have = {k: Path(f"{base}.{k}").exists() for k in LOCAL_FILES}
    if all(have[k] for k in LOCAL_FILES if transcript or k != "txt"): return vid, "skip"
    pr = probe(path)
    try: rel = Path(path).resolve().relative_to(Path(root).resolve()).parts
    except ValueError: rel = (path.name,)
    title = pr["title"] or path.stem
    info = {"id": vid, "title": title, "file": path.name, "folder": Path(root).name, "channel": rel[0] if len(rel) > 1 else None,
            "duration": pr["duration"], "width": pr["width"], "height": pr["height"], "fps": pr["fps"],
            "comment": pr["comment"], "source": "local file", "view_count": None}
    got, audio = [], None
    if pr["audio"]:
        try: audio = audio16k(path)
        except Exception as e: got.append("no sound: " + first_line(e)[:60])
    with tempdir() as tmp:
        if not (have["shots.json"] and have["shots.jpg"] and have["f0.jpg"]):
            try:
                txt, dur = study(path, base, title, audio); got.append(txt)
                info["duration"] = info["duration"] or round(dur, 2)
            except Exception as e: got.append("shots FAILED: " + first_line(e)[:90])
        if not have["jpg"]:
            head = f"{title} | {info['duration'] or 0:.0f}s | {path.name}"
            if make_sheet(path, info["duration"], head, Path(f"{base}.jpg"), tmp): got.append("frames")
    if transcript and not have["txt"]:
        if audio is None:
            Path(f"{base}.words.json").write_text("[]", encoding="utf-8"); Path(f"{base}.txt").write_text("[no sound]\n", encoding="utf-8")
        else: got.append(f"{transcribe(path, base, audio)} words")
    Path(f"{base}.info.json").write_text(json.dumps(info, indent=1, ensure_ascii=False), encoding="utf-8")
    return vid, "ok: " + (", ".join(got) or "info")


# ---------------------------------------------------------------- YouTube (targets.txt)
def grab(vid, url, note, browser=None):
    """Returns 'skip' / 'ok ...' / 'FAILED: ...'. Raises on a download error (the caller retries a 429)."""
    import yt_dlp
    base = OUT / vid
    have = {k: Path(f"{base}.{k}").exists() for k in ("info.json", "txt", "jpg")}
    if all(have.values()): return "skip"
    with tempdir() as tmp:
        tmp = Path(tmp)
        with yt_dlp.YoutubeDL(ydl_opts(tmp, browser)) as ydl:
            info = ydl.extract_info(url, download=True)
        keep = {k: info.get(k) for k in KEEP}
        keep["description"] = (keep.get("description") or "")[:800]
        keep["picked_from"] = note
        keep["id"], keep["url"] = vid, url   # the file names' key (Instagram/TikTok get a prefix), so index.tsv finds the files
        Path(f"{base}.info.json").write_text(json.dumps(keep, indent=1, ensure_ascii=False), encoding="utf-8")
        media = [p for p in tmp.iterdir() if p.name.startswith("video.") and p.suffix not in (".part", ".ytdl")]
        if not media: return "FAILED: downloaded nothing"
        media = max(media, key=lambda p: p.stat().st_size)
        got, audio = [], None
        if not have["jpg"]:
            head = f"{info.get('view_count') or 0:,} views | {info.get('duration') or 0}s | {info.get('channel')} | {info.get('title')}"
            if make_sheet(media, info.get("duration"), head, Path(f"{base}.jpg"), tmp): got.append("frames")
        if not have["txt"]:
            audio = audio16k(media)
            got.append(f"{transcribe(media, base, audio)} words")
        if not Path(f"{base}.shots.json").exists():
            try: got.append(study(media, base, str(info.get("title") or vid), audio)[0])
            except Exception as e: got.append("shots FAILED: " + first_line(e)[:90])
        return "ok: " + (", ".join(got) or "info")


def write_index(folder=OUT):
    rows = ["id\tviews\tseconds\twords\tframes\tshots\tavg_shot\tchannel\ttitle"]
    infos = []
    for p in folder.glob("*.info.json"):
        try: infos.append(json.loads(p.read_text(encoding="utf-8")))
        except Exception: pass
    for i in sorted(infos, key=lambda i: (-(i.get("view_count") or 0), str(i.get("id")))):
        w, sj = folder / f"{i.get('id')}.words.json", folder / f"{i.get('id')}.shots.json"
        try: words = sum(len(s["words"]) for s in json.loads(w.read_text(encoding="utf-8"))) if w.exists() else 0
        except Exception: words = 0
        try: st = json.loads(sj.read_text(encoding="utf-8"))["stats"] if sj.exists() else {}
        except Exception: st = {}
        rows.append("\t".join(str(x) for x in (i.get("id"), i.get("view_count") or "", i.get("duration"), words,
                    "yes" if (folder / f"{i.get('id')}.jpg").exists() else "no", st.get("shots", ""), st.get("avg_len", ""),
                    i.get("channel") or "", i.get("title"))))
    (folder / "index.tsv").write_text("\n".join(rows) + "\n", encoding="utf-8")
    return len(infos)


# ---------------------------------------------------------------- selftest (offline)
def make_test_video(dest):
    """A made-up video with known answers: cuts at frames 45 75 120 150 180; shot 3 zooms in, shot 5 pans right;
    a 2-frame white flash inside the last shot (not a cut); shot 1 is still."""
    S = "size=360x640:rate=30"
    parts = [f"testsrc2={S}:duration=1.5", f"smptebars={S}:duration=1",
             f"testsrc2={S}:duration=1.5,zoompan=z='1+0.004*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=360x640:fps=30",
             f"rgbtestsrc={S}:duration=1", "testsrc2=size=720x640:rate=30:duration=1,crop=360:640:'t*60':0",
             f"testsrc2={S}:duration=0.8", f"color=c=white:{S}:duration=0.06", f"testsrc2={S}:duration=0.8"]
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for p in parts: cmd += ["-f", "lavfi", "-i", p]
    fc = "".join(f"[{i}:v]setsar=1,format=yuv420p[v{i}];" for i in range(len(parts)))
    fc += "".join(f"[v{i}]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=1:a=0[out]"
    r = subprocess.run(cmd + ["-filter_complex", fc, "-map", "[out]", str(dest)], capture_output=True)
    assert r.returncode == 0, r.stderr.decode(errors="replace")[:400]


def selftest(audio=None):
    import numpy as np, yt_dlp
    t = read_targets()
    bad = [u for k, u, _ in t if not k]
    assert t and not bad, f"targets.txt: not a video id or link: {bad}"
    assert len({k for k, _, _ in t}) == len(t), "targets.txt: duplicate videos"
    for s, k in (("7PY2g3lod54", "7PY2g3lod54"), ("https://youtube.com/shorts/7PY2g3lod54?si=x", "7PY2g3lod54"),
                 ("https://youtu.be/7PY2g3lod54", "7PY2g3lod54"), ("https://www.youtube.com/watch?v=7PY2g3lod54&t=3", "7PY2g3lod54"),
                 ("https://www.instagram.com/reel/C9xYz_1AbCd/?igsh=abc", "ig_C9xYz_1AbCd"),
                 ("https://www.instagram.com/some.user/reel/C9xYz_1AbCd/", "ig_C9xYz_1AbCd"),
                 ("https://www.tiktok.com/@some.user/video/7301234567890123456?lang=en", "tt_7301234567890123456")):
        assert target(s)[0] == k, (s, target(s))
    assert target("https://vm.tiktok.com/ZMabc123/")[0].startswith("web_") and target("hello")[0] is None
    assert is_bot("Requested content is not available, rate-limit reached or login required. Use --cookies")
    assert is_429("ERROR: HTTP Error 429: Too Many Requests") and not is_bot("HTTP Error 429")
    assert is_bot("Sign in to confirm you’re not a bot")
    with tempdir() as tmp:
        tmp = Path(tmp)
        with yt_dlp.YoutubeDL(ydl_opts(tmp)): pass
        v = tmp / "v.mp4"
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "testsrc2=size=360x640:rate=30:duration=37",
                            "-pix_fmt", "yuv420p", str(v)], capture_output=True)
        assert r.returncode == 0, r.stderr.decode()[:300]
        ok = make_sheet(v, 37, "selftest | 37s | emoji dropped \U0001F600", tmp / "sheet.jpg", tmp)
        from PIL import Image
        with Image.open(tmp / "sheet.jpg") as im: size = im.size
        assert ok and size == (1440, 34 + 320 + 213), size
        # the cut + camera finder, on a video with known answers
        folder = tmp / "videos"; (folder / "Some Channel").mkdir(parents=True)
        cv = folder / "Some Channel" / "In This Town, a Test #1.mp4"; make_test_video(cv)
        g = gray_frames(cv)
        cuts, flashes, _, _ = find_cuts(g)
        assert len(g) == 230 and cuts == [45, 75, 120, 150, 180] and flashes == 1, (len(g), cuts, flashes)
        still, zoom, pan = cam_move(g[6], g[38]), cam_move(g[82], g[112]), cam_move(g[154], g[175])
        assert still["zoom"] == 1.0 and still["dx"] == still["dy"] == 0, still
        assert zoom["zoom"] >= 1.08 and abs(zoom["dx"]) <= 1 and abs(zoom["dy"]) <= 1, zoom
        assert pan["dx"] >= 3 and abs(pan["dy"]) <= 1 and abs(pan["zoom"] - 1) <= 0.01, pan
        tone = np.concatenate([np.zeros(4800, np.float32), 0.3 * np.sin(np.arange(16000, dtype=np.float32) / 3)])
        ah = audio_head(tone)
        assert ah["first_sound"] == 0.3 and len(ah["rms50"]) == 26, ah
        # a local file end to end (no Whisper): ids, channel, files, skip on the second run
        assert local_videos(folder) == [cv] and local_videos(tmp / "nothing") == []
        zf = tmp / "zipped"; zf.mkdir()                          # a Google Drive style zip is unpacked once
        with zipfile.ZipFile(zf / "reels.zip", "w") as z: z.write(cv, "inner/clip.MP4"); z.writestr("notes.txt", "x")
        assert "none of them a video: .zip x1" in folder_report(zf) and unzip_videos(zf) == unzip_videos(zf) == [zf / "reels"]
        assert [x.relative_to(zf).as_posix() for x in local_videos(zf)] == ["reels/clip.MP4"], local_videos(zf)
        out = tmp / "out"; out.mkdir()
        vid, r = grab_local(cv, out, transcript=False, root=folder)
        assert vid.startswith("in-this-town-a-test-1-") and r.startswith("ok") and "FAILED" not in r, (vid, r)
        info = json.loads((out / f"{vid}.info.json").read_text(encoding="utf-8"))
        sj = json.loads((out / f"{vid}.shots.json").read_text(encoding="utf-8"))
        cams = [s.get("cam") for s in sj["shots"]]
        assert info["channel"] == "Some Channel" and abs(info["duration"] - 7.67) < 0.05, info
        assert sj["stats"]["shots"] == 6 and sj["stats"]["cuts_0_3"] == 2 and cams[0] is False and cams[2] and cams[4], (sj["stats"], cams)
        for k in ("jpg", "f0.jpg", "shots.jpg"): assert (out / f"{vid}.{k}").exists(), k
        with Image.open(out / f"{vid}.shots.jpg") as im: ssize = im.size
        assert ssize == (1100, 30 + 192 + 30 + 2 * 196), ssize
        assert grab_local(cv, out, transcript=False, root=folder)[1] == "skip"
        assert write_index(out) == 1 and "\t6\t" in (out / "index.tsv").read_text(encoding="utf-8")
        msg = (f"selftest OK: {len(t)} targets, yt-dlp {yt_dlp.version.__version__}, sheet {size}, cuts {cuts}, "
               f"flash {flashes}, zoom {zoom['zoom']}, pan {pan['dx']}px, shot sheet {ssize}")
        if audio:
            t0 = time.time(); n = transcribe(Path(audio), tmp / "a")
            first = (tmp / "a.txt").read_text(encoding="utf-8").splitlines()[:2]
            assert n > 20, n
            msg += f", transcribe {n} words in {time.time() - t0:.0f} s: {first}"
    say(msg)


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--browser", default=None, help="firefox / chrome / edge: use that browser's login (YouTube, Instagram, TikTok)")
    ap.add_argument("--selftest", nargs="?", const="", default=None, metavar="AUDIO")
    ap.add_argument("--study", nargs="+", metavar="VIDEO", help="study these video files (e.g. our own renders)")
    ap.add_argument("--out", default=None, help="with --study: the results folder (default hq/script-school/viral/local)")
    ap.add_argument("--no-transcript", action="store_true", help="with --study: the picture only, no Whisper")
    ap.add_argument("--no-pick", action="store_true", help="never open the folder window")
    a = ap.parse_args()
    if a.selftest is not None: return selftest(a.selftest or None)
    if a.study:
        out = Path(a.out) if a.out else LOCAL; out.mkdir(parents=True, exist_ok=True)
        for n, p in enumerate(map(Path, a.study), 1):
            vid, r = grab_local(p, out, transcript=not a.no_transcript, root=p.parent)
            say(f"  {n}/{len(a.study)} {vid}  {r}")
        write_index(out)
        return 0
    OUT.mkdir(parents=True, exist_ok=True)
    t = read_targets(TARGETS)
    youtube_done = all((OUT / f"{v}.{k}").exists() for v, _, _ in t if v for k in ("info.json", "txt", "jpg"))
    rv = videos_folder(); rv.mkdir(exist_ok=True)
    jobs = gather(rv)
    for folder, expect in read_video_folders(FOLDERS): jobs += gather(folder, expect)
    if not jobs and youtube_done and not a.no_pick and sys.platform.startswith("win"):
        say("Nothing else to do, so: PICK THE FOLDER WITH YOUR VIDEOS in the window that opens now"
            " (it may be behind this window; Cancel = none)...")
        chosen = pick_folder()
        if chosen: jobs = gather(chosen, 60, deep=False)
    jobs = list(dict.fromkeys(jobs))
    say(f"{len(t)} YouTube videos in targets.txt -> {OUT.relative_to(ROOT)}  (each: download small, frames, transcript, delete the video)")
    try: whisper()                         # load (and the first time download) the model before any video
    except Exception as e:
        say(f"\nThe speech-to-text model did not start: {first_line(e)}\nSend Claude a screenshot of this.")
        return 1
    lg = lf = ls = 0
    if jobs:
        LOCAL.mkdir(parents=True, exist_ok=True)
        for n, (p, root) in enumerate(jobs, 1):
            try: vid, r = grab_local(p, LOCAL, root=root)
            except Exception as e: vid, r = p.name, "FAILED: " + first_line(e)
            if r == "skip": ls += 1; continue
            say(f"  {n:2d}/{len(jobs)} {vid}  {r}")
            if r.startswith("FAILED"): lf += 1
            else: lg += 1
        write_index(LOCAL)
    good = fails = skips = 0
    for n, (vid, url, note) in enumerate(t, 1):
        if not vid:
            say(f"  {n:2d}/{len(t)} not a video id or link, skipped: {url[:80]}"); fails += 1; continue
        for attempt in range(3):
            try:
                r = grab(vid, url, note, a.browser); break
            except Exception as e:
                r = "FAILED: " + first_line(e)
                if is_429(r) and attempt < 2:
                    wait = 120 * (attempt + 1)
                    say(f"  {n:2d}/{len(t)} {vid}  the site says slow down: waiting {wait} s, then trying again...")
                    time.sleep(wait); continue
                break
        if r == "skip": skips += 1; continue
        say(f"  {n:2d}/{len(t)} {vid}  {r}   ({note[:50]})")
        if r.startswith("FAILED"):
            fails += 1
            if is_bot(r):
                say("\nThe site wants a sign-in (YouTube, Instagram or TikTok). If Firefox is signed in to it on this PC: close Firefox, then run"
                    "  .\\research.cmd -Browser firefox   (Chrome/Edge: -Browser chrome / edge; nothing works? send Claude a screenshot)")
                break
            if is_429(r):
                say("\nYouTube is slowing this PC down. Run  .\\research.cmd  again in about an hour: it continues where it stopped.")
                break
        else:
            good += 1
            time.sleep(random.uniform(3, 6))
    total = write_index(OUT)
    if jobs: say(f"\nyour videos: {lg} done, {lf} failed, {ls} already done.")
    say(f"YouTube list: {good} done, {fails} failed, {skips} already done. raw/index.tsv lists {total} videos.")
    if jobs and lf and not lg and not ls: return 1
    return 0 if (good or skips or lg or ls) else 1


if __name__ == "__main__":
    sys.exit(main() or 0)
