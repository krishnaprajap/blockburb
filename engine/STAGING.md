# STAGING cheat sheet (read this instead of main.js / showcase.js / props.js)
Measured facts for staging shots in the locked town. Never guess these. X = SHOW.SX = -4000. Template episode: **`engine/template/story.js`** (uses the shared toolkit `engine/web/eplib.js`: `begin(f, A)` gives
H.hook / H.phone / H.issue / H.card / H.tag / H.devShot / H.night / H.day / H.sunset / H.dawn / H.bedroom / H.frozen / H.windows / H.duvet /
H.lieInBed / H.hatLift / H.cam). Write only the shots.

## Characters (rig facts)
- Height about 5.3. **Full width with arms = about 3.9** (hands hang about 1.5 from the body centre). Shock pose spreads hands about 2.4 out.
- `ry = 0` faces **+z**. At ry 0 the character's **LEFT arm is on world -x** (at ry = PI, left is +x).
- Arm inward (toward the body): **shLZ +**, **shRZ -**. Outward (shock): shLZ -, shRZ +.
- Spacing: two people standing side by side >= 3.6 apart (>= 3.7 if both turn toward camera). Two people sitting side by side do NOT fit on a
  benchS (4.6 wide): **one sitter per bench**, the other stands by its end. Two sitters on the dock: 3.1 apart AND staggered 1.7 in depth (dock widened to 7.6 on 3 Dec, both sit fully on the planks).
