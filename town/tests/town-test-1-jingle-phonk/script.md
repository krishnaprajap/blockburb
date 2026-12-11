# TOWN-TEST 1: Jingle Bell Phonk (the owner's idea, 10 Dec 2026, before Ep07)
**Status:** RENDERED v2 on the PC (VIDEO CHECK GREEN, 11 Dec 2026), post pack ready (`post.md`). Built v2 (11 Dec 2026): the owner's take 2 (x1.0, no stretch: "phonk." ends at 1.98 s, Whisper) + the owner's own
monster model (`monster.glb`, made in Tripo), rigged and dancing. Gate: see the end of this file. Render: `.\render.cmd town\tests\town-test-1-jingle-phonk`.
**What it tests:** a short dance/vibe loop (one line + music) against our 55-59 s narrated stories. Log "stayed to watch" in
`hq/ANALYTICS.md` with the tag [test-dance].

## The owner's choices (10 Dec 2026, word for word where it matters)
- "Hex says the In this town everybody dances to jingle bell phonk dialogue, then instantly the phonk starts playing and everyone
  dances, the monster also dances."
- "There should be a big long skinny and creepy monster in the background with a Christmas hat, and everybody else in the front
  dancing on the same phonk music with Christmas hats." "Everybody dances with the beat with emote."
- Voice: his line + "Even him." (the camera pushes in on the monster on it), "but don't stop the dancing or the music".
- Music: **the owner sends the track** (not one of the 6 songs, not ours). Ending: **"He keeps going"** (below).
- Length: the track decides. We start it on its drop, end on a big hit, total **under 60 s** (a claimed Short over 1 min is blocked).
  Decided from the track (11 Dec): **the line + 8 bars = one full loop of its riff, ~17.5 s** (if the owner wants longer: 16 bars, ~32 s).

## Files + measurements (11 Dec 2026, measured, not guessed)
- `work/voice_owner_original.mp3` = the owner's take, untouched (3.63 s, mono 44.1 kHz). Median pitch **190 Hz** (already young: voice.py
  won't shift it). Sound: "In this town," 0.06-0.71 s · pause 0.22 · "everyone dances to jingle bell phonk." 0.93-2.54 s · pause 0.37 ·
  "Even him." 2.91-3.46 s. **"phonk." ends at 2.54 s, the gate wants 2.2 s:** run voice.py in `--fit` mode (trim the lead + the comma
  pause after "town", at most x1.08; never the default x1.15 stretch of the whole take, `hq/MISTAKES.md` I1) -> ~2.15 s. Then place
  "Even him." ~0.6 s after "phonk." (the gate allows 0.8 s of gap in the first 3 s; the drop fills it).
- `jingle_bells_funk.mp3` = the owner's track (104.28 s, 48 kHz stereo). **129.0 BPM** (beat 0.4651 s, bar 1.860 s), G minor.
  0-6.04 s intro (the Jingle Bells tune alone, no bass) · **the DROP = first kick + 808 at 6.044 s** (a downbeat) · 6.04-50.70 s the main
  section = the same 8-bar riff 3 times (bars 9-16 and 17-24 add a layer) · 50.70-58.14 s breakdown · drop 2 at 58.14 s · fades out ~96-104 s.
  No natural stops at the phrase ends (the beat runs on), so we make the stop ourselves.
- **The cut:** track 6.044 -> 20.925 s (bars 1-8) + the bar-9 downbeat hit at 20.925 s, which rings out into silence (short fade, no click).
  In the video the drop lands exactly where "phonk." ends (~2.15 s); downbeats every 1.860 s after it; the bar-9 hit ~17.0 s; the
  monster's extra beat to ~17.5 s; hard cut.
