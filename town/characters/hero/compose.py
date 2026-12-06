#!/usr/bin/env python3
"""compose.py : the owner's review sheets from work/sheet (render story.js first, see its header).
sheet_hero.jpg = portrait + full body + in town (night, day); sheet_hero_detail.jpg = turnaround, the 12 faces, the hair from every side."""
import os, re
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(D, "work", "sheet")
FACES = re.findall(r'"(\w+)"', re.search(r"export const FACES = \[(.*?)\]", open(os.path.join(D, "story.js")).read()).group(1))
BG, FG, DIM = (27, 29, 34), (245, 245, 242), (170, 174, 182)
F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
def fr(n, box, w):   # frame n cropped to box (x, y, w, h), scaled to width w
    im = Image.open(os.path.join(W, f"f{n:04d}.jpg")).crop((box[0], box[1], box[0] + box[2], box[1] + box[3]))
    return im.resize((w, round(box[3] * w / box[2])), Image.LANCZOS)
def text(d, xy, s, size, fill=FG, anchor="mm"): d.text(xy, s, font=F(size), fill=fill, anchor=anchor)
BODY, PORT, HEAD, SHOT = (0, 180, 1080, 1560), (0, 0, 1080, 1300), (60, 380, 960, 1060), (0, 200, 1080, 1360)

# 1) the hero
p, b = fr(3, PORT, 760), fr(0, BODY, 600); n, dd = fr(30, SHOT, 670), fr(31, SHOT, 670)
Wd = 1400; H = 100 + max(p.height, b.height) + 30 + n.height + 60
S = Image.new("RGB", (Wd, H), BG); d = ImageDraw.Draw(S)
text(d, (Wd // 2, 50), "TOWN hero: the anime look", 52)
S.paste(p, (13, 100)); S.paste(b, (13 + 760 + 14, 100 + (p.height - b.height) // 2))
y = 100 + max(p.height, b.height) + 30
for i, im in enumerate([n, dd]): S.paste(im, (20 + i * 690, y)); text(d, (20 + i * 690 + 335, y + im.height + 28), ["in town at night", "in town by day"][i], 24, DIM)
S.save(os.path.join(D, "sheet_hero.jpg"), quality=88)

# 2) detail: turnaround, faces, hair
turn = [fr(n, BODY, 320) for n in range(10, 15)]
faces = [fr(50 + i, HEAD, 266) for i in range(len(FACES))]
heads = [fr(n, HEAD, 320) for n in range(40, 45)]
rows = (len(faces) + 5) // 6
H = 100 + turn[0].height + 40 + rows * (faces[0].height + 46) + 10 + heads[0].height + 20
S = Image.new("RGB", (1600, H), BG); d = ImageDraw.Draw(S)
text(d, (800, 50), "TOWN hero: every side, every face", 52); y = 100
for i, im in enumerate(turn): S.paste(im, (i * 320, y))
y += turn[0].height + 40
for i, im in enumerate(faces):
    x, yy = 2 + (i % 6) * 266, y + (i // 6) * (im.height + 46); S.paste(im, (x, yy)); text(d, (x + 133, yy + im.height + 22), FACES[i], 24, DIM)
y += rows * (faces[0].height + 46) + 10
for i, im in enumerate(heads): S.paste(im, (i * 320, y))
S.save(os.path.join(D, "sheet_hero_detail.jpg"), quality=88)
print("sheet_hero.jpg + sheet_hero_detail.jpg")
