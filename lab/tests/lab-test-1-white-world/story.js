// LAB-TEST 1 White World: "You never see color in my town... except your soulmate" (DRAFT: nothing is approved until the owner says so).
// The LAB style CLEAN 1 (lab/styles/white.js) rebuilt INSIDE the shared renderer, so every gate check runs on it. Nothing in the engine changes:
//  - its own place on empty land, x = WX (15000): a matte white street, the cafe (left), the memorial bench (right, straight across),
//    grandpa's and Mrs. Lee's doorsteps; the mayor's mirror hall is its own room at MX (15300)
//  - its own soft rig with the SAME joint names as blocky.js (root/hip/waist/neck/headG, L/R sh-el-wr, LL/RL hp-kn-an, pose(), setFace()),
//    every person is in CH, so clipcheck checks every one of them (clips, feet, faces, frame edges, captions, UI)
//  - look "white" (added to the engine's LOOKS table at run time) + H.move / H.mood on every shot (style 2)
//  - the white crowd is PLANNED per shot (planCrowd): a walker is only used if, over the whole shot, it is never cut by the frame edge
//    while its head is big, never hides anyone's face or feet, never comes near the lens and never bumps into anyone (the gate's rules, ahead of time)
// Real scale: 1 m = 3.1 units. People 1.5-1.85 m. Ground y 0 everywhere (one flat pedestrian street, nobody steps up or down).
// Noah (the narrator) is never seen: every "me" shot is from the memorial bench (his spot), the clue a rewatch finds.
import { begin } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1734;              // voice ends 56.52 s; 57.8 s = the song's natural end; hard cut, no end card
const WX = 15000, MX = 15300;  // the street / the mayor's mirror hall
const U = 3.1;
const P = (x, y, z) => [WX + x, y, z];
const val = (v, f) => (typeof v === "function" ? v(f) : v);
let G = null;

// the girl's walks (she always walks toward the camera, which backs away in front of her)
const gz1 = (f) => -68 + f * 0.105;
const DAYZ = { mon: [963, -2.0, -92], tue: [1014, 1.4, -118], wed: [1057, -1.0, -146], thu: [1132, 1.8, -172] };
const dz = (d, f) => DAYZ[d][2] + (f - DAYZ[d][0]) * 0.105;
const ZPOS = (f) => [WX - 0.6, -84 - (f - 1588) * 0.105];
const DOGZ = (f) => -46.0 + (f - 590) * 0.16;
const WARM = [1.045, 1.0, 0.93];   // flashback grade (a warm memory)
const ZV = [[0, 1], [Math.PI, 1]], XV = [[Math.PI / 2, 1], [-Math.PI / 2, 1]];

// =================================================================================================== the shots
// cam: { pos, look (each a point or a function of f), fov, o (H.move options + center, keyA, warm) }
// crowd: { n, x: [a, b], z: [a, b] (start area, street coordinates), dirs: [[heading, weight]], avoid: [{ at: f => [x, z] (world), h, r }] }
const SHOTS = [
  { id: "hook", f0: 0, f1: 111,   // frame 0 = the only colour in a white town, walking at us
    cam: { pos: (f) => P(-0.3, 4.6, gz1(f) + 8.6), look: (f) => P(-1.5, 3.95, gz1(f)), fov: 38, o: { push: 0.1, drift: -0.3, center: (f) => P(-1.5, 0, gz1(f) - 6) } },
    crowd: { n: 9, x: [-14, 14], z: [-200, -62], dirs: [[0, 4], [Math.PI, 1]], sp: [0.1, 0.11], stand: 0, tries: 12000, avoid: [{ at: (f) => [WX - 1.5, gz1(f)], h: 5 }] },
    stage: ({ f, G, S }) => { G.girl(f, P(-1.5, 0, gz1(f)), 0, { walk: f * 0.105, cups: 2 }); G.hook(S, f); } },
  { id: "clock", f0: 112, f1: 149,   // "But at 7:40 today,"
    cam: { pos: P(-6.5, 11.0, -40.5), look: P(-24.6, 15.2, -46.4), fov: 34, o: { push: 0.12, drift: 0.5, center: P(-24, 0, -45) } },
    stage: () => {} },
  { id: "drain", f0: 150, f1: 205,   // "...mine went white." her colour drains, top to bottom
    cam: { pos: P(-0.7, 4.6, -49.4), look: P(-1.5, 4.15, -56.4), fov: 34, o: { push: 0.12, drift: -0.6 } },
    crowd: { n: 7, x: [-14, 14], z: [-190, -70], dirs: ZV, avoid: [{ at: () => [WX - 1.5, -56.4], h: 5 }] },
    stage: ({ f, G, ss, ramp }) => { const k = ss(ramp(f, 160, 186));
      G.girl(f, P(-1.5, 0, -56.4), 0.05, { idle: 1, cups: 2, drain: { hair: ss(ramp(f, 160, 172)), scarf: ss(ramp(f, 164, 176)), coat: ss(ramp(f, 168, 180)), cups: ss(ramp(f, 172, 184)), all: k }, face: k > 0.6 ? "sad" : "soft" }); } },
  { id: "grandpa", f0: 206, f1: 312,   // Grandpa's is his cat (in colour). 11 years of sneezing.
    cam: { pos: P(12.2, 4.8, 25.6), look: P(21.0, 3.7, 19.6), fov: 38, o: { push: 0.1, drift: 0.7, keyA: 0.9 } },
    stage: ({ f, G, ss, ramp }) => { const sn = f >= 288 && f < 300 ? Math.sin(Math.PI * ramp(f, 288, 300)) : 0, pre = ss(ramp(f, 276, 288)) * (f < 290 ? 1 : 0);
      G.grandpa(f, P(21.2, 0, 20), -Math.PI / 2 - 0.3, { neckX: -0.14 * pre + 0.42 * sn, waistX: 0.1 * sn, face: f > 240 ? "soft" : "soft" }); } },
  { id: "lee", f0: 313, f1: 410,   // Mrs. Lee's is the mailman (in colour). 30 packages a day.
    cam: { pos: P(-9.6, 5.0, -84.0), look: P(-19.6, 3.6, -100.0), fov: 40, o: { push: 0.08, drift: -0.6, center: P(-19, 0, -99) } },
    stage: ({ f, G }) => G.lee(f) },
  { id: "mayor", f0: 411, f1: 462,   // The mayor's is himself. (over his shoulder: his reflection is in colour)
    cam: { pos: [MX + 2.4, 5.6, -4.0], look: [MX - 0.4, 5.2, -14.6], fov: 42, o: { push: 0.08, drift: -0.3, center: [MX, 0, -12], shadowR: 22, keyA: 0.5 } },
    stage: ({ f, G }) => G.mayor(f, "close") },
  { id: "mirrors", f0: 463, f1: 508,   // He owns 60 mirrors.
    cam: { pos: [MX + 3.0, 9.0, 24.0], look: [MX - 0.4, 11.0, -14.5], fov: 46, o: { push: 0.1, drift: 0.6, center: [MX, 0, -8], shadowR: 34, keyA: 0.4 } },
    stage: ({ f, G }) => G.mayor(f, "wide") },
  { id: "pov", f0: 509, f1: 632,   // Nobody's said hi to me in 412 days. Not even the dog. (from the bench)
    cam: { pos: P(15.4, 4.9, -39.6), look: P(-10, 3.6, -44.5), fov: 42, o: { push: 0.06, drift: 0.8, center: P(2, 0, -43) } },
    crowd: { n: 8, x: [-14, 9], z: [-75, -10], dirs: [...ZV, ...XV], minD: 9, avoid: [{ at: (f) => (f >= 590 ? [WX + 4, DOGZ(f)] : [WX + 4, -200]), h: 2.6, r: 1.6 }] },
    stage: ({ f, G }) => G.dog(f, 590, 632) },
  { id: "hadher", f0: 633, f1: 672,   // But I had her. (in colour: she steps out of the cafe)
    cam: { pos: P(-9.8, 4.6, -40.2), look: P(-19.4, 4.05, -45.0), fov: 36, o: { push: 0.1, drift: 0.6, warm: 1 } },
    stage: ({ f, G, ramp }) => { const t = ramp(f, 633, 672); G.girl(f, P(-21.5 + t * 3.1, 0, -45.5 + t * 0.8), Math.PI / 2 - 0.25, { walk: t * 3.2, cups: 2, face: "smile" }); } },
  { id: "coffees", f0: 673, f1: 789,   // Every morning, she buys 2 coffees. One for some guy who never shows up.
    cam: { pos: P(-12.0, 5.0, -40.2), look: P(-18.4, 4.3, -44.2), fov: 36, o: { push: 0.08, drift: 0.8, warm: 1 } },
    stage: ({ f, G, ss, ramp }) => { const lk = ss(ramp(f, 735, 760)) - ss(ramp(f, 772, 789)) * 0.6;
      G.girl(f, P(-18.4, 0, -44.2), Math.PI / 2 - 0.1, { idle: 1, cups: 2, neckY: -0.5 * lk, face: lk > 0.4 ? "soft" : "smile" }); } },
  { id: "hate", f0: 790, f1: 824,   // I hate him. (from the bench, across the street)
    cam: { pos: P(14.6, 4.9, -38.8), look: P(-14.8, 4.2, -42.6), fov: 22, o: { push: 0.1, drift: 0.5, warm: 1, center: P(-14, 0, -42) } },
    crowd: { n: 5, x: [-12, 9], z: [-80, -10], dirs: [...ZV, ...XV], minD: 9, dmax: 26, tries: 8000, avoid: [{ at: () => [WX - 14.8, -42.6], h: 5 }] },
    stage: ({ f, G }) => G.girl(f, P(-14.8, 0, -42.6), Math.PI / 2 - 0.15, { idle: 1, cups: 2, neckY: 0.2, face: "soft" }) },
  { id: "bench", f0: 825, f1: 870,   // She leaves it on the bench with the little plaque.
    cam: { pos: P(11.6, 3.9, -50.2), look: P(12.9, 2.7, -40.2), fov: 38, o: { push: 0.1, drift: -0.5, warm: 1, center: P(13, 0, -41) } },
    stage: ({ f, G }) => G.place(f) },
  { id: "rule", f0: 871, f1: 962,   // Soulmates turn white when they stop loving you.
    cam: { pos: P(-3.0, 5.0, -119.0), look: P(-2.4, 4.0, -131.0), fov: 40, o: { push: 0.06, drift: -0.4, center: P(-2, 0, -131) } },
    crowd: { n: 6, x: [-14, 14], z: [-240, -150], dirs: ZV, avoid: [{ at: () => [WX - 3.2, -128.5], h: 5 }, { at: (f) => G.manAt(f), h: 5.6 }] },
    stage: ({ f, G }) => G.couple(f) },
  { id: "mon", f0: 963, f1: 1013, day: "MONDAY",
    cam: { pos: (f) => P(-1.0, 4.6, dz("mon", f) + 8.8), look: (f) => P(-2.0, 4.0, dz("mon", f)), fov: 38, o: { push: 0.1, drift: -0.7 } },
    crowd: { n: 8, x: [-14, 14], z: [-230, -100], dirs: [[0, 4], [Math.PI, 1]], sp: [0.1, 0.11], stand: 0, tries: 12000, avoid: [{ at: (f) => [WX - 2.0, dz("mon", f)], h: 5 }] },
    stage: ({ f, G, ss, ramp }) => G.girl(f, P(-2.0, 0, dz("mon", f)), 0, { walk: (f - 963) * 0.105, cups: 2, drain: { scarf: ss(ramp(f, 975, 989)) }, face: "soft" }) },
  { id: "tue", f0: 1014, f1: 1056, day: "TUESDAY",
    cam: { pos: (f) => P(-3.2, 4.6, dz("tue", f) + 7.9), look: (f) => P(1.4, 4.0, dz("tue", f) - 0.5), fov: 38, o: { push: 0.1, drift: 0.7 } },
    crowd: { n: 8, x: [-14, 14], z: [-250, -126], dirs: [[0, 4], [Math.PI, 1]], sp: [0.1, 0.11], stand: 0, tries: 12000, avoid: [{ at: (f) => [WX + 1.4, dz("tue", f)], h: 5 }] },
    stage: ({ f, G, ss, ramp }) => G.girl(f, P(1.4, 0, dz("tue", f)), 0, { walk: (f - 1014) * 0.105, cups: 2, drain: { scarf: 1, coat: ss(ramp(f, 1028, 1042)) }, face: "soft" }) },
  { id: "wed", f0: 1057, f1: 1131, day: "WEDNESDAY",
    cam: { pos: (f) => P(-0.2, 4.6, dz("wed", f) + 9.2), look: (f) => P(-1.0, 4.05, dz("wed", f)), fov: 38, o: { push: 0.2, drift: -0.7, fovTo: 34 } },
    crowd: { n: 8, x: [-14, 14], z: [-270, -154], dirs: [[0, 4], [Math.PI, 1]], sp: [0.1, 0.11], stand: 0, tries: 12000, avoid: [{ at: (f) => [WX - 1.0, dz("wed", f)], h: 5 }] },
    stage: ({ f, G }) => G.girl(f, P(-1.0, 0, dz("wed", f)), 0, { walk: (f - 1057) * 0.105, cups: 1, drain: { scarf: 1, coat: 1 }, face: "soft" }) },
  { id: "thu", f0: 1132, f1: 1178, day: "THURSDAY",
    cam: { pos: (f) => P(6.0, 4.6, dz("thu", f) + 7.6), look: (f) => P(1.8, 4.0, dz("thu", f) - 0.5), fov: 38, o: { push: 0.1, drift: -0.7 } },
    crowd: { n: 8, x: [-14, 14], z: [-290, -180], dirs: [[0, 4], [Math.PI, 1]], sp: [0.1, 0.11], stand: 0, tries: 12000, avoid: [{ at: (f) => [WX + 1.8, dz("thu", f)], h: 5 }] },
    stage: ({ f, G, ss, ramp }) => G.girl(f, P(1.8, 0, dz("thu", f)), 0, { walk: (f - 1132) * 0.105, cups: 1, drain: { scarf: 1, coat: 1, hair: ss(ramp(f, 1150, 1164)) }, face: "sad" }) },
  { id: "today", f0: 1179, f1: 1233, day: "TODAY",
    cam: { pos: P(-0.8, 4.6, -197.6), look: P(-1.5, 4.15, -204.8), fov: 34, o: { push: 0.14, drift: 0.6 } },
    crowd: { n: 7, x: [-14, 14], z: [-300, -214], dirs: ZV, avoid: [{ at: () => [WX - 1.5, -204.8], h: 5 }] },
    stage: ({ f, G, ss, ramp }) => { const k = ss(ramp(f, 1196, 1214));
      G.girl(f, P(-1.5, 0, -204.8), 0.04, { idle: 1, cups: 1, drain: { scarf: 1, coat: 1, hair: 1, cups: k, all: k }, face: k > 0.5 ? "sad" : "soft" }); } },
  { id: "plaque", f0: 1234, f1: 1338,   // So I finally read the plaque. It had my name. (music silent)
    cam: { pos: P(6.4, 3.7, -32.4), look: P(14.76, 2.45, -41.0), fov: 30, o: { push: 0.56, drift: -0.3, fovTo: 26, blur: 3, center: P(14, 0, -41) } },
    stage: ({ G }) => G.cupOnBench(true) },
  { id: "nohellos", f0: 1339, f1: 1370,   // No hellos. (people pass the empty bench; nobody looks)
    cam: { pos: P(7.6, 4.4, -26.0), look: P(12.8, 2.8, -41.0), fov: 40, o: { push: 0.08, drift: 0.6, center: P(10, 0, -41) } },
    crowd: { n: 6, x: [-8, 11], z: [-90, -30], dirs: ZV, minD: 9, dmax: 30, tries: 8000 },
    stage: ({ G }) => G.cupOnBench(true) },
  { id: "cup", f0: 1371, f1: 1407,   // The second coffee.
    cam: { pos: P(10.6, 2.7, -38.2), look: P(13.7, 1.48, -40.2), fov: 26, o: { push: 0.16, drift: 0.4, blur: 4, center: P(14, 0, -41) } },
    stage: ({ G }) => G.cupOnBench(true) },
  { id: "waits", f0: 1408, f1: 1457,   // The guy who never shows up. (in colour: she waits at the cafe)
    cam: { pos: P(-12.2, 4.7, -39.6), look: P(-18.4, 4.3, -44.2), fov: 34, o: { push: 0.1, drift: -0.6, warm: 1 } },
    stage: ({ f, G, ss, ramp }) => G.girl(f, P(-18.4, 0, -44.2), Math.PI / 2 - 0.1, { idle: 1, cups: 2, neckY: -0.35 * ss(ramp(f, 1418, 1436)), face: "soft" }) },
  { id: "wasme", f0: 1458, f1: 1488,   // That was me. (the empty bench, from where she stood)
    cam: { pos: P(-3.0, 4.6, -46.0), look: P(14.0, 2.4, -41.0), fov: 38, o: { push: 0.16, drift: 0.4, center: P(12, 0, -41) } },
    stage: ({ G }) => G.cupOnBench(true) },
  { id: "flip", f0: 1489, f1: 1587,   // She wasn't falling out of love. She was letting me go. (white now: a small smile, a tear)
    cam: { pos: P(1.1, 4.62, -41.2), look: P(7.8, 4.22, -42.2), fov: 32, o: { push: 0.12, drift: -0.5, keyA: -0.7 } },
    stage: ({ f, G }) => G.girl(f, P(7.8, 0, -42.4), -Math.PI / 2 + 0.12, { idle: 1, cups: 0, drain: { hair: 1, scarf: 1, coat: 1, cups: 1, all: 1 }, face: f < 1540 ? "teary" : "tearsmile", neckX: 0.06 }) },
  { id: "echo", f0: 1588, f1: 1733,   // You never see color in my town. I hope she sees it again. (she walks into the white crowd; hard cut)
    cam: { pos: P(3.2, 6.8, -64.5), look: P(-0.6, 3.6, -94), fov: 40, o: { push: 0.08, drift: -0.8, center: P(0, 0, -96), shadowR: 40 } },
    crowd: { n: 11, x: [-14, 14], z: [-200, -70], dirs: [[Math.PI, 3], [0, 1]], avoid: [{ at: ZPOS, h: 5 }] },
    stage: ({ f, G }) => { const [x, z] = ZPOS(f); G.girl(f, [x, 0, z], Math.PI, { walk: (f - 1588) * 0.105, cups: 0, drain: { hair: 1, scarf: 1, coat: 1, cups: 1, all: 1 }, face: "soft" }); } },
];

