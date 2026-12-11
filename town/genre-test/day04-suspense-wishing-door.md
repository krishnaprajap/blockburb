# Day 4 · Suspense / countdown · "The Wishing Door"
**Hand-over:** hook test 3/3 · quality 93 · uniqueness 88 · 2-sec 8/8 (planned; the stills prove it) · 215 words · est. 56.3 s (6.0 syl/s, the slow estimate)
**Angle:** A wish that costs you forever, a dad who won't say what he's wishing for, and a countdown to noon. The handles were the people all along.
**Why this genre:** #6 in the pull: Zuppo Pain Rolls Downhill 9.8x (thin data: 1 of 2). Suspense = a deadline the viewer watches run out: here, noon.

## 2-second package
- **Frame 0:** Daylight snow, the town square. A tall gold door standing on its own, light pouring out of the open crack; Dad one step from it; Hex behind him, both fists on Dad's belt, eyes wide. Camera pushes in over the crowd's heads.
- **Motion:** the camera moves from frame 0; by 1.5 s the door swings wider and the light floods Dad's face.
- **Sound at 0.0 s:** a deep bell strike (noon) + the door's creak.
- **Hook text (frame 0):** "DAD GOES IN AT NOON"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`, `star prop:door 0`
- **Sound off:** a glowing door, a dad stepping into it, a kid pulling him back + "DAD GOES IN AT NOON".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, nobody comes back from the wishing door.
At noon today, my dad's going through.
See that door? Gold, in the square.
It opens for one minute every New Year's, and whoever walks through gets one wish.
The baker wished for perfect bread. There's a line every morning. Nobody's seen the baker.
Everybody says it's nice in there.
The mayor stands right next to it every year. Best spot.
My name is Hex. Dad says he's wishing for me. He won't say what.
But every year, the door gets a new handle.
Last year's was a wristwatch. The year before, a wedding ring.
Last year, Mrs. Lee walked in. She never took her watch off.
At 11:59, the whole town was in the square. The door was warm, and ticking.
At noon, it opened, and Dad stepped up.
I grabbed the handle. The back of the watch said "Lee."
They don't go anywhere. They become the door.
I grabbed Dad's belt. The door pulled. I pulled.
Then the whole square grabbed me.
We fell back in the snow, and the door slammed shut.
Dad says he was going to wish for a son who cleans his room.
Next morning, the door had a new handle: the mayor's glasses. Still the best spot.

## Music
**7_weeks_3_days** (dark, driving: a countdown). The quiet intro under the setup, full from bar 16 (~29.5 s, Mrs. Lee); stops dead on "At noon, it opened"; the pull plays over wind + the door's groan; the last two lines over silence + the watch ticking.

## Tests
- **Cold viewer at 2 s:** "Nobody comes back from the wishing door" + "at noon today, my dad's going through": the rule, a parent and a deadline by ~4 s.
- **Anchor:** Will Dad go through at noon, and what is he wishing for? (a threat + deadline by ~4 s; answered at ~50 s).
- **Clues (planted early, paid at the end):** a new handle every year (a wristwatch, a wedding ring); Mrs. Lee never took her watch off; the door is warm, and ticking; nobody's seen the baker; the mayor stands right next to it ("Best spot.").
- **Twist:** Nobody goes anywhere: the wishers become the door, and the handle is the last thing they wore. Hex reads "Lee" on the watch, the whole square pulls Dad back, and the door takes the mayor instead: his glasses are the new handle. "Still the best spot."
- **Hex acts:** grabs the handle, reads the watch, grabs Dad's belt and pulls against the door.
- **Laughs:** a line every morning and no baker; "Best spot."; a son who cleans his room; "Still the best spot."
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 93:** cold open 19/20 · build 15/15 · setup 15/15 · twist 18/20 · ending 9/10 · tight 9/10 · feeling + sends 8/10
- **Uniqueness 88:** premise 33/40 · twist 26/30 · details 19/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, the Tower Grants One Wish](https://www.youtube.com/shorts/_i0cBQVsUnE)
  - [In This Town, Never Open a Red Door](https://www.youtube.com/shorts/llNb0YZ8me0)
  - [In This Town, A New Door Appears Every Day](https://www.youtube.com/shorts/ewuTWh9q2vM)
  - The difference: theirs warn you off a door or make a wish cost a memory; ours is the town's favourite tradition, and its price hangs on the door in plain sight (the handles).

## Weak spots
Uniqueness 88: door and wish horror is crowded (the handles are the new part). The mayor's end is implied (he stood in the best spot when it slammed); "Still the best spot." is there so nobody misses it. Snow, a gold door and a whole square pulling = a crowd build.

## Build notes
The square in snow (daylight, a winter grade; snow = particles + ground cover in the shot only, the locked town is never edited), a tall gold door standing alone (new prop) with a wristwatch handle, the wedding-ring handle (flashback), the glasses handle (last shot); a bakery line; the whole square pulling in a chain (physics for the fall in the snow). New: Mrs. Lee (flashback), the mayor.