- **Moves (8 bars, 2 bars each, all switch on the downbeat):** bars 1-2 bounce + double arm pump ("Even him." lands here) · bars 3-4 side
  step + overhead clap · bars 5-6 the arm wave (the monster's moment: his wave goes way out past the crowd, arms bending wrong) ·
  bars 7-8 robot arms · bar-9 hit: everyone snaps into the frame-0 freeze pose, the monster does one more robot beat, cut.

## Voice script
In this town, everyone dances to jingle bell phonk. Even him.

## Voice notes (Hex; the owner's take, 11 Dec 2026)
- **Take 2 (11 Dec 2026, the one in use):** `work/voice_owner_take2.mp3` (2.80 s, the owner re-recorded it faster). `python3 fit_voice.py 2.5318`
  = engine/voicefit.py's method in two parts at **x1.0 (no stretch at all)**: the comma pause after "town" -> 0.06 s, "Even him."
  placed on the beat after the drop (2.53 s); then `python3 ../../../engine/voice.py work/voice_fit.wav --raw` (words, captions, mouth).
  Whisper: "phonk." ends at **1.98 s** (the hook rule: <= 2.2 s), "Even him." 2.54-2.88 s. Take 1 (`work/voice_owner_original.mp3`)
  ended "phonk." at 2.38 s even at the x1.08 cap, so it was replaced (the measurements below are take 1's).

- Sentence 1 in one breath, fast: 13 syllables, must end by **2.2 s** (hookcheck). Then a short pause, then "Even him." flat, a bit creeped out.
- "Even him." starts within **0.8 s** of "phonk" ending (the gate's dead-air rule in the first 3 s): cut the pause in silence if needed.
- Captions: these two lines only.

## 2-SECOND PACKAGE
- **Frame 0:** everyone frozen mid-dance (one shared freeze pose, like a paused emote), all in Santa hats, at night in the town under the
  string lights, snow falling. **Hex** front centre in a low medium close-up, a huge toothy grin, eyes wide. **The monster** towers right
  behind him, also frozen in the pose, head tilted, grinning. Camera pushing in from frame 0.
- **Hook text (3-6 words, complements the voice):** `NOBODY INVITED HIM` (above the monster's face, never over it; below the top 8%).
- **Sound at 0.0 s:** a sleigh-bell shake + one deep boom. No music under the line (the owner: the phonk starts after it), only wind.
- **By ~1.2 s something changes:** the monster's head creaks round to look at the camera (a slow creak SFX). Everyone else stays frozen.
- **~2.1 s, "phonk" ends = the drop:** the track starts on its drop, the same instant everyone bursts into move 1, camera snaps to the wide.
- **~2.8 s "Even him.":** the camera cranes/pushes up to the monster, dancing the same move with arms that are far too long. The music
  dips a few dB under the voice and never stops; nobody stops dancing.
- **Sound-off test:** a crowd in Santa hats frozen mid-dance + a giant grinning thing in a Santa hat behind them + "NOBODY INVITED HIM" =
  a Christmas dance and a creepy guest nobody asked for.
- **Honest boxes:** 2-sec 7/8 (box 6 open: the line has no danger and nothing personal; it's a dance meme, by the owner's design).
  HOOK TEST 2/3 (no personal stake by 5 s, same reason). Quality / uniqueness: not scored (a format test, not a story; Christmas phonk
  dance edits are common, our angle = "In this town" + the creepy giant who doesn't stop).

## Picture
- **Place:** the locked town at night, fountain plaza or Main St under the string lights (`engine/STAGING.md`), open ground so every
  dancer's feet show in the wides. `H.mood("night")`: cold moon key, warm string-light glow, rim. Episode-only: falling snow (never
  checked as props), optional lit Christmas tree to one side (never in front of the monster).
- **Front row:** Hex (centre), **Mom** (left, Ep05's look) and **Dad** (right, Ep06's look): parents win views (CLAUDE.md 14).
  **Behind them:** 4-6 TOWN townspeople. **Behind everyone:** the monster, his feet visible in the wides (a gap in the middle of the crowd).
  TOWN cast only (never Patch, the Developer, Grandpa, the shadow, Ava, Sam, the Boss).
- **Santa hats on everyone** (a new episode prop: red, white brim + pom-pom, sits on the hair, never inside it).
- **The monster** (new TOWN character, id `lanky`; build its look sheet, the owner OKs it before the stills):
  ~3x Hex's height, stick-thin blocky limbs, arms hanging to his knees, long thin fingers, slightly hunched; ash-grey skin; big pale eyes
  with pinprick pupils; a wide grin of small square teeth; an ugly Christmas sweater stretched over his ribs, sleeves far too short;
  a Santa hat way too small for his head. Never black (never mistaken for Max or the shadow), no suit, no skull face, no known character.
- **Emotes (our own moves, never a game's named emote):** the 4 moves under "Files + measurements", every hit on the beat grid measured
  there. The monster does every move perfectly in sync; his long limbs make it huge and wrong (the joke). Spare moves if it grows to
  16 bars: disco point (up-right, down-left), heel-toe shuffle, a spin.
- **Camera (style 2, always moving, cut on downbeats, a punch-in on the big hits):** frame 0 low MCU Hex + the monster above him ->
  the drop: the wide (all feet visible) -> "Even him.": crane up to the monster from low -> Mom + Dad two-shot -> overhead crane, snow
  falling toward the lens -> low from behind the monster, his legs framing the crowd -> orbit around Hex -> the last hit: the wide.
  Faces out of the caption band (0.6-0.72) and the app UI on every frame.

## As built (11 Dec 2026): what changed from the plan above, and why
- **Cast: 5 dancers + him.** Hex (front centre), Dad (front right), Mom (left), Nana (purple jacket, grey bob, glasses) and a girl
  (ginger hair, green hoodie), all TOWN cast, all in Santa hats. 6+ never fit the street: a scratch search over the 4 wide cameras
  (drop wide, overhead, monster wide, last wide) found no layout where every face AND both feet of 6 dancers show (the gate's rule);
  5 fit with room. Layout `FORM` in story.js (x from Main St's centre, z): hex 0,-4.5 · dad 5.8,-6.5 · mom -5.6,-9.8 · nana 4.2,-10.9 ·
  girl -4.0,-12.2 · the monster 4.2,-26 (behind everyone, never in front of a face).
- **The monster (`lanky`) = the owner's model** (11 Dec 2026, the owner: "the creepy model is bad, I have my own"): `monster.glb`
  (Tripo: one mesh, 85k vertices, no skeleton; hunched, stick-thin, claw hands to his shins, a box head out front on a long neck,
  white pinprick eyes + a row of teeth). **License:** made on Tripo by the owner; Tripo's free plan may not cover commercial use:
  check the plan before this goes on a monetised channel.
  - **Rig:** `monster_skin.py` (run in this folder) measures his joints on the mesh, then skins every vertex to the blocky rig's 16
    joints by the distance ALONG the surface (a finger never follows the shin next to it), soft only at the joints -> `monster_skin.bin`
    + `monster_rig.json`. story.js strips the blocky body to bare joints, moves them onto his, and skins the model on the CPU every
    frame (the GPU never needs a skinning shader; engine/web/GLTFLoader.js loads it, three r160, MIT).
  - **What the gate checks:** one invisible box per bone around every vertex it moves (`monster_rig.json` proxies: his collisions,
    his face rect, his feet, what he hides). The model itself is drawn, never checked (`nd "hide"` + `ndDraw`: engine/web/main.js
    still draws it in the depth pass, so the blur + AO see him). Measured: every vertex of the posed model stays inside the boxes in
    every 6th frame (a 1.0 shift test reads 0.9 out, so the test is live). **allow.txt `lanky scaled up`** = intended: 16.5 tall
    (~3x Hex), root scale 2.3; the owner asked for "a big long skinny monster".
  - **Look:** his texture is part metal + glossy (bronze under the warm street lamps): matte charcoal here (metalness 0, roughness x1.45).
  - **Hat:** fitted to his MEASURED crown by monster_skin.py (a dome: 1.0 at the back-left, 0.94 at the face edge): a taller fur cuff
    whose bottom ring is under the head surface all round and whose top clears it everywhere (no gap, nothing sunk).
  - **Place + moves:** x 2.6, z -26 (both hands over the road: 5.2 out at rest; the meters stand at X+-8.9). His own four moves:
    the pendulum (hunched bob, arms swinging, the head pecking on the beat), the slow side step + a low clap in front, the reach
    (arms out over the crowd, above every hat and the string lights, a wave rolling through elbows + wrists), the robot; after
    the last hit he snaps one arm up and cocks his head. Before the drop he looks at the camera; the creak (1.07 s) cocks his head.
- **Cheats (normal staging):** the two Hex close-ups (frame 0 + bar 5) show only Hex + the monster, Mom's shot only Mom, Dad's shot
  Dad + the monster: the others stand just outside those frames (their edges would be cut or half hidden). Every wide shows everyone.
- **Shots (cut on downbeats, all `H.move` + `H.mood`):** 1 frame 0 low long lens: Hex big, the monster towering behind (legs run the
  whole frame), hook text above him · 2 the drop wide (camera high: every face + foot shows) · 3 "Even him.": a long lens over the crowd, his face big
  (`H.mood("fear")`) · 4a Mom (long lens) · 4b Dad, the monster over his shoulder · 5 straight down from above (a ring of Santa hats,
  his head the biggest) · 6 the monster alone, full body, low from the west sidewalk (3/4: the hunch, the neck, the clap) · 7 the wave: the high wide · 8 Hex close, the monster waving behind · 9 Mom + the
  girl, the robot · 10 the last wide: robot -> the hit (freeze) -> his extra snap -> hard cut.
- **Music:** the owner's own track (not one of the 6 songs, the owner's choice; copyrighted or not, the video is 17.6 s < 60 s).
  audio_v001.py: silent under the first sentence, the drop on frame 62 (track 6.044 s), 8 bars unbroken, a -14 dB 2 kHz pocket under
  "Even him." (the speech band only: the kick + bass stay full; the line sits ~8 dB over the music there, like a narrated episode), bar 9's downbeat = the last hit (16.951 s), its tail dies in a beat. SFX: sleigh bells + a deep boom at
  0.0 (the hook hit), the neck creak at f32, a bone click on his extra snap (f515).
- **Gate:** `"format": "music"` (engine/hookcheck.py): the 50-55 s length, the 3.4 words/s pace and the end-on-the-last-line rules are
  off for music shorts; instead the music must run from the first sentence to the last frame (no hole > 0.8 s, tail <= 0.6 s).
  Planted in engine/selftest/music (selftest PASS). Every other rule unchanged.
- **Mix (mix.py, music format):** the music plays at the voice's own level, not 6 dB under it. At -6 dB the dance sat ~8 LU under the line
  and the final limiter pulled 5.8 dB off the voice to reach -14 LUFS (still -15.4 = RED). Now: -14.1 LUFS, true peak -1.2 dBTP, the
  limiter takes 2 dB at most (the voice stays clean). hq/RULES.md (music section) has the rule.

## Ending: "He keeps going" (the owner's pick)
On the bar-9 downbeat hit (the music stops there) everyone freezes in the frame-0 pose. The monster keeps dancing alone for one more beat in the hit's tail.
Hard cut. It loops: frame 0 has everyone frozen in that same pose, the monster too. No end card, no CTA.

## Gate (build chat)
- `episode.json`: `"style": 2`, `"opener": "In this town"`, `"hooktest": true`, `"star0": true` (tests aren't under town/episodes/),
  plus a NEW `"format": "music"`: hookcheck drops only the story-length rules (55 s minimum, 3.4 words/s, "end on the last line") and
  checks instead that the music runs to the last frame (tail after the track's last hit <= 1 beat). Every other check stays. Plant a
  music-format case in `engine/selftest/` (a silent tail) so the new branch can't go blind. Never weaken anything else.
- `checks.txt` (already written): the stars of frame 0 + TOWN cast only.
- Audio: the owner's track = the music stem (start on its drop, a tight cut, no fade-in), ducked a few dB under "Even him."; SFX stem =
  sleigh bells + boom at 0.0, the head creak at ~1.2 s. audiocheck GREEN (-14 LUFS, no limiter jumps).
- Render: `.\render.cmd town\tests\town-test-1-jingle-phonk`.
- **v2 results (11 Dec 2026):** stills gate GREEN (32 stills + every 2nd frame) · **render gate GREEN, every frame 0-522** · audio
  -14.12 LUFS, true peak -1.20 dBTP, limiter max 2.95 dB (smooth) · `node skin_cover.mjs` PASS (no model vertex outside the proxy
  boxes in any 3rd frame; the planted 1.0 shift reads 0.90). Render: `.\render.cmd town\tests\town-test-1-jingle-phonk`.
