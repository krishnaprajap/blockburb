"""grab.py - runs on the owner's PC through research.cmd (YouTube blocks Claude's cloud machine, not a home PC).

For every video in engine/research/targets.txt it saves, in hq/script-school/viral/raw/:
  <id>.info.json   title, channel, views, likes, comments, length, upload date, description, tags
  <id>.txt         the transcript, one line per sentence with its time   (Whisper on this PC: YouTube's own
  <id>.words.json  every word with its start/end time                      caption server answers 429 to downloaders)
  <id>.jpg         one contact sheet: the first 5 s frame by frame (the hook) + one frame every 5 s (the story)
and index.tsv (one line per video). The video itself is downloaded small and deleted right after.
Videos already done are skipped, so running it again only fetches what is missing.

  python engine/research/grab.py                    # everything in targets.txt
  python engine/research/grab.py --browser firefox  # only if a site asks to sign in (uses that browser's login)
targets.txt takes YouTube ids or links from YouTube, Instagram (reels) and TikTok.
  python engine/research/grab.py --selftest [audio] # offline check (no YouTube): targets, options, sheet (+ transcribe audio)
"""
import argparse, hashlib, json, os, random, re, subprocess, sys, tempfile, time
from pathlib import Path

os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")      # the repo's Whisper note (setup.sh)
ROOT = Path(__file__).resolve().parents[2]
TARGETS = Path(__file__).with_name("targets.txt")
OUT = ROOT / "hq" / "script-school" / "viral" / "raw"
MODEL = "small.en"                                    # ~500 MB, downloaded once; runs on the CPU
HOOK_TIMES = [0, 0.5, 1, 1.5, 2, 3, 4, 5]             # the first 5 s, big thumbs
STORY_STEP = 5                                        # then one small thumb every 5 s
BIG, SMALL, PER_ROW = (180, 320), (120, 213), 12      # sheet = 1440 px wide
KEEP = ("id", "title", "channel", "channel_id", "channel_follower_count", "view_count", "like_count",
        "comment_count", "duration", "upload_date", "description", "tags", "webpage_url")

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
    """A line's first field (a YouTube id or a link) -> (file name key, url); key None = not understood."""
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


def make_sheet(video, duration, header, dest, tmp):
    from PIL import Image, ImageDraw, ImageFont, ImageOps
    try: font = ImageFont.load_default(size=16)
    except TypeError: font = ImageFont.load_default()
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
    d.text((8, 8), header.encode("ascii", "ignore").decode()[:150], fill=(255, 255, 255), font=font)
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
        d.text((x + 3, y + 2), label, fill=(255, 230, 0), font=font)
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


def transcribe(media, base):
    """<base>.words.json (every word with its time) + <base>.txt (one line per sentence). Returns the word count."""
    segs, _ = whisper().transcribe(audio16k(media), language="en", word_timestamps=True, condition_on_previous_text=False)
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
        keep["id"], keep["url"] = vid, url   # the file names' key (Instagram/TikTok ids get a prefix), so index.tsv finds the files
        Path(f"{base}.info.json").write_text(json.dumps(keep, indent=1, ensure_ascii=False), encoding="utf-8")
        media = [p for p in tmp.iterdir() if p.name.startswith("video.") and p.suffix not in (".part", ".ytdl")]
        if not media: return "FAILED: downloaded nothing"
        media = max(media, key=lambda p: p.stat().st_size)
        got = []
        if not have["jpg"]:
            head = f"{info.get('view_count') or 0:,} views | {info.get('duration') or 0}s | {info.get('channel')} | {info.get('title')}"
            if make_sheet(media, info.get("duration"), head, Path(f"{base}.jpg"), tmp): got.append("frames")
        if not have["txt"]:
            got.append(f"{transcribe(media, base)} words")
        return "ok: " + (", ".join(got) or "info")


def write_index():
    rows = ["id\tviews\tseconds\twords\tframes\tchannel\ttitle"]
    infos = []
    for p in OUT.glob("*.info.json"):
        try: infos.append(json.loads(p.read_text(encoding="utf-8")))
        except Exception: pass
    for i in sorted(infos, key=lambda i: -(i.get("view_count") or 0)):
        w = OUT / f"{i.get('id')}.words.json"
        try: words = sum(len(s["words"]) for s in json.loads(w.read_text(encoding="utf-8"))) if w.exists() else 0
        except Exception: words = 0
        rows.append("\t".join(str(x) for x in (i.get("id"), i.get("view_count"), i.get("duration"), words,
                    "yes" if (OUT / f"{i.get('id')}.jpg").exists() else "no", i.get("channel"), i.get("title"))))
    (OUT / "index.tsv").write_text("\n".join(rows) + "\n", encoding="utf-8")
    return len(infos)


def selftest(audio=None):
    import yt_dlp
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
        msg = f"selftest OK: {len(t)} targets, yt-dlp {yt_dlp.version.__version__}, sheet {size}"
        if audio:
            t0 = time.time(); n = transcribe(Path(audio), tmp / "a")
            first = (tmp / "a.txt").read_text(encoding="utf-8").splitlines()[:2]
            assert n > 20, n
            msg += f", transcribe {n} words in {time.time() - t0:.0f} s: {first}"
    say(msg)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--browser", default=None, help="firefox / chrome / edge: use that browser's login (YouTube, Instagram, TikTok)")
    ap.add_argument("--selftest", nargs="?", const="", default=None, metavar="AUDIO")
    a = ap.parse_args()
    if a.selftest is not None: return selftest(a.selftest or None)
    OUT.mkdir(parents=True, exist_ok=True)
    t = read_targets()
    say(f"{len(t)} videos -> {OUT.relative_to(ROOT)}  (each: download small, frames, transcript, delete the video)")
    try: whisper()                         # load (and the first time download) the model before any video
    except Exception as e:
        say(f"\nThe speech-to-text model did not start: {first_line(e)}\nSend Claude a screenshot of this.")
        return 1
    good = fails = 0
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
            if r != "skip": time.sleep(random.uniform(3, 6))
    total = write_index()
    say(f"\n{good} of {len(t)} done ({fails} failed). index.tsv lists {total} videos.")
    return 0 if good else 1


if __name__ == "__main__":
    sys.exit(main() or 0)
