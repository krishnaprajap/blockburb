# Day 6 · Horror twist · "Dad Let Go of My Hand"
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 87 · 2-sec 8/8 (planned; the stills prove it) · 220 words · est. 56.4 s (6.0 syl/s, the slow estimate)
**Angle:** The safest rule in town (hold a hand and they can't see you) and the one time Dad let go. The monsters were reaching for something else all along.
**Why this genre:** #4 in the pull: ItsBeans The Good Boy 10x, The Parasite 4.2x; the bank's #1 hit (19M) is a horror twist.

## 2-second package
- **Frame 0:** Daylight street. Hex in the town's hand-holding chain, holding Mom's hand, looking back over his shoulder, eyes wide; behind him in a crowd of grey zombies with their arms out, Dad, one arm reaching toward Hex. Camera dollies sideways with the chain.
- **Motion:** the camera moves from frame 0; by 1.5 s every zombie arm swings toward the chain as it passes.
- **Sound at 0.0 s:** a zombie groan + shuffling feet.
- **Hook text (frame 0):** "DAD LET GO OF MY HAND"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`
- **Sound off:** a chain of people holding hands walking past zombies, one zombie reaching for the kid + "DAD LET GO OF MY HAND".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, zombies can't see anyone holding hands.
On Monday, Dad let go of mine.
See that line? That's the whole town going to the store.
Nobody here goes out without a hand to hold.
The mayor hasn't let go of his wife since June. She'd like him to.
Twins have never had it so easy.
And the zombies walk the way they always have. Arms out, reaching.
My name is Hex. On Monday, my backpack slipped, Dad let go to catch it, and they got him.
They don't bite. They grab you, and you're one of them.
Every night since, Dad stands outside my window with them. Arm out. Toward me.
On Thursday, I made a chain. Mom, Grandma, me.
We walked right into them. Two hundred zombies, and not one could see us.
Dad was in the middle.
I let go of Mom.
Two hundred heads turned to me.
I grabbed Dad's hand.
He blinked. "Hex, why are we holding hands in the street?"
They weren't reaching to grab us. They were reaching for a hand.
Every zombie in town was just somebody who let go.
By dinner, the whole town walked out, one free hand each. By dark, there were none left.
The mayor still hasn't let go of his wife. She'd still like him to.

## Music
**fallen_down** (a sad, tender lullaby). The quiet melody under the rules; the full strings from bar 16 (~26 s, "Every night since"); stops dead on "I let go of Mom."; the 200 heads turn over silence; back in on "They weren't reaching to grab us."

## Tests
- **Cold viewer at 2 s:** "Zombies can't see anyone holding hands. On Monday, Dad let go of mine.": the rule and the parent lost by ~3.5 s.
- **Anchor:** Can Hex get Dad back? (a threat by ~4 s; answered at ~47 s).
- **Clues (planted early, paid at the end):** the zombies walk with their arms out, reaching; "they grab you"; every night Dad stands at Hex's window, arm out, toward him.
- **Twist:** They were never reaching to grab: they were reaching for a hand. Every zombie in town was just somebody who let go, and a hand brings them back. The town walks out, one free hand each, and by dark there are none left.
- **Hex acts:** builds the chain (Mom, Grandma, me), walks into 200 zombies, lets go of Mom on purpose and grabs Dad's hand.
- **Laughs:** the mayor hasn't let go of his wife since June (she'd like him to); twins have never had it so easy; "Hex, why are we holding hands in the street?"
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 20/20 · build 15/15 · setup 14/15 · twist 19/20 · ending 9/10 · tight 9/10 · feeling + sends 10/10
- **Uniqueness 87:** premise 35/40 · twist 26/30 · details 19/20 · ours 7/10
- **3 closest (search, 11 Dec 2026):**
  - [Never let go of its hand](https://www.youtube.com/shorts/t3wq-85HbPg)
  - [Never Hold Hands In This Town](https://www.youtube.com/watch?v=HGTLKPjeHfU)
  - [In This Town, You Have To Act Like A ZOMBIE To Survive](https://www.youtube.com/shorts/Rktd0C36uco)
  - The difference: theirs make holding (or letting go of) a hand the danger; ours makes it the cure, and the zombies the people who let go.

## Weak spots
Uniqueness 87: zombie rules are crowded and a "never let go of the hand" rule exists. The twist is the same kind as day 9 (a misunderstood monster): if both win, it may be the twist kind, not the genre. 200 zombies = a crowd build; keep them kid-friendly (grey, slow, no gore).

## Build notes
Daylight streets + one night shot (Dad at Hex's window); a long hand-holding line to the store; 200 zombies (instanced: the same models grey-graded with a slow arms-out walk); the backpack slip (physics); the mayor and his wife stuck at the hand; twins. Grandma = Nana.
