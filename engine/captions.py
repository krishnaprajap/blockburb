#!/usr/bin/env python3
"""captions.py [work/words.json] [work/captions.ass] -> word-timed burn-in captions (ASS) for a 1080x1920 short.

Chunks of 1-3 words (a new chunk after punctuation, a pause > 0.35 s or ~16 characters), upper case, white with a thick plum
outline, the word being spoken in yellow, a quick pop when a chunk appears. Each chunk shows 2 frames before its first word.
Sits at ~71 % of the height, clear of the Shorts/Reels buttons. Per-shot height overrides (to dodge a sign or a face):
work/caption_pos.json = [{"a": first_frame, "b": last_frame, "y": 0.3}]   (y = fraction of the height from the top).
Font: Anton (condensed; falls back through fontconfig if missing). Options: --font NAME --size PX.
"""
import json, os, re, sys

args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = {sys.argv[i][2:]: sys.argv[i + 1] for i in range(1, len(sys.argv) - 1) if sys.argv[i].startswith("--")}
src = args[0] if args else "work/words.json"
dst = args[1] if len(args) > 1 else "work/captions.ass"
FONT, SIZE = opt.get("font", "Anton"), int(opt.get("size", 110))   # SIZE = visual em in px (cap height ~0.75 em)
W, H, FPS, LEAD = 1080, 1920, 30, 2 / 30
words = json.load(open(src))
words = [w for w in words if re.sub(r"[^\w']", "", w["w"])]
dur = None
pj = os.path.join(os.path.dirname(src), "phrases.json")
if os.path.exists(pj):
    try: dur = float(json.load(open(pj)).get("duration"))
    except Exception: dur = None
pos = json.load(open("work/caption_pos.json")) if os.path.exists("work/caption_pos.json") else []

# ---- chunking: up to 4 words that fit one line (measured with the real font), break after punctuation or a pause,
# and never end a chunk on a little word ("a", "with") - it moves to the next chunk instead
SMALL = {"a", "an", "the", "of", "to", "and", "with", "in", "on", "at", "for", "his", "her", "their", "its", "so", "but", "or", "by", "from", "as"}
bare = lambda t: re.sub(r"[^\w']", "", t).lower()
MAXW = int(W * 0.78) - 2 * 11 - 4   # the box (text + outline 11 + shadow 4), centred, must end before the Like/Share buttons at x 0.89: the gate's own rule
# libass sizes a font by its line height (ascent + descent), not its em: convert so SIZE means the visual em,
# and measure widths with the same font (calibrated: libass draws ~0.9x the Pillow advance width)
ASS_SIZE, width = SIZE, (lambda t: len(t) * SIZE * 0.5)
try:
    import subprocess
    from PIL import ImageFont
    local = os.path.join(os.path.dirname(os.path.abspath(__file__)), "web", FONT + ".ttf")   # bundled font first (Windows has no fc-match)
    path = local if os.path.exists(local) else subprocess.run(["fc-match", "-f", "%{file}", FONT], capture_output=True, text=True).stdout.strip()
    _f = ImageFont.truetype(path, SIZE)
    ASS_SIZE = sum(_f.getmetrics())
    width = lambda t: _f.getlength(t.upper()) * 0.9 + 24
except Exception:
    pass
txt = lambda ws: " ".join(re.sub(r"[.,:;\"]", "", x["w"]) for x in ws)
chunks, cur = [], []
for i, w in enumerate(words):
    if cur:
        prev = cur[-1]
        hard = bool(re.search(r"[.,:;?!]$", prev["w"])) or (w["s"] - prev["e"]) > 0.35
        soft = len(cur) >= 4 or width(txt(cur + [w])) > MAXW
        if hard: chunks.append(cur); cur = []
        elif soft:
            if bare(prev["w"]) in SMALL and len(cur) > 1: cur.pop(); chunks.append(cur); cur = [prev]
            else: chunks.append(cur); cur = []
    cur.append(w)
if cur: chunks.append(cur)
# no orphan: a 1-word chunk after a soft split takes words back from the chunk before it ("STARED AT / THE CLOCK TOWER", not "STARED AT THE CLOCK / TOWER")
for i in range(1, len(chunks)):
    A, B = chunks[i - 1], chunks[i]
    if len(B) != 1 or len(A) < 3 or re.search(r"[.,:;?!]$", A[-1]["w"]) or B[0]["s"] - A[-1]["e"] > 0.35: continue
    na, nb = A[:-1], [A[-1]] + B
    if bare(na[-1]["w"]) in SMALL and len(na) > 1: na, nb = na[:-1], [na[-1]] + nb
    if len(nb) <= 4 and width(txt(nb)) <= MAXW: chunks[i - 1], chunks[i] = na, nb

def clean(t):  # captions drop . , : ; but keep ? ! apostrophes and decimal points (1.01)
    return re.sub(r"(?<!\d)[.,]|[.,](?!\d)|(?<!\d):|:(?!\d)|[;\"]", "", t).upper()   # a colon between digits stays (11:59)

def ts(t):
    t = max(0.0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

YEL, WHT, INKC = "&H004AD8FF&", "&H00FFFFFF&", "&H00261724&"   # ASS colours are &HAABBGGRR
def margin_v(t):
    f = t * FPS
    for p in pos:
        if p["a"] <= f <= p["b"]: return int(H * (1 - p["y"]))
    return int(H * 0.29)

events = []
for ci, ch in enumerate(chunks):
    start = ch[0]["s"] - LEAD
    end_chunk = chunks[ci + 1][0]["s"] - LEAD if ci + 1 < len(chunks) else ch[-1]["e"] + 0.6
    end_chunk = min(end_chunk, ch[-1]["e"] + 0.9)
    if dur: end_chunk = min(end_chunk, dur)
    mv = margin_v(start)
    for wi, w in enumerate(ch):
        a = start if wi == 0 else w["s"] - LEAD
        b = (ch[wi + 1]["s"] - LEAD) if wi + 1 < len(ch) else end_chunk
        if b <= a: continue
        parts = []
        for k, x in enumerate(ch):
            c = YEL if k == wi else WHT
            parts.append(f"{{\\c{c}}}{clean(x['w'])}")
        pop = "{\\fscx82\\fscy82\\t(0,90,\\fscx104\\fscy104)\\t(90,150,\\fscx100\\fscy100)}" if wi == 0 else ""
        events.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,{mv},,{pop}{' '.join(parts)}")

head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,{FONT},{ASS_SIZE},{WHT},{WHT},{INKC},&H80000000&,0,0,0,0,100,100,1,0,1,11,4,2,90,90,{int(H * 0.29)},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
open(dst, "w").write(head + "\n".join(events) + "\n")
print(f"{dst}: {len(chunks)} chunks, {len(events)} events, font {FONT} em {SIZE}px (ASS size {ASS_SIZE})")
