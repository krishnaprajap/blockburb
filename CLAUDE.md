# Blockburb

Blocky-style story Shorts channel (YouTube Shorts + Instagram Reels). The owner posts; Claude makes everything else.
Everything free and local (ElevenLabs is the one approved exception). The owner approves every script and look.
Keep this separate from the owner's GTA channel: nothing from it goes in here.

**New chat? The owner types `/blockburb` (or `/blockburb EU`).** It loads only that series and reports its status and next step.

## GO VIRAL (owner, 2 Dec 2026): ALWAYS, ABOVE EVERYTHING
The goal is not to make videos, it is to GO VIRAL. Every idea, script, hook and first frame is judged by that.
- Target: **"Stayed to watch" 75-80%+** in YouTube's "How viewers engaged". v1.01 Shadow Check got **60.7%** = too low.
- That number is decided in the first 1-2 s (watch or swipe), so every episode must have:
  1. Frame 0 = the most intriguing image of the video (the strange thing already happening, a face with a strong expression).
     No establishing shots, fades, logos or slow pans at the start.
  2. Voice from frame 0; the first 3-5 words carry the hook; first sentence done by ~2 s.
  3. Big on-screen hook text at frame 0 (3-6 words), plus motion and a sound hit in the first 0.5 s.
  4. A question only the last line answers; the twist planted early so a rewatch pays; end on the twist (no CTA).
- Hooks: aim for 65+ on `hookscore.py`, never hand over a WEAK one, and say honestly where a hook is still weak.
- Pitch only ideas with a real viral angle (relatable, emotional, shareable, a comment-bait end question). "Fine" is not good enough.
- After each post, log its "stayed to watch" % in `hq/ANALYTICS.md` and use what worked.

## Episode workflow (owner, 3 Dec 2026): ALWAYS, in this order
1. Research: analyze YouTube and the top-performing videos in our niche (`/yt-viral`).
2. Owner asks for ideas -> give a list of ideas, each with a score based on that research.
3. Owner picks one idea.
4. Owner asks for the script.
5. Give the script in chat (hook scored with `hookscore.py`, 65+).
6. Owner sends the voice file.
7. Make the stills and **fix every problem on your own first** (clipping, framing, faces hidden, overlays covering things, weak frame 0,
   lighting). If something can be better, improve it without asking. Show the owner only the best version you can make.
8. After the stills, ask only: "Do you want to change anything, or should I go on?"
9. Then tell the owner how to render on their PC with PowerShell and the engine (`engine/RENDER_PC.md`, exact commands for that episode).
10. Update GitHub (commit + push to `main`).

## Owner preferences (always)
- Short casual replies; finished files. The owner approves every script, every look and every render before the next step.
- "Don't make anything" / "don't create anything" = talk only.
- **Photos (stills) only** for reviews; no videos or full renders unless the owner asks.
- Keep token use low: don't reread files, don't explore the repo, use grep for lookups.
- One codeword (series) per message; never mix ideas. "Lock" = approved and frozen; never change locked work without the owner's OK.
- Everything free and local (ElevenLabs is the one approved paid exception). Nothing from the GTA channel.
- Ask before anything destructive or anything that could affect production. Don't re-shoot existing videos.
- Commit + push important work to `main`.

## Codewords (one idea per message, never mix; ask if none is given)
| Code | Idea | Folder |
|---|---|---|
| EU | Earth Update (Patch): main series | `eu/` |
| TOWN | In This Town | `town/` |
| LAB | More Concepts (new formats being tested) | `lab/` |
| GAME | Game series + the Blockburb Roblox game | `game/` |
| HQ | Channel-level: name, logo, banner, bio, posting plan, Patch's look | `hq/` |
Tests are named EU-TEST 1, TOWN-TEST 1… with no version numbers.

## Current phase (2 Dec 2026)
1. ~~Lock quality~~ DONE: town, props (real scale), characters (incl. Ava glow-up) and motion pack are all locked.
2. v1.01 re-shot in the town, posted and locked. NEXT: the next EU episode, ONLY when the owner asks. Physics add-on DONE and locked.  3. Make the real series, then TOWN, LAB, GAME.
Shadow Check stays as it is (no re-shoot).

## Layout
- `setup.sh`: one-time machine setup + a test render
- `hq/`: channel bible (`CHANNEL.md`), Patch's locked look (`hq/patch/patch_v3_APPROVED.jpg`)
- `eu/`, `town/`, `lab/`, `game/`: each has a `README.md` with format, rules, status and the next step
- `engine/`: the SHARED engine (never copy it into an episode)
  - `web/blocky.js` characters, `web/props.js` prop library, `web/showcase.js` **the locked town** (x=-4000) + room (x=-5000),
    `web/motion.js`, `web/physics.js`, `web/main.js` renderer + looks + built-in v1.01 story. `web/world.js` = the OLD test street (v1.01 only).
  - `web/sets.js` LOCKED indoor sets: Patch's hallway + bathroom (x=-6000), the Developer's office (x=-7000)
  - tools: `render.mjs`, `verify.mjs` (no-render check), `clipcheck.mjs` (no-render clipping check), `floatcheck.mjs`, `overlapcheck.mjs` (no-render audit: town/set objects going into each other), `lipsync.py`, `timing.py`, `mix.py`, `finish.sh`, `captions.py`, `dsp.py`
