---
name: blockburb
description: >-
  Resume Blockburb work in a fresh session with minimal reading: loads the project rules plus ONE series
  chosen by codeword (EU, TOWN, LAB, GAME, HQ), reports its status and next step, then waits. Use when
  the owner types /blockburb (optionally with a codeword), says "continue Blockburb", or starts a new chat
  about the channel.
---

# /blockburb

The owner starts a chat with `/blockburb` or `/blockburb EU` and expects you to carry on as if you had been
here all along, without wasting time or tokens.

## Steps
1. **Rules**: the root `CLAUDE.md` is already in context. Do not reread it.
   🔴 Its red block on top = past mistakes that must never happen again. Before ANY episode work also read `hq/MISTAKES.md` once,
   and start the status report with: "🔴 Red list loaded (hq/MISTAKES.md): every rule active."
2. **HQ basics**: read `hq/README.md` (cast plan, small). Nothing else from `hq/` unless the codeword is HQ, **with one exception that always counts: `hq/writing/` whenever the work is ideas, hooks or a script** (see "Writing" below).
3. **Codeword**: read only that series' file:
   | Code | Read | Do not read |
   |---|---|---|
   | EU | `eu/README.md` | town/, lab/, game/ |
   | TOWN | `town/README.md` | eu/, lab/, game/ |
   | LAB | `lab/README.md` | eu/, town/, game/ |
   | GAME | `game/README.md` | eu/, town/, lab/ |
   | HQ | `hq/CHANNEL.md`, `hq/ROADMAP.md` | series folders |
   No codeword: ask which one, and read nothing else until answered. Never mix ideas.
4. **Model check** (CLAUDE.md "Models per phase"), one line right after the red-list line: Next step = research, ideas, script or post pack and this chat
   isn't Opus -> "Pick **Opus 5.6** in the model menu, then type `/effort max` before we start." On Opus -> "Type `/effort max` if you haven't (once per chat)."
   Next step = voice, stills, audio or render and this chat is Opus -> "Pick **Sonnet 5.5** in the model menu first (fewer tokens; Opus still checks the stills)."
   Never tell the owner to type `/model`: the app shows a short name like "sonnet" as "Unsupported model". Switch before reading anything else: a later switch re-reads the whole chat.
   **Report** in 3-4 short lines: the series' status, its **Next step** (from its README), the current phase
   (from `CLAUDE.md`). Then wait for the owner.
5. **No setup yet.** Run `bash setup.sh` (quick tool check) only when the task actually needs to render or make
   audio; `bash setup.sh --render-test` once before the first real render; `--whisper` only when word timings are needed.

## 🔴 Writing (owner, 22 Dec 2026)
**Before any idea, hook, script, rewrite or script feedback, in any series: read `hq/writing/GUIDE.md` in full, then follow its section 4.** It is the only authority on what a story is, who tells it and how it ends; it beats every other file and skill.
- Start with `python3 hq/writing/repeatcheck.py --recent 10` and the results table + newest 10 cards in `hq/writing/LEDGER.md`. Check the serious ideas and the final draft with `python3 hq/writing/repeatcheck.py <draft>`. Log in `hq/writing/PICKS.md`.
- **REFERENCE ONLY, never load them to write by:** `hq/PLAYBOOK.md`, `hq/script-school/PROCESS.md`, `STORY.md`, `outliers.md`, `hq/research-2026-12-06-viral-reels.md`, the story parts of `town/FORMAT-LONG.md` and `town/FORMAT-LOOP.md`. Other writing skills (`reels-script`, ...) don't decide our stories either.
- **A new story or script asked = three short pitches with their endings first** (guide section 4, step 5), then stop until the owner picks.
- Can't read the guide = say so and stop. Don't write from memory.

## Picture
Before staging any shot, read `hq/STYLE-GUIDE.md` (lighting, camera, faces, sets) and `engine/STAGING.md`.

## Reading budget
- Read each file at most once per session. Use `grep` to look something up instead of reading whole files.
- Never read: `**/frames/`, `**/work/`, `reference/`, `hq/style-references/`, images or videos, unless the owner asks.
- Read big engine files (`engine/web/main.js`, `props.js`, `blocky.js`, `showcase.js`) only for a task that changes or uses them,
  and then only the part you need.

## Working rules
- Making an episode: read `engine/STAGING.md` (not the big engine files) and copy v1.02's story.js. One stills round, then show the owner.
- Videos of 100-140 s: the picture, sound, cover and post-pack parts of `town/FORMAT-LONG.md`; 15-30 s: the same parts of `town/FORMAT-LOOP.md`. Build examples: `town/episodes/ep24-ketchup-bottle/` (long), `town/tests/town-test-2-santas-son/` (short).
- Owner preferences: see "Owner preferences" in `CLAUDE.md`.
- Locked work (town, props, characters, motion, physics, indoor sets, v1.01 Town) never changes without the owner's OK.
- Every new render: match or beat v1.01 (Town) quality; run `engine/clipcheck.mjs` and fix every clip before the full render.
- **Save to GitHub** after anything important (approved script, code change, new look, final video, voice):
  commit and push to `main`. Update the series README's Status and Next step when things change.
- Follow the 10-step episode workflow in CLAUDE.md (three pitches with endings by the writing guide -> the owner picks -> script in chat -> voice -> self-fixed stills -> "change anything or go on?" -> PC render steps -> push).
- New tools (3 Dec 2026): `engine/template/story.js` + `engine/web/eplib.js` (write only shots), `engine/voice.py`, `engine/stills.sh`, owner renders with `.\render.cmd eu\episodes\<id>`. Read `hq/LESSONS.md` once.
