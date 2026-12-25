#!/usr/bin/env python3
"""Deeper YouTube check than ytcheck.py (owner, 25 Dec 2026: "Search descriptions and visual similarities before publishing").
For every result of the queries: title + channel (YouTube's oEmbed), the description preview when the search page shows one (normal videos only,
YouTube shows none for Shorts), and its THUMBNAIL on contact sheets to look at by eye. Video pages themselves are behind YouTube's bot wall: a person opens those.
Usage: python3 engine/research/ytdeep.py --out <folder> --match "boss|string|inflat" "query 1" "query 2" ...
Writes <folder>/hits.txt (matches in title or description first) + sheet_N.jpg (numbered like hits.txt).
Limits: it sees only what YouTube's search returns, one thumbnail per video, never the video itself or Instagram/TikTok."""
import argparse, io, json, os, re, subprocess, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
def get(u, raw=False):
    r = subprocess.run(["curl", "-sL", "--max-time", "20", "-H", "Accept-Language: en-US", u], capture_output=True).stdout
    return r if raw else r.decode("utf8", "ignore")
def ids(q):
    snip = {}
    for _ in range(3):
        h = get("https://www.youtube.com/results?search_query=" + urllib.parse.quote_plus(q))
        found = list(dict.fromkeys(re.findall(r'"videoId":"([\w-]{11})"', h)))
        m = re.search(r"var ytInitialData = (\{.*?\});</script>", h)
        def walk(o):
            if isinstance(o, dict):
                v = o.get("videoRenderer")
                if v: snip[v.get("videoId")] = " ".join(r["text"] for d in v.get("detailedMetadataSnippets", []) for r in d["snippetText"].get("runs", []))
                for x in o.values(): walk(x)
            elif isinstance(o, list):
                for x in o: walk(x)
        if m: walk(json.loads(m.group(1)))
        if found: return q, found[:30], snip
    return q, [], snip
def info(v, desc=""):
    try: o = json.loads(get("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + v))
    except Exception: o = {}
    t = None
    for n in ("oar2", "hqdefault"):
        b = get(f"https://i.ytimg.com/vi/{v}/{n}.jpg", raw=True)
        try:
            t = Image.open(io.BytesIO(b)).convert("RGB")
            if t.width > 130: break
        except Exception: t = None
    return dict(id=v, title=o.get("title", ""), ch=o.get("author_name", ""), desc=desc, im=t)
if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("--out", required=True); a.add_argument("--match", required=True); a.add_argument("q", nargs="+"); a = a.parse_args()
    os.makedirs(a.out, exist_ok=True)
    with ThreadPoolExecutor(5) as ex:
        res = list(ex.map(ids, a.q)); bad = [q for q, f, _ in res if not f]; snip = {k: x for _, _, d in res for k, x in d.items()}
        allv = list(dict.fromkeys(v for _, f, _ in res for v in f)); rows = list(ex.map(lambda v: info(v, snip.get(v, '')), allv))
    rx = re.compile(a.match, re.I); rows.sort(key=lambda r: -len(set(m.group().lower() for m in rx.finditer(r["title"] + " " + r["desc"]))))
    nodesc = sum(1 for r in rows if not r["desc"]); notitle = sum(1 for r in rows if not r["title"]); noim = sum(1 for r in rows if r["im"] is None)
    with open(a.out + "/hits.txt", "w") as f:
        for i, r in enumerate(rows): f.write(f'{i:3d} {r["id"]} | {r["ch"]} | {r["title"][:110]}\n      {" ".join(r["desc"].split())[:420]}\n')
    C, R, W, H = 10, 4, 180, 320
    for s in range(0, len(rows), C * R):
        im = Image.new("RGB", (C * W, R * (H + 14)), "white"); d = ImageDraw.Draw(im)
        for k, r in enumerate(rows[s:s + C * R]):
            x, y = k % C * W, k // C * (H + 14); d.text((x + 3, y + 1), str(s + k), fill="black")
            if r["im"]: t = r["im"].copy(); t.thumbnail((W, H)); im.paste(t, (x, y + 14))
        im.save(f"{a.out}/sheet_{s // (C * R)}.jpg", quality=80)
    print(f"{len(rows)} videos, {notitle} without a title, {nodesc} without a description preview, {noim} without a picture" + (f"; FAILED queries (not clean): {bad}" if bad else ""))
