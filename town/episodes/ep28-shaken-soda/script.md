# TOWN Ep28 · "In This Town, Somebody Shook the Soda Can" · working title "Are We There Yet"
**STATUS: PICKED + VOICE IN (22 Dec 2026).** The owner recorded it (6 fish.audio "roblox rant" parts, `voice_parts/`), joined by `fit_voice.py` (Ep26's method: silences trimmed, 0.32 s gaps, no stretch) -> `work/voice_joined.wav` (125.8 s, 3.85 words/s, line 1 ends at 1.80 s) + `voice_joined.mp3` to listen. Next: a NEW Sonnet chat runs `python3 fit_voice.py`, then `voice.py work/voice_joined.wav --raw` + a fix_words.py, and builds it.
**STATUS: v1 was for the owner's pick (22 Dec 2026).** One of two fresh LONG scripts written on the owner's ask: "two absolute banger scripts that can outperform the ketchup video ... near 80% ... don't use any previous script" (the other: `../ep29-lollipop-mountain/script.md`).
**Format: LONG** (rule 17; `town/FORMAT-LONG.md`). It keeps Ep24's clock (rule by 2 s, anchor by 6 s, first gag by 8 s, a gag every 3-5 s, crisis, chase, choice, a 2-layer reveal, callbacks, loop) and drops everything Ep25-27 reused word for word (no Steve, no nod, no "everybody looked at my pocket", no "not talking to me", no giant's order).
**New engine for TOWN's long format: a THREAT, not a quest** (a bomb everybody knows: a shaken can) + **a new twist kind for us: the whole world was a family road trip** (the town lives in the back of a car; "Are we there yet?" from the sky; the baby did it).
Title 41 characters (postcheck ≤ 60). 484 spoken words, ~2:06-2:09 at 3.8 words/s.

## DESIGNED FOR 80-90% STAYED TO WATCH
- **Bright frame 0:** sunlight pouring through a giant glass wall at the end of town (the clue), a red can, white socks, blue sky with trees streaking past behind the glass. Gate-measured (luma 130+, near-black ≤ 8%, colourfulness 70+).
- **One character close + centred:** Hex frozen mid-tiptoe, arms out ("don't move"), eyes wide, low hero angle. Dressed for the tiptoe town: a soda-red tee with HEX on the chest and fluffy white socks, no shoes (shoes are too loud). Face and hair unchanged. Face above the captions, under the top bar.
- **The premise fills every pixel behind him:** a soda can as tall as a mountain, **SODA** in white letters taller than Hex (above the caption band), bulging, beaded with cold drops, a thin spray of fizz hissing at the tab. Size floor: the can fills 40%+ of frame 0 (Ep26 lesson).
- **No hook-text box:** the burned-in line-1 caption + the SODA label carry the words.
- **Ep24's fixes:** a close face in every shot of the first 10 s (Hex, the town hugging the can, the sneeze guy); the anchor said over Hex's face, never an empty sky; no "here's how it works" (the system = "everybody tiptoes" + the picture); the first named gag at ~8 s; Dad by ~14 s; a new gag every 3-5 s to ~0:47.

## 2-SECOND PACKAGE
1. Frame 0 = the strange thing itself: a mountain-sized SODA can, bulging and hissing. Big.
2. A face reacting: Hex, shocked, eyes open, frozen mid-step, medium close-up, low angle.
3. Already moving: the camera creeps up from Hex's socks to the can while fizz sprays from the tab; at ~1.5 s a punch-in on the bulging can as it creaks.
4. Sound at 0.0 s: a long fizzy HISSSS + a metal can CREAK (on-topic: the danger itself).
5. No hook-text box: the line-1 caption + the SODA label.
6. Voice: "In this town, somebody shook the soda can." (11 syllables, done by ~1.9 s, no pause after "town"); personal by ~5 s ("blows up my whole town"); the anchor (the threat) by ~5 s.
7. Sound-off test: a stranger sees a giant SODA can bulging and hissing over a frozen kid in socks + reads "somebody shook the soda can" = the premise and the danger.
8. checks.txt: `star hex 0`, `star prop:sodacan 0 0.4` (the size floor), the SODA label readable.
9. Bright frame 0: as above (gate-measured).

