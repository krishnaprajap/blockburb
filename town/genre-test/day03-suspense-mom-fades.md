# Day 3 · Suspense / countdown · "Mom Is in Zero Photos"
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 91 · 2-sec 8/8 (planned; the stills prove it) · 219 words · est. 56.9 s (6.0 syl/s, the slow estimate)
**Angle:** Moms are never in the family photos because they take them. Here that's deadly, with a midnight countdown.
**Why this genre:** #6 in the pull: Zuppo Pain Rolls Downhill 9.8x (thin data: 1 of 2).

## 2-second package
- **Frame 0:** Daylight living room. Mom holding up her phone to take a photo, half see-through (the couch shows through her); Hex beside her with a photo album, eyes wide. Camera orbits.
- **Motion:** the camera moves from frame 0; by 1.5 s Mom flickers more see-through.
- **Sound at 0.0 s:** a camera shutter click.
- **Hook text (frame 0):** "MOM FADES AT MIDNIGHT"
- **Stars (checks.txt):** `star mom 0`, `star hex 0`
- **Sound off:** a see-through mom with a camera + "MOM FADES AT MIDNIGHT".

## Voice (Hex, ElevenLabs Adam, speed 1.15, then `python3 engine/voice.py`)
In this town, no photos means you're forgotten.
Mom has until midnight.
She took all four thousand of ours this year, and she's in none of them.
Every New Year's, anyone in zero photos fades away.
See that guy? He faded in 2016. Nobody remembers his name. We call him "that guy."
Everybody here takes a photo a day. Grandma takes hers with her soup.
The mayor pays a man to follow him with a camera.
My name is Hex. Mom takes the worst photos in town. Her thumb is in every single one.
She says she looks weird in photos.
At six, the baker called Mom "ma'am."
At eight, our dog barked at her.
At ten, Dad asked for her number.
I grabbed her phone to take her picture. She grabbed it right back. "Let me take it. Smile!"
Every single time.
At 11:58, I could see the couch through her. My camera couldn't find her.
I scrolled through all four thousand, looking for any piece of Mom.
And there it was, in the corner of every one: her thumb.
I zoomed in on it, and Mom came back into focus, thumb first.
At midnight, she was still there.
The thumb counted.
Now I take one photo of Mom every day. My thumb's in all of them.

## Music
**7_weeks_3_days** (countdown build). From 11:58 a clock tick only; back in on "thumb first".

## Tests
- **Cold viewer at 2 s:** "No photos here means you're forgotten. Mom has until midnight."
- **Anchor:** Will Mom fade at midnight? (by ~3.5 s)
- **Clues (planted early, paid at the end):** her thumb is in every single photo; "Let me take it. Smile!" every time; she says she looks weird in photos.
- **Twist:** she was in all 4,000 photos all along: her thumb. It counted.
- **Hex acts:** chases her with a camera, then searches all 4,000 photos.
- **Laughs:** "that guy"; Grandma's soup selfie; the mayor's camera man; "ma'am"; Dad asked for her number; "My thumb's in all of them."
- **Checks:** opens with "In this town,"; the only "?" in the first 5 s is a "See ___?" pointer (6 words or fewer); a mom or dad at the heart; no feeling words; `slopcheck.py` clean; no CTA; ends on the payoff (hard cut).

## Scores (honest)
- **Quality 97:** cold open 19/20 · build 15/15 · setup 15/15 · twist 18/20 · ending 10/10 · tight 10/10 · feeling + sends 10/10
- **Uniqueness 91:** premise 36/40 · twist 27/30 · details 19/20 · ours 9/10
- **3 closest (search, 11 Dec 2026):**
  - [In this town, if nobody says your name for a year, you turn invisible](https://www.youtube.com/shorts/ufpoQxoRkyA)
  - [NEVER TAKE PICTURES: in this town, if someone takes your picture, you disappear](https://www.youtube.com/shorts/WDlHn3rpl-I)
  - [Photos Show What You Really Are](https://www.youtube.com/shorts/hYgpzMuUI_o)
  - The difference: ours is the real "mom is never in the photos" truth, with a countdown and a thumb.

## Weak spots
Uniqueness 91: the premise sits close to "nobody says your name for a year -> invisible" (forgotten at a deadline). Ours 9: a parent at the heart again (needed by rule 14), but a new twist kind.

## Build notes
Living room, phone UI with a photo grid (a thumb in the corner of every photo), a see-through Mom (intended: note it in allow.txt + script.md), the bakery, the dog, a clock at 11:58, "that guy" see-through in the street.
