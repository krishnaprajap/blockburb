# Flat Animation: LOCKED style (owner OK 15 Dec 2026)

The STYLE is locked, not a character: every story gets its own new cast, drawn by these rules.
Reference still: `stills/flat_track4_v2.jpg` (source `flat_track4_v2.js`: copy it as the starting point for each story).
Why this look: `hq/research-2026-12-15-vector-love-niche.md` (emotional + romantic stories, a new channel). Never change it without the owner's OK.

## Rules
- **Shapes:** flat filled shapes, smoothed polygons, rounded rects. NO outlines (thin ink only for small details: glasses, clock hands).
- **Shading:** two tones per material (base + one shade) + a warm rim on the edge that faces the light (shape drawn in the rim colour, then the shape offset a few px in its base colour, clipped).
- **Colour:** a muted, warm, low-saturation world. ONE saturated red (`#d8453a`, shade `#b5342c`) and only for the story's love object (tickets, umbrella, scarf, letter...) and the words that name it.
- **Light = mood:** love / romance = bright golden hour (frame mean luma ~170-190, the reference is 185); pure heartbreak = dark, grey, near empty. One motivated light (sun, lamp) + its rim.
- **Faces:** simple and expressive, readable at thumbnail size: white eye + a big dark pupil + 2 highlights; lids and brows carry the feeling
  (inner brow ends up = ache / hope, outer lid corners droop = sad); a blue water line + one tear drop for tears; soft blush; a small mouth. Any age or look, same face construction.
- **Framing:** one character close + centred (chest-up) on emotional beats; the face at ~0.35-0.55 of the height, out of the caption band (0.6-0.72) and the app UI
  (top 8%, right 11% below 0.4, bottom 20%). Simple backgrounds, one vanishing point, lots of empty space (edge busyness ~6%).
- **Frame 0:** the premise in one plain line at the top: Inter Display 900, ~88 px, dark ink `#23313b`, the love-object word in the red, no box, no shadow, starting at 8.8% height.
- **Finish:** grain 0.03, vignette 0.06. Fonts: Inter Display + Inter (ship the OFL font files with the first episode so the PC render matches).
- **Render:** canvas 2D at 2x: `node lab/styles/shoot.mjs <file>` -> `lab/styles/stills/<file>.jpg`.
