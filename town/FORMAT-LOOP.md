# LOOP FORMAT: the 17-26 s recipe (owner, 20 Dec 2026, "yes do all 9": CHANNEL_ANALYSIS change 1)
> **The STORY parts of this file are REFERENCE ONLY since 22 Dec 2026 (owner):** the recipe, "a mom or dad", which story is which format, the returning cast. Its proof is six videos. Nothing here decides a story's opening, structure, cast, twist or ending: that is `hq/writing/GUIDE.md`, and it wins over any wording below.
> **Still in use:** the length, pace and hard-cut numbers the gate checks, the sound, the post pack and what to log.

The channel's second format, next to the LONG one (`FORMAT-LONG.md`). Any series can use it (TOWN, EU, LAB). (The 55-59 s length was retired 20-22 Dec 2026; now length follows the story, CLAUDE.md rule 9.)
Proof (20 Dec 2026 Studio, `hq/CHANNEL_ANALYSIS-2026-12-20.md`): the 6 Shorts of 17-29 s averaged **5.6K views** (median 3.7K); the 9 of 50-60 s averaged **1.9K** (median 1.6K).
The loops are also the only videos watched more than once: retention peaks 195% (dance), 180% (300 Dads), 150% (Monster Eats One Dad).
Reference episodes: `tests/town-test-1-jingle-phonk/` (dance, 0:17, 14K, +30 subs), `../eu/episodes/v1.03-rained-dads/` (0:26, 8.4K), `tests/town-test-2-santas-son/` (0:19, 4.9K).
Frame 0 follows `CLAUDE.md` rules 13 + 15.

## The numbers (episode.json `"format": "loop"`: the gate checks them)
| | Target | The hits |
|---|---|---|
| Length | **17-26 s** (gate: 15-30 s) | 17.4 s / 18.9 s / 25 s |
| Words | narrated: **50-90 words**, 2.8+ words/s (gate). Music-led (`"music": true`): 1-50 words, the song carries it | 75 words (300 Dads) / 46 (Monster) / 11 (dance) |
| First sentence | done by **2.2 s** (gate); opening words are free, see `"opener"` in the guide, section 8 | "In this town, a monster eats one dad a year." |
| End | **a hard cut ON the payoff**, 0.6 s max after the last word (gate), no end card | v1.03's 1 s end card sat between the punchline and the replay |
| Shots | 8-14, a cut every 1.5-2 s, the camera always moving | |

Measured 20 Dec 2026: the hits' last frame does **not** look like frame 0 (pixel diff 65 and 97). The loop is not a matching picture: it is the hard cut
on the funniest/strangest image, so the replay starts before the viewer decides to swipe. The gate checks the cut, not the picture.

## What the three hits share (REFERENCE ONLY)
1. **ONE absurd picture** a stranger gets with the sound off: a creature or giant thing **+ a mom or dad** (rule 14: parents win views).
   17-foot monster dancing with Dad · 300 dads falling from the sky · a monster lifting Dad like candy. Frame 0 = that picture, already happening, bright.
2. **The rule as a plain fact in line 1**, the personal stake in line 2 ("This year, he picked mine."). No setup, no "how it works".
3. **3-4 escalating beats**, one per shot, each a bigger version of the picture (more dads, a higher lift, a better dance move).
4. **The payoff flips the picture** (a twist, a gag or a heart line: "He never ate them. He just missed his dad.") and **cuts hard** on it.
5. **Rewatch bait:** a clue in frame 0 that the payoff explains (the Santa hat, the milk), so the second watch pays.
6. **Sound:** a hit at 0.0 s, music from the first beat (one of the owner's 6 songs; under 60 s so it is never blocked), the song section's drop on the payoff.

## Which story was a LOOP and which LONG (REFERENCE ONLY)
- **LOOP** = one picture is the whole joke (a creature + family, a rule you can SEE). Cheap to build: 8-14 shots, one set.
- **LONG** = a world with a system, 6-8 gags, a stake and a 2-layer reveal (the ketchup bottle). See `FORMAT-LONG.md`.
- **Neither** = a 55-60 s "strange rule" statement with no escalation (Fire, Cereal, Silence, Room 404, Twin: 1.3-1.8K each). Retired.

## Cast + worlds that come back (change 4: a reason to subscribe, never a "Part 2")
Each video stands alone (rule 9: no parts, no "Part 2" anywhere). But the breakout characters and worlds return in NEW stories:
the 17-foot monster (+30 subs from one video; **no Santa hat after 25 Dec**), the ketchup-bottle world (Ep24, +31 subs).
A returning star opens frame 0 like any stranger would need: the strange thing as a plain fact, zero series knowledge.

## The post pack (postcheck.py checks it: gate step 1c)
Title free (the top hit has no series name: "A 17-Foot Monster Out-Danced My Dad"), 60 characters max, no hashtags in it. The description ends with the standard
footer (`hq/POSTING.md`), 1-3 hashtags spelled right. **Pinned comment = a one-tap choice** ("Would your dad win? Yes or no?"). No CTA, no parts.

## After posting
Log in `hq/ANALYTICS.md` (the test log): views at 48 h + 7 days, stayed %, retention peak (a loop should go over 100%), subs.
