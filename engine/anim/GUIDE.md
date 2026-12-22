# The animation toolkit: complete guide

For anyone (or any chat) making an episode with it. Every signature here was read from the source, and the starter in section 2 is run by a test (section 9).
Places, coordinates and camera spots in the town: `engine/STAGING.md`. The gate and the owner's rules: `hq/MISTAKES.md`, `CLAUDE.md`. They all still apply.

**Contents**: 1 The one rule · 2 Starter story · 3 Character rig · 4 Animation controls · 5 Monster + cloak · 6 Effects + reactions · 7 Camera + light · 8 Presets to copy · 9 A new episode, step by step · 10 Limits

| File (`/anim/...`) | What it is | 3D engine | Flat Animation |
|---|---|---|---|
| `index.js` | GSAP + Motion read by time | yes | yes |
| `kit.js` | smooth keys, weight (`follow`), flight paths, leg IK | yes | yes |
| `rig.js` | full-body acting for the blocky characters | yes | no |
| `toon.js` | squash, reactions, comic timing, effects | yes | no |
| `cine.js` | camera moves, motion blur, impact frames, lights | yes | no |
| `monster.js` | a furry monster that acts | yes | no |
| `cloth.js` | a hooded cloak | yes | no |
| `bake.js` | physics worked out up front | yes | no |

Everything is opt-in: a story that imports nothing from `/anim` renders exactly as before.

---

## 1. The one rule
**A frame depends on its time and on nothing else.** Stills, the gate and the PC all draw frames in different orders.
- Every tool returns a function of time: make it ONCE (top of `story.js`, or inside `if (!M)`), then ask it for the value: `const p = ACT(t)`.
- Never: `gsap.to()` that plays by itself, `Motion.animate()`, `Math.random()`, `Date.now()`, a counter you add to every frame. For "random" use `rnd(n)` from `toon.js`.
- Units: 1 unit is about 32 cm (1 m = 3.1). Time in seconds, 30 frames a second. Angles in radians. y is up, characters face +z when `ry` is 0.
- Rotations: `nx` + = nod down, `cx` + = lean forward, `Lx`/`Rx` - = arm swings forward and up, `Le`/`Re` - = elbow bends.

## 2. Starter story (copy it, it runs)
A new character walks in, sees something, and jumps. New look, no toolkit change.

