# Day 3 · Romance / crush · "If She Finds Out, I'm a Mailbox"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 95 · 2-sec 8/8 (planned; the stills prove it) · 204 words · est. 55.5 s (6.0 syl/s, the slow estimate)
**Angle:** The worst thing a kid can lose: the notebook with her name in it 400 times. In this town, being found out turns you into a mailbox, and the street is full of them. Then the rule turns out to have a second half.
**Why this genre:** #7 in the pull: VoidCast My CRUSH Sees Everything I Write 141x, the biggest jump in the pull (one channel only). Ours rides the same fear (she reads what I wrote) with a rule nobody has used and a twist on the rule itself.

## 2-second package
- **Frame 0:** Daylight, the park bench. Side-on to the bench: Jake on one knee with a bouquet, his legs already a blue mailbox, the rest going in a burst of blocks; Lily facing him, eyebrows up ("surprised", a clue); Hex behind the bench, three-quarter to camera, eyes wide, frozen. Camera pushes in slowly (never past Hex: no face cut by the edge, no blob at the lens).
- **Motion:** the camera moves from frame 0; by 1.5 s the last blocks snap into a mailbox wearing Jake's cap and the bouquet drops on top.
- **Sound at 0.0 s:** a mailbox flap clanking shut.
- **Hook text (frame 0):** "SHE FINDS OUT, I'M A MAILBOX"
- **Stars (checks.txt):** `star hex 0`, `star lily 0`
- **Sound off:** a boy turning into a mailbox mid-confession + "SHE FINDS OUT, I'M A MAILBOX" + Hex's face.

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, when your crush finds out, you're a mailbox.
On Monday, my notebook went missing. Her name's in it four hundred times.
See that mailbox? That's Jake. He told Lily in June.
Our street has nine mailboxes and four houses.
Nobody here says "I like you." Not even in emojis.
Only Mom ever did it on purpose: a letter to Dad, in 1998.
Nobody's done it since. Dad still keeps the letter in his wallet.
My name is Hex. The notebook says "Hex plus Mila." Mila sits right behind me.
Prime suspect: Jake's little brother. Everybody knows he sells secrets for candy.
I paid him forty gummy worms. He didn't have it.
At 3:14, I turned around to tell her myself, like Mom did.
Mila was holding my notebook. "I read it on Monday," she said.
I grabbed my desk and waited. Nothing. Then it clicked.
Mom told Dad, and she's still Mom. Jake told Lily, and Lily said she was "surprised."
You don't turn into a mailbox when they find out. Only when they don't like you back.
Lily mails Jake a letter every morning now. He can't open them.
And Mila's known since Monday. I'm still not a mailbox.

## Music
**comfort_chain** (soft, warm lo-fi; silent until 2.17 s, so the clank carries frame 0). Cuts out on "'I read it on Monday,' she said."; the wait plays over a clock tick; back in on "Mom told Dad".

## Tests
- **Cold viewer at 2 s:** "When your crush finds out, you're a mailbox" + "her name's in it four hundred times": the rule, the danger and the stake by ~5 s.
- **Anchor:** Who has the notebook, and is Hex about to be a mailbox? (by ~5 s; answered at ~42 s).
- **Clues (planted early, paid at the end):** Mom told Dad in a 1998 letter and she's still Mom; Dad still keeps the letter in his wallet; Lily said she was "surprised"; the notebook went missing on Monday and Hex is still Hex.
- **Twist:** The rule has a second half: you only turn into a mailbox when they don't like you back. The whole town stopped confessing for nothing. Mila has known since Monday, and Hex is still not a mailbox: the rule answered for her.
- **Hex acts:** hunts the notebook, pays forty gummy worms, then turns around at 3:14 to tell her himself, like Mom did.
- **Laughs:** nine mailboxes and four houses; not even in emojis; the little brother sells secrets for candy; "surprised"; Lily mails Jake a letter every morning, and he can't open them.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 19/20 · build 14/15 · setup 15/15 · twist 18/20 · ending 10/10 · tight 10/10 · feeling + sends 10/10
- **Uniqueness 95:** premise 37/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, Being Mean Turns You Into a Frog!](https://www.youtube.com/shorts/c8RE65RzRs4)
  - [In this town, you fall asleep every time your crush smiles at you](https://www.youtube.com/shorts/_OYzPBLqJfA)
  - [In This Town, Your Crush Can Freeze You](https://www.youtube.com/shorts/jggSko4l39E)
  - The difference: theirs punish meanness or a feeling; ours turns a found-out crush into a mailbox, and only when it isn't returned, so Mom's 1998 letter was the proof all along.

## Weak spots
Fixed from v2: the shortest read of the five now (est. 55.5 s at the slow rate, was 58.2 s); vanishing (a crowded punishment) is now a mailbox street; the stock ending (two notebooks full of each other's names) is gone. Still open: crush rules are a crowded corner, and a sharp viewer can guess the second half of the rule from Mom's letter (the fair-play cost).

## Build notes
Daylight street lined with mailboxes (nine mailboxes, four houses; one wears Jake's cap), the park bench, a classroom with a 3:14 clock, a notebook with readable text ("HEX + MILA"), Mom's 1998 letter in Dad's wallet (insert), Lily posting a letter into Jake. The boy-to-mailbox change = one burst-of-blocks effect, reused. New: Mila, Jake, Lily, Jake's little brother.
