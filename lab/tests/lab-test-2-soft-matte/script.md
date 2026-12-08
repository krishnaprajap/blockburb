# LAB-TEST 2: Soft Matte 3D, "Grandma Can't Die Yet" (DRAFT, NOT APPROVED)
Style: **Soft Matte 3D** (`lab/styles/matte.js`, concept still `lab/styles/stills/matte.jpg`): soft family-film 3D, one motivated light + rim. Niche: family storytime / wholesome-emotional.
**Status (8 Dec 2026): script draft for the owner. Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
Replaces the first draft ("I Ate Her Dead Husband's Dinner", hook 70; in git history), rewritten for the owner's 95+ rule (hook, quality, uniqueness).
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** Grandma Can't Die Yet
**Scores:** hook **95** (hookscore, first 17 words) · quality **96** · uniqueness **95** (breakdowns below).
**Length:** 163 spoken words = about 57 s at 2.88 words/s (gate max 59.5 s).
**Narrator:** Lily, about 16. Her name is only seen, on the list (DANCE AT LILY'S WEDDING). Cast: Lily, Grandma (81, cardigan, pearls), Mr. Ortiz (97), the mail lady (104). All new LAB characters, no EU/TOWN cast.
**Voice = the Soft Matte identity** (owner, 8 Dec 2026: each style's voice is used in every video of that style): **"Lily"**, the owner's own **Voice Design** voice, on **Eleven v4**
(free plan: costs only the preview credits). Prompt + preview text in `## ElevenLabs Voice Design` below. Why her: family storytime is told by the kid who notices what the grown-ups do for love,
its audience skews young and female ("Daddy's girl for 3 seconds" = 3.7M), she sounds nothing like White World's Noah, and she is designed as 18 (ElevenLabs bars child-like voices from its library,
so a kid voice could be refused or pulled, and this identity has to last). voice.py keeps her natural pitch (`--pitch 0`) and only speeds her up to fit 55-59 s.
**Hook (first 5 s):** "You never die before your bucket list's done. Grandma has 3 left. For 9 years. But why?" = 95. First sentence = the rule as a plain fact, 8 words, no "If". The one question in the script comes after the premise, never first.
**Cold-viewer test (2 s):** "Here you can't die until your bucket list is finished, and it's about her grandma" (voice + frame 0: an 81-year-old in a cardigan in free fall, clutching her BUCKET LIST, hook text GRANDMA CAN'T DIE YET).
**Question only the end answers:** why has Grandma been stuck on 3 items for 9 years?
**Plants (look like jokes or details):** she never lets Mr. Ortiz win at chess; she lives 10 minutes from the beach and takes the long way; the skydiving voucher on the fridge says "for 2"; the sticky note is "a typo"; the countdown starts the day Lily turns 16.
**Twist:** Grandma wasn't scared. She waited 9 years for Lily to be old enough to do the ocean and the jump *with* her, and she hid item 3 because it's her loophole: "dance at Lily's wedding" (the same trick she plays on Mr. Ortiz). So Lily makes the loophole permanent: she's never getting married.
**Last line echoes the first:** "You never die before your bucket list's done." -> "...So I'm never getting married." Hard cut; it loops to frame 0 (Grandma in free fall).
**Angle (the gap):** bucket-list stories run on "finish it before you die". This one flips it into a rule where the unfinished list keeps you alive, so a grandma's stalling is a love story, and the payoff is a joke everyone gets (a teenager swearing off marriage to keep her grandma alive).
**Sends:** to a grandma or grandpa ("I'm never getting married then"), to a sister or cousin, to anyone who did a bucket-list thing with a grandparent.

## Voice script
You never die before your bucket list's done. Grandma has 3 left. For 9 years. But why?
Mr. Ortiz, 97, has one item: beat Grandma at chess. She never lets him.
The mail lady wants to pet every dog in town. Puppies keep happening. She's 104.
My uncle's list said "nap." We miss him.
Grandma's last 3: the ocean, skydiving, and one under a sticky note.
She lives 10 minutes from the beach. Takes the long way.
Her skydiving voucher's a fridge magnet. For 2.
The sticky note's "a typo," she says.
Monday, I turned 16. She drove me to the ocean. 2 left.
Tuesday, we jumped. She screamed for 9,000 feet. 1 left.
Wednesday, a 4-minute hug. Like goodbye.
Thursday, I peeled off the sticky note.
Item 3: dance at my wedding.
The chess. The long way. The voucher for 2.
She wasn't scared. She was waiting for me.
You never die before your bucket list's done. So I'm never getting married.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design). She is the voice of EVERY Soft Matte video.
Prompt:
A young woman about 18 with a bright, youthful American voice that still sounds a little like a teenager. Warm, cheeky and quick, like she is telling you a funny secret about her family. Deadpan on the jokes, with a smile in her voice, then soft and honest when it gets emotional. Natural and real, close to the mic, not cartoonish, not breathy, not ASMR. Perfect studio audio quality.

Preview text:
You never die before your bucket list's done. Grandma has three left. For nine years. But why? My uncle's list said nap. We miss him. Wednesday, a four-minute hug. Like goodbye. She wasn't scared. She was waiting for me. So I'm never getting married.

She is the style's voice for good, so take your time: pick the preview that sounds youngest and most natural AND can be both funny and tender (Regenerate as often as needed), and save it as "Lily".

## ElevenLabs paste (Lily = the Voice Design voice, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
The first line must be quick: all of "You never die ... But why?" inside 5 seconds.
```
[quick] You never die before your bucket list's done. Grandma has 3 left. For 9 years. But why?
[deadpan] Mr. Ortiz, 97, has one item: beat Grandma at chess. She never lets him.
The mail lady wants to pet every dog in town. Puppies keep happening. She's 104.
My uncle's list said "nap." [beat] We miss him.
Grandma's last 3: the ocean, skydiving, and one under a sticky note.
She lives 10 minutes from the beach. [dry] Takes the long way.
Her skydiving voucher's a fridge magnet. For 2.
The sticky note's "a typo," she says.
[excited] Monday, I turned 16. She drove me to the ocean. 2 left.
[laughing] Tuesday, we jumped. She screamed for 9,000 feet. [nervous] 1 left.
[worried] Wednesday, a 4-minute hug. Like goodbye.
[quietly] Thursday, I peeled off the sticky note.
[softly] Item 3: dance at my wedding.
The chess. The long way. The voucher for 2.
[holding back tears] She wasn't scared. She was waiting for me.
[small smile, determined] You never die before your bucket list's done. So I'm never getting married.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-5 s: frame 0 = Grandma (81, cardigan, pearls flying, glasses) in free fall over soft clouds, screaming-laughing, clutching a paper list: BUCKET LIST, a tick by THE OCEAN, SKYDIVE, and a yellow sticky note over item 3. Sun key + rim, camera drifting with her. Hook text GRANDMA / CAN'T *DIE* YET. Sound hit at 0: wind roar + her scream.
- [PROOFS] 5-17 s: Mr. Ortiz on his porch over a chessboard, Grandma sliding her queen in for the win (again). The mail lady buried in puppies, her own list in her pocket. The uncle: his list on a fridge, "1. NAP", with a tick, next to a framed photo (played light: Lily shrugs).
- [CLUES] 17-29 s: insert of Grandma's list (2 ticks missing, the sticky note). Her car passing the beach turn-off, then the long way round (map insert). Fridge magnet voucher: SKYDIVE FOR 2. Grandma waving off the sticky note ("a typo").
- [COUNTDOWN] 29-42 s: big day tags. MONDAY a 16 cake, then the two of them at the ocean at sunset (tick). TUESDAY the jump (frame 0's shot, now with Lily beside her; tick). WEDNESDAY the kitchen, a long hug, Lily's worried face over Grandma's shoulder. THURSDAY night, Lily's finger peeling the sticky note.
- [FLIP] 42-52 s: music cuts. Insert: 3. DANCE AT LILY'S WEDDING. Quick list-back: the chessboard, the long-way map, the FOR 2 magnet. Grandma in the doorway, one eyebrow up: she knew. Lily, teary, then a grin.
- [ECHO] 52-57 s: Lily straight to camera, dead serious; behind her Grandma laughs. Last line, hard cut.

## Music
`comfort_chain` (A major, soft warm lo-fi: family, comfort, "everything is fine" before it isn't). It starts on a downbeat (bar 8, the main groove, so no quiet lead-in) under the hook,
proofs and clues, sits low under the countdown, cuts to silence on "Thursday, I peeled off the sticky note", and comes back on a downbeat under the echo line, so the loop to frame 0 has no gap.

## Build (8 Dec 2026)
- Voice: Lily (ElevenLabs Voice Design), 57.5 s after `voice.py` (LAB fit: pauses tightened, x1.04, no whole-take stretch). 1740 frames (58.0 s).
- Music in `audio_v001.py`: comfort_chain bar 8 (the main groove) from frame 0, a little lower under the countdown (Monday-Wednesday),
  silent from "Thursday" (43.8 s), soft piano only in that gap (F#m on item 3, a falling line on the list-back, D -> E), and the track's A
  comes back on its bar-40 downbeat with the echo line (53.37 s). SFX: whoosh + ding at frame 0, sky wind, chess clacks, puppy yips + paws,
  paper, toy car, magnet, day-label ticks, waves, pen ticks, the Tuesday wind, the sticky-note peel.

## Intended contacts (allow.txt)
- The porch chess game: Mr. Ortiz and Grandma sit on their chairs (f167-327, and the list-back "The chess." f1434-1458).
- Wednesday's 4-minute hug: Grandma and Lily's arms around each other (f1223-1313).

## Scores (PROCESS.md rubric, honest)
- **Hook 95**: hookscore on the first 17 words (the whole 5 s if read quickly). The first 15 words alone score about 85, so the first line has to be fast.
- **Quality 96**: cold open 19/20 (rule as a plain fact + frame 0 shows it; 10 syllables is tight for 2.2 s) · proofs 15/15 (97 chess, 104 puppies, "nap", each funnier) ·
  clues 15/15 (chess, long way, voucher for 2, "typo", all listed back or paid off) · twist 18/20 (reframes the stall, fair on rewatch; some guess item 3 once "for 2" lands) ·
  ending 10/10 (echo + hard cut, loops) · tight 9/10 (163 words, slop clean) · feeling + sends 10/10 (laugh + aww + "send to grandma").
- **Uniqueness 95**: premise 38/40 · twist 28/30 · details 19/20 · ours 10/10. Fresh search (8 Dec 2026), the 3 closest:
  1. "Gong Gong's Bucket List" (2025 short): a girl helps her ailing grandpa finish his list. Ours: finishing it is the danger; the unfinished list keeps you alive.
  2. News of grandmas skydiving for their bucket list, one with her granddaughter. Ours: a rule-story where the jump is a step toward death, and the stall is love.
  3. The bucket-list trope (finish before you die). Ours inverts it, and the twist is a loophole (the same trick as the chess), not a death.
  Not a stock twist (no dead-all-along, dream, twin or loop); not a repeat of our posted episodes (v1.01 is also a grandparent's love, but a different rule and payoff).

## Pre-flight (PROCESS.md)
- [x] First sentence = plain fact (no `?`, no "If"), 8 words, passes the cold-viewer test.
- [x] Frame 0 = one big idea (an 81-year-old in free fall holding her bucket list) + a strong face + 4 words of hook text that complement the voice + a sound hit.
- [x] 163 spoken words, about 57 s.
- [x] Exact numbers (3, 9, 97, 104, 10, 16, 9,000, 4), 3 proofs, a Monday-to-Thursday countdown (3 left, 2, 1), plants listed back, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, hook 95, quality 96, uniqueness 95.
- [x] Sends: grandparents, sisters/cousins, anyone with a bucket-list grandparent.

## Weak spots (honest)
- The hook needs all 17 words inside 5 s. Read slowly, only about 15 fit, which scores about 85. The paste marks the first line [quick]; voice.py's speed-up helps; if it's still slow, re-record only the first line.
- "My uncle's list said 'nap.' We miss him." is a dark joke for a family style. It's the biggest laugh and it sets up the fear. If you want it softer: "My uncle's list said 'nap.' He's taking a long one."
- Sharp viewers may guess item 3 is about Lily once "for 2" lands. The joke in the last line still pays off.
- New sets to build on my side: the sky, the beach, Mr. Ortiz's porch, a street full of puppies, Grandma's kitchen + fridge, her car. No new rule or engine change.
