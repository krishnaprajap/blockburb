---
name: yt-script
description: >-
  Write a Blockburb video script: about 20 genuinely different premises, a repeat
  check against every script we've made, three short pitches with their endings,
  then the full script of the one the owner picks. Use whenever the user wants a video
  script, a hook, an opening line, story ideas, "what should I say", "write my next
  video", or feedback on a script.
model: claude-opus-5-6
effort: max
---

# yt-script (Blockburb)

**1. Read `hq/writing/GUIDE.md` now, in full, before anything else.** It is the only authority on ideas, hooks, structure, narrator and endings (owner, 22 Dec 2026).
Can't read it? Say so and stop; don't write from memory. This skill adds no writing rules of its own.

**2. Follow the guide's section 4, step by step.** The commands it uses:

```bash
python3 hq/writing/repeatcheck.py --recent 10     # what we keep repeating
python3 hq/writing/repeatcheck.py draft.md        # is this one of our old stories? (then READ the cards it names)
python3 .claude/skills/yt-script/slopcheck.py draft.md   # AI phrases; must say "clean"
python3 engine/research/ytcheck.py "<premise>"    # is the premise all over YouTube already?
```

**3. Pitch first, then stop.** Three short pitches, endings included, and which one you'd make. No full script until the owner picks (exceptions: guide section 4). None good enough? Throw them out and start again.

**4. After the pick:** the full script in the guide's section 10 format: title, script (narrator named), visual breakdown, ending payoff, estimated duration, its biggest weakness, any gate limit it hits. Then ask: record it, or change it?

**5. Log it:** `hq/writing/PICKS.md` (premises, the pitches, the owner's verdict + reason), and the finished script's card in `hq/writing/LEDGER.md` (then `--verify`).

Never here: hook formulas, hook scores, quality scores, "this will go viral".
`hookscore.py` and `hooks.json` stay in this folder only because the render gate's old episodes still call hookscore. **Don't use them to write or judge a script.**
Nothing here publishes. Don't invent a number, a result or a source.
