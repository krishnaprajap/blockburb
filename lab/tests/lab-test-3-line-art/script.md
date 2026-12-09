# LAB-TEST 3: Line Art + One Accent, "212 Days of Rain" (DRAFT, NOT APPROVED)
Style: **Line Art + One Accent** (`lab/styles/line.js`, concept still `lab/styles/stills/line.jpg`): hand-inked lines on cream paper; the only colour is one red thing (here: Eli's umbrella). Niche: heartbreak / poetic / relationship.
**Status (9 Dec 2026): built from June's voice, render gate GREEN, waiting for the owner's PC render (`.\render.cmd lab\tests\lab-test-3-line-art`). Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** 212 Days of Rain
**Scores:** hook **95** (hookscore, everything said in the first 5 s, 17 words) · quality **97** · uniqueness **95** (breakdowns below).
**Refined (9 Dec 2026, owner: "refine the script more"):** a shorter hook read ("Day 212"), a relatable first proof (left on read) instead of the unclear goldfish one, a tighter Wednesday line, and a flip that explains every clue (9 friends = scared to be alone with him).
**Length:** 161 spoken words = about 56 s at 2.88 words/s (gate max 59.5 s).
**Narrator:** a girl, about 17, never named. Cast: the narrator, Eli (her best friend, always holding the red umbrella), Tyler (a boy glued to his phone), Mr. Pruitt (~75, towel), Grandma (in a rowing boat), Marco, 31 boys. All new LAB characters, no EU/TOWN cast.
**Voice = the Line Art identity** (owner, 8 Dec 2026: each style's voice is used in every video of that style): **"June"**, a new **Voice Design** voice of your own, on **Eleven v4**
(free plan: costs only the preview credits). Prompt + preview text in `## ElevenLabs Voice Design` below. Why her: heartbreak / poetic reels are told like a late-night spoken-word confession, mostly by and for young women;
she has to sound nothing like Noah (soft young man) or Lily (bright, cheeky girl), so June is low, warm, a little husky, calm but quick. Designed as 20 (ElevenLabs bars child-like voices). voice.py keeps her natural pitch (`--pitch 0`) and fits her with voicefit.py (shorter pauses, max x1.08).
**Hook (first 5 s):** "You break a heart, it rains on you. Day 212. But I never broke 1 before. Why?" = 95 (17 words). First sentence = the rule as a plain fact, 8 words, no "If". The one question in the script comes after the premise, never first.
**Cold-viewer test (2 s):** "In this world, if you break someone's heart, it rains on you, and it's raining on her" (voice + frame 0: a girl soaked under her own little storm cloud on a sunny paper street, a boy holding a red umbrella over her; hook text WHOSE HEART DID I BREAK?).
**Question only the end answers:** whose heart did she break?
**Plants (look like jokes or details):** "Just us" at the lake and she brings 9 friends; Eli holds the umbrella every day, soaked, "says he likes rain"; she says sorry to 31 boys "except Eli, Eli's just Eli"; hail the day she calls Marco cute; Eli says "someone you'd never suspect" and looks away (it reads as him, and it's true of her); "I never broke 1 before" (the first one was her own). The flip lists them back and turns each one over: 9 friends = so they'd never be alone; "just Eli" = denial; Marco "isn't even cute"; Eli "hates rain".
**Twist:** everything points to the stock answer (Eli's heart: he loves her). The flip: it wasn't Eli's heart. It was hers. She has been breaking her own heart for 212 days by acting like Eli is "just Eli". Eli was never heartbroken: he was waiting, under an umbrella, in rain he hates.
**Last line echoes the first:** "You break a heart, it rains on you." -> "...Even your own." Hard cut; it loops to frame 0 (the rain).
**Angle (the gap):** heartbreak reels are a quote over a sad background, and "the best friend loved her all along" is the niche's stock twist. This one makes heartbreak a visible weather rule (funny proofs), sets up the stock twist on purpose, then flips it: the heart she broke was her own.
**Sends:** to the friend who keeps saying "he's just a friend", to the best friend you're secretly into, to anyone who sabotaged their own crush.

## Voice script
You break a heart, it rains on you. Day 212. But I never broke 1 before. Why?
Tyler left a girl on read. 3-day drizzle.
Mr. Pruitt forgot 1 anniversary in 1981. Still carries a towel.
Grandma turned down 40 proposals. She owns a boat.
It started at the lake. Eli said, "Just us." I brought 9 friends.
Eli holds an umbrella over me. Every day. He's soaked. Says he likes rain.
Monday, I said sorry to 31 boys. Except Eli. Eli's just Eli.
Tuesday, I said Marco was cute. Hail. 4 dents in Eli's umbrella.
Wednesday, Eli said, "Someone you'd never suspect." He looked away.
Thursday. 9 friends, so we'd never be alone. "Just Eli." Marco isn't even cute.
It wasn't Eli's heart. It was mine. I'd been breaking it for 212 days.
And Eli hates rain.
Friday, I asked him to the lake. Just us. The rain stopped.
You break a heart, it rains on you. Even your own.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design). She is the voice of EVERY Line Art video.
Prompt:
A young woman about 20 with a low, warm, slightly husky American voice, like a spoken-word poet telling you something true at 2 a.m. Calm and intimate, close to the mic, but quick and flowing, never slow or sleepy. Dry and deadpan on the jokes, then quiet and honest on the sad lines. Natural and real, not breathy, not ASMR, not dramatic. Perfect studio audio quality.

Preview text:
You break a heart, it rains on you. Day two hundred twelve. Grandma turned down forty proposals. She owns a boat. Eli hates rain. Friday, I asked him to the lake. Just us. The rain stopped. You break a heart, it rains on you. Even your own.

She is the style's voice for good, so take your time: pick the preview that sounds natural, a bit low and husky, and is still quick (Regenerate as often as needed), and save it as "June".
She must sound clearly different from Noah and Lily. If every preview comes out slow, add "fast-talking" to the prompt.

## ElevenLabs paste (June = the Voice Design voice, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
The first line must be quick: all of "You break a heart ... Why?" inside 5 seconds.
```
[quick] You break a heart, it rains on you. Day 212. But I never broke 1 before. Why?
[deadpan] Tyler left a girl on read. 3-day drizzle.
Mr. Pruitt forgot 1 anniversary in 1981. Still carries a towel.
Grandma turned down 40 proposals. [dry] She owns a boat.
It started at the lake. Eli said, "Just us." [proud] I brought 9 friends.
Eli holds an umbrella over me. Every day. He's soaked. Says he likes rain.
Monday, I said sorry to 31 boys. Except Eli. [shrugs] Eli's just Eli.
Tuesday, I said Marco was cute. [deadpan] Hail. 4 dents in Eli's umbrella.
Wednesday, Eli said, [softly] "Someone you'd never suspect." He looked away.
[slowly realizing] Thursday. 9 friends, so we'd never be alone. "Just Eli." [small laugh] Marco isn't even cute.
[quietly] It wasn't Eli's heart. It was mine. I'd been breaking it for 212 days.
[teary] And Eli hates rain.
[hopeful] Friday, I asked him to the lake. Just us. [beat] The rain stopped.
[soft smile] You break a heart, it rains on you. Even your own.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-5 s: frame 0 = the narrator soaked under her own small ink storm cloud on a sunny cream-paper street (everyone else dry, long sun shadows), Eli beside her holding the red umbrella over her, his own shoulder dripping. She looks up at the cloud, deadpan. A chalk tally on the wall behind her: DAY 212. Camera pushes in, rain streaks moving. Hook text WHOSE *HEART* DID I BREAK? (HEART in the accent red). Sound hit at 0: a thunder crack, then rain.
- [PROOFS] 5-15 s: Tyler on a bench under a small drizzle cloud, phone insert: a message marked "Read". Mr. Pruitt on his porch under a steady drizzle, towel on his head, a 1981 calendar on the wall, his wife dry beside him with her arms crossed. Grandma rowing a little boat down her flooded driveway, waving.
- [CLUES] 15-25 s: the lake, day 1: Eli with a picnic blanket for 2 and one red umbrella; she arrives with 9 friends; the first drop hits her nose (insert: DAY 1). Then a quick montage of Eli holding the red umbrella over her (school gate, bus stop, café), his side soaked, smiling.
- [COUNTDOWN] 25-41 s: big day labels. MONDAY: she bows down a line of boys (tally insert: 31), Eli leaning on a locker at the end, skipped. TUESDAY: "Marco's cute", hail like golf balls bouncing off the red umbrella (insert: 4 dents). WEDNESDAY: a bench in the rain, Eli says the line, looks away (it reads as a confession).
- [FLIP] 41-52 s: music cuts, only rain. THURSDAY: the list-back as quick inserts: the lake, her 9 friends standing between her and Eli; her mouth saying "just Eli"; Marco yawning (not cute). Her face in a puddle, a hand on her chest: the cloud is hers. Then Eli under the umbrella, shivering, a tiny sneeze: he hates rain.
- [ECHO] 52-56 s: FRIDAY, the lake, a blanket for 2. The cloud breaks, sun on the paper, the red umbrella closed on the grass. Last line on her face, then a hard cut; it loops to frame 0's rain.

## Music
`school_rooftop` (B major, sparse ambient pad: calm, airy, nostalgic, a bit lonely; never used on the channel yet). It plays low under the hook, proofs and clues, a little higher under the countdown,
cuts to silence on "Thursday" (only the rain is left), and comes back on "Friday, I asked him to the lake". The rain is its own sound bed for the whole video and stops dead on "The rain stopped." (the biggest sound beat).
SFX: thunder crack at frame 0, rain + drips, a phone buzz, towel flap, lake water, footsteps, hail on the umbrella, a sneeze, birds when the sun comes out.
Built (`audio_v001.py`): the song from its 6.8 s swell (lands with the thunder), cut on "Thursday." (frame 1171), back from 57.3 s on "Friday," (frame 1530) so its next swell lands right after "The rain stopped."
The rain is a constant bed, so it rides in the MUSIC stem 21 dB under the song (`RAIN_DB`; +3.5 dB while the song is silent): in the sparse SFX stem mix.py would push it up to -6 dB under the voice and cover the words
(measured: speech-band voice over everything 9.0 dB, posted v1.01 9.9 dB; with the rain in the SFX stem it was -1 dB). It stops dead at frame 1610. Birds at the lake on day 1 vanish with the rain and come back at the end.

## Build (9 Dec 2026, from June's voice)
- **Voice:** June's take 67.8 s -> 57.5 s by voicefit (pauses tightened + x1.04; no whole-take stretch, max x1.08), audiocheck GREEN. 1734 frames = 57.8 s.
- **Hook measured on the real timings: 77** (gate floor 65): June reads the first line slower than planned, so "Why?" lands at 5.6 s, outside the 5 s window (the 95 above is the script's score).
  To reach 95 again: re-record only the first line faster ("You break a heart, it rains on you. Day 212. But I never broke 1 before. Why?" inside 5 s).
- **Staging:** crane shots for the groups (9 friends, the sorry line of 31 boys, Thursday's list-back) so every face and every pair of feet shows; medium close-ups for the emotional lines;
  the tally board "DAY 212" reads whole in the hook and on "for 212 days". The FLIP has no puddle (her hand on her chest carries "It was mine"); the closed umbrella lies on the blanket after the rain.
- **Hail:** physics (`S.physics` "lab3-hail") on the umbrella + sidewalk, 4 dents shown from above.
- **No intended contacts or poses** (nobody sits or lies; the umbrella is held by its grip), so no `allow.txt`.

## Scores (PROCESS.md rubric, honest)
- **Hook 95**: hookscore on the first 17 words (specificity 96, address 96, stakes 100, curiosity 93, brevity 100). If "before. Why?" slips past 5 s it scores about 85, so the whole first line has to be quick.
- **Quality 97**: cold open 19/20 (rule as a plain fact + frame 0 shows it; 8 words is tight for 2.2 s) · proofs 15/15 (a 3-day drizzle, a towel since 1981, Grandma's boat: each bigger) ·
  clues 15/15 ("just us" + 9 friends, "just Eli", Marco, "likes rain", "never suspect": all listed back and flipped) · twist 18/20 (reframes every clue, fair on a rewatch; some will guess she likes Eli) ·
  ending 10/10 (echo + hard cut, loops) · tight 10/10 (161 words, slop clean, every line moves the story) · feeling + sends 10/10 (laughs, then the "aww" of "Eli hates rain"; "send to your just-a-friend").
- **Uniqueness 95**: premise 38/40 · twist 28/30 · details 19/20 · ours 10/10 (details: a 3-day drizzle for leaving a girl on read, a towel since 1981, Grandma's boat, 31 sorries, 4 dents, "Marco isn't even cute"). Fresh search (9 Dec 2026, YouTube via vidIQ: "it rains on you when you break someone's heart", "personal rain cloud heartbreak"), the 3 closest:
  1. The personal rain cloud trope (cartoons: a cloud over the sad one). Ours flips who gets the rain: the one who BREAKS the heart, so the rain is a clue to solve, not a mood.
  2. "If you break someone's heart..." psychology-fact Shorts (2.5M views, text on a background). Ours turns that line into a world rule with a story and a payoff.
  3. Friends-to-lovers "he loved her all along" (the niche's stock twist). Ours sets it up as the obvious answer and overturns it: the heart was her own.
  Not a dead-all-along, dream, twin or loop twist; not a repeat of our own episodes (LAB-TEST 1 is a soulmate-colour rule; this is a heartbreak-weather rule with a different payoff).

## Pre-flight (PROCESS.md)
- [x] First sentence = plain fact (no `?`, no "If"), 8 words, passes the cold-viewer test.
- [x] Frame 0 = one big idea (a girl under her own storm cloud on a sunny street, the red umbrella) + a strong face + 5 words of hook text that complement the voice + a sound hit.
- [x] 161 spoken words, about 56 s.
- [x] Exact numbers (212, 1, 3, 1981, 40, 9, 31, 4), 3 proofs, a Monday-to-Friday countdown, plants listed back, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, hook 95, quality 97, uniqueness 95.
- [x] Sends: the "just a friend" friend, the secret crush, anyone who sabotaged their own crush.

## Weak spots (honest)
- The hook needs all 17 words inside 5 s. Read slowly, "before. Why?" can slip past 5 s, which scores about 85. The paste marks the first line [quick]; voicefit tightens pauses; if it's still slow, re-record only the first line.
- June is designed calm and low. If her take runs much over 64 s, voicefit can't fit it (max x1.08): then a faster take, not a stretch.
- Heartbreak viewers may guess "she likes Eli" early. That's on purpose (the stock guess is "it's Eli's heart"), and the surprise is the mechanic: her own heart made the rain.
- Line art moves less than 3D. Every shot needs the camera moving plus moving rain, and the style needs its shot system built on my side (sets: street, bench, porch, driveway, lake, school hallway). No new rule or engine change.
