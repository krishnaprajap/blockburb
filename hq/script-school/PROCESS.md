# How I write every script (script school, 7 Dec 2026)

Every series, every script, in this order. Never one-shot. Why: `ANALYSIS.md` (3 videos on writing scripts with AI).
The owner only sees the final script (steps 4-6 happen on my side). CLAUDE.md rules 1-11 still decide the shape (11 = the owner's playbook, `hq/PLAYBOOK.md`: its header first).

## Before writing
1. **Angle = the gap.** Each pitched idea names, in one line, what the top videos in the `/yt-viral` research
   *don't* do and this one does. No gap = don't pitch it. Plus the sends question (playbook Part 3): who forwards this to whom, and why?
2. **Load the context.** CLAUDE.md rules, `hq/PLAYBOOK.md` (header first), `hq/STYLE-GUIDE.md` + `hq/research-2026-12-06-viral-reels.md` (formula),
   `outliers.md` (the bank) + `voices.md` (the voice sheet), the notes log at the bottom of this file, and the series' last approved `script.md` as the voice reference.
3. **The owner's take.** If the owner gave a brief, brain dump or voice note, build the story around their words and
   their take. That's the part a model can't invent. Don't demand one if they didn't give it.

## Writing (my side)
4. **Outline first**, in the outlier bank's 6 slots, with seconds: [HOOK] frame 0 + the rule + "mine" by 4 s / [PROOFS] 3-4, exact numbers, 4-20 s /
   [COUNTDOWN] 20-36 s / [CLUES] 3, dressed up as details / [FLIP] 40-52 s, music cut, the clues listed back / [ECHO] the last line echoes the first, hard cut (loops).
   Pick 1-2 entries from `outliers.md` whose pacing fits and match their beat timing. Every number is real or clearly part of the story.
5. **Draft from the outline.** 150-168 words (Hex speaks 2.88 words/s; the max is 59.5 s), first person, every line in `voices.md`'s voice.
6. **Review pass, every draft** (the "meta prompt", run on my own draft):
   - Read it aloud line by line: flow, transitions, any line that's awkward to say.
   - Weak sections, confusing parts, missing elements: what doesn't a stranger get?
   - **The cold-viewer test comes first and decides** (rule 7): write what a stranger knows after 2 s. Not the exact rule = rewrite, whatever hookscore says (v1.04's riddle scored 96).
   - Sanity checks: `python3 .claude/skills/yt-script/hookscore.py --hook "<everything said in the first 5 s, ~15 words>"` = 65+, the gate's floor
     (ep03: "In my town, your twin copies you. Until you die. But mine stopped at 3:12." = 72), and
     `python3 .claude/skills/yt-script/slopcheck.py script.md` = clean.
   - Every line and action matches `voices.md`.
   - Fix, then run the pass again until nothing is left.
7. **Pre-flight** (below), every box ticked, then **hand over** the final script only, with the hook score and the angle in one line. Say honestly where it's still weak.

## Pre-flight (owner's playbook, 7 Dec 2026): every box, before the owner sees a script
- [ ] The first sentence is a plain fact (no `?`, no "If..."), done by ~2 s, and it passes the cold-viewer test.
- [ ] Frame 0 = ONE big visual idea + a strong face + 3-6 words of hook text (`H.hook`, complementing the spoken line, not repeating it) + an SFX hit in the first 0.5 s.
- [ ] 150-168 words (55-59 s, strictly under 59.5 s at Hex's 2.88 words/s).
- [ ] Exact numbers, 3+ proofs, a countdown or escalation, and 3 planted clues, all paid off (listed back) at the end. The last line echoes the first.
- [ ] The EU/TOWN cast split holds 100% (TOWN = Hex + new characters only, never EU's cast or rooms).
- [ ] `slopcheck.py` is clean, there are zero CTAs in the voice or on screen, and the first 5 s score 65+ on hookscore.
- [ ] Sends: who forwards this to whom, and why (a friendship, a family sacrifice, a sharp dilemma)?

## After the owner's notes
8. Every change the owner makes or asks for = one line in the log below. If it's an AI-sounding phrase, add it to
   `BANNED` in `slopcheck.py` too. The next script starts from the log, so the first draft keeps getting closer.
9. When the owner rewrites lines before recording, note roughly how much of my draft they kept (Luke: 40% -> 70%). It should go up.

## Owner script notes log (newest first: date | episode | note)
- 8 Dec 2026 | LAB-TEST 2 Soft Matte | "The voice you select for each of the 5 will be its identity, used in every video": pick each style's voice for its niche, for good (Soft Matte = Lily, White World = Noah).
- 8 Dec 2026 | EU next ideas | "Funnier": the payoff should land like a dad joke (a pun / a joke everyone knows, played for real), like the dad with the milk.
- 8 Dec 2026 | EU next ideas | Best Short so far = v1.03 "It Rained 300 Dads" (8.3K): want more like it (funny, absurd, wholesome twist),
  not only "it rained X". Aim: first 5 s (~14 words) hookscore 80-90+ (still a plain fact, no riddle) and idea score ~9.7-9.8.
- 8 Dec 2026 | LAB-TEST 1 White World | "Still not good for this niche, give something else": design the narrator with ElevenLabs Voice Design (soft, warm, slightly sad young man ~20; prompt in script.md); backup The Midnight Storyteller.
- 8 Dec 2026 | LAB-TEST 1 White World | "Which Liam?": the default Liam showed a lock on the owner's list -> "Liam - Viral Short-Form Storyteller" (no lock, no $). Skip any voice with a lock or $.
- 8 Dec 2026 | LAB-TEST 1 White World | "Theo is paid, give me a free one": free ElevenLabs voices only (default voices: Liam).
- 8 Dec 2026 | LAB-TEST 1 White World | "Give me a voice better suited to this niche": LAB tests pick the narrator voice per niche
  (emotional soulmate story = young, warm, soft: Theo on Eleven v4), not automatically Adam.
- 7 Dec 2026 | next 5 horror Shorts | Don't radically change the format yet. Experiment only with: a stronger first 2 s hook; no
  unnecessary intro; a mystery or threat in the first seconds; a payoff that makes the whole story worth it; an ending that connects back to the opening.
- 7 Dec 2026 | TOWN ep03 | "Inspired by a popular Netflix show" = a show EVERYONE knows (Stranger Things, Wednesday...), not a
  deep cut from a niche one (my Black Mirror "block people" draft was rejected). The viewer must feel the show at frame 0.
