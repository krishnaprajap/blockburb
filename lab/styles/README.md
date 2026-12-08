# LAB style tests (8 Dec 2026)
Concept stills for 6 new looks (not blocky, not stickman). Nothing here is approved or locked.
Each still = one style + a sample rule-story hook at frame 0. Sheet: `stills/sheet_styles.jpg`.

Re-render: `node lab/styles/shoot.mjs mug paper clay jelly felt shadow` -> `lab/styles/stills/<name>.jpg` (1080x1920, rendered at 2x then downscaled).
Files: `index.html` + `common.js` (harness, anime eye, hook text, grain, backdrop), one `<style>.js` each. Uses `engine/web/three.module.js` only; the engine itself is untouched.

| # | File | Style | Sample hook |
|---|---|---|---|
| 1 | mug.js | Living Objects: glossy objects with anime faces | THIS MUG HAS 2 DAYS LEFT |
| 2 | paper.js | Paper Town: cut-paper shadow-box diorama, split-pin puppets | SOMEONE CUT THE MOON'S STRING |
| 3 | clay.js | Clay Town: plasticine, fingerprints, (stop-motion 12 fps in motion) | EVERY HUG LEAVES A DENT |
| 4 | jelly.js | Jelly Town: see-through gummy people, insides visible | MY HEART GLOWS WHEN I LIE |
| 5 | felt.js | Knit Town: knitted/felt plush, embroidered eyes, yarn hair | SAD PEOPLE UNRAVEL HERE |
| 6 | shadow.js | Shadow Theatre: backlit screen, coloured lace puppets + black shadows | MY SHADOW PACKED A SUITCASE |

Known concept-level gaps (fix when a style is picked): clay dents and the salt shaker's mouth sit partly in the caption band (0.6-0.72);
jelly needs real refraction or a better gummy shader; the shadow puppets' hair is angular.

## Round 2: clean styles (owner: "not saturated like the blocky town, something clean" + the niche for each)
Muted palette, one accent colour, empty space, one motivated light. Sheet: `stills/sheet_clean.jpg`. Niches + evidence: `lab/research-2026-12-08-clean-styles.md`.
Re-render: `node lab/styles/shoot.mjs white matte flat line iso`. Clean hook text = `hookClean` in `common.js` (Inter Display 900, `*word*` = accent, auto-fits to 90% width).

| # | File | Style | Best niche | Sample hook |
|---|---|---|---|---|
| 1 | white.js | White World + One Colour: white town, faceless walkers, she is the only colour (3D, fake depth of field) | one-rule / mystery / soulmate | ONLY MY SOULMATE HAS COLOR |
| 2 | matte.js | Soft Matte 3D: clay-soft family film look, pendant lamp + moon | family storytime | MY GRANDMA SETS 2 PLATES EVERY NIGHT |
| 3 | flat.js | Flat 2D Vector: two palettes, phone light reveals the lit one | what-if / body / survival | I STOPPED SLEEPING FOR 30 DAYS |
| 4 | line.js | Line Art + One Accent: tapered ink on paper, one red watercolour object | heartbreak / poetic | SHE HOLDS AN UMBRELLA FOR NOBODY |
| 5 | iso.js | Iso Miniature: floating low-poly island town, tilt-shift, dollhouse cut | world-building / "a town where..." | THIS TOWN SHRINKS 1 METER A DAY |

Concept-level gaps:
- white: the face is toy-like and the bob is a bit helmet-like.
- matte: grandma's face is small in the wide (use a medium close-up for emotional lines); the table corner is cut on the left.
- flat: the guy's head is a little small.
- line: the umbrella dome is slightly flat.
- iso: the people are tiny with no faces.
- All: ship the Inter Display OFL font with the picked style.