<!-- starter -->
```js
import { begin } from "/eplib.js";
import { actor, gait, perform, mixPose } from "/anim/rig.js";
import { stage, take, smooth } from "/anim/toon.js";
import { film, cut, path, handheld, shake, aim } from "/anim/cine.js";
const PI = Math.PI, G = 0.01, STOP = 2, SEE = 2.5, SEC = 5;      // G = the road's height
export const END = SEC * 30, cuts = [SEE - 0.1];                 // cuts = planned camera cuts, so the pop test knows them
film({});                                                        // must run before the first frame
const LOOK = { anime: { style: "man", iris: "#3f7d4a", brow: "#3a2618" }, skin: "#e2b088", stubble: true, shirt: { type: "hawaii", base: "#2fa3b5" }, pants: { base: "#5b4636" }, shoes: "#f4f4f2", hair: { color: "#3a2618", style: "swoop" } };
const WALK = gait({ stride: 4, bounce: 0.12, arms: 0.7 });
const ACT = perform([
  [0, { hz: 0, cx: 0, nx: 0, Lx: 0, Rx: 0, Lz: -0.08, Rz: 0.08, Le: -0.2, Re: -0.2 }],
  [0.5, { cx: 0.06, nx: 0.1 }],                                                                          // looks down at it
  [0.75, { hz: -0.25, cx: -0.18, nx: -0.05, Lx: -0.6, Rx: -0.6, Lz: -0.7, Rz: 0.7, Le: -1.2, Re: -1.2 }],  // jumps back
  [2.4, { hz: 0.1, cx: 0.12, nx: 0.05, Lx: 0, Rx: 0, Lz: -0.2, Rz: 0.2, Le: -0.4, Re: -0.4 }],
], { seconds: SEC });
let M = null;
export function shot(f, A) {
  const { CH, camera, makeChar, scene } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30;
  if (!M) { CH.neighbour = makeChar(LOOK); scene.add(CH.neighbour.root); M = { fx: stage(A) }; }         // built once
  const fx = M.fx, him = actor(CH.neighbour); fx.begin(); camera.near = 1.2;
  H.day([-34, 50, 44], false); H.mood("day"); S.grade = { expo: 1.05, sat: 1.14, vig: 0.2 };
  // where he is: he slows down and stops at z 0
  const left = 9 * Math.max(0, 1 - t / STOP) ** 2, w = WALK(-left), go = smooth((t - STOP + 0.45) / 0.45), r = take(t - SEE, { size: 0.7 });
  const close = (n, x, t0) => { const k = smooth((t - t0) / 0.24), a = w[n]; return { x: a.x + (x - a.x) * k, y: a.y * (1 - k) + 0.22 * Math.sin(PI * k), z: a.z * (1 - k), p: a.p * (1 - k) }; };
  him.set({ x: X, y: G + r.up, z: -left, ry: 0, ...mixPose(w, ACT(Math.max(0, t - STOP)), go), fL: close("fL", -0.5, STOP - 0.42), fR: close("fR", 0.5, STOP - 0.2), st: r.st, hd: r.hd, face: t < SEE ? "smile" : t < SEE + 0.17 ? "suspicious" : "shock", blink: H.blink(7) });
  fx.sweat(t - SEE - 0.3, him.head(), { every: 0.6, n: 4 }); fx.dust(t - SEE - 0.62, [X, G, 0], { size: 0.8, n: 10 });
  const cam = cut([[0, path([[0, { pos: [2.6, 2.4, 10], look: [0, 3.1, -4], fov: 50 }], [2.4, { pos: [2.2, 2.6, 8.6], look: [0, 3.2, 0], fov: 48 }]])], [SEE - 0.1, path([[0, { pos: [-1.2, 3.8, 7.4], look: [0, 4.0, 0], fov: 42 }], [2.6, { pos: [-0.9, 3.9, 6.6], look: [0, 4.1, 0], fov: 40 }]])]], t), c = cam.fn(cam.u);
  aim(S, { ...c, pos: [X + c.pos[0], c.pos[1], c.pos[2]], look: [X + c.look[0], c.look[1], c.look[2]] }, camera, [handheld(t, 0.6), shake(t, [[SEE + 0.2, 0.3]])]);
  S.center = [X, 0, 0]; S.shadowR = 16; S.ov.push(fx.end); return S;                                     // fx.end goes last
}
export const things = () => [];                                  // your own moving props, for the pop test
```
<!-- /starter -->

The order inside `shot` matters: `fx.begin()` (and `L.begin()` when you use lights) first, `aim(...)` near the end, `S.ov.push(fx.end)` last.

---

## 3. Character rig
**Make one.** A look is data, never new model code:
```js
CH.name = makeChar({ skin, anime: { style: "girl|boy|man|old", iris, brow }, shirt: { type, base, inner|tee|tie|collar }, pants: { base, denim, shorts, ripped }, shoes, hair: { color, style }, ...extras });
scene.add(CH.name.root);
```
- shirt `type`: suit hoodie cardigan bomber polo hawaii jacket zip layered cute · hair `style`: short long neat messy curls swoop
- extras: `mustache stubble freckles glasses belly fedora beanie headphones lanyard hightops girl`. Copy a full example from `OUTFITS` in `engine/web/blocky.js`.
- The locked cast is ready in `CH`: `hex patch grandpa shadow dev boss ava sam max kid`. To dress one differently make a copy: `makeChar({ ...OUTFITS.hex, shirt: {...} })`.

**Pose it.** `const a = actor(CH.name)` wraps any character; `a.set(pose)` every frame it is on screen. All names are optional; left out = standing.

