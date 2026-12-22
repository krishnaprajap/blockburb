# TOWN LONG FORMAT: the Ep24 recipe = the TOWN default (owner, 20 Dec 2026)
> **The STORY parts of this file are REFERENCE ONLY since 22 Dec 2026 (owner):** the beat map, the word and gag targets, "copy its rhythm", "every TOWN video follows this file". The beat map is what one script (Ep24) did; the five scripts that copied it became the same story. Nothing here decides a story's opening, structure, cast, twist or ending: that is `hq/writing/GUIDE.md`, and it wins over any wording below.
> **Still in use:** the length and pace numbers the gate checks, the picture, the sound, the cover, the post pack and what to log.

The owner: "change the rules according to this so this same consistent quality videos come out".
Proof: Ep24 "Nobody Has Ever Tasted Ketchup" (2:07) = **78.5% stayed to watch, 8.7K YouTube in 21 h (3.5x usual), +24 subs, 8K Instagram**,
all our records at once (`hq/ANALYTICS.md` "Ep24 lesson"). Reference episode: `episodes/ep24-ketchup-bottle/` (script.md, story.js, audio_ep24.py, post.md, cover.jpg).
(Until 22 Dec 2026 every TOWN video had to follow this file.)

## The numbers (episode.json `"format": "long"`: the gate checks them)
| | Target | Ep24 |
|---|---|---|
| Length | **1:55-2:10** (gate: 100-140 s; YouTube Shorts allow 3:00) | 2:07 |
| Words | **430-500**, pace **3.7-4.0 words/s** (gate: 3.6+) | 485, 3.8 |
| First sentence | done by **2.2 s** (gate) | 2.42 s (waived once; fix it) |
| Shots | **75-85**, a cut every ~1.5-1.7 s, the camera always moving | 79 |
| Frame 0 | luma 130+, near-black ≤ 8%, colourfulness 70+ (gate) | 168 / 1.9% / 139 |

## The beat map of Ep24 (REFERENCE ONLY: how one script went)
Ep24 lost viewers ONLY in the first 32 s (100% at 0:03 -> 83% at 0:08 -> 55% at 0:32), then the line was flat to 2:05.
(One video's curve: a question to ask of the next long story, not a plan for it.)
| Time | Beat | Ep24 | Fix for the next one |
|---|---|---|---|
| 0:00-0:02 | **The rule as a plain fact**: "In this town, there's a [giant everyday thing] [as big as X]." | "a ketchup bottle as tall as a mountain" | ≤ 2.2 s, ≤ 14 words |
| 0:02-0:06 | **The anchor**: how long it's taken + what happens at the end (a prize, a threat, a deadline) | "300 years ... the sky gives us a prize" | Show it ON a reacting face, never an empty sign, sky or tiny crowd |
| 0:06-0:12 | **First named character gag** (a person + an exact number + a deadpan consequence) | "See that guy? ... since 1996. He's filled one cup." | Keep: it worked |
| 0:12-0:15 | "My name is Hex, and..." + the whole system in ONE line | "everybody makes ketchup" | **Never "here's how it works"**: Ep24 lost 6% there |
| 0:15-0:50 | **6-8 character gags, family first** (Dad, Mom, Grandma, a neighbour, a cheater, the boss/mayor), 4-6 s each, two beats (absurd act + deadpan line), 3+ planted for the end | Dad's steamroller, Mom, the elephant, Lopez's soup, the mayor's crunchy floor, Grandma licks the tower | **The first one by 0:15** (Ep24's came at 0:27 after a 10 s explainer that cost 11%). Show the system through these gags |
| 0:50-1:05 | **Hex's own stake**: a small thing he loves, too weak to matter ("And me? ... But I do have ...") | Steve the pea-sized tomato in the sock drawer | The heart: one tender line ("Nobody's squashing you, Steve.") |
| 1:05-1:22 | **The crisis**: almost done, everyone all-in, a montage of the gags at full power, it falls ONE short, everyone looks at Hex's thing | "one drop from the top ... everybody looked at my pocket" | Exact numbers (3 days, one drop) |
| 1:22-1:30 | **The chase** (callbacks: the gag characters chase him) | the steamroller, the elephant, Mom, up 900 stairs | |
| 1:30-1:36 | **The choice**: a silent, emotional beat, then the sacrifice | "Steve looked at me ... Steve nodded. I sat down." | Music stops; a sound you feel ("Plip.") |
| 1:36-1:52 | **The reveal that reframes the world, in 2 layers** + a replay of frame 0 | the tower is a fry -> the town is on a plate -> "it was right behind me in the very first shot" | Plant the reveal object in frame 0 (the rewatch) |
| 1:52-2:07 | **Callbacks + the last twist**: 3+ gags paid off fast, then a final twist that echoes line 1, a deadpan last line, a hard cut | mayor "a little salty", a fry as big as a bus, Steve's flat, "Got any mayo?", "a mayo jar as tall as a mountain. It's empty." | No end card, no CTA |

