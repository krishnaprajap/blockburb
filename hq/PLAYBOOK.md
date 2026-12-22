# PLAYBOOK: the owner's viral script playbook (7 Dec 2026)
> **REFERENCE ONLY since 22 Dec 2026 (owner).** Nothing in this file is a rule for new scripts any more, whatever its wording says. The one authority on ideas, hooks, structure, narrator and endings is `hq/writing/GUIDE.md`.
> Kept for: the owner's playbook of 7 Dec 2026, word for word.

(Until 22 Dec 2026 this was required reading before every script.)
Below the line is the owner's playbook, word for word. The source is `blockburb_viral_script_playbook_fresh_scripts_for_claude.md`; the .docx
"Original Blockburb Viral Script Strategy" has the same text. This header is what I checked against the repo on 7 Dec 2026.
**Where this header and the playbook disagree, the header wins. Where the gate disagrees with either one, the gate wins.**

## Where each part now lives
| Playbook part | Wired into |
|---|---|
| Part 1 rules: series lock, plain fact, length, no slop, no CTA, style 2, music | already law (CLAUDE.md rules 1-10 + the gate) |
| Part 3: cold-viewer test, 55 s beat formula, the sends lever | `hq/script-school/PROCESS.md` steps 4 + 6 |
| Part 5 slate | each series README (EU, TOWN, LAB, GAME). None picked yet. |
| Part 6 scripts | drafts here only. A picked one goes through PROCESS.md first, because as written they fail the gate (see below). |
| Part 7 upgrade 1: cold-viewer gate over hookscore | PROCESS.md step 6 + CLAUDE.md's hook line |
| Part 7 upgrade 2: outlier bank | `hq/script-school/outliers.md` (seeded with the 8 reference reels + our 3 best) |
| Part 7 upgrade 3: voice sheet | `hq/script-school/voices.md` |
| Part 7 pre-flight checklist | PROCESS.md "Pre-flight", run before handing over any script |
| TOWN (owner, 10 Dec 2026) | the **anchor rule** (`town/README.md`, Format) decides TOWN: Part 3's 55-second formula is one option there, not the template |

## Hooks: the cold-viewer test comes first, then 95+ (the gate's 65 floor stays)
- The cold-viewer test decides: a stranger with zero context pauses at 2 s. Do they know the exact rule? A riddle fails this test whatever
  hookscore says (the v1.04 riddle scored 96 and got 1.4K views).
- (owner, 10 Dec 2026; replaces hookscore 95+ of 8 Dec) Every new script passes the **HOOK TEST 3/3** (CLAUDE.md Scores: the rule + its consequence by ~2 s,
  a personal stake by ~5 s, no "?" in the first 5 s), plus script quality 95+ and uniqueness 95+ (rubric: `hq/script-school/PROCESS.md`, Scores).
  hookscore gave the 42 transcribed viral hits a median 39 (`hq/script-school/outliers.md`). `engine/hookcheck.py` checks the "?" and the pace
  from TOWN ep07 / EU v1.05; episodes already in production keep the hookscore 65 floor they were written to.
- One opener has passed both. In ep03 "My Twin Stopped" the first 5 s say: "In my town, your twin copies you. Until you die. But mine stopped at 3:12."
  The gate scored it **72 STRONG**. It works because, inside 5 s, it gives the rule as a plain fact, the stake ("until you die"), "but mine" and an exact number.
- The old "hooks 90+" target (5 Dec 2026) is retired by Part 7: aim high, but never buy points with a riddle.

## The 4 scripts in Part 6, checked against the gate (7 Dec 2026)
| Script | Series | Words | First 5 s on hookscore | Gate | Still needed |
|---|---|---|---|---|---|
| Patch's Price Tag | EU | 173 | 33 WEAK | RED (needs 65+) | cut 5+ words (see length below) |
| The 10-Second Borrow | TOWN | 168 | 41 WEAK | RED | a hospital room interior + Mom, a new TOWN character not designed yet |
| Room 404 Doesn't Exist | TOWN | 169 | 34 WEAK | RED | a school corridor (the school is only a building exterior) |
| Gravity Costs $1 a Minute | EU | 169 | 41 WEAK | RED | rope + broom props |
- All 4 pass these: the first sentence is a plain fact (cold-viewer test OK), slopcheck is clean, there's no CTA, and the series casts stay separate.
- Quick rewrites in ep03's pattern (rule + "until you die" + "mine", about 15 words) only reach **54-60**. Each opener needs real work when it's picked.
  The fix belongs in PROCESS.md, never in the gate.
