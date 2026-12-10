// LAB-TEST 5 Iso Miniature: "1 Meter Every Night" (DRAFT: nothing is approved until the owner says so).
// The LAB style "Isometric Miniature" (lab/styles/iso.js: a tidy low-poly floating island town, pastel walls + roofs, layered soil, faceted rock,
// soft sun, tilt-shift blur, pastel sky) rebuilt INSIDE the shared renderer, so every gate check runs on it. Nothing in the engine changes:
//  - soft matte pastel materials (flat-shaded facets on rocks, roofs and tree crowns); looks "iso*" added to the engine's LOOKS at run time
//  - tilt-shift = the engine's depth of field, strong on the wide shots
//  - its own world on empty land (x 40000): the floating town (top y 142 = 46 m above the ground), the cloud bank under our edge,
//    the 90 floating steps (a helix that starts next to our front step) and Grandma's lake on the ground (y 0) at the bottom of the helix
//  - the soft rig of LAB-TEST 1-4 (blocky.js joint names) with a figurine face; every person is in CH, so clipcheck checks every one of them
// Real scale: 1 m = 3.1 units. The narrator (never named) is "ikid"; Grandpa "igpa", Grandma "igma", Mr. Okafor "iokafor", the football kid "ikick".
// Clouds are vapour (nd "hide": no clip, no hit). Intended poses (allow.txt + script.md): Grandpa sitting on the bench (dusk) and on a step,
// Mr. Okafor lying in his sleeping bag.
import { begin } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1736;   // "back." ends 57.26 s; hard cut at 57.87 s, no end card (it loops to frame 0: night, a meter of town going down)
const IX = 40000, U = 3.1, RISE = 1.55, ISY = 142.0, BANK = ISY - 91 * RISE;   // island top; one step = 0.5 m down; the lake bank under step 90 (y 0.95)
const SW = 2.9;   // a cut slab is 0.94 m wide (the saw takes a little), so neighbouring steps never touch
const XD = 4 * U;   // our house's east wall = the edge (local x)
const HR = 16, HCX = 13.95 + HR, HCZ = 3.1, HD = 2 * Math.asin(U / (2 * HR));   // the helix: radius, axis, angle per step (step 1 next to the front step)
const stepAt = (i) => { const th = Math.PI - (i - 1) * HD; return { x: HCX + HR * Math.cos(th), z: HCZ + HR * Math.sin(th), y: ISY - i * RISE, ry: Math.atan2(Math.sin(th), -Math.cos(th)), th }; };
const LAYK = 33;   // the flashback in "laid": night 34, step 34 goes down from step 33
const P0 = { front: [XD + U / 2, 0], mail: [XD + 1.5 * U, 0], bench: [XD + 2.5 * U, 0] };   // the 3 tiles in front of our door (local x, z)
let G = null;

// =================================================================================================== the shots
// stage({ f, G, S, H }) places people + props; cam(f, G) -> { pos, look, fov, o } (o: H.move options + center, keyA, keyH, fog, shadowR, blur)
// mood: night | day | dusk | dawn | room (indoor lamp) | storm (indoor, rain)
const L = (x, y, z) => [IX + x, y, z];
const SHOTS = [
  { id: "hook", f0: 0, f1: 70, mood: "night", st: 0,   // You lose 1 meter of town before 2.
    stage: ({ f, G }) => { G.town(f, { clock: [1, 59], sink: f }); G.hook(f); },
    cam: (f, G) => ({ pos: L(18.0, ISY + 5.5, 51.9), look: L(11.1, ISY + 1.2 - 0.6 * G.drop(f), 27.9), fov: 40, o: { push: 0.1, drift: 0.8, keyA: 0.9, center: L(6, 0, 22), shadowR: 40, blur: 4 } }) },
  { id: "hear", f0: 71, f1: 146, mood: "night", st: 0,   // But you never hear 1 land. Why?
    stage: ({ f, G }) => G.town(f, { clock: [1, 59], sink: f }),
    cam: (f, G) => ({ pos: L(21, ISY + 10, 50), look: L(11.1, Math.max(ISY - 3.5, ISY + 2.6 - G.drop(f)), 28), fov: 40, o: { push: 0.12, drift: -0.6, keyA: 0.9, center: L(10, 0, 26), shadowR: 40, blur: 4 } }) },
  { id: "edge", f0: 147, f1: 196, mood: "day", st: 0,   // Nobody buys edge houses.
    stage: ({ f, G }) => G.town(f, {}),
    cam: () => ({ pos: L(32, ISY + 4, -24), look: L(9.7, ISY + 5.2, -35.3), fov: 40, o: { push: 0.1, drift: 1.0, keyA: 0.7, center: L(6, 0, -36), shadowR: 40, blur: 3 } }) },
  { id: "welive", f0: 197, f1: 230, mood: "day", st: 0,   // We live in one.
    stage: ({ f, G }) => { G.town(f, {}); G.kidFront(f, "smile"); },
    cam: (f, G) => G.aim("ikid", 1.05, 13, 40, 0.44, 2.4, { push: 0.1, drift: 0.6, keyA: 0.7, blur: 3 }) },
  { id: "wont", f0: 231, f1: 262, mood: "day", st: 0,   // Grandpa won't move.
    stage: ({ f, G }) => { G.town(f, {}); G.gpaCross(f); },
    cam: (f, G) => G.aim("igpa", 1.2, 8.5, 36, 0.44, 0.6, { push: 0.1, drift: -0.5, keyA: 0.7 }) },
  { id: "view", f0: 263, f1: 301, mood: "night", st: 0,   // He likes the view. (the warm glow in the clouds = Grandma's lamp far below: a plant)
    stage: ({ f, G }) => { G.town(f, {}); G.gpaBench(f); },
    cam: () => ({ pos: L(14.4, ISY + 10.5, 3.6), look: L(23.6, ISY + 0.8, -0.4), fov: 48, o: { push: 0.1, drift: 0.5, keyA: 0.6, center: L(20, 0, 0), shadowR: 30, blur: 3 } }) },
  { id: "okafor", f0: 302, f1: 372, mood: "day", st: 0,   // Mr. Okafor's garden is 1 tomato.
    stage: ({ f, G }) => { G.town(f, {}); G.okafor(f, false); },
    cam: () => ({ pos: L(12.1, ISY + 2.6, 80.0), look: L(0.2, ISY + 1.0, 72.3), fov: 44, o: { push: 0.1, drift: 0.6, keyA: 0.7, center: L(1, 0, 73), shadowR: 24, blur: 3 } }) },
  { id: "sleeps", f0: 373, f1: 411, mood: "night", st: 0,   // He sleeps next to it.
    stage: ({ f, G }) => { G.town(f, {}); G.okafor(f, true); },
    cam: () => ({ pos: L(-8.2, ISY + 9.8, 76.4), look: L(-1.1, ISY + 2.9, 75.6), fov: 44, o: { push: 0.08, drift: 0.3, keyA: 0.6, center: L(1, 0, 76), shadowR: 20, expo: 0.82 } }) },
  { id: "pitch", f0: 412, f1: 474, mood: "day", st: 0,   // Our football pitch is 9 meters.
    stage: ({ f, G }) => { G.town(f, {}); G.pitch(f, 0); },
    cam: () => ({ pos: L(28.6, ISY + 20.9, -50.8), look: L(-3.7, ISY + 3.5, -84.5), fov: 48, o: { push: 0.1, drift: 0.6, keyA: 0.7, center: L(-8, 0, -86), shadowR: 40, blur: 4 } }) },
  { id: "kick", f0: 475, f1: 512, mood: "day", st: 0,   // Every kick's a goal.
    stage: ({ f, G }) => { G.town(f, {}); G.pitch(f, 1); },
    cam: () => ({ pos: L(22, ISY + 4.5, -83.5), look: L(-6, ISY + 2.4, -85.8), fov: 40, o: { push: 0.1, drift: 0.8, keyA: 0.6, center: L(-4, 0, -86), shadowR: 30 } }) },
  { id: "wheel", f0: 513, f1: 582, mood: "night", st: 0,   // At 1, Grandpa takes his wheelbarrow out.
    stage: ({ f, G }) => { G.town(f, { clock: [1, 0] }); G.gpaBarrow(f, 0); },
    cam: () => ({ pos: L(30, ISY + 4, 34), look: L(-8, ISY + 14, 8), fov: 50, o: { push: 0.12, drift: 0.8, keyA: 0.8, center: L(-2, 0, 16), shadowR: 40, blur: 3 } }) },
  { id: "exercise", f0: 583, f1: 635, mood: "night", st: 0,   // He calls it exercise.
    stage: ({ f, G }) => { G.town(f, { clock: [1, 2] }); G.gpaBarrow(f, 1); },
    cam: (f, G) => G.aim("igpa", G.ry("igpa") - 0.35, 9.5, 38, 0.44, 1.0, { push: 0.1, drift: 0.5, keyA: 0.7 }) },
  { id: "storm", f0: 636, f1: 678, mood: "storm", st: 0,   // Grandma fell in the storm. (her photo, with her lamp: a plant)
    stage: ({ f, G }) => G.kitchen(f, "storm"),
    cam: () => ({ pos: L(-2.5, ISY + 5.6, -2.5), look: L(-0.2, ISY + 6.3, -11.9), fov: 34, o: { push: 0.2, drift: 0.3, keyA: 0.5, center: L(0, 0, -8), shadowR: 18 } }) },
  { id: "teas", f0: 679, f1: 734, mood: "room", st: 0,   // He still makes 2 teas.
    stage: ({ f, G }) => G.kitchen(f, "teas"),
    cam: () => ({ pos: L(1.0, ISY + 3.1, -11.3), look: L(1.0, ISY + 3.1, -3), fov: 44, o: { push: 0.1, drift: 0.4, keyA: 0.6, center: L(1.5, 0, -4), shadowR: 18 } }) },
  { id: "n88", f0: 735, f1: 795, mood: "night", st: 1, day: "NIGHT 88",   // Night 88, our bench went.
    stage: ({ f, G }) => G.town(f, { going: ["bench", f - 735] }),
    cam: () => ({ pos: L(38, ISY + 9, -20), look: L(17, ISY - 3, 2), fov: 42, o: { push: 0.12, drift: 0.8, keyA: 0.8, center: L(16, 0, 0), shadowR: 30, blur: 3 } }) },
  { id: "n89", f0: 796, f1: 846, mood: "night", st: 2, day: "NIGHT 89",   // 89, our mailbox.
    stage: ({ f, G }) => G.town(f, { going: ["mail", f - 796] }),
    cam: () => ({ pos: L(36, ISY + 8, 22), look: L(14, ISY - 2, -1), fov: 42, o: { push: 0.12, drift: -0.8, keyA: 0.8, center: L(14, 0, 0), shadowR: 30, blur: 3 } }) },
  { id: "n90", f0: 847, f1: 912, mood: "night", st: 3, day: "NIGHT 90",   // Night 90, I followed him.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.follow(f); },
    cam: () => ({ pos: L(24, ISY + 5.2, 2.5), look: L(10.2, ISY + 4.4, 0), fov: 38, o: { push: 0.1, drift: 0.5, keyA: 0.8, center: L(10, 0, 0), shadowR: 20 } }) },
  { id: "saw", f0: 913, f1: 966, mood: "night", st: 3,   // He was sawing off the edge.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.saw(f); },
    cam: (f, G) => G.aim("igpa", -0.65, 6.5, 44, 0.24, 1.0, { lookX: 0.35, push: 0.12, drift: 0.4, keyA: 0.8 }) },
  { id: "carry", f0: 967, f1: 1039, mood: "night", st: 4,   // 1 meter, all his arms could carry.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.carryTop(f); },
    cam: (f, G) => G.aim("igpa", G.ry("igpa") + 0.3, 11, 40, 0.5, -1.0, { push: 0.1, drift: -0.6, keyA: 0.8 }) },
  { id: "floats", f0: 1040, f1: 1091, mood: "night", st: 4,   // Our whole town floats.
    stage: ({ f, G }) => G.town(f, { door: 1 }),
    cam: () => ({ pos: L(330, ISY - 25, 250), look: L(-40, ISY - 20, -10), fov: 40, o: { push: 0.12, drift: 6, keyA: 0.9, center: L(-40, 0, 0), shadowR: 140, blur: 2, fog: [600, 2000] } }) },
  { id: "nofell", f0: 1092, f1: 1139, mood: "night", st: 4,   // No meter ever fell.
    stage: ({ f, G }) => G.town(f, { door: 1 }),
    cam: () => ({ pos: L(70, ISY - 66, 30), look: L(28, ISY - 38, 2), fov: 46, o: { push: 0.12, drift: 2.0, rise: 3, keyA: 0.9, center: L(30, 0, 3), shadowR: 60, blur: 3, fog: [400, 1600] } }) },
  { id: "laid", f0: 1140, f1: 1195, mood: "night", st: 5,   // He laid each one on the air. (night 34: from step 33 he lets step 34 float into place)
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.lay(f); },
    cam: (f, G) => G.aim("igpa", G.ry("igpa") - 0.75, 16, 40, 0.3, 1.0, { lookX: 1.1, push: 0.1, drift: 0.6, keyA: 0.8 }) },
  { id: "steps", f0: 1196, f1: 1264, mood: "night", st: 4,   // 90 steps, down to his view.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.gmaCamp(f, "wait"); },
    cam: (f, G) => { const k = G.ss(G.ramp(f, 1196, 1264)), a = -2.0 + 0.9 * k, r = 58;
      return { pos: L(HCX + r * Math.cos(a), 92 - 50 * k, HCZ + r * Math.sin(a)), look: L(HCX, 24 - 18 * k, HCZ), fov: 46, o: { push: 0.05, drift: 0.5, keyA: 0.9, center: L(HCX, 0, HCZ), shadowR: 60, blur: 3, fog: [400, 1600] } }; } },
  { id: "lamp", f0: 1265, f1: 1295, mood: "night", st: 4,   // Grandma's lamp.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.gmaCamp(f, "lamp"); },
    cam: (f, G) => G.aim("igma", G.ry("igma") + 0.35, 9.5, 40, 0.46, -1.4, { lookX: 0.7, push: 0.12, drift: 0.2, keyA: 0.5 }) },
  { id: "lake", f0: 1296, f1: 1360, mood: "night", st: 4,   // She'd landed in a lake, and waited.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.gmaCamp(f, "wait"); },
    cam: () => ({ pos: L(HCX + 46, BANK + 9, HCZ + 40), look: L(HCX - 2, BANK + 13, HCZ - 6), fov: 46, o: { push: 0.1, drift: 1.2, keyA: 0.8, center: L(HCX, 0, HCZ), shadowR: 50, blur: 3, fog: [300, 1400] } }) },
  { id: "tea", f0: 1361, f1: 1409, mood: "night", st: 4,   // The second tea wasn't grief.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.gmaCamp(f, "tea"); },
    cam: (f, G) => G.aim("igma", G.ry("igma") - 0.4, 7, 36, 0.46, -0.3, { push: 0.12, drift: 0.4, keyA: 0.6 }) },
  { id: "expect", f0: 1410, f1: 1451, mood: "night", st: 4,   // He was expecting her.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.descend(f, 72, "tearsmile"); },
    cam: (f, G) => G.aim("igpa", G.ry("igpa") + 0.45, 9.5, 38, 0.4, -0.8, { push: 0.1, drift: 0.5, keyA: 0.7 }) },
  { id: "last", f0: 1452, f1: 1515, mood: "night", st: 4,   // The last step was our front step. (from behind + above: the WELCOME mat on it)
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.descend(f, 80, "strain"); },
    cam: (f, G) => G.aim("igpa", G.ry("igpa") + Math.PI - 0.5, 11, 40, 0.4, 6.0, { push: 0.1, drift: -0.6, keyA: 0.7 }) },
  { id: "arms", f0: 1516, f1: 1557, mood: "night", st: 4,   // His arms gave out.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.giveOut(f, false); },
    cam: (f, G) => G.aim("igpa", G.ry("igpa") + 0.35, 9, 38, 0.44, -1.5, { push: 0.12, drift: 0.4, keyA: 0.7 }) },
  { id: "mine", f0: 1558, f1: 1584, mood: "night", st: 4,   // Mine didn't.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.giveOut(f, true); },
    cam: (f, G) => G.aim("ikid", G.ry("ikid") + 0.4, 10.5, 40, 0.5, -0.6, { push: 0.14, drift: -0.4, keyA: 0.7 }) },
  { id: "echo1", f0: 1585, f1: 1642, mood: "dawn", st: 4,   // You lose 1 meter of town before 2.
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.finale(f, 0); },
    cam: (f, G) => { const t = G.ss(G.ramp(f, 1600, 1626));   // tilt down with the step: the kid lifting it, then the step landing on the air under him
      return { pos: L(17.66, 7.67, -7.35), look: L(31.2 - 0.6 * t, 7.6 - 2.5 * t, -12.82 - 0.05 * t), fov: 42, o: { push: 0.08, drift: 0.4, keyA: 0.6, center: L(31.2, 4.0, -12.8) } }; } },
  { id: "echo2", f0: 1643, f1: 1690, mood: "dawn", st: 6,   // We lost 90,
    stage: ({ f, G }) => { G.town(f, { door: 1 }); G.finale(f, 1); },
    cam: (f, G) => G.aimN(["igma", "igpa", "ikid"], G.outYaw(89) + Math.PI - 0.2, 11, 38, 0.47, 1.0, { push: 0.1, drift: -0.5, keyA: 0.6 }) },
  { id: "echo3", f0: 1691, f1: END - 1, mood: "dawn", st: 6,   // and got Grandma back. (hard cut)
    stage: ({ f, G }) => { G.town(f, { door: 1, clock: [6, 2], sea: false }); G.finale(f, 2); },
    cam: () => ({ pos: L(190, 100, -200), look: L(15, 60, 0), fov: 50, o: { push: 0.1, drift: 5, rise: 4, keyA: 0.8, center: L(0, 0, 0), shadowR: 150, blur: 2, fog: [600, 2200] } }) },
];

