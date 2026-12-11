#!/bin/bash
# run.sh: the checks' own test. Runs clipcheck + hookcheck on the planted-mistakes scene (story.js) and the final video check on a
# synthetic video (videotest.sh). Every line of expect.txt must be found, nothing may be flagged in the clean shot. PASS = exit 0.
E="$(cd "$(dirname "$0")/.." && pwd)"; cd "$E/selftest"; mkdir -p out
node "$E/clipcheck.mjs" . > out/out.txt 2>&1; python3 "$E/hookcheck.py" . --final >> out/out.txt 2>&1
bash "$E/selftest/videotest.sh" > out/video.txt 2>&1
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
