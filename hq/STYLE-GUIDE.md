# STYLE GUIDE: what viral blocky story reels do vs. us (6 Dec 2026)
Source: the owner's 8 reference reels (rearend_stories, stickman.deadzone x3, craftee_films x2, goopie.yt, blackbunnystudioss),
transcribed + measured frame by frame, vs. our v1.01, v1.03, v1.04, TOWN ep01. Script formula: `hq/research-2026-12-06-viral-reels.md`.
Read this before writing a script or staging an episode. Inspiration only: never copy a story, character, scene or look.

## Measured (same tool for both)
| | Theirs (8 reels) | Ours (4 videos) |
|---|---|---|
| Length | 92-180 s | 25-50 s |
| Camera/scene motion (avg frame change) | **4-12** | **2.3-4.6** |
| Nearly still frames | 0-30% (most under 12%) | 10-47% (v1.03: 47%) |
| Median shot | 0.6-1.7 s | 1.2-1.9 s |
| Brightness (0-255) | **64-92** (5 of 8) | **123-142** (3 of 4) |
| Dark frames | 20-47% | 0-3% (v1.01: 17%) |
Our best video (v1.01, 60.7% stayed) is the one that's darkest and closest to their lighting.

## 1. Script (full formula in the research file)
Rule as a plain fact + "and mine..." within 4 s -> 3-4 funny proofs of the rule (10-30 s) -> exact numbers -> a day-by-day countdown ->
clues disguised as character details -> the payoff lists the clues back and flips them -> a loving sacrifice / inversion -> the last line echoes the first.
Every noun gets its own picture. About 1 in 4 shots is an insert of something with readable text (note, tag, sign, notebook, screen).

## 2. Lighting (biggest gap)
- Theirs: a **motivated key light** (window, lamp, streetlight, moon, sunset) from one side, a **dark shadow side**, a **rim light** separating hair/shoulders
  from the background, a **coloured ambient** (night blue, purple, warm amber), **haze/god rays** in wide shots. Backgrounds sit darker than faces.
- Ours: even, bright, flat daylight; subject and background equally lit; pastel and low separation.
- Do: every shot has ONE named light source + rim; background 1-2 stops darker than the face; colour by mood (amber = warm/memory,
  blue = night/fear, purple = mystery, sunset orange = sad ending); fog for depth in wides. Daytime comedy can stay bright.

## 3. Camera
- Theirs: **the camera never stops**: slow push-ins on faces, drifts past foreground objects, low angles looking up at threats, top-down on objects,
  over-the-shoulder for dialogue, a fast whip/zoom on reveals. Mostly medium close-ups (the character fills 50-70% of the frame width), with wides
  only to set the place or show scale (crowd, bridge, town from above).
- Ours: wider shots, the character small in frame, slow or no moves; up to half the frames nearly still.
- Do: every shot moves (push in 5-10% or drift sideways); target motion 5+ on the measure above; emotional beats in medium close-up
  (face out of the caption band 0.6-0.72), wides for place/scale only; one foreground object in 1 of 3 shots for depth.

## 4. Models and faces
- Theirs: standard blocky avatars made distinct by **big hair meshes** (spiky, long with a streak, curls), layered clothes with seams/prints
  (puffer jacket, hoodie with a logo, chains, headphones), one signature accessory per character (crown, scythe pendant, headphones, goggles).
  Faces are simple decals but **always acting**: brows angled, tears, wide pupils, blush, a mouth for every emotion.
- Ours: good, clean models (locked); faces have expressions (smile, grin, laugh, wink, sad, angry...) but we use them too little; extras look alike.
- Do: an expression change on every emotional line (tears on sad beats); each character one signature silhouette item; extras varied in hair/colour.
- **Per-story models** (owner, 11 Dec 2026: "did you notice they use different models everytime according to the story and genre / we should also do that /
  without burning tokens excessively"). Theirs (all 37 frame 0s checked): the same blocky body, but every story gets its own looks: the hero (called Eli in
  22 reels) in new hair, clothes and colours each time, new families and crowds; only the two reels at one town hall share a look. Their worlds come from
  low-poly kits (one city kit in reels 31-37), so a new world costs them little.
- Ours, from TOWN Ep07: Hex keeps his locked face + hair (the channel's face) in clothes made for the story (owner: "keep his face and hair, just change clothes"); Mom, Dad and the side cast get a new look per **HEX printed on his chest in every story = his identity (owner, 14 Dec 2026): `shirt: { type: "zip", ..., print: "#e0243f", tag: "HEX" }`.**
  story; extras take the story's palette (varied hair/colour). The best looks plant the twist (cereal: the town looks like shiny plastic toys, because it is
  the prize). The world's big object: simple shapes = a kit piece we build (pile, printed box, bag, door; cheaper than fixing a download); what we can't
  build well (an animal, a creature, a real shell, a vehicle) = a model the owner downloads. After the script's OK the script chat asks for it (owner,
  11 Dec 2026: "if you want any model ask me after the script i will download and give you or you can make on your own"): free, CC0, a .glb file; loaded with `GLTFLoader` as in TOWN-TEST 1's monster.glb, scaled to
  1 m = 3.1 units, its license file next to it.
