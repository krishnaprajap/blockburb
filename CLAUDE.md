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

## GO VIRAL (owner, 2 Dec 2026): ALWAYS, ABOVE EVERYTHING
Target "Stayed to watch" **90%** (owner, 10 Dec 2026; best so far **TOWN Ep24 78.5%** (the long format, rule 16), Ep05 65.6%, v1.01 60.7%). Decided in the first 1-2 s, so every episode has:
1. Frame 0 = the most intriguing image (the strange thing already happening / a strong face). No establishing shots, fades, logos, slow pans.
2. Voice from frame 0; first 3-5 words carry the hook; first sentence done by ~2 s.
3. Motion + a sound hit in the first 0.5 s. (Big 3-6 word hook text at frame 0 until 12 Dec 2026; from 13 Dec no hook-text box over the picture: rule 15.)
4. A question only the last line answers; twist planted early (rewatch pays); end on the twist (no CTA).
5. (owner, 3 Dec 2026) Standalone, out-of-the-box, absurd stories; no series knowledge needed, sense optional, the hook is everything.
   **Hex narrates in first person in EU + TOWN; Patch = his goofy best friend in EU** (owner, 6 Dec 2026); no spoken update line; end card 1 s max. Research: `eu/research-2026-12-03.md`.
6. (owner, 5 Dec 2026) Shorts algorithm (`hq/research-2026-12-05-shorts-algorithm.md`): retention beats every other stat (smallest first dip, flattest line).
   Every idea passes the "anyone test" (zero interest in the topic still gets it at frame 0). No call to action in the video (gate: hookcheck `cta`);
   post pack = ONE ask, the pinned comment = a one-tap choice (rule 17); never reward/require subscribing. One Short every day, never a weak one
   (keep 1-2 GREEN videos ready). Same cast back. Never delete/re-upload a Short that stalls.
7. (6 Dec 2026, v1.04 got 1.4K: `hq/MISTAKES.md` F2) Open with the strange thing as a plain fact a stranger gets with zero context: no question,
   no "If" first sentence (gate: hookcheck), no "you" riddle. Cold-viewer test before any script: write what a stranger knows after 2 s;
   not the premise = rewrite (hookscore alone rewards riddles). Frame 0 = ONE idea, big. The picture shows what the voice says.
   Every video pays off its own question before the end. One story per video.
8. (owner, 6 Dec 2026) **Learned from 8 viral reference reels: `hq/STYLE-GUIDE.md` (lighting, camera, faces, sets) + `hq/research-2026-12-06-viral-reels.md` (script formula).
   Read both before any script or staging.** Rule + "mine" by 4 s, 3-4 funny proofs of the rule, exact numbers, a day-by-day countdown, clues disguised as details,
   payoff lists them back and flips them, last line echoes the first. Every shot: one motivated light + rim, darker background, the camera always moving.
   Tropes from anime/movies/shows are fine; never name, recreate or copy a specific show, film or character.
