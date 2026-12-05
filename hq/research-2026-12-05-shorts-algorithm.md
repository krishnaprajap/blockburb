# Shorts algorithm: what we learned (owner, 5 Dec 2026)

Source: "The Entire Shorts Algorithm Explained in 180 Seconds…" by @dmscales (https://www.youtube.com/watch?v=N-q-XLQymnU).
YouTube blocks this server, so the owner pasted the transcript. Three things were only on screen and are missing here:
the two lists of why a Short stalls "in the thousands" vs "at 10k to low 20k", and his target line for viewed-vs-swiped (VVSA) and AVD.
"Trust score", "seed audience of ~30,000" and "view jail" are his model of the system, not terms YouTube has published.

## What he says
1. **Trust first.** A new channel gets checked for bots. Trusted: its Shorts go to a seed audience (~30,000 people) to build data.
   Not trusted: nobody sees them ("zero view jail"). Helps: an aged channel / older email, and above all "third level feature
   eligibility" (= YouTube's **Advanced features**). All of it feeds a hidden **trust score**: how sure YouTube is that people will
   watch what it pushes (and make it money).
2. **The 30k view jail.** Each Short goes to a different group of ~30,000 people while YouTube profiles viewers and creators to
   find the right audience. Every new channel's graph looks the same: slow start, spike, flat line. Stuck around 30k is a GOOD sign
   (the Shorts are good enough; YouTube needs more data). The next one the seed audience likes gets pushed much wider.
3. **Anyone-can-enjoy wins on new channels.** Videos that appeal to anyone without needing data go viral first. "That's why a lot of
   general animation channels blew up instantly": not only people interested in the topic enjoy them.
4. **Retention beats every other stat.** Graph as flat as possible, as high as possible, and the first dip as small as possible.
   Perfect retention can save a video whose other stats are bad. Also aim for good VVSA and AVD.
5. **Engagement can save a video, but no spammy CTAs.** They cost trust, and some CTAs are against YouTube's policies.
6. **Returning viewers.** Turning new viewers into casual and regular viewers raises trust a lot (one of the biggest signals).
7. **Upload every single day** to go viral as fast as possible.
8. **After the first viral video** comes a "honeymoon": keep posting videos as good as your outliers and you go viral again, faster.
   At high trust there is no view jail; every video goes wide.
9. **Then try harder than ever.** At high trust, posting less or consistently posting bad videos -> view jail again, or pushed
   only to subscribers.
10. **Niche.** People must want to watch it. If 10 others post the same thing, YouTube favours the most trusted channels.

## Checked against YouTube's own pages (5 Dec 2026)
- "Viewed vs swiped away" is a real Studio metric (Reach tab) = our "stayed to watch" %.
- Feature eligibility has three levels. Advanced = phone verification + channel history, or ID / video verification.
  Studio -> Settings -> Channel -> Feature eligibility. ([YouTube Help](https://support.google.com/youtube/answer/9890437))
- Asking viewers to like / subscribe / comment is allowed. Rewarding or requiring it ("subscribe to be picked") is not
  ([fake engagement](https://support.google.com/youtube/answer/3399767), [contests](https://support.google.com/youtube/answer/1620498)).

## Where we are (hq/ANALYTICS.md)
v1.01 60.7%, v1.02 21.7%, v1.03 58.9% stayed to watch; v1.03 6.5K views in 24 h, then flat. In his model: past zero view jail,
in the seed-audience phase. Our biggest leak is his first dip: 41% swipe away in the first second (lesson 4).

## How we apply it, from the next video (binding summary: CLAUDE.md "GO VIRAL" point 6)
| Lesson | What changes | Enforced by |
|---|---|---|
| 1 Trust | The owner turns on Advanced features once. | STEPS.txt (one time) |
| 3 Anyone enjoys it | Every idea passes the **anyone test**: a viewer with zero interest in the topic gets it at frame 0 and wants the ending. No niche knowledge, no in-jokes. Every idea list scores it. | ideas step |
| 4 Retention | First dip: frame 0 + hook rules (already gated). Flat line: every line moves the story (cut lines that only explain), the question is planted early and only the last line answers it, the end loops into the start. | hookcheck + script review |
| 5 CTAs | **No call to action in the video** (voice or on-screen text). Post pack: **one ask** = the question in the pinned comment. Never tie anything to subscribing or liking. The fan-story invite moves to the channel description (once), out of every video's pack. | hookcheck `cta` (planted in the selftest) + post pack rule |
| 6 Returning viewers | The same cast comes back (Patch, Grandpa, Ava, Sam). Series parts come out back to back (the next part within 1-2 days); each part still works alone for a new viewer. | planning |
| 7 Daily | One Short every day. Keep 1-2 finished (GREEN) videos ready so a slow day never forces a weak post. | planning, STEPS.txt |
| 8-9 After a hit | The next videos copy the outlier's formula at the same quality. The quality bar and the gate never drop. | ANALYTICS + pitches |
| 10 Niche | Before pitching, check how many channels already post the premise (`/yt-viral`); crowded = drop. In This Town is a crowded format: only premises nobody has done. | ideas step |
| 2 View jail | A Short that goes flat (even at ~30k) is never deleted or re-uploaded; log where it went flat. | ANALYTICS |

**Channel description invite (the owner pastes it once; it replaces the per-video fan-story ask):**
```
Want to be in Blockburb? Comment your username and a short story idea under any video. Every week we turn one fan story into an episode, and we add the twist. Want your own look? DM your Roblox avatar to @blockburb.tv on Instagram.
```
