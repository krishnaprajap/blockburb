#!/bin/bash
# gate.sh [stills|render] : run in the episode folder. 🔴 EVERY check in ONE command. Nothing goes to the owner unless it ends GREEN:
# the hooks in .claude/settings.json block sending stills (stills gate) and the render command (render gate) otherwise,
# and render.ps1 on the PC refuses to render a version that did not pass the render gate.
#   0 selftest   the checks must still catch every planted mistake (engine/selftest; re-runs only when the engine changed, ~40 s)
#   1 hook       voice at frame 0, first sentence by ~2 s, hook 65+, sound hit, end on the last line, captions, owner's voice notes
#                (+ the format: "long" 100-140 s, "loop" 15-30 s with a hard cut, "music")
#   1c post      post.md (once written): title, hashtags spelled right, footer, the pinned one-tap choice, no parts / subscribe ask (postcheck.py)
#   2 frames     clips (characters, props, walls, feet, floating) + look (head/body cut, hidden faces, UI zones, captions over faces,
#                blob in front of the lens, giants, sitting/lying, feet in wide shots, void, mirrored labels, hook text 3-6 words,
#                motion in the first 0.4 s, end card <= 1 s) + the owner's notes (checks.txt). stills = every 2nd frame, render = EVERY frame
#   3 allow.txt  only the intended contacts/poses pass (each also written in script.md)
#   5 audio      (8 Dec 2026, owner: LAB-TEST 1 sounded crackly) the sound built like the PC builds it: voice not clipped + fitted
#                without a big stretch (<= x1.08), limiter click-free (no gain jumps) and <= 6 dB, no clipping, -14 LUFS, <= -1 dBTP (audiocheck.py)
#   4 changes    since the owner's OK (approved/, made by approve.sh): every changed frame is listed + work/changes.jpg (before | after).
#                stills gate: shown as "needs the owner's OK"; render gate: RED until the owner OKs them and approve.sh runs again.
# Writes work/gate.txt (all lines) + gate.ok (JSON: hash, mode, green; committed). Exit 0 = GREEN.
set -u
E="$(cd "$(dirname "$0")" && pwd)"; MODE="${1:-stills}"; [ -f story.js ] || { echo "run gate.sh in an episode folder"; exit 2; }
[ "$MODE" = stills ] || [ "$MODE" = render ] || { echo 'usage: gate.sh [stills|render]'; exit 2; }
mkdir -p work; : > work/gate.txt; RED=(); OK_NOTE=()
NF=$(python3 -c "import json; print(json.load(open('episode.json'))['frames'])" 2>/dev/null || echo 0)
[ "$NF" -gt 0 ] || { echo "episode.json needs \"frames\""; exit 2; }
FLAT=$(python3 -c "import json; print(1 if json.load(open('episode.json')).get('renderer') == 'flat2d' else 0)" 2>/dev/null || echo 0)   # Flat Animation episode: the 2D renderer + its own frame check (engine/flat/)
HASH=$(node "$E/gatehash.mjs" .)
rm -f gate.ok

# 0 selftest (cached by the engine hash)
EH=$(node "$E/gatehash.mjs" . --engine); C="$E/selftest/out/pass.txt"; mkdir -p "$E/selftest/out"
if [ "$FLAT" = 1 ]; then
  node "$E/flat/flatcheck.mjs" --selftest > work/flatself.txt 2>&1 || RED+=("SELFTEST the flat frame check is broken: $(head -3 work/flatself.txt | tr '\n' ';')")
  tail -1 work/flatself.txt
elif [ "$(cat "$C" 2>/dev/null)" != "$EH" ]; then
  echo "0 selftest: the engine changed, proving the checks still catch every planted mistake (~40 s)..."
  if bash "$E/selftest/run.sh" > "$E/selftest/out/run.txt" 2>&1; then echo "$EH" > "$C"; else RED+=("SELFTEST the checks themselves are broken: $(grep -vE '^SELFTEST' "$E/selftest/out/run.txt" | head -3 | tr '\n' ';')"); fi
  tail -1 "$E/selftest/out/run.txt"
fi

# 1 hook
python3 "$E/hookcheck.py" . $([ "$MODE" = render ] && echo --final) > work/hook.txt 2>&1
while IFS= read -r l; do case "$l" in note:*) OK_NOTE+=("$l");; *" problems") ;; "") ;; *) RED+=("$l");; esac; done < work/hook.txt

# 1b frame 0 (RULE 15, 13 Dec 2026: episode.json "bright0": true): bright + colourful first 2 s, measured; the line-1 caption at 0.0 s
python3 "$E/frame0check.py" . > work/frame0.txt 2>&1
while IFS= read -r l; do case "$l" in note:*) OK_NOTE+=("$l");; "") ;; *) RED+=("$l");; esac; done < work/frame0.txt

# 1c post pack (postcheck.py, owner 20 Dec 2026): once post.md exists, every packaging rule (title, hashtags spelled right, footer,
#    the pinned one-tap choice, no parts, no subscribe ask, checks.txt nopost) must pass; before that it is only a note
python3 "$E/postcheck.py" . > work/post.txt 2>&1
grep -qE "^[0-9]+ problems" work/post.txt || RED+=("POST CHECK CRASHED: $(tail -2 work/post.txt | tr '\n' ' ')")
while IFS= read -r l; do case "$l" in note:*) OK_NOTE+=("$l");; *" problems") ;; "") ;; *) RED+=("$l");; esac; done < work/post.txt

