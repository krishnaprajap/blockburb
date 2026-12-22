# 🔴🔴🔴 MISTAKES: NEVER AGAIN 🔴🔴🔴
Owner, 3 Dec 2026: "I don't want it to happen again." Every mistake Claude made, why, the fix, and the rule.
**Read this once per chat before any episode work.** The short version is the 🔴 block at the top of `CLAUDE.md`.
Each fix below is also built into the tools, so it doesn't depend on remembering.

## 🔴 HOW EVERY EPISODE IS CHECKED NOW (no exceptions; built 4 Dec 2026)
**ONE command decides: `bash ../../../engine/gate.sh [stills|render]` (in the episode folder). `stills.sh "frames"` runs it for you.**
Nothing goes to the owner unless it ends **GREEN**. Hooks (`.claude/settings.json`) block sending stills when the stills gate is not green
for the current version, and block a reply with the render command unless `gate.sh render` is green. `render.ps1` on the PC refuses too.
The gate runs, in order:
0. **Selftest** (`engine/selftest/`): a scene full of planted mistakes; every one must be caught and the clean shot must stay silent.
   Re-runs by itself whenever the engine changes. If a check ever goes blind, every gate is red. New kind of mistake = add a shot there.
1. **Hook** (`hookcheck.py`): voice from frame 0, first sentence done by ~2 s, no dead air, the HOOK TEST from TOWN ep07 / EU v1.05 (no "?" in the first 5 s, 3.4+ words/s; older episodes: hookscore 65+),
   a sound hit in the first 0.5 s, ends on the last line (end card 1 s max), every spoken word captioned, the owner's voice notes.
2. **Frames** (`clipcheck.mjs`, stills = every 2nd frame, render = EVERY frame, staged exactly like the render incl. physics):
   CLIPS characters/props/walls/big pieces (stricter in close-ups), feet in the ground, floating, props in the ground.
   LOOK head cut by the edge, body cut at the side, face hidden, blob in front of the lens, giants/scaled-up extras, sitting/lying,
   feet out of frame in wide shots, faces/text under the Shorts/Reels UI (top bar, title area, Like/Share buttons), **faces under the
   captions** (real caption boxes, same font metrics as the burn-in), panels in the caption band, void outside the set, mirrored labels,
   hook text 3-6 words at frame 0, motion in the first 0.4 s, captions too wide / 3+ lines, end card longer than 1 s.
   NOTES the owner's notes as rules in the episode's `checks.txt` (`absent|present|face|star <who> <frames>`, `noexpr`, `notext "<regex>"`, `nosay "<regex>"`; `star` = the 2-second test, F3).
1c. **Post pack** (`postcheck.py`, 20 Dec 2026, section J): once post.md exists: title ≤ 60 characters with no hashtag, 1-3 hashtags spelled right
   (`engine/hashtags.txt` or the word is in the text), the standard footer, the pinned comment = a one-tap choice, no "Part 2", no subscribe ask, `nopost` twist words.
   The format (episode.json `"format"`): `long` 100-140 s, `loop` 15-30 s with a hard cut (≤ 0.6 s after the last word), `music`.
3. **allow.txt**: only intended contacts/poses pass (one regex per line, also written in `script.md`).
4. **Changes since the owner's OK**: after the owner OKs stills run `bash ../../../engine/approve.sh` (saves `approved/`, commit it).
   From then on the gate re-renders those frames and lists every changed one + `work/changes.jpg` (before | after).
   Render gate = RED until the owner OKs the changes and approve.sh runs again. Nothing approved changes silently.
5. **Audio** (`audiocheck.py`, 8 Dec 2026): builds the sound exactly like render.ps1 (audio script -> pad -> mix.py -> finish_audio.py) and fails on a
   clipped voice, a LAB voice not fitted by voicefit.py or stretched past x1.08, a limiter gain jump (> 0.05 dB between two samples = a click),
   more than 6 dB of limiting, clipping, loudness off -14 +-1 LUFS, true peak over -1 dBTP. It plants a gain jump on itself first (blind = red).
6. **Final video** (`videocheck.py`, run by finish.sh on the PC after every render): size/fps/codec/range, length, loudness, true peak,
   black frames, freezes, missing/broken/stale frames, picture shifted, captions burned in, voice in sync. RED = don't post.
