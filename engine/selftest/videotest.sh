#!/bin/bash
# videotest.sh: the final video check's own test on a synthetic 2 s episode (no rendering, ~20 s). The good video must be GREEN;
# every planted fault must be caught. Prints "MISSED ..." lines for anything it fails to catch.
E="$(cd "$(dirname "$0")/.." && pwd)"; V="$E/selftest/out/video"; rm -rf "$V"; mkdir -p "$V/work" "$V/frames" "$V/out"; cd "$V"
echo '{ "title": "VT", "frames": 90, "seconds": 3.0 }' > episode.json
ffmpeg -loglevel error -f lavfi -i "testsrc2=s=1080x1920:r=30" -frames:v 90 -q:v 3 -start_number 0 frames/f%04d.jpg
python3 - "$E" <<'PY'
import json, sys, numpy as np
sys.path.insert(0, sys.argv[1]); from dsp import write_wav
W = [{"w": "One", "s": 0.0, "e": 0.3}, {"w": "two", "s": 0.35, "e": 0.7}, {"w": "three.", "s": 0.8, "e": 1.3}, {"w": "Four", "s": 1.4, "e": 1.85}]
json.dump(W, open("work/words.json", "w"))
sr = 48000; r = np.random.default_rng(7); v = np.zeros(3 * sr)
for w in W: a, b = int(w["s"] * sr), int(w["e"] * sr); v[a:b] = r.standard_normal(b - a) * 0.3 * np.hanning(b - a)
write_wav("work/voice28.wav", v[None, :]); write_wav("work/mix.wav", np.stack([v, v]) + 0.01 * np.sin(2 * np.pi * 220 * np.arange(3 * sr) / sr))
PY
bash "$E/finish.sh" "VT" > finish.txt 2>&1
G="out/VT.mp4"; chk() { python3 "$E/videocheck.py" "$1" > "$1.txt" 2>&1; grep -qE "$2" "$1.txt" || echo "MISSED video: $3"; }
grep -q "^0 problems" <(python3 "$E/videocheck.py" "$G" 2>&1) || echo "MISSED video: the good video is not green ($(python3 "$E/videocheck.py" "$G" 2>&1 | grep -vE '^note' | head -2 | tr '\n' ' '))"
enc() { local o="${@: -1}"; set -- "${@:1:$#-1}"; ffmpeg -loglevel error -y -framerate 30 "$@" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -frames:v 90 -t 3 "$o"; }
enc -i frames/f%04d.jpg -i work/final.wav -map 0:v -map 1:a out/nocap.mp4; chk out/nocap.mp4 "no captions on screen" "captions missing"
enc -start_number 1 -i frames/f%04d.jpg -i work/final.wav -map 0:v -map 1:a -vf "ass=work/captions.ass:fontsdir=work/fonts,tpad=stop_mode=clone:stop_duration=1" out/shift.mp4; chk out/shift.mp4 "shifted by a frame|does not match" "picture 1 frame off"
enc -i frames/f%04d.jpg -i work/final.wav -map 0:v -map 1:a -vf "ass=work/captions.ass:fontsdir=work/fonts" -af "adelay=200:all=1" out/late.mp4; chk out/late.mp4 "voice is \+200 ms off" "voice 200 ms late"
enc -i frames/f%04d.jpg -i work/final.wav -map 0:v -map 1:a -vf "ass=work/captions.ass:fontsdir=work/fonts" -af "volume=-8dB" out/quiet.mp4; chk out/quiet.mp4 "^loudness" "too quiet"
enc -i frames/f%04d.jpg -i work/final.wav -map 0:v -map 1:a -vf "ass=work/captions.ass:fontsdir=work/fonts,drawbox=enable='between(t,1.5,1.8)':x=0:y=0:w=iw:h=ih:color=black:t=fill" out/black.mp4; chk out/black.mp4 "^black frames" "black frames"
mv frames/f0045.jpg f0045.bak; chk "$G" "missing 1 frames" "missing frame"; mv f0045.bak frames/f0045.jpg
echo "videotest done"