- These are drafts, not locked work. When the owner picks one, it goes through PROCESS.md (outline -> draft -> review -> pre-flight)
  before the owner sees it.

## Length at Hex's real pace
In ep03, 167 words ended at 58.0 s: **2.88 words/s** (Adam, run through `engine/voice.py`). The gate's maximum is 59.5 s,
so aim for **about 150-168 words**, not 170. Price Tag (173 words) would run about 60 s, which is over.
**From TOWN ep07 / EU v1.05 (owner, 10 Dec 2026): 200-220 words** (ElevenLabs speed slider 1.15 + ~9-word flowing sentences; the short viral hits
speak 3.8 words/s with 14% of the time silent, ours 2.9 with ~25%). The gate needs 3.4+ words/s.

## Facts corrected (Part 2 checked against the code)
- Hex has **14** faces. Part 2's list of faces is right; its count of "12" is not.
- The hallway + bathroom set (`sets.js`, x = -6000) is a house's upstairs hallway. TOWN may use it (`town/README.md` calls it "shared and fine"),
  but it isn't a school. Room 404 needs a new school corridor. New places go on empty land. **Owner, 7 Dec 2026: new sets may be built when the picked script needs them; everything else stays unchanged.**
- Patch's room (x = -5000) and the dev office (x = -7000) are EU only. Part 2 has this right.
- The school and the hospital exist only as building exteriors. The town is LOCKED: never edit it for an episode.
- The TOWN extras (`doyle`, `mayor`, `walkA`, `walkB`, `dog`) are outfits inside ep03's `story.js`, not in `blocky.js`.
  To reuse one, copy its outfit into the new episode.
- Also episode code, not engine code: the puddle portals and the upside-down set, and the day captions (MONDAY... FRIDAY = `dayTag()`).
  All of them live in ep03's `story.js`; copy them from there.
  `H.day()` in `eplib.js` sets up daylight; it is not a caption. `H.tag()` is the counter or label over a head, and `H.hook()` is the frame 0 text (Anton).
- None of Part 4's new assets exist yet: the price tag/HUD meter, hourglass, receipt/note, keyhole vignette, rope/broom, and the `clerk` + `rival` extras.
  Props and characters are LOCKED, so build these only with the owner's OK, as new additions, never by editing locked ones.
- `game/README.md` still says GAME Shorts end with "play it on Roblox". That's a CTA, which breaks CLAUDE.md rule 6, the gate's `cta` check and
  Part 1 here. Ask the owner before the first GAME Short.
- Part 3's hard cut on the final beat (so the video loops) fits the gate: the end card may last 1 s at most, and the gate fails a video with
  more than 1.3 s after the last word. Prefer the hard cut to an end card.
- Part 3 names reference channels. That's research only: never name, recreate or copy them in a video.

---

# BLOCKBURB: Master Viral Research, Retention Playbook & Fresh Scripts (For Claude)

**Purpose:** Drop this single master file into `hq/` and instruct Claude to read it before brainstorming, outlining, or writing any episode. It merges the full repository audit, 2025–2026 viral short-form research, hook & full-watch retention mechanics, saturation/whitespace analysis, modular asset roadmap, a scored slate of original concepts, 4 complete production-ready scripts (55–59 s, ~150–170 words, Style 2), and `hq/script-school/` workflow upgrades.

---

## PART 1: OPERATING INSTRUCTIONS FOR CLAUDE (FUTURE SESSIONS)

When the owner asks for **ideas** or **scripts**, enforce these rules without exception:

