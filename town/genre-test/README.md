# TOWN genre test: 10 genres in 10 days (11 Dec 2026)
Owner (11 Dec 2026): "give 1 top unique script for every genre ... treat them as stories people listen to and that hook them ...
analyze, test and think before the final script ... a 10 day test to see which genre works."
Owner, same day, on the first ten: "i liked 1, 7, 8, 9, 10 / give something better and different from what you gave for other".
Days 2-6 are new stories (the first five: `../rejected/genre-test-v1/`). The lesson: the owner picks plot stories (a threat or a
game, a plan, Hex acts, a world secret, spectacle), not a parent's habit made literal at home.
The genres = the top 10 from 300 recent videos of 20 channels: `../research-2026-12-11-genres.md`.
Every script went through `hq/script-school/PROCESS.md` (outline, 3 drafts, review, `slopcheck.py` clean), the HOOK TEST, the 2-second
test, STORY.md's tests and a uniqueness search (the 3 closest videos are linked in each file). Scores are honest: all 10 sit under 95 on
uniqueness (85-94), because these genres are crowded (door and wish horror, crush rules, zombies, powers, mystery); each story's new
part is its rule or its twist. The first days 2-6 scored higher (95-97) and were turned down: the scores rank scripts, the test decides.

## The 10, in posting order
| Day | Genre (data rank) | Story | Hook text | Quality | Unique | Words / est. | Music |
|---|---|---|---|---|---|---|---|
| 1 | Rules horror (#1) | [Two Notes From Mom](day01-rules-horror-two-notes.md) | ONE NOTE IS FROM IT | 92 | 90 | 220 / 56.8 s | 7_weeks_3_days |
| 2 | Family (a parent at the heart) (#5) | [The Worst Dad Loses 'Dad'](day02-family-worst-dad.md) | WORST DAD LOSES 'DAD' | 91 | 85 | 219 / 56.2 s | numbers |
| 3 | Romance / crush (#7) | [If She Finds Out, I Vanish](day03-romance-she-finds-out.md) | SHE FINDS OUT, I VANISH | 92 | 87 | 216 / 58.2 s | comfort_chain |
| 4 | Suspense / countdown (#6) | [The Wishing Door](day04-suspense-wishing-door.md) | DAD GOES IN AT NOON | 93 | 88 | 215 / 56.3 s | 7_weeks_3_days |
| 5 | Apocalypse / disaster (#2) | [Every Grown-Up Vanished](day05-apocalypse-grown-ups-vanished.md) | EVERY GROWN-UP VANISHED | 92 | 85 | 215 / 57.8 s | numbers |
| 6 | Horror twist (#4) | [Dad Let Go of My Hand](day06-horror-dad-let-go.md) | DAD LET GO OF MY HAND | 96 | 87 | 220 / 56.4 s | fallen_down |
| 7 | Mystery (#10) | [Someone Steals an Hour](day07-mystery-stolen-hour.md) | SOMEONE STEALS AN HOUR | 95 | 89 | 218 / 57.0 s | school_rooftop |
| 8 | Survival (a deadly game) (#3) | [Musical Chairs Is Deadly](day08-survival-musical-chairs.md) | LAST ONE STANDING VANISHES | 95 | 92 | 209 / 56.8 s | numbers (in-world, stops) |
| 9 | Superpowers (#9) | [My Power Is Shh](day09-powers-shh.md) | MY POWER IS 'SHH' | 93 | 89 | 218 / 57.5 s | fallen_down |
| 10 | Sci-fi (#8) | [Our Town Stands Up](day10-scifi-town-stands-up.md) | OUR TOWN STANDS UP | 96 | 94 | 219 / 55.2 s | 7_weeks_3_days |

Order: our proven genre (family) on day 2 as the baseline, the easiest build (a school and a bench) on day 3, dark and light stories
alternate, and the heaviest builds (200 zombies, 999 chairs + a crowd, a giant baby, the whole town standing up) come later to give
staging time. Day 2's field of dads is a crowd too: build it together with day 1. No song plays two days in a row.

## The same every day (so only the genre changes)
- Hex narrates in first person (ElevenLabs Adam, speed 1.15, then `engine/voice.py`); the voice opens with "In this town,"; 55-59 s; ~215 words.
- The 2-second package: the strange thing big at frame 0 + a face reacting, an on-topic sound at 0.0 s, 3-6 words of hook text.
- A mom or dad at the heart of every story; bright daylight unless the story itself goes dark (days 1 and 7 go dark; day 6 has one night shot).
- One of the owner's 6 songs; no CTA; the post pack = one ask (the question in the pinned comment); title form "In This Town, ...".
- The same posting time every day.

## What we measure (log every row in `hq/ANALYTICS.md` with `genre: <name>`)
- **24 h:** stayed to watch % (the hook: the main number) + views.
- **72 h:** views, average % viewed (the story), shares + subscribers per 1,000 views, comments.

## How we decide (day 13, once day 10 has its 72 h)
1. Rank the 10 by stayed to watch % at 24 h; break ties with the 72 h views.
2. A genre WINS if it is in the top 3 on stayed to watch AND its 72 h views are at least 2x our TOWN median (~2K).
3. Each winner gets 2 more stories (days 11-14) before we call it: one video per genre shows a direction, not proof.
4. The bottom 3 drop, unless their average % viewed was top 3 (a good story with a weak hook = fix the hook, keep the genre).
5. Never delete or re-upload a Short that stalls (rule 6).

## Production
- Keep 1-2 GREEN videos ready (rule 6): make days 1 and 2 before day 1 goes up.
- New TOWN cast across the 10 (built once, reused): Mila, Jake (+ his little brother), Lily, the mayor (+ his wife and baby),
  Mrs. Lee, Mr. Doyle, Mr. Okafor (+ his kids), Lena, a cat. Grandma = the TOWN Nana model. Day 6's zombies = the same models, grey, with a
  slow arms-out walk.
- Day 10 needs the owner's OK to stand up a COPY of the locked town in a shot (the town itself is never edited).
- Things that can skew the result: the day of the week (a weekend falls inside), channel momentum, one video per genre. Note them in the log.
