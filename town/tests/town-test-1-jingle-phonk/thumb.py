#!/usr/bin/env python3
"""thumb.py: the Short's cover, thumbnail.jpg (1080x1920). Run in this folder: python3 thumb.py
Frame 0 rendered at 2x WITHOUT its small hook text, then the same hook ("NOBODY" white / "INVITED HIM" red, Anton,
the dark outline of eplib's hook) set big in the empty sky at the top left: left of his head, above Hex's hat, below
Instagram's 3:4 grid crop (y > 0.125). His shadowed face is lifted +28% so it reads at thumbnail size.
The real story.js is never changed: frame 0 renders from a temporary copy with the hook line taken out."""
import os, re, shutil, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

HERE = os.path.dirname(os.path.abspath(__file__))
ENG = os.path.normpath(os.path.join(HERE, "../../../engine"))
tmp = tempfile.mkdtemp()
ep = os.path.join(tmp, "ep")
shutil.copytree(HERE, ep, ignore=shutil.ignore_patterns("frames", "out", "fit", "*.mp3", "thumbnail.jpg"))
s = open(os.path.join(ep, "story.js")).read()
hook = re.search(r'^[ \t]*H\.hook\(\[\["NOBODY".*\n', s, re.M)
assert hook, "the hook line was not found in story.js"
open(os.path.join(ep, "story.js"), "w").write(s.replace(hook.group(0), ""))
subprocess.run(["node", os.path.join(ENG, "render.mjs"), os.path.join(tmp, "f"), "0"], cwd=ep, env={**os.environ, "SCALE": "2"}, check=True)

im = Image.open(os.path.join(tmp, "f", "f0000.jpg")).convert("RGB")   # 2160x3840: composed at 2x, then halved
k = im.size[0] / 1080
im = ImageEnhance.Brightness(im).enhance(1.06); im = ImageEnhance.Color(im).enhance(1.08); im = ImageEnhance.Contrast(im).enhance(1.04)
cx, cy, r = 940 * k, 452 * k, 150 * k   # his face: a soft +28% lift
m = Image.new("L", im.size, 0); ImageDraw.Draw(m).ellipse((cx - r, cy - r, cx + r, cy + r), fill=255); m = m.filter(ImageFilter.GaussianBlur(70 * k))
im = Image.composite(ImageEnhance.Brightness(im).enhance(1.28), im, m)

font = os.path.join(ENG, "web", "Anton.ttf")
x0, width, top = 44 * k, 640 * k, 262 * k
lines = [("NOBODY", "#ffffff"), ("INVITED HIM", "#ff3b30")]
def fit(t):   # the font size that makes the line exactly `width` wide
    lo, hi = 20, 800
    while hi - lo > 1:
        mid = (lo + hi) // 2; b = ImageFont.truetype(font, mid).getbbox(t)
        lo, hi = (mid, hi) if b[2] - b[0] <= width else (lo, mid)
    return ImageFont.truetype(font, lo)
stroke, gap = int(15 * k), int(14 * k)
txt = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
dt, ds = ImageDraw.Draw(txt), ImageDraw.Draw(sh); y = top
for t, c in lines:
    f = fit(t); b = f.getbbox(t); x, yy = x0 - b[0], y - b[1]
    ds.text((x, yy + 10 * k), t, font=f, fill=(8, 4, 16, 200), stroke_width=stroke, stroke_fill=(8, 4, 16, 200))
    dt.text((x, yy), t, font=f, fill=c, stroke_width=stroke, stroke_fill="#120c1a")
    y += (b[3] - b[1]) + gap
sh = sh.filter(ImageFilter.GaussianBlur(10 * k))
im = Image.alpha_composite(Image.alpha_composite(im.convert("RGBA"), sh), txt).convert("RGB")
im = im.resize((1080, 1920), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
im.save(os.path.join(HERE, "thumbnail.jpg"), quality=93, optimize=True)
shutil.rmtree(tmp, ignore_errors=True)
print("thumbnail.jpg written (1080x1920)")
