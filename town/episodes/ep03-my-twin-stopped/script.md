# TOWN Ep03: My Twin Stopped (SCRIPT APPROVED 7 Dec 2026)
First Hex TOWN episode. **Group: [movie-tv]**, inspired by the most popular English Netflix show's trope (a dark upside-down copy
of the town, flickering street lights, red glow from below). Never name the show in the video, title or post. Own story, own look:
the thing from below stays a dark shape with a red glow (no famous monster look), no alphabet wall, no famous characters.

**Title:** In My Town, Your Upside-Down Twin Copies You… Until You Die
**Length:** ~55 s · narrator Hex (ElevenLabs Adam -> `python3 ../../../engine/voice.py <file>`) · 167 words
**Hook score:** 92 (hookscore.py, full hook line). First sentence = plain fact (no question, no "If"). Read the first line fast.
**Question only the end answers:** why did my twin stop, and why am I not dead?
**Plants (look like details):** it stared at my house; "NOT YOU" in the puddle; the lights flicker; both hands pressed up under my bedroom.
**Twist:** it stopped copying to hold the thing back from below for five days, then dragged it down. It's gone (puddles empty).
**Last line echoes the first:** "copies you until you die" -> "Mine stopped so I wouldn't."

## Voice: read this (Hex, ElevenLabs Adam, Multilingual v2, speed 1.0)
```
In my town, your twin copies you. Until you die. But mine stopped at 3:12. I'm not dead. Why?
They live under the street. You see them in puddles.
Mr. Doyle's twin has mowed an upside-down lawn for forty years.
The mayor talked for two hours. His twin mouthed every word.
Dogs bark at puddles. Their twins bark back.
Twins only stop when you're about to die. Five days, tops.
Monday, my twin stared at my house all night.
Tuesday, it wrote in the puddle, backwards so I could read it: NOT YOU.
Wednesday, every light on my street flickered.
Thursday, it stood right under my bedroom, both hands pressed up.
Friday, 3:12. My floor cracked. Something huge came up.
My twin came up after it and dragged it back down.
The staring. NOT YOU. The hands under my room. It was holding that thing back. Five days. Alone.
The puddles are empty now.
Your twin copies you until you die. Mine stopped so I wouldn't.
```

## Voice edit (7 Dec 2026, by Claude, from the owner's recording)
`work/edit_voice.py` (+ rubberband tempo x1.0123 = 58.2 s): cut "upside-down" from the first line and a 0.14 s beat after "copies you"
(first sentence done by ~2 s, CLAUDE.md rule 2; upside-down is still said at 11 s and shown at frame 0), pauses 0.3 -> 0.2 s (62.4 -> 58.2 s, under 59.5).
Original: `work/voice_owner_original.wav`.

## Shots (times are estimates; voice.py gives the real ones)
| ~Time | Shot | Voice |
|---|---|---|
| 0.0 | **Frame 0:** night street, rain-wet. Hex looks down into a big puddle; under the surface his upside-down twin does NOT copy: staring up, one hand flat on the water from below. Push in. Hit: water drip + low boom. **Hook text: MY TWIN STOPPED COPYING ME** | In my town, your upside-down twin copies you until you die. |
| 3.5 | Close: Hex `scared`, puddle glow on his face; insert of a cracked phone clock / street clock **3:12**. | But mine stopped at 3:12. I'm not dead. Why? |
| 7 | Low wide, Main St at night: people walk; in every puddle their twins walk upside down, copying. | They live under the street. You see them in puddles. |
| 10 | Mr. Doyle (old man) mowing; in the puddle on his lawn his twin mows an upside-down lawn. | Mr. Doyle's twin has mowed an upside-down lawn for forty years. |
| 13.5 | The mayor at a podium (town hall), droning; puddle below: his twin mouthing along, bored. | The mayor talked for two hours. His twin mouthed every word. |
| 17 | A dog barks at a puddle; the twin dog barks back. | Dogs bark at puddles. Their twins bark back. |
| 19.5 | Hex in medium close-up, `worried`; insert: town notice board **"TWIN STOPPED? 5 DAYS"**. | Twins only stop when you're about to die. Five days, tops. |
| 23 | **MONDAY** (tag). Hex at his window; down in the street puddle the twin stares up at the house. Blue night. | Monday, my twin stared at my house all night. |
| 26 | **TUESDAY.** Top-down insert: in the puddle, written from below, readable: **NOT YOU**. | Tuesday, it wrote in the puddle, backwards so I could read it: NOT YOU. |
| 30.5 | **WEDNESDAY.** Low wide: every street lamp on the street flickers; Hex small at his door. | Wednesday, every light on my street flickered. |
| 33 | **THURSDAY.** Hex's bedroom, night: two glowing handprints pressing up through the floorboards; Hex on the bed, `scared`. | Thursday, it stood right under my bedroom, both hands pressed up. |
| 36 | **FRIDAY 3:12.** Floor cracks, red light floods up, a huge dark shape rises (no face, red glow). Music cuts. | Friday, 3:12. My floor cracked. Something huge came up. |
| 39 | The twin climbs up behind it, grabs it, drags it back down; the crack slams shut (physics debris). | My twin came up after it and dragged it back down. |
| 42.5 | Payoff quick cuts: the stare -> NOT YOU -> the hands -> Hex `teary`. Music back on a downbeat. | The staring. NOT YOU. The hands under my room. It was holding that thing back. Five days. Alone. |
| 48.5 | Morning, Hex looks into a puddle: only his own reflection's spot is empty, no twin. | The puddles are empty now. |
| 50.5 | Hex `cry`, medium close-up, slow push; ends on the last word (end card 1 s max). | Your twin copies you until you die. Mine stopped so I wouldn't. |

## Audio
Song: **7_weeks_3_days** (dark, driving, bittersweet: suspense and a build to a reveal). Quiet intro (bars 0-15) under the rule + the
funny examples, full section from the countdown, music stops at "My floor cracked" (synth sting + rumble only), back on a downbeat for the payoff.
SFX: drip + boom at 0.0, mower, crowd murmur, dog barks (echoed for the twin), lamp buzz/flicker, wood creak, crack, rumble, splash.

## Build needs (episode-only, nothing locked changes)
- **Under-world in puddles:** puddle discs that show a dark, foggy upside-down world below the street (floating dust, red/blue light)
  with the twins hanging upside down under it (portal render; the town itself stays untouched).
- **Hex's twin:** Hex's locked look, upside down, darker grade, never copies in his shots.
- **Extras (TOWN-only, not EU cast):** Mr. Doyle (old man), the mayor, a dog, a few walkers.
- **Hex's house + bedroom:** a town house exterior with a lit window; a small episode bedroom set (not Patch's room).
- **The thing from below:** a huge dark shape with red glow, no face; floor crack + red light + debris (physics shot).
- Inserts: 3:12 clock, "TWIN STOPPED? 5 DAYS" notice, "NOT YOU" in the puddle, day tags MONDAY..FRIDAY.

## Notes (allow.txt)
- Hex sits up on his own bed on Thursday + Friday night (allowed: `hex into bed@`, `hex sitting`; the story says so).
- Friday: the twin grabs the thing's wrist and drags it back down through the floor; under-world payoff: the twin holds the thing up with
  both fists (allowed: `twinup into thing@`).
- Length: 1770 frames = 59.0 s (last word ends 58.0 s; the gate allows at most 1.3 s after it). No end card: the video ends on the twist.
- The under-world payoff is its own upright set on empty land (x = -11000), so the gate checks its ground, feet and framing normally.
- Inspired by a popular show's trope (kids, a town, an upside-down world under it). Never name the show (`checks.txt`).
