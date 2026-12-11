# World story 3 · "In This Town, We Live in a Cereal Box"
**LOCKED** (owner, 11 Dec 2026: "lock all 4 world stories"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 95 · 2-sec 8/8 (planned; the stills prove it) · 206 words · est. 57.5 s (6.0 syl/s, the slow estimate)
**Angle:** Everybody dug through a cereal box for the free toy. Here a whole town lives at the bottom of the box, under a sky of backward words nobody can read, and the box is almost empty.
**Why this world:** A known childhood ritual made literal, a countdown built in (seven bowls, three, one), and a misread twist the viewer can solve from the very first shot: the backward letters are on screen from frame 0, so the rewatch pays and the comments fill up.

## 2-second package
- **Frame 0:** Inside a cereal box: dunes of golden flakes like snow hills, a tiny town at the very bottom, the cardboard walls printed with giant backward letters (EDISNI ESIRPRUS EERF, the clue, in the open but off-center), kitchen light at the open top. A giant hand digs down through the flakes; Hex on his roof looking up, eyes wide. Camera pushes up toward the hand.
- **Motion:** the camera moves from frame 0; by 1.5 s the box tips and a flake avalanche pours past the rooftops.
- **Sound at 0.0 s:** a cereal rattle + a crunchy pour + a low rumble.
- **Hook text (frame 0):** "OUR BOX IS ALMOST EMPTY"
- **Stars (checks.txt):** `star hex 0`
- **Sound off:** a tiny town at the bottom of a cereal box, a giant hand digging toward it + "OUR BOX IS ALMOST EMPTY".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, we live in a cereal box. It's almost empty.
My house is at the very bottom.
Every morning, the sky tips, and a mountain of flakes pours out. We call it breakfast.
See that guy on top? Best view in town. He's breakfast tomorrow.
My name is Hex. Grandma lives under a raisin. Nobody eats the raisins.
Our sky has giant words on it, backwards: "Edisni esirprus eerf."
Nobody can read it. The mayor says it's a warning.
Mom carries a little mirror everywhere. "For emergencies."
And every morning, a hand digs a little deeper, looking for something.
Seven bowls left. Then three. Then one.
The mayor's plan: hide. The whole town dug into the last flakes.
On the last morning, I borrowed Mom's mirror and held it up to the sky.
"Free surprise inside."
The hand wasn't looking for breakfast. It was looking for us.
We're the surprise.
So I climbed the last flake and waved.
The hand stopped, and lifted our whole town into the light.
A kid looked at us for a long time. Then he yelled, "Dad! There's a town in my cereal!"
Now we live on his desk.
His dad says we're a choking hazard.

## Music
**numbers** (light comedy). Under the tour; one bar each for "Seven bowls left. Then three. Then one."; stops for "Free surprise inside."; back in for the lift into the light.

## Tests
- **Cold viewer at 2 s:** A town lives at the bottom of a cereal box, and the box is almost empty. (The premise, in 2 s.)
- **Anchor:** Hex's house is at the very bottom (~3 s); what is the hand digging for, and what happens at the last bowl (~23 s)?
- **Clues (planted early, paid at the end):** The backward words on the sky (in frame 0, read aloud at ~14 s); Mom's little mirror "for emergencies" (~19 s); the hand digs deeper every morning, "looking for something".
- **Twist:** Read in Mom's mirror, the sky says FREE SURPRISE INSIDE. The hand was never after breakfast: the town is the prize. Hex climbs the last flake and waves, a kid yells "Dad! There's a town in my cereal!", and his dad says they're a choking hazard.
- **Hex acts:** Hex holds the mirror up to the sky, then climbs the last flake and waves.
- **Laughs:** "We call it breakfast."; "He's breakfast tomorrow."; "Nobody eats the raisins."; "The mayor says it's a warning."; "For emergencies."; "There's a town in my cereal!"; "choking hazard".
- **Checks:** opens with "In this town,"; the first sentence = the world + its danger; the only "?" in the first 5 s is a "See that ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 97:** cold open 19/20 · build 15/15 · setup 15/15 · twist 19/20 · ending 10/10 · tight 9/10 · feeling + sends 10/10
- **Uniqueness 95:** premise 38/40 · twist 27/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, We Live Inside a Snow Globe…](https://www.youtube.com/shorts/OyPJMjvYUFc)
  - [I Live At The Very Bottom](https://www.youtube.com/shorts/cNOmcFBCS58)
  - goopie.yt reel 07 (the sign said SHRED; it was SHARED), our transcripts in `hq/script-school/viral/local/`
  - The difference: no cereal-box town; the misread is a box's own printed text, read backwards from inside and solved with Mom's mirror, and it turns the town into the prize.

## Weak spots
Still open: the twist kind (a misread) is the one goopie used for SHRED/SHARED; the words, the mirror and "we're the prize" are new. Viewers who read the backward letters early get it first: that is the point (comments). The backward letters need an `allow.txt` line + a script.md note (the gate flags mirrored labels).

## Build notes
A cereal box interior on empty land (cardboard walls printed with big backward letters, golden flake dunes, raisins as boulders, the open top as the light), the tiny town on a plastic toy base at the bottom (it is the prize), a giant hand + a kitchen table with a kid and his dad for the last shots. Bright morning kitchen light from the top.
**Models:** the box (kit: printed box; the backward letters are its texture, an `allow.txt` line); flakes + raisins (kit: pile); the town on a plastic toy base. Hex and the townspeople look like shiny plastic toys in primary colours (the twist in plain sight: they ARE the prize); Mom's little mirror (one prop); the kid in pajamas, his dad in a bathrobe.
