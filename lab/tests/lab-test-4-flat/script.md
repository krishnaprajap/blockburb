# LAB-TEST 4: Flat 2D Vector, "30 Nights Awake" (DRAFT, NOT APPROVED)
Style: **Flat 2D Vector** (`lab/styles/flat.js`, concept still `lab/styles/stills/flat.jpg`): muted flat shapes, cel shading, one motivated light (a phone, a night-light, a monitor), subtle grain; night palette vs lit palette. Niche: what-if / body / survival experiments.
**Status (9 Dec 2026): the owner sent the voice; built (story.js, audio_v001.py, episode.json), render gate run here. Not judged. Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** 30 Nights Awake
**Scores:** hook **95** (hookscore, first 18 words) · quality **96** · uniqueness **95** (breakdowns below).
**Length:** 167 spoken words = about 58 s at 2.88 words/s (gate max 59.5 s); Milo is designed fast, so expect ~52-55 s raw, then voicefit.
**Narrator:** a boy, about 16, never named. Cast: the narrator, Benji (his baby brother, ~6 months), Mom, Dad, Mrs. Patel (bus-stop nap seller), Coach + the goalie, the cousin + his cat. All new LAB characters, no EU/TOWN cast.
**Voice = the Flat 2D identity: "Roger - Laid-Back, Casual, Resonant"** (the owner's pick, 9 Dec 2026: the ElevenLabs premade voice, Eleven v4, stability 40, similarity 75; take = `roger_source.mp3`, 66.4 s raw -> voicefit x1.04 -> 57.5 s). The owner used Roger instead of the Milo design below; Milo stays as a spare.
(Planned before the take:) **"Milo"**, a new **Voice Design** voice, on **Eleven v4**
(free plan: costs only the preview credits). Prompt + preview text in `## ElevenLabs Voice Design` below. Why him: what-if / survival experiment Shorts are told by a fast, dry, slightly nerdy young guy reporting his own experiment day by day.
He has to sound nothing like Noah (soft, warm, a bit sad), Lily (bright cheeky girl) or June (low husky girl): Milo is quick, crisp, a little tired-sounding, deadpan. Designed as 19. voice.py keeps his natural pitch (`--pitch 0`) and fits him with voicefit.py (max x1.08).
**Hook (first 5 s):** "You can give your sleep away. Nobody lasts 31 nights before dying. I never stop. Night 30. Why?" = 95 (18 words). First sentence = the rule as a plain fact, 6 words, no "If". The one question comes after the premise, never first.
**Cold-viewer test (2 s):** "In this world you can give your sleep to someone, and this guy keeps giving his away" (voice + frame 0: a boy wide awake in bed at 3:00, huge eyes, dark bags, phone light on his face, a wall calendar with 29 red X's and NIGHT 30 circled; hook text 30 NIGHTS. *ZERO* SLEEP.).
**Question only the end answers:** who is he giving his sleep to, and does he make it past night 30?
**Plants (look like jokes or details):** "Every night at 3, I get water. Takes an hour." (an hour for a glass of water); the baby monitor silent for 30 nights, "Mom calls Benji a miracle"; Benji always grabs his finger, "he likes me best"; the mechanism is planted as a joke ("3 dollars a handshake").
**Twist (two beats):** 1) the flip: since Benji was born Mom hadn't slept and Dad fell asleep at a green light, so every night at 3 he held Benji's hand through the crib and gave him his sleep. The water = the hour at the crib; the silent monitor = Benji sleeping on his brother's sleep; the miracle was him. 2) the last beat: night 30, his eyes close for good, and Benji grabs his finger and holds on. Babies sleep 16 hours: he gave 8 back (the finger grab was never "he likes me best").
**Last line echoes the first:** "You can give your sleep away." -> "...Benji gave it back." Hard cut; it loops to frame 0 (night 30, wide awake).
**Angle (the gap):** "I didn't sleep for 30 days" Shorts are science explainers with no story (what happens to your body, day by day). This keeps that exact day-count format (the niche's proven hook) but makes it a world rule with funny proofs, a mystery (why?), and a sibling sacrifice that a baby pays back.
**Sends:** to new parents ("this is us"), to an older brother or sister, to anyone with a baby sibling who wrecked the family's sleep.

## Voice script
You can give your sleep away. Nobody lasts 31 nights before dying. I never stop. Night 30. Why?
Mrs. Patel sells naps at the bus stop. $3 a handshake.
Coach gives our goalie 2 hours. We still lose 9-0.
My cousin gave his cat 10 hours. It hasn't moved since March.
At 3 every night, I get water. Takes an hour.
The baby monitor's been silent 30 nights. Mom calls Benji a miracle.
Benji grabs my finger. Mom says he likes me best.
Night 27, cereal in the fridge.
Night 28, I said good morning to a lamp.
Night 29, 2 left shoes.
Mom hadn't slept since Benji was born. Dad fell asleep at a green light.
So at 3, I held Benji's hand through the crib.
The water. The silent monitor. The miracle was me.
Night 30, my eyes closed. Benji grabbed my finger and held on.
Babies sleep 16 hours. He gave me 8.
You can give your sleep away. Benji gave it back.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design). He is the voice of EVERY Flat 2D video.
Prompt:
A young man about 19 with a crisp, clear American voice, fast-talking and dry, like a guy reporting his own weird experiment on video at 3 a.m. Quick, punchy and deadpan on the jokes, a little tired and raspy at the edges, then quiet and sincere on the emotional lines. Natural and real, not a radio announcer, not hyped, not breathy. Perfect studio audio quality.

Preview text:
You can give your sleep away. Nobody lasts thirty-one nights before dying. Night twenty-eight, I said good morning to a lamp. My cousin gave his cat ten hours. It hasn't moved since March. Babies sleep sixteen hours. He gave me eight.

Pick the preview that is fast, dry and natural (Regenerate as often as needed) and save it as "Milo". He must sound clearly different from Noah, Lily and June. If every preview comes out slow, add "very fast-talking" to the prompt.

## ElevenLabs paste (Milo = the Voice Design voice, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
The first line must be quick: all of "You can give ... Why?" inside 5 seconds.
```
[fast] You can give your sleep away. Nobody lasts 31 nights before dying. I never stop. Night 30. Why?
[deadpan] Mrs. Patel sells naps at the bus stop. 3 dollars a handshake.
Coach gives our goalie 2 hours. [dry] We still lose 9-0.
My cousin gave his cat 10 hours. It hasn't moved since March.
At 3 every night, I get water. [casual] Takes an hour.
The baby monitor's been silent 30 nights. Mom calls Benji a miracle.
Benji grabs my finger. [shrugs] Mom says he likes me best.
[tired] Night 27, cereal in the fridge.
Night 28, I said good morning to a lamp.
Night 29, 2 left shoes.
[quietly] Mom hadn't slept since Benji was born. Dad fell asleep at a green light.
So at 3, I held Benji's hand through the crib.
[slowly] The water. The silent monitor. The miracle was me.
[fading] Night 30, my eyes closed. [beat] Benji grabbed my finger and held on.
[soft smile] Babies sleep 16 hours. He gave me 8.
You can give your sleep away. Benji gave it back.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-5 s: frame 0 = the boy wide awake in bed at 3:00 (flat night palette, phone light = the lit palette on his face), huge eyes, dark bags, calendar with 29 red X's and NIGHT 30 circled. Camera pushes in. Hook text 30 NIGHTS. *ZERO* SLEEP. Sound hit at 0: an alarm-clock clack + a low boom.
- [PROOFS] 5-17 s: Mrs. Patel at the bus stop, sign NAPS $3, a businessman shaking her hand and dropping asleep on the bench. Coach shaking the goalie's hand, the goalie bouncing with energy, scoreboard 0-9. The cousin's cat flat on the couch, calendar page MARCH, dust on it.
- [CLUES] 17-27 s: the boy walking down a dark hallway at 3:00 with an empty glass (clock insert 3:00 -> 4:00). Breakfast: the silent baby monitor on the table, Mom kissing Benji ("miracle"), Benji grabbing the boy's finger.
- [COUNTDOWN] 27-35 s: big NIGHT 27 / 28 / 29 cards: cereal box in the fridge; "good morning" to a lamp; 2 left shoes at the school gate.
- [FLIP] 35-47 s: music cuts. Flashback in the lit palette: Mom crying at the kitchen table at 4 a.m., Dad asleep at a green light (cars honking). Then the truth: the boy at the crib at 3:00, holding Benji's hand through the bars, a soft glow flowing from his hand to Benji. List-back inserts: the glass, the silent monitor, Mom's "miracle" -> his face.
- [ECHO] 47-58 s: night 30, the boy slumped against the crib, eyes closing; Benji's tiny hand grabs his finger and holds; the glow flows back. Morning light (lit palette everywhere), the boy asleep, Benji awake and smiling. Last line, hard cut; it loops to frame 0.

## Music
`numbers` (C# major, one steady warm groove: "a normal day before the twist", light comedy; it also fits a count of nights). Low under the hook and proofs, a touch up under the countdown,
cut to silence on "Mom hadn't slept since Benji was born" (only a ticking clock + the baby monitor hiss), back on its downbeat at "Babies sleep 16 hours" so the groove carries the last 2 lines into the hard cut.
SFX: alarm-clock clack + boom at frame 0, coins + a snore (Patel), a whistle + crowd groan (9-0), a cat purr, a fridge door, a tap running, the monitor hiss, car horns at the green light, a baby giggle on the finger grab.

## Scores (PROCESS.md rubric, honest)
- **Hook 95**: hookscore on the first 18 words. If "Night 30. Why?" slips past 5 s it scores lower, so Milo is designed fast and the line is tagged [fast].
- **Quality 96**: cold open 19/20 (rule in 6 words + frame 0 shows a boy awake on night 30; frame 0 shows the cost, not the giving) · proofs 15/15 (naps for $3, a goalie still losing 9-0, a cat that hasn't moved since March: each funnier) ·
  clues 15/15 (the hour-long water, the silent monitor, "a miracle", the finger grab: all listed back and flipped, each explained) · twist 18/20 (reframes every clue, fair on a rewatch; some will guess the baby once the monitor shows up) ·
  ending 10/10 (echo + hard cut, loops) · tight 9/10 (167 words, near the top of the range; slop clean) · feeling + sends 10/10 (laughs, then the "aww" of a baby giving sleep back; send to new parents / older siblings).
- **Uniqueness 95**: premise 38/40 · twist 28/30 · details 19/20 · ours 10/10. Closest (from the 8 Dec research + the outlier bank; no fresh search this round):
  1. "I didn't sleep for 30 days" science Shorts (body effects, day by day). Ours keeps the day count but makes sleep something you can hand to someone, with a story and a payoff.
  2. "Time / life is currency" stories (borrowing or selling hours, the playbook's 10-Second Borrow draft). Ours trades sleep by a handshake, and the twist is who pays back: a baby.
  3. The older-sibling sacrifice story. Ours flips it at the last line: the sacrifice is returned by the one person who can't choose to.
  Not a dead-all-along, dream, twin or loop twist; not a repeat of our own episodes (LAB 1 soulmate colour, LAB 2 bucket list, LAB 3 heartbreak rain).

## Pre-flight (PROCESS.md)
- [x] First sentence = plain fact (no `?`, no "If"), 6 words, passes the cold-viewer test.
- [x] Frame 0 = one big idea (a boy awake on night 30) + a strong face + 4 words of hook text that complement the voice + a sound hit.
- [x] 167 spoken words, about 58 s at 2.88 words/s.
- [x] Exact numbers (31, 30, 3, 2, 9-0, 10, 27, 28, 29, 16, 8), 3 proofs, a night countdown, plants listed back, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, hook 95, quality 96, uniqueness 95.
- [x] Sends: new parents, older siblings.

## Build (9 Dec 2026, from the owner's Roger take)
- Voice: `roger_source.mp3` 66.4 s -> voice.py (natural pitch) -> voicefit pause-tighten + x1.04 -> `voice.wav` 57.5 s; 1736 frames (57.87 s). Captions: "$3 a handshake." (the take says "3 dollars", the caption shows $3).
- **Hook measured on the take = 74** (gate floor 65 passes): only "You can give your sleep away. Nobody lasts 31 nights before dying. I never stop." fits the first 5 s; "Night 30. Why?" lands at 5.5-6.5 s.
  For 95: re-record only the first line faster (all 18 words inside 5 s), then rerun voice.py.
- Story: `story.js` (flat 2D look: toon 2-tone, no outline, muted palette, one point light per shot; looks flatnight / flatday / flatamber / flatsun). Sets on empty land at x 34000 (rooms) and 36000 (outdoor).
  Frame 0 = the boy wide awake in bed at 3:00 (phone light, calendar with NIGHT 30 circled), hook text 30 NIGHTS. / ZERO SLEEP.
  Night 27 = the open fridge from outside: the cereal box on the shelf beside the milk, the boy staring (the inside-the-fridge POV read as a plain room in 9:16).
- Music: `audio_v001.py`, `numbers` from frame 0 (bar 2), a touch up from NIGHT 27 (frame 848), cut at frame 1091 ("Mom hadn't slept"): a ticking clock + the monitor hiss only,
  back on its bar-20 downbeat at "Babies sleep 16 hours" (frame 1560) to the hard cut. SFX at frame 0: a low boom + the alarm-clock clack. audiocheck GREEN (-14.5 LUFS, -1.2 dBTP).

## Intended contacts (allow.txt, owner rule: only these may pass the gate)
- The boy holds Benji's hand over the crib rail in every crib shot (f1213-1735): "fboy into fbenji", hands only, depth under 0.3.
- Benji stands in his crib: his feet are behind the crib's bottom rail and bars (f1213-1735): "fbenji feet hidden".
- Nobody else touches or sits. Render gate GREEN on every frame (9 Dec 2026).

## Weak spots (honest)
- The hook is 18 words: it only fits 5 s at ~3.5 words/s. Milo is designed fast-talking for that; if the first line is slow, re-record only that line.
- 167 words is near the top of the range. If Milo runs long, voicefit can't fit past x1.08: then a faster take, not a stretch.
- The baby monitor clue is the most guessable plant; the last beat (Benji giving it back) is the real surprise.
- No fresh uniqueness search this round (premise 38/40 is my estimate from the 8 Dec research).
- Flat 2D has only one concept set (the bedroom). The bus stop, football goal, cousin's couch, kitchen, hallway, crib, green light and school gate are all new flat sets on my side. No engine or locked-work change.
