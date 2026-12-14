#!/bin/bash
# run.sh: the checks' own test. Runs clipcheck + hookcheck on the planted-mistakes scene (story.js) and the final video check on a
# synthetic video (videotest.sh). Every line of expect.txt must be found, nothing may be flagged in the clean shot. PASS = exit 0.
E="$(cd "$(dirname "$0")/.." && pwd)"; cd "$E/selftest"; mkdir -p out
node "$E/clipcheck.mjs" . > out/out.txt 2>&1; python3 "$E/hookcheck.py" . --final >> out/out.txt 2>&1
bash "$E/selftest/videotest.sh" > out/video.txt 2>&1
python3 "$E/frame0check.py" --selftest > out/frame0.txt 2>&1   # rule 15: a night sky / grey / dim frame 0 must be flagged, a bright colourful one must not
# music short (episode.json "format": "music", 11 Dec 2026): a track with a 1.5 s hole and a 2 s silent tail, the first sentence ends late.
# The music rules must catch both; the hook rules must still apply; the story-length rules (length, pace, end tail) must stay quiet.
python3 - "$E" <<'PY'
import sys, numpy as np
sys.path.insert(0, sys.argv[1]); from dsp import write_wav
sr = 48000; t = np.arange(10 * sr) / sr; m = 0.3 * np.sin(2 * np.pi * 110 * t) * ((t >= 2.7) & (t < 5.0) | (t >= 6.5) & (t < 8.0))
write_wav("music/work/music.wav", np.stack([m, m]))
PY
python3 "$E/hookcheck.py" music --final > out/music.txt 2>&1
python3 - <<'PY'
import re, sys
out = open("out/out.txt").read().splitlines(); miss, bad, fa = [], [], []
for l in open("expect.txt"):
    l = l.strip()
    if not l or l.startswith("#"): continue
    if l.startswith("clean "):
        a, b = map(int, l.split()[1].split("-"))
        bad += [o for o in out if (m := re.match(r"f(\d+) ", o)) and a <= int(m.group(1)) <= b]
    elif l.startswith("absent "): fa += [o for o in out if re.search(l[7:], o)]
    elif not any(re.search(l, o) for o in out): miss.append(l)
vid = [l for l in open("out/video.txt").read().splitlines() if l.startswith("MISSED")]
vid += [l for l in open("out/frame0.txt").read().splitlines() if "MISSED" in l or "FAIL" in l]
mus = open("out/music.txt").read().splitlines()
for l in [r"^music stops 2\.0 s before the end", r"^music silent for 1\.5 s after the first sentence", r"^hook first sentence ends at 2\.60 s"]:
    if not any(re.search(l, o) for o in mus): miss.append("music short: " + l)
bad += [o for o in mus if re.match(r"(length|pace|end) ", o)]   # the story rules must stay quiet in a music short
for m in miss: print("MISSED planted mistake:", m)
for b in bad[:10]: print("FALSE ALARM in the clean shot:", b)
for b in fa[:10]: print("FALSE ALARM on an allowed case:", b)
for v in vid: print(v)
err = [o for o in out if "pageerror" in o.lower() or "Error:" in o]
for e in err[:3]: print("CHECKER CRASHED:", e)
ok = not (miss or bad or fa or vid or err)
print("SELFTEST PASS" if ok else f"SELFTEST FAIL ({len(miss)} missed, {len(bad) + len(fa)} false alarms, {len(vid)} video, {len(err)} crashes)")
sys.exit(0 if ok else 1)
PY
