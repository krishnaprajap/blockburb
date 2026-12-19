# EU: Earth Update (main series, the channel's identity)

## Format
**NEW (owner, 3 Dec 2026, after v1.02 got 21.7%):** every video is a STANDALONE, out-of-the-box, absurd story that makes a random
viewer stop. No series knowledge needed; it does not have to make sense, it has to hook. Approved changes:
- Hex narrates in FIRST person ("I / my"), Adam voice (owner, 6 Dec 2026); Patch is his goofy best friend, on screen (posted v1.01-v1.04 keep Patch as narrator). No spoken "Earth update one point zero X".
- Frame 0 = the strangest image, close, already happening (research: `eu/research-2026-12-03.md`). Hook text 3-6 words.
- Update / known issue / Developer are OPTIONAL (use only if they make it better). End on the twist; end card 1 s max; the question goes in the pinned comment.
- Length: voice about 22-26 s (70-82 words at the owner's pace; 65 words took 20.5 s). Numbers as words in the voice, digits in captions.
- **Series (owner, 5 Dec 2026):** You Laugh, You Lose (v1.04-v1.06) = 3 parts of 50-59 s each (~150-160 words). **Hooks 90+** on hookscore, 14 words or fewer (the gate scores only the first 5 s).

Old format (v1.01-v1.02): Earth gets a software update → Patch notices or uses it → a "Known issue" backfires → the Developer closes it.

## Characters
- **Patch** (locked 1 Dec 2026): `hq/patch/patch_v3_APPROVED.jpg`. Mustard ribbed beanie with a red stitched warning badge, short black hair, freckles, burnt-orange bomber with black ribbed cuffs/hem, black tee, red lanyard with a cracked blue phone, charcoal joggers, white sneakers. Outfit key `patch` in `web/blocky.js`. Since 6 Dec 2026: Hex's goofy best friend; anime amber eyes + a messy black fringe under the beanie (`hq/cast/sheet_cast.jpg`, locked 6 Dec 2026).
- **The Developer**: purple hoodie, red headphones, works at a standing desk with a bug tracker. Outfit `dev`.
- **Hex** (LOCKED 6 Dec 2026, owner: used in EU and TOWN; TOWN's face): messy black hair, red eyes + toothy grin, black zip hoodie with his
  grey graffiti tag "HEX", ripped black jeans, the plaster on the cheek. Outfit `hex`, `CH.hex`. Sheets: `town/characters/hex/`.
- **Grandpa** (v1.01): cardigan, round glasses, grey moustache, brown fedora. Outfit `grandpa`. **Shadow figure** = `makeShadow(OUTFITS.grandpa)`.

- **Recurring cast (approved, not designed yet)**: Mom, sibling, best friend, neighbour. Design when a script needs them. Full plan: `hq/README.md` → Cast plan.
- **Max**: planned second hero, held for a big reveal. Until then: dark silhouette only (as in the logo), never named, never his face.

## Status
| Episode | State |
|---|---|
| v1.01 Shadow Check | Rendered with the owner's Patch voice on the old test street. Kept as is (no re-shoot). |
| v1.01 Shadow Check (Town) | **POSTED + LOCKED** (2 Dec 2026). Re-shot in the locked town + room with the new hallway and dev office (`engine/web/sets.js`). This render is the quality bar. Post pack: `post.md`. |
| v1.02 10,000 Words a Day | **POSTED** (3 Dec 2026): 21.7% stayed-to-watch in the first hour (frame 0 too calm, see hq/LESSONS.md). Post pack: `post.md` + `out/cover_yt.jpg`, `out/cover_ig.jpg`. FINAL RENDERED on the owner's PC (GPU), with the town overlap fix + wider dock. `out/Earth_Update_v1.02_-_10,000_Words_a_Day.mp4` (28.2 s, 846 frames, -14.1 LUFS, QA clean). The owner pushes the mp4 from the PC. Not re-shot (posted). |
| v1.03 It Rained 300 Dads Today | **POSTED** 4 Dec 2026: 6.5K views in 24 h, 58.9% stayed to watch (`hq/ANALYTICS.md`). Before posting, the 4 Dec gate findings were fixed (faces above the captions in shots 1, 3, 14, 15, 16; hook text below the Reels top bar; the weather board in front of the planter with WED DADS above the captions; the far extra out of shot 9; the lamp clip; full-range video). Owner OK'd the stills, `approve.sh` done, render gate GREEN (every frame). Owner runs the FULL re-render (not -FinishOnly). |
| v1.04-v1.06 You Laugh, You Lose (3 parts) | **Its own NEW SERIES, not Earth Update** (owner, 5 Dec 2026): post as "You Laugh, You Lose - Part N", never with Earth Update branding (title, description, hashtags, playlist). **ALL 3 SCRIPTS LOCKED** (5 Dec 2026). Part 1 = v1.04 `episodes/v1.04-you-laughed/script.md` (hook 96, ~52 s); Parts 2-3 = v1.05 / v1.06 in `series-you-laugh-you-lose.md` (hooks 92 / 92). v1.04: **POSTED** 5 Dec: only **1.4K views** = flop (why: `hq/ANALYTICS.md` "v1.04 flop", `hq/MISTAKES.md` F2). Parts 2-3 (locked) open with riddles too: rewrite them with CLAUDE.md point 7 once the owner OKs. |

**Launch batch: 3 of 7 posted** (v1.01 60.7%, v1.02 21.7%, v1.03 58.9% stayed-to-watch; v1.03 6.5K views in 24 h). The old v1.03 (Night Shift) and v1.04 (Fourth Heart) were DELETED (owner, 3 Dec 2026: not good enough). v1.03 is being rewritten from new research.
**"In this world" scripts (19 Dec 2026, Opus chat; the owner asked for "in this town and in this world videos"): EU = the "In this world" series** (Earth is the world; TOWN keeps "In this town,"). 3 scripts for the owner's OK, Hex narrates + Patch on screen, 214-219 words, est. 56-58 s, slopcheck clean, each payoff explains something true: `episodes/dad-brain/` (what one dad does, every dad does -> why dads say "ask your mother"; Q 96 · U 95), `episodes/dog-minute/` (dogs get one minute to tell on you -> cats can talk all year; Q 96 · U 96), `episodes/are-we-there-yet/` ("are we there yet" adds an hour -> nobody's ever late coming home; Q 95 · U 95). New EU cast if picked: Hex's dad + mom, Patch's mom, Grandma, a cat.
**Next video (make 9 Dec 2026): Screenshot Pixels** = `episodes/screenshot-pixels/script.md`, **SCRIPT LOCKED** by the owner 8 Dec 2026 (hook 95, quality 96, uniqueness 95). Next: the owner records the voice. Aura drafts parked:
**Aura Points** = `episodes/aura-points/outline.md` (picked, hook 85; script not written: owner said hold). Write the script via `hq/script-school/PROCESS.md` when the owner says go.

**Older next step:** v1.04 (Part 1) POSTED: 1.4K views = flop (`hq/MISTAKES.md` F2). Get the owner's Studio screenshot (stayed to watch, average % viewed, retention, traffic, copyright) into `hq/ANALYTICS.md`. Part 2's locked hook is a riddle too ("Not the monster."): propose the rewrite (plain-fact opener, its own payoff, shorter) and wait for the owner's OK. Then v1.05 (Part 2): the owner records its voice. Frame 0 lesson from v1.03 (41% swiped in the first second): one big subject with a face, already moving, bright, big words (`hq/ANALYTICS.md`). 🔴 Every episode: `engine/gate.sh` GREEN before the owner sees anything (`hq/MISTAKES.md`).

## Make a new episode
0. Film in the **locked town** (`web/showcase.js`, see CLAUDE.md TOWN LOCKED), not the old `world.js` street. Do not edit locked props/characters.
1. `mkdir eu/episodes/v1.0X-name` with only its own files (script.md, post.md, voice.wav, story.js, audio cue script); the engine in `engine/` is shared, never copied.
2. Write `script.md` (voice script + on-screen notes) → owner approves → owner records `voice.wav` (Kokoro/ElevenLabs).
3. Word timings: faster-whisper (see `work/words_whisper.json` in v1.01), fix mishearings to match the script → `work/words.json`.
4. Picture: `story.js` with `export function shot(f, api)` (camera, characters, poses in the town). Use motion (`S.motion`) and physics (`S.physics`) only where the script needs them. Check with `node ../../../engine/verify.mjs .` and `node ../../../engine/clipcheck.mjs .` before any render (fix every clip).
5. Sound: copy `audio_v101.py` (it imports `engine/dsp.py`), change the cue list. Then `engine/mix.py` + `engine/finish.sh` (see the root CLAUDE.md).
6. Test stills first (`node ../../../engine/render.mjs work/test "f1,f2,..."`), check for clipping, then the full render.

## Quality checklist (every episode)
- Every prop and set detailed and good-looking (no plain boxes standing in for real objects); every scene dressed so it feels lived in.
- No clipping (walk paths, seats, hands, hats, doors, desks, cars, blankets): `clipcheck.mjs` clean + check close-ups.
- Match or beat the v1.01 (Town) render quality.
- Medium and wide shots with the town in frame; few face-filling close-ups.
- Every shot moves a little (no still frame longer than 0.4 s except the end card).
- In-world props carry the story (clocks, phone patch notes, the bug tracker); small clean UI cards.
- Captions never covered by a panel (`work/caption_pos.json` moves them).
- Music + SFX exactly 6 dB under the voice, voice untouched, -14 LUFS.
- Music = ONE of the owner's 6 songs per episode, the one that suits the script (owner, 5 Dec 2026; v1.03 keeps its own score): `engine/music/README.md`, copy `engine/template/audio.py` and set `TRACK` (see hq/RULES.md "Music").

## Backlog (owner liked, 2 Dec 2026; scripts not written yet)
Launch picks (v1.02-v1.07) (v1.03 + v1.04 deleted 3 Dec 2026; v1.03 = pick from `eu/script-options.md`):
- v1.02 10,000 Words a Day: SCRIPT LOCKED
- v1.03 It Rained 300 Dads Today: POSTED 4 Dec 2026 (6.5K views / 24 h, 58.9% stayed)
- v1.04-v1.06: **You Laugh, You Lose** (3 parts), ALL LOCKED 5 Dec 2026 (`series-you-laugh-you-lose.md`).
- v1.07: to pick (same research rules). **Owner liked, full script ready:** One Day Left (A), in `eu/script-options.md`.
  Still proposed: Your Phone Battery Uses Your Lifespan; Someone Else Is Playing on Your Save File (Max silhouette tease, planned for v1.07).
Next:
- Hide and Seek After 10 PM (script B in `eu/script-options.md`, not picked)
- Midnight Has Been Removed (Grandpa alive; check continuity with v1.01)
- Lost Things Respawn at the Fountain at Midnight (known issue: something nobody remembers losing)
- One Undo Per Lifetime (known issue: someone just used theirs on you)
- Rain Only Falls on Sad People (known issue: a small cloud follows Grandpa)
- Doors Lead Wherever You're Thinking (known issue: Patch thought about school)
- The Last Person Awake Gets Deleted (needs sibling; known issue: only counted from the group chat)
- Mom Can See Your Search History Over Your Head (needs Mom; known issue: it works both ways)
Older pitches: The Moon Was a FREE TRIAL; Your Reflection Is 1 Second Ahead; Gravity Checkpoints; Lies Loading Bar; NPC After 30 Days; Pets Leave Reviews.
Playbook slate (owner, 7 Dec 2026; not picked; full drafts in `hq/PLAYBOOK.md` Part 6, which fail the gate's 65 hook floor until reworked through PROCESS.md):
- **Patch's Price Tag** (9.5): everyone has a floating price tag; Patch's says $0.01 -> it's what he charges a friend. 173 words: cut 5+. Nothing new to build.
- **Gravity Costs $1 a Minute** (8.9): stop paying and you float; Patch has 12 cents -> he lassos rich people to make gravity free. Needs rope + broom props.
