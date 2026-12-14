#!/usr/bin/env python3
"""frame0check.py <episode dir> | --selftest : RULE 15 (owner, 13 Dec 2026; MISTAKES F6), only for an episode.json with "bright0": true.
The BRIGHT FRAME 0: frames 0-59 (the first 2 s) rendered small, then measured, never judged by eye:
  mean luma 130+ · near-black pixels (luma < 40) 8% or less · colourfulness 70+ (Hasler-Susstrunk; the 38 viral frame 0s: 153 / 0% / 87)
  + the burned-in line-1 caption starts at 0.0 s (work/captions.ass: no hook-text box over the picture carries the words instead).
The "no hook-text box" part lives in clipcheck.mjs (same flag). Prints one line per problem (gate.sh makes them RED). --selftest plants a night sky,
a grey frame and an empty-colour frame: all must be flagged, a bright colourful frame must not."""
import sys, os, json, re, subprocess
import numpy as np

MIN_LUMA, MAX_DARK, MIN_COLOR = 130.0, 0.08, 70.0

def stats(rgb):
    a = rgb.astype(np.float64); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    rg, yb = r - g, 0.5 * (r + g) - b
    col = np.sqrt(rg.std() ** 2 + yb.std() ** 2) + 0.3 * np.sqrt(rg.mean() ** 2 + yb.mean() ** 2)
    return float(luma.mean()), float((luma < 40).mean()), float(col)

def verdict(rows):
    """rows = [(luma, dark, colour)] of the sampled frames -> list of problem lines"""
    L = float(np.mean([r[0] for r in rows])); D = float(np.mean([r[1] for r in rows])); C = float(np.mean([r[2] for r in rows])); P = []
    if L < MIN_LUMA: P.append(f"f0 frame 0 too dark: mean luma {L:.0f} over frames 0-59 (needs {MIN_LUMA:.0f}+; the viral frame 0s: 153)")
    if D > MAX_DARK: P.append(f"f0 frame 0 has {D * 100:.0f}% near-black pixels (needs {MAX_DARK * 100:.0f}% or less; the viral frame 0s: 0%)")
    if C < MIN_COLOR: P.append(f"f0 frame 0 not colourful enough: colourfulness {C:.0f} (needs {MIN_COLOR:.0f}+; the viral frame 0s: 87)")
    return P, (L, D, C)

def selftest():
    rng = np.random.default_rng(1); h, w = 96, 54
    night = np.zeros((h, w, 3)); night[..., 2] = 60; night[: h // 2] = (12, 14, 40); night[h // 2:] = (30, 36, 70)       # a night sky: dark blue
    grey = np.full((h, w, 3), 118.0) + rng.normal(0, 3, (h, w, 3))                                                       # bright enough, no colour
    dim = np.zeros((h, w, 3)); dim[...] = (150, 70, 40); dim[: h // 3] = (20, 20, 20)                                    # a third of the frame black
    good = np.zeros((h, w, 3)); good[: h // 2] = (150, 235, 205); good[h // 2:] = (255, 140, 120); good[40:60, 10:40] = (255, 215, 80)
    bad = 0
    for n, im, want in (("night", night, True), ("grey", grey, True), ("dim", dim, True), ("good", good, False)):
        P, _ = verdict([stats(np.clip(im, 0, 255))] * 3)
        if bool(P) != want: print(f"MISSED frame0check {n}: expected {'a flag' if want else 'silence'}, got {P}"); bad += 1
    print("FRAME0CHECK SELFTEST " + ("FAIL" if bad else "PASS")); return 1 if bad else 0

def main(ep):
    try: cfg = json.load(open(os.path.join(ep, "episode.json")))
    except Exception: return 0
    if not cfg.get("bright0"): return 0
    E = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(ep, "work", "f0"); os.makedirs(out, exist_ok=True)
    for f in os.listdir(out): os.remove(os.path.join(out, f))
    env = dict(os.environ, SCALE="0.25", Q="0.85")
    subprocess.run(["node", os.path.join(E, "render.mjs"), out, "0,10,20,30,40,50,59"], cwd=ep, env=env, capture_output=True)
    from PIL import Image
    rows = [stats(np.asarray(Image.open(os.path.join(out, f)).convert("RGB"))) for f in sorted(os.listdir(out)) if f.endswith(".jpg")]
    if not rows: print("f0 frame0check: no frames rendered"); return 0
    P, (L, D, C) = verdict(rows)
    for p in P: print(p)
    cap = os.path.join(ep, "work", "captions.ass"); first = None
    if os.path.exists(cap):
        for l in open(cap, encoding="utf8"):
            m = re.match(r"Dialogue:\s*\d+,(\d+):(\d+):([\d.]+),", l)
            if m: first = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3)); break
    if first is None or first > 0.1: print(f"f0 the line-1 caption must be on screen at frame 0 (first caption starts at {first} s): no hook-text box, the words ride the caption")
    print(f"note: frame 0 measured (frames 0-59): luma {L:.0f} / near-black {D * 100:.1f}% / colourfulness {C:.0f}")
    return 0

if __name__ == "__main__":
    sys.exit(selftest() if "--selftest" in sys.argv else main(sys.argv[1] if len(sys.argv) > 1 else "."))
