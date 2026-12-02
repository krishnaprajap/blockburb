# Blockburb: handoff package

Blockburb is a faceless blocky-style YouTube Shorts and Instagram Reels channel (US / general audience, **not made for kids**). Its series are **Earth Update** and **In This Town**, plus a companion Roblox game, **Blockburb Rules**.
Owner: Krishna (India, IST). **Hard rule: everything must be free.** The owner has only a Claude subscription, with no paid tools or APIs. Local tools are fine.
This package came from a Claude app cloud session (Linux). The owner's laptop runs Windows (Intel Core Ultra 7, 32 GB RAM, no dedicated GPU).

---

## ⚠ Read first: what is NOT in this package
The request listed these items, but **they do not exist in the session that made this package**, and the owner's `D:\new ideas` folder was empty when checked:
- `rbx/` (the In This Town setup: blocky characters, poses, the town, the "Timer Town" render)
- `rbx/VOICE.md`
- `roblox/build_place.py` and anything else in `roblox/`

They were presumably created in a different Claude / Claude Code session. Get them from that session or from the owner's disk and add them next to this package. Nothing here was invented to stand in for them.
GTA files, keys, `.env` files, node_modules, venvs, `__pycache__`, model weights and intermediate frames are all excluded.

---

## Folder map (one line each)
```
README_HANDOFF.md          this file
EPISODE_SCRIPTS.md         Earth Update scripts v1.01–v1.04 (+ on-screen text, scenes, sound, post title and caption)
fonts/Anton-Regular.ttf    caption font (burned-in, word-timed captions)
fonts/OFL.txt              Anton licence (SIL Open Font License 1.1)
.claude/skills/cartoon-audio-short/   the owner's skill that drives this whole pipeline (ideas, script, voice to MP4)

earth-v102/                LATEST approved Earth Update episode project (v1.02 "On My Way"). Use this as the template.
  script.txt               the episode script (one phrase per line), used for timing
  voice.mp3                the voiceover (ElevenLabs free, voice "Roger")
  timing.py                aligns script.txt to voice.mp3 by silence detection, writing work/words.json and work/phrases.json
  audio.py                 synthesises the music + SFX stems with numpy (cue table in video frames), writing work/music.wav and work/sfx.wav
  dsp.py                   DSP helpers for audio.py, mix.py and finish_audio.py (filters, noise, envelopes, LUFS, true peak)
  mix.py                   sets music and SFX to exactly −6 dB under the voice's gated RMS, voice untouched, writing work/mix.wav
  finish_audio.py          one gain to −14 LUFS integrated + a −1.2 dBTP 4×-oversampled lookahead limiter, writing work/final.wav
  captions.py              words.json to ASS subtitles (Anton, up to 4 words per chunk, active word yellow; keeps "1.02" decimals)
  finish.sh                captions, then H.264/AAC encode, then QA (freeze/black/loudness) and out/qa_sheet.jpg. CAPTIONS=0 makes a clean copy
  render.mjs               headless Chromium (Playwright) renders web/ frame by frame to frames/f%04d.jpg
  sheet.py                 contact sheet of stills
  audio/music.flac, sfx.flac   the v1.02 music and SFX stems as rendered (FLAC copies of work/*.wav)
  work/words.json, phrases.json, captions.ass   v1.02 timing and captions (hand-checked)
  out/Earth_Update_v1.02_-_On_My_Way.mp4        ★ the APPROVED finished render (27.4 s, 1080×1920, 30 fps, captions on)
  out/qa_sheet.jpg         one frame every 2 s of the final
  web/index.html           page loaded by render.mjs (canvas 1080×1920)
  web/main.js              renderer: three.js colour RT (MSAA) → normal/depth RT → ink outline + grade pass → DOF; exposes window.renderFrame(f)
  web/story.js             THE EPISODE: N frames, SHOTS list, camAt/dofAt/postAt, worldAt (what's visible), actorsAt (who, where, which pose and FX)
  web/world.js             environments: street, sky + update pop-up billboard, office entrance, traffic jam, Max's office, Developer's room
  web/ui.js                UI art drawn on canvas: Earth Update pop-up (paintPanel), chat bubble, sticky note, calendar, notification, chips, monitor, clock, window, feed
  web/cast.js              characters: MAX, DEV (the Developer, purple jacket + headphones), BOSS, folk() extras, and FX (battery, heart, bulb, Z, phone, coffee steam, poof, web)
  web/paint.js, motion.js, roman.js   shared flat-cartoon character drawing (body, head, face) and motion helpers from the kit
  web/toonbase.js          Pen/head/face library (from mromidev/claude-animated-shorts toon.ts, types stripped)
  web/toon.js              = toonbase.js + roman.js concatenated (rebuild after editing either)
  web/three.module.js      three.js r160

earth-v101/                v1.01 "Screen Time" project (same pipeline; N = 1170 frames ≈ 39 s). Lake, apartment, feed UI, sleep-scroll gags.
  (same files as earth-v102; finished MP4 left out for size; out/qa_sheet.jpg + out/earth_v101_stills.jpg show the look)
  work/toonbase.ts         original TypeScript source of toonbase.js

blocky-test/               the ROBLOX-STYLE LOOK TEST (the planned visual upgrade; not yet used for an episode)
  web/main.js              PBR renderer: MeshStandardMaterial "toy plastic", PMREM gradient-dome env, PCFSoft shadows, SSAO-style AO, ACES, vignette, DOF, UI overlay scene; shot(f) cameras and placeChar() calls
  web/world.js             blocky street (buildings, shops, trees, cars, lamps, bench, hydrant) + bedroom at x = 1000 (bed, desk/monitor, shelf, poster, clock 7:42, rug, lamp) + sky and room pop-ups
  web/blocky.js            NEW character rig (see "Rig status" below): rounded parts, R15-style joints, hair styles, faces with blink, POSES library, OUTFITS max/ava/boss/sam
  web/ui.js, cast.js, toonbase.js   copied from the Earth project (pop-up painter etc.)
  render.mjs, sheet.py     same renderer driver as above
  out/blocky_look_test.mp4 the 5 s silent look-test clip the owner reviewed (made with the OLD rig)
  out/blocky_scenes.jpg, blocky_cast.jpg   the stills the owner reviewed

cartoon-short-kit/         the reusable version of the pipeline: tools/ (timing, mix, finish, captions, render, setup.sh), engine/, example/soldier, vendor/ (three r160, toon.ts)
kokoro-studio/
  Kokoro_Voice_Studio.html one-file browser TTS (kokoro-js 1.2.0, Kokoro-82M): all 28 voices, speed, pitch, sentence gap, presets, WAV download. The owner has it working.
  make_voice.py            older Python route (pip install kokoro soundfile + eSpeak NG); the owner found it too fiddly
```