## Voice script (Hex; 484 words, ElevenLabs Adam, speed 1.15, in parts if needed, never a whole-take stretch)
[0:00 THE RULE] In this town, somebody shook the soda can.
[0:02 THE ANCHOR] It's as tall as a mountain, and one more shake blows up my whole town.
So for three hundred years, nothing here shakes.
[0:08 FIRST GAG] See that guy? He's been holding in a sneeze since 1996.
[0:11 THE SYSTEM] My name is Hex, and in our town, everybody tiptoes.
[0:13 FAMILY + TOWN GAGS] My dad loves to dance, so he dances with his eyebrows.
Mom can't slam doors, so when she's mad, she closes them really, really slowly.
Rocking babies is against the law, so every baby in town is wide awake. So is every parent.
My neighbor's dog wagged its tail in 2003. It's still grounded.
Our mayor walks on pillows and gives every speech in mime.
Every few minutes, the ground shakes anyway, so the whole town runs and hugs the can.
After big shakes, the sky giggles, and every ten minutes, it asks the same question. A deep voice says, "No."
Grandma doesn't tiptoe. She sits at the glass wall at the end of town, waving at the trees going by. She says they're in a hurry.
[0:47 HEX'S STAKE] And me? I've had the hiccups since I was five, so they make me live at the end of town, with Grandma.
Every day we wave at the trees, and Grandma says, "One day, we'll see where they're going."
[0:57 THE CRISIS] Last week, the ground shook all night.
The whole town hugged the can. Dad, Mom, the mayor, even the dog.
And the can started to hiss.
Then I hiccuped.
The hiss got louder, and the whole town turned around.
[1:07 THE CHASE] So they chased me. On tiptoes. It took a while.
The mayor on his pillows, Dad with his eyebrows, Mom closing every door on the way, really slowly.
All the way to the glass wall.
[1:16 THE CHOICE] Grandma looked at me and said, "Hold your breath."
So I did. Ten seconds. Twenty.
The whole town held their breath with me.
The hiccups stopped. The hiss stopped.
Then the ground went over a bump.
[1:26 THE REVEAL, 2 LAYERS] Boom. Soda shot straight up and hit the sky, and the sky screamed.
A face as big as the sky looked down at us, dripping, and we finally heard the question.
"Are we there yet?"
"No!"
Three hundred years, and we still weren't there.
We're not a town. We're in the back of a car. We're luggage.
Somebody shook the soda can. It was the baby.
The trees weren't in a hurry. We were. The glass wall was the back window, behind me in the very first second.
[1:49 CALLBACKS + LAST TWIST] The sneeze guy finally sneezed, and the whole town said, "Bless you," out loud.
Dad danced with his whole body. Mom slammed a door. It felt great.
My hiccups? The boom scared them away.
Then the giant dad said, "That's it. I'm turning this car around."
So Grandma's back at the window, waving. The trees are going the other way now.
And the baby just found another can.

## The picture (key shots; the build chat makes ~80, one per line, every noun its own shot)
- **Frame 0:** as in the package. Behind Hex, left of the can: the giant glass wall (the back window) with blue sky and trees streaking past in motion blur. Right of the can: two smooth blue "mountains" with zippers (suitcases). Bright sun through the glass.
- **The tour:** the town hugging the can (wide, everybody in socks, arms around it); the sneeze guy, red-faced, finger under his nose, a calendar on his wall "1996"; Dad doing a wild dance with only his eyebrows (body stiff); Mom closing a door v-e-r-y slowly, glaring at Dad; a street of wide-awake babies and grey-faced parents; the dog with a GROUNDED sign, tail held still with a bandage; the mayor on a path of pillows, miming a speech to a silent crowd; the ground jolting, everyone sprinting (on tiptoe) to hug the can; the sky giggling (a soft giggle, the clouds wobble); Grandma in a rocking chair (not rocking) at the glass wall, waving at trees whooshing by.
- **Hex's stake:** Hex hiccuping, the townspeople edging away; a tiny house at the very end of town next to Grandma's chair; Hex and Grandma waving at the trees together, sunset light through the glass.
- **The crisis:** the ground shaking all night, the whole town (Dad, Mom, the mayor, the dog) hugging the can; the can hissing, fizz spraying; Hex's hiccup (a tiny jolt); the hiss gets louder; the whole town turns around slowly.
- **The chase:** a silent tiptoe chase (wide: the whole town on tiptoe, arms out, comically slow); the mayor hopping pillow to pillow, Dad's eyebrows furious, Mom stopping to close a door really slowly; Hex reaching the glass wall.
- **The choice:** Grandma, close: "Hold your breath." Hex puffs his cheeks; the whole town puffs theirs (wide, everyone red-faced, holding); the can goes still; silence. Then the whole town lurches (the bump).
- **The reveal:** a soda geyser shoots up and hits the "sky" (a beige car ceiling), spraying everywhere; a giant kid's face looks over the back seat, dripping; "ARE WE THERE YET?" / "NO!" (the giant dad at the wheel); the camera pulls back through the back window: a family car on a highway, a giant family inside (dad driving, mom, the soaked kid, a giggling baby in a car seat with soda on her hands); the town in the back, between the suitcases.
- **The end:** the sneeze guy's huge sneeze, the town saying "Bless you"; Dad's full-body dance; Mom slamming a door, delighted; Hex, hiccups gone; the giant dad grabbing the wheel, the car swinging round (the whole town tilts); Grandma waving, the trees now streaking the other way; the giant baby grabbing a new can and shaking it, giggling. Hard cut.

## Planted clues (rewatch)
1. Frame 0: the glass wall with trees streaking past (the back window) and the zippered blue mountains (suitcases).
2. "Every few minutes, the ground shakes anyway" (the road).
3. "After the big shakes, the sky giggles" (the baby who shook it).
4. "Every ten minutes, it asks the same question, and a deep voice says, 'No.'" (we only hear the question at the reveal).
5. Grandma: "the trees going by ... they're in a hurry" -> "The trees weren't in a hurry. We were."
6. "Rocking a baby is against the law" -> the giant baby rocks everything.
7. Callbacks: the sneeze since 1996 -> "Bless you"; Dad's eyebrows -> his whole body; Mom's slow doors -> a slam; the hiccups -> the boom; Grandma's "we'll see where they're going" -> the trees go the other way; line 1 -> "the baby just found another can" (loops to frame 0).

## Characters + models
Hex (face + hair; soda-red HEX tee, white socks), Dad, Mom, Grandma (rocking chair), the sneeze guy, the neighbor + a dog (kit dog), the mayor (sash, pillows), babies + tired parents, extras in socks.
The giant family (scaled-up blocky cast, as Ep11's x21 giants): the dad (driving), the mom, the kid, the baby in a car seat. Sets: the back of a car (floor, two blue suitcases, the back window, the beige roof, the back of the seat), the car on a highway with trees (pull-back), the town in socks.
Models: none to download (can, suitcases, car shell, car seat, steering wheel = kit shapes; the dog = the kit dog). Ask the owner only if a car exterior from kit shapes doesn't read as a car.

## Music + sound
`numbers` (the channel's own song, 175 s, as Ep24). It plays from frame 0, drops out for the held breath ("So I did. Ten seconds." to "The hiss stopped." = dead silence, only a faint can creak), comes back on "Boom.", stops for "No!" (one beat of silence before "Three hundred years..."), and stops before the last line ("And the baby just found another can." in silence, then a tiny can shake + hard cut).
Same copyright note as Ep24 (over 60 s): upload Private first, read the Checks; `USE_SONG = False` is the fallback. SFX: fizz hiss, can creak, tiptoe pats, a squeaky eyebrow boing, a slow door creak, a pillow pomf, a ground rumble, a baby giggle from the sky, a muffled question + a deep "No", the hiccup (pitched through `in_key()`), a held-breath ring, a road bump thunk, a geyser BOOM, a giant scream, a huge sneeze, a door SLAM, tyres turning.

## Cover (thumbnail brief)
Hex frozen in socks at the foot of the giant SODA can (label readable), fizz spraying + **"300 YEARS / DON'T SHAKE IT"** in yellow/white Anton with a black outline. Never the twist (no car, no window, no baby, no road).

## Post pack (written with the script, rule 17)
- Title: "In This Town, Somebody Shook the Soda Can" (41 characters, no hashtag).
- Pinned comment (a one-tap choice): "Shaken can: open it slowly 🐢 or get it over with 💥? 👇"
- Hashtags (1-3, on `engine/hashtags.txt`): #inthistown #animation #funny
- `nopost` (checks.txt): "car|back seat|road trip|luggage|baby|are we there|turning this car|highway|window" (the twist stays out of the title, description and pinned comment).
- Sends: the family road trip everybody has lived ("Are we there yet?" / "I'm turning this car around"): kids send it to parents, parents to the kid who asked every ten minutes.

## Allowed contacts (allow.txt + this note, every one intended)
- The town hugs the can (touching the can, many characters at once).
- The mayor walks on pillows (touching the pillows).
- Grandma sits in her rocking chair at the glass wall (sitting / touching the chair and the glass).
- The baby in her car seat (sitting); the giant dad sits at the wheel (sitting / touching the wheel and seat); the giant kid leans over the back seat (touching the seat).
- Soda geyser drops touching characters during the reveal (liquid, not a solid prop).

## Scores (honest, by the rubric in `hq/script-school/PROCESS.md`; the cold-viewer test first)
- **Cold viewer at 2 s:** "In this town, somebody shook the soda can" over a mountain-sized SODA can, bulging and hissing, and a kid frozen mid-tiptoe: the premise and the danger (everyone knows what a shaken can does). At 5 s: it's as tall as a mountain and one more shake blows up his whole town.
- **HOOK TEST 3/3:** (1) the plain fact by ~1.9 s (11 syllables); (2) personal by ~5 s ("blows up my whole town", Hex on screen); (3) no "?" in the first 5 s ("See that guy?" at ~8 s, a pointer).
- **Quality 96:** cold open 20 · build 14 (9 gags to 0:47, each a picture + a deadpan line, exact years; the mayor-mime line is the thinnest) · setup 15 (6 plants, every one paid, and the town hears the hidden question at the reveal) · twist 19 (reframes the world with 4 clues: the shakes, the giggle, the question, the trees; answers line 1's "somebody" with the baby; "the trees weren't in a hurry, we were"; -1 because it is a world reveal like Ep24/26, though a new world and a new engine) · ending 10 (the giant dad's line, Grandma's trees reversed, the baby's new can loops to frame 0, hard cut) · tight 9 (484 words, slop clean, ~9-word sentences; a few run long for the pace) · feeling + sends 9 (the whole town holding its breath with the kid they chased; Grandma's wish; sends = every family road trip).
- **Uniqueness 95:** premise 39 (ytcheck, 4 queries: "in this town soda can", "in this town giant soda can nobody can open", "in this town somebody shook the soda", "in this town shaken soda can explode"; the 3 closest: "In this town everyone is a soda can" (people are cans), "In This Town, Every SUBSCRIBE Shakes The Soda Machine" (a machine, a CTA gag), "In This Town, 1 SHAKE = town slides" (snow, not a can); no giant shaken can a town tiptoes around) · twist 27 (a road-trip family car + "Are we there yet?" + the baby did it: no niche hit with that reveal, but "we live in a car" exists as a premise (4 Shorts), so -3) · details 20 (the sneeze since 1996, eyebrow dancing, Mom's slow doors, illegal rocking, the grounded dog, the mime mayor, hugging the can, the giggling sky) · ours 9 (new engine: a threat; new world reveal; not food made for a giant).
- **2-sec 9/9** (package above). **Story tests 9/9:** a thing everyone knows (never shake a soda) made a town law; the town runs on it (socks, jail-free sneezes, the mime mayor, the hugging drill, illegal rocking); the anchor by ~5 s; Hex is the underdog (hiccups = the town's danger, banished to the edge) and acts (runs to the wall, holds his breath for the town); the twist reframes the world with 4 clues; the stranger's reaction: "oh! they were in the back of a car the whole time, and the baby shook it"; callbacks + the loop; ours; told as a tour, then "Last week,".
- **Weak spots (honest):** (1) Hex's breath-hold works and the bump undoes it: a comic reversal, not a win; his reward is the reveal and the cured hiccups, so the hero beat is lighter than Steve's sacrifice. (2) Some viewers will guess "car" at "the ground went over a bump" (2 s before the reveal): it plays as a laugh, and the baby is the second surprise. (3) The world-reveal shape is the house shape (Ep24 plate, Ep26 drive-thru); the threat engine and the family car keep it fresh. (4) A soda is still a snack object: if the owner wants zero food after Ep26, post this one before the lollipop (the can is a bomb here, nobody eats it).
