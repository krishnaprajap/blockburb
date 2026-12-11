# Day 5 · Romance / crush · "My Parents Won't Stop Dancing"
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 90 · 2-sec 8/8 (planned; the stills prove it) · 220 words · est. 55.5 s (6.0 syl/s, the slow estimate)
**Angle:** The most embarrassing crush detector there is: your parents.
**Why this genre:** #7 in the pull: VoidCast My CRUSH Sees Everything I Write 141x, the biggest jump in the pull (one channel only).

## 2-second package
- **Frame 0:** Daylight front lawn. Dad mid-worm on the grass, Mom spinning beside him; Hex in front with his hands on his face, eyes wide; a neighbor filming. Camera dollies.
- **Motion:** the camera moves from frame 0; by 1.5 s Dad flips; Mom joins in.
- **Sound at 0.0 s:** an in-world boombox beat drop.
- **Hook text (frame 0):** "MY PARENTS WON'T STOP DANCING"
- **Stars (checks.txt):** `star dad 0`, `star mom 0`, `star hex 0`
- **Sound off:** parents dancing on the lawn + a mortified kid + the hook text.

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, your parents dance when you have a crush.
Mine started on Monday at 3:15, and I don't have a crush.
See the couple at the bank? Their son's in fifth grade. Everybody knows who.
Jake, the mayor's son: his parents have danced every day since kindergarten.
Mila's parents have danced since second grade. Everybody says it's Jake.
My name is Hex, and my parents had never danced. Not once. Dad called me a late bloomer.
On Monday at 3:15, Mila sat next to me in math and borrowed my eraser.
At 3:15, Dad started doing the worm on our lawn, yelling, "Who is she?" Mom joined at 3:16.
On Tuesday, Dad danced through the dentist. On Wednesday, Mom did the splits at the bank.
The whole school thought I finally had a crush.
Fine. I've liked Mila since second grade.
Then I did the math.
Her parents started dancing in second grade. Mine started the day she sat next to me.
Parents don't dance when you like someone. They dance when someone likes you.
Her parents had danced for me for five years.
At Friday's school dance, our parents met in the middle and did the worm together.
Mila and I just waved.
Jake's parents are still dancing. He thinks he likes everyone.

## Music
**numbers** (light comedy).

## Tests
- **Cold viewer at 2 s:** "Parents dance when you have a crush. His won't stop."
- **Anchor:** He says he has no crush, so why are they dancing? (by ~5 s)
- **Clues (planted early, paid at the end):** Mila's parents have danced since second grade; his never danced ("late bloomer"); Mila borrowed his eraser at 3:15.
- **Twist:** parents dance when someone likes YOU. Mila's parents danced for Hex for five years; his started when she started liking him.
- **Hex acts:** works it out ("I did the math") and owns the crush.
- **Laughs:** the bank couple; Jake; "Who is she?"; the dentist; the splits; "Fine."; Jake thinks he likes everyone.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 19/20 · build 14/15 · setup 15/15 · twist 19/20 · ending 10/10 · tight 10/10 · feeling + sends 9/10
- **Uniqueness 90:** premise 36/40 · twist 25/30 · details 19/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, You GLOW When Your Crush Is Near](https://www.youtube.com/watch?v=-vRhcdiAhoE)
  - [In this town, you fall asleep every time your crush smiles at you](https://www.youtube.com/shorts/_OYzPBLqJfA)
  - [In This Town, Saying Your Name Makes You Dance](https://www.youtube.com/shorts/8OIkC_V_TyY)
  - The difference: the parents are the detector, and it points the other way.

## Weak spots
Uniqueness 90: crush rules are the most crowded corner of the niche, and a "it's who likes YOU" flip may exist somewhere (not found).

## Build notes
Front lawn, the bank, the dentist, the school gym dance; dance moves (the worm, the splits, a tango): check the motion pack; Mila + Jake (new TOWN kids).