---

## Requirements (versions used to make v1.01 and v1.02)
- **Node.js 22.6 or newer** (used 22.23; needs `module.stripTypeScriptTypes` for the kit) + **Playwright 1.63** with Chromium: `npm i playwright@1.63 && npx playwright install chromium`
- **Python 3.11+** (used 3.13) with **numpy 2.5.3, scipy 1.18.1, Pillow 12.3.0**: `pip install numpy scipy pillow`
- **ffmpeg 6.1** with libass (for burning captions) and libx264, plus `ffprobe`
- **fontconfig `fc-match`** (captions.py measures text with the real font) and the Anton font installed (`fonts/Anton-Regular.ttf`)
- **No Blender.** Everything is three.js rendered headlessly through Chromium with SwiftShader (CPU WebGL), at about 1.5–1.9 s per frame.
- Optional for timing: faster-whisper. If it's installed, timing.py uses word timestamps; otherwise it uses silence alignment (what v1.01 and v1.02 used).

### Windows notes (the owner's laptop)
- `render.mjs` loads Playwright via `createRequire("/home/claude/.npm-global/lib/node_modules/")`. Change that to a normal `import { chromium } from "playwright"` after a local `npm i playwright`.
- `finish.sh` is bash, so run it in Git Bash or WSL. Under WSL, everything (fontconfig, ffmpeg with libass) works as is, which is the easiest route.
- The SwiftShader flags in render.mjs make it run on any machine. On a laptop with a working GPU you can remove `--use-angle=swiftshader` for speed.

