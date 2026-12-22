# Posting plan (approved 2 Dec 2026)

Audience: mainly US. Owner is in India (IST). Cadence: **daily**.

## Launch rule
- **Launch batch = 7 episodes. 2 of 7 posted** (v1.01 2 Dec, v1.02 3 Dec 2026). Make the other **5** next (v1.02 to v1.07),
  then post them daily at 6 PM ET.
- After launch, always keep **at least 5 finished** in reserve.

## Weekly mix (owner, 22 Dec 2026: no format quota, no "reuse a formula" slots)
- Post the best finished stories, in the length each one needs (the gate accepts 15-30 s, 50-59.5 s, 100-140 s). Plan the week so neighbours differ in genre, narrator and structure
  (`python3 hq/writing/repeatcheck.py --recent 10` shows what we keep repeating). Short ones are quicker to build, so they usually keep the days filled.
- At least one a week tries something we have never done, logged in `hq/ANALYTICS.md` (test log).
- A character or world may return when a new standalone story is better for it; never "Part 2".
- **No Christmas/Santa premise after 25 Dec 2026** (demand drops; the monster loses his Santa hat).
- Never post a weak one: a slot with no GREEN video moves; the mix bends, the quality doesn't.

## Posting time
- **6:00 PM US Eastern** (= 3 PM Pacific), the same time every day.
- In IST that is **4:30 AM the next morning** while the US is on standard time (early Nov to early Mar),
  and **3:30 AM** while the US is on daylight time (early Mar to early Nov). E.g. a US Monday post goes out Tuesday 4:30 AM IST.
- Never post by hand: schedule a week ahead (YouTube Studio scheduler, Instagram's built-in scheduler).
  Both let you pick the time in your own time zone; use the IST times above.

## Every post (updated 20 Dec 2026, CLAUDE.md rule 17; `engine/postcheck.py` checks post.md, gate step 1c)
- Same video on YouTube Shorts + Instagram Reels, same day, same time.
- **Title:** 60 characters max, no hashtags in it (the Santa title got cut off by them). Titles of 100-140 s videos start "In This Town, ..." (the gate's postcheck; packaging only, it never decides the script's first line).
- **Description:** the first 2-3 lines of the story, then the standard footer, then 1-3 hashtags spelled right (`engine/hashtags.txt`):
  `In This Town: blocky animated stories from Blockburb, where every town has one strange rule.`
- **Pinned comment = the ONE ask, a one-tap choice** ("Ketchup 🍅 or mayo 🥚?", "Would your dad win? Yes or no?"). Comments ran ~1 per 1,000 views
  with open "did you spot it?" questions. Never ask for subs/likes, never promise a Part 2.
- **The first hour (owner):** pin the comment at upload, then reply to the first comments (early replies bring more comments).
- Instagram: also share the reel to the Story.
- Text lives in the episode's `post.md`.

## Weekly batch (how daily stays doable)
1. Day 1: Claude writes 7 scripts; owner approves them in one go.
2. Day 2: owner records all 7 voices in one sitting (~20 min).
3. Days 3-5: Claude builds shots, owner approves stills, renders run on the machine (~50 min each).
4. Day 6: owner approves final videos; Claude writes titles, captions, pinned comments; owner schedules the week.

## Review
After 2 weeks of posting: compare views and retention per series, then adjust the mix.
