# How I write every script (script school, 7 Dec 2026)

Every series, every script, in this order. Never one-shot. Why: `ANALYSIS.md` (3 videos on writing scripts with AI).
The owner only sees the final script (steps 4-6 happen on my side). CLAUDE.md rules 1-10 still decide the shape.

## Before writing
1. **Angle = the gap.** Each pitched idea names, in one line, what the top videos in the `/yt-viral` research
   *don't* do and this one does. No gap = don't pitch it.
2. **Load the context.** CLAUDE.md rules, `hq/STYLE-GUIDE.md` + `hq/research-2026-12-06-viral-reels.md` (formula),
   the notes log at the bottom of this file, and the series' last approved `script.md` as the voice reference.
3. **The owner's take.** If the owner gave a brief, brain dump or voice note, build the story around their words and
   their take. That's the part a model can't invent. Don't demand one if they didn't give it.

## Writing (my side)
4. **Outline first.** Beats with seconds: frame 0 + hook (0-2 s), the rule + "mine" by 4 s, the proofs, exact numbers,
   countdown, clues, payoff, last line echoes the first. Every number is real or clearly part of the story.
5. **Draft from the outline.** 150-170 words for 55 s, first person.
6. **Review pass, every draft** (the "meta prompt", run on my own draft):
   - Read it aloud line by line: flow, transitions, any line that's awkward to say.
   - Weak sections, confusing parts, missing elements: what doesn't a stranger get?
   - Cold-viewer test (rule 7): what a stranger knows after 2 s.
   - `python3 .claude/skills/yt-script/hookscore.py --hook "..."` = 90+ and
     `python3 .claude/skills/yt-script/slopcheck.py script.md` = clean.
   - Fix, then run the pass again until nothing is left.
7. **Hand over** the final script only, with the hook score and the angle in one line. Say honestly where it's still weak.

## After the owner's notes
8. Every change the owner makes or asks for = one line in the log below. If it's an AI-sounding phrase, add it to
   `BANNED` in `slopcheck.py` too. The next script starts from the log, so the first draft keeps getting closer.
9. When the owner rewrites lines before recording, note roughly how much of my draft they kept (Luke: 40% -> 70%). It should go up.

## Owner script notes log (newest first: date | episode | note)
- 7 Dec 2026 | TOWN ep03 | "Inspired by a popular Netflix show" = a show EVERYONE knows (Stranger Things, Wednesday...), not a
  deep cut from a niche one (my Black Mirror "block people" draft was rejected). The viewer must feel the show at frame 0.
