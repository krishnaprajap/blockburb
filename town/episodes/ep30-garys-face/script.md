# TOWN Ep30 "I Stole Gary's Face" (script v2, LOCKED: owner OK 23 Dec 2026 with the four changes below)

Picked by the owner from two pitches (`hq/writing/PICKS.md`, 23 Dec 2026). Written by `hq/writing/GUIDE.md`.
- **Length:** 50-59.5 s (no `"format"` in episode.json). ~205 words: ~53 s at 3.85 words/s (the owner's recent takes), ~56 s at 3.6, plus ~1.5 s of beats.
- **Narrator:** Doug, the jealous neighbour: smug, pleased with himself, a grown man. ElevenLabs **Adam without the Hex processing** (`python3 engine/voice.py <file> --raw`), speed slider 1.15.
- **Opener:** the script doesn't open with "In this town": episode.json `"opener": "As of this morning"`.
- **Music:** `numbers` (warm, everyday, light comedy: a sunny street where a man is quietly stealing another man's life). It stops dead on "They loaded me into the cannon", silence + crowd under the countdown, "Boom" is a hit, it comes back on a downbeat for the flight, and the video ends on the church bell's BONG.

## Owner's notes (23 Dec 2026, word for word, all done in v2)
"The script is strong and production-worthy, so I wouldn't rewrite it. However, fix the door-rule continuity before rendering: clearly establish that doors recognise whoever matches the current painting, not the original owner. Show Gary preparing his suitcase before shaving his moustache to subtly hint that his escape is planned. Keep the opening, the "Dogs don't check paintings" joke, the cannon sequence and the final hammock reveal. I'd also consider replacing the last line with "Twenty years. All he needed was a fool with a haircut." It's punchier and gives Doug's narration more personality. Overall, make these small changes and move to production."
1. Door rule: line 2 is now "...whoever matches the painting above it. Not the owner. The face." and scenes 2b-3 show it (a stranger who matches walks in; the real owner with a new haircut is locked out of the same house).
2. Suitcase: Gary packs and stands it by the door before the razor (scene 7); scene 14 is the same suitcase.
3. Kept as they were: the opening, "Dogs don't check paintings", the cannon sequence, the hammock reveal.
4. Last line: the owner's.
Checks for the build chat: `checks.txt` has frame 0's stars; once the voice sets the frame numbers, add `present prop:suitcase <scene 7 frames>` and `present gary <scene 21 frames>`.

## Voice script
As of this morning, I'm Gary.
Every door here opens for whoever matches the painting above it. Not the owner. The face.
Look like the painting, and the house is yours. The job too.
Get a bad haircut, and you're sleeping outside.
For twenty years, I've wanted Gary's life.
The red car. The pool. The best job in town: human cannonball.
Always in bandages. That's how tough he is.
This morning, Gary shaved off his mustache. In his window. Looking right at me.
Big mistake, Gary.
I shaved my head. Bye bye, curls.
I glued on a mustache. Superglue. The good stuff.
Gary's door went green.
His car. His pool. His dog.
Dogs don't check paintings.
And Gary? Without the mustache, he looks like nobody. No door opens for him.
He grabbed his suitcase and left. Smiling.
Then came Sunday.
The whole town chanted my name. Well, his.
They loaded me into the cannon. From inside, you see where Gary lands. The church bell.
I pulled at the mustache. Superglue. The good stuff.
Boom.
Halfway over, I saw my old house. My door went green.
For a man in a curly wig, lying in my hammock.
Gary waved.
Twenty years. All he needed was a fool with a haircut.

## Visual breakdown (times at ~3.7 words/s; the voice decides the real ones)
1. **0.0-1.8 "As of this morning, I'm Gary."** FRAME 0 (below). Doug, bald, a thick black mustache glued on a little crooked, grinning up at a giant gold-framed painting of Gary over a red front door. The door frame flashes green with a chime and swings open. Push in.
2. **1.8-4.5 "Every door here opens for whoever matches the painting above it."** A bright street: every door has a big painting above it. A woman walks up under a painting of herself: green flash, the door opens.
2b. **4.5-6 "Not the owner. The face."** (the door rule, owner's note 1) A long-haired stranger with a backpack strolls up to a house whose painting shows a long-haired man: green flash, he walks straight in. The family at the table looks up, shrugs, passes him a plate.
3. **6-10 "Look like the painting... The job too. Get a bad haircut..."** The same house: its real owner arrives with a fresh bowl cut. Red flash, a buzzer. He stands on his own doorstep holding a pillow while the stranger waves from his window.
4. **9-11 "For twenty years, I've wanted Gary's life."** Doug, before: thick curly hair, no mustache, peering over his hedge at Gary's house across the street. Behind him, his own door with **his own painting: curly hair, no mustache** (the plant for the ending).
5. **11-14.5 "The red car. The pool. The best job in town: human cannonball."** Gary's shiny red car; Gary's pool; Sunday in the square: a giant striped cannon, a cheering crowd, BOOM, Gary in a helmet flies across the sky.
6. **14.5-17.5 "Always in bandages. That's how tough he is."** Gary limps past: arm in a sling, bandaged head, a plaster on his nose. He gives Doug a tired nod. Doug, starry-eyed.
7. **17.5-22 "This morning, Gary shaved off his mustache..."** (owner's note 2) Gary at his open window snaps a packed suitcase shut on the bed and stands it by the door, *then* picks up the razor: shaving foam, one stroke and the big mustache is gone. He stares straight across the street at Doug. The suitcase stays in the back of the shot, never pointed at.
8. **22-23 "Big mistake, Gary."** Doug's face: a slow grin.
9. **23-25 "I shaved my head. Bye bye, curls."** Doug's curly hair drops off in one big clump; a shiny bald head.
10. **25-27.5 "I glued on a mustache. Superglue. The good stuff."** Doug slaps on a big mustache. A huge tube: SUPERGLUE (label readable, never mirrored).
11. **27.5-29 "Gary's door went green."** Frame 0's door from a wide angle: green flash, it opens, Doug walks in.
12. **29-32 "His car. His pool. His dog. Dogs don't check paintings."** Doug in the red car, thumbs up; Doug on a sun lounger by the pool; Gary's dog planted in front of him, shaking its head "no" (`negative`) and barking; Doug backs off.
13. **32-36 "And Gary? ...No door opens for him."** Gary, clean-shaven and bald, walks down the street; every door he passes flashes red.
14. **36-38.5 "He grabbed his suitcase and left. Smiling."** Gary with the same suitcase from scene 7, a little skip in his step, whistling. Doug watches from Gary's window and shrugs.
15. **38.5-39.5 "Then came Sunday."** The square: the giant cannon, banners "GARY!".
16. **39.5-42 "The whole town chanted my name. Well, his."** The crowd chanting (SFX "GA-RY! GA-RY!"); Doug waving like a star.
17. **42-46.5 "They loaded me into the cannon... The church bell."** Music stops. View from inside the barrel: far away, a church tower with a huge bell. Doug's face at the cannon mouth, eyes wide.
18. **46.5-49.5 "I pulled at the mustache..."** Doug yanks the mustache; his whole face stretches; it doesn't budge. The crowd counts "Three! Two! One!" (SFX).
19. **49.5-50 "Boom."** The cannon fires: smoke, flash.
20. **50-53 "Halfway over, I saw my old house. My door went green."** Aerial: Doug flying over his old street; below, his door under the curly-haired painting flashes green.
21. **53-55.5 "For a man in a curly wig, lying in my hammock."** Gary, clean-shaven, in a curly wig just like Doug's old hair, in Doug's hammock with a drink.
22. **55.5-56.5 "Gary waved."** Gary waves up at the sky.
23. **56.5-59 "Twenty years. All he needed was a fool with a haircut."** (the owner's line) Doug in flight, the bell rushing at him, his face dawning. **BONG.** Hard cut on the bell.

## FRAME 0 (CLAUDE.md rules 1, 13, 15)
Bright, saturated morning sun (`H.day()` + `H.mood("day")`, `"bright0": true`). ONE subject close and centred: Doug's face, bald head shining, the glued mustache slightly crooked, eyes wide open, a huge grin, looking up. Behind and above him, filling the top of the frame: the giant gold-framed painting of Gary (same bald head, same mustache) over a red door in a colourful house. The door flashes green with a chime at 0.0 s (the sound hit) and swings open: the camera is already pushing in. No hook-text box; the burned-in line-1 caption carries the words. With the sound off, a stranger sees a man with a fake mustache under another man's portrait, and the door letting him in.
checks.txt: `star doug 0` and `star prop:painting 0`.

## Ending payoff
Gary packed first, then shaved at his window, in front of the most jealous man in town, on purpose. Doors open for whoever matches the painting, not for the owner, so the swap works both ways: once Doug shaved off his curls, Doug's door opened for anyone with curly hair, and Gary put on a curly wig and walked into Doug's quiet life. Doug got the cannon, and the superglue means he stays Gary.

## Its biggest weakness
Two strange customs at once: the painting doors and the town's human cannonball. The cannon is planted at 11 s and the bandages at 15 s so the ending isn't random, but the job must read instantly on screen. Gary's plan may be guessed when he stares across from his window; the surprise that still lands is where Gary goes (Doug's own house).

## Gate limits it touches (`GUIDE.md` section 8)
- Opener: `"opener": "As of this morning"` in episode.json.
- Line 1 is 6 words (~1.6 s, limit 2.2 s). No question in the first 5 s ("And Gary?" comes at ~32 s).
- Pace: ~200 words in 50-59.5 s = fine from ~3.4 words/s (the gate's floor) up to ~3.9; a much faster take falls under 50 s (then slow the slider to ~1.1, never stretch the file).
- The music stop before "Boom" must stay under 1.5 s of silence (the crowd chant + countdown fill it).
- Lying in the hammock (scene 21) goes in `allow.txt` + here: the story needs it.

## Allowed contacts (allow.txt, build 23 Dec 2026)
- Doug inside the cannon barrel, only his head out of the mouth (scenes 22-24): the story.
- Gary (scene 8) and Doug (scenes 25-29) flying through the air: the story (no feet on the ground).
- Gary in the curly wig lounging in Doug's hammock (scenes 27-28): the story.
- Gary skipping off with his suitcase (little hops, scene 19).
- Doug's head against the church bell on the last frames (BONG): the story.
- Doug lying along the cannon barrel (scenes 22-24), only his head out of the mouth.
- Doug's feet hidden behind his hedge while he peeks over it (scene 6).
- The razor touching the face while Gary (scene 10) and Doug (scene 13) shave.

## Build notes (23 Dec 2026)
- Voice: the owner's 3 takes joined (fit_voice.py) -> voice.py --raw --fit 58.6 (x1.044, pauses trimmed) -> fix_words.py ("20" = "twenty"). END = 1768 (58.93 s).
- Music: `numbers` (bright, cheeky town song) from frame 0, stops for the cannon (f1303: a lone drum roll while Doug tugs at the mustache), back on "Boom." (f1493), hard cut on the BONG.

## Models (ask the owner after the OK)
Not in the kit (`engine/STAGING.md`): a dog, a giant circus cannon, a hammock, a church tower with a big bell, big framed paintings over doors (rendered portraits of Doug and Gary), a pool, a SUPERGLUE tube, a curly wig. Simple ones (cannon, hammock, frames, tube) are built as kit pieces.
- **Dog: `dog.glb`** = Kenney "Cube Pets" dog, **CC0** (facts in `dog.LICENSE.txt`; keep `Textures/colormap.png` next to it). Animated (23 clips): scene 12 = the dog planted in front of Doug playing `negative` (shakes its head "no") with a bark, then `idle`; Doug backs off. It can also `walk`, `run`, `jump`, `scared`, `head-tilt`.