- Cheap by design: looks are data (makeChar's options + the story palette + one signature item each). New code only for an item no option covers, added
  opt-in (defaults unchanged) and listed in `engine/STAGING.md` "Models" for reuse; the staging chat reads that list, never blocky.js/props.js. The script's
  build notes name the looks in one line; one model sheet (the cast in costume + the world object) is the owner's look OK before the shots.

## 5. Sets and depth
- Theirs: dressed, slightly dark interiors (bedrooms with posters, classrooms, garages, attics), props on every surface, depth with a foreground object.
- Do: dress every set for the shot, keep the back of the set darker, use an episode-only light (lamp, window beam) as the key.

## 6. Captions, sound, voice
- Captions 1-3 words, bold white, the key word in yellow/red, near centre (ours already match; keep them out of faces).
- Narration fast and flat (~3 words/s), first person, almost no pauses; quotes spoken in the narrator's voice.
- A soft music bed that cuts to silence for the twist; a sound effect on every action.

## 7. Not to copy
In-video calls to action ("Comment A or B", "check my profile"), unanswered endings, any character/creature that looks like a famous one.

## How it's built into the engine (6 Dec 2026)
- `H.move` (camera always moving + auto background blur) and `H.mood` (light + rim + grade + glow) in `engine/web/eplib.js`; glow pass + grade in `main.js`;
  `cry` / `teary` faces in `blocky.js`; the template uses all of them; the gate flags a still camera > 1 s on `"style": 2` episodes and a video over 59.5 s.
- Voice: `engine/voice.py` makes ElevenLabs Adam young + fast (auto pitch to ~165 Hz = the reference narrators' median, x1.15 speed).
- Old (posted / approved) episodes are untouched: none of this is on unless an episode calls it.

## goopie.yt: the picture (the owner's 37 "In this town" reels, ~500K views each; measured + watched 10 Dec 2026; for TOWN Ep07+ renders)
Measured (`engine/research/analyze.py`; shot sheets `hq/script-school/viral/local/*.shots.jpg`): a new shot every **1.6 s** (1.1-2.0) = **~36 shots in 58 s**
(our Ep06: ~30, every ~1.9 s); only 3% of shots run past 3 s; the first cut at ~2.6 s. The camera moves in **70%** of shots, and **80% of the moves are a
push-in** (5-20% zoom per second); pull-outs (9%) only reveal scale. **Bright, saturated daylight:** luma 136; only 2 of 37 reels are dark (the cosmic doors,
the crime town) and 4% of all shots. Even the creepy one (your reflection is one hour ahead) opens in bright pastel shops and bathrooms and goes dark only in
the basement. Night = spectacle (a big moon, thousands of glowing eggs), never murk. Sound from 0.0 s, loud (peak ~-9 dB in the first 0.5 s).
How they shoot a story (frame 0 of all 37 + the full shot sheets of 07, 26 and 32):
1. **Frame 0 = the rule's world, already moving:** the hero in a money storm, a fast pull-back to the whole mountain by 1.3 s; search bubbles over a kid's head;
   a shop window whose reflections do something else; a shark with a town in its mouth. The world is the star (we add the reacting face: rule 13 stays).
2. **Every line = its own literal shot**, mostly a new place or person: "vault" = the vault door, "forty million" = a counter on screen, "nobody" = a crowd,
   "my name is Eli" = a medium shot of the hero, centered, facing the lens.
3. **The clue is in the picture from the first seconds:** in 07 the hill sign reads "SH RED" with a gap at 1.3 s, the pet sits on the fallen A in the grass,
   and the twist shots go back to that sign. Put the twist's object in frame by 2 s, in the open but off-center; script.md says where.
4. **Sound off still works:** signs in the world ("YOU MUST BE THIS TALL", "FIND THE GOLDEN BALL"), counters, UI panels; one-word captions.
5. **Full sets + crowds:** every place dressed (awnings, bunting, tiled bathrooms, classrooms with clocks), extras filling every wide.
6. **The payoff is a spectacle, then a joke:** thousands of the thing (a stadium of glowing eggs, a sky of storks), a light burst on the key word ("crack"),
   then a comic close-up into the lens as the last shot (Grandpa winks out of his egg; the pet's huge eyes).
7. **The pet is a mascot:** big round cartoon eyes, close-ups at the clue and at the end.
**For TOWN Ep07+ (unless the owner says otherwise):** ~36 shots, none over 3 s but frame 0's reveal; `H.move` push-in by default, a pull-out only for scale;
the clue object in frame by 2 s; a spectacle wide + a light burst on the payoff word + a comic close-up last; dressed sets and extras in every wide; signs or
counters that tell the gag with the sound off. **DECIDED (owner, 11 Dec 2026):** TOWN from Ep07 = bright, saturated daylight by
default (`H.day()` + `H.mood("day")` graded up to ~130 mean luma; theirs: 136), a dark look only where the story goes dark; our 3-6 word frame-0 hook text stays, plus their in-world signs.