- `eu/episodes/<id>/`: ONE episode's own files only: `script.md`, `post.md`, `voice.wav`, `story.js` (its shots), audio cue script, `work/`, `frames/`, `out/`.
  `v1.01-shadow-check/` = the first episode (kept as is; its story is built into the engine, so it has no story.js).
- `reference/`: the old flat-cartoon Earth Update package (v1.01/v1.02) and the old "Max" voice take
- `.claude/skills/`: `/blockburb` + the YouTube agent skills (`/yt-script`, `/yt-viral`, `/yt-package`…)

## Render an episode (run from the episode folder; E=../../../engine)
```
node $E/render.mjs work/test "100,240"     # stills first; full: node $E/render.mjs frames "0-839" (~3.5 s/frame, RESUME=1 skips done)
python3 audio_v101.py && ffmpeg -y -i voice.wav -af apad=whole_dur=28 -ar 48000 -ac 1 work/voice28.wav && python3 $E/mix.py work/voice28.wav work/music.wav work/sfx.wav
bash $E/finish.sh "Earth Update v1.01 - Shadow Check"
node $E/verify.mjs .                        # no-render check that shots load (prints a digest + float check)
```
An episode's `story.js` exports `shot(f, api)` returning the shot settings for frame f (or null to fall through); `api` gives
CH (characters), PR (props), SHOW (town coords), POSES, placeChar, showShot, blinkAt, CHAR_BOX and more (see `EPAPI` in main.js).

## Saving
Commit + push to `main` after anything important (approved script, code change, new look, final video, voice).
Not re-rendered frames or temp files unless asked.

## Quality goal (owner, 2 Dec 2026)
Everything must look nice: improve the detail of every prop, every set and every scene, not just the characters.
No plain boxes where a real object should be (benches with slats, cars with wheels and hubcaps, shopfronts, furniture with
real shapes, lamps, plants, clutter that makes a room feel lived in). Part of phase 1 (quality lock).

## TOWN LOCKED (2 Dec 2026)
The Blockburb town layout and prop library are **approved and locked**. Reference stills: `hq/town-locked/` (day, sunset, night).
- Code: `engine/web/props.js` (prop library) + `engine/web/showcase.js` (town at x = -4000, room at x = -5000).
- Layout: Main St (N-S) crosses Park Ave (E-W) at a real intersection; Oak Ave further south; a side street east in the north.
  South = shop street (CAFE, PIZZA, BAKERY, BOOKS, TOYS, ARCADE, FLOWERS, MEGAMART + parking). North = houses with garages and driveways.
  West = park (fountain plaza with a stone path from the sidewalk, gazebo, playground, water tower, lake with dock) + school with sports field.
  East = town hall with clock tower (11:59), hospital + parking, gas station, houses. Oak Ave = fire station, police station, flats, houses.
- **Do not move or remove anything in the locked town without the owner's OK.** New places are added on empty land only.
- Episodes shoot in this town (camera + characters), not in the old `world.js` street.

## CHARACTERS LOCKED (2 Dec 2026)
Approved and locked: Patch (v3), the Developer, Grandpa (+ shadow), Ava (girl: long chestnut hair, white headband, sparkly brown eyes, eyeliner, glossy pink lips, pink heart tee, gold heart necklace, light baggy jeans, pink sneakers), Sam (tight curls), the Boss (neat grey + moustache).
Reference: `hq/characters/` (cast lineup, 12 expressions, lip-sync mouths, hair). Code: `web/blocky.js`.
- Faces: `setFace(expr, blink, mouth)`. Expressions: smile grin laugh sad angry worried shock horror smug wink suspicious sleep.
  Mouths (lip sync): A E O M F. `blinkAt(frame, seed)` gives natural blinks.
- Lip sync: `python3 lipsync.py voice.wav work/mouth.json` -> one mouth per frame; pass it as the 3rd setFace argument while a character talks.
- Do not change a locked look without the owner's OK. New characters (Mom, sibling, best friend, neighbour) are designed only when a script needs them.

## PROPS + MOTION LOCKED (2 Dec 2026)
- Prop library (`web/props.js`) and town are locked at **realistic scale**: 1 m is about 3.1 units, Patch is 5.3 tall, doors 6.6-6.8, shop ground floors 9,
  seats about 1.9, desk tops about 3. Furniture in rooms uses the scaled versions (`benchS`, `deskS`, `chairS`, `sofaS`, `coffeeTableS`, `nightstandS`, `bedS`, `tvUnitS`).
