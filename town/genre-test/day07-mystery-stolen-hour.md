# Day 7 · Mystery · "Someone Steals an Hour"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 95 · uniqueness 89 · 2-sec 8/8 (planned; the stills prove it) · 218 words · est. 57.0 s (6.0 syl/s, the slow estimate)
**Angle:** The clocks jump from 2 to 3 every night (like the spring clock change), and Dad gets the blame.
**Why this genre:** #10 in the pull: GreenBroRants Second Bus 3.9x; bank: Copycat 5.5M. Our Ep03 mystery got 1.7K.

## 2-second package
- **Frame 0:** Night square. The clock tower's hands snap from 2:00 to 3:00; Dad's face at the tower window (locked in); Hex below looking up, eyes wide. Camera cranes up.
- **Motion:** the camera moves from frame 0; by 1.5 s the minute hand whips a full turn in a blink.
- **Sound at 0.0 s:** a clock bell + a fast ratchet.
- **Hook text (frame 0):** "SOMEONE STEALS AN HOUR"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`, `star prop:clocktower 0`
- **Sound off:** a clock jumping an hour + a dad locked in the tower + the hook text.

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, someone steals one hour every night.
And everybody thinks it's my dad.
See that clock tower? Every night at two, it jumps straight to three.
Everybody who's asleep loses the hour. Nobody alive has ever seen two a.m.
The mayor has been mayor for a hundred and sixty years. He says, "Good genes."
My name is Hex. My dad's the night watchman, so he's supposed to be awake at two.
He's never made it.
So on Monday, the whole town locked him in the clock tower until somebody confesses.
Suspects: the baker gets up at four. Too late.
Grandma knits me a sweater every night. Nobody's ever seen her knit.
On Thursday, I hid three hundred alarm clocks around town, set for 1:59.
At 1:59, they all rang, and four thousand people woke up.
At two, the clock tower didn't jump.
Grandma was knitting very fast.
And in the square was the mayor, with a giant jar, pulling the hour out of the clock like gum.
An hour from each of us, every night, for a hundred and sixty years.
That's why he never got older.
They let Dad out at 2:01.
We broke the jar. Everybody got their hours back.
The mayor's a hundred and sixty now. He looks it.

## Music
**school_rooftop** (calm, curious). Stops at 1:59 for 300 alarm clocks ringing.

## Tests
- **Cold viewer at 2 s:** "An hour vanishes here every night, and they blame his dad."
- **Anchor:** Who steals the hour? Dad stays locked up until someone confesses (by ~3.5 s).
- **Clues (planted early, paid at the end):** the mayor has been mayor for 160 years ("Good genes."); nobody alive has seen 2 a.m.; whoever's asleep loses the hour; Grandma's nightly sweater (red herring, paid off: she's just fast).
- **Twist:** the mayor pulls the hour out of the clocks every night to stay young.
- **Hex acts:** hides 300 alarm clocks set for 1:59 so the whole town is awake at two.
- **Laughs:** Dad's never made it; the baker's alibi; Grandma knitting very fast; "He looks it."
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 95:** cold open 19/20 · build 15/15 · setup 15/15 · twist 17/20 · ending 10/10 · tight 10/10 · feeling + sends 9/10
- **Uniqueness 89:** premise 37/40 · twist 23/30 · details 19/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, Every Clock Skips ONE Minute](https://www.youtube.com/shorts/J_AwU7EXStM)
  - [In This Town, Nobody Is Allowed to Sleep!](https://www.youtube.com/shorts/6nOE7ix9ZLE)
  - [In This Town, Sleeping Makes You RICH](https://www.youtube.com/shorts/-dUE7-JEE-M)
  - The difference: a whole hour every night, a suspect list, a wrongly jailed dad, and a culprit who wears the stolen time.

## Weak spots
Uniqueness 89: the mayor is the niche's usual culprit (two of our bank's hits); stealing hours to stay young is ours.

## Build notes
The clock tower (use one if the locked town has it; else a new tower on empty land), the square at night, 300 alarm clocks, a giant jar of glowing "hour" stretched like gum, the mayor (new TOWN character), Grandma = TOWN Nana.
