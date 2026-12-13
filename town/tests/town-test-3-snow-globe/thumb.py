#!/usr/bin/env python3
"""thumb.py: the Short's cover, thumbnail.jpg (1080x1920). Run in this folder: python3 thumb.py
Frame 0 rendered at 2x WITHOUT its small hook text (Santa's giant face over the globe, our town inside), then the same hook
("SANTA SHAKES" white / "OUR TOWN" yellow, Anton, dark outline) set big on the empty table below the globe, inside Instagram's
3:4 grid crop (y < 0.875). The real story.js is never changed: frame 0 renders from a temporary copy with the hook line taken out."""
import os, re, shutil, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.normpath(os.path.join(HERE, "../../../engine"))
tmp = tempfile.mkdtemp(); ep = os.path.join(tmp, "ep")
shutil.copytree(HERE, ep, ignore=shutil.ignore_patterns("frames", "out", "fit", "*.mp3", "thumbnail.jpg", "work", "approved"))
os.makedirs(os.path.join(ep, "work"), exist_ok=True)
for n in ("words.json", "mouth.json", "captions.ass"): shutil.copy(os.path.join(HERE, "work", n), os.path.join(ep, "work", n))
s = open(os.path.join(ep, "story.js")).read()
hook = re.search(r'^[ \t]*if \(f < 28\) H\.hook\(.*\n', s, re.M); assert hook, "the hook line was not found in story.js"
open(os.path.join(ep, "story.js"), "w").write(s.replace(hook.group(0), ""))
subprocess.run(["node", os.path.join(ENG, "render.mjs"), os.path.join(tmp, "f"), "0"], cwd=ep, env={**os.environ, "SCALE": "2"}, check=True)
im = Image.open(os.path.join(tmp, "f", "f0000.jpg")).convert("RGB"); k = im.size[0] / 1080
im = ImageEnhance.Brightness(im).enhance(1.04); im = ImageEnhance.Color(im).enhance(1.10); im = ImageEnhance.Contrast(im).enhance(1.05)
font = os.path.join(ENG, "web", "Anton.ttf"); x0, width, top = 60 * k, 620 * k, 1455 * k
lines = [("SANTA SHAKES", "#ffffff"), ("OUR TOWN", "#ffd23f")]
def fit(t):
    lo, hi = 20, 900
    while hi - lo > 1:
        mid = (lo + hi) // 2; b = ImageFont.truetype(font, mid).getbbox(t); lo, hi = (mid, hi) if b[2] - b[0] <= width else (lo, mid)
    return ImageFont.truetype(font, lo)
stroke, gap = int(14 * k), int(12 * k)
txt = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); dt, ds = ImageDraw.Draw(txt), ImageDraw.Draw(sh); y = top
for t, c in lines:
    f = fit(t); b = f.getbbox(t); x, yy = x0 - b[0], y - b[1]
    ds.text((x, yy + 10 * k), t, font=f, fill=(8, 4, 16, 200), stroke_width=stroke, stroke_fill=(8, 4, 16, 200))
    dt.text((x, yy), t, font=f, fill=c, stroke_width=stroke, stroke_fill="#2a0d12"); y += (b[3] - b[1]) + gap
sh = sh.filter(ImageFilter.GaussianBlur(10 * k))
im = Image.alpha_composite(Image.alpha_composite(im.convert("RGBA"), sh), txt).convert("RGB")
im = im.resize((1080, 1920), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
im.save(os.path.join(HERE, "thumbnail.jpg"), quality=93, optimize=True); shutil.rmtree(tmp, ignore_errors=True); print("thumbnail.jpg written (1080x1920)")