- Motion pack (`web/motion.js`) is locked: OFF by default, a shot turns it on with `S.motion = true` (`S.t` = seconds). Trees sway, fountain flows,
  flag waves, birds, clouds, chimney smoke, traffic lights cycle, 2 passing cars (parked cars in driving lanes hide while motion is on).
  Test clips: `hq/motion/`. Keep cameras off the driving lanes when motion is on.
- Do NOT re-shoot Shadow Check or any existing video unless the owner asks.
- Physics add-on (`web/physics.js`, cannon-es, MIT) is LOCKED and ready. **Auto-use rule:** when a script has something fall, bounce,
  tumble, get knocked over or a character slip/fall, give THAT shot `S.physics = { id, ground, bodies: [...] }` for only those props/characters.
  Everything else in the shot stays animated by hand. Characters use `size: CHAR_BOX`. Demos: `hq/physics/` (phone drop, ball into boxes, Patch slips).
  Physics props for scripts: `crate()`, `ball()`, `phoneProp()` in props.js; any other prop works too (its box is taken from its shape).

## EVERYTHING LOCKED (2 Dec 2026)
Town, props (real scale), characters and motion pack are all locked. Float check: `node engine/floatcheck.mjs`
lists anything floating or sunk; run it after any change. Also `node engine/overlapcheck.mjs` (objects into each other; expected: grass in bushes, far trees in hills, wall joins, monitors on desks). Expected items on the list: wall frames, curtains, ceiling light,
traffic-light arms, rocks/bushes/flower stems/grass set into the ground.

## Tool notes
- Word timings: `pip install faster-whisper` (only when needed) and run with `HF_HUB_DISABLE_XET=1` or the model download fails.
  Decode audio with ffmpeg into numpy first (the bundled `av` version errors on `metadata_errors`).

## v1.01 TOWN LOCKED + POSTED (2 Dec 2026)
`eu/episodes/v1.01-town/` (re-shoot of Shadow Check in the locked town, new hallway + dev office) is approved, posted on YouTube + Instagram and LOCKED.
- **Quality bar:** this render is the minimum standard. Every new episode must match or beat it (sets dressed, lighting, framing, motion).
- Indoor sets in `web/sets.js` (hallway/bathroom, dev office) are locked like the town. Fewer parked cars + cars kept off sidewalks (owner's OK) are part of the locked town.
- Post pack format (title, description, tags, settings, cover) = `eu/episodes/v1.01-town/post.md`.

## Clipping watch (owner, 2 Dec 2026): ALWAYS
Characters and objects must never go through each other. For every episode, before the full render:
1. `node $E/clipcheck.mjs .` (FRAMES="0-839:6" default, MIN=0.25). Exact rotated-box check (no false alarms; `LEGACY=1` = old check). It lists every frame where a character part goes into a prop/set or another character.
2. Fix every hit. Only allowed contacts: sitting/lying on the seat/bed they use, hand-holding. Write them in the episode notes.
3. Also look for clipping in the test stills (hands into desks while arms move, doors, cars on driveways, blankets over a sitter).
Found in v1.01 (left as is, it's posted): hands dropping through the dev desk while stepping back (step back first, then drop arms), Patch brushing the open bathroom door.

## Token + time rules (owner, 2 Dec 2026): ALWAYS
- **Staging = `engine/STAGING.md`** (measured places, camera distances, character widths, arm left/right, overlay spots). Read it; never read
  main.js/showcase.js/props.js to find coordinates. New place = measure once, add it there.
- Copy `eu/episodes/v1.02-words/story.js` as the template (counter tags, hook text, phone, issue card, end card, dev office).
- One render call with one still per shot -> contact sheet -> fix everything you can see yourself (as many rounds as needed) -> show the owner. Never guess a distance, side or size: look it up.
- Full render: **the owner renders on their own PC with the GPU (about 1 min), steps in `engine/RENDER_PC.md`.** Cloud fallback: 4 parallel ranges + finish.sh in the background (about 1.5 h).

## Rules learned
- No clipping anywhere: walk paths avoid props/cars, seat heights from the rig (hip = root + 2), check close-ups.
- Shadow figure must be fully opaque (any transparency turns it brown in linear light).
- Medium/wide shots with the town in frame beat face-filling close-ups; in-world props and small UI cards; end question in a bubble.
- Patch's hair: short black cut tucked under a snug beanie. Spikes, long shaggy hair and blob fringes were all rejected.
- High top-down wide shots make standing people look like they are lying in the road: keep wide cameras low (about 10 up).
- A low moon/sun throws long body shadows that read as a person lying on the road: keep night light high (sunFrom about [8, 70, -34]).
- Townspeople react with a pose (shock, look around), never a bowed head (reads as sleeping while standing).
- Sleeping = lying down under a blanket, never sitting with eyes closed. Blankets must not cover anyone sitting on the bed.
- Phone/UI text must fit its screen (fillText max width). Walk paths stay clear of driveway cars.
