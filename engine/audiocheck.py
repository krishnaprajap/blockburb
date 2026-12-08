#!/usr/bin/env python3
"""audiocheck.py [episode folder] : gate step 5 (owner, 8 Dec 2026: "the audio was crackly and distorted, not as clear and crisp as I sent").
Builds the episode's sound exactly like render.ps1 does on the PC (audio script -> pad -> mix.py -> finish_audio.py) and checks:
  - the checker itself: a planted one-sample gain jump must be caught and the click-free limiter must pass (else every gate is red)
  - the voice: not clipped; LAB voices fitted by voicefit.py (work/voicefit.json), tempo <= x1.08 (bigger stretches smear speech)
  - the limiter: gain never jumps (<= 0.05 dB between two samples = no clicks), never pulls more than 6 dB
  - no clipped samples in the mix or the final, true peak <= -1 dBTP, loudness -14 +-1 LUFS
Prints one line per problem ("audio ..."), notes as "note: ...", and "N problems" last."""
import json, os, re, subprocess, sys
import numpy as np
E = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, E)
from dsp import read_wav, integrated, true_peak, limit_smooth, gain_jumps_db, SR

root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "."); os.chdir(root)
P, N = [], []
here = root.replace("\\", "/") + "/"
HEX = "/town/episodes/" in here or "/eu/episodes/" in here

# 0. the check must catch a planted mistake
t = np.arange(SR) / SR; s = 0.9 * np.sin(2 * np.pi * 220 * t)
bad_gain = np.ones(SR); bad_gain[SR // 2:] = 0.7                       # the old limiter: one-sample drop
_, good_gain = limit_smooth(s * 1.6, 0.89, oversample=0)
if not (gain_jumps_db(bad_gain) > 0.05 and gain_jumps_db(good_gain) <= 0.05 and np.abs(s * 1.6 * good_gain).max() <= 0.8901):
    P.append("audio CHECK BLIND: the planted one-sample gain jump was not caught, or the click-free limiter failed its own test")

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, env={**os.environ, "PYTHONPATH": E + os.pathsep + os.environ.get("PYTHONPATH", "")})
    return r.returncode, (r.stdout + r.stderr).strip()

def clipped(path):
    x, _ = read_wav(path); return int((np.abs(x) >= 0.999).sum()), x

c = json.load(open("episode.json")) if os.path.exists("episode.json") else {}
if not os.path.exists("voice.wav"): P.append("audio no voice.wav (run voice.py on the owner's voice first)")
elif not c.get("audio") or not os.path.exists(c["audio"]): P.append(f"audio no audio script ({c.get('audio')}) in episode.json")
else:
    # 1. the voice
    os.makedirs("work", exist_ok=True)
    run(["ffmpeg", "-v", "error", "-y", "-i", "voice.wav", "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s24le", "work/ac_voice.wav"])
    n, _ = clipped("work/ac_voice.wav")
    if n: P.append(f"audio the voice is clipped ({n} samples at full scale): ask the owner for the take again, never fix it here")
    vf = json.load(open("work/voicefit.json")) if os.path.exists("work/voicefit.json") else None
    if vf:
        if vf.get("tempo", 1) > 1.08: P.append(f"audio voice stretched x{vf['tempo']} (max x1.08): smears the speech, ask the owner to re-record faster")
        if vf.get("warn"): P.append("audio " + vf["warn"])
        N.append(f"note: voice fit {vf['source_s']} s -> {vf['final_s']} s ({vf['method']}, x{vf['tempo']})")
    elif not HEX:
        P.append("audio voice.wav was not made by voice.py's fit (no work/voicefit.json): run python3 engine/voice.py <owner's file> here")
    # 2. the chain, exactly as render.ps1 runs it
    rc, out = run([sys.executable, c["audio"]])
    if rc: P.append(f"audio the audio script failed: {out.splitlines()[-1] if out else rc}")
    else:
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", "voice.wav", "-af", f"apad=whole_dur={c['seconds']}", "-ar", "48000", "-ac", "1", "work/voice28.wav"])
        rc, out = run([sys.executable, os.path.join(E, "mix.py"), "work/voice28.wav", "work/music.wav", "work/sfx.wav"])
        if rc: P.append(f"audio mix.py failed: {out.splitlines()[-1] if out else rc}")
        else:
            n, _ = clipped("work/mix.wav")
            if n: P.append(f"audio the mix is clipped ({n} samples)")
            rc, out = run([sys.executable, os.path.join(E, "finish_audio.py")])
            for l in out.splitlines():
                if l.startswith("AUDIO RED"): P.append("audio " + l[len("AUDIO RED: "):])
                elif "LUFS" in l: N.append("note: " + l)
            if os.path.exists("work/final.wav"):
                n, y = clipped("work/final.wav")
                if n: P.append(f"audio the final is clipped ({n} samples)")
                L, tp = integrated(y), true_peak(y)
                if abs(L + 14) > 1: P.append(f"audio loudness {L:.1f} LUFS (must be -14 +-1)")
                if tp > -1.0: P.append(f"audio true peak {tp:.2f} dBTP (max -1.0)")
for l in N: print(l)
for l in P: print(l)
print(f"{len(P)} problems")
