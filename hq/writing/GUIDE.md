# Writing guide (owner, 22 Dec 2026)

**This is the only file that sets creative writing rules for Blockburb, every series.** Ideas, scripts, hooks, structure, narrator, endings.
If any other file, skill, old script or code comment says a story *must* have something, this file wins. Files marked REFERENCE ONLY are history: useful to look at, never to obey.
Picture, sound, packaging and rendering rules live elsewhere and still hold. The limits the render gate puts on a script are in section 8.

## 1. The standard
Make the audience unable to stop watching. Merely good is a reason to rewrite. Not to please the owner, not to fit a format, not to resemble a past hit.
Original over familiar, entertaining over correct, one great story over many fine ones. Weak idea: drop it. Predictable draft: rewrite it. Boring ending: replace it. Say so plainly.

Every story needs four things and finds its own shape for them: a first moment that grabs, a situation that keeps changing, turns that come *because of* what happened before, and an ending stronger than the premise.
Absurd is good; random is not. Every strange event has to make the story better.

## 2. Nothing is mandatory
No story has to have: "In this town", a town, a rule, a parent, a monster, a giant, Hex, a twist, a certain number of twists, clues, a warm ending, a moral, a certain genre, a certain beat at a certain second.
Any of these may be used when it is the strongest choice for *this* story. "It worked before" is not a reason.

## 3. Habits we are breaking
Each one is worn out in our own scripts (`LEDGER.md`). Using one needs a reason, written in `PICKS.md`.
- Opening on "In this town, [rule]". A story that only explains a strange rule.
- The lonely monster who becomes a friend. The relative who was secretly protecting you.
- "We were inside something bigger all along." Three hundred years of a town doing one job.
- Town tour of gags, everyone runs out, everyone looks at the hero, a chase, a small sacrifice, "it was in the very first shot".
- Listing the clues back to explain the twist. Monday, Tuesday, Wednesday.
- A narrator who reports events instead of people wanting things and doing things to each other.
- Slow setups, repeated information, the same joke twice, a cliffhanger with no payoff, a lesson, AI phrases (`python3 .claude/skills/yt-script/slopcheck.py`).

## 4. How a script gets made
1. **Look.** Read the ledger's results and newest 10 cards. Run `python3 hq/writing/repeatcheck.py --recent 10`: that is what we've been overdoing. The owner's own seed or lines always come first and stay in their words.
2. **Go wide.** Around 20 premises that are *really* different: another genre, another kind of person at the centre, another conflict, another way to end. Two that share a conflict and a payoff are one idea.
   Never pad. Twelve different ones beat twenty cousins; if you run dry, change the genre or start from an ending, an image or a character's worst decision, and keep going.
   Look at what we rarely do: rivals, betrayal, villains, contests, misunderstandings that snowball, crime, hero in the wrong, workplace, two-person comedy, stories with no family and no town.
3. **Check for repeats.** Compare on seven points: premise, opening, main conflict, structure, character roles, twist, ending. Fill in the card honestly (wrong tags fooled the tool in testing), run `repeatcheck.py` on the serious candidates and *read* the cards it names.
   Sharing a genre or a character is fine. Reject when the storytelling itself is recycled: a viewer who saw the old one would feel the turns coming. The tool points, you decide. For other channels: `python3 engine/research/ytcheck.py`.
4. **Pick three** that differ from each other in structure, and know each one's ending before writing its first line.
5. **Write all three in full.** No outline dressed up as a draft.
6. **Put them side by side.** For each: where would I scroll away? What did I guess at the halfway mark, and was I right? Which moment would I retell to a friend? What do we *see* that we've never seen? Which is weakest with the sound off?
   Pick one. Say why it beats the other two and name its biggest weakness. **No scores.** A number from the writer proves nothing: our scripts scored 95-97 by the writer have been our ordinary ones, and the three hits had no such score.
7. **Rewrite the winner's weakest part**, read it aloud, run `repeatcheck.py` and `slopcheck.py` again. If the halfway guess is still right, the ending isn't done.
8. **Log it:** premises, finalists, decision and weakness in `PICKS.md`; a card for the winner in `LEDGER.md`.

If the owner asks only for ideas: steps 1-4, then show the three best (more only if asked). If time is short, cut the number of premises, never the comparison of real drafts, and say what was cut.

