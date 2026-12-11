# Day 8 · Survival (a deadly game) · "Musical Chairs Is Deadly"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 95 · uniqueness 92 · 2-sec 8/8 (planned; the stills prove it) · 209 words · est. 56.8 s (6.0 syl/s, the slow estimate)
**Angle:** The party game everyone knows as a once-a-year death game. Mom has a sprained ankle.
**Why this genre:** #3 in the pull: Noobified Death World 33.2M (the biggest video in the pull), KukuEDITZ The Host's Game 34x; bank: One Must Go 2.7M.

## 2-second package
- **Frame 0:** Daylight town square. Rings of chairs, a crowd circling them; in front, Mom limping on a crutch with Hex at her side staring at the chairs, eyes wide; one pair of empty shoes on the ground. Camera tracks with them.
- **Motion:** the camera moves from frame 0; by 1.5 s the crowd starts circling.
- **Sound at 0.0 s:** the in-world game tune starting + a whistle.
- **Hook text (frame 0):** "LAST ONE STANDING VANISHES"
- **Stars (checks.txt):** `star hex 0`, `star mom 0`
- **Sound off:** a limping mom, a thousand people, too few chairs + "LAST ONE STANDING VANISHES".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, musical chairs is deadly.
Today, Mom has to play on a sprained ankle.
Once a year, the whole town plays one round, and whoever's left standing vanishes.
See those chairs? Nine hundred ninety-nine. There are a thousand of us.
Nobody who vanished came back. Their shoes are still in the square.
Mr. Okafor has practiced sitting down every day since March.
The mayor's chair is reserved. That can't be legal.
And babies never vanish. They don't play. They sit on laps.
My name is Hex. At dinner, Mom still says, "Sit on my lap." I'm eleven.
At noon, the music started, and a thousand people circled.
Grandma walked with her cane up, like a sword.
I stayed right next to Mom while she limped.
The music stopped.
Everybody dove, and the mayor sat on his reserved chair.
One empty chair was left, right in front of me.
I pushed it to Mom.
She sat down, grabbed my shirt, and pulled me onto her lap, like I was two.
Nine hundred ninety-nine chairs. A thousand people. Nobody standing.
For the first time in two hundred years, nobody vanished.
Two hundred years, and nobody had ever tried a lap.
At dinner now, when Mom asks, I say yes.

## Music
**numbers** as the in-world game tune. It really STOPS on "The music stopped." (silence + chair scrapes), then comes back soft for the last two lines.

## Tests
- **Cold viewer at 2 s:** "Musical chairs kills here." Mom's ankle by ~4 s.
- **Anchor:** Will Mom survive the round?
- **Clues (planted early, paid at the end):** babies never vanish (they sit on laps); Mom still says "Sit on my lap" at dinner; 999 chairs for 1,000 people.
- **Twist:** nobody ever needed a chair: a lap counts. Hex gives Mom the last chair; she pulls him onto her lap; for the first time in 200 years, nobody vanishes.
- **Hex acts:** stays by Mom and pushes the last chair to her (so he'd be the one left standing).
- **Laughs:** Mr. Okafor practising sitting since March; the mayor's reserved chair; Grandma's cane like a sword; "I'm eleven."
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 95:** cold open 19/20 · build 14/15 · setup 15/15 · twist 18/20 · ending 9/10 · tight 10/10 · feeling + sends 10/10
- **Uniqueness 92:** premise 38/40 · twist 26/30 · details 19/20 · ours 9/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, The Last Kid Picked DISAPPEARS](https://www.youtube.com/shorts/5AbaLhGZRsU)
  - [In This Town, Everyone Votes for Someone to Disappear](https://www.youtube.com/shorts/vG9WYeC-l-k)
  - One Must Go (our viral bank, 2.7M)
  - The difference: a game everyone has played, and the way out was in the rules all along.

## Weak spots
Uniqueness 92: One Must Go (bank) shares "one must go + a mom", and a parent's habit as the key is Ep06's toolbox (here a loophole, not a secret sacrifice). The ending is a warm callback, not a punchline.

## Build notes
The square with 999 chairs (instanced) and a big crowd (extras far from camera, feet visible), shoes on the ground, the dive with S.physics (chairs knocked over), the reserved chair, Grandma = TOWN Nana with her cane.
