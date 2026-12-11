# Day 3 · Romance / crush · "If She Finds Out, I Vanish"
**Hand-over:** hook test 3/3 · quality 92 · uniqueness 87 · 2-sec 8/8 (planned; the stills prove it) · 216 words · est. 58.2 s (6.0 syl/s, the slow estimate)
**Angle:** The worst thing a kid can lose: the notebook with her name in it 400 times. The rule the whole town lives by turns out to have a second half.
**Why this genre:** #7 in the pull: VoidCast My CRUSH Sees Everything I Write 141x, the biggest jump in the pull (one channel only). Ours rides the same fear (she reads what I wrote) with a new rule and a twist on the rule itself.

## 2-second package
- **Frame 0:** Daylight, the park bench. Jake on one knee with a bouquet, half gone in a burst of blocks; Lily in front of him, eyebrows up ("surprised", a clue); Hex in the foreground, eyes wide, frozen. Camera pushes in past Hex.
- **Motion:** the camera moves from frame 0; by 1.5 s the last blocks of Jake blink out and the bouquet drops onto the bench.
- **Sound at 0.0 s:** a soft pop + the bouquet hitting the bench.
- **Hook text (frame 0):** "SHE FINDS OUT, I VANISH"
- **Stars (checks.txt):** `star hex 0`, `star lily 0`
- **Sound off:** a boy vanishing mid-confession + "SHE FINDS OUT, I VANISH" + Hex's face.

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, when your crush finds out, you vanish.
On Monday, my notebook went missing. Her name's in it four hundred times.
See that bench? That's where Jake told Lily. Now it's just his flowers.
Nobody here says "I like you." Not even in emojis.
Valentine's Day is just a Tuesday.
Only Mom ever did it on purpose: a letter to Dad, in 1998.
Nobody's done it since. Dad still keeps the letter in his wallet.
My name is Hex. The notebook says "Hex plus Mila." Mila sits right behind me.
Suspect one: Jake's little brother. Everybody knows he sells secrets for candy.
Suspect two: Mila's best friend. She reads everything.
I paid him forty gummy worms. He didn't have it.
At 3:14, I turned around to tell her myself, like Mom did.
Mila was holding my notebook. "I read it," she said.
I counted to ten, waiting to vanish. I was still there.
Then I did the math.
Mom told Dad, and she's still here. Jake told Lily, and Lily said she was "surprised."
You don't vanish when they find out. You vanish when they find out and don't like you back.
I didn't vanish.
Then I saw the back cover: "Mila plus Hex." Four hundred and one times.
She didn't vanish either.

## Music
**comfort_chain** (soft, warm lo-fi; silent until 2.17 s, so the pop carries frame 0). Cuts out on "'I read it,' she said."; the count to ten plays over a clock tick; back in on "I didn't vanish."

## Tests
- **Cold viewer at 2 s:** "When your crush finds out, you vanish" + "her name's in it four hundred times": the rule, the danger and the stake by ~5 s.
- **Anchor:** Who has the notebook, and will Hex vanish? (by ~5 s; answered at ~41 s).
- **Clues (planted early, paid at the end):** Mom told Dad in a letter in 1998 and is still here; Dad still keeps the letter in his wallet; Lily said she was "surprised"; the notebook went missing on Monday and Hex is still here.
- **Twist:** The rule has a second half: you vanish only when they find out and don't like you back. The whole town stopped confessing for nothing. Then the back cover: "Mila plus Hex", 401 times. She beat him by one.
- **Hex acts:** questions two suspects, pays forty gummy worms, then turns around at 3:14 to tell her himself, like Mom did.
- **Laughs:** not even in emojis; Valentine's Day is just a Tuesday; the little brother sells secrets for candy; "surprised"; 401.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 92:** cold open 19/20 · build 14/15 · setup 14/15 · twist 18/20 · ending 9/10 · tight 8/10 · feeling + sends 10/10
- **Uniqueness 87:** premise 32/40 · twist 26/30 · details 19/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, Your Crush Can Freeze You](https://www.youtube.com/shorts/jggSko4l39E)
  - My CRUSH Sees Everything I Write (VoidCast, 8.0M, the genre's top hit in the pull)
  - [In This Town, If You Close Your Eyes... You DISAPPEAR](https://www.youtube.com/shorts/kaplZESHOoU)
  - The difference: theirs punish a feeling or let the crush read your mind; ours punishes only a confession nobody returns, and Mom's 1998 letter was the proof all along.

## Weak spots
Uniqueness 87: crush rules are a crowded corner, and two notebooks full of each other's names is a known rom-com beat (the hidden half of the rule is the new part). The longest read of the five (est. 58.2 s at the slow rate): Adam must stay at speed 1.15. Low spectacle: a school, a bench, a notebook.

## Build notes
Daylight school + the park bench (Jake's bouquet left on it), a notebook with readable text ("HEX + MILA" in rows; the back cover "MILA + HEX"), Jake's little brother with a candy stash, a classroom clock at 3:14, Mom's 1998 letter in Dad's wallet (insert shot). New: Mila, Jake, Lily, Jake's little brother.
