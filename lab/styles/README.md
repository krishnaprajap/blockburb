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
