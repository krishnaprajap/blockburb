# LAB-TEST 3: Line Art + One Accent, "212 Days of Rain" (DRAFT, NOT APPROVED)
Style: **Line Art + One Accent** (`lab/styles/line.js`, concept still `lab/styles/stills/line.jpg`): hand-inked lines on cream paper; the only colour is one red thing (here: Eli's umbrella). Niche: heartbreak / poetic / relationship.
**Status (9 Dec 2026): script draft for the owner. Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** 212 Days of Rain
**Scores:** hook **95** (hookscore, everything said in the first 5 s, 18 words) · quality **96** · uniqueness **95** (breakdowns below).
**Length:** 161 spoken words = about 56 s at 2.88 words/s (gate max 59.5 s).
**Narrator:** a girl, about 17, never named. Cast: the narrator, Eli (her best friend, always holding the red umbrella), Mr. Pruitt (~75, towel), the family dog + an empty goldfish bowl, Grandma (in a rowing boat), Marco, 31 boys. All new LAB characters, no EU/TOWN cast.
**Voice = the Line Art identity** (owner, 8 Dec 2026: each style's voice is used in every video of that style): **"June"**, a new **Voice Design** voice of your own, on **Eleven v4**
(free plan: costs only the preview credits). Prompt + preview text in `## ElevenLabs Voice Design` below. Why her: heartbreak / poetic reels are told like a late-night spoken-word confession, mostly by and for young women;
she has to sound nothing like Noah (soft young man) or Lily (bright, cheeky girl), so June is low, warm, a little husky, calm but quick. Designed as 20 (ElevenLabs bars child-like voices). voice.py keeps her natural pitch (`--pitch 0`) and fits her with voicefit.py (shorter pauses, max x1.08).
**Hook (first 5 s):** "You break a heart, it rains on you. Mine: 212 days. But I never broke 1 before. Why?" = 95. First sentence = the rule as a plain fact, 8 words, no "If". The one question in the script comes after the premise, never first.
**Cold-viewer test (2 s):** "In this world, if you break someone's heart, it rains on you, and it's raining on her" (voice + frame 0: a girl soaked under her own little storm cloud on a sunny paper street, a boy holding a red umbrella over her; hook text WHOSE HEART DID I BREAK?).
**Question only the end answers:** whose heart did she break?
**Plants (look like jokes or details):** "Just us" at the lake and she brings 9 friends; Eli holds the umbrella every day, soaked, "says he likes rain"; she says sorry to 31 boys "except Eli, Eli's just Eli"; hail the day she calls Marco cute; Eli says "someone you'd never suspect" and looks away (it reads as him, and it's true of her); "I never broke 1 before" (the first one was her own).
**Twist:** everything points to the stock answer (Eli's heart: he loves her). The flip: it wasn't Eli's heart. It was hers. She has been breaking her own heart for 212 days by acting like Eli is "just Eli". Eli was never heartbroken: he was waiting, under an umbrella, in rain he hates.
**Last line echoes the first:** "You break a heart, it rains on you." -> "...Even your own." Hard cut; it loops to frame 0 (the rain).
**Angle (the gap):** heartbreak reels are a quote over a sad background, and "the best friend loved her all along" is the niche's stock twist. This one makes heartbreak a visible weather rule (funny proofs), sets up the stock twist on purpose, then flips it: the heart she broke was her own.
**Sends:** to the friend who keeps saying "he's just a friend", to the best friend you're secretly into, to anyone who sabotaged their own crush.

## Voice script
You break a heart, it rains on you. Mine: 212 days. But I never broke 1 before. Why?
Mr. Pruitt forgot 1 anniversary in 1981. Still carries a towel.
Our dog ate the goldfish. 6 weeks of drizzle. On the dog.
Grandma turned down 40 proposals. She owns a boat.
It started at the lake. Eli said, "Just us." I brought 9 friends.
Eli holds an umbrella over me. Every day. He's soaked. Says he likes rain.
Monday, I said sorry to 31 boys. Except Eli. Eli's just Eli.
Tuesday, I said Marco was cute. Hail. 4 dents in Eli's umbrella.
Wednesday, Eli said, "It's someone you'd never suspect." He looked away.
Thursday. The lake. "Just Eli." Marco isn't even cute.
It wasn't Eli's heart. It was mine. 212 days, I'd been breaking my own.
Eli hates rain.
Friday, I asked him to the lake. Just us. The rain stopped.
You break a heart, it rains on you. Even your own.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design). She is the voice of EVERY Line Art video.
Prompt:
A young woman about 20 with a low, warm, slightly husky American voice, like a spoken-word poet telling you something true at 2 a.m. Calm and intimate, close to the mic, but quick and flowing, never slow or sleepy. Dry and deadpan on the jokes, then quiet and honest on the sad lines. Natural and real, not breathy, not ASMR, not dramatic. Perfect studio audio quality.

Preview text:
You break a heart, it rains on you. Mine: two hundred twelve days. Grandma turned down forty proposals. She owns a boat. Eli hates rain. Friday, I asked him to the lake. Just us. The rain stopped. You break a heart, it rains on you. Even your own.

She is the style's voice for good, so take your time: pick the preview that sounds natural, a bit low and husky, and is still quick (Regenerate as often as needed), and save it as "June".
She must sound clearly different from Noah and Lily. If every preview comes out slow, add "fast-talking" to the prompt.

## ElevenLabs paste (June = the Voice Design voice, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
The first line must be quick: all of "You break a heart ... Why?" inside 5 seconds.
```
[quick] You break a heart, it rains on you. Mine: 212 days. But I never broke 1 before. Why?
[deadpan] Mr. Pruitt forgot 1 anniversary in 1981. Still carries a towel.
Our dog ate the goldfish. 6 weeks of drizzle. On the dog.
Grandma turned down 40 proposals. [dry] She owns a boat.
It started at the lake. Eli said, "Just us." [proud] I brought 9 friends.
Eli holds an umbrella over me. Every day. He's soaked. Says he likes rain.
Monday, I said sorry to 31 boys. Except Eli. [shrugs] Eli's just Eli.
Tuesday, I said Marco was cute. [deadpan] Hail. 4 dents in Eli's umbrella.
Wednesday, Eli said, [softly] "It's someone you'd never suspect." He looked away.
[slowly realizing] Thursday. The lake. "Just Eli." Marco isn't even cute.
[quietly] It wasn't Eli's heart. It was mine. 212 days, I'd been breaking my own.
[small laugh, teary] Eli hates rain.
[hopeful] Friday, I asked him to the lake. Just us. [beat] The rain stopped.
[soft smile] You break a heart, it rains on you. Even your own.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-5 s: frame 0 = the narrator soaked under her own small ink storm cloud on a sunny cream-paper street (everyone else dry, long sun shadows), Eli beside her holding the red umbrella over her, his own shoulder dripping. She looks up at the cloud, deadpan. Camera pushes in, rain streaks moving. Hook text WHOSE *HEART* DID I BREAK? (HEART in the accent red). Sound hit at 0: a thunder crack, then rain.
- [PROOFS] 5-15 s: Mr. Pruitt on his porch under a drizzle, towel on his head, a 1981 calendar on the wall, his wife dry beside him with her arms crossed. The dog under a tiny cloud next to an empty fish bowl, a kid glaring at him. Grandma rowing a little boat down her flooded driveway, waving.
- [CLUES] 15-25 s: the lake, day 1: Eli with a picnic blanket for 2 and one red umbrella; she arrives with 9 friends; the first drop hits her nose (insert: DAY 1). Then a quick montage of Eli holding the red umbrella over her (school gate, bus stop, café), his side soaked, smiling.
- [COUNTDOWN] 25-41 s: big day labels. MONDAY: she bows down a line of boys (tally insert: 31), Eli leaning on a locker at the end, skipped. TUESDAY: "Marco's cute", hail like golf balls bouncing off the red umbrella (insert: 4 dents). WEDNESDAY: a bench in the rain, Eli says the line, looks away (it reads as a confession).
- [FLIP] 41-52 s: music cuts, only rain. THURSDAY: the list-back as quick inserts: the picnic blanket for 2, her mouth saying "just Eli", Marco yawning (not cute). Her face in a puddle, a hand on her chest: the cloud is hers. Then Eli under the umbrella, shivering, a tiny sneeze: he hates rain.
- [ECHO] 52-56 s: FRIDAY, the lake, a blanket for 2. The cloud breaks, sun on the paper, the red umbrella closed on the grass. Last line on her face, then a hard cut; it loops to frame 0's rain.

## Music
`school_rooftop` (B major, sparse ambient pad: calm, airy, nostalgic, a bit lonely; never used on the channel yet). It plays low under the hook, proofs and clues, a little higher under the countdown,
cuts to silence on "Thursday" (only the rain is left), and comes back on "Friday, I asked him to the lake". The rain is its own sound bed for the whole video and stops dead on "The rain stopped." (the biggest sound beat).
SFX: thunder crack at frame 0, rain + drips, towel flap, dog whimper, oars, lake water, footsteps, hail on the umbrella, a sneeze, birds when the sun comes out.

## Scores (PROCESS.md rubric, honest)
- **Hook 95**: hookscore on the first 18 words (specificity 96, address 96, stakes 100, curiosity 93, brevity 100). The first 15 words alone score about 85, so the first line has to be quick.
- **Quality 96**: cold open 19/20 (rule as a plain fact + frame 0 shows it; 8 words is tight for 2.2 s) · proofs 15/15 (1981 towel, rain on the dog, Grandma's boat, each bigger) ·
  clues 15/15 ("just us" + 9 friends, "just Eli", Marco, "likes rain", "never suspect": all listed back or flipped) · twist 18/20 (reframes every clue, fair on a rewatch; some will guess she likes Eli) ·
  ending 10/10 (echo + hard cut, loops) · tight 9/10 (161 words, slop clean; "Mine: 212 days" depends on the read) · feeling + sends 10/10 (laughs, then the "aww" of "Eli hates rain"; "send to your just-a-friend").
- **Uniqueness 95**: premise 38/40 · twist 28/30 · details 19/20 · ours 10/10. Fresh search (9 Dec 2026, YouTube via vidIQ: "it rains on you when you break someone's heart", "personal rain cloud heartbreak"), the 3 closest:
  1. The personal rain cloud trope (cartoons: a cloud over the sad one). Ours flips who gets the rain: the one who BREAKS the heart, so the rain is a clue to solve, not a mood.
  2. "If you break someone's heart..." psychology-fact Shorts (2.5M views, text on a background). Ours turns that line into a world rule with a story and a payoff.
  3. Friends-to-lovers "he loved her all along" (the niche's stock twist). Ours sets it up as the obvious answer and overturns it: the heart was her own.
  Not a dead-all-along, dream, twin or loop twist; not a repeat of our own episodes (LAB-TEST 1 is a soulmate-colour rule; this is a heartbreak-weather rule with a different payoff).

## Pre-flight (PROCESS.md)
- [x] First sentence = plain fact (no `?`, no "If"), 8 words, passes the cold-viewer test.
- [x] Frame 0 = one big idea (a girl under her own storm cloud on a sunny street, the red umbrella) + a strong face + 5 words of hook text that complement the voice + a sound hit.
- [x] 161 spoken words, about 56 s.
- [x] Exact numbers (212, 1, 1981, 6, 40, 9, 31, 4), 3 proofs, a Monday-to-Friday countdown, plants listed back, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, hook 95, quality 96, uniqueness 95.
- [x] Sends: the "just a friend" friend, the secret crush, anyone who sabotaged their own crush.

## Weak spots (honest)
- The hook needs all 18 words inside 5 s. Read slowly, only about 15 fit, which scores about 85. The paste marks the first line [quick]; voicefit tightens pauses; if it's still slow, re-record only the first line.
- June is designed calm and low. If her take runs much over 64 s, voicefit can't fit it (max x1.08): then a faster take, not a stretch.
- Heartbreak viewers may guess "she likes Eli" early. That's on purpose (the stock guess is "it's Eli's heart"), and the surprise is the mechanic: her own heart made the rain.
- "Our dog ate the goldfish" leaves whose heart to the picture (a kid glaring at the dog next to the empty bowl).
- Line art moves less than 3D. Every shot needs the camera moving plus moving rain, and the style needs its shot system built on my side (sets: street, porch, driveway, lake, school hallway, bench). No new rule or engine change.
