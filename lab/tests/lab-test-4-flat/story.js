// LAB-TEST 4 Flat 2D Vector: "30 Nights Awake" (DRAFT: nothing is approved until the owner says so).
// The LAB style "Flat 2D Vector" (lab/styles/flat.js: muted flat shapes, cel shading, one motivated light, night palette vs lit palette)
// rebuilt INSIDE the shared renderer, so every gate check runs on it. Nothing in the engine changes:
//  - flat cel materials (MeshToon with a hard 2-tone ramp), no outlines; muted palette; looks "flat*" added to the engine's LOOKS at run time
//  - one motivated light per shot: the phone, the fridge, the night-light, a lamp, the window (point lights of this episode only)
//  - its own places on empty land: the house (x 34000: bedroom, hall, kitchen, living room, nursery, the cousin's room) and
//    the town bits (x 36000: bus stop, football field, school gate, crosswalk)
//  - the soft rig of LAB-TEST 1-3 (blocky.js joint names); every person is in CH, so clipcheck checks every one of them
// Real scale: 1 m = 3.1 units. The narrator (never named) is "fboy"; his baby brother Benji is "fbenji" (0.8 m, big head).
// Intended contacts (allow.txt + script.md): handshakes, Benji holding the boy's hand/finger, hands and arms on the crib/playpen rail, the cat on the couch.
import { begin } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1736;   // "back." ends 57.23 s; hard cut at 57.87 s, no end card (it loops to frame 0: night 30, wide awake)
const HX = 34000, OX = 36000, U = 3.1, SW = 0.3;   // house / outdoor origins, sidewalk top
const RB = HX, RH = HX + 60, RK = HX + 120, RL = HX + 180, RN = HX + 240, RC = HX + 300;   // bedroom, hall, kitchen, living, nursery, cousin
const OB = OX, OF = OX + 200, OS = OX + 400, OC = OX + 600;   // bus stop, field, school, crosswalk
let G = null;

// =================================================================================================== the shots
// every shot: stage({ f, G, S, H }) places people + props, cam(f, G) -> { pos, look, fov, o }   (o: H.move options + center, keyA, keyH)
// mood: night | day | amber (4 a.m. memory) | sun (morning)
const SHOTS = [
  { id: "hook", f0: 0, f1: 111, mood: "night",   // You can give your sleep away. Nobody lasts 31 nights before dying.
    stage: ({ f, G }) => { G.bed(f, "wide"); G.hook(f); },
    cam: (f, G) => G.aim("fboy", 0.18, 6.0, 36, 0.46, 0.3, { push: 0.16, drift: 0.6, keyA: 0.8 }) },
  { id: "never", f0: 112, f1: 160, mood: "night",   // I never stop.
    stage: ({ f, G }) => G.bed(f, "tired"),
    cam: (f, G) => G.aim("fboy", -0.35, 6.4, 34, 0.42, 0.2, { push: 0.12, drift: -0.4, keyA: 0.8 }) },
  { id: "cal", f0: 161, f1: 205, mood: "night",   // Night 30. Why?
    stage: ({ f, G }) => G.bed(f, "tired"),
    cam: () => ({ pos: [RB - 4.5, 6.3, -2.6], look: [RB - 4.5, 6.3, -8.9], fov: 34, o: { push: 0.18, drift: 0.3, keyA: 0.6, center: [RB - 3, 0, -6] } }) },
  { id: "patel", f0: 206, f1: 281, mood: "day",   // Mrs. Patel sells naps at the bus stop.
    stage: ({ f, G }) => G.bus(f, 0),
    cam: () => ({ pos: [OB - 2.5, 4.0, 10], look: [OB - 2.5, 3.0, -1.3], fov: 40, o: { push: 0.12, drift: 0.6, keyA: 0.7, center: [OB - 2.5, 0, -1.4] } }) },
  { id: "shake", f0: 282, f1: 327, mood: "day",   // $3 a handshake.
    stage: ({ f, G }) => G.bus(f, 1),
    cam: (f, G) => G.aimN(["fpatel", "fbiz"], -0.3, 9, 38, 0.47, 0.6, { push: 0.12, drift: -0.5, keyA: 0.7 }) },
  { id: "coach", f0: 328, f1: 381, mood: "day",   // Coach gives our goalie 2 hours.
    stage: ({ f, G }) => G.field(f, 0),
    cam: (f, G) => G.aimN(["fcoach", "fgoalie"], 0.2, 12.5, 40, 0.48, 1.0, { push: 0.12, drift: 0.6, keyA: 0.7 }) },
  { id: "lose", f0: 382, f1: 433, mood: "day",   // We still lose 9-0.
    stage: ({ f, G }) => G.field(f, 1),
    cam: () => ({ pos: [OF + 1.5, 5.2, 13], look: [OF + 0.5, 6.8, -20], fov: 44, o: { push: 0.1, drift: -0.6, keyA: 0.7, center: [OF, 0, -6] } }) },
  { id: "cat", f0: 434, f1: 498, mood: "day",   // My cousin gave his cat 10 hours.
    stage: ({ f, G }) => G.cousin(f),
    cam: (f, G) => ({ pos: [RC + 2.5, 4.6, 6.4], look: [RC + 2.5, 2.9, -5.6], fov: 40, o: { push: 0.12, drift: 0.6, keyA: 0.7, center: [RC + 2.4, 0, -5.5] } }) },
  { id: "march", f0: 499, f1: 545, mood: "day",   // It hasn't moved since March.
    stage: ({ f, G }) => G.cousin(f),
    cam: () => ({ pos: [RC + 3.8, 3.5, -1.8], look: [RC + 3.9, 3.4, -8.0], fov: 54, o: { push: 0.14, drift: 0.4, keyA: 0.6, center: [RC + 2, 0, -7] } }) },
  { id: "water", f0: 546, f1: 609, mood: "night",   // At 3 every night, I get water.
    stage: ({ f, G }) => G.hall(f),
    cam: (f, G) => G.aim("fboy", 0.55, 9.0, 38, 0.46, 0.6, { push: 0.08, drift: 0.5, keyA: 0.7 }) },
  { id: "hour", f0: 610, f1: 634, mood: "night",   // Takes an hour.
    stage: ({ f, G }) => G.hall(f),
    cam: () => ({ pos: [RH + 5, 7.4, 4.5], look: [RH + 5, 7.4, -3.9], fov: 30, o: { push: 0.2, drift: 0.2, keyA: 0.6, center: [RH + 5, 0, -3] } }) },
  { id: "monitor", f0: 635, f1: 711, mood: "day",   // The baby monitor's been silent 30 nights.
    stage: ({ f, G }) => G.kitchen(f, "day"),
    cam: () => ({ pos: [RK - 1.2, 3.9, -4.2], look: [RK - 2.5, 3.35, -7.6], fov: 36, o: { push: 0.16, drift: 0.3, keyA: 0.6, center: [RK - 2.5, 0, -7] } }) },
  { id: "miracle", f0: 712, f1: 763, mood: "day",   // Mom calls Benji a miracle.
    stage: ({ f, G }) => G.kitchen(f, "day"),
    cam: (f, G) => G.aimN(["fmom", "fbenji"], 0.25, 7.5, 38, 0.48, 0.2, { push: 0.12, drift: 0.5, keyA: 0.7 }) },
  { id: "finger", f0: 764, f1: 805, mood: "day",   // Benji grabs my finger.
    stage: ({ f, G }) => G.kitchen(f, "finger"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], -0.25, 7, 38, 0.48, 0.1, { push: 0.12, drift: -0.5, keyA: 0.7 }) },
  { id: "best", f0: 806, f1: 847, mood: "day",   // Mom says he likes me best.
    stage: ({ f, G }) => G.kitchen(f, "best"),
    cam: (f, G) => G.aimN(["fmom", "fboy"], 0.15, 8.5, 38, 0.47, 0.3, { push: 0.12, drift: 0.5, keyA: 0.7 }) },
  { id: "n27", f0: 848, f1: 940, mood: "night", day: "NIGHT 27",   // Night 27, cereal in the fridge.
    stage: ({ f, G }) => G.fridge(f),
    cam: () => ({ pos: [RK + 1.0, 4.4, 7.4], look: [RK + 1.8, 3.5, -6.6], fov: 44, o: { push: 0.12, drift: 0.4, keyA: 0.4, center: [RK + 1.7, 0, -6.4] } }) },
  { id: "n28", f0: 941, f1: 1021, mood: "night", day: "NIGHT 28",   // Night 28, I said good morning to a lamp.
    stage: ({ f, G }) => G.lamp(f),
    cam: (f, G) => G.aimN(["fboy"], 0.35, 15.5, 40, 0.5, 1.4, { push: 0.08, drift: 0.5, keyA: 0.7, lookX: 1.45 }) },
  { id: "n29a", f0: 1022, f1: 1052, mood: "day", day: "NIGHT 29",   // Night 29,
    stage: ({ f, G }) => G.school(f),
    cam: (f, G) => G.aim("fboy", 0.15, 17, 40, 0.3, 2.0, { push: 0.1, drift: 0.5, keyA: 0.7 }) },
  { id: "n29b", f0: 1053, f1: 1090, mood: "day",   // 2 left shoes.
    stage: ({ f, G }) => G.school(f, true),
    cam: () => ({ pos: [OS + 0.15, 1.1, 2.6], look: [OS, 0.35, -0.2], fov: 40, o: { push: 0.12, drift: 0.25, keyA: 0.6, center: [OS, 0, 0] } }) },
  { id: "flip1", f0: 1091, f1: 1160, mood: "amber",   // Mom hadn't slept since Benji was born.
    stage: ({ f, G }) => G.kitchen(f, "flash"),
    cam: (f, G) => G.aimN(["fmom", "fbenji"], 0.3, 7.5, 38, 0.47, 0.3, { push: 0.12, drift: -0.5, keyA: 0.5 }) },
  { id: "flip2", f0: 1161, f1: 1212, mood: "amber",   // Dad fell asleep at a green light.
    stage: ({ f, G }) => G.cross(f),
    cam: (f, G) => G.aim("fdad", 0.3, 12, 40, 0.42, 1.6, { push: 0.12, drift: 0.6, keyA: 0.6, lookX: 1.4 }) },
  { id: "crib", f0: 1213, f1: 1300, mood: "night",   // So at 3, I held Benji's hand through the crib.
    stage: ({ f, G }) => G.crib(f, "give"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], 0.35, 10, 38, 0.47, 0.6, { push: 0.12, drift: 0.5, keyA: 0.6 }) },
  { id: "water2", f0: 1301, f1: 1330, mood: "night",   // The water.
    stage: ({ f, G }) => G.crib(f, "give"),
    cam: () => ({ pos: [RN + 7.6, 4.2, -5.4], look: [RN + 6.9, 3.4, -7.8], fov: 36, o: { push: 0.18, drift: 0.2, keyA: 0.5, center: [RN + 6, 0, -7.5] } }) },
  { id: "monitor2", f0: 1331, f1: 1368, mood: "night",   // The silent monitor.
    stage: ({ f, G }) => G.kitchen(f, "night"),
    cam: () => ({ pos: [RK - 1.6, 3.8, -4.4], look: [RK - 2.5, 3.35, -7.6], fov: 38, o: { push: 0.18, drift: -0.2, keyA: 0.6, center: [RK - 2.5, 0, -7] } }) },
  { id: "me", f0: 1369, f1: 1420, mood: "night",   // The miracle was me.
    stage: ({ f, G }) => G.crib(f, "me"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], -0.35, 6.5, 36, 0.45, 0.2, { push: 0.1, drift: 0.3, keyA: 0.6 }) },
  { id: "n30", f0: 1421, f1: 1487, mood: "night", day: "NIGHT 30",   // Night 30, my eyes closed.
    stage: ({ f, G }) => G.crib(f, "doze"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], 0.45, 9.5, 38, 0.47, 0.6, { push: 0.12, drift: -0.4, keyA: 0.6 }) },
  { id: "grab", f0: 1488, f1: 1555, mood: "night",   // Benji grabbed my finger and held on.
    stage: ({ f, G }) => G.crib(f, "grab"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], 0.15, 7, 36, 0.46, 0.4, { push: 0.12, drift: 0.3, keyA: 0.6 }) },
  { id: "babies", f0: 1556, f1: 1640, mood: "sun",   // Babies sleep 16 hours. He gave me 8.
    stage: ({ f, G }) => G.crib(f, "morning"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], 0.35, 8.5, 38, 0.47, 0.6, { push: 0.12, drift: 0.5, keyA: 0.5 }) },
  { id: "echo", f0: 1641, f1: END - 1, mood: "sun",   // You can give your sleep away. Benji gave it back. (hard cut)
    stage: ({ f, G }) => G.crib(f, "morning"),
    cam: (f, G) => G.aimN(["fboy", "fbenji"], 0.45, 6.5, 36, 0.45, 0.3, { push: 0.12, drift: -0.4, keyA: 0.5 }) },
];

export function shot(f, A) {
  if (f >= END) return null;
  if (!G) G = build(A);
  const H = begin(f, A), S = H.S, sh = SHOTS.find((s) => f >= s.f0 && f <= s.f1);
  G.reset(f, H);
  sh.stage({ f, G, S, H });
  G.flush(f, sh);
  if (sh.day) G.day(S, f, sh.day, sh.f0);
  G.cam(f, H, S, sh);
  return S;
}

