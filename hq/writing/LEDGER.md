# Script ledger: every complete Blockburb script, one short card each

Made from the scripts in this repo (22 Dec 2026). Used by `GUIDE.md` step 3 and read by `repeatcheck.py`.
**You don't read all of it.** Run `python3 hq/writing/repeatcheck.py <draft>` and read the cards it names, plus the newest 10.

**Keep it going:** a finished script gets a card at the top of "Cards" (same 7 lines, tags from the lists below). Then run `python3 hq/writing/repeatcheck.py --verify`:
it checks that every source file exists, that every opening is really in that file, and that no episode script is missing here.
A new tag is fine when no old one fits: add it to its list. Results are only ever copied from YouTube, Studio or the owner. Not known = `unknown`, never a guess.

## Tags
- conflict: survive-rule, save-loved-one, shared-quest, solve-mystery, fix-own-mistake, misjudged-stranger, compete, outcast, disaster, lost-love, separation, power-grab, spectacle
- beats: hook-image, rule, threat, goal, personal-stake, town-gags, weak-hero, normal-day, scare, weekdays, countdown, investigation, wrong-theory, plan, escalation, contest, all-in, one-short, eyes-on-hero, chase, sacrifice, hero-acts, backfire, reveal, world-reveal, clue-recap, frame0-callback, reconciliation, callbacks, dance, sting, button
- twist: secret-protector, narrator-is-cause, misread-rule, world-inside-bigger, gentle-monster, hidden-identity, loophole, hidden-in-plain-sight, villain-exposed, time-loop, wrong-culprit, role-reversal, mirror (someone else has the same flaw or secret), loss, punchline, none
- ending: reunion, win, echo-line, new-cycle, callbacks, final-joke, ache, cliffhanger, sting

## Results (posted videos only)
Views, average % viewed, subs and shares: YouTube Analytics through vidIQ, 1-22 Dec 2026 (the newest ~2 days are missing there). Stayed %: the owner's Studio screenshots (`hq/ANALYTICS.md`).
Average % viewed counts replays, so short loops read high. Different lengths are not directly comparable.

| id | video | length | views | avg % viewed | stayed % | subs | shares | measured drop-offs |
|---|---|---|---|---|---|---|---|---|
| test1-phonk | CE1f0iaBZ5s | 0:18 | 14046 | 121.5 | 67.6 | 30 | 2 | unknown |
| ep24-ketchup-bottle | saV0Tnbj0G0 | 2:07 | 11969 | 76.6 | 78.7 | 50 | 4 | 100% at 0:03, 83% at 0:08, 55% at 0:32, then flat |
| v1.03-rained-dads | o9e2DmfnmDg | 0:26 | 8357 | 92.8 | 60.2 | 4 | 1 | unknown |
| test2-santas-son | hWxHWzvc25U | 0:19 | 4943 | 82.0 | 66.1 | 7 | 0 | unknown |
| ep05-moms-battery | ik4YFnzdt1c | 0:58 | 3658 | 69.5 | 65.7 | 6 | 0 | unknown |
| test3-snow-globe | oAP0BUyK3WU | 0:23 | 2487 | 75.9 | unknown | 1 | 0 | unknown |
| v1.02-words | eMmn2b0IzO0 | 0:29 | 2389 | 61.4 | 21.7 (first hour, 41 views) | 6 | 0 | unknown |
| ep30-garys-face | unknown | 0:59 | 2000 (owner, 22 h) | unknown | 64.0 | 4 | unknown | 149% at 0:02, 118% at 0:08, 99% at 0:29, 82% at 0:58 |
| ep07-dad-works-party | LqMdJ822XJ0 | 0:59 | 2341 | 44.3 | 61.1 | 5 | 0 | ~50% by 0:10, then 35-40% |
| ep11-moms-purse | tow8OqhnfwY | 0:57 | 2215 | 64.1 | unknown | 1 | 0 | unknown |
| ep03-my-twin-stopped | OcRQJv6PxEw | 1:00 | 1765 | 71.2 | unknown | 1 | 0 | 108% at 0:07, 76% at 0:19, 51% at the end |
| v1.04-you-laughed | w-Y_5ljcpyQ | 0:50 | 1609 | 83.4 | unknown | 2 | 0 | 147% at 0:04, 100% at 0:10, 78% at the end |
| ep23-this-is-fine | LXlnLk8vOKM | 0:58 | 1563 | 47.0 | 66.2 | 1 | 0 | unknown |
| ep26-fries-for-a-giant | unknown | 2:07 | 1500 (owner, 22 h) | unknown | 65.1 | 1 | unknown | slides to ~45% at 1:03, ~40% at the end |
| ep04-room-404 | 60wUB5bMXVA | 0:57 | 1487 | 51.0 | unknown | 2 | 0 | unknown |
| v1.01-shadow | U5wfPCr0x3A | 0:29 | 1413 | 66.6 | 60.7 | 3 | 0 | unknown |
| ep06-dads-snore | dewbSMjuGg4 | 0:58 | 1352 | 54.0 | unknown | 0 | 0 | unknown |
| ep14-cereal-box | BBR-7ZK993I | 0:56 | 1305 | 48.6 | 61.9 | 0 | 0 | unknown |
| ep25-graveyard-toothbrushes | unknown | unknown | 1300 (owner, 5 h) | unknown | unknown | unknown | unknown | unknown |

## Cards (newest first)

### ep31-balloon-boss
status: rendered 25 Dec 2026, the owner is posting it (Christmas version; the office version in script-office.md is not made), 15-30 s
premise: Santa is a balloon, the elf's job is holding his string, and today Santa fires him over a cold cocoa.
opening: "Santa is a balloon."
conflict: Santa buys his way down with bigger and bigger titles; each one moves some of his air into the elf, who wants more. [power-grab]
structure: hook-image > personal-stake > hero-acts > escalation > backfire > reveal > frame0-callback
roles: narrator=elf (string holder, employee), santa (balloon boss)
twist: The elf becomes the balloon Santa and the old Santa, small and happy, holds the string. [role-reversal]
ending: The elf sips the same cocoa and repeats Santa's words: "You're fi..." Cut. [new-cycle]
source: town/episodes/ep31-balloon-boss/script.md

