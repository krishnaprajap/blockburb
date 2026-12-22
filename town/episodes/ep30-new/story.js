// EP30 The Monster That Waves: 14 shots cut to the voice (work/words.json), 20.7 s, hard cut on "Dad has never won."
// NEW STORY = edit 4 things: 1 the LOOKS   2 the SHOTS table (times, places, acts, faces, cameras)   3 END   4 "frames" + "seconds" in episode.json.
// Toolkit = engine/anim/GUIDE.md (never edit engine/ for an episode). Places are measured from the middle of Main St: x -8..8 = road, z + = towards the camera.
import { begin } from "/eplib.js";
import { actor, gait, perform } from "/anim/rig.js";
import { stage, take, smooth } from "/anim/toon.js";
import { film, cut, path, handheld, shake, aim } from "/anim/cine.js";
import { makeMonster, flesh } from "/anim/monster.js";
const PI = Math.PI, G = 0.01;                       // G = the road's height
export const END = 620;                              // 20.6 s: hard cut 0.4 s after the last word
film({});                                            // must run before the first frame

// ---------------- 1 LOOKS
const DAD = { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#ffcf2a", inner: "#ffffff" }, pants: { base: "#2f5fa8", denim: true }, shoes: "#f4f0e6", hair: { color: "#2a2420", style: "neat" } };
const MONSTER = { fur: "#ff7a1a", dark: "#c44a08", belly: "#fff3dc", stripe: "#8a1450", horn: "#fff6e0", iris: "#18c8b8", brows: "#5a0f38", spikes: 1, ground: G }, SIZE = 2.2;   // 1 = a person, 2.2 = 12 units tall, 4 = a giant

// ---------------- the ACTS to pick from (u = seconds since the shot started)
const sin = Math.sin;
const LEAN = perform([[0, { hz: 0, cx: 0, nx: 0, Lx: 0, Rx: 0, Lz: -0.08, Rz: 0.08, Le: -0.2, Re: -0.2 }], [0.25, { hz: 0.25, cx: -0.16, nx: -0.1, Lx: -0.6, Rx: -0.6, Lz: -0.7, Rz: 0.7, Le: -1.2, Re: -1.2 }], [1.6, { hz: 0, cx: 0.06, nx: 0, Lx: 0, Rx: 0, Lz: -0.2, Rz: 0.2, Le: -0.4, Re: -0.4 }]], { seconds: 8 });
const BEAT = (t) => sin(PI * (t - 332 / 30) / 0.6395);   // the song comes back at frame 332 (93.83 BPM): lowest point ON the beat
const STEP = gait({ stride: 4.4, duty: 0.58, lift: 0.7, bounce: 0.16, sway: 0.3, crouch: 0.12, twist: 0.2, width: 0.72 });   // the giant's heavy walk
const DADS = {
  idle: (u) => ({ hy: -0.03 + 0.03 * sin(u * 3), cx: 0.03 * sin(u * 3), nz: 0.05 * sin(u * 1.7), Lz: -0.12, Rz: 0.12, Le: -0.25, Re: -0.25 }),
  scared: (u) => { const r = take(u - 0.15, { size: 0.7, hold: 0.8 }); return { ...LEAN(u), up: r.up, st: r.st, hd: r.hd }; },
  panic: (u) => ({ hy: -0.08 + 0.05 * sin(u * 16), cx: 0.1, ny: 0.3 * sin(u * 7), Lx: -2.7 + 0.3 * sin(u * 24), Rx: -2.7 + 0.3 * sin(u * 24 + 2), Lz: -0.35, Rz: 0.35, Le: -0.4, Re: -0.4 }),
  cheer: (u) => ({ hy: -0.12 + 0.1 * sin(u * 9), hrz: 0.08 * sin(u * 4.5), nz: 0.1 * sin(u * 4.5), Lx: -2.6, Rx: -2.6, Lz: -0.5 - 0.2 * sin(u * 9), Rz: 0.5 + 0.2 * sin(u * 9), Le: -0.3, Re: -0.3 }),
  wave: (u) => ({ hy: -0.05 + 0.05 * sin(u * 9), hrz: 0.04 * sin(u * 4.5), cz: 0.06 * sin(u * 4.5), nz: 0.1 * sin(u * 4.5), Lx: 0.1, Lz: -0.25, Le: -0.4, Rx: -0.2, Rz: 2.5 + 0.28 * sin(u * 14), Re: -0.35 }),
  frozen: (u) => ({ hy: -0.04, cx: -0.05, nx: -0.12, nz: 0.012 * sin(u * 60), Lx: 0.05, Rx: 0.05, Lz: -0.16, Rz: 0.16, Le: -0.1, Re: -0.1 }),
  soft: (u) => ({ hy: -0.03 + 0.02 * sin(u * 2), cx: 0.04, nx: -0.14, nz: 0.14 * smooth(u / 0.8), Lx: 0.05, Lz: -0.12, Le: -0.2, Rz: 0.12, Re: -0.2 }),
  lost: (u) => { const k = smooth(u / 0.35); return { hy: -0.1 - 0.12 * k, cx: 0.22 * k, nx: 0.12 * k, nz: 0.1 * k, Lx: 0.1 + 0.1 * sin(u * 3), Rx: 0.1 - 0.1 * sin(u * 3), Lz: -0.06, Rz: 0.06, Le: -0.1, Re: -0.1 }; },
  dance: (u, from) => { const b = BEAT(u + from); return { hy: -0.18 + 0.12 * Math.abs(b), hx: 0.22 * b, hrz: 0.12 * b, cz: -0.14 * b, nz: 0.12 * b, Lx: -1.0 - 0.5 * b, Rx: -1.0 + 0.5 * b, Lz: -0.35, Rz: 0.35, Le: -1.4, Re: -1.4 }; },
};
const HAPPY = { wide: 0.9, smile: 1, open: 0.45, teeth: 1 }, SMILE = { wide: 0.75, smile: 0.9, open: 0 }, arms = (l, r) => ({ hL: l, hR: r }), FEET = { fL: { x: -0.85, yaw: -0.2 }, fR: { x: 0.85, yaw: 0.2 } };
const ACTS = {
  idle: (u) => ({ hy: -0.1 + 0.05 * sin(u * 2.4), cx: 0.04 * sin(u * 2.4), nz: 0.06 * sin(u * 1.5), ...arms([-1.9, 1.7, 0.9], [1.9, 1.7, 0.9]), cL: 0.5, cR: 0.5, lid: 1, pupil: 0.6, mouth: SMILE, ...FEET }),
  wave: (u) => ({ ...ACTS.idle(u), nz: 0.12 * sin(u * 5), hrz: 0.05 * sin(u * 5), hR: [1.55 + 0.3 * sin(u * 10), 4.8, 1.1], cR: 0.1, mouth: HAPPY, jaw: 0.4, brow: 0.5 }),
  loom: (u) => { const k = smooth(u / 1.2); return { ...ACTS.idle(u), hy: -0.15 - 0.15 * k, hrx: 0.12 + 0.16 * k, cx: 0.16 * k, nx: 0.1 + 0.1 * k, look: [0, -0.7], pupil: 0.45, ang: 0.3, brow: 0.2, ...arms([-1.8, 1.8 + 0.8 * k, 1.5], [1.8, 1.8 + 0.8 * k, 1.5]), mouth: { wide: 0.7, smile: 0.1, open: 0.2, teeth: 1 } }; },
  walk: (u) => { const w = STEP(u * 10.5 / SIZE); return { ...ACTS.idle(u), hy: w.hy - 0.08, hx: w.hx, hrz: 1.4 * w.hrz, cy: w.cy, nx: 0.05, fL: { ...w.fL, x: -0.72 }, fR: { ...w.fR, x: 0.72 }, ...arms([-1.8, 1.7, 0.9 + 0.7 * sin(u * 7)], [1.8, 1.7, 0.9 - 0.7 * sin(u * 7)]), look: [0, -0.3], pupil: 0.5, ang: 0.25, mouth: { wide: 0.6, smile: -0.1, open: 0 } }; },
  stare: (u) => ({ ...ACTS.loom(1.2 + u * 0.4), hrx: 0.34, nz: 0.16 * smooth((u - 0.3) / 0.8), mouth: { wide: 0.5, smile: 0, open: 0 }, ...arms([-1.8, 1.6, 1.0], [1.8, 1.6, 1.0]) }),
  raise: (u) => { const k = smooth(u / 1.5); return { ...ACTS.stare(1), hrx: 0.34 - 0.3 * k, nx: 0.2 - 0.1 * k, ang: 0.35, hR: [1.8 + 0.7 * Math.sin(PI * k) - 0.1 * k, 1.6 + 3.3 * k, 1.0 - 0.2 * k], cR: 0.5 - 0.4 * k, hrz: -0.05 * k }; },
  tiny: (u) => ({ ...ACTS.idle(u), hrx: 0.1, nz: 0.16 * smooth(u / 0.4), hR: [1.5 + 0.28 * sin(u * 13), 4.6, 1.2], cR: 0.1 + 0.25 * Math.abs(sin(u * 13)), lid: 1.1, ang: -0.35, brow: 0.8, pupil: 0.85, look: [0, -0.45], mouth: { wide: 0.6, smile: 0.9 * smooth(u / 0.35), open: 0 } }),
  cry: (u) => { const k = smooth(u / 0.35), q = sin(u * 30) * 0.02 * k; return { ...ACTS.idle(u), hy: -0.15 + q, hrx: 0.1, nx: 0.05 + q, nz: 0.1 * sin(u * 3), ang: -0.7 * k - 0.2, brow: 0.9, lid: 0.85, low: 0.35 * k, pupil: 0.95, look: [0, -0.3], ...arms([-1.0, 2.4, 1.7], [1.0, 2.4, 1.7]), mouth: { wide: 0.6 + 0.15 * k, smile: -0.8, open: 0.45 * k, teeth: 1, wob: 0.6 * k }, jaw: 0.3 * k }; },
  sad: (u) => ({ ...ACTS.idle(u * 0.6), nx: 0.22, nz: 0.12, ang: -0.45, brow: 0.7, lid: 0.8, pupil: 0.85, look: [0, -0.4], mouth: { wide: 0.5, smile: -0.7, open: 0 } }),
  dance: (u, from) => { const b = BEAT(u + from); return { hy: -0.28 + 0.2 * Math.abs(b), hx: 0.22 * b, hrz: 0.12 * b, cz: -0.12 * b, nz: 0.14 * b, st: 1 + 0.04 * Math.abs(b), ...arms([-2.0, 3.0 + 1.3 * b, 1.2], [2.0, 3.0 - 1.3 * b, 1.2]), cL: 0.7, cR: 0.7, lid: 0.95, low: 0.3, pupil: 0.7, mouth: HAPPY, jaw: 0.5, ...FEET }; },
};

// ---------------- 2 THE SHOTS: from = second it starts · dad / mon = [act, x, z, ry, face?] (null = not in the shot) · cam = start -> end of the move (pos, look, fov) · hit = second of a camera shake
const F = (f) => f / 30;
const SHOTS = [
  { from: 0,      dad: ["panic", -2.0, 6.4, 0.1, "horror"],   mon: ["wave", 0.5, -1.5, -0.05],  cam: [[[0.2, 2.4, 20.5], [-0.1, 6.0, 0], 57], [[0.0, 2.6, 19.2], [-0.1, 6.1, 0], 57]] },   // "In this town, never wave at the monster."  FRAME 0
  { from: F(61),  dad: ["wave", -0.5, 5.2, 0.05, "laugh"],     mon: null,                        cam: [[[-1.6, 3.0, 17.4], [0, 4.7, 5], 52], [[-1.0, 3.2, 16.0], [0, 4.8, 5], 52]] },          // "This morning, my dad waved at it."
  { from: F(112), dad: ["wave", -1.5, 4.0, PI * 0.95, "smile"], mon: ["idle", 2.4, -18, -0.1],  cam: [[[0.2, 3.8, 18.4], [-0.2, 5.0, 0], 54], [[0.5, 4.1, 17.2], [-0.1, 5.0, 0], 54]] },          // "He thought it was our new neighbor."
  { from: F(150), dad: null,                                  mon: ["walk", 0, -18, 0], v: 10.5, cam: [[[2.6, 1.9, 13.0], [0, 6.0, -8], 58], [[1.6, 1.9, 15.5], [0, 6.6, -1], 60]], steps: true },   // "The monster walked straight up to him"
  { from: F(195), dad: ["frozen", -1.9, 5.4, PI * 0.8, "worried"], mon: ["stare", 1.2, -1.5, -0.4], cam: [[[3.0, 2.2, 18.6], [-0.7, 5.4, 0], 60], [[2.0, 2.4, 17.2], [-0.7, 5.6, 0], 60]] },    // "and stared for eleven minutes."
  { from: F(243), dad: ["frozen", 0, 5.2, 0, "shock"],        mon: null,                        cam: [[[-0.8, 4.4, 13.2], [0, 4.3, 5], 42], [[-0.5, 4.5, 11.8], [0, 4.4, 5], 41]] },                // "Dad froze."
  { from: F(272), dad: ["frozen", -1.9, 5.4, PI * 0.85, "worried"], mon: ["raise", 0.7, -1.5, -0.25], cam: [[[1.8, 1.8, 18.2], [-0.4, 5.6, 0], 60], [[1.0, 1.9, 17.0], [-0.2, 6.6, 0], 62]] },  // "Then it slowly raised one giant hand."
  { from: F(330), dad: null,                                  mon: ["tiny", -0.3, -1.5, 0],     cam: [[[-1.0, 5.2, 17.6], [0.5, 6.8, -1], 57], [[-0.5, 5.5, 16.2], [0.5, 7.0, -1], 57]] },             // "And waved back."
  { from: F(374), dad: null,                                  mon: ["cry", 0, -1.5, 0],         cam: [[[1.4, 6.0, 14.6], [0, 7.2, -1], 52], [[1.0, 6.3, 12.8], [0, 7.5, -1], 50]], tears: true },  // "Then it started crying."
  { from: F(418), dad: null,                                  mon: ["sad", 0, -12, 0.12], tears: true, cam: [[[-3.0, 3.2, 15.0], [0, 5.6, -10], 46], [[-2.0, 3.6, 16.6], [0, 5.8, -10], 46]] },            // "Nobody in this town had waved at him"
  { from: F(456), dad: ["soft", 0, 5.2, 0.1, "teary"],        mon: null,                        cam: [[[1.2, 4.2, 14.2], [0, 4.2, 5], 43], [[0.8, 4.3, 12.8], [0, 4.3, 5], 42]] },                  // "in forty years."
  { from: F(489), dad: ["cheer", -2.8, 5.0, 0.1, "laugh"],    mon: ["wave", 0.9, -1.5, -0.1],   cam: [[[0.6, 2.4, 19.8], [-0.3, 5.8, 0], 58], [[0.2, 2.6, 18.4], [-0.3, 5.9, 0], 58]] },            // "Now he's at our house every Sunday."
  { from: F(531), dad: ["dance", -2.8, 5.0, 0.15, "laugh"],   mon: ["dance", 1.3, -1.5, -0.1],  cam: [[[-0.6, 2.2, 19.0], [-0.4, 5.8, 0], 60], [[0.2, 2.4, 17.8], [-0.4, 5.9, 0], 60]], hit: 0.02 }, // "For the dance battle."
  { from: F(574), dad: ["lost", -1.6, 7.2, 0.1, "sad"],       mon: ["dance", 1.6, -1.5, -0.1],  cam: [[[0.4, 3.0, 19.4], [-0.3, 5.4, 0], 56], [[0.1, 3.3, 18.2], [-0.4, 5.3, 0], 55]] },             // "Dad has never won."  hard cut
];
export const cuts = SHOTS.slice(1).map((s) => s.from);
const FLESH = SHOTS.map((s, i) => s.mon && flesh((u) => ACTS[s.mon[0]](u, s.from), (SHOTS[i + 1] ? SHOTS[i + 1].from : END / 30) - s.from + 0.2));   // belly, hands and tail trail by themselves
const CAMS = SHOTS.map((s, i) => [s.from, path([[0, cam(s.cam[0])], [(SHOTS[i + 1] ? SHOTS[i + 1].from : END / 30) - s.from, cam(s.cam[1])]])]);
function cam([pos, look, fov]) { return { pos, look, fov }; }

// ---------------- the engine part: normally nothing to change below
let M = null;
export function shot(f, A) {
  const { CH, camera, makeChar, scene } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30;
  if (!M) { CH.edad = makeChar(DAD); scene.add(CH.edad.root); M = { fx: stage(A), mon: makeMonster(A, MONSTER), tears: [] }; const seen = new Set();
    M.mon.root.traverse((o) => { if (!o.isMesh) return; const n = o.geometry.attributes.position; if (seen.has(n)) o.raycast = () => {}; seen.add(n); });
    const T = A.THREE, dm = new T.MeshStandardMaterial({ color: "#7fd4ff", roughness: 0.08, emissive: "#2a90d8", emissiveIntensity: 0.35 }), dg = new T.SphereGeometry(0.2, 16, 12); dg.scale(0.75, 1.25, 0.6); for (let i = 0; i < 8; i++) { const d = new T.Mesh(dg, dm); d.userData.nd = "skip"; d.visible = false; scene.add(d); M.tears.push(d); } }   // the gate tests one body layer, not every fur layer: same result, much faster
  const fx = M.fx, c = cut(CAMS, t), s = SHOTS[c.i], u = c.u; fx.begin(); camera.near = 1.2;
  H.day([-34, 50, 44], false); H.mood("day"); S.grade = { expo: 1.05, sat: 1.16, vig: 0.15 };
  CH.edad.root.visible = !!s.dad; M.mon.root.visible = !!s.mon;
  if (s.dad) { const [act, x, z, ry, face] = s.dad, { up = 0, ...p } = DADS[act](u, s.from); actor(CH.edad).set({ x: X + x, y: G + Math.max(0, up), z, ry, ...p, face, blink: H.blink(7) }); if (s.sweat) fx.sweat(u - 0.5, actor(CH.edad).head(), { every: 0.6, n: 4, ry: PI / 2 }); }
  if (s.mon) { const [, x, z, ry] = s.mon; const zz = z + (s.v || 0) * u, g = M.mon.set({ ...FLESH[c.i](u), x: X + x, y: G, z: zz, ry, s: SIZE });
    M.tears.forEach((d, i) => { const side = i % 2 ? 1 : -1, q = ((u * 1.3 + i / M.tears.length) % 1), on = s.tears && u > 0.3; d.visible = !!on; if (!on) return; const a = g.at("head", [side * (0.56 + 0.16 * q), 0.63 - 0.95 * q, 1.08 + 0.16 * Math.sin(PI * Math.min(1, q * 1.4))]); d.position.set(a[0], a[1], a[2]); }); }
  else M.tears.forEach((d) => (d.visible = false));
  if (s.steps) for (let i = 0; i < 3; i++) fx.dust(u - 0.2 - i * 0.46, [X + (i % 2 ? 1.6 : -1.6), G, -13.5 + i * 4.9], { size: 1.3, n: 12, seed: i + 3 });
  const k = c.fn(u); aim(S, { ...k, pos: [X + k.pos[0], k.pos[1], k.pos[2]], look: [X + k.look[0], k.look[1], k.look[2]] }, camera, [handheld(t, 0.6), ...(s.steps ? [shake(u, [[0.2, 0.35], [0.66, 0.4], [1.12, 0.5]])] : []), ...(s.hit ? [shake(u, [[s.hit, 0.4]])] : [])]);
  S.center = [X, 0, 0]; S.shadowR = 20; S.ov.push(fx.end); return S;
}
export const things = () => [];