- Sit on a seat: `POSES.sit()`, root y = seat top - 2.0. Legs-out sit (dock, floor, bed): `A.bedSit`, root y = surface - 1.65.
- Blink: `(f + k) % 97 > 92` so nobody blinks on frame 0.
- Frame 0 star (2-second test, 10 Dec 2026): the strange thing + the reacting face go in checks.txt (`star prop:<name> 0`, `star <who> 0`; a UI panel's
  name = its `W.ov` key). Head-following panels clamp near the top, under the hook text, or leave the frame (Ep05's battery): the gate's star rule catches it.
- A pose that moves an arm across the body or toward a neighbour: run the exact clip check before rendering.

## STYLE 2 helpers (6 Dec 2026, `hq/STYLE-GUIDE.md`): use on EVERY shot of a new episode (episode.json `"style": 2`)
TOWN Ep07+: bright, saturated daylight by default (`H.day()` + `H.mood("day")`, owner 11 Dec 2026; the day mood's grade is expo 0.96 / vig 0.26: raise `S.grade` expo + sat,
lower vig until the stills' mean luma is ~130, theirs 136; dark only where the story goes dark) + `hq/STYLE-GUIDE.md` "goopie.yt: the picture" (~36 shots in 58 s, push-ins, the clue in frame by 2 s, a spectacle payoff + a comic close-up last).
- `H.move(f0, f1, pos, look, fov, { push: 0.08, drift: 0.8, rise: 0, fovTo, blur })`: the camera moves over the shot (push-in toward the look point,
  sideways drift, + = screen right), auto background blur focused on the look point (close shots blur more; `blur: 0` = none). The gate flags a still camera > 1 s.
- `H.mood("night" | "mystery" | "fear" | "amber" | "sunset" | "day")`: call AFTER `H.move` and after `H.night()/H.bedroom()/H.day()`.
  Sets the rim (back light, follows the camera), the front fill, the grade (exposure, vignette, tint) and glow on lights. `night/mystery/fear/sunset` also set the look.
  Raw fields if you need them: `S.grade = { expo, sat, vig, tint }` (multipliers on the look), `S.bloom` (0 = off), `S.bloomT` (threshold).
- Faces: `cry` (tears down the cheeks), `teary` (wet eyes) next to smile, grin, laugh, sad, angry, worried, shock, horror, smug, wink, suspicious, sleep.
- Measured on the bedroom (6 Dec): sitting Patch `A.bedSit` at (RX+9.5, 0.35, -9.6) with neckX 0.3 = head tilted down, so a camera above him sees only his beanie.
  Eye-level medium close-up: `H.move(f0, f1, [RX+7.4, 4.3, -2.6], [RX+9.5, 4.5, -9.6], 42)`. Night street MCU: `[X-11.0, 4.6, -19.0] -> [X-13.0, 4.6, -26]`, fov 46.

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
- 🔴 MEASURED (3 Dec 2026): west sidewalk slab x X-17..X-8, y 0.5 (the CURB EDGE is X-8, not X-9.5); road x X-8..X+8, y 0.01; east sidewalk X+8..X+17, y 0.5; cross street road z -68..-52. Lamps stand at X-9.5 ON the sidewalk. Anything at x between X-9.5 and X-8 is ON THE SIDEWALK (y 0.5). Shop fronts face +x at x X-23: CAFE z -32, PIZZA -18, BAKERY -4, BOOKS 10, TOYS 24.
- Obstacles: lamps (X-9.5, z -26 / 4 / 34), vending machine (X-15, -11), bike (X-14, 3.5), bench (X-14, 17), hydrant (X-9.8, 18), bus stop (X+12.2, 9).
- 🔴 Town detail (6 Dec 2026, `engine/web/detail.js`, more obstacles): west fronts (x X-16): cafe sets z -31.4 / -42.2, chalkboards z -38.4 / -24.9 / -5.3,
  notice board (X-16.4, 2.6) facing +x, book cart z 9.6. West curb (X-8.9): parking meters z -44 -36 -14 -2 13.5 22.5 40 46, news boxes (X-9.4, 30).
  East curb (X+8.9): meters z -46 -32 -22 -16 2 18 32 40, news box (X+9.4, 15). East fronts (X+16.2): flower stand z 15.6, fruit stand z -17.5.
  String lights y 8.6-9.9 from lamp to lamp along both curbs (X±9.5). The middle lane X-15..X-10 (east X+10..X+15) stays free for staging.
  Elsewhere: manholes (Main St lanes X±4, Park Ave z CZ±4), drains (X±7.35); house street bins (X-18.4, lot z-11.9 / east X+18.4, lot z+11.9),
  flower beds (X-23.5, lot z+6.2 and z-0.2), a gnome (X-22, -130.4); plaza pigeons (FX+7.2, FZ+0.6); picnic tables (X-62, -88) (X-80, -92);
  ducks (X-92, -157) (X-111, -165), lily pads (X-122, -160), reeds (X-84.8, -145.9) (X-128, -151.1); roof units (shop roofs, y 20.8); school sign (X-40, CZ+9.9).
- Spots used: Patch (X-13.5, -26) with phone, cam (X-10.8, 5.4, -17.2) -> (X-12.3, 4.1, -26). Two talking at PIZZA: Patch (X-14.9, -17.2, ry PI/2-0.5),
  Sam (X-11.2, -17.2, ry -PI/2+0.5), cam (X-11.4, 5.8, -5.5) -> (X-13.05, 4.7, -17.2) (clears the vending machine). Street wide: cam (X-10.2, 6.2, 9) -> (X-14, 3.8, -10).
### Lake dock (park, north-west)
- Lake centre (X-100, -172), radii 40 x 26, water top y 0.15. Dock x X-103.8..X-96.2 (7.6 wide since 3 Dec 2026), planks z -149 (water end, edge -149.45) to -142 (shore), top y 1.025.
- Two sitters facing the water (ry PI, bedSit, root y -0.625): Grandpa (X-101.55, -147.6), Patch (X-98.6, -145.8).
- Cameras: from the water, wide, town + water tower behind (X-108.5, 4.3, -161) -> (X-99.5, 3.0, -148.5); front (X-102.6, 4.4, -158.4) -> (X-100, 3.2, -147.2);
  from behind toward the sunrise (X-101.4, 5.0, -135.5) -> (X-100, 2.6, -162). Dawn light: look "dusk", sunFrom [-10, 22, -90].
### Developer's office (sets.js, x = -7000): copy the dev block from v1.02 story.js (step back FIRST, then drop arms, then turn).
### Overlap fix (2 Dec 2026): east house at z -88 removed (was inside the town hall), gas station car now at (X+58.5, -34), room nightstand at RX+4.3, bookshelf RX+0, park trees moved off the gazebo/bench area. Run `node engine/overlapcheck.mjs` after any town change.
### Patch's house (north-west lot, measured 3 Dec 2026 for v1.03)
- House lot at (X-30, z -112), faces +x (Main St). House body centre (X-30, -109) = `H.houseIs(w, X - 30, -109)` for its windows. No car on the driveway.
- Front door (X-25.5, z -109); front path z -109 from the door to the sidewalk (x X-19.5). Windows on the front (x X-25.4): ground y 4.4, upper y 10, at z -105.4 / -112.6.
- Other west houses: lots at z -88 / -136 / -160 / -184 (same layout, house body z = lot z + 3). Mailboxes at (X-15.6, lot z - 6). Lamps (X-9.5, z -100 / -148 / -196).
- Someone on the path looking up at the window: (X-20.6, 0, -111.2), ry -PI/2+0.22, neckX -0.38. Cam that works (frame 0 of v1.03): (X-14.2, 3.0, -105.4) -> (X-22.6, 7.2, -111.8), fov 52.
- Two at the front door facing each other: Patch (X-24.6, 0, -109, ry PI/2), other (X-20.2, 0, -109, ry -PI/2). Cam (X-13.6, 3.4, -99.6) -> (X-22.2, 5.4, -109.2), fov 52.
- Hat tip (shadow): arm shRX -2.95, shRZ -0.25, elR -0.55 + `H.hatLift(k)` (hat up 1.3, tilted). Facing -x, the RIGHT arm is the +z side.
### North sidewalk walk (houses on the left)
- Walk at x X-12.8, y 0.5, ry 0 (toward +z), speed 0.3/frame. Clear of mailboxes (X-15.6) and lamps (X-9.5). Look at the houses: neckY + (positive = toward -x here).
- Cam ahead, low: (X-10.4, 5.0, z+19) -> (X-14.0, 3.6, z+4), fov 50. Side-on: (X-2.5, 4.6, z+16) -> (X-15, 4.0, z+8), fov 52.
- Street of houses (windows): (X-7.4, 6.4, -76) -> (X-22, 5.0, -150), fov 48.
- Walking down the middle of the road (motion OFF = no traffic): Patch X-2.3, other X+1.9, ry 0, from z -142; cam (X+0.4, 4.6, z+14) -> (X-0.2, 3.9, z-2), fov 50.
### Town hall clock (11:59): cam (X+13.5, 4.0, -58) -> (X+40, 19, -93), fov 46 (from the east sidewalk, low).
### Main St night (shops): cam (X-10.2, 6.0, 9) -> (X-14, 3.8, -10), fov 52. Fountain plaza front: cam (FX+0.2, 7.0, FZ+30) -> (FX, 3.6, FZ-4), FX = X-55, FZ = CZ-48.
### Patch's bedroom (x = RX = -5000, measured 3 Dec 2026)
- Bed (bedS) centre (RX+9.5, -6.2), x RX+5.9..13.1, foot z -0.25, mattress top 2.0, pillows at the -z end. Nightstand (RX+4.3, -11.6). Bookshelf (RX+0, -12.8).
  Desk (RX-12.5, -3) + chair. Wardrobe (RX+13.4, 10). Window (night city view) on the back wall: centre (RX-7, 10, -13.95), 8 x 6, bottom y 7 (too high to look out of).
- Sitting up in bed (phone or scared): `A.bedSit` at (RX+9.5, 0.35, -9.6), ry 0. Phone cam: (RX+7.5, 7.4, 2.0) -> (RX+10.9, 4.3, -9.6), fov 50 + `H.phone(...)` at cx 0.5.
  Scared cam: (RX+5.2, 6.6, -2.0) -> (RX+9.5, 4.6, -9.6), fov 44.
- Lying awake/asleep: `H.lieInBed(CH.patch, face)` + `H.duvet([RX + 9.5, 3.45, -4.85])` (tucked to the chin, arms covered).
  Cam: (RX+3.4, 12.4, -3.6) -> (RX+9.1, 3.2, -9.9), fov 38. Allowed clip-check contact: prop@-4990.5,0.0,-6.2 (the bed) -> `ALLOW="prop@-4990.5,0.0,-6.2"`.
- Room light: `H.bedroom()` (lamp on, warm).
### Water tower (X-70, -122). Gazebo (X-100, -110). Town hall clock tower in the east (11:59).

## Overlays (screen space, cx/cy in -1..1, h = fraction of screen height)
- Hook text: cy 0.70, h 0.12 (below the app top bar; was 0.82 until 4 Dec 2026). Phone: cx 0.42, cy -0.2, h 0.5 (beside the character, never over a face). Issue card: cx -0.38, cy 0.72, h 0.18.
- End card: cy 0.34, h 0.2. Captions sit at about 71% down: keep panels out of 0.6-0.8 of the height.
- Captions burn in at 0.645-0.70 of the height (Anton, measured): keep faces out of 0.6-0.72. App UI: top 8%, right 11% below 0.4, bottom 20% (gate checks all).
- Counter tags follow heads automatically (v1.02 `tagOn`). Hide a tag when a panel would cover it.

## Models (reuse first; owner, 11 Dec 2026: every story gets its own looks, `hq/STYLE-GUIDE.md` 4)
- Cast looks = makeChar options (data): shirt, pants, skirt, hair, skin, cap, beanie, fedora, glasses, headphones, gloves, socks, shoes, sandals, hightops,
  mustache, stubble, freckles, belly, plaster, lanyard, anime, girl. The first staging chat that dresses a cast writes each option's format here (one line
  each), so no chat reads blocky.js again. Hex: locked face + hair, clothes per story.
- CC0 models: per episode `/ep/<name>.glb` via `GLTFLoader` (TOWN-TEST 1: monster.glb); shared ones in `engine/web/models/` + LICENSE.txt. List each here
  (name, source, scale to 1 m = 3.1 units). None shared yet. The owner downloads them when the script chat asks (after the script's OK); simple shapes
  are built as kit pieces instead.
- Kit pieces (new code, reused; e.g. pile, printed box, shell, bag): none yet. Add each here (name + its one-line call).

## Token-saving workflow (every episode)
1. Voice in: `python3 $E/voice.py <uploaded wav>` (in the episode folder) = voice.wav + words.json (script spelling) + mouth + captions,
   and it prints every word with its FRAME number + the suggested END. Plan the shots from that printout.
2. Copy `engine/template/story.js`, write only the shots. Use the places above; never read engine files to find coordinates. New place = measure once, add here.
3. `bash $E/stills.sh "0,80,..."` (one frame per shot) = stills with the real captions + app UI zones (`work/sheet.jpg`) + the GATE (`engine/gate.sh`: every check, see `hq/MISTAKES.md`).
   Look at the sheet, fix everything you see yourself, repeat, then show the owner.
4. Audio: copy `engine/template/audio.py` to `audio_vXXX.py` (music = the channel track via `bed()`, owner 4 Dec 2026, + the SFX library), set NF, where the music plays/stops and the cue frames; synth only as stings in its silences; pitched SFX via `in_key()`. Older episodes' audio files have their own synth scores: borrow SFX from them, never their music. Write `episode.json` (title, frames, seconds, audio).
5. The owner renders with ONE command on their PC: `.\render.cmd eu\episodes\<id>` (render + audio + mix + finish + push). Cloud fallback: 4 parallel ranges.
### Measured for v1.04 (3 Dec 2026)
- Main St has a PARKED blue car in the road at (X-4, z 24): no road action there. Kids/ball/truck scenes: the north street road at z about -127 (clear).
- Patch alone near the PIZZA shop with an arm raised: stand at (X-12.6, -17.2) (at X-14.9 the raised arm hits the awning). Cam from the north (X-11.0, 5.4, -27.8) -> (X-11.0, 4.8, -17.2), Patch ry 2.87.
- Cameras south of z -8 looking north-west hit the vending machine (X-15, -11): look from the north instead.
- North street road scene (FZ = -127): cam in the road looking west at the kids/houses (X-0.5, 2.5, FZ+0.4) -> (X-12, 2.4, FZ); behind the kids toward an oncoming truck (X-4.2, 2.3, FZ+9) -> (X-6, 3.6, FZ-18);
  from the west lawn toward the road (X-23.6, 4.4, FZ+9) -> (X-12.4, 3.4, FZ+0.2), fov 54 (three people on the sidewalk + the road behind).
- Three walking abreast: 4.3 apart (3.6 clips the swinging arms).

## Pre-flight from TOWN Ep26 (21 Dec 2026): the gate took 4 rounds (1096 -> 169 -> 81 -> 0 problems). Do these BEFORE the first stills and it takes 1.
- **Stairs / slopes:** treads >= 1.8 deep as invisible flat ground boxes (`userData.ground`). On a stair a character `idle()`s (a walk cycle puts the front foot into the next riser). Never put the camera uphill of a climber (the steps hide the feet).
- **Held props:** push the holder's body 0.2-0.7 forward (+z in his own frame) so the prop clears the chest; a bag/box held UP = the forearm forward (`elR` about -0.45, `shRZ` 0.9-1.0) with the prop standing on it, never hugged to the belly. A second hand on a prop = the wrist's Box3 centre, measured per frame.
- **Close-ups:** `face()` at d >= 6.5-7 (fov 44). The head-cut check uses the head mesh's AABB, which grows when the head tilts or the camera is close: a "head cut" at d 5-6 is usually fixed by d 7 + a small push, not by moving the look point. A negative `ly` (-0.7 to -0.9) lifts the face out of the caption band (0.6-0.72).
- **Macros on a hand / small prop:** shoot top-down (camera 2.5-3 above, 1.5-2 in front) so the holder's head is entirely out of frame; a side macro half-cuts the head every time.
- **Crowds / runners:** at most 4 abreast, >= 4 apart, in fixed lanes; no `% length` wrap (a runner jumping back through the others = clips + a pop). Camera inside the street-lamp ring or the lamps cut the frame.
- **Interiors:** close all 4 walls even if 2 "never show": a camera at d 9 sat inside the wall and the frame went beige.
- **ExtrudeGeometry holes** (windows): inset them about 15 units from the outline; a hole that touches/crosses the outline is dropped silently. Check with one raycast through the hole (0 hits).
- **Beyond 3000 units:** the engine camera far is 3000. A wide that sees further sets `cam.far` (and `near` 2-5, else the road/grass flicker from depth precision) per shot in the reset block, adds fog, and a ground RING out to the horizon with no coplanar overlap (`clipcheck` void rays now follow `cam.far`). Put that ground in the room, never under a `hide()` group (the gate skips hidden meshes).
- **ACTION LINES = the hands + the prop in frame (owner, 21 Dec 2026: "cant see the dad peeling / cant see the mom cutting"; Ep26's first render failed on it):** a line that says someone DOES something (peels, cuts, sweeps, holds, points) is shot with `frame(a, b, [head, prop, board/point], { ry, el, band })` (Ep26 story.js: fits the box of the head + hands + prop into the frame), never `face()`. Raise the work to chest height (tables top about 2.9) so face + hands sit in one band; a close-up of the face only is for feeling lines. Check every action still: can a stranger with the sound off say what the person is doing?
- **Layered ground = flicker on the PC (Ep26: the hall floor at y 0 on the ground circle at y 0 flickered on the owner's graphics card; the cloud render drew it clean):** any floor, road, path, lake or patch lying on another surface sits a REAL gap above it (0.025+ close up, more far away); `onTop(mesh, n)` (polygonOffset) only helps, it is not enough (Ep26: a floor with -4 still lost to a 3200-wide ground disc for 3 frames). A shot that sees layered ground 300+ away raises the camera's near plane (1.5-5). A horizon ring meets the ground disc vertex to vertex (same segment count), never overlapping. The gate's z-fight check (clipcheck) flags two different-looking surfaces closer than the depth buffer can tell apart, polygonOffset or not.
- **Small props read as themselves:** a potato = a lumpy brown body with dark eyes (Ep26 `potGeo`), a pile = hundreds of instanced ones on a dome, never a smooth ellipsoid; a hero prop in a wide is scaled up (x1.8-2.4) until it reads.
- **Generated one-liners:** never an inline `//` mid-line (it swallowed `room.add(...)`, the far ground vanished): `/* */` or the comment at the end.
- **Fast loop:** `bash $E/preview.sh "f1,f2,..." 6` = the frames with captions + UI zones in `work/pv.jpg` (no gate, about 1 min); `FRAMES="..." FACES=1 node $E/clipcheck.mjs .` = the gate on just those frames. Full `stills.sh` / `gate.sh render` only when those are clean.

## GSAP + Motion (22 Dec 2026, optional, 3D + Flat Animation)
**The complete guide (every API, a starter to copy, rig, presets, new episode, limits): `engine/anim/GUIDE.md`.**
`import { track, springAt, gsap } from "/anim/index.js";` in story.js. Opt-in: an episode that doesn't import it is unchanged (same frames, same gate hash).
- `track({ y: 20 }, (tl, s) => tl.to(s, { y: 0, duration: 0.6, ease: "bounce.out" }))` once at the top of the file, then `const s = drop((f - F0) / 30)` in the shot and copy `s.y` onto the prop.
  Also: CustomEase, CustomBounce, CustomWiggle, EasePack, `motionPath` (a curve through points).
  Many objects: `track([{...}, {...}], (tl, all) => ...)` gives an array back.
- `springAt(t, from, to, { stiffness, damping })` = a Motion spring at t seconds.
- `import { keys, follow, flight, ride, legIK } from "/anim/kit.js";` keys = smooth poses that never pass their values; follow = weight (lag + overshoot, for arms, head, camera);
  flight = a plane/bird on a 3D curve (speed + banking by itself), ride = the same banking for any moving point; legIK = feet stay planted while the hips move.
- `import { bakeWorld } from "/anim/bake.js";` (3D only) = real physics worked out once, then read in any order. Squash takes 1 frame, never 0.
- **Acting + cartoon + camera (phase 2, 22 Dec 2026)**, all pure functions of time (options in each file's comments):
  `/anim/rig.js` = the whole body: `actor(CH.hex).set({ hy, cx, nx, Lx, st, hd, fL, handL ... })`, `perform([[t, pose], ...])` (weight + overshoot on every joint), `gait()` (walks/runs with planted feet), `mixPose`.
  `/anim/toon.js` = `squash boing elastic take timing` (shock takes, freezes + slow motion) and `stage(A)`: `dust ring debris crack sweat stars glow` (`fx.begin()` first, `S.ov.push(fx.end)` last).
  `/anim/cine.js` = `film({ blur, impact })` (motion blur on whips only: 7+ samples; ink impact frames), `path cut orbit dollyZoom shake handheld aim`, `lights(A, { spots, points })`.
  `/anim/monster.js` = `makeMonster(A, { fur, belly, horn, ground })` + `flesh()` (belly, tail, hands trail by themselves); `/anim/cloth.js` = `makeCloak(A)` (hood, folds, the hem follows the feet).
  An effect needs more sprites than there are = an error that says which number to raise (they are made up front: made on demand, a render that starts mid-video could sort them differently).
- Worked examples to copy from: `engine/anim/demos/` (1 a car with a character, 2 falling objects, 3 paper planes, 4 a leap that goes wrong, 5 a 174-block build, 6 the talent show, 7 the giant chase, 8 the visitor, 9 the same tools on other characters indoors).
  With cuts: `export const cuts = [seconds...]`, so the pop test knows a planned cut from a glitch. Low camera on the road: `A.camera.near = 1.2`
  (the grass lies 0.03 under the asphalt; with the default 0.2 the road flickers green).
  A shape whose points you move (ribbon, flag, cloth): `geometry.computeBoundingSphere()` every frame, or see-through layers sort by the first frame that was drawn.
- 🔴 Frames are drawn in any order: never `gsap.to()` / `Motion.animate()` that plays by itself, never GSAP's `random`. The gate rules (feet, clips, measured surfaces) still apply.
- Source + versions: `engine/anim/` (`npm ci && npm run build && npm test && npm run stress` after a change; the PC needs no npm). three stays r160: a newer one changes the locked looks.
  Not installed: `@gsap/react`, `lottie-react` (both need React; this project has none).
