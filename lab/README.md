# LAB: More Concepts

A slot for testing new formats. One-off "world rule" stories (the kind that got VoidCast 80x their usual views: one strange rule, five words or fewer in the title, hitting someone close: Mom, a crush, a friend, your own body).
A LAB idea that does well gets promoted to a full series.

## Status
- 8 Dec 2026: researched new animation styles and made concept stills of 6 (`lab/styles/`, sheet `lab/styles/stills/sheet_styles.jpg`;
  research `lab/research-2026-12-08-new-styles.md`). Not approved yet.
- 8 Dec 2026 (round 2, owner: "clean, not saturated like the blocky town" + the niche for each): 5 clean styles with concept stills
  (sheet `lab/styles/stills/sheet_clean.jpg`; research `lab/research-2026-12-08-clean-styles.md`). Not approved yet.

- 8 Dec 2026 (owner): a test video for all 5 clean styles, ONE BY ONE, starting with White World. Flow per test: script -> the owner sends the
  ElevenLabs voice -> I process it and give the PC render command. **No stills to the owner. Nothing is approved until the owner says so**
  (never `approve.sh` or "approved" without their word).

- 8 Dec 2026: LAB-TEST 1 White World rendered and saved by the owner (not judged/approved yet).
- 8 Dec 2026: LAB-TEST 2 Soft Matte script: "Grandma Can't Die Yet" (`lab/tests/lab-test-2-soft-matte/script.md`; hook 95 · quality 96 · uniqueness 95, 163 words, comfort_chain). Replaced the first draft (hook 70) for the owner's 95+ rule.

- 8 Dec 2026: LAB-TEST 2 voice received (Lily). Audio fix first (owner: LAB-TEST 1 rendered crackly): click-free limiter, voicefit (no whole-take stretch),
  gate step 5 audiocheck, AAC 256k (`hq/MISTAKES.md` I1). Video built: `story.js` + `audio_v001.py` (comfort_chain), render gate GREEN. Not approved.

- 9 Dec 2026: LAB-TEST 3 Line Art script: "212 Days of Rain" (`lab/tests/lab-test-3-line-art/script.md`; hook 95 · quality 97 · uniqueness 95, 161 words, school_rooftop; refined once on the owner's ask).
  Voice = "June" (new Voice Design voice, low + husky spoken-word girl, ~20). Owner moved on to it before rendering LAB-TEST 2 (renders 2 later).

- 9 Dec 2026: LAB-TEST 3 voice received (June). Video built: `story.js` + `audio_v001.py` (school_rooftop; the rain bed rides in the music stem so it never covers the words),
  render gate GREEN. Hook measured on June's timings = 77 ("Why?" at 5.6 s; re-record the first line faster for 95). Not approved.

- 9 Dec 2026: LAB-TEST 4 Flat 2D script: "30 Nights Awake" (`lab/tests/lab-test-4-flat/script.md`; hook 95 · quality 96 · uniqueness 95, 167 words, numbers).
  Voice received: the owner used ElevenLabs "Roger - Laid-Back, Casual, Resonant" (v4). Video built: `story.js` + `audio_v001.py` (numbers), render gate GREEN.
  Hook measured on Roger's timings = 74 ("Night 30. Why?" at 5.5-6.5 s; re-record the first line faster for 95). Not approved.

- 9 Dec 2026: LAB-TEST 5 Iso Miniature script: "1 Meter Every Night" (`lab/tests/lab-test-5-iso/script.md`; hook 96 · quality 96 · uniqueness 95, 165 words, fallen_down).
  Refined once on the owner's ask: the hook is timed to fit 5 s at the real pace of the last two takes; every clue gets a "why" line in the flip.
  Voice = "Wren" (new Voice Design voice, crisp dry young British woman, designed as 19; the owner made it: Eleven v4, stability 40, similarity 75).
  10 Dec 2026: video built: `story.js` (the floating island set at x 40000) + `audio_v001.py` (fallen_down), render gate GREEN on every frame. Hook measured on Wren's timings = 95. Not approved.

**Next step:** the owner renders LAB-TEST 5 on the PC: `.\render.cmd lab\tests\lab-test-5-iso`. LAB-TEST 4 is rendered (videocheck GREEN: `lab/tests/lab-test-4-flat/out/`), LAB-TEST 3 is rendered (`lab/tests/lab-test-3-line-art/out/`) and LAB-TEST 2 is rendered (owner's PC, videocheck GREEN: `lab/tests/lab-test-2-soft-matte/out/`), not judged yet.
Each style's voice = its identity in every video of that style (owner, 8 Dec 2026): White World = Noah, Soft Matte = Lily, Line Art = June, Flat 2D = Roger (the owner's pick), Iso Miniature = Wren.
All 5 LAB tests are built; then the owner judges them (one at a time, only when the owner says).

## Clean styles (8 Dec 2026, round 2, not picked; same score /10)
1. **White World + One Colour** 9.0: white town, she is the only colour ("Only my soulmate has color"). Niche: one-rule / mystery / soulmate. Our lane, fresh, cheapest.
2. **Soft Matte 3D** 8.6: soft family-film 3D ("My grandma sets 2 plates every night"). Niche: family storytime. Strongest proof (3.7M at 625x), crowded.
3. **Line Art + One Accent** 8.2: ink on paper, one red thing ("She holds an umbrella for nobody"). Niche: heartbreak / poetic. Big IG proof (1.4M at 767x).
4. **Flat 2D Vector** 8.0: two palettes, phone light ("I stopped sleeping for 30 days"). Niche: what-if / body / survival. Proven, crowded.
5. **Iso Miniature** 7.8: floating island town, tilt-shift ("This town shrinks 1 meter a day"). Niche: world-building / sims. No faces.

## New styles (8 Dec 2026, not picked; score /10 = viral proof + anyone test + fresh + makeable here)
1. **Living Objects** 9.0: glossy everyday objects with anime faces ("This mug has 2 days left"). Strongest proof (object dramas 16.6M, 11x). Easiest to make.
2. **Paper Town** 8.8: cut-paper shadow-box diorama, split-pin puppets ("Someone cut the moon's string"). Papercraft Shorts 7.6M (61x); no one tells rule stories in it.
3. **Clay Town** 8.6: plasticine people with fingerprints, 12 fps stop-motion feel ("Every hug leaves a dent"). Clay fables 1.5M; clay minis 25M.
4. **Jelly Town** 8.2: see-through gummy people; the rule lives inside the body ("My heart glows when I lie").
5. **Knit Town** 7.6: knitted plush people, embroidered eyes ("Sad people unravel here"). Cosy and fresh, thinner proof.
6. **Shadow Theatre** 7.2: backlit paper screen, coloured lace puppets + black shadows ("My shadow packed a suitcase"). Cheapest, moodiest, least proof.

## Ideas (not picked)
- **The Vending Machine That Takes Memories** (owner's playbook, 7 Dec 2026, scored 8.8; `hq/PLAYBOOK.md` Part 5): object POV. A town vending machine watches kids trade memories for snacks. Uses the existing town vending machine.

## Naming
Tests: LAB-TEST 1, LAB-TEST 2… (no version numbers). Folder: `lab/tests/lab-test-1-name/`.
