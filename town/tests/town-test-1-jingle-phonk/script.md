# TOWN-TEST 1: Jingle Bell Phonk (the owner's idea, 10 Dec 2026, before Ep07)
**Status:** script OK'd by the owner (11 Dec 2026: sent the voice + the track). NEXT: build in a NEW chat on Sonnet (CLAUDE.md
"Models per phase"): voice.py, the monster's look sheet (owner's OK), Santa hats, emotes, stills, audio, gate. Files + measurements below.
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

## Voice (Hex, ElevenLabs Adam, speed 1.15; voice.py as usual)
> In this town, everyone dances to jingle bell phonk. Even him.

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