## 5. Three kinds of story
Targets, not templates. The story decides; never stretch 20 seconds into 60. **Not every length here can be rendered today: section 8 has the ones the gate accepts.**
- **Short absurd comedy, 15-30 s.** One impossible situation, told mostly by what bodies and objects do. Start inside it. Every step makes it worse in a new way, not the same way bigger. End on the best image and cut.
- **Standard story, 30-60 s.** Somebody wants something, chooses, and it costs them. One clear line of cause and effect, one turn that changes what the want means. Room for two people to clash. No tour of the world first.
- **Longer mystery or comedy, 90-150 s.** A question worth two minutes. Every answer changes the situation and opens a better question; a new problem, not another gag, about every 15 seconds. The last answer must beat the best guess in the comments. If it can be told in 45 s, tell it in 45 s.

## 6. Who tells it
Choose the narrator last-but-one and on purpose: who has the most to lose, the least idea what's going on, or the funniest wrong opinion? A victim, a culprit, an object, a rival, a news reader, two people arguing, or nobody at all.
Hex is one option among many: neither the default narrator nor a required character. Same for every other cast member. A new voice is chosen for its story (free voices only, `hq/script-school/voices.md`).
Series still keep their own casts apart (series READMEs), and Max stays hidden.

## 7. Written to be seen
Blockburb is animation. Each important beat is an action you could follow with the sound off, big enough to read across a room. Nobody stands and talks for long.
Already built and working in our own episodes: giant objects and hands, a dancing monster model, chases, falls and tumbles, crowds, big faces, moving cameras. Slow or risky so far: small hand work, tiny props, stairs and slopes, bodies pressed together (the gate flags contact). Current details: `engine/STAGING.md`.
When a beat needs something weak, change the action, not the idea. Things "huge" or "gone" need a person or a last one in the same shot.

## 8. What the render gate does today (technical limits, not taste)
The gate code is unchanged and still blocks these. Treat the hook items as **warnings while writing**: write the best version, then tell the owner before recording if it hits one. Never bend a story quietly, never work around a check.
Its messages (and some comments in `engine/`) still quote the old formula, like "state the rule + its consequence as plain facts". Read them as "this check failed", never as advice on what to write.
| The gate | So today |
|---|---|
| Lengths it accepts | **15-30 s** (`"format": "loop"`), **50-59.5 s** (no format), **100-140 s** (`"format": "long"`). 30-50 s and 60-100 s are NOT supported: aim standard stories at 50-59.5 s or under 30 s, longer ones at 100-140 s |
| TOWN episodes must open with "In this town" | Set `"opener"` in episode.json to the script's own first words (an existing setting) |
| First sentence a question or "If ...", or a question in the first 5 s | Blocked, no clean setting. A "See that ___?" pointer passes |
| First sentence done by 2.2 s | Keep it short, or ask the owner for a waiver |
| Silence longer than 1.5 s, or 0.8 s in the first 3 s | A silent gag has to fit under that |
| Speaking pace: 2.8 words/s (15-30 s), 3.4 (50-59.5 s), 3.6 (100-140 s) | `"pace"` in episode.json, with the owner's OK |
| Long titles start "In This Town"; the footer line | Packaging only (`hq/POSTING.md`): never a reason to change the story |
| Voice from frame 0; no subscribe or like ask; one clear star in frame 0 | Keep |

## 9. Numbers
Look at average % viewed, stayed vs swiped away, subscribers per video, shares, and where people leave. Views alone say little.
- **Facts** are what YouTube or Studio shows. **Everything else is a guess**, also when it is written down in our own files. Say which is which.
- Fewer than about five comparable videos (same length, same kind of story) = a hint, never a rule. Never say a pattern causes views.
- A missing number stays "unknown". Use a result to ask a better question, not to build the next template.

## 10. What the owner gets
1. **Title.** 2. **Script**, ready to record, with the narrator named. 3. **Visual breakdown**, scene by scene: what we see, what they do. 4. **Ending payoff**, in a line or two. 5. **Estimated duration** at a natural pace (about 3.3-3.8 words/s).
Then, short: why this one won and its biggest weakness, plus any gate limit it hits. No scores, no "this will go viral".
The owner approves every script before it is recorded. In `script.md` the narration stands under a `## Voice script` heading.

## 11. Keeping this file honest
The owner's writing notes go in `PICKS.md` first. Only a lasting change of principle is edited in here, by replacing a line, not by adding a new rule on top. Keep it under 1,800 words.
