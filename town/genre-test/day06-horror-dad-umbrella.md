# Day 6 · Horror twist · "Dad Gave Me His Umbrella"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 95 · 2-sec 8/8 (planned; the stills prove it) · 211 words · est. 56.9 s (6.0 syl/s, the slow estimate)
**Angle:** Every kid's belief that hiding under something keeps the monster away, made into the town's one rule. Dad gave his umbrella to Hex. Then the umbrella turns out to hide the monsters too.
**Why this genre:** #4 in the pull: ItsBeans The Good Boy 10x, The Parasite 4.2x; the bank's #1 hit (19M) is a horror twist.

## 2-second package
- **Frame 0:** Daylight street under a cloudless sky, full of open umbrellas. Hex walking at the camera under his, the umbrella tipped back so his face is clear, eyes wide, glancing sideways; around and behind him a crowd of grey zombies walking with one palm up, and Dad among them, no umbrella, hand out toward Hex. Camera dollies back ahead of Hex, drifting sideways.
- **Motion:** the camera moves from frame 0; by 1.5 s every zombie's palm turns toward Hex as he passes.
- **Sound at 0.0 s:** an umbrella snapping open + a zombie groan.
- **Hook text (frame 0):** "DAD GAVE ME HIS UMBRELLA"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`
- **Sound off:** a sunny street of umbrellas, zombies with their palms up, a dad among them reaching for his kid + "DAD GAVE ME HIS UMBRELLA".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, an umbrella hides you from zombies.
On Monday, Dad gave me his.
See that street? Three hundred umbrellas, and not a cloud in the sky.
Nobody here goes out without one. Not even to get the mail.
The mayor hasn't closed his since June. It's indoors.
Brides carry two.
And every zombie in town walks with one hand out, palm up, like it's checking for rain.
My name is Hex. On Monday, the wind took my umbrella. Dad gave me his and ran for the bus stop. He didn't make it.
They don't bite. They grab you, and you're one of them.
Every night since, Dad stands outside my window with them. Hand out. Palm up.
On Thursday, I took two umbrellas.
I walked right into them. Two hundred zombies, and not one could see me.
Dad was in the middle.
I opened the second umbrella over him.
He blinked. "Hex? Why are we standing in the street?"
Then the wind tipped it. For one second, his eyes went grey.
I pulled it back. He blinked again.
An umbrella doesn't cure them. It hides them.
Dad hasn't stepped out from under it since. He showers with it.
And the mayor still hasn't closed his. Now I know why.

## Music
**fallen_down** (a sad, tender lullaby). The quiet melody under the rules; the full strings from bar 16 (~26 s, "Every night since"); stops dead on "Then the wind tipped it."; back in on "An umbrella doesn't cure them."

## Tests
- **Cold viewer at 2 s:** "An umbrella hides you from zombies" + "On Monday, Dad gave me his.": the rule and the parent lost by ~3.5 s.
- **Anchor:** Can Hex get Dad back? (a threat by ~4 s; answered at ~46 s).
- **Clues (planted early, paid at the end):** every zombie walks with one hand out, palm up, like it's checking for rain; every night Dad stands at Hex's window, hand out, palm up; the mayor hasn't closed his umbrella since June, indoors.
- **Twist:** An umbrella doesn't cure them. It hides them: under one, a zombie looks and talks like the person it was. Dad stays under his for good (he showers with it), and the mayor's indoor umbrella means what you now think it means.
- **Hex acts:** takes two umbrellas, walks alone into two hundred zombies, opens the second one over Dad, and pulls it back when the wind tips it.
- **Laughs:** three hundred umbrellas and not a cloud; brides carry two; "Hex? Why are we standing in the street?"; he showers with it.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 97:** cold open 20/20 · build 15/15 · setup 15/15 · twist 18/20 · ending 10/10 · tight 9/10 · feeling + sends 10/10
- **Uniqueness 95:** premise 37/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [Monsters Can't See Under Blankets (a title on an "In This Town" channel)](https://www.youtube.com/channel/UCWclc4SxcEYpwlYdk5Orc-Q)
  - [In This Town, You Have To Act Like A ZOMBIE To Survive](https://www.youtube.com/shorts/Rktd0C36uco)
  - [In this town... zombies are real](https://www.youtube.com/shorts/vL5tU2tCJHo)
  - The difference: theirs hide you from the monsters; ours hides the monsters too, under the town's own safety rule.

## Weak spots
Fixed from v2: the hand-holding rule already existed ("never let go of someone's hand"), so the rule is now an umbrella, and the twist is no longer day 9's kind (a misunderstood monster) but a new one (the safety hides the monster). Still open: hiding-under-something rules exist ("Monsters Can't See Under Blankets"); the zombie crowd is a big build; keep them kid-friendly (grey, slow, palm up, no gore).

## Build notes
Sunny street with three hundred open umbrellas (instanced on people), zombies = the same models grey-graded with a palm-up walk, one night shot (Dad at Hex's window), the wind tipping the umbrella (physics), Dad showering under an umbrella (gag), the mayor indoors under an open umbrella.
