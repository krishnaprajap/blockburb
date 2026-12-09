#!/usr/bin/env python3
"""voice.py <voice file> : run in the episode folder. ONE command for the voice:
copies it to voice.wav, word timings (faster-whisper) -> work/words_whisper.json + cleaned work/words.json, lip sync -> work/mouth.json,
captions -> work/captions.ass, then prints the transcript with frame numbers, the duration and the suggested END (frames).
Cleanup: drops whisper's made-up tail ("Subs by ...", "Thanks for watching"), joins split numbers ("11" ".59" -> "11:59" when the script
has it, else "1.03"), copies word spelling from script.md where they match (names, capitals)."""
import sys, os, re, json, shutil, subprocess
import numpy as np
E = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]; src = args[0]; os.makedirs("work", exist_ok=True)
def opt(k, d):
    return args[args.index(k) + 1] if k in args else d
# Narrator voice (owner, 6 Dec 2026): ElevenLabs "Adam" made young + fast like the viral reels (narrators ~165 Hz (121-183, Praat), 3.1-4.5 words/s;
# measured hq/research-2026-12-06-viral-reels.md). --pitch auto = shift to ~165 Hz (0-9 semitones), or a number of semitones;
# --speed 1.15 = faster with the same pitch; --raw = use the file as it is (owner's own voice). The untouched file is kept as work/voice_raw.wav.
# Never twice: a file the Voice FX tab of Kokoro_Voice_Studio.html made (marker inside, or "voicefx" in the name) or a voice already at
# 150+ Hz (Adam is ~110) is used as it is. --force processes it anyway; an explicit --pitch / --speed always processes.
# Hex narrates EU + TOWN (owner, 6 Dec 2026): the Adam voice is processed in town/episodes/ and in new eu/episodes/ (v1.05 on).
# The posted EU episodes v1.01-v1.04 keep Patch's own voice as it is. Anywhere else: as it is unless --pitch / --speed / --force.
HERE = os.path.abspath(".").replace("\\", "/") + "/"
LEGACY = re.search(r"/eu/episodes/v1\.0[1-4][-/]", HERE) is not None
HEX = "/town/episodes/" in HERE or ("/eu/episodes/" in HERE and not LEGACY)
RAW = "--raw" in args or not (HEX or any(k in args for k in ("--pitch", "--speed", "--force")))
def f0(path):   # median speaking pitch (Praat)
    try:
        import parselmouth
    except ImportError:
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "praat-parselmouth"], check=True); import parselmouth
    f = parselmouth.Sound(path).to_pitch(pitch_floor=70, pitch_ceiling=400).selected_array["frequency"]; f = f[f > 0]
    return float(np.median(f)) if len(f) else 0.0
if os.path.abspath(src) == os.path.abspath("voice.wav") and os.path.exists("work/voice_raw.wav"): src = "work/voice_raw.wav"   # re-run: never shift twice
if not (os.path.abspath(src) == os.path.abspath("work/voice_raw.wav")): shutil.copy(src, "work/voice_raw.wav")
# LAB tests + --fit N (owner, 8 Dec 2026: LAB-TEST 1's x1.1+ rubberband stretch + the old limiter = crackly audio): never stretch the whole
# take. engine/voicefit.py trims the lead/tail, shortens the pauses (cuts in silence only) and adds at most a x1.08 atempo. Natural pitch.
FIT = opt("--fit", None) or ("57.5" if "/lab/tests/" in HERE and "--raw" not in args and "--speed" not in args else None)
if FIT:
    sys.path.insert(0, E); import voicefit
    voicefit.fit("work/voice_raw.wav", "voice.wav", float(FIT))
elif RAW:
    shutil.copy("work/voice_raw.wav", "voice.wav")
    if "--raw" not in args: print("voice used as it is (a posted EU episode v1.01-v1.04 or not an episode folder: no pitch/speed change; --pitch / --speed to change it)")
