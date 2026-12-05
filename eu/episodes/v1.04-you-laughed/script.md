# Earth Update v1.04 — You Laughed? You Lost. (You Laugh, You Lose · Part 1 of 3)

Series: **You Laugh, You Lose** = v1.04 (Part 1), v1.05 (Part 2), v1.06 (Part 3). **All three parts LOCKED** (owner, 5 Dec 2026).
Parts 2 + 3 (locked text): `eu/series-you-laugh-you-lose.md`.
Status: **SCRIPT LOCKED** (5 Dec 2026). Hook **96** (hookscore, digits: specificity 96, address 100, stakes 100, curiosity 93, brevity 100).
Format (owner, 5 Dec 2026): standalone parts, first person, no spoken update line, no Developer, end on the twist, end card 1 s max.
**50-59 s per part. Hooks 90+.**
Owner's story notes (5 Dec 2026, law for all 3 parts):
- Patch gets NO power on his birthday; he only finds it later (end of Part 2).
- The whole town laughs at him EXCEPT Grandpa and Ava. They never laugh at him, in any part.
- The boss fight is a real monster, not the Boss (the Boss stays out of this series).
Music: **fallen_down** (Toby Fox, `engine/music/`): a sad 3/4 lullaby for the laughed-at birthday, Ava's hand and the 60-year-old clock. Its bass + strings swell in on "60 years" (bar 16, 26.4 s), it stops dead on the cut to the clock (the next downbeat never comes, only the tick), and that downbeat lands with the monster's burst on "broke" (bar 26, 47.7 s).

## Voice script, PATCH (your usual ElevenLabs Patch voice; paste this)
You laughed? You lost your powers. All three hundred. But what broke loose before twelve?
In my town, everyone gets a superpower at thirteen.
Last night was my birthday. I blew out the candles... nothing.
No fire. No flying. Nothing.
And the whole town laughed at me. All three hundred of them.
Everyone except two. Grandpa... and Ava.
Ava held my hand. Grandpa just stared at the clock tower.
It's been stuck at eleven fifty-nine for sixty years.
That night, one by one, everyone who laughed... lost their power.
The mailman fell out of the sky. Sam ran face-first into a wall. The baker's fire went out.
The whole town screamed, "Who stole our powers?!"
Only two people in town still had theirs. The only two who didn't laugh.
Then the clock tower... started ticking.
Grandpa whispered, "Not again."
And something huge broke out of the lake.

## Recording
- The hook (first line) in one go, about 4 s: the gate scores only the first 5 s. "You laughed?" done by ~2 s.
- Whisper "Not again." The "..." are short pauses (never more than 1.5 s of silence).
- 148 words: about 47 s of voice + pauses + 1 s end card = about 52 s.

## Beats (ON SCREEN)
| # | Voice | On screen |
|---|---|---|
| 1 | You laughed? You lost your powers. All three hundred. But what broke loose before twelve? | **FRAME 0:** night (night look: sun high), Main St under the clock tower at 11:59. The mailman drops head-first out of the sky, Sam is mid-faceplant, the baker's fire hands fizzle to smoke. Patch in the middle in a paper party hat, mouth open; behind him Ava's hand still burns. Hook text **YOU LAUGHED? YOU LOST.** Sound hit in 0.3 s: power-down WHOMP + crash. Motion from frame 0. |
| 2 | In my town, everyone gets a superpower at thirteen. | Day wide with the town in frame: the baker's fire hands, the mailman flying his route, Sam's speed streak. |
| 3 | Last night was my birthday. I blew out the candles... nothing. | Evening party in the fountain plaza: cake with a 13. Patch blows. Smoke. Nothing. |
| 4 | No fire. No flying. Nothing. | Patch tries a "fire" pose with his empty hands. Nothing. |
| 5 | And the whole town laughed at me. All three hundred of them. | The crowd points and laughs (extras far back, feet in view); Sam laughs loudest. |
| 6 | Everyone except two. Grandpa... and Ava. | Grandpa and Ava beside Patch, not laughing. |
| 7 | Ava held my hand. Grandpa just stared at the clock tower. | Ava takes Patch's hand. **PLANT:** Grandpa looks up at the clock. |
| 8 | It's been stuck at eleven fifty-nine for sixty years. | Clock close-up: 11:59 (the locked clock already shows it). |
| 9 | That night, one by one, everyone who laughed... lost their power. | Night montage: powers flicker out one by one. **PLANT:** in his room Patch sneezes and the birthday candles relight by themselves; nobody sees (pays off in Part 2). |
| 10 | The mailman fell out of the sky. Sam ran face-first into a wall. The baker's fire went out. | 3 fast cuts (physics): the mailman into the fountain, Sam into a wall, the baker's hands smoking. Frame 0 is the flash-forward of this. |
| 11 | The whole town screamed, "Who stole our powers?!" | Panic in the street. |
| 12 | Only two people in town still had theirs. The only two who didn't laugh. | Ava's hand flame still burns; Grandpa calm (his power doesn't show). |
| 13 | Then the clock tower... started ticking. | Clock-face insert (episode prop): the second hand moves for the first time. Music stops; only the tick. |
| 14 | Grandpa whispered, "Not again." | Close: Grandpa's face, turning toward the lake. |
| 15 | And something huge broke out of the lake. | The lake (park, north-west) explodes; a giant silhouette with glowing eyes rises in the spray. Cut (end card 1 s max). |

## Notes
- New looks (design + turnaround for the owner's OK before stills):
  - **The lake monster**: 50 ft, weed-covered, glowing eyes, a huge mouth (it eats superpowers in Part 2). Part 1 shows only its silhouette in the spray, but design it now so all 3 parts match. Part 3 also needs a cat-sized version.
  - The mailman (uniform, cap, mailbag) and the baker (apron, hat): extras with fire / flying powers.
  - A paper party hat for Patch.
- Props + effects: birthday cake with a 13 + candles (they relight by themselves), the clock-face insert (moving second hand), power FX (fire hands, flying, speed streak, flicker-out), the lake explosion + spray.
- Physics (`S.physics`, those shots only): the mailman falling into the fountain, Sam's faceplant, the lake spray.
- Sets: the locked town (Main St, fountain plaza, clock tower, lake dock) + Patch's room (x=-5000). Nothing locked moves. The clock tower stays at 11:59 in every wide; only the insert ticks.
- Intended contacts/poses (`allow.txt`, clip check on EVERY frame): Sam mid-faceplant in the air in frame 0 (shot 1, slow motion, f0-49); Ava holding Patch's hand (shot 13, f601-648); the levitating neighbour floating, then dropping when his power goes out (shot 16, f800-851); Patch sitting on his bed (shot 17, f852-903, sinks into the duvet); the mailman landing and sitting in the fountain (shot 18, f904-963). The mailman in the air and Sam face-first into the wall pass the gate without an exception. Nothing else touches, sinks or floats.
- Pinned question: Would you have laughed? 👇
