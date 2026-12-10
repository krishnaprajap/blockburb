# TOWN: In This Town

Job: take a share of the views from a proven viral format.

## What TOWN is (owner, 6 Dec 2026)
- Independent "In this town..." videos: every video one complete standalone story, inspired by a web series, TV show, anime or movie.
  Use the trope or premise people feel (a time loop, a notebook of deaths, a chosen one, a game with one rule); never name, recreate or copy
  a specific show, film or character: our own story, characters and look (copyright + the anyone test, CLAUDE.md rule 8).
- **Never mixed with EU, except Hex** (owner, 6 Dec 2026). TOWN's face is **Hex** (`characters/hex/`, `CH.hex`, outfit `hex`): he narrates in
  first person and stars in every TOWN video, whatever show, anime or movie inspired it, and the owner uses him in EU too. Plus new characters
  each story needs. Never EU's other cast (Patch, the Developer, Grandpa + shadow, Ava, Sam, the Boss), EU's world (Earth updates, patch notes)
  or EU's rooms (Patch's room, the dev office). Shared and fine: Hex, the engine, the locked town, props, the hallway set, the motion pack.
  EU ideas stay in EU, TOWN ideas stay in TOWN.

## Format
- Hook (owner, 6 Dec 2026): EVERY video opens with "In this world," / "In this town," / "In my town," + the strange rule as a plain fact
  (no question, no "If"), then "...but mine..." by ~4 s. E.g. "In my town, everyone gets a letter from the future at 13. Mine came 30 years late."
- 55-59 s, ONE complete story with a twist, no series/parts; the question goes in the pinned comment, not the video.
  Style 2 visuals + the reel formula (`hq/STYLE-GUIDE.md`, `hq/research-2026-12-06-viral-reels.md`).