## The picture (what made Ep24 look like goopie.yt)
- **Frame 0 in Ep24:** Hex close, centred, shocked, in a LOW hero angle, with the giant object behind him and its name readable (the KETCHUP label).
  Another story shows its own strongest image just as big and just as clear (CLAUDE.md rules 13 + 15); no Hex and no giant needed.
- **One shot per line, and the picture shows exactly the noun the voice says** (a calendar for "1996", one cup, a SOLD sign, a jail).
- Bright saturated day (`H.mood("day")` + the grade); wides for scale (tiny town vs the giant thing), medium close-ups for every reaction.
- **Every shot in the first 10 s has a close face.** Faces out of the caption band (0.6-0.72) and the app UI, in-world text above the captions.
- A new world built for the story at empty coordinates (Ep24: x = -36000); story-dressed cast + extras; per-story models are data, not new engine code.
- Build tips from Ep24's story.js: give each world part its own top-level group with `userData.kind` (the gate then names contacts by kind),
  reset every per-shot change at the top of `shot()` (frames render out of order), frame two-shots with a `camAt`-style helper aimed between
  the two subjects, put held/tiny props (Steve on a palm) at 0.25-0.45 of the way from the face to the prop.

## The sound
- Voice: the story's own narrator, recorded in parts if needed and joined (Ep24: Hex, 485 words, 6 fish.audio parts); never a whole-take stretch.
- **Music: `numbers`** (the channel's own song; 175 s, so it covers 2 min without a loop; Ep24 was NOT blocked). Other songs long enough:
  `comfort_chain` (~157 s), `7_weeks_3_days` (~146 s); never `hey_kids` under the voice. The music stops dead for 2-3 big beats (the sacrifice
  sound, the crunch, the last line) and comes back on a downbeat. Keep Ep24's `USE_SONG` switch: `False` = the original loop (never claimed).
- A sound effect on every action (squelch, boing, crunch, whoosh on every cut that moves), pitched bits through `in_key()`, a hit at 0.0 s.

## The cover + the post pack
- **Cover** (custom render, 1080x1920): the story's clearest strong picture + **2-4 words** in yellow/white Anton with a black outline
  (Ep24: Hex at the foot of the bottle, "300 YEARS / TO FILL IT"). Never the twist.
- Title: starts "In This Town, ..." (postcheck asks it of 100-140 s videos; packaging only). The description repeats the first 2-3 lines. Tags: what is in the story, "blocky animation", "in this town".
  The description ends with the standard footer (`hq/POSTING.md`). **The pinned comment = a one-tap choice about the story** ("Ketchup 🍅 or mayo 🥚? 👇"):
  Ep24's "Did you spot it…?" got ~1 comment per 1,000 views (owner, 20 Dec 2026, CLAUDE.md rule 17). No CTA anywhere. `engine/postcheck.py` checks the pack (gate step 1c).
- **Upload Private first and read YouTube's copyright "Checks"** (the song over 60 s). Claimed = `USE_SONG = False` + `.\render.cmd <ep> -FinishOnly`,
  then upload the new file. No claim = publish.

## After posting
Log in `hq/ANALYTICS.md`: stayed %, the retention curve's drop times (map each to its script line), avg view, views at 12 h / 24 h / 48 h,
subs, Instagram views. Compare with Ep24 (78.5% stayed, 55% flat from 0:32). A new drop = a new fix in this file.