Still look at every sheet yourself (captions are burned in, UI zones drawn in red): the checks catch what they know, you catch the rest.

---

## 🔴 A. THINGS GOING THROUGH THINGS (the owner's biggest complaint)
**🔴 A1. The clip check was blind (v1.03, first render).**
- Saw: dads falling through shops, socks inside the car, a dad through the fountain wall, everything "going through each other".
- Why: `clipcheck.mjs` listed "own" characters once at startup, before the episode created its dads. Every new character counted as a prop, so real hits were never reported. Episode props were never checked at all. Claude trusted "0 clips".
- Fix: the character list is rebuilt every frame. Episode props are checked through `window.EPACTORS` (`H.actor()`), plus a feet check, a floating check and a props-in-the-ground check. `stills.sh` runs it every 2nd frame with a red banner.
- Rule: **0 non-allowed hits before the owner sees anything. Never trust a check you haven't seen catch a planted error.**

**🔴 A2. Props placed by eye (v1.03).**
- Saw: the yellow umbrella floating in the air next to Patch, not in his hand; cereal "donuts" half inside the ground; socks dropping into the car.
- Why: positions were typed in by guessing, not measured.
- Fix: `H.hold(prop, CH.x, "x")` puts the grip IN the fist. Landing spots are raycast on the real surface, and only places where the whole object lies flat are allowed. Ground props use the exact surface height + half their thickness. Falling things snap flat just before touching, so no edge dips in.
- Rule: **never place a prop by eye. Held = H.hold, moving/landed = H.actor + measured surface.**

**🔴 A3. A wrong "fact" about the street (v1.03).**
- Saw: cereal and socks near the curb sank into the sidewalk. At 11 s two dads had a foot inside the curb.
- Why: `engine/STAGING.md` said the curb is at X-9.5. The real sidewalk slab ends at **X-8**.
- Fix: measured every ground slab and fixed STAGING.md. Road x X-8..X+8 at y 0.01. Sidewalks X-17..X-8 and X+8..X+17 at y 0.5. Lamps stand ON the sidewalk at X-9.5.
- Rule: **when something must touch a surface, measure that surface in the scene (probe). Don't trust a doc number you haven't verified.**

**🔴 A4. Wrong coordinate system (v1.03).**
- Saw: no dent in the car; socks fell through it.
- Why: used `A.SX` (the studio x) instead of the town x. The car lookup silently found nothing.
- Fix: town = `H.X` (= `A.SHOW.SX`), room = `H.RX`.
- Rule: **A.SX is the STUDIO, never the town. Check that every lookup actually found its object.**

**🔴 A5. Fountain dad (v1.03, two rounds).**
- Saw: the dad sitting in the fountain went through the side wall. Then a water stream poured straight through him. Then the splash drops started inside his legs.
- Fix: he stands in the water at the front of the basin, clear of every stream, and the drops start outside his body.
- Rule: **check every part of a complex prop (walls, streams, ripples), not just its outline.**

**🔴 A6. Small contacts found later (v1.03).**
- The dad's outstretched hand went into Patch's chest. Patch's heels were 0.17 into the floor. The ladder dad floated 0.72 above the rung.
- Fix: spacing, pose, and feet set on the rung. These are the cases the new feet/floating check exists for.

## 🔴 B. SCALE, FLOATING, "DEAD" CHARACTERS
**🔴 B1. Giants in frame 0 (v1.03).**
- Saw: falling dads looked like giants.
- Why: they fell close to the camera (and some inside shop blocks).
- Fix: extras fall only over open road, far from the camera, at real scale (1 m = 3.1 units, Patch 5.3 tall).

**🔴 B2. "Floating" guy and "dead" guy at 11 s (v1.03).**
- Saw: a guy in a blue shirt hanging in the air near the lamp; a guy lying in the street like he was dead.
- Why: a far dad's legs were hidden behind a near dad, so he read as floating. A dad sitting on the curb read as lying dead.
- Fix: a high wide shot where every dad's feet are in view; nobody sitting or lying. The checker now flags characters hanging still in the air.
- Rule: **in wide/crowd shots every character's feet must be visible. Nobody sits or lies unless the story says so.**

## 🔴 C. IGNORING OR FORGETTING THE OWNER'S NOTES
**🔴 C1. Removed things came back (v1.03).**
- Saw: Patch's dad in frame 0 after the owner said no. An extra green-shirt dad in the shot where Patch's dad falls toward the roof.
- Fix: removed both.
- Rule: **before showing stills, re-read the owner's last messages and check every still against each note.**