1. **Respect Series Boundaries (Hard Lock)**
   * **EU (`eu/`):** Hex narrates in first person (`I / my`, ElevenLabs Adam voice processed via `engine/voice.py`). **Patch** is his goofy best friend on screen. Grandpa, Ava, Sam, the Boss, and the Developer are allowed. **Never** speak `"Earth update one point zero X"` out loud.
   * **TOWN (`town/`):** Hex narrates and stars. **NEVER** use Patch, Ava, Sam, Grandpa, the Boss, the Developer, or Patch's bedroom. Use TOWN-only extras/characters. Inspired by universally known anime/movie/TV tropes—never name, recreate, or copy a specific show, film, or character.
   * **LAB (`lab/`):** Experimental one-off formats (e.g., object POV, countdown survival, glitch-in-reality) that can graduate into a full series if they hit 75%+ stayed-to-watch.
   * **GAME (`game/`):** Interactive/game-logic concepts that double as playable Roblox levels (never put "Roblox" in titles, tags, or channel name).

2. **Enforce the Anti-Flop Gate (`hookcheck.py` + `slopcheck.py`)**
   * **First sentence = PLAIN FACT** a stranger understands in 2 seconds with zero context. **NEVER** start with a question (`?`) or a conditional (`If...`).
   * **Length:** 55–59 seconds (~150–170 words). ONE complete, self-contained story with a full payoff. No "Part 2" cliffhangers.
   * **Zero AI Slop:** Never use *suddenly, here's the twist, the crazy part, little did I know, everything changed, chills down my spine, not just X it's Y, buckle up, game-changer, delve, unleash, stay tuned*.
   * **Zero In-Video CTAs:** Never put "subscribe", "like", "comment below", or "follow" in the voice or on-screen text. Put ONE question in the pinned comment only.

3. **Engine-First Staging (Style 2)**
   * Every shot uses `H.move(...)` (camera never still > 1 s) and `H.mood(...)` (`night`, `mystery`, `fear`, `amber`, `sunset`, `day`).
   * Keep faces and punchline signs out of the caption band (`0.60–0.72` height) and app UI zones (top 8%, right 11% below 0.4, bottom 20%).
   * Pick ONE of the 6 songs (`numbers`, `fallen_down`, `7_weeks_3_days`, `comfort_chain`, `school_rooftop`, or `hey_kids` only in wordless gaps) and cut the music to silence on the twist. Keep every video strictly under `59.5 s` (copyrighted songs get blocked over 1 minute).

---

## PART 2: REPOSITORY & TECHNICAL BASELINE AUDIT

### 1. Locked Cast & Rig Inventory (`engine/web/blocky.js`)
* **Hex (LOCKED, EU + TOWN):** Messy black hair, sharp red eyes, toothy grin, black zip hoodie with grey `"HEX"` graffiti tag, chain necklace, ripped black jeans, black high-tops, cheek plaster. 12 acting faces (`smile, grin, laugh, shock, horror, sad, cry, teary, angry, smug, suspicious, wink, worried, sleep`).
* **Patch (LOCKED, EU only):** Mustard ribbed beanie with red stitched warning badge, short black hair + messy fringe, freckles, burnt-orange bomber, red lanyard + cracked blue phone, charcoal joggers, white sneakers.
* **EU Supporting Cast (LOCKED):** Grandpa (+ opaque Shadow), Ava (long chestnut hair, white headband, pink heart tee), Sam (tight curls), the Boss (neat grey hair + moustache), the Developer (purple hoodie, red headphones).
* **TOWN Extras (Episode-only):** `doyle` (old man), `mayor`, `walkA`, `walkB`, `dog`.

### 2. Locked Environments & Engine Capabilities
* **Town (`showcase.js` + `detail.js`, `x = -4000`):** Main St shop strip (CAFE, PIZZA, BAKERY, BOOKS, TOYS, ARCADE, FLOWERS, MEGAMART), Park & Fountain Plaza, Lake & Dock (7.6 wide), Town Hall with `11:59` Clock Tower, School + Sports Field, Hospital, Gas Station, Fire & Police Stations, North Houses.
* **Indoor Sets (`sets.js`):** Patch's Bedroom (`x = -5000`, EU only), Hallway + Bathroom (`x = -6000`), Developer's Office (`x = -7000`, EU only).
* **Special Capabilities:** `S.physics` (`cannon-es`) for falling/bouncing/crashing; `S.motion` for ambient town life; Stencil portal puddles (proven in `ep03-my-twin-stopped`); `H.tag()` floating head counters; `H.windows()` per-house lighting; `H.hold()` / `H.actor()` / `H.feet()` exact placement.

