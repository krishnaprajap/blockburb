# TOWN-TEST 2: Sorry About My Son (owner's pick, 12 Dec 2026)
**Status:** SCRIPT APPROVED by the owner (12 Dec 2026: "ok"), waiting for the voice. Built from pitch 1 (`../town-test-2/pitches.md`) + the owner's Santa twist
("santa saves his dad and gives present to hex" / "make it more interesting and fun so that kids enjoy it").
**Hand-over:** hook test 3/3 · 2-sec 8/8 (planned; the stills prove it) · 4 lines, 21 words · 10 bars = ~18.6 s · uniqueness: web search
"in this town" + monster eats one dad a year / monster is Santa's son, 12 Dec 2026: no match (MISTAKES F5; the owner's YouTube check wins).
Log "stayed to watch" in `hq/ANALYTICS.md` with [test-dance].

## The story in one line
A 17-foot monster grabs my dad to eat him. Santa crash-lands, pulls the monster down by the ear: it's his son. He never ate the dads; his own dad works every Christmas, so he borrows one to dance with.

## Voice (Hex, ElevenLabs Adam, speed 1.2, a grin in it; a short pause between lines, the fit places each on its bar)
1. "In this town, a monster eats one dad a year." (bar 1, ends by 2.0 s: 11 syllables, no pause after "town")
2. "This year, he picked mine." (bar 2, ~2.6 s)
2b. "He juggles my snowballs and lifts Dad up like candy." (4.0 s, the juggling) — added 12 Dec 2026 (owner's 2nd take): the gate allows no voice gap over 1.5 s
2c. "One lick." (7.6 s, on the lick)
2d. "Then a sleigh crash-lands, and Santa grabs his ear." (9.45 s, the sleigh comes down)
3. "He never ate them." (bar 8, ~13.0 s, soft)
4. "He just missed his dad." (bar 9, ~14.9 s, soft, a little ache)

## 2-SECOND PACKAGE
1. [x] Frame 0 = the strange thing itself, big: the monster's hand lifting Dad by the hoodie on the first kick.
2. [x] A face reacting: Hex in front, eyes huge, reaching up (`star hex 0`, `star monster 0`, `star dad 0`).
3. [x] Motion at frame 0: Dad's legs kicking, the monster mid-move, a push-in, snow.
4. [x] Sound at 0.0 s: the song's DROP (first kick + 808) = the hit. No silent intro (TEST 1's leak).
5. [x] Hook text: **HE EATS ONE DAD A YEAR** (6 words, above the monster's face, below the top 8%).
6. [x] Rule + danger in the first sentence, done by ~2 s.
7. [x] Personal by ~2.6 s ("he picked mine").
8. [x] Sound off: the text + the grab say it all.

## Beat sheet (cut on downbeats, every shot `H.move` + `H.mood("night")`, dancing in every shot)
| Bar | Time | Picture | Sound |
|---|---|---|---|
| 1 | 0.0 | Frame 0: the grab on the kick. Clues: a tiny sleigh crosses the moon; the monster's Santa hat has the same gold bell as Santa's. | drop · line 1 |
| 2 | 1.9 | He dances off down the street with Dad dangling UPSIDE DOWN, and Dad copies his moves upside down. | line 2 |
| 3 | 3.7 | Hex + Mom chase. Hex throws snowballs; the monster catches them and juggles them on the beat without looking. | whoosh, juggle pops |
| 4 | 5.6 | He lifts Dad up to his open mouth. Mom covers her eyes. Hex: hands on head. | the beat holds |
| 5 | 7.4 | SLURP: he licks Dad like a lollipop. Dad's hair stands straight up, dripping. | big slurp, a squeak |
| 6 | 9.3 | The music CUTS. Sleigh bells. The sleigh crash-lands (reindeer skid in the snow), Santa jumps out, marches up, grabs the monster's EAR and pulls the 17-foot monster down to his height. The monster pouts like a toddler and drops Dad (Dad lands on his feet). | music out · bells · crash · boing |
| 7 | 11.2 | Santa hands Hex a present. The tag, big, readable: **SORRY ABOUT MY SON**. The lid pops: a BABY REINDEER jumps out onto Hex's head. | pop, a tiny bleat; the breakdown, soft |
| 8 | 13.0 | Behind the monster, 20 dads in Santa hats step out of the dark, alive, waving at their families. | line 3 |
| 9 | 14.9 | The monster looks at Santa, big teary eyes. Santa sighs, smiles, takes his huge hand. | line 4 |
| 10 | 16.7 | DROP 2: Santa busts out his son's exact move; everyone joins: the monster, the 20 dads, Mom, Dad (still dripping), the reindeer, the baby reindeer on Hex's head. Hard cut on the hit -> loops to the grab (the grab = his move). | drop 2, the last hit |

Answers the anchor (is Dad eaten?) on bar 8-9; fair on a rewatch (the sleigh on the moon, the matching gold bell). No CTA, no end card.

## Music
TEST 1's song again (`../town-test-1-jingle-phonk/jingle_bells_funk.mp3`, 129 BPM, bar = 1.860 s): one variable at a time (is it the format or the song?).
Bars 1-5 = drop 1 (track 6.044 s on); bar 6 = the music out (SFX only); bars 7-9 = the breakdown (track ~52.56-58.14 s); bar 10 = drop 2 (58.14 s),
cut on the next downbeat. The Sonnet chat measures the exact cut points (`fit_voice.py` + `audio_v001.py` from TEST 1).

## Cast + models
- Monster: `../town-test-1-jingle-phonk/monster.glb` (rig + skin from TEST 1). Tripo free plan: check commercial use before monetisation.
- Hex (story clothes: Santa hat over his hair), Mom, Dad (from TEST 1), 20 extra dads in Santa hats (crowd tool, the story's palette).
- **Santa (NEW, build exactly like the owner's reference `santa_reference.webp`):** blocky, square head; white blocky eyebrows; friendly brown
  eyes; round pink-red nose; white curled moustache; long white tiered beard down to the belt; open smile; red hat, white brim, the tip folded
  to his right with a white pom-pom; red coat, white sleeve cuffs + white hem band; black belt, square gold buckle; red trousers, white cuffs
  above the boots; dark grey mittens + boots. About Dad's height (a small Santa pulling down a 17-foot son = the joke). Opt-in look in blocky.js + a sheet.
- `santa_reference.stl` (the owner, 12 Dec 2026, "SİGMAMCPESANTA", Blender export): 94,264 triangles, 1.12 x 0.82 x 1.90, NO colours, source + licence unknown.
  Use it only as the shape/proportion reference (head:body:legs); the Santa in the video = our blocky build in the photo's colours (rigged like the cast). Never ship the STL itself unless the owner names a licence that allows it.
- **Sleigh:** `sleigh.glb` = "Santa Claus's Sleigh" by unleasharun, CC BY 4.0 (sketchfab.com/3d-models/santa-clauss-sleigh-00dfee50afad4153880d3a04d9a040aa); 18 MB, 9 textures, no animation.
- **Reindeer:** `reindeer.glb` = "Animated Deer | Blockbench" by 3DartSam, CC BY 4.0 (sketchfab.com/3d-models/animated-deer-blockbench-87f34d47561448429c5dbc5ce5e09cbe);
  anims idle, idle2, walk, jump, running (+ attack, warning, death: unused). No antler part found by name: add blocky antlers if it has none.
  Plain noses (no red nose: that one is a famous character).
- **CC BY = credit in the post pack** (description): both titles + authors + "CC BY 4.0".

## Gate
`"format": "music"`, `"style": 2`, `"opener": "In this town"`, `"hooktest": true`, `"star0": true`. checks.txt: `star hex 0`, `star monster 0`, `star dad 0`,
TOWN cast only. allow.txt (also here): the monster's hand gripping Dad's hoodie (bar 1-5), Santa's hand on the monster's ear (bar 6),
Santa holding the monster's hand (bar 9-10), the baby reindeer standing on Hex's head (bar 7-10), the lick (tongue touching Dad, bar 5).

## Staging changes from the gate (12 Dec 2026, before the owner's stills review)
- **8 dads, not 20** (the number is never spoken): shot 8 = 3 staggered rows 7 apart from a high camera, so every face and pair of feet shows; the finale keeps 2 of them (the rest would hide each other's feet).
- The sleigh lands along the road facing the monster (x -4.4, z -54); its two reindeer are parked ahead of it, then **fly loops in the sky** in the finale.
- The lick: Dad held out at the monster's right side, his head half-turned, the tongue goes out sideways (his face shows, Dad never covers it).
- 7a = Hex's POV: Santa holds the present out to us in both hands, the tag reads; 7b Hex holds it and the baby reindeer lands on his head.
- 3b + 7b hide whoever is off-camera (no half-cut extras at the frame edge).

## Allowed contacts (allow.txt, each frame-scoped)
- The monster is scaled x2.3 (16.5 tall; same as TEST 1).
- f0-306: he holds Dad in his fist (collar, then by the ankle).
- f112-139 Hex's snowball in his throwing hand; f126-167 the monster catches + juggles them.
- f280-306: Santa stands IN his sleigh while it lands (the checker sees the hollow sleigh as one solid box); f300-306 he stands on its floor (measured with a raycast), which the checker reads as "hovering".
- f307-502: the monster squats (Santa pulled him down to his height) = "sitting"; Santa holds his ear (f307-334) and his hand (f447-502).
- f335-362 the present in Santa's two hands; f363-390 in Hex's; the baby reindeer jumps out of it (f365-379) and stands on Hex's head (f365-566).
