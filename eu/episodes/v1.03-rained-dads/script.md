# Earth Update v1.03 — It Rained 300 Dads Today

Title: It Rained 300 Dads Today (title.py 100)
Status: **SCRIPT LOCKED** (3 Dec 2026, owner picked round-2 option #1). Hook 83 STRONG (hookscore, digits).
Format (owner, 3 Dec 2026): standalone, first person, no spoken update line, no Developer, end on the twist, end card 1 s max.

## Voice script, PATCH (your usual ElevenLabs Patch voice; paste this)
Today it rained three hundred dads.
You'd never guess why. But what was the one that broke my roof holding?
In my town, it rains something different every day.
Monday, cereal. Tuesday, socks.
Today... dads.
They landed everywhere. Grilling. Fixing stuff. Telling the worst jokes.
Every kid in town grabbed one.
Except me. I don't have a dad.
Then one fell through my roof.
He was holding milk.

## Voice script, DAD (Kokoro, separate file `dad.wav`)
Sorry I'm late, kiddo... The line was long.
- Voice **am_michael** (warm, one of Kokoro's best male voices). Too young/light? use **am_fenrir** (deeper).
- Speed **0.9**. Pitch **0** (no change; shifting adds robot artifacts). Deeper wanted: -1 semitone max in Audacity.
- Kokoro gives the same take every time for the same text, so no need for several takes. Claude joins dad.wav after Patch's last line (0.4 s gap).

## Beats (ON SCREEN)
| # | Voice | On screen |
|---|---|---|
| 1 | Today it rained three hundred dads. | **FRAME 0:** Main St, overcast, low angle: a dad head-first mid-air about to crash onto a car roof; more dads falling behind; Patch in front looking up, mouth open. Hook text **IT RAINED DADS**. Car CRUNCH + alarm in 0.3 s. No Patch's dad in frame 0 (owner, 3 Dec); the plant is the last cut of beat 2. |
| 2 | You'd never guess why. But what was the one that broke my roof holding? | A dad pencil-jumps into the fountain and stands in the water, arms up; a dad lands on the Boss's umbrella and bounces off; Patch's dad (alone) falls toward Patch's house holding milk. |
| 3 | In my town, it rains something different every day. | Chalk weather board outside the bakery: MON cereal, TUE socks, WED dads. |
| 4 | Monday, cereal. Tuesday, socks. | Two fast cuts: cereal pouring off Patch's umbrella; socks lying flat on the car roof (close, from above). |
| 5 | Today... dads. | High wide: dads standing all over the sidewalk and road, looking up (everyone's feet in view; nobody sitting or lying). |
| 6 | They landed everywhere. Grilling. Fixing stuff. Telling the worst jokes. | Dad grilling on the sidewalk; dad fixing a lamppost nobody asked him to; bubbles: Ava "Put my shoes on?" Dad "They won't fit me." (owner, 3 Dec: the Hungry joke read as a mistake) |
| 7 | Every kid in town grabbed one. | Ava walks off with a dad carrying her backpack; Sam rides on a dad's shoulders. |
| 8 | Except me. I don't have a dad. | Patch alone in his room at the window, dads still falling outside. |
| 9 | Then one fell through my roof. | CRASH: the ceiling breaks, a dad lands on Patch's bed (physics debris, dust). |
| 10 | He was holding milk. | Close: the milk carton (the frame 0 plant). |
| 11 | DAD: "Sorry I'm late, kiddo... The line was long." | The dad smiles and holds out his hand. Patch stares... then smiles. Cut (end card 1 s max). |

## Notes
- New looks (design + turnaround for the owner's OK before stills): 5-6 generic dads (polo, cargo shorts, socks + sandals, moustache, cap, dad belly)
  + **Patch's dad**: an older Patch (freckles, black hair, stubble), faded mustard cap (echo of Patch's beanie), worn brown jacket, milk carton.
  He must read in frame 0 high in the sky (the plant).
- Physics: falling dads, car roof dent, fountain splash, roof debris (`S.physics` per shot). Props: milk carton, cereal, socks, grill, umbrella, chalk board.
- Patch's room = locked room set (x=-5000); the roof hole is an episode-only effect.
- Pinned question: What should it rain tomorrow? 👇
- ~68 words Patch (~21.5 s) + dad line (~3 s) = about 25 s.
- Allowed contacts (`allow.txt`; clip check on EVERY frame, 3 Dec): Patch's dad lying/sitting on the bed (sinks into the duvet, max 0.43); Ava + dad2 holding hands; dad3 holding Sam's legs on the shoulder ride (Sam's feet hang = "sam hovering"); umbrella handles in the holder's hand (the checker skips the grip); the crash itself: the dad's trailing foot passes the ceiling slab at the roof hole (f562-564). Intended poses (look check): Patch's dad on the bed, Sam on the shoulders, Patch sitting alone (shot 14), the hook dad on the car roof, dad4 landing on the umbrella, dad1 crouching for "Hey champ". Nothing else touches, sinks or floats.