### 3. Analytics Diagnosis (`hq/ANALYTICS.md` & `hq/MISTAKES.md`)
* **v1.01 Shadow Check:** `60.7%` stayed-to-watch. Darkest lighting (`luma 65`), plain-fact warning hook (`"Never look at your shadow after midnight."`).
* **v1.02 10,000 Words:** `21.7%` stayed-to-watch (flop). Calm two-shot Frame 0 + `"If your grandpa..."` conditional opener. *Crucial insight:* viewers who stayed watched `0:18 / 0:29`.
* **v1.03 It Rained 300 Dads:** `58.9%` stayed-to-watch, **6.5K views in 24 h**. Plain-fact absurd opener (`"Today it rained 300 dads."`), ONE big Frame 0 image. Stayers watched `~77%`.
* **v1.04 You Laughed? You Lost.:** `1.4K` views (flop). Riddle hook (`"You laughed? You lost your powers."`), 5 tiny things in Frame 0, unresolved Part 2 cliffhanger, two competing stories.
* **Core Takeaway:** Your storytelling holds ~77% of viewers who get past second 2. Every failure was a **0–2 second clarity/visual leak** or an **unresolved cliffhanger**.

---

## PART 3: 2025–2026 VIRAL RESEARCH & FULL-WATCH RETENTION SYSTEM

### 1. The 0–2 Second Scroll-Stopper (3 Channels Simultaneously)
* **Visual (Frame 0):** ONE big, unmistakable weird thing already happening + a strong expressive face (Hex or Patch). No establishing shots, no slow pans, no 5 small things competing for attention.
* **Text (`H.hook`):** 3–6 words, giant bold Anton, high contrast, below the top 8% UI bar. Must complement—not repeat verbatim—the spoken line.
* **Audio:** Voice starts at Frame 0 (`< 0.15 s`) + a hard SFX hit in the first `0.5 s` (boom, crash, crunch, glass ting, power-down).
* **Cold-Viewer Test:** *"If a stranger with zero context pauses at 2.0 seconds, do they know the exact weird rule?"* If not, rewrite—even if `hookscore.py` gives it 96.

### 2. The 55-Second Full-Watch Retention Formula
Top viral blocky storytellers (`rearend_stories`, `stickman.deadzone`, `craftee_films`, `VoidCast`, `BlueStarLazer`) hold viewers to 100% using this exact beat structure:
1. **0–4 s (Rule + Personal Stakes):** State the world rule as a plain fact, then immediately hit the personal anomaly (*"...and mine..."*).
2. **4–20 s (3–4 Funny/Vivid Proofs):** Show how the rule plays out on regular townspeople. Use **exact numbers** (*47 times, 3 inches, 11:59, $12*). This is where viewers decide the world is fun and commit.
3. **20–36 s (The Countdown / Progress Bar):** Introduce a ticking limit—a day-by-day countdown (*Monday... Tuesday... Friday*) or a shrinking number (*3 left... 2 left... 1 left*). Humans hate leaving a countdown unfinished.
4. **20–40 s (Disguised Clues):** Plant 3 visual/verbal details that look like throwaway jokes or weird quirks.
5. **40–52 s (The Flip & Callback):** Music cuts to dead silence. List the 3 clues back rapidly and flip their meaning upside down (emotional sacrifice, ironic loophole, or chilling realization).
6. **52–59 s (Echo Ending):** The final sentence mirrors the first sentence. Hard cut on the final beat so the ending loops seamlessly into Frame 0 (replays count as views and spike Shorts distribution).

### 3. Visual & Engagement Multipliers
* **Every Noun Gets a Picture:** If the narrator says "goldfish", "receipt", or "404", show an insert of it. Readable in-world inserts (notes, tags, screens, clocks) should appear in ~1 of every 4 shots.
* **The "Sends" Lever (DM Shares):** On Instagram Reels and YouTube Shorts, **sends-per-reach** is weighted 3–5× higher than likes for non-follower discovery. Before writing, ask: *"Who forwards this to whom, and why?"* (Relatable friendship, family sacrifice, or a sharp moral dilemma).

