# Day 6 · Horror twist · "Dad Counted a Wolf"
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 94 · 2-sec 8/8 (planned; the stills prove it) · 211 words · est. 55.6 s (6.0 syl/s, the slow estimate)
**Angle:** "Counting sheep" and "a wolf in sheep's clothing", both made literal, then flipped.
**Why this genre:** #4 in the pull: ItsBeans The Good Boy 10x, The Parasite 4.2x; the bank's #1 hit (19M) is a horror twist.

## 2-second package
- **Frame 0:** Night bedroom, moonlight. Dad sitting up in bed, eyes wide, sheep packed wall to wall; one wolf among them with yellow eyes on the lens; Hex in the doorway. Slow push.
- **Motion:** the camera moves from frame 0; by 1.5 s more sheep pop in around the bed.
- **Sound at 0.0 s:** a "baa" with a low growl under it.
- **Hook text (frame 0):** "ONE OF THEM IS A WOLF"
- **Stars (checks.txt):** `star dad 0`, `star hex 0`, `star prop:wolf 0`
- **Sound off:** a dad in a bedroom full of sheep, one wolf + "ONE OF THEM IS A WOLF".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, every sheep you count shows up.
Last night, Dad counted four thousand, and one of them was a wolf.
See our yard? That's all four thousand.
Nobody here counts anything after dark.
Mrs. Kim counted stars once. We don't talk about Mrs. Kim.
And everybody knows a counted wolf comes back for whoever counted it.
Grandma says counting backwards sends anything home, but nobody's that patient.
My name is Hex. This morning, Dad ate his bacon raw.
At lunch, his ears were bigger.
At dinner, so were his teeth.
And one sheep followed me everywhere, saying "baa" like it really meant it.
Mom said Dad was just tired. Dad growled.
So at bedtime, I said, "Dad, what big teeth you have."
He said, "All the better to..." and stopped.
So I sat on the stairs and counted backwards from four thousand.
It took six hours. Sheep popped home all over the house, one by one.
At three hundred and twelve, Dad's pajamas fell flat on the bed. Empty.
At one, every sheep was gone, except the one that followed me.
It took off its wool. It was Dad.
The wolf was in Dad's clothing. Dad was in sheep's clothing.
Mom says she noticed. The wolf did the dishes.

## Music
**fallen_down** (the lullaby: bedtime + eerie). Out on "and stopped"; back in for the counting.

## Tests
- **Cold viewer at 2 s:** "Every sheep you count shows up here. Dad counted a wolf."
- **Anchor:** Where is the wolf, and who is it coming for? (by ~4.5 s)
- **Clues (planted early, paid at the end):** Dad eats his bacon raw; his ears, then his teeth, get bigger; one sheep follows Hex everywhere saying "baa" like it means it; counting backwards sends anything home.
- **Twist:** the wolf took Dad's place (in Dad's pajamas) and Dad was the sheep following Hex. He's found because he's the only "sheep" that doesn't pop.
- **Hex acts:** confronts "Dad", then counts backwards from 4,000 for six hours.
- **Laughs:** Mrs. Kim counted stars; "Dad growled."; the pajamas fall flat; "The wolf did the dishes."
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 19/20 · build 15/15 · setup 15/15 · twist 19/20 · ending 9/10 · tight 10/10 · feeling + sends 9/10
- **Uniqueness 94:** premise 40/40 · twist 25/30 · details 19/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [My Alert Said My Mom Is Not My Mom](https://www.youtube.com/shorts/Jrcov06OyC4)
  - [In This Town, Nobody Is Allowed to Sleep!](https://www.youtube.com/shorts/6nOE7ix9ZLE)
  - [In This Town, Everyone Sleepwalks At 3 AM](https://www.youtube.com/shorts/Ga-Yo2dkpAQ)
  - The difference: nobody makes counting sheep literal, and the impostor is caught by counting.

## Weak spots
Uniqueness 94: the impostor parent is a known horror move (the counting reveal is ours). Horror-comedy, not pure horror. "What big teeth you have" is the folk tale (public domain), used as a trope.

## Build notes
Bedroom + yard full of sheep (new instanced prop), a wolf in Dad's pajamas (new), the sheep that follows Hex (keep it in many shots: the rewatch clue), pop puffs, empty pajamas falling flat. Day for breakfast/lunch/dinner, night for the bedtime climax.
