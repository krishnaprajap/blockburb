# TOWN Ep25 · "In This Town, We Clean Graveyards With Toothbrushes" · working title "Grandma's Grave"
**STATUS: LOCKED (owner, 20 Dec 2026: "lock it, i am sending the audio"). v2 = the owner's note "add steve to the story". **VOICE IN (20 Dec 2026): 7 fish.audio "rant" parts in `voice_parts/` (part1-7 = script order; the owner recorded them out of order), 128.7 s raw, all 485 words checked by Whisper against the script (nothing missing; it hears "brushed it once" for "at once" and "Mrs. Bristles" for "Mrs. Bristle": captions follow the script). Next: a NEW Sonnet chat joins the parts (Ep24's way, trim only the silences, never a whole-take stretch), runs voice.py and builds it.** The owner's idea: "in this town we clean graveyards with a tooth brush until we find grandma.
there are 10000 graveyards. use goopie yt format to enhance and improve this script." **Format: LONG** (rule 17; builds on the Ep24 hit: a 300-year town quest, a family, the underdog's tiny friend, a twist with a first-shot clue) (`town/FORMAT-LONG.md`, Ep24's beat map + its fixes). Title 51 characters (postcheck ≤ 60).
Uniqueness: `python3 engine/research/ytcheck.py` on "in this town graveyard toothbrush", "in this town we clean graves", "in this town 10000 graveyards grandma",
"took the recipe to the grave in this town": no video with this premise (closest: "Grandma Has INFINITE Teeth", "We Wash the Clothes of the Dead",
"Whatever You Promise at a Grave Comes True": different rules).