---

## PART 4: SATURATION vs. WHITESPACE & MODULAR EXPANSIONS

### 1. Saturation vs. Whitespace Map
| Saturated (Avoid) | High-Potential Whitespace (Build Next) |
| :--- | :--- |
| Generic "everyone gets a superpower at 13" with cliffhangers | **Visible Body/Object Rules** with absurd everyday comedy + a warm/dark flip |
| Vague riddles ("You laughed? You lost.") | **System-Glitch Realities** (reality behaving like broken software/game UI without saying "update") |
| Static daylight wide shots | **High-Contrast Night/Mood Lighting** + readable in-world inserts (receipts, notes, meters, tags) |
| Predictable meme punchlines (dad + milk) | **Rewatchable Clue-Flips** where Frame 0 means something totally different on watch #2 |
| Generic faceless explainers | **Sharp Character Friction:** Cynical/deadpan Hex reacting to chaotic/earnest Patch (EU) |

### 2. Sharpening Character Chemistry
* **EU Dynamic (Hex + Patch):** Hex is the dry, observant narrator who spots the flaw in reality; Patch is the chaotic, big-hearted best friend who accidentally breaks the rule or takes it literally. This gives every EU episode built-in comedy + heart.
* **TOWN Dynamic (Hex Solo + Ensemble):** Hex is the sharp, slightly rebellious outsider who notices when the town's rule stops making sense.

### 3. High-Leverage Lightweight Asset Additions
Build these once and reuse across 10+ episodes:
* **Modular Props (`props.js`):** Floating price tag / HUD meter, glowing hourglass, paper receipt/note template, keyhole vignette overlay, rope/broom.
* **2 Reusable TOWN Extras (`blocky.js`):** A grumpy clerk/shopkeeper (`clerk`) and a chaotic classmate/rival (`rival`) so TOWN has instant conflict without ever touching EU's cast.

---

## PART 5: SCORED SLATE OF ORIGINAL VIRAL CONCEPTS

| # | Series | Title / Concept | Frame 0 Novelty | Hook Strength | Retention & Rewatch | Asset Feasibility | Total |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **1** | **EU** | **Patch's Price Tag** (Everyone has a floating price tag; Patch is `$0.01` -> it's what you charge a friend) | 9/10 | 9.5/10 | 9.5/10 | 10/10 (0 new assets) | **9.5** |
| **2** | **TOWN** | **The 10-Second Borrow** (Snap to borrow 10s from tomorrow; Hex owes 400 hours -> gave them to Mom) | 9.5/10 | 9.5/10 | 9.5/10 | 9/10 (watch UI + rain) | **9.4** |
| **3** | **TOWN** | **Room 404 Doesn't Exist** (Hallway ends at 403; 3 rules for Door 404 -> future/missing Hex warns him) | 9/10 | 9/10 | 9.5/10 | 9/10 (door sign + keyhole) | **9.1** |
| **4** | **EU** | **Gravity Costs $1 a Minute** (Stop paying, you float; Patch has 12¢ -> lassos rich people to make it free) | 9.5/10 | 9/10 | 8.5/10 | 8.5/10 (rope + broom) | **8.9** |
| **5** | **LAB** | **The Vending Machine That Takes Memories** (Object POV: a town vending machine watches kids trade memories for snacks) | 8.5/10 | 8.5/10 | 8.5/10 | 9.5/10 (existing prop) | **8.8** |
| **6** | **GAME** | **Don't Step on the Cracks After 9 PM** (Every sidewalk crack opens into the under-world; co-op escape level) | 9/10 | 8.5/10 | 8.5/10 | 8/10 (crack decals) | **8.5** |

---

## PART 6: 4 COMPLETE, PRODUCTION-READY FRESH SCRIPTS (55–59 s)

All 4 scripts are 100% original, `slopcheck.py`-clean, plain-fact openers, ~158–164 words, and engineered for Style 2 visuals.

