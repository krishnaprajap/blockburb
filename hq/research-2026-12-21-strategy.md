# Strategy research, 21 Dec 2026 (TOWN chat, Opus)
> **22 Dec 2026 (owner):** the numbers here are facts; the story, format and weekly-mix advice is no longer a rule. Scripts follow `hq/writing/GUIDE.md` only.

Six template prompts from the owner (strategist, names, ideas, titles, script, thumbnail), answered for the In This Town niche.
All YouTube data pulled live on 21 Dec 2026. Our own numbers: `hq/CHANNEL_ANALYSIS-2026-12-20.md` + `hq/ANALYTICS.md`.
How it was pulled (free, no key): channel RSS feeds `https://www.youtube.com/feeds/videos.xml?channel_id=<UC...>` (last 15 uploads, dates, views),
the channel `/about` page (total views, join date), YouTube channel search (`results?search_query=<name>&sp=EgIQAg%3D%3D` through yt-dlp `--flat-playlist`),
`curl https://www.youtube.com/@<handle>` (404 = no channel has that handle; not proof it can be claimed), and `python3 engine/research/ytcheck.py` for premises.
Full video pages are bot-blocked from the cloud (yt-dlp "sign in to confirm you're not a bot"); RSS + search pages work.

## 1. Competitors (the niche compounds for factories, not for us)
| Channel | Started | Total views | The one format | Driver | Posts | Median, last 15 |
|---|---|---|---|---|---|---|
| Xenost (`UC6VBobwMlMuAQPcc04ImdLQ`) | Jul 2026 | **3.83B** | "Mom/Dad has/did [absurd thing]!" (Mom has an ANGER bar 904K, Every version of my DAD showed up 1.29M) | Shorts feed | ~7/day | **1.36M** |
| TeamDeam (`UC8gew-znaaBaCwq8rgSscgg`) | Nov 2024 | 247M | "If your names ___, you must marry/date" (~2:55); mines one hit: names-rhyme 2.5M -> 5 name-rule Shorts in 2 days | Shorts feed | ~5/day | 767K |
| VoidCast (`UCyyGQfCJdADdby5IVe0-EGw`, @VoidCastRants) | 2019 | 760M | "My [eye/crush/sister] has one absurd power" (~2:05) | Shorts feed + compilations | ~7/day | 80K |
| BlueStarLazer (`UCZRvuSUpI14ELSmLmNcb8hg`) | 2020 | 26M | "In this town, a playground game is law" (~2:50) | Shorts feed; a compilation (79K) beat its Shorts | ~1/day | 34K |
| SkyloxStory (`UCAC8vUH_ApYDppT_bEP-gcw`) | Oct 2026 | 18.7M | "What if Mom gave you ___ of Roblox?" (3.69M) | Shorts feed | ~3/week | - |
| goopie.yt (Instagram) | - | ~500K/reel | world-object story, ~2 min (Ep24's model) | Reels feed + shares | not measured | - |
| MSA (`UCYzEMRKqrh01-tauv7MYyVQ`, adjacent) | 2019 | 14.0B | first-person animated life stories, long full episodes | browse + suggested | ~1.3/week | 5.5M |
Also seen: MythTown (re-uploads other channels' stories as 30-min compilations, ~100 views), Theryn (small), Blurky / tutorial channels teaching the format.
Subscriber counts on the pages were ambiguous (featured channels share the page): not used.

## 2. Scores + verdict (owner's strategist prompt)
- Search demand **2/10** (our search = 3.7% of views; nobody searches for a story, only "how to make In This Town" tutorials).
- Browse potential **9/10** (Xenost 3.8B in 5.5 months; our Ep24 25K in 1.5 days, 78.5% stayed, avg view 1:19 = 62.5%).
- Monetization **3/10** (Shorts pay little per view, India 32% + family co-viewing, copyrighted songs on LONG videos can get blocked or claimed; long compilations + the Roblox game are the paths that pay).
- Templatable hands-off: **8/10 for the niche, 4/10 for us** (the owner records every voice, renders on the PC, uploads; ~1 video/day vs their 5-7).
- **Why channels stall:** every video is a lottery ticket that never builds on the last (ours: 99% new viewers, 0.4% of watch time from subs, 13 of 16 Shorts at 1.3-3.7K, 3 hits = 54% of views).
- **The move = hit-mining:** when a video beats 3x the channel median, post 3-5 standalone variable-swaps of it within 72 h (TeamDeam's names cluster). Never "Part 2" (rule 17).
- **Verdict: TWEAK** (build on the LONG format, cluster every outlier; we can't win on volume).

## 3. Channel names (49 checked; the niche is flooded with copycat channels)
Taken by copycat "In this town" channels (same format): Strange Town (3.1K), Strange Rule Town x2, One Rule Town x5, Rule Town, Town Laws, Odd Rule Town, Blocky Laws x2 / Blocky Rules (4K), Tiny Town Tales, Blocktown Tales, Absurd Town (+ Absurd Town Rules), Weird Town Rules x5, Town Rulebook, The Rulebook Town, Rule Archive, Town Ledger, Bylaw Town,
Rulesville (513), Strangeburg (220) + Strangeburg Stories, Weirdville Tales, Oddburg + OddBurg Tales, Oddburbs (197), Nopeville, **Next Town Over** x2 + Two Towns Over (all posting In This Town stories), Except Me Town, Wild Rule Town.
Taken by unrelated big channels: Nobody Leaves (4.7K), Since Forever, The Fine Print (108K), Town Records, Town Crier, The Census, Rule Zero (10K), Giant Problems (7.3K), Strange Laws (2.7K).
Handle free (404) on 21 Dec: **@weirdburb (no channel found at all)**, @mayorofweird (no niche match), @exceptmine (but "...except mine" is the niche's most copied title ending), @mayorsdesk (search = politics channels), @townalmanac (hard to spell), @nexttownover (but 2 copycat channels use the name), @smalltownlaws (search = lawyers), @notinourhouse.
Blockburb: 128 subs on 21 Dec; lookalikes only BlockBurn / BlockayBurn (sound-alikes) + a 2-sub "Blockburb TV" copy.
**Pick: Weirdburb** (only zero-result promise name; says "weird" in one word; keeps the "burb" for a cheap rename). Not decided by the owner. Instagram not checked; claimability not checked.

## 4. Premises checked with ytcheck (21 Dec 2026)
**Already made (skip):** nobody has ever ___ (dozens: colours, 7 o'clock, outside, the door...), it rains moms/dads/on liars (+ "Then It Started Raining Moms"), the one toilet (10+), one phone charger, kids choose/trade/fire/grade their parents (Townzy 90K, Slimey 420K), a vending machine sells dads / rent a dad,
a monster lives with us / every kid has a monster / monster babysitter, lost socks (mountain, town, monsters, people), "we have food at home", grandma has never lost, grandma is a retired superhero, dads turn into furniture/sofas, a giant hamster (+ we live on a hamster), Dad holds up / paints the sky, the sun has a plug / Mom bakes the sun,
we live on a giant birthday cake (4+), we babysit a giant baby, fix a giant phone (tiny crew), snoring powers/keeps monsters, "five more minutes" (4+), Mom says your full name (68K), Grandpa winds/pulls the moon, a goldfish/fish-bowl town, kids pay/parents ask permission, the mayor is a baby (9 views: near), everybody gets a software update (near), Grandma's nap (near).
**Clean (no same premise found):** we make toast for a giant (closest: "Our Tiny Town Got Put In A Giant Toaster!"), we pop popcorn for a giant, we fold a giant's laundry, we untangle a giant's headphones, a giant lost his contact lens, we raffle off one dad a year, our town is a cat's toy / a dog's chew toy, my mom has 400 kids, we owe the moon (a million eggs),
a 17-foot monster is Dad's best friend (only our own TEST 2 Short), Dad arm-wrestles a volcano / Grandma plays chess with the moon (no exact match), our town slides toward the edge of a table, the giant said "back in a minute", one second for the giant is a year.
Lesson (same as F5): the clean lane is the exact object + the town's job + giant scale; anything a tutorial would suggest first is taken.

## 5. The 10 series (ranked by ceiling; every lead premise checked clean; follow-up titles NOT checked yet: ytcheck each before its script)
All titles start "In This Town,". All browse. Parent-shock series rank top (Xenost's parent Shorts: 0.9-1.4M).
1. **The Dad Raffle** (shock + FOMO; LOOP-ready): We Raffle Off One Dad a Year -> Grandma Is the Grand Prize · We Raffle Off One Mom a Year · The Mayor Won Himself · Second Prize Is Two Dads · My Dad Won Me in a Raffle
2. **My Mom Has 400 Kids** (shock): -> Dinner at Our House Takes 3 Days · I Have 312 Older Brothers · Our House Has 1,000 Rooms, 1 Bathroom · Dad Has to Remember 400 Birthdays · Mom Needs 400 Lunchboxes by 8 AM
3. **The Giant's Order** (curiosity; proven by Ep24/Ep26): We Make Toast for a Giant -> We Pop Popcorn for a Giant · We Scoop Ice Cream for a Giant · We Flip One Pancake for a Giant · We Brew Tea for a Giant · We Grow One Tomato for a Giant
4. **The 17-Foot Monster** (aspiration + curiosity): A 17-Foot Monster Is Dad's Best Friend -> Learns to Drive · Came to Parents' Evening · Is Scared of My Mom · Has to Pass Swim Class · Is Terrible at Hide and Seek
5. **Family vs Nature** (aspiration): Dad Has Arm-Wrestled a Volcano Since 1982 -> Grandma Plays Chess With the Moon · Mom Has a Staring Contest With the Sun · Grandpa Plays Tug of War With the Ocean · My Uncle Is Racing a Glacier · Dad Owes the Wind a Rematch
6. **The Town Countdown** (FOMO): We Move One Inch a Day Toward the Edge (reveal: a table) -> We Float One Meter Higher Every Night · Our Town Shrinks One Inch a Day · The Ground Melts at Noon · We Roll Downhill Every Sunday · The Sky Gets Lower Every Day
7. **The Baby Mayor** (curiosity; one 9-view lookalike): Our Mayor Is 8 Months Old -> Banned Bedtime · Lost His Pacifier · The Mayor's Nap Shuts Down the City · Fired My Dad · Learned to Say No
8. **The Giant's Chores** (curiosity): We Fold a Giant's Laundry -> Untangle a Giant's Headphones · Search for a Giant's Contact Lens · Tie a Giant's Shoelace · Make a Giant's Bed · Brush a Giant's Dog
9. **The Town's Debt** (curiosity + threat): We Owe the Moon a Million Eggs -> We Owe the Ocean One Sock · We Owe a Volcano a Birthday Cake · We Owe the Wind an Apology · Grandma Owes the Rain $9 · We Owe the Earth 9 Trillion Steps
10. **We're a Pet's Toy** (shock; "we live in a ___" is a tired frame): Our Whole Town Is a Cat's Toy -> We're a Dog's Chew Toy · a Baby's Rattle · We Live in a Parrot's Mirror · a Puppy's Squeaky Ball · a Kitten's Ball of Yarn
**Launch order:** 1) We Make Toast for a Giant (LONG; same lane as Ep24/26, the feed tests it on their viewers) = Ep27, scripted; 2) We Raffle Off One Dad a Year (LOOP ~20 s); 3) My Mom Has 400 Kids (LONG).

## 6. Ep26 titles (none touches the twist; all ≤ 60 characters)
Shortlist: "A Giant Ordered Fries in 1726. Dad's Still Peeling." (run first: number + parent, it's voice line 2) · "My Bag of Crumbs Saved the Whole Town" · "Never Send a Giant Frozen Fries".
Split test for the winner: A "In This Town, a Giant Ordered Fries in 1726" (keeps the house opener) · B "Dad's Been Peeling Fries for a Giant Since 1726".
The winner breaks FORMAT-LONG's "In This Town, [the rule]" title line: the test decides. post.md still has "In This Town, We Make Fries for a Giant" (asked the owner 21 Dec; no answer yet).
The other 9: 300 Years of Fries, and We're One Fry Short · Who Ordered 300 Years of Fries? · What Happens When a Giant's Order Is One Fry Short? · The Whole Town Peels. Grandma Just Eats. · Everyone Cooks for the Giant. I Sweep Up Crumbs. · One Fry Short, and the Whole Town Chased Me · In This Town, One Curly Fry Buys a House (a 3-s gag: bait risk) · How Our Town Has Made Fries for 300 Years · Why Nobody Here Has Ever Seen the Giant's Face.
In the Shorts feed the title shows small: it works on the Shorts shelf, home, search and the channel page; stayed-to-watch is decided by frame 0.

## 7. Competitor thumbnails (13 latest Shorts covers: Xenost, TeamDeam, VoidCast, BlueStarLazer; `i.ytimg.com/vi/<id>/oardefault.jpg`)
They are mid-video frames, not designed covers: mid-shot avatars in cluttered rooms (Xenost: red rug, wall clock) or streets with floating name tags and signs (TeamDeam),
one random caption word in the middle ("every", "town", "JUMPED"), purple/pink/red/brown palettes, no scale, mild faces.
**Ours stands out by:** one giant object filling the top half (scale), a low hero angle with a strong face, a two-colour palette (gold + sky blue), a designed number in Anton (Ep24/26 covers).
Ep27 brief (A "300 YEARS LATE" / B no overlay, the in-world BACK IN A MINUTE note) is in `town/episodes/ep27-toast-for-a-giant/script.md` "Cover" + the chat of 21 Dec.

## 8. Ep27 script (the 6th prompt)
`town/episodes/ep27-toast-for-a-giant/script.md`: 492 words, ~2:07, hook test 3/3 · Q 96 · U 95 · 2-sec 9/9, numbers spelled out, no sentence under 4 words (the owner's template).
Twist kind new for us: a giant's time scale (one of his seconds = two of our years; the town's 300 years = his 2.5 minutes looking for the butter; "Back in a minute" made literal).
The template asked for a last line that pushes to the next video: our no-CTA rule wins, so the last line is in-story (a new "Back in a minute" note: echo + loop).
Draft went 758 -> 578 -> 492 words to fit 430-500.

## Open decisions (the owner)
Ep26's title (swap to the winner or keep) · rename to Weirdburb or keep Blockburb · Ep27 script OK -> record (ElevenLabs Adam, speed 1.15) -> a NEW Sonnet chat builds it.
