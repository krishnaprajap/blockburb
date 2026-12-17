# TOWN Ep21 · "In This Town, Santa's Sleigh Only Flies on Dad Jokes" · working title "No Eye-Deer"
**STATUS: script for the owner's OK** (17 Dec 2026, written in the Opus chat). Folder number 21 so it never collides with the locked 14-day plan (ep08-ep20).
**Hand-over:** hook test 3/3 · quality 95 · uniqueness 95 (web only: check YouTube Shorts, see Scores) · 2-sec 9/9 (planned; the stills prove it) · 218 words · est. 57 s
**Angle:** a seasonal post (Christmas Eve in 7 days; our best start ever was TEST 1's Christmas video). Two things everybody already knows, Santa's sleigh and dad jokes, made into one town law.
The town has believed it for years: the sleigh needs LAUGHS, so it always sends its funniest dad, and the sleigh crashes. The real fuel is the GROAN.
The least funny dad in town is the hero, Hex trains him the wrong way for 7 days, then remembers the clue and fixes it with one word. Kids send it to their dads ("this is you").
**Why not the first idea:** "your face sticks when the wind changes" is already a Short ("In This Town If The Wind Changes Your Face Stays That Way"), and "weather = someone's mood" exists too. Both dropped.

## DESIGNED FOR 80-90% STAYED TO WATCH (rule 15)
- **Bright frame 0:** Christmas Eve at NOON (the voice explains it: "Santa has time zones"), fresh snow, full sun: no night sky anywhere in the video. Target luma 130+, near-black 8% or less, colourfulness 70+ (red sleigh, red sweater, green trees, a crowd in coloured Santa hats). `"bright0": true`.
- **ONE character close + centred:** Dad, eyes wide, sweating, gripping a microphone (worried face), in a red Christmas sweater + a Santa hat. The premise fills every pixel behind him: Santa's red sleigh + reindeer hovering a foot over the snow and wobbling, Santa at the reins, the whole town in the square watching.
- **No hook-text box:** the burned-in line-1 caption carries the words; one in-world banner over the square: SLEIGH LAUNCH · NOON (above 0.6 height, under the top 8%).
- **The first 10 s pay every ~3 s** (Ep07 lost half its viewers by 10 s): the wobbling sleigh + rimshot at 0.0, "he's not funny" at ~4 s, the sleigh smashing into the church at ~9 s.
- **The clue in frame 0:** the church behind, with a sleigh-shaped patch in its wall (last year's crash), in the open but off-centre; Grandma in the front row, arms crossed, smirking.

## 2-second package (9 boxes)
1. Frame 0 = the strange thing big: Santa's sleigh hovering on a dad's joke, and the dad who has to keep it up.
2. A face reacting at frame 0: Dad, close, eyes open wide, sweating (`worried`/`shock`).
3. Moving from frame 0: a slow push-in on Dad; the sleigh dips and bobs behind him. By ~1.5 s the sleigh drops a foot and bounces in the snow (THUD).
4. Sound at 0.0 s: sleigh bells + a "ba-dum-tss" rimshot (a dad joke + Santa, on topic).
5. No hook-text box (caption + the in-world banner only).
6. Voice: "In this town, Santa's sleigh only flies on dad jokes." done by ~2.1 s (rule + its consequence: no joke, no flight); "my dad" by ~2.7 s; the anchor ("he's not funny" + "No liftoff, no Christmas.") by ~5 s.
7. Sound off: a sweating dad at a mic in front of a hovering, wobbling Santa sleigh + "IN THIS TOWN, SANTA'S SLEIGH ONLY FLIES ON DAD JOKES" = the premise and the danger.
8. checks.txt: `star dad 0` + `star prop:sleigh 0`.
9. Bright frame 0: see above.

## Voice script
In this town, Santa's sleigh only flies on dad jokes.
This year, my dad tells them, and he's not funny.
No liftoff, no Christmas.
See that church? Last year, Mr. Doyle went, the funniest dad in town.
Everybody cried laughing, and the sleigh rose three feet, into the church.
Santa still sends him the bill.
When the mayor pulled Dad's name from the hat, the whole town groaned.
Dad thinks he's hilarious. At dinner, one joke, and our forks float.
Mom says it's the house.
Grandma says, "In my day, it flew to the moon. Your grandpa was awful."
So I had seven days to make him funny.
Day one, joke books. Day three, he tried them on the dog. The dog moved out.
Day seven, he was the funniest dad in town.
Christmas Eve, noon. Santa has time zones.
Dad grabbed the mic and killed it.
Everybody cried laughing, and the sleigh rose three feet, toward the church.
Santa covered his eyes. Then I remembered the forks.
I yelled, "Dad, the deer one!"
"What do you call a deer with no eyes? No eye-deer."
The whole town groaned, and the sleigh shot past the clouds.
It never ran on laughs. It runs on groans.
Grandpa was awful on purpose.
Santa booked Dad for the next forty years.

## Voice notes (for the owner's ElevenLabs take: Adam, speed 1.15)
- No pause after "In this town,". Say "No eye-deer" exactly like "no idea" (that IS the pun); the next line's groan sells it.
- "Dad, the deer one!" is a yell. "It never ran on laughs. It runs on groans." is said flat and fast (the reveal), then the last two lines light.
- Captions: Whisper will write "No idea." -> the caption must read **NO EYE-DEER** (fix it in words.json after voice.py, like Ep07's `fix_words.py`).

## Outline (TOWN anchor rule, 4 beats)
- **HOOK 0-5 s:** the law (the sleigh only flies on dad jokes) + this year it's my dad + he's not funny + no liftoff, no Christmas (the anchor: will the least funny dad in town get the sleigh up?).
- **BUILD 5-30 s (a beat every ~5 s):** last year the funniest dad, Mr. Doyle: everyone cried laughing, the sleigh rose three feet into the church (Santa still sends the bill) / the mayor pulls Dad's name and the whole town groans / Dad thinks he's hilarious: one joke at dinner and the forks float ("it's the house") / Grandma: it flew to the moon in her day, Grandpa was awful / seven days to make him funny: joke books, the dog moves out, day seven he's the funniest dad in town.
- **TURN 30-45 s:** Christmas Eve, noon. Dad kills it, everyone cries laughing, the sleigh rises three feet toward the church (the same crash as last year), Santa covers his eyes. Hex remembers the forks.
- **PAYOFF 45-57 s:** "Dad, the deer one!" -> "No eye-deer." -> the whole town groans and the sleigh shoots past the clouds. The reveal in one line (laughs vs groans), the Grandma callback, Dad booked for 40 years. Hard cut (it loops onto frame 0's sweating Dad).

## Planted clues, paid at the end
1. Mr. Doyle's joke got the biggest laugh in history and the sleigh crashed (laughs don't lift it). Shown again at 0:40.
2. "the whole town groaned" at Dad's name: the sleigh jiggles up a few inches behind the mayor in that shot (picture only).
3. Dad's dinner joke makes the forks float; "Mom says it's the house." -> "Then I remembered the forks."
4. Grandma: it flew to the moon because Grandpa was awful -> "Grandpa was awful on purpose."
5. The rule itself said DAD jokes all along (fair on a rewatch: nobody in town listened to the word).

## Tests
- **Cold viewer at 2 s:** the town's sleigh needs dad jokes to fly; a dad is about to tell them (the picture: a sweating dad + a hovering sleigh). Plain fact, no riddle.
- **HOOK TEST 3/3:** (1) sentence 1 = the rule + its consequence ("only flies on": no joke, no flight), ~2.1 s; (2) "my dad" at ~2.7 s, the stake for the whole town ("No liftoff, no Christmas.") by ~5 s; (3) no "?" in the first 5 s ("See that church?" starts at ~5.5 s, a pointer).
- **Story tests 9/9:** (1) source: Santa's sleigh + dad jokes, both known everywhere; (2) world: 7 gags (the hat lottery, the church crash + Santa's bill, the forks, "it's the house", Grandma's moon, the dog moves out, time zones); (3) the town's shared threat by ~5 s; (4) Hex acts: trains Dad for 7 days, then remembers the forks and yells the fix; the underdog is the least funny dad in town; (5) the twist reframes the rule the whole town got wrong (laughs vs groans) with 4 clues already shown; (6) stranger at 0:50: "oh, clever" + a laugh; (7) ending: two callbacks (Grandpa, the 40 years), a laugh; (8) ours: an underdog training arc + a misread twist, new vs Ep07 (a hidden worker), Ep11 + Ep14 (world-object stories); (9) telling: present-tense tour, "Last year," / "So I had seven days" turn it to the past, the town reacts as one 4 times, no feeling words, 3 quoted lines (each a punchline or the fix).
- **Laughs (8):** Santa's bill, the whole town groaned, the floating forks, "it's the house", Grandma's moon, the dog moved out, Santa has time zones, No eye-deer, booked for forty years.
- **Parents win views (rule 14):** Dad is the premise, the danger and the hero; Mom and Grandma each get one gag.
- **Sends:** a kid to his dad ("this is you"), a dad to his kids (dad-joke pride), anyone to the family chat before Christmas.
- No CTA, no feeling words, `slopcheck.py` clean.

## Music
**comfort_chain** (soft, warm, cosy, "everything is fine before it isn't": a cosy Christmas comedy; not `numbers` again, it ran under Ep07 and Ep14). Sleigh bells + the rimshot through `in_key()`.
It stops dead on "Santa covered his eyes." (silence, one crowd gasp); "Dad, the deer one!" in the silence; a rimshot on "No eye-deer."; the town's groan; the song comes back on a downbeat with "the sleigh shot past the clouds". Under 60 s.

## Build notes (for the Sonnet chat)
- **Models we already have (TOWN-TEST 2, CC BY: copy the credits from `town/tests/town-test-2-santas-son/post.md`):** `santa.glb` (painted), `sleigh.glb`, `reindeer.glb` in `town/tests/town-test-2-snow-globe/` (+ santa.json/bin in `town-test-2-santas-son/`). Nothing new to download.
- **Looks (data only):** Dad = red Christmas sweater, Santa hat, a mic (the star); Hex = his face + hair, a green puffer over the HEX shirt; Mom = one dinner shot; Grandma = cardigan, arms crossed (front row at frame 0, the moon line, a wink at the end); Mr. Doyle = flashy, joke-book look; the mayor = suit + top hat (the name hat); the town crowd in coloured Santa hats; a dog with a packed bag.
- **Places:** a snowy town square with a stage, the SLEIGH LAUNCH · NOON banner, the church with a sleigh-shaped patch; the family's dinner table (forks floating on Dad's joke, allowed hovering); the dog's doorway (moving out). All in bright snowy daylight; the payoff = the sleigh rocketing up past the clouds over the whole square (a spectacle wide + a light burst on "groaned"), then a comic close-up of Grandma's wink / Dad with Santa's booking.
- **Allowed (allow.txt + here):** forks hovering (the clue), the sleigh + reindeer hovering/flying, the sleigh into the church in the flashback (an intended contact), reindeer standing in the snow.

## Scores (honest, PROCESS.md rubric)
- **Quality 95:** cold open 19/20 (rule + picture plain; "only flies on" is the consequence, the whole-town stake comes at ~5 s) · build 14/15 · setup 15/15 (4 plants, all paid) · twist 18/20 (reframes the rule with 4 clues; a misread twist, "clever + ha" more than "whoa") · ending 9/10 (two callbacks, a laugh, a hard cut; no first-line echo) · tight 10/10 (218 words, flowing lines, slopcheck clean) · feeling + sends 10/10.
- **Uniqueness 95:** premise 37/40 · twist 28/30 · details 20/20 · ours 10/10.
  Searched (17 Dec 2026, web): "in this town" + Santa sleigh + "dad jokes"; Santa's sleigh powered by dad jokes / groans: no story found, only joke lists. **The web search can't see every YouTube Short: before the OK, search YouTube Shorts for "in this town santa sleigh dad jokes".**
  Closest: (1) "Christmas spirit powers the sleigh", a known Christmas-film trope (our fuel is a dad's groan, and the twist is the town misreading it); (2) a compilation story where one man's mood sets the weather (one person's state runs the town; different object, no twist like ours); (3) our own TOWN-TEST 2 (Santa + dads; a monster story, a different rule).

## Weak spots (said honestly)
- Santa is in our posted TEST 2 too: same models, different story; fine for kids, but the second Santa video in a week.
- "No eye-deer" only works if the caption reads NO EYE-DEER (fix noted above) and the take says it like "no idea".
- The twist is "clever", not a "whoa" world reveal; it pays on the laugh and the rewatch (the groan at Dad's name, the forks).
- 218 words is near the top: the take must run fast (speed 1.15) to land 55-59 s without a stretch.