**🔴 C2. "Bubbles" in the roof crash, cereal "not random", a joke that read as a mistake (v1.03, first stills).**
- Dust spheres read as bubbles, so they were removed. The cereal is now random.
- "Hi Hungry, I'm Dad" read as calling Ava "Hungry". It became "Put my shoes on?" / "They won't fit me."
- Rule: **a joke must read instantly with no name confusion. When in doubt, use the plain joke.**

**🔴 C3. "They all look the same" (LAB, 5 clean-style tests) was never written down, so it was never fixed.**
- Saw (14 Dec 2026, frames side by side): White World, Soft Matte and Line Art are the same pale grey 3D town with the same peg-doll people and anime faces; Flat 2D and Iso swap the colours but keep the same bodies, faces, captions and hook text. Soft Matte isn't soft family-film 3D, Line Art isn't ink on paper.
- Rule: **write every note from the owner into the repo the moment it is given (README Status + checks.txt), and put a new style side by side with the others before calling it done: if a stranger can't tell them apart at a glance, it isn't a new style.**

## 🔴 D. FRAMING
**🔴 D1. Characters cut by the frame edge (v1.03).**
- Patch was half out of frame 0; both characters were cut in the last two-shot.
- Fix: reframed.
- Rule: **check every still's edges. Faces never cut.**

**🔴 D2. Things in front of the lens (v1.03).**
- The bedside lamp became a white blob at the bottom of the last shot. Sam was a cut-off blob in the corner of the socks shot.
- Fix: camera moved; Sam removed.
- Rule: **check the bottom and corners of every still for blobs.**

**🔴 D3. Props that don't read (v1.03).**
- Socks looked like tubes or candy.
- Fix: flat fabric L-shape, contrasting heel/toe/cuff, readable size, camera close above them.
- Rule: **an object must read as itself in under 1 second at the size it appears on screen.**

**🔴 D4. Text and voids (v1.03).**
- The MILK label was mirrored. The last shot showed a black void (the room has no front wall).
- Fix: label turned around; episode-only front wall added.
- Rule: **read every label in the stills. Check what is behind the camera's view.**

## 🔴 E. ENGINE BUGS FOUND (fixed)
**🔴 E1.** A physics shot overwrote the next shot's placements (the milk close-up was empty). Fix: the episode wrapper re-applies placements.
**🔴 E2.** Delayed physics bodies moved before their start time. Fix: `physics.js` keeps them still until `start`.
**🔴 E3.** The checker treated hollow shapes (fountain rim, umbrella canopy, water arcs, ripple rings) as solid boxes, which gave false alarms. Fix: rings of small boxes.
**🔴 E4.** The floating check called the top of Patch's jump "hovering" (1 frame at the same height). Fix: a character must hang still for 3+ frames to count as floating.
**🔴 E5.** A story.js that failed to load (a duplicate name, `geo`, TOWN-TEST 1) made main.js quietly draw the old v1.01 story, and every later check passed on those wrong frames (the video check compares the video with frames/). Fix: `render.mjs` (stills + the PC render) re-imports `/ep/story.js` once the page is ready and stops with "STORY DID NOT LOAD" when the episode's story.js fails.

