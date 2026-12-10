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
   **TOWN (anchor rule, owner 10 Dec 2026, `town/README.md`):** outline in 4 beats instead: [HOOK] "In this town," + the plain fact + the anchor by ~4 s /
   [BUILD] a new beat every 5-8 s, any engine (proofs, a countdown, a search, suspects, a real-time clock) / [PAYOFF] answers the anchor and every plant /
   [CUT] hard cut on the payoff. The 6 slots above are one option there, not the template.
5. **Draft from the outline.** 150-168 words (Hex speaks 2.88 words/s; the max is 59.5 s), first person, every line in `voices.md`'s voice.
6. **Review pass, every draft** (the "meta prompt", run on my own draft):
   - Read it aloud line by line: flow, transitions, any line that's awkward to say.
   - Weak sections, confusing parts, missing elements: what doesn't a stranger get?
   - **The cold-viewer test comes first and decides** (rule 7): write what a stranger knows after 2 s. Not the exact rule = rewrite, whatever hookscore says (v1.04's riddle scored 96).
   - Scores (owner, 8 Dec 2026): hook 95+ = `python3 .claude/skills/yt-script/hookscore.py --hook "<everything said in the first 5 s, ~15 words>"`
     (the render gate's hard floor is 65), quality 95+ and uniqueness 95+ (rubric: "Scores" below). hookscore counts words: 95+ needs 2+ "you"
     (one in the first 6 words), 3 stake words (never, lose, stop, before, die...), 4 curiosity words (except, until, but, before, nobody, why...),
     2+ numbers or names and 9-24 words, still as a plain fact. Tested: "You never see color, except your soulmate. Until you lose them.
     But mine stopped before 7:40 Monday." = 95 (ep03's opener = 72, White World's = 71: both under the new bar). And
     `python3 .claude/skills/yt-script/slopcheck.py script.md` = clean.
   - Every line and action matches `voices.md`.
   - Fix, then run the pass again until nothing is left.
7. **Pre-flight** (below), every box ticked, then **hand over** the final script only, with the three scores (hook · quality · uniqueness, each 95+) and the angle in one line. Say honestly where it's still weak.

## 🔴 The 2-SECOND TEST (owner, 10 Dec 2026: target 90% "stayed to watch"; Ep05, our best, got 65.6%)
The swipe happens in about 1 s, before a viewer hears 4 words. So a script is more than words: it carries its first 2 s as ONE package
(picture + sound + hook text + voice, all saying the same strange thing and its danger), written in script.md under **2-SECOND PACKAGE**
and checked like the words. Ep05 lost 34.4% because frame 0 was Mom asleep (eyes shut, still) with her battery OFF screen, the voice spent
2 s on the world rule, and "Mom's almost dead" came at 5 s (`hq/MISTAKES.md` F3). All 8 boxes, or it isn't handed over:
1. [ ] **Frame 0 = the strange thing itself, big:** the impossible object, number or event the title is about (not the setup, not the place),
       readable on a phone in half a second.
2. [ ] **A face reacting to it at frame 0:** eyes open, a strong expression (shock, horror, cry, teary, angry, worried, laugh), medium close-up
       or closer. Never asleep, never from behind, never neutral.
3. [ ] **Already moving at frame 0** (falling, flashing, glowing, fading, a push-in), and **something visibly changes by ~1.5 s**
       (a cut, a punch-in, the thing reacting).
4. [ ] **An on-topic sound at 0.0 s** that tells the story by itself (a flatline, a low-battery chirp, a school bell, sleigh bells), not a generic whoosh.
5. [ ] **Hook text, 3-6 words = the danger or the impossible fact**, one idea, never covering the strange thing or the face.
6. [ ] **Voice: "In this town," + the rule + its danger in ONE sentence, done by ~2 s** (no pause after "town"); **personal by ~3.5 s**
       (my mom, me); **the anchor by ~4 s**.
7. [ ] **Sound-off test:** write what a stranger knows from frame 0 + the hook text alone. If it isn't the premise and the danger, redo frame 0.
8. [ ] **The gate proves it:** `checks.txt` names frame 0's stars, `star prop:<thing> 0` + `star <who> 0` (in frame, big, not under the hook
       text or the app UI, eyes open; a UI panel's name = its `W.ov` key). Required from TOWN ep06; other series set `"star0": true` in episode.json.
Hand-over line: `hook NN · quality NN · uniqueness NN · 2-sec 8/8`. After posting, the stayed-to-watch % goes next to the package in `hq/ANALYTICS.md`,
so we learn which box moved it.

## Pre-flight (owner's playbook, 7 Dec 2026): every box, before the owner sees a script
- [ ] The first sentence is a plain fact (no `?`, no "If..."), done by ~2 s, and it passes the cold-viewer test.
- [ ] The 2-SECOND TEST passes 8/8 (above): frame 0 = the strange thing big + a face reacting (eyes open) + 3-6 words of hook text (`H.hook`, complementing
      the spoken line, not repeating it) + an on-topic sound at 0.0 s; the package is written in script.md and its stars in checks.txt.
- [ ] 150-168 words (55-59 s, strictly under 59.5 s at Hex's 2.88 words/s).
- [ ] EU + LAB: exact numbers, 3+ proofs, a countdown or escalation, and 3 planted clues, all paid off (listed back) at the end. The last line echoes the first.
- [ ] TOWN (anchor rule): the voice opens with exactly "In this town,"; the anchor is set by ~4 s and only the end answers it; a new beat every 5-8 s;
      every plant is paid off; the end lands on the payoff (an echo of the first line is a bonus, not a must).
- [ ] The EU/TOWN cast split holds 100% (TOWN = Hex + new characters only, never EU's cast or rooms).
- [ ] `slopcheck.py` is clean, there are zero CTAs in the voice or on screen, and the first 5 s score 95+ on hookscore.
- [ ] Script quality 95+ and uniqueness 95+ on the rubric (Scores), scored honestly, with the 3 closest existing videos named.
- [ ] Sends: who forwards this to whom, and why (a friendship, a family sacrifice, a sharp dilemma)?
- [ ] Timed hook (owner, 9 Dec 2026): the first sentence is 10 syllables or fewer (the gate wants it done by 2.2 s), and the hook fits 5 s at the
      measured pace of our takes (~5.3 syllables/s inside a sentence, ~0.4 s per sentence break: about 18 syllables in 3 sentences).
      It scores 95+ whether the 5 s window ends on its "?" or runs into the next line (start that line with a curiosity word, e.g. "Nobody").
- [ ] Logic + refine pass: the numbers add up, the flip uses only what the viewer has already seen (no new rule at the twist),
      every clue gets its own "why" line, every proof lands in one listen. Read the whole thing aloud twice before hand-over.
- [ ] Proofs that earn their place (retention + the viral bank, 10 Dec 2026, `outliers.md` VIRAL BANK): after the hook, 3-5 two-beat gags
      (a named townsperson + an exact number, then a deadpan consequence line), ~10-15 s in all, at least one planted for the end (a callback
      or the twist's clue), and the turn by ~18-25 s. Never a list of world facts at a slow pace: Ep03 lost a third of its viewers there
      (4 proofs, 12.5 s, 2.9 words/s, none paid off); v1.04 lost a third in 5 s of setup.
- [ ] Real scripts first (owner, 10 Dec 2026): before outlining, read the closest hits in `outliers.md` (VIRAL BANK) + their transcripts/sheets in `hq/script-school/viral/raw/`
      and say which one the structure learns from and what ours does better. Write 3 different drafts; only the best reaches the owner.

## Scores (owner, 8 Dec 2026): hook 95+, script quality 95+, uniqueness 95+, or rewrite
Score every part honestly; a part that breaks its rule scores 0; never round up. A script under 95 on any score is rewritten before the
owner sees it. If it still can't reach 95, say which part is stuck and pitch a stronger angle instead of handing it over.
**Script quality /100**
- 20 Cold open: a stranger knows the exact premise after 2 s (plain fact, no "?", no "If"), and frame 0 shows it.
- 15 Proofs: 3-4 funny proofs of the rule, exact numbers, each one bigger or funnier than the last.
- 15 Clues: 3 plants disguised as details, all listed back and flipped at the end.
- 20 Twist: reframes the whole story in one line; a surprise that is fair on a rewatch.
- 10 Ending: the last line echoes the first; a hard cut that loops; no CTA.
- 10 Tight: 150-168 words, every line moves the story, `slopcheck.py` clean, every line in `voices.md`'s voice.
- 10 Feeling + sends: one real beat (a laugh, an ache or an "aww") and a clear reason to forward it to someone.
**TOWN (anchor rule, owner 10 Dec 2026): same 100, three lines read differently** (any structure can score full marks):
- 15 Proofs -> **Build:** a new beat every 5-8 s that pulls the anchor tighter (proofs, steps, suspects, scares), exact numbers, each bigger than the last.
- 15 Clues -> **Setup:** the payoff is planted early so a rewatch pays (clues, a frame-0 detail, a running gag), and every plant is paid off.
- 10 Ending -> lands ON the payoff, hard cut that loops, no CTA (echoing the first line is a bonus, not a must).
**Uniqueness /100**
- 40 Premise: no video in the `/yt-viral` research, `outliers.md` or a fresh search (vidIQ outliers, YouTube) does this rule. Name the 3 closest and the difference.
- 30 Twist: not the niche's stock twist (dead all along, a dream, a twin, a time loop) unless the angle on it is new; say what's new.
- 20 Details: specific images and numbers nobody has used (not "a girl with a secret").
- 10 Ours: not a repeat of our own posted episodes or the series slate.

## After the owner's notes
8. Every change the owner makes or asks for = one line in the log below. If it's an AI-sounding phrase, add it to
   `BANNED` in `slopcheck.py` too. The next script starts from the log, so the first draft keeps getting closer.
9. When the owner rewrites lines before recording, note roughly how much of my draft they kept (Luke: 40% -> 70%). It should go up.

## Owner script notes log (newest first: date | episode | note)
- 10 Dec 2026 | TOWN Ep06 | "i didnt like this script, make something else with the updated rules" -> Quit Santa dropped
  (`town/rejected/quit-santa-script.md`; no reason given: my guess is the rule "quit Santa, you're 40" needed a second to parse and the
  loophole twist was clever, not felt). New Ep06 "Dad's Snore": a joke everyone knows played for real ("you stop snoring, you die"), a
  monster at the window at frame 0, Dad in the premise + the answer, the twist felt, not figured out ("he wasn't dying, he was finally
  sleeping"). 3 drafts again (B Mom's One No: hook 70, a new rule at the twist; C Moms stop time: no danger at frame 0, hook 54).
  -> the owner: "ok go on" = OK'd as written (kept 100%), voice next.
- 10 Dec 2026 | TOWN Ep06 | "Give me the next script according to the analytics: the mom and the dad rained video got more views."
  -> a parent at the heart (CLAUDE.md GO VIRAL 14): Quit Santa, "Mom quit before 9, why is she still 32?" (Mom = premise + answer).
  Written to the 2-SECOND TEST + the other chat's new boxes the same day: no setup stretch (the first event at ~5 s, no proof list),
  3 drafts (A: "why am I still 13?" soft loophole; B: tonight's countdown, hook 64; C handed over). Real scripts first waits for research.cmd.
- 10 Dec 2026 | ALL | "You can give way better scripts than what you're giving. Why so weak? Tell me any tool you need." -> my scripts came
  from titles + view counts (never the hits' real scripts) and from my own scores. Now: `.\research.cmd` (owner's PC) downloads the captions +
  contact sheets of 42 viral story Shorts into `hq/script-school/viral/`; vidIQ is linked to the channel, so I read our own retention curves;
  pre-flight boxes "Proofs that earn their place" (first named "No setup stretch") + "Real scripts first" (3 drafts, the best one only).
- 10 Dec 2026 | TOWN Ep05 stats (65.6% stayed) | "Make scripts that hook and engage so hard that I see 90 here." -> the 2-SECOND TEST (above) +
  the gate's `star` rule. Ep05's frame 0 had the face asleep and the strange thing off screen; the stake came at 5 s.
- 10 Dec 2026 | TOWN | "Not limited to In this town with a twist and an ending: any idea in the niche that works and is unique, any story, any twist. It just has to start with In this town and hook people like an anchor." -> the anchor rule (town/README.md Format), CLAUDE.md rule 12, hookcheck's opener check, the TOWN lines in step 4, Pre-flight and Scores.
- 9 Dec 2026 | LAB-TEST 5 Iso | "Refine the script more" (2nd time running): my first hand-over had a 20-word hook that can't fit 5 s (LAB 3/4 were written at 95 and measured 77/74), an unclear "90 lost", a proof that needed a second listen and a rule ("dirt floats") invented at the twist. Now the "Timed hook" + "Logic + refine pass" pre-flight boxes.
- 9 Dec 2026 | LAB-TEST 3 Line Art | "Refine the script more": the first draft was handed over too early. Run a second full review pass before hand-over: every hook word earns its 5 s, every proof clear in one listen, the flip explains WHY each clue happened (not just lists it).
- 8 Dec 2026 | LAB-TEST 2 Soft Matte | "The voice you select for each of the 5 will be its identity, used in every video": pick each style's voice for its niche, for good (Soft Matte = Lily, White World = Noah).
- 8 Dec 2026 | all series | "Hook score should be 95+, and script quality and uniqueness should be 95+": the three scores, each 95+, before any script reaches the owner (Scores above). Replaces 65+ / 80-90+.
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
