# LAB-TEST 1: White World, "You Never See Color" (DRAFT, NOT APPROVED)
Style: **White World + One Colour** (`lab/styles/white.js`, concept still `lab/styles/stills/white.jpg`). Niche: one-rule / mystery / soulmate.
**Status (8 Dec 2026): script draft for the owner. Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
8 Dec 2026: voice in, video built (`story.js`, `audio_v001.py` = fallen_down + SFX), render gate GREEN on every frame. Render on the PC: `.\render.cmd lab\tests\lab-test-1-white-world`. Still NOT approved.
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** You Never See Color In My Town… Except Your Soulmate
**Length:** 164 spoken words = about 57 s at 2.88 words/s (gate max 59.5 s).
**Narrator:** a new boy, never named out loud (his name, Noah, is only on the plaque). Not Hex.
**Voice (owner, 8 Dec 2026: suits the niche, and FREE):** the owner's own **Voice Design** voice **"Noah"**: a soft, warm, slightly sad young man (~20). Voice Design is on the free plan and costs only the preview credits; prompt + preview text in `## ElevenLabs Voice Design` below.
Use it on **Eleven v4** if the plan shows it (else Multilingual v2, stability ~50%, style 0 + the plain Voice script). Ready-made backup: Voice Library **"The Midnight Storyteller"** (early 20s, hushed, intimate; only if its row shows no lock/$). Not used: Theo (paid), the default Liam (lock), "Liam - Viral Short-Form Storyteller" (owner: not right for this niche), Charmion (a middle-aged British woman). voice.py keeps his natural pitch (`--pitch 0`) and only speeds it up to fit 55-59 s.
**Hook (everything said in the first 5 s):** 71 on hookscore (72 when cut at 5.0 s); gate floor 65. First sentence = a plain fact, 7 words, no question, no "If".
**Cold-viewer test (2 s):** "In his town you never see color, and the only person in color is his soulmate" (voice + hook text + the only coloured person on screen) = the exact rule.
**Question only the end answers:** why is she turning white, and who is the guy who never shows up?
**Plants (look like details):** nobody has said hi to me in 412 days (not even the dog); she buys a second coffee for "some guy who never shows up"; she leaves it on the bench with the little plaque. Also "But I *had* her."
**Twist:** he died 412 days ago. The bench is his memorial, the second coffee is his. She isn't falling out of love: she's finally letting him go.
**Last line echoes the first:** "You never see color in my town." -> "...I hope she sees it again." (hard cut, loops to frame 0: her in full colour).
**Angle (the gap):** the soulmate Shorts that break out are loud blocky/stick looks and end on an A/B comment choice. Here the colour IS the rule (a white world, one coloured person), in a clean look nobody animates, and the twist pays off.
**Sends:** to a partner or best friend ("I'd want you to see color again"), or to someone who lost somebody.

## Voice script
You never see color in my town. Except your soulmate. But at seven forty today, mine went white.
Grandpa's soulmate is his cat. Eleven years of sneezing.
Mrs. Lee's is the mailman. Thirty packages a day.
The mayor's is himself. He owns sixty mirrors.
Nobody's said hi to me in four hundred twelve days. Not even the dog. But I had her.
Every morning, she buys two coffees. One for some guy who never shows up. I hate him.
She leaves it on the bench with the little plaque.
Soulmates turn white when they stop loving you.
Monday, her scarf went white. Tuesday, her coat. Wednesday, one coffee. Good. Thursday, her hair. Today, all of her.
So I finally read the plaque. It had my name.
No hellos. The second coffee. The guy who never shows up. That was me.
She wasn't falling out of love. She was letting me go.
You never see color in my town. I hope she sees it again.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design)
Prompt:
A soft-spoken young man, about 20, with a warm, gentle American voice. Quiet, a little shy and a little sad, like he is telling you a secret he never told anyone. Close to the mic and intimate, but clear and natural: no whisper, no drama, not deep. Steady, natural pace, with a faint smile in his voice on the funny lines. Perfect studio audio quality.