else:
    hz = f0("work/voice_raw.wav"); p = opt("--pitch", "auto"); sp = float(opt("--speed", "1.15"))
    with open("work/voice_raw.wav", "rb") as fh:
        fxdone = b"Blockburb Voice FX" in fh.read(4096) or re.search(r"(?i)voice[_ -]?fx", os.path.basename(src)) is not None
    if not any(k in args for k in ("--force", "--pitch", "--speed")) and (fxdone or hz >= 150):
        shutil.copy("work/voice_raw.wav", "voice.wav")
        why = "made young + fast by the Voice FX tab" if fxdone else f"already {hz:.0f} Hz, looks processed"
        print(f"narrator voice: {why}: used as it is, no second pitch/speed change (--force to process it anyway)")
    else:
        st = max(0.0, min(9.0, 12 * np.log2(165 / hz))) if p == "auto" and hz > 0 else (0.0 if p == "auto" else float(p))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "work/voice_raw.wav", "-af",
                        f"rubberband=pitch={2 ** (st / 12):.5f}:tempo={sp}:formant=shifted:pitchq=quality,aresample=48000", "voice.wav"], check=True)
        print(f"narrator voice: {hz:.0f} Hz -> +{st:.1f} semitones, x{sp} speed -> {f0('voice.wav'):.0f} Hz  (work/voice_raw.wav kept; --raw to skip)")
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
# whisper sometimes squeezes a made-up tail ("I'm sorry, I'm sorry...") into the last few ms: 3 real words never fit in 0.25 s
while len(out) > 3 and (out[-1]["e"] - out[-3]["s"] < 0.25 or out[-1]["e"] - out[-1]["s"] < 0.02): out.pop()   # ...or a 0 ms word
# the script is the truth for spelling + punctuation: align whisper's words to the script's words and copy the script's text
import difflib
# captions show digits (rule: numbers as words in the voice, digits in captions): the script's number words become digits here
# ("three hundred" -> 300, "eleven fifty-nine" -> 11:59, "fifty-foot" -> 50-foot, "twelve?" -> 12?); a lone "one" stays a word
UN = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
                                 "sixteen seventeen eighteen nineteen".split())}
TE = {w: 10 * i for i, w in enumerate("_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()) if w != "_"}
def nval(core):   # "fifty-nine" -> (59, ""), "fifty-foot" -> (50, "-foot"), "face-first" -> (None, "")
    p = core.lower().split("-")
    if p[0] in UN: v, k = UN[p[0]], 1
    elif p[0] in TE:
        v, k = TE[p[0]], 1
        if len(p) > 1 and p[1] in UN and 0 < UN[p[1]] < 10: v, k = v + UN[p[1]], 2
    else: return None, ""
    rest = core.split("-")[k:]
    return v, ("-" + "-".join(rest) if rest else "")
def to_digits(ts):
    sp = lambda t: re.fullmatch(r"([^A-Za-z0-9]*)([A-Za-z0-9][A-Za-z0-9-]*?)([^A-Za-z0-9]*)", t)
    res, i = [], 0
    while i < len(ts):
        m = sp(ts[i]); v, suf = nval(m.group(2)) if m else (None, "")
        if v is None: res.append(ts[i]); i += 1; continue
        lead, tail = m.group(1), m.group(3)
        n = sp(ts[i + 1]) if i + 1 < len(ts) and not tail and not suf else None
        if n and not n.group(1) and n.group(2).lower() == "hundred":
            res.append(f"{lead}{v * 100}{n.group(3)}"); i += 2; continue
        if n and not n.group(1) and 1 <= v <= 12:
            v2, s2 = nval(n.group(2))
            if v2 is not None and 10 <= v2 <= 59 and not s2 and n.group(2).lower() not in UN:
                res.append(f"{lead}{v}:{v2:02d}{n.group(3)}"); i += 2; continue
        res.append(ts[i] if v == 1 and not suf else f"{lead}{v}{suf}{tail}"); i += 1
    return res
toks = to_digits(re.findall(r"\S+", body.replace("*", ""))) if body.strip() else []
norm = lambda t: re.sub(r"[^a-z0-9]", "", t.lower())
sm = difflib.SequenceMatcher(None, [norm(x["w"]) for x in out], [norm(t) for t in toks], autojunk=False)
def wnorm(t):   # whisper word -> digits ("four" -> "4") for the merge below
    v, suf = nval(re.sub(r"[^A-Za-z0-9-]", "", t))
    return (str(v) + norm(suf)) if v is not None else norm(t)
merges = []
for op, a0, a1, b0, b1 in sm.get_opcodes():   # equal runs + same-length swaps (whisper heard "skip", the script says "skipped")
    if op == "equal" or (op == "replace" and a1 - a0 == b1 - b0):
        for k in range(a1 - a0): out[a0 + k]["w"] = toks[b0 + k]
    # whisper split one script word: "9" ",000" -> "9,000", "four" "minute" -> "4-minute" (LAB-TEST 2, 8 Dec 2026)
    elif op == "replace" and b1 - b0 == 1 and a1 - a0 > 1 and "".join(wnorm(x["w"]) for x in out[a0:a1]) == norm(toks[b0]):
        merges.append((a0, a1, toks[b0]))
for a0, a1, t in reversed(merges):
    out[a0:a1] = [{"w": t, "s": out[a0]["s"], "e": out[a1 - 1]["e"]}]
# whisper split "30 percent" into "30" + "%": the script word "30%" lands on "30", the bare "%" became a caption word of its own
# ("30% %", TOWN ep05, 9 Dec 2026). A word with no letter or digit joins the word before it.
k = 1
while k < len(out):
    if not norm(out[k]["w"]): out[k - 1]["e"] = out[k]["e"]; del out[k]
    else: k += 1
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
