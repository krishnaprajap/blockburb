# TOWN-TEST 2: We Live Inside a Snow Globe (the owner's pick, 12 Dec 2026)
**Status:** SCRIPT OK'd by the owner (12 Dec 2026: "ok script is good, use same song" = TEST 1's Jingle Bells Funk). Santa painted from
the owner's photo (`santa.glb`). The owner's voice is in (`work/voice_owner_original.mp3`, measured below). BUILT in the script chat (owner, 12 Dec 2026:
"stick to what we planned here dont mix them / now make the video"): story.js, audio_v001.py, episode.json, checks.txt, allow.txt. Stills gate:
every picture check GREEN; hookcheck flagged the 11 s between "flying." and "AGAIN!" as dead air -> **the owner cut "AGAIN!" (12 Dec 2026,
"Cut AGAIN!")**: the voice is lines 1-3 only (0.02-4.96 s); at the end the town just waves up at him and he shakes it again.
**13 Dec 2026: DESIGNED FOR 80-90% STAYED TO WATCH (next section): a new Sonnet chat builds the gate's frame-0 check, then restages it bright;
the 12 Dec stills gate GREEN no longer counts. Waiting for the owner's 2-line re-record (section point 6).**
**What it tests:** TEST 1's format (a ~17 s phonk loop with the monster, 10K+ views) + a world like the shark's-mouth reel the owner
loved + Santa, his sleigh and his reindeer, made for kids. Log "stayed to watch" in `hq/ANALYTICS.md` with the tag [test-dance].

## 🎯 DESIGNED FOR 80-90% STAYED TO WATCH (owner, 13 Dec 2026)
The owner: "from the next video apply all this, i want to see an engagement of near 80 to 90 in the next video ... mention in that script that
this is designed to go near 80 to 90%". **This is that video: designed for 80-90% stayed to watch.** Every video so far sat at 61-67% (Sorry About
My Son 63.6%, its frame 0 49% near-black night sky). The swipe happens in ~1 s, so this build changes the first second (CLAUDE.md rule 15,
`hq/MISTAKES.md` F6, `hq/ANALYTICS.md` "The 61-67% wall"). It replaces the 12 Dec night look everywhere below.
1. **A bright snowy day, not night.** Inside the globe: Christmas Eve in full sun, a clear blue sky through the curved glass, white snow, the string
   lights still on; `H.day()` + `H.mood("day")`, graded up until the stills measure. Outside: a bright, cosy room, daylight pouring through a big
   window onto the shelf (not the dark fairy-light room); the monster lit by the window + a warm rim.
2. **Frame 0 = Hex alone, close + centred:** chest up, face mid-frame (~0.25-0.5 of the height: under the app's top bar, above the captions),
   eyes wide, mouth open, looking up. Behind him the sunny snowy street under the glass dome, and at the top the monster's long charcoal fingers
   closing over the glass (fingers only, never his dark face: no big dark shape). Snow falling, a push-in, the glass creaking.
3. **Hex dressed for the globe** (face, hair, plaster + chain stay; per-story clothes, `hq/STYLE-GUIDE.md` 4): a bright red puffer jacket with white
   trim, a green scarf, light-blue jeans, white sneakers, his Santa hat. No black hoodie: in a close-up it is the biggest dark patch on screen.
   Mom, Dad, Nana and the girl in bright winter colours too.
4. **No hook-text box.** The burned-in caption of line 1 carries the words from frame 0; nothing covers the glass, the fingers or Hex's face.
5. **Measured, not judged:** frames 0-59 (the first 2 s) at mean luma 130+, near-black (luma < 40) 8% or less, colourfulness 70+ (the 38 viral
   frame 0s: 153 / 0% / 87). The gate check is built first and planted in the selftest (MISTAKES F6). `star hex 0` + `star lanky 0` stay.
6. **The world + its danger in the first sentence** (the one open box of 12 Dec). The owner re-records the voice as 2 lines, one take, same voice:
   > **In this town, something shakes our snow globe.** *(the drop)* **Every Christmas Eve, even Santa goes flying.**
   Line 1 = 8 words, ~1.7 s at the 12 Dec take's pace (the gate's limit 2.2 s); "our" = personal from the first second; the anchor ("something":
   what is it?) lands at once and the bar-8 reveal answers it. Then HOOK TEST 3/3 + 2-sec 9/9. Keeping the 12 Dec take = 2/3 + 8/9.

## The owner's choices (12 Dec 2026, word for word)
- "write a similar reel to this we want a reel again to go 10k ... keep aside the 14 video ideas / lets do this first"
- (a dad-vs-monster dance-off was rejected: "nah bro something more good this is garbage"; of 3 new pitches the owner picked the snow globe)
- "make in this town we live inside a snow globe more interesting and fun so that kids enjoy it seeing"
- "use the above refrence as santa make exactly the same as the photo and i have gievn the reindeer and the sleigh and santa use that
  to make the script more interesnting and engageng"

