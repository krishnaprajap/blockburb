# EU: Earth Update (main series, the channel's identity)

## Format
Earth gets a software update → Patch notices or uses it → a **"Known issue"** backfires → the **Developer** closes it.
- Tone: eerie / mystery / paranormal / apocalyptic hook, then a twist with heart or a dark joke.
- Length: voice under 30 s (≈ 85–90 words at the owner's pace; 65 words took 20.5 s). Video = voice + ~2.5 s end card.
- Hook in the first 2 s. Warning-rule hooks ("Never look at your shadow after midnight") were the only spooky format that went viral in the niche research (7–8x channel median). Mystery + someone you love beats scary-for-its-own-sake.
- Numbers written as words for the voice ("one point zero one"). Captions show "1.01".
- End with a question in a bubble ("Would you let it stay?").

## Characters
- **Patch** (locked 1 Dec 2026): `hq/patch/patch_v3_APPROVED.jpg`. Mustard ribbed beanie with a red stitched warning badge, short black hair, freckles, burnt-orange bomber with black ribbed cuffs/hem, black tee, red lanyard with a cracked blue phone, charcoal joggers, white sneakers. Outfit key `patch` in `web/blocky.js`.
- **The Developer**: purple hoodie, red headphones, works at a standing desk with a bug tracker. Outfit `dev`.
- **Grandpa** (v1.01): cardigan, round glasses, grey moustache, brown fedora. Outfit `grandpa`. **Shadow figure** = `makeShadow(OUTFITS.grandpa)`.

- **Recurring cast (approved, not designed yet)**: Mom, sibling, best friend, neighbour. Design when a script needs them. Full plan: `hq/README.md` → Cast plan.
- **Max**: planned second hero, held for a big reveal. Until then: dark silhouette only (as in the logo), never named, never his face.

## Status
| Episode | State |
|---|---|
| v1.01 Shadow Check | Rendered with the owner's Patch voice on the old test street. Kept as is (no re-shoot). |
| v1.01 Shadow Check (Town) | **POSTED + LOCKED** (2 Dec 2026). Re-shot in the locked town + room with the new hallway and dev office (`engine/web/sets.js`). This render is the quality bar. Post pack: `post.md`. |
| v1.02 10,000 Words a Day | **POST PACK READY** (3 Dec 2026): `post.md` + `out/cover_yt.jpg`, `out/cover_ig.jpg`. FINAL RENDERED on the owner's PC (GPU), with the town overlap fix + wider dock. `out/Earth_Update_v1.02_-_10,000_Words_a_Day.mp4` (28.2 s, 846 frames, -14.1 LUFS, QA clean). The owner pushes the mp4 from the PC. Next: owner posts (6 PM US Eastern), then logs stayed-to-watch. |
| v1.03 The Night Shift | **RENDERED on the owner's PC (GPU)** (3 Dec 2026). `out/Earth_Update_v1.03_-_The_Night_Shift.mp4` (28.0 s, 840 frames). Captions need one re-run of finish.sh (first render used a fallback font). Next: post pack when the owner asks, then post. |
| v1.04 The Fourth Heart | **STILLS APPROVED, READY TO RENDER** (3 Dec 2026). 26.3 s voice, 871 frames (29.0 s). story.js, audio_v104.py (test mix: music + SFX -6.0 dB under the voice), episode.json done. Next: owner runs `.\render.cmd eu\episodes\v1.04-fourth-heart` on the PC. |

**Launch batch: 1 of 7 posted.** v1.02 + v1.03 rendered; v1.04 (The Fourth Heart) ready to render; v1.05 to v1.07 still to pick and write.
**Next step (new chat):** v1.02 post pack done (`post.md`): owner posts it, log stayed-to-watch in hq/ANALYTICS.md. GPU render works on the owner's PC (`GPU=1`, ~0.09 s/frame; finish.sh needs a `python3` on PATH on Windows). Then v1.03 the same way. v1.04: owner renders on the PC (`.\render.cmd eu\episodes\v1.04-fourth-heart`). Then pick and write v1.05 to v1.07 (read `engine/STAGING.md`).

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

## Backlog (owner liked, 2 Dec 2026; scripts not written yet)
Launch picks (v1.02-v1.07):
- v1.02 10,000 Words a Day: SCRIPT LOCKED
- v1.03 The Night Shift: SCRIPT LOCKED
- v1.04 The Fourth Heart: SCRIPT LOCKED (rewritten 3 Dec 2026: lives only made visible; saving someone gives them a life).
- v1.05 to v1.07: to pick. **Owner liked, full script ready:** One Day Left (A), in `eu/script-options.md`.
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
