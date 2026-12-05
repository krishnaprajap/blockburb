# You Laugh, You Lose - Part 1: You Laughed? You Lost. - post pack (YouTube + Instagram)

**A NEW SERIES, not Earth Update** (owner, 5 Dec 2026). Nothing on screen says Earth Update, so the video stays as rendered; only its file name does (viewers never see it).
Video: `out/Earth_Update_v1.04_-_You_Laughed_You_Lost.mp4` (VIDEO CHECK GREEN, 49.97 s, -14.2 LUFS: under 60 s, so a music claim can't block it).
Cover: `out/cover_yt.jpg` = `out/cover_ig.jpg` (one image; YOU LAUGHED? + Patch's face sit inside Instagram's 3:4 grid crop).
Made from a scratch copy of story.js (a cover frame in the party plaza: Patch sad in his party hat, the 13 cake with blown-out candles,
Sam + the baker laughing behind him, the baker's fire hand) + YOU LAUGHED? in Anton (white + #ffd84a, dark outline), like the hook.

Checks (5 Dec 2026):
- Title + thumbnail (`yt-package/title.py`): 100/100, 40 characters (fits mobile), has a number (13), thumbnail words differ from the title.
  Runners-up: "I Got No Superpower on My 13th Birthday" (100) - "300 People Laughed at Me. All 300 Lost Their Powers" (98, cut on mobile).
- Queries this should win (title + first two description lines carry their words): "everyone gets superpowers at 13" - "everyone has powers except me" - "no superpower at 13" (only the description says "no superpower"; the title implies it).
- Human-voice check (`ig-human/detect.py`): YouTube description 86 PASS, Instagram caption 81 PASS, pinned comments 85 / 80 PASS. No em dashes, no hidden characters, no stock phrases.
- Instagram caption lint (`ig-caption/caption.py`): READY. The reel carries the hook, so the caption's first line is the ask (62 characters, lands whole before "... more"); one ask; 3 hashtags; search terms "superpower at 13", "no superpower", "animated story" all in the text.

## YouTube Shorts
**Title:** Everyone Got Superpowers at 13 Except Me

**Description:**
```
In my town, everyone gets a superpower at 13. On my 13th birthday I got nothing. No fire. No flying. No superpower. And all 300 people laughed at me, except two.

That night, everyone who'd laughed lost their powers. Then the clock tower that's been stuck at 11:59 for 60 years started ticking...

What broke out of the lake? Guess in the comments before Part 2 👇

You Laugh, You Lose is a new blocky animated story in 3 parts, told by me, Patch, the kid who got no superpower. This is part 1.

Want to be in Blockburb? Comment your username and a short story. Every week one fan story becomes an episode (we add the twist).
Want your own look? DM your Roblox avatar, or any animated character, to @blockburb.tv on Instagram. No selfies, please.
By commenting, you let Blockburb use and change your idea.

#shorts #animation #superpowers
```

**Tags (15, 296 characters):**
```
everyone gets superpowers at 13, superpower at 13, super power at 13, everyone has powers except me, no superpower, kid with no powers, 13th birthday superpower, they laughed at me, lost their powers, lake monster, superpower story, animated story, blocky animation, you laugh you lose, blockburb
```

**Settings:** Not made for kids - Altered content: No - Film & Animation - English - Comments On - Remix allowed.
- Playlist: make a new one, "You Laugh, You Lose" (Parts 1-3 in order), and add this video. NOT the "Earth Update" playlist.
- Cover: if YouTube lets you upload a custom Shorts thumbnail, use `cover_yt.jpg`; otherwise pick the frame at **0 s** in the Shorts cover picker (it has the same YOU LAUGHED? text).
- Visibility: schedule for **6 PM US Eastern (4:30 AM IST)**.
- Music: "Fallen Down" (Toby Fox, Undertale) is copyrighted. A Content ID claim is likely: the video stays up (under 60 s), the ad money may go to the music owner. Not a strike. Toby Fox publicly asked creators to dispute claims on Undertale music.

**Pinned comment (post right after upload, pin it):** (5 Dec: "Subscribe, then" removed: YouTube doesn't allow tying a reward to subscribing. Already posted? Edit the pinned comment.)
```
Everyone who laughed lost their power. Everyone. So what broke out of the lake? Guess before Part 2 👇

Want to be in Blockburb? Comment your username and a short story idea. We pick one fan story every week and turn it into an episode, and we'll add the twist.
Want your own look? DM your Roblox avatar to @blockburb.tv on Instagram. By commenting, you're letting Blockburb use and change your idea.
```

## Instagram Reels
**Caption:**
```
What broke out of the lake? Comment your guess before Part 2 👇

In my town, everyone gets a superpower at 13. I blew out my candles and got nothing. No fire. No flying. No superpower at all.

So the whole town laughed at me, all 300 of them, except Grandpa and Ava, who didn't laugh once. That night everyone who'd laughed lost their powers. Then the clock tower, stuck at 11:59 for 60 years, started ticking.

You Laugh, You Lose is a new blocky animated story in 3 parts. This is part 1.

#animatedstory #superpowers #animation
```

**Settings:**
- Cover: upload `cover_ig.jpg` (Edit cover -> Add from camera roll). Check the grid preview shows YOU LAUGHED? and Patch's face.
- Also share to feed: On - Share to Facebook: optional
- Advanced -> Alt text: Blocky animated short. In a town where everyone gets a superpower at 13, Patch gets none on his birthday and the whole town laughs, except Grandpa and Ava. That night everyone who laughed loses their power, the old clock tower starts ticking, and a giant monster bursts out of the lake.
- Advanced -> AI label: Off (animation, not a realistic AI image)
- Audio: keep the original, rename it "You Laugh, You Lose - Part 1"
- If Instagram mutes the song (copyright): tell Claude. Claude makes a version without the music, and you add "Fallen Down" from Instagram's music library at low volume.
- Allow remixing: On - Comments: On - Topics: Animation, Storytelling
- Post at the same time as YouTube (6 PM US Eastern).

**Pinned comment:**
```
Everyone who laughed lost their power. Everyone. So what broke out of the lake? Guess before Part 2 👇

Want to be in Blockburb? Follow, then comment your username and a short story idea. We pick one fan story every week and turn it into an episode, and we'll add the twist.
Want your own look? DM us your Roblox avatar or any animated character. No selfies, please. By commenting, you're letting Blockburb use and change your idea.
```

## After posting
Log the "stayed to watch" % (YouTube) and the reel's average watch time / skip rate (Instagram) in `hq/ANALYTICS.md` after 48 h.
Watch the first second: Part 1's frame 0 is a night scene with several people (v1.03's lesson asks for one big bright face), so compare its swipe-away rate with v1.03's 41%.