## The models (sent by the owner, 12 Dec 2026; in this folder)
- `santa.stl`: the owner's blocky Santa figure (Blender export, 94,264 triangles, 1.9 tall, Z up, one mesh, no colours; sculpted beard +
  moustache, round nose, closed eyes). Source + licence unknown (the link was asked for).
- **`santa.glb` = the one to use** (12 Dec 2026): `santa.stl` painted from the owner's photo `santa_reference.webp` by `paint_santa.py`
  (red suit + hat, white fur + beard + eyebrows, skin face + ears, salmon nose, black belt, gold buckle with a dark centre, slate gloves +
  boots, an open mouth; **open eyes added** as in the photo: brown irises, highlights, lid arcs, lashes). Split into 6 posable nodes:
  `body` (origin at the feet) > `head` (neck), `armL`/`armR` (shoulders), `legL`/`legR` (hips); Y up, face toward +Z, 1.9 units tall:
  scale to Santa's height in town units. Vertex colours, flat shading. Preview vs the photo: `santa_preview.jpg`.
- `sleigh.glb`: "Santa Claus's Sleigh" by unleasharun (Sketchfab), **CC BY 4.0**: red sleigh, gold runners, a seat, a sack + presents,
  a lantern. Static. Its 9 textures shrunk 2048 -> 1024 px (`shrink_glb.py`: 18 MB -> 3.5 MB, looks the same).
- `reindeer.glb`: "Animated Deer | Blockbench" by 3DartSam (Sketchfab), **CC BY 4.0**: a blocky deer with antlers, 8 animations
  (idle, idle2, walk, attack, jump, warning, running, death).
- CC BY = credit both in the description (the post pack does it). The monster: TEST 1's (`../town-test-1-jingle-phonk/monster.glb` + rig).

## Voice script (19 words; the owner records it like TEST 1)
> In this town, we live inside a snow globe. *(the drop)* Every Christmas Eve, somebody shakes it. Even Santa goes flying.
> ~~*(at the end, when the monster peeks in)* AGAIN!~~ CUT by the owner, 12 Dec 2026 (not placed in voice.wav)

- Line 1 is the owner's own line. It must end by 2.2 s (the gate): fast, no pause after "town".
- "Every Christmas Eve, somebody shakes it.": a little spooky, lean on "somebody".
- "Even Santa goes flying.": laughing.
- "AGAIN!": shouted, thrilled, like a kid getting off a ride.