---

## Render an episode, start to finish
Run this inside an episode folder (copy `earth-v102/` to `earth-v103/` for a new episode):
```bash
# 0. inputs: voice.mp3 (or .wav) + script.txt (one phrase per line, exactly what is spoken)
# 1. timing
python3 timing.py voice.mp3 script.txt --out work/      # writes work/words.json, work/phrases.json; check them against the waveform
# 2. picture: edit web/story.js (N = frames at 30 fps ≈ voice length + ~1.5 s tail, SHOTS, actorsAt) and world.js/ui.js/cast.js as needed
node render.mjs frames "0-40:10"                          # quick test stills
node render.mjs frames "0-821"                            # full render (0..N-1); RESUME=1 skips frames already done
# 3. sound: edit the cue table + NF in audio.py, then
python3 audio.py                                          # writes work/music.wav, work/sfx.wav
python3 mix.py voice.mp3 work/music.wav work/sfx.wav      # writes work/mix.wav (music and SFX exactly −6 dB under the voice)
# 4. finish (loudness, captions burned in, encode, QA)
bash finish.sh "Earth Update v1.03 - Undo"                # writes out/Earth_Update_v1.03_-_Undo.mp4 + out/qa_sheet.jpg
CAPTIONS=0 bash finish.sh "Earth Update v1.03 - Undo"     # clean caption-free copy, only if asked
```
finish.sh runs finish_audio.py itself. Output: H.264 CRF 17 veryfast, yuv420p, AAC 192 kbps at 48 kHz, −14 LUFS, peaks ≤ −1.2 dBTP.
Blocky look test: `cd blocky-test && node render.mjs frames "0-4"` for stills, and frames 100–249 for the 5 s clip, then encode with ffmpeg.

---