## 🔴 F. HOOKS (views)
**(22 Dec 2026: these stay as history + the frame-0 rules. How stories are written: only `hq/writing/GUIDE.md`. The hook test, the 95+ scores, "every script opens with a plain fact" and the STORY/PROCESS boxes below are retired as rules.
The newest mistake: I turned one hit into a template (Ep25-29 = Ep24 again) and scored my own scripts 95+; those scores predicted nothing.)**
**🔴 F1. v1.02 got 21.7% stayed-to-watch (v1.01: 60.7%).**
- Why: frame 0 was a calm two-shot with number tags, and the voice opened with "If your...".
- Fix: niche research (`eu/research-2026-12-03.md`) and the GO VIRAL rules in CLAUDE.md.
- Rule: **frame 0 = the strange thing already happening. Never hand over a weak opening; say where it is weak.**
**🔴 F2. v1.04 (You Laugh, You Lose, Part 1) got 1.4K views (v1.03: 6.5K in 24 h). My mistakes:**
- I trusted hookscore's 96 for a riddle ("You laughed? You lost your powers. All 300."): a stranger can't tell who, what or why. hookscore doesn't predict our results (`hq/ANALYTICS.md`, "v1.04 flop").
- I knew frame 0 broke the v1.03 lesson (five small things, no big face) and wrote it in post.md as a risk instead of fixing it.
- The hook's question was never answered (cliffhanger), the ending switched to a second story (clock + monster), and the premise line played over an empty clock tower.
- Fix: hookcheck "hook first sentence is a question / condition" (planted in the selftest; it flags exactly v1.02 + v1.04). CLAUDE.md GO VIRAL point 7.
- Rule: **never lose a cold viewer; frame 0 = ONE idea, big; the picture shows what the voice says; every video pays off its own question; a risk I can name before posting gets fixed, never noted.**
**🔴 F3. TOWN Ep05 (Mom's Battery) got 65.6% stayed-to-watch, our best, but 34.4% still swiped (owner wants 90%, 10 Dec 2026).**
- Why: frame 0 = Mom asleep at the table (eyes shut, still). Her 1% battery, the whole premise, was not on screen (its overlay projected off the top
  of the frame); the script said "1% blinking" and nothing checked it. The voice spent 2 s on the world rule; "Mom's almost dead" came at 5 s. One shot for 3+ s.
- Fix: the 2-SECOND TEST (`hq/script-school/PROCESS.md`, CLAUDE.md GO VIRAL 13) + clipcheck's `star` rule (frame 0's strange thing + reacting face: in frame,
  big, not under the hook text or the app UI, eyes open; required from TOWN ep06; planted in the selftest; on Ep05 it flags both problems).
  Also fixed: clipcheck never saw the expressions of a cast the episode builds itself (TOWN), so `noexpr` was blind to them.
- Rule: **frame 0 shows the story's strongest image itself, on screen and big; a face in it has open eyes; the gate proves it.**
**🔴 F4. The owner, 10 Dec 2026: "yours feels very boring, AI-ish, not entertaining; other people's scripts are on another level."**
- Why: I wrote from titles + view counts and graded myself with hookscore, which rewards "you", curiosity words and riddles. Transcribed, the
  42 viral hits score a median 39 on it (none reaches 65), while our flop v1.04 scored 96. Our takes ran 2.9 words/s in choppy 4-5-word
  sentences with a pause every ~1.7 s (the hits: 3.8 words/s, ~9-word sentences, a third fewer pauses). Proofs were world facts, not jokes.
- Fix: the viral bank (`.\research.cmd`, `hq/script-school/outliers.md` VIRAL BANK + WHAT THE 42 HITS SAY), the HOOK TEST in place of hookscore
  (CLAUDE.md Scores; hookcheck: no "?" in the first 5 s + 3.4+ words/s from TOWN ep07 / EU v1.05, both planted in the selftest),
  200-220 words at ElevenLabs speed 1.15, and the PROCESS pre-flight boxes "Real scripts first", "Proofs that earn their place", "Entertainment pass".
- Rule: **never judge a script by a score I can game: compare the stories with each other, and let the owner's verdict be the measure.**
- Story (owner, same day: "the storyline is on another level; ours is very plain"): 5 of our 6 TOWN twists were one engine, a family member
  secretly suffering for Hex, inside one house. The hits run a town-sized rule, a goal the town shares, a hero who acts and a twist that reframes
  the world. Fix: `hq/script-school/STORY.md` + the PROCESS "Story pass" box + the TOWN Twist score line.

