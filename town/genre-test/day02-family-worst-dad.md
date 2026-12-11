# Day 2 · Family (a parent at the heart) · "The Worst Dad Loses 'Dad'"
**Hand-over:** hook test 3/3 · quality 91 · uniqueness 85 · 2-sec 8/8 (planned; the stills prove it) · 219 words · est. 56.2 s (6.0 syl/s, the slow estimate)
**Angle:** A town game with the worst prize a dad can lose: the word "Dad". Hex has called his own dad Gary for three years. The win comes from something every kid has done: faking sleep in the car to be carried to bed.
**Why this genre:** #5 in the pull: Plotlight 13-15x, ItsBeans Our Sweet Mom 15x. Our own two best videos are this genre (8.3K, 3.6K). Day 2 = the baseline. 300 dads on one field is also the picture of our best video ever (EU v1.03 It Rained 300 Dads, 8.3K).

## 2-second package
- **Frame 0:** Daylight, the Dad Games field. Gary (Dad) in a sweatband holding an upside-down crib over his head, eyes wide, mid-run; Hex in front of him with a "GO GARY!" sign, mouth open, cheering; behind them a field of dads and rows of lawn chairs full of the town (soft, blurred). Camera dollies back fast.
- **Motion:** the camera moves from frame 0; by 1.5 s a whistle blows and a wall of dads runs past behind them.
- **Sound at 0.0 s:** a referee's whistle + the crowd's roar.
- **Hook text (frame 0):** "WORST DAD LOSES 'DAD'"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`
- **Sound off:** a kid cheering his own dad by his first name on a field full of dads + "WORST DAD LOSES 'DAD'".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, the worst dad can't be called "Dad."
Mine has lost three years in a row, so I call him Gary.
See that field? Three hundred dads, four events, and the whole town in lawn chairs.
The grill, the crib, Mom's keys, and the carry.
Nobody has beaten Mr. Okafor in nine years. His kids call him "Sir."
Last year, Gary built the crib upside down. It's a boat now.
My name is Hex. Every Sunday since I was four, I fall asleep in the car, and Gary carries me to bed.
He's never woken me up once, and I wake up if a fly lands next door.
This year, I trained him for two weeks: grill drills, key hunts in the dark.
He burned the burgers. The crib held. Mom's keys were in her hand.
Then the carry: car to bed, kid asleep. If your kid wakes up, you lose everything.
Every kid in town woke up on the stairs. Mr. Okafor's daughter woke up in the driveway.
Then it was us.
I've never been asleep in that car. Not once in seven years. I just like being carried.
Gary carried me up nineteen stairs, and I didn't even breathe loud.
First place. He's Dad again.
Mr. Okafor came last. His kids call him Steve now.

## Music
**numbers** (warm, everyday, light comedy: a sports day). Drops out on "Then it was us."; the twist lines play over the car door + the stairs creaking; back in on the downbeat after "First place."

## Tests
- **Cold viewer at 2 s:** "The worst dad can't be called 'Dad'" + "so I call him Gary": the rule, the price and the stake by ~4 s.
- **Anchor:** Can Hex win his dad his name back? (a promise by ~4 s; answered at ~51 s).
- **Clues (planted early, paid at the end):** "every Sunday since I was four, I fall asleep in the car"; "he's never woken me up once"; "I wake up if a fly lands next door" (it plays as a danger: the light sleeper will wake). Hex trains every event except the carry.
- **Twist:** Hex has never been asleep in that car: seven years of fake sleep ("I just like being carried") make him the only kid in town who can't wake up. Gary takes first place, and the nine-year champion comes last: his kids call him Steve now.
- **Hex acts:** trains Gary for two weeks (grill drills, key hunts in the dark), then wins the carry himself, nineteen stairs without breathing loud.
- **Laughs:** "Sir"; the crib is a boat now; Mom's keys were in her hand; "Steve".
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 91:** cold open 19/20 · build 14/15 · setup 14/15 · twist 16/20 · ending 9/10 · tight 9/10 · feeling + sends 10/10
- **Uniqueness 85:** premise 37/40 · twist 21/30 · details 18/20 · ours 9/10
- **3 closest (search, 11 Dec 2026):**
  - [Everyone HAS to Race... So I Cheated](https://www.youtube.com/shorts/woN-WUCJLec)
  - [the Worst Act Gets Eaten](https://www.youtube.com/shorts/3wAXU4UMRiY)
  - [You Have to Fight Her Dad to Date Her](https://www.youtube.com/shorts/nFbEVeQCdUA)
  - The difference: theirs are contests with a silly or deadly price; ours takes away the word "Dad", and the win is a habit every kid has had.

## Weak spots
Uniqueness 85: faking sleep to be carried is a known childhood memory (that is also why it sends), and sharp viewers can guess it from the fly line. The twist is personal (Hex's habit), not a world secret. 300 dads + a town in lawn chairs = a crowd build: make it with day 1.

## Build notes
Daylight sports field (new place on empty land), lawn chairs + crowd rows (instanced, blurred), a grill with burnt burgers, an upside-down crib floating as a boat (flashback), Mom's key bowl, the carry (the car, the porch, nineteen stairs, Hex's bed), a scoreboard. Dad = the TOWN dad in a sweatband. New: Mr. Okafor (also in day 8) + his kids.
