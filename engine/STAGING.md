# STAGING cheat sheet (read this instead of main.js / showcase.js / props.js)
Measured facts for staging shots in the locked town. Never guess these. X = SHOW.SX = -4000. Template episode: `eu/episodes/v1.02-words/story.js`
(copy its helpers: counter tags, hook text, phone, issue card, end card, dev office, lamps, bench/dock placement).

## Characters (rig facts)
- Height about 5.3. **Full width with arms = about 3.9** (hands hang about 1.5 from the body centre). Shock pose spreads hands about 2.4 out.
- `ry = 0` faces **+z**. At ry 0 the character's **LEFT arm is on world -x** (at ry = PI, left is +x).
- Arm inward (toward the body): **shLZ +**, **shRZ -**. Outward (shock): shLZ -, shRZ +.
- Spacing: two people standing side by side >= 3.6 apart (>= 3.7 if both turn toward camera). Two people sitting side by side do NOT fit on a
  benchS (4.6 wide): **one sitter per bench**, the other stands by its end. Two sitters on the dock: 3.1 apart AND staggered 1.7 in depth (dock widened to 7.6 on 3 Dec, both sit fully on the planks).
- Sit on a seat: `POSES.sit()`, root y = seat top - 2.0. Legs-out sit (dock, floor, bed): `A.bedSit`, root y = surface - 1.65.
- Blink: `(f + k) % 97 > 92` so nobody blinks on frame 0.
- A pose that moves an arm across the body or toward a neighbour: run the exact clip check before rendering.

## Camera rules (vertical 1080x1920)
- Visible width at distance d: about **0.53 x d** (fov 50), 0.59 x d (fov 56). Height about 0.93 x d.
- Two people side by side need visible width >= their spread + 4. One person medium shot: d 7-9. Two people: d 11-14. **Under 8 = too close.**
- Cameras about 5-6 up, looking at y 3.6-4.7 (higher look = people lower in frame, leaves room for tags and hook text at the top).
- Keep cameras off the driving lanes (|x - X| < 9) when motion is on.

## Places (measured)
### Fountain plaza bench (park)  `B = [X - 48.28, 0.3, -101.28]`, `BR = -3PI/4`
- Local to world: `x = B.x + lx*cos(BR) + lz*sin(BR)`, `z = B.z - lx*sin(BR) + lz*cos(BR)`. Local +z = the way the sitter faces (toward the fountain).
- Seat top y 1.965 -> sitter root y = -0.035 at local (0, 0.05), ry = BR. Patch standing by the end: local (-5.0, 1.2), y 0.3, ry = BR + 0.75.
- Fountain centre local (0, 9.5), basin radius 5.4, centre column up to y 7.75 (keep it out of frame; cameras over the basin are fine).
- Lamp post at local (4.5, -1.1). Town behind = looking from +lx/+lz toward -lx.
- Cameras that work (benchCam(lx, y, lz, lookLx, lookY, lookLz, fov)): wide two-shot (7.0, 6.0, 9.0 -> -2.2, 4.3, 0.5, 54); side (9.5, 5.4, 4.0 -> -2.4, 4.0, 0.6, 50);
  Grandpa alone (6.0, 5.0, 7.5 -> 0, 3.6, 0, 46); Patch with phone (1.4, 5.6, 8.2 -> -4.2, 4.3, 1.4, 48); front (4.0, 5.6, 10.5 -> -1.8, 4.0, 0.5, 50).
### Main St, west sidewalk (shops)
- Walkable x from X-17 to X-9.5 (curb), y 0.5. Shop fronts face +x at x X-23: CAFE z -32, PIZZA -18, BAKERY -4, BOOKS 10, TOYS 24.
- Obstacles: lamps (X-9.5, z -26 / 4 / 34), vending machine (X-15, -11), bike (X-14, 3.5), bench (X-14, 17), hydrant (X-9.8, 18), bus stop (X+12.2, 9).
- Spots used: Patch (X-13.5, -26) with phone, cam (X-10.8, 5.4, -17.2) -> (X-12.3, 4.1, -26). Two talking at PIZZA: Patch (X-14.9, -17.2, ry PI/2-0.5),
  Sam (X-11.2, -17.2, ry -PI/2+0.5), cam (X-11.4, 5.8, -5.5) -> (X-13.05, 4.7, -17.2) (clears the vending machine). Street wide: cam (X-10.2, 6.2, 9) -> (X-14, 3.8, -10).
### Lake dock (park, north-west)
- Lake centre (X-100, -172), radii 40 x 26, water top y 0.15. Dock x X-103.8..X-96.2 (7.6 wide since 3 Dec 2026), planks z -149 (water end, edge -149.45) to -142 (shore), top y 1.025.
- Two sitters facing the water (ry PI, bedSit, root y -0.625): Grandpa (X-101.55, -147.6), Patch (X-98.6, -145.8).
- Cameras: from the water, wide, town + water tower behind (X-108.5, 4.3, -161) -> (X-99.5, 3.0, -148.5); front (X-102.6, 4.4, -158.4) -> (X-100, 3.2, -147.2);
  from behind toward the sunrise (X-101.4, 5.0, -135.5) -> (X-100, 2.6, -162). Dawn light: look "dusk", sunFrom [-10, 22, -90].
### Developer's office (sets.js, x = -7000): copy the dev block from v1.02 story.js (step back FIRST, then drop arms, then turn).
### Overlap fix (2 Dec 2026): east house at z -88 removed (was inside the town hall), gas station car now at (X+58.5, -34), room nightstand at RX+4.3, bookshelf RX+0, park trees moved off the gazebo/bench area. Run `node engine/overlapcheck.mjs` after any town change.
### Water tower (X-70, -122). Gazebo (X-100, -110). Town hall clock tower in the east (11:59).

## Overlays (screen space, cx/cy in -1..1, h = fraction of screen height)
- Hook text: cy 0.82, h 0.12. Phone: cx 0.42, cy -0.2, h 0.5 (beside the character, never over a face). Issue card: cx -0.38, cy 0.72, h 0.18.
- End card: cy 0.34, h 0.2. Captions sit at about 71% down: keep panels out of 0.6-0.8 of the height.
- Counter tags follow heads automatically (v1.02 `tagOn`). Hide a tag when a panel would cover it.

## Token-saving workflow (every episode)
1. Copy v1.02 story.js, keep its helpers, change only the shots. Use the places above; do not read engine files to find coordinates.
2. A new place? Measure it ONCE, then add it here.
3. `node $E/verify.mjs .` then `EXACT=1 node $E/clipcheck.mjs .` (rotated boxes, no false alarms). Fix every hit.
4. ONE render call with one still per shot -> one contact sheet -> fix -> show the owner. No more than one fix round before showing.
5. Full render in 4 parallel ranges (`for r in 0-211 212-423 424-635 636-845; do RESUME=1 nohup node $E/render.mjs frames "$r" &`), then finish.sh in the background.
