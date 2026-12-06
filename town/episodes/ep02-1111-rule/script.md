# In This Town · Ep02 · The 11:11 Rule (owner's brief, 6 Dec 2026) · SCRIPT DRAFT: waiting for the owner's OK

30 s, vertical Short. A small sci-fi thriller: the girl outside looks like the mystery; the real mystery is that there is more than one Patch.
The twist is never explained. Nothing from another film is copied.

## Changes to the brief (and why)
- **Hook:** "You never look outside at 11:11. I did. Why was she in my clothes?" instead of "There's one rule in my town... Never look
  outside at 11:11." The rule comes first (v1.01 "Never look at your shadow after midnight" = our best video, 60.7%), and the question
  is concrete (CLAUDE.md GO VIRAL 7). hookscore 70 WORKABLE (14 words); 90+ is only reachable with vague riddles, which sank Part 1 (1.4K).
- **Frame 0:** no wide establishing shot or slow push (GO VIRAL 1 and brief section 5): Patch's face in his window as the light dies.
- **Short narration lines between the dialogue:** the gate allows at most 1.5 s of silence (silence = swipes), so Patch narrates in
  2-4 word lines while the pictures tell the story.
- **The girl is a girl version of Patch** (his face and freckles, long black hair under his beanie, his exact outfit): on a rewatch you
  see she is another version of him too.
- **The phone voice is Patch's own voice**, distorted like a phone line: on a rewatch, he was warning himself.
- **Sound:** original sound design only (the brief says no copyrighted music), so none of the 6 songs this time.

Cold-viewer test: after 2 s a stranger knows the rule (never look outside at 11:11) and sees a kid doing it right now as the lights die.

## Script (times are targets; the voice sets the real ones, total 30.0 s)
| # | Time | Voice | Picture + camera | Sound |
|---|---|---|---|---|
| 1 | 0.0-2.2 | PATCH: You never look outside at eleven eleven. | **FRAME 0:** close on Patch's face in his front window, seen from the street, lit by his room lamp, eyes wide, looking down at the street. Behind him a red **11:11** glows on the nightstand. The streetlight beside the house snaps off at frame 6; his face drops to moonlight. Slow push in. Hook text **THE 11:11 RULE**. | Deep bass hit + electrical cut at frame 6. A clock tick stops. |
| 2 | 2.2-3.0 | I did. | Over his shoulder from inside his room: the dead-dark street. Under the dead streetlight across the street, a girl stands staring up at him. Every light on Main St is out; the clock tower beyond reads 11:11. | Silence, then a low drone. |
| 3 | 3.0-4.8 | Why was she in my clothes? | Slow push toward her over his shoulder (her clothes are not readable yet). | Drone. |
| 4 | 4.8-6.4 | PATCH (whisper): Mom... who's that girl? | Patch at the window, side view from inside, pale. | Distant wind. |
| 5 | 6.4-7.9 | MOM (off-screen, terrified whisper): Get away from the window. | The girl from the street, medium shot: unnaturally still (no idle sway, no blink). | Wind. |
| 6 | 7.9-9.2 | She didn't move. | Slow zoom toward her face. | Slow ticking starts. |
| 7 | 9.2-12.0 | But tonight, I noticed something nobody else did. | Push in on her: the mustard beanie, the orange bomber come into view. | Ticking speeds up. |
| 8 | 12.0-14.6 | My beanie. My jacket. My cracked phone. | Close-ups: her beanie with the red badge, her orange bomber, her red lanyard with the cracked blue phone. **Match cut:** Patch looks down at his own lanyard and phone, the same. His face goes from curious to scared. | Ticking faster. |
| 9 | 14.6-16.0 | She pointed behind me. | The girl slowly raises her arm and points at him... behind him. | One low note. |
| 10 | 16.0-17.4 | I turned. Nobody. | Quick pan with Patch: the room is empty (bed, desk, the 11:11 clock). | Whoosh. |
| 11 | 17.4-18.6 | I looked back... | The street: under the dead lamp, nobody. | |
| 12 | 18.6-19.6 | She was gone. | Same spot, a beat longer. | The drone cuts dead. Silence. |
| 13 | 19.6-21.4 | (ring) Then my phone rang. | Extreme close-up: his cracked phone lights up: **INCOMING CALL / UNKNOWN**. | Phone ring, the only sound. |
| 14 | 21.4-23.0 | PHONE (his own voice, distorted): Don't look behind you. | Close: Patch with the phone at his ear, terrified. | Phone static. |
| 15 | 23.0-24.4 | I looked anyway. | The camera slowly circles behind him... | Tension rises. |
| 16 | 24.4-28.7 | SECOND PATCH (calm, flat): You're not supposed to be here yet. | ...revealing another Patch standing in the dark room, looking straight at him. Same face, same clothes, perfectly still. | Deep impact on the reveal. |
| 17 | 28.7-30.0 | (none) | Hard cut to black. White text: **TOMORROW. 11:11 PM** | Total silence. |

## Voice (the owner records in ElevenLabs; Claude cuts and places the lines, every pause at most 1.5 s)
- **File 1, Patch's usual voice** (one line per paragraph; first line brisk):
  You never look outside at eleven eleven. / I did. / Why was she in my clothes? / Mom... who's that girl? (whispered) /
  She didn't move. / But tonight, I noticed something nobody else did. / My beanie. My jacket. My cracked phone. /
  She pointed behind me. / I turned. Nobody. / I looked back... / She was gone. / Then my phone rang. / I looked anyway.
- **File 2, any woman's voice, terrified whisper:** Get away from the window.
- **File 3, Patch's voice, slow, calm and flat:** Don't look behind you. / You're not supposed to be here yet.

## Cast, sets, props
- Exists: Patch, the locked town at night (`H.night`), all streetlights off (`H.lamps(false)`), the west house on Main St (X-30, z -112,
  used in v1.03), the clock tower, the phone screen (`H.phone`), the SFX tools, captions, every gate check.
- Built for this episode only (episode files; nothing locked changes):
  1. **The girl:** a girl version of Patch (his face, long black hair under his beanie, his exact outfit).
  2. **Second Patch:** a copy of Patch.
  3. **Patch's bedroom inside the west house**, behind its ground-floor front window (at eye height). His usual bedroom (x=-5000) can't
     be used: its window starts at height 7 (Patch is 5.3 tall) and shows a painted city, so he can't look out at a real street.
     That one house window is opened for this episode. Patch inside the house = an intended contact: `allow.txt` + this note.
  4. **The clock tower reads 11:11** in this episode (the town is built at 11:59; redrawn for this episode only).
  5. A red digital **11:11** clock on the nightstand; the phone screen INCOMING CALL / UNKNOWN; the end text.
  6. Night fog: the engine has distance fog, not volumetric fog.
- Mom is voice only (not designed yet).
