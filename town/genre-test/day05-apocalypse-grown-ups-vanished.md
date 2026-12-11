# Day 5 · Apocalypse / disaster · "Every Grown-Up Vanished"
**Hand-over:** hook test 3/3 · quality 92 · uniqueness 85 · 2-sec 8/8 (planned; the stills prove it) · 215 words · est. 57.8 s (6.0 syl/s, the slow estimate)
**Angle:** The kid dream (no grown-ups, free candy, a nine-year-old driving the bus) with four clues that the grown-ups never left. Then the cat starts hunting.
**Why this genre:** #2 in the pull: Zuppo Every Man On Earth Disappeared 40x, its Part Two 12x. Our best video ever is a disaster comedy (EU v1.03 It Rained 300 Dads, 8.3K). Ours is that hit's shape (a whole group gone) told from the kids' side.

## 2-second package
- **Frame 0:** Daylight, our front door wide open. Hex holding Mom's and Dad's empty shoes up to the camera, eyes wide; behind him on the street, a city bus with a nine-year-old at the wheel and kids hanging out of every window. Camera pushes in.
- **Motion:** the camera moves from frame 0; by 1.5 s the bus swerves past behind Hex, honking.
- **Sound at 0.0 s:** a bus horn + kids cheering.
- **Hook text (frame 0):** "EVERY GROWN-UP VANISHED"
- **Stars (checks.txt):** `star hex 0`, `star prop:shoes 0`
- **Sound off:** empty grown-up shoes + a kid driving a bus + "EVERY GROWN-UP VANISHED".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, every grown-up vanished on Monday.
Mom and Dad too. Their shoes were still by the door.
See that bus? Jake drives it now. He's nine.
The candy store is free. School is optional.
The mayor's baby is the mayor now. It's going better.
Every kid in town eats ice cream for dinner, and nobody goes to bed before two.
My name is Hex, and I still set three plates every night.
Every morning, the two extra plates had crumbs on them.
Our cat stopped eating her food and started hunting in the living room.
And my old dollhouse had its lights on at night. I never turn them on.
On Thursday, I heard Mom's voice, very small, from under the couch.
The cat heard it too.
I dove. The cat jumped. I caught her in the air.
Under the couch, holding a crumb like a pillow, was Dad. Four centimeters tall.
Mom was right behind him, holding a toothpick like a sword.
Nobody vanished. Every grown-up in town shrank.
They'd been living in our dollhouses all week.
The whole town went looking. We found the mayor in a teacup.
Grandma was driving the toy train.
Mom says they'll grow back.
Dad says no rush. He drives my toy car to work now.

## Music
**numbers** (warm, everyday, light comedy: the kid paradise). Stops on "The cat heard it too."; the dive and the catch play over SFX; back in on "Nobody vanished."

## Tests
- **Cold viewer at 2 s:** "Every grown-up vanished on Monday. Mom and Dad too.": the strange thing + the parents by ~3.5 s; the picture shows who runs the town now.
- **Anchor:** Where did every grown-up go? (by ~4 s; answered at ~43 s).
- **Clues (planted early, paid at the end):** their shoes still by the door; crumbs on the two extra plates every morning; the cat hunting in the living room; the dollhouse lights on at night.
- **Twist:** Nobody vanished: every grown-up in town shrank and moved into the kids' dollhouses. The cat was hunting Dad. Mom fights with a toothpick.
- **Hex acts:** keeps setting three plates, hears Mom under the couch, dives and catches the cat in mid-air.
- **Laughs:** the mayor's baby is the mayor ("It's going better."); the mayor in a teacup; Grandma driving the toy train; Dad drives Hex's toy car to work.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 92:** cold open 18/20 · build 15/15 · setup 15/15 · twist 17/20 · ending 9/10 · tight 9/10 · feeling + sends 9/10
- **Uniqueness 85:** premise 30/40 · twist 25/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - Every Man On Earth Disappeared (Zuppo, 10.9M, the genre's top hit in the pull)
  - [Everyone Is Suddenly DISAPPEARING](https://www.youtube.com/shorts/2asSseF4YKU)
  - [Every LIE Makes You SHRINK](https://www.youtube.com/watch?v=9rTF-3LXRdI)
  - The difference: theirs make people vanish, or shrink as a punishment; ours makes the apocalypse a misread: the grown-ups were in the dollhouses all week, and the clues were on the dinner table.

## Weak spots
Uniqueness 85: "every grown-up vanished" is a known premise, close to the genre's top hit (the shrink reveal is the new part). Until the cat, the anchor is a mystery (where did they go?) more than a threat. Tiny shots need props at a 4 cm scale.

## Build notes
Daylight street with kids in charge (a kid at a bus wheel, a free candy store), the kitchen with three plates + crumbs, the cat (new), a dollhouse with its lights on, under the couch; tiny Mom + Dad (the TOWN parents at 1/40 scale, a crumb, a toothpick); the mayor's baby in a sash; the mayor in a teacup; Grandma (Nana) on a toy train; Dad in Hex's toy car (last shot). Physics for the dive and the catch.
