#!/usr/bin/env python3
"""compose.py : the owner's review sheets from work/sheet (render story.js first, see its header).
sheet_pick.jpg = the 3 looks (A, B, C) side by side; sheet_<PICK>.jpg = that look in detail (turnaround, faces, head, night + day in town)."""
import os, re
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(D, "work", "sheet")
PICK = re.search(r'export const PICK = "(\w)"', open(os.path.join(D, "story.js")).read()).group(1)
BG, FG, DIM = (27, 29, 34), (245, 245, 242), (170, 174, 182)
F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
def fr(n, box, w):   # frame n cropped to box (x, y, w, h), scaled to width w
    im = Image.open(os.path.join(W, f"f{n:04d}.jpg")).crop((box[0], box[1], box[0] + box[2], box[1] + box[3]))
    return im.resize((w, round(box[3] * w / box[2])), Image.LANCZOS)
def text(d, xy, s, size, fill=FG, anchor="mm"): d.text(xy, s, font=F(size), fill=fill, anchor=anchor)
BODY, PORT, HEAD, SHOT = (0, 180, 1080, 1560), (0, 100, 1080, 1240), (40, 470, 1000, 1000), (0, 250, 1080, 1300)

# 1) pick a look
DESC = {"A": ["green jacket, white hoodie", "brown hair, black cargo"], "B": ["red jacket, grey hoodie", "black hair, blue jeans"],
        "C": ["blue jacket, yellow hoodie", "auburn hair, grey cargo"]}
cw, gap, top = 520, 20, 110
cols = [(fr(3 + i, PORT, cw), fr(i, BODY, cw)) for i in range(3)]
H = top + 150 + cols[0][0].height + cols[0][1].height + 70
S = Image.new("RGB", (3 * cw + 4 * gap, H), BG); d = ImageDraw.Draw(S)
text(d, (S.width // 2, 55), "TOWN hero: pick a look", 52)
for i, (p, b) in enumerate(cols):
    x, k = gap + i * (cw + gap), "ABC"[i]
    text(d, (x + cw // 2, top + 40), k + (" (my pick)" if k == PICK else ""), 46 if k != PICK else 40)
    for j, line in enumerate(DESC[k]): text(d, (x + cw // 2, top + 92 + j * 30), line, 24, DIM)
    S.paste(p, (x, top + 150)); S.paste(b, (x, top + 150 + p.height))
text(d, (S.width // 2, H - 35), "Same face, plaster on the cheek, curtain locks in every look. Tell me A, B or C (or what to change).", 24, DIM)
S.save(os.path.join(D, "sheet_pick.jpg"), quality=88)

# 2) the pick in detail
FACES = ["smile", "grin", "laugh", "shock", "sad", "cry", "angry", "smug"]
turn = [fr(n, BODY, 320) for n in range(10, 15)]
faces = [fr(n, HEAD, 200) for n in range(20, 28)]
heads = [fr(n, HEAD, 320) for n in range(40, 45)]
shots = [fr(30, SHOT, 520), fr(31, SHOT, 520)]
Wd = 1600; H = 100 + turn[0].height + 30 + faces[0].height + 50 + heads[0].height + 30 + shots[0].height + 60
S = Image.new("RGB", (Wd, H), BG); d = ImageDraw.Draw(S)
text(d, (Wd // 2, 50), f"Look {PICK} in detail", 52); y = 100
for i, im in enumerate(turn): S.paste(im, (i * 320, y))
y += turn[0].height + 30
for i, im in enumerate(faces): S.paste(im, (i * 200, y)); text(d, (i * 200 + 100, y + im.height + 22), FACES[i], 24, DIM)
y += faces[0].height + 50
for i, im in enumerate(heads): S.paste(im, (i * 320, y))
y += heads[0].height + 30
x0 = (Wd - 2 * 520 - 40) // 2
for i, im in enumerate(shots): S.paste(im, (x0 + i * 560, y)); text(d, (x0 + i * 560 + 260, y + im.height + 28), ["in town at night", "in town by day"][i], 24, DIM)
S.save(os.path.join(D, f"sheet_{PICK}.jpg"), quality=88)
print("sheet_pick.jpg + sheet_%s.jpg" % PICK)
