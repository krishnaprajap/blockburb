# TOWN-TEST 3: We Live Inside a Snow Globe (the owner's idea, 12 Dec 2026)
**Status:** SCRIPT OK'd by the owner (12 Dec 2026: "ok script is good"). Voice = the owner's fish.audio "Roblox rant" voice (like Ep04; run voice.py with `--raw`, fit with voicefit, never stretch past x1.08). **Voice IN** (12 Dec 2026, below). Next: a new Sonnet chat builds it (staging -> stills -> the owner's OK -> gate -> render). **Its own video: never mix it with TEST 2's snow globe** (the owner, 12 Dec 2026: "that is different video dont mix them").
**What it tests:** TEST 1's short music-loop format (17 s, 10K+ views, 66.7% stayed) with the leak fixed: music + motion from 0.00, the
danger on screen at frame 0, the first shake by ~3 s. Log "stayed to watch" in `hq/ANALYTICS.md` with the tag [test-dance].

## The owner's choices (12 Dec 2026, word for word where it matters)
- "in this town we live inside a snow globe and use a clear snow globe, santa, reindeer"
- "place the town inside the clear snow globe and shoot the first scene so that you can see the whole globe and town placed on a table
  inside santa home with santa holding the globe"
- "dont use the phonk use the jingle bell rock song in the background i gave you"
- "use the snow globe model i gave without the reindeer inside it remove them and place our town"
- Target: stayed to watch close to 90% (ours: 60-65%).

## Files (sent by the owner, 12 Dec 2026; in this folder)
- `snow_globe.glb` = "Deer Group - Snow Globe" by Rigsters (Sketchfab), **CC BY 4.0** (credit in the post pack:
  sketchfab.com/3d-models/deer-group-snow-globe-be3a00bbb20941e58dabeddf4b5ef48f). 27 MB. Parts (measured): `snowglobe_foot` (dark red
  clearcoat base, radius ~1.23 after the file's x0.01), `Snowglobe_glas` (sphere radius ~1.72, material `Glass`, BLEND, teal tint alpha 0.5),
  `deer_group` (the reindeer: **REMOVE**, the owner), `SnowGround` (white snow disc, radius ~1.15), 4,000 `particle.*` snowflakes with one
  10.4 s animation. **Make the glass clear** (the owner): near-colourless, low alpha, bright specular + rim highlights so it still reads as glass.
- `jingle_bell_rock.mp3` = Bobby Helms, "Jingle Bell Rock" (the owner's file, 2:24.9, 48 kHz stereo). Copyrighted like the owner's 6 songs:
  keep the video **under 60 s**. On Instagram pick the same song from IG's own music library if the upload gets muted.
- Santa = **TEST 2's painted Santa** (`../town-test-2-snow-globe/santa.glb`: built from the owner's photo, 6 posable parts, open eyes); reuse it, never rebuild. Reindeer = `../town-test-2-snow-globe/reindeer.glb` (3DartSam, CC BY 4.0, 8 animations).

## The song (measured 12 Dec 2026: Whisper word times + an onset grid, not guessed)
- **~121 BPM** (beat 0.496 s, bar 1.985 s). Intro guitar riff 0.24-4.4 s (loud) · quiet tail 4.5-6.2 s · pickup 6.25 s ·
  **singing starts 7.56 s** ("Jingle bell, jingle bell, jingle bell rock" 7.56-11.16) · "jingle bell swing, and jingle bells ring"
  11.50-15.02 · gap 15.02-15.70 · "snowing and blowing up bushels of fun" 15.70-18.94 · gap 18.94-19.76 ·
  "now the jingle hop has begun" 19.76-22.58 · gap · **downbeat 23.32 s** ("jingle bell" again).
- **The cut:** the track starts on the riff's downbeat at **1.48 s** (video 0.00 = track 1.48, so the riff plays under line 1 from frame 0)
  and ends on the 23.32 s downbeat hit, ringing out <= 0.6 s (the gate). **~22 s total.** Our 3 opening lines fill the intro, so the
  singing starts right after "present." (staging fits the exact start to the take; if the take runs short, splice out part of the
  quiet tail on a downbeat).
- Narration never sits on top of the singing: lines 4 + 5 go in the song's own gaps; the music ducks a little under each line.

## Voice script (Hex, first person; 27 words; ElevenLabs Adam, speed 1.15-1.2, ONE take)
> **In this town, we live inside a snow globe.** Every Christmas, Santa shakes it. So this year, Dad and I got him a present.
> *(later, with a grin)* Merry Christmas, Santa. *(the very end, upside down, laughing)* Worth it.

- Line 1 = the owner's own line. One breath, fast, no pause after "town": it must end by **2.2 s** (the gate).
- "Every Christmas, Santa shakes it.": flat, a little done with it (he's lived through this every year).
- "So this year, Dad and I got him a present.": sly, lean on "present" (that's the anchor: what present?).
- "Merry Christmas, Santa.": a big cheeky grin, like he's about to push a button.
- "Worth it.": laughing, out of breath.
- Leave about half a second of silence between the five lines (staging cuts them into the song's gaps). Captions: these lines only.

## The voice take (12 Dec 2026, the owner's fish.audio "Roblox rant" voice; measured with Whisper)
`work/voice_owner_original.mp3` (7.55 s, mono 44.1 kHz, untouched). All 27 words, one take:
"In this town, we live inside a snow globe." 0.00-**1.60** (the gate: <= 2.2, passes with no fitting) · "Every Christmas Santa shakes it."
2.18-3.36 · "So this year, Dad and I got him a present." 3.72-5.18 · "Merry Christmas, Santa." 5.82-6.42 · "Worth it." 6.88-7.18.
Run `python3 ../../../engine/voice.py work/voice_owner_original.mp3 --raw` (the owner's own voice: no pitch shift; never stretch it).
**Timing change from the plan:** lines 1-3 end at **5.18 s** (planned ~6.0), so the singing ("Jingle bell") must come in ~5.4 s: move the
track start or cut part of the intro's quiet tail on a downbeat. Lines 4 + 5 get cut apart and placed in the song's gaps (17.5 s, 21.1 s).

## The story in one breath
Our whole town is inside a snow globe on Santa's table, and every Christmas Santa grabs it and shakes it: the town goes flying.
This year Hex and Dad hang on through the whole shake, holding a present tagged TO: SANTA. When the snow settles they open it: a snow
globe with **Santa's house** inside. They shake it. Outside, Santa's whole house goes flying, Santa, reindeer and all, and because
he's still holding our globe, our town flies again too. Hex and Dad high-five upside down: "Worth it." Hard cut to frame 0.
**The anchor (by ~6 s):** what present did they get the guy who shakes their town? Only the last 5 s answer it.
**The twist:** the present is a snow globe of Santa's house. The town shakes back.

## 2-SECOND PACKAGE
1. [x] **Frame 0 = the strange thing itself, big (the owner's shot):** Santa's cozy home at night, fire glowing. On the wooden table, the
       whole clear snow globe with our town inside (houses, string lights, snow swirling). Santa's two big mittens close around the glass.
2. [x] **A face reacting at frame 0, eyes open:** Santa, leaning in over the globe, a huge mischievous grin, eyebrows up, eyes wide open.
       At ~1.0 s cut INSIDE: Hex big (medium close-up) looking up through the glass sky at Santa's giant face, eyes wide.
3. [x] **Moving at frame 0:** the mittens closing, the snow swirling inside, the camera pushing in; at ~1.0 s the cut inside.
4. [x] **On-topic sound at 0.0 s:** the glass clink of the mittens + a sleigh-bell shake, on top of the song's riff (music from 0.00:
       TEST 1's silent frozen opening was its leak, `hq/ANALYTICS.md`).
5. [x] **Hook text, 4 words = the danger:** `SANTA SHAKES OUR TOWN` (white / red), above the globe, below the top 8%, never over Santa's face.
6. [ ] **Voice:** the world in one sentence by ~2.0 s, "we" from the first second; the danger is in the text from frame 0 but in the
       voice only in sentence 2 (~3.5 s). Honest: the owner's line 1 has no danger in it.
7. [x] **Sound-off:** frame 0 + the hook text = "a town inside a snow globe, and Santa is about to shake it".
8. [x] **The gate proves it:** `checks.txt` = `star santa 0` + `star prop:<the globe's W.ov key> 0`, `star hex 30` (the cut inside),
       `absent patch all`, `nosay "update"`.

## HOOK TEST 2/3 (honest)
1. [ ] The first sentence is the world as a plain fact (done ~2.0 s); its consequence ("Santa shakes it") is sentence 2, done ~3.5 s.
       The hook text carries the danger from frame 0, and the first shake lands at ~3.0 s.
2. [x] A personal stake by ~5 s: "we" from the first word, "Dad and I" by ~5 s, an exact time (every Christmas).
3. [x] No question anywhere.
**Cold-viewer test:** after 2 s a stranger knows "this town is inside Santa's snow globe and he's about to shake it". Plain fact, no riddle.

## The picture (video time; the song's words in quotes)
Inside: the TEST 1 street at night under the glass dome, snow, string lights, bright warm windows. Outside: Santa's living room
(fire = the motivated warm key, a cold window rim behind Santa, the tree with fairy lights as bokeh), 2 reindeer by the fire.
Cast inside: Hex, Dad, Mom, Nana, the ginger girl (TEST 1's family, story clothes: Christmas jumpers + Santa hats). Every shot moving (style 2).

| when | picture | sound |
|---|---|---|
| 0.0-1.0 FRAME 0 | The owner's shot: the whole globe on Santa's table, town glowing inside, Santa's mittens closing on it, his grinning face leaning in. Push-in. | clink + sleigh bells, the riff; line 1 |
| 1.0-2.6 | INSIDE: Hex looks up; the glass sky curves overhead and Santa's giant grinning face fills it. Behind Hex, Dad hugs a big round present with a red bow. | line 1 ends ~2.0 |
| 2.6-3.6 | OUTSIDE: Santa lifts the globe off the table, winds up. On "shakes": SHAKE 1. | whoosh, glass rattle; line 2 |
| 3.6-6.0 | INSIDE: the street lurches, the snow blasts up, the family flies off its feet. Hex and Dad curl around the present like a football; the tag swings into view, big and readable: **TO: SANTA**. | rattle, wind; line 3 |
| 6.1-9.7 "jingle bell, jingle bell, jingle bell rock" | THE BONKS: on each "jingle bell" Dad slams into the inside of the glass, face squished, seen from OUTSIDE next to Santa's giant laughing eye. 3 bonks, 3 squished faces (Dad, Dad, Dad + the present). | 3 glass dings on the beat |
| 10.0-13.5 "jingle bell swing, and jingle bells ring" | "swing": Mom swings round a lamp post like a flag. "ring": Nana floats past upside down, sipping her cocoa, not bothered at all (plant: she's done this 80 times). | swoosh, a slurp |
| 14.2-17.5 "snowing and blowing up bushels of fun" | Santa puts the globe down. The snow settles. Everyone lands in a pile in a snowbank; Hex and Dad pop out on top, present safe. They rip the paper: inside, a **snow globe with Santa's house in it** (his cabin, chimney, a tiny Santa, 2 tiny reindeer). | paper rip, a soft "ooh" chime |
| 17.5-18.3 (gap) | Hex, close-up, a huge grin, both hands on the tiny globe. Dad's hands join. | line 4 "Merry Christmas, Santa." |
| 18.3-21.1 "now the jingle hop has begun" | They SHAKE it. OUTSIDE: Santa's whole house shakes: Santa bounces off the ceiling, the reindeer flip past, the tree tips, cocoa flies, snow puffs down the chimney. Santa clutches our globe... | big rattle, Santa's "WHOA" (an SFX, not a voice line) |
| 21.1-21.8 (gap) | ...so INSIDE, our town flies again: Hex and Dad upside down mid-air, laughing, high-five. | line 5 "Worth it." |
| 21.8 THE LAST HIT | On the downbeat: hard cut. It loops to frame 0: Santa grabbing the globe (round 2). | the hit, ringing out <= 0.6 s |

**Why the ending works:** the anchor ("what present?") is answered in the last 5 s, and the answer flips the whole video: the town
shakes back. The loop is the joke: the last frame is Santa shaken, the first frame is Santa about to shake = the war goes on forever.
**Plants (a rewatch pays):** (1) frame 0: inside the globe, a tiny round present with a red bow in Dad's arms; (2) the present is round
and the size of a snow globe from the first shot it's in; (3) Hex and Dad never let go of it while everyone else flies; (4) Nana never
spills her cocoa (she's seen 80 Christmases of this); (5) on Santa's shelf, behind him in frame 0, a row of other snow globes (other
towns: he does this to everyone).
**For kids:** Santa, reindeer, presents, snow, slapstick on every beat, and a kid + his dad pranking Santa back.

## What I need from the owner
1. **Your OK on the script** (or what to change).
2. **The voice:** the 5 lines above in ONE ElevenLabs take (Adam, speed 1.15-1.2), with a short pause between lines. Line 1 must be fast.
3. Nothing else: the song and the globe are here, Santa + the reindeer come from TEST 2's files.

## Build notes (for the staging chat)
- **Two scales.** Inside shots = the real town (a round patch of the TEST 1 street, radius R, under a glass dome built to match the
  globe's glass). Outside shots = Santa's living room built on empty land at giant scale around a scaled `snow_globe.glb`, with the
  town patch shrunk to fit its snow disc (or the inside of the globe filled with a scaled copy of the patch). Hide everything past R.
- **The globe:** remove `deer_group` (node 8 + mesh 2), clear glass (see Files), keep the base + snow disc; snowflakes = its particles or
  our own snow (its 4,000 particle nodes are heavy; drop them if they slow the render). Brass plate on the base: BLOCKBURB, never mirrored.
- **The mini globe (the present):** a second, small `snow_globe.glb` with a tiny copy of Santa's cabin + Santa + 2 reindeer inside; held with
  `H.hold()` in Hex's and Dad's hands; its tag "TO: SANTA" readable, above 0.6 height, not mirrored.
- **Santa's living room (new set, empty land):** wooden table, fireplace (the key light), a decorated tree, a window with snow (rim light),
  a shelf of other snow globes (plant 5), a rug with 2 reindeer (`reindeer.glb`, `idle`). Bright warm, not dark (TOWN daylight rule:
  the story is cozy, so warm firelight at ~130 luma on the faces).
- **The shake:** camera shake + tilt on the beat, people on keyed arcs, loose things with `S.physics`. Allowed in allow.txt + here:
  people in the air during the shakes, faces squished on the inside of the glass, the pile in the snowbank, Hex + Dad holding the
  present together, the high-five, Santa's mittens on the globe, Santa bouncing off his ceiling.
- **Santa's face** must have open eyes at frame 0 (the `star` rule): the painted `santa.glb` has them.
- **Music (music format, like TEST 1):** the track from 1.48 s, lines 1-3 over the intro, lines 4-5 in the song's gaps (17.5 s + 21.1 s,
  measured from the Whisper times above), a light duck under each line, the last hit at the 23.32 s downbeat. Gate: the first sentence
  ends by 2.2 s, no music hole over 0.8 s, the last hit 0.6 s or less from the end, the 6 shake SFX in key (`in_key()`).

## Scores (honest)
- **HOOK TEST 2/3 · 2-sec 7/8:** the owner's line 1 is the world, not the danger; the hook text and the first shake (3.0 s) carry it.
- **Quality / uniqueness: not scored**, the same call as TEST 1 (the 100-point rubric is for 55-59 s narrated stories; a 27-word music
  loop can't be scored on it honestly).
- **Uniqueness check (MISTAKES F5):** web-searched "in this town" + "snow globe" + Santa shakes, and "we live in a snow globe" + Santa
  revenge: no match found. A web search finding nothing is not proof: **please search YouTube for "in this town we live in a snow globe"
  yourself; your check wins.** "We live inside a ___" is a crowded frame (a toilet, a volcano, a giant's hand); what's new here is the
  turn: the town gives Santa a snow globe of his own house and shakes back.
- **Weak spots:** (1) line 1 has no danger (the owner's line; the text + the 3.0 s shake cover it); (2) ~22 s, 5 s longer than TEST 1;
  (3) the build is heavy: two scales + a new set + Santa (fallback for the hardest shot, the outside shake: a hard cut on the beat
  instead of one continuous move); (4) the song is copyrighted (fine on Shorts under 60 s; Instagram may mute it).

## Allowed contacts (allow.txt; the gate checks every other contact = 0)
- f468-632: the whole family sits in the snowbank after the landing (the story says so).
- f0-496: the round present is held in Dad's / Hex's / both pairs' fists (shallow contact only, depth < 1 unit).
- f496-548: Hex + Dad rip the wrapping open (paper shreds fly off their hands) and hold the tiny globe at chest height (shallow contact).
- f296-356: Mom swings round the lamp post, her hand on the pole (the "flag" gag).
- f630-669: the upside-down high five: Hex's and Dad's hands meet.
- Gate edits made for this episode (owner-approved / flagged): `clipcheck.mjs` void check treats a scene with `S.closedRoom = true` as indoor (Santa's room has walls + ceiling);
  `hookcheck.py` lets a music short's voice lines sit more than 1.5 s apart after the first 3 s (the song fills the gap; the music-silence rule still guards it).
