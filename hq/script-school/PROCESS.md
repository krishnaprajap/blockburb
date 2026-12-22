# How I write every script (script school, 7 Dec 2026)
> **REFERENCE ONLY since 22 Dec 2026 (owner).** Nothing in this file is a rule for new scripts any more, whatever its wording says. The one authority on ideas, hooks, structure, narrator and endings is `hq/writing/GUIDE.md`.
> Kept for: the owner's script notes log at the bottom (new notes go in `hq/writing/PICKS.md`) and the frame-0 history.

Every series, every script, in this order. Never one-shot. Why: `ANALYSIS.md` (3 videos on writing scripts with AI).
The owner only sees the final script (steps 4-6 happen on my side). CLAUDE.md rules 1-11 still decide the shape (11 = the owner's playbook, `hq/PLAYBOOK.md`: its header first).

## Before writing
1. **Angle = the gap.** Each pitched idea names, in one line, what the top videos in the `/yt-viral` research
   *don't* do and this one does. No gap = don't pitch it. Plus the sends question (playbook Part 3): who forwards this to whom, and why?
2. **Load the context.** CLAUDE.md rules, `hq/PLAYBOOK.md` (header first), `hq/STYLE-GUIDE.md` + `hq/research-2026-12-06-viral-reels.md` (formula),
   `STORY.md` (the story manual: 5 engines, 9 story tests, how the story is told, what type of story) + `outliers.md` (the bank) + `voices.md` (the voice sheet), the notes log at the bottom of this file, and the series' last approved `script.md` as the voice reference.
3. **The owner's take.** If the owner gave a brief, brain dump or voice note, build the story around their words and
   their take. That's the part a model can't invent. Don't demand one if they didn't give it.

## Writing (my side)
4. **Outline first**, in the outlier bank's 6 slots, with seconds: [HOOK] frame 0 + the rule + "mine" by 4 s / [PROOFS] 3-4, exact numbers, 4-20 s /
   [COUNTDOWN] 20-36 s / [CLUES] 3, dressed up as details / [FLIP] 40-52 s, music cut, the clues listed back / [ECHO] the last line echoes the first, hard cut (loops).
   Pick 1-2 entries from `outliers.md` whose pacing fits and match their beat timing. Every number is real or clearly part of the story.
   **Story first (owner, 10 Dec 2026, `STORY.md`):** before any beat, pick ONE of its 5 engines + a twist kind and fill its 58 s map;
   its 9 story tests pass at the outline, not after the draft.
   **TOWN (anchor rule, owner 10 Dec 2026, `town/README.md`):** outline in 4 beats instead: [HOOK] "In this town," + the plain fact + the anchor by ~4 s /
   [BUILD] a new beat every 5-8 s, any engine (proofs, a countdown, a search, suspects, a real-time clock) / [PAYOFF] answers the anchor and every plant /
   [CUT] hard cut on the payoff. The 6 slots above are one option there, not the template.
5. **Draft from the outline.** 200-220 words (owner, 10 Dec 2026: the short hits speak 3.8 words/s, ours were 2.9; the max is 59.5 s), first person,
   every line in `voices.md`'s voice. Told like a story to a friend, and every sentence is a picture or a punchline (`outliers.md`, "HOW THEY WRITE
   A LINE"). Length isn't the point (goopie's median sentence is 6 words, the YouTube hits ~7-9): a fragment works when it's a picture or a punch;
   moody, abstract fragments ("Eyes shut. Silent.") and lines that only explain read as AI, and each stop costs a pause.
6. **Review pass, every draft** (the "meta prompt", run on my own draft):
   - Read it aloud line by line: flow, transitions, any line that's awkward to say.
   - Weak sections, confusing parts, missing elements: what doesn't a stranger get?
   - **The cold-viewer test comes first and decides** (rule 7): write what a stranger knows after 2 s. Not the exact rule = rewrite (v1.04's riddle scored 96 on hookscore and flopped).
   - **HOOK TEST** (owner, 10 Dec 2026, replaces hookscore 95+; from the 42 transcribed hits, `outliers.md` "WHAT THE 42 HITS SAY"), 3 boxes:
     (1) the first sentence = the rule + its consequence, both plain facts, done by ~2 s (the gate allows 2.2 s);
     (2) a stake that makes it personal by ~5 s ("mine", a mom or dad, an exact deadline);
     (3) no question in the first 5 s, except a short "See that ___?" pointer at something on screen (owner, 11 Dec 2026; 41 of the 42 hits
     ask none, 28 of the 37 goopie.yt reels point; the render gate checks it from TOWN ep07 / EU v1.05).
     hookscore.py is retired for scripts: it counts "you", curiosity words and riddles, and gave the hits a median 39 (max 61).
     Then quality 95+ and uniqueness 95+ (rubric: "Scores" below), and `python3 .claude/skills/yt-script/slopcheck.py script.md` = clean.
   - Every line and action matches `voices.md`.
   - Fix, then run the pass again until nothing is left.
7. **Pre-flight** (below), every box ticked, then **hand over** the final script only, with hook test 3/3 · quality · uniqueness (each 95+) · 2-sec 8/8 and the angle in one line. Say honestly where it's still weak.

## 🔴 The 2-SECOND TEST (owner, 10 Dec 2026: target 90% "stayed to watch"; Ep05, our best, got 65.6%)
The swipe happens in about 1 s, before a viewer hears 4 words. So a script is more than words: it carries its first 2 s as ONE package
(picture + sound + hook text + voice, all saying the same strange thing and its danger), written in script.md under **2-SECOND PACKAGE**
and checked like the words. Ep05 lost 34.4% because frame 0 was Mom asleep (eyes shut, still) with her battery OFF screen, the voice spent
2 s on the world rule, and "Mom's almost dead" came at 5 s (`hq/MISTAKES.md` F3). From 13 Dec 2026 (owner: "near 80 to 90"; every video sat at 61-67%,
`hq/MISTAKES.md` F6) box 5 changed and box 9 is new; script.md opens with **DESIGNED FOR 80-90% STAYED TO WATCH**. All 9 boxes, or it isn't handed over:
1. [ ] **Frame 0 = the strange thing itself, big:** the impossible object, number or event the title is about (not the setup, not the place),
       readable on a phone in half a second.
2. [ ] **A face reacting to it at frame 0:** eyes open, a strong expression (shock, horror, cry, teary, angry, worried, laugh), medium close-up
       or closer. Never asleep, never from behind, never neutral.
3. [ ] **Already moving at frame 0** (falling, flashing, glowing, fading, a push-in), and **something visibly changes by ~1.5 s**
       (a cut, a punch-in, the thing reacting).
4. [ ] **An on-topic sound at 0.0 s** that tells the story by itself (a flatline, a low-battery chirp, a school bell, sleigh bells), not a generic whoosh.
5. [ ] **No hook-text box over the picture** (13 Dec 2026, CLAUDE.md rule 15): the burned-in caption of line 1 (and/or an in-world sign, screen or label)
       carries the words from frame 0. (Until 12 Dec: 3-6 words of hook text.)
6. [ ] **Voice: "In this town," + the rule + its danger in ONE sentence, done by ~2 s** (no pause after "town"); **personal by ~3.5 s**
       (my mom, me); **the anchor by ~4 s**.
7. [ ] **Sound-off test:** write what a stranger knows from frame 0 + the line-1 caption alone. If it isn't the premise and the danger, redo frame 0.
8. [ ] **The gate proves it:** `checks.txt` names frame 0's stars, `star prop:<thing> 0` + `star <who> 0` (in frame, big, not under the hook
       text or the app UI, eyes open; a UI panel's name = its `W.ov` key). Required from TOWN ep06; other series set `"star0": true` in episode.json.
9. [ ] **BRIGHT FRAME 0** (13 Dec 2026, CLAUDE.md rule 15): the first 2 s bright + saturated and measured by the gate (mean luma 130+, near-black 8% or less,
       colourfulness 70+; the 38 viral frame 0s: 153 / 0% / 87); ONE character close + centred (face above the captions, under the top bar), dressed bright
       for the story's world; the premise filling the frame behind them; no night or empty sky (a story that is itself dark, like a basement, says why).
Hand-over line: `hook NN · quality NN · uniqueness NN · 2-sec 9/9`. After posting, the stayed-to-watch % goes next to the package in `hq/ANALYTICS.md`,
so we learn which box moved it.

## Pre-flight (owner's playbook, 7 Dec 2026): every box, before the owner sees a script
- [ ] **Ep24 retention (owner, 20 Dec 2026: 78.5% stayed, flat from 0:32 to the end, every loss in the first 32 s; `hq/ANALYTICS.md` "Ep24 lesson"):**
      setup ≤ 15 s; a close face in every shot of the first 10 s (no empty sign/sky/queue shots); no "here's how it works" line (show the
      system through gags); the first named character gag by ~0:15, then a new one every 4-6 s.
- [ ] The first sentence is a plain fact (no `?`, no "If..."), done by ~2 s, and it passes the cold-viewer test.
- [ ] The 2-SECOND TEST passes 9/9 (above): frame 0 = the strange thing big + a face reacting (eyes open), bright and measured, no hook-text box
      (13 Dec 2026) + an on-topic sound at 0.0 s; the package is written in script.md and its stars in checks.txt.
- [ ] The format (owner, 20 Dec 2026, CLAUDE.md rule 17; the 55-59 s length is retired): LOOP = 50-90 words, 17-26 s, ONE absurd picture with a mom or dad, a hard cut ON the payoff
  (`town/FORMAT-LOOP.md`); LONG (TOWN) = 430-500 words, 1:55-2:10 (`town/FORMAT-LONG.md`). Flowing ~9-word sentences; the gate checks each format's length + pace.
- [ ] The pinned comment is written WITH the script: a one-tap choice the story sets up (a side to take, a yes/no about your own family), not "did you spot it?".
      **TOWN (owner, 20 Dec 2026): the LONG format, `town/FORMAT-LONG.md`: 430-500 words, 1:55-2:10, 3.7-4.0 words/s, its beat map line by line
      (each beat's time written next to the script line), episode.json `"format": "long"`.**
- [ ] EU + LAB: exact numbers, 3+ proofs, a countdown or escalation, and 3 planted clues, all paid off (listed back) at the end. The last line echoes the first.
- [ ] TOWN (anchor rule): the voice opens with exactly "In this town,"; the anchor is set by ~4 s and only the end answers it; a new beat every 5-8 s;
      every plant is paid off; the end lands on the payoff (an echo of the first line is a bonus, not a must).
- [ ] The EU/TOWN cast split holds 100% (TOWN = Hex + new characters only, never EU's cast or rooms).
- [ ] `slopcheck.py` is clean, there are zero CTAs in the voice or on screen, and the HOOK TEST passes 3/3 (step 6).
- [ ] Script quality 95+ and uniqueness 95+ on the rubric (Scores), scored honestly, with the 3 closest existing videos named.
- [ ] Sends: who forwards this to whom, and why (a friendship, a family sacrifice, a sharp dilemma)?
- [ ] Timed hook (owner, 9 Dec 2026): the first sentence is 10-12 syllables (the gate wants it done by 2.2 s), and the hook fits 5 s at the
      pace of our takes (~5.3 syllables/s inside a sentence at ElevenLabs speed 1.0, ~6 at 1.15; ~0.4 s per sentence break).
      No question in the 5 s window but a "See that ___?" pointer (owner, 11 Dec 2026): the line that runs past 5 s carries the story on, it doesn't tease.
- [ ] Logic + refine pass: the numbers add up, the flip uses only what the viewer has already seen (no new rule at the twist),
      every clue gets its own "why" line, every proof lands in one listen. Read the whole thing aloud twice before hand-over.
- [ ] Proofs that earn their place (retention + the viral bank, 10 Dec 2026, `outliers.md` VIRAL BANK): after the hook, 3-5 two-beat gags
      (a named townsperson + an exact number, then a deadpan consequence line), ~10-15 s in all, at least one planted for the end (a callback
      or the twist's clue), and the turn by ~18-25 s. Never a list of world facts at a slow pace: Ep03 lost a third of its viewers there
      (4 proofs, 12.5 s, 2.9 words/s, none paid off); v1.04 lost a third in 5 s of setup.
- [ ] Entertainment pass (owner, 10 Dec 2026: "yours feel boring, AI-ish, not entertaining"): every beat is a laugh, a gasp or an ache, never
      information alone; 3+ laugh lines (a specific, weird detail + a deadpan consequence); one character with an attitude of their own
      (a mom, a dad, a grandma, a rival) and one line in their own words; zero lines that would fit any video ("Nobody knew why",
      "Everything changed", "And that's when"). Read it as a stranger: who would you send it to? A line that only explains = cut it or make it funny.
- [ ] Story pass (owner, 10 Dec 2026: "the storyline is on another level; ours is very plain"): the 9 story tests in `STORY.md` (scale + source, world,
      goal, the hero acts, a twist that reframes the world with 2+ clues already shown, wow, ending, ours, telling). Write down the stranger's reaction
      at the twist ("oh, clever" / "whoa"); "aww" alone = rebuild. A parent rides on the world twist, never replaces it (5 of our 6 were a family secret).
- [ ] Real scripts first (owner, 10 Dec 2026): before outlining, read the closest hits in `outliers.md` (VIRAL BANK) + their transcripts/sheets in `hq/script-school/viral/raw/`
      and say which one the structure learns from and what ours does better. Write 3 different drafts; only the best reaches the owner.

## Scores (owner, 8 Dec 2026; the hook = the HOOK TEST from 10 Dec): hook test 3/3, script quality 95+, uniqueness 95+, or rewrite
Score every part honestly; a part that breaks its rule scores 0; never round up. A script under 95 on any score is rewritten before the
owner sees it. If it still can't reach 95, say which part is stuck and pitch a stronger angle instead of handing it over.
**Script quality /100**
- 20 Cold open: a stranger knows the exact premise after 2 s (plain fact, no "?", no "If"), and frame 0 shows it.
- 15 Proofs: 3-4 funny proofs of the rule, exact numbers, each one bigger or funnier than the last.
- 15 Clues: 3 plants disguised as details, all listed back and flipped at the end.
- 20 Twist: reframes the whole story in one line; a surprise that is fair on a rewatch.
- 10 Ending: the last line echoes the first; a hard cut that loops; no CTA.
- 10 Tight: 200-220 words in flowing ~9-word sentences, every line moves the story, `slopcheck.py` clean, every line in `voices.md`'s voice.
- 10 Feeling + sends: one real beat (a laugh, an ache or an "aww") and a clear reason to forward it to someone.
**TOWN (anchor rule, owner 10 Dec 2026): same 100, four lines read differently** (any structure can score full marks):
- 15 Proofs -> **Build:** a new beat every 5-8 s that pulls the anchor tighter (proofs, steps, suspects, scares), exact numbers, each bigger than the last.
- 15 Clues -> **Setup:** the payoff is planted early so a rewatch pays (clues, a frame-0 detail, a running gag), and every plant is paid off.
- 20 Twist -> reframes the world or the rule with 2+ clues already shown (`STORY.md` test 5); a twist that is only a family member's secret love scores 10 at most.
- 10 Ending -> lands ON the payoff, hard cut that loops, no CTA (echoing the first line is a bonus, not a must).
**Uniqueness /100**
- 40 Premise: no video in the `/yt-viral` research, `outliers.md` or a fresh YouTube search (`python3 engine/research/ytcheck.py`, free; MISTAKES F5) does this rule. Name the 3 closest and the difference.
- 30 Twist: not the niche's stock twist (dead all along, a dream, a twin, a time loop) unless the angle on it is new; say what's new.
- 20 Details: specific images and numbers nobody has used (not "a girl with a secret").
- 10 Ours: not a repeat of our own posted episodes or the series slate, nor the twist kind of our last 3 (`STORY.md` test 8).

## After the owner's notes
8. Every change the owner makes or asks for = one line in the log below. If it's an AI-sounding phrase, add it to
   `BANNED` in `slopcheck.py` too. The next script starts from the log, so the first draft keeps getting closer.
9. When the owner rewrites lines before recording, note roughly how much of my draft they kept (Luke: 40% -> 70%). It should go up.

## Owner script notes log (newest first: date | episode | note)
- 22 Dec 2026 | TOWN Ep28/Ep29 | "write me two absolute banger scripts which can outperform the ketchup video ... retention near 80% ... dont use any previous script, make 2 new fresh scripts" -> ~45 premises ytchecked (nearly every household object + "in this town" is taken; clean: a shaken soda can, licking a lollipop to the middle, one noodle, a watched pot). Written: Ep28 Soda (threat engine + family-car twist) and Ep29 Lollipop (quest engine + nested-worlds twist). Lesson: keep Ep24's clock and fixes, but write every beat fresh: Ep25/26 reused Ep24's crisis/chase/nod lines almost word for word and Ep26 hit the wall again.
- 20 Dec 2026 | TOWN Ep26 | v1 Salt -> "nah bro give something good" (`town/rejected/pass-the-salt-script.md`; my guess: clever but small, no spectacle: a shaker pushed along a table vs Ep24's giant bottle, steamrollers, a hand from the sky). 14 more premises checked, all taken (birthday-cake town: 15+ in 2 weeks; balloon, tickle, tooth, moon, pizza, fridge, cat, ice-cream truck, hide-and-seek, thermostat). v2 = back to the owner's own seed, made ours: "In This Town, We Make Fries for a Giant" (the giant, the potato hall, peel/cut/fry, Steve) + the twist: he ordered SMALL fries (the speaker crackled), the mountain is his car, our town is a drive-thru. Lesson: the owner wants a giant + spectacle + food (Ep24's DNA); when an owner's seed is half-taken, keep the free half (the giant) and change the taken half, don't drop it.
- 20 Dec 2026 | TOWN Ep26 | the owner's seed: "in this town there is a giant at the top of the mountain and he wants to eat potato fries / a big hall filled with potatoes / we peel, cut and fry / add steve" -> ytcheck: "a mountain of potatoes... everybody peels them" exists several times -> the owner: "make something new then / learn from the ketchup video and make a new script" (Ep24 25K at 35 h). 9 premises checked, 8 taken (pickle jar: exact premise + the "I loosened it" meme already made). v1 = "Passing the Salt Takes 300 Years": Ep24's recipe (one giant known object with its word, a 300-year town job, family gags, Steve's nod, a world twist with a frame-0 clue) + a new twist kind (the table circles the world; they passed it the long way; the "high five" guy asked for it). Lesson: the food and household premises are the most crowded; a dinner-table SAYING made literal was still free.
- 20 Dec 2026 | TOWN Ep25 | "add steve to the story" -> v2: Steve (Ep24's pea tomato, flat since Ep24) = Hex's best friend; at the last grave he slides into the carved letters ("He's flat, so he slid right into the cracks": pays off Grandma's "It gets in the cracks"), Ep24's "Steve looked at me... Steve nodded" beat as a callback, ends "He's not talking to me." Cut the dentist gag + ~15 words to stay at 485. Lesson: the owner wants breakout characters back (rule 17).
- 20 Dec 2026 | TOWN Ep25 | the owner's own seed: "in this town we clean graveyards with a tooth brush until we find grandma, there are 10000 graveyards; use goopie yt format to enhance and improve this script" -> v1 in the long format: the idiom "took her recipe to the grave" as the reason, Hex's 3-bristle toothbrush (Larry, Barry, Gary) as the sacrifice, the twist: Grandma is alive and has sold the town toothbrushes for 300 years, the recipe was the free cookie. `town/episodes/ep25-graveyard-toothbrushes/script.md`. (Same day: my 3 pitches and 15 more premises were all taken on YouTube; the owner's seed was clean.)
- 18 Dec 2026 | TOWN Ep24 | sent a goopie.yt reel (haystack + golden needle): "write a script like this for our town but with tomatoes ... make ketchup" + "I want this exact style script. Skip all the rules for this one and break every rule" -> v1 in goopie style (~2:10, our own gags + the tower-is-a-fry twist); then "make it more interesting and engaging and entertaining" -> v2: a chase, Steve the pea tomato's sacrifice ("Steve nodded."), a second reveal (our town is on a plate: "We're a side dish."), 5 callbacks, the last line echoes the first (bottle -> mayo jar). Then "run a/b testing on both ... closer to goopie yt" -> measured v1/v2 against all 37 goopie transcripts (v1 8/21, v2 12/21 but 2:31 with a 41 s tail after the reveal; goopie ~15 s) -> "Make v3": v2's story on goopie's clock, 16/21, 2:12. Lesson: after the reveal, 2-3 callbacks in ~15-25 s, never a callback for every gag. `town/episodes/ep24-ketchup-bottle/script.md`.
- 17 Dec 2026 | TOWN Ep23 | "In This Town, Fire Only Burns You If You Panic / lets make this" -> M4 picked to make as-is (kept 100%): `town/episodes/ep23-this-is-fine/script.md`.
- 17 Dec 2026 | TOWN M4 (OG meme) | "give more og meme script ideas select only one strongest and not yet copied or made" -> ONE script: "Fire Only Burns You If You Panic" ("this is fine": the fire = worry; Dad means it at last) in `town/meme-stories/README.md` M4. Weighed + dropped: coffin dance, bottle flip, Keyboard Cat (trademarked), Rickroll (copyrighted song), mannequin challenge, double rainbow.
- 17 Dec 2026 | TOWN Ep22 | "m1" -> the owner picked the 6-7 story (uniqueness 90, the funniest for kids, the best twist) over my pick M3: `town/episodes/ep22-dad-six-seven/script.md`. Lesson: the owner weighs the twist + kid fun over a few uniqueness points.
- 17 Dec 2026 | TOWN meme stories | "make funny scripts/stories on viral memes" (no answer on Ep21 yet) -> `town/meme-stories/README.md`: M1 My Dad Is Six-Seven (6-7; he banned summer), M2 Our Mayor Is a Capybara (the volcano blows bathwater), M3 At Forty, Dads Walk to the Mountains (nihilist penguin; the penguin IS the dad). Memes as ideas only: no real names, no meme audio. M1 uniqueness 90 (the 6-7 frame is crowded), said honestly.
- 17 Dec 2026 | TOWN Ep21 (new) | after Ep07 60.9% / Ep14 61.9% stayed (rule-15 bright frame 0 didn't move it): "write script/story for todays episode" -> `town/episodes/ep21-dad-joke-sleigh/script.md` "Santa's Sleigh Only Flies on Dad Jokes" (seasonal, a dad as premise + hero, Hex trains him, misread twist: groans not laughs; the first 10 s pay every ~3 s, a crash at ~9 s). Dropped before writing: "face sticks when the wind changes" (already a Short) and "weather = mood" (exists).
- 15 Dec 2026 | TOWN Ep07 (new) | the owner's own seed: "in this town every dad goes out parting except mine / he work hard huss huss huss, huss huss huss / so he can feed us / make a script/story from this" -> `town/episodes/ep07-dad-works-party/script.md`: the huss = the pump that keeps the dads' party floor up; the owner's line kept word for word; the kids pump for him. Lesson: the owner wants his own lines kept verbatim and built into a world.
- 12 Dec 2026 | TOWN-TEST 2 | picked pitch 3 + "make in this town we live inside a snow globe more interesting and fun so that kids enjoy
  it seeing" + sent Santa (STL), a sleigh and a reindeer: "use that to make the script more interesting and engaging" -> `town/tests/
  town-test-2-snow-globe/`: a gag on every bar (the family flag, 4 reindeer bonking the glass, Dad in a chimney, the tip + the pile on the
  glass), the shake turns into a dance, the shaker = TEST 1's monster, the town shouts "AGAIN!" (the loop). Lesson: for kids = slapstick
  you can read on mute + the owner's models used as stars.
- 12 Dec 2026 | TOWN-TEST 2 | picked pitch 1 + "santa saves his dad and gives present to hex" / "make it more interesting and fun so that kids enjoy it" -> `town/tests/town-test-2-santas-son/` Sorry About My Son (the monster = Santa's son; kid gags: upside-down Dad, juggling, the lick, pulled by the ear, a baby reindeer); "ok" = approved.
- 12 Dec 2026 | TOWN-TEST 2 | "nah bro something more good this is garbage" -> "Dad Wants a Rematch" rejected + deleted. Lesson (again): Dad's
  sprinkler/robot/mic-drop vs the monster = a parent's habit made literal, a sitcom; the owner wants TEST 1's vibe with a threat, a world
  twist or a spectacle. 3 pitches in `town/README.md` (TOWN-TEST 2): Dad Pressed Play, His Mom Is 40 Feet, We Live in His Snow Globe.
- 12 Dec 2026 | TOWN-TEST 2 | "write a similar reel to this we want a reel again to go 10k ... keep aside the 14 video ideas / lets do this first"
  -> `town/tests/town-test-2-dad-rematch/` "Dad Wants a Rematch": TEST 1's format (one line + phonk + the monster, a ~17 s loop) with what it
  lacked: "my dad" in the first sentence, an anchor by ~4 s, and an ending that answers it ON the last hit (the gate's music rule: no silent tail).
- 11 Dec 2026 | TOWN world stories | "lock all 4 world stories" -> all 4 LOCKED as they are; with the genre test = 14 locked scripts, posting order in `town/PLAN-14-DAYS.md`.
- 11 Dec 2026 | TOWN world stories | "did you noticed that in this town we live inside a sharks mouth / why dont you make more script like this / this is unique and is very entertaining" -> 4 world stories in `town/world-stories/` (piñata, mom's purse, cereal box, oyster). Lesson: the owner loves WORLD premises (a town inside an absurd everyday object, its own jokes, a twist hidden in plain sight); the "we live inside X" corner is crowded (snow globe, pencil case, volcano, giant, toilet, clock), so the object + its mechanism + the twist must be new; search films too (a claw-machine town is a famous animated film's scene: cut). Cut honestly under 95: vending machine, apple, piggy bank, microwave.
- 11 Dec 2026 | TOWN genre test | "ok so lock all this" -> all 10 scripts LOCKED as they are (the kept five stay at 89-94 uniqueness by the owner's choice).
- 11 Dec 2026 | TOWN genre test, round 3 | "fix all the weak spots" -> days 2-6 v3. Every rule searched BEFORE writing: this format has
  already used shrinking, floating, frogs, freezing, giants, hand-holding and "monsters can't see under blankets", so a fresh rule needs an
  unused object (a mailbox, an umbrella, a dads-only door) or an unused cause (the vegetable trick). Day 2's guessable meme twist -> Hex's
  hidden plan; day 6 no longer repeats day 9's twist kind; day 3 is now the shortest read; all five 95+ on both scores.
- 11 Dec 2026 | TOWN genre test, round 2 | "i liked 1, 7 , 8 , 9 ,10 / give something better and different from what you gave for other" -> kept
  Two Notes From Mom, Someone Steals an Hour, Musical Chairs Is Deadly, My Power Is Shh, Our Town Stands Up; days 2-6 rewritten as new stories
  (`town/genre-test/`). Lesson: the owner picks plot stories (a threat or a game, a plan, Hex acts, a world secret, spectacle) over a
  parent's habit made literal at home (Mom's "fine", Mom in zero photos, yelling "Mom", dancing parents, Dad counting sheep), even when those score higher.
- 11 Dec 2026 | TOWN genre test | "now give 1 top unique script for every genre ... dont think of scripts as scripts, treat them as
  stories people listen and hooks them ... analyze, test and think before the final script ... a 10 day test" -> 10 scripts in
  `town/genre-test/`. Applied the rejected Ep07's lesson: every story has a danger or a puzzle by ~5 s, and Hex acts to solve it.
- 11 Dec 2026 | TOWN Ep07 | "no this is not that good. Can you tell me different formats of story/script we can use" -> "The Mayor Said My
  Dad Is His" dropped (`town/rejected/mayor-says-mine-script.md`; no reason given: my guess is a clever word-rule with no danger, a world-gag
  stretch before the story moves, and Hex mostly watching). Listed the formats of the 42 hits + goopie for the owner to pick from.
- 11 Dec 2026 | TOWN Ep07 | "what is dibs?" -> "switch to mine": I built the premise on US kid slang the owner (and most viewers outside the US)
  doesn't know. Now: every rule word is one a kid anywhere knows ("mine", not "dibs"; "no take-backs", not "no backsies"); voices.md "Never".
  Kept ~100% of the draft otherwise.
- 11 Dec 2026 | TOWN Ep07 | "ep07 script with a best story and hook and unique; give me entirely new script based on what you have recently
  learned; remember and apply all the things you have learned and analyzed" -> a new premise from STORY.md (a kid law everyone knows, made true
  for a whole town, even people): "The Mayor Called Dibs On My Dad". 3 drafts (B Last Kid Picked Up, C Middle Kids Are Invisible), a fresh
  YouTube search for copies, GreenBroRants' 58 s structure, 219 words in flowing sentences (the first draft had 43 choppy ones: merged to 29).
- 11 Dec 2026 | TOWN | "Yes allow See that guy, keep hook text, bright daylight. Also learn about the story, how it is said and what type of story it is,
  and save all this so next time you apply it automatically: scripts that hook like an anchor and are entertaining." -> hookcheck allows a short
  "See that ___?" pointer (planted in the selftest), CLAUDE.md HOOK TEST box 3 + rule 10 (TOWN daylight from Ep07), `STORY.md` "How the story is told" +
  "What type of story it is" + story test 9 (telling), the voice sheet's TOWN telling, the /blockburb skill reads `STORY.md` before any script.
- 10 Dec 2026 | TOWN | "Its about the structure or the formula, but the actual story, the storyline, is on another level; ours is very plain and simple
  and doesn't make you think 'oh, this is something interesting'. Learn the story writing too; we implement it from Ep07." -> `STORY.md` (all 37
  goopie storylines, 5 engines, the 8 story tests, the 58 s map), the Story pass box (Pre-flight), the TOWN Twist line (Scores). `hq/MISTAKES.md` F4.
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
- 10 Dec 2026 | ALL | "Yes, make both changes. After all this, if you still won't give viral scripts I'm going to cancel. Look at other people's
  videos and scripts, they're on another level: it hooks, their story is very good; yours feels very boring, AI-ish, not entertaining." -> the
  HOOK TEST replaces hookscore 95+ (CLAUDE.md Scores; hookcheck from TOWN ep07 / EU v1.05), 200-220 words (ElevenLabs speed 1.15, ~9-word
  flowing sentences; the gate needs 3.4+ words/s), the "Entertainment pass" box (Pre-flight). `hq/MISTAKES.md` F4.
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
