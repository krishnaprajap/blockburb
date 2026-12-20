#!/bin/bash
# finish.sh "Title" (run in the project folder after mix.py): one linear gain to ~-14 LUFS + -1 dBFS peak limiter, word-timed captions
# burned in (default; CAPTIONS=0 bash finish.sh "Title" for a clean version), encode H.264 + AAC, QA (freeze / black / loudness), QA sheet,
# then the FINAL video check (videocheck.py -> out/videocheck.txt + red DON'T POST / green READY banner)
set -e
TITLE="${1:-short}"
E="$(cd "$(dirname "$0")" && pwd)"   # engine folder (helpers live next to this script)
PY="${PYTHON:-python3}"   # render.ps1 passes the real python path (Windows has no python3)
"$PY" "$E/finish_audio.py"
NF=$("$PY" -c "import json; print(json.load(open('episode.json'))['frames'])" 2>/dev/null || ls frames/f*.jpg | wc -l)   # episode.json, not ls: old frames past the end must not get in
NAME=$(printf '%s' "$TITLE" | tr ' ' '_' | tr -d '<>:"/\\|?*' | sed 's/[._]*$//')   # file name Windows accepts: no < > : " / \ | ? *, no trailing dot
OUT="out/$NAME${VSUFFIX:-}.mp4"                                                                 # (v1.04 "You Laughed? You Lost." stopped the PC at step 6)
# JPEG frames are full range; newer ffmpeg (the PC) kept that = a "yuvj420p" video some phones show too contrasty. Always standard (tv) range:
RANGE="scale=in_range=pc:out_range=tv,format=yuv420p"; VF=()
if [ "${CAPTIONS:-1}" != "0" ] && [ -f work/words.json ]; then
  "$PY" "$E/captions.py" work/words.json work/captions.ass
  mkdir -p work/fonts; cp "$E/web/Anton.ttf" work/fonts/   # bundle the caption font so it works on any PC (Windows had no Anton -> fallback font)
  VF=(-vf "ass=work/captions.ass:fontsdir=work/fonts,$RANGE")
else
  OUT="out/$NAME${VSUFFIX:-}-clean.mp4"; echo "captions: off"; VF=(-vf "$RANGE")
fi
mkdir -p out
ffmpeg -y -loglevel error -framerate 30 -i frames/f%04d.jpg -i work/final.wav -map 0:v -map 1:a "${VF[@]}" \
  -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -color_range tv -profile:v high -c:a aac -b:a 256k -ar 48000 \
  -frames:v "$NF" -movflags +faststart -metadata title="$TITLE" "$OUT"
echo "encoded $OUT ($NF frames)"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of default=nw=1 "$OUT"
echo "--- freeze (>=0.4 s) / black"
ffmpeg -hide_banner -i "$OUT" -vf "freezedetect=n=0.002:d=0.4,blackdetect=d=0.1:pix_th=0.10" -an -f null - 2>&1 | grep -E "freeze_(start|duration)|black_start" || echo "none"
echo "--- loudness"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep -E "I:|Peak:" || true
"$PY" - "$OUT" <<'EOF'
import sys, subprocess, os
from PIL import Image, ImageDraw
out = sys.argv[1]; os.makedirs("out/qa", exist_ok=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", out, "-vf", "fps=1/2,scale=216:384", "out/qa/q%03d.jpg"], check=True)
fs = sorted(f for f in os.listdir("out/qa") if f.startswith("q"))
cols = 11; rows = (len(fs) + cols - 1) // cols
S = Image.new("RGB", (cols * 216, rows * 404), (20, 20, 24)); d = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    x, y = (i % cols) * 216, (i // cols) * 404
    S.paste(Image.open("out/qa/" + f), (x, y + 20)); d.text((x + 4, y + 4), f"{i*2}s", fill=(255, 255, 255))
S.save("out/qa_sheet.jpg", quality=85); print("out/qa_sheet.jpg")
EOF
echo "--- final video check"
"$PY" "$E/videocheck.py" "$OUT" || echo "videocheck could not run (send Claude a screenshot)"