| Pose name | What it does |
|---|---|
| `x y z ry` | where he stands, the way he faces |
| `tilt roll` | the whole body leans about the feet |
| `spin: [x, y, z]` | turns about the hips (in the air) |
| `hx hy hz` · `hrx hry hrz` | hips move (`hy` -0.4 = a crouch, the feet stay) · hips turn |
| `cx cy cz` · `nx ny nz` | chest · head (forward, turn, side) |
| `Lx Ly Lz Le Lw` / `Rx Ry Rz Re Rw` | shoulder x y z, elbow, wrist |
| `handL handR: [x, y, z]` | that hand goes to this WORLD point (IK). `poleL poleR` = which way the elbow points |
| `fL fR: { x, y, z, p, yaw, roll }` | where the sole is, from his own spot. `p` + = up on the toes, - = on the heel |
| `fL: { free: true, hx, hz, k, a }` | a leg in the air: hip, knee, ankle by angle |
| `st hd arm armL armR leg` | stretch of torso, head, arms, legs (1 = normal, the volume is kept) |
| `fistL fistR legMax` | hand size · how far a leg may stretch (1.12) |
| `face blink mouth` | the face |

- Faces: `smile laugh grin smug wink shock horror worried suspicious angry sad cry teary sleep`. Always act the face too: change it a few frames BEFORE the body.
- `a.head()` = world point of the head (for `sweat`, `stars`, the camera). `a.hand("R")` = middle of that hand, to put a prop in it.
- `a.reset()` puts everything back.
- Hold a prop: `const h = a.hand("R"); prop.position.set(...h); H.actor(prop);` (or `H.hold(prop, CH.x, "x")` from eplib, as before). To lift something with both hands, move the prop and give its sides to `handL` / `handR`.

## 4. Animation controls
**`perform([[time, pose], ...], { seconds, snap = 1, z = 1, late })` → `at(t)`** · pose to pose. Write only the main poses; each part has its own weight: hips lead, then chest, head, arms, hands.
`snap` 1.3 = quicker, 0.7 = heavier. `z` below 1 = more overshoot. `late: { nx: 0.1 }` = that part runs 0.1 s behind.

**`gait({ ... })` → `at(distance)`** · walk or run worked out from the DISTANCE travelled, so the planted foot never slides, at any speed.

| Option | Default | Meaning |
|---|---|---|
| `stride` | 3.6 | length of both steps |
| `duty` | 0.6 | share of the cycle a foot is down: 0.6 walk, 0.3-0.35 run (both feet in the air between) |
| `lift` `heel` | 0.5, 0.5 | how high the foot comes, how far the heel peels off |
| `bounce` `sway` `crouch` | 0.1, 0.12, 0.06 | hips up-down, side to side, how low |
| `lean` `twist` | 0.05, 0.14 | chest forward, shoulders against hips |
| `arms` `bend` | 0.6, 0.4 | arm swing, elbow bend |
| `width` | 0.42 | feet apart |

Stop a walk with a closing step for each foot (see `close` in the starter), not by fading to a standing pose: a fade slides the feet.

**`mixPose(a, b, k)`** · from pose a to pose b, k 0..1.

**`/anim/kit.js`**
- `keys([[t, { a: 1 }], ...], { late })` → `at(t)`: smooth numbers that never pass a key by themselves.
- `follow((t) => target, { seconds, f = 2, z = 0.5, r = 0 })` → `at(t)`: something that trails something else. `f` = speed, `z` < 1 = overshoot, `r` < 0 = goes the other way first.
- `flight([[x, y, z], ...], { speed = 16, gravity = 12, lift = 14, slowest })` → `at(t)` = `{ p, dir, up, done }`: a flyer that slows uphill and banks by itself. `ride((t) => [x, y, z], { seconds, from, lift })` = the same banking for any moving point.
- `legIK(forward, down)` = hip + knee angles when you pose a leg by hand with the old `placeChar`.