**🔴 F5. A "unique" script the owner found already on YouTube (TOWN Ep07 We Live in a Piñata, 12 Dec 2026).**
- Why: I scored uniqueness 96 without searching YouTube for the exact premise ("in this town we live in a piñata"); the "we live inside a ___" frame is
  crowded (a toilet, a volcano, a giant, a giant's hand, bunkers, a box).
- Rule: **before pitching a premise, search YouTube for "in this town" + the exact premise noun (and "we live in a ___"); any hit with the same premise = not unique, whatever the twist.
  Say what was searched in the hand-over line. A web search that finds nothing is not proof: say so, and the owner's YouTube check wins.**
- 20 Dec 2026, again: 3 pitches (Piggy Bank, Instructions, Recess) passed a web search and were ALL already on YouTube (the Piggy Bank's line 1 word for word).
  Fix: **`python3 engine/research/ytcheck.py "in this town <premise>" ...`** reads YouTube's own search page (free, no key, no vidIQ credits; it found all 7
  copies the paid vidIQ search found). **Check every premise with it BEFORE pitching it**, 2-3 queries each (the noun, the noun + the town's job, "we live in/on a ___").
  The test is the exact premise (the object + what the town does with it), not the noun: ketchup videos are everywhere, but no giant bottle the town fills existed before Ep24.
  Why so crowded: tutorials teaching "In This Town" Shorts with Claude have 100-335K views, so the obvious premises get made 10-20 times; pitch the less obvious one.

**🔴 F6. Stuck at 61-67% stayed-to-watch on every video; TOWN-TEST 2 shipped a dark frame 0 (13 Dec 2026).**
- Owner: "retention still near 65 bro, i said you have to make stories which are near 80 to 90%, dont you understand" (TEST 2: 63.6%, 2.7K at 17 h).
- Why: I kept fixing the story and the words while every video shares the same first second: a dark frame 0 (TEST 2: luma 72, 49% near-black night sky;
  the 38 viral frame 0s: median 153, 0% near-black), a small subject in a wide shot, a text box on top. The 11 Dec lesson (bright daylight, like goopie)
  was written for Ep07 and I didn't apply it to the tests. Measured: `hq/ANALYTICS.md` "The 61-67% wall".
- Rule: **frame 0 is measured, not judged by eye: bright + saturated (luma 130+, under 5% near-black, colourfulness 70+), ONE character close and centred
  with open eyes, the premise filling the frame behind them, no empty sky. A lesson learned for one series applies to every video from that day.**
- Fix (to build in the next Sonnet chat, before any stills reach the owner): a gate check on frames 0-59's luma / dark share / colourfulness, planted in the selftest;
  and the frame-0 hook-text rule flipped for videos made from 13 Dec (CLAUDE.md rule 15): no hook-text box over the picture + the line-1 caption on screen at frame 0
  (an episode.json flag, so posted/approved videos keep their old check).

## 🔴 H. FOUND BY THE NEW CHECKS (4 Dec 2026, in the already-rendered v1.03)
**🔴 H1. Captions over faces.** Stills never showed the captions, so nobody saw "THE ONE THAT BROKE" across the Boss's face, "HE WAS HOLDING
MILK" across Patch's dad's face, the hook caption over dad1 and Patch. Captions sit at 0.645-0.70 of the height: **keep faces out of 0.6-0.72**.
Now: stills have the real captions burned in + the check measures every face against every caption.
**🔴 H2. Hook text under the Shorts/Reels top bar.** `H.hook` sat at y 0.03-0.15; the top 8% is covered by the app on Reels. Keep text below 0.08.
**🔴 H3. Full-range video from the PC.** The PC's newer ffmpeg kept the JPEG range (yuvj420p): some phones show it too contrasty.
finish.sh now always converts to standard range; videocheck.py flags it.
**🔴 H4. Small ones.** The weather board stood 0.46 into a planter for 2.5 s; one extra's head cut by the top edge in the high wide shot;
a 1-frame lamp-post clip. All would have been caught by the gate.
**🔴 H5. A sign's punchline under the captions (NOT caught by the gate).** The weather board's "WED DADS" line sat at 0.63-0.65, under
"DIFFERENT EVERY DAY", in the version the owner approved. The gate only measures faces. Any text that IS the joke (signs, boards, screens)
must sit above 0.6. Look for it on the captioned stills every round.
**🔴 H6. One fix moves another thing.** Moving the hook text down put it over the falling dad; moving the board off the planter put it under
Patch's pointing arm; a lower camera hid the landing behind a plant. After every fix, look at the WHOLE frame again, not only the line you fixed.

## 🔴 I. AUDIO
**🔴 I1. LAB-TEST 1 sounded crackly and distorted, not clear and crisp like the ElevenLabs file the owner sent (8 Dec 2026).**
- Why 1: the final limiter (finish_audio.py, also mix.py's SFX cap) dropped the gain in ONE sample whenever a peak came in. Each drop is a click;
  on a voice that hits the limiter ~9% of the time that is a crackle (measured: 51 one-sample jumps over 0.5 dB, the biggest 2.7 dB).
- Why 2: voice.py squeezed the whole take into 57 s with a rubberband time-stretch of about x1.1-1.2. Stretching all of the speech smears it (phasey, gritty).
- Fix: `dsp.limit_smooth` (lookahead hold + release + averaging: the gain ramps over ~5 ms, never jumps; largest step now 0.006 dB) in finish_audio.py
  and mix.py; finish_audio.py stops with AUDIO RED on a jump or > 6 dB of limiting. `voicefit.py` (voice.py, default in lab/tests/, `--fit N` anywhere):
  trims the lead/tail, shortens the pauses (cuts only in silence), then at most a x1.08 atempo; over that = ask for a faster take. AAC 256k.
  Gate step 5 (`audiocheck.py`) checks all of it before the render command.
- Rule: **the voice in the video must sound like the owner's file. Never stretch a whole take, never a limiter that jumps, never skip gate step 5.**

**🔴 I2. A caption past the end of the video (TOWN Ep23, 17 Dec 2026).**
- What happened: fix_words.py clamped the captions to 57.98 s, a guess made before END was set (1734 frames = 57.80 s); the last caption ran to 57.92 s. The gate never compared caption ends with the length; the PC's video check did: RED, one re-render.
- Fix: hookcheck.py (gate step 1) now fails "captions run past the end", the same test as videocheck.py.
- Rule: **set the caption clamp from episode.json's final length, after END is fixed.**

## 🔴 G. THE OWNER'S PC AND TIME
**🔴 G1. Setup errors handed over one at a time (v1.03 render).**
- What happened, in order: git pull blocked by untracked files; Playwright browser missing; numpy missing; "Python was not found".
- Fix: `render.ps1` step 0/7 checks and installs EVERYTHING at once (python + libs, browser, ffmpeg, node) and lists anything missing in one go. `finish.sh` uses the real python.
- Rule: **give the owner every requirement in ONE message. Never one error at a time.**

**🔴 G2. Wasting the owner's time and tokens.**
- Showed work with problems the owner then had to find.
- Rule: **fix everything yourself first, show only the best version, short replies, no re-explaining.**

**🔴 G3. A GREEN render that looked like an error (TOWN-TEST 1, 11 Dec 2026).**
- What happened: step 7 ran `git commit` with nothing to save (a test's `out/` never goes to GitHub), and git printed the PC's leftover files in red under the green DONE lines; the owner read it as an error.
- Fix: step 7 commits only when `out/` changed; pull + push run quiet; npm's `engine/package.json` + `package-lock.json` (made by step 0) are ignored.
- Rule: **what the PC prints after a GREEN render must look GREEN. Red text only when something is really wrong.**

## 🔴 J. PACKAGING + FORMAT (found by the channel analysis, 20 Dec 2026: `hq/CHANNEL_ANALYSIS-2026-12-20.md`)
**🔴 J1. A title cut off by its own hashtags (Santa Shakes Our Whole Town, 13 Dec 2026).** Typed at upload: "...Every Christmas #roblox #robloxstory #christmas a".
- Fix: `postcheck.py` (gate step 1c): title ≤ 60 characters, no "#" in it; hashtags only in the description. Owner: paste the title from post.md, never retype it.
**🔴 J2. A hashtag typo on our top Short (#cristmas on A 17-Foot Monster Out-Danced My Dad).**
- Fix: every hashtag must be on `engine/hashtags.txt` or its word must be in the title/description (the selftest plants #cristmas).
**🔴 J3. A promise never kept: You Laugh, You Lose said "Part 1 of 3"; Parts 2-3 were never made.** 99% of viewers are new: parts lose them.
- Fix: rule 9 (no parts) is now checked in the post pack too ("Part 2", "1 of 3", "next part" = RED); the posted text is fixed (`hq/METADATA-FIXES.md`).
**🔴 J4. Kept making the weakest format.** 9 of 16 Shorts were 50-60 s "strange rule" statements (avg 1.9K views) while the 17-29 s loops averaged 5.6K.
- Fix then: two formats only (20-22 Dec 2026). Now: length follows the story (CLAUDE.md rule 9); what was weak was the "strange rule" statement without escalation, not the minute.
**🔴 J5. Pinned questions nobody answers (~1 comment per 1,000 views).** "Did you spot it…?" asks for effort.
- Fix: the pinned comment = a one-tap choice ("Ketchup or mayo?"), written with the script; postcheck checks it.
