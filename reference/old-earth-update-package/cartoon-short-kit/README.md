# cartoon-short-kit
Audio in, finished vertical cartoon short out. 2D bean-head cards in an inked, painted 3D world
(three.js in headless Chromium, no Remotion and no GPU needed), with a synthesized music bed and SFX.

- `engine/` renderer: world helpers, cards, ink pass, lens blur, grade (`main.js`), painted textures (`paint.js`),
  cast drawing (`roman.js` on top of the Pen library from mromidev/claude-animated-shorts, fetched by setup),
  motion helpers (`motion.js`).
- `example/soldier/` the worked example "The Soldier Who Never Left" (story.js shot plan + audio.py cue table).
- `tools/` setup.sh (new project), timing.py (word timings), render.mjs (frames), sheet.py (contact sheets),
  mix.py (music + SFX locked at 50 % of the voice's gated RMS, SFX peaks capped at 0.7x the voice peak),
  finish_audio.py (one linear gain to -14 LUFS + -1 dBFS limiter), captions.py (word-timed burn-in captions from work/words.json),
  finish.sh (all of that + H.264/AAC encode + QA; captions on by default, CAPTIONS=0 for a clean copy), dsp.py (shared DSP).

Sound pipeline: `python3 audio.py` (writes work/music.wav + work/sfx.wav only) -> `python3 mix.py voice.mp3 work/music.wav work/sfx.wav`
-> `bash finish.sh "Title"`. Never duck, compress or saturate inside audio.py; mix.py prints the measured levels.

Quick start: `bash tools/setup.sh ~/shorts/my-short && cd ~/shorts/my-short && python3 timing.py voice.mp3 script.txt --out work`
Built on github.com/mromidev/claude-animated-shorts (MIT): toon.ts, dsp.py, look values and readability rules.