- Voice: ElevenLabs Adam, made young + fast by `engine/voice.py` (TOWN + new EU episodes) or by the owner in the Voice FX tab of `Kokoro_Voice_Studio.html`.
- Same quality bar as EU (`eu/README.md` -> Quality checklist).
- Warning: the format is crowded (many tutorials teach people to make it), so every rule must be fresh. Avoid ideas a big channel already did (e.g. VoidCast's "worry turns Mom's hair grey", so drop "Grey Hair").
- 5 Dec 2026 (`hq/research-2026-12-05-shorts-algorithm.md`): in a crowded format YouTube favours the most trusted channels, so a new channel needs a premise nobody has done.

## Content plan (owner, 6 Dec 2026)
First 15 videos = 3 groups of 5, then keep what wins:
- **Anime-inspired**: powers, emotional sacrifices, betrayals, tournament arcs, impossible battles.
- **Movie / TV-inspired**: time loops, mind-bending mysteries, survival games, alternate realities, supernatural mysteries,
  secret organisations, parallel worlds, hidden identities, unexpected endings.
- **Original In This Town.**
Only the group changes: same face character, length, hook style, music type and posting time. Compare viewed vs swiped away,
average % viewed, subscribers, shares + comments, returning viewers (start each TOWN row's Notes in `hq/ANALYTICS.md` with [anime] / [movie-tv] / [original]).
5 per group shows a direction, not proof. Being recognisable doesn't guarantee retention: the hook still decides.
Starting premises (tropes, not the shows): letters from the future arrive 30 years late (Dad's came today); a notebook that predicts deaths
writes my name in my handwriting; something under the town says every kid's name at night and skipped mine; the wall nobody touches is warm
and breathes; the school game's one rule; I woke up and everyone remembered a different, nicer me.
Playbook slate (owner, 7 Dec 2026; not picked; full drafts in `hq/PLAYBOOK.md` Part 6, which fail the gate's 65 hook floor until reworked through PROCESS.md):
- (owner, 7 Dec 2026: build new sets when the picked script needs them; the rest stays unchanged.)
- **The 10-Second Borrow** (9.4): snap to borrow 10 s from tomorrow; Hex owes 400 hours -> he gave them to Mom. Needs a hospital room interior + Mom (a new TOWN character).
- **Room 404 Doesn't Exist** (9.1): the hallway ends at 403; 3 rules for door 404 -> a future, missing Hex warns him. Needs a school corridor (new set on empty land).
- Proposed reusable TOWN extras: a grumpy `clerk` and a chaotic `rival` (new characters: owner's OK first).

## Status
- Ep01 "Memory Shop": RENDERED + APPROVED (3 Dec 2026), post pack ready (`episodes/ep01-memory-shop/post.md`). Owner posts it, then log
  "stayed to watch" in hq/ANALYTICS.md. (Earlier TOWN work on the old laptop is abandoned.)
- Ep02 "The 11:11 Rule": ON HOLD, don't build or render (owner, 6 Dec 2026). The draft used Patch + Patch's bedroom (EU).
- **Hex** (LOCKED 6 Dec 2026, the TOWN face, also used in EU): built from the owner's reference avatar ("use the reference as it is, just
  make some changes"): messy black hair, sharp red eyes + toothy grin (boy face: no lashes, no blush), black zip hoodie over a white tee with
  his grey graffiti tag "HEX" (never the reference's brand word), plain sleeves (owner: no graffiti on the shoulders), chain necklace, ripped black jeans, black
  high-tops, the plaster on the cheek (signature item), 12 acting faces. `OUTFITS.hex` / `CH.hex` (never change without the owner's OK).
  Sheets: `characters/hex/sheet_hex.jpg` + `sheet_hex_detail.jpg`.
- Ep03 "My Twin Stopped" (the first TOWN story with Hex, 7 Dec 2026): script + voice (ElevenLabs Adam) + stills APPROVED by the owner,
  render gate GREEN on every frame, music 7_weeks_3_days, post pack ready (`episodes/ep03-my-twin-stopped/post.md`).
  RENDERED on the PC (7 Dec 2026): VIDEO CHECK GREEN (59.00 s, -14.3 LUFS, 0 problems; `out/videocheck.txt`).
- Ep04 "Room 404" (7 Dec 2026, horror experiment 1 of 5): script APPROVED by the owner, voice = the owner's fish.audio "rant" voice
  (two parts joined, `--raw`), new builds on empty land (school corridor + rooms 401-403 + the moving 404 door, Hex's bedroom, the dark
  behind it, the register desk), music 7_weeks_3_days + SFX (`audio_ep04.py`), post pack ready (`post.md`). Stills APPROVED by the owner (8 Dec 2026); render gate GREEN on every frame.
  RENDERED on the PC (8 Dec 2026): VIDEO CHECK GREEN, 0 problems (56.73 s, -14.3 LUFS): `episodes/ep04-room-404/out/In_This_Town_ep04_-_Room_404.mp4`.
- Ep05 "Mom's Battery" (9 Dec 2026, aimed at moms 35-45 + everyone): script by PROCESS.md, voice = the owner's ElevenLabs Adam file (Voice FX'd,
  fitted 61.7 -> 57.4 s, silences only), new characters Mom + Mr. Ruiz, new sets on empty land (the house x=-17000, Mom's bedroom x=-19000),
  music comfort_chain + SFX (`audio_ep05.py`), post pack ready (`post.md`). Render gate GREEN on every frame. Hook passes at exactly 65.
  RENDERED on the PC (9 Dec 2026): VIDEO CHECK GREEN, 0 problems (57.43 s, -14.2 LUFS): `episodes/ep05-moms-battery/out/In_This_Town_ep05_-_Mom's_Battery.mp4`.
- **Next step:** all TOWN videos are rendered + VIDEO CHECK GREEN, none logged as posted yet. The owner posts them (one Short a day; post packs in each `post.md`)
  and logs "stayed to watch" after 48 h in hq/ANALYTICS.md ([original] / [movie-tv] / [anime] tag first). Ep05: post it (`episodes/ep05-moms-battery/post.md`).
- Also: the owner posts Ep04 (YouTube + Instagram, post pack: `episodes/ep04-room-404/post.md`; first check the fish.audio plan allows
  commercial use of the voice), then logs "stayed to watch" after 48 h in hq/ANALYTICS.md (horror experiment 1 of 5).
  Also: the owner posts Ep03 (post pack: `episodes/ep03-my-twin-stopped/post.md`), then logs "stayed to watch" in hq/ANALYTICS.md.
  Next TOWN video: the owner picks an idea (the playbook slate under Content plan, or new ones); the script goes through `hq/script-school/PROCESS.md`. New characters per story are built the same way (an opt-in look in
  engine/web/blocky.js + a sheet).

## Folder plan
`town/episodes/ep01-name/`: same layout as an EU episode (script.md, post.md, voice.wav, web/, audio, out/).
`town/characters/<name>/`: a character sheet: `story.js` (the looks + sheet frames; render command in its header), `compose.py` (review sheets).
