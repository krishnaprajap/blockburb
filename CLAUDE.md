# Blockburb

## 🔴🔴🔴 RED LABEL: MY MISTAKES, NEVER AGAIN (owner, 3 Dec 2026). Every chat, every episode. Full list + fixes: `hq/MISTAKES.md`
🔴 **The GATE decides.** `bash ../../../engine/gate.sh stills` (stills.sh runs it, every 2nd frame) and `gate.sh render` (EVERY frame) before the render command: clips (characters, props, walls), feet, floating, framing, faces under captions/app UI, hook rules, the owner's notes, changes since their OK. Only GREEN reaches the owner (hooks + render.ps1 enforce it). Intended contacts/poses only in `allow.txt` + script.md. Never weaken a check to get green.
🔴 **Never place a prop by eye.** Held = `H.hold()` (grip in the fist). Moving/landed = `H.actor()` + the measured surface. Feet = `H.feet()`.
🔴 **Measure, don't trust numbers.** Curb = X-8 (road y 0.01, sidewalk y 0.5). Town = `H.X`, never `A.SX` (studio). Check every lookup found its object.
🔴 **Real scale, nobody floating or "dead".** Extras far from the camera, over open ground. In wide shots every character's feet are visible; nobody sits or lies unless the story says so.
🔴 **The owner's notes are law.** Re-read their last messages and check every still against them; write each note into the episode's `checks.txt` (absent/present/face/notext/nosay) so the gate checks it forever. After every OK: `bash ../../../engine/approve.sh`.
🔴 **Framing.** No face or body cut by the frame edge, no blob in front of the lens, every prop reads as itself, labels not mirrored, no face under the captions (height 0.6-0.72) or the app UI (top 8%, right 11% below 0.4, bottom 20%).
🔴 **PC: everything at once.** Every requirement in ONE message; `render.ps1` step 0 installs it all. Never one error at a time.
🔴 **Audio as clear as the owner's file** (8 Dec 2026, LAB-TEST 1 rendered crackly): never stretch a whole take (voice.py fits LAB voices with `voicefit.py`: trim pauses, max x1.08), the limiter never jumps (`dsp.limit_smooth`), and gate step 5 (`audiocheck.py`) builds the mix like the PC and must be GREEN. `hq/MISTAKES.md` I1.
🔴 **Fix it all yourself first. Show only the best version.**

Blocky-style story Shorts channel (YouTube Shorts + Instagram Reels). The owner posts; Claude makes everything else.
Everything free and local (ElevenLabs is the one approved exception). Nothing from the owner's GTA channel goes in here.
**New chat: the owner types `/blockburb` (or `/blockburb EU`)** -> load only that series, report status + next step.
**The owner's own steps = `STEPS.txt` (repo root).** When they ask "what do I do / steps", point to it (`notepad STEPS.txt`) instead of rewriting them; keep it updated.
Detailed locked facts + all older rules: `hq/RULES.md` (binding; grep the section you need). Past mistakes: `hq/LESSONS.md` (read it once per chat).

