# TOWN Ep31, CHRISTMAS VERSION: "Santa Is a Balloon" (25 Dec 2026: the owner sent the voice and said "start making the video"; BUILT the same day)

The owner asked for "something christmas theme" (25 Dec 2026, 11:30 AM IST). Same story, shots, air rule, faces and last joke as `script-office.md` (the office version); only what is below changes. **One of the two gets made, never both.**
**Deadline:** Christmas Day in New York ends 26 Dec, 10:30 AM IST. Not posted by then = make the office version. (CLAUDE.md rule 17 says no Santa premise after 25 Dec; the owner's request wins, so only this deadline matters.)
- **Title:** Santa Is a Balloon and He Just Fired Me
- **Length:** 25-29 s, `"format": "loop"`, `"opener": "Santa is a balloon"`. Two voices: Elf (narrator, tired, dry) and Santa (big, pompous, then panicking).

## Voice script
Santa is a balloon. I hold the string.
"This cocoa's cold. You're fired."
So I let go.
"You're hired! You're hired!"
He shrank. My sweater got tight.
"Head elf!"
Turns out, titles are mostly air.
"Lead reindeer!"
He came down. I went up.
We passed each other at the chimney.
I should've stopped there.
"Fine! You're Santa!"
That was the last of his air.
He landed. He hadn't seen his feet in years.
Same string. Other end.
"This cocoa's cold. You're fi..."

## What changes in the picture (`script-office.md` has the rest)
- **Frame 0:** a huge shiny rubber Santa on a string over a bright snowy street at midday, furious, straight at us; the knot and string under him, the small elf hanging on. Bright day, never night (rule 15).
- **Each title also changes what the elf IS,** so the swap reads with the sound off:
  "You're hired!" = the belly pops, a sweater bobble shoots off. "Head elf!" = his hat triples in size. "Lead reindeer!" = antlers spring out, BOING, and his shoes leave the snow. "You're Santa!" = a white beard bursts out, FWOOMP, and the sweater turns into the red suit.
- **Santa loses the same things:** first the belly, then the hat slides over his eyes, then the beard drops off. What lands is a small, happy man in a huge red coat.
- **The meeting (shot 11):** nose to nose above a rooftop, one on each side of a chimney. Santa offers his hand; the elf points up at the sleigh.
- **The mug** says SANTA; the straw is a two-metre candy cane.
- **Last shot:** the elf is now Santa, same framing as frame 0, the little man holds the string. Cut inside "fired".
- Santa, the reindeer and the sleigh: our own shapes or the models of TOWN-TEST 2/3 (CC BY credits in post.md if used).

## Build notes
- **Voice:** the owner's 2 takes, one voice for both men. The TTS had read the stage labels aloud ("Elf", "Santa, full tantrum", "Cut!"): `fit_voice.py` cuts them out in the silences, no time stretch. Santa's quoted lines are pitched with his air (-5 semitones full, +6 empty); the elf's last line gets Santa's -5. The last two words come from take 1's "You're fired" (take 2 cut off as "fu-").
- **Music:** `numbers` (warm, light comedy). Stops on "go", back on "You're hired!"; stops for the FWOOMP, back as he floats down; silence for the last sip.
- **The body:** `makeMan` in story.js, one model for both, `a` = air 0-1; Santa's + the elf's air is always 1. No downloaded models. The two men are not `CH` characters, so clipcheck sees them only as props (boxes): `bodycheck.mjs` tests their real shapes against each other, the set and the snow.

## Allowed contacts (allow.txt)
- The string is tied to both men and held in the hand; the air bulge goes into the elf (f313-316, f412-416); Santa holds his own string against his coat as he falls (f630-645).
- The puff of smoke touches the elf when he turns into Santa (f603-615).
- clipcheck's boxes around the two round bodies overlap when they float side by side (f324-660). `bodycheck.mjs` (exact shapes, every 3rd frame): no contact between the two men, the houses, the trees, the snowman or the presents.

## YouTube check (130 results, titles + pictures)
Not found: an elf holding Santa on a string, the firing, the air moving over, the swap. **But a balloon Santa is a common picture** (garden inflatables, "Santa INFLATED Like a Balloon", "His inflatable Santa just floated away"), so frame 0 is less new than the office version's. Shorts' descriptions are mostly hidden; Instagram and TikTok not checked.

## Biggest weakness
It is worth something for one day. After that it is a Santa video in the wrong week.