### ep30-garys-face
status: posted 24 Dec 2026, 50-60 s (script OK'd by the owner 23 Dec 2026, v2 with 4 small changes)
premise: Every front door opens only for the face in the painting above it; a jealous neighbour copies Gary's face to take his house, car and job.
opening: "As of this morning, I'm Gary."
conflict: Doug takes Gary's whole life by copying his face, and Gary's life includes being the town's human cannonball. [power-grab]
structure: hook-image > rule > goal > plan > backfire > reveal > button
roles: narrator=doug (jealous neighbour, culprit), gary, dog, crowd
twist: Gary shaved on purpose in front of Doug; once Doug shaved his curls, Gary took Doug's house with a curly wig. [role-reversal]
ending: Doug is fired from the cannon over Gary in Doug's hammock: "Twenty years. All he needed was a fool with a haircut." [final-joke]
source: town/episodes/ep30-garys-face/script.md

### test-late-brother
status: rejected by the owner (test script, 22 Dec 2026), 15-30 s
premise: A man who is late for everything survives because the disasters are always on time, until he promises to be punctual for his wedding.
opening: "My brother is late for everything."
conflict: His sister must stop him from being on time; he is in love and won't be stopped. [save-loved-one]
structure: hook-image > escalation > threat > plan > backfire > countdown > scare > reveal > button
roles: narrator=sister, brother, bride, guests
twist: The danger was real, but the wedding bell lands on the bride's empty place: she is late too. [mirror]
ending: Their baby was due in March and it is August. [final-joke]
source: hq/writing/PICKS.md

### ep29-lollipop-mountain
status: voice in, not built, long
premise: The town's mountain is a lollipop they have licked for 300 years to reach the middle.
opening: "In this town, our mountain is a lollipop."
conflict: Finish the lick; the only wet tongue left is the allergic kid's. [shared-quest]
structure: rule > goal > town-gags > weak-hero > all-in > one-short > eyes-on-hero > sacrifice > world-reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, town, giant
twist: A tiny town is inside, and theirs sits inside a bigger child's lollipop. [world-inside-bigger]
ending: Dad speaks again; the tiny mayor is already counting. [new-cycle]
source: town/episodes/ep29-lollipop-mountain/script.md

### ep28-shaken-soda
status: voice in, not built, long
premise: A mountain-sized soda can has been shaken, so nobody may shake anything for 300 years.
opening: "In this town, somebody shook the soda can."
conflict: One more shake blows up the town, and Hex has the hiccups. [survive-rule]
structure: rule > threat > town-gags > weak-hero > all-in > eyes-on-hero > chase > sacrifice > world-reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, town, giant
twist: The town is luggage in the back of a giant family's car. [world-inside-bigger]
ending: Everyone can move again; the baby finds another can. [new-cycle]
source: town/episodes/ep28-shaken-soda/script.md

### ep27-toast-for-a-giant
status: script only, long
premise: A town keeps a giant's toast warm for 300 years because his note said "Back in a minute."
opening: "In this town, we make toast for a giant."
conflict: The slice must be golden everywhere when he returns; one bite is missing. [shared-quest]
structure: rule > goal > town-gags > weak-hero > all-in > one-short > eyes-on-hero > chase > sacrifice > world-reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, steve, town, giant
twist: One of the giant's seconds lasts two of their years; he only looked for butter. [misread-rule]
ending: He drops a second slice with the same note. [new-cycle]
source: town/episodes/ep27-toast-for-a-giant/script.md

### ep26-fries-for-a-giant
status: posted 2026-12-21, long
premise: A whole town has made fries for a hidden giant since 1726.
opening: "In this town, we make fries for a giant."
conflict: The potatoes run out one fry short of the order. [shared-quest]
structure: rule > goal > town-gags > weak-hero > all-in > one-short > eyes-on-hero > chase > sacrifice > world-reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, steve, town, giant
twist: He said "small fries", and the town is a drive-thru beside his car. [world-inside-bigger]
ending: The next car orders a milkshake. [new-cycle]
source: town/episodes/ep26-fries-for-a-giant/script.md

### ep25-graveyard-toothbrushes
status: posted 2026-12-20, long
premise: A town scrubs 10,000 graveyards with toothbrushes to find Grandma's cookie recipe.
opening: "In this town, we clean graveyards with toothbrushes."
conflict: Find the last grave before every brush is bald. [shared-quest]
structure: rule > goal > town-gags > weak-hero > all-in > one-short > eyes-on-hero > chase > sacrifice > reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, steve, town
twist: Grandma is alive and has sold them the toothbrushes all along. [hidden-in-plain-sight]
ending: She opens a shovel shop for Grandpa's pizza recipe. [new-cycle]
source: town/episodes/ep25-graveyard-toothbrushes/script.md

### ep24-ketchup-bottle
status: posted 2026-12-19, long
premise: A town has filled a mountain-high ketchup bottle for 300 years to win a prize from the sky.
opening: "In this town, there's a ketchup bottle as tall as a mountain."
conflict: The bottle stops one drop short and the last tomato is Hex's friend. [shared-quest]
structure: rule > goal > town-gags > weak-hero > all-in > one-short > eyes-on-hero > chase > sacrifice > world-reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, steve, town, giant
twist: The Golden Tower is a french fry; the town is a side dish on a plate. [world-inside-bigger]
ending: The giant asks for mayo, so an empty mayo jar appears. [new-cycle]
source: town/episodes/ep24-ketchup-bottle/script.md

### ep23-this-is-fine
status: posted 2026-12-17, 50-60 s
premise: Fire only burns you if you panic, and Dad has said "this is fine" for 40 years.
opening: "In this town, fire only burns you if you panic."
conflict: Keep Dad calm until the baby is born. [save-loved-one]
structure: rule > personal-stake > town-gags > weekdays > backfire > hero-acts > reveal > button
roles: narrator=Hex, dad, mom, grandma, town, baby
twist: The fire was worry; Dad was never calm. [misread-rule]
ending: He finally means it, and his coffee goes cold. [callbacks]
source: town/episodes/ep23-this-is-fine/script.md

### ep22-dad-six-seven
status: script only, 50-60 s
premise: The mayor bans the numbers six and seven, and Dad is six foot seven.
opening: "In this town, every kid has to do six-seven."
conflict: Make Dad shorter before Friday or he must leave. [save-loved-one]
structure: rule > personal-stake > town-gags > weekdays > reveal > hero-acts > escalation > button
roles: narrator=Hex, dad, grandma, mayor, kids, town
twist: Banning six and seven also banned June and July. [loophole]
ending: The mayor now follows Dad too. [win]
source: town/episodes/ep22-dad-six-seven/script.md

### ep21-dad-joke-sleigh
status: script only, 50-60 s
premise: Santa's sleigh only flies on dad jokes, and this year's joker is Hex's unfunny dad.
opening: "In this town, Santa's sleigh only flies on dad jokes."
conflict: Train Dad to be funny or there is no Christmas. [compete]
structure: rule > personal-stake > town-gags > countdown > plan > backfire > reveal > hero-acts > callbacks
roles: narrator=Hex, dad, mom, grandma, mayor, santa, town
twist: The sleigh runs on groans, not laughs. [misread-rule]
ending: Santa books Dad for forty years. [win]
source: town/episodes/ep21-dad-joke-sleigh/script.md

### ep14-cereal-box
status: posted 2026-12-16, 50-60 s
premise: A town lives at the bottom of a cereal box that is almost empty.
opening: "In this town, we live in a cereal box."
conflict: A hand digs closer every morning. [survive-rule]
structure: rule > town-gags > threat > countdown > plan > hero-acts > reveal > button
roles: narrator=Hex, mom, grandma, mayor, town, giant
twist: The town is the free surprise the hand was looking for. [hidden-in-plain-sight]
ending: They live on a kid's desk; his dad calls them a choking hazard. [final-joke]
source: town/episodes/ep14-cereal-box/script.md

### ep11-moms-purse
status: posted 2026-12-14, 50-60 s
premise: A town lives in a mom's purse and a hand steals its mints every morning.
opening: "In this town, we live in a mom's purse."
conflict: Find out who the hand is and stop it. [solve-mystery]
structure: rule > threat > town-gags > plan > hero-acts > reveal > clue-recap > button
roles: narrator=Hex, mayor, town, giant
twist: It is not Mom's hand but her six-year-old's. [wrong-culprit]
ending: The kid is grounded and houses cost one mint again. [final-joke]
source: town/episodes/ep11-moms-purse/script.md

### ep10-worst-dad
status: script only (locked), 50-60 s
premise: The dad who loses the yearly contest can no longer be called "Dad."
opening: "In this town, the worst dad can't be called"
conflict: Gary must not lose a fourth time. [compete]
structure: rule > personal-stake > town-gags > plan > contest > reveal > button
roles: narrator=Hex, dad, rival, town
twist: Hex's training was secretly so he could carry his dad. [role-reversal]
ending: First place; Dad never learns how he got to bed. [win]
source: town/episodes/ep10-worst-dad/script.md

### ep07-dad-works-party
status: posted 2026-12-15, 50-60 s
premise: Every dad parties on a floating floor except Hex's, who pumps it up.
opening: "In this town, every dad parties except mine."
conflict: Dad's knees give out and the floor starts to fall. [save-loved-one]
structure: rule > personal-stake > town-gags > investigation > reveal > threat > hero-acts > button
roles: narrator=Hex, dad, mayor, kids, town
twist: One exhausted dad holds up everyone's party. [secret-protector]
ending: The kids pump so Dad can bounce once. [echo-line]
source: town/episodes/ep07-dad-works-party/script.md

### ep06-dads-snore
status: posted 2026-12-10, 50-60 s
premise: If you stop snoring you die, and Dad has stopped.
opening: "In this town, you stop snoring, you die."
conflict: A monster at the window while Dad is silent. [save-loved-one]
structure: rule > personal-stake > scare > countdown > reveal > clue-recap > hero-acts > callbacks
roles: narrator=Hex, dad, mom, monster
twist: Dad faked the snore for 13 years to guard them; he was finally asleep. [secret-protector]
ending: Hex takes over the chair and says Dad's line. [echo-line]
source: town/episodes/ep06-dads-snore/script.md

### ep05-moms-battery
status: posted 2026-12-09, 50-60 s
premise: Everyone's life is a battery over their head, and Mom has been on 1% for 12 years.
opening: "In my town, your battery's over your head."
conflict: Mom is almost dead and nobody knows why. [save-loved-one]
structure: rule > personal-stake > town-gags > weekdays > threat > clue-recap > reveal > button
roles: narrator=Hex, mom, town
twist: His laughs were what charged her, and he had stopped laughing. [narrator-is-cause]
ending: He laughs at her pun and her bar hits 100. [reunion]
source: town/episodes/ep05-moms-battery/script.md

### ep04-room-404
status: posted 2026-12-08, 50-60 s
premise: A door marked 404 eats whoever opens it and erases them from memory.
opening: "In my town, 404 eats you."
conflict: The door has knocked for Hex and he has five days. [survive-rule]
structure: rule > threat > town-gags > weekdays > scare > reveal > clue-recap > button
roles: narrator=Hex, sibling, monster
twist: The knocks were his forgotten brother warning him. [secret-protector]
ending: He closes the door and remembers. [ache]
source: town/episodes/ep04-room-404/script.md

### ep03-my-twin-stopped
status: posted 2026-12-07, 50-60 s
premise: Everyone has a twin in the puddles that copies them until they die; his stopped.
opening: "In my town, your twin copies you."
conflict: He has five days to learn why. [survive-rule]
structure: rule > threat > town-gags > weekdays > scare > reveal > clue-recap > button
roles: narrator=Hex, twin, monster
twist: The twin had been holding a monster back for him. [secret-protector]
ending: The puddles are empty now. [echo-line]
source: town/episodes/ep03-my-twin-stopped/script.md

### ep02-1111-rule
status: script only, loop
premise: Never look outside at 11:11; a girl in his clothes is standing there.
opening: "You never look outside at eleven eleven."
conflict: Who is she and what is behind him? [survive-rule]
structure: rule > scare > investigation > escalation > reveal > sting
roles: narrator=Patch, mom, twin
twist: Another Patch is already in the room. [hidden-identity]
ending: "You're not supposed to be here yet." [cliffhanger]
source: town/episodes/ep02-1111-rule/script.md

### ep01-memory-shop
status: built, not posted, loop
premise: You can sell memories; Grandpa sold 300 and no longer knows his grandson.
opening: "In this town, you can sell a memory for"
conflict: Find out what Grandpa sold. [solve-mystery]
structure: rule > personal-stake > investigation > reveal > button
roles: narrator=Patch, grandpa
twist: He sold every memory of the kid to pay his hospital bill. [secret-protector]
ending: He still hums the song. [ache]
source: town/episodes/ep01-memory-shop/script.md

### test3-snow-globe
status: posted 2026-12-13, music loop
premise: A town lives in a snow globe that Santa shakes every Christmas.
opening: "In this town, we live inside a snow globe."
conflict: Get back at the one who shakes them. [spectacle]
structure: rule > threat > plan > dance > button
roles: narrator=Hex, dad, santa, town
twist: Their present to Santa turns the joke on him. [role-reversal]
ending: "Worth it." [final-joke]
source: town/tests/town-test-3-snow-globe/script.md

### test2-snow-globe
status: built, not posted, music loop
premise: Somebody shakes the snow globe the town lives in every Christmas Eve.
opening: "In this town, we live inside a snow globe."
conflict: None; the shake becomes a party. [spectacle]
structure: rule > escalation > dance > button
roles: narrator=Hex, dad, santa, monster, town
twist: No twist, one joke. [none]
ending: The town shouts "AGAIN!" [new-cycle]
source: town/tests/town-test-2-snow-globe/script.md

### test2-santas-son
status: posted 2026-12-12, music loop
premise: A 17-foot monster takes one dad a year, and this year it is Hex's.
opening: "In this town, a monster eats one dad a year."
conflict: The monster has Dad. [misjudged-stranger]
structure: rule > personal-stake > escalation > reveal > dance > button
roles: narrator=Hex, dad, monster, santa
twist: He is Santa's son and only missed his own dad. [gentle-monster]
ending: Santa takes him home by the ear. [reunion]
source: town/tests/town-test-2-santas-son/script.md

### test1-phonk
status: posted 2026-12-11, music loop
premise: Everyone dances to jingle bell phonk, even a 17-foot monster.
opening: "In this town, everyone dances to jingle bell phonk."
conflict: None; the monster out-dances Dad. [spectacle]
structure: hook-image > dance > escalation > button
roles: narrator=Hex, dad, monster, town
twist: No twist, one picture. [none]
ending: Everyone freezes; he keeps going. [final-joke]
source: town/tests/town-test-1-jingle-phonk/script.md

### genre-01-two-notes
status: script only (locked), 50-60 s
premise: Something that can't open doors forges Mom's notes to get in.
opening: "In this town, it can't open doors, so it leaves notes."
conflict: Which of two notes is really from Mom? [solve-mystery]
structure: rule > threat > town-gags > investigation > scare > reveal > sting
roles: narrator=Hex, mom, dad, monster
twist: The careful note was the fake one. [wrong-culprit]
ending: A third note arrives; it has learned her signature. [sting]
source: town/genre-test/day01-rules-horror-two-notes.md

### genre-03-mailbox
status: script only (locked), 50-60 s
premise: If your crush finds out, you turn into a mailbox.
opening: "In this town, when your crush finds out, you're a mailbox."
conflict: His notebook with her name is missing. [solve-mystery]
structure: rule > threat > town-gags > investigation > reveal > button
roles: narrator=Hex, mom, dad, crush, town
twist: You only change if they don't like you back. [misread-rule]
ending: She has known since Monday and he is still a boy. [win]
source: town/genre-test/day03-romance-mailbox.md

### genre-04-wishing-door
status: script only (locked), 50-60 s
premise: One dad a year walks through a wishing door and never returns; today it is his.
opening: "In this town, no dad comes back from the wishing door."
conflict: Stop Dad before noon. [save-loved-one]
structure: rule > personal-stake > town-gags > countdown > reveal > hero-acts > button
roles: narrator=Hex, dad, mayor, town
twist: The dads become the door; the handle is the last thing they wore. [hidden-in-plain-sight]
ending: The door takes the mayor instead. [sting]
source: town/genre-test/day04-suspense-wishing-door.md

### genre-05-growing
status: script only (locked), 50-60 s
premise: The grown-ups won't stop growing.
opening: "In this town, the grown-ups won't stop growing."
conflict: Dad is too tall to hear him. [disaster]
structure: hook-image > town-gags > escalation > reveal > hero-acts > button
roles: narrator=Hex, dad, mom, grandma, mayor, kids
twist: Every kid's hidden vegetables were growing their parents. [narrator-is-cause]
ending: The kids eat their broccoli; Dad shrinks back. [win]
source: town/genre-test/day05-apocalypse-grown-ups-growing.md

### genre-06-umbrella
status: script only (locked), 50-60 s
premise: An umbrella hides you from zombies, and Dad gave his away.
opening: "In this town, an umbrella hides you from zombies."
conflict: Get Dad back from the horde. [save-loved-one]
structure: rule > personal-stake > town-gags > hero-acts > reveal > callbacks
roles: narrator=Hex, dad, mayor, monster
twist: The umbrella doesn't cure a zombie, it hides one, so the mayor is one. [hidden-in-plain-sight]
ending: Dad showers with his umbrella now. [sting]
source: town/genre-test/day06-horror-dad-umbrella.md

### genre-07-stolen-hour
status: script only (locked), 50-60 s
premise: Someone steals one hour every night and the town blames Dad.
opening: "In this town, someone steals one hour every night."
conflict: Clear Dad's name. [solve-mystery]
structure: rule > personal-stake > wrong-theory > plan > reveal > button
roles: narrator=Hex, dad, grandma, mayor, town
twist: The mayor eats the hours to stay young. [villain-exposed]
ending: He suddenly looks 160. [win]
source: town/genre-test/day07-mystery-stolen-hour.md

### genre-08-musical-chairs
status: script only (locked), 50-60 s
premise: Whoever is left standing in the yearly musical chairs vanishes.
opening: "In this town, musical chairs is deadly."
conflict: Mom plays with a sprained ankle. [save-loved-one]
structure: rule > personal-stake > town-gags > contest > sacrifice > reveal > button
roles: narrator=Hex, mom, grandma, mayor, town
twist: A lap counts as a chair. [loophole]
ending: Nobody vanishes; he says yes to her lap now. [callbacks]
source: town/genre-test/day08-survival-musical-chairs.md

### genre-09-shh
status: script only (locked), 50-60 s
premise: Your superpower is your dad's job, and his dad is a librarian.
opening: "In this town, your superpower is your dad's job."
conflict: A screaming monster grows from every noise. [misjudged-stranger]
structure: rule > weak-hero > town-gags > escalation > hero-acts > reveal > button
roles: narrator=Hex, dad, mom, monster, town
twist: It is a baby they wake every Friday. [gentle-monster]
ending: Its mom picks it up at six. [final-joke]
source: town/genre-test/day09-powers-shh.md

### genre-10-town-stands-up
status: script only (locked), 50-60 s
premise: On Sundays the whole town stands up, driven from the basements.
opening: "In this town, on Sundays, the whole town stands up."
conflict: Sick Dad's seat is Hex's for one game. [compete]
structure: rule > personal-stake > town-gags > reveal > contest > button
roles: narrator=Hex, dad, grandma, town
twist: The town is a giant footballer and Dad is the left foot. [world-inside-bigger]
ending: They win; the town has two left feet. [win]
source: town/genre-test/day10-scifi-town-stands-up.md

### world-04-oyster
status: script only (locked), 50-60 s
premise: A town lives in an oyster that closes a little every year.
opening: "In this town, we live in an oyster, and it's closing."
conflict: Find the pearl before it shuts. [shared-quest]
structure: rule > goal > town-gags > all-in > hero-acts > world-reveal > callbacks
roles: narrator=Hex, dad, mom, grandma, mayor, town
twist: The town is inside the pearl. [world-inside-bigger]
ending: Dad stops digging; the mayor doesn't. [callbacks]
source: town/world-stories/w4-oyster.md

### meme-02-capybara
status: script only, 50-60 s
premise: The mayor is a calm capybara and the volcano blows on Friday.
opening: "In this town, the mayor is a capybara."
conflict: Only Dad is packing; is he right? [disaster]
structure: rule > threat > town-gags > weekdays > hero-acts > reveal > button
roles: narrator=Hex, dad, mom, grandma, mayor, town
twist: The volcano blows bathwater. [misread-rule]
ending: Dad ends up with the orange on his head. [final-joke]
source: town/meme-stories/README.md

### meme-03-penguins
status: script only, 50-60 s
premise: At forty, dads walk into the mountains and a penguin takes their place.
opening: "In this town, dads walk to the mountains at forty."
conflict: Dad turns forty on Sunday. [separation]
structure: rule > personal-stake > town-gags > hero-acts > reveal > callbacks
roles: narrator=Hex, dad, mom, grandma, town
twist: The penguin is the dad. [hidden-identity]
ending: Grandma shares a fish with Grandpa. [callbacks]
source: town/meme-stories/README.md

### rejected-mayor-says-mine
status: rejected by the owner, 50-60 s
premise: Whoever calls you "mine" first owns you, and the mayor claimed Dad.
opening: "In this town, whoever calls you "mine" first owns you."
conflict: Break the mayor's claim on Dad. [power-grab]
structure: rule > personal-stake > town-gags > investigation > reveal > hero-acts > button
roles: narrator=Hex, dad, mom, grandma, mayor
twist: Every mom said "mine" first, at birth. [loophole]
ending: The mayor's own mom claims him. [win]
source: town/rejected/mayor-says-mine-script.md

### rejected-pass-the-salt
status: rejected by the owner, long
premise: The salt has been passed down an endless dinner table for 300 years.
opening: "In this town, passing the salt takes three hundred years."
conflict: Nobody eats until it arrives, and it is stuck. [shared-quest]
structure: rule > goal > town-gags > weak-hero > all-in > sacrifice > chase > world-reveal > frame0-callback > callbacks > button
roles: narrator=Hex, dad, mom, grandma, mayor, steve, town
twist: The table circles the world; it went the long way. [hidden-in-plain-sight]
ending: The uncle finishes his sentence: "Pass it the other way." [callbacks]
source: town/rejected/pass-the-salt-script.md

### rejected-pinata
status: dropped, 50-60 s
premise: A town lives in a piñata, and birthdays hurt.
opening: "In this town, we live in a piñata. Birthdays hurt."
conflict: Survive the biggest birthday kid. [survive-rule]
structure: rule > threat > town-gags > hero-acts > reveal > escalation > button
roles: narrator=Hex, grandma, town, giant
twist: The miracle that saves them is a dad pulling the rope for a laugh. [hidden-in-plain-sight]
ending: The whole town jumps and dodges by itself. [win]
source: town/rejected/pinata-script.md

### rejected-quit-santa
status: rejected by the owner, 50-60 s
premise: Stop believing in Santa and you turn 40; Mom quit at 8 but is 32.
opening: "In this town, you quit Santa, you're 40."
conflict: Why didn't Mom age? [solve-mystery]
structure: rule > personal-stake > weekdays > investigation > wrong-theory > reveal > button
roles: narrator=Hex, mom, santa
twist: She never quit; she took over the job. [hidden-identity]
ending: Santa is real, and she snores. [final-joke]
source: town/rejected/quit-santa-script.md

### rejected-yell-mom
status: rejected by the owner, 50-60 s
premise: Yell "Mom" and she appears, but this time she didn't come.
opening: "In this town, yell "Mom" and she appears, from anywhere."
conflict: He is lost in the woods at night. [separation]
structure: rule > threat > town-gags > scare > reveal > hero-acts > callbacks
roles: narrator=Hex, mom, dad
twist: His voice had changed, so she didn't know it. [narrator-is-cause]
ending: She practises his new voice daily. [reunion]
source: town/rejected/genre-test-v1/day02-family-mom-didnt-come.md

### rejected-mom-fades
status: rejected by the owner, 50-60 s
premise: No photos of you means you fade; Mom took them all.
opening: "In this town, no photos means you're forgotten."
conflict: Save Mom by midnight. [save-loved-one]
structure: rule > personal-stake > town-gags > countdown > reveal > button
roles: narrator=Hex, mom, dad, grandma, mayor
twist: Her thumb is in every picture, and it counts. [hidden-in-plain-sight]
ending: He now takes one of her a day. [reunion]
source: town/rejected/genre-test-v1/day03-suspense-mom-fades.md

### rejected-mom-said-fine
status: rejected by the owner, 50-60 s
premise: When Mom says "fine," the volcano erupts.
opening: "In this town, when Mom says "fine," the volcano erupts."
conflict: Dad forgot the anniversary and lava is coming. [disaster]
structure: rule > threat > town-gags > investigation > reveal > reconciliation > button
roles: narrator=Hex, mom, dad, grandma, town
twist: It was Grandma's "fine" all along. [wrong-culprit]
ending: Grandma texts "Fine." again. [new-cycle]
source: town/rejected/genre-test-v1/day04-apocalypse-mom-said-fine.md

### rejected-parents-dance
status: rejected by the owner, 50-60 s
premise: Your parents dance whenever you have a crush.
opening: "In this town, your parents dance when you have a crush."
conflict: He has no crush, so why are they dancing? [solve-mystery]
structure: rule > personal-stake > town-gags > weekdays > reveal > reconciliation > button
roles: narrator=Hex, mom, dad, crush, rival
twist: They dance when someone likes you. [misread-rule]
ending: Both families do the worm. [win]
source: town/rejected/genre-test-v1/day05-romance-parents-dance.md

### rejected-counted-wolf
status: rejected by the owner, 50-60 s
premise: Every sheep you count shows up, and Dad counted a wolf.
opening: "In this town, every sheep you count shows up."
conflict: Dad is turning into the wolf. [save-loved-one]
structure: rule > threat > town-gags > scare > hero-acts > reveal > button
roles: narrator=Hex, dad, mom, grandma, monster
twist: The wolf wore Dad's clothes and Dad was the odd sheep. [hidden-identity]
ending: Mom noticed; the wolf did the dishes. [final-joke]
source: town/rejected/genre-test-v1/day06-horror-dad-counted-a-wolf.md

### v1.04-you-laughed
status: posted 2026-12-05, 50-60 s
premise: Everyone gets a power at 13 except Patch; whoever laughed at him loses theirs.
opening: "You laughed? You lost your powers."
conflict: Who stole the town's powers? [outcast]
structure: rule > weak-hero > escalation > investigation > sting
roles: narrator=Patch, grandpa, friend, town, monster
twist: Left open: the clock starts and something leaves the lake. [none]
ending: Something huge breaks out of the lake. [cliffhanger]
source: eu/episodes/v1.04-you-laughed/script.md

### laugh-part-2
status: script only (series retired), 50-60 s
premise: A power-eating monster attacks a town that has no powers left.
opening: "Not the monster. You lost your powers before twelve."
conflict: Stop a monster that grows on powers. [outcast]
structure: threat > escalation > hero-acts > reveal > sting
roles: narrator=Patch, grandpa, friend, town, monster
twist: Every power that laughed at Patch went to him. [narrator-is-cause]
ending: "Laugh at me and your power is mine." [cliffhanger]
source: eu/series-you-laugh-you-lose.md

### laugh-part-3
status: script only (series retired), 50-60 s
premise: Patch must make a fifty-foot monster laugh.
opening: "You laugh. You lose. Even fifty-foot monsters."
conflict: Powers only feed it. [disaster]
structure: threat > escalation > plan > dance > hero-acts > reveal > button
roles: narrator=Patch, grandpa, friend, town, monster
twist: Grandpa had the same gift sixty years ago. [hidden-identity]
ending: "They laughed at me too." [reunion]
source: eu/series-you-laugh-you-lose.md

### v1.03-rained-dads
status: posted 2026-12-04, loop
premise: It rains something different every day; today it rains 300 dads.
opening: "Today it rained three hundred dads."
conflict: Every kid gets a dad except the one without. [separation]
structure: hook-image > rule > escalation > personal-stake > reveal > button
roles: narrator=Patch, dad, kids, town
twist: The one who falls through his roof is his missing father, holding milk. [hidden-identity]
ending: "The line was long." [final-joke]
source: eu/episodes/v1.03-rained-dads/script.md

### v1.02-words
status: posted 2026-12-03, loop
premise: Everyone gets 10,000 words a day and Grandpa has stopped talking.
opening: "If your Grandpa stops talking for seven days, don't panic."
conflict: Why is he silent? [solve-mystery]
structure: rule > personal-stake > countdown > reveal > button
roles: narrator=narrator, patch, grandpa, developer
twist: He was saving words to spend them all with Patch. [secret-protector]
ending: They talk by the lake till sunrise. [reunion]
source: eu/episodes/v1.02-words/script.md

### v1.01-shadow
status: posted 2026-12-02, loop
premise: Shadows log off at midnight, but one follows Patch home.
opening: "Never look at your shadow after midnight."
conflict: What is following him? [survive-rule]
structure: rule > scare > escalation > reveal > button
roles: narrator=narrator, patch, grandpa, developer
twist: It is his late grandpa still walking him home. [secret-protector]
ending: The bug was left in on purpose. [ache]
source: eu/episodes/v1.01-town/script.md

### screenshot-pixels
status: script only (locked), 50-60 s
premise: Every screenshot of you costs one pixel, and Patch is almost gone.
opening: "Screenshots cost you 1 pixel."
conflict: Who keeps screenshotting Patch? [save-loved-one]
structure: rule > threat > town-gags > weekdays > countdown > clue-recap > reveal > hero-acts > button
roles: narrator=Hex, patch, friend, town
twist: The narrator took them because they made him laugh. [narrator-is-cause]
ending: He records a video instead; videos are free. [echo-line]
source: eu/episodes/screenshot-pixels/script.md

### aura-points
status: draft, not approved, 50-60 s
premise: Coolness lifts you off the ground and cringe sinks you.
opening: "Cool floats you 1 foot."
conflict: At 100 feet he floats away for good. [outcast]
structure: rule > weak-hero > town-gags > weekdays > threat > hero-acts > world-reveal > button
roles: narrator=Hex, patch, mom, friend, town
twist: There is a water park of cringe people under the town. [hidden-in-plain-sight]
ending: He drops into a hug. [reunion]
source: eu/episodes/aura-points/outline.md

### eu-option-falling
status: script only, not picked, loop
premise: A hole you never stop falling through; he has fallen for three years.
opening: "If you fall in this hole, you never stop."
conflict: What is at the bottom? [solve-mystery]
structure: rule > personal-stake > town-gags > reveal > button
roles: narrator=Patch, mom, town
twist: He lands on himself, which is how he fell. [time-loop]
ending: "So that's how I fell." [new-cycle]
source: eu/script-options.md

### eu-option-town-picked-up
status: script only, not picked, loop
premise: Someone picks up the snow globe the town lives in.
opening: "Somebody just picked up our town."
conflict: Hold on or fly away. [survive-rule]
structure: hook-image > threat > hero-acts > world-reveal > button
roles: narrator=Patch, town, giant
twist: The giant boy is him, in his own globe. [world-inside-bigger]
ending: Somebody picks up that town too. [new-cycle]
source: eu/script-options.md

### eu-option-mom-3-inches
status: script only, not picked, loop
premise: Lies shrink you, yet Mom, who never lies, is three inches tall.
opening: "Every lie you tell shrinks you one inch."
conflict: Why is Mom so small? [save-loved-one]
structure: rule > personal-stake > investigation > reveal > reconciliation > button
roles: narrator=Patch, mom, developer
twist: Lies shrink whoever believes them. [narrator-is-cause]
ending: He tells the truth and she grows back. [reunion]
source: eu/script-options.md

### eu-option-reflection
status: script only, not picked, loop
premise: Reflections show the future, and his won't stop screaming.
opening: "Your reflection shows you one second into the future."
conflict: What is about to happen? [solve-mystery]
structure: rule > threat > town-gags > plan > reveal > button
roles: narrator=Patch, friend, town, developer
twist: It was just his awful singing. [punchline]
ending: One terrible note at the party. [final-joke]
source: eu/script-options.md

### eu-option-secrets
status: script only, not picked, loop
premise: Every secret weighs ten pounds, and the town is sinking.
opening: "Every secret you keep weighs ten pounds."
conflict: What is everybody hiding from him? [solve-mystery]
structure: rule > threat > town-gags > investigation > reveal > button
roles: narrator=Patch, grandpa, friend, town
twist: A surprise party for him. [punchline]
ending: Grandpa stays sunk; he still keeps one. [sting]
source: eu/script-options.md

### eu-option-one-day-left
status: script only, not picked, loop
premise: A phone counts the days you have left with anyone, even yourself.
opening: "Never check how many days you have left with yourself."
conflict: It says one. [survive-rule]
structure: rule > countdown > hero-acts > reveal > button
roles: narrator=narrator, patch, friend, developer
twist: The old him was gone, not him. [misread-rule]
ending: Working as intended. [echo-line]
source: eu/script-options.md

### eu-option-found-you
status: script only, not picked, loop
premise: Hide after ten and nobody can ever find you.
opening: "Never play hide and seek after ten PM."
conflict: Something is hiding beside him. [survive-rule]
structure: rule > normal-day > scare > reveal > sting
roles: narrator=narrator, patch, friend, twin
twist: The other Patch has hidden there since last summer. [hidden-identity]
ending: "Your turn to count." [new-cycle]
source: eu/script-options.md

### eu-option-undo
status: script only, not picked, loop
premise: Everyone gets one one-minute undo.
opening: "If you feel like today already happened,"
conflict: Why does everything happen twice? [solve-mystery]
structure: rule > normal-day > investigation > reveal > button
roles: narrator=narrator, patch, friend, developer
twist: Ava spent hers saving his life. [secret-protector]
ending: She lets go of his sleeve, shaking. [ache]
source: eu/script-options.md

### playbook-price-tag
status: draft (owner's playbook), 50-60 s
premise: Everyone has a price tag over their head and Patch costs one cent.
opening: "In my town, everyone has a price tag"
conflict: Patch is treated as worthless. [outcast]
structure: rule > weak-hero > town-gags > weekdays > reveal > clue-recap > button
roles: narrator=Hex, patch, friend, town
twist: The tag is what you'd charge to help a friend. [misread-rule]
ending: "My best friend is priceless." [echo-line]
source: hq/PLAYBOOK.md

### playbook-ten-second-borrow
status: draft (owner's playbook), 50-60 s
premise: You can borrow ten seconds from tomorrow; he owes 400 hours.
opening: "In my town, you can borrow ten seconds from tomorrow."
conflict: The debt is due at midnight. [save-loved-one]
structure: rule > threat > town-gags > countdown > reveal > clue-recap > sacrifice
roles: narrator=Hex, mom, town
twist: He gave every second to his dying mom. [secret-protector]
ending: He would do it again. [ache]
source: hq/PLAYBOOK.md

### playbook-room-404
status: draft (made as ep04 in our own version), 50-60 s
premise: The school corridor ends at 403, but today there is a 404.
opening: "In my town, the school hallway ends at room"
conflict: Three rules, one knocking door. [survive-rule]
structure: rule > threat > weekdays > scare > reveal > button
roles: narrator=Hex, kids, twin
twist: He is already inside, holding a warning. [hidden-identity]
ending: "Now I know why." [echo-line]
source: hq/PLAYBOOK.md

### playbook-gravity
status: draft (owner's playbook), 50-60 s
premise: Gravity costs a dollar a minute and Patch has twelve cents.
opening: "In my town, gravity now costs one dollar a minute."
conflict: The broke half of town floats away. [disaster]
structure: rule > threat > town-gags > countdown > hero-acts > button
roles: narrator=Hex, patch, friend, town
twist: No reveal; Patch turns floating into a business. [none]
ending: He buys gravity for the street. [echo-line]
source: hq/PLAYBOOK.md

### flat-01-umbrella
status: built (Flat Animation test), 50-60 s
premise: A man holds an umbrella over the woman he loves for fifty years.
opening: "The first time I met Henry... it was raining."
conflict: The doctor has news. [lost-love]
structure: normal-day > personal-stake > callbacks > threat > sting
roles: narrator=woman, husband
twist: None; the bad news. [loss]
ending: "I'm so sorry." [cliffhanger]
source: lab/tests/flat-01-umbrella/script.md

### lab-track-four
status: owner's script, not approved, unknown length
premise: Every June 3rd an old man buys two train tickets and never boards.
opening: "Every year on June 3rd... an old man buys two tickets"
conflict: Who is the second ticket for? [lost-love]
structure: hook-image > investigation > reveal > callbacks > button
roles: narrator=ticket clerk, old man, old woman
twist: She came four minutes late in 1974; now she has forgotten him and he sits with her. [secret-protector]
ending: This time he was still there. [reunion]
source: lab/scripts/track-four.md

### lab-5-edge-houses
status: built, not posted, 50-60 s
premise: A floating town loses one meter of its edge every night.
opening: "You lose 1 meter of town before 2."
conflict: Why does no piece ever land? [solve-mystery]
structure: rule > threat > town-gags > countdown > investigation > reveal > clue-recap > button
roles: narrator=kid, grandpa, grandma, town
twist: Grandpa was sawing it off to build stairs down to Grandma. [wrong-culprit]
ending: They get Grandma back. [reunion]
source: lab/tests/lab-test-5-iso/script.md

### lab-4-give-sleep-away
status: built, not posted, 50-60 s
premise: You can give your sleep away; he hasn't slept in 30 nights.
opening: "You can give your sleep away."
conflict: Nobody survives night 31. [survive-rule]
structure: rule > threat > town-gags > countdown > clue-recap > reveal > button
roles: narrator=teen, mom, dad, baby
twist: He was secretly giving his sleep to the baby. [secret-protector]
ending: The baby gives eight hours back. [echo-line]
source: lab/tests/lab-test-4-flat/script.md

### lab-3-rain-heartbreak
status: built, not posted, 50-60 s
premise: Break a heart and it rains on you; day 212, and she broke none.
opening: "You break a heart, it rains on you."
conflict: Whose heart was it? [solve-mystery]
structure: rule > personal-stake > town-gags > weekdays > clue-recap > reveal > reconciliation > button
roles: narrator=girl, crush, grandma, town
twist: It was her own heart. [narrator-is-cause]
ending: She asks him to the lake and the rain stops. [echo-line]
source: lab/tests/lab-test-3-line-art/script.md

### lab-2-bucket-list
status: built, not posted, 50-60 s
premise: You can't die before your bucket list is done, and Grandma has three left.
opening: "You never die before your bucket list's done."
conflict: She keeps avoiding her last items. [separation]
structure: rule > personal-stake > town-gags > weekdays > countdown > clue-recap > reveal > button
roles: narrator=girl, grandma, town
twist: She was waiting to dance at the narrator's wedding. [secret-protector]
ending: "So I'm never getting married." [final-joke]
source: lab/tests/lab-test-2-soft-matte/script.md

### lab-1-white-world
status: built, not posted, 50-60 s
premise: You see no color except your soulmate, and his is turning white.
opening: "You never see color in my town."
conflict: Why is she fading? [lost-love]
structure: rule > personal-stake > town-gags > weekdays > clue-recap > reveal > button
roles: narrator=boy, crush, town
twist: He is the one who died; she is letting him go. [hidden-identity]
ending: "I hope she sees it again." [ache]
source: lab/tests/lab-test-1-white-world/script.md
