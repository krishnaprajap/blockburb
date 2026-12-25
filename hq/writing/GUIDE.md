# Writing guide (owner, 22 Dec 2026)

**This is the only file that sets creative writing rules for Blockburb, every series.** Ideas, scripts, hooks, structure, narrator, endings.
If any other file, skill, old script or code comment says a story *must* have something, this file wins. REFERENCE ONLY files are history, never orders.
Picture, sound, packaging and rendering rules live elsewhere and still hold.

## 1. The standard
Make the audience unable to stop watching. Merely good is a reason to rewrite. Don't write to please the owner, fit a format or resemble a past hit.
Weak idea: drop it. Predictable draft: rewrite it. Boring ending: replace it. Say so plainly.

**Two foundations, in every story:**
- **Real motives.** Everyone who acts, the opponent too: what do they want, why do they think they're right, what would they never do? The main choice is one only this person would make.
- **Cause and effect.** Things happen *because of* or *in spite of* what came before, never "and then". At each step ask "why don't they just...?" and close the easy way out on screen. Luck may make trouble, never solve it.

**When a story uses them:**
- **Misdirection is fair.** The viewer believes the wrong thing because of something true they saw, and it still fits afterwards. Guessing wrong is fun; being lost is not. If it needs explaining, cut it.
- **A twist or a feeling is earned, never forced.** A feeling comes from something a character did earlier that now means more. A story may simply be very funny: then one thing keeps going wrong, in new ways, not just bigger ones.

An unusual premise is not yet an original story. Absurd is good; random is not.

## 2. The series is fixed, the formula is free
**TOWN is** bizarre towns, strange rules and unusual customs, absurd situations, unexpected consequences, out-of-the-box storytelling. It comes from the story itself, never from an opening phrase or repeated structure. If it works just as well in a normal place, it isn't TOWN.
**EU, LAB and GAME** keep their own identities (their READMEs): never force TOWN's into them.

No story has to have: the words "In this town", a parent, a monster, a giant, Hex, a twist, a certain number of twists, clues, a warm ending, a moral, a certain genre, a certain beat at a certain second.
Use any of them when it is the strongest choice for *this* story. "It worked before" is not a reason.

## 3. Habits we are breaking
Worn out in our own scripts (`LEDGER.md`). Using one needs a reason, written in `PICKS.md`.
- Opening on the sentence "In this town, [rule]". A story that only *explains* its strange rule.
- The lonely monster who becomes a friend. The relative who was secretly protecting you.
- "We were inside something bigger all along." Three hundred years of a town doing one job.
- Town tour of gags, everyone runs out, everyone looks at the hero, a chase, a small sacrifice, "it was in the very first shot".
- Listing the clues back to explain the twist. Monday, Tuesday, Wednesday.
- A narrator who reports events instead of people wanting things and doing things to each other.
- Slow setups, repeated information, the same joke twice, a cliffhanger with no payoff, a lesson, AI phrases (`python3 .claude/skills/yt-script/slopcheck.py`).

## 4. How a script gets made
1. **Look.** Know the series (not given: ask). Read its README, the owner's notes in `PICKS.md`, the ledger's results and newest 10 cards. Run `python3 hq/writing/repeatcheck.py --recent 10`: that is what we've been overdoing. The owner's own seed or lines always come first and stay in their words.
2. **Go wide.** Around 20 premises that are *really* different in genre, central character, conflict and ending. Two that share a conflict and a payoff are one idea. Never pad: twelve different ones beat twenty cousins.
   Run dry? Start from an ending, an image or a character's worst decision. We rarely do rivals, betrayal, villains, contests, snowballing misunderstandings, crime, a hero in the wrong, workplaces, or stories with no family.
3. **Check for repeats.** Compare on seven points: premise, opening, main conflict, structure, character roles, twist, ending. Run `repeatcheck.py` on the serious candidates (tag them honestly: wrong tags fool it) and *read* the cards it names.
   Sharing a genre or a character is fine. Reject when the storytelling is recycled: a viewer of the old one would feel the turns coming. The tool points, you decide. For other channels: `python3 engine/research/ytcheck.py` (titles), and for the chosen idea `ytdeep.py` (pictures). Neither proves an idea original.
4. **Build and judge.** Turn the best ideas into short stories with their endings, different from each other in genre, conflict and payoff. Hold them against sections 1 and 2, then side by side: where would I leave? Is anything unclear on one hearing? What would I retell to a friend? What do we *see*?
   **Weak ones go, even if that is all of them.** The best of three weak stories is still weak: back to step 2. If honest work brings nothing good, tell the owner that. **No scores**: ours of 95-97 went to ordinary videos.
5. **Pitch (the default when the owner asks for a story or a script).** Three pitches of about five lines: who wants what and why, what happens because of it, **the ending in plain words, never hidden**, the picture to remember, the weakest point; for TOWN, what this town's strangeness causes that no normal place could. Say which one you'd make and why. Then stop: no full script yet.
   The owner turns all three down: take the reasons back to step 2, don't patch.
