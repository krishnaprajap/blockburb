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