Preview text:
You never see color in my town. Except your soulmate. But at seven forty today, mine went white. Nobody's said hi to me in four hundred twelve days. Not even the dog. But I had her. She wasn't falling out of love. She was letting me go.

Pick the softest, youngest of the 3 previews (Regenerate if none fits), save it as "Noah".

## ElevenLabs paste (Noah = the Voice Design voice, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
```
You never see color in my town. Except your soulmate. But at seven forty today, mine went white.
[deadpan] Grandpa's soulmate is his cat. Eleven years of sneezing.
Mrs. Lee's is the mailman. Thirty packages a day.
The mayor's is himself. He owns sixty mirrors.
Nobody's said hi to me in four hundred twelve days. Not even the dog. [warmly] But I had her.
Every morning, she buys two coffees. One for some guy who never shows up. [annoyed] I hate him.
She leaves it on the bench with the little plaque.
Soulmates turn white when they stop loving you.
Monday, her scarf went white. Tuesday, her coat. Wednesday, one coffee. [smug] Good. Thursday, her hair. Today... all of her.
[quietly] So I finally read the plaque. It had my name.
No hellos. The second coffee. The guy who never shows up. That was me.
[softly, holding back tears] She wasn't falling out of love. She was letting me go.
You never see color in my town. [gentle, small smile] I hope she sees it again.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-5.5 s: frame 0 = her in full colour (terracotta coat, mustard scarf, sage cup) among faceless white walkers, camera pushing in. Hook text ONLY MY SOULMATE / HAS *COLOR*. Sound hit at 0 (soft colour "bloom" + café bell). On "mine went white" the colour drains off her, top to bottom.
- [PROOFS] 5.5-16 s: Grandpa sneezes, his orange cat unbothered (11 years). Mrs. Lee behind 30 white boxes, the mailman in blue (with a face: he's her soulmate). The mayor in a hall of 60 mirrors, every reflection in colour.
- [CLUES] 16-31 s: POV down the white street, people walk straight past me, a white dog too. Her at the café window ("But I had her"). Clock 7:40, two cups. The second cup set on a bench with a little plaque (out of focus).
- [COUNTDOWN] 31-41 s: "Soulmates turn white when they stop loving you." Then MONDAY scarf drains / TUESDAY coat / WEDNESDAY one cup ("Good.") / THURSDAY hair / TODAY all of her: in a wide she's lost in the white crowd.
- [FLIP] 41-53 s: music cuts. Push into the plaque: IN MEMORY OF NOAH. The clues listed back over quick cuts (people walking through the camera, the cup, the empty seat beside her). "She was letting me go." on her face: white now, a small smile, one tear.
- [ECHO] 53-57 s: she stands up and walks into the white crowd. Last line, hard cut.

## Music
`fallen_down` (F# minor, 3/4): the sad, tender lullaby fits a quiet love story. Its melody-only bars sit under the hook + the funny proofs (0-26 s),
the strings come in on the bar at 26.2 s for the clues + countdown, it cuts to silence on "So I finally read the plaque", and its
opening bars come back under the echo line (its dying bars are past the clean part of the file): the last line echoes the first, the music too, so the loop to frame 0 is seamless.

## Pre-flight (PROCESS.md)
- [x] First sentence = plain fact ("You never see color in my town."), 7 words, done by ~2 s, passes the cold-viewer test.
- [x] Frame 0 = one big idea (the only coloured person in a white world) + a strong face + 5 words of hook text that complement the voice + a sound hit.
- [x] 164 spoken words, about 57 s.
- [x] Exact numbers (7:40, 11, 30, 60, 412), 3 proofs, a Monday-to-today countdown, 3 plants all listed back, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, first 5 s = 71-72 on hookscore.
- [x] Sends: partner / best friend / someone grieving.

## Weak spots (honest)
- A dead narrator is a known trope: sharp viewers may guess it at "some guy who never shows up". The plants still pay off on a rewatch.
- 57 s leaves ~2.5 s spare. If the take runs long, voice.py can speed it up a little; "Eleven years of sneezing" is the first cut.
- The proofs show other people's soulmates in colour (the rule demo); the rest of the video is his view only.