9. (owner, 6 Dec 2026) **Length: ONE complete story per video, no series / no parts. Two formats only (rule 17): LONG = TOWN, 1:55-2:10 (rule 16); LOOP = any series, 17-26 s (`town/FORMAT-LOOP.md`). The 55-59 s length is retired (20 Dec 2026).** Music = one of the owner's 6 songs (loops under 60 s because they're copyrighted; TOWN long: see Must-check).
   **Narrator voice (Hex) = ElevenLabs "Adam" in EU + TOWN** (owner, 6 Dec 2026; posted EU v1.01-v1.04 keep Patch's own voice, voice.py leaves them as they are), made young + fast by `python3 engine/voice.py <file>` (auto pitch to ~165 Hz like the reference narrators, x1.15 speed; `--pitch 5`
   to force semitones, `--raw` for the owner's own voice). **LOOP: 50-90 words in 17-26 s (2.8+ words/s); LONG: 430-500 words in 1:55-2:10 (3.6+)** (owner, 10 Dec 2026: the short viral hits speak 3.8 words/s, ours were 2.9): ElevenLabs speed slider 1.15 + flowing ~9-word sentences, never a stretch of the take; the gate checks each format's pace.
   Or the owner does it in `Kokoro_Voice_Studio.html` (repo root) -> Voice FX tab: voice.py sees its marker (or 150+ Hz) and never shifts twice (`--force` overrides).
10. (owner, 6 Dec 2026) **Visual style 2** (engine): every shot `H.move` (camera always moving, auto background blur) + `H.mood` (night | mystery | fear | amber | sunset | day:
   one motivated light, rim, grade, glow); faces act on every emotional line (`cry`, `teary`); episode.json `"style": 2` (gate flags a still camera > 1 s). `engine/STAGING.md`.
   **TOWN from Ep07 (owner, 11 Dec 2026): bright, saturated daylight by default (`H.day()` + `H.mood("day")`, graded up until the stills measure ~130 luma like the reels the owner studies); a dark look only where
   the story itself goes dark (a basement, a night spectacle). Our 3-6 word frame-0 hook text stays.** The picture lessons: `hq/STYLE-GUIDE.md` "goopie.yt: the picture".
   **Per-story models (owner, 11 Dec 2026, like goopie):** every story dresses its cast for its world + genre (Hex keeps his face + hair, only new clothes: the owner's choice; a new family/side cast; extras in the story's palette)
   and takes the world's big object from a CC0 model or the kit: data, not new model code (`hq/STYLE-GUIDE.md` 4, models list in `engine/STAGING.md`).
11. (owner, 7 Dec 2026) **Playbook: `hq/PLAYBOOK.md`. Read it before pitching ideas, outlining or writing any script** (its header = the repo fixes and wins over the text under it).
   The cold-viewer test decides first; then the HOOK TEST, quality 95+ and uniqueness 95+ (Scores, below). Stories start from `hq/script-school/STORY.md` (owner, 10 Dec 2026: one of its 5 engines, a twist that reframes the world, its 9 story tests, told the way the reels tell it); outlines use the outlier bank (`hq/script-school/outliers.md`; read its VIRAL BANK = 42 real transcribed hits first); lines match the voice sheet (`hq/script-school/voices.md`);
   the pre-flight checklist in `hq/script-school/PROCESS.md` passes before a script reaches the owner. The format's word count (rule 9). Prefer a hard cut on the last beat (it loops) to an end card.
12. (owner, 10 Dec 2026) **TOWN = the anchor rule** (`town/README.md`, Format): the voice opens with exactly **"In this town,"** (the gate checks it from ep06)
   + the strange thing as a plain fact, then ONE anchor (a question, threat or promise) by ~4 s that only the end answers, a new beat every 5-8 s, and the end lands on the payoff.
   Any idea, story, genre, structure or twist is fine: rule 8's formula is a toolbox in TOWN, not the template. Rules 1-3 + 6-7, the length, the scores and the cast split still hold.
13. (owner, 10 Dec 2026, the 90% target) **The 2-SECOND TEST** (`hq/script-school/PROCESS.md`, 8 boxes): a script = its first 2 s as ONE package. Frame 0 shows the strange thing itself, big,
   + a face reacting to it (eyes open, strong expression); an on-topic sound at 0.0 s; 3-6 words of hook text = the danger; the rule + its danger in the first sentence (by 2 s),
   personal by ~3.5 s; with the sound off a stranger still gets it. `checks.txt` names frame 0's stars (`star <who> 0`): the gate checks they are in frame, big, uncovered,
   eyes open (required from TOWN ep06; other series set `"star0": true` in episode.json). Ep05 lost 34%: Mom asleep at frame 0, her battery off screen (`hq/MISTAKES.md` F3).
14. (owner, 10 Dec 2026) **Parents win views:** our two most-viewed videos put a parent at the heart (EU v1.03 It Rained 300 Dads Today 8.3K, 6.5K in 24 h;
   TOWN Ep05 Mom's Battery 3.6K; the rest 1.4K-2.4K). Put a mom or dad at the heart of the premise or the payoff (`hq/ANALYTICS.md`).
15. (owner, 13 Dec 2026: "from the next video apply all this, i want to see near 80 to 90"; every video so far sat at 61-67%) **DESIGNED FOR 80-90% STAYED TO WATCH:**
   every video from now (every series, tests too; the 14 locked TOWN scripts get it at their build) changes the first second, `hq/MISTAKES.md` F6 + `hq/ANALYTICS.md` "The 61-67% wall":
   **the BRIGHT FRAME 0** = the first 2 s bright + saturated, measured by the gate (mean luma 130+, near-black (luma < 40) 8% or less, colourfulness 70+; the 38 viral frame 0s: 153 / 0% / 87),
   never a night or empty sky unless the story is a basement-type dark place; ONE character close + centred, eyes open, dressed bright for the story's world (Hex: face + hair stay, no black hoodie at frame 0);
   the premise filling every pixel behind them; **no hook-text box over the picture** (the burned-in line-1 caption or an in-world sign carries the words; goopie: 13 of 16 frame 0s have none).
   Every script.md opens with a section **"DESIGNED FOR 80-90% STAYED TO WATCH"** listing how it does each of these; the 2-SECOND TEST is 9 boxes now (`hq/script-school/PROCESS.md`).
16. (owner, 20 Dec 2026: "change the rules so this same consistent quality comes out") **TOWN's long videos = the Ep24 LONG FORMAT, every one: `town/FORMAT-LONG.md`.**
   Ep24 (2:07, goopie-style) = our best ever on every number: 78.5% stayed, 8.7K YouTube in 21 h, +24 subs, 8K Instagram. Read FORMAT-LONG.md before any TOWN idea, script, shot plan or post pack:
   1:55-2:10, 430-500 words at 3.7-4.0 words/s, 75-85 shots, its beat map (rule by 2.2 s, anchor by 6 s, first character gag by 0:15, 6-8 family/town gags, Hex's small stake,
   the crisis one short, the chase, the sacrifice, a 2-layer world reveal + frame-0 replay, callbacks, a last twist echoing line 1, hard cut), its frame 0 (Hex low-angle + the giant object
   with its name readable), its sound (`numbers`, stops for the big beats) and its cover + post pack (upload Private first, read the copyright Checks).
   Ep24's retention lost viewers only in the first 32 s: setup ≤ 15 s, a close face in every shot of the first 10 s, never "here's how it works" (pre-flight box, `hq/script-school/PROCESS.md`).
   episode.json `"format": "long"` (the gate checks 100-140 s and 3.6+ words/s). Every other video = the LOOP (rule 17).
17. (owner, 20 Dec 2026, "yes do all 9": `hq/CHANNEL_ANALYSIS-2026-12-20.md`) **TWO FORMATS, THE HIT RATE, CLEAN PACKAGING.**
   **LOOP** (`town/FORMAT-LOOP.md`): 17-26 s, ONE absurd picture with a mom or dad, 3-4 escalating beats, a hard cut ON the payoff (episode.json `"format": "loop"`: the gate checks 15-30 s,
   ≤ 0.6 s after the last word, 2.8+ words/s; `"music": true` = music-led). The 17-29 s Shorts averaged 5.6K views, the 50-60 s ones 1.9K: 55-59 s is retired everywhere.
   **Week = 3 LONG + 4 LOOP**, 1 of the 7 a logged experiment (`hq/POSTING.md`). Breakout cast + worlds come back in NEW standalone stories (the 17-foot monster, the ketchup world),
   never a "Part 2". **No Christmas/Santa premise after 25 Dec** (the monster loses his Santa hat). **Post pack = `engine/postcheck.py` GREEN** (gate step 1c): title ≤ 60 characters,
   no hashtag in it, 1-3 hashtags spelled right, the standard footer, the pinned comment = a one-tap choice ("Ketchup or mayo?"), no parts, no subscribe ask, `nopost` lines in checks.txt for the twist.
   **The main number = the hit rate** (3 of 16 on 20 Dec; target 1 in 3): every video gets a test-log row in `hq/ANALYTICS.md` (48 h + 7 days). Every idea pitch names its format and the hit it builds on.
**Scores (owner, 10 Dec 2026, the hook part replaces hookscore 95+ of 8 Dec): every new script = the HOOK TEST 3/3, script quality 95+, uniqueness 95+.** HOOK TEST (from the 42 transcribed viral hits, `hq/script-school/outliers.md` "WHAT THE 42 HITS SAY"): (1) the first sentence = the rule + its consequence as plain facts, done by ~2 s; (2) a personal stake by ~5 s ("mine", a mom or dad, an exact deadline); (3) no question in the first 5 s, except a short "See that ___?" pointer at something on screen (41 of the 42 hits ask none; owner, 11 Dec 2026: 28 of the 37 goopie.yt reels point like that). hookscore.py is retired for scripts: it gave the hits a median 39 and rewards riddles (v1.04 scored 96 and flopped). Quality + uniqueness = the rubric in `hq/script-school/PROCESS.md` ("Scores"), scored honestly, never rounded up. A missed hook-test box or under 95 = rewrite before the owner sees it; "hook test 3/3", both scores + "2-sec 9/9" (rules 13 + 15) go in the hand-over line. The cold-viewer test still comes first: a plain-fact first sentence (14 words or fewer), never a riddle; say honestly where it is weak. The render gate (`hookcheck.py`) checks the "?" and the pace from TOWN ep07 / EU v1.05; episodes already in production keep the hookscore 65 floor they were written to (never lowered).
Pitch only ideas with a real viral angle. After each post, log "stayed to watch" % in `hq/ANALYTICS.md`.

## Episode workflow (owner, 3 Dec 2026): ALWAYS, in this order
1. Research the niche's top videos (`/yt-viral`). 2. Owner asks for ideas -> list with scores from that research (+ the slate in the series README, `hq/PLAYBOOK.md`). 3. Owner picks one.
4. Owner asks for the script. 5. Script in chat (cold-viewer test + hook test 3/3 + quality 95+ + uniqueness 95+ + the pre-flight checklist), written by `hq/script-school/PROCESS.md` (outline -> draft -> review pass -> `slopcheck.py` clean; owner notes go in its log). After the OK: ask for any model too hard to build (the owner downloads it: free, CC0, .glb; or says make it). 6. Owner sends the voice -> `python3 engine/voice.py <file>` in the episode folder.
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
  **Research, ideas, script, post pack = Opus 5.5 at max effort**, one chat (model menu: Opus 5.5, then type `/effort max`; max can't be saved in settings; never `/model <short name>`: the app shows it as "Unsupported model"). No advisor calls there (same model = double cost).
  Script approved -> tell the owner: new chat on Sonnet for the voice.
  **Voice, staging, stills, audio, render gate = a NEW chat on Sonnet** (repo default `claude-sonnet-5-5` in `.claude/settings.json`, effort high) + the Opus advisor (`advisorModel: claude-opus-5-5`).
  Each advisor call re-reads the WHOLE chat at Opus price, no cache (measured 36.5k tokens with the rules loaded), so consult it ONLY: (1) the shot plan before writing story.js (frame 0 above all),
  (2) the GREEN stills sheet before the owner sees it, (3) a gate check still RED after 2 fixes. Never for lookups, edits or routine steps.
- "Lock" = approved + frozen; never change locked work without the owner's OK. Ask before anything destructive. Don't re-shoot posted videos.
- Commit + push important work to `main` (not re-rendered frames or temp files).

## Codewords (ask if none is given)
EU = Earth Update (narrator Hex + his best friend Patch), main series, `eu/` | TOWN = In This Town (standalone stories inspired by web series/shows/anime/movies; its face = **Hex**, also used in EU (owner, 6 Dec 2026), + its own cast; otherwise never mixed with EU), `town/` | LAB = new formats, `lab/` | GAME = game series + Roblox game, `game/` | HQ = channel-level, `hq/`.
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