export function shot(f, A) {
  if (f >= END) return null;
  if (!G) G = build(A);
  const H = begin(f, A), S = H.S, sh = SHOTS.find((s) => f >= s.f0 && f <= s.f1);
  G.reset(f, H);
  sh.stage({ f, G, S, H, ss: A.ss, ramp: A.ramp, lerp: A.lerp });
  if (sh.crowd) G.crowd(f, sh);
  if (sh.day) G.day(S, f, sh.day, sh.f0);
  G.cam(f, H, S, sh);
  return S;
}

// ============================================================================================================== build (once)
function build(A) {
  const { THREE, CH, W, scene, POSES, addPose, mixPose, placeChar, ss, ramp } = A;
  const V3 = THREE.Vector3;
  // ---- the look "white" (added to the engine's table; nothing in the engine changes)
  const LOOKS = window.CHK.LOOKS;
  LOOKS.white = { top: "#e6eaec", hor: "#f3f0eb", ground: "#ebe7e1", fog: [0xeeebe6, 80, 380], env: LOOKS.day.env, hemi: [0xffffff, 0xd2cbc0, 0.72], sun: [0xfff2e4, 2.3], expo: 1.0, sat: 1.0, tint: [1, 1, 1] };

  // ---- helpers (lab/styles/common.js, with THREE passed in)
  const cv = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const tex = (c, srgb = true, rep = null) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y)), seg);
  const caps = (r, len, n = 18, seg = 18) => { const L = Math.PI * r + len, pts = [];
    for (let i = 0; i <= n; i++) { const d = (i / n) * L; let px, py;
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
  const mat = (c, r = 0.9, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, envMapIntensity: 0.32, ...o });
  const mesh = (geo, m, p = [0, 0, 0], par = null, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; o.userData.nd = "world"; if (par) par.add(o); return o; };
  const WH = mat("#f3f0eb"), WH2 = mat("#ece8e2"), WH3 = mat("#e4e0d9"), GLASS = mat("#d9dee2", 0.25, { envMapIntensity: 1.0 }), DARK = mat("#cfcac3", 0.95);

  // ---- 2D: anime eye + tear (lab/styles/common.js)
  function eye(x, cx, cy, s, o = {}) {
    const { iris = "#4a2c1e", irisLo = "#c7864a", lx = 0, ly = 0, flip = false, open = 1, tear = false, lash = "#1a0f12", sad = 0, white = "#fffdf8" } = o;
    const w = s, h = s * 1.18; x.save(); x.translate(cx, cy); if (flip) x.scale(-1, 1);
    if (open < 0.12) { x.strokeStyle = lash; x.lineCap = "round"; x.lineWidth = s * 0.13; x.beginPath(); x.moveTo(-w * 0.62, h * 0.05); x.quadraticCurveTo(0, h * 0.32, w * 0.62, h * 0.05); x.stroke(); x.restore(); return; }
    x.beginPath(); x.ellipse(0, 0, w * 0.6, h * 0.6 * open, 0, 0, Math.PI * 2); x.fillStyle = white; x.fill(); x.save(); x.clip();
    const ix = lx * w * 0.22, iy = ly * h * 0.16 + h * 0.06, g = x.createLinearGradient(0, iy - h * 0.5, 0, iy + h * 0.5); g.addColorStop(0, "#120806"); g.addColorStop(0.45, iris); g.addColorStop(1, irisLo);
    x.fillStyle = g; x.beginPath(); x.ellipse(ix, iy, w * 0.45, h * 0.55, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = "rgba(8,4,4,0.92)"; x.beginPath(); x.ellipse(ix, iy - h * 0.04, w * 0.2, h * 0.28, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = "rgba(70,30,50,0.28)"; x.beginPath(); x.ellipse(0, -h * 0.52, w * 0.75, h * 0.32, 0, 0, Math.PI * 2); x.fill();
    if (tear) { x.fillStyle = "rgba(170,220,255,0.55)"; x.beginPath(); x.ellipse(0, h * 0.5 * open, w * 0.62, h * 0.16, 0, 0, Math.PI * 2); x.fill(); }
    x.restore();
    x.fillStyle = "#fff"; x.beginPath(); x.ellipse(ix - w * 0.17, iy - h * 0.2, w * 0.15, h * 0.17, -0.3, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.ellipse(ix + w * 0.17, iy + h * 0.2, w * 0.07, h * 0.07, 0, 0, Math.PI * 2); x.fill();
    if (tear) { x.beginPath(); x.ellipse(ix + w * 0.05, iy + h * 0.33, w * 0.2, h * 0.05, 0, 0, Math.PI * 2); x.fillStyle = "rgba(255,255,255,0.85)"; x.fill(); }
    x.strokeStyle = lash; x.lineCap = "round"; x.lineWidth = s * 0.15;
    x.beginPath(); x.ellipse(0, 0, w * 0.63, h * 0.63 * open, 0, Math.PI * (1.04 + sad * 0.05), Math.PI * 1.97); x.stroke();
    x.lineWidth = s * 0.09; x.beginPath(); x.moveTo(w * 0.55, -h * 0.28 * open); x.quadraticCurveTo(w * 0.78, -h * 0.4, w * 0.86, -h * 0.5); x.stroke();
    x.lineWidth = s * 0.04; x.beginPath(); x.ellipse(0, 0, w * 0.62, h * 0.62 * open, 0, Math.PI * 0.25, Math.PI * 0.72); x.stroke();
    x.restore();
  }
  function tearDrop(x, cx, cy, s) {
    x.save(); x.translate(cx, cy); const g = x.createLinearGradient(0, -s, 0, s); g.addColorStop(0, "rgba(160,215,255,0.0)"); g.addColorStop(0.4, "rgba(160,215,255,0.75)"); g.addColorStop(1, "rgba(225,245,255,0.95)");
    x.fillStyle = g; x.beginPath(); x.moveTo(0, -s * 1.6); x.quadraticCurveTo(s * 0.5, 0, s * 0.42, s * 0.5); x.arc(0, s * 0.5, s * 0.42, 0, Math.PI); x.quadraticCurveTo(-s * 0.5, 0, 0, -s * 1.6); x.fill();
    x.fillStyle = "rgba(255,255,255,0.95)"; x.beginPath(); x.ellipse(-s * 0.14, s * 0.4, s * 0.1, s * 0.16, 0, 0, Math.PI * 2); x.fill(); x.restore();
  }
  // a face painted on a 1024x512 sphere map (face centre at u 0.25 = the head's +z). spec: skin, iris, lash, brow, lip, blush, man
  function paintFace(x, spec, expr, blink) {
    const fx = 256, ey = 283, s = spec;
    x.fillStyle = s.skin; x.fillRect(0, 0, 1024, 512);
    let g = x.createLinearGradient(0, 210, 0, 258); g.addColorStop(0, "rgba(140,70,52,0.4)"); g.addColorStop(1, "rgba(140,70,52,0)"); x.fillStyle = g; x.fillRect(0, 210, 1024, 48);
    g = x.createLinearGradient(0, 350, 0, 410); g.addColorStop(0, "rgba(160,90,70,0)"); g.addColorStop(1, "rgba(160,90,70,0.26)"); x.fillStyle = g; x.fillRect(0, 350, 1024, 162);
    if (!s.man) for (const sd of [-1, 1]) { g = x.createRadialGradient(fx + sd * 100, 331, 2, fx + sd * 100, 331, 39); g.addColorStop(0, "rgba(236,124,108,0.42)"); g.addColorStop(1, "rgba(236,124,108,0)"); x.fillStyle = g; x.fillRect(fx + sd * 100 - 43, 288, 86, 86); }
    const sad = expr === "sad" || expr === "teary" ? 1 : 0, tear = expr === "teary" || expr === "tearsmile";
    const open = blink > 0.5 ? 0 : blink > 0.2 ? 0.45 : expr === "happy" ? 0.08 : sad ? 0.82 : 0.95;
    const eo = { iris: s.iris, irisLo: s.irisLo, ly: sad ? 0.55 : 0.4, lx: -0.1, lash: s.lash, open, tear, sad };
    eye(x, fx - 67, ey, s.man ? 40 : 46, { ...eo, flip: true }); eye(x, fx + 67, ey, s.man ? 40 : 46, eo);
    x.lineCap = "round"; x.strokeStyle = s.brow; x.lineWidth = s.man ? 9 : 5;   // brows: sad = inner ends up
    for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(fx + sd * 36, ey - 46 - sad * 9); x.quadraticCurveTo(fx + sd * 70, ey - 60, fx + sd * 104, ey - 50 + sad * 6); x.stroke(); }
    x.strokeStyle = "rgba(176,100,80,0.45)"; x.lineWidth = 4; x.beginPath(); x.moveTo(fx + 2, 313); x.quadraticCurveTo(fx + 6, 319, fx + 0.5, 322); x.stroke();
    x.strokeStyle = s.lip; x.lineWidth = s.man ? 6 : 5; x.beginPath();
    const smile = expr === "smile" || expr === "happy" ? 12 : expr === "tearsmile" ? 7 : expr === "soft" ? 4 : sad ? -5 : 3, wd = expr === "smile" || expr === "happy" ? 19 : 15;
    x.moveTo(fx - wd, 344 - smile * 0.2); x.quadraticCurveTo(fx, 344 + smile, fx + wd, 344 - smile * 0.2); x.stroke();
    if (s.mustache) { x.fillStyle = s.mustache; x.beginPath(); x.ellipse(fx - 18, 333, 22, 8, -0.25, 0, 7); x.ellipse(fx + 18, 333, 22, 8, 0.25, 0, 7); x.fill(); }
    if (tear) tearDrop(x, fx + 58, ey + 46 + (expr === "tearsmile" ? 14 : 0), 9);
  }
  // ---- the rig: blocky.js joint names, soft white shapes (proportions from lab/styles/white.js, metres x k)
  // o: { h, body, coat (lathe colour), coatA (A-line), hat, bag, pack, belly, hunch, skin, legs, shoe, sleeve, face: spec|null, hair: "bob"|"short"|"cap"|null, hairC }
  function person(o) {
    const k = ((o.h || 1.65) / 1.53) * U, M = (c) => (typeof c === "string" ? mat(c) : c);
    const body = M(o.body || WH), legs = M(o.legs || o.body || WH), shoe = M(o.shoe || WH2), sleeve = M(o.sleeve || o.body || WH), skin = M(o.skin || o.body || WH);
    const root = new THREE.Group(), hip = new THREE.Group(), HIPY = 0.7 * k; hip.position.y = HIPY; root.add(hip);
    const waist = new THREE.Group(); waist.position.y = 0.1 * k; hip.add(waist);
    const L = (pts) => lathe(pts.map(([r, y]) => [r * k, y * k]), 28);
    const bz = o.belly ? 0.86 : 0.7;
    mesh(L([[0, -0.08], [0.14, -0.07], [0.158, 0], [0.148, 0.1], [0.149, 0.16], [0, 0.16]]), legs, [0, 0, 0], hip).scale.z = 0.72;   // pelvis
    const chest = mesh(L([[0, -0.02], [0.148 * (o.belly ? 1.12 : 1), -0.01], [0.15 * (o.belly ? 1.18 : 1), 0.12], [0.158 * (o.belly ? 1.06 : 1), 0.22], [0.15, 0.29], [0.11, 0.335], [0.05, 0.36], [0, 0.365]]), body, [0, 0, 0], waist); chest.scale.z = bz;
    if (o.coat) { const cm = M(o.coat), A = o.coatA;
      mesh(L(A ? [[0, -0.34], [0.25, -0.34], [0.212, -0.15], [0.172, 0.04], [0.16, 0.14], [0, 0.16]] : [[0, -0.28], [0.19, -0.28], [0.178, -0.1], [0.163, 0.06], [0.162, 0.16], [0, 0.16]]), cm, [0, 0, 0], hip).scale.z = A ? 0.74 : 0.75;
      mesh(L([[0, 0.0], [0.163, 0.0], [0.162, 0.15], [0.168, 0.24], [0.158, 0.3], [0.118, 0.342], [0.05, 0.365], [0, 0.37]]), cm, [0, 0, 0], waist).scale.z = 0.75;
      if (o.belt) { const b = mesh(new THREE.TorusGeometry(0.157 * k, 0.014 * k, 8, 40), M(o.belt), [0, 0.035 * k, 0], waist); b.rotation.x = Math.PI / 2; b.scale.y = 0.76; } }
    if (o.pack) mesh(rbox(0.26 * k, 0.3 * k, 0.13 * k, 0.05 * k), body, [0, 0.13 * k, -0.15 * k], waist);
    const neck = new THREE.Group(); neck.position.y = 0.33 * k; waist.add(neck);
    mesh(new THREE.CylinderGeometry(0.038 * k, 0.044 * k, 0.1 * k, 14), skin, [0, 0.03 * k, 0], neck);
    const headG = new THREE.Group(); headG.position.y = 0.225 * k; neck.add(headG);
    const hg = new THREE.SphereGeometry(0.17 * k, 48, 32), hp = hg.attributes.position;
    for (let i = 0; i < hp.count; i++) { const yy = hp.getY(i) / k; if (yy < -0.03) { const kk = 1 - 0.16 * Math.pow((-yy - 0.03) / 0.14, 1.5); hp.setX(i, hp.getX(i) * kk); hp.setZ(i, hp.getZ(i) * (1 - (1 - kk) * 0.3)); } }
    hg.computeVertexNormals();
    let faceC = null, faceT = null, faceKey = "", spec = o.face || null, sat = 1;
    if (spec) { faceC = cv(1024, 512, () => {}); faceT = tex(faceC); }
    const headM = spec ? mat("#ffffff", 0.72, { map: faceT }) : skin;
    const head = mesh(hg, headM, [0, 0, 0], headG); head.scale.set(1, 0.97, 0.96);
    let hairM = null;
    if (o.hair === "bob") {   // the girl's bob with blunt bangs: an alpha-cut shell (lab/styles/white.js)
      const cut = tex(cv(1024, 512, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 1024, 512); x.fillStyle = "#000";
        x.beginPath(); x.moveTo(0, 384); for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * 1024, 384 - 50 * Math.pow(0.5 - 0.5 * Math.cos((u - 0.25) * Math.PI * 2), 1.2) + 4 * Math.sin(u * Math.PI * 48)); } x.lineTo(1024, 512); x.lineTo(0, 512); x.fill();
        x.beginPath(); x.moveTo(132, 640); x.lineTo(132, 262); x.quadraticCurveTo(132, 228, 166, 228); for (let i = 0; i <= 48; i++) { const t = i / 48; x.lineTo(166 + t * 180, 228 + 5 * Math.abs(Math.sin(t * Math.PI * 6.5))); } x.quadraticCurveTo(380, 228, 380, 262); x.lineTo(380, 640); x.fill(); }), false);
      const strands = tex(cv(1024, 512, (x) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, 1024, 512); const q = rng(5); for (let i = 0; i < 700; i++) { const u = q() * 1024; x.strokeStyle = q() < 0.5 ? "rgba(60,50,45,0.16)" : "rgba(255,255,255,0.4)"; x.lineWidth = 1 + q() * 2; x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + (q() - 0.5) * 30, 200, u + (q() - 0.5) * 20, 512); x.stroke(); } }));
      const shell = new THREE.SphereGeometry(0.184 * k, 64, 40), sp = shell.attributes.position;
      for (let i = 0; i < sp.count; i++) { const yy = sp.getY(i) / k; if (yy < 0.02) { const kk = 1 + Math.pow((0.02 - yy) / 0.13, 1.3) * 0.13; sp.setX(i, sp.getX(i) * kk); sp.setZ(i, sp.getZ(i) * kk); }
        const a = Math.atan2(sp.getZ(i), sp.getX(i)), w = 1 + (0.018 * Math.sin(a * 5) + 0.01 * Math.sin(a * 11 + 1)) * Math.min(1, Math.max(0, (0.12 - yy) / 0.12)); sp.setX(i, sp.getX(i) * w); sp.setZ(i, sp.getZ(i) * w); }
      shell.computeVertexNormals();
      hairM = mat(o.hairC || "#6c4232", 0.55, { map: strands, alphaMap: cut, alphaTest: 0.5 });
      mesh(shell, hairM, [0, 0.012 * k, -0.008 * k], headG).scale.set(1, 0.98, 0.98);
      const inner = mat(o.hairIn || "#4a2a1e", 0.8, { alphaMap: cut, alphaTest: 0.5, side: THREE.BackSide }); mesh(shell, inner, [0, 0.012 * k, -0.008 * k], headG).scale.set(1, 0.98, 0.98); hairM.userData.inner = inner;
    } else if (o.hair === "short" || o.hair === "cap") {   // a short cap of hair (the back + top only)
      hairM = mat(o.hairC || "#3a2a22", 0.7);
      const sh = mesh(new THREE.SphereGeometry(0.178 * k, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), hairM, [0, 0.03 * k, -0.012 * k], headG); sh.rotation.x = -0.32;
      if (o.hair === "cap") { const cm = M(o.capC || "#2f5a99");   // mailman's cap: a crown over the head, a band, a brim
        const crown = mesh(new THREE.SphereGeometry(0.186 * k, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.4), cm, [0, 0.035 * k, -0.01 * k], headG); crown.rotation.x = -0.18;
        const band = mesh(new THREE.CylinderGeometry(0.181 * k, 0.183 * k, 0.05 * k, 36, 1, true), cm, [0, 0.11 * k, -0.02 * k], headG); band.rotation.x = -0.18;
        const brim = mesh(new THREE.CylinderGeometry(0.13 * k, 0.13 * k, 0.014 * k, 28, 1, false, -Math.PI / 2, Math.PI), cm, [0, 0.1 * k, 0.15 * k], headG); brim.rotation.set(-0.12, Math.PI, 0); brim.scale.set(1, 1, 0.75); }
    }
    if (o.hat) { mesh(new THREE.CylinderGeometry(0.25 * k, 0.25 * k, 0.014 * k, 28), body, [0, 0.095 * k, 0], headG); mesh(new THREE.CylinderGeometry(0.15 * k, 0.16 * k, 0.13 * k, 28), body, [0, 0.165 * k, 0], headG); }
    if (o.glasses) { const gm = mat("#d8d3cc", 0.5); for (const sd of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.045 * k, 0.006 * k, 6, 20), gm, [sd * 0.062 * k, 0.012 * k, 0.158 * k], headG); } }
    const arm = (sd) => {
      const sh = new THREE.Group(); sh.position.set(sd * 0.17 * k, 0.28 * k, 0); waist.add(sh);
      mesh(caps(0.046 * k, 0.16 * k), sleeve, [0, -0.12 * k, 0], sh);
      const el = new THREE.Group(); el.position.y = -0.23 * k; sh.add(el);
      mesh(caps(0.04 * k, 0.15 * k), sleeve, [0, -0.11 * k, 0], el);
      const wr = new THREE.Group(); wr.position.y = -0.21 * k; el.add(wr);
      const hand = mesh(new THREE.SphereGeometry(0.045 * k, 14, 10), skin, [0, -0.035 * k, 0], wr);
      if (o.bag && sd === 1) mesh(rbox(0.06 * k, 0.2 * k, 0.26 * k, 0.03 * k), body, [0, -0.17 * k, 0], wr);
      return { sh, el, wr, hand };
    };
    const leg = (sd) => {
      const hp = new THREE.Group(); hp.position.set(sd * 0.075 * k, 0, 0); hip.add(hp);
      mesh(caps(0.062 * k, 0.24 * k), legs, [0, -0.17 * k, 0], hp);
      const kn = new THREE.Group(); kn.position.y = -0.33 * k; hp.add(kn);
      mesh(caps(0.052 * k, 0.24 * k), legs, [0, -0.15 * k, 0], kn);
      const an = new THREE.Group(); an.position.y = -0.3 * k; kn.add(an);
      mesh(rbox(0.095 * k, 0.07 * k, 0.2 * k, 0.033 * k), shoe, [0, -0.035 * k, 0.035 * k], an);
      return { hp, kn, an };
    };
    const Lr = arm(-1), Rr = arm(1), LL = leg(-1), RL = leg(1);
    const C = { root, hip, waist, neck, headG, head, L: Lr, R: Rr, LL, RL, k, HIPY, hairM,
      setFace(expr = "soft", blink = 0) { if (!spec) { C.__e = expr; return; } const key = expr + "|" + (blink > 0.5 ? 2 : blink > 0.2 ? 1 : 0) + "|" + sat.toFixed(2); if (key === faceKey) return; faceKey = key;
        const src = cv(1024, 512, (x) => paintFace(x, spec, expr, blink)), g = faceC.getContext("2d"); g.clearRect(0, 0, 1024, 512);
        g.filter = sat < 0.999 ? `saturate(${sat.toFixed(3)})` : "none"; g.drawImage(src, 0, 0); g.filter = "none";
        if (sat < 0.999) { g.globalAlpha = (1 - sat) * 0.42; g.fillStyle = "#f4f1ec"; g.fillRect(0, 0, 1024, 512); g.globalAlpha = 1; }
        faceT.needsUpdate = true; },
      setSat(s) { sat = Math.max(0, Math.min(1, s)); },
      pose(p = {}) { const v = (q) => p[q] || 0, h = o.hunch || 0;
        hip.position.set(v("sway"), HIPY + v("bob"), 0); waist.rotation.set(v("waistX") + h, v("waistY"), 0); neck.rotation.set(v("neckX") - h * 0.6, v("neckY"), v("neckZ"));
        Lr.sh.rotation.set(v("shLX"), v("shLY"), v("shLZ") - 0.1); Rr.sh.rotation.set(v("shRX"), v("shRY"), v("shRZ") + 0.1);
        Lr.el.rotation.x = v("elL"); Rr.el.rotation.x = v("elR"); Lr.wr.rotation.x = v("wrL"); Rr.wr.rotation.x = v("wrR");
        LL.hp.rotation.set(v("hipLX"), 0, v("hipLZ")); RL.hp.rotation.set(v("hipRX"), 0, v("hipRZ"));
        LL.kn.rotation.x = v("knL"); RL.kn.rotation.x = v("knR"); LL.an.rotation.x = v("anL"); RL.an.rotation.x = v("anR"); },
    };
    C.pose({}); C.setFace("soft"); root.visible = false; scene.add(root);
    return C;
  }
  // feet exactly on the ground (y 0) after posing: the lowest point of both shoes
  const onGround = (c, gy = 0) => { c.root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c.LL.an).union(new THREE.Box3().setFromObject(c.RL.an)); c.root.position.y += gy - b.min.y; };

  // =========================================================================================== the street (x = WX), ground y 0
  const world = new THREE.Group(); world.position.set(WX, 0, 0); scene.add(world);
  const tiles = tex(cv(256, 256, (x) => { x.fillStyle = "#ece8e2"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#e0dbd3"; x.lineWidth = 3; x.strokeRect(0, 0, 256, 256); }), true, [140, 160]);
  const ground = mesh(new THREE.BoxGeometry(700, 1, 800), mat("#ffffff", 1, { map: tiles }), [0, -0.5, -100], world, false); ground.userData.ground = true;
  const band = mesh(new THREE.BoxGeometry(14, 0.02, 800), mat("#e6e2db", 1), [0, 0.005, -100], world, false); band.userData.ground = true;   // a paler paved band down the middle
  const facade = (cols, rows, seed) => tex(cv(512, 512, (x) => { x.fillStyle = "#f3f0eb"; x.fillRect(0, 0, 512, 512); const cw = 512 / cols, rh = 512 / rows, q = rng(seed);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const wx = i * cw + cw * 0.24, wy = j * rh + rh * 0.2, ww = cw * 0.52, wh = rh * 0.56;
      x.fillStyle = "#e1ddd6"; x.fillRect(wx - 3, wy - 3, ww + 6, wh + 6); x.fillStyle = q() < 0.2 ? "#d6d3cd" : "#e7eaec"; x.fillRect(wx, wy, ww, wh);
      x.fillStyle = "#f7f5f1"; x.fillRect(wx - 6, wy + wh + 2, ww + 12, 7); } }));
  // buildings: [side, z0, z1, height]; side -1 = left (front face at x -26), +1 = right (front face at x +26)
  const BL = [[-1, 60, 32, 40], [-1, 30, 4, 36], [-1, 2, -28, 46], [-1, -30, -52, 34], [-1, -54, -80, 42], [-1, -82, -108, 36], [-1, -110, -140, 48], [-1, -142, -170, 40], [-1, -172, -200, 44], [-1, -202, -236, 38], [-1, -238, -280, 46], [-1, -282, -330, 40],
    [1, 60, 32, 44], [1, 30, 8, 40], [1, 6, -24, 36], [1, -26, -58, 44], [1, -60, -86, 38], [1, -88, -116, 46], [1, -118, -146, 36], [1, -148, -176, 42], [1, -178, -206, 48], [1, -208, -240, 38], [1, -242, -280, 44], [1, -282, -330, 42]];
  BL.forEach(([sd, z0, z1, h], i) => { const d = z0 - z1, cx = sd * (26 + 15), cz = (z0 + z1) / 2, F = facade(Math.max(2, Math.round(d / 5)), Math.max(3, Math.round(h / 8.5)), 11 + i);
    const front = mat("#f1eee9", 0.95, { map: F }), mats = [WH2, WH2, WH2, WH2, WH2, WH2]; mats[sd < 0 ? 0 : 1] = front;
    const b = mesh(new THREE.BoxGeometry(30, h, d - 0.6), mats, [cx, h / 2, cz], world); b.userData.kind = "building";
    mesh(new THREE.BoxGeometry(30.6, 0.8, d), WH, [cx, h + 0.4, cz], world);
    mesh(new THREE.BoxGeometry(0.6, 0.6, d - 0.6), WH, [sd * 25.7, 9.6, cz], world); });   // a ledge over the ground floor
  mesh(new THREE.BoxGeometry(80, 50, 2), WH2, [0, 25, -340], world);   // the far end of the street (the town goes on, white)
  const door = (sd, z) => { mesh(new THREE.BoxGeometry(0.4, 7.4, 4.2), WH, [sd * 25.85, 3.7, z], world); mesh(new THREE.BoxGeometry(0.2, 6.8, 3.4), DARK, [sd * 25.66, 3.4, z], world);
    mesh(new THREE.BoxGeometry(0.3, 0.12, 0.12), mat("#d6d1c9", 0.4), [sd * 25.5, 3.4, z + 1.2], world); };
  door(1, 20); door(-1, -95); door(-1, 18); door(1, -72); door(-1, -125); door(1, -132);
  // trees + lamps (both sides), clear of the walking lanes (|x| < 15); OCC = their trunks (they can hide feet), KEEP = places walkers never go
  const OCC = [], KEEP = [];
  const tree = (x, z, s) => { mesh(new THREE.CylinderGeometry(0.28 * s, 0.4 * s, 7.4 * s, 14), WH2, [x, 3.7 * s, z], world); OCC.push([WX + x - 0.4, 0, z - 0.4, WX + x + 0.4, 7.4 * s, z + 0.4]);
    [[0, 9.6, 0, 3.5], [-1.9, 8.4, 0.6, 2.5], [2.0, 8.7, -0.3, 2.6], [0.3, 11.4, 0.3, 2.3]].forEach(([a, b, c, r]) => mesh(new THREE.SphereGeometry(r * s, 24, 16), WH, [x + a * s, b * s, z + c * s], world)); };
  const lamp = (x, z) => { mesh(new THREE.CylinderGeometry(0.16, 0.22, 14.2, 12), WH, [x, 7.1, z], world); mesh(rbox(2.8, 0.36, 0.8, 0.15), WH, [x - Math.sign(x) * 1.1, 14.2, z], world); OCC.push([WX + x - 0.22, 0, z - 0.22, WX + x + 0.22, 14.2, z + 0.22]); };
  for (const z of [38, 14, -10, -66, -90, -114, -138, -162, -186, -210, -234, -258]) tree(-17.5, z, 1);
  for (const z of [38, 14, -10, -90, -114, -138, -162, -186, -210, -234, -258]) tree(17.5, z, 1);
  for (const z of [26, 2, -54, -78, -102, -126, -150, -174, -198, -222, -246]) { lamp(-19.5, z); lamp(19.5, z); }
  // ---- the cafe (left, front face x -26, z -30..-52): awning, big window, takeaway counter, the 7:40 clock + the sign under it
  const CAFE = new THREE.Group(); CAFE.position.set(-26, 0, -41); world.add(CAFE);
  mesh(new THREE.BoxGeometry(0.3, 8.6, 20.6), WH, [0.15, 4.3, 0], CAFE);
  mesh(new THREE.BoxGeometry(0.2, 6.4, 8.6), GLASS, [0.36, 4.2, 4.4], CAFE);   // window
  for (const d of [-0.2, 4.4, 9.0]) mesh(new THREE.BoxGeometry(0.4, 6.6, 0.3), WH, [0.42, 4.2, d], CAFE);
  mesh(new THREE.BoxGeometry(0.4, 0.3, 9.5), WH, [0.42, 7.5, 4.4], CAFE); mesh(new THREE.BoxGeometry(0.4, 0.3, 9.5), WH, [0.42, 1.0, 4.4], CAFE);
  mesh(new THREE.BoxGeometry(0.2, 4.0, 6.2), DARK, [0.36, 4.6, -5.4], CAFE);   // takeaway hatch
  mesh(new THREE.BoxGeometry(1.6, 0.3, 7.0), WH, [0.9, 2.5, -5.4], CAFE);      // counter ledge (top y 2.65)
  const awn = mesh(new THREE.BoxGeometry(5.2, 0.3, 21), WH, [2.4, 9.2, 0], CAFE); awn.rotation.z = -0.22;
  const sign = cv(1024, 256, (x) => { x.fillStyle = "#f6f4f0"; x.fillRect(0, 0, 1024, 256); x.strokeStyle = "#d8d2c8"; x.lineWidth = 12; x.strokeRect(6, 6, 1012, 244);
    x.fillStyle = "#3a3632"; x.font = "170px Anton, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("CAFE", 512, 136); });
  const sm = mesh(new THREE.PlaneGeometry(4.4, 1.1), mat("#ffffff", 0.8, { map: tex(sign) }), [0.62, 12.0, -5.4], CAFE, false); sm.rotation.y = Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.4, 1.4, 4.8), WH, [0.4, 12.0, -5.4], CAFE);
  const clockC = cv(512, 512, () => {}), clockT = tex(clockC);
  { const x = clockC.getContext("2d"); x.fillStyle = "#fbfaf7"; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = "#cfc9c0"; x.lineWidth = 16; x.beginPath(); x.arc(256, 256, 238, 0, 7); x.stroke(); x.strokeStyle = "#5a554f"; x.lineCap = "round";
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 196 : 176; x.lineWidth = i % 3 ? 8 : 14; x.beginPath(); x.moveTo(256 + Math.sin(a) * r0, 256 - Math.cos(a) * r0); x.lineTo(256 + Math.sin(a) * 218, 256 - Math.cos(a) * 218); x.stroke(); }
    const hA = ((7 + 40 / 60) / 12) * Math.PI * 2, mA = (40 / 60) * Math.PI * 2;
    x.strokeStyle = "#2e2a27"; x.lineWidth = 20; x.beginPath(); x.moveTo(256, 256); x.lineTo(256 + Math.sin(hA) * 120, 256 - Math.cos(hA) * 120); x.stroke();
    x.lineWidth = 12; x.beginPath(); x.moveTo(256, 256); x.lineTo(256 + Math.sin(mA) * 186, 256 - Math.cos(mA) * 186); x.stroke();
    x.fillStyle = "#2e2a27"; x.beginPath(); x.arc(256, 256, 16, 0, 7); x.fill(); clockT.needsUpdate = true; }
  const clock = new THREE.Group(); clock.position.set(1.2, 15.6, -5.4); CAFE.add(clock);
  mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.5, 48), WH, [0, 0, 0], clock).rotation.z = Math.PI / 2;
  const cf = mesh(new THREE.CircleGeometry(2.05, 48), mat("#ffffff", 0.7, { map: clockT }), [0.27, 0, 0], clock, false); cf.rotation.y = Math.PI / 2;
  mesh(new THREE.BoxGeometry(1.6, 0.3, 0.3), WH, [-0.6, 0, 0], clock);
  // ---- the memorial bench (right, straight across from the cafe): seat top y 1.45, sits facing -x, the plaque on the backrest
  const BENCH = new THREE.Group(); BENCH.position.set(14, 0, -41); BENCH.rotation.y = -Math.PI / 2; world.add(BENCH);   // local +z = the way a sitter faces (-x)
  for (const lx of [-2.6, 2.6]) { mesh(new THREE.BoxGeometry(0.3, 1.3, 1.6), WH2, [lx, 0.65, 0], BENCH); mesh(new THREE.BoxGeometry(0.3, 1.9, 0.3), WH2, [lx, 2.1, -0.75], BENCH); }
  for (let i = 0; i < 4; i++) mesh(rbox(6.0, 0.14, 0.36, 0.06), WH, [0, 1.38, -0.6 + i * 0.42], BENCH);
  for (let i = 0; i < 3; i++) mesh(rbox(6.0, 0.36, 0.13, 0.06), WH, [0, 1.95 + i * 0.5, -0.86], BENCH);
  const plaqueC = cv(1024, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, "#efede8"); g.addColorStop(1, "#dcd8d0"); x.fillStyle = g; x.fillRect(0, 0, 1024, 256);
    x.strokeStyle = "#b8b2a8"; x.lineWidth = 10; x.strokeRect(10, 10, 1004, 236); x.fillStyle = "#3d3934"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "600 54px Inter, 'DejaVu Sans', sans-serif"; x.fillText("IN MEMORY OF", 512, 80); x.font = "116px Anton, sans-serif"; x.fillText("NOAH", 512, 170); });
  const plaque = mesh(new THREE.BoxGeometry(1.5, 0.375, 0.04), [WH3, WH3, WH3, WH3, mat("#ffffff", 0.45, { map: tex(plaqueC) }), WH3], [0, 2.45, -0.775], BENCH, false); plaque.userData.name = "plaque";
  tree(19.6, -41.2, 0.9);
  OCC.push([WX + 13.3, 0, -44.2, WX + 14.9, 3.2, -37.8]); KEEP.push([WX + 12.4, -45.5, WX + 16, -36.5]);
  // ---- the mayor's mirror hall (its own room at MX): the big mirror on the back wall opens onto his reflection (in colour); 60 small mirrors
  const HALL = new THREE.Group(); HALL.position.set(MX, 0, 0); scene.add(HALL);
  const hf = mesh(new THREE.BoxGeometry(90, 1, 90), mat("#ffffff", 1, { map: tex(cv(256, 256, (x) => { x.fillStyle = "#efebe5"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#e3ded6"; x.lineWidth = 4; x.strokeRect(0, 0, 256, 256); }), true, [18, 18]) }), [0, -0.5, 0], HALL, false); hf.userData.ground = true;
  const WALLH = 36;
  mesh(new THREE.BoxGeometry(28.2, WALLH, 1), WH, [-15.9, WALLH / 2, -14.7], HALL); mesh(new THREE.BoxGeometry(28.2, WALLH, 1), WH, [15.9, WALLH / 2, -14.7], HALL);
  mesh(new THREE.BoxGeometry(3.6, 2.8, 1), WH, [0, 1.4, -14.7], HALL); mesh(new THREE.BoxGeometry(3.6, WALLH - 8.4, 1), WH, [0, 8.4 + (WALLH - 8.4) / 2, -14.7], HALL);   // the back wall, open for his mirror (x +-1.8, y 2.8-8.4)
  for (const sd of [-1, 1]) mesh(new THREE.BoxGeometry(1, WALLH, 75), WH, [sd * 30, WALLH / 2, 22.5], HALL);
  mesh(new THREE.BoxGeometry(61, WALLH, 1), WH, [0, WALLH / 2, 60], HALL);
  const MIRF = mat("#e7e0d3", 0.45);
  const mirrorPaint = (seed) => tex(cv(256, 352, (x) => { const g = x.createLinearGradient(0, 0, 256, 352); g.addColorStop(0, "#f2f5f6"); g.addColorStop(1, "#dfe6ea"); x.fillStyle = g; x.fillRect(0, 0, 256, 352);
    const s = 0.92 + (seed % 4) * 0.04, cx = 128 + ((seed % 3) - 1) * 10; x.save(); x.translate(cx, 0); x.scale(s, s); x.translate(-128, 0);
    x.fillStyle = "#2e3a5c"; x.beginPath(); x.ellipse(128, 352, 100, 116, 0, Math.PI, 0); x.fill(); x.fillStyle = "#c8403a"; x.beginPath(); x.moveTo(128, 246); x.lineTo(114, 310); x.lineTo(128, 352); x.lineTo(142, 310); x.fill();
    x.fillStyle = "#f0c4a4"; x.beginPath(); x.ellipse(128, 182, 52, 58, 0, 0, 7); x.fill(); x.fillStyle = "#3a2a22"; x.beginPath(); x.ellipse(128, 146, 56, 30, 0, Math.PI, 0); x.fill();
    x.fillStyle = "#2a1a14"; for (const q of [-1, 1]) { x.beginPath(); seed % 5 === 2 && q > 0 ? x.rect(128 + q * 19 - 7, 182, 14, 3) : x.ellipse(128 + q * 19, 182, 5, 7, 0, 0, 7); x.fill(); }
    x.strokeStyle = "#9a4a40"; x.lineWidth = 5; x.beginPath(); x.moveTo(108, 208); x.quadraticCurveTo(128, 224 + (seed % 3) * 3, 148, 208); x.stroke(); x.restore();
    x.fillStyle = "rgba(255,255,255,0.35)"; x.beginPath(); x.moveTo(30, 0); x.lineTo(80, 0); x.lineTo(0, 140); x.lineTo(0, 60); x.fill(); }));
  const PAINTS = [0, 1, 2, 3, 4, 5, 6, 7].map(mirrorPaint);
  const smallMirror = (par, x, y, z, ry, i) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g);
    mesh(rbox(2.5, 3.3, 0.3, 0.1), MIRF, [0, 0, 0], g); mesh(new THREE.PlaneGeometry(2.05, 2.85), mat("#ffffff", 0.3, { map: PAINTS[i % 8], envMapIntensity: 0.4 }), [0, 0, 0.16], g, false); };
  const MSPOTS = []; let mi = 0;
  for (const x of [-3.6, -6.3, -9.0, 3.6, 6.3, 9.0]) for (let r = 0; r < 8; r++) MSPOTS.push([x, 2.2 + r * 3.8]);   // 48 beside his mirror
  for (const x of [-1.3, 1.3]) for (let r = 0; r < 6; r++) MSPOTS.push([x, 10.9 + r * 3.8]);   // 12 above it = 60
  for (const [x, y] of MSPOTS) smallMirror(HALL, x, y, -14.0, 0, mi++);
  const bigF = new THREE.Group(); bigF.position.set(0, 0, -14.1); HALL.add(bigF);
  const GOLD = mat("#d9c49a", 0.35, { envMapIntensity: 0.9 });
  for (const [x, y, w, h] of [[-2.05, 5.6, 0.5, 6.1], [2.05, 5.6, 0.5, 6.1], [0, 2.55, 4.6, 0.5], [0, 8.65, 4.6, 0.5]]) mesh(rbox(w, h, 0.5, 0.12), GOLD, [x, y, 0.1], bigF);
  const glass = mesh(new THREE.PlaneGeometry(3.6, 5.6), mat("#eef4f7", 0.05, { transparent: true, opacity: 0.1, envMapIntensity: 1.2, depthWrite: false }), [0, 5.6, -0.1], bigF, false); glass.castShadow = false;
  const REF = new THREE.Group(); REF.position.set(0, 0, -14.2); REF.scale.z = -1; HALL.add(REF);   // the mirrored hall behind the glass: local z = distance in front of the mirror
  const rfl = mesh(new THREE.BoxGeometry(60, 1, 76), mat("#efebe5", 1), [0, -0.5, 37], REF, false); rfl.userData.ground = true;
  for (const sd of [-1, 1]) mesh(new THREE.BoxGeometry(1, WALLH, 76), WH, [sd * 30, WALLH / 2, 37], REF);
  mesh(new THREE.BoxGeometry(61, WALLH, 1), WH, [0, WALLH / 2, 74.2], REF);
  // ---- the crowd planner's camera maths (= eplib H.move), so the plan sees exactly the rendered camera
  const PC = new THREE.PerspectiveCamera(40, 9 / 16, 0.5, 4000);
  const camAt = (sh, f) => { const c = sh.cam, o = c.o || {}, pos = val(c.pos, f), look = val(c.look, f), k = ss(ramp(f, sh.f0, Math.max(sh.f0 + 1, sh.f1)));
    const d = [look[0] - pos[0], look[1] - pos[1], look[2] - pos[2]], n = Math.hypot(d[0], d[2]) || 1, side = [-d[2] / n, 0, d[0] / n], push = o.push ?? 0.08, drift = o.drift ?? 0.8, rise = o.rise ?? 0, m = k - 0.5;
    const Pp = [0, 1, 2].map((i) => pos[i] + d[i] * push * k + side[i] * drift * m + (i === 1 ? rise * m : 0)), L = look.map((v, i) => v + side[i] * drift * m * 0.35);
    return { pos: Pp, look: L, fov: c.fov + ((o.fovTo ?? c.fov) - c.fov) * k }; };
  const camMat = (c) => { PC.fov = c.fov; PC.position.set(...c.pos); PC.lookAt(new V3(...c.look)); PC.updateProjectionMatrix(); PC.updateMatrixWorld(true);
    return { M: new THREE.Matrix4().multiplyMatrices(PC.projectionMatrix, PC.matrixWorldInverse).elements.slice(), p: c.pos }; };
  const pr = (C, x, y, z) => { const e = C.M, w = e[3] * x + e[7] * y + e[11] * z + e[15]; if (w < 0.3) return null;
    return [((e[0] * x + e[4] * y + e[8] * z + e[12]) / w + 1) / 2, (1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / w) / 2]; };
  const rectOf = (C, x0, y0, z0, x1, y1, z1) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) { const s = pr(C, x, y, z); if (!s) return null; a = Math.min(a, s[0]); b = Math.min(b, s[1]); c = Math.max(c, s[0]); d = Math.max(d, s[1]); }
    return { x0: a, y0: b, x1: c, y1: d, w: c - a, h: d - b }; };
  const inF = (R) => { const w = Math.max(0, Math.min(1, R.x1) - Math.max(0, R.x0)), h = Math.max(0, Math.min(1, R.y1) - Math.max(0, R.y0)); return (w * h) / Math.max(1e-9, R.w * R.h); };
  const ovl = (A, B) => { if (!A || !B) return 0; const w = Math.max(0, Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0)), h = Math.max(0, Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0)); return (w * h) / Math.max(1e-9, B.w * B.h); };
  const inside = (R, p, m = 0.1) => !!R && !!p && p[0] > R.x0 + R.w * m && p[0] < R.x1 - R.w * m && p[1] > R.y0 && p[1] < R.y1;
  const snap = (C, x, z, Hh, hd = null, hw = 0.72) => { const d = Math.hypot(x - C.p[0], z - C.p[2]), sx = hw + (hd === null ? 0 : Math.abs(Math.sin(hd)) * 0.2), sz = hw + (hd === null ? 0 : Math.abs(Math.cos(hd)) * 0.2), R = rectOf(C, x - sx, 0, z - sz, x + sx, Hh, z + sz); if (!R) return { behind: true, d, x, z };
    const facing = hd === null ? 1 : (Math.sin(hd) * (C.p[0] - x) + Math.cos(hd) * (C.p[2] - z)) / Math.max(1e-6, d);
    const hr = 0.13 * Hh, hy = 0.885 * Hh;
    return { x, z, Hh, d, facing, R, HR: rectOf(C, x - hr, hy - hr, z - hr, x + hr, hy + hr, z + hr), CR: rectOf(C, x - hw * 0.75, 0.42 * Hh, z - hw * 0.75, x + hw * 0.75, Hh, z + hw * 0.75),
      feet: (() => { const ax = hd === null ? 0 : Math.sin(hd), az = hd === null ? 1 : Math.cos(hd), fp = [];
        for (const [a, b] of [[1.0, 0], [-1.0, 0], [0.5, 0.3], [-0.5, -0.3], [0, 0.3], [0, -0.3]]) fp.push(pr(C, x + ax * a + az * b, 0.12, z + az * a - ax * b)); return fp; })() }; };
  const PLANS = {};
  // [walker, x0, z0, heading, speed] per crowd shot (made with WWDUMP=1, see planCrowd)
  const PLANNED = {   // PLANNED-TABLE
    hook: [[0,-10.583,-95.214,0,0.1],[1,-0.678,-163.382,0,0.1002],[2,-1.778,-115.727,3.1416,0.1067],[3,0.909,-145.35,0,0.11],[4,2.469,-161.084,0,0.109]],
    drain: [[0,-2.273,-67.739,3.1416,0],[1,-3.971,-72.117,3.1416,0],[2,-1.597,-70.394,3.1416,0],[3,-0.712,-66.228,3.1416,0],[4,-3.968,-66.001,3.1416,0],[5,-4.212,-68.373,3.1416,0],[6,-1.86,-72.571,3.1416,0]],
    pov: [[0,-11.533,-41.566,0,0],[1,-10.333,-47.162,-1.5708,0],[2,-13.625,-45.181,-1.5708,0],[3,-12.361,-49.84,-1.5708,0],[4,-13.43,-43.19,-1.5708,0]],
    hate: [[0,-7.718,-43.009,-1.5708,0],[1,-10.925,-40.535,1.5708,0],[2,-9.946,-43.582,3.1416,0]],
    rule: [[0,11.489,-181.494,3.1416,0.1202],[1,-11.613,-185.124,3.1416,0]],
    mon: [[0,2.378,-173.798,0,0.1052],[1,-8.721,-111.486,3.1416,0.1048],[2,1.508,-192.829,0,0.1027]],
    tue: [[0,12.395,-144.943,3.1416,0.1032],[1,13.839,-154.252,3.1416,0.1017]],
    wed: [[0,-12.167,-187.853,3.1416,0.1008],[1,-12.912,-184.817,3.1416,0.1017],[2,7.111,-245.031,0,0.108]],
    thu: [[0,-11.677,-208.152,3.1416,0.1045],[1,-11.435,-212.018,3.1416,0.1015]],
    today: [[0,-3.417,-217.494,3.1416,0],[1,-4.22,-220.703,3.1416,0],[2,-4.008,-215.272,3.1416,0],[3,-1.295,-217.26,3.1416,0],[4,-0.667,-212.76,3.1416,0],[5,-3.551,-212.577,3.1416,0],[6,-1.415,-219.426,3.1416,0]],
    nohellos: [[0,10.273,-36.055,0,0],[1,10.856,-41.185,3.1416,0],[2,10.761,-38.93,3.1416,0]],
    echo: [[0,-13.387,-118.783,3.1416,0.096],[1,5.554,-119.638,3.1416,0],[2,0.114,-129.155,3.1416,0.1083],[3,1.451,-145.297,3.1416,0.0991],[4,-2.619,-151.311,3.1416,0],[5,2.55,-174.296,3.1416,0],[6,-12.433,-123.35,3.1416,0.1246],[7,5.265,-169.646,3.1416,0.1096],[8,2.651,-77.999,3.1416,0],[9,2.316,-81.524,3.1416,0]]
  };
  const DROP = {};   // DROP-TABLE
  // the plans are made once (WWDUMP=1: best of 8 seeds), then checked frame by frame by the gate's own clip check; a walker it flags is dropped
  function planCrowd(sh) {
    if (PLANS[sh.f0]) return PLANS[sh.f0];
    if (!window.WWDUMP && PLANNED[sh.id]) return (PLANS[sh.f0] = PLANNED[sh.id].filter((a) => !(DROP[sh.id] || []).includes(a[0])).map(([wi, x0, z0, hd, sp]) => ({ wi, x0, z0, hd, sp })));
    let best = null; for (let seed = 0; seed < (window.WWDUMP ? 8 : 1); seed++) { const r = planOnce(sh, seed); if (!best || r.acc.length > best.acc.length) best = r; }
    if (window.WWDEBUG) console.log("plan", sh.id, best.acc.length + "/" + sh.crowd.n, JSON.stringify(best.why));
    if (window.WWDUMP) (window.WWPLANS ||= {})[sh.id] = best.acc.map((a) => [a.wi, +a.x0.toFixed(3), +a.z0.toFixed(3), +a.hd.toFixed(4), +a.sp.toFixed(4)]);
    return (PLANS[sh.f0] = best.acc);
  }
  function planOnce(sh, seed) {
    const cs = sh.crowd, q = rng(7919 + sh.f0 * 31 + seed * 104729), fr = [];
    for (let f = sh.f0; f <= sh.f1; f += 2) fr.push(f); if (fr[fr.length - 1] !== sh.f1) fr.push(sh.f1);
    const C = fr.map((f) => camMat(camAt(sh, f))), others = fr.map(() => []);
    for (const a of cs.avoid || []) fr.forEach((f, i) => { const [x, z] = a.at(f); others[i].push({ ...snap(C[i], x, z, a.h || 5, null, a.hw || 0.72), face: true, r: a.r || 1.3 }); });
    const occ = C.map((Ci) => OCC.map((b) => ({ R: rectOf(Ci, ...b), d: Math.hypot((b[0] + b[3]) / 2 - Ci.p[0], (b[2] + b[5]) / 2 - Ci.p[2]) })).filter((o) => o.R && inF(o.R) > 0));
    const c0 = camAt(sh, sh.f0), fx0 = c0.look[0] - c0.pos[0], fz0 = c0.look[2] - c0.pos[2], fn = Math.hypot(fx0, fz0), fw = [fx0 / fn, fz0 / fn], rt = [-fw[1], fw[0]];
    const hh = Math.atan(Math.tan((c0.fov * Math.PI) / 360) * 9 / 16), dmin = cs.minD || 8, dmax = cs.dmax || 110;
    const wsum = cs.dirs.reduce((s, d) => s + d[1], 0), acc = [], why = {}, no = (k) => { why[k] = (why[k] || 0) + 1; ok = false; };
    let ok = true;
    for (let tries = 0; acc.length < cs.n && tries < (cs.tries || 4000); tries++) {
      const wi = acc.length, Hh = WALK[wi].Hh; let r = q() * wsum, hd = cs.dirs[0][0]; for (const [h, wt] of cs.dirs) { if (r < wt) { hd = h; break; } r -= wt; }
      const spr = cs.sp || [0.095, 0.125], sp = q() < (cs.stand ?? 0.25) ? 0 : spr[0] + q() * (spr[1] - spr[0]), a = (0.04 + 0.92 * q()) * 2 * hh - hh, dd = dmin + (dmax - dmin) * Math.pow(q(), 1.4);
      const x0 = c0.pos[0] + dd * (fw[0] * Math.cos(a) + rt[0] * Math.sin(a)) - WX, z0 = c0.pos[2] + dd * (fw[1] * Math.cos(a) + rt[1] * Math.sin(a));
      if (x0 < cs.x[0] || x0 > cs.x[1]) { why.band = (why.band || 0) + 1; tries--; if (why.band > 40000) break; continue; }
      const snaps = []; let seen = false; ok = true;
      for (let i = 0; i < fr.length && ok; i++) {
        const t = (fr[i] - sh.f0) * sp, x = WX + x0 + Math.sin(hd) * t, z = z0 + Math.cos(hd) * t;
        if (Math.abs(x - WX) > 15.5 || KEEP.some((k) => x > k[0] - 1 && x < k[2] + 1 && z > k[1] - 1 && z < k[3] + 1)) { no("keep"); break; }
        const s = snap(C[i], x, z, Hh, hd); snaps.push(s);
        if (s.d < (cs.minD || 8)) { no("lens"); break; }
        if (s.behind) { if (s.d < 45) no("behind"); continue; }
        if (inF(s.R) <= 0) continue;
        seen = true;
        if (!s.HR || !s.CR) { no("rect"); break; }
        if (s.HR.h > 0.032 && inF(s.HR) < 0.995) { no("headcut"); break; }                                   // head cut by the frame edge
        if (s.CR.h > 0.1 && Math.max(0, -s.CR.x0, s.CR.x1 - 1) / s.CR.w > 0.12) { no("bodycut"); break; }   // body cut at the side
        if (s.HR.h > 0.026 && s.facing > 0.25) { const hx = (s.HR.x0 + s.HR.x1) / 2, hy = (s.HR.y0 + s.HR.y1) / 2;
          if (hy < 0.1 || (hy > 0.78 && hx < 0.91) || (hx > 0.87 && hy > 0.38) || (s.HR.y1 > 0.58 && s.HR.y0 < 0.76 && s.HR.x1 > 0.12 && s.HR.x0 < 0.88)) { no("ui"); break; } }
        if (s.R.h < 0.42 && inF(s.CR) > 0.75 && s.feet.some((p) => !p || p[1] > 0.985 || p[0] < 0.01 || p[0] > 0.99)) { no("feetout"); break; }   // feet out of frame (wide)
        for (const E of others[i]) {
          if (Math.hypot(x - E.x, z - E.z) < (E.face ? 1.4 + (E.r || 1.3) : 2.0)) { no("bump"); break; }
          if (E.behind) continue;
          const [nr, fa] = s.d < E.d ? [s, E] : [E, s];
          if (fa.R.h < 0.4 && fa.feet.some((p) => inside(nr.R, p, 0))) { no(fa.face ? "herfeet" : nr.face ? "feetbehindher" : "feet"); break; }
          if (((fa.face || (fa.HR.h > 0.026 && fa.facing > 0.25)) && ovl(nr.R, fa.HR) > 0.12) || (fa.face && ovl(nr.R, fa.R) > 0.25)) { no(fa.face ? "herface" : "face"); break; }
          if (nr.face && fa.R.h > 0.12 && fa.R.h > 0.45 * nr.R.h && ovl(nr.R, fa.R) > 0.2) { no("behindher"); break; }   // no 'two-headed' blob: a big walker half behind a main character
        }
        if (!ok) break;
        for (const o of occ[i]) if (o.d < s.d && s.feet.filter((p) => inside(o.R, p, 0)).length >= 2) { no("occ"); break; }
      }
      if (!ok) continue; if (!seen) { why.unseen = (why.unseen || 0) + 1; continue; }
      acc.push({ wi, x0, z0, hd, sp });
      snaps.forEach((s, i) => others[i].push(s));
    }
    return { acc, why };
  }

  // =========================================================================================== people (all in CH: the gate checks every one)
  const GIRL_FACE = { skin: "#eec0a2", iris: "#5b3526", irisLo: "#c99062", lash: "#2b1812", brow: "#5a3426", lip: "#a24e44" };
  const gm = { coat: mat("#cf7a5f", 0.88), belt: mat("#b9654c", 0.8), scarf: mat("#dcaa55", 1), skin: mat("#eec0a2", 0.7), legs: mat("#8a6f66", 0.9), shoe: mat("#6b4a3a", 0.7) };
  const girl = person({ h: 1.6, body: gm.coat, coat: gm.coat, coatA: true, belt: gm.belt, sleeve: gm.coat, skin: gm.skin, legs: gm.legs, shoe: gm.shoe, face: GIRL_FACE, hair: "bob", hairC: "#6c4232" });
  { const k = girl.k;   // the scarf: two soft rings at the collar
    const s1 = mesh(new THREE.TorusGeometry(0.088 * k, 0.05 * k, 14, 36), gm.scarf, [0, 0.35 * k, 0.006 * k], girl.waist); s1.rotation.x = Math.PI / 2 - 0.1;
    const s2 = mesh(new THREE.TorusGeometry(0.07 * k, 0.04 * k, 14, 36), gm.scarf, [0, 0.397 * k, 0.004 * k], girl.waist); s2.rotation.x = Math.PI / 2 + 0.08; }
  CH.wgirl = girl;
  const C0 = new Map(), keep0 = (m) => { if (!C0.has(m)) C0.set(m, m.color.clone()); };
  for (const m of Object.values(gm)) keep0(m); keep0(girl.hairM); keep0(girl.hairM.userData.inner);
  const WHITE = new THREE.Color("#f3f0eb"), WHITE2 = new THREE.Color("#e8e4de");
  const drain = (m, k, w = WHITE) => m.color.copy(C0.get(m)).lerp(w, k);
  // the cups (held props: origin = the cup's centre = the grip; every part is the grip)
  const cupG = () => { const g = new THREE.Group(), k = girl.k;
    const body = mat("#a9c7b5", 0.6), lid = mat("#d9b38c", 0.5), slv = mat("#c98f6b", 0.9);
    [mesh(lathe([[0.036 * k, -0.055 * k], [0.044 * k, 0.045 * k], [0.046 * k, 0.057 * k], [0, 0.057 * k]], 24), body, [0, 0, 0], g),
     mesh(lathe([[0, 0.053 * k], [0.049 * k, 0.053 * k], [0.047 * k, 0.07 * k], [0.02 * k, 0.075 * k], [0.015 * k, 0.085 * k], [0, 0.085 * k]], 24), lid, [0, 0, 0], g),
     mesh(new THREE.CylinderGeometry(0.0395 * k, 0.0428 * k, 0.045 * k, 24, 1, true), slv, [0, 0, 0], g),
     (() => { const b = mesh(new THREE.CircleGeometry(0.036 * k, 24), body, [0, -0.055 * k, 0], g); b.rotation.x = Math.PI / 2; return b; })()].forEach((o) => { o.userData.grip = true; });
    g.userData.mats = [body, lid, slv]; g.userData.name = "cup"; g.visible = false; scene.add(g); for (const m of g.userData.mats) keep0(m); return g; };
  const cups = [cupG(), cupG(), cupG()];   // [right hand, left hand, on the bench]
  const CUPBOT = 0.055 * girl.k;   // cup origin -> bottom
  const hold = (u, c, key, side) => { c.root.updateMatrixWorld(true); const h = c[side].hand.getWorldPosition(new V3()); u.position.copy(h); u.rotation.set(0, 0, 0); u.userData.holder = key; G2.H.actor(u); };
  const G2 = { H: null };
  // the white crowd: 14 walkers (1.5-1.85 m), a few coats, bags, packs, hats
  const q = rng(11), WALK = [];
  for (let i = 0; i < 14; i++) { const h = 1.5 + q() * 0.35, coat = q() < 0.45, w = person({ h, body: i % 3 ? WH : WH2, coat: coat ? (i % 2 ? WH2 : WH) : null, bag: q() < 0.3, pack: q() < 0.2, hat: q() < 0.15, shoe: WH3 });
    w.Hh = h * U; CH["w" + i] = w; WALK.push(w); }
  // grandpa (white) + his cat (in colour), Mrs. Lee (white) + the mailman (in colour), the mayor (white) + his reflection (in colour), the couple
  const grandpa = person({ h: 1.62, body: WH2, hunch: 0.12, glasses: true, shoe: WH3 }); CH.wgrandpa = grandpa;
  const lee = person({ h: 1.52, body: WH, coat: WH2, shoe: WH3, hair: "short", hairC: "#f0ede8" }); CH.wlee = lee;
  const MAILF = { skin: "#e8b896", iris: "#3e2a20", irisLo: "#9a6a48", lash: "#2b1812", brow: "#4a3020", lip: "#9a5040", man: true, mustache: "#5a3a28" };
  const mailman = person({ h: 1.78, body: "#3d6fb6", legs: "#2f4f80", sleeve: "#3d6fb6", skin: "#e8b896", shoe: "#2b2b30", face: MAILF, hair: "cap", hairC: "#4a3020", capC: "#2f5a99", bag: true }); CH.wmail = mailman;
  const mayor = person({ h: 1.74, body: WH, legs: WH2, belly: true, hair: "short", hairC: "#ece8e2", shoe: WH3 }); CH.wmayor = mayor;
  const MAYF = { skin: "#f0c4a4", iris: "#3e2a20", irisLo: "#9a6a48", lash: "#2b1812", brow: "#3a2a22", lip: "#9a4a40", man: true };
  const mayorR = person({ h: 1.74, body: "#2e3a5c", legs: "#2e3a5c", sleeve: "#2e3a5c", skin: "#f0c4a4", belly: true, hair: "short", hairC: "#3a2a22", face: MAYF, shoe: "#1d1d22" });
  { const k = mayorR.k; const tie = mesh(new THREE.BoxGeometry(0.05 * k, 0.2 * k, 0.02 * k), mat("#c8403a", 0.6), [0, 0.2 * k, 0.17 * k], mayorR.waist); tie.rotation.x = -0.12; }
  scene.remove(mayorR.root); REF.add(mayorR.root); mayorR.root.visible = false;   // lives in the mirrored hall (a reflection, not a person)
  const MANF = { skin: "#e6b996", iris: "#2e3a4a", irisLo: "#7a8a9a", lash: "#2b1812", brow: "#2e2420", lip: "#9a5040", man: true };
  const manM = { body: mat("#5b7fa6", 0.85), legs: mat("#3e4a5a", 0.9), skin: mat("#e6b996", 0.7), shoe: mat("#2e2a28", 0.8) };
  const man = person({ h: 1.8, body: manM.body, legs: manM.legs, sleeve: manM.body, skin: manM.skin, shoe: manM.shoe, face: MANF, hair: "short", hairC: "#2e2420" }); CH.wman = man;
  for (const m of Object.values(manM)) keep0(m); keep0(man.hairM);
  const woman = person({ h: 1.6, body: WH, coat: WH2, shoe: WH3 }); CH.wwoman = woman;
  // the cat (in colour), cradled in grandpa's arms: an actor; every part is the grip. Local: head toward +x, face toward +z.
  const CAT = new THREE.Group(); CAT.userData.name = "cat"; scene.add(CAT); CAT.visible = false;
  { const o = mat("#e08a3c", 0.85), o2 = mat("#f6d2a2", 0.9), add = (g, m, p, par = CAT) => { const x = mesh(g, m, p, par); x.userData.grip = true; return x; };
    add(new THREE.SphereGeometry(0.44, 28, 18), o, [0, 0, 0]).scale.set(1.28, 0.92, 0.92);
    add(new THREE.SphereGeometry(0.3, 20, 14), o2, [0.3, -0.06, 0.2]).scale.set(1.0, 1.0, 0.7);
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.12, 12, 10), o2, [0.42, -0.34, s * 0.16]).scale.set(1.2, 0.8, 1);
    const hd = new THREE.Group(); hd.position.set(0.6, 0.3, 0.06); CAT.add(hd);
    const catFace = tex(cv(512, 256, (x) => { x.fillStyle = "#e08a3c"; x.fillRect(0, 0, 512, 256); x.fillStyle = "#f6d2a2"; x.beginPath(); x.ellipse(128, 160, 52, 34, 0, 0, 7); x.fill();
      x.strokeStyle = "#4a2614"; x.lineWidth = 7; x.lineCap = "round";
      for (const s of [-1, 1]) { x.beginPath(); x.moveTo(128 + s * 40 - 16, 116); x.quadraticCurveTo(128 + s * 40, 130, 128 + s * 40 + 16, 116); x.stroke(); }
      x.fillStyle = "#d9776f"; x.beginPath(); x.moveTo(120, 146); x.lineTo(136, 146); x.lineTo(128, 155); x.fill(); x.lineWidth = 4; x.beginPath(); x.moveTo(128, 155); x.quadraticCurveTo(119, 167, 109, 161); x.moveTo(128, 155); x.quadraticCurveTo(137, 167, 147, 161); x.stroke();
      x.strokeStyle = "rgba(90,50,30,0.5)"; x.lineWidth = 2; for (const s of [-1, 1]) for (const dy of [-6, 4]) { x.beginPath(); x.moveTo(128 + s * 50, 150 + dy); x.lineTo(128 + s * 92, 146 + dy * 1.6); x.stroke(); }
      x.strokeStyle = "rgba(170,90,30,0.6)"; x.lineWidth = 6; for (const dx of [-18, 0, 18]) { x.beginPath(); x.moveTo(128 + dx, 62); x.lineTo(128 + dx * 0.8, 84); x.stroke(); } }));
    add(new THREE.SphereGeometry(0.36, 28, 18), mat("#ffffff", 0.85, { map: catFace }), [0, 0, 0], hd).scale.set(1.05, 0.95, 1);
    for (const s of [-1, 1]) { const e = add(new THREE.ConeGeometry(0.13, 0.26, 4), o, [s * 0.2, 0.3, -0.02], hd); e.rotation.z = -s * 0.32; }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(-0.5, -0.05, 0), new V3(-0.72, -0.3, 0.12), new V3(-0.66, -0.66, 0.3), new V3(-0.4, -0.78, 0.38)]), 16, 0.085, 8), o, [0, 0, 0]); }
  // Mrs. Lee's 30 packages (5 x 3 x 2, against her facade) + #31 in the mailman's hands
  const BOX = mat("#efebe4", 0.95), TAPE = mat("#dcd6cc", 0.9);
  const box = (w, h, d) => { const g = new THREE.Group(); mesh(new THREE.BoxGeometry(w, h, d), BOX, [0, h / 2, 0], g); mesh(new THREE.BoxGeometry(w + 0.02, 0.02, 0.3), TAPE, [0, h + 0.005, 0], g); return g; };
  const STACK = new THREE.Group(); STACK.position.set(WX - 24.2, 0, -103.0); scene.add(STACK);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) for (let l = 0; l < 2; l++) { const b = box(1.7, 1.5, 1.6); b.position.set(l * 1.72, j * 1.52, -i * 1.74); b.rotation.y = (((i * 7 + j * 3 + l) % 5) - 2) * 0.02; STACK.add(b); }
  STACK.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  const BOX31 = new THREE.Group(); BOX31.userData.name = "box31"; { const b = box(1.5, 1.2, 1.4); b.position.y = -0.6; BOX31.add(b); } BOX31.traverse((o) => { if (o.isMesh) { o.userData.grip = true; o.castShadow = true; } }); BOX31.visible = false; scene.add(BOX31);
  // the dog (white): an actor that trots past the bench and never looks
  const DOG = new THREE.Group(); DOG.userData.name = "dog"; DOG.visible = false; scene.add(DOG);
  const dogLegs = [];
  { const dm = mat("#f4f1ec", 0.9); mesh(caps(0.42, 1.3), dm, [0, 1.62, 0], DOG).rotation.x = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.44, 20, 14), dm, [0, 2.22, 1.16], DOG); mesh(caps(0.2, 0.32), dm, [0, 2.08, 1.62], DOG).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.18, 12, 8), dm, [s * 0.32, 2.36, 1.0], DOG); e.scale.set(0.6, 1.4, 0.8); }
    mesh(caps(0.08, 0.7), dm, [0, 2.0, -1.08], DOG).rotation.x = -0.9;
    for (const [x, z] of [[-0.24, 0.62], [0.24, 0.62], [-0.24, -0.62], [0.24, -0.62]]) { const lg = new THREE.Group(); lg.position.set(x, 1.5, z); DOG.add(lg); mesh(caps(0.12, 1.12), dm, [0, -0.74, 0], lg); dogLegs.push(lg); } }
  // the day label (a clean screen panel, never over a face, out of the caption band)
  const DAY = uiPanel(1, 0.22, 1024, 224); DAY.userData.name = "daylabel"; DAY.visible = false;
  const paintDay = (t, a) => { const key = t + a.toFixed(2); if (DAY.userData.key === key) return; DAY.userData.key = key; const g = DAY.userData.P.g; g.clearRect(0, 0, 1024, 224);
    g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "150px Anton, sans-serif"; g.shadowColor = "rgba(255,255,255,0.85)"; g.shadowBlur = 28;
    g.fillStyle = t === "TODAY" ? "#c8553d" : "#2b2926"; g.fillText(t, 512, 118, 960); g.globalAlpha = 1; g.shadowBlur = 0; DAY.userData.P.tex.needsUpdate = true; };
  // the hook text: clean, dark, one coloured word; drawn on the engine's hook panel so the gate reads it
  const paintHook = (m) => { if (m.userData.key === "white-hook") return; m.userData.key = "white-hook"; const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = "150px Anton, sans-serif"; g.shadowColor = "rgba(255,255,255,0.9)"; g.shadowBlur = 30;
    g.fillStyle = "#2b2926"; g.fillText("ONLY MY SOULMATE", 512, 110, 980);
    const a = "HAS ", b = "COLOR", wa = g.measureText(a).width, wb = g.measureText(b).width, x0 = 512 - (wa + wb) / 2; g.textAlign = "left";
    g.fillText(a, x0, 262); g.fillStyle = "#d4553f"; g.fillText(b, x0 + wa, 262); g.shadowBlur = 0; m.userData.P.tex.needsUpdate = true; };

  // ---- the girl's reach to put a cup on the bench (solved once on the rig: right hand at the seat height, far enough forward)
  const HOLDP = { shLX: -0.42, shRX: -0.42, elL: -1.25, elR: -1.25, shLZ: 0.16, shRZ: -0.16, wrL: 0.25, wrR: 0.25 };
  const SEATCUP = 1.45 + CUPBOT + 0.005;   // cup origin height when it stands on the seat
  const REACH = (() => { let best = null; const c = girl;
    for (let wx = 0.2; wx <= 0.71; wx += 0.1) for (let sx = -1.8; sx <= 0.01; sx += 0.15) for (let el = -1.4; el <= 0.01; el += 0.15) for (const kn of [0.6, 0.8, 1.0, 1.2, 1.4]) {
      const hp = -Math.min(0.85, kn * 0.6), an = -(hp + kn);
      const p = { ...HOLDP, shLX: -0.95, elL: -1.75, shLZ: 0.12, waistX: wx, shRX: sx, elR: el, shRZ: -0.05, wrR: 0, knL: kn, knR: kn, hipLX: hp, hipRX: hp, anL: an, anR: an, neckX: 0.3 };
      c.root.position.set(0, 0, 0); c.root.rotation.set(0, 0, 0); c.pose(p); onGround(c); c.root.updateMatrixWorld(true);
      const h = c.R.hand.getWorldPosition(new V3()), cost = (h.y - SEATCUP) ** 2 * 60 + Math.max(0, 1.2 - h.z) ** 2 * 20 + wx * 0.03 + kn * 0.02;
      if (!best || cost < best.cost) best = { cost, p, h: h.clone() };
    }
    c.pose({}); return best; })();
  // where the bench cup stands: right under her hand at the deepest point of the reach
  const BENCHCUP = [WX + 13.75, SEATCUP, -40.2];
  const PLACE_AT = [BENCHCUP[0] - REACH.h.z, BENCHCUP[2] + REACH.h.x];   // her root (she faces +x: local z -> world +x, local x -> world -z)

  // =========================================================================================== per-shot helpers
  const props = [STACK, BOX31, CAT, DOG, ...cups];
  const GG = {
    reset(f, H) { G2.H = H; for (const o of props) o.visible = false; DAY.visible = false; mayorR.root.visible = false;
      girl.setSat(1); for (const m of C0.keys()) drain(m, 0); man.setSat(1); },
    cam(f, H, S, sh) {
      const c = sh.cam, o = c.o || {}, pos = val(c.pos, f), look = val(c.look, f);
      H.move(sh.f0, sh.f1, pos, look, c.fov, o); H.mood("day");
      S.look = "white"; S.motion = false;
      S.grade = { expo: o.expo ?? 0.97, sat: o.sat ?? 1.02, vig: 0.2, tint: o.warm ? WARM : [1.01, 1.0, 0.985] }; S.bloom = 0.1; S.bloomT = 0.97; S.rim = o.rim ?? 1.25; S.fill = 0.3;
      const [px, , pz] = S.cam.pos, [lx, , lz] = S.cam.look, dx = px - lx, dzz = pz - lz, n = Math.hypot(dx, dzz) || 1, a = o.keyA ?? 0.75;
      const kx = (dx / n) * Math.cos(a) - (dzz / n) * Math.sin(a), kz = (dx / n) * Math.sin(a) + (dzz / n) * Math.cos(a);
      S.sunFrom = [kx * 46, 62, kz * 46]; S.center = val(o.center, f) || [lx, 0, lz]; S.shadowR = o.shadowR ?? 30;
    },
    hook(S, f) { const m = W.ov.ephook; S.ov.push(() => { paintHook(m); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); A.overlay(m, 0, 0.7, 0.12 * p); }); },
    day(S, f, t, f0) { S.ov.push(() => { paintDay(t, ss(ramp(f, f0, f0 + 5))); A.overlay(DAY, 0, 0.72, 0.075); }); },
    crowd(f, sh) { for (const { wi, x0, z0, hd, sp } of planCrowd(sh)) { const w = WALK[wi], t = (f - sh.f0) * sp;
      placeChar(w, [WX + x0 + Math.sin(hd) * t, 0, z0 + Math.cos(hd) * t], hd, sp ? POSES.walk(t / (0.168 * w.k) + wi * 1.3, 0.7) : POSES.idle(f + wi * 37), "soft", 0); G2.H.feet(w, 0); } },
    // the girl: pos, ry, o: { walk: distance walked, idle, cups: 0|1|2, drain: {hair, scarf, coat, cups, all}, face, neckY, neckX, pose }
    girl(f, pos, ry, o = {}) {
      const d = o.drain || {}, all = d.all || 0;
      drain(gm.scarf, Math.max(d.scarf || 0, all)); drain(gm.coat, Math.max(d.coat || 0, all)); drain(gm.belt, Math.max(d.coat || 0, all), WHITE2);
      drain(girl.hairM, Math.max(d.hair || 0, all)); drain(girl.hairM.userData.inner, Math.max(d.hair || 0, all), WHITE2);
      drain(gm.skin, all); drain(gm.legs, all, WHITE2); drain(gm.shoe, all, WHITE2); girl.setSat(1 - all);
      for (const c of cups) for (const m of c.userData.mats) drain(m, Math.max(d.cups || 0, all));
      const nc = o.cups ?? 0, hands = nc > 0 ? HOLDP : {};
      let p;
      if (o.pose) p = o.pose;
      else if (o.walk !== undefined) { const w = POSES.walk(o.walk / (0.168 * girl.k), 0.7); p = nc > 0 ? { ...w, ...hands, waistY: w.waistY * 0.5 } : w; }
      else p = addPose(POSES.idle(f), nc > 0 ? hands : { shLZ: -0.02, shRZ: 0.02, elL: -0.18, elR: -0.18 });
      if (o.neckY) p.neckY = (p.neckY || 0) + o.neckY; if (o.neckX) p.neckX = (p.neckX || 0) + o.neckX;
      placeChar(girl, pos, ry, p, o.face || "soft", G2.H.blink(3)); G2.H.feet(girl, pos[1]);
      if (nc >= 1 && !o.noRight) hold(cups[0], girl, "wgirl", "R"); if (nc >= 2) hold(cups[1], girl, "wgirl", "L");
    },
    // she puts the second cup on the bench: reach (825-850), let go at the deepest point, straighten up and step back (850-870)
    place(f) {
      const t = ss(ramp(f, 826, 846)), back = ss(ramp(f, 850, 870)), r = f < 846 ? t : 1 - ss(ramp(f, 846, 862)), let_go = f >= 846;
      const p = mixPose(HOLDP, REACH.p, r);
      GG.girl(f, [PLACE_AT[0] - back * 0.7, 0, PLACE_AT[1] + back * 0.3], Math.PI / 2 - back * 0.35, { pose: p, cups: 2, noRight: let_go, face: "soft" });
      if (let_go) GG.cupOnBench(true);
    },
    cupOnBench(on) { if (!on) return; const c = cups[2]; c.position.set(...BENCHCUP); c.rotation.set(0, 0, 0); c.userData.holder = null; G2.H.actor(c); },
    grandpa(f, pos, ry, o) {
      const p = addPose(POSES.idle(f), { shLX: -0.62, shRX: -0.62, elL: -1.3, elR: -1.3, shLZ: 0.24, shRZ: -0.24, wrL: 0.3, wrR: 0.3, neckX: (o.neckX || 0) + 0.18, waistX: o.waistX || 0 });
      placeChar(grandpa, pos, ry, p, "soft", 0); G2.H.feet(grandpa, 0); grandpa.root.updateMatrixWorld(true);
      const a = grandpa.L.hand.getWorldPosition(new V3()), b = grandpa.R.hand.getWorldPosition(new V3()), fw = new V3(Math.sin(ry), 0, Math.cos(ry));
      CAT.position.set((a.x + b.x) / 2 + fw.x * 0.1, (a.y + b.y) / 2 + 0.42, (a.z + b.z) / 2 + fw.z * 0.1); CAT.rotation.set(0, ry, 0); CAT.userData.holder = "wgrandpa"; G2.H.actor(CAT);
    },
    lee(f) {
      const give = ss(ramp(f, 352, 372));
      placeChar(lee, P(-20.8, 0, -97.6), 1.2, addPose(POSES.idle(f), { shLX: -0.3 - 0.3 * give, shRX: -0.3 - 0.3 * give, elL: -1.4 + 0.3 * give, elR: -1.4 + 0.3 * give, shLZ: 0.3, shRZ: -0.3, neckX: -0.1 }), "soft", 0); G2.H.feet(lee, 0);
      const arms = { shLX: -0.55 - 0.25 * give, shRX: -0.55 - 0.25 * give, elL: -1.15 + 0.3 * give, elR: -1.15 + 0.3 * give, shLZ: 0.34, shRZ: -0.34 };
      placeChar(mailman, P(-17.4, 0, -97.0), -0.25, addPose(POSES.idle(f), arms), f > 352 ? "smile" : "soft", G2.H.blink(7)); G2.H.feet(mailman, 0); mailman.root.updateMatrixWorld(true);
      const a = mailman.L.hand.getWorldPosition(new V3()), b = mailman.R.hand.getWorldPosition(new V3());
      BOX31.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + 0.1, (a.z + b.z) / 2); BOX31.rotation.set(0, mailman.root.rotation.y, 0); BOX31.userData.holder = "wmail"; G2.H.actor(BOX31);
      STACK.visible = true;
    },
    mayor(f, kind) {
      let p, at, ry, face;
      if (kind === "close") { const tw = ss(ramp(f, 438, 452));   // he fixes his tie, then winks at himself
        p = addPose(POSES.idle(f), { shRX: -1.1 * (1 - tw) - 0.2, elR: -1.9 * (1 - tw) - 0.2, shRZ: -0.15, shLZ: -0.05, elL: -0.3, neckX: -0.06, waistX: -0.04 });
        at = [MX - 0.3, 0, -11.6]; ry = Math.PI; face = f > 446 && f < 456 ? "happy" : "smile"; }
      else { const fl = ss(ramp(f, 466, 480));   // he flexes at the mirror
        p = addPose(POSES.idle(f), { shLZ: -0.12 - 1.25 * fl, shRZ: 0.12 + 1.25 * fl, shLX: -0.2 * fl, shRX: -0.2 * fl, elL: -0.2 - 1.5 * fl, elR: -0.2 - 1.5 * fl, waistX: -0.05 });
        at = [MX - 0.6, 0, -8.6]; ry = Math.PI; face = "happy"; }
      placeChar(mayor, at, ry, p, "soft", 0); G2.H.feet(mayor, 0);
      mayorR.root.visible = true; mayorR.root.position.set(at[0] - MX, mayor.root.position.y, at[2] + 14.2); mayorR.root.rotation.set(0, ry, 0); mayorR.pose(p); mayorR.setFace(face, 0);
    },
    couple(f) {   // she sees him in colour; he turns away and walks off, and the colour goes
      const turn = ss(ramp(f, 884, 902)), k = ss(ramp(f, 904, 942));
      for (const m of Object.values(manM)) drain(m, k); drain(man.hairM, k); man.setSat(1 - k);
      placeChar(woman, P(-3.2, 0, -128.5), Math.PI - 0.15, addPose(POSES.idle(f), { neckX: 0.06 * turn }), "soft", 0); G2.H.feet(woman, 0);
      const [mx, mz] = GG.manAt(f), walking = f > 900;
      placeChar(man, [mx, 0, mz], 0.2 + turn * (Math.PI - 0.2), walking ? POSES.walk(((f - 900) * 0.1) / (0.168 * man.k), 0.7) : POSES.idle(f), k > 0.5 ? "soft" : "smile", G2.H.blink(4)); G2.H.feet(man, 0);
    },
    manAt: (f) => [WX - 0.8, -134.0 - Math.max(0, f - 900) * 0.1],
    dog(f, f0, f1) { if (f < f0 || f > f1) return; DOG.position.set(WX + 4.0, 0, DOGZ(f)); DOG.rotation.set(0, 0, 0);
      dogLegs.forEach((lg, i) => { lg.rotation.x = 0.5 * Math.sin(f * 0.55 + (i === 0 || i === 3 ? Math.PI : 0)); });
      DOG.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(DOG); DOG.position.y -= b.min.y; G2.H.actor(DOG); },
  };
  return GG;
}