## Approval status
- **v1.01 and v1.02 (flat cartoon look): approved and delivered.** The owner liked the pipeline: captions on, music and SFX at −6 dB under the voice, voice untouched.
- **Blocky / Roblox look test: "That's nice, 80% looks good."** The lighting, plastic materials, set dressing and colour grade landed.
  Still to fix (the owner's words: "max going through the bench and the other character, hairs not good, props need refines, overall more roblox type animation, models and props"):
  1. **Collisions:** Max's walk path clips through the bench and through Sam (sitting on the bench around x 19.5, z −16; Max walks along x ≈ 16). Paths must route around props and characters.
  2. **Hair:** the old hair read as floating blocks or a flat cap. Smooth, sculpted Roblox-style hair is needed.
  3. **Props:** need refining into rounder, Roblox-like models (slatted bench, low-poly trees, rounder cars with hubcaps, proper shopfronts, a lower bed).
  4. **Animation:** more Roblox-style motion (proper walk cycle, sitting, gestures).
- Voice: v1.01 and v1.02 used ElevenLabs free "Roger". The owner wants a young (16–22), fast, "In this town"-style voice and is moving to Kokoro. He found the stock Kokoro voices weak, so Kokoro_Voice_Studio.html adds pitch/speed/pacing controls. If it's still not good enough, try another **commercially licensed** free model (Qwen3-TTS, Apache-2.0, usually needs a GPU). Avoid non-commercial ones like F5-TTS and XTTS-v2.

## Rig status (blocky-test/web/blocky.js): written, never hooked up, never rendered
The new `blocky.js` was written to address the feedback above, but the session stopped before wiring it in.
**What it has:** `makeChar(outfit)` builds a rig with root → hip → waist → neck/head, shoulders → elbows → wrists, and hips → knees → ankles. It has rounded-box parts, a lathe-profile head, a canvas face texture (`setFace(expr, blink)`), hair styles swoop/bob/sidepart/curly via `hairGroup`, and a phone in the right hand. `pose(p)` takes **joint-angle keys** (`sway, bob, waistX/Y, neckX/Y/Z, shLX/Y/Z, shRX/Y/Z, elL, elR, wrL, wrR, hipLX/LZ, hipRX/RZ, knL, knR, anL, anR, phone`). `POSES` covers idle(t), walk(phase, amt), sit, phone, wave(t), shock, cheer(t), point and facepalm, with `mixPose`/`addPose` to blend. `OUTFITS` covers max (teal hoodie), ava, boss (suit + tie) and sam.
**What's missing:**
1. `main.js` still calls `placeChar(c, pos, ry, pose, face)` with the **old pose format** (`{walk, walkAmt, sit, phone, headPitch, headYaw, armL:{x,z}, armR:{x,z}, phoneShake}`). The new `pose()` ignores those keys, so characters would stand in a T-ish default pose. You need an adapter in `placeChar` (for example `walk` to `POSES.walk(phase, walkAmt)`, `sit` to `POSES.sit()`, `phone` to `addPose(…, POSES.phone())`, `headPitch` to `neckX`, `headYaw` to `neckY`, `armL/armR` to `shL*/shR*`), or rewrite the calls to use POSES directly.
2. Seat heights: the sitting characters' `pos.y` (bench 0.7, bed 2.35) was tuned for the old rig and must be re-tuned to the new hip height (hip at y = 2).
3. `world.js` props are unchanged (the old bench, trees, cars and bed). The prop refinement in point 3 above hasn't started.
4. Walk paths in `shot(f)` still go through the bench and Sam (point 1 above).
5. Nothing has been rendered with the new rig. Render stills, then the 5 s clip, and get the owner's approval.
The Earth Update episodes (v1.01 and v1.02) use the **flat cartoon cast in earth-v10x/web/cast.js**, not this rig. MAX, DEV and BOSS there are 2D billboard characters.

---

## Licences and sources
- **Music and SFX:** 100% synthesised from code in `audio.py` + `dsp.py` (numpy/scipy oscillators, filtered noise, modal synthesis). No samples and no third-party audio, so they're original and free to use.
- **Voice:** v1.01 and v1.02 use ElevenLabs free tier "Roger". **Check ElevenLabs' current terms before monetising.** As far as I know, the free plan has required attribution and excluded commercial use (not re-verified for this handoff). Kokoro-82M weights are **Apache-2.0**. kokoro-js is Apache-2.0. eSpeak NG (used by the Python route) is GPL-3.0.
- **Font:** Anton by Vernon Adams, **SIL Open Font License 1.1** (fonts/OFL.txt). Free for commercial use and embedding in video.
- **Code libraries:** three.js r160 (**MIT**). toon.ts Pen/head/face library from github.com/mromidev/claude-animated-shorts (**MIT**). Playwright (Apache-2.0). numpy and scipy (BSD). Pillow (MIT-CMU). ffmpeg (LGPL/GPL build).
- **Image assets:** none. All textures, UI panels, faces and signs are drawn procedurally on canvas at render time (`ui.js`, `world.js`, `blocky.js`).
- All the episode code, story files and character designs were written in the Claude sessions for this channel.

## Owner's working style
Casual and short. When he says "don't create anything", talk only. He wants finished deliverables, not long explanations. Scripts are delivered in the format in EPISODE_SCRIPTS.md. Captions are always on unless he asks for a clean copy. He wants Claude to run the channel end to end (script, title, thumbnail, description) while he only posts.