### SCRIPT 1 (EU): "Patch's Price Tag"
* **Series:** EU (Hex narrates, Patch is his goofy best friend, Ava & Sam appear)
* **Angle / Gap:** Every "price tag over your head" story is about rich vs. poor. This one flips it into a comedic friendship story with a tearjerker ending.
* **Music:** `numbers` (0–40 s, warm everyday comedy) -> **silence** (40–44 s, twist) -> `comfort_chain` or `numbers` soft return (44–58 s).
* **Word Count:** 162 words (~56 s at 1.15× Adam)
* **Hook Text (Frame 0):** `HE COSTS ONE PENNY`
* **Pinned Comment:** `What would your price tag say? 👇`

#### Voice Script (Hex)
```
In my town, everyone has a price tag floating over their head. My best friend Patch costs one cent.
The tag shows what you're worth to the world.
Sam's says four hundred thousand dollars. He runs fast.
Ava's says two million. She's basically a genius.
Even the Boss has a fifty-dollar tag, and he's proud of it.
Patch walked into school with a penny floating over his beanie.
Monday, kids tried to buy him with lunch change.
Tuesday, a vending machine rejected him.
Wednesday, he tried to raise his price by saving a stray cat. His tag dropped to zero.
Thursday, I caught him at the fountain, trying to scrub the number off in the water.
Friday, I checked the fine print on the town notice board.
The tag doesn't show what you're worth to the world.
It shows what you'd charge to help a friend.
The lunch money. The stray cat. Every time I needed him.
Patch never charged me a dime.
Everyone has a price tag. My best friend is priceless.
```

#### Key Visuals & Staging Notes
* **Frame 0 (0–2 s):** MCU on Patch outside PIZZA looking confused, a glowing neon `$0.01` tag over his mustard beanie; Hex beside him staring at it. Sound hit: cash-register *CHA-CHING* + coin drop at `0.2 s`.
* **Proofs (4–20 s):** Sam zooming past with `$400,000`; Ava at BOOKS with `$2,000,000`; Boss smug with `$50.00`.
* **Countdown (20–38 s):** `MONDAY`–`FRIDAY` tags (`eplib` dayTag). Thursday at Fountain Plaza (`H.mood("night")`), Patch `teary` splashing water at his own tag.
* **Payoff (40–58 s):** Music stops on the notice board insert: `PRICE TAGS = WHAT YOU CHARGE A FRIEND`. Quick flashbacks of Patch giving his lunch, helping Hex, smiling. Dawn light (`H.mood("sunset")`), Patch's tag fades out as he hands Hex a pizza slice.
* **New Assets Needed:** None—uses existing `H.tag()` counters, locked town, and notice board.

---

### SCRIPT 2 (TOWN): "The 10-Second Borrow"
* **Series:** TOWN (Hex narrates & stars + TOWN-only extras: Mom [voice/new look], Mr. Doyle, Baker)
* **Group:** `[original]`
* **Angle / Gap:** Time-manipulation stories usually focus on stopping time to cheat on tests. This one has a strict 10-second debt rule with a terrifying countdown and a tearjerker twist.
* **Music:** `fallen_down` (bars 0–15 quiet under setup, swells on countdown, stops dead at 41 s, returns on bar 26 for the reveal).
* **Word Count:** 164 words (~57 s)
* **Hook Text (Frame 0):** `I OWE 400 HOURS`
* **Pinned Comment:** `Who would you borrow 10 seconds to see again? 👇`

#### Voice Script (Hex)
```
In my town, you can borrow ten seconds from tomorrow. I owe four hundred hours.
Every time you snap your fingers, you get ten extra seconds today.
The baker uses it to catch falling pies.
Mr. Doyle uses it to beat red lights.
Most people owe ten minutes, max.
At midnight, the town collects whatever you borrowed, all at once. You just freeze until it's paid.
Last month, my debt hit one hour.
Two weeks ago, ten hours.
Last night, my watch flashed red: four hundred hours due at midnight.
Everyone thought I was cheating on exams.
I wasn't.
Every night at eleven fifty, my mom's hospital monitor starts to drop.
The doctors said she only had until midnight.
So every night, ten seconds at a time, I borrowed tomorrow... and gave it to her.
The red watch. The tired eyes. Four hundred hours of snapping my fingers in the dark.
It's eleven fifty-nine now.
I'm about to freeze for sixteen days.
And I'd borrow every second again.
```

