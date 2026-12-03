#!/usr/bin/env python3
"""voice.py <voice file> : run in the episode folder. ONE command for the voice:
copies it to voice.wav, word timings (faster-whisper) -> work/words_whisper.json + cleaned work/words.json, lip sync -> work/mouth.json,
captions -> work/captions.ass, then prints the transcript with frame numbers, the duration and the suggested END (frames).
Cleanup: drops whisper's made-up tail ("Subs by ...", "Thanks for watching"), joins split numbers ("11" ".59" -> "11:59" when the script
has it, else "1.03"), copies word spelling from script.md where they match (names, capitals)."""
import sys, os, re, json, shutil, subprocess
import numpy as np
E = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1]; os.makedirs("work", exist_ok=True)
if os.path.abspath(src) != os.path.abspath("voice.wav"): shutil.copy(src, "voice.wav")
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "voice.wav"], capture_output=True, text=True).stdout)
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
try:
    from faster_whisper import WhisperModel
except ImportError:
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "faster-whisper"], check=True); from faster_whisper import WhisperModel
script = open("script.md").read() if os.path.exists("script.md") else ""
body = "\n".join(x.split("##")[0] for x in script.split("## Voice script")[1:]) if "## Voice script" in script else script   # every voice section (e.g. PATCH + DAD)
a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "voice.wav", "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel("small.en", compute_type="int8").transcribe(a, word_timestamps=True, initial_prompt=None)
W = [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for s in segs for w in s.words]
json.dump(W, open("work/words_whisper.json", "w"), indent=1)
JUNK = re.compile(r"^(subs|subtitles|www|\.com|\.zeoranger|thanks|watching|amara)", re.I)
out = []
for x in W:
    if x["s"] >= dur - 0.15 or (JUNK.match(x["w"]) and x["s"] > dur - 1.5): continue
    if out and re.match(r"^[.:]\d", x["w"]) and re.match(r"^\d+$", out[-1]["w"]):
        p = out[-1]; num = p["w"] + x["w"].rstrip(",.?!"); tail = x["w"][len(x["w"].rstrip(",.?!")):]
        if num.replace(".", ":") in body: num = num.replace(".", ":")
        p["w"] = num + tail; p["e"] = x["e"]; continue
    out.append(dict(x))
# the script is the truth for spelling + punctuation: align whisper's words to the script's words and copy the script's text
import difflib
toks = re.findall(r"\S+", body.replace("*", "")) if body.strip() else []
norm = lambda t: re.sub(r"[^a-z0-9]", "", t.lower())
sm = difflib.SequenceMatcher(None, [norm(x["w"]) for x in out], [norm(t) for t in toks], autojunk=False)
for op, a0, a1, b0, b1 in sm.get_opcodes():   # equal runs + same-length swaps (whisper heard "skip", the script says "skipped")
    if op == "equal" or (op == "replace" and a1 - a0 == b1 - b0):
        for k in range(a1 - a0): out[a0 + k]["w"] = toks[b0 + k]
json.dump(out, open("work/words.json", "w"), indent=1)
subprocess.run([sys.executable, os.path.join(E, "lipsync.py"), "voice.wav", "work/mouth.json"], check=True)
subprocess.run([sys.executable, os.path.join(E, "captions.py"), "work/words.json", "work/captions.ass"], check=True)
end = int(round((out[-1]["e"] + 2.9) * 30)) if out else int(dur * 30) + 87
print(f"\nvoice {dur:.2f} s, {len(out)} words. Suggested END = {end} frames ({end / 30:.1f} s)\n")
line = []
for x in out:
    line.append(f'{x["w"]}@{int(x["s"] * 30)}')
    if x["w"][-1:] in ".?!": print(" ".join(line)); line = []
if line: print(" ".join(line))
