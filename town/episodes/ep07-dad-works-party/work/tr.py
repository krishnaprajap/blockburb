import sys, os, subprocess, numpy as np
os.environ["HF_HUB_DISABLE_XET"]="1"
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8")
for f in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout,dtype=np.float32)
    seg,_=m.transcribe(a,word_timestamps=True,language="en")
    print("==",f)
    for s in seg:
        for w in s.words: print(f"{w.start:6.2f} {w.end:6.2f} {w.word}")
