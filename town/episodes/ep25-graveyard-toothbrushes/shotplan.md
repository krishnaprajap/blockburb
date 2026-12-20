# Ep25 shot plan (build chat, 20 Dec 2026). Frames from work/words.json (voice 128.64 s = 3859 f). END = 3885 (last word "grave." ends ~f3862, hard cut ~0.7 s later).
Owner (20 Dec): "improve the animation, movement, physics and camera movement; don't pass until it matches goopie.yt style."

## Upgrades over Ep24 (what "better" means, all inside story.js = data/helpers, no engine edits)
- ANIMATION: scrub cycles (whole-body: waist + shoulder + wrist, phase per extra), kneeling pose (knees on the grass), real run cycles for the chase (arms pumping, lean, foot-planted via H.feet),
  anticipation + overshoot springs on every reaction (a 6-frame lean-back then settle), squash and stretch on jumps/landings (root.scale <= 1.12 so the giant check stays quiet),
  Dad's "bzzz" = 12 Hz head + arm tremor, Mom spinning on her heel, a face change on every line, `talk(f)` mouth for Hex whenever he is on screen speaking.
- PHYSICS (S.physics, cannon, deterministic): the mayor's 40-toothbrush stack topples; Larry + Barry plink out and bounce on the stone (tiny bodies, bounce 0.5); a hollow tombstone lifted by one finger then tumbles like cardboard;
  cookies fly out of Mom's burning oven; bald brushes dropped by the whole town (bodies with spin). Analytic particles (deterministic, no sim): bristles falling like snow (wobble + drift), fire, dust puffs, sparkles, water spray.
  Wrapper re-applies placements after a physics shot (v1.03's fix, E1).
- CAMERA: per-shot vocabulary, no two neighbours alike: push-in (default), orbit around the subject (frame 0 -> reveal), crane up/back, whip-pan between two subjects with motion blur (blur up), dolly track beside runners,
  low hero angle, over-the-shoulder, top-down on objects, dutch-ish tilt via fov change, dolly-zoom (fov + distance) on "Larry, Barry and Gary", handheld shake on bzzz/chase, rack focus (H.move blur).
  Helpers in story.js: `orbit`, `whip`, `track`, `crane`, `shake`.
- LOOK (goopie): bright saturated day (`H.mood("day")` graded to luma ~130), low-poly dressed world, extras in every wide, a sign/insert for every noun, spectacle then comic close-up.

## World (room-local at PX = -40000), all kit shapes, own groups with userData.kind
Valley of graveyards: grass plain, fence + gate + sign "GRAVEYARD 1 OF 10,000", 12 rows x 14 tombstones (white, grey, 1 in 5 mossy, flowers, few trees), hills to the horizon with tiny tombstone rows,
BRISTLE'S shop (sign "BRISTLE'S TOOTHBRUSHES · EST. 1726", giant toothbrush on the roof, awning, rocking chair, queue rope), empty church ("FUNERALS", cobwebs), jail with bars, stage + bell for the mayor,
price board, the hill graveyard with THE LAST GRAVE (canvas stone: moss clears left to right, then "NOT DEAD. GONE TO WORK."), the rock guy's boulder + 1996 calendar, Hex's room (bed, nightstand, cup, gold frame),
Mom's kitchen (oven, flames), Grandma's portrait (canvas painting), cookie (RECIPE in icing), Steve (Ep24 tomato: round, then flat coin), 3-bristle toothbrush with LARRY/BARRY/GARY tags, electric toothbrush, hairbrush, power washer.
Cast outfits (data): Hex orange coverall zip + HEX print + yellow gloves + blue apron + knee pads; Dad (cap, polo), Mom (green cute shirt), Mrs. Bristle/Grandma (purple cardigan + flour apron), mayor (suit + sash), Lopez (green hoodie, then stripes), rock guy (long grey beard), cousin (top hat, monocle), 8 extras in cleaning colours.

## Shots (frame ranges; every shot of 0-300 has a close face)
 1  0-35    FRAME 0 Hex low hero, centred, 3-bristle brush up; rows of scrubbers behind; sign; shop + Mrs. B waving a cookie off-centre. push + rise. "In this town,"
 2  36-79   orbit around Hex while the valley of scrubbers swings into view ("we clean graveyards with toothbrushes")
 3  80-107  Mom + Dad scrubbing side by side, kneeling, MCU, determined ("We're looking for Grandma")
 4  108-130 Grandma's portrait (young, apron, cookie, wink), push-in ("She took her cookie recipe")
 5  131-158 tombstone with a carved cookie + RECIPE foreground, Mom gasps behind ("to the grave")
 6  159-176 Hex points, whip-pan ("See that guy?")
 7  177-232 rock guy MCU scrubbing, beard on the grass, close on the grey surface ("He's been brushing the same tombstone since 1996")
 8  233-260 1996 calendar + cobweb, push ("...")
 9  261-284 pull-back reveals it's a round rock; tiny sign ROCK ("It's a rock.")
10  285-336 Hex MCU to camera, talking, low ("My name is Hex, and there are 10 thousand")
11  337-375 crane up behind Hex over endless rows to the hills ("graveyards in our town.")
12  376-425 empty church, FUNERALS sign, cobwebs, a tumbleweed ("Nobody's ever been to a funeral.")
13  426-486 portrait with speech bubble: USE A TOOTHBRUSH. (push, "Grandma's last words were, Use a toothbrush.")
14  487-525 macro: bristles in a stone crack, dirt pops out ("It gets in the cracks.")
15  526-562 wide: the whole town + kids + dogs with brushes, crane ("So everybody brushes.")
16  563-612 Dad proud with the electric toothbrush, MCU ("My dad bought an electric toothbrush.")
17  613-690 Dad "BZZZZ" on a tombstone, cheeks puffed, tremor + shake; plug in the grass ("We don't have electricity, so he just goes Bzzzz.")
18  691-735 Mom determined close, rolls her sleeves ("Mom wants that recipe most.")
19  736-785 kitchen: oven fire, cookies fly (physics), extinguisher ("Everything she bakes catches fire.")
20  786-862 price board TOOTHBRUSH = 1 WEEK'S PAY + a man holding one bristle like a diamond ("A toothbrush costs a week's pay, so bristles are money.")
21  863-880 cousin top hat + monocle, proud ("My cousin's rich.")
22  881-925 hairbrush on a velvet cushion, crowd bows ("He has a hairbrush.")
23  926-978 Lopez + power washer blast (spray particles) ("Mr. Lopez cheated with a power washer.")
24  979-1034 three blank stones, dolly along, names washing off ("He washed the names off 3 graveyards.")
25  1035-1062 Lopez behind bars, waves the hose sadly ("He's in jail.")
26  1063-1150 the shop, push-in, queue ("Every toothbrush in town comes from Mrs. Bristle's shop.")
27  1151-1185 Mrs. B rocking with tea, flowers ("She never cleans graves.")
28  1186-1250 knees close-up, cobweb, she winks ("She says her knees are 300 years old.")
29  1251-1298 counter: cookie jar, a free cookie slid across ("Every brush comes with a free cookie.")
30  1299-1350 mayor leaves the shop under a tower of 40 brushes (physics wobble) ("Our mayor buys 40 toothbrushes a day.")
31  1351-1370 stack topples, he shrugs ("He doesn't brush.")
32  1371-1408 mayor cheeks full of cookie, crumbs, smug MCU ("He just really likes the cookies.")
33  1409-1428 Hex deadpan MCU ("And me?")
34  1429-1475 Hex's brush vs the crowd's full brushes, push-in ("I've got the worst toothbrush in town.")
35  1476-1505 macro: 3 bristles pop in one by one ("3 bristles.")
36  1506-1540 name tags LARRY BARRY GARY pop, dolly-zoom ("Larry, Barry and Gary.")
37  1541-1577 Hex smiles, opens palm: round Steve, big eyes ("And my best friend is Steve.")
38  1578-1623 macro Steve, pea next to him ("He's a tomato the size of a pea.")
39  1624-1650 Steve flat as a coin on the palm ("He's flat.")
40  1651-1676 flash: Hex sits on Steve, SPLAT, eyes pop ("Long story.")
41  1677-1726 Hex in bed (amber), cup with the brush, Steve on the pillow, whispers ("Hold on, guys.")
42  1727-1806 the last graveyard on the hill, sign 10,000 OF 10,000, a clean valley sparkling below ("Last week, we reached the very last graveyard.")
43  1807-1860 mayor on the stage with a megaphone, bell swings ("The mayor said, Every toothbrush in town.")
44  1861-1898 mayor yells, sunset sky ("Tonight.")
45  1899-1940 wide: the whole town brushing in sync, whip ("The whole town brushed at once.")
46  1941-1965 Dad bzzz (shake) ("Dad went bzzzz.")
47  1966-2000 Mom spins around a stone, dizzy ("Mom went in circles.")
48  2001-2043 jail opens, Lopez walks out with a brush ("They let Mr. Lopez out to help.")
49  2044-2107 bristle snow over the town, kids catch it, slow dolly (analytic particles) ("For 3 days, bristles fell like snow.")
50  2108-2156 shop: SOLD OUT sign, Mrs. B counts coins ("Mrs. Bristle sold out in an hour.")
51  2157-2200 dolly along sparkling clean rows, the last stone on the hill ("We cleaned every grave but one,")
52  2201-2263 bald brushes held up in a row, sad faces (physics: they drop) ("and every toothbrush in town was bald.")
53  2264-2300 every head turns (whip) ("Then the whole town looked at")
54  2301-2336 dolly-zoom on Hex sweating, 3-bristle brush trembles ("Larry, Barry and Gary.")
55  2337-2358 Hex bursts into a run ("I ran.")
56  2359-2396 low wide: the crowd charges ("The whole town ran after me,")
57  2397-2445 Dad buzzing mid-run + Mom + mayor + Lopez, track ("and Dad went bzzzz the whole way.")
58  2446-2515 Hex climbs the hill to the last grave, crane ("Up the hill, to the very last grave.")
59  2516-2546 Hex kneels, brushes, MCU, music stops ("I brushed.")
60  2547-2567 macro: Larry plinks out and bounces (physics) ("Larry fell out.")
61  2568-2589 Barry ("Then Barry.")
62  2590-2609 Gary bends, holds; silence ("Gary held on.")
63  2610-2662 carved letters packed with moss, push ("But moss was still stuck in the letters.")
64  2663-2690 Steve close, big eyes ("Steve looked at me.")
65  2691-2718 Hex close ("I looked at Steve.")
66  2719-2740 Steve nods, tiny ("Steve nodded.")
67  2741-2800 flat Steve slides into the letters, moss clearing (canvas) ("He's flat, so he slid right into the cracks.")
68  2801-2870 the stone clean: NOT DEAD. GONE TO WORK., light burst, push-in ("The tombstone said...")
69  2871-2912 the whole town turns, gasp, whip ("The whole town turned around.")
70  2913-2965 wide to the shop door, Mrs. B winks ("Mrs. Bristle winked from her shop door.")
71  2966-3008 Mrs. B close: "Gets in the cracks, dear."
72  3009-3045 portrait cross-fades to her face ("Mrs. Bristle was Grandma.")
73  3046-3085 cake with 340 candles ("She's 340.")
74  3086-3150 calendar flipping through 300 years of toothbrush ads ("selling us toothbrushes for 300 years.")
75  3151-3200 a tombstone lifted with one finger, hollow, tumbles (physics) ("Every grave was empty.")
76  3201-3245 blueprint: 10,000 graveyards = toothbrush shop ("She built them to sell toothbrushes.")
77  3246-3310 cookie close, RECIPE in the icing ("the free cookie with every brush was the recipe.")
78  3311-3355 everyone munching the cookie, wrappers ("We'd been eating it every day.")
79  3356-3412 replay of frame 0 with a red circle around Mrs. B's cookie ("She was waving one at me in the very first shot.")
80  3413-3455 rock guy still brushing ("The rock guy is still brushing.")
81  3456-3510 his close face, nice rock ("He says it's a nice rock.")
82  3511-3560 Mom + Grandma at the counter ("Mom asked Grandma for the recipe.")
83  3561-3620 Grandma points at the toothbrush wall ("Buy a toothbrush.")
84  3621-3660 Hex's room: Gary in a gold frame ("Gary's in a frame on my wall.")
85  3661-3695 Steve mossy ("Steve's still a little mossy.")
86  3696-3728 Steve turned away, arms crossed look ("He's not talking to me.")
87  3729-3795 new sign BRISTLE'S SHOVELS, Grandma waves a shovel, town queues ("And this morning, Grandma opened a shovel shop.")
88  3796-3885 wide: town with shovels, push-in to one distant tombstone, hard cut ("She says Grandpa took his pizza recipe to the grave.")