export function shot(f, A) {
  if (f >= END) return null;
  if (!G) G = build(A);
  const H = begin(f, A), S = H.S, sh = SHOTS.find((s) => f >= s.f0 && f <= s.f1);
  G.reset(f, H, sh);
  sh.stage({ f, G, S, H });
  if (sh.day) G.day(S, f, sh.day, sh.f0);
  G.cam(f, H, S, sh);
  return S;
}

// ============================================================================================================== build (once)
function build(A) {
  const { THREE, CH, W, scene, POSES, addPose, placeChar, ss, ramp } = A;
  const V3 = THREE.Vector3;
  // ---- the iso looks (added to the engine's table; nothing in the engine changes)
  const LOOKS = window.CHK.LOOKS;
  LOOKS.isonight = { top: "#1c2547", hor: "#55638f", ground: "#2a3150", fog: [0x46527c, 220, 900], env: LOOKS.night.env, hemi: [0x9fb0e6, 0x2b2f48, 0.9], sun: [0xc9d6ff, 1.5], expo: 1.0, sat: 0.95, tint: [0.96, 0.99, 1.06] };
  LOOKS.isoday = { top: "#8fbfe2", hor: "#eef2ee", ground: "#cfd8c4", fog: [0xe6edef, 300, 1400], env: LOOKS.day.env, hemi: [0xf3f7fb, 0xc9b9a6, 1.0], sun: [0xfff2e0, 2.7], expo: 1.0, sat: 1.0, tint: [1, 1, 1] };
  LOOKS.isodusk = { top: "#7c82c0", hor: "#ffc89e", ground: "#b8a0a0", fog: [0xf2c2a6, 260, 1200], env: LOOKS.sunset.env, hemi: [0xffd9c0, 0x7a6a8a, 0.9], sun: [0xffb487, 2.3], expo: 1.0, sat: 1.0, tint: [1.04, 0.99, 0.95] };
  LOOKS.isodawn = { top: "#7f9ad6", hor: "#ffc59a", ground: "#d6c2b6", fog: [0xf6dcc8, 300, 1400], env: LOOKS.sunset.env, hemi: [0xfff0e0, 0xb0a0a8, 1.0], sun: [0xffd6a6, 2.4], expo: 1.02, sat: 1.0, tint: [1.03, 1.0, 0.97] };
  LOOKS.isoroom = { top: "#26304f", hor: "#4b5a82", ground: "#2a3150", fog: [0x46527c, 400, 1200], env: LOOKS.night.env, hemi: [0xffe2c4, 0x3a3040, 0.55], sun: [0xffe0b8, 0.6], expo: 1.0, sat: 1.0, tint: [1.04, 1.0, 0.96] };
  LOOKS.isostorm = { top: "#161c33", hor: "#2e3756", ground: "#1c2033", fog: [0x2e3756, 400, 1200], env: LOOKS.night.env, hemi: [0x8fa0cc, 0x22222e, 0.45], sun: [0xa9b8e0, 0.5], expo: 1.0, sat: 0.92, tint: [0.95, 0.98, 1.06] };

  const cv = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y)), seg);
  const caps = (r, len, n = 18, seg = 18) => { const Lh = Math.PI * r + len, pts = [];
    for (let i = 0; i <= n; i++) { const d = (i / n) * Lh; let px, py;
      if (d < (Math.PI * r) / 2) { const a = d / r; px = Math.sin(a) * r; py = -len / 2 - Math.cos(a) * r; }
      else if (d < (Math.PI * r) / 2 + len) { px = r; py = -len / 2 + (d - (Math.PI * r) / 2); }
      else { const a = (d - (Math.PI * r) / 2 - len) / r; px = Math.cos(a) * r; py = len / 2 + Math.sin(a) * r; }
      pts.push(new THREE.Vector2(Math.max(px, 1e-4), py)); }
    return new THREE.LatheGeometry(pts, seg); };
  const rbox = (w, h, d, r, s = 3, q = 0.4) => { const g = new THREE.BoxGeometry(w, h, d, s * 2, s * 2, s * 2), p = g.attributes.position, n = g.attributes.normal;
    const map = (t, a) => { const k = (1 - q) * a, at = Math.abs(t); return Math.sign(t) * (at <= k ? (at * (a - r)) / k : a - r + ((at - k) / (a - k)) * r); };
    const v = new V3(), c = new V3(), hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
    for (let i = 0; i < p.count; i++) { v.set(map(p.getX(i), w / 2), map(p.getY(i), h / 2), map(p.getZ(i), d / 2));
      c.set(Math.max(-hw, Math.min(hw, v.x)), Math.max(-hh, Math.min(hh, v.y)), Math.max(-hd, Math.min(hd, v.z)));
      v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r); }
    return g; };
  // soft matte pastel materials (a miniature: painted resin + wood)
  const mat = (c, r = 0.85, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, envMapIntensity: 0.55, ...o });
  const fmat = (c, r = 0.9) => mat(c, r, { flatShading: true });
  const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, fog: false });
  const mesh = (geo, m, p = [0, 0, 0], par = null, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; o.userData.nd = "world"; if (par) par.add(o); return o; };
  const box = (w, h, d, c, p, par, cast = true) => mesh(new THREE.BoxGeometry(w, h, d), typeof c === "string" ? mat(c) : c, p, par, cast);
  const plane = (w, h, m, p, par, ry = 0, rx = 0) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, p, par, false); o.rotation.set(rx, ry, 0); return o; };
  const ink = (g, font, color, text, x, y, align = "left", maxW = 2000) => { g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = "middle"; g.fillText(text, x, y, maxW); };
  const HEAD = "Anton, sans-serif", BODY = "'Inter', 'DejaVu Sans', sans-serif";
  const NAVY = "#232c42", CREAM = "#f6efe2", CORAL = "#e2604a", YEL = "#f2c15a";

  // ---- the figurine face (painted on a 1024x512 sphere map, face centre at u 0.25 = the head's +z): bead eyes, small brows, a small mouth, blush
  function paintFace(x, s, expr, blink, gaze) {
    const fx = 256, ey = 288, gx = (gaze ?? 0) * 9;
    x.fillStyle = s.skin; x.fillRect(0, 0, 1024, 512);
    for (const sd of [-1, 1]) { const g = x.createRadialGradient(fx + sd * 98, 338, 2, fx + sd * 98, 338, 42); g.addColorStop(0, `rgba(238,120,110,${s.old ? 0.32 : 0.5})`); g.addColorStop(1, "rgba(238,120,110,0)"); x.fillStyle = g; x.fillRect(fx + sd * 98 - 46, 292, 92, 92); }
    x.lineCap = "round"; x.lineJoin = "round";
    if (s.old) { x.strokeStyle = "rgba(70,52,46,0.35)"; x.lineWidth = 3.5;
      for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(fx + sd * 30, 322); x.quadraticCurveTo(fx + sd * 44, 336, fx + sd * 38, 354); x.stroke();
        for (const a of [-1, 0, 1]) { x.beginPath(); x.moveTo(fx + sd * 92, ey + a * 9); x.lineTo(fx + sd * 106, ey + a * 15); x.stroke(); } }
      for (const y of [222, 236]) { x.beginPath(); x.moveTo(fx - 46, y); x.quadraticCurveTo(fx, y - 5, fx + 46, y); x.stroke(); } }
    const sad = expr === "sad" || expr === "teary", tear = expr === "teary" || expr === "tearsmile", happy = expr === "happy" || expr === "laugh";
    const wide = expr === "wide" || expr === "scream", sleep = expr === "sleep" || expr === "sleepsmile", tired = expr === "tired", strain = expr === "strain", huff = expr === "huff";
    const open = sleep ? 0 : blink > 0.5 ? 0 : blink > 0.2 ? 0.45 : tired ? 0.62 : strain ? 0.5 : huff ? 0.7 : 1;
    for (const sd of [-1, 1]) { const cx = fx + sd * 60, cy = ey;
      if (happy || open < 0.15 || strain) { x.strokeStyle = s.ink; x.lineWidth = 9; x.beginPath();
        if (happy) x.arc(cx, cy + 10, 17, Math.PI * 1.15, Math.PI * 1.85);
        else if (strain) { x.moveTo(cx - sd * 16, cy - 10); x.lineTo(cx + sd * 14, cy); x.lineTo(cx - sd * 16, cy + 10); }
        else x.arc(cx, cy - 12, 17, Math.PI * 0.18, Math.PI * 0.82);
        x.stroke(); }
      else { const ry = (wide ? 27 : 24) * open, rx = wide ? 19.5 : 17.5;
        x.fillStyle = s.ink; x.beginPath(); x.ellipse(cx + gx, cy, rx, ry, 0, 0, 7); x.fill();
        x.fillStyle = "#ffffff"; x.beginPath(); x.ellipse(cx + gx - 6, cy - ry * 0.42, 6.5, 6.5 * Math.min(1, open + 0.25), 0, 0, 7); x.fill();
        x.beginPath(); x.arc(cx + gx + 6.5, cy + ry * 0.38, 3, 0, 7); x.fill();
        if (open < 0.99) { x.fillStyle = s.skin; x.fillRect(cx - 26, cy - 34, 52, 34 - ry * 0.95); x.strokeStyle = s.ink; x.lineWidth = 5; x.beginPath(); x.moveTo(cx - 21, cy - ry * 0.95); x.lineTo(cx + 21, cy - ry * 0.95); x.stroke(); }
        if (tear) { x.fillStyle = "rgba(255,255,255,0.85)"; x.beginPath(); x.ellipse(cx + gx + 2, cy + ry * 0.62, 12, 4, 0, 0, 7); x.fill(); } }
      // brows: sad = inner end up, wide = both up, strain/huff = inner end down
      x.strokeStyle = s.brow; x.lineWidth = s.man ? 10 : 7; x.beginPath(); const by = ey - 44 - (wide ? 10 : 0), inn = cx - sd * 17, out = cx + sd * 17;
      const iy = by + (sad || tear ? -8 : strain || huff ? 8 : 0), oy = by + (sad || tear ? 4 : strain || huff ? -4 : -2);
      x.moveTo(inn, iy); x.quadraticCurveTo(cx, Math.min(iy, oy) - 5, out, oy); x.stroke(); }
    x.fillStyle = "rgba(150,90,80,0.55)"; x.beginPath(); x.ellipse(fx, 318, 5, 3.5, 0, 0, 7); x.fill();   // nose
    x.strokeStyle = s.lip; x.fillStyle = "#6a3a36"; x.lineWidth = 6; x.beginPath();
    if (expr === "laugh" || expr === "scream") { x.moveTo(fx - 18, 344); x.quadraticCurveTo(fx, 340, fx + 18, 344); x.quadraticCurveTo(fx, 380, fx - 18, 344); x.fill(); }
    else if (wide) { x.ellipse(fx, 352, 8, 10, 0, 0, 7); x.fill(); }
    else if (strain) { x.fillStyle = "#fbf6f0"; x.beginPath(); x.roundRect(fx - 16, 343, 32, 12, 5); x.fill(); x.stroke(); x.beginPath(); x.moveTo(fx - 14, 349); x.lineTo(fx + 14, 349); x.lineWidth = 2.5; x.stroke(); }
    else { const sm = expr === "smile" || happy ? 10 : expr === "tearsmile" || expr === "sleepsmile" || expr === "soft" ? 6 : sad ? -6 : huff ? -3 : 1, wd = expr === "smile" || happy ? 16 : 12;
      x.moveTo(fx - wd, 346 - sm * 0.25); x.quadraticCurveTo(fx, 346 + sm, fx + wd, 346 - sm * 0.25); x.stroke(); }
    if (s.mustache) { x.fillStyle = s.mustache; x.beginPath(); x.ellipse(fx - 16, 331, 20, 8, -0.22, 0, 7); x.ellipse(fx + 16, 331, 20, 8, 0.22, 0, 7); x.fill(); }
    if (tear) { const tx = fx + 62, ty = ey + 40; x.fillStyle = "rgba(225,240,252,0.95)"; x.beginPath(); x.moveTo(tx, ty - 12); x.quadraticCurveTo(tx + 8, ty + 2, tx, ty + 8); x.quadraticCurveTo(tx - 8, ty + 2, tx, ty - 12); x.fill(); }
  }

  // ---- the rig: blocky.js joint names, soft matte shapes (proportions from LAB-TEST 1, metres x k)
  // o: { h, body, coat, buttons, skirt, belly, hunch, skin, legs, shoe, sleeve, face, hair: "bob"|"short"|"bun"|"cap", hairC, capC, glasses, headS }
  function person0(o) {
    const k = ((o.h || 1.65) / 1.53) * U, M = (c) => (typeof c === "string" ? mat(c, 0.8) : c);
    const body = M(o.body), legs = M(o.legs || o.body), shoe = M(o.shoe || "#ece4da"), sleeve = M(o.sleeve || o.coat || o.body), skin = M(o.skin);
    const root = new THREE.Group(), hip = new THREE.Group(), HIPY = 0.7 * k; hip.position.y = HIPY; root.add(hip);
    const waist = new THREE.Group(); waist.position.y = 0.1 * k; hip.add(waist);
    const Lt = (pts) => lathe(pts.map(([r, y]) => [r * k, y * k]), 28);
    const bz = o.belly ? 0.86 : 0.7;
    const pelvis = mesh(Lt([[0, -0.08], [0.14, -0.07], [0.158, 0], [0.148, 0.1], [0.149, 0.16], [0, 0.16]]), legs, [0, 0, 0], hip); pelvis.scale.z = 0.72;
    mesh(Lt([[0, -0.02], [0.148, -0.01], [0.15, 0.12], [0.158, 0.22], [0.15, 0.29], [0.11, 0.335], [0.05, 0.36], [0, 0.365]]), body, [0, 0, 0], waist).scale.z = bz;
    let hem = null, skirt = null;
    if (o.skirt) { skirt = mesh(Lt([[0, -0.4], [0.25, -0.4], [0.205, -0.2], [0.175, -0.05], [0.16, 0.1], [0, 0.1]]), M(o.skirt), [0, 0, 0], hip); skirt.scale.z = 0.76; }
    if (o.coat) { const cm = M(o.coat);
      hem = mesh(Lt(o.skirt ? [[0, -0.2], [0.215, -0.2], [0.2, -0.08], [0.17, 0.06], [0.162, 0.16], [0, 0.16]] : [[0, -0.26], [0.19, -0.26], [0.178, -0.1], [0.163, 0.06], [0.162, 0.16], [0, 0.16]]), cm, [0, 0, 0], hip); hem.scale.z = 0.75;
      mesh(Lt([[0, 0.0], [0.163, 0.0], [0.162, 0.15], [0.168, 0.24], [0.158, 0.3], [0.118, 0.342], [0.05, 0.365], [0, 0.37]]), cm, [0, 0, 0], waist).scale.z = 0.75;
      if (o.buttons) for (const y of [0.05, 0.13, 0.21]) mesh(new THREE.SphereGeometry(0.015 * k, 10, 8), M(o.buttons), [0, y * k, 0.127 * k], waist); }
    const neck = new THREE.Group(); neck.position.y = 0.33 * k; waist.add(neck);
    mesh(new THREE.CylinderGeometry(0.038 * k, 0.044 * k, 0.1 * k, 14), skin, [0, 0.03 * k, 0], neck);
    const headG = new THREE.Group(); headG.position.y = 0.225 * k * (1 + ((o.headS || 1) - 1) * 0.75); headG.scale.setScalar(o.headS || 1); neck.add(headG);
    const hg = new THREE.SphereGeometry(0.17 * k, 48, 32), hp = hg.attributes.position;
    for (let i = 0; i < hp.count; i++) { const yy = hp.getY(i) / k; if (yy < -0.03) { const kk = 1 - 0.16 * Math.pow((-yy - 0.03) / 0.14, 1.5); hp.setX(i, hp.getX(i) * kk); hp.setZ(i, hp.getZ(i) * (1 - (1 - kk) * 0.3)); } }
    hg.computeVertexNormals();
    const faceC = cv(1024, 512, () => {}), faceT = tex(faceC);
    const head = mesh(hg, mat("#ffffff", 0.72, { map: faceT }), [0, 0, 0], headG); head.scale.set(1, 0.97, 0.96);
    let hairM = null;
    if (o.hair === "bob") {   // a bob with blunt bangs: an alpha-cut shell (lab/styles/white.js)
      const cut = tex(cv(1024, 512, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 1024, 512); x.fillStyle = "#000";
        x.beginPath(); x.moveTo(0, 384); for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * 1024, 384 - 50 * Math.pow(0.5 - 0.5 * Math.cos((u - 0.25) * Math.PI * 2), 1.2) + 4 * Math.sin(u * Math.PI * 48)); } x.lineTo(1024, 512); x.lineTo(0, 512); x.fill();
        x.beginPath(); x.moveTo(132, 640); x.lineTo(132, 262); x.quadraticCurveTo(132, 228, 166, 228); for (let i = 0; i <= 48; i++) { const t = i / 48; x.lineTo(166 + t * 180, 228 + 5 * Math.abs(Math.sin(t * Math.PI * 6.5))); } x.quadraticCurveTo(380, 228, 380, 262); x.lineTo(380, 640); x.fill(); }), false);
      const strands = tex(cv(1024, 512, (x) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, 1024, 512); const q = rng(5); for (let i = 0; i < 700; i++) { const u = q() * 1024; x.strokeStyle = q() < 0.5 ? "rgba(60,50,45,0.16)" : "rgba(255,255,255,0.4)"; x.lineWidth = 1 + q() * 2; x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + (q() - 0.5) * 30, 200, u + (q() - 0.5) * 20, 512); x.stroke(); } }));
      const shell = new THREE.SphereGeometry(0.184 * k, 64, 40), sp = shell.attributes.position;
      for (let i = 0; i < sp.count; i++) { const yy = sp.getY(i) / k; if (yy < 0.02) { const kk = 1 + Math.pow((0.02 - yy) / 0.13, 1.3) * 0.13; sp.setX(i, sp.getX(i) * kk); sp.setZ(i, sp.getZ(i) * kk); }
        const a = Math.atan2(sp.getZ(i), sp.getX(i)), w = 1 + (0.018 * Math.sin(a * 5) + 0.01 * Math.sin(a * 11 + 1)) * Math.min(1, Math.max(0, (0.12 - yy) / 0.12)); sp.setX(i, sp.getX(i) * w); sp.setZ(i, sp.getZ(i) * w); }
      shell.computeVertexNormals();
      hairM = mat(o.hairC, 0.6, { map: strands, alphaMap: cut, alphaTest: 0.5 });
      mesh(shell, hairM, [0, 0.012 * k, -0.008 * k], headG).scale.set(1, 0.98, 0.98);
      mesh(shell, mat(o.hairIn || "#3a2418", 0.8, { alphaMap: cut, alphaTest: 0.5, side: THREE.BackSide }), [0, 0.012 * k, -0.008 * k], headG).scale.set(1, 0.98, 0.98);
    } else if (o.hair) {   // short / bun / cap: a soft cap of hair over the back + top
      hairM = mat(o.hairC, 0.75);
      const sh = mesh(new THREE.SphereGeometry(0.179 * k, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), hairM, [0, 0.03 * k, -0.014 * k], headG); sh.rotation.x = -0.34;
      if (o.hair === "bun") { mesh(new THREE.SphereGeometry(0.085 * k, 24, 16), hairM, [0, 0.15 * k, -0.11 * k], headG).scale.set(1, 0.9, 0.9);
        const band = mesh(new THREE.TorusGeometry(0.06 * k, 0.012 * k, 8, 24), mat("#b98f9c", 0.6), [0, 0.105 * k, -0.075 * k], headG); band.rotation.x = 0.9; }
      if (o.hair === "cap") { const cm = M(o.capC);
        const crown = mesh(new THREE.SphereGeometry(0.188 * k, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.4), cm, [0, 0.035 * k, -0.01 * k], headG); crown.rotation.x = -0.18;
        const band = mesh(new THREE.CylinderGeometry(0.183 * k, 0.185 * k, 0.05 * k, 36, 1, true), cm, [0, 0.11 * k, -0.02 * k], headG); band.rotation.x = -0.18;
        const brim = mesh(new THREE.CylinderGeometry(0.13 * k, 0.13 * k, 0.014 * k, 28, 1, false, -Math.PI / 2, Math.PI), cm, [0, 0.1 * k, 0.152 * k], headG); brim.rotation.set(-0.12, Math.PI, 0); brim.scale.set(1, 1, 0.75); }
    }
    if (o.glasses) { const gm = mat(o.glasses, 0.4, { envMapIntensity: 0.8 });
      for (const sd of [-1, 1]) { mesh(new THREE.TorusGeometry(0.05 * k, 0.006 * k, 8, 28), gm, [sd * 0.068 * k, -0.018 * k, 0.168 * k], headG, false);
        const arm = mesh(new THREE.BoxGeometry(0.006 * k, 0.006 * k, 0.15 * k), gm, [sd * 0.15 * k, -0.01 * k, 0.09 * k], headG, false); arm.rotation.y = sd * -0.25; }
      mesh(new THREE.BoxGeometry(0.04 * k, 0.006 * k, 0.006 * k), gm, [0, -0.008 * k, 0.172 * k], headG, false); }
    const arm = (sd) => {
      const sh = new THREE.Group(); sh.position.set(sd * 0.17 * k, 0.28 * k, 0); waist.add(sh);
      mesh(caps(0.046 * k, 0.16 * k), sleeve, [0, -0.12 * k, 0], sh);
      const el = new THREE.Group(); el.position.y = -0.23 * k; sh.add(el);
      mesh(caps(0.04 * k, 0.15 * k), sleeve, [0, -0.11 * k, 0], el);
      const wr = new THREE.Group(); wr.position.y = -0.21 * k; el.add(wr);
      const hand = mesh(new THREE.SphereGeometry(0.045 * k, 14, 10), skin, [0, -0.035 * k, 0], wr);
      return { sh, el, wr, hand };
    };
    const leg = (sd) => {
      const hp2 = new THREE.Group(); hp2.position.set(sd * 0.075 * k, 0, 0); hip.add(hp2);
      mesh(caps(0.062 * k, 0.24 * k), legs, [0, -0.17 * k, 0], hp2);
      const kn = new THREE.Group(); kn.position.y = -0.33 * k; hp2.add(kn);
      mesh(caps(0.052 * k, 0.24 * k), legs, [0, -0.15 * k, 0], kn);
      const an = new THREE.Group(); an.position.y = -0.3 * k; kn.add(an);
      const sm = mesh(rbox(0.095 * k, 0.07 * k, 0.2 * k, 0.033 * k), shoe, [0, -0.035 * k, 0.035 * k], an); an.userData.shoe = sm;
      return { hp: hp2, kn, an };
    };
    const Lr = arm(-1), Rr = arm(1), LL = leg(-1), RL = leg(1);
    let faceKey = "";
    const C = { root, hip, waist, neck, headG, head, pelvis, L: Lr, R: Rr, LL, RL, k, HIPY, hairM, gaze: null,
      setFace(expr = "soft", blink = 0) { const key = expr + "|" + (blink > 0.5 ? 2 : blink > 0.2 ? 1 : 0) + "|" + C.gaze; if (key === faceKey) return; faceKey = key;
        const g = faceC.getContext("2d"); g.clearRect(0, 0, 1024, 512); paintFace(g, o.face, expr, blink, C.gaze); faceT.needsUpdate = true; },
      sitMode(on) { if (hem) hem.scale.y = on ? 0.42 : 1; if (skirt) skirt.scale.y = on ? 0.3 : 1; },
      pose(p = {}) { const v = (q) => p[q] || 0, h = o.hunch || 0;
        hip.position.set(v("sway"), HIPY + v("bob"), 0); waist.rotation.set(v("waistX") + h, v("waistY"), v("waistZ")); neck.rotation.set(v("neckX") - h * 0.6, v("neckY"), v("neckZ"));
        Lr.sh.rotation.set(v("shLX"), v("shLY"), v("shLZ") - 0.1); Rr.sh.rotation.set(v("shRX"), v("shRY"), v("shRZ") + 0.1);
        Lr.el.rotation.x = v("elL"); Rr.el.rotation.x = v("elR"); Lr.wr.rotation.x = v("wrL"); Rr.wr.rotation.x = v("wrR");
        LL.hp.rotation.set(v("hipLX"), 0, v("hipLZ")); RL.hp.rotation.set(v("hipRX"), 0, v("hipRZ"));
        LL.kn.rotation.x = v("knL"); RL.kn.rotation.x = v("knR"); LL.an.rotation.x = v("anL"); RL.an.rotation.x = v("anR"); },
    };
    C.pose({}); C.setFace("soft"); root.visible = false; scene.add(root);
    return C;
  }
  const FACE = (o = {}) => ({ skin: "#efc1a0", ink: "#2a2230", brow: "#4a3426", lip: "#9a5a50", ...o });
  const kid = person0({ h: 1.58, body: "#e8b84a", sleeve: "#e8b84a", legs: "#3e4a6a", skin: "#efc1a0", shoe: "#f4efe6", face: FACE({ brow: "#3a2418" }), hair: "bob", hairC: "#5a3626", hairIn: "#3a2418" }); CH.ikid = kid;
  const gpa = person0({ h: 1.7, body: "#efe7d6", coat: "#8fa284", sleeve: "#8fa284", buttons: "#5a4a3a", legs: "#5d6272", skin: "#e8b392", shoe: "#5a4a40", hunch: 0.07,
    face: FACE({ skin: "#e8b392", man: true, old: 1, brow: "#e9e4dc", mustache: "#efebe4" }), hair: "short", hairC: "#ebe7e0", glasses: "#4a4048" }); CH.igpa = gpa;
  const gma = person0({ h: 1.56, body: "#f2e6dc", coat: "#a99bc4", sleeve: "#a99bc4", buttons: "#f4efe6", skirt: "#6e6a8a", legs: "#e8b392", skin: "#e8b392", shoe: "#6a5a6a", hunch: 0.05,
    face: FACE({ skin: "#e8b392", old: 1, brow: "#e9e4dc" }), hair: "bun", hairC: "#efebe6", glasses: "#6a5a7a" }); CH.igma = gma;
  const oka = person0({ h: 1.78, body: "#e6d39a", coat: "#6f8f5f", sleeve: "#e6d39a", legs: "#6f8f5f", skin: "#8d5a43", shoe: "#4a3a30", belly: true,
    face: FACE({ skin: "#8d5a43", man: true, brow: "#1d1a1e", lip: "#5a3028", mustache: "#2a2224" }), hair: "cap", hairC: "#1d1a1e", capC: "#c9744f" }); CH.iokafor = oka;
  const kick = person0({ h: 1.42, body: "#d4553f", sleeve: "#d4553f", legs: "#f4f1ea", skin: "#c48a64", shoe: "#2a2a30", face: FACE({ skin: "#c48a64", brow: "#1d1a1e" }), hair: "short", hairC: "#1d1a1e" }); CH.ikick = kick;
  const ALL = [kid, gpa, gma, oka, kick];
  const SIT = { ...POSES.sit(), hipLX: -1.4, hipRX: -1.4, knL: 1.4, knR: 1.4 };   // sitting on a seat 1.2 high (0.39 m): the feet reach the floor

  // =========================================================================================== materials + textures
  const soilT = tex(cv(64, 256, (x) => { const cols = ["#8fb07a", "#cdb397", "#c2a68b", "#b69b82", "#a88c74"]; x.fillStyle = cols[1]; x.fillRect(0, 0, 64, 256);
    x.fillStyle = cols[0]; x.fillRect(0, 0, 64, 26); let y = 26;
    for (const i of [2, 3, 4]) { x.fillStyle = cols[i]; x.beginPath(); x.moveTo(0, 256); x.lineTo(0, y + 60); for (let q = 0; q <= 8; q++) x.lineTo(q * 8, y + 60 + Math.sin(q * 1.7 + i) * 4); x.lineTo(64, 256); x.fill(); y += 62; } }));
  const SOIL = mat("#ffffff", 0.95, { map: soilT }), GRASS = mat("#a9c690", 0.95), DIRT = mat("#9a8270", 0.95), ROCK = fmat("#aaa39a", 0.95);
  const SLABM = [SOIL, SOIL, GRASS, DIRT, SOIL, SOIL];
  const PATH = mat("#e6e0d5", 1), WOOD = mat("#a8825f", 0.8), WOODL = mat("#d6b690", 0.85), RED = mat("#d4553f", 0.7), WHITE = mat("#f4f1ea", 0.8);
  const WINM = [];   // window glass: blue by day, warm by night
  const winMat = () => { const m = mat("#9fb5c4", 0.25, { emissive: new THREE.Color("#ffcf8a"), emissiveIntensity: 0 }); WINM.push(m); return m; };
  const sign = (w, h, draw, bg = "#f4ede0", fr = "#2b2f3d") => tex(cv(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); draw(g); if (fr) { g.strokeStyle = fr; g.lineWidth = Math.max(8, w / 60); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); } }));
  const saleT = sign(512, 400, (g) => { ink(g, `120px ${HEAD}`, NAVY, "FOR SALE", 256, 120, "center", 470); ink(g, `200px ${HEAD}`, CORAL, "$1", 256, 285, "center", 470); });
  const matT = tex(cv(512, 512, (g) => { g.fillStyle = "#c9a26a"; g.fillRect(0, 0, 512, 512); const q = rng(4); g.fillStyle = "rgba(90,60,30,0.18)"; for (let i = 0; i < 900; i++) g.fillRect(q() * 512, q() * 512, 2, 6);
    g.strokeStyle = "#8a5a32"; g.lineWidth = 14; g.strokeRect(22, 22, 468, 468); ink(g, `96px ${HEAD}`, "#6a3a1e", "WELCOME", 256, 262, "center", 440); }));
  const scoreT = sign(1024, 420, (g) => { g.fillStyle = "#283044"; g.fillRect(0, 0, 1024, 420); ink(g, `70px ${HEAD}`, CREAM, "HOME", 250, 70, "center"); ink(g, `70px ${HEAD}`, CREAM, "AWAY", 774, 70, "center");
    ink(g, `230px ${HEAD}`, YEL, "212", 250, 260, "center", 420); ink(g, `230px ${HEAD}`, YEL, "209", 774, 260, "center", 420); ink(g, `160px ${HEAD}`, CREAM, ":", 512, 250, "center"); }, "#283044", "#5a6070");
  const clockT = tex(cv(512, 512, (g) => { g.fillStyle = "#fbf4e2"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.strokeStyle = "#3a3340"; g.lineWidth = 16; g.beginPath(); g.arc(256, 256, 238, 0, 7); g.stroke();
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 196 : 176; g.lineWidth = i % 3 ? 10 : 20; g.beginPath(); g.moveTo(256 + Math.sin(a) * r0, 256 - Math.cos(a) * r0); g.lineTo(256 + Math.sin(a) * 222, 256 - Math.cos(a) * 222); g.stroke(); } }));
  // Grandma's photo: Grandma holding her lamp on the bench at the edge, the sky behind
  const photoT = sign(400, 500, (g) => { const gr = g.createLinearGradient(0, 0, 0, 500); gr.addColorStop(0, "#9cc3e0"); gr.addColorStop(1, "#f6e2cc"); g.fillStyle = gr; g.fillRect(0, 0, 400, 500);
    g.fillStyle = "#a9c690"; g.fillRect(0, 400, 400, 100); g.fillStyle = "#a99bc4"; g.beginPath(); g.roundRect(130, 250, 140, 190, 40); g.fill();
    g.fillStyle = "#e8b392"; g.beginPath(); g.arc(200, 200, 58, 0, 7); g.fill(); g.fillStyle = "#efebe6"; g.beginPath(); g.arc(200, 160, 50, Math.PI, 0); g.fill(); g.beginPath(); g.arc(200, 118, 26, 0, 7); g.fill();
    g.fillStyle = "#2a2230"; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(200 + sd * 21, 202, 6, 8, 0, 0, 7); g.fill(); }
    g.strokeStyle = "#9a5a50"; g.lineWidth = 4; g.beginPath(); g.arc(200, 222, 14, 0.3, Math.PI - 0.3); g.stroke();
    g.fillStyle = "#ffd98a"; g.beginPath(); g.arc(298, 300, 26, 0, 7); g.fill(); g.strokeStyle = "#3a3340"; g.lineWidth = 6; g.strokeRect(278, 280, 40, 44); g.beginPath(); g.moveTo(298, 280); g.lineTo(298, 262); g.stroke(); }, "#9cc3e0", "#c9a26a");
  const rainT = tex(cv(256, 512, (g) => { g.fillStyle = "#26304a"; g.fillRect(0, 0, 256, 512); const q = rng(12); g.strokeStyle = "rgba(200,215,240,0.55)"; g.lineWidth = 2;
    for (let i = 0; i < 120; i++) { const x = q() * 256, y = q() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 26 + q() * 20); g.stroke(); } }));
  const dawnWinT = tex(cv(256, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#a9b8e0"); gr.addColorStop(0.7, "#ffd7b6"); gr.addColorStop(1, "#ffe9d0"); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
    g.fillStyle = "#fff6ea"; for (const [x, y, r] of [[60, 380, 40], [110, 370, 50], [170, 385, 36], [220, 360, 30]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }));

  // =========================================================================================== the floating town (x = IX)
  const world = new THREE.Group(); scene.add(world);
  const at = (o, x, y, z) => { o.position.set(IX + x, y, z); return o; };
  // the crust (1 m... the town's ground is a 0.5 m crust of grass + soil, 48 x 65 m), a soil skirt under it, faceted rock cones under that
  { const crust = mesh(rbox(150, RISE, 200, 0.6, 2), SLABM, [IX - 75, ISY - RISE / 2, 0], world); crust.userData.ground = true;
    const skirt = mesh(rbox(132, 7.4, 182, 2.4, 2), [SOIL, SOIL, DIRT, DIRT, SOIL, SOIL], [IX - 74, ISY - RISE - 3.7, 0], world); skirt.userData.kind = "island";
    const q = rng(21);
    const cone = (x, z, r, h) => { const g = new THREE.ConeGeometry(r, h, 11, 7, true); g.rotateX(Math.PI); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), rr = Math.hypot(vx, vz); if (rr < 1e-4 || vy > h / 2 - 0.01) continue; const s = 1 + (q() - 0.5) * 0.28; p.setXYZ(i, vx * s, vy + (q() - 0.5) * 2.5, vz * s); }
      g.computeVertexNormals(); const m = mesh(g, ROCK, [IX + x, ISY - RISE - 7.3 - h / 2, z], world); m.userData.kind = "island"; return m; };
    cone(-74, 0, 64, 92); cone(-60, -50, 40, 58); cone(-90, 52, 38, 54); cone(-30, 30, 30, 40); }
  // the jagged edge: one row per metre (z), each as long as the nights have left it (the bites are square: they were sawn)
  const ROWN = {};
  for (let j = -32; j <= 32; j++) { let n;
    if (j >= -4 && j <= 8) n = 4; else if (j === 9) n = 3; else if (j >= -14 && j <= -9) n = 3; else if (j >= -22 && j <= -17) n = 2; else if (j >= -31 && j <= -24) n = 2;
    else if (j >= 22 && j <= 26) n = 1; else n = [1, 2, 3, 2, 1, 3, 2, 4, 2, 3, 1, 2][(j + 64) % 12];
    if (Math.abs(j) === 32) n = 1; ROWN[j] = n;
    const len = n * U + 1.0, r = mesh(new THREE.BoxGeometry(len, RISE, U), SLABM, [IX + n * U - len / 2, ISY - RISE / 2, j * U], world); r.userData.ground = true; r.userData.kind = "edge"; }
  // a cut slab: origin = the middle of its top face (grass); deco(g) dresses it
  const SLABGEO = rbox(SW, RISE, SW, 0.08, 2);
  const slabG = (name, deco) => { const g = new THREE.Group(); g.userData.name = name; scene.add(g); const s = mesh(SLABGEO, SLABM, [0, -RISE / 2, 0], g); s.userData.ground = true; g.userData.slab = s; if (deco) deco(g); return g; };
  // streets + plaza
  const street = (x, z, w, d) => { const s = mesh(new THREE.BoxGeometry(w, 0.06, d), PATH, [IX + x, ISY + 0.03, z], world, false); s.userData.ground = true; };
  street(-22, 0, 9.3, 190); street(-80, 24, 110, 9.3); street(-80, -24, 110, 9.3); street(-10, 30, 16, 6); street(-10, -48, 16, 6);
  // houses: pastel walls, flat-shaded gable roofs, door, windows (warm at night)
  const roofGeo = (w, d, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.5, 0); s.lineTo(w / 2 + 0.5, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d + 1.0, bevelEnabled: false }); g.translate(0, 0, -(d + 1.0) / 2); return g; };
  function house(x, z, w, d, h, wall, roof, ry = 0, doorSide = 1) {
    const g = new THREE.Group(); g.position.set(IX + x, ISY, z); g.rotation.y = ry; world.add(g); g.userData.kind = "building";
    mesh(rbox(w, h, d, 0.3, 2), mat(wall, 0.9), [0, h / 2, 0], g); mesh(roofGeo(w, d, w * 0.36), fmat(roof, 0.8), [0, h, 0], g);
    box(2.8, 6.0, 0.2, "#7b6458", [0, 3.0, doorSide * (d / 2 + 0.1)], g, false);
    for (const s of [-1, 1]) { box(2.6, 2.8, 0.2, winMat(), [s * w * 0.27, h * 0.6, d / 2 + 0.1], g, false); box(2.6, 2.8, 0.2, winMat(), [s * w * 0.27, h * 0.6, -d / 2 - 0.1], g, false); }
    return g; }
  const walls = ["#f3ece0", "#e9dfd0", "#dbe3e6", "#efdad0", "#f1e6cf"], roofs = ["#c98a70", "#7e93a6", "#8c8191", "#b9775f", "#94a08a"];
  [[-45, -62, 20, 17, 9.3], [-45, -36, 18, 16, 9.3], [-45, 40, 20, 16, 9.3], [-45, 66, 18, 16, 9.3], [-80, -70, 20, 17, 9.3], [-80, -44, 18, 16, 10], [-80, 44, 20, 17, 9.3], [-80, 72, 18, 16, 9.3],
   [-115, -60, 20, 16, 9.3], [-115, -8, 22, 18, 10], [-115, 44, 20, 16, 9.3], [-118, 78, 18, 16, 9.3], [-118, -86, 18, 14, 9.3]]
    .forEach(([x, z, w, d, h], i) => house(x, z, w, d, h, walls[i % 5], roofs[(i * 3) % 5], Math.PI / 2 * (i % 2 ? 1 : -1)));
  // the two edge houses for sale: their east walls are the edge; a FOR SALE board on each (facing the drop)
  house(0, -35, 16, 18.6, 9.3, "#f0c9b4", "#6f86a6", Math.PI / 2, -1);
  house(-3.1, -60.5, 15, 18.6, 9.3, "#cfe0c8", "#b9775f", Math.PI / 2, -1);
  for (const [x, z] of [[9.3, -35], [6.2, -60.5]]) { const g = new THREE.Group(); g.position.set(IX + x, ISY, z); g.rotation.y = Math.PI / 2; world.add(g); g.userData.kind = "sign";
    box(5.3, 4.2, 0.16, WHITE, [0, 4.4, 0.32], g, false); plane(4.9, 3.83, mat("#ffffff", 0.9, { map: saleT }), [0, 4.4, 0.41], g); }
  // town hall + clock tower (the clock faces east, over our roof)
  { const g = new THREE.Group(); g.position.set(IX - 60, ISY, 0); world.add(g); g.userData.kind = "building";
    mesh(rbox(36, 12.4, 28, 0.3, 2), mat("#efe8db", 0.9), [0, 6.2, 0], g); mesh(roofGeo(28, 36, 9), fmat("#7e93a6", 0.8), [0, 12.4, 0], g).rotation.y = Math.PI / 2;
    for (const s of [-1, 0, 1]) box(0.2, 3.4, 3.0, winMat(), [18.1, 6.4, s * 8], g, false); }
  const TOWER = new THREE.Group(); TOWER.position.set(IX - 36, ISY, 0); world.add(TOWER); TOWER.userData.kind = "building";
  { mesh(rbox(12.4, 40, 12.4, 0.3, 2), mat("#e6dccb", 0.9), [0, 20, 0], TOWER);
    const sp = mesh(new THREE.ConeGeometry(10, 9, 4), fmat("#6f8597", 0.8), [0, 44.5, 0], TOWER); sp.rotation.y = Math.PI / 4;
    for (const y of [10, 20]) box(0.2, 3.4, 2.4, winMat(), [6.3, y, 0], TOWER, false); }
  const CLOCK = new THREE.Group(); CLOCK.position.set(IX - 29.6, ISY + 32, 0); CLOCK.rotation.y = Math.PI / 2; world.add(CLOCK);
  { const fc = mesh(new THREE.CircleGeometry(3.6, 40), new THREE.MeshBasicMaterial({ map: clockT, toneMapped: false }), [0, 0, 0.02], CLOCK, false); fc.userData.nd = "world";
    mesh(new THREE.TorusGeometry(3.7, 0.25, 8, 40), mat("#3a3340"), [0, 0, 0.05], CLOCK, false); }
  const HOURH = new THREE.Group(), MINH = new THREE.Group(); HOURH.position.z = 0.16; MINH.position.z = 0.22; CLOCK.add(HOURH); CLOCK.add(MINH);
  box(0.42, 2.0, 0.08, "#2b2f3d", [0, 0.9, 0], HOURH, false); box(0.26, 3.0, 0.08, "#d4553f", [0, 1.4, 0], MINH, false);
  // trees + pines (flat-shaded crowns)
  const LEAF = [fmat("#8fb08a"), fmat("#7c9e78"), fmat("#a3bd8d")], TRUNK = mat("#8a6a52");
  const tq = rng(17);
  const tree = (x, z, s = 1, y = ISY, par = world) => { const g = new THREE.Group(); g.position.set(IX + x, y, z); par.add(g); g.userData.kind = "tree";
    mesh(new THREE.CylinderGeometry(0.5 * s, 0.65 * s, 4.4 * s, 7), TRUNK, [0, 2.2 * s, 0], g); mesh(new THREE.IcosahedronGeometry(3.6 * s, 0), LEAF[Math.floor(tq() * 3)], [0, 6.4 * s, 0], g).rotation.set(tq(), tq(), tq()); return g; };
  const pine = (x, z, s = 1, y = ISY, par = world) => { const g = new THREE.Group(); g.position.set(IX + x, y, z); par.add(g); g.userData.kind = "tree";
    mesh(new THREE.CylinderGeometry(0.4 * s, 0.5 * s, 2.4 * s, 7), TRUNK, [0, 1.2 * s, 0], g); mesh(new THREE.ConeGeometry(3.0 * s, 8.5 * s, 7), LEAF[1], [0, 6.2 * s, 0], g); return g; };
  [[-30, -16], [-30, 16], [-60, -30], [-60, 30], [-96, 0], [-100, -30], [-100, 30], [-130, -30], [-130, 20], [-64, 60], [-64, -60], [-96, 62], [-96, -62], [-34, 84], [-34, -94], [-138, 70], [-138, -72], [-12, -16], [-14, 52], [-26, 60]]
    .forEach(([x, z], i) => (i % 3 ? tree : pine)(x, z, 0.9 + tq() * 0.35));
  // street lamps (warm heads at night)
  const LAMPH = [];
  for (const [x, z] of [[-16, -10], [-16, 14], [-28, 40], [-28, -40], [-16, 64], [-16, -70]]) { box(0.35, 7.5, 0.35, "#3a3340", [IX + x, ISY + 3.75, z], world); const h = mesh(new THREE.SphereGeometry(0.75, 12, 8), glow("#ffe2b0"), [IX + x, ISY + 7.9, z], world, false); LAMPH.push(h); }

  // ---- our house: x -6.2..12.4, z -12.4..12.4; the door in the east wall (the edge), a real room inside (the kitchen)
  const HOUSE = new THREE.Group(); world.add(HOUSE); HOUSE.userData.kind = "building";
  const HW0 = -6.2, HW1 = XD, HZ = 12.4, HH = 9.3, WT = 0.45, DZ = 1.7, DH = 6.6;
  const HWALL = mat("#efdad0", 0.9), HIN = mat("#f6ead8", 0.95);
  { const wbox = (w, h, d, p) => { const m = mesh(new THREE.BoxGeometry(w, h, d), [HWALL, HWALL, HWALL, HWALL, HWALL, HWALL], [IX + p[0], ISY + p[1], p[2]], HOUSE); return m; };
    wbox(HW1 - HW0, HH, WT, [(HW0 + HW1) / 2, HH / 2, -HZ + WT / 2]); wbox(HW1 - HW0, HH, WT, [(HW0 + HW1) / 2, HH / 2, HZ - WT / 2]);
    wbox(WT, HH, 2 * HZ, [HW0 + WT / 2, HH / 2, 0]);
    wbox(WT, HH, HZ - DZ, [HW1 - WT / 2, HH / 2, -(HZ + DZ) / 2]); wbox(WT, HH, HZ - DZ, [HW1 - WT / 2, HH / 2, (HZ + DZ) / 2]); wbox(WT, HH - DH, 2 * DZ, [HW1 - WT / 2, (HH + DH) / 2, 0]);
    for (const m of HOUSE.children) m.material = [HWALL, HWALL, HWALL, HWALL, HWALL, HWALL];
    const ceil = mesh(new THREE.BoxGeometry(HW1 - HW0, 0.4, 2 * HZ), mat("#f6ead8"), [IX + (HW0 + HW1) / 2, ISY + HH + 0.2, 0], HOUSE);
    const roof = mesh(roofGeo(2 * HZ, HW1 - HW0, 7.6), fmat("#c98a70", 0.8), [IX + (HW0 + HW1) / 2, ISY + HH + 0.4, 0], HOUSE); roof.rotation.y = Math.PI / 2;
    const fl = mesh(new THREE.BoxGeometry(HW1 - HW0 - 0.2, 0.15, 2 * HZ - 0.2), mat("#c9a27a", 0.9), [IX + (HW0 + HW1) / 2, ISY + 0.075, 0], HOUSE, false); fl.userData.ground = true;
    for (const z of [-7, 7]) box(0.25, 3.0, 3.0, winMat(), [IX + HW1 + 0.06, ISY + 5.6, z], HOUSE, false);   // east windows
    for (const x of [-1, 7]) box(3.0, 3.0, 0.25, winMat(), [IX + x, ISY + 5.6, HZ + 0.06], HOUSE, false);   // north windows
    box(0.3, 0.3, 2 * DZ + 0.6, "#7b6458", [IX + HW1 - WT / 2, ISY + DH + 0.15, 0], HOUSE, false); }
  // the door: hinged at its south edge, opens inward
  const DOOR = new THREE.Group(); DOOR.position.set(IX + HW1 - WT / 2, ISY + 0.15, -DZ); HOUSE.add(DOOR);
  box(0.22, DH - 0.2, 2 * DZ - 0.1, "#7e93a6", [0, (DH - 0.2) / 2, DZ], DOOR); mesh(new THREE.SphereGeometry(0.16, 10, 8), mat("#e8c36a", 0.4), [0.2, 3.1, 2 * DZ - 0.45], DOOR, false);
  // the kitchen: table, two chairs, cups, teapot, Grandma's photo on the south wall, a window on the north wall (rain / dawn), a lamp
  const KX = 1.0, KZ = -5.0;
  { const t = new THREE.Group(); t.position.set(IX + KX, ISY + 0.15, KZ); HOUSE.add(t);
    box(6.0, 0.25, 4.0, WOODL, [0, 2.45, 0], t); for (const [a, b] of [[-2.7, -1.7], [2.7, -1.7], [-2.7, 1.7], [2.7, 1.7]]) box(0.3, 2.4, 0.3, WOOD, [a, 1.2, b], t);
    for (const sd of [-1, 1]) { const c = new THREE.Group(); c.position.set(sd * 4.0, 0, 0); c.rotation.y = sd * Math.PI / 2; t.add(c);
      box(2.0, 0.22, 2.0, WOODL, [0, 1.4, 0], c); box(2.0, 2.4, 0.22, WOODL, [0, 2.6, -1.0], c); for (const [a, b] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) box(0.2, 1.3, 0.2, WOOD, [a, 0.65, b], c); } }
  const cup = (par, p) => { const g = new THREE.Group(); g.position.set(...p); par.add(g);
    mesh(lathe([[0.0, 0], [0.26, 0], [0.33, 0.1], [0.36, 0.55], [0.33, 0.55], [0.3, 0.12], [0.0, 0.12]], 24), mat("#f4efe6", 0.5), [0, 0, 0], g);
    mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 20), mat("#b0784a", 0.3), [0, 0.46, 0], g, false);
    const h = mesh(new THREE.TorusGeometry(0.15, 0.04, 6, 12, Math.PI), mat("#f4efe6", 0.5), [0.36, 0.3, 0], g, false); h.rotation.z = -Math.PI / 2; h.userData.grip = true; return g; };
  const CUPS = [cup(HOUSE, [IX + KX - 0.8, ISY + 2.72, KZ + 0.2]), cup(HOUSE, [IX + KX + 0.8, ISY + 2.72, KZ + 0.2])];
  const PHOTO = new THREE.Group(); PHOTO.position.set(IX + KX - 1.2, ISY + 6.4, -HZ + WT + 0.02); HOUSE.add(PHOTO);
  box(3.2, 3.9, 0.14, "#8a6a52", [0, 0, 0.07], PHOTO, false); plane(2.8, 3.5, mat("#ffffff", 0.9, { map: photoT }), [0, 0, 0.15], PHOTO);
  const KWIN = new THREE.Group(); KWIN.position.set(IX + KX + 4.2, ISY + 6.0, -HZ + WT + 0.02); HOUSE.add(KWIN);
  box(3.2, 4.4, 0.14, "#efe6d8", [0, 0, 0.07], KWIN, false); const KWP = plane(2.8, 4.0, new THREE.MeshBasicMaterial({ map: rainT, toneMapped: false, fog: false }), [0, 0, 0.15], KWIN);
  box(0.12, 4.0, 0.12, "#efe6d8", [0, 0, 0.2], KWIN, false); box(2.8, 0.12, 0.12, "#efe6d8", [0, 0, 0.2], KWIN, false);
  const KLAMP = new THREE.Group(); KLAMP.position.set(IX + KX, ISY + HH - 0.1, KZ); HOUSE.add(KLAMP);
  mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), mat("#3a3340"), [0, -1.1, 0], KLAMP, false); mesh(new THREE.ConeGeometry(1.1, 0.9, 20, 1, true), mat("#e2604a", 0.8, { side: THREE.DoubleSide }), [0, -2.4, 0], KLAMP, false);
  mesh(new THREE.SphereGeometry(0.3, 12, 8), glow("#ffe2b0"), [0, -2.7, 0], KLAMP, false);
  // the shed (Grandpa's wheelbarrow lives here) north of the house
  { const g = new THREE.Group(); g.position.set(IX - 12, ISY, 21); world.add(g); g.userData.kind = "building";
    mesh(rbox(8, 7, 7, 0.2, 2), mat("#c9b49a", 0.9), [0, 3.5, 0], g); mesh(roofGeo(8, 7, 2.6), fmat("#8c8191", 0.8), [0, 7, 0], g); box(3.0, 5.2, 0.2, "#7b6458", [0, 2.6, 3.6], g, false); }
  // Mr. Okafor's garden: empty beds (the rest went over the edge), a fence, his chair; the last tomato on its own tile
  { for (let i = 0; i < 3; i++) box(12, 0.5, 2.4, DIRT, [IX - 10, ISY + 0.25, 69 + i * 4.6], world, false);
    for (const [x, z] of [[-17, 69], [-9, 73.6], [-4, 78.2]]) { const s = mesh(new THREE.ConeGeometry(0.35, 0.8, 5), LEAF[2], [IX + x, ISY + 0.9, z], world, false); }
    for (let x = -18; x <= -2; x += 2) box(0.2, 1.6, 0.2, WHITE, [IX + x, ISY + 0.8, 66.2], world); box(16, 0.2, 0.15, WHITE, [IX - 10, ISY + 1.3, 66.2], world);
    box(0.2, 1.6, 0.2, WHITE, [IX - 18, ISY + 0.8, 84], world); }
  const TOMATO = slabG("tomato", (g) => { mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.4, 6), WOOD, [0, 1.7, 0], g);
    for (const [y, s] of [[1.0, 1.0], [1.9, 0.85], [2.7, 0.7]]) mesh(new THREE.IcosahedronGeometry(0.9 * s, 0), LEAF[0], [0.2, y, 0.1], g).scale.set(1, 0.7, 1);
    mesh(new THREE.SphereGeometry(0.42, 14, 10), mat("#e0463a", 0.45), [0.75, 1.55, 0.35], g); mesh(new THREE.ConeGeometry(0.2, 0.2, 5), LEAF[1], [0.75, 1.97, 0.35], g, false);
    for (const [a, b] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) box(0.15, 0.9, 0.15, WHITE, [a, 0.45, b], g); });
  TOMATO.position.set(IX + 1.5 * U, ISY, 24 * U); TOMATO.visible = true;
  const SBAG = new THREE.Group(); SBAG.userData.name = "sleeping bag"; scene.add(SBAG);
  { const bg = mesh(lathe([[0.0, -3.0], [0.75, -2.95], [0.98, -2.75], [1.05, -2.4], [1.1, 0.0], [1.15, 2.2], [1.1, 2.45]], 24), mat("#4f7aa6", 0.9, { side: THREE.DoubleSide }), [0, 0, 0], SBAG); bg.rotation.z = Math.PI / 2; bg.scale.set(0.7, 0.8, 1.12);
    const pl = mesh(rbox(1.8, 0.3, 1.4, 0.12), mat("#f4efe6", 0.9), [-3.18, -0.6, 0], SBAG, false); pl.rotation.y = Math.PI / 2; }
  // the 9 m pitch: two little goals (the east one at the edge), lines, the scoreboard
  const PX0 = -21.7, PX1 = 2 * U, PZ0 = -94, PZ1 = -77;
  { const pm = mat("#94c07a", 0.95); const pf = box(PX1 - PX0, 0.06, PZ1 - PZ0, pm, [IX + (PX0 + PX1) / 2, ISY + 0.03, (PZ0 + PZ1) / 2], world, false); pf.userData.ground = true;
    for (const [w, d, x, z] of [[PX1 - PX0 - 1, 0.25, (PX0 + PX1) / 2, PZ0 + 0.6], [PX1 - PX0 - 1, 0.25, (PX0 + PX1) / 2, PZ1 - 0.6], [0.25, PZ1 - PZ0 - 1.2, (PX0 + PX1) / 2, (PZ0 + PZ1) / 2]]) box(w, 0.02, d, WHITE, [IX + x, ISY + 0.07, z], world, false);
    const nm = new THREE.MeshBasicMaterial({ color: "#f6f2ea", transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
    for (const [gx, dir] of [[PX0 + 0.9, 1], [PX1 - 0.9, -1]]) { const g = new THREE.Group(); g.position.set(IX + gx, ISY, (PZ0 + PZ1) / 2); world.add(g); g.userData.kind = "goal";
      for (const s of [-1, 1]) box(0.3, 3.9, 0.3, WHITE, [0, 1.95, s * 3.7], g); box(0.3, 0.3, 7.7, WHITE, [0, 3.85, 0], g);
      const n1 = mesh(new THREE.PlaneGeometry(7.4, 3.7), nm, [-dir * 2.0, 1.85, 0], g, false); n1.rotation.y = Math.PI / 2; n1.userData.nd = "hide";
      for (const s of [-1, 1]) { const n = mesh(new THREE.PlaneGeometry(2.0, 3.7), nm, [-dir * 1.0, 1.85, s * 3.7], g, false); n.userData.nd = "hide"; }
      const n3 = mesh(new THREE.PlaneGeometry(2.0, 7.4), nm, [-dir * 1.0, 3.7, 0], g, false); n3.rotation.x = Math.PI / 2; n3.userData.nd = "hide"; }
    const sb = new THREE.Group(); sb.position.set(IX - 8, ISY, -98.4); world.add(sb); sb.userData.kind = "scoreboard";
    for (const x of [-4.2, 4.2]) box(0.4, 9, 0.4, "#3a3340", [x, 4.5, 0], sb); box(11.4, 5.0, 0.5, "#283044", [0, 10.6, 0], sb);
    const sp = plane(10.8, 4.43, glow("#ffffff"), [0, 10.6, 0.26], sb); sp.material.map = scoreT; }
  const BALL = new THREE.Group(); BALL.userData.name = "ball"; scene.add(BALL);
  { mesh(new THREE.SphereGeometry(0.7, 20, 14), mat("#f6f2ea", 0.6), [0, 0, 0], BALL); for (const [a, b, c] of [[0, 0.55, 0.42], [0.5, -0.25, 0.47], [-0.55, -0.2, 0.42]]) { const n = 0.52 / Math.hypot(a, b, c); mesh(new THREE.SphereGeometry(0.22, 8, 6), mat("#2b2f3d"), [a * n, b * n, c * n], BALL, false); } }

  // ---- the three tiles in front of our door (they become steps 88, 89, 90) + the hook's tile (row 9)
  const BENCH = slabG("bench slab", (g) => { const b = new THREE.Group(); g.add(b);   // a two-seat bench facing its slab's +x (the view); seat top 1.2
    box(1.35, 0.2, 2.9, WOODL, [-0.1, 1.1, 0], b); box(0.2, 1.7, 2.9, WOODL, [-0.85, 2.05, 0], b); box(0.2, 0.2, 2.9, WOODL, [-0.85, 2.95, 0], b);
    for (const z of [-1.25, 1.25]) { box(1.1, 1.0, 0.2, "#6a5a50", [-0.1, 0.5, z], b); box(0.2, 2.7, 0.2, "#6a5a50", [-0.85, 1.35, z], b); } });
  const MAIL = slabG("mailbox slab", (g) => { const mz = -0.75; box(0.3, 3.4, 0.3, WOOD, [0, 1.7, mz], g); const bx = mesh(rbox(1.9, 1.3, 1.1, 0.4, 2), mat("#d4553f", 0.6), [0, 3.95, mz], g);
    box(0.08, 0.9, 0.12, "#f2c15a", [0.4, 4.6, mz + 0.6], g, false); box(0.08, 0.3, 0.5, "#f2c15a", [0.4, 5.0, mz + 0.8], g, false); });
  const FRONT = slabG("front step", (g) => { const m = plane(2.2, 1.6, mat("#ffffff", 0.95, { map: matT }), [0, 0.03, 0], g); m.rotation.order = "YXZ"; m.rotation.set(-Math.PI / 2, Math.PI / 2, 0); });
  const SINK = slabG("a meter of town", (g) => {   // the hook's meter: the little street clock (1:59) + a flower pot
    const IRON = mat("#2f4a46", 0.5), GOLD = mat("#e8c36a", 0.4);
    mesh(lathe([[0, 0], [0.5, 0], [0.5, 0.18], [0.34, 0.3], [0.22, 0.75], [0.15, 0.85], [0, 0.85]], 16), IRON, [0.1, 0, -0.2], g);
    mesh(new THREE.CylinderGeometry(0.13, 0.15, 3.4, 10), IRON, [0.1, 2.5, -0.2], g);
    const hd = new THREE.Group(); hd.position.set(0.1, 4.85, -0.2); g.add(hd); g.userData.head = hd;
    const drum = mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.5, 32), IRON, [0, 0, 0], hd); drum.rotation.x = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.24, 10, 8), GOLD, [0, 1.38, 0], hd); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 6), IRON, [0, 1.15, 0], hd);
    const HA = ((1 + 59 / 60) / 12) * Math.PI * 2, MA = (59 / 60) * Math.PI * 2;
    for (const sd of [1, -1]) { const fg = new THREE.Group(); fg.rotation.y = sd > 0 ? 0 : Math.PI; hd.add(fg);
      const fc = mesh(new THREE.CircleGeometry(1.05, 32), new THREE.MeshBasicMaterial({ map: clockT, toneMapped: false }), [0, 0, 0.26], fg, false); fc.userData.nd = "world";
      const hh = new THREE.Group(), mh = new THREE.Group(); hh.position.z = 0.29; mh.position.z = 0.31; hh.rotation.z = -HA; mh.rotation.z = -MA; fg.add(hh); fg.add(mh);
      box(0.17, 0.62, 0.03, "#2b2f3d", [0, 0.26, 0], hh, false); box(0.1, 0.9, 0.03, "#d4553f", [0, 0.4, 0], mh, false); mesh(new THREE.SphereGeometry(0.08, 8, 6), GOLD, [0, 0, 0.34], fg, false); }
    mesh(lathe([[0, 0], [0.45, 0], [0.6, 0.9], [0.5, 0.9], [0, 0.8]], 16), mat("#c98a70", 0.8), [-0.75, 0, 0.7], g);
    for (const [a, b, c] of [[-0.75, 1.35, 0.7], [-1.0, 1.2, 0.95], [-0.5, 1.15, 0.95]]) mesh(new THREE.IcosahedronGeometry(0.36, 0), LEAF[2], [a, b, c], g, false);
    mesh(new THREE.SphereGeometry(0.18, 8, 6), mat("#f2c15a", 0.6), [-0.75, 1.72, 0.7], g, false); });
  // the cut line (a dark groove) between our yard and the front step
  const GROOVE = box(0.18, 0.03, SW, "#3a2a22", [IX + XD + 0.05, ISY + 0.015, 0], world, false);

  // ---- the 90 steps: a helix under our edge, step i = the meter Grandpa cut on night i (88 = the bench, 89 = the mailbox, 90 = our front step)
  const STEPS = [];
  for (let i = 1; i <= 87; i++) { const s = stepAt(i), g = slabG("step", null); g.position.set(IX + s.x, s.y, s.z); g.rotation.y = s.ry; g.userData.kind = "step"; STEPS.push(g);
    const q = rng(100 + i);
    if (i % 9 === 4 && i < 80) mesh(new THREE.IcosahedronGeometry(0.6, 0), LEAF[Math.floor(q() * 3)], [(q() - 0.5) * 1.6, 0.35, (q() - 0.5) * 1.6], g, false);
    if (i >= 40 && i <= 44) box(0.22, 0.03, SW, WHITE, [0.6, 0.02, 0], g, false);   // the pitch's lost metres: a white line
    if (i >= 56 && i <= 60) { mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 5), WOOD, [0.5, 1.1, 0.5], g); mesh(new THREE.IcosahedronGeometry(0.55, 0), LEAF[0], [0.5, 1.4, 0.5], g, false); mesh(new THREE.SphereGeometry(0.26, 10, 8), mat("#e0463a", 0.45), [0.85, 1.1, 0.7], g, false); }   // Okafor's lost tomatoes
    if (i === 66) { const sg = new THREE.Group(); sg.position.set(0.4, 0, -0.6); g.add(sg); box(0.2, 3.0, 0.2, WOOD, [0, 1.5, 0], sg); const p = box(2.6, 2.0, 0.15, WHITE, [0, 3.2, 0], sg); plane(2.4, 1.86, mat("#ffffff", 0.9, { map: saleT }), [0, 3.2, 0.08], sg); } }
  const TEACUP = cup(scene, [0, 0, 0]); TEACUP.userData.name = "teacup"; TEACUP.visible = false;
  const SPARE = slabG("step", null); SPARE.userData.name = "step being laid"; SPARE.visible = false;

  // ---- the clouds (vapour: nd hide). CUSH = the bank right under our edge: its top sits just under the crust, so from the town nobody sees
  // what is under it (only step 1 peeks out); it is gone from "Our whole town floats" on. A warm glow on it over the helix = Grandma's lamp far below.
  const CLOUDM = mat("#ffffff", 1, { emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.18 });
  const CLOUDS = new THREE.Group(), CUSH = new THREE.Group(), SEA = new THREE.Group(); scene.add(CLOUDS); scene.add(CUSH); scene.add(SEA);
  const puff = (x, y, z, r, sy = 0.55, par = CLOUDS) => { const m = mesh(new THREE.SphereGeometry(r, 20, 14), CLOUDM, [IX + x, y, z], par, false); m.scale.y = sy; m.receiveShadow = false; m.userData.nd = "hide"; return m; };
  { const q = rng(33);
    for (let i = 0; i < 320; i++) { const x = -3 + q() * 84, z = -118 + q() * 222, r = 4.5 + q() * 4.5, top = (x < 12.6 ? ISY - 1.9 : ISY - 2.6) - q() * 1.0; puff(x, top - r * 0.5, z, r, 0.5, CUSH); }
    for (let i = 0; i < 170; i++) { const x = -3 + q() * 90, z = -122 + q() * 230, r = 7 + q() * 7; puff(x, ISY - 9 - q() * 12, z, r, 0.5, CUSH); }
    for (let i = 0; i < 90; i++) { const a = q() * Math.PI * 2, r = 120 + q() * 260, x = -60 + Math.cos(a) * r, z = Math.sin(a) * r, rr = 14 + q() * 16; if (Math.hypot(x - HCX, z - HCZ) < 34 + rr) continue; puff(x, ISY - 30 - q() * 50, z, rr, 0.45, SEA); }
    for (let i = 0; i < 40; i++) { const a = q() * Math.PI * 2, r = 500 + q() * 500; puff(-60 + Math.cos(a) * r, ISY - 60 + q() * 80, Math.sin(a) * r, 30 + q() * 30, 0.4); } }
  const GLOWM = new THREE.MeshBasicMaterial({ map: tex(cv(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 2, 128, 128, 128); gr.addColorStop(0, "rgba(255,214,140,1)"); gr.addColorStop(0.3, "rgba(255,178,100,0.6)"); gr.addColorStop(1, "rgba(255,150,80,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); })),
    transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
  const GLOWS = mesh(new THREE.PlaneGeometry(15, 15), GLOWM, [IX + HCX + 2, ISY - 2.3, 0], CUSH, false); GLOWS.rotation.x = -Math.PI / 2; GLOWS.receiveShadow = false; GLOWS.userData.nd = "hide";

  // ---- the ground under the town (y 0): hazy land, Grandma's lake, the bank at the bottom of the helix, her shelter
  const GROUND = new THREE.Group(); scene.add(GROUND); const GPM = mat("#a9b89e", 1), BANKM = mat("#d9c39a", 0.95);
  { const gp = mesh(new THREE.BoxGeometry(9000, 1, 9000), GPM, [IX, -0.5, 0], GROUND, false); gp.userData.ground = true;
    const lake = mesh(new THREE.CylinderGeometry(70, 70, 0.4, 64), mat("#7fa7bd", 0.15, { envMapIntensity: 1.0 }), [IX + HCX + 30, 0.2, HCZ + 10], GROUND, false); lake.userData.ground = true;
    const bank = mesh(new THREE.CylinderGeometry(24, 26, BANK, 40), BANKM, [IX + HCX, BANK / 2, HCZ], GROUND, false); bank.userData.ground = true;
    const q = rng(9);
    for (let i = 0; i < 40; i++) { const a = q() * Math.PI * 2, r = 85 + q() * 120; (i % 2 ? tree : pine)(HCX + 30 + Math.cos(a) * r, HCZ + 10 + Math.sin(a) * r, 1.0 + q() * 0.4, 0, GROUND); }
    for (let i = 0; i < 10; i++) { const a = q() * Math.PI * 2, r = 260 + q() * 300, h = mesh(new THREE.SphereGeometry(60 + q() * 60, 18, 10), fmat("#9fb294"), [IX + Math.cos(a) * r, -20, Math.sin(a) * r], GROUND, false); h.scale.y = 0.45; }
    // her shelter: a lean-to of planks and a blanket, a stool, a pot
    const sh = new THREE.Group(); sh.position.set(IX + HCX + 6, BANK, HCZ + 9); sh.rotation.y = -2.2; GROUND.add(sh); sh.userData.kind = "shelter";
    for (const z of [-3, 3]) box(0.3, 5.5, 0.3, WOOD, [-2.2, 2.75, z], sh); const rf = box(5.2, 0.25, 7.2, WOODL, [-0.6, 4.2, 0], sh); rf.rotation.z = 0.55;
    const cl = box(4.6, 0.12, 6.6, mat("#a99bc4", 0.95), [-0.55, 4.45, 0], sh, false); cl.rotation.z = 0.55;
    box(1.2, 1.2, 1.2, WOOD, [1.6, 0.6, 1.8], sh); mesh(new THREE.CylinderGeometry(0.6, 0.5, 0.8, 12), mat("#6a5a50", 0.6), [1.6, 1.6, 1.8], sh); }
  // moon + stars (night sky)
  const SKYG = new THREE.Group(); scene.add(SKYG);
  { const m = mesh(new THREE.CircleGeometry(48, 40), glow("#fff6dc"), [IX - 900, ISY + 520, -620], SKYG, false); m.lookAt(IX, ISY, 0); m.userData.nd = "hide";
    const q = rng(77), pts = []; for (let i = 0; i < 500; i++) { const a = q() * Math.PI * 2, e = 0.05 + q() * 1.3, r = 2000; pts.push(IX + Math.cos(a) * Math.cos(e) * r, ISY + Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    SKYG.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: "#f4f1ff", size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85 }))); }

  // =========================================================================================== held / moving props
  const PR = (name) => { const g = new THREE.Group(); g.userData.name = name; g.visible = false; scene.add(g); return g; };
  // the saw: a real hand saw (73 cm blade, teeth on its lower edge); origin = the bottom of the grip, grip along +y, blade along +z
  const SAW = PR("saw"); { const h = mesh(rbox(0.24, 0.75, 0.46, 0.09), mat("#a8524a", 0.6), [0, 0.375, 0], SAW); h.userData.grip = true;
    const sh = new THREE.Shape(); sh.moveTo(0, 0.62); sh.lineTo(2.25, 0.36); sh.lineTo(2.25, 0.08);
    for (let u = 2.25; u > 0.06; u -= 0.11) { sh.lineTo(u - 0.055, 0.0); sh.lineTo(Math.max(0, u - 0.11), 0.08); }
    sh.lineTo(0, 0.08); sh.closePath(); const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: false }); bg.translate(0, 0, -0.0175); bg.rotateY(-Math.PI / 2);
    mesh(bg, mat("#c9ced6", 0.3, { metalness: 0.6 }), [0, 0.05, 0.2], SAW); }
  // the lantern: a handle on top (the grip), the glowing lamp hangs below the hand
  const LANT = PR("lantern"); { const hdl = mesh(new THREE.TorusGeometry(0.25, 0.05, 6, 14, Math.PI), mat("#3a3340"), [0, 0.0, 0], LANT); hdl.userData.grip = true;
    mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.18, 12), mat("#3a3340"), [0, -0.1, 0], LANT); mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.75, 12), glow("#ffd98a"), [0, -0.6, 0], LANT, false);
    mesh(new THREE.CylinderGeometry(0.48, 0.42, 0.16, 12), mat("#3a3340"), [0, -1.05, 0], LANT); for (const a of [0, 1, 2, 3]) box(0.07, 0.8, 0.07, "#3a3340", [Math.cos(a * 1.57) * 0.4, -0.6, Math.sin(a * 1.57) * 0.4], LANT, false); }
  // the wheelbarrow: origin = the middle between the two grips; it points along +z; tray, wheel at the front, two legs
  const BAR = PR("wheelbarrow"); { const tr = mesh(lathe([[0.0, -0.55], [1.15, -0.55], [1.45, 0.5], [1.35, 0.5], [1.05, -0.4], [0.0, -0.4]], 4), mat("#5f86a8", 0.6, { side: THREE.DoubleSide }), [0, -0.9, 2.55], BAR); tr.rotation.y = Math.PI / 4; tr.scale.set(1.0, 1, 1.35);
    for (const s of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.6, 6), WOOD, [s * 0.72, -0.62, 2.1], BAR); r.rotation.x = Math.PI / 2 - 0.27; const gp = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.6, 8), mat("#2b2f3d"), [s * 0.72, 0, 0.05], BAR); gp.rotation.x = Math.PI / 2; gp.userData.grip = true;
      box(0.14, 1.0, 0.14, "#2b2f3d", [s * 0.62, -1.55, 1.75], BAR); }
    const wh = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.36, 16), mat("#2b2f3d", 0.7), [0, -1.88, 4.45], BAR); wh.rotation.z = Math.PI / 2; }

  // =========================================================================================== UI: the night label + the hook
  const DAY = uiPanel(1, 0.22, 1024, 224); DAY.userData.name = "daylabel"; DAY.visible = false;
  const paintDay = (t, a) => { const key = t + a.toFixed(2); if (DAY.userData.key === key) return; DAY.userData.key = key; const g = DAY.userData.P.g; g.clearRect(0, 0, 1024, 224);
    g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `150px ${HEAD}`; { const w = Math.min(960, g.measureText(t).width) + 110; g.fillStyle = "rgba(35,44,66,0.94)"; g.strokeStyle = CREAM; g.lineWidth = 8; g.beginPath(); g.roundRect(512 - w / 2, 34, w, 164, 82); g.fill(); g.stroke(); }
    g.fillStyle = CREAM; g.fillText(t, 512, 120, 900); g.globalAlpha = 1; DAY.userData.P.tex.needsUpdate = true; };
  const paintHook = (m) => { if (m.userData.key === "iso-hook") return; m.userData.key = "iso-hook"; const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368);
    g.textBaseline = "middle"; g.font = `150px ${HEAD}`; g.lineJoin = "round"; g.lineWidth = 18; g.strokeStyle = NAVY;
    const line = (parts, y) => { const ws = parts.map(([t]) => g.measureText(t).width), x0 = 512 - ws.reduce((a, b) => a + b, 0) / 2; let x = x0; g.textAlign = "left";
      parts.forEach(([t, c], i) => { g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); x += ws[i]; }); };
    line([["1 METER.", CORAL]], 104); line([["EVERY NIGHT.", CREAM]], 262); m.userData.P.tex.needsUpdate = true; };

  // =========================================================================================== per-shot helpers
  const PL = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffffff, 0, 30, 2); l.castShadow = false; scene.add(l); return l; });
  const light = (i, pos, color, I, dist = 30) => { PL[i].position.set(...pos); PL[i].color.set(color); PL[i].intensity = I; PL[i].distance = dist; };
  const ASP = 1080 / 1920;
  const G2 = { H: null };
  const reachCache = new Map();
  const place = (g, x, y, z, ry = 0) => { g.position.set(IX + x, y, z); g.rotation.set(0, ry, 0); g.visible = true; if (g.userData.slab) g.userData.slab.userData.ground = true; g.updateMatrixWorld(true); };
  const act = (g) => { if (g.userData.slab) g.userData.slab.userData.ground = false; G2.H.actor(g); };   // a moving / carried slab is a prop, not ground
  const GG = {
    ss, ramp,
    drop: (t) => 0.3 + 0.035 * t + 0.0008 * Math.max(0, t - 50) ** 2,
    reset(f, H, sh) { G2.H = H; for (const l of PL) l.intensity = 0; for (const p of [SAW, LANT, BAR, BALL, SBAG, TEACUP]) p.visible = false;
      for (const c of ALL) { c.gaze = null; c.sitMode(false); c.root.rotation.order = "XYZ"; }
      const night = sh.mood === "night" || sh.mood === "storm";
      for (const m of WINM) m.emissiveIntensity = night ? 1.25 : sh.mood === "dusk" || sh.mood === "dawn" ? 0.4 : 0;
      for (const h of LAMPH) h.material.color.set(night ? "#ffe2b0" : "#f4efe6");
      SKYG.visible = night; KWP.material.map = sh.mood === "storm" ? rainT : dawnWinT; DOOR.rotation.y = 0; CLOUDS.visible = true;
      CUSH.visible = sh.f0 < 1040; GPM.color.set(night ? "#6f7d74" : "#a9b89e"); BANKM.color.set(night ? "#9c8c70" : "#d9c39a"); { const cc = { day: ["#ffffff", 0.18], dusk: ["#f3d9d2", 0.12], dawn: ["#fff0e4", 0.16] }[sh.mood] || ["#8f9cc2", 0.04]; CLOUDM.color.set(cc[0]); CLOUDM.emissive.set(cc[0]); CLOUDM.emissiveIntensity = cc[1]; } GLOWM.opacity = sh.mood === "night" ? 0.85 : sh.mood === "dusk" ? 0.65 : 0; GLOWS.visible = GLOWM.opacity > 0;
      // the tiles in front of our door: on the island until their night, then steps 88 / 89 / 90
      // st 5 = the flashback to night 34 (the three tiles still on the island, steps 34+ not there yet)
      const st = sh.st, fl = st === 5; const tileAt = (g, p, on) => { if (on) place(g, p[0], ISY, p[1]); else g.visible = false; };
      tileAt(BENCH, P0.bench, st < 1 || fl); tileAt(MAIL, P0.mail, st < 2 || fl); tileAt(FRONT, P0.front, st < 4 || fl); GROOVE.visible = st === 3;
      if (!fl && st >= 2) { const s = stepAt(88); place(BENCH, s.x, s.y, s.z, s.ry); }
      if (!fl && st >= 3) { const s = stepAt(89); place(MAIL, s.x, s.y, s.z, s.ry); }
      if (st === 6) { const s = stepAt(90); place(FRONT, s.x, s.y, s.z, s.ry); }
      STEPS.forEach((g, j) => { g.visible = !fl || j < LAYK; }); SPARE.visible = false; SEA.visible = true;
      SINK.visible = false; DAY.visible = false; TOMATO.rotation.y = 0; TOMATO.updateMatrixWorld(true); CLOCK.userData.t = null; GG.clock(1, 59); },
    clock(h, m) { MINH.rotation.z = -(m / 60) * Math.PI * 2; HOURH.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; },
    head: (key) => CH[key].headG.getWorldPosition(new V3()).toArray(),
    at: (key) => CH[key].root.position.toArray(),
    hr(key) { const h = CH[key].head; if (!h.geometry.boundingSphere) h.geometry.computeBoundingSphere(); return h.geometry.boundingSphere.radius * h.getWorldScale(new V3()).x * Math.SQRT2; },
    fit(keys, yaw, d, fov, up, push, m = 0.37) { const tH = Math.tan((fov * Math.PI) / 360) * ASP, rx = Math.cos(yaw), rz = -Math.sin(yaw); let lo = 1e9, hi = -1e9, hw = 0;
      for (const k of keys) { const h = GG.head(k), p = h[0] * rx + h[2] * rz; lo = Math.min(lo, p); hi = Math.max(hi, p); hw = Math.max(hw, GG.hr(k)); }
      const D = ((hi - lo) / 2 + hw * 1.15 + 0.15) / (m * 2 * tH) / (1 - push); return Math.max(d, Math.sqrt(Math.max(0, D * D - up * up))); },
    aim(key, yaw, d, fov, sy = 0.4, up = 0, o = {}) { d = GG.fit([key], yaw, d, fov, up, o.push ?? 0.08, 0.4); const h = GG.head(key), dist = Math.hypot(d, up), fh = 2 * dist * Math.tan((fov * Math.PI) / 360), a = GG.at(key);
      const lx = o.lookX || 0, rx = Math.cos(yaw), rz = -Math.sin(yaw), hx = h[0] + rx * lx, hz = h[2] + rz * lx;
      return { pos: [hx + Math.sin(yaw) * d, h[1] + up, hz + Math.cos(yaw) * d], look: [hx, h[1] - (0.5 - sy) * fh, hz], fov, o: { center: [a[0], a[1], a[2]], ...o } }; },
    aimN(keys, yaw, d, fov, sy, up, o = {}) { d = GG.fit(keys, yaw, d, fov, up, o.push ?? 0.08); const hs = keys.map(GG.head), rx = Math.cos(yaw), rz = -Math.sin(yaw), pr = hs.map((h) => h[0] * rx + h[2] * rz);
      const lo = Math.min(...pr), hi = Math.max(...pr), av = [0, 1, 2].map((i) => hs.reduce((t, h) => t + h[i], 0) / hs.length), dc = (lo + hi) / 2 - (av[0] * rx + av[2] * rz);
      const dist = Math.hypot(d, up), fh = 2 * dist * Math.tan((fov * Math.PI) / 360), r = GG.at(keys[0]), sx = dc + 0.03 * fh * ASP + (o.lookX || 0);
      const h = [av[0] + rx * sx, av[1], av[2] + rz * sx];
      return { pos: [h[0] + Math.sin(yaw) * d, h[1] + up, h[2] + Math.cos(yaw) * d], look: [h[0], h[1] - (0.5 - sy) * fh, h[2]], fov, o: { center: [h[0], r[1], h[2]], ...o } }; },
    cam(f, H, S, sh) {
      const c = sh.cam(f, GG), o = { blur: 2.0, ...(c.o || {}) };
      S.center = o.center || [c.look[0], 0, c.look[2]]; S.shadowR = o.shadowR ?? 24;
      H.move(sh.f0, sh.f1, c.pos, c.look, c.fov, o);
      const MD = { night: ["night", "isonight", 0.34, 0.55], day: ["day", "isoday", 0.16, 0.12], dusk: ["sunset", "isodusk", 0.28, 0.35], dawn: ["day", "isodawn", 0.22, 0.28], room: ["amber", "isoroom", 0.36, 0.45], storm: ["night", "isostorm", 0.42, 0.5] }[sh.mood];
      H.mood(MD[0]); S.look = MD[1]; S.motion = false;
      S.grade = { expo: o.expo ?? 1.0, sat: 1.0, vig: MD[2], tint: [1, 1, 1] };
      S.bloom = MD[3]; S.bloomT = 0.8; S.rim = o.rim ?? (sh.mood === "night" ? 1.1 : 0.8); S.fill = o.fill ?? 0.3;
      if (o.fog) S.fog = o.fog;
      const [px, , pz] = S.cam.pos, [lx, , lz] = S.cam.look, dx = px - lx, dzz = pz - lz, n = Math.hypot(dx, dzz) || 1, a = o.keyA ?? 0.75, kh = o.keyH ?? 58;
      const kx = (dx / n) * Math.cos(a) - (dzz / n) * Math.sin(a), kz = (dx / n) * Math.sin(a) + (dzz / n) * Math.cos(a);
      S.sunFrom = [kx * 46, kh, kz * 46];
    },
    hook(f) { const m = W.ov.ephook; G2.H.S.ov.push(() => { paintHook(m); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); A.overlay(m, 0, 0.7, 0.145 * p); }); },
    day(S, f, t, f0) { S.ov.push(() => { paintDay(t, ss(ramp(f, f0, f0 + 5))); A.overlay(DAY, 0, 0.72, 0.075); }); },
    stand(c, pos, ry, p, face, bk = 3) { placeChar(c, pos, ry, p, face, G2.H.blink(bk)); G2.H.feet(c, pos[1]); c.root.updateMatrixWorld(true); },
    hand: (c, side = "R") => { c.root.updateMatrixWorld(true); return c[side].hand.getWorldPosition(new V3()); },
    // the arm that puts c's hand at T (a grid search over shoulder + elbow, cached per shot); o.shift moves the root so the hand lands exactly
    reach(id, c, pos, ry, base, face, T, side = "R", o = {}) { const kk = side === "R" ? ["shRX", "elR", "shRZ"] : ["shLX", "elL", "shLZ"];
      let best = reachCache.get(id);
      if (!best) { best = { d: 1e9 };
        for (let a = -3.1; a <= 0.4; a += 0.05) for (let e = -2.0; e <= 0.0; e += 0.1) for (const z of o.zs || [0]) { const p = { ...base, [kk[0]]: a, [kk[1]]: e, [kk[2]]: (base[kk[2]] || 0) + z };
          placeChar(c, pos, ry, p, face, 0); G2.H.feet(c, pos[1]); const h = GG.hand(c, side), d = h.distanceTo(new V3(...T)); if (d < best.d) best = { d, a, e, z }; }
        reachCache.set(id, best); }
      return { ...base, [kk[0]]: best.a, [kk[1]]: best.e, [kk[2]]: (base[kk[2]] || 0) + best.z }; },
    // both hands to two targets (each arm searched on its own), then stand
    reach2(id, c, pos, ry, base, face, TL, TR, bk = 3) { let p = GG.reach(id + "R", c, pos, ry, base, face, TR, "R", { zs: [-0.2, 0, 0.2] }); p = GG.reach(id + "L", c, pos, ry, p, face, TL, "L", { zs: [-0.2, 0, 0.2] }); GG.stand(c, pos, ry, p, face, bk); return p; },
    // a slab held over the head on both hands (its bottom on the hands)
    overhead(c, pos, ry, base, face, slab, lift = 0, bk = 3) { const up = { ...base, shLX: -2.95, shRX: -2.95, elL: -0.25, elR: -0.25, shLZ: (base.shLZ || 0) + 0.12, shRZ: (base.shRZ || 0) - 0.12 };
      GG.stand(c, pos, ry, up, face, bk); const a = GG.hand(c, "L"), b = GG.hand(c, "R"), m = a.clone().add(b).multiplyScalar(0.5), hr = 0.045 * c.k;
      slab.position.set(m.x, m.y + hr + RISE + lift, m.z); slab.rotation.set(0, ry, 0); slab.visible = true; slab.userData.holder = null; act(slab); slab.updateMatrixWorld(true); },
    // a slab let go: it floats out to beside step s (away from step sp), comes down, then slides into place (never through a neighbour)
    floatIn(slab, P, sp, s, ry0, k) { const dx = s.x - sp.x, dz = s.z - sp.z, n = Math.hypot(dx, dz), k1 = ss(ramp(k, 0, 0.45)), k2 = ss(ramp(k, 0.45, 0.85)), k3 = ss(ramp(k, 0.85, 1));
      const tx = IX + s.x + (dx / n) * 0.65 * (1 - k3), tz = s.z + (dz / n) * 0.65 * (1 - k3);
      slab.position.set(P.x + (tx - P.x) * k1, P.y + (s.y - P.y) * k2, P.z + (tz - P.z) * k1); slab.rotation.set(0, ry0 + (s.ry - ry0) * k1, 0); slab.updateMatrixWorld(true); },
    hold(u, c, key, side = "R") { G2.H.hold(u, c, key, side); u.updateMatrixWorld(true); },
    gripRot(u, rx, ry) { const h = u.position.clone(); h.y += 0.3; u.rotation.set(rx, ry, 0, "YXZ"); u.position.copy(h).sub(new V3(0, 0.3, 0).applyEuler(u.rotation)); u.updateMatrixWorld(true); },   // turn a held prop about the fist (H.hold puts the fist 0.3 up its grip)
    ry: (key) => CH[key].root.rotation.y,
    outYaw: (i) => { const s = stepAt(i); return Math.atan2(Math.cos(s.th), Math.sin(s.th)); },   // the camera direction from a step, out of the helix
    // sit c with the pelvis on a seat at pos[1] (pos = the hip over the seat), facing ry
    sit(c, pos, ry, p, face, bk = 5) { c.sitMode(true); GG.stand(c, pos, ry, p, face, bk); const pb = c.pelvis.getWorldPosition(new V3()); c.root.position.y += pos[1] - (pb.y - 0.08 * c.k); c.root.updateMatrixWorld(true); },
    // a point on a step slab: (lx, lz) in the slab's frame (+x = its bench's view, +z = down the stairs) -> world
    onSlab: (s, lx, lz) => [IX + s.x + Math.cos(s.ry) * lx + Math.sin(s.ry) * lz, s.y, s.z - Math.sin(s.ry) * lx + Math.cos(s.ry) * lz],
    world: (x, y, z) => [IX + x, y, z],

    // ---- the town: the clock, the hook's tile going down, a tile of ours going down (n88 / n89), the door, the tea on the lowest step
    town(f, o) { GG.clock(...(o.clock || [1, 59])); if (o.sea === false) SEA.visible = false;
      if (o.sink !== undefined) { const t = o.sink, y = ISY - GG.drop(t) + 0.05 * Math.sin(t * 0.42);
        place(SINK, 3.5 * U + 0.25, y, 9 * U + 0.1, 0); SINK.userData.head.rotation.y = 0.28; SINK.rotation.set(0.018 * Math.sin(t * 0.13), 0, 0.03 * Math.sin(t * 0.1)); SINK.updateMatrixWorld(true); act(SINK); }
      if (o.going) { const [w, t] = o.going, g = w === "bench" ? BENCH : MAIL, p = w === "bench" ? P0.bench : P0.mail, y = ISY - 0.3 - 0.1 * t + 0.07 * Math.sin(t * 0.42);
        place(g, p[0] + 0.12, y, p[1], 0); act(g); }
      if (o.door) DOOR.rotation.y = -1.75;
      if (o.tea) { const s = stepAt(89); TEACUP.visible = true; TEACUP.position.set(IX + s.x + Math.cos(s.ry) * -0.9 + Math.sin(s.ry) * 0.6, s.y, s.z - Math.sin(s.ry) * -0.9 + Math.cos(s.ry) * 0.6); TEACUP.rotation.y = s.ry; TEACUP.updateMatrixWorld(true); } },
    // ---- the kid on the front step (we live in one)
    kidFront(f, face) { kid.gaze = 0.2; GG.stand(kid, GG.world(P0.front[0] - 0.1, ISY, 0.3), 1.0, addPose(POSES.idle(f), { shRZ: 0.2, neckY: 0.1 }), face, 5); },
    // ---- Grandpa on the front step, arms crossed at the chest (he won't move)
    gpaCross(f) { gpa.gaze = 0; GG.stand(gpa, GG.world(P0.front[0] - 0.1, ISY, 0.2), 1.15, addPose(POSES.idle(f), { shRX: -0.45, shRY: -1.45, elR: -2.05, shLX: -0.6, shLY: 1.4, elL: -1.9, neckX: -0.08, neckY: f > 245 ? 0.25 : 0 }), "huff", 4); },
    // ---- Grandpa on his bench at night, looking down at the warm glow in the clouds (Grandma's lamp, far below)
    gpaBench(f) { gpa.gaze = 0.2; GG.sit(gpa, GG.world(P0.bench[0] - 0.15, ISY + 1.2, 0), Math.PI / 2, { ...SIT, neckX: 0.5, neckY: 0.1 }, "soft", 6);
      light(0, GG.world(HCX + 1, ISY - 1.0, 0), "#ffb070", 5, 30); },
    // ---- Mr. Okafor and the last tomato (day: proud; night: asleep in his sleeping bag beside it)
    okafor(f, night) {
      if (!night) { oka.gaze = 0.3; GG.stand(oka, GG.world(-1.2, ISY, 24 * U - 2.4), Math.PI / 2 - 0.45, addPose(POSES.idle(f), { shLZ: -0.55, shLX: 0.1, elL: -1.3, shRZ: 0.55, shRX: 0.1, elR: -1.3, neckY: 0.35 }), f > 330 ? "happy" : "smile", 4); return; }
      oka.root.rotation.order = "YXZ"; placeChar(oka, GG.world(-2.6, ISY, 75.95), -Math.PI / 2, { shLZ: 0.12, shRZ: -0.12, elL: -0.3, elR: -0.3 }, "sleep", 0); oka.root.rotation.x = -Math.PI / 2; oka.root.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(oka.root); oka.root.position.y += ISY + 0.05 - b.min.y + 0.02 * Math.sin(f * 0.12); oka.root.updateMatrixWorld(true);
      const hp = oka.hip.getWorldPosition(new V3()); SBAG.position.set(hp.x - 0.81, ISY + 0.75, hp.z); SBAG.rotation.set(0, Math.PI, 0); SBAG.visible = true; SBAG.updateMatrixWorld(true); TOMATO.rotation.y = Math.PI; TOMATO.updateMatrixWorld(true); },
    // ---- the pitch: the kid lines up (0), then kicks; the ball flies into the far goal (1)
    pitch(f, ph) { const KP = GG.world(-9.5, ISY, -85.5); kick.gaze = 0.2;
      if (!ph) { GG.stand(kick, KP, Math.PI / 2, addPose(POSES.idle(f), { neckX: 0.15 }), "smile", 4); place(BALL, -7.4, ISY + 0.8, -85.5); act(BALL); return; }
      const sw = Math.sin(Math.min(1, (f - 475) / 8) * Math.PI);
      GG.stand(kick, KP, Math.PI / 2, addPose(POSES.idle(f), { hipRX: -0.9 * sw, knR: 0.5 * (1 - sw), shLZ: -0.6, shRZ: 0.6, neckX: 0.1 }), f > 490 ? "laugh" : "wide", 4);
      const k2 = ramp(f, 478, 490), bx = -7.4 + (PX1 - 1.9 - -7.4) * k2, by = ISY + 0.8 + Math.sin(k2 * Math.PI) * 2.2;
      place(BALL, bx, by, -85.5 + 1.0 * k2); BALL.rotation.set(0, f * 0.5, 0); BALL.updateMatrixWorld(true); act(BALL); },
    // ---- Grandpa + the wheelbarrow at 1 a.m. (0: from the shed along the north side of our house; 1: "exercise")
    gpaBarrow(f, ph) { gpa.gaze = 0.2;
      const k = ph ? 1 : ramp(f, 513, 582), x = -6 + 10 * k, z = 17.2 - 0.6 * k, ry = Math.PI / 2 + 0.06;
      const base = ph ? addPose(POSES.idle(f), { waistX: 0.05, neckY: 0.3 }) : addPose(POSES.walk(f * 0.3, 0.55), { waistX: 0.08 });
      const pos = GG.world(x, ISY, z), up = 2.15;
      // the grips sit where the hands hang forward
      const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
      const mid = [IX + x + fx * 1.25, ISY + up, z + fz * 1.25], TL = [mid[0] - rx * 0.72, mid[1], mid[2] - rz * 0.72], TR = [mid[0] + rx * 0.72, mid[1], mid[2] + rz * 0.72];
      GG.reach2("bar" + ph, gpa, pos, ry, base, ph && f > 600 ? "smile" : "soft", TL, TR, 4);
      const a = GG.hand(gpa, "L"), b = GG.hand(gpa, "R"), m = a.clone().add(b).multiplyScalar(0.5);
      const bp = Math.asin(Math.min(1, Math.max(-1, (m.y - ISY - 0.64) / 4.83))) - 0.4; BAR.position.copy(m); BAR.rotation.set(bp, ry, 0, "YXZ"); BAR.userData.holder = "igpa"; G2.H.actor(BAR); BAR.updateMatrixWorld(true);
      if (ph && f > 598) { const fl = ss(ramp(f, 598, 612)) * (1 - ss(ramp(f, 622, 634)));   // a flex: lets go with the right hand and curls it
        GG.stand(gpa, pos, ry, { ...base, ...GG.reach("bar1L", gpa, pos, ry, base, "smile", TL, "L"), shRX: -0.2 - 1.2 * fl, shRZ: 0.25 + 1.0 * fl, elR: -0.3 - 1.9 * fl }, "smile", 4); }
      light(0, [IX + x + 2, ISY + 9, z + 4], "#ffe2b0", 3, 24); },
    // ---- the kitchen: the photo in the storm (0), Grandpa making 2 teas at dawn (1)
    kitchen(f, mode) { light(0, [IX + KX, ISY + 6.4, KZ], "#ffd9a6", mode === "storm" ? 6 : 10, 26);
      if (mode === "storm") { light(1, [IX + KX + 3.4, ISY + 6.4, -9.5], "#bcd0ff", 2 + 30 * Math.max(0, Math.sin((f - 646) * 0.6)) * (f > 646 && f < 652 ? 1 : 0), 18); return; }
      light(1, [IX + KX + 4.2, ISY + 6.4, -8.0], "#ffd2a6", 6, 22);
      gpa.gaze = 0.2; const pos = GG.world(KX, ISY + 0.15, KZ + 3.6), ry = Math.PI;
      GG.stand(gpa, pos, ry, addPose(POSES.idle(f), { shLX: -0.6, elL: -1.0, neckX: 0.35, neckY: -0.2 }), f > 700 ? "smile" : "soft", 5); },
    // ---- night 90: Grandpa in the doorway with the saw; the kid behind him, inside
    follow(f) { gpa.gaze = 0.3; kid.gaze = -0.3;
      GG.stand(gpa, GG.world(XD - 0.8, ISY + 0.15, 0.6), Math.PI / 2 + 0.15, addPose(POSES.idle(f), { shRX: -0.3, elR: -0.5, neckY: -0.25 }), "soft", 3); GG.hold(SAW, gpa, "igpa"); GG.gripRot(SAW, 1.1, 0);   // the saw hangs at his right side, blade down and out (face-on to the camera)
      GG.stand(kid, GG.world(XD - 4.8, ISY + 0.15, -0.9), Math.PI / 2 + 0.2, addPose(POSES.idle(f + 20), { waistZ: 0.12, neckZ: -0.1 }), "wide", 7);
      light(0, GG.world(XD - 3.5, ISY + 7.5, 0), "#ffd9a6", 5, 18); },
    // ---- sawing the front step off: Grandpa bent in his doorway, the blade down in the cut along the threshold (the kerf at x = XD + 0.05); seen from inside, where the kid stands
    saw(f) { gpa.gaze = 0.4; const s = Math.cos((Math.PI * (f - 913)) / 13), ry = 0, KERF = XD + 0.05;   // one stroke every 13 frames (the audio's saw strokes)
      const pose = addPose(POSES.idle(f), { waistX: 0.72, neckX: -0.4, shRX: -0.6 + 0.42 * s, elR: -0.5 - 0.32 * s, shLX: -0.45, elL: -0.7, shLZ: 0.1 });
      let x = XD - 0.75; GG.stand(gpa, GG.world(x, ISY + 0.15, -1.0), ry, pose, "strain", 3); GG.hold(SAW, gpa, "igpa");
      x += KERF - (SAW.position.x - IX); GG.stand(gpa, GG.world(x, ISY + 0.15, -1.0), ry, pose, "strain", 3); GG.hold(SAW, gpa, "igpa"); GG.gripRot(SAW, 1.1, 0);
      light(0, GG.world(XD - 2.5, ISY + 6.5, 0), "#ffd9a6", 6, 16); light(1, GG.world(XD + 5, ISY + 4, 4), "#a9bdff", 2, 16); },
    // ---- the front step over his head, on step 1
    carryTop(f) { gpa.gaze = 0.3; const s = stepAt(3), wob = 0.05 * Math.sin(f * 0.22);
      GG.overhead(gpa, GG.world(s.x, s.y, s.z), s.ry + 0.3, { waistZ: wob, neckX: -0.15 }, "strain", FRONT, 0, 3);
      light(0, GG.world(XD - 3.5, ISY + 7.5, 0), "#ffd9a6", 4, 22); },
    // ---- night 34 (flashback): on step 33, Grandpa lets step 34 go from over his head: it floats out, then down into place
    lay(f) { const sa = stepAt(LAYK), sb = stepAt(LAYK + 1), k = ss(ramp(f, 1143, 1184)), arms = ss(ramp(f, 1141, 1157));
      gpa.gaze = 0.4; const pos = GG.world(sa.x, sa.y, sa.z), ry = Math.atan2(sb.x - sa.x, sb.z - sa.z);
      GG.overhead(gpa, pos, ry, { neckX: -0.1 }, "strain", SPARE, 0, 3); const P = SPARE.position.clone();
      if (k > 0) {
        GG.stand(gpa, pos, ry, addPose(POSES.idle(f), { shLX: -2.95 + 1.95 * arms, shRX: -2.95 + 1.95 * arms, shLZ: 0.12 * (1 - arms), shRZ: -0.12 * (1 - arms), elL: -0.25 - 0.35 * arms, elR: -0.25 - 0.35 * arms, neckX: 0.3 * arms }), k > 0.85 ? "soft" : "strain", 3);
        GG.floatIn(SPARE, P, sa, sb, ry, k); }
      light(0, [IX + sa.x + 2, sa.y + 6, sa.z + 2], "#cfdcff", 3, 18); },
    // ---- Grandma at the bottom (near the helix axis, facing the foot of the stairs): waiting (0), the lamp up (1), the second tea (2)
    gmaCamp(f, mode) { const s0 = stepAt(90), a = Math.atan2(s0.x - HCX, s0.z - HCZ); gma.gaze = 0.1;
      const pos = GG.world(HCX + Math.sin(a) * 4, BANK, HCZ + Math.cos(a) * 4), ry = a;
      if (mode === "tea") { const base = addPose(POSES.idle(f), { neckX: -0.1 });
        const fx = Math.sin(ry), fz = Math.cos(ry), T = [pos[0] + fx * 1.35, BANK + 3.5, pos[2] + fz * 1.35];
        const p = GG.reach("gtea", gma, pos, ry, base, "tearsmile", T, "R", { zs: [-0.3, 0, 0.3] }); GG.stand(gma, pos, ry, { ...p, shLX: -0.25, elL: -0.4 }, "tearsmile", 5);
        GG.hold(TEACUP, gma, "igma"); { const h = GG.hand(gma, "R"); TEACUP.position.set(h.x + Math.sin(ry) * 0.56, h.y - 0.3, h.z + Math.cos(ry) * 0.56); TEACUP.rotation.set(0, ry + Math.PI / 2, 0); TEACUP.visible = true; TEACUP.updateMatrixWorld(true); }
        light(0, [pos[0] + fx * 2, BANK + 5, pos[2] + fz * 2], "#ffd98a", 6, 16); return; }
      const lift = mode === "lamp" ? ss(ramp(f, 1268, 1282)) : 0;
      GG.stand(gma, pos, ry, addPose(POSES.idle(f), { shRX: -0.35 - 0.3 * lift, shRZ: 0.12 + 1.05 * lift, elR: -0.3 - 0.15 * lift, neckX: -0.35 - 0.15 * lift }), mode === "lamp" ? "tearsmile" : "soft", 5);
      GG.hold(LANT, gma, "igma"); const lp = LANT.position; light(0, [lp.x, lp.y - 0.6, lp.z], "#ffc77a", 14, 40); },
    // ---- night 90: Grandpa going down with the front step over his head
    descend(f, i, face) { const s = stepAt(i); gpa.gaze = -0.2;
      GG.overhead(gpa, GG.world(s.x, s.y, s.z), s.ry, { waistZ: 0.04 * Math.sin(f * 0.2), neckX: 0.25 }, face, FRONT, 0, 4);
      light(0, [IX + s.x + 3, s.y + 9, s.z + 3], "#cfdcff", 2.5, 22); light(1, GG.world(HCX, BANK + 3, HCZ), "#ffc77a", 12, 70); },
    // ---- his arms give out (0): the front step rests on step 85, he sits on the front edge of step 86 (feet on 87); mine didn't (1): the kid lifts it, on step 84
    giveOut(f, mine) { const s4 = stepAt(84), s5 = stepAt(85), s6 = stepAt(86), s7 = stepAt(87);
      GG.gpaEdge(f, mine ? "tearsmile" : "tired");
      if (!mine) { const ax = s5.x - s4.x, az = s5.z - s4.z, an = Math.hypot(ax, az), ox = HCX - s5.x, oz = HCZ - s5.z, on = Math.hypot(ox, oz);
        place(FRONT, s5.x + (ax / an) * 0.5 - (ox / on) * 0.45, s5.y + RISE + 0.01, s5.z + (az / an) * 0.5 - (oz / on) * 0.45, s5.ry - 0.62); act(FRONT); }
      else { kid.gaze = 0; const up = ss(ramp(f, 1558, 1572));
        GG.overhead(kid, GG.world(s4.x, s4.y, s4.z), s4.ry, { hipLX: -0.55 * (1 - up), hipRX: -0.55 * (1 - up), knL: 1.0 * (1 - up), knR: 1.0 * (1 - up), neckX: -0.2 }, f > 1564 ? "strain" : "wide", FRONT, 0, 4); }
      light(0, [IX + s6.x + 3, s6.y + 8, s6.z + 3], "#cfdcff", 2.5, 22); light(1, GG.world(HCX, BANK + 3, HCZ), "#ffc77a", 12, 70); },
    gpaEdge(f, face) { const s6 = stepAt(86), s7 = stepAt(87); gpa.gaze = 0.1; const dx = s7.x - s6.x, dz = s7.z - s6.z, n = Math.hypot(dx, dz), ry = Math.atan2(dx, dz);
      GG.sit(gpa, [IX + s6.x + (dx / n) * 1.5, s6.y + 0.1, s6.z + (dz / n) * 1.5], ry, { ...SIT, hipLX: -1.0, hipRX: -1.0, knL: 1.0, knR: 1.0, shLX: -0.15, shRX: -0.15, elL: -0.25, elR: -0.25, waistX: 0.3, neckX: 0.25 }, face, 6); },
    // ---- the last step: the kid lets it go and it floats into place (0), Grandma on it, Grandpa beside the mailbox, the kid on the bench (1), the dawn wide (2)
    finale(f, ph) { const s8 = stepAt(88), s9 = stepAt(89), s0 = stepAt(90), B88 = GG.onSlab(s8, -0.15, 0), M89 = GG.onSlab(s9, 0, 0.75);
      if (ph === 0) { const k = ss(ramp(f, 1588, 1628)), arms = ss(ramp(f, 1587, 1603)); kid.gaze = 0.2;
        GG.gpaEdge(f, "tearsmile");
        GG.overhead(kid, M89, s9.ry, { neckX: -0.1 }, "strain", FRONT, 0, 4); const P = FRONT.position.clone();
        if (k > 0) {
          const dn = ss(ramp(f, 1628, 1641));   // the step is in: arms down, relief
          GG.stand(kid, M89, s9.ry, addPose(POSES.idle(f), { shLX: -2.95 + 1.95 * arms + 0.85 * dn, shRX: -2.95 + 1.95 * arms + 0.85 * dn, shLZ: 0.12 * (1 - arms) + 0.08 * dn, shRZ: -0.12 * (1 - arms) - 0.08 * dn, elL: -0.25 - 0.35 * arms + 0.35 * dn, elR: -0.25 - 0.35 * arms + 0.35 * dn, neckX: 0.25 * arms }), k > 0.9 ? "happy" : "wide", 4);
          GG.floatIn(FRONT, P, s9, s0, s9.ry, k); }
        gma.gaze = 0; const gp = GG.world(s0.x + Math.sin(s0.ry) * 6.5, BANK, s0.z + Math.cos(s0.ry) * 6.5);
        GG.stand(gma, gp, s0.ry + Math.PI, addPose(POSES.idle(f), { shRX: -0.25, shRZ: 0.45, elR: -0.3, neckX: -0.3 }), f > 1620 ? "tearsmile" : "soft", 5); GG.hold(LANT, gma, "igma");
        light(0, [LANT.position.x, LANT.position.y - 0.6, LANT.position.z], "#ffc77a", 10, 30); return; }
      gma.gaze = 0; gpa.gaze = 0.1; kid.gaze = 0.3;
      GG.stand(gma, GG.world(s0.x, s0.y, s0.z), s0.ry + Math.PI, addPose(POSES.idle(f), { shRX: -0.2, shRZ: 0.42, elR: -0.25, neckX: -0.2 }), ph === 2 ? "happy" : "tearsmile", 5); GG.hold(LANT, gma, "igma");
      GG.stand(gpa, M89, s9.ry, addPose(POSES.idle(f), { neckX: 0.35, shLX: -0.9, elL: -0.3 }), "tearsmile", 7);
      GG.sit(kid, [B88[0], s8.y + 1.2, B88[2]], s8.ry + Math.PI / 2, { ...SIT, neckX: 0.15 }, "happy", 4);
      light(0, [LANT.position.x, LANT.position.y - 0.6, LANT.position.z], "#ffc77a", 8, 30); },
  };
  return GG;
}