## 🔴 WRITING: `hq/writing/GUIDE.md` is the ONLY authority (owner, 22 Dec 2026)
**Before any idea, hook, script or rewrite, in every series: read `hq/writing/GUIDE.md` in full and follow its steps** (real motives, cause and effect, ~20 different premises, ledger check, weak ones thrown out, **three short pitches with their endings before any full script**, no self-scores).
It wins over every other file, skill and old script. Every story belongs to its series (TOWN's identity: rule 12; the others: their own READMEs). Nothing else may make a story use the words "In this town", a parent, Hex, a set structure or number of twists, a warm ending or a genre.
The numbered rules below cover picture, sound, length limits, packaging and the algorithm. A rule number that says "moved" is kept because engine messages still name it.
Old formula files (`hq/script-school/PROCESS.md`, `STORY.md`, `outliers.md`, `hq/PLAYBOOK.md`, the story parts of `town/FORMAT-LONG.md` + `FORMAT-LOOP.md`, `hq/research-2026-12-06-viral-reels.md`) are REFERENCE ONLY.

## GO VIRAL (owner, 2 Dec 2026): picture, sound, packaging
Aim: "Stayed to watch" **90%** (owner, 10 Dec 2026; best so far TOWN Ep24 78.7%). An aim, not a promise and not something a script can be "designed for". The first 1-2 s matter most:
1. Frame 0 = the most intriguing image (the strange thing already happening / a strong face). No establishing shots, fades, logos, slow pans.
2. Voice from frame 0; first sentence done by ~2 s (gate: 2.2 s).
3. Motion + a sound hit in the first 0.5 s. (Big 3-6 word hook text at frame 0 until 12 Dec 2026; from 13 Dec no hook-text box over the picture: rule 15.)
4. Every video pays off what it sets up and ends there: a hard cut, no CTA. (How = the writing guide.)
5. (owner, 3 Dec 2026) Every video stands alone: one complete story, no series knowledge needed. No spoken update line; end card 1 s max.
   Narrator + cast = whoever makes this story strongest (owner, 22 Dec 2026). **Hex is never the default narrator and never required.** Research: `eu/research-2026-12-03.md`.
6. (owner, 5 Dec 2026) Shorts algorithm (`hq/research-2026-12-05-shorts-algorithm.md`): retention beats every other stat (smallest first dip, flattest line).
   Every idea passes the "anyone test" (zero interest in the topic still gets it at frame 0). No call to action in the video (gate: hookcheck `cta`);
   post pack = ONE ask, the pinned comment = a one-tap choice (rule 17); never reward/require subscribing. One Short every day, never a weak one
   (keep 1-2 GREEN videos ready). Never delete/re-upload a Short that stalls.
7. (6 Dec 2026, v1.04: `hq/MISTAKES.md` F2) **Never lose a cold viewer:** write what a stranger knows after 2 s. Intrigued is good, lost is not. Frame 0 = ONE idea, big. The picture shows what the voice says.
   One story per video. (The gate still blocks a question or "If ..." as the first sentence: a technical limit, guide section 8, not a taste rule.)
8. (owner, 6 Dec 2026) **Picture lessons from 8 reference reels: `hq/STYLE-GUIDE.md`** (lighting, camera, faces, sets). Read it before staging. Every shot: one motivated light + rim, darker background, the camera always moving.
   Tropes from anime/movies/shows are fine; never name, recreate or copy a specific show, film or character. (The script formula that stood here: moved out, reference only.)
9. (owner, 6 Dec 2026; lengths checked against the gate 22 Dec 2026) **ONE complete story per video, no series / no parts. Lengths the gate accepts: 15-30 s (`"format": "loop"`), 50-59.5 s (no format), 100-140 s (`"format": "long"`).** 30-50 s and 60-100 s are not supported.
   Music = one of the owner's 6 songs (under 60 s because they're copyrighted; over 60 s: see Must-check).
   **When Hex narrates, his voice = ElevenLabs "Adam"** (owner, 6 Dec 2026; posted EU v1.01-v1.04 keep Patch's own voice, voice.py leaves them as they are), made young + fast by `python3 engine/voice.py <file>` (auto pitch to ~165 Hz, x1.15 speed; `--pitch 5`
   to force semitones, `--raw` for the owner's own voice or any other narrator). Another narrator gets a voice picked for that story (free voices only, `hq/script-school/voices.md`).
   The gate's pace floors: 2.8 words/s (15-30 s), 3.4 (50-59.5 s), 3.6 (100-140 s). ElevenLabs speed slider 1.15, never a stretch of the take.
   Or the owner does it in `Kokoro_Voice_Studio.html` (repo root) -> Voice FX tab: voice.py sees its marker (or 150+ Hz) and never shifts twice (`--force` overrides).
10. (owner, 6 Dec 2026) **Visual style 2** (engine): every shot `H.move` (camera always moving, auto background blur) + `H.mood` (night | mystery | fear | amber | sunset | day:
   one motivated light, rim, grade, glow); faces act on every emotional line (`cry`, `teary`); episode.json `"style": 2` (gate flags a still camera > 1 s). `engine/STAGING.md`.
   **TOWN from Ep07 (owner, 11 Dec 2026): bright, saturated daylight by default (`H.day()` + `H.mood("day")`, graded up until the stills measure ~130 luma like the reels the owner studies); a dark look only where
   the story itself goes dark (a basement, a night spectacle).** The picture lessons: `hq/STYLE-GUIDE.md` "goopie.yt: the picture".
   **Per-story models (owner, 11 Dec 2026, like goopie):** every story dresses its cast for its world + genre (if Hex is in it he keeps his face + hair, only new clothes: the owner's choice; new side cast; extras in the story's palette)
   and takes the world's big object from a CC0 model or the kit: data, not new model code (`hq/STYLE-GUIDE.md` 4, models list in `engine/STAGING.md`).
11. (moved 22 Dec 2026) Ideas, outlines and scripts: `hq/writing/GUIDE.md`. `hq/PLAYBOOK.md` and `hq/script-school/` = reference only (`voices.md` still says how characters sound). `slopcheck.py` clean.
12. (owner, 22 Dec 2026) **TOWN = bizarre towns, strange rules and unusual customs, absurd situations, unexpected consequences, out-of-the-box storytelling** (`town/README.md`). It comes from the story itself, not from an opening phrase or a repeated structure:
   TOWN has no story template. EU, LAB and GAME keep their own identities; never force the TOWN concept into them. "In This Town" is the public series name, not a sentence every script must open with: when a TOWN script opens another way,
   set `"opener"` in episode.json to its own first words (the gate's existing setting).
13. (owner, 10 Dec 2026) **Frame 0 is staged, not found:** the story's strongest image, big and already moving, with an on-topic sound at 0.0 s; if a face is in it, eyes open and acting; with the sound off a stranger still gets something strange.
   `checks.txt` names frame 0's stars (`star <who> 0` or `star prop:<thing> 0`): the gate checks they are in frame, big, uncovered, eyes open (required from TOWN ep06; other series set `"star0": true` in episode.json). Ep05: Mom asleep at frame 0, her battery off screen (`hq/MISTAKES.md` F3).
14. (moved 22 Dec 2026) Parents are never required. That our most-viewed videos have a dad in them is an observation from a small sample; so do many of our weak ones.
15. (owner, 13 Dec 2026) **BRIGHT FRAME 0** (every series, tests too): the first 2 s bright + saturated, measured by the gate when episode.json has `"bright0": true` (mean luma 130+, near-black (luma < 40) 8% or less, colourfulness 70+),
   never a night or empty sky unless the story itself is dark (then leave `bright0` out and say so); one clear subject close + centred, dressed bright for the story's world (Hex, if used: face + hair stay, no black hoodie at frame 0);
   the story's world filling the frame behind it; **no hook-text box over the picture** (the burned-in line-1 caption or an in-world sign carries the words).
   script.md has a short **"FRAME 0"** section saying how. Measured since: brightness alone did not move stayed-to-watch (`hq/ANALYTICS.md`).
16. (owner, 20 Dec 2026; story part moved 22 Dec) **Videos of 100-140 s:** picture, sound, cover and post-pack know-how = `town/FORMAT-LONG.md` (many short shots, music stops for the big beats, upload Private first and read the copyright Checks).
   Its beat map is how ONE script (Ep24) went, not a plan for the next: five scripts copied it and became the same story. episode.json `"format": "long"` (the gate checks 100-140 s and 3.6+ words/s).
17. (owner, 20 Dec 2026, `hq/CHANNEL_ANALYSIS-2026-12-20.md`; quota dropped 22 Dec) **LENGTH FOLLOWS THE STORY; THE HIT RATE; CLEAN PACKAGING.**
   15-30 s videos: episode.json `"format": "loop"` (the gate checks 15-30 s, ≤ 0.6 s after the last word, 2.8+ words/s; `"music": true` = music-led; build tips in `town/FORMAT-LOOP.md`). No weekly quota of formats.
   Popular characters may return in a new standalone story when that story is better for it, never as a "Part 2". **No Christmas/Santa premise after 25 Dec.** **Post pack = `engine/postcheck.py` GREEN** (gate step 1c): title ≤ 60 characters,
   no hashtag in it, 1-3 hashtags spelled right, the standard footer, the pinned comment = a one-tap choice ("Ketchup or mayo?"), no parts, no subscribe ask, `nopost` lines in checks.txt for the twist.
   **The main number = the hit rate** (3 of 16 on 20 Dec; target 1 in 3): every video gets a test-log row in `hq/ANALYTICS.md` (48 h + 7 days) and its card + results in `hq/writing/LEDGER.md`.
**No self-scores (owner, 22 Dec 2026):** the hook test 3/3, quality 95+, uniqueness 95+ and hookscore are retired. Stories are compared with each other, all of them may be rejected, and every pitch names its weakest point (guide section 4).
After each post, log stayed %, average % viewed, subs, shares and drop-offs in `hq/ANALYTICS.md`.

## Episode workflow (owner, 3 Dec 2026): ALWAYS, in this order
1-4. Ideas and script = `hq/writing/GUIDE.md` section 4 (the owner's seed first; a story or script asked = three short pitches, endings included -> the owner picks -> the full script). No scores.
5. Script in chat in the guide's output format (title, script, visual breakdown, payoff, duration, its biggest weakness, any gate limit). After the OK: ask for any model too hard to build (the owner downloads it: free, CC0, .glb; or says make it). 6. Owner sends the voice -> `python3 engine/voice.py <file>` in the episode folder.
7. Stills (`bash engine/stills.sh "frames"`), and **fix every problem yourself first** (clipping, framing, hidden faces, overlays covering things,
   weak frame 0, lighting). If something can be better, improve it without asking. Show only the best version.
8. After the stills ask only: "Do you want to change anything, or should I go on?" When the owner OKs: `bash ../../../engine/approve.sh` (saves what they approved; the gate then lists every later change).
9. Write `audio_vXXX.py` + `episode.json` (+ `post.md`: postcheck runs inside the gate), run `bash ../../../engine/gate.sh render` (must be GREEN, every frame), then tell the owner the ONE render command: `.\render.cmd eu\episodes\<id>` (`engine/RENDER_PC.md`). The PC runs the final video check (`videocheck.py`): RED = don't post.
10. Commit + push to `main` (and the session branch).

## Owner preferences (always)
- Short casual replies; finished files. The owner approves every script, look and render before the next step.
- "Don't make/create anything" = talk only. Photos (stills) only for reviews; no videos unless asked.
- Keep tokens low: don't reread files, don't explore, grep for lookups. One codeword (series) per message; never mix ideas.
- **Models per phase** (owner, 10 Dec 2026: the strongest model for the words, fewer tokens for the rest):
  **Research, ideas, script, post pack = Opus 5.6 at max effort**, one chat (model menu: Opus 5.6, then type `/effort max`; max can't be saved in settings; never `/model <short name>`: the app shows it as "Unsupported model"). No advisor calls there (same model = double cost).
  Script approved -> tell the owner: new chat on Sonnet for the voice.
  **Voice, staging, stills, audio, render gate = a NEW chat on Sonnet** (repo default `claude-sonnet-5-5` in `.claude/settings.json`, effort high) + the Opus advisor (`advisorModel: claude-opus-5-6`).
  Each advisor call re-reads the WHOLE chat at Opus price, no cache (measured 36.5k tokens with the rules loaded), so consult it ONLY: (1) the shot plan before writing story.js (frame 0 above all),
  (2) the GREEN stills sheet before the owner sees it, (3) a gate check still RED after 2 fixes. Never for lookups, edits or routine steps.
- "Lock" = approved + frozen; never change locked work without the owner's OK. Ask before anything destructive. Don't re-shoot posted videos.
- Commit + push important work to `main` (not re-rendered frames or temp files).

## Codewords (ask if none is given)
EU = Earth Update (cast: Hex, his best friend Patch and the EU cast), main series, `eu/` | TOWN = In This Town (standalone stories about bizarre towns, with their own cast; Hex may appear, never has to; otherwise never mixed with EU), `town/` | LAB = new formats, `lab/` | GAME = game series + Roblox game, `game/` | HQ = channel-level, `hq/`.
Each folder's `README.md` has format, rules, status and the next step. Tests: EU-TEST 1, TOWN-TEST 1 (no version numbers).

## Engine (shared, never copy into an episode) `engine/`
- `web/`: `blocky.js` characters, `props.js` props, `showcase.js` LOCKED town (x=-4000) + Patch's room (x=-5000), `detail.js` LOCKED town detail pass (owner OK 6 Dec 2026: street props, flyers, string lights), `sets.js` LOCKED hallway (x=-6000) + dev office (x=-7000),
  `motion.js`, `physics.js`, `main.js` renderer, **`eplib.js` the shared episode toolkit** (hook, phone, issue card, end card, tags, dev office, looks, windows, blanket).
- New episode: copy **`engine/template/story.js`** (uses eplib; write only the shots) + **`engine/template/audio.py`** (the channel music + SFX library). Places + cameras: **`engine/STAGING.md`** (never read main/showcase/props for coordinates).
- Tools: `gate.sh` (EVERY check; `hookcheck.py`, `clipcheck.mjs`, selftest, allow, changes), `approve.sh`, `videocheck.py` (final video, PC), `hooks/gate-hook.mjs`, `selftest/` (planted mistakes), `voice.py` (voice -> words/mouth/captions + frame list), `stills.sh` (stills with captions + UI zones + gate), `render.mjs`, `verify.mjs`, `clipcheck.mjs`,
  `floatcheck.mjs` + `overlapcheck.mjs` (after any town change), `mix.py`, `finish.sh`, `render.ps1` (PC, via `render.cmd` in the repo root).
- An episode folder: `script.md`, `voice.wav`, `story.js`, `audio_vXXX.py`, `episode.json`, `post.md`, `work/`, `frames/`, `out/`.

## Locked (details in hq/RULES.md)
Town, props (real scale: 1 m = 3.1 units, Patch 5.3 tall), characters (Patch v3, the Developer, Grandpa + shadow, Ava, Sam, the Boss, Hex; the cast's anime faces + clump hair, LOCKED by the owner 6 Dec 2026: `hq/cast/sheet_cast.jpg`), motion pack,
physics add-on, indoor sets, v1.01. Don't move/remove anything in the town without the owner's OK; new places go on empty land.
**Flat Animation style LOCKED (owner OK 15 Dec 2026): `lab/styles/FLAT-ANIMATION.md`** = the look for the emotional/romantic love-story stories (the style only; every story gets its own new characters).
Physics auto-use: anything that falls/bounces/tumbles or a character slipping -> `S.physics` for that shot only.

## Must-check every episode
- 🔴 The gate (`engine/gate.sh`; details + every check in `hq/MISTAKES.md`): fix every line. Allowed only via `allow.txt` + script.md notes (sitting/lying on the seat/bed used, hand-holding). Never edit the selftest to make it pass.
- Quality bar = v1.01-town render + style 2 (`hq/STYLE-GUIDE.md`): dressed sets, motivated light, the camera always moving. Emotional beats in medium close-up (face out of the caption band), wides for place/scale only (replaces the old "medium/wide beats close-ups" rule, owner 6 Dec 2026).
- 🎵 Music (owner, 5 Dec 2026): EVERY episode's background music = ONE of the owner's 6 songs, picked for the script: numbers, fallen_down, 7_weeks_3_days, hey_kids, comfort_chain, school_rooftop (`engine/music/README.md` = mood, sections, copyright; `python3 engine/music.py`). Copy `engine/template/audio.py`, set `TRACK` (`bed()` from `engine/music.py`, entrances on its downbeat; it may stop for a sad beat/crash, synth only as short stings in those gaps; pitched SFX through `in_key()`); say which song + why in script.md. hey_kids has sung lyrics: never under the narration. All 6 are copyrighted: keep videos under 60 s (claimed Shorts over 1 min get blocked), except the TOWN long format (owner, 20 Dec 2026; Ep24's `numbers` was not blocked): a song at least as long as the video (`numbers` 175 s, `comfort_chain` ~157 s, `7_weeks_3_days` ~146 s), Ep24's `USE_SONG` fallback switch, and post.md says upload Private + read the copyright Checks first. No new synth scores. v1.03 keeps its own score.
- Night: sun high (sunFrom about [8, 70, -34]). Wide cameras low (~10 up). Shadow figure fully opaque. Sleeping = lying under the blanket.
- Phone/UI text fits its screen; panels never cover faces or tags; captions sit at ~71% height (keep panels out of 0.6-0.8).
