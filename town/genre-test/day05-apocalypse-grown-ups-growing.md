# Day 5 · Apocalypse / disaster · "The Grown-Ups Won't Stop Growing"
**LOCKED** (owner, 11 Dec 2026: "ok so lock all this"). Never change it without the owner's OK.
**Hand-over:** hook test 3/3 · quality 96 · uniqueness 95 · 2-sec 8/8 (planned; the stills prove it) · 199 words · est. 55.8 s (6.0 syl/s, the slow estimate)
**Angle:** A disaster every kid at a dinner table has helped cause: we hide our vegetables on Dad's plate. Eat your vegetables and you'll grow. Nobody said who.
**Why this genre:** #2 in the pull: Zuppo Every Man On Earth Disappeared 40x, its Part Two 12x. Our best video ever is a disaster comedy (EU v1.03 It Rained 300 Dads, 8.3K). v2 copied the hit's shape too closely (every grown-up vanished); this one keeps the scale and the parents and changes the disaster.

## 2-second package
- **Frame 0:** Daylight, the park. Camera low in front of Hex on the path, looking up, eyes wide (his face above the caption band); behind him Dad, sitting on the grass, nine meters tall, knees above the trees, leaning down to look at him (his face clear of the top UI). Camera cranes up Dad's height.
- **Motion:** the camera moves from frame 0; by 1.5 s Dad's giant hand settles on the grass beside Hex and the ground shakes.
- **Sound at 0.0 s:** a giant thud + a car alarm going off.
- **Hook text (frame 0):** "THE GROWN-UPS WON'T STOP GROWING"
- **Stars (checks.txt):** `star hex 0`, `star dad 0`
- **Sound off:** a giant dad over the treetops looking down at his tiny kid + "THE GROWN-UPS WON'T STOP GROWING".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, the grown-ups won't stop growing.
Dad's nine meters tall now. He sleeps in the park.
See that water tower? Grandma drinks her tea out of it.
The mayor's head is in the clouds. Nobody can hear him. It's going better.
It started Monday, after the Harvest Dinner: a meter a day.
My name is Hex. Every night, I slide my peas onto Dad's plate. He thinks Mom gave him seconds.
Every kid in town does it. We learn it before we can walk.
The only grown-up who isn't growing is Mr. Doyle. He doesn't have kids.
On Thursday, Dad's head was above the birds. He couldn't hear me anymore.
I yelled from the church roof. Nothing.
Then I looked at my plate.
Eat your vegetables, and you'll grow. Nobody ever said who.
Four thousand vegetables at the Harvest Dinner, and every kid in town hid theirs on a grown-up's plate.
So I told every kid in town.
Three hundred kids. Three hundred plates of broccoli. We ate every bite.
Three hundred grown-ups came down like elevators.
Dad was back on the porch by dessert. "Why do I smell like broccoli?"
Mom says I've grown an inch.

## Music
**numbers** (warm, everyday, light comedy). Stops on "He couldn't hear me anymore."; the church roof and the plate play over wind; back in on "Eat your vegetables".

## Tests
- **Cold viewer at 2 s:** "The grown-ups won't stop growing" + "Dad's nine meters tall now": the disaster and the parent by ~3.5 s.
- **Anchor:** Can Hex stop it before Dad is out of reach? (by ~4 s; it sharpens at ~30 s, when Dad can't hear him anymore; answered at ~42 s).
- **Clues (planted early, paid at the end):** it started the morning after the Harvest Dinner; Hex slides his peas onto Dad's plate every night ("He thinks Mom gave him seconds."); every kid in town does it; the only grown-up not growing, Mr. Doyle, has no kids.
- **Twist:** Eat your vegetables, and you'll grow. Nobody ever said who: four thousand vegetables at the Harvest Dinner, every kid's share hidden on a grown-up's plate. Three hundred kids eat their own broccoli, and three hundred grown-ups come down like elevators.
- **Hex acts:** yells from the church roof, works it out at his own plate, gets every kid in town to eat their broccoli.
- **Laughs:** Grandma's teacup is the water tower; the mayor's head is in the clouds ("It's going better."); "Why do I smell like broccoli?"; Mom says I've grown an inch.
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 96:** cold open 19/20 · build 14/15 · setup 15/15 · twist 18/20 · ending 10/10 · tight 10/10 · feeling + sends 10/10
- **Uniqueness 95:** premise 37/40 · twist 28/30 · details 20/20 · ours 10/10
- **3 closest (search, 11 Dec 2026):**
  - [In This Town, Babies Are Born as Giants](https://www.youtube.com/shorts/ZQuTsSUzjiE)
  - [In This Town, Everybody's A Giant. Except Me.](https://www.youtube.com/shorts/7kXiFlE6Tpg)
  - [In this town, every lie makes you TALLER](https://www.youtube.com/shorts/snBd8LSNmnk)
  - The difference: theirs are born big or grow from a habit of their own; ours is a sudden disaster whose cause is the oldest trick at every kid's dinner table.

## Weak spots
Fixed from v2: the premise no longer copies the genre's top hit (vanished -> growing), and the anchor has a threat early (a meter a day, then Dad can't hear Hex). Still open: giant rules exist in other videos (the disaster and its cause are new); "Harvest Dinner" can tip off a sharp viewer early; giant-scale shots are the biggest build of the five (the TOWN models scaled x5, eye lines up to a giant face).

## Build notes
Daylight park with giant Dad (the TOWN dad scaled x5), the water tower as Grandma's teacup (Nana scaled), the mayor's head in a cloud, the kitchen table with peas (Hex's hand sliding them), the Harvest Dinner (flashback: long tables), Mr. Doyle at normal size among giants, three hundred kids eating broccoli (instanced), Dad back to size on the porch.
