#!/usr/bin/env python3
"""compose.py : the owner's review sheet for the town detail pass (6 Dec 2026). Render story.js into work/after, then again into
work/before with the buildDetail(...) line in engine/web/showcase.js commented out (restore it after!), then run this.
sheet_town.jpg = the same cameras before -> after, two pairs per row."""
import os
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); WB, WA = (os.path.join(D, "work", k) for k in ("before", "after"))
BG, FG, DIM, ACC = (27, 29, 34), (245, 245, 242), (170, 174, 182), (232, 50, 95)
F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
def text(d, xy, s, size, fill=FG, anchor="mm"): d.text(xy, s, font=F(size), fill=fill, anchor=anchor)
PAIRS = [(1, "shop street: chalkboards, meters, string lights"), (2, "the cafe: tables, a COFFEE board"), (3, "Main St: string lights, manholes"),
         (10, "from above: roof units, string lights"), (12, "a notice board with flyers"), (11, "house street: flower beds, a gnome"),
         (7, "the fountain plaza: pigeons"), (8, "the lake: ducks, reeds"), (5, "east side: flower stand, news box"), (14, "a school sign on Park Ave")]
fw, gap, cap = 280, 14, 46
im = lambda d, n: Image.open(os.path.join(d, f"f{n:04d}.jpg")).resize((fw, round(1920 * fw / 1080)), Image.LANCZOS)
fh = round(1920 * fw / 1080); rows = (len(PAIRS) + 1) // 2
Wd = gap + 4 * (fw + gap); H = 90 + rows * (fh + cap + 16)
S = Image.new("RGB", (Wd, H), BG); d = ImageDraw.Draw(S)
text(d, (Wd // 2, 44), "Town detail: before -> after", 40)
for i, (n, label) in enumerate(PAIRS):
    x, y = gap + (i % 2) * 2 * (fw + gap), 90 + (i // 2) * (fh + cap + 16)
    for j, (src, tag) in enumerate([(WB, "BEFORE"), (WA, "AFTER")]):
        S.paste(im(src, n), (x + j * (fw + gap), y)); d.rectangle((x + j * (fw + gap), y, x + j * (fw + gap) + 92, y + 30), fill=BG)
        text(d, (x + j * (fw + gap) + 46, y + 15), tag, 18, ACC if j else DIM)
    text(d, (x + fw + gap // 2, y + fh + 24), label, 19, DIM)
S.save(os.path.join(D, "sheet_town.jpg"), quality=86); print("sheet_town.jpg", S.size)