// ============================================================================================================== build (once)
function build(A) {
  const { THREE, CH, W, scene, POSES, addPose, placeChar, ss, ramp } = A;
  const V3 = THREE.Vector3;
  // ---- the flat looks (added to the engine's table; nothing in the engine changes)
  const LOOKS = window.CHK.LOOKS;
  LOOKS.flatnight = { top: "#1d2538", hor: "#2b3756", ground: "#1b2234", fog: [0x1d2538, 140, 460], env: LOOKS.night.env, hemi: [0x7488b8, 0x1b2234, 0.75], sun: [0xa9bde6, 0.75], expo: 1.0, sat: 0.92, tint: [0.96, 1.0, 1.06] };
  LOOKS.flatday = { top: "#a8cbdc", hor: "#efe3cc", ground: "#cfc2a4", fog: [0xefe3cc, 170, 620], env: LOOKS.day.env, hemi: [0xfff4e2, 0xa69680, 1.25], sun: [0xfff1da, 1.6], expo: 1.0, sat: 0.92, tint: [1.0, 0.99, 0.97] };
  LOOKS.flatamber = { top: "#3a2a2a", hor: "#5a3f33", ground: "#2e2220", fog: [0x3a2a2a, 120, 420], env: LOOKS.night.env, hemi: [0xffcf9a, 0x3a2a24, 0.7], sun: [0xffc58a, 0.9], expo: 1.0, sat: 0.9, tint: [1.06, 0.98, 0.9] };
  LOOKS.flatsun = { top: "#f6d9a8", hor: "#f9e6c4", ground: "#e2cfa8", fog: [0xf9e6c4, 170, 620], env: LOOKS.sunset.env, hemi: [0xfff0d8, 0xb59a7a, 1.25], sun: [0xffe2b0, 1.8], expo: 1.02, sat: 0.95, tint: [1.03, 1.0, 0.95] };

  // ---- flat cel shading: a hard 2-tone ramp (shadow 62%, light 100%), no outline
  const GRAD = new THREE.DataTexture(new Uint8Array([158, 158, 158, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat);
  GRAD.minFilter = GRAD.magFilter = THREE.NearestFilter; GRAD.generateMipmaps = false; GRAD.needsUpdate = true;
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
  // paper materials: toon (cel) shading, 3 tones; every solid mesh gets an ink hull (see inkify)
  const mat = (c, r = 0.9, o = {}) => { const { roughness, metalness, envMapIntensity, ...rest } = o; return new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD, ...rest }); };
  const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, fog: false });
  const mesh = (geo, m, p = [0, 0, 0], par = null, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; o.userData.nd = "world"; if (par) par.add(o); return o; };
  const plane = (w, h, m, p, par, ry = 0, rx = 0) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, p, par, false); o.rotation.set(rx, ry, 0); return o; };
  const box = (w, h, d, c, p, par, cast = true) => mesh(new THREE.BoxGeometry(w, h, d), typeof c === "string" ? mat(c) : c, p, par, cast);
  const ink = (g, font, color, text, x, y, align = "left", maxW = 2000) => { g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = "middle"; g.fillText(text, x, y, maxW); };
  const HEAD = "Anton, sans-serif", BODY = "'Inter', 'DejaVu Sans', sans-serif";
  // ---- 2D: anime eye + tear (lab/styles/common.js) + the soft matte face (wrinkles, scream, whee, laugh, smirk)
  function eye(x, cx, cy, s, o = {}) {
    const { iris = "#4a2c1e", irisLo = "#c7864a", lx = 0, ly = 0, flip = false, open = 1, tear = false, lash = "#1a0f12", sad = 0, white = "#fffdf8", up = false } = o;
    const w = s, h = s * 1.18; x.save(); x.translate(cx, cy); if (flip) x.scale(-1, 1);
    if (open < 0.12) { x.strokeStyle = lash; x.lineCap = "round"; x.lineWidth = s * 0.13; x.beginPath();
      if (up) { x.moveTo(-w * 0.62, h * 0.18); x.quadraticCurveTo(0, -h * 0.3, w * 0.62, h * 0.18); } else { x.moveTo(-w * 0.62, h * 0.05); x.quadraticCurveTo(0, h * 0.32, w * 0.62, h * 0.05); }
      x.stroke(); x.restore(); return; }
    x.beginPath(); x.ellipse(0, 0, w * 0.6, h * 0.6 * open, 0, 0, Math.PI * 2); x.fillStyle = white; x.fill(); x.save(); x.clip();
    const ix = lx * w * 0.22, iy = ly * h * 0.16 + h * 0.06, g = x.createLinearGradient(0, iy - h * 0.5, 0, iy + h * 0.5); g.addColorStop(0, "#120806"); g.addColorStop(0.45, iris); g.addColorStop(1, irisLo);
    x.fillStyle = g; x.beginPath(); x.ellipse(ix, iy, w * 0.45, h * 0.55, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = "rgba(8,4,4,0.92)"; x.beginPath(); x.ellipse(ix, iy - h * 0.04, w * 0.2, h * 0.28, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = "rgba(38,33,30,0.16)"; x.beginPath(); x.ellipse(0, -h * 0.52, w * 0.75, h * 0.32, 0, 0, Math.PI * 2); x.fill();
    if (tear) { x.fillStyle = "rgba(252,251,248,0.8)"; x.beginPath(); x.ellipse(0, h * 0.5 * open, w * 0.62, h * 0.16, 0, 0, Math.PI * 2); x.fill(); }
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
    x.save(); x.translate(cx, cy); const g = x.createLinearGradient(0, -s, 0, s); g.addColorStop(0, "rgba(250,250,248,0.0)"); g.addColorStop(0.4, "rgba(250,250,248,0.9)"); g.addColorStop(1, "rgba(255,255,255,1)"); x.strokeStyle = "rgba(38,33,30,0.8)"; x.lineWidth = s * 0.18;
    x.fillStyle = g; x.beginPath(); x.moveTo(0, -s * 1.6); x.quadraticCurveTo(s * 0.5, 0, s * 0.42, s * 0.5); x.arc(0, s * 0.5, s * 0.42, 0, Math.PI); x.quadraticCurveTo(-s * 0.5, 0, 0, -s * 1.6); x.fill(); x.stroke();
    x.fillStyle = "rgba(255,255,255,0.95)"; x.beginPath(); x.ellipse(-s * 0.14, s * 0.4, s * 0.1, s * 0.16, 0, 0, Math.PI * 2); x.fill(); x.restore();
  }
  // a face painted on a 1024x512 sphere map (face centre at u 0.25 = the head's +z). spec: skin, iris, lash, brow, lip, man, mustache, old
  function paintFace(x, spec, expr, blink, gaze) {
    const fx = 256, ey = 283, s = spec;
    x.fillStyle = s.skin; x.fillRect(0, 0, 1024, 512);
    let g = x.createLinearGradient(0, 210, 0, 258); g.addColorStop(0, "rgba(110,95,85,0.16)"); g.addColorStop(1, "rgba(110,95,85,0)"); x.fillStyle = g; x.fillRect(0, 210, 1024, 48);
    g = x.createLinearGradient(0, 350, 0, 410); g.addColorStop(0, "rgba(110,95,85,0)"); g.addColorStop(1, "rgba(110,95,85,0.14)"); x.fillStyle = g; x.fillRect(0, 350, 1024, 162);
    if (!s.man && !s.ink) for (const sd of [-1, 1]) { g = x.createRadialGradient(fx + sd * 100, 331, 2, fx + sd * 100, 331, 39); g.addColorStop(0, "rgba(236,124,108,0.42)"); g.addColorStop(1, "rgba(236,124,108,0)"); x.fillStyle = g; x.fillRect(fx + sd * 100 - 43, 288, 86, 86); }
    if (s.old) { x.strokeStyle = "rgba(60,50,44,0.4)"; x.lineCap = "round"; x.lineWidth = 3;   // laugh lines, crow's feet, forehead
      for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(fx + sd * 30, 318); x.quadraticCurveTo(fx + sd * 46, 332, fx + sd * 40, 352); x.stroke();
        for (const a of [-0.35, 0, 0.35]) { x.beginPath(); x.moveTo(fx + sd * 112, ey + a * 20); x.lineTo(fx + sd * (128 + Math.abs(a) * 4), ey + a * 34); x.stroke(); } }
      x.lineWidth = 2.5; for (const y of [226, 240]) { x.beginPath(); x.moveTo(fx - 54, y); x.quadraticCurveTo(fx, y - 5, fx + 54, y); x.stroke(); } }
    const sad = expr === "sad" || expr === "teary" ? 1 : 0, tear = expr === "teary" || expr === "tearsmile";
    const wide = expr === "scream" || expr === "whee" || expr === "wide" ? 1 : 0, shut = expr === "happy" || expr === "laugh" || expr === "yawn", smirk = expr === "smirk";
    const sleep = expr === "sleep" || expr === "sleepsmile", tired = expr === "tired" || expr === "tiredsmile";
    const open = sleep ? 0 : blink > 0.5 ? 0 : blink > 0.2 ? 0.45 : shut ? 0.08 : wide ? 1.0 : tired ? 0.55 : sad ? 0.82 : smirk ? 0.8 : 0.95;
    if (s.bags) for (const sd of [-1, 1]) { const gb = x.createRadialGradient(fx + sd * 67, ey + 44, 4, fx + sd * 67, ey + 44, 46); gb.addColorStop(0, `rgba(110,78,100,${0.3 * s.bags})`); gb.addColorStop(1, "rgba(110,78,100,0)");
      x.fillStyle = gb; x.beginPath(); x.ellipse(fx + sd * 67, ey + 44, 46, 20, 0, 0, 7); x.fill();
      x.strokeStyle = `rgba(90,60,80,${0.45 * s.bags})`; x.lineWidth = 3; x.beginPath(); x.ellipse(fx + sd * 67, ey + 34, 34, 16, 0, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); }
    const eo = { iris: s.iris, irisLo: s.irisLo, ly: sad ? 0.55 : wide ? 0.15 : 0.4, lx: gaze ?? -0.1, lash: s.lash, open, tear, sad, up: shut };
    eye(x, fx - 67, ey, s.man ? 40 : 46, { ...eo, flip: true, lx: -(gaze ?? -0.1) }); eye(x, fx + 67, ey, s.man ? 40 : 46, eo);
    x.lineCap = "round"; x.strokeStyle = s.brow; x.lineWidth = s.man ? 9 : 6;   // brows: sad = inner ends up, wide = both up, smirk = one up
    for (const sd of [-1, 1]) { const lift = wide * 12 + (smirk && sd > 0 ? 14 : 0) - (smirk && sd < 0 ? 3 : 0);
      x.beginPath(); x.moveTo(fx + sd * 36, ey - 46 - sad * 9 - lift); x.quadraticCurveTo(fx + sd * 70, ey - 60 - lift * 1.2, fx + sd * 104, ey - 50 + sad * 6 - lift * 0.6); x.stroke(); }
    x.strokeStyle = "rgba(50,42,38,0.6)"; x.lineWidth = 4; x.beginPath(); x.moveTo(fx + 2, 313); x.quadraticCurveTo(fx + 6, 319, fx + 0.5, 322); x.stroke();
    if (expr === "whee" || expr === "laugh") {   // big open smile (a D), teeth + tongue
      x.fillStyle = "#3b302b"; x.beginPath(); x.moveTo(fx - 32, 338); x.quadraticCurveTo(fx, 330, fx + 32, 338); x.quadraticCurveTo(fx, 396, fx - 32, 338); x.fill();
      x.save(); x.clip(); x.fillStyle = "#fbf6f0"; x.fillRect(fx - 40, 326, 80, 16); x.fillStyle = "#a89a92"; x.beginPath(); x.ellipse(fx, 382, 18, 11, 0, 0, 7); x.fill(); x.restore();
    } else if (expr === "scream" || expr === "yawn") {   // a round open mouth (a yawn = the same mouth, eyes shut)
      x.fillStyle = "#3b302b"; x.beginPath(); x.ellipse(fx, 360, 20, expr === "yawn" ? 34 : 28, 0, 0, 7); x.fill();
      x.save(); x.clip(); x.fillStyle = "#a89a92"; x.beginPath(); x.ellipse(fx, 384, 14, 9, 0, 0, 7); x.fill(); x.fillStyle = "#fbf6f0"; x.fillRect(fx - 22, 330, 44, 8); x.restore();
    } else {
      x.strokeStyle = s.lip; x.lineWidth = s.man ? 6 : 5; x.beginPath();
      if (smirk) { x.moveTo(fx - 17, 347); x.quadraticCurveTo(fx + 6, 352, fx + 22, 337); }
      else { const smile = expr === "smile" || expr === "happy" ? 12 : expr === "tearsmile" || expr === "sleepsmile" || expr === "tiredsmile" ? 7 : expr === "soft" ? 4 : sad ? -5 : expr === "wide" || tired || expr === "sleep" ? 0 : 3, wd = expr === "smile" || expr === "happy" ? 19 : 15;
        x.moveTo(fx - wd, 344 - smile * 0.2); x.quadraticCurveTo(fx, 344 + smile, fx + wd, 344 - smile * 0.2); }
      x.stroke();
    }
    if (s.mustache) { x.fillStyle = s.mustache; x.beginPath(); x.ellipse(fx - 19, 331, 23, 9, -0.25, 0, 7); x.ellipse(fx + 19, 331, 23, 9, 0.25, 0, 7); x.fill(); }
    if (tear) tearDrop(x, fx + 58, ey + 46 + (expr === "tearsmile" ? 14 : 0), 9);
  }

  // ---- the rig: blocky.js joint names, soft matte shapes (proportions from LAB-TEST 1, metres x k)
  // o: { h, body, coat, buttons, skirt, belly, hunch, skin, legs, shoe, sleeve, face, hair: "bob"|"short"|"bun"|"cap", hairC, capC, glasses, pearls, bag, party }
  function person0(o) {
    const k = ((o.h || 1.65) / 1.53) * U, M = (c) => (typeof c === "string" ? mat(c) : c);
    const body = M(o.body), legs = M(o.legs || o.body), shoe = M(o.shoe || "#ece4da"), sleeve = M(o.sleeve || o.coat || o.body), skin = M(o.skin);
    const root = new THREE.Group(), hip = new THREE.Group(), HIPY = 0.7 * k; hip.position.y = HIPY; root.add(hip);
    const waist = new THREE.Group(); waist.position.y = 0.1 * k; hip.add(waist);
    const L = (pts) => lathe(pts.map(([r, y]) => [r * k, y * k]), 28);
    const bz = o.belly ? 0.86 : 0.7;
    const pelvis = mesh(L([[0, -0.08], [0.14, -0.07], [0.158, 0], [0.148, 0.1], [0.149, 0.16], [0, 0.16]]), legs, [0, 0, 0], hip); pelvis.scale.z = 0.72;
    mesh(L([[0, -0.02], [0.148, -0.01], [0.15, 0.12], [0.158, 0.22], [0.15, 0.29], [0.11, 0.335], [0.05, 0.36], [0, 0.365]]), body, [0, 0, 0], waist).scale.z = bz;
    let hem = null, skirt = null;
    if (o.skirt) { skirt = mesh(L([[0, -0.4], [0.25, -0.4], [0.205, -0.2], [0.175, -0.05], [0.16, 0.1], [0, 0.1]]), M(o.skirt), [0, 0, 0], hip); skirt.scale.z = 0.76; }
    if (o.coat) { const cm = M(o.coat);
      hem = mesh(L(o.skirt ? [[0, -0.2], [0.215, -0.2], [0.2, -0.08], [0.17, 0.06], [0.162, 0.16], [0, 0.16]] : [[0, -0.26], [0.19, -0.26], [0.178, -0.1], [0.163, 0.06], [0.162, 0.16], [0, 0.16]]), cm, [0, 0, 0], hip); hem.scale.z = 0.75;
      mesh(L([[0, 0.0], [0.163, 0.0], [0.162, 0.15], [0.168, 0.24], [0.158, 0.3], [0.118, 0.342], [0.05, 0.365], [0, 0.37]]), cm, [0, 0, 0], waist).scale.z = 0.75;
      if (o.buttons) for (const y of [0.05, 0.13, 0.21]) mesh(new THREE.SphereGeometry(0.015 * k, 10, 8), M(o.buttons), [0, y * k, 0.127 * k], waist); }
    if (o.pearls) { const pm = mat("#fbf7ef", 0.22, { envMapIntensity: 1.0 });
      for (let i = 0; i < 24; i++) { const t = (i / 24) * Math.PI * 2, c = Math.cos(t);
        mesh(new THREE.SphereGeometry(0.0135 * k, 10, 8), pm, [Math.sin(t) * 0.152 * k, (0.345 - 0.06 * (1 + c) / 2) * k, c * (c > 0 ? 0.13 : 0.095) * k], waist, false); } }
    const neck = new THREE.Group(); neck.position.y = 0.33 * k; waist.add(neck);
    mesh(new THREE.CylinderGeometry(0.038 * k, 0.044 * k, 0.1 * k, 14), skin, [0, 0.03 * k, 0], neck);
    const headG = new THREE.Group(); headG.position.y = 0.225 * k * (1 + ((o.headS || 1) - 1) * 0.75); headG.scale.setScalar(o.headS || 1); neck.add(headG);
    const hg = new THREE.SphereGeometry(0.17 * k, 48, 32), hp = hg.attributes.position;
    for (let i = 0; i < hp.count; i++) { const yy = hp.getY(i) / k; if (yy < -0.03) { const kk = 1 - 0.16 * Math.pow((-yy - 0.03) / 0.14, 1.5); hp.setX(i, hp.getX(i) * kk); hp.setZ(i, hp.getZ(i) * (1 - (1 - kk) * 0.3)); } }
    hg.computeVertexNormals();
    const faceC = cv(1024, 512, () => {}), faceT = tex(faceC);
    const head = mesh(hg, mat("#ffffff", 0.72, { map: faceT }), [0, 0, 0], headG); head.scale.set(1, 0.97, 0.96);
    let hairM = null, party = null;
    if (o.hair === "bob") {   // a bob with blunt bangs: an alpha-cut shell (lab/styles/white.js)
      const cut = tex(cv(1024, 512, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 1024, 512); x.fillStyle = "#000";
        x.beginPath(); x.moveTo(0, 384); for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * 1024, 384 - 50 * Math.pow(0.5 - 0.5 * Math.cos((u - 0.25) * Math.PI * 2), 1.2) + 4 * Math.sin(u * Math.PI * 48)); } x.lineTo(1024, 512); x.lineTo(0, 512); x.fill();
        x.beginPath(); x.moveTo(132, 640); x.lineTo(132, 262); x.quadraticCurveTo(132, 228, 166, 228); for (let i = 0; i <= 48; i++) { const t = i / 48; x.lineTo(166 + t * 180, 228 + 5 * Math.abs(Math.sin(t * Math.PI * 6.5))); } x.quadraticCurveTo(380, 228, 380, 262); x.lineTo(380, 640); x.fill(); }), false);
      const strands = tex(cv(1024, 512, (x) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, 1024, 512); const q = rng(5); for (let i = 0; i < 700; i++) { const u = q() * 1024; x.strokeStyle = q() < 0.5 ? "rgba(60,50,45,0.16)" : "rgba(255,255,255,0.4)"; x.lineWidth = 1 + q() * 2; x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + (q() - 0.5) * 30, 200, u + (q() - 0.5) * 20, 512); x.stroke(); } }));
      const shell = new THREE.SphereGeometry(0.184 * k, 64, 40), sp = shell.attributes.position;
      for (let i = 0; i < sp.count; i++) { const yy = sp.getY(i) / k; if (yy < 0.02) { const kk = 1 + Math.pow((0.02 - yy) / 0.13, 1.3) * 0.13; sp.setX(i, sp.getX(i) * kk); sp.setZ(i, sp.getZ(i) * kk); }
        const a = Math.atan2(sp.getZ(i), sp.getX(i)), w = 1 + (0.018 * Math.sin(a * 5) + 0.01 * Math.sin(a * 11 + 1)) * Math.min(1, Math.max(0, (0.12 - yy) / 0.12)); sp.setX(i, sp.getX(i) * w); sp.setZ(i, sp.getZ(i) * w); }
      shell.computeVertexNormals();
      hairM = mat(o.hairC, 0.55, { map: strands, alphaMap: cut, alphaTest: 0.5 });
      mesh(shell, hairM, [0, 0.012 * k, -0.008 * k], headG).scale.set(1, 0.98, 0.98);
      mesh(shell, mat(o.hairIn || "#4a2a1e", 0.8, { alphaMap: cut, alphaTest: 0.5, side: THREE.BackSide }), [0, 0.012 * k, -0.008 * k], headG).scale.set(1, 0.98, 0.98);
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
      for (const sd of [-1, 1]) { mesh(new THREE.TorusGeometry(0.05 * k, 0.006 * k, 8, 28), gm, [sd * 0.068 * k, -0.022 * k, 0.168 * k], headG, false);
        const arm = mesh(new THREE.BoxGeometry(0.006 * k, 0.006 * k, 0.15 * k), gm, [sd * 0.15 * k, -0.01 * k, 0.09 * k], headG, false); arm.rotation.y = sd * -0.25; }
      mesh(new THREE.BoxGeometry(0.04 * k, 0.006 * k, 0.006 * k), gm, [0, -0.012 * k, 0.172 * k], headG, false); }
    if (o.party) {   // Lily's 16th: a striped party hat (shown on Monday only)
      const pt = tex(cv(256, 256, (x) => { x.fillStyle = "#f6d6e2"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#8fc1d9"; for (let i = -4; i < 8; i++) { x.save(); x.translate(i * 48, 0); x.rotate(0.5); x.fillRect(0, -40, 20, 400); x.restore(); }
        x.fillStyle = "#f2c56a"; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc((i * 73) % 256, (i * 41) % 256, 7, 0, 7); x.fill(); } }));
      party = new THREE.Group(); party.position.set(0.035 * k, 0.165 * k, 0.0); party.rotation.z = -0.22; headG.add(party);
      mesh(new THREE.ConeGeometry(0.075 * k, 0.24 * k, 28), mat("#ffffff", 0.8, { map: pt }), [0, 0.12 * k, 0], party);
      mesh(new THREE.SphereGeometry(0.024 * k, 12, 10), mat("#f2c56a", 0.7), [0, 0.25 * k, 0], party); party.visible = false; }
    const arm = (sd) => {
      const sh = new THREE.Group(); sh.position.set(sd * 0.17 * k, 0.28 * k, 0); waist.add(sh);
      mesh(caps(0.046 * k, 0.16 * k), sleeve, [0, -0.12 * k, 0], sh);
      const el = new THREE.Group(); el.position.y = -0.23 * k; sh.add(el);
      mesh(caps(0.04 * k, 0.15 * k), sleeve, [0, -0.11 * k, 0], el);
      const wr = new THREE.Group(); wr.position.y = -0.21 * k; el.add(wr);
      const hand = mesh(new THREE.SphereGeometry(0.045 * k, 14, 10), skin, [0, -0.035 * k, 0], wr);
      if (o.bag && sd === 1) mesh(rbox(0.07 * k, 0.2 * k, 0.26 * k, 0.03 * k), M(o.bag), [0.02 * k, -0.17 * k, 0], wr);
      return { sh, el, wr, hand };
    };
    const leg = (sd) => {
      const hp = new THREE.Group(); hp.position.set(sd * 0.075 * k, 0, 0); hip.add(hp);
      mesh(caps(0.062 * k, 0.24 * k), legs, [0, -0.17 * k, 0], hp);
      const kn = new THREE.Group(); kn.position.y = -0.33 * k; hp.add(kn);
      mesh(caps(0.052 * k, 0.24 * k), legs, [0, -0.15 * k, 0], kn);
      const an = new THREE.Group(); an.position.y = -0.3 * k; kn.add(an);
      const sm = mesh(rbox(0.095 * k, 0.07 * k, 0.2 * k, 0.033 * k), shoe, [0, -0.035 * k, 0.035 * k], an); an.userData.shoe = sm;
      return { hp, kn, an };
    };
    const Lr = arm(-1), Rr = arm(1), LL = leg(-1), RL = leg(1);
    let faceKey = "";
    const C = { root, hip, waist, neck, headG, head, pelvis, L: Lr, R: Rr, LL, RL, k, HIPY, hairM, party, gaze: null,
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


  // ---- a person = the soft rig (+ the narrator's tired eyes)
  const person = (o) => person0(o);
  const FACE = (o = {}) => ({ skin: "#e2a884", iris: "#4a3a2e", irisLo: "#9a7a5a", lash: "#1f1a22", brow: "#2e2630", lip: "#8a5a52", ...o });
  const SKB = "#d9a07e", SKF = "#e2a884";   // the family's skin
  const boy = person({ h: 1.72, body: "#5d6b8a", sleeve: "#5d6b8a", legs: "#3e4352", skin: SKB, shoe: "#ece6dc", face: FACE({ man: true, skin: SKB, bags: 1 }), hair: "short", hairC: "#2a2230" }); CH.fboy = boy;
  const benji = person({ h: 0.8, headS: 1.55, body: "#f0c95e", sleeve: "#f0c95e", legs: "#f0c95e", skin: SKF, shoe: "#f0c95e", face: FACE({ skin: SKF }), hair: "short", hairC: "#3a2a24" }); CH.fbenji = benji;
  const mom = person({ h: 1.64, body: "#efe6d8", coat: "#c98f7a", sleeve: "#c98f7a", legs: "#4d5468", skin: SKF, shoe: "#e9e2d6", face: FACE(), hair: "bun", hairC: "#3a2a24" }); CH.fmom = mom;
  const dad = person({ h: 1.82, body: "#e8e2d6", coat: "#56607a", sleeve: "#56607a", legs: "#3a3f4d", skin: SKF, shoe: "#2e2a30", face: FACE({ man: true, bags: 0.8 }), hair: "short", hairC: "#2a2230" }); CH.fdad = dad;
  const patel = person({ h: 1.56, body: "#d9b45a", coat: "#7d5a78", sleeve: "#7d5a78", skirt: "#5a4a6a", legs: "#9a6a4e", skin: "#a8724f", shoe: "#3a3036", face: FACE({ skin: "#a8724f", old: 1, brow: "#d8d4d0" }), hair: "bun", hairC: "#dcd8d4", glasses: "#3a3340", hunch: 0.05 }); CH.fpatel = patel;
  const biz = person({ h: 1.78, body: "#e9eef2", coat: "#3c4658", sleeve: "#3c4658", legs: "#3c4658", skin: "#f1c2a2", shoe: "#2a2228", face: FACE({ man: true, skin: "#f1c2a2" }), hair: "short", hairC: "#6a4a34", glasses: "#2a2a30" }); CH.fbiz = biz;
  const coach = person({ h: 1.8, body: "#b5534a", sleeve: "#b5534a", legs: "#2f3442", skin: "#8d5a43", shoe: "#f0ece4", face: FACE({ man: true, skin: "#8d5a43", mustache: "#1d1a1e", brow: "#1d1a1e" }), hair: "cap", hairC: "#1d1a1e", capC: "#2f3442", belly: true }); CH.fcoach = coach;
  const goalie = person({ h: 1.74, body: "#7aa36a", sleeve: "#7aa36a", legs: "#2f3442", skin: "#c48a64", shoe: "#2a2a30", face: FACE({ man: true, skin: "#c48a64" }), hair: "short", hairC: "#1d1a1e" }); CH.fgoalie = goalie;
  const cousin = person({ h: 1.7, body: "#d98a4a", sleeve: "#d98a4a", legs: "#4a5a6a", skin: SKB, shoe: "#ece6dc", face: FACE({ man: true, skin: SKB }), hair: "cap", hairC: "#2a2230", capC: "#3d6a7a" }); CH.fcousin = cousin;
  const ALL = [boy, benji, mom, dad, patel, biz, coach, goalie, cousin];
  const G2 = { H: null };

  // =========================================================================================== flat textures
  const flatT = (base, rep, draw) => tex(cv(256, 256, (x) => { x.fillStyle = base; x.fillRect(0, 0, 256, 256); if (draw) draw(x); }), true, rep);
  const planksT = (base, line, rep) => flatT(base, rep, (x) => { x.fillStyle = line; for (let i = 0; i < 4; i++) x.fillRect(0, i * 64, 256, 4); for (let i = 0; i < 4; i++) x.fillRect(((i * 97) % 256), i * 64, 4, 64); });
  const tileT = (base, line, rep) => flatT(base, rep, (x) => { x.fillStyle = line; for (let i = 0; i < 4; i++) { x.fillRect(0, i * 64, 256, 3); x.fillRect(i * 64, 0, 3, 256); } });
  const stripeT = (a, b, rep, n = 8) => flatT(a, rep, (x) => { x.fillStyle = b; for (let i = 0; i < n; i += 2) x.fillRect(i * (256 / n), 0, 256 / n, 256); });
  const grassT = (base, rep) => flatT(base, rep, (x) => { const q = rng(9); x.fillStyle = "rgba(60,90,50,0.18)"; for (let i = 0; i < 60; i++) { const u = q() * 256, v = q() * 256; x.fillRect(u, v, 3, 10); } });
  const sign = (w, h, draw, bg = "#f4ede0", fr = "#2b2f3d") => tex(cv(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); draw(g); if (fr) { g.strokeStyle = fr; g.lineWidth = Math.max(8, w / 60); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); } }));
  const RED = "#d9574a", NAVY = "#232c42", CREAM = "#f6efe2", YEL = "#f2c15a";
  // the boy's calendar: NIGHT 30, 29 red crosses, the 30th circled
  const calT = sign(640, 760, (g) => { g.fillStyle = "#b9675a"; g.fillRect(0, 0, 640, 190); ink(g, `140px ${HEAD}`, CREAM, "NIGHT 30", 320, 100, "center", 600);
    for (let d = 0; d < 30; d++) { const c = d % 6, r = Math.floor(d / 6), cx = 70 + c * 100, cy = 260 + r * 100;
      ink(g, `700 40px ${BODY}`, "#4a5368", String(d + 1), cx, cy, "center");
      if (d < 29) { g.strokeStyle = RED; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - 28, cy - 28); g.lineTo(cx + 28, cy + 28); g.moveTo(cx + 28, cy - 28); g.lineTo(cx - 28, cy + 28); g.stroke(); }
      else { g.strokeStyle = RED; g.lineWidth = 9; g.beginPath(); g.ellipse(cx, cy, 44, 40, 0, 0, 7); g.stroke(); } } }, "#dfe3ea");
  const phoneT = tex(cv(240, 480, (g) => { g.fillStyle = "#0e1220"; g.fillRect(0, 0, 240, 480); g.fillStyle = "#cfe0ff"; g.beginPath(); g.roundRect(10, 10, 220, 460, 24); g.fill();
    ink(g, `120px ${HEAD}`, NAVY, "3:00", 120, 150, "center", 210); ink(g, `700 30px ${BODY}`, NAVY, "AM", 120, 232, "center");
    g.fillStyle = NAVY; g.beginPath(); g.roundRect(26, 300, 188, 110, 18); g.fill(); ink(g, `52px ${HEAD}`, CREAM, "NIGHT 30", 120, 340, "center", 170); ink(g, `600 24px ${BODY}`, CREAM, "slept: 0 h", 120, 386, "center", 170); }));
  const clockT = sign(256, 128, (g) => { g.fillStyle = "#14161f"; g.fillRect(0, 0, 256, 128); ink(g, `92px ${HEAD}`, "#ff6a4a", "3:00", 128, 66, "center", 230); }, "#14161f", null);
  const winNightT = tex(cv(512, 512, (g) => { let gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#26324e"); gr.addColorStop(1, "#4b5c80"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "#efe5c6"; g.beginPath(); g.arc(370, 130, 48, 0, 7); g.fill(); const q = rng(3); g.fillStyle = "rgba(255,250,230,0.8)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(q() * 512, q() * 260, 2 + q() * 2, 0, 7); g.fill(); }
    [[0, 330, 110, 182], [100, 290, 90, 222], [180, 350, 120, 162], [290, 310, 90, 202], [370, 360, 142, 152]].forEach(([a, b, w, h]) => { g.fillStyle = "#1c2438"; g.fillRect(a, b, w, h); for (let i = 0; i < 9; i++) if (q() < 0.45) { g.fillStyle = "rgba(236,200,138,0.9)"; g.fillRect(a + 12 + (i % 3) * 28, b + 18 + Math.floor(i / 3) * 34, 12, 16); } }); }));
  const winDayT = tex(cv(512, 512, (g) => { let gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#9cc6dd"); gr.addColorStop(1, "#e9e0c8"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "#fbf3e2"; for (const [x, y, r] of [[120, 120, 40], [160, 110, 50], [200, 125, 36], [380, 180, 30], [410, 170, 40]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = "#7d9a6a"; g.beginPath(); g.arc(90, 470, 120, 0, 7); g.fill(); g.fillStyle = "#6a8a5c"; g.beginPath(); g.arc(440, 500, 140, 0, 7); g.fill(); }));
  const posterT = sign(400, 560, (g) => { g.fillStyle = "#2e3a5a"; g.fillRect(0, 0, 400, 560); g.fillStyle = "#f2c15a"; g.beginPath(); g.arc(200, 230, 110, 0, 7); g.fill(); g.fillStyle = "#e48a5a"; g.beginPath(); g.ellipse(200, 230, 180, 34, -0.3, 0, 7); g.lineWidth = 14; g.strokeStyle = "#e48a5a"; g.stroke();
    ink(g, `80px ${HEAD}`, CREAM, "SPACE", 200, 460, "center", 360); }, "#2e3a5a", "#f6efe2");
  const photoT = sign(400, 300, (g) => { g.fillStyle = "#a8cbdc"; g.fillRect(0, 0, 400, 300); g.fillStyle = "#7d9a6a"; g.fillRect(0, 210, 400, 90);
    for (const [x, r, c] of [[120, 46, "#c98f7a"], [200, 50, "#56607a"], [290, 36, "#5d6b8a"]]) { g.fillStyle = c; g.fillRect(x - r * 0.8, 170, r * 1.6, 130); g.fillStyle = SKF; g.beginPath(); g.arc(x, 140, r * 0.6, 0, 7); g.fill(); } }, "#a8cbdc", "#efe6d8");
  const napsT = sign(512, 720, (g) => { g.fillStyle = NAVY; g.fillRect(0, 0, 512, 250); ink(g, `150px ${HEAD}`, CREAM, "NAPS", 256, 130, "center", 470);
    ink(g, `260px ${HEAD}`, RED, "$3", 256, 400, "center", 470); ink(g, `700 44px ${BODY}`, NAVY, "1 HANDSHAKE", 256, 580, "center", 470); ink(g, `700 44px ${BODY}`, NAVY, "= 20 MIN", 256, 640, "center", 470); });
  const busT = sign(256, 256, (g) => { g.fillStyle = "#3d6a7a"; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.fill(); ink(g, `110px ${HEAD}`, CREAM, "BUS", 128, 132, "center", 190); }, "#f4ede0", null);
  const scoreT = sign(1024, 400, (g) => { g.fillStyle = "#1c2030"; g.fillRect(0, 0, 1024, 400); ink(g, `80px ${HEAD}`, CREAM, "HOME", 230, 80, "center"); ink(g, `80px ${HEAD}`, CREAM, "AWAY", 794, 80, "center");
    ink(g, `250px ${HEAD}`, YEL, "0", 230, 260, "center"); ink(g, `250px ${HEAD}`, YEL, "9", 794, 260, "center"); ink(g, `200px ${HEAD}`, CREAM, ":", 512, 250, "center"); }, "#1c2030", "#5a6070");
  const marchT = sign(560, 700, (g) => { g.fillStyle = "#7a9a6a"; g.fillRect(0, 0, 560, 190); ink(g, `140px ${HEAD}`, CREAM, "MARCH", 280, 100, "center", 520);
    for (let d = 0; d < 31; d++) { const c = d % 7, r = Math.floor(d / 7); ink(g, `700 30px ${BODY}`, "#5a6070", String(d + 1), 50 + c * 77, 250 + r * 90, "center"); }
    g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(560, 700); g.lineTo(560 - 200 * Math.cos(i * 0.26), 700 - 200 * Math.sin(i * 0.26)); g.stroke(); }
    for (const r of [60, 110, 160]) { g.beginPath(); g.arc(560, 700, r, Math.PI, Math.PI * 1.5); g.stroke(); } }, "#ece6da");
  // the baby monitor's screen: night vision of the crib (a = Benji asleep, b = the boy's hand holding his), "SILENT", flat sound bars
  const monT = (b) => tex(cv(512, 384, (g) => { g.fillStyle = "#0c1a10"; g.fillRect(0, 0, 512, 384); g.fillStyle = "#3f7a4a";
    g.fillRect(70, 140, 372, 14); for (let i = 0; i < 12; i++) g.fillRect(80 + i * 31, 154, 8, 120); g.fillRect(70, 270, 372, 14);
    g.fillStyle = "#8fd19a"; g.beginPath(); g.arc(250, 205, 44, 0, 7); g.fill(); g.fillStyle = "#6fb57c"; g.beginPath(); g.roundRect(200, 240, 110, 60, 20); g.fill();
    g.strokeStyle = "#1c3a22"; g.lineWidth = 5; g.beginPath(); g.arc(235, 205, 9, 0.2, 2.9); g.stroke(); g.beginPath(); g.arc(265, 205, 9, 0.2, 2.9); g.stroke();
    if (b) { g.fillStyle = "#a6e2b0"; g.beginPath(); g.roundRect(330, 190, 182, 34, 17); g.fill(); g.beginPath(); g.arc(318, 210, 22, 0, 7); g.fill(); }
    ink(g, `600 30px ${BODY}`, "#8fd19a", b ? "3:04 AM" : "7:30 AM", 30, 40, "left"); ink(g, `44px ${HEAD}`, "#8fd19a", "SILENT", 482, 40, "right");
    g.fillStyle = "#8fd19a"; for (let i = 0; i < 8; i++) g.fillRect(30 + i * 22, 340, 14, 6); }));
  const MON_A = monT(false), MON_B = monT(true);
  const schoolT = sign(1024, 220, (g) => ink(g, `160px ${HEAD}`, NAVY, "SCHOOL", 512, 115, "center", 940));
  const lT = sign(128, 128, (g) => ink(g, `110px ${HEAD}`, RED, "L", 64, 70, "center"), CREAM, null);
  const cerealT = tex(cv(256, 384, (g) => { g.fillStyle = "#e48a5a"; g.fillRect(0, 0, 256, 384); g.fillStyle = YEL; g.beginPath(); g.arc(128, 230, 80, 0, 7); g.fill();
    ink(g, `70px ${HEAD}`, CREAM, "O's", 128, 70, "center", 230); g.fillStyle = "#e48a5a"; for (const [x, y] of [[100, 210], [150, 250], [130, 190]]) { g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); } }));

  // =========================================================================================== the house (x = HX): 6 rooms side by side, each with its own floor, back wall and side walls
  const house = new THREE.Group(); scene.add(house);
  const room = (x0, w, back, wallC, floorM, h = 11) => {
    const fl = box(w + 1.2, 0.5, 22, floorM, [x0, -0.25, back + 10.4], house, false); fl.userData.ground = true;
    const wm = mat(wallC);
    box(w + 1.2, h, 0.6, wm, [x0, h / 2, back - 0.3], house).userData.kind = "building";
    for (const sd of [-1, 1]) box(0.6, h, 14, wm, [x0 + sd * (w / 2 + 0.3), h / 2, back + 7], house).userData.kind = "building";
    box(w, 0.5, 0.12, "#f4efe6", [x0, 0.25, back + 0.06], house, false);
    return wm; };
  const win = (x, y, z, w, h, t) => { box(w + 0.5, h + 0.5, 0.2, "#efe6d8", [x, y, z + 0.1], house, false); plane(w, h, new THREE.MeshBasicMaterial({ map: t, toneMapped: false, fog: false }), [x, y, z + 0.22], house);
    box(0.16, h, 0.1, "#efe6d8", [x, y, z + 0.27], house, false); box(w, 0.16, 0.1, "#efe6d8", [x, y, z + 0.27], house, false); box(w + 1, 0.3, 0.6, "#efe6d8", [x, y - h / 2 - 0.2, z + 0.35], house, false); };
  const framed = (x, y, z, w, h, t, c = "#3a3340") => { box(w + 0.24, h + 0.24, 0.12, c, [x, y, z + 0.06], house, false); plane(w, h, mat("#ffffff", 1, { map: t }), [x, y, z + 0.13], house); };
  const NIGHTWALL = "#3a4766";
  // -- bedroom (RB): bed along the back wall, the calendar above it, window right, nightstand + clock
  room(RB, 26, -9, NIGHTWALL, mat("#ffffff", 1, { map: planksT("#6a5a5e", "#5a4a50", [6, 5]) }));
  win(RB + 6.5, 6.6, -9, 4.4, 4.0, winNightT);
  plane(2.1, 2.5, mat("#ffffff", 1, { map: calT }), [RB - 4.5, 6.3, -8.93], house);
  framed(RB - 9.6, 6.8, -9, 1.8, 2.5, posterT);
  { const bx = RB - 8.0; box(7.0, 1.2, 4.8, "#4a3f5a", [bx, 0.6, -6.6], house); box(6.6, 0.7, 4.4, "#d8dce6", [bx, 1.55, -6.6], house);
    box(5.4, 0.36, 4.6, mat("#ffffff", 1, { map: stripeT("#5f7a9a", "#55708e", [2, 1]) }), [bx + 0.6, 2.05, -6.6], house); box(1.6, 0.5, 3.0, "#e9ecf2", [bx - 2.6, 2.05, -6.6], house);
    box(0.5, 3.6, 4.9, "#3a3048", [bx - 3.7, 1.8, -6.6], house); }
  box(1.8, 2.0, 1.6, "#4a3f5a", [RB - 2.6, 1.0, -7.9], house); { const c = box(1.1, 0.55, 0.45, "#14161f", [RB - 2.6, 2.28, -7.8], house); plane(0.96, 0.46, glow("#ffffff"), [RB - 2.6, 2.3, -7.57], house).material.map = clockT; }
  box(9, 0.04, 6, "#4f5d7e", [RB + 1.5, 0.02, -3.5], house, false).userData.ground = true;
  box(3.4, 4.6, 1.8, "#4a3f5a", [RB + 10.2, 2.3, -8.0], house); box(3.6, 0.2, 2.0, "#5a4f6a", [RB + 10.2, 4.7, -8.0], house);
  // -- hall (RH): back wall at z -4, two doors, the wall clock, a night-light
  room(RH, 30, -4, "#33405e", mat("#ffffff", 1, { map: planksT("#5a4e56", "#4c4048", [7, 4]) }));
  for (const dx of [-8, 9]) { box(3.6, 7.2, 0.2, "#efe6d8", [RH + dx, 3.6, -3.9], house, false); box(3.0, 6.8, 0.2, "#6a5a70", [RH + dx, 3.4, -3.8], house, false); box(0.3, 0.3, 0.3, YEL, [RH + dx + 1.0, 3.4, -3.6], house, false); }
  const CLK = new THREE.Group(); CLK.position.set(RH + 5, 7.6, -3.85); house.add(CLK);
  { const f = mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.2, 40), mat("#f6efe2"), [0, 0, 0], CLK, false); f.rotation.x = Math.PI / 2;
    const r = mesh(new THREE.TorusGeometry(1.25, 0.12, 8, 40), mat("#3a3340"), [0, 0, 0.1], CLK, false);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; box(i % 3 ? 0.08 : 0.14, i % 3 ? 0.22 : 0.36, 0.05, "#3a3340", [Math.sin(a) * 1.0, Math.cos(a) * 1.0, 0.12], CLK, false).rotation.z = -a; } }
  const HOURH = new THREE.Group(), MINH = new THREE.Group(); HOURH.position.z = 0.16; MINH.position.z = 0.19; CLK.add(HOURH); CLK.add(MINH);
  box(0.12, 0.6, 0.04, "#2b2f3d", [0, 0.28, 0], HOURH, false); box(0.08, 0.92, 0.04, RED, [0, 0.44, 0], MINH, false);
  const NL = box(0.4, 0.4, 0.15, glow("#ffd59a"), [RH - 2.0, 1.0, -3.9], house, false);
  // -- kitchen (RK): counter + cabinets, window, fridge (door opens), the playpen, the baby monitor
  const KNIGHT = "#545a74";   // the kitchen walls at night (the hall and living room are navy)
  const KWALL = room(RK, 28, -9, "#e8dcc6", mat("#ffffff", 1, { map: tileT("#d9cdb6", "#cbbfa6", [7, 5]) }));
  const KWIN = new THREE.Group(); house.add(KWIN);
  box(13.4, 2.8, 2.2, "#8fa3a0", [RK - 6.3, 1.4, -7.9], house); box(13.6, 0.24, 2.4, "#f2ece0", [RK - 6.3, 2.92, -7.85], house);
  box(13.4, 2.8, 1.4, "#8fa3a0", [RK - 6.3, 8.4, -8.3], house); win(RK - 7.0, 5.4, -9, 3.8, 2.6, winDayT);
  const KWIN_N = plane(3.8, 2.6, new THREE.MeshBasicMaterial({ map: winNightT, toneMapped: false, fog: false }), [RK - 7.0, 5.4, -8.76], house); KWIN_N.visible = false;
  framed(RK + 9.5, 6.4, -9, 2.4, 1.8, photoT);
  // the kitchen's front wall (only the fridge's point of view sees it): a doorway to the dark hall, a clock, a switch; no shadow
  { const fw = mat("#e8dcc6"), z = 9.0; box(12, 18, 0.5, fw, [RK - 8, 9, z], house, false).userData.kind = "building"; box(12, 18, 0.5, fw, [RK + 10, 9, z], house, false).userData.kind = "building";
    box(6, 10.2, 0.5, fw, [RK + 1, 12.9, z], house, false).userData.kind = "building"; box(6, 7.8, 0.2, "#2a3248", [RK + 1, 3.9, z + 0.3], house, false);
    for (const sd of [-1, 1]) box(0.4, 7.9, 0.7, "#f4efe6", [RK + 1 + sd * 3.1, 3.95, z], house, false); box(6.6, 0.4, 0.7, "#f4efe6", [RK + 1, 7.95, z], house, false);
    box(0.5, 0.8, 0.1, "#f4efe6", [RK - 3.0, 4.6, z - 0.3], house, false); framed(RK + 7.0, 6.2, z, 2.4, 1.8, photoT); house.children[house.children.length - 1].rotation.y = Math.PI; house.children[house.children.length - 2].rotation.y = Math.PI; }
  // the fridge: body x RK+1.2..RK+4.4, front at z -6.6; the door hinges at its right front edge and swings open toward +x
  const FX = RK + 2.8;
  box(3.2, 5.8, 0.3, "#e9ecef", [FX, 2.9, -8.85], house); for (const sd of [-1, 1]) box(0.3, 5.8, 2.2, "#e9ecef", [FX + sd * 1.45, 2.9, -7.6], house);
  box(3.2, 0.3, 2.2, "#e9ecef", [FX, 5.65, -7.6], house); box(3.2, 0.3, 2.2, "#e9ecef", [FX, 0.15, -7.6], house);
  box(2.6, 5.2, 0.05, "#f8f6ee", [FX, 2.9, -8.68], house, false);
  for (const y of [1.6, 3.0]) box(2.6, 0.08, 1.9, "#dfe8ec", [FX, y, -7.7], house, false);
  for (const [x, y, c, h, z] of [[-0.8, 1.95, "#e8d8a0", 0.7, -8.1], [0.3, 1.9, "#f6f2ea", 0.6, -7.6]]) box(0.5, h, 0.5, c, [FX + x, y, z], house, false);
  // the middle shelf (top y 3.04): a milk carton (blue cap) and a jam jar; the cereal box goes between them on night 27
  box(0.5, 0.9, 0.5, "#f8f8f4", [FX + 0.8, 3.49, -7.9], house, false); box(0.52, 0.18, 0.52, "#4a78c0", [FX + 0.8, 3.86, -7.9], house, false);
  box(0.42, 0.42, 0.42, "#c0475a", [FX - 0.85, 3.25, -8.0], house, false); box(0.44, 0.1, 0.44, "#f2ece0", [FX - 0.85, 3.51, -8.0], house, false);
  const FDOOR = new THREE.Group(); FDOOR.position.set(FX + 1.6, 0, -6.6); house.add(FDOOR);
  box(3.2, 5.8, 0.35, "#e9ecef", [-1.6, 2.9, 0.18], FDOOR); box(0.12, 1.6, 0.18, "#b8bec4", [-2.9, 3.6, 0.45], FDOOR, false);
  box(0.8, 0.6, 0.04, "#e48a5a", [-1.2, 4.3, 0.37], FDOOR, false); box(0.6, 0.6, 0.04, "#7aa36a", [-2.2, 3.0, 0.37], FDOOR, false);
  // the playpen: a soft square pen (rail top 2.3), mesh sides
  const PP = [RK - 5.8, 0, -3.2], PPS = 3.8, PPH = 1.9;
  { const pen = new THREE.Group(); pen.position.set(PP[0], 0, PP[2]); house.add(pen); const rm = mat("#9fb2c8"), nm = mat("#dfe6ee", 1, { transparent: true, opacity: 0.55, depthWrite: false });
    for (const sd of [-1, 1]) { box(PPS, 0.22, 0.22, rm, [0, PPH, sd * PPS / 2], pen); box(0.22, 0.22, PPS, rm, [sd * PPS / 2, PPH, 0], pen);
      box(PPS, 0.22, 0.22, rm, [0, 0.25, sd * PPS / 2], pen); box(0.22, 0.22, PPS, rm, [sd * PPS / 2, 0.25, 0], pen); }
    for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) box(0.26, PPH, 0.26, rm, [x * PPS / 2, PPH / 2, z * PPS / 2], pen);
    for (const sd of [-1, 1]) { const a = mesh(new THREE.PlaneGeometry(PPS, PPH - 0.4), nm, [0, PPH / 2 + 0.1, sd * PPS / 2], pen, false); a.userData.nd = "hide";
      const b = mesh(new THREE.PlaneGeometry(PPS, PPH - 0.4), nm, [sd * PPS / 2, PPH / 2 + 0.1, 0], pen, false); b.rotation.y = Math.PI / 2; b.userData.nd = "hide"; }
    const pf = box(PPS - 0.3, 0.12, PPS - 0.3, "#c9d6e2", [0, 0.06, 0], pen, false); pf.userData.ground = true;
    box(0.5, 0.5, 0.5, RED, [-1.2, 0.37, -1.2], pen, false); box(0.45, 0.45, 0.45, YEL, [-0.6, 0.35, -1.3], pen, false); }
  // the baby monitor (parent unit) on the counter
  const MON = new THREE.Group(); MON.position.set(RK - 2.5, 3.04, -7.7); house.add(MON);
  box(1.3, 1.0, 0.24, "#e9ecef", [0, 0.62, 0], MON); box(0.6, 0.12, 0.5, "#e9ecef", [0, 0.06, 0.05], MON); box(0.1, 0.5, 0.1, "#d9dde2", [0, 0.25, 0], MON, false);
  const MONS = plane(1.12, 0.84, glow("#ffffff"), [0, 0.62, 0.125], MON); MONS.material.map = MON_A;
  box(0.1, 0.7, 0.1, "#d9dde2", [0.5, 1.4, 0], MON, false);
  const PEND = new THREE.Group(); PEND.position.set(RK - 3.0, 9.0, -4.0); house.add(PEND);
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.0, 6), mat("#3a3340"), [0, 1.0, 0], PEND, false); mesh(new THREE.ConeGeometry(0.9, 0.8, 24, 1, true), mat("#e48a5a", 1, { side: THREE.DoubleSide }), [0, -0.2, 0], PEND, false);
  const BULB = mesh(new THREE.SphereGeometry(0.22, 12, 8), glow("#ffe2b0"), [0, -0.5, 0], PEND, false);
  // -- living room (RL): sofa, rug, the floor lamp
  room(RL, 26, -9, "#3a4766", mat("#ffffff", 1, { map: planksT("#6a5a5e", "#5a4a50", [6, 5]) }));
  { box(9, 1.6, 2.6, "#6a7a9a", [RL - 4, 0.8, -7.4], house); box(9, 2.0, 0.8, "#6a7a9a", [RL - 4, 2.4, -8.4], house); for (const sd of [-1, 1]) box(0.8, 2.3, 2.6, "#5f6f8e", [RL - 4 + sd * 4.6, 1.15, -7.4], house); }
  box(8, 0.04, 5, "#7d5a78", [RL, 0.02, -3.5], house, false).userData.ground = true;
  framed(RL - 4, 6.6, -9, 3.2, 2.2, photoT); win(RL + 7.5, 6.6, -9, 3.4, 4.0, winNightT);
  const LAMP = new THREE.Group(); LAMP.position.set(RL + 2.4, 0, -5.0); house.add(LAMP);
  mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.2, 24), mat("#3a3340"), [0, 0.1, 0], LAMP); mesh(new THREE.CylinderGeometry(0.07, 0.07, 5.2, 10), mat("#3a3340"), [0, 2.7, 0], LAMP);
  const SHADE = mesh(new THREE.CylinderGeometry(0.8, 1.15, 1.3, 28, 1, true), glow("#ffd9a0"), [0, 5.6, 0], LAMP, false); SHADE.material.side = THREE.DoubleSide;
  // -- nursery (RN): crib along the back wall, window above, dresser with the night-light + a glass of water, a mobile
  room(RN, 26, -9, "#38456a", mat("#ffffff", 1, { map: planksT("#6a5a5e", "#5a4a50", [6, 5]) }));
  const NWIN = new THREE.Group(); house.add(NWIN);
  win(RN - 0.6, 7.0, -9, 4.6, 3.6, winNightT);
  const NWIN_D = plane(4.6, 3.6, new THREE.MeshBasicMaterial({ map: winDayT, toneMapped: false, fog: false }), [RN - 0.6, 7.0, -8.76], house); NWIN_D.visible = false;
  const CR = { x0: RN - 2.6, x1: RN + 1.4, z0: -8.8, z1: -6.4, top: 3.0, mat: 1.35 };
  { const wm = mat("#f2ece0"), cx = (CR.x0 + CR.x1) / 2, cz = (CR.z0 + CR.z1) / 2, L = CR.x1 - CR.x0, D = CR.z1 - CR.z0;
    for (const [x, z] of [[CR.x0, CR.z0], [CR.x0, CR.z1], [CR.x1, CR.z0], [CR.x1, CR.z1]]) box(0.26, CR.top + 0.2, 0.26, wm, [x, (CR.top + 0.2) / 2, z], house);
    for (const z of [CR.z0, CR.z1]) { box(L, 0.2, 0.2, wm, [cx, CR.top, z], house); box(L, 0.2, 0.2, wm, [cx, CR.mat - 0.3, z], house); for (let i = 1; i < 9; i++) box(0.1, CR.top - CR.mat + 0.3, 0.1, wm, [CR.x0 + (i * L) / 9, (CR.top + CR.mat - 0.3) / 2, z], house, false); }
    for (const x of [CR.x0, CR.x1]) { box(0.2, 0.2, D, wm, [x, CR.top, cz], house); box(0.2, 0.2, D, wm, [x, CR.mat - 0.3, cz], house); for (let i = 1; i < 5; i++) box(0.1, CR.top - CR.mat + 0.3, 0.1, wm, [x, (CR.top + CR.mat - 0.3) / 2, CR.z0 + (i * D) / 5], house, false); }
    const m = box(L - 0.3, 0.4, D - 0.3, "#e9eef4", [cx, CR.mat - 0.2, cz], house, false); m.userData.ground = true;
    box(L - 0.4, 0.12, D - 0.4, mat("#ffffff", 1, { map: stripeT("#f2d48a", "#f6e2ae", [3, 1]) }), [cx - 0.6, CR.mat + 0.06, cz], house, false); }
  const MOB = new THREE.Group(); MOB.position.set(RN - 0.6, 8.4, -7.6); house.add(MOB);
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 6), mat("#3a3340"), [0, 0.8, 0], MOB, false);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.8, 4), mat("#3a3340"), [Math.cos(a) * 0.9, -0.4, Math.sin(a) * 0.9], MOB, false);
    mesh(i % 2 ? new THREE.SphereGeometry(0.28, 12, 8) : new THREE.OctahedronGeometry(0.32), mat([YEL, "#e48a5a", "#9fb2c8", "#7aa36a"][i]), [Math.cos(a) * 0.9, -0.9, Math.sin(a) * 0.9], MOB, false); }
  const DR = [RN + 6.4, -8.0]; box(3.6, 2.9, 1.8, "#c98f7a", [DR[0], 1.45, DR[1]], house); box(3.8, 0.16, 2.0, "#d9a08a", [DR[0], 2.98, DR[1]], house);
  for (const y of [0.8, 2.0]) { box(3.2, 0.06, 0.04, "#a8705a", [DR[0], y, DR[1] + 0.92], house, false); box(0.5, 0.14, 0.08, "#f2ece0", [DR[0], y + 0.3, DR[1] + 0.94], house, false); }
  const NLAMP = new THREE.Group(); NLAMP.position.set(DR[0] - 0.9, 3.06, DR[1] - 0.2); house.add(NLAMP);
  mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.2, 16), mat("#f2ece0"), [0, 0.1, 0], NLAMP); const NLB = mesh(new THREE.SphereGeometry(0.42, 18, 12), glow("#ffd59a"), [0, 0.6, 0], NLAMP, false);
  const GLASS2 = new THREE.Group(); GLASS2.position.set(DR[0] + 0.5, 3.06, DR[1] + 0.2); house.add(GLASS2);
  mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.62, 18, 1, true), new THREE.MeshBasicMaterial({ color: "#e6f2fa", transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }), [0, 0.31, 0], GLASS2, false).userData.nd = "hide";
  mesh(new THREE.CylinderGeometry(0.135, 0.12, 0.5, 18), mat("#6fa8d6"), [0, 0.26, 0], GLASS2); mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.03, 18), mat("#f6fbff"), [0, 0.61, 0], GLASS2, false);
  box(6, 0.04, 4, "#9fb2c8", [RN + 3.2, 0.02, -4.2], house, false).userData.ground = true;
  // -- the cousin's room (RC): couch, the cat, the MARCH calendar
  room(RC, 26, -9, "#e8dcc6", mat("#ffffff", 1, { map: planksT("#b8a080", "#a89070", [6, 5]) }));
  { box(9, 1.4, 2.8, "#7d5a78", [RC + 2.2, 0.7, -7.3], house); box(9, 2.2, 0.8, "#7d5a78", [RC + 2.2, 2.3, -8.4], house);
    for (const sd of [-1, 1]) box(0.9, 2.2, 2.8, "#6d4a68", [RC + 2.2 + sd * 4.6, 1.1, -7.3], house);
    const seat = box(8.2, 0.02, 2.6, "#8a6a86", [RC + 2.2, 1.41, -7.2], house, false); seat.userData.ground = true; }
  plane(1.8, 2.25, mat("#ffffff", 1, { map: marchT }), [RC + 4.4, 5.4, -8.93], house);
  framed(RC - 6.5, 6.4, -9, 3.0, 2.0, photoT); win(RC - 1.0, 6.6, -9, 3.2, 3.2, winDayT);
  // the cat: flat on the cushion, belly up a little, paws in the air (10 hours of sleep and counting), a cobweb to the armrest
  const CAT = new THREE.Group(); CAT.position.set(RC + 3.7, 1.42, -7.0); house.add(CAT);
  { const cm = mat("#ffffff", 1, { map: stripeT("#e8913e", "#d27a2c", [3, 1], 10) }), cp = mat("#e8913e"), wm = mat("#f6efe2"), dk = mat("#2b2f3d");
    const b = mesh(new THREE.SphereGeometry(0.62, 28, 18), cm, [0, 0.5, 0], CAT); b.scale.set(1.7, 0.78, 0.95);
    const bl = mesh(new THREE.SphereGeometry(0.5, 20, 12), wm, [0.05, 0.42, 0.3], CAT, false); bl.scale.set(1.35, 0.6, 0.6);
    const h = mesh(new THREE.SphereGeometry(0.48, 24, 16), cp, [-1.12, 0.52, 0.1], CAT);
    for (const sd of [-1, 1]) { mesh(new THREE.ConeGeometry(0.17, 0.36, 4), cp, [-1.12 + sd * 0.26, 0.98, 0.08], CAT); box(0.2, 0.035, 0.03, dk, [-1.12 + sd * 0.17, 0.56, 0.57], CAT, false); }
    mesh(new THREE.SphereGeometry(0.06, 8, 6), mat("#e88a8a"), [-1.12, 0.46, 0.59], CAT, false);
    for (const [x, z] of [[-0.45, 0.42], [-0.2, 0.5], [0.45, 0.42], [0.7, 0.5]]) { const l = mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.55, 10), cp, [x, 0.3, z + 0.2], CAT, false); l.rotation.x = Math.PI / 2; mesh(new THREE.SphereGeometry(0.11, 10, 8), wm, [x, 0.3, z + 0.5], CAT, false); }
    const t = mesh(new THREE.CylinderGeometry(0.09, 0.07, 1.3, 10), cp, [1.45, 0.3, -0.1], CAT, false); t.rotation.z = Math.PI / 2 - 0.25;
    const web = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.8, depthWrite: false });
    for (let i = 0; i < 4; i++) { const w = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.7, 4), web, [-1.95, 1.15 - i * 0.1, 0.05 + i * 0.05], CAT, false); w.rotation.z = 1.05 + i * 0.1; w.userData.nd = "hide"; }
    for (let i = 0; i < 18; i++) { const q = (i * 37) % 17 / 17; const d = mesh(new THREE.SphereGeometry(0.035, 6, 4), mat("#c9c3b8"), [-0.9 + q * 2.0, 0.92 - Math.abs(q - 0.5) * 0.4, -0.1 + ((i * 13) % 7) / 14], CAT, false); d.userData.nd = "hide"; } }

  // =========================================================================================== outdoors (x = OX): bus stop, field, school gate, crosswalk
  const out = new THREE.Group(); scene.add(out);
  const ground = box(900, 1, 400, mat("#ffffff", 1, { map: grassT("#9ab06a", [90, 40]) }), [OX + 300, -0.5, -60], out, false); ground.userData.ground = true;
  const street = (x0, len) => { const r = box(len, 0.04, 12, mat("#ffffff", 1, { map: flatT("#6a6e7a", [1, 1]) }), [x0, 0.02, 10], out, false); r.userData.ground = true;
    for (let x = -len / 2 + 3; x < len / 2; x += 8) box(4, 0.02, 0.35, "#e9e0c8", [x0 + x, 0.05, 10], out, false);
    const s = box(len, SW, 10, mat("#ffffff", 1, { map: tileT("#d9cdb6", "#c4b89f", [len / 6, 2]) }), [x0, SW / 2, -1], out, false); s.userData.ground = true;
    box(len, SW + 0.06, 0.35, "#e9e2d4", [x0, (SW + 0.06) / 2, 4.0], out, false); };
  const tree = (x, z, s = 1) => { box(0.7 * s, 5 * s, 0.7 * s, "#7a5a4a", [x, 2.5 * s, z], out); for (const [a, b, c, r] of [[0, 6.5, 0, 2.6], [-1.5, 5.6, 0.4, 1.9], [1.6, 5.8, -0.3, 2.0]]) mesh(new THREE.SphereGeometry(r * s, 20, 14), mat(["#6a8a5c", "#7d9a6a", "#5f7f52"][Math.abs(Math.round(a)) % 3]), [x + a * s, b * s, z + c * s], out); };
  const bldg = (x, z, w, h, d, c, roof) => { box(w, h, d, c, [x, h / 2, z], out).userData.kind = "building"; box(w + 0.6, 0.6, d + 0.6, roof, [x, h + 0.3, z], out);
    for (let i = 0; i < Math.floor(w / 4); i++) for (let j = 0; j < Math.floor((h - 2) / 4); j++) box(1.8, 2.2, 0.1, "#a8cbdc", [x - w / 2 + 2.4 + i * 4, 3 + j * 4, z + d / 2 + 0.05], out, false); };
  // -- bus stop (OB)
  street(OB, 80); { const g = new THREE.Group(); g.position.set(OB + 6, 0, -4.6); out.add(g);
    box(8, 6.4, 0.2, mat("#cfe3f0", 1, { transparent: true, opacity: 0.6 }), [0, SW + 3.4, -1.4], g, false); box(8.6, 0.3, 3.4, "#3d6a7a", [0, SW + 6.7, -0.2], g);
    for (const x of [-4.1, 4.1]) box(0.25, 6.6, 0.25, "#3d6a7a", [x, SW + 3.3, -1.4], g); box(6.2, 0.3, 1.2, "#c98f7a", [0, SW + 1.4, -0.8], g); for (const x of [-2.6, 2.6]) box(0.25, 1.3, 0.8, "#3a3340", [x, SW + 0.65, -0.8], g); }
  box(0.2, 7.6, 0.2, "#3a3340", [OB + 11.5, SW + 3.8, 2.6], out); plane(1.5, 1.5, mat("#ffffff", 1, { map: busT }), [OB + 11.5, SW + 7.0, 2.72], out);
  const AF = new THREE.Group(); AF.position.set(OB - 3.7, SW, -1.2); AF.scale.setScalar(1.35); out.add(AF);
  { const a = box(1.9, 2.8, 0.1, "#3a3340", [0, 1.35, 0.35], AF); a.rotation.x = -0.18; const b = box(1.9, 2.8, 0.1, "#3a3340", [0, 1.35, -0.35], AF); b.rotation.x = 0.18;
    const p = plane(1.6, 2.25, mat("#ffffff", 1, { map: napsT }), [0, 1.42, 0.43], AF); p.rotation.x = -0.18; }
  for (const x of [-30, -16, 22, 34]) tree(OB + x, -9); bldg(OB - 20, -20, 16, 12, 8, "#d9b49a", "#a8705a"); bldg(OB + 24, -22, 18, 14, 8, "#c9d6e2", "#6a7a9a");
  // -- field (OF): the goal, the net, the ball in it, the scoreboard
  { const pm = mat("#f6f2ea"); for (const x of [-7.8, 7.8]) box(0.36, 6.4, 0.36, pm, [OF + x, 3.2, -10], out); box(16, 0.36, 0.36, pm, [OF, 6.4, -10], out);
    const nm = new THREE.MeshBasicMaterial({ color: "#f6f2ea", transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
    const n1 = mesh(new THREE.PlaneGeometry(15.6, 6.2), nm, [OF, 3.1, -13], out, false); n1.userData.nd = "hide";
    for (const x of [-7.8, 7.8]) { const n = mesh(new THREE.PlaneGeometry(3, 6.2), nm, [OF + x, 3.1, -11.5], out, false); n.rotation.y = Math.PI / 2; n.userData.nd = "hide"; }
    const n3 = mesh(new THREE.PlaneGeometry(15.6, 3), nm, [OF, 6.2, -11.5], out, false); n3.rotation.x = Math.PI / 2; n3.userData.nd = "hide";
    const ball = mesh(new THREE.SphereGeometry(0.7, 20, 14), mat("#f6f2ea"), [OF + 3.6, 0.7, -12.2], out); for (const [a, b] of [[0, 0.7], [0.5, -0.4], [-0.6, -0.3]]) mesh(new THREE.SphereGeometry(0.2, 8, 6), mat("#2b2f3d"), [OF + 3.6 + a * 0.6, 0.7 + b * 0.6, -11.6], out, false);
    const lines = box(40, 0.02, 0.3, "#f6f2ea", [OF, 0.03, -10], out, false); lines.userData.ground = true;
    for (const x of [-12, 12]) box(0.3, 0.02, 8, "#f6f2ea", [OF + x, 0.03, -6], out, false); box(24, 0.02, 0.3, "#f6f2ea", [OF, 0.03, -2], out, false);
    const sb = new THREE.Group(); sb.position.set(OF - 1, 0, -32); out.add(sb); for (const x of [-5, 5]) box(0.5, 9, 0.5, "#3a3340", [x, 4.5, 0], sb); box(13, 5.4, 0.6, "#1c2030", [0, 11.2, 0], sb);
    plane(12.2, 4.8, glow("#ffffff"), [0, 11.2, 0.31], sb).material.map = scoreT;
    for (const x of [-40, -26, 26, 42]) tree(OF + x, -36, 1.2); }
  // -- school gate (OS)
  street(OS, 80); { const g = new THREE.Group(); g.position.set(OS, 0, -5.2); out.add(g);
    for (const x of [-6.6, 6.6]) box(1.2, 9.6, 1.2, "#c98f7a", [x, SW + 4.8, 0], g); box(14.4, 1.8, 1.0, "#f4ede0", [0, SW + 10.2, 0], g);
    plane(12.8, 1.5, mat("#ffffff", 1, { map: schoolT }), [0, SW + 10.2, 0.52], g);
    for (let x = -30; x <= 30; x += 1.2) { if (Math.abs(x) < 7.4) continue; box(0.16, 4.2, 0.16, "#3a3340", [x, SW + 2.1, 0], g, false); } for (const y of [1.2, 3.8]) for (const sd of [-1, 1]) box(23, 0.16, 0.12, "#3a3340", [sd * 18.6, SW + y, 0], g, false); }
  bldg(OS, -26, 40, 14, 12, "#e9c49a", "#b5534a"); for (const x of [-26, 24]) tree(OS + x, -10);
  // -- crosswalk (OC): zebra stripes, the traffic light (green), houses
  street(OC, 80); for (let i = 0; i < 7; i++) box(0.9, 0.03, 10, "#f4ede0", [OC - 3 + i * 1.6, 0.05, 10], out, false);
  const TL = new THREE.Group(); TL.position.set(OC + 2.6, SW, 2.4); out.add(TL);
  { box(0.3, 9.4, 0.3, "#3a3340", [0, 4.7, 0], TL); box(1.0, 2.8, 0.8, "#2b2f3d", [0, 8.6, 0.3], TL);
    mesh(new THREE.SphereGeometry(0.3, 14, 10), mat("#4a2a2a"), [0, 9.5, 0.72], TL, false); mesh(new THREE.SphereGeometry(0.3, 14, 10), mat("#4a402a"), [0, 8.6, 0.72], TL, false);
    mesh(new THREE.SphereGeometry(0.32, 14, 10), glow("#5ff08a"), [0, 7.7, 0.74], TL, false);
    box(0.8, 1.0, 0.5, "#2b2f3d", [0, 5.2, 0.35], TL); box(0.5, 0.6, 0.04, glow("#5ff08a"), [0, 5.2, 0.61], TL, false); }
  for (const x of [-24, -10, 14, 28]) tree(OC + x, -8); bldg(OC - 16, -20, 14, 10, 8, "#c9d6e2", "#6a7a9a"); bldg(OC + 18, -20, 16, 12, 8, "#d9b49a", "#a8705a");

  // =========================================================================================== props (held: H.hold-style grips) + lights
  const G3 = (name) => { const g = new THREE.Group(); g.userData.name = name; g.visible = false; scene.add(g); return g; };
  // the boy's phone: every part is the grip; the screen faces the group's +y, its top toward +z (LAB-TEST 3's phone)
  const PH = G3("phone"); { const b = mesh(rbox(0.25, 0.04, 0.5, 0.015), mat("#2b2f3d"), [0, 0, 0], PH); b.userData.grip = true;
    const s = mesh(new THREE.PlaneGeometry(0.226, 0.452), new THREE.MeshBasicMaterial({ map: phoneT, toneMapped: false }), [0, 0.025, 0], PH, false); s.rotation.order = "YXZ"; s.rotation.set(-Math.PI / 2, Math.PI, 0); s.userData.grip = true; }
  const GLASS = G3("glass"); { const g = mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.6, 18), mat("#cfe3f0"), [0, 0.3, 0], GLASS); g.userData.grip = true; }
  const CEREAL = G3("cereal"); { const c = mesh(new THREE.BoxGeometry(0.34, 0.6, 0.9), [mat("#e48a5a"), mat("#e48a5a"), mat("#e48a5a"), mat("#e48a5a"), mat("#ffffff", 1, { map: cerealT }), mat("#ffffff", 1, { map: cerealT })], [0, 0.3, 0], CEREAL); c.userData.grip = true; }
  const BRIEF = G3("briefcase"); { const g = mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 14, Math.PI), mat("#3a2a24"), [0, 0.3, 0], BRIEF); g.userData.grip = true; mesh(rbox(1.2, 0.85, 0.32, 0.06), mat("#6a4a34"), [0, -0.15, 0], BRIEF).userData.grip = true; }
  const BOTTLE = G3("bottle"); { const g = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.6, 14), mat("#f6f2ea"), [0, 0.3, 0], BOTTLE); g.userData.grip = true; mesh(new THREE.ConeGeometry(0.08, 0.2, 12), mat("#e8c89a"), [0, 0.7, 0], BOTTLE).userData.grip = true; }
  // the two left shoes (night 29): an "L" tag on each tongue + both toes bulge to the same side
  const LTAGS = [boy.LL.an, boy.RL.an].map((an) => { const g = new THREE.Group(); an.add(g); const k = boy.k;
    const t = mesh(new THREE.PlaneGeometry(0.06 * k, 0.06 * k), mat("#ffffff", 1, { map: lT }), [0, 0.012 * k, 0.11 * k], g, false); t.rotation.x = -0.5;
    mesh(new THREE.SphereGeometry(0.04 * k, 12, 8), mat("#ece6dc"), [0.03 * k, -0.035 * k, 0.11 * k], g, false); g.visible = false; return g; });
  // the sleep: soft glowing motes flowing from one hand to a head (instanced; not solid: nd hide)
  const MOTEN = 90, MOTE = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: "#cfe8ff", transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false, fog: false }), MOTEN);
  MOTE.userData.nd = "hide"; MOTE.frustumCulled = false; MOTE.count = 0; scene.add(MOTE);
  // the motivated lights of this episode (point lights; 0 unless a shot uses them)
  const PL = [0, 1].map(() => { const l = new THREE.PointLight(0xffffff, 0, 30, 2); l.castShadow = false; scene.add(l); return l; });
  const light = (i, pos, color, I, dist = 30) => { PL[i].position.set(...pos); PL[i].color.set(color); PL[i].intensity = I; PL[i].distance = dist; };

  // ---- the night label (top of the frame, a navy pill with cream letters)
  const DAY = uiPanel(1, 0.22, 1024, 224); DAY.userData.name = "daylabel"; DAY.visible = false;
  const paintDay = (t, a) => { const key = t + a.toFixed(2); if (DAY.userData.key === key) return; DAY.userData.key = key; const g = DAY.userData.P.g; g.clearRect(0, 0, 1024, 224);
    g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `150px ${HEAD}`; { const w = Math.min(960, g.measureText(t).width) + 110; g.fillStyle = "rgba(35,44,66,0.96)"; g.strokeStyle = CREAM; g.lineWidth = 8; g.beginPath(); g.roundRect(512 - w / 2, 34, w, 164, 82); g.fill(); g.stroke(); }
    g.fillStyle = CREAM; g.fillText(t, 512, 120, 900); g.globalAlpha = 1; DAY.userData.P.tex.needsUpdate = true; };
  // ---- the hook text: 30 NIGHTS. / ZERO SLEEP. ("ZERO" in the warm accent), on the engine's hook panel so the gate reads it
  const paintHook = (m) => { if (m.userData.key === "flat-hook") return; m.userData.key = "flat-hook"; const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368);
    g.textBaseline = "middle"; g.font = `150px ${HEAD}`; g.lineJoin = "round"; g.lineWidth = 18; g.strokeStyle = NAVY;
    const line = (parts, y) => { const ws = parts.map(([t]) => g.measureText(t).width), x0 = 512 - ws.reduce((a, b) => a + b, 0) / 2; let x = x0; g.textAlign = "left";
      parts.forEach(([t, c], i) => { g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); x += ws[i]; }); };
    line([["30 NIGHTS.", CREAM]], 104); line([["ZERO", YEL], [" SLEEP.", CREAM]], 262); m.userData.P.tex.needsUpdate = true; };

  // =========================================================================================== per-shot helpers
  const actors = [PH, GLASS, CEREAL, BRIEF, BOTTLE];
  const MOTES = [], m4 = new THREE.Matrix4(), qI = new THREE.Quaternion(), vP = new V3(), vS = new V3();
  const ASP = 1080 / 1920;
  const right = (ry) => [Math.cos(ry), 0, -Math.sin(ry)];
  const fwd = (ry) => [Math.sin(ry), 0, Math.cos(ry)];
  const reachCache = new Map();
  const GG = {
    ss, ramp,
    reset(f, H) { G2.H = H; KWALL.color.set("#e8dcc6"); for (const o of actors) o.visible = false; DAY.visible = false; MOTES.length = 0; for (const l of PL) l.intensity = 0;
      for (const c of ALL) c.gaze = null; for (const t of LTAGS) t.visible = false; FDOOR.rotation.y = 0; MONS.material.map = MON_A; KWIN_N.visible = false; NWIN_D.visible = false; BULB.visible = true; },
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
      const c = sh.cam(f, GG), o = { blur: 1.0, ...(c.o || {}) };
      S.center = o.center || [c.look[0], 0, c.look[2]]; S.shadowR = o.shadowR ?? 24;
      H.move(sh.f0, sh.f1, c.pos, c.look, c.fov, o);
      const MD = { night: ["night", "flatnight", 0.4, 0.55], day: ["day", "flatday", 0.2, 0], amber: ["amber", "flatamber", 0.42, 0.4], sun: ["day", "flatsun", 0.24, 0.2] }[sh.mood];
      H.mood(MD[0]); S.look = sh.look || MD[1]; S.motion = false;
      S.grade = { expo: 1.0, sat: 1.0, vig: MD[2], tint: [1, 1, 1] };
      S.bloom = MD[3]; S.bloomT = 0.8; S.rim = o.rim ?? (sh.mood === "night" ? 1.2 : 0.8); S.fill = o.fill ?? 0.25;
      const [px, , pz] = S.cam.pos, [lx, , lz] = S.cam.look, dx = px - lx, dzz = pz - lz, n = Math.hypot(dx, dzz) || 1, a = o.keyA ?? 0.75, kh = o.keyH ?? 58;
      const kx = (dx / n) * Math.cos(a) - (dzz / n) * Math.sin(a), kz = (dx / n) * Math.sin(a) + (dzz / n) * Math.cos(a);
      S.sunFrom = [kx * 46, kh, kz * 46];
    },
    hook(f) { const m = W.ov.ephook; G2.H.S.ov.push(() => { paintHook(m); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); A.overlay(m, 0, 0.7, 0.12 * p); }); },
    day(S, f, t, f0) { S.ov.push(() => { paintDay(t, ss(ramp(f, f0, f0 + 5))); A.overlay(DAY, 0, 0.72, 0.075); }); },
    stand(c, pos, ry, p, face, bk = 3) { placeChar(c, pos, ry, p, face, G2.H.blink(bk)); G2.H.feet(c, pos[1]); c.root.updateMatrixWorld(true); },
    hand: (c, side = "R") => { c.root.updateMatrixWorld(true); return c[side].hand.getWorldPosition(new V3()); },
    hold(u, c, key, side = "R") { G2.H.hold(u, c, key, side); u.updateMatrixWorld(true); },
    // the arm that puts c's hand at T: a grid search over the shoulder + elbow (cached per shot), then the root shifts in x/z so the hand lands exactly on T
    reach(id, c, pos, ry, base, face, T, side = "R", o = {}) { const k = side === "R" ? ["shRX", "elR", "shRZ"] : ["shLX", "elL", "shLZ"];
      let best = reachCache.get(id);
      if (!best) { best = { d: 1e9 };
        for (let a = -2.4; a <= 0.3; a += 0.05) for (let e = -1.8; e <= 0.0; e += 0.1) for (const z of o.zs || [0]) { const p = { ...base, [k[0]]: a, [k[1]]: e, [k[2]]: (base[k[2]] || 0) + z };
          placeChar(c, pos, ry, p, face, 0); G2.H.feet(c, pos[1]); const h = GG.hand(c, side), d = h.distanceTo(new V3(...T)); if (d < best.d) best = { d, a, e, z }; }
        reachCache.set(id, best); }
      const p = { ...base, [k[0]]: best.a, [k[1]]: best.e, [k[2]]: (base[k[2]] || 0) + best.z };
      GG.stand(c, pos, ry, p, face, o.bk ?? 3); const h = GG.hand(c, side);
      if (o.shift !== false) { c.root.position.x += T[0] - h.x; c.root.position.z += T[2] - h.z; c.root.updateMatrixWorld(true); }
      return p; },
    motes(from, to, f, n = 40, rev = false) { MOTES.push({ from, to, f, n, rev }); },
    flush(f) { let k = 0;
      for (const m of MOTES) { const q = rng(17); for (let i = 0; i < m.n && k < MOTEN; i++) { const ph = q(), sp = 0.012 + q() * 0.01, t = (ph + f * sp) % 1, w = Math.sin(Math.PI * t), a = q() * 6.28;
        const A0 = m.rev ? m.to : m.from, B0 = m.rev ? m.from : m.to;
        vP.set(A0[0] + (B0[0] - A0[0]) * t + Math.cos(a + f * 0.05) * 0.25 * w, A0[1] + (B0[1] - A0[1]) * t + Math.sin(t * Math.PI) * 0.6 + Math.sin(a) * 0.2 * w, A0[2] + (B0[2] - A0[2]) * t + Math.sin(a + f * 0.05) * 0.25 * w);
        const s = 0.045 + 0.04 * w; vS.set(s, s, s); m4.compose(vP, qI, vS); MOTE.setMatrixAt(k++, m4); } }
      MOTE.count = k; MOTE.instanceMatrix.needsUpdate = true; },

    // ---- the bedroom: the boy by his bed at 3:00, phone at his chest lighting his face
    bed(f, face) { const P = [RB + 1.3, 0, -2.6], ry = 0.14;
      boy.gaze = 0; GG.stand(boy, P, ry, addPose(POSES.idle(f), { shRX: -0.62, shRZ: -0.28, elR: -1.45, wrR: 0.1, neckX: -0.02 }), face, 4);
      const hp = GG.hand(boy); PH.rotation.order = "YXZ"; PH.rotation.set(-1.15, ry + Math.PI - 0.35, 0); PH.updateMatrixWorld(true);
      PH.position.copy(hp).addScaledVector(new V3(0, 1, 0).applyQuaternion(PH.quaternion), 0.165).addScaledVector(new V3(0, 0, 1).applyQuaternion(PH.quaternion), 0.1); PH.userData.holder = "fboy"; G2.H.actor(PH); PH.updateMatrixWorld(true);
      const hd = boy.headG.getWorldPosition(new V3()); light(0, [hp.x + 0.1, hp.y + 0.6, hp.z + 0.9], "#cfe0ff", 9, 9); light(1, [RB - 2.6, 2.6, -7.0], "#ff8a6a", 2.5, 6); },
    // ---- the bus stop: Mrs. Patel by her NAPS $3 sign; the man in the suit shakes her hand and falls asleep standing
    bus(f, ph) { const PP0 = ph ? [OB - 1.9, SW, -1.6] : [OB - 1.5, SW, -1.4], BP = [OB + 1.9, SW, -1.6];
      patel.gaze = 0.2; biz.gaze = -0.2;
      if (!ph) { GG.stand(patel, PP0, Math.PI / 2 - 0.5, addPose(POSES.idle(f), { shLZ: -0.5, shLX: -0.6, elL: -0.4, neckY: 0.3 }), f > 250 ? "smile" : "soft", 3);
        return; }
      GG.shake("bus", patel, PP0, Math.PI / 2 - 0.35, biz, BP, -Math.PI / 2 + 0.35, f, "smile", f > 300 ? "sleep" : "soft", f > 300 ? ss(ramp(f, 300, 312)) : 0); },
    // a handshake: a's right hand out; b's right hand finds it (reach), b may nod off (doze 0..1)
    shake(id, a, pa, ra, b, pb, rb, f, fa, fb, doze = 0) {
      GG.stand(a, pa, ra, addPose(POSES.idle(f), { shRX: -0.95, shRZ: 0.12, elR: -0.35, neckY: 0.1 }), fa, 3);
      const T = GG.hand(a).toArray(); T[1] += 0.02 * Math.sin(f * 0.5);
      GG.reach(id + b.root.id, b, pb, rb, addPose(POSES.idle(f + 30), { neckX: 0.4 * doze, waistX: 0.08 * doze, neckZ: 0.12 * doze }), fb, T, "R", { zs: [0, 0.1, 0.2] }); },
    // ---- the field: Coach shakes the goalie's hand; then 9-0 on the board, the goalie bursting with energy anyway
    field(f, ph) { const CP = [OF - 2.0, 0, -3.4], GP = [OF + 2.0, 0, -3.4];
      if (!ph) { GG.shake("field", coach, CP, Math.PI / 2 - 0.4, goalie, GP, -Math.PI / 2 + 0.4, f, "smile", f > 350 ? "whee" : "smile"); return; }
      GG.stand(goalie, [OF + 1.2, 0, -5.5], 0.05, addPose(POSES.cheer(f), { bob: 0 }), "whee", 3);
      GG.stand(coach, [OF - 6.6, 0, -4.5], 0.45, addPose(POSES.idle(f), POSES.facepalm()), "sad", 5); },
    // ---- the cousin + his cat (flat out on the couch)
    cousin(f) { cousin.gaze = 0.3; GG.stand(cousin, [RC + 1.0, 0, -4.4], 0.45, addPose(POSES.idle(f), { shRZ: 0.55, shRX: -0.5, elR: -0.2, neckY: 0.15 }), f > 470 ? "smirk" : "smile", 4); },
    // ---- the hall at 3:00: the boy walks to "get water", an empty glass in his hand; the clock (3:00 -> 4:00 on "Takes an hour")
    hall(f) { const t = Math.min(1, Math.max(0, (f - 546) / 88)), P = [RH - 8 + 9.5 * t, 0, -1.6];
      boy.gaze = 0.4; GG.stand(boy, P, Math.PI / 2 - 0.3, addPose(POSES.walk(f * 0.33, 0.8), { neckY: -0.35, shRX: -0.35, elR: -0.9 }), "tired", 4);
      GG.hold(GLASS, boy, "fboy");
      const k = ss(ramp(f, 612, 630)); MINH.rotation.z = -k * Math.PI * 2; HOURH.rotation.z = -(Math.PI / 2 + k * Math.PI / 6);
      light(0, [RH - 2.0, 1.6, -3.0], "#ffd59a", 6, 12); light(1, [RH + 5, 6.2, -2.2], "#9fb4e0", 1.5, 8); },
    // ---- the kitchen. modes: day (Mom + Benji), finger (Benji grabs the boy's finger), best (Mom + the boy), flash (4 a.m., Mom in tears), night (just the monitor)
    kitchen(f, mode) { const BJ = [PP[0], 0.12, PP[2]];
      if (mode === "night") { MONS.material.map = MON_B; KWIN_N.visible = true; KWALL.color.set(KNIGHT); light(0, [RK - 2.5, 4.0, -6.6], "#8fd19a", 3, 6); return; }
      if (mode === "flash") { KWIN_N.visible = true; mom.gaze = 0; GG.stand(benji, BJ, 0.5, addPose(POSES.idle(f), { shLZ: -1.8, shRZ: 1.8, elL: -0.4, elR: -0.4 }), "scream", 5);
        GG.stand(mom, [RK - 2.8, 0, -2.0], -0.75, addPose(POSES.idle(f), { shRX: -0.8, elR: -1.3, neckX: 0.18 }), "teary", 9); GG.hold(BOTTLE, mom, "fmom");
        light(0, [RK - 3.0, 8.2, -4.0], "#ffc58a", 22, 22); return; }
      light(0, [RK - 7.0, 6.0, -6.5], "#fff1da", 6, 18);
      if (mode === "day") { mom.gaze = -0.3; benji.gaze = 0.3; GG.stand(benji, BJ, 0.45, addPose(POSES.idle(f), { shLZ: -0.3, shRZ: 0.3 }), "happy", 6);
        GG.stand(mom, [RK - 2.6, 0, -2.0], -0.8, addPose(POSES.idle(f), { shLX: -0.6, shLZ: -0.1, elL: -0.9 }), "smile", 3); return; }
      // finger / best: the boy at the playpen's right side; Benji's hand around his finger
      benji.gaze = 0.6; boy.gaze = -0.3;
      GG.stand(benji, [PP[0] + 0.7, 0.12, PP[2] + 0.2], 0.95, addPose(POSES.idle(f), { shRX: -1.25, shRZ: 0.35, elR: -0.25, neckY: 0.2 }), mode === "finger" && f > 775 ? "laugh" : "happy", 6);
      const T = GG.hand(benji).toArray();
      GG.reach("kfinger", boy, [PP[0] + PPS / 2 + 1.5, 0, PP[2] + 0.4], -Math.PI / 2 + 0.55, addPose(POSES.idle(f), {}), "tiredsmile", T, "R", { zs: [0, -0.2, -0.4] });
      if (mode === "best") { mom.gaze = 0.2; GG.stand(mom, [RK - 1.0, 0, -1.4], -0.5, addPose(POSES.idle(f), { shLX: -0.4, elL: -0.8 }), "smile", 3); } },
    // ---- night 27: the fridge (the camera inside it), the boy puts the cereal away
    fridge(f) { FDOOR.rotation.y = 1.9; KWIN_N.visible = true; KWALL.color.set(KNIGHT);   // the door swings out to the right; the cereal sits on the middle shelf
      CEREAL.position.set(FX - 0.05, 3.05, -7.6); CEREAL.rotation.set(0, 0, 0); CEREAL.scale.setScalar(1.5); G2.H.actor(CEREAL);
      boy.gaze = 0.4; const sw = 0.03 * Math.sin(f * 0.07);
      GG.stand(boy, [FX - 2.2, 0, -5.4], 0.75, addPose(POSES.idle(f), { neckY: 0.35, neckX: 0.12 + sw, waistX: 0.05, shRZ: 0.06, shLZ: -0.06 }), "tired", 4);
      light(0, [FX, 4.9, -7.2], "#fff6e0", 8, 8); light(1, [FX - 0.6, 4.2, -5.6], "#e8f2ff", 4, 6.5); },
    // ---- night 28: good morning, lamp
    lamp(f) { boy.gaze = 0.5; GG.stand(boy, [RL - 0.9, 0, -3.4], Math.PI / 2 - 0.55, addPose(POSES.idle(f), f > 972 ? POSES.wave(f) : {}), f > 975 ? "tiredsmile" : "tired", 4);
      light(0, [RL + 2.4, 5.4, -4.6], "#ffd9a0", 26, 20); },
    // ---- night 29: the school gate; two left shoes
    school(f, shoes) { boy.gaze = 0; GG.stand(boy, [OS, SW, -0.2], 0.05, addPose(POSES.idle(f), { neckX: 0.2 }), "tired", 4); if (shoes) for (const t of LTAGS) t.visible = true; },
    // ---- Dad asleep at the green light (standing at the crossing, briefcase in hand)
    cross(f) { dad.gaze = 0; const nod = 0.5 + 0.08 * Math.sin(f * 0.09);
      GG.stand(dad, [OC - 0.9, SW, 1.6], 0.25, addPose(POSES.idle(f), { neckX: nod, waistX: 0.06, shRZ: 0.08 }), "sleep", 3); GG.hold(BRIEF, dad, "fdad"); },
    // ---- the nursery. modes: give (3 a.m., he gives his sleep), me, doze (night 30), grab (Benji gives it back), morning
    crib(f, mode) { const sun = mode === "morning"; NWIN_D.visible = sun;
      const BJ = [RN + 0.45, CR.mat, -7.55], BP = [CR.x1 + 1.55, 0, -7.2];
      benji.gaze = 0.5; boy.gaze = -0.2;
      const bF = mode === "give" ? (f > 1250 ? "sleep" : "soft") : mode === "me" ? "sleep" : mode === "doze" ? "soft" : mode === "grab" ? (f > 1500 ? "smile" : "soft") : (f > 1600 ? "laugh" : "happy");
      GG.stand(benji, BJ, Math.PI / 2 - 0.55, addPose(POSES.idle(f), { shRX: -1.35, shRZ: 0.4, elR: -0.2, shLZ: -0.15, neckY: 0.15 }), bF, 6);
      const T = GG.hand(benji).toArray();
      const lean = mode === "doze" ? ss(ramp(f, 1440, 1475)) : mode === "grab" || sun ? 1 : 0;
      const bf = mode === "give" ? "tired" : mode === "me" ? "tearsmile" : mode === "doze" ? (f > 1466 ? "sleep" : "tired") : mode === "grab" ? "sleep" : "sleepsmile";
      GG.reach("crib" + (lean > 0.5 ? 1 : 0), boy, BP, -Math.PI / 2 + 0.6, addPose(POSES.idle(f), { waistX: 0.18 * lean, neckX: 0.3 * lean, neckZ: 0.1 * lean }), bf, T, "R", { zs: [0, -0.2, -0.4] });
      const hb = GG.hand(boy), hd = benji.headG.getWorldPosition(new V3()), hh = boy.headG.getWorldPosition(new V3());
      if (mode === "give" || mode === "me") GG.motes(hb.toArray(), hd.toArray(), f, 36);
      const ch = boy.waist.getWorldPosition(new V3()); ch.y += 0.5; if (mode === "grab" && f > 1500) GG.motes(ch.toArray(), T, f, 26, true);
      if (sun) GG.motes(ch.toArray(), T, f, 12, true);
      if (!sun) { light(0, [NLAMP.position.x, 3.8, NLAMP.position.z + 0.6], "#ffd59a", 12, 16); light(1, [hb.x, hb.y + 0.3, hb.z + 0.4], "#cfe8ff", mode === "doze" ? 1.0 : 2.2, 5); }
      else light(0, [RN - 0.6, 7.0, -6.5], "#ffe2b0", 10, 20); },
  };
  return GG;
}
