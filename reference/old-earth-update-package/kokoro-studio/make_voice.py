# make_voice.py - Earth Update voiceovers with Kokoro (free, runs on CPU)
# Usage:  python make_voice.py            -> makes one sample per voice to compare
#         python make_voice.py am_puck    -> makes the final voice.wav with that voice
import os, sys
import numpy as np
import soundfile as sf

# Windows: tell Kokoro where eSpeak NG is (default install path)
os.environ.setdefault("PHONEMIZER_ESPEAK_LIBRARY", r"C:\Program Files\eSpeak NG\libespeak-ng.dll")
os.environ.setdefault("PHONEMIZER_ESPEAK_PATH", r"C:\Program Files\eSpeak NG\espeak-ng.exe")

from kokoro import KPipeline

# Paste the script here (one line per sentence is fine)
SCRIPT = """
Earth just installed update one point zero four.
New feature: everyone's thoughts now show up as subtitles.
Day one, every first date ended in four seconds.
Max found a loophole.
If you think in another language, nobody can read it.
So he learned Korean in a week.
Known issue: his boss learned it in three days.
Max's subtitle today: "Please don't fire me."
The Developer turned his own subtitles off.
"""

SPEED = 1.15   # 1.0 = normal, 1.1-1.2 = fast reel pace
VOICES = ["am_puck", "am_liam", "am_echo", "am_michael", "af_nova", "af_bella", "af_heart"]

pipe = KPipeline(lang_code="a")  # "a" = American English

def speak(voice, out):
    text = " ".join(l.strip() for l in SCRIPT.strip().splitlines() if l.strip())
    chunks = [audio for _, _, audio in pipe(text, voice=voice, speed=SPEED)]
    audio = np.concatenate(chunks)
    sf.write(out, audio, 24000)
    print(f"{out}: {len(audio) / 24000:.1f} s")

if len(sys.argv) > 1:
    speak(sys.argv[1], "voice.wav")
else:
    os.makedirs("samples", exist_ok=True)
    for v in VOICES:
        speak(v, f"samples/{v}.wav")
