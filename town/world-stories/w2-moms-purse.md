# World story 2 · "In This Town, We Live in a Mom's Purse"
**LOCKED** (owner, 11 Dec 2026: "lock all 4 world stories"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 96 · 2-sec 8/8 (planned; the stills prove it) · 211 words · est. 56.7 s (6.0 syl/s, the slow estimate)
**Angle:** Everybody knows a mom's purse holds everything. Here a whole town lives in one, pays in mints, and every morning a hand comes down and takes their money. The town blames Mom. The hand is growing.
**Why this world:** An everyday object with a giant parent at the heart, a town economy that runs on mints, and a culprit twist with its own one-line logic ("Moms' hands don't grow. Kids' hands do."). Every kid who ever raided a purse is in on the joke.

## 2-second package
- **Frame 0:** Inside a giant open handbag: lipstick towers, piles of mint coins, a tissue-pack hotel, receipts stacked like a library. A giant hand plunges in from the zipper sky, a dinosaur bandage on one finger (the clue, off-center); Hex ducking behind a mint, three-quarter to camera, eyes wide. Camera pushes in.
- **Motion:** the camera moves from frame 0; by 1.5 s the hand closes on a mint and the whole street shakes; receipts flutter.
- **Sound at 0.0 s:** a zipper rip + a shower running in the next room (a clue) + the town's rumble.
- **Hook text (frame 0):** "THE HAND IS COMING"
- **Stars (checks.txt):** `star hex 0`
- **Sound off:** a tiny town inside a handbag, a giant hand digging through it, a kid ducking + "THE HAND IS COMING".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, we live in a mom's purse, and the hand's coming.
Every morning at 7:40, it digs through Main Street and takes our money.
Our money is mints.
See that guy? He lived in a lipstick. Then she needed lipstick.
My name is Hex. Our library is three thousand receipts. Nobody goes near the gum.
When her phone rings, the whole town shakes. Her mom calls a lot.
Everybody says it's her hand, looking for her keys.
But it never takes keys. Only mints.
It only comes when the shower's running.
And every year, it gets a little bigger.
Last year, a house cost two mints. Now it's nine.
Last week, the mayor hid every mint in town under the gum.
Monday, 7:40. The shower started.
The hand dug through the whole town, found the gum, and stopped.
Then it went under.
So I grabbed a finger and climbed. Up the wrist, up the sleeve, out of the purse.
It wasn't her hand.
It was her kid's. Six years old. Mint breath.
Moms' hands don't grow. Kids' hands do.
Then the shower stopped.
His mom looked at the gum on his fingers. "Are those my mints?"
He's grounded for a month.
A house costs one mint again.

## Music
**comfort_chain** (warm lo-fi). Silent until 2.17 s, so the zipper and the shower carry the open; a light mystery bed under the clues; stops dead on "It wasn't her hand."; back in on "Then the shower stopped."

## Tests
- **Cold viewer at 2 s:** A town lives inside a mom's purse, and a giant hand digs through it. (The premise, in 2 s.)
- **Anchor:** Whose hand takes the town's money every morning (~4 s)? The town says Mom's; the stakes climb with the prices (a house went from two mints to nine).
- **Clues (planted early, paid at the end):** It never takes keys, only mints (~20 s); it only comes when the shower's running (~22 s, and the shower is audible at 0.0 s); it gets a little bigger every year (~24 s); the dinosaur bandage at frame 0.
- **Twist:** It isn't Mom's hand: it's her six-year-old, sneaking her mints while she showers. "Moms' hands don't grow. Kids' hands do." Mom catches him with gum on his fingers; he's grounded, and a house costs one mint again.
- **Hex acts:** Hex grabs a finger and climbs: up the wrist, up the sleeve, out of the purse.
- **Laughs:** the lipstick guy ("Then she needed lipstick."); the receipts library; "Her mom calls a lot."; mint inflation; "Then it went under."; "Mint breath."; "Are those my mints?"; "A house costs one mint again."
- **Checks:** opens with "In this town,"; the first sentence = the world + its danger; the only "?" in the first 5 s is a "See that ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 97:** cold open 19/20 · build 14/15 · setup 15/15 · twist 19/20 · ending 10/10 · tight 10/10 · feeling + sends 10/10
- **Uniqueness 96:** premise 38/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [EVERY MISTAKE MAKES HER SMALLER (a town in a pencil case)](https://www.youtube.com/shorts/ZhleiZMkJyI)
  - [I Live At The Very Bottom](https://www.youtube.com/shorts/cNOmcFBCS58)
  - [In This Town, We Live Inside a Snow Globe…](https://www.youtube.com/shorts/OyPJMjvYUFc)
  - The difference: no purse town; none has a town economy taken by a daily hand, and none has the culprit twist (the hand grows, so it's a kid).

## Weak spots
Still open: container towns are a crowded corner (the purse, the mint economy and the culprit are new). A sharp viewer can call "her kid" at the shower clue (fair play). The hand-and-sleeve climb needs a kid's arm at real scale.

## Build notes
A handbag interior on empty land (fabric walls, a zipper sky lit from above, lipstick towers, mint piles, a tissue pack, receipts, one gum blob), a giant kid's hand + sleeve (the TOWN kid model scaled ~x10; a dinosaur bandage), a bathroom door with steam for the outside shots, Mom (giant) for the last shot. Bright daylight through the open zipper.
**Models:** the bag = fabric walls + a zipper sky (kit: bag); lipstick towers, a tissue pack, receipts (kit: printed box + cylinders); mints (kit: pile). Everything in mint green + lipstick red (the money is mints); Hex in a mint-striped shirt; the kid's giant hand + sleeve with the dinosaur bandage (plaster); Mom in a towel turban for the last shot.
