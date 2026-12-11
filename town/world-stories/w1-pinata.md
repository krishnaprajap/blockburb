# World story 1 · "In This Town, We Live in a Piñata"
**LOCKED** (owner, 11 Dec 2026: "lock all 4 world stories"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 96 · 2-sec 8/8 (planned; the stills prove it) · 212 words · est. 57.4 s (6.0 syl/s, the slow estimate)
**Angle:** Everybody has hit a piñata, and every party has the dad on the rope who yanks it up just as the stick swings. Here a whole town lives inside the piñata, calls that yank "the Miracle", and Hex climbs the rope to see who does it.
**Why this world:** The shark-reel recipe in a world every kid knows: a mythic-sized object, a town living inside it, jokes that come from the object's own logic (the dentist owns half the town, nobody hits the head), and a twist that explains the town's big mystery. Parents win views: the twist is a dad.

## 2-second package
- **Frame 0:** Inside a giant paper piñata (a crepe-paper star), a paper town in its belly. Through a torn patch, a giant blindfolded kid mid-swing with a stick outside; Hex on the belly's main street, three-quarter to camera, eyes wide, arms up. Small and off-center in the tear: the rope over a branch and a dad at a grill (the twist, in the very first shot). Camera pushes in.
- **Motion:** the camera moves from frame 0; by 1.5 s the stick connects, the whole town jolts and candy coins bounce down the street.
- **Sound at 0.0 s:** a stick whoosh + a paper crunch + a crowd of kids cheering.
- **Hook text (frame 0):** "WE LIVE IN A PIÑATA"
- **Stars (checks.txt):** `star hex 0`
- **Sound off:** a paper town inside a piñata, a giant blindfolded kid swinging a stick at it, a kid inside ducking + "WE LIVE IN A PIÑATA".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, we live in a piñata. Birthdays hurt.
My house is in the belly, right where they aim.
See that patch? The baker's house, last birthday. He lives with the ants now.
My name is Hex. Our money is candy. The dentist owns half the town.
The rich live in the head. Nobody ever hits the head.
But every year, just before the big hit, we fly up and the stick misses.
We call it the Miracle.
Nobody knows who does it. Grandma got close once. "It smelled like barbecue."
This year, the birthday kid was the biggest kid on the street.
Swing one cracked Main Street. Swing two: the Miracle. Swing three: the Miracle.
The kids yelled. Somewhere above us, someone laughed.
So I climbed the rope.
It went over a branch, down to a dad at the grill.
Every swing, he yanked us up and laughed.
The Miracle is a dad who thinks it's funny.
Then his phone rang. He tied the rope to the grill and walked off.
The stick went back for swing four.
So the whole town jumped.
Swing four: missed. Five: missed. Six: missed.
The dad looked back. The piñata was dodging by itself.
He doesn't host birthdays anymore.
Best year of our lives.

## Music
**numbers** (light comedy). In from the first downbeat under the tour; the swings land on downbeats; stops dead on "The Miracle is a dad who thinks it's funny."; back in for "So the whole town jumped."

## Tests
- **Cold viewer at 2 s:** A whole town lives inside a piñata, and on birthdays it gets hit. (The premise, in 2 s.)
- **Anchor:** Hex's house is in the belly, right where they aim (~3 s); then the town's mystery: who does the Miracle that saves them every year (~17 s)?
- **Clues (planted early, paid at the end):** Grandma got close once: "It smelled like barbecue." (~22 s); someone laughs above them on every Miracle (~33 s); the dad at the grill is in the tear at frame 0.
- **Twist:** The Miracle is a dad at the grill yanking the rope for fun. When his phone rings and he ties the rope off, the whole town jumps at each swing, the piñata dodges by itself, and the dad never hosts a birthday again.
- **Hex acts:** Hex climbs the rope to find the Miracle; then the town does the Miracle itself.
- **Laughs:** "Birthdays hurt."; the baker lives with the ants now; the dentist owns half the town; nobody ever hits the head; "It smelled like barbecue."; "The Miracle is a dad who thinks it's funny."; the piñata dodging by itself; "Best year of our lives."
- **Checks:** opens with "In this town,"; the first sentence = the world + its danger; the only "?" in the first 5 s is a "See that ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 97:** cold open 19/20 · build 15/15 · setup 14/15 · twist 19/20 · ending 10/10 · tight 10/10 · feeling + sends 10/10
- **Uniqueness 96:** premise 38/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, We Live Inside a Snow Globe…](https://www.youtube.com/shorts/OyPJMjvYUFc)
  - [We Live Inside A VOLCANO That Eats Our Trash](https://www.youtube.com/shorts/6s4GflLNNiI)
  - [In this town, everybody lived inside a giant](https://www.youtube.com/shorts/CgvfdO2ZFXw)
  - The difference: none of them is a piñata, a party, a stick or a rope; the town's miracle turning out to be a dad at the grill is new.

## Weak spots
Still open: "we live inside X" is a crowded corner (snow globe, volcano, giant, pencil case); the piñata and the rope-dad twist are the new part. Viewers who know piñata parties may call the rope at "barbecue" (fair play: they feel smart, then the jump pays off).

## Build notes
A backyard party in bright daylight on empty land: a tree, a big paper star piñata (crepe-paper fringe, a taped patch), a paper town inside (folded-paper houses, candy coins), giant party kids (the TOWN kid models scaled ~x8, one blindfolded with a stick), a dad at a grill holding the rope over a branch. Shots from inside the piñata (paper walls glowing in the sun) and outside (scale). The "dodging" = the hanging piñata swinging aside (`S.physics` for the swings).
**Models:** the piñata = a crepe-paper star (kit: shell + fringe); the town inside = folded-paper houses (kit: printed box); candy coins (kit: pile). The townspeople look paper-made in piñata colours (pink, yellow, teal); Hex in a confetti-print shirt + a paper party hat; the giant party kids in party hats, one blindfolded; the dad at the grill: apron, cap, belly.
