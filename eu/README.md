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

**Launch batch: 1 of 7 posted.** 6 to make (v1.02 to v1.07).
**Next step:** write the 6 scripts (from the backlog + new ideas), owner approves them in one go, owner records all 6 voices, then render each one.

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
Launch picks (v1.02-v1.07, order proposed):
- v1.02 Hide and Seek Is Patched: nobody can be found after 10 PM (known issue: Sam is still hiding, since 1998)
- v1.03 Midnight Has Been Removed, clock stuck at 11:59 (known issue: Grandpa's birthday is tomorrow)
- v1.04 Everyone Has 3 Lives over their heads (known issue: the Boss has 1)
- v1.05 Everyone Gets 10,000 Words a Day (known issue: Grandpa saved all of his for you)
- v1.06 Your Phone Battery Now Uses Your Lifespan (known issue: the Developer is at 1%)
- v1.07 Someone Else Is Playing on Your Save File (known issue: he's been here longer than you; Max silhouette tease)
Next:
- Night Is Now Skippable (known issue: something lives in the skipped hours)
- Lost Things Respawn at the Fountain at Midnight (known issue: something nobody remembers losing)
- One Undo Per Lifetime (known issue: someone just used theirs on you)
- Rain Only Falls on Sad People (known issue: a small cloud follows Grandpa)
- Doors Lead Wherever You're Thinking (known issue: Patch thought about school)
- The Last Person Awake Gets Deleted (needs sibling; known issue: only counted from the group chat)
- Mom Can See Your Search History Over Your Head (needs Mom; known issue: it works both ways)
Older pitches: The Moon Was a FREE TRIAL; Your Reflection Is 1 Second Ahead; Gravity Checkpoints; Lies Loading Bar; NPC After 30 Days; Pets Leave Reviews.