# 2 frames (+ owner's notes)
if [ "$MODE" = render ]; then FR="0-$((NF - 1)):1"; else FR="0-$((NF - 1)):2"; fi
echo "2 frames $FR: clips, look, owner's notes..."
if [ "$FLAT" = 1 ]; then FRAMES="$FR" node "$E/flat/flatcheck.mjs" . > work/clips.txt 2>&1 || true; else FRAMES="$FR" node "$E/clipcheck.mjs" . > work/clips.txt 2>&1 || true; fi
grep -qE "^[0-9]+ problems" work/clips.txt || RED+=("CHECKER CRASHED: $(grep -iE 'error' work/clips.txt | head -2 | tr '\n' ' ')")

# 3 allow.txt
ALLOW=""; [ -f allow.txt ] && ALLOW="$(grep -vE '^\s*(#|$)' allow.txt | paste -sd'|')"
while IFS= read -r l; do RED+=("$l"); done < <(grep -E '^f[0-9]+ ' work/clips.txt | grep -vE "${ALLOW:-^NO_ALLOWED_CONTACTS$}" || true)

# 4 changes since the owner's OK
CHG=""
if [ -f approved/frames.txt ] && [ "$(cat approved/hash.txt 2>/dev/null)" != "$HASH" ]; then
  echo "4 changes since the owner's OK: re-rendering the approved frames small..."
  rm -rf work/now; SCALE=0.25 Q=0.8 node "$E/render.mjs" work/now "$(cat approved/frames.txt)" > /dev/null 2>&1 || true
  CHG=$(python3 - <<'PY'
import os
from PIL import Image, ImageChops, ImageDraw
import numpy as np
ch = []
for f in sorted(os.listdir("approved")):
    if not f.endswith(".jpg"): continue
    a = np.asarray(Image.open("approved/" + f).convert("L"), dtype=float); n = "work/now/" + f
    b = np.asarray(Image.open(n).convert("L"), dtype=float) if os.path.exists(n) else a * 0
    if a.shape != b.shape or np.abs(a - b).mean() > 0.8: ch.append(f)
if ch:
    k = ch[:16]; C = min(4, len(k)); S = Image.new("RGB", (C * 550, ((len(k) + C - 1) // C) * 500), "white"); d = ImageDraw.Draw(S)
    for i, f in enumerate(k):
        x, y = (i % C) * 550, (i // C) * 500
        for j, src in enumerate(("approved/", "work/now/")):
            if os.path.exists(src + f): S.paste(Image.open(src + f).convert("RGB"), (x + j * 275, y + 18))
        d.text((x + 4, y + 2), f"{f[:-4]}  before | after", fill=(200, 0, 0))
    S.save("work/changes.jpg", quality=85)
print(" ".join(f[1:-4].lstrip("0") or "0" for f in ch))
PY
)
  if [ -n "$CHG" ]; then
    MSG="CHANGED since the owner's OK: frames $CHG (work/changes.jpg = before | after): show the owner, get the OK, then approve.sh"
    if [ "$MODE" = render ]; then RED+=("$MSG"); else OK_NOTE+=("needs the owner's OK: $MSG"); fi
  fi
fi

# 5 audio (audiocheck.py builds the mix like render.ps1; render mode only needs it, stills runs it too once there is an audio script)
if [ "$MODE" = render ] || python3 -c "import json,os,sys; c=json.load(open('episode.json')); sys.exit(0 if c.get('audio') and os.path.exists(c['audio']) else 1)" 2>/dev/null; then
  python3 "$E/audiocheck.py" . > work/audio.txt 2>&1 || true
  grep -qE "^[0-9]+ problems" work/audio.txt || RED+=("AUDIO CHECK CRASHED: $(tail -2 work/audio.txt | tr '\n' ' ')")
  while IFS= read -r l; do case "$l" in note:*) OK_NOTE+=("$l");; *" problems") ;; "") ;; *) RED+=("$l");; esac; done < work/audio.txt
fi

# report
{ printf '%s\n' "${OK_NOTE[@]}"; printf '%s\n' "${RED[@]}"; } | grep -v '^$' > work/gate.txt
GREEN=$([ ${#RED[@]} -eq 0 ] && echo true || echo false)
printf '{ "hash": "%s", "mode": "%s", "green": %s, "frames": "%s", "changed": "%s", "date": "%s" }\n' "$HASH" "$MODE" "$GREEN" "$FR" "$CHG" "$(date -u '+%F %H:%M UTC')" > gate.ok
for n in "${OK_NOTE[@]}"; do echo "  $n"; done
if [ "$GREEN" = true ]; then
  printf '\033[42;30m ✅ GATE GREEN (%s, frames %s): every check passed. %s\033[0m\n' "$MODE" "$FR" "$([ -n "$CHG" ] && echo "Changed frames need the owner's OK.")"; exit 0
fi
printf '\033[41;97m 🔴 GATE RED (%s): %s problems. Fix EVERY one before the owner sees anything (allowed only via allow.txt + script.md). \033[0m\n' "$MODE" "${#RED[@]}"
printf '%s\n' "${RED[@]}" | sed -E 's/^f([0-9]+) /\1 /; s/ depth .*//; s/ hovering .*/ hovering/; s/ \(.*$//' \
  | awk '{ if ($1 ~ /^[0-9]+$/) { f=$1; $1=""; k=$0; if (!(k in a)) a[k]=f; b[k]=f; n[k]++ } else { k=" " $0; a[k]=""; n[k]++ } }
         END { for (k in a) print n[k] "x" k (a[k] != "" ? "  (frames " a[k] "-" b[k] ")" : "") }' | sort -rn | head -30
echo "all lines: work/gate.txt"
exit 1