## DESIGNED FOR 80-90% STAYED TO WATCH
- **Bright frame 0:** a sunny graveyard (green grass, white tombstones, flowers), the whole town on its knees brushing; no empty sky (the camera sits
  at Hex's chest height, so the rows of tombstones and the hills fill the frame behind him). Measured by the gate (luma 130+, near-black ≤ 8%, colourfulness 70+).
- **One character close + centred:** Hex, eyes wide, holding up his 3-bristle toothbrush; dressed for the job (yellow rubber gloves, a bright blue
  apron, knee pads; HEX on his chest), face + hair unchanged. Face above the captions, under the top bar.
- **The premise fills every pixel behind him:** rows of tombstones to the horizon, dozens of people scrubbing, a sign "GRAVEYARD 1 OF 10,000" (above the caption band).
- **No hook-text box:** the burned-in caption of line 1 + the in-world sign carry the words.
- **Ep24's fixes:** setup done by 0:15; a close face in every shot of the first 10 s (Hex, Mom + Dad scrubbing, Grandma's portrait, the rock guy); the first
  character gag at 0:06; no "here's how it works" (the rule is explained by Grandma's last words, a punchline); a new gag every 3-5 s to 0:55.

## 2-SECOND PACKAGE
1. Frame 0 = the strange thing itself: people scrubbing tombstones with toothbrushes, big, + Hex's toothbrush in his fist, close.
2. A face reacting: Hex, shock, eyes open, medium close-up, low (chest-height) camera.
3. Already moving: a push-in on Hex while every brush behind him scrubs; a punch-in to Mom + Dad at ~2.1 s.
4. Sound at 0.0 s: a loud toothbrush scrub ("skritch-skritch") + the whole town scrubbing in rhythm (on-topic, tells the story alone).
5. No hook-text box: the line-1 caption + the "GRAVEYARD 1 OF 10,000" sign.
6. Voice: "In this town, we clean graveyards with toothbrushes." (11 syllables, done by ~2.1 s); personal by ~3.5 s ("We're looking for Grandma"); the anchor by ~5 s (the recipe in her grave).
7. Sound-off test: a stranger sees a whole town brushing tombstones with toothbrushes + reads "we clean graveyards with toothbrushes" + "GRAVEYARD 1 OF 10,000" = the premise.
8. checks.txt: `star hex 0`, `star prop:toothbrush 0`, `star prop:sign10000 0`.
9. Bright frame 0: as above (gate-measured).

## Voice script (Hex; 485 words, ~2:08 at 3.8 words/s like Ep24 (485 words = 2:07); ElevenLabs Adam, speed 1.15, recorded in parts if needed, never a whole-take stretch)
Times = where each beat starts at 3.8 words/s, before pauses (FORMAT-LONG: crisis ~1:05, reveal ~1:36; ours run ~5-8 s earlier, so the tail after the reveal is ~37 s, Ep24 ~31 s).

[0:00 RULE] In this town, we clean graveyards with toothbrushes.
[0:02 ANCHOR] We're looking for Grandma. She took her cookie recipe to the grave.
[0:05 FIRST GAG] See that guy? He's been brushing the same tombstone since 1996. It's a rock.
[0:09 HEX + THE SYSTEM] My name is Hex, and there are ten thousand graveyards in our town. Nobody's ever been to a funeral.
Grandma's last words were, "Use a toothbrush. It gets in the cracks." So everybody brushes.
[0:18 FAMILY + TOWN GAGS] My dad bought an electric toothbrush. We don't have electricity, so he just goes, "Bzzzz."
Mom wants that recipe most. Everything she bakes catches fire.
A toothbrush costs a week's pay, so bristles are money. My cousin's rich. He has a hairbrush.
Mr. Lopez cheated with a power washer. He washed the names off three graveyards. He's in jail.
Every toothbrush in town comes from Mrs. Bristle's shop. She never cleans graves. She says her knees are three hundred years old.
Every brush comes with a free cookie. Our mayor buys forty toothbrushes a day. He doesn't brush. He just really likes the cookies.
[0:45 HEX'S STAKE] And me? I've got the worst toothbrush in town. Three bristles. Larry, Barry and Gary.
And my best friend is Steve. He's a tomato the size of a pea. He's flat. Long story.
Every night I tell them all, "Hold on, guys."
[0:56 THE CRISIS] Last week, we reached the very last graveyard. The mayor said, "Every toothbrush in town. Tonight."
The whole town brushed at once. Dad went bzzzz. Mom went in circles. They let Mr. Lopez out to help.
For three days, bristles fell like snow. Mrs. Bristle sold out in an hour.
We cleaned every grave but one, and every toothbrush in town was bald.
Then the whole town looked at Larry, Barry and Gary.
[1:16 THE CHASE] I ran. The whole town ran after me, and Dad went bzzzz the whole way. Up the hill, to the very last grave.
[1:22 THE CHOICE] I brushed. Larry fell out. Then Barry.
Gary held on.
But moss was still stuck in the letters. Steve looked at me. I looked at Steve. Steve nodded.
He's flat, so he slid right into the cracks.
[1:31 THE REVEAL, 2 LAYERS] The tombstone said, "Not dead. Gone to work."
The whole town turned around. Mrs. Bristle winked from her shop door. "Gets in the cracks, dear."
Mrs. Bristle was Grandma. She's three hundred and forty.
She'd been selling us toothbrushes for three hundred years. Every grave was empty. She built them to sell toothbrushes.
And the free cookie with every brush was the recipe. We'd been eating it every day.
She was waving one at me in the very first shot.
[1:52 CALLBACKS + LAST TWIST] The rock guy is still brushing. He says it's a nice rock.
Mom asked Grandma for the recipe. Grandma said, "Buy a toothbrush."
Gary's in a frame on my wall. Steve's still a little mossy. He's not talking to me.
And this morning, Grandma opened a shovel shop. She says Grandpa took his pizza recipe to the grave.

## The picture (key shots; the build chat makes ~80, one per line, every noun its own shot)
- **Frame 0:** see the package above. Optional (decide at the shot plan): flat Steve sitting on the toothbrush handle, a nod for Ep24's viewers, only if frame 0 stays ONE clear idea. **The clue:** in the back, the little BRISTLE'S shop (sign "BRISTLE'S TOOTHBRUSHES · EST. 1726"),
  old Mrs. Bristle in the door waving a cookie. In the open, off-centre (`hq/STYLE-GUIDE.md` goopie point 3).
- "We're looking for Grandma": Mom + Dad scrubbing side by side, close, determined; then an old painted portrait of Grandma in a frame (young, apron, a cookie in her hand, the same wink).
- "She took her cookie recipe to the grave": a cartoon insert, a tombstone with a cookie + "RECIPE" carved, the town gasping (a close face).
- The rock guy: a long grey beard (Ep24's 1996 guy), brushing a plain round rock in the grass; a calendar "1996".
- "ten thousand graveyards" (0:09-0:11, still inside the first 10 s): Hex close in the foreground, the camera rising behind him over endless rows to the hills; "funeral": an empty church with a "FUNERALS" sign and cobwebs.
- Grandma's last words: the portrait again, a speech-bubble insert. "So everybody brushes": a wide of the town brushing, kids, dogs with brushes in their mouths.
- Dad: an electric toothbrush, Dad holding it to a tombstone, cheeks puffed, "BZZZZ". Mom: her oven on fire, Mom with a fire extinguisher, sad cookies.
- Money: a price board "TOOTHBRUSH: 1 WEEK'S PAY"; the cousin in a top hat holding a hairbrush like a crown.
- Mr. Lopez: a power washer, three blank tombstones, then Lopez behind bars with the washer hose.
- Mrs. Bristle's shop: shelves of toothbrushes, a cookie jar on the counter; she rubs her knees in a rocking chair; the mayor walks out with 40 toothbrushes and a cookie in his mouth.
- Hex's toothbrush: an extreme close-up, three bristles with tiny name tags (LARRY, BARRY, GARY). Steve (Ep24's pea-sized tomato, big cartoon eyes, now flat as a coin)
  on Hex's palm; "Long story." = a 1-second flash of Ep24's squash (Hex sitting on him). Hex in bed whispering to the toothbrush and Steve.
- The crisis: the mayor with a megaphone; the whole town scrubbing at once (wide); bristles falling like snow; bald toothbrushes held up in a row; every face turns to Hex.
- The chase: Hex running uphill through graves, Dad behind him buzzing his lips, the mayor, Mom, Lopez in prison stripes.
- The choice: music stops; Hex brushes; Larry falls (a tiny "plink"), Barry; Gary bends, holds. Moss still packed in the carved letters (close-up);
  Steve and Hex look at each other (two close-ups), Steve nods; flat Steve slides into the letters like a card and scrapes them clean, letter by letter.
- The reveal: the moss falls away: "NOT DEAD. GONE TO WORK." (carved, readable); the whole town turns; Mrs. Bristle winks in her shop door; the portrait cross-fades into her face;
  a shot of an empty grave being lifted (nothing under it); a giant pile of toothbrush receipts; the cookie close-up; a replay of frame 0 with the cookie circled. Grandma's wink lands on Steve ("Gets in the cracks").
- The end: the rock guy still brushing his rock, smiling; Mom at the counter, Grandma pointing at the toothbrushes; Gary in a gold frame over Hex's bed, Steve beside it with moss on his head, arms crossed, turned away;
  last shot: a new shop sign "BRISTLE'S SHOVELS", Grandma waving a shovel, the whole town lined up. Hard cut.

## Planted clues (rewatch)
1. Mrs. Bristle waves a cookie behind Hex in frame 0, and her shop says EST. 1726.
2. "Nobody's ever been to a funeral." (every grave is empty)
3. Grandma's portrait has the same wink, apron and cookie as Mrs. Bristle.
4. Mrs. Bristle never cleans graves; "her knees are three hundred years old".
5. The free cookie the mayor buys 40 toothbrushes a day for (the recipe was in plain sight).
7. Mrs. Bristle sells out in an hour while the town goes bald (she profits from the quest).
6. Grandma's last words "It gets in the cracks" pay off twice: flat Steve gets in the cracks of her tombstone, then Mrs. Bristle says "Gets in the cracks, dear."
Callbacks: the rock guy, Dad's bzzzz, Mr. Lopez, the cookies, Gary, Steve ("He's not talking to me.", his Ep24 line); line 1 (graveyards + a tool + a recipe in a grave) -> the last line (a shovel shop + Grandpa's pizza recipe).

## Characters + models
Hex (a cleaning outfit: yellow gloves, blue apron, knee pads, HEX on his chest), **Steve** (owner, 20 Dec 2026: "add steve to the story"; Ep24's tomato, flat since Ep24: a breakout character back in a new standalone story, rule 17; a stranger needs nothing from Ep24), Mom, Dad, Mrs. Bristle = Grandma (Ep24's Grandma model + a cardigan and a flour apron),
the mayor, Mr. Lopez, the rock guy (Ep24's bearded 1996 guy), the rich cousin (top hat), extras in bright cleaning colours. Props (kit shapes, data): tombstones (rows, some mossy),
toothbrushes (handle + bristle block; Hex's with 3 bristles), an electric toothbrush, a power washer, a hairbrush, cookies, a cookie jar, the shop, a church, shovels, a portrait frame.
A new world on empty land (a sunny valley of graveyards + the shop), built like Ep24's.

## Music + sound
`numbers` (the channel's own song, 175 s, so it covers ~2:05 without a loop; Ep24's warm light-comedy bed). It stops dead for "Gary held on." (2 s of silence,
one tiny bristle creak), comes back on "Under the moss", stops for "Mrs. Bristle was Grandma." (a single cookie crunch) and before the last line.
Same copyright note as Ep24 (over 60 s): upload Private first, read the Checks; `USE_SONG = False` is the fallback. SFX: scrubbing on every brush shot,
Dad's bzzzz, a fire whoosh (Mom), a power-washer blast, a jail clang, a cookie crunch, bristles plinking, a stone grind, the whole town gasping.

## Cover
Hex shocked, holding his 3-bristle toothbrush in front of the endless rows of tombstones; text "10,000 GRAVEYARDS / 1 TOOTHBRUSH" (yellow/white Anton, black outline). Never the twist.

## Scores (honest, by the rubric in `hq/script-school/PROCESS.md`; the cold-viewer test first)
- **Cold viewer at 2 s:** "In this town, they clean graveyards with toothbrushes": the exact premise, shown in frame 0. At 5 s: they're looking for Grandma's grave, it has her cookie recipe.
- **HOOK TEST 3/3:** (1) the plain fact by ~2.1 s (11 syllables); the long format's line 1 is the rule alone, like Ep24's, and its goal lands at 5 s;
  (2) personal by ~3 s ("We're looking for Grandma"); (3) no "?" in the first 5 s ("See that guy?" starts at 5.3 s).
- **Quality 95:** cold open 20 · build 14 (7 gags, exact numbers, a new beat every 3-5 s; the middle gags sit side by side more than they climb) · setup 15 (7 plants, all paid; Grandma's "gets in the cracks" pays off twice, through Steve)
  · twist 18 (reframes the town: the 300-year quest was Grandma's toothbrush business, the graves are empty, the recipe was the free cookie; some viewers will guess Mrs. Bristle before the reveal)
  · ending 10 (lands on the payoff, 4 callbacks, the last line echoes line 1 with a new grave + a new tool, hard cut) · tight 9 (485 words, slop clean) · feeling + sends 9 (Gary + Steve's nod; "send it to the grandma who always gives you a cookie").
- **Uniqueness 96:** premise 40 (ytcheck, 4 queries: nobody cleans graveyards with toothbrushes; the 3 closest: "Grandma Has INFINITE Teeth", "We Wash the Clothes of the Dead",
  "Whatever You Promise at a Grave Comes True") · twist 27 (the quest-giver alive and selling the tools: "sell shovels in a gold rush"; the "boss is a fraud" kind goopie uses, never this skin)
  · details 19 (bzzzz Dad, a hairbrush = rich, Larry/Barry/Gary, flat Steve in the cracks, NOT DEAD. GONE TO WORK.) · ours 10 (no giant world, a new twist kind after Ep22-24).
- **2-sec 9/9** (package above). **Story tests 9/9:** a saying made literal ("took it to the grave") + a grandma habit (scrubbing the cracks with an old toothbrush); the town runs on it
  (jobs, money, the rich, a cheater, the mayor); the goal at 5 s; Hex has the worst tool and acts (runs, brushes); the twist reframes the town with 7 clues; the stranger's reaction: "ha, she was selling the toothbrushes!";
  callbacks + a new scam; ours; told as a tour then "Last week,".
- **Weak spots (honest):** the clues are strong, so a sharp viewer may call Mrs. Bristle at ~0:45 (that becomes comments, but it can cost a little at the reveal);
  the frame-0 object is a crowd + a toothbrush, not one giant object with a word (the "GRAVEYARD 1 OF 10,000" sign carries the word).

## Allowed contacts (allow.txt, every one intended and limited to its shot's frames)
- Bedroom, frames 1660-1760 and 3620-3730: Hex sits on his bed (blanket, pillow, lamp) and talks to Steve the rock (sitting / hovering / touching the bedroom).
- Hill, frames 2445-2830: Hex climbs the ramp and stands on top of the hill (the checker does not know the ramp is a surface: "hovering").
- Rocker, frames 1150-1300 and cookie bites 1365-1410: Grandma rocks in her rocker and holds the cookie jar scene's cookie; the mayor bites a cookie.
- Kitchen 750-790 and washer 925-1035: Mom's kitchen props in her hands; Lopez's washer scrubs him at the sink.
- Held props sit in the fist (the grip is inside the hand): Steve on Hex's palm 1570-1650, the mob's brushes 2355-2396, the megaphone 1835-1870, Hex's brush 2335-2395 / 2450-2505, the town's cookies at the mouth 3310-3355, Mrs. Bristle's recipe cookie in her raised hand 3360-3420.
- Last stone, frames 2495-2540 and 2735-2785: Hex reaches the very last stone; Steve slides into its carved cracks.
- The plug sticks in the grass (610-642), the bald brushes land in the dirt (2254-2262), the stack of bristles tumbles onto the mayor (1350-1370).
