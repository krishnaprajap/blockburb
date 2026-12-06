#!/usr/bin/env python3
"""compose.py : the owner's review sheets for the cast upgrade (6 Dec 2026). Render story.js into work/before (old engine) and
work/after (see its header), then run this. sheet_cast.jpg = every main character before -> after (3/4, front, body);
sheet_faces.jpg = Patch's and Ava's faces + the extras, after."""
import os, re
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); WB, WA = (os.path.join(D, "work", k) for k in ("before", "after"))
src = open(os.path.join(D, "story.js")).read()
lst = lambda name: re.findall(r'"(\w+)"', re.search(rf"export const {name} = \[(.*?)\]", src).group(1))
MAIN, EXTRAS, FACES = lst("MAIN"), lst("EXTRAS"), lst("FACES")
NAMES = {"hex": "Hex (locked, unchanged)", "patch": "Patch", "ava": "Ava", "sam": "Sam", "dev": "the Developer", "boss": "the Boss", "grandpa": "Grandpa"}
BG, FG, DIM, ACC = (27, 29, 34), (245, 245, 242), (170, 174, 182), (232, 50, 95)
F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
def fr(d, n, box, w=None, h=None):   # frame n from folder d cropped to box (x, y, w, h), scaled to width w (or height h)
    im = Image.open(os.path.join(d, f"f{n:04d}.jpg")).crop((box[0], box[1], box[0] + box[2], box[1] + box[3]))
    return im.resize((w, round(box[3] * w / box[2])) if w else (round(box[2] * h / box[3]), h), Image.LANCZOS)
def text(d, xy, s, size, fill=FG, anchor="mm"): d.text(xy, s, font=F(size), fill=fill, anchor=anchor)
HEAD, FACE, BODY = (60, 300, 960, 1100), (140, 440, 800, 1000), (0, 180, 1080, 1560)

# 1) every main character: before (3/4) | after (3/4) | after (front, grin) | after (body)
cw, gap, top = 300, 14, 120
rows = [(fr(WB, i + 1, HEAD, cw), fr(WA, i + 1, HEAD, cw), fr(WA, i + 8, HEAD, cw)) for i in range(len(MAIN))]
rh = rows[0][0].height; bodies = [fr(WA, 60 + i, BODY, h=rh) for i in range(len(MAIN))]
Wd = gap + 3 * (cw + gap) + bodies[0].width + gap; H = top + len(MAIN) * (rh + 48) + 20
S = Image.new("RGB", (Wd, H), BG); d = ImageDraw.Draw(S)
text(d, (Wd // 2, 42), "The cast upgrade", 46)
for j, s in enumerate(["BEFORE", "AFTER", "AFTER (front)", "AFTER (body)"]):
    x = gap + j * (cw + gap) + (cw if j < 3 else bodies[0].width) // 2; text(d, (x, 96), s, 22, ACC if j else DIM)
for i, k in enumerate(MAIN):
    y = top + i * (rh + 48)
    for j, im in enumerate(rows[i]): S.paste(im, (gap + j * (cw + gap), y))
    S.paste(bodies[i], (gap + 3 * (cw + gap), y)); text(d, (Wd // 2, y + rh + 24), NAMES.get(k, k), 24, DIM)
S.save(os.path.join(D, "sheet_cast.jpg"), quality=88)

# 2) faces: Patch + Ava (after, 8 each) + the extras' heads (after)
fw = 180; pf = [fr(WA, 20 + i, FACE, fw) for i in range(8)]; af = [fr(WA, 30 + i, FACE, fw) for i in range(8)]
ex = [fr(WA, 80 + i, FACE, fw) for i in range(len(EXTRAS))]
fh = pf[0].height; Wd = gap + 4 * (fw + gap); H = 90 + 2 * (2 * (fh + 40) + 60) + (fh + 40) * 2 + 60
S = Image.new("RGB", (Wd, H), BG); d = ImageDraw.Draw(S)
text(d, (Wd // 2, 42), "Faces after the upgrade", 40); y = 90
for title, ims, labels in [("Patch", pf, FACES), ("Ava", af, FACES), ("the extras (dads)", ex, [""] * len(ex))]:
    text(d, (Wd // 2, y + 14), title, 26, ACC); y += 40
    for i, im in enumerate(ims):
        x, yy = gap + (i % 4) * (fw + gap), y + (i // 4) * (fh + 40); S.paste(im, (x, yy))
        if labels[i]: text(d, (x + fw // 2, yy + fh + 18), labels[i], 18, DIM)
    y += ((len(ims) + 3) // 4) * (fh + 40) + 20
S = S.crop((0, 0, Wd, y + 10)); S.save(os.path.join(D, "sheet_faces.jpg"), quality=88)
print("sheet_cast.jpg + sheet_faces.jpg")