#### Key Visuals & Staging Notes
* **Frame 0 (0–2 s):** Dark night MCU on Hex (`H.mood("night")`), snapping his fingers; a glowing red wristwatch/HUD flashes `400:00:00 OWED` while raindrops freeze mid-air behind him. Sound hit: finger snap + deep time-stop bass drop at `0.2 s`.
* **Proofs (4–18 s):** Baker catching a pie mid-air; Mr. Doyle crossing Main St while a car freezes at the traffic light.
* **Countdown (18–36 s):** Watch inserts climbing: `1:00:00` -> `10:00:00` -> `400:00:00`. Hex walking through town, `worried`.
* **Payoff (38–58 s):** Music cuts to silence. Hospital room set with monitor reading `11:50`. Hex snapping his fingers beside the bed, `cry` face. Cut to Town Hall clock at `11:59`. Hex freezes mid-smile in golden dawn light.
* **New Assets Needed:** Glowing red watch insert (`canvasTex`), frozen rain particles.

---

### SCRIPT 3 (TOWN): "Room 404 Doesn't Exist"
* **Series:** TOWN (Hex narrates & stars + TOWN-only extras: Teacher, Classmates)
* **Group:** `[movie-tv]` (liminal/school mystery trope—never named)
* **Angle / Gap:** School-horror shorts usually end with a cheap monster jumpscare. This one uses a strict 3-rule survival loop where the "monster" is actually a warning.
* **Music:** `7_weeks_3_days` (quiet intro 0–22 s, full beat on countdown 22–40 s, **silence** on 40–46 s, full return on 46–58 s).
* **Word Count:** 160 words (~55 s)
* **Hook Text (Frame 0):** `NEVER OPEN DOOR 404`
* **Pinned Comment:** `Would you have opened the door? 👇`

#### Voice Script (Hex)
```
In my town, the school hallway ends at room four zero three. Today I found door four zero four.
The principal painted over the number ten years ago.
Rule one: if you see the door, keep walking.
Rule two: never answer if someone knocks from inside.
Rule three: never look through the keyhole.
Every kid knows the rules. Nobody knows why.
Monday, the door appeared next to my locker. I walked past.
Tuesday, three slow knocks came from inside. I ran.
Wednesday, a note slid under the crack: "IT'S ME. OPEN UP."
Thursday, the knocking stopped. Just crying.
Friday, I broke rule three. I looked through the keyhole.
Inside wasn't a monster.
It was a classroom full of kids who went missing ten years ago.
Still sitting at their desks. Still waiting for the bell.
And sitting in the front row, staring straight back through the keyhole... was me.
Holding a sign that said: "DON'T COME IN."
The hallway ends at room four zero three.
Now I know why.
```

#### Key Visuals & Staging Notes
* **Frame 0 (0–2 s):** Dimly lit hallway (`sets.js` hallway, `H.mood("fear")`). Hex's hand hovers over a dark wooden door with peeling paint revealing `404`. Sound hit: 3 heavy wooden knocks + low sub boom at `0.3 s`.
* **Rules (4–18 s):** Fast inserts of a scratched locker note listing `1. WALK PAST`, `2. DON'T ANSWER`, `3. DON'T LOOK`.
* **Countdown (18–36 s):** `MONDAY`–`FRIDAY` tags. Wednesday: close-up of note `IT'S ME. OPEN UP.` sliding under the door.
* **Payoff (38–58 s):** Keyhole vignette overlay (`uiPanel`). Inside: eerie blue-lit room, silent figures at desks. Camera pushes in—another Hex stares back through the keyhole holding a notebook: `DON'T COME IN.` Hard cut back to the empty hallway wall where `404` is gone.
* **New Assets Needed:** `404` door sign texture, keyhole vignette overlay, 2 paper note inserts.

---

