# Blockburb

Blocky-style story Shorts channel (YouTube Shorts + Instagram Reels). Owner posts; Claude makes everything else.
Everything free and local (ElevenLabs is the one approved exception). Owner approves every script and look.
Keep this separate from the owner's GTA channel: nothing from it goes in here.

## Codewords (one idea per message, never mix; ask if none is given)
EU = Earth Update (Patch) · TOWN = In This Town · LAB = More Concepts · GAME = game series + Roblox game · HQ = channel-level.
Tests are named EU-TEST 1, TOWN-TEST 1... with no version numbers.

## Current phase (2 Dec 2026)
1. Lock video QUALITY using EU v1.01 "Shadow Check" as the test video.  2. Refine scripts.  3. Make the real series, then TOWN, LAB, GAME.

## Layout
- CHANNEL.md                 channel bible: Patch's look, the 4 series, backlog, script rules
- scripts/earth-update/      v1.01 script + post copy
- voice/v1.01/               owner's recorded voice (Patch take) + word timings
- ep-v101/                   the v1.01 episode project (render pipeline)
  - web/blocky.js            character rig + outfits (patch, grandpa, dev, shadow, kid = patch scaled 0.72)
  - web/world.js             sets: street, bedroom (x=1000), hallway (x=2000), dev room (x=3000), studio (x=-2000)
  - web/main.js              renderer + looks (night/room/hall/dusk/dev) + the episode's 14 shots (shot(f))
  - audio_v101.py            synthesised score + SFX;  mix.py, finish.sh, captions.py from the earlier pipeline
- patch_turnaround_v3.jpg    the approved Patch look (v3: short black hair, snug mustard beanie with the red warning badge)
- Earth_Update_v1.01_-_Shadow_Check.mp4   current render

## Render v1.01
cd ep-v101
node render.mjs frames "0-839"          # ~3.5 s/frame, RESUME=1 skips done frames; stills: node render.mjs work/test "100,240"
python3 audio_v101.py && ffmpeg -y -i voice.wav -af apad=whole_dur=28 -ar 48000 -ac 1 work/voice28.wav && python3 mix.py work/voice28.wav work/music.wav work/sfx.wav
bash finish.sh "Earth Update v1.01 - Shadow Check"
Needs: Node 22 + Playwright (render.mjs loads it from the global node_modules), Python 3 with numpy scipy pillow, ffmpeg with libass, Anton font installed.

## Rules learned
- No clipping anywhere: walk paths avoid props/cars, seat heights from the rig (hip = root + 2), check close-ups.
- Shadow figure must be fully opaque (any transparency turns it brown in linear light).
- Medium/wide shots with the town in frame beat face-filling close-ups; in-world props and small UI cards; end question in a bubble.
