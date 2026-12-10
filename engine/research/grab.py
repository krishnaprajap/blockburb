"""grab.py - runs on the owner's PC through research.cmd (YouTube blocks Claude's cloud machine, not a home PC).

For every video in engine/research/targets.txt it saves, in hq/script-school/viral/raw/:
  <id>.info.json      title, channel, views, likes, comments, length, upload date, description, tags
  <id>.<lang>.json3   the captions with word timings (YouTube's own speech recognition, or the creator's subtitles)
  <id>.jpg            one contact sheet: the first 5 s frame by frame (the hook) + one frame every 5 s (the story)
and index.tsv (one line per video). Videos already done are skipped, so running it again only fetches what is missing.
Claude turns raw/ into readable transcripts and the script bank.

  python engine/research/grab.py                    # everything in targets.txt
  python engine/research/grab.py --browser firefox  # only if YouTube asks to sign in (uses that browser's login)
  python engine/research/grab.py --selftest         # offline check (no YouTube): targets, options, captions, sheet
"""
import argparse, json, random, shutil, subprocess, sys, tempfile, time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TARGETS = Path(__file__).with_name("targets.txt")
OUT = ROOT / "hq" / "script-school" / "viral" / "raw"
HOOK_TIMES = [0, 0.5, 1, 1.5, 2, 3, 4, 5]          # the first 5 s, big thumbs
STORY_STEP = 5                                      # then one small thumb every 5 s
BIG, SMALL, PER_ROW = (180, 320), (120, 213), 12    # sheet = 1440 px wide
LANGS = ["en-orig", "en", "en-US", "en-GB"]         # preference order
KEEP = ("id", "title", "channel", "channel_id", "channel_follower_count", "view_count", "like_count",
        "comment_count", "duration", "upload_date", "description", "tags", "webpage_url")
BOT_WORDS = ("not a bot", "sign in to confirm", "confirm you", "429", "too many requests")

try: sys.stdout.reconfigure(errors="replace")
except Exception: pass


def say(*a): print(*a, flush=True)


def tempdir():
    try: return tempfile.TemporaryDirectory(ignore_cleanup_errors=True)   # Windows: never stop on a locked temp file
    except TypeError: return tempfile.TemporaryDirectory()


def read_targets(path=TARGETS):
    out = []
    for line in path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if not s or s.startswith("#"): continue
        parts = [p.strip() for p in s.split("|")]
        out.append((parts[0], parts[-1]))
    return out


def ydl_opts(tmp, browser=None):
    o = {"quiet": True, "no_warnings": True, "noprogress": True, "noplaylist": True,
         "retries": 3, "extractor_retries": 2, "sleep_interval_requests": 0.75, "socket_timeout": 30,
         "js_runtimes": {"node": {}, "deno": {}}, "remote_components": ["ejs:github"],
         "outtmpl": {"default": str(Path(tmp) / "%(id)s.%(ext)s")}}
    if browser: o["cookiesfrombrowser"] = (browser,)
    return o


def pick_caption(files, info):
    """Best English caption file: the creator's own subtitles first, then YouTube's speech recognition."""
    manual = set((info.get("subtitles") or {}).keys())
    def rank(p):
        lang = p.name.split(".")[-2]
        pref = LANGS.index(lang) if lang in LANGS else len(LANGS)
        return (0 if lang in manual else 1, pref, 0 if p.suffix == ".json3" else 1)
    files = sorted(files, key=rank)
    if not files: return None, None
    lang = files[0].name.split(".")[-2]
    return files[0], ("subtitles" if lang in manual else "auto")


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


def grab(vid, note, browser=None):
    """Returns 'ok' / 'skip' / an error text."""
    import yt_dlp
    info_path = OUT / f"{vid}.info.json"
    done_caps = list(OUT.glob(f"{vid}.*.json3")) + list(OUT.glob(f"{vid}.*.vtt"))
    if info_path.exists() and done_caps and (OUT / f"{vid}.jpg").exists(): return "skip"
    url = f"https://www.youtube.com/shorts/{vid}"
    with tempdir() as tmp:
        tmp = Path(tmp)
        # 1) info + captions (no video)
        o = dict(ydl_opts(tmp, browser), skip_download=True, writesubtitles=True, writeautomaticsub=True,
                 subtitleslangs=LANGS, subtitlesformat="json3/vtt/best", ignore_no_formats_error=True)
        with yt_dlp.YoutubeDL(o) as ydl:
            info = ydl.extract_info(url, download=True)
        keep = {k: info.get(k) for k in KEEP}
        keep["description"] = (keep.get("description") or "")[:800]
        keep["picked_from"] = note
        cap, kind = pick_caption([p for p in tmp.iterdir() if p.suffix in (".json3", ".vtt")], info)
        keep["captions"] = kind or "none"
        if cap:
            for old in done_caps: old.unlink()
            shutil.copy(cap, OUT / cap.name)
            keep["caption_file"] = cap.name
        info_path.write_text(json.dumps(keep, indent=1, ensure_ascii=False), encoding="utf-8")
        # 2) a small copy of the video, only to cut the frames for the sheet (deleted after)
        sheet_ok = (OUT / f"{vid}.jpg").exists()
        if not sheet_ok:
            o = dict(ydl_opts(tmp, browser),
                     format="bv*[height<=640][ext=mp4]/bv*[height<=640]/bv*[height<=900]/wv*/w",
                     outtmpl={"default": str(tmp / "video.%(ext)s")})
            try:
                with yt_dlp.YoutubeDL(o) as ydl: ydl.download([url])
                vids = [p for p in tmp.iterdir() if p.name.startswith("video.") and not p.name.endswith(".part")]
                if vids:
                    head = f"{info.get('view_count') or 0:,} views | {info.get('duration') or 0}s | {info.get('channel')} | {info.get('title')}"
                    sheet_ok = make_sheet(vids[0], info.get("duration"), head, OUT / f"{vid}.jpg", tmp)
            except Exception as e:
                say(f"      (no frames: {(str(e).splitlines() or ['?'])[0][:120]})")
        if cap and sheet_ok: return "ok"
        if cap: return "ok, no frames"
        if sheet_ok: return "ok, no captions"
        return "FAILED: no captions and no frames"