### SCRIPT 4 (EU): "Gravity Costs $1 a Minute"
* **Series:** EU (Hex narrates, Patch is his goofy best friend, Boss & Townspeople)
* **Angle / Gap:** Pure high-velocity absurd comedy (in the lane of your 6.5K hit *It Rained 300 Dads Today*), but with a sharper, original twist instead of an old meme.
* **Music:** `numbers` (0–42 s, bouncy comedy) -> **silence** (42–46 s, twist) -> `comfort_chain` (46–58 s).
* **Word Count:** 158 words (~55 s)
* **Hook Text (Frame 0):** `GRAVITY COSTS $1 NOW`
* **Pinned Comment:** `How long could you afford to stay on the ground? 👇`

#### Voice Script (Hex)
```
In my town, gravity now costs one dollar a minute. Patch only had twelve cents.
You stop paying, you start floating.
By nine AM, the Boss was walking around with bricks tied to his shoes.
Ava bought a heavy backpack full of rocks from the bakery.
Sam tried to hold onto a lamppost, lost his grip, and drifted over the clock tower.
Patch checked his pockets. Twelve cents and a lint ball.
At ten AM, his sneakers lifted off the sidewalk.
At noon, he was stuck against the traffic light, eating a slice of pizza upside down.
By three PM, half the town was broke and floating like balloons.
Everyone screamed at the sky, begging for gravity back.
Except Patch.
He tied a rope to his waist, grabbed a broom, and started charging rich people five bucks to pull them down.
By sunset, he had four hundred dollars in his pocket.
He bought gravity for the whole street.
Gravity costs a dollar a minute.
Patch just made it free.
```

#### Key Visuals & Staging Notes
* **Frame 0 (0–2 s):** Low-angle Main St (`H.mood("day")`). Patch floats 6 feet off the sidewalk upside-down, holding a `12¢` coin, `shock` face, while people drift up in the background. Sound hit: cartoon *BOING* + coin clink at `0.2 s`.
* **Proofs (4–18 s):** Boss stomping in cinderblock shoes; Sam drifting past the `11:59` clock tower waving frantically.
* **Escalation (18–38 s):** Time chips: `10:00 AM` (sneakers lift), `12:00 PM` (Patch eating pizza upside down on the traffic light), `3:00 PM` (wide shot of townspeople floating over Main St—allow `hovering` in `allow.txt`).
* **Payoff (40–58 s):** Music drops for a beat as Patch grins (`smug`), lassoing the Boss down with a rope and collecting bills. Sunset wide (`H.mood("sunset")`): everyone drops safely back onto the sidewalk, cheering. Patch stands on the ground with a smug grin.
* **New Assets Needed:** Floating `$1/MIN` meter UI, rope prop, broom prop, `allow.txt` entries for floating characters.

---

## PART 7: UPGRADING `hq/script-school/` & CLAUDE'S PRE-FLIGHT CHECKLIST

### 3 Structural Upgrades to `hq/script-school/`
1. **Replace Blind `hookscore.py` Reliance with the Cold-Viewer Gate:** `hookscore.py` gave your flop `v1.04` a 96 because it rewards `?` and vague curiosity words. Always run the **2-second Cold-Viewer Test** first; treat `hookscore.py` only as a sanity check.
2. **Build a Structured Outlier Bank (`hq/script-school/outliers.md`):** Log 20–30 winning blocky Shorts formatted strictly as `[HOOK] / [PROOFS] / [COUNTDOWN] / [CLUES] / [FLIP] / [ECHO]` so Claude learns pacing, not raw transcripts.
3. **Add a Character Voice Sheet:** Keep Hex's tone dry, punchy, and fast (sentences 4–10 words), and Patch's actions earnest, goofy, and literal.

### Pre-Flight Checklist for Claude (Run Before Handing Over ANY Script)
* [ ] First sentence is a **plain fact** (no `?`, no `If...`), done by ~2 s.
* [ ] Frame 0 = **ONE** big visual idea + strong face + 3–6 word hook text + SFX hit `< 0.5 s`.
* [ ] Word count is **150–170 words** (55–59 s, strictly under `59.5 s`).
* [ ] Includes **exact numbers**, **3+ proofs**, a **countdown/escalation**, and **3 planted clues** paid off at the end.
* [ ] **EU vs TOWN** cast separation respected 100%.
* [ ] Passed `slopcheck.py` (0 banned phrases) and zero in-video CTAs.
* [ ] Music track chosen from the 6 approved songs, with a silence cut on the twist.