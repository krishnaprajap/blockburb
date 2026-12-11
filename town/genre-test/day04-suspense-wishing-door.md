# Day 4 · Suspense / countdown · "The Wishing Door"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 95 · 2-sec 8/8 (planned; the stills prove it) · 214 words · est. 56.2 s (6.0 syl/s, the slow estimate)
**Angle:** A door that only opens for dads, one wish a year, and nobody has ever come back. Dad goes in at noon and won't say what he's wishing for. The handles were the dads all along.
**Why this genre:** #6 in the pull: Zuppo Pain Rolls Downhill 9.8x (thin data: 1 of 2). Suspense = a deadline the viewer watches run out: here, noon.

## 2-second package
- **Frame 0:** Daylight, the town square. Seen from the door's side, looking out: a tall gold door standing on its own, light pouring out of the open crack onto Dad's face, one step from it, smiling at the light; Hex beside him, leaning back, both fists on Dad's belt, eyes wide on the door; behind them the whole town in the square (soft). Camera pushes in slowly; the door's glow is the one light.
- **Motion:** the camera moves from frame 0; by 1.5 s the door swings wider and the light floods Dad's face.
- **Sound at 0.0 s:** a deep bell strike (noon) + the door's creak.
- **Hook text (frame 0):** "DAD GOES IN AT NOON"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`, `star prop:door 0`
- **Sound off:** a glowing door, a dad stepping into it, a kid pulling him back + "DAD GOES IN AT NOON".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, no dad comes back from the wishing door.
At noon today, mine's going through.
See that door? Gold, in the square. It opens one minute a year, for one dad and one wish.
The baker wished for perfect bread. There's a line every morning. Nobody's seen the baker.
Everybody says it's nice in there.
The mayor stands right next to it every year. Best spot.
My name is Hex. Dad says he's wishing for me. He won't say what.
But every year, the door gets a new handle.
Last year's was a wristwatch. The year before, a wedding ring.
Last year, Mr. Lee walked in. He never took his watch off.
At 11:59, the whole town was in the square. The door was warm, and ticking.
At noon, it opened, and Dad stepped up.
I grabbed the handle. The back of the watch said "Lee."
They don't go anywhere. They become the door.
I grabbed Dad's belt. The door pulled. I pulled.
Then the whole square grabbed me.
We fell back on the stones. The mayor didn't.
The door slammed shut.
Dad says he was going to wish for a son who cleans his room.
Next morning, the door had a new handle: the mayor's glasses. Still the best spot.

## Music
**7_weeks_3_days** (dark, driving: a countdown). The quiet intro under the setup, full from bar 16 (~29.5 s); stops dead on "At noon, it opened"; the pull plays over wind + the door's groan; the last two lines over silence + the watch ticking.

## Tests
- **Cold viewer at 2 s:** "No dad comes back from the wishing door" + "At noon today, mine's going through.": the rule, a parent and a deadline by ~4 s.
- **Anchor:** Will Dad go through at noon, and what is he wishing for? (a threat + deadline by ~4 s; answered at ~52 s).
- **Clues (planted early, paid at the end):** a new handle every year (a wristwatch, a wedding ring); Mr. Lee never took his watch off; the door is warm, and ticking; nobody's seen the baker; the mayor stands right next to it ("Best spot.").
- **Twist:** Nobody goes anywhere: the dads become the door, and the handle is the last thing they wore. Hex reads "Lee" on the watch, the whole square pulls Dad back, and the door takes the mayor instead. His glasses are the new handle. "Still the best spot."
- **Hex acts:** grabs the handle, reads the watch, grabs Dad's belt and pulls against the door.
- **Laughs:** a line every morning and no baker; "Best spot."; a son who cleans his room; "Still the best spot."
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 20/20 · build 15/15 · setup 15/15 · twist 18/20 · ending 10/10 · tight 9/10 · feeling + sends 9/10
- **Uniqueness 95:** premise 37/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In this town, a monster grants wishes... but someone always pays](https://www.youtube.com/shorts/CuhAy7AZndY)
  - [In This Town, the Tower Grants One Wish](https://www.youtube.com/shorts/_i0cBQVsUnE)
  - [One Door, One Person](https://www.youtube.com/shorts/gdBvA461ksc)
  - The difference: theirs make someone else pay or cost a memory; ours only takes dads, and the price hangs on the door in plain sight (the handles).

## Weak spots
Fixed from v2: the rule is now dads-only (no video does it), and the mayor's end is said out loud ("We fell back on the stones. The mayor didn't."). No snow (day 5 needs the build time). Still open: wish stories are a crowded corner (the dads-only door and the handles are new), the handle clue is strong enough that some viewers get there a few seconds before Hex (fair play), and the whole square pulling is a crowd shot.

## Build notes
The square in daylight, a tall gold door standing alone (new prop) with a wristwatch handle, the wedding-ring handle (flashback), the glasses handle (last shot); a bakery line; the whole square pulling in a chain (physics for the fall on the stones). New: Mr. Lee (flashback), the mayor.