**`/anim/index.js`** (GSAP + Motion)
- `track({ y: 20 }, (tl, s) => tl.to(s, { y: 0, duration: 0.6, ease: "bounce.out" }))` → `at(t)`; an array of objects works too (stagger).
- `springAt(t, from, to, { stiffness = 200, damping = 12, mass = 1 })` = a number.
- Also exported: `gsap CustomEase CustomBounce CustomWiggle MotionPathPlugin Motion`.

**`/anim/bake.js`** · `bakeWorld({ seconds, ground, gravity = 30, bodies: [{ size: [w, h, d] | r, pos, vel, spin, mass, bounce, friction, start }], each })` → `{ at(i, t) = { p, q, v }, hits: [{ i, t, speed }] }`. Use the `hits` to time dust, squash and sound.

## 5. Monster + cloak
```js
M.mon = makeMonster(A, { fur: "#35c98a", dark: "#14785a", belly: "#f6ffd8", stripe: "#0d5a4a", horn: "#ff8fc0", iris: "#a04be0", brows: "#0b3d33", horns: 0.6, tusk: 0.6, spikes: 0, ground: 0 });
const ACT = flesh((t) => ({ hy: -0.1, hR: [1.4, 3, 1.6], mouth: { wide: 0.8, smile: 1, open: 0.3, teeth: 1 } }), SECONDS);   // at the top of the file
const g = M.mon.set({ ...ACT(u), x, y, z, ry, s: 1.15 });            // s = size: 1 = about as tall as a person, 2 = the default, 4+ = a giant
prop.position.set(...g.at("fiR", [-0.12, -0.3, 0.12])); H.actor(prop);   // in its right hand (fiL / fiR = fingers, wrL / wrR = wrists)
```
- Options: colours `fur dark belly stripe horn iris lid brows`; `horns tusk` = size, `stripes spikes` 0/1, `fuzz` fur length, `shells` fur layers, **`ground`** = height of the floor in the world (feet and belly press flat on it: always give it).
- Body names as in section 3, plus `sx sy sz` (spine), `hL hR` (hand to a point in the MONSTER's space; `handL handR` = world), `cL cR` finger curl 0..1, `tail`, `jaw`.
- Face: `mouth { open, wide, smile, teeth, tongue, o, y, skew }`, `look [x, y]`, `lid` 0 shut .. 1.2 wide, `low` lower lid (a real smile lifts it), `ang` angry (+) or worried (-), `brow`, `pupil`, `pop` (eyes out), `winkL winkR`.
- `flesh(poseFn, seconds, { hands, belly, tail, head, wag })` = secondary motion for free: hands trail, belly and tail keep going. 0 switches one off, 1.5 = more.
- Not on screen: `M.mon.root.visible = false`. It is our own design; never make it look like a famous one.

**Cloak**: `const K = makeCloak(A, { color, hem })`, then `K.set({ x, y, z, ry, t, speed, stride: pose.phase, lean, turn, crouch, hood, dark, feet: [fL, fR] })`; `K.hide()` when he is not there. `stride` = the `phase` that `gait` returns, `hood` 1 up .. 0 down, `dark` hides the face.

## 6. Effects + reactions (`/anim/toon.js`)
| Function | Use |
|---|---|
| `take(t, { size = 1, hold = 0.55 })` | the cartoon shock: shrinks, bursts out, quivers. → `{ st, hd, up, open, shake }`; put `st hd` in the pose, add `up` to `y`. `size` 0.4 = polite, 1 = huge |
| `timing([[storyTime, hold], ...])` | impact holds (0.07-0.13 s) + comic pauses (0.4-0.9 s): `const u = T.at(t)`; `T.screen(u)` = when a story moment is on screen (for sound) |
| `squash(k)` | → `[xz, y]` scale, volume kept. Apply it for 1-3 frames on a landing |
| `hits(t, [[time, strength]])` | the squash of several landings added up |
| `elastic(t, from, to, f, z)` · `boing(t, a, f, z)` · `wobble(t, a, f, decay)` | rubber-band move · ring after a hit · shiver |
| `chain((t) => [...], { n, seconds, f, z })` | tails, ears, straps: each link chases the one before |
| `eyePop(c, k, { look, shake, size })` | telescope eyes on a blocky head |
| `smooth(x)` `ramp(t, a, b)` `rnd(n)` | 0..1 eased · 0..1 straight · the same "random" for the same n |

`const fx = stage(A)` once. Then per frame, `t` = seconds since it started (negative = not yet, so no `if` needed):
```js
fx.dust(t, at,   { size = 1, n = 12, life = .7, color, dir, spread = 1.1, seed, up = 1, op = .85 })
fx.ring(t, at,   { size = 6, life = .38, color, op })            // shock ring on the ground
fx.debris(t, at, { n = 16, size = .3, speed = 11, color, life = 1.5, seed, g = 30, dir, spread, from = 0 })   // from = start outside whoever landed
fx.crack(t, at,  { size = 9, op, rot })
fx.sweat(t, head, { n = 5, size = .4, life = .55, every, seed, ry })      fx.stars(t, head, { n = 5, r = 1.35, size = .5, life = 9 })
fx.glow(at, size, color, op)
```
Two effects of one kind at once need different `seed`s. "Too many" error: raise that number, `stage(A, { puff: 300 })` (defaults: puff 220, ring 6, chunk 60, crack 6, drop 24, star 12, glow 110).

## 7. Camera + light (`/anim/cine.js`)
| Function | Use |
|---|---|
| `film({ blur, shutter = .5, impact, flash })` | once, top of the file. `blur: (f) => samples` (1 = off, 7+ on a fast hit or whip pan only: each sample is one more render of that frame). `impact: (f) => null or { x, y, mode: "ink" or "lines", k }` for 1-2 frames. `flash: (f) => null or [color, 0..1]` |
| `cut([[from, fn], ...], t)` | which shot is on: `{ i, u, from, to, fn }`, `u` = seconds since its cut |
| `path([[t, { pos, look, fov, roll }], ...])` | an eased crane or dolly move → `at(u)` |
| `orbit(center, r, angle, y, look)` | circle round something |
| `dollyZoom(subject, dir, width, dist)` | vertigo: animate `dist`, the subject keeps its size |
| `shake(t, [[time, strength], ...], { f, decay })` | a hit felt by the camera (0.2 step, 0.5 slam, 0.9 giant) |
| `handheld(t, k)` | a person holding it (k 0.5-1.6) |
| `aim(S, cam, camera, [moves], dof)` | writes it all into the shot; keeps `roll` |

- `camera.near = 1.2` for a low camera on the road, else the grass under it flickers through.
- Light: `const L = lights(A, { spots: 1, points: 1 })` once, `L.begin()` every frame, then `L.spot(0, { from, to, color, I, angle, soft, dist, decay })`, `L.point(0, { at, color, I, dist, decay })`, `L.shaft({ a, b, r0, r1, color, op })` (a visible beam).
  Strength: `I` 60-110 in a small room, 300-900 outdoors at night. The number of lights is fixed when you make it: never add one mid-video.

## 8. Presets to copy
Each one is used in a demo, so you can see it move.
```js
gait({ stride: 4, bounce: 0.12, arms: 0.7 })                                                              // relaxed walk (starter)
gait({ stride: 4.4, bounce: 0.16, arms: 0.9, sway: 0.2 })                                                 // cocky (demo 9, Sam)
gait({ stride: 3.6, bounce: 0.08, arms: 0.55, twist: 0.2 })                                               // light (demo 9, Ava)
gait({ stride: 3.9, bounce: 0.13, arms: 0.4, lean: -0.05, crouch: 0.12 })                                 // heavy, chest out (demo 9, Boss)
gait({ stride: 3.3, duty: 0.64, lift: 0.17, bounce: 0.07, lean: 0.03, arms: 0.1, bend: 0.12, twist: 0.08, sway: 0.16, crouch: 0.05, heel: 0.28 })   // quiet, uncanny (demo 8)
gait({ stride: 7.2, duty: 0.3, lift: 1.15, bounce: 0.26, lean: 0.34, arms: 1.25, bend: 1.45, twist: 0.3, sway: 0.1, crouch: 0.22, heel: 1.05 })      // running for his life (demo 7)

take(t, { size: 0.4 })   take(t, { size: 0.8, hold: 0.8 })   take(t, { size: 0.8, hold: 1.5 })           // polite · scared · frozen in horror
film({ blur: (f) => (f >= HIT - 3 && f < HIT ? 8 : 1) })                                                  // blur only on the 3 frames before a hit (demo 2)
aim(S, cam, camera, [handheld(t, 0.6), shake(t, [[HIT / 30, 0.5]])])                                      // calm camera that feels the hit
```
| I want | Copy from `engine/anim/demos/` |
|---|---|
| a car that arrives with weight | `1-arrival` |
| things that fall, squash, crack the road | `2-weight` |
| flyers, banking, a chase camera in the air | `3-flight` |
| anticipation, a jump, a fail | `4-leap` |
| many objects building something | `5-assemble` |
| dancing, a monster with comedy timing, judges, a spotlight | `6-dance` |
| a chase, a giant, impact frames, a dolly zoom | `7-chase` |
| suspense, night light, a cloak, a slow reveal | `8-visitor` |
| one performance shared by different characters, indoors | `9-reuse` |

## 9. A new episode, step by step
1. Copy `engine/template/story.js`, `audio.py`, `allow.txt`, `checks.txt` into `town/episodes/<id>/` (or `eu/`), add `episode.json`, exactly as before.
2. Import what you need from `/anim/...` (start from section 2). Keep `begin(f, A)`, the hook, the captions and `H.move` / `H.mood` rules. A shot with `aim()` must keep the camera moving: the gate still flags one that stands still.
3. Cast: a table of looks (section 3). Put each character's walk, reaction size and faces in the same table, as `demos/9-reuse/story.js` does.
4. Block it with `perform` + `gait`; then faces; then effects; blur and impact frames last.
5. Export `END`, `cuts` and `things` too, then run the order test on your episode:
```bash
cd engine/anim && node stress.mjs frames ../../../town/episodes/<id>
```
6. Look at it: `bash ../../../engine/stills.sh "0,30,60"` in the episode folder. This also runs the gate.
7. Intended contacts (a hug, a monster holding someone) go in `allow.txt` + `script.md`. The gate's clip check sees the monster as one resting box (section 10), so read those lines, look at the frame, then allow only that pair.
8. `bash ../../../engine/gate.sh render` GREEN, then `.\render.cmd town\episodes\<id>` on the PC. Nothing to install there.

**After changing the toolkit itself** (`engine/anim/*.js` is the source; `engine/web/anim` + `engine/flat/anim` are copies, never edit those):
```bash
cd engine/anim && npm ci && npm run build && npm test && for d in demos/*/; do node stress.mjs frames $(basename $d); done
```
Other checks: `node stress.mjs memory <demo>`, `node stress.mjs gsap`, `node stress.mjs perf`, and `node starter.mjs` (runs the starter in section 2 out of this file).

## 10. Limits
- **The gate's clip check cannot judge the monster or the cloak.** It treats them as solid resting boxes, so it reports contacts that are not there and can miss one that is. Look at those frames.
- In a hug or a tight grip, a body presses into the monster's belly fur: soft on purpose, not a real collision.
- `gait` is for flat ground. Stairs, curbs and slopes: give the feet by hand (`fL fR` with `y`).
- Blocky hands have no fingers: grips are "hand on the prop". Monster hands curl but do not wrap round a shape by themselves.
- `perform` and `flesh` work out the whole performance when the page opens: fine for minutes of video, but give `seconds` the real length.
- `rig`, `toon`, `cine`, `monster`, `cloth` are for the 3D engine. Flat Animation uses `index.js` + `kit.js`.
- Blur costs one full render per sample, the fur a few seconds a frame on the slow software renderer. Use blur on the hit only.
- One monster per `makeMonster`; several on screen work, but each costs its own fur.
- three.js stays at r160: a newer version changes the locked looks.