## The owner's take (12 Dec 2026): `work/voice_owner_original.mp3`, untouched
5.93 s, mono 44.1 kHz, peak -3.1 dBFS, clear. All 4 lines in one take (Whisper base.en + the energy gaps):
- line 1 "In this town, we live inside a snow globe." 0.02-1.72 s: **"globe." ends ~1.65-1.72 s (the gate's limit 2.2 s: OK at x1.0, no speed-up)**;
  a 0.22 s pause after "town," (0.42-0.64 s): cut it to ~0.06 s like TEST 1 (PROCESS box 6), in silence only.
- line 2 "Every Christmas Eve, somebody shakes it." 2.04-3.57 s · line 3 "Even Santa goes flying." 3.85-4.95 s
- line 4 "AGAIN!" 5.15-5.66 s (only 0.2 s after "flying": split it there and place it on bar 8).
- Split points (mid-silence): 1.88 s, 3.71 s, 5.05 s. Never stretch past x1.08 (`hq/MISTAKES.md` I1); TEST 1's `fit_voice.py` is the model.

## The story in one breath
Our town is inside a snow globe. A giant hand grabs it and the shake throws everyone around: the family, Santa, the reindeer, the
presents. It's chaos, until the shaking falls into the beat and everyone starts dancing. The pull-back shows who shakes it: TEST 1's
monster, in headphones, dancing to phonk. He peeks in, the whole town shouts "AGAIN!", and he shakes it again (the loop).
**The twist:** the scary shake is the town's favourite Christmas ride.

## 2-SECOND PACKAGE (13 Dec 2026, the 80-90% design: 9 boxes)
1. [x] **Frame 0 = the strange thing itself, big:** the snowy town under a glass dome in full sun, giant charcoal fingers closing over the glass.
2. [x] **A face reacting at frame 0:** Hex alone, chest up, centred, eyes wide, mouth open, looking up.
3. [x] **Moving at frame 0:** the fingers closing, snow falling, a push-in; at ~1.4 s the cut outside: the globe on a sunny shelf, lifted.
4. [x] **On-topic sound at 0.0 s:** the snow globe's music box (Jingle Bells, tinkly) + the glass creaking under the fingers.
5. [x] **No hook-text box:** the line-1 caption carries the words from frame 0.
6. [x] **Voice (with the re-record):** "In this town, something shakes our snow globe." = the world + its danger in ONE sentence by ~1.7 s,
       personal ("our") from the first second, the anchor at once. (With the 12 Dec take: open, the danger comes at ~3.6 s.)
7. [x] **Sound-off:** frame 0 + the caption = "these people live inside a snow globe, and a giant hand is grabbing it".
8. [x] **The gate proves it:** `checks.txt` = `star hex 0` + `star lanky 0` (+ TEST 1's `nosay "update"`, `absent patch all`).
9. [x] **BRIGHT FRAME 0:** frames 0-59 at luma 130+, near-black 8% or less, colourfulness 70+, measured by the gate (built first).

## HOOK TEST 3/3 with the re-record (2/3 with the 12 Dec take)
1. [x] The first sentence = the world + its danger as plain facts, done by ~1.7 s.
2. [x] A personal stake by ~5 s: "our" from the first word after "In this town", and an exact time: Christmas Eve (~2.5 s).
3. [x] No question anywhere.

Cold-viewer test: after 2 s a stranger knows "these people live inside a snow globe, and something giant is shaking it". Plain fact, no riddle.
(The shark's-mouth reel the owner loved opens the same way: the world first.)

## The picture (TEST 1's track: 129 BPM, a bar = 1.86 s, the drop at ~1.9 s; 8 bars + the hit = ~17.3 s)
Christmas Eve (13 Dec 2026: in bright daylight now, not at night: the 80-90% section wins over this table): the TEST 1 street under a glass dome, snow, string lights. The cast: Hex, Mom, Dad, Nana, the ginger girl
(TEST 1's family) + Santa, his sleigh, 4 reindeer + the monster outside. Every shot moving (style 2); a new gag on every bar.

| when | picture | sound |
|---|---|---|
| 0.0-1.4 FRAME 0 | Inside: Hex big, looking up in shock. Above him the glass sky, and the giant hand closing around it. | music box + glass creak; line 1 |
| 1.4-1.9 | Outside: the snow globe on a shelf, our town glowing inside. The hand lifts it (no face; a headphone cable swings past). | glass clink, whoosh |
| bar 1 | THE DROP. THE SHAKE: the street lurches, snow blasts up, everyone flies off their feet. Hex grabs a lamp post; Mom grabs his ankles, Dad grabs hers: the whole family flaps like a flag. | the drop + a big rattle; line 2 |
| bar 2 | Santa's sleigh tumbles across the sky, reindeer upside down. BONK, BONK, BONK, BONK: the 4 reindeer hit the glass sky one per beat, faces squished. | 4 glass dings, in key; line 3 |
| bar 3 | The presents fly out of the sack, one landing per beat: down a chimney, into Nana's arms, into the girl's hands... and Dad lands head-first in a chimney, legs kicking. | thunk, plop, catch, BWOMP |
| bar 4 | The globe tips over. Everyone slides down the street in a tangle (family, Santa, reindeer, presents) and piles up against the glass wall: faces squished on it, seen from outside. | slide whoosh, glass thud |
| bar 5 | It tips back. Everyone slides the other way into a big snowbank. Santa pops out on top, beard full of snow. | snow poof |
| bar 6 | The shaking goes left-right on the beat: everyone slides left, right, left, right in sync. Santa notices it's a beat and starts dancing for real. | music |
| bar 7 | Everyone dances (TEST 1's vibe): the family, Santa, the reindeer up on their back legs, Dad's legs in the chimney kicking to the beat. Nana sips her cocoa. | music |
| bar 8 | THE REVEAL: the camera pulls out through the glass. Outside: the monster from TEST 1 in big headphones, dancing, the globe in his hands. He lifts it to his huge eye and peeks in. Inside, everyone waves up at him. | the music opens up (muffled inside the globe until now); "AGAIN!" |
| THE LAST HIT | He nods and shakes it again: everyone flies up, cheering. Hard cut, back to frame 0. | the last hit, ringing out <= 0.6 s (the gate) |

**Why the ending works:** "somebody shakes it" (the threat) is answered on the last bar (him), and the twist flips it: it's a ride,
and they want more. "AGAIN!" + his shake + the hard cut make the loop the joke, so a rewatch is literally "again".
**Plants (a rewatch pays):** (1) every shake lands on the beat (somebody out there is dancing); (2) Nana sips her cocoa the whole
time, never scared (she's done this every year); (3) at 1.4 s the hand is the monster's long charcoal fingers + a headphone cable.
**For TEST 1's viewers:** it's him again, and this time he's the DJ of the whole town.

## What I need from the owner
1. ~~The Santa photo~~ received (12 Dec 2026) and Santa painted to match it (`santa.glb`). Still useful: the link where he came from (licence).
2. **The voice:** the 4 lines in your own voice, like TEST 1.
3. **Music:** TEST 1's Jingle Bells Funk again (we have it; it's the monster's song now). Send another Christmas phonk only if you want a different one.

**Nothing else.** The snow globe, the headphones, the presents and the chimneys get built in code.

## Build notes (for the staging chat)
- **The globe:** a glass dome over a round piece of the TEST 1 street (radius R). Inside shots = the real town. Outside shots: hide
  everything past R, give it a round snowy ground, a wooden base with a brass plate (BLOCKBURB, never mirrored), and scale the monster up
  until the globe fits in his hands. Outside world: a dark room with warm fairy-light bokeh, a warm key + a cold rim on him.
- **The pull-out (bar 8)** is the hardest shot. Fallback: a hard cut on the downbeat from inside to outside, then a push-in to his eye.
- **The shake:** camera shake + tilt on the beat, everything loose flying (presents: `S.physics`; people: keyed arcs). Allowed in
  allow.txt + here: people in the air during the shake, the family chain (hands on ankles), Dad head-first in a chimney (legs only),
  faces against the glass, sliding in a pile.
- **Santa:** paint `santa.stl` by region (the owner's photo) and cut it into 6 parts at its blocky joints (head, body, 2 arms, 2 legs)
  to pose him (holding the reins, tumbling, dancing, waving). His sculpted eyes are closed (fine: he isn't a frame-0 star).
- **Reindeer:** 4 copies of `reindeer.glb`, `running` for flying, `jump` for the tumble, a custom up-on-back-legs dance; thin straps to the sleigh.
- **Sleigh:** `sleigh.glb`, scaled to ~3 m (its units are centimetres: 946 long).
- **Chimneys:** episode-only props on two roofs if the houses have none (the town stays locked).
- **Music:** the music box (our sound kit, `in_key()`) from 0.0 to the drop, then TEST 1's track from its drop: 8 bars + the hit
  (one full loop of its riff). Inside the globe the track is a little muffled (heard through glass); it opens up on the pull-out.
- **The gate (music format):** the first sentence ends by 2.2 s, no music hole over 0.8 s after it, the last hit 0.6 s or less from the end.

## As built (12 Dec 2026)
- **Frame 0 (12 Dec night version, replaced by the 80-90% design):** Hex (shocked, eyes open) in front; the monster's giant face + claws loom over the glass sky (`star hex 0`, `star lanky 0`).
  He stands behind the camera in every inside shot and is first seen whole in the bar-8 pull-out (the room turns with the camera).
- **Bar 2 "Even Santa goes flying":** Santa tumbles big through the middle, the sleigh flies the other way, ONE reindeer pinballs
  round the dome (a BONK + a ripple on the glass on every beat).
- **Music:** a music-box "Jingle bells, jingle bells" (D6, `in_key()`) + boom/glass knock at 0.0, then TEST 1's track from its drop
  at frame 57; voice pockets -14 dB; tail 0.5 s. Mix: -14.4 LUFS, -1.2 dBTP.
- **Intended contacts (allow.txt):** the monster is scaled up (one rule for every frame); the chain off the lamp post (Hex holds the lamp +
  Mom's ankles, f50-112); Dad head-first in chimney B, legs up, for the rest of the video (f190-517); Mom, Hex, the girl and Santa in the
  snowbank, Mom head-first with her legs kicking (f280-339).

## Scores (honest)
- **HOOK TEST 3/3 · 2-sec 9/9 with the 2-line re-record** (2/3 · 8/9 with the 12 Dec take). **Designed for 80-90% stayed to watch** (the target it is built for; the Studio number decides).
- **Quality / uniqueness: not scored.** The 100-point rubric is built for 55-59 s narrated stories (200-220 words, 3 clues listed
  back); a 19-word music loop can't be scored on it honestly (the same call as TEST 1).
- **Closest videos:** (1) "a town inside a snow globe" Christmas animations (pretty, nobody inside lives through the shake);
  (2) Santa's-sleigh-crash cartoons; (3) TEST 1 (ours). New here: the shake seen from inside, on the beat, Santa and his reindeer
  caught in it, and the shaker is a phonk-dancing monster the town loves.
- **Weak spots:** the danger is in sentence 2; the build is heavy (the pull-out, a gag on every bar: fallbacks above); Santa's licence is unknown.