def write_index():
    rows = ["id\tviews\tseconds\tcaptions\tframes\tchannel\ttitle"]
    infos = []
    for p in OUT.glob("*.info.json"):
        try: infos.append(json.loads(p.read_text(encoding="utf-8")))
        except Exception: pass
    for i in sorted(infos, key=lambda i: -(i.get("view_count") or 0)):
        rows.append("\t".join(str(x) for x in (i.get("id"), i.get("view_count"), i.get("duration"), i.get("captions"),
                    "yes" if (OUT / f"{i.get('id')}.jpg").exists() else "no", i.get("channel"), i.get("title"))))
    (OUT / "index.tsv").write_text("\n".join(rows) + "\n", encoding="utf-8")
    return len(infos)


def selftest():
    import yt_dlp
    t = read_targets()
    bad = [v for v, _ in t if len(v) != 11]
    assert t and not bad, f"targets.txt: bad ids {bad}"
    assert len({v for v, _ in t}) == len(t), "targets.txt: duplicate ids"
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        with yt_dlp.YoutubeDL(dict(ydl_opts(tmp), skip_download=True, writeautomaticsub=True, subtitleslangs=LANGS)): pass
        for n in ("abc.en.json3", "abc.en-orig.json3", "abc.en.vtt", "abc.fr.json3"): (tmp / n).write_text("{}")
        c, k = pick_caption(list(tmp.glob("abc.*")), {"subtitles": {}})
        assert c.name == "abc.en-orig.json3" and k == "auto", c
        c, k = pick_caption(list(tmp.glob("abc.*")), {"subtitles": {"en": []}})
        assert c.name == "abc.en.json3" and k == "subtitles", c
        v = tmp / "v.mp4"
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "testsrc2=size=360x640:rate=30:duration=37",
                            "-pix_fmt", "yuv420p", str(v)], capture_output=True)
        assert r.returncode == 0, r.stderr.decode()[:300]
        ok = make_sheet(v, 37, "selftest | 37s | emoji dropped \U0001F600", tmp / "sheet.jpg", tmp)
        from PIL import Image
        im = Image.open(tmp / "sheet.jpg")
        assert ok and im.size == (1440, 34 + 320 + 213), im.size
    say(f"selftest OK: {len(t)} targets, yt-dlp {yt_dlp.version.__version__}, captions picker, sheet {im.size}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--browser", default=None, help="firefox / chrome / edge: use that browser's YouTube login")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    if a.selftest: return selftest()
    OUT.mkdir(parents=True, exist_ok=True)
    t = read_targets()
    say(f"{len(t)} videos -> {OUT.relative_to(ROOT)}")
    good = fails = 0
    for n, (vid, note) in enumerate(t, 1):
        try:
            r = grab(vid, note, a.browser)
        except Exception as e:
            r = "FAILED: " + (str(e).splitlines() or ["?"])[0][:160]
        say(f"  {n:2d}/{len(t)} {vid}  {r}   ({note[:50]})")
        if r.startswith("FAILED"):
            fails += 1
            if any(w in r.lower() for w in BOT_WORDS):
                say("\nYouTube wants a sign-in. If Firefox is signed in to YouTube on this PC: close Firefox, then run"
                    "  .\\research.cmd -Browser firefox   (no Firefox? send Claude a screenshot)")
                break
        else:
            good += 1
            if r != "skip": time.sleep(random.uniform(2, 4))
    total = write_index()
    say(f"\n{good} of {len(t)} done ({fails} failed). index.tsv lists {total} videos.")
    return 0 if good else 1


if __name__ == "__main__":
    sys.exit(main() or 0)
