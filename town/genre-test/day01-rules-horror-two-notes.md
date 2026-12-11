# Day 1 · Rules horror · "Two Notes From Mom"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 92 · uniqueness 90 · 2-sec 8/8 (planned; the stills prove it) · 220 words · est. 56.8 s (6.0 syl/s, the slow estimate)
**Angle:** It can't open doors, so it forges Mom's notes. Two notes, one fake, a countdown to the knock: the viewer plays along.
**Why this genre:** #1 in the pull: KukuEDITZ job-rules videos 35-79x their channel, Revan "X Is DEADLY" 6x.

## 2-second package
- **Frame 0:** Night, front hall. Close on the bottom of a door with nine locks: two folded notes side by side, Hex crouched over them, flashlight under his face, eyes wide. Camera pushes in.
- **Motion:** the camera moves from frame 0; by 1.5 s the second note slides in next to the first.
- **Sound at 0.0 s:** paper scraping under the door + one knock.
- **Hook text (frame 0):** "ONE NOTE IS FROM IT"
- **Stars (checks.txt):** `star hex 0`, `star prop:note 0`
- **Sound off:** two notes + "ONE NOTE IS FROM IT" + a scared kid at a locked door.

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, it can't open doors, so it leaves notes.
Tonight, Mom and Dad went out, and two notes slid under our door, both from Mom.
See that door? Nine locks.
Every door in town has nine. Nobody opens one after dark.
Mr. Doyle hasn't opened his since 2019. He leaves through the chimney.
And everybody knows it knocks in the voice of whoever you're waiting for.
Mom writes my name with two X's, for kisses. Every lunch bag since I was three.
Both notes said, "Lock all nine locks."
One said, "Home at midnight, three knocks, don't answer the phone."
The other said, "Home at ten, two knocks, answer the phone."
Same handwriting. Same hearts over the i's.
The midnight one sounded more like Mom. Mom's careful.
At nine, the phone rang twelve times. I didn't touch it.
At ten, two knocks, and Mom's voice: "Hex, it's freezing, open up!"
It always sounds like Mom.
Hand on lock nine, I checked the notes.
The midnight one said "Hex" with one X. The ten o'clock one had two.
I opened the door. Mom and Dad, blue from the cold.
Mom squeezed me so hard my ears popped. The twelve calls were hers.
At midnight, three knocks.
Then a third note slid under.
"Hexx, open up. Love, Mom."
Two X's.

## Music
**7_weeks_3_days** (suspense build). Stops dead on "At ten, two knocks" and on "At midnight, three knocks"; the last two lines play over silence + the paper scrape.

## Tests
- **Cold viewer at 2 s:** "Something here can't open doors, so it leaves notes." The hook text adds: one note is fake.
- **Anchor:** Which note is Mom's? (by ~4.5 s; answered at ~44 s, then the sting).
- **Clues (planted early, paid at the end):** two X's on every lunch bag ("HEXX" on the bag, on screen at ~17 s); it knocks in the voice you're waiting for; twelve unanswered calls; "three knocks at midnight".
- **Twist:** the careful note was the fake one; Mom was the one ringing. The sting: at midnight it slides a third note with two X's. It learned.
- **Hex acts:** won't touch the phone, studies the notes, opens the door on his own read.
- **Laughs:** Mr. Doyle leaves through the chimney; "Mom's careful."; squeezed till his ears popped.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 92:** cold open 18/20 · build 14/15 · setup 15/15 · twist 16/20 · ending 10/10 · tight 10/10 · feeling + sends 9/10
- **Uniqueness 90:** premise 37/40 · twist 24/30 · details 19/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, A Monster Knocks On One Door Every Year](https://www.youtube.com/shorts/AozBX6kG28Y)
  - [In This Town, You NEVER Open the Door After Dark](https://www.youtube.com/shorts/UpBCj3i2b4s)
  - [In This Town, It Calls Your Name In Mom's Voice](https://www.youtube.com/shorts/KcBOID0AkjU)
  - The difference: they knock or call; ours can't open doors, so it forges Mom's notes and the kid has to spot the fake.

## Weak spots
Uniqueness 90: door and voice-mimic rules are a crowded corner, and "the monster learned the secret sign" is a known horror sting (the two-X clue is new). The twist solves a puzzle more than it reframes the world.

## Build notes
Night (the story goes dark). Front hall + a nine-lock door (new prop); three notes with big readable text (HEX vs HEXX, hearts over the i's); a lunch bag on the fridge; a ringing phone; Mom + Dad blue from the cold; Mr. Doyle climbing out of a chimney (gag shot). "Love, Mom" is note text, not narration feeling.
