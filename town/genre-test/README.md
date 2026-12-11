# TOWN genre test: 10 genres in 10 days (11 Dec 2026)
Owner (11 Dec 2026): "give 1 top unique script for every genre ... treat them as stories people listen to and that hook them ...
analyze, test and think before the final script ... a 10 day test to see which genre works."
The genres = the top 10 from 300 recent videos of 20 channels: `../research-2026-12-11-genres.md`.
Every script went through `hq/script-school/PROCESS.md` (outline, 3 drafts, review, `slopcheck.py` clean), the HOOK TEST, the 2-second
test, STORY.md's tests and a uniqueness search (the 3 closest videos are linked in each file). Scores are honest: 6 of 10 sit under 95 on
uniqueness, because their genres are crowded (door horror, crush rules, powers, mystery). That is itself part of what the test measures.

## The 10, in posting order
| Day | Genre (data rank) | Story | Hook text | Quality | Unique | Words / est. | Music |
|---|---|---|---|---|---|---|---|
| 1 | Rules horror (#1) | [Two Notes From Mom](day01-rules-horror-two-notes.md) | ONE NOTE IS FROM IT | 92 | 90 | 220 / 56.8 s | 7_weeks_3_days |
| 2 | Family (a parent at the heart) (#5) | [Mom Didn't Come](day02-family-mom-didnt-come.md) | MOM DIDN'T COME | 96 | 95 | 219 / 55.6 s | comfort_chain |
| 3 | Suspense / countdown (#6) | [Mom Is in Zero Photos](day03-suspense-mom-fades.md) | MOM FADES AT MIDNIGHT | 97 | 91 | 219 / 56.9 s | 7_weeks_3_days |
| 4 | Apocalypse / disaster (#2) | [Mom Said Fine](day04-apocalypse-mom-said-fine.md) | MOM SAID FINE | 97 | 96 | 215 / 56.6 s | numbers |
| 5 | Romance / crush (#7) | [My Parents Won't Stop Dancing](day05-romance-parents-dance.md) | MY PARENTS WON'T STOP DANCING | 96 | 90 | 220 / 55.5 s | numbers |
| 6 | Horror twist (#4) | [Dad Counted a Wolf](day06-horror-dad-counted-a-wolf.md) | ONE OF THEM IS A WOLF | 96 | 94 | 211 / 55.6 s | fallen_down |
| 7 | Mystery (#10) | [Someone Steals an Hour](day07-mystery-stolen-hour.md) | SOMEONE STEALS AN HOUR | 95 | 89 | 218 / 57.0 s | school_rooftop |
| 8 | Survival (a deadly game) (#3) | [Musical Chairs Is Deadly](day08-survival-musical-chairs.md) | LAST ONE STANDING VANISHES | 95 | 92 | 209 / 56.8 s | numbers (in-world, stops) |
| 9 | Superpowers (#9) | [My Power Is Shh](day09-powers-shh.md) | MY POWER IS 'SHH' | 93 | 89 | 218 / 57.5 s | fallen_down |
| 10 | Sci-fi (#8) | [Our Town Stands Up](day10-scifi-town-stands-up.md) | OUR TOWN STANDS UP | 96 | 94 | 219 / 55.2 s | 7_weeks_3_days |

Order: the easy builds first so the test starts fast, our proven genre (family) on day 2 as the baseline, dark and light stories
alternate, and the heaviest builds (999 chairs + a crowd, a giant baby, the whole town standing up) come last to give staging time.

## The same every day (so only the genre changes)
- Hex narrates in first person (ElevenLabs Adam, speed 1.15, then `engine/voice.py`); the voice opens with "In this town,"; 55-59 s; ~215 words.
- The 2-second package: the strange thing big at frame 0 + a face reacting, an on-topic sound at 0.0 s, 3-6 words of hook text.
- A mom or dad at the heart of every story; bright daylight unless the story itself goes dark (days 1, 6 and 7 go dark).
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
- New TOWN cast across the 10 (built once, reused): Mila, Jake, the mayor, Mrs. Lee, Mrs. Kim, Mr. Doyle, Mr. Okafor, Lena. Grandma = the TOWN Nana model.
- Day 10 needs the owner's OK to stand up a COPY of the locked town in a shot (the town itself is never edited).
- Things that can skew the result: the day of the week (a weekend falls inside), channel momentum, one video per genre. Note them in the log.