6. **Write the chosen story in full.** Rewrite its weakest part, read it aloud, run `repeatcheck.py` and `slopcheck.py`. If the ending can be guessed, it must be worth it anyway.
7. **Log it:** ideas, pitches and the owner's verdict with the reason in `PICKS.md`; a card for a finished script in `LEDGER.md`.

No pitches needed when the owner brings a finished story, asks for a rewrite, or says to write it straight away. Short of time: weigh fewer premises, never skip step 4, and say what was cut.

**Tools, for when they help (never compulsory):** let the first plan fail and cost something · write several endings and drop the obvious ones · tell the story in about six silent pictures: whatever is flat or unclear there needs work (a test for visual storytelling, not a limit on dialogue, music or any format).

## 5. Three kinds of story
Targets, not templates; never stretch 20 seconds into 60. **The gate doesn't accept every length here yet: see section 8.**
- **Short absurd comedy, 15-30 s.** One impossible situation, told mostly by what bodies and objects do. Start inside it. Every step makes it worse in a new way. End on the best image and cut.
- **Standard story, 30-60 s.** Somebody wants something, chooses, and it costs them. One clear line of events, room for two people to clash, a turn if it helps. No tour of the world first.
- **Longer mystery or comedy, 90-150 s.** A question worth two minutes. Every answer changes the situation and opens a better question; a new problem, not another gag, about every 15 seconds. The last answer has to be worth the wait.

## 6. Who tells it
Choose the narrator on purpose: who has the most to lose, the least idea what's going on, or the funniest wrong opinion? A victim, a culprit, an object, a rival, two people arguing, or nobody at all.
Hex is one option among many: neither the default narrator nor a required character. Same for the rest of the cast. A new voice is chosen for its story (free voices only, `hq/script-school/voices.md`).
Series keep their own casts apart (series READMEs); Max stays hidden.

## 7. Written to be seen
Blockburb is animation: prefer actions you could follow with the sound off, big enough to read across a room, to people standing and talking.
Proven in our episodes: giant objects and hands, a dancing monster model, chases, falls, crowds, big faces, moving cameras. Slow or risky so far: small hand work, tiny props, stairs and slopes, bodies pressed together (the gate flags contact). Current details: `engine/STAGING.md`.
If a beat needs one of those, change the action, not the idea.

## 8. What the render gate does today (technical limits, not taste)
The gate still blocks these. While writing, treat the hook items as **warnings**: write the best version, then tell the owner before recording if it hits one. Never bend a story quietly, never work around a check.
Its messages still quote the old formula ("state the rule + its consequence"). Read them as "this check failed", never as writing advice.
| The gate | So today |
|---|---|
| Lengths it accepts | **15-30 s** (`"format": "loop"`), **50-59.5 s** (no format), **100-140 s** (`"format": "long"`). 30-50 s and 60-100 s are NOT supported: aim standard stories at 50-59.5 s or under 30 s, longer ones at 100-140 s |
| TOWN episodes must open with "In this town" | Set `"opener"` in episode.json to the script's own first words |
| First sentence a question or "If ...", or a question in the first 5 s | Blocked, no clean setting. A "See that ___?" pointer passes |
| First sentence done by 2.2 s | Keep it short, or ask the owner for a waiver |
| Silence longer than 1.5 s, or 0.8 s in the first 3 s | A silent gag has to fit under that |
| Speaking pace: 2.8 words/s (15-30 s), 3.4 (50-59.5 s), 3.6 (100-140 s) | `"pace"` in episode.json, with the owner's OK |
| Long titles start "In This Town"; the footer line | Packaging only (`hq/POSTING.md`): never a reason to change the story |
| Voice from frame 0; no subscribe or like ask; one clear star in frame 0 | Keep |

## 9. Numbers
Average % viewed, stayed vs swiped away, subscribers per video, shares, and where people leave. Views alone say little.
- **Facts** are what YouTube or Studio shows; **everything else is a guess**, also in our own files. Say which is which.
- Fewer than about five comparable videos (same length, same kind of story) = a hint, never a rule. Never say a pattern causes views.
- A missing number stays "unknown". Never build the next template from a result.

## 10. What the owner gets
For the chosen pitch (section 4, step 5): 1. **Title.** 2. **Script**, ready to record, with the narrator named. 3. **Visual breakdown**, scene by scene: what we see, what they do. 4. **Ending payoff**, briefly. 5. **Estimated duration** at a natural pace (about 3.3-3.8 words/s).
Then, short: its biggest weakness and any gate limit it hits. No scores, no "this will go viral".
In `script.md` the narration stands under a `## Voice script` heading.

## 11. Keeping this file honest
The owner's writing notes go in `PICKS.md` first. Only a lasting change of principle goes in here, replacing a line instead of adding one. Keep it under 1,800 words.
