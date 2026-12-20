# Blockburb "In This Town" brand pack: profile picture + banner (+ circle / safe-area checks). Run in this folder after rendering the plates:
#   SCALE=2 node ../../engine/render.mjs work/raw "0" ; SCALE=3 Q=1 node ../../engine/render.mjs work/raw3 "1,2" ; python3 compose.py
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
RAW = os.environ.get('RAW', 'work/raw'); RAW3 = os.environ.get('RAW3', 'work/raw3')
F = '../../engine/web/Anton.ttf'
os.makedirs('out', exist_ok=True)

# ---- profile picture: Hex cut out of his own plate (diff against the empty plate f0003), on a warm sunburst, white sticker outline. 1080 + 800 ----
import numpy as np
from scipy import ndimage
P = Image.open(f'{RAW}/f0000.jpg').convert('RGB'); E = Image.open(f'{RAW}/f0003.jpg').convert('RGB')
dd = np.abs(np.asarray(P, int) - np.asarray(E, int)).sum(2)
diff = dd > int(os.environ.get('THR', '40'))
lab, n = ndimage.label(ndimage.binary_closing(diff, iterations=2)); sz = ndimage.sum(diff, lab, range(1, n + 1)); big = lab == (np.argmax(sz) + 1)
big = big & (dd > 14)                                                  # drop background pixels the closing swallowed (neckline slivers)
holes = ndimage.binary_fill_holes(big) & ~big; hl, hn = ndimage.label(holes)
for i, a in enumerate(ndimage.sum(holes, hl, range(1, hn + 1))):
    if a < 600: big[hl == i + 1] = True                                # only tiny holes (eyes' highlights etc.) are refilled
Pa = np.asarray(P, int); R, G, Bc = Pa[..., 0], Pa[..., 1], Pa[..., 2]
bgcol = ((G > R + 25) & (G > Bc + 10)) | ((R > 90) & (R < 195) & (G > 50) & (G < 135) & (Bc < 75) & (R - Bc > 60))   # green leaves / brown bench left on the mask edge
big = big & ~ndimage.binary_dilation(bgcol, iterations=1)
big = ndimage.binary_opening(big, iterations=2); big = ndimage.binary_erosion(big, iterations=2)   # erode 2 px: no background fringe on the hair
mask = Image.fromarray((big * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.4))
CX, CY, SZ = [int(v) for v in os.environ.get('PFP', '1170,1590,1900').split(',')]
box = (CX - SZ // 2, CY - SZ // 2, CX + SZ // 2, CY + SZ // 2)
hexim = P.crop(box); mk = mask.crop(box)
SH = int(os.environ.get('SH', '1335'))                                  # shoulder top line (crop px): the thin strip of bench/shadow just above it is not Hex
ma = np.asarray(mk).copy(); ma[SH - 45:SH + 2, :int(SZ * 0.28)] = np.where(np.arange(SH + 2 - (SH - 45))[:, None] < 44, 0, ma[SH - 45:SH + 2, :int(SZ * 0.28)])
ma[SH - 45:SH - 1, int(SZ * 0.62):] = 0; ma[SH - 45:SH + 14, int(SZ * 0.78):] = 0
mk = Image.fromarray(ma)
N = SZ
yy, xx = np.mgrid[0:N, 0:N].astype(float); cx0, cy0 = N * 0.5, N * 0.46
r = np.hypot(xx - cx0, yy - cy0) / (N * 0.72); ang = np.arctan2(yy - cy0, xx - cx0)
rays = (np.sin(ang * 9) > 0).astype(float) * 0.10 * np.clip(r * 1.6, 0, 1)
t = np.clip(r, 0, 1)[..., None]
c0 = np.array([255, 233, 96]); c1 = np.array([255, 140, 36])
bg = c0 * (1 - t) + c1 * t; bg = np.clip(bg + 255 * rays[..., None], 0, 255).astype('uint8')
bgim = Image.fromarray(bg)
stick = mk.filter(ImageFilter.MaxFilter(int(SZ * 0.012) | 1)).filter(ImageFilter.GaussianBlur(1.5))   # white sticker outline
shadow = Image.new('L', (N, N), 0); shadow.paste(stick, (int(N * 0.006), int(N * 0.012))); shadow = shadow.filter(ImageFilter.GaussianBlur(N * 0.012)).point(lambda v: int(v * 0.35))
out = Image.composite(Image.new('RGB', (N, N), (40, 20, 10)), bgim, shadow)
out = Image.composite(Image.new('RGB', (N, N), (255, 255, 255)), out, stick)
out = Image.composite(hexim, out, mk)
pfp = out
pfp.resize((1080, 1080), Image.LANCZOS).save('out/blockburb_profile_1080.png')
pfp.resize((800, 800), Image.LANCZOS).save('out/blockburb_profile_800.png')
def circ(im, n):
    c = im.resize((n, n), Image.LANCZOS); m = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255)
    o = Image.new('RGB', (n, n), (255, 255, 255)); o.paste(c, (0, 0), m.resize((n, n), Image.LANCZOS)); return o
sheet = Image.new('RGB', (900, 330), (245, 245, 245)); x = 15
for n in (300, 110, 48):
    sheet.paste(circ(pfp, n), (x, 15 if n == 300 else 120)); x += n + 25
sheet.save('out/profile_circle_check.jpg', quality=92)

# ---- banner 2560x1440: the plate's 16:9 strip, title + tagline inside the phone-safe box ----
def strip(path):
    A = Image.open(path).convert('RGB'); W, H = A.size; hh = int(W * 1440 / 2560); y0 = H // 2 - hh // 2
    return A.crop((0, y0, W, y0 + hh)).resize((2560, 1440), Image.LANCZOS)
b = strip(f'{RAW3}/f0001.jpg'); d = ImageDraw.Draw(b)
TX = int(os.environ.get('TX', '1570')); TY = int(os.environ.get('TY', '640'))
def text(t, size, cx, cy, fill, stroke, sh=8, sc=(25, 18, 40)):
    f = ImageFont.truetype(F, size); w = d.textlength(t, font=f)
    d.text((cx - w / 2 + sh, cy + sh), t, font=f, fill=sc, anchor='lm', stroke_width=stroke, stroke_fill=sc)
    d.text((cx - w / 2, cy), t, font=f, fill=fill, anchor='lm', stroke_width=stroke, stroke_fill=(25, 18, 40))
text('BLOCKBURB', int(os.environ.get('TS', '200')), TX, TY, (255, 217, 58), 11)
tw = d.textlength('BLOCKBURB', font=ImageFont.truetype(F, int(os.environ.get('TS', '200'))))
ss = 40
while d.textlength('IN THIS TOWN, EVERY RULE IS STRANGE', font=ImageFont.truetype(F, ss + 1)) < tw: ss += 1
text('IN THIS TOWN, EVERY RULE IS STRANGE', ss, TX, TY + 150, (255, 255, 255), 7, 5); print('title w', tw, 'tagline size', ss)
b.save('out/blockburb_banner_2560.png')
c = b.copy(); dc = ImageDraw.Draw(c)
dc.rectangle((0, 509, 2559, 931), outline=(0, 255, 255), width=6)          # desktop: full width x 423 high
dc.rectangle((507, 509, 2053, 931), outline=(255, 0, 255), width=6)        # mobile / TV-safe: 1546 x 423
c.resize((1280, 720)).save('out/banner_safe_area_check.jpg', quality=90)
# phone preview: only the magenta box
b.crop((507, 509, 2053, 931)).save('out/banner_phone_view.jpg', quality=92)
print('ok')
