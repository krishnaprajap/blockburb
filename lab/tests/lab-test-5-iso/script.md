# LAB-TEST 5: Iso Miniature, "90 Steps to Grandma" (DRAFT, NOT APPROVED)
Style: **Iso Miniature** (`lab/styles/iso.js`, concept still `lab/styles/stills/iso.jpg`): a tidy low-poly floating island town, soft sun, tilt-shift blur, pastel sky, layered soil + rock underneath. Niche: world-building / "a town where..." / how-it-works sims.
**Status (9 Dec 2026): script only. Nothing is approved until the owner says so** (no `approve.sh`, no "approved" anywhere, without their word).
LAB test flow (owner, 8 Dec 2026): script -> the owner sends the voice -> I process everything and give the PC render command. No stills to the owner. One test at a time.

**Title:** 90 Steps to Grandma
**Scores:** hook **96** (hookscore, first 20 words) · quality **95** · uniqueness **95** (breakdowns below).
**Length:** 165 spoken words = about 57 s at 2.88 words/s (gate max 59.5 s). voicefit fits the take (pauses first, max x1.08).
**Narrator:** a kid, about 16, never named (Grandpa's grandchild). Cast: the narrator, Grandpa, Grandma (only at the end, a lamp at the bottom of the stairs), Mr. Okafor (one tomato). All new LAB characters, no EU/TOWN cast.
Iso people are tiny and faceless: the emotion rides on the voice, the tilt-shift close-ups (Grandpa's back, the wheelbarrow, two teacups) and the light (the lamp below the clouds).
**Voice = the Iso identity: "Wren"**, a new **Voice Design** voice on **Eleven v4** (free plan: costs only the preview credits). Prompt + preview text in `## ElevenLabs Voice Design` below.
Why her: world-building / "a town where..." Shorts are told like a cosy miniature-world documentary by someone who lives inside it. Wren is a crisp, curious, dry young British woman (designed as 19, plays ~16), clearly unlike Noah (soft warm boy), Lily (bright cheeky girl), June (low husky girl) and Roger (laid-back resonant man).
Ready-made backup (no Voice Design): the premade **"Alice"** (clear British woman), only if her row shows no lock and no $.
**Hook (first 5 s):** "You lose 1 meter of town at 2 AM. Nobody stops it, but you never hear it land. 90 lost. Why?" = 96 (20 words). First sentence = the rule as a plain fact (9 words, no "If"). The one question comes after the premise. "2 AM" in the hook is itself a clue (Grandpa's hour).
**Cold-viewer test (2 s):** "This floating town loses a chunk of ground every night at 2 AM" (voice + frame 0: the tiny island at night, a 1-meter slab of the edge breaking off with a lamp post on it, the church clock at 2:00; hook text 1 METER. *EVERY* NIGHT.).
**Question only the end answers:** where does the ground go, and why does nobody hear it land?
**Plants (look like jokes or details):** "you never hear it land" (in the hook); Grandpa's 2 AM wheelbarrow "exercise"; the star below the clouds he waves at; "Grandma's gone. He still makes two teas."
**Twist:** the town wasn't falling. Grandpa cut 1 meter every night and laid it on the air (up here, dirt floats): a staircase, 90 steps down to the star, which was Grandma's lamp (she fell with the storm and lived). The last step was the family's own front step; Grandpa couldn't lift it, so the narrator carried it.
**Why each clue happened (the flip explains them):** never hear it land = dirt floats, he laid it, it never fell · the wheelbarrow at 2 = carrying the meter · the star = her lamp · the second tea = hers, left on the newest step.
**Last line echoes the first:** "You lose 1 meter of town at 2 AM." -> "...Every one was a step to Grandma." Hard cut; it loops to frame 0 (a meter breaking off at 2 AM).
**Angle (the gap):** iso / "a town where..." Shorts are rule explainers and sims (how the economy or the disaster works) with no person to care about. This keeps the sim hook (a town that shrinks by a fixed amount, funny consequences with exact numbers) and turns the mechanic itself into a love story: the "disaster" is a staircase.
**Sends:** to a grandparent, to a partner ("I'd cut the town for you"), to anyone who lost a grandparent.

## Voice script
You lose 1 meter of town at 2 AM. Nobody stops it, but you never hear it land. 90 lost. Why?
Mr. Okafor's garden is one tomato. He guards it with a chair.
Our football pitch is 9 meters. Score's 40 to 39.
The school is one room. Everyone's in fifth grade.
At 2, Grandpa takes his wheelbarrow to the edge. "Exercise."
Below the clouds, a star blinks. He waves.
Grandma's gone. He still makes two teas.
Night 88, the bench. 89, the mailbox. 90, our front step.
I followed him. The town wasn't falling. He was cutting it.
Up here, dirt floats. He laid each meter on the air.
90 steps, down to the star.
It was Grandma's lamp. She fell in the storm, and lived.
The wheelbarrow. The silence. The second tea was hers.
The last step was our front step. Grandpa couldn't lift it. I did.
You lose 1 meter of town at 2 AM. Every one was a step to Grandma.

## ElevenLabs Voice Design (make the narrator once: Voices -> Create a voice -> Voice Design). She is the voice of EVERY Iso Miniature video.
Prompt:
A young British woman about 19 with a crisp, clear, friendly voice, fast-talking and dry, like someone giving a cosy tour of the tiny floating town she grew up in. Quick and deadpan on the jokes, curious and bright, then quiet and tender on the emotional lines. Natural and real, not a news reader, not breathy, not childish. Perfect studio audio quality.

Preview text:
You lose one meter of town at two A M. Nobody stops it, but you never hear it land. Mister Okafor's garden is one tomato. He guards it with a chair. Grandma's gone. He still makes two teas.

Pick the preview that is fast, dry and natural (Regenerate as often as needed) and save it as "Wren". She must sound clearly different from Noah, Lily, June and Roger. If every preview comes out slow, add "very fast-talking" to the prompt.

## ElevenLabs paste (Wren, Eleven v4, stability ~40%, similarity ~75%; one take, MP3 or WAV)
Words in [brackets] are v4 delivery tags, not spoken. On Multilingual v2 the tags would be read out loud: use the Voice script above instead.
**The first line must be quick: all of "You lose ... Why?" inside 5 seconds** (LAB-TEST 3 and 4 lost their 95 because this line ran to 6.5 s). If it's slow, regenerate only that line.
```
[very fast] You lose 1 meter of town at 2 AM. Nobody stops it, but you never hear it land. 90 lost. Why?
[deadpan] Mr. Okafor's garden is one tomato. He guards it with a chair.
Our football pitch is 9 meters. [dry] Score's 40 to 39.
The school is one room. Everyone's in fifth grade.
At 2, Grandpa takes his wheelbarrow to the edge. [air quotes] "Exercise."
[softer] Below the clouds, a star blinks. He waves.
Grandma's gone. He still makes two teas.
[quick] Night 88, the bench. 89, the mailbox. 90, our front step.
[quietly] I followed him. The town wasn't falling. He was cutting it.
Up here, dirt floats. He laid each meter on the air.
[awed] 90 steps, down to the star.
[emotional] It was Grandma's lamp. She fell in the storm, and lived.
[slowly] The wheelbarrow. The silence. The second tea was hers.
The last step was our front step. Grandpa couldn't lift it. [beat] I did.
[soft smile] You lose 1 meter of town at 2 AM. Every one was a step to Grandma.
```

## Outline (outlier-bank slots; pacing from ep03 "My Twin Stopped" + "Words")
- [HOOK] 0-5 s: frame 0 = the island at night, tilt-shift, a 1-meter slab of the edge (lamp post, flower box) breaking off and dropping into the clouds; the church clock at 2:00. Camera orbits in. Hook text 1 METER. *EVERY* NIGHT. Sound hit at 0: a stone crack + a low boom, then no landing sound (the clue).
- [PROOFS] 5-17 s: Mr. Okafor on a chair beside one tomato plant at the cliff edge; a 9-meter football pitch, a ball in the net every kick, scoreboard 40-39; the school as one tiny room, kids of every size at one desk row, a FIFTH GRADE sign.
- [CLUES] 17-27 s: Grandpa at 2 AM pushing a wheelbarrow to the edge (EXERCISE thought-tag); a soft star blinking below the clouds, Grandpa's tiny wave; the kitchen at dawn, two teacups poured.
- [COUNTDOWN] 27-35 s: NIGHT 88 / 89 / 90 cards: the bench gone, the mailbox gone, the front step cracked off.
- [FLIP] 35-50 s: music cuts. The narrator following Grandpa through the dark; Grandpa sawing the edge, laying the slab on the air; the camera drops below the island: a staircase of floating slabs (the bench, the mailbox, the tomato rows, a goalpost) spiralling down through the clouds to a lamp. Grandma's porch on a lower island, her lamp held up. List-back inserts: the wheelbarrow, the silent drop, the teacup on the newest step.
- [ECHO] 50-57 s: the front step: Grandpa sits, too tired; the narrator lifts it and lays it as the last step; the stairs touch Grandma's porch; music back on its downbeat. Last line, hard cut; it loops to frame 0.

## Music
`fallen_down` (Toby Fox, F# minor 3/4: a sad, tender lullaby for an old mystery and a kind gesture; it suits grandparents and the 57.8 s song length fits the video).
Quiet melody (bars 0-15) under the hook, proofs and clues; the full section (bar 16, ~26 s) under the countdown; cut to silence on "I followed him" (only wind + a saw on stone), back on a downbeat at "The last step was our front step" to the hard cut.
SFX: stone crack + boom at frame 0 (no landing), a chair creak (Okafor), a whistle + net swish (40-39), a school bell, wheelbarrow squeak, a soft chime on the star blink, a teacup clink, the front step cracking, footsteps on stone stairs.

## Scores (PROCESS.md rubric, honest)
- **Hook 96**: hookscore on the first 20 words. Real risk: 20 words need ~4 words/s to fit 5 s; if the take is slow it measures lower (LAB 3 = 77, LAB 4 = 74). So Wren is designed fast and the line is tagged [very fast].
- **Quality 95**: cold open 18/20 ("lose 1 meter of town" is a slightly odd phrase; frame 0 shows it plainly) · proofs 14/15 (one tomato guarded by a chair, a 9-meter pitch at 40-39, a one-room school; the school is the weakest) ·
  clues 15/15 (no landing sound, the 2 AM wheelbarrow, the star, the second tea: all listed back and explained) · twist 19/20 (the disaster is a staircase; fair on a rewatch; "Grandma's gone" + the star may tip a few viewers) ·
  ending 10/10 (echo + hard cut, loops) · tight 9/10 (165 words, near the top) · feeling + sends 10/10 (laughs, then the ache of a grandpa cutting his town for her, the kid carrying the last step).
- **Uniqueness 95**: premise 38/40 · twist 28/30 · details 19/20 · ours 10/10. Closest (8 Dec research + the outlier bank; no fresh search this round):
  1. "My island shrinks every day" sim / survival challenges (Minecraft, Roblox). Ours keeps the fixed daily loss but a person is doing it, for love.
  2. "Stairway to someone you lost" grief shorts. Ours builds the stairs out of the town itself, piece by piece, with numbers, and she is alive.
  3. Bridge-builder sacrifice stories (craftee's bus over the 30-foot gap). Ours goes down, not across, and the kid finishes it.
  Not a dead-all-along, dream, twin or loop twist; not a repeat of our own episodes (LAB 1 soulmate colour, LAB 2 bucket list, LAB 3 heartbreak rain, LAB 4 giving sleep).

## Pre-flight (PROCESS.md)
- [x] First sentence = plain fact (no `?`, no "If"), 9 words, passes the cold-viewer test.
- [x] Frame 0 = one big idea (a meter of town breaking off at 2 AM) + 4 words of hook text that complement the voice + a sound hit. (Iso has no faces: the strong "face" rule is waived for this style, noted.)
- [x] 165 spoken words, about 57 s at 2.88 words/s.
- [x] Exact numbers (1, 2, 90, 9, 40-39, 88, 89), 3 proofs, a night countdown, plants listed back and explained, last line echoes the first.
- [x] Cast: all new LAB characters (no EU/TOWN cast).
- [x] slopcheck clean, zero CTAs, hook 96, quality 95, uniqueness 95.
- [x] Sends: grandparents, partners, anyone who lost a grandparent.

## Weak spots (honest)
- The hook is 20 words: the take must be fast or the measured hook drops (re-record only line 1).
- Iso people are 20 px tall with no faces: the flip needs tilt-shift close-ups and the lamp light to carry the feeling.
- "Grandma's gone" + a star below the clouds: a few viewers will guess she's down there; the staircase made of the town is the real surprise.
- No fresh uniqueness search this round (premise 38/40 is my estimate).
