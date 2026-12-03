# Blockburb

## 🔴🔴🔴 RED LABEL: MY MISTAKES, NEVER AGAIN (owner, 3 Dec 2026). Every chat, every episode. Full list + fixes: `hq/MISTAKES.md`
🔴 **Nothing goes through anything.** `stills.sh` runs the clip check every 2nd frame (and once on EVERY frame before the render command: `FRAMES="0-<last>:1"`): characters, every `H.actor()` prop, feet in the ground, floating, props in the ground. 0 hits before the owner sees anything; intended contacts only in `allow.txt` + script.md.
🔴 **Never place a prop by eye.** Held = `H.hold()` (grip in the fist). Moving/landed = `H.actor()` + the measured surface. Feet = `H.feet()`.
🔴 **Measure, don't trust numbers.** Curb = X-8 (road y 0.01, sidewalk y 0.5). Town = `H.X`, never `A.SX` (studio). Check every lookup found its object.
🔴 **Real scale, nobody floating or "dead".** Extras far from the camera, over open ground. In wide shots every character's feet are visible; nobody sits or lies unless the story says so.
🔴 **The owner's notes are law.** Re-read their last messages and check every still against them (things they removed must stay removed).
🔴 **Framing.** No face or body cut by the frame edge, no blob in front of the lens, every prop reads as itself, labels not mirrored.
🔴 **PC: everything at once.** Every requirement in ONE message; `render.ps1` step 0 installs it all. Never one error at a time.
🔴 **Fix it all yourself first. Show only the best version.**

Blocky-style story Shorts channel (YouTube Shorts + Instagram Reels). The owner posts; Claude makes everything else.
Everything free and local (ElevenLabs is the one approved exception). Nothing from the owner's GTA channel goes in here.
**New chat: the owner types `/blockburb` (or `/blockburb EU`)** -> load only that series, report status + next step.
**The owner's own steps = `STEPS.txt` (repo root).** When they ask "what do I do / steps", point to it (`notepad STEPS.txt`) instead of rewriting them; keep it updated.
Detailed locked facts + all older rules: `hq/RULES.md` (binding; grep the section you need). Past mistakes: `hq/LESSONS.md` (read it once per chat).

## GO VIRAL (owner, 2 Dec 2026): ALWAYS, ABOVE EVERYTHING
Target "Stayed to watch" 75-80%+ (v1.01 got 60.7% = too low). Decided in the first 1-2 s, so every episode has:
1. Frame 0 = the most intriguing image (the strange thing already happening / a strong face). No establishing shots, fades, logos, slow pans.
2. Voice from frame 0; first 3-5 words carry the hook; first sentence done by ~2 s.
3. Big hook text at frame 0 (3-6 words) + motion + a sound hit in the first 0.5 s.
4. A question only the last line answers; twist planted early (rewatch pays); end on the twist (no CTA).
5. (owner, 3 Dec 2026) Standalone, out-of-the-box, absurd stories; no series knowledge needed, sense optional, the hook is everything.
   Patch narrates in first person; no spoken update line; end card 1 s max. Research: `eu/research-2026-12-03.md`.
Hooks 65+ on `.claude/skills/yt-script/hookscore.py --hook "..."`; never hand over a WEAK one; say honestly where it is weak.
Pitch only ideas with a real viral angle. After each post, log "stayed to watch" % in `hq/ANALYTICS.md`.

## Episode workflow (owner, 3 Dec 2026): ALWAYS, in this order
1. Research the niche's top videos (`/yt-viral`). 2. Owner asks for ideas -> list with scores from that research. 3. Owner picks one.
4. Owner asks for the script. 5. Script in chat (hook 65+). 6. Owner sends the voice -> `python3 engine/voice.py <file>` in the episode folder.
7. Stills (`bash engine/stills.sh "frames"`), and **fix every problem yourself first** (clipping, framing, hidden faces, overlays covering things,
   weak frame 0, lighting). If something can be better, improve it without asking. Show only the best version.
8. After the stills ask only: "Do you want to change anything, or should I go on?"
9. Write `audio_vXXX.py` + `episode.json`, then tell the owner the ONE render command: `.\render.cmd eu\episodes\<id>` (`engine/RENDER_PC.md`).
10. Commit + push to `main` (and the session branch).

## Owner preferences (always)
- Short casual replies; finished files. The owner approves every script, look and render before the next step.
- "Don't make/create anything" = talk only. Photos (stills) only for reviews; no videos unless asked.
- Keep tokens low: don't reread files, don't explore, grep for lookups. One codeword (series) per message; never mix ideas.
- "Lock" = approved + frozen; never change locked work without the owner's OK. Ask before anything destructive. Don't re-shoot posted videos.
- Commit + push important work to `main` (not re-rendered frames or temp files).

## Codewords (ask if none is given)
EU = Earth Update (Patch), main series, `eu/` | TOWN = In This Town, `town/` | LAB = new formats, `lab/` | GAME = game series + Roblox game, `game/` | HQ = channel-level, `hq/`.
Each folder's `README.md` has format, rules, status and the next step. Tests: EU-TEST 1, TOWN-TEST 1 (no version numbers).

## Engine (shared, never copy into an episode) `engine/`
- `web/`: `blocky.js` characters, `props.js` props, `showcase.js` LOCKED town (x=-4000) + Patch's room (x=-5000), `sets.js` LOCKED hallway (x=-6000) + dev office (x=-7000),
  `motion.js`, `physics.js`, `main.js` renderer, **`eplib.js` the shared episode toolkit** (hook, phone, issue card, end card, tags, dev office, looks, windows, blanket).
- New episode: copy **`engine/template/story.js`** (uses eplib; write only the shots). Places + cameras: **`engine/STAGING.md`** (never read main/showcase/props for coordinates).
- Tools: `voice.py` (voice -> words/mouth/captions + frame list), `stills.sh` (stills + sheet + clip check), `render.mjs`, `verify.mjs`, `clipcheck.mjs`,
  `floatcheck.mjs` + `overlapcheck.mjs` (after any town change), `mix.py`, `finish.sh`, `render.ps1` (PC, via `render.cmd` in the repo root).
- An episode folder: `script.md`, `voice.wav`, `story.js`, `audio_vXXX.py`, `episode.json`, `post.md`, `work/`, `frames/`, `out/`.

## Locked (details in hq/RULES.md)
Town, props (real scale: 1 m = 3.1 units, Patch 5.3 tall), characters (Patch v3, the Developer, Grandpa + shadow, Ava, Sam, the Boss), motion pack,
physics add-on, indoor sets, v1.01. Don't move/remove anything in the town without the owner's OK; new places go on empty land.
Physics auto-use: anything that falls/bounces/tumbles or a character slipping -> `S.physics` for that shot only.

## Must-check every episode
- 🔴 Clipping: `stills.sh` runs the exact clip check (every 2nd frame, red banner); fix every hit. Allowed: sitting/lying on the seat/bed used, hand-holding (in `allow.txt` + script.md notes).
- Quality bar = v1.01-town render: dressed sets, lighting, framing, motion. Medium/wide shots with the town in frame beat face-filling close-ups.
- Night: sun high (sunFrom about [8, 70, -34]). Wide cameras low (~10 up). Shadow figure fully opaque. Sleeping = lying under the blanket.
- Phone/UI text fits its screen; panels never cover faces or tags; captions sit at ~71% height (keep panels out of 0.6-0.8).
