# Day 2 · Family (a parent at the heart) · "The Worst Dad Loses 'Dad'"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 96 · 2-sec 8/8 (planned; the stills prove it) · 213 words · est. 57.3 s (6.0 syl/s, the slow estimate)
**Angle:** A town game with the worst prize a dad can lose: the word "Dad". Hex has called his own dad Gary for three years, and one more loss makes it forever. Hex wins it back by carrying his dad up the stairs, the way his dad has always carried him.
**Why this genre:** #5 in the pull: Plotlight 13-15x, ItsBeans Our Sweet Mom 15x. Our own two best videos are this genre (8.3K, 3.6K). Day 2 = the baseline. 300 dads on one field is also the picture of our best video ever (EU v1.03 It Rained 300 Dads, 8.3K).

## 2-second package
- **Frame 0:** Daylight, the Dad Games field. Gary (Dad) running at the camera in a sweatband, an upside-down crib over his head, eyes wide; Hex beside the track, three-quarter to camera, holding up a "GO GARY!" sign, mouth open, cheering; behind them a field of dads and rows of lawn chairs full of the town (soft, blurred). Camera dollies back fast, ahead of Gary; both faces above the caption band.
- **Motion:** the camera moves from frame 0; by 1.5 s a whistle blows and a wall of dads runs past behind them.
- **Sound at 0.0 s:** a referee's whistle + the crowd's roar.
- **Hook text (frame 0):** "WORST DAD LOSES 'DAD'"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`
- **Sound off:** a kid cheering his own dad by his first name on a field full of dads + "WORST DAD LOSES 'DAD'".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, the worst dad can't be called "Dad."
Mine has lost three years running, so I call him Gary. One more, and it's forever.
See that field? Three hundred dads and the whole town in lawn chairs.
Nobody has beaten Mr. Okafor in nine years. His kids call him "Sir."
Last year, Gary built the crib upside down. It's a boat now.
My name is Hex. Gary falls asleep anywhere: the car wash, the dentist, his own birthday.
Every Sunday, he carries me up nineteen stairs to bed.
This year, I trained him for two weeks: grill drills at five, key hunts at midnight.
Every night, I did a hundred push-ups. Nobody asked why.
On game day, the crib held.
Then the carry: car to bed. If anybody wakes up, you lose everything.
Every kid in town woke up on the stairs. Okafor's daughter, in the driveway.
Then it was us.
Two weeks of midnight key hunts: Gary fell asleep at the first red light.
So I carried him.
Nineteen stairs. A hundred push-ups a night. He didn't wake up once.
The judges read the rules for an hour.
First place. Mr. Okafor came last. His kids call him Steve now.
And Dad still doesn't know how he got to bed.

## Music
**numbers** (warm, everyday, light comedy: a sports day). Drops out on "Then it was us."; the carry plays over the car door, Hex's breathing and nineteen creaking stairs; back in on the downbeat after "First place."

## Tests
- **Cold viewer at 2 s:** "The worst dad can't be called 'Dad'" + "so I call him Gary. One more, and it's forever.": the rule, the price and a deadline by ~5 s.
- **Anchor:** Can Hex win his dad his name back before it's forever? (a threat by ~5 s; answered at ~52 s).
- **Clues (planted early, paid at the end):** Gary falls asleep anywhere (the car wash, the dentist, his own birthday); every Sunday he carries Hex up nineteen stairs; the training is grill drills at five and key hunts at midnight; Hex does a hundred push-ups every night ("Nobody asked why.").
- **Twist:** The training was never for Gary. Two weeks of midnight key hunts put him to sleep at the first red light, and a year of push-ups let Hex carry his dad up nineteen stairs without waking him. The judges read the rules for an hour: first place. The last line calls him "Dad" for the first time, and the nine-year champion's kids call him Steve.
- **Hex acts:** plans for a year, wears Gary out on purpose, then carries him up nineteen stairs.
- **Laughs:** "Sir"; the crib is a boat now; asleep at his own birthday; the judges' hour; "Steve".
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 19/20 · build 14/15 · setup 15/15 · twist 19/20 · ending 10/10 · tight 9/10 · feeling + sends 10/10
- **Uniqueness 96:** premise 38/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [Everyone HAS to Race... So I Cheated](https://www.youtube.com/shorts/woN-WUCJLec)
  - [the Worst Act Gets Eaten](https://www.youtube.com/shorts/3wAXU4UMRiY)
  - [You Have to Fight Her Dad to Date Her](https://www.youtube.com/shorts/nFbEVeQCdUA)
  - The difference: theirs are contests with a silly or deadly price; ours takes away the word "Dad", and the kid wins it back by carrying his dad.

## Weak spots
Fixed from v2: the fake-sleep payoff (a known childhood meme, guessable from the fly line) is gone; the twist is now Hex's hidden plan, planted three times. Still open: 300 dads + a town in lawn chairs is a crowd (instanced rows, blurred; build it with day 1), and Hex carrying a dad twice his size needs a believable carry (a slow, wobbling fireman's carry). Keep the rule's exact words ("if anybody wakes up"): they are why the judges allow it.

## Build notes
Daylight sports field (new place on empty land), lawn chairs + crowd rows (instanced, blurred), an upside-down crib floating as a boat (flashback), the push-ups (one quick shot), a red light, the carry (the car, the porch, nineteen stairs, a bed), a judges' table with a thick rulebook, a scoreboard. Dad = the TOWN dad in a sweatband. New: Mr. Okafor (also in day 8) + his kids.
