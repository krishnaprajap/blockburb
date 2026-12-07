# Script school: 3 videos on writing scripts with AI (7 Dec 2026)

Sources: `1.txt` 100x Engineers (Reels, 6 min), `2.txt` Aftab Khan (YouTube long form, 23 min, Hindi),
`3.txt` Luke Scripted (YouTube, 6 min). What we use from them: `PROCESS.md`.

## 1. Hooks

| # | First lines (gist) | Type | What makes it work | Weak spot |
|---|---|---|---|---|
| 1 | "I used Claude to write a reel script and I'm about to post it in 3, 2, 1... it's live." Cut: "this video is at 1.7 million views and Claude wrote the script." | Live stakes + countdown, then proof | Something is *happening* at frame 0 (a post going live), and the viewer waits for the result. The proof (1.7M) lands by ~8 s and opens "how?" | Channel intro + subscribe ask at ~25 s, then a "not sponsored" disclaimer: the two things that cause the 0:30 drop. |
| 2 | "If you're getting AI to write scripts and your videos still don't perform, the problem isn't the AI. It's how you use it." | Pain + blame flip | Names the viewer's exact pain, then flips who's to blame. Proof follows fast ("40K subs in 14 videos... this video was written by AI too"). Then the one-word answer: "the system". | Starts with "If" (our gate bans it); long. Uses a "skip one chapter and you'll be confused" threat to hold viewers. |
| 3 | "I'll show you how to train Claude so the scripts it writes sound like you, not AI slop." | Plain promise + enemy word | The enemy ("AI slop") does the work. A hard metric follows at once: "I kept 40% of what Claude wrote on old scripts, 70% now." | "In this video I'm going to show you": the slowest possible opener. It survives on the metric. |

**What all three do in the first 10-20 s:** the result or stakes first, then **proof with an exact number**
(1.7M views / 40K subs in 14 videos / 40% -> 70% kept), then name **what most people do wrong**, then the promise.
None of them start with a story setup or with "hi, I'm".

## 2. Structure

| Beat | 1 (100x) | 2 (Aftab) | 3 (Luke) |
|---|---|---|---|
| Hook + proof | countdown, 1.7M | pain flip, 40K/14 videos | promise, 40->70% |
| Credibility | 0->600K in 18 months, 400 scripts | 9 years, agency with 70+ creators | (skipped, the metric is enough) |
| The wrong way | (implied) | "write me a script on X" -> average -> "AI doesn't work" | same, shown live: one line -> generic overview |
| Open loop | "a confession... I'll tell you why in a bit" (paid off ~4 min later) | "8 chapters" + "the secret why mine go viral" | roadmap of 4 steps |
| Body | setup -> live demo -> scores the output 8.5/10 | 8 chapters, one rule each | 4 steps, each shown in the tool |
| Re-hooks | the confession payoff | sponsor bridge, "94% don't subscribe" | before/after comparison |
| Close | human insight > AI; domain expertise | numbered 1-8 recap | hand-off to the next video |

Long-form shape: hook -> proof -> the wrong way -> promise -> steps -> demo / before-after -> caveat -> recap.
Our 55-59 s story Shorts take only the first 20 s of that (stakes, a number, an open loop paid off at the end).
Everything after it (intros, sponsors, recaps, CTAs) is banned in our videos anyway (CLAUDE.md rules 4, 6, 7).

## 3. What they teach (all three agree)

1. **Context beats prompts.** "Write me a script about X" gets slop. What fixes it is reference scripts the
   model reads every time: 400 of his own (1), 20-100 from top creators in the niche (2), 5 favourites (3).
2. **Structure the references.** Raw transcripts don't teach the model where the hook, build-up, content,
   re-hook and CTA are. Labelled ones do (2: "the most ignored step").
3. **A voice doc + audience.** Who's talking, phrases they use, words they never use, who it's for, and
   why "for everyone" is a trap (2, 3).
4. **A slop ban list.** AI keeps reaching for the same patterns whatever you tell it, so check every draft against a list (3).
5. **A fixed workflow, never one-shot.** Idea/angle -> outline -> check facts -> draft -> review -> final, the same
   steps in the same order, so no step gets skipped (2, 3).
6. **Angle first.** The research gap: what the top videos on the topic *don't* say (2). The human insight
   the model can't have (1: the comparison he would have added).
7. **AI writes 70-90%; the human adds the rest.** Their opinion, their brain dump, the insight (1, 2, 3).
8. **Review the first draft hard.** Read it aloud line by line (flow, transitions, awkward lines), then a
   "meta prompt" pass: weak sections, confusing parts, missing elements (2).
9. **Close the loop.** Every fix to a draft goes back into the instructions, so the next draft starts higher (2: 70% -> 95% by try 10).
10. **Measure it.** Luke tracks how much of the AI draft he keeps (40% -> 70%).

## 4. Fits / doesn't fit Blockburb

Use: 1-10 above as *my* process (`PROCESS.md`), exact numbers as proof, stakes at frame 0, an open loop paid off at the end.
Skip: "If..." / "You won't believe" / "In this video" openers (rule 7 + hookcheck), intros, sponsors,
subscribe asks, recaps, CTAs (rule 6), chapter threats. The Claude-made demo hook in video 1
("You won't believe what Microsoft just dropped") is exactly the riddle hook our gate rejects.
