# TOWN Ep05: Mom's Battery (SCRIPT APPROVED 9 Dec 2026: the owner sent the voice for it)
**Group: [original].** Target audience (owner, 9 Dec 2026): women 35-45 (moms) first, plus the rest of the audience (Hex = teen narrator).
Own story, own look. Hex + new TOWN characters (Mom, Mr. Ruiz) + ep03's extras (Mr. Doyle, the mayor). No EU cast or rooms.

**Title:** In My Town, Your Battery Shows Over Your Head. Mom's Been On 1% For 12 Years
**Length:** ~57 s · narrator Hex (ElevenLabs Adam, made young + fast in the Voice FX tab: +8 st, x1.15) · 165 spoken words
**Scores (9 Dec 2026):** hook 95 (hookscore, full 24-word hook; the first 5 s alone = 78) · quality 97 · uniqueness 93 (premise near the
"social battery" meme + the shorts Battery Mommy / Battery Life; none charges you for making someone laugh).
**Question only the end answers:** why is Mom still alive on 1%?
**Plants (look like details):** the worst puns every breakfast; pancakes made into faces; she falls down the stairs twice a week.
Rewatch payoff: her bar ticks +1% each time Hex laughs in the breakfast shots.
**Twist:** making someone laugh charges YOU. Her cringe was how she stayed alive, off Hex's laughs. He stopped laughing at 13 -> 0.1%.
**Last line echoes the first:** "Mine never drops. But Mom's almost dead" -> "Mine never drops. Hers does. Unless I laugh." Hard cut (loops).
**Music:** `comfort_chain` (warm, "everything is fine" lo-fi = Mom's everyday comedy); it stops on "Friday, she didn't get up" and comes back on the laugh.

## Voice script
```
In my town, your battery's over your head. You die at 0%. Mine never drops. But Mom's almost dead at 1%. Nobody knows why.
Stress drains it.
Mr. Doyle lost 30% at parents' night.
The mayor lost 12% to one "reply all."
Mr. Ruiz loses 1% every "are we there yet." Road trips nearly killed him.
Mom's been on 1% for 12 years.
Worst puns in town. Every breakfast.
She turns my pancakes into faces.
She falls down our stairs twice a week.
Monday, I turned 13. "No more puns, Mom."
Tuesday, a pun. I didn't laugh.
Wednesday, a pancake face. I didn't look.
Thursday, she fell. I kept scrolling.
Friday, she didn't get up.
The puns. The faces. The stairs.
She wasn't cringe. She was charging.
Make someone laugh, you charge.
Twelve years, I was her charger.
She whispered, "Watt's up?"
I laughed until I cried. Her bar hit 100.
Mine never drops. Hers does. Unless I laugh.
```

## Voice
The owner's file (9 Dec 2026): ElevenLabs Adam, already made young + fast by the Voice FX tab (+8 st, x1.15, 104 -> 163 Hz), 61.7 s.
Over the 59.5 s cap, so `voice.py --fit 57.5` (voicefit: trims lead/tail + shortens pauses, cuts in silence only, max x1.08; no second pitch shift).
Original kept as `work/voice_raw.wav`.
Hook gap edit (9 Dec 2026): the first 5 s scored 55 at the gate (the 0.2 s pauses pushed "But" past 5.0 s). `work/edit_voice.py` shortened
ONLY the four silent gaps (< -50 dB) in the first 5.6 s to 50 ms (0.57 s in total, words untouched) -> `voice.py work/voice_edit.wav --raw`.
Hook now 65 WORKABLE at the gate (the floor). story.js maps its timing back with OLD() (+17 frames after frame 148).

## Shots (story.js; new frames = final voice)
0 Mom asleep at the table, 1% + hook "MY MOM IS ALMOST DEAD" · Hex 100% · Mom close · Doyle at parents' night 92->62 · the mayor's REPLY ALL 54->42 ·
Mr. Ruiz + 2 kids at the car, -1% per "ARE WE THERE YET?" · Mom at the stove "12 YEARS" · LETTUCE EAT + the +1% clue · the pancake face ·
the stairs "fall" (ta-da) · MONDAY cake (13) · TUESDAY pun 0.8% · WEDNESDAY face 0.5% · THURSDAY scrolling 0.2% · FRIDAY in bed 0.1% ·
flashbacks (+1% each laugh) · Hex realises · "Watt's up?" · Hex laughs/cries · her bar fills to 100 · hard cut on "Unless I laugh" (loops).
New characters: Mom (girl, orange cardigan, brown bob) and Mr. Ruiz (teal polo, cap, stubble): opt-in looks in story.js (`OUT`).

## Allowed contacts (allow.txt)
Mom + Hex sitting on the kitchen chairs (breakfast); Mom lying in her bed under the duvet (Friday); Mom + Hex on the bed (the ending).

## Music
comfort_chain (soft warm lo-fi: Mom's everyday comedy). Main section from frame 0; it STOPS on "Friday, she didn't get up" (38.7 s, a low pad
only under the flashbacks + realisation) and comes back on bar 40 (full) with "I laughed until I cried" (50.6 s) to the hard cut.
SFX (`audio_ep05.py`): low-battery beep + thunk at frame 0, power-down tones on every drop, a chime on every +1%, day-tag ticks, the stair thump,
the charge sweep to 100. Render gate GREEN on every frame (9 Dec 2026).
