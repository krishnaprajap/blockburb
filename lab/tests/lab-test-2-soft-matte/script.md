# LAB-TEST 2: Soft Matte 3D, "I Ate Her Dead Husband's Dinner" (DRAFT, NOT APPROVED)
Style: **Soft Matte 3D** (`lab/styles/matte.js`, concept still `lab/styles/stills/matte.jpg`): soft family-film 3D, a pendant lamp and the moon as the lights. Niche: family storytime / wholesome-emotional.
**Status (8 Dec 2026): script draft for the owner. Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** I Ate Her Dead Husband's Dinner
**Length:** 165 spoken words = about 57 s at 2.88 words/s (gate max 59.5 s).
**Narrator:** Ben, about 11, the boy next door. His name is only heard once, from her ("61 nights, Ben"). Not Hex, and nobody from EU or TOWN.
**Voice:** a new **Voice Design** voice, "Ben" (free plan: it costs only the preview credits). The prompt and preview text are in `## ElevenLabs Voice Design` below. Use it on **Eleven v4**.
voice.py keeps his natural pitch (`--pitch 0`) and only speeds him up to fit 55-59 s.
**Hook (everything said in the first 5 s):** "Never eat your neighbor's dead husband's dinner. Nobody touches it. Except me. 61 nights." = **70** on hookscore (gate floor 65).
The first sentence is a plain-fact warning (like v1.01's "Never look at your shadow after midnight."): 7 words, no question, no "If".
**Cold-viewer test (2 s):** "An old lady cooks dinner for her dead husband, and this kid is eating it" (voice + frame 0: a boy stuffing his face at a place card that says ARTHUR + hook text HE DIED 9 YEARS AGO) = the exact premise.
**Question only the end answers:** how has she not caught him in 61 nights?
**Plants (look like details or jokes):** the plate is his favourite (mac and cheese); a juice box ("Bold, for a dead guy"); the back door is always open; a sweater in his size. In the picture only: a note in his own dark kitchen ("Night shift. Love you. Mom").
**Twist:** she knew from night one. There was never a plate for Arthur: she cooked for the hungry kid next door and let him think he was sneaking it, so he never had to ask.
**Last line echoes the first:** "Never eat your neighbor's dead husband's dinner." -> "...Knock first." Hard cut; it loops back to frame 0, which on a rewatch is the ending (the two of them in her kitchen).
**Angle (the gap):** the family storytime Shorts that break out are parent-and-kid stories ("Daddy's girl for 3 seconds", "mom's pancakes"). This one opens on a funny crime anyone stops for (a kid eating a dead man's dinner) and flips it into a neighbour's quiet kindness, in a soft 3D look instead of AI-made family clips.
**Sends:** to a grandma or neighbour "this is you", to the person who fed you when you were a broke kid or student, to a mom who works nights.

## Voice script
Never eat your neighbor's dead husband's dinner. Nobody touches it. Except me. 61 nights.
She's cooked for Arthur for 9 years.
Everyone says she's lost it.
She still buys him the newspaper. Zero pages read.
She plays cards with his empty chair. He's up 400 to 6.
She yells at it for snoring.
Night one, I was starving. Her back door was open.
His plate was mac and cheese. My favorite.
And a juice box. Bold, for a dead guy.
Monday, his plate came with a napkin.
Tuesday, a note. Chew slower, Arthur.
Wednesday, a sweater on his chair. My size.
Thursday, no plate. Just her porch light on.
Friday, she opened her front door before I knocked.
"61 nights, Ben. Took you long enough."
On her fridge: Ben. No onions. Mac and cheese. Mom works nights.
The juice box. The open door. The sweater.
There was never a plate for Arthur. It was always mine.
Never eat your neighbor's dead husband's dinner. Knock first.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design)
Prompt:
A boy about 11 years old with a bright, cheeky American voice that has not broken yet. He is confessing a funny secret about the old lady next door: quick and deadpan, a little guilty, with a smirk in his voice on the jokes, then soft and close to tears at the end. Natural and real, close to the mic, not cartoonish, not squeaky. Perfect studio audio quality.

Preview text:
Never eat your neighbor's dead husband's dinner. Nobody touches it. Except me. Sixty-one nights. His plate was mac and cheese. My favorite. And a juice box. Bold, for a dead guy. There was never a plate for Arthur. It was always mine.

Pick the most natural kid of the 3 previews (Regenerate if none fits) and save it as "Ben".
If Voice Design won't make a kid, or all 3 sound fake, use this prompt instead (same preview text):
A young teenage boy, about 13, light and boyish, with a cheeky, deadpan American voice. Quick and natural, a smirk on the jokes, soft and emotional at the end. Close to the mic, not cartoonish. Perfect studio audio quality.

## ElevenLabs paste (Ben = the Voice Design voice, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
```
Never eat your neighbor's dead husband's dinner. Nobody touches it. Except me. 61 nights.
[deadpan] She's cooked for Arthur for 9 years.
Everyone says she's lost it.
She still buys him the newspaper. Zero pages read.
She plays cards with his empty chair. He's up 400 to 6.
She yells at it for snoring.
[quietly] Night one, I was starving. Her back door was open.
His plate was mac and cheese. My favorite.
[smirking] And a juice box. Bold, for a dead guy.
Monday, his plate came with a napkin.
Tuesday, a note. Chew slower, Arthur.
[nervous] Wednesday, a sweater on his chair. My size.
Thursday, no plate. Just her porch light on.
Friday, she opened her front door before I knocked.
[warm old-lady impression] "61 nights, Ben. Took you long enough."
[softly] On her fridge: Ben. No onions. Mac and cheese. Mom works nights.
The juice box. The open door. The sweater.
[holding back tears] There was never a plate for Arthur. It was always mine.
[small smile] Never eat your neighbor's dead husband's dinner. Knock first.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-4.5 s: frame 0 = Ben in the dead man's chair, cheeks full of mac and cheese, fork frozen, eyes on the camera; a place card ARTHUR and a juice box by the plate; behind him, soft in the blur, the old lady at the stove with her back turned. Warm pendant lamp key, blue moon rim from the window, camera pushing in. Hook text HE DIED / *9 YEARS* AGO. Sound hit at 0: fork on plate + a stove-top sizzle.
- [PROOFS] 4.5-17 s: her table set for two, Arthur's photo (moustache, cardigan). The newspaper insert, still folded, a stack of 9 years of them. Cards with the empty chair, a score pad "ARTHUR 400 / ME 6". She waves a spoon at the chair (snoring).
- [CLUES] 17-26 s: Ben's own kitchen, dark and cold: an empty fridge and a note "Night shift. Love you. Mom" (picture only). Over the fence, her back door ajar and warm light spilling out. The plate, the juice box ("Bold, for a dead guy": Ben toasts the photo).
- [COUNTDOWN] 26-36 s: big day tags. MONDAY a folded napkin. TUESDAY a note in her handwriting "Chew slower, Arthur." WEDNESDAY a sweater on the chair back, small, Ben holds it up: his size (worried face). THURSDAY the empty table, the back door shut, and at the front of her house the porch light on.
- [FLIP] 36-52 s: music cuts. Friday: her front door opens before Ben's knuckles touch it; her face, a small smile. "61 nights, Ben." Insert: the fridge list (BEN / NO ONIONS / MAC + CHEESE / MOM WORKS NIGHTS) under a magnet. The clues back in quick cuts (juice box, the door left open, the sweater). "It was always mine": Ben's face, teary, then a grin.
- [ECHO] 52-57 s: the frame-0 shot again, but now she turns from the stove with a second plate and sits down across from him. Last line, hard cut.

## Music
`comfort_chain` (A major, soft warm lo-fi): a cosy night kitchen and a light, cheeky crime. It sits under the hook, the proofs, the clues and the countdown
(the file starts at its first downbeat, 2.17 s, so there's no silent lead-in), cuts to silence on "Friday, she opened her front door", and comes back on the
downbeat under the echo line, so the loop back to frame 0 has no gap.

## Pre-flight (PROCESS.md)
- [x] First sentence = plain-fact warning (no `?`, no "If"), 7 words, passes the cold-viewer test.
- [x] Frame 0 = one big idea (a kid eating a dead man's dinner) + a strong face + 5 words of hook text that complement the voice + a sound hit.
- [x] 165 spoken words, about 57 s.
- [x] Exact numbers (61 nights, 9 years, zero pages, 400 to 6), 3 proofs, a Monday-to-Friday countdown, 3 plants listed back, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, first 5 s = 70 on hookscore.
- [x] Sends: grandma / neighbour / mom who works nights / anyone who was fed as a broke kid.

## Weak spots (honest)
- The first sentence has 11 syllables and must end by 2.2 s. Spoken at a natural, quick pace it takes about 2.1 s. If the take is slow, voice.py's speed-up should bring it in. If it doesn't, re-record only that line, a bit faster.
- The hook only scores 70 if "61" is spoken before 5.0 s (it's word 12 of 13, so it should be). Without it, it's 61.
- "Chew slower, Arthur" lets sharp viewers guess she knows. That's on purpose: they stay to see how it lands, and it pays off on a rewatch.
- A kid voice from Voice Design can sound fake. The backup prompt (about 13) is above.
- The soft-3D family niche is crowded with AI-made channels. This test is there to see whether quality and a twist stand out.
