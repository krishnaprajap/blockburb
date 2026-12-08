// LAB-TEST 2 Soft Matte: "Grandma Can't Die Yet" (DRAFT: nothing is approved until the owner says so).
// The LAB style CLEAN 2 (lab/styles/matte.js: pastel toy-like forms, studio-soft light, muted colours) rebuilt INSIDE the shared renderer,
// so every gate check runs on it. Nothing in the engine changes:
//  - its own places on empty land: the sky (x 20000 / 20300, y ~2000), the street with Mr. Ortiz's porch (x 20400), Grandma's kitchen
//    (x 20800, a closed room + the hall behind its door), the beach (x 21200)
//  - the soft rig of LAB-TEST 1 (blocky.js joint names: root/hip/waist/neck/headG, L/R sh-el-wr, LL/RL hp-kn-an, pose(), setFace()),
//    every person is in CH, so clipcheck checks every one of them (clips, feet, faces, frame edges, captions, UI)
//  - looks "matte*" added to the engine's LOOKS table at run time + H.move / H.mood on every shot (style 2)
// Real scale: 1 m = 3.1 units. People 1.55-1.66 m, puppies ~0.35 m. Lily (16) narrates; she is seen from Monday on.
// Intended poses (allow.txt + script.md): Grandma + Mr. Ortiz sit at the chess table; the Wednesday hug (Grandma + Lily touch).
import { begin } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1740;   // "married." ends 57.14 s; hard cut at 58.0 s, no end card
const SKX = 20000, SKX2 = 20300, SKY0 = 2000, STX = 20400, KX = 20800, BX = 21200;
const U = 3.1, DY = 0.45, TT = 2.4;   // porch deck top, kitchen table top
let G = null;

// list on the kitchen table (centre, size) + where its lines are (page v from the top, 0..1)
const LC = [KX - 2.4, TT + 0.004, 1.2], LW = 1.3, LH = 1.3 / 0.75;
const pz = (v) => LC[2] + (v - 0.5) * LH;   // page v (0 = top) -> world z
const MC = [KX - 0.9, TT + 0.004, 2.3];       // the map

// =================================================================================================== the shots
// cam(f, G) -> { pos, look, fov, o }   (o: H.move options + center, keyA, keyH)
const SHOTS = [
  { id: "hook", f0: 0, f1: 111, mood: "sky",   // You never die before your bucket list's done. Grandma has 3 left.
    stage: ({ f, G }) => { G.fallHook(f); G.hook(f); },
    cam: (f, G) => G.aim("mgma", 0.25, 6.6, 40, 0.42, 4.4, { push: 0.14, drift: 0.6, keyA: 0.6 }) },
  { id: "years", f0: 112, f1: 166, mood: "sky",   // For 9 years. But why?
    stage: ({ f, G }) => G.fallHook(f),
    cam: (f, G) => G.aim("mgma", -0.55, 7.0, 36, 0.42, 3.4, { push: 0.12, drift: -0.5, keyA: -0.7 }) },
  { id: "ortiz", f0: 167, f1: 235, mood: "day",   // Mr. Ortiz, 97, has one item:
    stage: ({ f, G }) => G.chess(f, { ortiz: "think" }),
    cam: (f, G) => G.aim("mortiz", -0.95, 8.0, 34, 0.42, 0.9, { push: 0.1, drift: 0.5, keyA: 0.7 }) },
  { id: "board", f0: 236, f1: 296, mood: "day",   // beat Grandma at chess.
    stage: ({ f, G }) => G.chess(f, { ortiz: "lean", gma: "wait" }),
    cam: () => ({ pos: [STX + 9.8, 6.0, 0.4], look: [STX + 27, 3.2, 0], fov: 38, o: { push: 0.1, drift: -0.6, keyA: 0.6, center: [STX + 27, 0, 0] } }) },
  { id: "never", f0: 297, f1: 327, mood: "day",   // She never lets him.
    stage: ({ f, G }) => G.chess(f, { gma: "move" }),
    cam: (f, G) => G.aim("mgma", Math.PI + 0.95, 7.8, 34, 0.42, 0.8, { push: 0.12, drift: -0.5, keyA: -0.7 }) },
  { id: "mail", f0: 328, f1: 405, mood: "day",   // The mail lady wants to pet every dog in town.
    stage: ({ f, G }) => G.mail(f, "pet"),
    cam: (f, G) => G.aim("mmail", Math.PI / 2 + 0.55, 8.2, 36, 0.38, 1.6, { push: 0.1, drift: 0.6, keyA: 0.6 }) },
  { id: "puppies", f0: 406, f1: 444, mood: "day",   // Puppies keep happening.
    stage: ({ f, G }) => G.mail(f, "more"),
    cam: () => ({ pos: [STX - 0.2, 6.4, -20.4], look: [STX - 11.6, 2.5, -30], fov: 40, o: { push: 0.1, drift: -0.6, keyA: 0.6, center: [STX - 12, 0, -30] } }) },
  { id: "104", f0: 445, f1: 481, mood: "day",   // She's 104.
    stage: ({ f, G }) => G.mail(f, "laugh"),
    cam: (f, G) => G.aim("mmail", Math.PI / 2 + 0.35, 7.6, 34, 0.42, 0.6, { push: 0.12, drift: 0.5, keyA: 0.6 }) },
  { id: "uncle", f0: 482, f1: 537, mood: "in",   // My uncle's list said "nap."
    stage: () => {},
    cam: () => ({ pos: [KX + 5.0, 4.6, -3.2], look: [KX + 5.0, 4.38, -5.8], fov: 36, o: { push: 0.18, drift: 0.3, keyA: 0.5, center: [KX + 5, 0, -6] } }) },
  { id: "miss", f0: 538, f1: 561, mood: "in",   // We miss him.
    stage: () => {},
    cam: () => ({ pos: [KX + 2.9, 3.8, -4.7], look: [KX + 2.6, 3.42, -7.1], fov: 34, o: { push: 0.14, drift: -0.3, keyA: -0.6, center: [KX + 2.6, 0, -7] } }) },
  { id: "last3", f0: 562, f1: 694, mood: "ins",   // Grandma's last 3: the ocean, skydiving, and one under a sticky note.
    stage: ({ G }) => G.list({ ticks: [0, 0], note: 1 }),
    cam: (f, G) => { const t = G.ss(G.ramp(f, 575, 690)), z = pz(0.22 + 0.5 * t);
      return { pos: [LC[0] + 0.25, LC[1] + 2.7, z + 1.45], look: [LC[0], LC[1], z - 0.05], fov: 36, o: { push: 0.1, drift: 0.25, keyA: 0.6, center: [LC[0], 0, LC[2]] } }; } },
  { id: "map", f0: 695, f1: 775, mood: "ins",   // She lives 10 minutes from the beach. Takes the long way.
    stage: ({ f, G }) => G.map(f, 700, 775),
    cam: () => ({ pos: [MC[0] + 0.15, MC[1] + 3.4, MC[2] + 2.35], look: [MC[0], MC[1], MC[2] - 0.05], fov: 38, o: { push: 0.12, drift: -0.3, keyA: 0.6, center: [MC[0], 0, MC[2]] } }) },
  { id: "voucher", f0: 776, f1: 846, mood: "in",   // Her skydiving voucher's a fridge magnet. For 2.
    stage: () => {},
    cam: () => ({ pos: [KX + 5.9, 3.55, -1.6], look: [KX + 5.95, 3.3, -5.8], fov: 34, o: { push: 0.12, drift: 0.3, keyA: 0.5, center: [KX + 6, 0, -6] } }) },
  { id: "typo", f0: 847, f1: 927, mood: "in",   // The sticky note's "a typo," she says.
    stage: ({ f, G }) => G.typo(f),
    cam: (f, G) => G.aim("mgma", 0.5, 7.4, 36, 0.42, 0.7, { push: 0.1, drift: 0.5, keyA: 0.6 }) },
  { id: "mon", f0: 928, f1: 1018, mood: "sun", day: "MONDAY",   // Monday, I turned 16. She drove me to the ocean.
    stage: ({ f, G }) => G.beach(f),
    cam: () => ({ pos: [BX + 2.2, 3.7, -6.0], look: [BX - 0.1, 3.5, -18.5], fov: 40, o: { push: 0.1, drift: 0.7, keyA: 0.5, keyH: 16, center: [BX, 0, -18.5] } }) },
  { id: "tick1", f0: 1019, f1: 1077, mood: "ins",   // 2 left.
    stage: ({ f, G }) => G.list({ ticks: [G.ramp(f, 1026, 1042), 0], note: 1 }),
    cam: () => ({ pos: [LC[0] + 0.3, LC[1] + 2.3, pz(0.3) + 1.25], look: [LC[0] + 0.1, LC[1], pz(0.33)], fov: 36, o: { push: 0.12, drift: -0.25, keyA: 0.6, center: [LC[0], 0, LC[2]] } }) },
  { id: "tue", f0: 1078, f1: 1190, mood: "sky", day: "TUESDAY",   // Tuesday, we jumped. She screamed for 9,000 feet.
    stage: ({ f, G }) => G.fallTue(f),
    cam: (f, G) => G.aim2("mgma", "mlily", -0.15, 9.2, 40, 0.42, 5.0, { push: 0.12, drift: 0.6, keyA: 0.5 }) },
  { id: "tick2", f0: 1191, f1: 1222, mood: "ins",   // 1 left.
    stage: ({ f, G }) => G.list({ ticks: [1, G.ramp(f, 1195, 1210)], note: 1 }),
    cam: () => ({ pos: [LC[0] + 0.3, LC[1] + 2.3, pz(0.46) + 1.25], look: [LC[0] + 0.1, LC[1], pz(0.5)], fov: 36, o: { push: 0.12, drift: 0.25, keyA: 0.6, center: [LC[0], 0, LC[2]] } }) },
  { id: "wed", f0: 1223, f1: 1313, mood: "in", day: "WEDNESDAY",   // Wednesday, a 4-minute hug. Like goodbye.
    stage: ({ f, G }) => G.hug(f),
    cam: (f, G) => { const L = G.head("mlily"), M = G.head("mgma"), m = L.map((v, i) => v + (M[i] - v) * 0.41), d = 8.4, fov = 40, dx = -0.45, dz = -0.89, fh = 2 * d * Math.tan((fov * Math.PI) / 360);
      return { pos: [m[0] + dx * d, m[1] + 0.6, m[2] + dz * d], look: [m[0], m[1] - 0.08 * fh, m[2]], fov, o: { push: 0.12, drift: 0.4, keyA: -0.6, center: [m[0], 0, m[2]] } }; } },
  { id: "thu", f0: 1314, f1: 1381, mood: "ins", day: "THURSDAY",   // Thursday, I peeled off the sticky note. (music stops)
    stage: ({ f, G }) => G.list({ ticks: [1, 1], note: 1 - G.ramp(f, 1340, 1376), peel: G.ramp(f, 1340, 1376) }),
    cam: () => ({ pos: [LC[0] + 0.2, LC[1] + 2.4, pz(0.81) + 1.2], look: [LC[0] + 0.05, LC[1], pz(0.82)], fov: 38, o: { push: 0.14, drift: -0.2, keyA: 0.6, center: [LC[0], 0, LC[2]] } }) },
  { id: "item3", f0: 1382, f1: 1433, mood: "ins",   // Item 3: dance at my wedding.
    stage: ({ G }) => G.list({ ticks: [1, 1], note: 0 }),
    cam: () => ({ pos: [LC[0] + 0.1, LC[1] + 3.1, pz(0.78) + 1.5], look: [LC[0] + 0.03, LC[1], pz(0.78)], fov: 36, o: { push: 0.08, drift: 0.2, keyA: 0.6, center: [LC[0], 0, LC[2]] } }) },
  { id: "cbchess", f0: 1434, f1: 1458, mood: "day",   // The chess.
    stage: ({ f, G }) => G.chess(f, { ortiz: "lean", gma: "spare" }),
    cam: () => ({ pos: [STX + 10.0, 5.8, -0.3], look: [STX + 27, 3.3, 0], fov: 38, o: { push: 0.1, drift: 0.5, keyA: 0.6, center: [STX + 27, 0, 0] } }) },
  { id: "cbmap", f0: 1459, f1: 1483, mood: "ins",   // The long way.
    stage: ({ f, G }) => G.map(f, 1440, 1520),
    cam: () => ({ pos: [MC[0] - 0.2, MC[1] + 2.8, MC[2] + 1.95], look: [MC[0], MC[1], MC[2]], fov: 36, o: { push: 0.16, drift: 0.3, keyA: 0.6, center: [MC[0], 0, MC[2]] } }) },
  { id: "cbvoucher", f0: 1484, f1: 1517, mood: "in",   // The voucher for 2.
    stage: () => {},
    cam: () => ({ pos: [KX + 5.95, 3.45, -2.6], look: [KX + 5.85, 3.24, -5.8], fov: 30, o: { push: 0.14, drift: -0.3, keyA: 0.5, center: [KX + 6, 0, -6] } }) },
  { id: "flip", f0: 1518, f1: 1557, mood: "in",   // She wasn't scared. (Grandma in the doorway, one eyebrow up)
    stage: ({ f, G }) => G.door(f, "smirk"),
    cam: (f, G) => G.aim("mgma", Math.PI / 2 + 0.25, 7.6, 34, 0.42, 0.6, { push: 0.14, drift: -0.4, keyA: 0.7 }) },
  { id: "waiting", f0: 1558, f1: 1600, mood: "in",   // She was waiting for me.
    stage: ({ f, G }) => G.lilyK(f, -Math.PI / 2 - 0.95, "tearsmile"),
    cam: (f, G) => G.aim("mlily", -Math.PI / 2 - 1.2, 6.5, 40, 0.42, 0.5, { push: 0.06, drift: 0.3, keyA: -0.6 }) },
  { id: "echo", f0: 1601, f1: END - 1, mood: "in",   // You never die before your bucket list's done. So I'm never getting married. (hard cut)
    stage: ({ f, G }) => { G.lilyK(f, 1.9, f > 1668 ? "smirk" : "smile"); G.door(f, f > 1690 ? "laugh" : "smile"); },
    cam: (f, G) => { const L = G.head("mlily"), M = G.head("mgma"), yaw = 1.9, d = 7.0, fov = 44, fh = 2 * Math.hypot(d, 0.5) * Math.tan((fov * Math.PI) / 360), m = L.map((v, i) => v + (M[i] - v) * 0.25);
      return { pos: [L[0] + Math.sin(yaw) * d, L[1] + 0.5, L[2] + Math.cos(yaw) * d], look: [m[0], L[1] - 0.1 * fh, m[2]], fov, o: { push: 0.08, drift: 0.35, keyA: 0.6, center: [L[0], 0, L[2]] } }; } },
];

export function shot(f, A) {
  if (f >= END) return null;
  if (!G) G = build(A);
  const H = begin(f, A), S = H.S, sh = SHOTS.find((s) => f >= s.f0 && f <= s.f1);
  G.reset(f, H);
  sh.stage({ f, G, S, H });
  if (sh.day) G.day(S, f, sh.day, sh.f0);
  G.cam(f, H, S, sh);
  return S;
}

// ============================================================================================================== build (once)
function build(A) {
  const { THREE, CH, W, scene, POSES, addPose, placeChar, ss, ramp } = A;
  const V3 = THREE.Vector3;
  // ---- the soft matte looks (added to the engine's table; nothing in the engine changes)
  const LOOKS = window.CHK.LOOKS;
  LOOKS.matte = { top: "#9dbfe0", hor: "#f5e7d7", ground: "#d6c9b6", fog: [0xf2e5d6, 160, 700], env: LOOKS.day.env, hemi: [0xfff3e2, 0xc6b4a0, 0.78], sun: [0xffe7cc, 2.3], expo: 1.0, sat: 0.95, tint: [1.02, 1.0, 0.97] };
  LOOKS.mattesky = { top: "#7ea5d8", hor: "#f8e2cf", ground: "#f3ebe5", fog: [0xf4e9e1, 420, 1700], env: LOOKS.day.env, hemi: [0xffffff, 0xe6d9cf, 0.85], sun: [0xfff0dc, 2.4], expo: 1.0, sat: 0.97, tint: [1.01, 1.0, 0.99] };
  LOOKS.mattein = { top: "#cfe0ea", hor: "#f6ead8", ground: "#d8c8b4", fog: [0xf0e4d4, 300, 1200], env: LOOKS.day.env, hemi: [0xfff0dc, 0xb89c84, 0.92], sun: [0xffdcb2, 2.1], expo: 1.0, sat: 0.96, tint: [1.03, 1.0, 0.95] };
  LOOKS.mattesun = { top: "#7486c2", hor: "#ffbf8c", ground: "#c9a27e", fog: [0xffc9a2, 220, 1300], env: LOOKS.sunset.env, hemi: [0xffd9b6, 0x6a5a6a, 0.62], sun: [0xffad68, 2.7], expo: 1.02, sat: 1.03, tint: [1.04, 0.98, 0.94] };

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
  const plane = (w, h, m, p, par, ry = 0, rx = 0) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, p, par, false); o.rotation.set(rx, ry, 0); return o; };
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
  // a face painted on a 1024x512 sphere map (face centre at u 0.25 = the head's +z). spec: skin, iris, lash, brow, lip, man, mustache, old
  function paintFace(x, spec, expr, blink, gaze) {
    const fx = 256, ey = 283, s = spec;
    x.fillStyle = s.skin; x.fillRect(0, 0, 1024, 512);
    let g = x.createLinearGradient(0, 210, 0, 258); g.addColorStop(0, "rgba(140,70,52,0.35)"); g.addColorStop(1, "rgba(140,70,52,0)"); x.fillStyle = g; x.fillRect(0, 210, 1024, 48);
    g = x.createLinearGradient(0, 350, 0, 410); g.addColorStop(0, "rgba(160,90,70,0)"); g.addColorStop(1, "rgba(160,90,70,0.24)"); x.fillStyle = g; x.fillRect(0, 350, 1024, 162);
    if (!s.man) for (const sd of [-1, 1]) { g = x.createRadialGradient(fx + sd * 100, 331, 2, fx + sd * 100, 331, 39); g.addColorStop(0, "rgba(236,124,108,0.42)"); g.addColorStop(1, "rgba(236,124,108,0)"); x.fillStyle = g; x.fillRect(fx + sd * 100 - 43, 288, 86, 86); }
    if (s.old) { x.strokeStyle = "rgba(140,80,62,0.3)"; x.lineCap = "round"; x.lineWidth = 3;   // laugh lines, crow's feet, forehead
      for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(fx + sd * 30, 318); x.quadraticCurveTo(fx + sd * 46, 332, fx + sd * 40, 352); x.stroke();
        for (const a of [-0.35, 0, 0.35]) { x.beginPath(); x.moveTo(fx + sd * 112, ey + a * 20); x.lineTo(fx + sd * (128 + Math.abs(a) * 4), ey + a * 34); x.stroke(); } }
      x.lineWidth = 2.5; for (const y of [226, 240]) { x.beginPath(); x.moveTo(fx - 54, y); x.quadraticCurveTo(fx, y - 5, fx + 54, y); x.stroke(); } }
    const sad = expr === "sad" || expr === "teary" ? 1 : 0, tear = expr === "teary" || expr === "tearsmile";
    const wide = expr === "scream" || expr === "whee" ? 1 : 0, shut = expr === "happy" || expr === "laugh", smirk = expr === "smirk";
    const open = blink > 0.5 ? 0 : blink > 0.2 ? 0.45 : shut ? 0.08 : wide ? 1.0 : sad ? 0.82 : smirk ? 0.8 : 0.95;
    const eo = { iris: s.iris, irisLo: s.irisLo, ly: sad ? 0.55 : wide ? 0.15 : 0.4, lx: gaze ?? -0.1, lash: s.lash, open, tear, sad, up: shut };
    eye(x, fx - 67, ey, s.man ? 40 : 46, { ...eo, flip: true, lx: -(gaze ?? -0.1) }); eye(x, fx + 67, ey, s.man ? 40 : 46, eo);
    x.lineCap = "round"; x.strokeStyle = s.brow; x.lineWidth = s.man ? 9 : 6;   // brows: sad = inner ends up, wide = both up, smirk = one up
    for (const sd of [-1, 1]) { const lift = wide * 12 + (smirk && sd > 0 ? 14 : 0) - (smirk && sd < 0 ? 3 : 0);
      x.beginPath(); x.moveTo(fx + sd * 36, ey - 46 - sad * 9 - lift); x.quadraticCurveTo(fx + sd * 70, ey - 60 - lift * 1.2, fx + sd * 104, ey - 50 + sad * 6 - lift * 0.6); x.stroke(); }
    x.strokeStyle = "rgba(176,100,80,0.45)"; x.lineWidth = 4; x.beginPath(); x.moveTo(fx + 2, 313); x.quadraticCurveTo(fx + 6, 319, fx + 0.5, 322); x.stroke();
    if (expr === "whee" || expr === "laugh") {   // big open smile (a D), teeth + tongue
      x.fillStyle = "#6e2c2c"; x.beginPath(); x.moveTo(fx - 32, 338); x.quadraticCurveTo(fx, 330, fx + 32, 338); x.quadraticCurveTo(fx, 396, fx - 32, 338); x.fill();
      x.save(); x.clip(); x.fillStyle = "#fbf6f0"; x.fillRect(fx - 40, 326, 80, 16); x.fillStyle = "#e0797a"; x.beginPath(); x.ellipse(fx, 382, 18, 11, 0, 0, 7); x.fill(); x.restore();
    } else if (expr === "scream") {   // a round open mouth
      x.fillStyle = "#6e2c2c"; x.beginPath(); x.ellipse(fx, 360, 20, 28, 0, 0, 7); x.fill();
      x.save(); x.clip(); x.fillStyle = "#e0797a"; x.beginPath(); x.ellipse(fx, 384, 14, 9, 0, 0, 7); x.fill(); x.fillStyle = "#fbf6f0"; x.fillRect(fx - 22, 330, 44, 8); x.restore();
    } else {
      x.strokeStyle = s.lip; x.lineWidth = s.man ? 6 : 5; x.beginPath();
      if (smirk) { x.moveTo(fx - 17, 347); x.quadraticCurveTo(fx + 6, 352, fx + 22, 337); }
      else { const smile = expr === "smile" || expr === "happy" ? 12 : expr === "tearsmile" ? 7 : expr === "soft" ? 4 : sad ? -5 : 3, wd = expr === "smile" || expr === "happy" ? 19 : 15;
        x.moveTo(fx - wd, 344 - smile * 0.2); x.quadraticCurveTo(fx, 344 + smile, fx + wd, 344 - smile * 0.2); }
      x.stroke();
    }
    if (s.mustache) { x.fillStyle = s.mustache; x.beginPath(); x.ellipse(fx - 19, 331, 23, 9, -0.25, 0, 7); x.ellipse(fx + 19, 331, 23, 9, 0.25, 0, 7); x.fill(); }
    if (tear) tearDrop(x, fx + 58, ey + 46 + (expr === "tearsmile" ? 14 : 0), 9);
  }

  // ---- the rig: blocky.js joint names, soft matte shapes (proportions from LAB-TEST 1, metres x k)
  // o: { h, body, coat, buttons, skirt, belly, hunch, skin, legs, shoe, sleeve, face, hair: "bob"|"short"|"bun"|"cap", hairC, capC, glasses, pearls, bag, party }
  function person(o) {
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
    const headG = new THREE.Group(); headG.position.y = 0.225 * k; neck.add(headG);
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
      mesh(rbox(0.095 * k, 0.07 * k, 0.2 * k, 0.033 * k), shoe, [0, -0.035 * k, 0.035 * k], an);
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

  // =========================================================================================== people (all in CH: the gate checks every one)
  const GMA_F = { skin: "#f0c8ad", iris: "#5d7a8c", irisLo: "#a9c2cf", lash: "#3a2a26", brow: "#d4cbc2", lip: "#b8665a", old: 1 };
  const LILY_F = { skin: "#f2c6a8", iris: "#5b3526", irisLo: "#c99062", lash: "#2b1812", brow: "#5a3426", lip: "#c25a56" };
  const ORTIZ_F = { skin: "#d6a37e", iris: "#3e2a20", irisLo: "#9a6a48", lash: "#2b1812", brow: "#efeae4", lip: "#9a5040", man: true, mustache: "#f2eee8", old: 1 };
  const MAIL_F = { skin: "#b98366", iris: "#3a2418", irisLo: "#8a5a38", lash: "#2b1812", brow: "#ebe5dd", lip: "#8f4a3e", old: 1 };
  const gma = person({ h: 1.58, body: "#f4ece0", coat: "#a7bb9f", buttons: "#efe4d2", skirt: "#7d889c", legs: "#e3c3ab", sleeve: "#a7bb9f", skin: "#f0c8ad", shoe: "#8d6f63",
    face: GMA_F, hair: "bun", hairC: "#e9e4de", glasses: "#b79a7e", pearls: true, hunch: 0.05 }); CH.mgma = gma;
  const lily = person({ h: 1.62, body: "#ec9f92", legs: "#8ea3bd", sleeve: "#ec9f92", skin: "#f2c6a8", shoe: "#f4f0ea", face: LILY_F, hair: "bob", hairC: "#6b4632", party: true }); CH.mlily = lily;
  const ortiz = person({ h: 1.66, body: "#efe6d6", coat: "#b58e70", legs: "#8b909c", sleeve: "#efe6d6", skin: "#d6a37e", shoe: "#5d4a42", face: ORTIZ_F, hair: "short", hairC: "#f1eee9", glasses: "#7d6a5c", hunch: 0.14 }); CH.mortiz = ortiz;
  const mail = person({ h: 1.55, body: "#9db3cb", legs: "#4f5f7c", sleeve: "#9db3cb", skin: "#b98366", shoe: "#3e3a40", face: MAIL_F, hair: "cap", hairC: "#ece6de", capC: "#4f5f7c", glasses: "#6a5a50", bag: "#a2835f", hunch: 0.16 }); CH.mmail = mail;
  const G2 = { H: null };

  // =========================================================================================== textures: the list, the map, the fridge papers
  // the bucket list (768 x 1024): st = { ticks: [t1, t2] (0..1 drawn), item3 } ; ticks are a pen stroke that draws itself
  const listC = cv(768, 1024, () => {}), listT = tex(listC); let listKey = "";
  const paintList = (st) => { const key = st.ticks.map((t) => t.toFixed(2)).join(","); if (key === listKey) return; listKey = key; const g = listC.getContext("2d");
    g.fillStyle = "#fbf5e6"; g.fillRect(0, 0, 768, 1024);
    g.strokeStyle = "rgba(120,160,205,0.38)"; g.lineWidth = 3; for (let y = 262; y < 1010; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(768, y); g.stroke(); }
    g.strokeStyle = "rgba(222,112,112,0.5)"; g.beginPath(); g.moveTo(92, 0); g.lineTo(92, 1024); g.stroke();
    ink(g, `118px ${HEAD}`, "#2d3a5a", "BUCKET LIST", 404, 112, "center", 640);
    ink(g, `600 40px ${BODY}`, "#6a7590", "GRANDMA · SINCE 2017", 404, 196, "center", 640);
    ink(g, `84px ${HEAD}`, "#2d3a5a", "1. THE OCEAN", 120, 380, "left", 470);
    ink(g, `84px ${HEAD}`, "#2d3a5a", "2. SKYDIVING", 120, 560, "left", 470);
    ink(g, `84px ${HEAD}`, "#c0554a", "3. DANCE AT", 120, 740, "left", 560);
    ink(g, `84px ${HEAD}`, "#c0554a", "LILY'S WEDDING", 150, 840, "left", 590);
    g.strokeStyle = "#2f8a5a"; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 18;
    st.ticks.forEach((t, i) => { if (t <= 0) return; const y = i ? 560 : 380, P = [[612, y], [650, y + 40], [732, y - 64]], L1 = Math.hypot(38, 40), L2 = Math.hypot(82, 104), d = t * (L1 + L2);
      g.beginPath(); g.moveTo(...P[0]); if (d <= L1) g.lineTo(P[0][0] + 38 * (d / L1), P[0][1] + 40 * (d / L1)); else { g.lineTo(...P[1]); const e = (d - L1) / L2; g.lineTo(P[1][0] + 82 * e, P[1][1] - 104 * e); } g.stroke(); });
    listT.needsUpdate = true; };
  paintList({ ticks: [0, 0] });
  // the sticky note (its own texture): "TYPO" in marker
  const noteT = tex(cv(512, 256, (g) => { g.fillStyle = "#f6dc6a"; g.fillRect(0, 0, 512, 256); const gr = g.createLinearGradient(0, 0, 0, 60); gr.addColorStop(0, "rgba(160,120,20,0.25)"); gr.addColorStop(1, "rgba(160,120,20,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 60);
    g.save(); g.translate(256, 140); g.rotate(-0.06); ink(g, `110px ${HEAD}`, "#3a4a7a", "TYPO", 0, 0, "center"); g.restore(); }));
  // the map (1024 x 768): HOME at the bottom, the beach at the top, 10 MIN straight up, the long way in red
  const ROUTE = [[512, 640], [380, 610], [250, 560], [170, 470], [200, 380], [320, 330], [420, 380], [480, 470], [600, 500], [760, 470], [860, 380], [840, 290], [720, 250], [600, 230]];
  const routeC = new THREE.CatmullRomCurve3(ROUTE.map(([x, y]) => new V3(x, y, 0)), false, "centripetal");
  const mapT = tex(cv(1024, 768, (g) => {
    g.fillStyle = "#d4e4bd"; g.fillRect(0, 0, 1024, 768); const q = rng(21);
    for (let i = 0; i < 26; i++) { g.fillStyle = q() < 0.5 ? "rgba(190,214,166,0.7)" : "rgba(226,236,204,0.7)"; g.beginPath(); g.ellipse(q() * 1024, 240 + q() * 520, 40 + q() * 70, 24 + q() * 40, q() * 3, 0, 7); g.fill(); }
    g.fillStyle = "#9ccbe2"; g.fillRect(0, 0, 1024, 150); g.fillStyle = "#f2e0b6"; g.beginPath(); g.moveTo(0, 150); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, 150 + 10 * Math.sin(x / 70)); g.lineTo(1024, 205); g.lineTo(0, 205); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 4; for (let y = 40; y < 140; y += 34) { g.beginPath(); for (let x = 0; x <= 1024; x += 16) g.lineTo(x, y + 6 * Math.sin(x / 40 + y)); g.stroke(); }
    ink(g, `64px ${HEAD}`, "#2d4a6a", "THE BEACH", 512, 76, "center");
    g.fillStyle = "#a9d1e6"; g.beginPath(); g.ellipse(300, 470, 70, 46, 0.2, 0, 7); g.fill(); ink(g, `600 26px ${BODY}`, "#3a5a7a", "LAKE", 300, 470, "center");
    for (const [x, y, t] of [[150, 600, "PARK"], [860, 560, "BAKERY"], [690, 360, "ICE CREAM"]]) { g.fillStyle = "#f6efe2"; g.beginPath(); g.roundRect(x - 70, y - 22, 140, 44, 14); g.fill(); ink(g, `700 24px ${BODY}`, "#7a5a48", t, x, y, "center"); }
    for (let i = 0; i < 18; i++) { const x = 60 + q() * 900, y = 260 + q() * 470; if (Math.abs(x - 512) < 60) continue; g.fillStyle = "#8fb47a"; g.beginPath(); g.arc(x, y, 12 + q() * 6, 0, 7); g.fill(); }
    g.setLineDash([22, 18]); g.strokeStyle = "#6a7080"; g.lineWidth = 9; g.beginPath(); g.moveTo(512, 612); g.lineTo(512, 214); g.stroke(); g.setLineDash([]);
    g.fillStyle = "#f6efe2"; g.beginPath(); g.roundRect(530, 395, 150, 54, 16); g.fill(); ink(g, `40px ${HEAD}`, "#4a5060", "10 MIN", 605, 423, "center");
    g.strokeStyle = "#d4584b"; g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); routeC.getPoints(120).forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.lineTo(512, 214); g.stroke();
    ink(g, `44px ${HEAD}`, "#c0453a", "THE LONG WAY", 820, 690, "center");
    g.fillStyle = "#c9806c"; g.fillRect(482, 640, 60, 46); g.fillStyle = "#8d5a4a"; g.beginPath(); g.moveTo(472, 642); g.lineTo(512, 606); g.lineTo(552, 642); g.fill(); ink(g, `700 28px ${BODY}`, "#5a3a30", "HOME", 512, 716, "center");
  }));
  // the uncle's list (512 x 640) + his photo (asleep in a hammock) + the voucher (768 x 384) + a kid drawing + baby Lily
  const uncleT = tex(cv(512, 640, (g) => { g.fillStyle = "#fdf8ec"; g.fillRect(0, 0, 512, 640); g.strokeStyle = "rgba(120,160,205,0.35)"; g.lineWidth = 3; for (let y = 200; y < 640; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
    ink(g, `70px ${HEAD}`, "#2d3a5a", "RAY'S", 256, 74, "center"); ink(g, `52px ${HEAD}`, "#2d3a5a", "BUCKET LIST", 256, 146, "center");
    ink(g, `90px ${HEAD}`, "#2d3a5a", "1. NAP", 70, 300, "left"); g.strokeStyle = "#2f8a5a"; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(352, 290); g.lineTo(386, 326); g.lineTo(452, 236); g.stroke();
    ink(g, `600 60px ${BODY}`, "#8a94b0", "z z z", 256, 470, "center"); }));
  const photoT = tex(cv(512, 640, (g) => { const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, "#bcd9ec"); gr.addColorStop(1, "#f4e6cf"); g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
    g.fillStyle = "#f6d98a"; g.beginPath(); g.arc(400, 110, 50, 0, 7); g.fill(); g.fillStyle = "#cfe0b6"; g.fillRect(0, 470, 512, 170);
    g.fillStyle = "#9a7a5a"; g.fillRect(60, 250, 22, 260); g.fillRect(430, 250, 22, 260); g.fillStyle = "#86b07a"; for (const x of [71, 441]) for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * 1.3) * 40, 240 + Math.sin(i * 1.3) * 18, 48, 16, i * 1.3, 0, 7); g.fill(); }
    g.strokeStyle = "#d9a4a0"; g.lineWidth = 6; g.beginPath(); g.moveTo(80, 330); g.quadraticCurveTo(256, 470, 432, 330); g.stroke(); g.fillStyle = "#e7b7a8"; g.beginPath(); g.moveTo(90, 336); g.quadraticCurveTo(256, 480, 422, 336); g.quadraticCurveTo(256, 430, 90, 336); g.fill();
    g.fillStyle = "#e7b896"; g.beginPath(); g.arc(150, 360, 34, 0, 7); g.fill(); g.strokeStyle = "#5a3a2a"; g.lineWidth = 4; for (const x of [138, 162]) { g.beginPath(); g.moveTo(x - 7, 356); g.quadraticCurveTo(x, 362, x + 7, 356); g.stroke(); }
    g.beginPath(); g.arc(150, 372, 8, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = "#7a9ec0"; g.beginPath(); g.ellipse(270, 392, 110, 34, 0.12, 0, 7); g.fill();
    ink(g, `600 40px ${BODY}`, "#8a94b0", "z z", 196, 300, "left");
    g.fillStyle = "#2a2626"; g.beginPath(); g.moveTo(512, 0); g.lineTo(512, 110); g.lineTo(402, 0); g.fill(); }));
  const voucherT = tex(cv(768, 384, (g) => { g.fillStyle = "#fbefe0"; g.fillRect(0, 0, 768, 384); g.fillStyle = "#e9a99a"; g.fillRect(0, 0, 768, 64); g.fillRect(0, 330, 768, 54);
    g.fillStyle = "#fbefe0"; for (let x = 12; x < 768; x += 28) { g.beginPath(); g.arc(x, 0, 7, 0, 7); g.fill(); g.beginPath(); g.arc(x, 384, 7, 0, 7); g.fill(); }
    ink(g, `600 30px ${BODY}`, "#fbefe0", "GIFT VOUCHER", 384, 33, "center");
    ink(g, `92px ${HEAD}`, "#2d3a5a", "TANDEM SKYDIVE", 384, 138, "center", 700);
    ink(g, `104px ${HEAD}`, "#c0453a", "FOR 2", 300, 262, "center");
    g.fillStyle = "#8fc1d9"; g.beginPath(); g.arc(560, 250, 56, Math.PI, 0); g.fill(); g.strokeStyle = "#5a6a80"; g.lineWidth = 3; for (const x of [508, 560, 612]) { g.beginPath(); g.moveTo(x, 250); g.lineTo(560, 312); g.stroke(); }
    ink(g, `600 26px ${BODY}`, "#fbefe0", "ISSUED 2017  ·  MIN. AGE 16", 384, 358, "center"); }));
  const kidT = tex(cv(512, 400, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 400); g.lineWidth = 8; g.lineCap = "round"; g.strokeStyle = "#7a8ad0";
    for (const [x, h] of [[170, 1], [330, 0.8]]) { g.beginPath(); g.arc(x, 150, 34, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, 184); g.lineTo(x, 184 + 110 * h); g.moveTo(x - 50, 230); g.lineTo(x + 50, 230); g.moveTo(x, 184 + 110 * h); g.lineTo(x - 36, 340); g.moveTo(x, 184 + 110 * h); g.lineTo(x + 36, 340); g.stroke(); }
    g.fillStyle = "#e0707a"; g.beginPath(); g.moveTo(250, 120); g.bezierCurveTo(250, 90, 210, 90, 210, 120); g.bezierCurveTo(210, 150, 250, 170, 250, 180); g.bezierCurveTo(250, 170, 290, 150, 290, 120); g.bezierCurveTo(290, 90, 250, 90, 250, 120); g.fill();
    ink(g, `600 40px ${BODY}`, "#e08a40", "ME + GRANDMA", 256, 52, "center"); }));
  const babyT = tex(cv(320, 400, (g) => { g.fillStyle = "#f6efe6"; g.fillRect(0, 0, 320, 400); g.fillStyle = "#cfe2ef"; g.fillRect(20, 20, 280, 300); g.fillStyle = "#f2c6a8"; g.beginPath(); g.arc(160, 160, 70, 0, 7); g.fill();
    g.fillStyle = "#3a2a26"; g.beginPath(); g.arc(135, 150, 7, 0, 7); g.arc(185, 150, 7, 0, 7); g.fill(); g.strokeStyle = "#c25a56"; g.lineWidth = 5; g.beginPath(); g.arc(160, 180, 18, 0.3, Math.PI - 0.3); g.stroke();
    g.fillStyle = "#ec9f92"; g.beginPath(); g.ellipse(160, 290, 90, 40, 0, Math.PI, 0); g.fill(); ink(g, `600 28px ${BODY}`, "#7a6a5a", "LILY", 160, 360, "center"); }));

  // =========================================================================================== the sky (falls at x SKX and SKX2), soft toy clouds
  const CLOUD = mat("#fbf7f3", 1, { envMapIntensity: 0.2 });
  const cloudSea = (cx, n, seed) => { const q = rng(seed), g = new THREE.SphereGeometry(1, 20, 12), im = new THREE.InstancedMesh(g, CLOUD, n * 6), m = new THREE.Matrix4(), s = new V3(), p = new V3(), qu = new THREE.Quaternion();
    let i = 0; for (let c = 0; c < n; c++) { const x = cx + (q() - 0.5) * 1500, z = (q() - 0.5) * 1500 - 250, y = 1470 + q() * 60;
      for (let j = 0; j < 6; j++) { const r = 34 + q() * 46; p.set(x + (q() - 0.5) * 90, y + q() * 14, z + (q() - 0.5) * 90); s.set(r, r * 0.42, r); m.compose(p, qu, s); im.setMatrixAt(i++, m); } }
    im.receiveShadow = true; im.userData.nd = "world"; scene.add(im); };
  cloudSea(SKX, 70, 3); cloudSea(SKX2, 70, 4);
  const puffs = (cx, seed) => { const q = rng(seed);   // clouds the fall passes (parallax), never near the lens: |x| >= 22 or z <= -28
    for (let i = 0; i < 26; i++) { const g = new THREE.Group(), y = 1640 + i * 14 + q() * 8, side = q() < 0.5 ? -1 : 1; g.position.set(cx + side * (24 + q() * 40), y, -30 - q() * 60); scene.add(g);
      for (let j = 0; j < 5; j++) { const r = 4 + q() * 5; const o = mesh(new THREE.SphereGeometry(r, 20, 14), CLOUD, [(q() - 0.5) * 12, (q() - 0.5) * 3, (q() - 0.5) * 8], g, false); o.scale.y = 0.62; } } };
  puffs(SKX, 7); puffs(SKX2, 8);

  // =========================================================================================== the street (x = STX): road, sidewalks, lawns, pastel houses, Mr. Ortiz's porch
  const street = new THREE.Group(); street.position.set(STX, 0, 0); scene.add(street);
  const lawnT = tex(cv(256, 256, (x) => { x.fillStyle = "#bcd5a2"; x.fillRect(0, 0, 256, 256); const q = rng(9); for (let i = 0; i < 300; i++) { x.fillStyle = q() < 0.5 ? "rgba(150,190,120,0.35)" : "rgba(220,236,200,0.35)"; x.fillRect(q() * 256, q() * 256, 3, 7); } }), true, [60, 60]);
  const lawn = mesh(new THREE.BoxGeometry(260, 1, 260), mat("#ffffff", 1, { map: lawnT }), [0, -0.5, -20], street, false); lawn.userData.ground = true;
  const road = mesh(new THREE.BoxGeometry(20, 0.04, 260), mat("#b4aeb5", 0.95), [0, 0.02, -20], street, false); road.userData.ground = true;
  for (let z = 100; z > -140; z -= 12) mesh(new THREE.BoxGeometry(0.5, 0.02, 5), mat("#f4eee2", 0.8), [0, 0.05, z], street, false);
  for (const sd of [-1, 1]) { const sw = mesh(new THREE.BoxGeometry(6, 0.3, 260), mat("#ece4d7", 0.95), [sd * 13, 0.15, -20], street, false); sw.userData.ground = true;
    mesh(new THREE.BoxGeometry(0.4, 0.34, 260), mat("#ddd3c4", 0.9), [sd * 10.2, 0.17, -20], street, false); }
  const roofG = (w, rh, d) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, rh); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const WIN = mat("#cfe3ee", 0.3, { envMapIntensity: 0.9 }), FRAME = mat("#fbf6ee", 0.7);
  const house = (sd, z0, z1, h, col, roof) => { const d = z0 - z1, cz = (z0 + z1) / 2, fx = sd < 0 ? -30 : 33.5, cx = fx + sd * 9;
    const b = mesh(new THREE.BoxGeometry(18, h, d), mat(col, 0.92), [cx, h / 2, cz], street); b.userData.kind = "building";
    const r = mesh(roofG(d + 1.6, 6.5, 19.5), mat(roof, 0.85), [cx, h, cz], street); r.rotation.y = Math.PI / 2;
    for (let i = 0; i < Math.floor(d / 6); i++) { const z = z1 + 3 + i * 6; if (Math.abs(z - cz) < 2.2) continue;
      for (const y of [3.4, 8.6]) { if (y > h - 2) continue; mesh(new THREE.BoxGeometry(0.3, 2.6, 2.4), FRAME, [fx + sd * -0.12, y, z], street); mesh(new THREE.BoxGeometry(0.32, 2.1, 1.9), WIN, [fx + sd * -0.14, y, z], street); } }
    mesh(new THREE.BoxGeometry(0.3, 6.4, 3.0), FRAME, [fx - sd * 0.1, 3.2, cz], street); mesh(new THREE.BoxGeometry(0.34, 5.8, 2.4), mat(roof, 0.8), [fx - sd * 0.14, 2.9, cz], street);
    return { fx, cz }; };
  house(-1, -20, -41, 13, "#efc9c2", "#c98a86"); house(-1, -43, -64, 12, "#f1e2b1", "#c9a46a"); house(-1, 2, -18, 12, "#bfd2e4", "#7d97b4"); house(-1, 26, 4, 13, "#d7cbe6", "#9a86b8");
  house(1, -16, -38, 12, "#f2d2bc", "#c08a6a"); house(1, 40, 17, 13, "#d4cbe8", "#9686b4"); house(1, -40, -62, 12, "#c6dccb", "#7fa58a");
  // Mr. Ortiz's house + porch (right): deck x 21..33.5, z -9..9, top DY
  mesh(new THREE.BoxGeometry(18, 12, 26), mat("#c4ddd0", 0.92), [42.5, 6, 0], street).userData.kind = "building";
  const or = mesh(roofG(27.6, 6.5, 19.5), mat("#6f9c8a", 0.85), [42.5, 12, 0], street); or.rotation.y = Math.PI / 2;
  for (const z of [-8, 8]) { mesh(new THREE.BoxGeometry(0.3, 3.0, 3.0), FRAME, [33.4, 5.2, z], street); mesh(new THREE.BoxGeometry(0.32, 2.5, 2.5), WIN, [33.38, 5.2, z], street); }
  mesh(new THREE.BoxGeometry(0.3, 6.6, 3.2), FRAME, [33.42, 3.3 + DY, 3.6], street); mesh(new THREE.BoxGeometry(0.34, 6.0, 2.6), mat("#e6a98f", 0.8), [33.38, 3.0 + DY, 3.6], street);
  const deck = mesh(new THREE.BoxGeometry(12.5, DY, 18), mat("#d9bf9c", 0.85, { map: tex(cv(256, 256, (x) => { x.fillStyle = "#d9bf9c"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "rgba(140,100,70,0.35)"; x.lineWidth = 3; for (let i = 0; i < 256; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); } }), true, [3, 4]) }), [27.25, DY / 2, 0], street, false); deck.userData.ground = true;
  for (const [x, h] of [[20.4, DY * 0.5], [19.4, DY * 0.25]]) { const st = mesh(new THREE.BoxGeometry(1.0, h * 2, 5), mat("#d2b591", 0.85), [x, h, 0], street, false); st.userData.ground = true; }
  mesh(new THREE.BoxGeometry(13, 0.35, 19), mat("#f3ece0", 0.85), [27.3, 10.0, 0], street);   // porch roof
  for (const z of [-8.6, 8.6]) mesh(new THREE.CylinderGeometry(0.22, 0.25, 9.6 - DY, 14), mat("#fbf6ee", 0.8), [21.6, DY + (9.6 - DY) / 2, z], street);
  const pot = (x, z, c) => { mesh(lathe([[0, 0], [0.5, 0], [0.62, 1.0], [0, 1.0]], 24), mat("#c98f75", 0.85), [x, DY, z], street); for (const [a, b, r] of [[0, 1.4, 0.55], [-0.3, 1.2, 0.4], [0.3, 1.25, 0.42]]) mesh(new THREE.SphereGeometry(r, 16, 12), mat(c, 0.95), [x + a, DY + b, z + a * 0.5], street); };
  pot(31.8, -7.6, "#8fb47a"); pot(31.8, 7.4, "#a9c48f"); pot(22.6, 7.2, "#9cbf86");
  mesh(rbox(2.4, 0.04, 1.4, 0.02), mat("#b77a6a", 0.95), [32.2, DY + 0.02, 3.6], street, false);   // welcome mat
  // chess table (pedestal) + board + pieces; chairs are built under the sitters (measured on the rig below)
  const TCX = STX + 27, TCZ = 0, TTOP = DY + 2.0;
  const WOOD = mat("#b98e69", 0.7), WOOD2 = mat("#a47a58", 0.75);
  mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.06, 32), WOOD2, [27, DY + 0.03, 0], street);
  mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.9, 18), WOOD2, [27, DY + 0.98, 0], street);
  mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.1, 40), WOOD, [27, TTOP - 0.05, 0], street);
  const boardT = tex(cv(512, 512, (x) => { x.fillStyle = "#7a5a44"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#8a6650" : "#f1e2c6"; x.fillRect(16 + i * 60, 16 + j * 60, 60, 60); } }));
  mesh(new THREE.BoxGeometry(1.4, 0.05, 1.4), [WOOD2, WOOD2, mat("#ffffff", 0.6, { map: boardT }), WOOD2, WOOD2, WOOD2], [27, TTOP + 0.025, 0], street);
  const PW = mat("#f6efe2", 0.45), PB = mat("#5a3e30", 0.45), sq = (i) => -0.6375 + 0.075 + i * 0.16875;
  const piece = (kind, m, i, j) => { const pts = kind === "p" ? [[0, 0], [0.055, 0], [0.05, 0.03], [0.028, 0.06], [0.022, 0.11], [0.04, 0.13], [0, 0.17]] : kind === "k" ? [[0, 0], [0.06, 0], [0.055, 0.03], [0.03, 0.08], [0.026, 0.2], [0.045, 0.22], [0.02, 0.27], [0, 0.29]] : [[0, 0], [0.058, 0], [0.052, 0.03], [0.03, 0.07], [0.026, 0.16], [0.05, 0.2], [0, 0.24]];
    mesh(lathe(pts, 18), m, [27 + sq(i) * 1.0, TTOP + 0.05, sq(j)], street); };
  for (const [k, i, j] of [["p", 1, 1], ["p", 2, 2], ["p", 5, 1], ["p", 6, 2], ["k", 4, 0], ["q", 3, 3], ["q", 0, 0]]) piece(k, PW, i, j);
  for (const [k, i, j] of [["p", 1, 6], ["p", 3, 5], ["p", 6, 5], ["p", 7, 6], ["k", 4, 7], ["q", 2, 4], ["q", 7, 7]]) piece(k, PB, i, j);
  // lawn trees, fences, mailbox
  const tree = (x, z, s = 1) => { mesh(new THREE.CylinderGeometry(0.3 * s, 0.42 * s, 6 * s, 14), mat("#a07e62", 0.9), [x, 3 * s, z], street);
    for (const [a, b, c, r] of [[0, 8.0, 0, 3.0], [-1.7, 7.0, 0.5, 2.2], [1.8, 7.2, -0.3, 2.3], [0.2, 9.6, 0.3, 2.0]]) mesh(new THREE.SphereGeometry(r * s, 22, 16), mat("#a9c78f", 0.95), [x + a * s, b * s, z + c * s], street); };
  tree(-23, -50); tree(-23, -10); tree(-24, 14); tree(18.5, -26); tree(18.6, 24); tree(-22.5, 40, 1.1);
  const fence = (x, z0, z1) => { const PK = mat("#fbf8f2", 0.8); for (let z = z1; z <= z0; z += 0.9) mesh(new THREE.BoxGeometry(0.16, 2.6, 0.5), PK, [x, 1.3, z], street);
    for (const y of [0.9, 2.0]) mesh(new THREE.BoxGeometry(0.12, 0.22, z0 - z1), PK, [x - Math.sign(x) * 0.18, y, (z0 + z1) / 2], street); };
  fence(-17.5, -32, -60); fence(-17.5, -4, -28); fence(-17.5, 30, 0);
  mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.8, 10), mat("#8a7a6a", 0.8), [-10.9, 1.7, -49], street); mesh(rbox(0.9, 0.8, 1.5, 0.2), mat("#7d97b4", 0.7), [-10.9, 3.4, -49], street);

  // =========================================================================================== Grandma's kitchen (x = KX): a closed room + the hall behind its door
  const kit = new THREE.Group(); kit.position.set(KX, 0, 0); scene.add(kit);
  const WALL = mat("#eedfca", 0.95), WAIN = mat("#b3c4ad", 0.9), TRIM = mat("#fbf5ea", 0.75);
  const wall = (w, h, d, p) => { const o = mesh(new THREE.BoxGeometry(w, h, d), WALL, p, kit); o.castShadow = false; return o; };
  const floorT = tex(cv(512, 512, (x) => { x.fillStyle = "#c19c76"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "rgba(110,70,40,0.07)" : "rgba(255,240,220,0.06)"; x.fillRect(i * 64, 0, 64, 512); x.fillStyle = "rgba(90,60,40,0.18)"; x.fillRect(i * 64, 0, 2, 512); } }), true, [4, 4]);
  const kf = mesh(new THREE.BoxGeometry(40, 1, 30), mat("#ffffff", 0.75, { map: floorT }), [-4, -0.5, 0], kit, false); kf.userData.ground = true;
  wall(21, 9.4, 0.4, [0, 4.7, -8.2]).userData.kind = "building";   // back wall (window cut below)
  wall(21, 9.4, 0.4, [0, 4.7, 8.2]); wall(0.4, 9.4, 17, [10.2, 4.7, 0]);
  wall(0.4, 9.4, 10.9, [-10.2, 4.7, -2.95]); wall(0.4, 9.4, 2.4, [-10.2, 4.7, 7.2]); wall(0.4, 2.6, 3.5, [-10.2, 8.1, 4.25]);   // left wall, door z 2.5..6.0, h 6.8
  const ceil = mesh(new THREE.BoxGeometry(21, 0.4, 17), mat("#f7efe2", 1), [0, 9.2, 0], kit); ceil.castShadow = false;
  for (const [w, d, p] of [[20, 0.12, [0, 1.6, -7.94]], [20, 0.12, [0, 1.6, 7.94]], [0.12, 16, [9.94, 1.6, 0]], [0.12, 10.5, [-9.94, 1.6, -2.75]]]) { const o = mesh(new THREE.BoxGeometry(w, 3.2, d), WAIN, p, kit); o.castShadow = false; }
  // window over the sink (an opening onto a painted garden) = a bright plane behind the back wall
  const winView = tex(cv(512, 384, (g) => { const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, "#bcd8ee"); gr.addColorStop(1, "#f4ead8"); g.fillStyle = gr; g.fillRect(0, 0, 512, 384); g.fillStyle = "#b9d39c"; g.fillRect(0, 250, 512, 134);
    g.fillStyle = "#9fc086"; for (const [x, r] of [[90, 70], [210, 56], [400, 80]]) { g.beginPath(); g.arc(x, 250, r, Math.PI, 0); g.fill(); } g.fillStyle = "#f0c4c8"; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(30 + i * 27, 300 + (i % 3) * 14, 8, 0, 7); g.fill(); } }));
  plane(5.0, 3.8, new THREE.MeshBasicMaterial({ map: winView, toneMapped: true }), [-3, 5.5, -8.0], kit);
  for (const [w, h, p] of [[5.6, 0.3, [-3, 7.55, -7.95]], [5.6, 0.3, [-3, 3.45, -7.95]], [0.3, 4.4, [-5.65, 5.5, -7.95]], [0.3, 4.4, [-0.35, 5.5, -7.95]], [0.2, 3.8, [-3, 5.5, -7.97]]]) mesh(new THREE.BoxGeometry(w, h, 0.25), TRIM, p, kit);
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) mesh(new THREE.CylinderGeometry(0.12, 0.17, 4.2, 14), mat("#f2d6cc", 1), [-3 + sd * (2.85 + k * 0.2), 5.4, -7.7 + (k % 2) * 0.1], kit);
  // counter + cabinets + sink, fridge (mint), shelves
  const CAB = mat("#f3e7d4", 0.8), TOP = mat("#d9c4a8", 0.6);
  mesh(rbox(13.4, 2.6, 2.0, 0.08), CAB, [-2.8, 1.3, -7.0], kit); mesh(rbox(13.6, 0.22, 2.2, 0.06), TOP, [-2.8, 2.71, -6.95], kit);
  for (let i = 0; i < 6; i++) { mesh(new THREE.BoxGeometry(2.0, 2.1, 0.06), mat("#f6ecdc", 0.75), [-8.4 + i * 2.2, 1.3, -5.98], kit); mesh(new THREE.SphereGeometry(0.07, 10, 8), mat("#c9a27e", 0.4), [-7.7 + i * 2.2, 2.0, -5.92], kit); }
  mesh(rbox(2.6, 0.3, 1.4, 0.1), mat("#cfd6da", 0.3, { envMapIntensity: 0.9 }), [-3, 2.72, -6.9], kit);
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 10), mat("#cfd2d4", 0.3), [-3, 3.3, -7.5], kit);
  for (const x0 of [-9.4, 1.5]) mesh(rbox(3.6, 2.6, 1.1, 0.08), CAB, [x0 + 0.9, 7.2, -7.45], kit);
  const FR = mat("#bfdccf", 0.55, { envMapIntensity: 0.5 });
  mesh(rbox(2.6, 5.8, 2.2, 0.25), FR, [5.5, 2.9, -6.9], kit);
  mesh(new THREE.BoxGeometry(2.52, 0.05, 0.02), mat("#a9c6b9", 0.6), [5.5, 3.95, -5.795], kit);
  for (const y of [2.6, 4.8]) mesh(rbox(0.12, 1.2, 0.16, 0.05), mat("#eef2f0", 0.3), [4.45, y, -5.72], kit);
  // the fridge door: uncle's list, voucher (+ magnet), kid drawing, baby photo, dots
  const paper = (t, w, h, x, y, rz = 0) => { const o = plane(w, h, mat("#ffffff", 0.85, { map: t }), [x, y, -5.788], kit); o.rotation.z = rz; return o; };
  paper(uncleT, 0.9, 1.125, 5.0, 4.42, 0.03); paper(voucherT, 1.2, 0.6, 5.95, 3.28, -0.04); paper(kidT, 0.82, 0.64, 6.05, 4.82, 0.05); paper(babyT, 0.48, 0.6, 4.85, 3.12, -0.06);
  for (const [x, y, c] of [[5.36, 4.93, "#e07a6a"], [5.42, 3.54, "#d4584b"], [6.05, 5.12, "#8fc1d9"], [4.85, 3.42, "#f2c56a"], [6.4, 2.2, "#b39ad0"], [4.7, 2.0, "#8fb47a"]]) { const d = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 16), mat(c, 0.5), [x, y, -5.76], kit, false); d.rotation.x = Math.PI / 2; }
  // the uncle's photo on the counter (+ a black ribbon, a little vase)
  const PF = new THREE.Group(); PF.position.set(2.6, 2.82, -7.1); PF.rotation.x = -0.16; kit.add(PF);
  mesh(rbox(1.0, 1.24, 0.08, 0.03), mat("#d9c4a2", 0.5), [0, 0.62, 0], PF); plane(0.82, 1.02, mat("#ffffff", 0.7, { map: photoT }), [0, 0.63, 0.045], PF);
  mesh(new THREE.BoxGeometry(0.06, 0.8, 0.06), mat("#c9b08e", 0.6), [0, 0.38, -0.3], PF).rotation.x = 0.5;
  mesh(lathe([[0, 0], [0.12, 0], [0.16, 0.2], [0.07, 0.42], [0.09, 0.5], [0, 0.5]], 20), mat("#9cc0d4", 0.3), [3.6, 2.82, -7.0], kit);
  mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), mat("#7aa06a", 0.8), [3.6, 3.5, -7.0], kit); mesh(new THREE.SphereGeometry(0.11, 12, 10), mat("#f2b6c0", 0.8), [3.6, 3.78, -7.0], kit);
  // round table (tablecloth), the list + the map on it, a teapot, a cup; two chairs; rug; pendant lamp
  mesh(new THREE.CylinderGeometry(0.6, 0.7, 0.08, 28), WOOD2, [-2, 0.04, 1.5], kit); mesh(new THREE.CylinderGeometry(0.18, 0.22, TT - 0.1, 16), WOOD2, [-2, TT / 2, 1.5], kit);
  const clothT = tex(cv(512, 512, (x) => { x.fillStyle = "#f6efe4"; x.fillRect(0, 0, 512, 512); x.strokeStyle = "rgba(200,140,140,0.25)"; x.lineWidth = 10; for (let i = 0; i < 512; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.moveTo(0, i); x.lineTo(512, i); x.stroke(); } }), true, [2, 2]);
  mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.08, 48), mat("#ffffff", 0.9, { map: clothT }), [-2, TT - 0.04, 1.5], kit);
  const LIST = plane(LW, LH, mat("#ffffff", 0.85, { map: listT }), [LC[0] - KX, LC[1], LC[2]], kit, 0, -Math.PI / 2); LIST.userData.name = "bucketlist";
  const MAP = plane(1.5, 1.125, mat("#ffffff", 0.85, { map: mapT }), [MC[0] - KX, MC[1], MC[2]], kit, 0, -Math.PI / 2); MAP.rotation.z = 0.06;
  { const tp = new THREE.Group(); tp.position.set(-6.2, 2.82, -6.8);   // on the counter (on the table it blurred into the echo + map shots)
    kit.add(tp); mesh(lathe([[0, 0], [0.32, 0], [0.42, 0.25], [0.36, 0.5], [0.12, 0.6], [0, 0.62]], 28), mat("#f2c6b8", 0.5), [0, 0, 0], tp);
    mesh(caps(0.05, 0.35), mat("#f2c6b8", 0.5), [0.45, 0.32, 0], tp).rotation.z = -0.9; mesh(new THREE.SphereGeometry(0.07, 10, 8), mat("#e8b0a0", 0.5), [0, 0.66, 0], tp);
    mesh(lathe([[0, 0], [0.16, 0], [0.2, 0.22], [0, 0.22]], 20), mat("#fbf6ee", 0.4), [0.9, 0, 0.5], tp); }
  const chairK = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; kit.add(g); mesh(rbox(1.4, 0.14, 1.3, 0.05), WOOD, [0, 1.4, 0], g);
    for (const [a, b] of [[-0.6, -0.55], [0.6, -0.55], [-0.6, 0.55], [0.6, 0.55]]) mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.35, 10), WOOD2, [a, 0.68, b], g);
    for (const a of [-0.6, 0.6]) mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 10), WOOD2, [a, 2.4, -0.6], g); mesh(rbox(1.3, 0.5, 0.1, 0.04), WOOD, [0, 3.1, -0.6], g); };
  chairK(-2, -1.9, 0); chairK(1.1, 1.0, -Math.PI / 2 - 0.3);
  mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.03, 48), mat("#d9b9b0", 1), [-2, 0.015, 1.5], kit, false).userData.ground = true;
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 6), mat("#8a7a6a", 0.6), [-2, 8.3, 1.5], kit); mesh(lathe([[0.05, 0.6], [0.9, 0], [0.92, -0.04], [0, 0.66]], 28), mat("#f3ddc2", 0.8, { side: THREE.DoubleSide }), [-2, 7.0, 1.5], kit);
  mesh(new THREE.SphereGeometry(0.22, 14, 10), new THREE.MeshBasicMaterial({ color: "#fff2d0" }), [-2, 7.05, 1.5], kit, false);
  // right wall: clock + plant; front wall: a picture
  { const ck = mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 32), mat("#fbf6ee", 0.6), [9.94, 6.6, -2.5], kit); ck.rotation.z = Math.PI / 2;
    for (const [l, a] of [[0.45, 0.4], [0.6, 2.2]]) { const h = mesh(new THREE.BoxGeometry(0.04, l, 0.05), mat("#3a3634", 0.5), [9.86, 6.6 + Math.cos(a) * l / 2, -2.5 + Math.sin(a) * l / 2], kit); h.rotation.x = -a; } }
  pot2(); function pot2() { mesh(lathe([[0, 0], [0.55, 0], [0.7, 1.4], [0, 1.4]], 24), mat("#c98f75", 0.85), [8.6, 0, 6.4], kit); for (const [a, b, r] of [[0, 2.2, 0.8], [-0.4, 1.9, 0.6], [0.4, 2.0, 0.6], [0, 2.8, 0.5]]) mesh(new THREE.SphereGeometry(r, 16, 12), mat("#8fb47a", 0.95), [8.6 + a, b, 6.4 + a * 0.3], kit); }
  plane(2.4, 1.8, mat("#ffffff", 0.7, { map: babyT }), [3.5, 5.6, 7.99], kit, Math.PI);
  // the hall behind the door (x -18..-10, z 1.4..7.1): runner, lamp, a family photo
  const hf2 = mesh(new THREE.BoxGeometry(9, 0.04, 5.6), mat("#c6a07a", 0.8), [-14.6, 0.02, 4.25], kit, false); hf2.userData.ground = true;
  mesh(new THREE.BoxGeometry(6.5, 0.03, 1.8), mat("#b87e78", 1), [-14.6, 0.045, 4.25], kit, false).userData.ground = true;
  wall(9, 9.4, 0.4, [-14.6, 4.7, 1.2]); wall(9, 9.4, 0.4, [-14.6, 4.7, 7.3]); wall(0.4, 9.4, 6.4, [-19.2, 4.7, 4.25]);
  mesh(new THREE.BoxGeometry(9, 0.4, 6.4), mat("#f7efe2", 1), [-14.6, 9.2, 4.25], kit).castShadow = false;
  mesh(new THREE.BoxGeometry(9, 3.2, 0.12), WAIN, [-14.6, 1.6, 1.46], kit).castShadow = false; mesh(new THREE.BoxGeometry(9, 3.2, 0.12), WAIN, [-14.6, 1.6, 7.04], kit).castShadow = false;
  plane(1.6, 2.0, mat("#ffffff", 0.7, { map: kidT }), [-18.95, 5.4, 4.25], kit, Math.PI / 2);
  mesh(new THREE.SphereGeometry(0.4, 16, 12), new THREE.MeshBasicMaterial({ color: "#ffe9c4" }), [-15.5, 7.4, 6.85], kit, false);
  const hallLamp = new THREE.PointLight(0xffd8a8, 30, 16, 1.6); hallLamp.position.set(KX - 15.5, 7.0, 6.3); scene.add(hallLamp);
  for (const [w, h, p] of [[0.6, 6.9, [-10.2, 3.45, 2.4]], [0.6, 6.9, [-10.2, 3.45, 6.1]], [0.6, 0.35, [-10.2, 6.95, 4.25]]]) mesh(new THREE.BoxGeometry(w, h, w === 0.6 && h === 0.35 ? 4.3 : 0.3), TRIM, p, kit);

  // =========================================================================================== the beach (x = BX): sand, the ocean at z < -20, dunes, huts, an umbrella
  const beach = new THREE.Group(); beach.position.set(BX, 0, 0); scene.add(beach);
  const sandT = tex(cv(256, 256, (x) => { x.fillStyle = "#f0dcb8"; x.fillRect(0, 0, 256, 256); const q = rng(31); for (let i = 0; i < 500; i++) { x.fillStyle = q() < 0.5 ? "rgba(200,170,130,0.25)" : "rgba(255,245,225,0.4)"; x.fillRect(q() * 256, q() * 256, 2, 2); } }), true, [80, 80]);
  const sand = mesh(new THREE.BoxGeometry(600, 1, 420), mat("#ffffff", 1, { map: sandT }), [0, -0.5, 189], beach, false); sand.userData.ground = true;
  const waveC = cv(512, 512, () => {}), waveT = tex(waveC, true, [40, 40]);
  { const g = waveC.getContext("2d"); g.fillStyle = "#7cbfc8"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(240,252,255,0.35)"; g.lineWidth = 5; for (let y = 20; y < 512; y += 46) { g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + 8 * Math.sin((x / 512) * Math.PI * 4 + y)); g.stroke(); } waveT.needsUpdate = true; }
  const sea = mesh(new THREE.PlaneGeometry(3000, 3000), mat("#ffffff", 0.22, { map: waveT, envMapIntensity: 1.0 }), [0, 0.06, -1520], beach, false); sea.rotation.x = -Math.PI / 2; sea.userData.ground = true;
  const foamT = tex(cv(512, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.95)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 64); }), true, [30, 1]);
  const foam = plane(600, 1.4, new THREE.MeshStandardMaterial({ map: foamT, transparent: true, depthWrite: false, roughness: 0.6 }), [0, 0.09, -20.6], beach, 0, -Math.PI / 2);
  for (const [x, z, sx, sy, sz] of [[-60, 70, 60, 14, 30], [10, 90, 70, 18, 34], [80, 66, 50, 12, 28], [-130, 110, 80, 20, 40], [150, 120, 90, 22, 40]]) mesh(new THREE.SphereGeometry(1, 28, 16), mat("#e9d3ab", 1), [x, -2, z], beach).scale.set(sx, sy, sz);
  for (let i = 0; i < 40; i++) { const q = rng(50 + i), x = -90 + q() * 180, z = 46 + q() * 30; for (let j = 0; j < 4; j++) { const b = mesh(new THREE.ConeGeometry(0.12, 2.2, 5), mat("#b9c48a", 0.9), [x + (q() - 0.5), 1.0, z + (q() - 0.5)], beach); b.rotation.set((q() - 0.5) * 0.5, 0, (q() - 0.5) * 0.5); } }
  const hut = (x, z, c) => { mesh(new THREE.BoxGeometry(5, 6, 5), mat(c, 0.9), [x, 3, z], beach); const r = mesh(roofG(6.2, 2.4, 6.2), mat("#fbf6ee", 0.85), [x, 6, z], beach); r.rotation.y = Math.PI / 2;
    for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(0.9, 5.8, 0.08), mat("#ffffff", 0.9), [x - 1.8 + i * 1.2, 2.9, z - 2.52], beach); };
  hut(-16, 30, "#f2c1c0"); hut(-6, 32, "#bfdbe6"); hut(4, 31, "#f4e2a6"); hut(14, 33, "#c9e0c4");
  { const u = new THREE.Group(); u.position.set(-9, 0, -4); beach.add(u); mesh(new THREE.CylinderGeometry(0.08, 0.08, 7.2, 10), mat("#fbf6ee", 0.6), [0, 3.6, 0], u);
    const ut = tex(cv(512, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fbf6ee" : "#f09a8a"; g.fillRect(i * 64, 0, 64, 64); } }));
    mesh(new THREE.ConeGeometry(3.6, 1.3, 16, 1, true), mat("#ffffff", 0.8, { map: ut, side: THREE.DoubleSide }), [0, 7.0, 0], u);
    mesh(rbox(2.2, 0.04, 4.0, 0.02), mat("#9cc8d8", 1), [2.6, 0.02, 0.6], u, false); }
  for (const [x, z, r] of [[8, -14, 1.2], [9.5, -15.5, 0.7]]) mesh(new THREE.SphereGeometry(r, 16, 12), mat("#b8a898", 0.9), [x, r * 0.35, z], beach).scale.y = 0.6;
  // sandcastle
  { const sc = new THREE.Group(); sc.position.set(-4.5, 0, -15.5); beach.add(sc); const SC = mat("#e7cf9f", 1);
    mesh(new THREE.BoxGeometry(1.6, 0.6, 1.6), SC, [0, 0.3, 0], sc); for (const [a, b] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) mesh(new THREE.CylinderGeometry(0.28, 0.32, 1.0, 12), SC, [a, 0.5, b], sc);
    mesh(new THREE.ConeGeometry(0.4, 0.7, 12), SC, [0, 0.95, 0], sc); }

  // =========================================================================================== actors: the held list, the table note, the toy car, the puppies
  const G3 = (name) => { const g = new THREE.Group(); g.userData.name = name; g.visible = false; scene.add(g); return g; };
  // the held list (Grandma's hands in the sky): every part is the grip
  const HL = G3("heldlist"); { const pm = mat("#ffffff", 0.85, { map: listT, side: THREE.DoubleSide }); const p = mesh(new THREE.BoxGeometry(1.05, 1.4, 0.01), [mat("#fbf5e6"), mat("#fbf5e6"), mat("#fbf5e6"), mat("#fbf5e6"), pm, mat("#f2ead8")], [0, 0, 0], HL); p.userData.grip = true;
    const n = mesh(new THREE.BoxGeometry(0.86, 0.33, 0.004), [mat("#f0d260"), mat("#f0d260"), mat("#f0d260"), mat("#f0d260"), mat("#ffffff", 0.9, { map: noteT }), mat("#f0d260")], [0, (0.5 - 0.77) * 1.4, 0.008], HL); n.userData.grip = true; }
  // the sticky note on the table list: hinge on its top edge (it peels toward the camera, up and away)
  const NOTE = G3("stickynote"); const NW = 0.98 * LW / 1.0 * 0.84, NH = 0.34 * LH * 0.62;
  { const n = mesh(new THREE.BoxGeometry(NW, 0.006, NH), [mat("#f0d260"), mat("#f0d260"), mat("#ffffff", 0.9, { map: noteT }), mat("#e8c850"), mat("#f0d260"), mat("#f0d260")], [0, 0.003, NH / 2], NOTE); n.rotation.y = 0; }
  // the toy car (on the map): origin = bottom centre, facing +x (local)
  const CAR = G3("toycar"); { const cm = mat("#e9a99a", 0.5), wm = mat("#3a3634", 0.6);
    mesh(rbox(0.2, 0.05, 0.11, 0.02), cm, [0, 0.042, 0], CAR); mesh(rbox(0.1, 0.045, 0.09, 0.02), mat("#f6efe2", 0.4), [-0.012, 0.086, 0], CAR);
    for (const [x, z] of [[-0.065, -0.05], [0.065, -0.05], [-0.065, 0.05], [0.065, 0.05]]) { const w = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.018, 14), wm, [x, 0.022, z], CAR); w.rotation.x = Math.PI / 2; } }
  // puppies (~0.35 m): body, head, snout, ears, tail, 4 legs
  const puppy = (c1, c2, s = 1) => { const g = G3("puppy"), body = mat(c1, 0.92), acc = mat(c2, 0.92), dark = mat("#2a201c", 0.4), legs = [];
    mesh(caps(0.2 * s, 0.38 * s), body, [0, 0.52 * s, 0], g).rotation.x = Math.PI / 2;
    const hd = new THREE.Group(); hd.position.set(0, 0.84 * s, 0.38 * s); g.add(hd);
    mesh(new THREE.SphereGeometry(0.24 * s, 20, 14), body, [0, 0, 0], hd);
    mesh(new THREE.SphereGeometry(0.11 * s, 14, 10), acc, [0, -0.06 * s, 0.2 * s], hd).scale.set(1.1, 0.85, 1);
    mesh(new THREE.SphereGeometry(0.045 * s, 10, 8), dark, [0, -0.02 * s, 0.31 * s], hd);
    for (const sd of [-1, 1]) { mesh(new THREE.SphereGeometry(0.036 * s, 10, 8), dark, [sd * 0.095 * s, 0.06 * s, 0.205 * s], hd);
      const ear = mesh(new THREE.SphereGeometry(0.1 * s, 12, 10), acc, [sd * 0.2 * s, 0.0, -0.02 * s], hd); ear.scale.set(0.45, 1.25, 0.8); ear.rotation.z = sd * 0.35; }
    const tail = new THREE.Group(); tail.position.set(0, 0.62 * s, -0.36 * s); g.add(tail); mesh(caps(0.045 * s, 0.18 * s), acc, [0, 0.1 * s, -0.04 * s], tail).rotation.x = -0.5;
    for (const [x, z] of [[-0.11, 0.2], [0.11, 0.2], [-0.11, -0.2], [0.11, -0.2]]) { const lg = new THREE.Group(); lg.position.set(x * s, 0.42 * s, z * s); g.add(lg); mesh(caps(0.06 * s, 0.24 * s), body, [0, -0.2 * s, 0], lg); legs.push(lg); }
    g.userData.legs = legs; g.userData.tail = tail; g.userData.hd = hd; return g; };
  const PUPS = [["#f1e3c8", "#d9b27c"], ["#d9b27c", "#a87a54"], ["#a87a54", "#7a5238"], ["#f6f2ea", "#b98a64"], ["#b9b4ae", "#8a8580"], ["#e3bf7a", "#c9944f"], ["#8a5e40", "#6a4430"], ["#f4ead8", "#e3bf7a"]].map(([a, b], i) => puppy(a, b, 1 + (i % 3) * 0.06));

  // ---- the day label (a clean screen panel, top of the frame, never over a face, out of the caption band)
  const DAY = uiPanel(1, 0.22, 1024, 224); DAY.userData.name = "daylabel"; DAY.visible = false;
  const paintDay = (t, a) => { const key = t + a.toFixed(2); if (DAY.userData.key === key) return; DAY.userData.key = key; const g = DAY.userData.P.g; g.clearRect(0, 0, 1024, 224);
    g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `150px ${HEAD}`; { const w = Math.min(960, g.measureText(t).width) + 110; g.shadowColor = "rgba(60,40,40,0.22)"; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = "rgba(252,246,238,0.95)"; g.beginPath(); g.roundRect(512 - w / 2, 34, w, 164, 82); g.fill(); g.shadowOffsetY = 0; }   // a cream pill: the day reads over any shot (list, sky, beach)
    g.shadowColor = "rgba(255,246,236,0.9)"; g.shadowBlur = 28;
    g.fillStyle = t === "THURSDAY" ? "#c0453a" : "#3a3550"; g.fillText(t, 512, 118, 960); g.globalAlpha = 1; g.shadowBlur = 0; DAY.userData.P.tex.needsUpdate = true; };
  // ---- the hook text: GRANDMA / CAN'T DIE YET ("DIE" in coral), on the engine's hook panel so the gate reads it
  const paintHook = (m) => { if (m.userData.key === "matte-hook") return; m.userData.key = "matte-hook"; const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368);
    g.textBaseline = "middle"; g.font = `150px ${HEAD}`; g.shadowColor = "rgba(40,30,60,0.55)"; g.shadowBlur = 26; g.lineJoin = "round"; g.lineWidth = 14; g.strokeStyle = "#2d2a44";
    const line = (parts, y) => { const ws = parts.map(([t]) => g.measureText(t).width), x0 = 512 - ws.reduce((a, b) => a + b, 0) / 2; let x = x0; g.textAlign = "left";
      parts.forEach(([t, c], i) => { g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); x += ws[i]; }); };
    line([["GRANDMA", "#fff7ee"]], 104); line([["CAN'T ", "#fff7ee"], ["DIE", "#ff8a78"], [" YET", "#fff7ee"]], 262); g.shadowBlur = 0; m.userData.P.tex.needsUpdate = true; };

  // ---- sitting: measured on the rig once (pelvis/thighs on the seat, feet flat on the deck); chairs built to fit
  const SITP = { hipLX: -1.55, hipRX: -1.55, knL: 1.55, knR: 1.55, anL: 0, anR: 0 };
  const sitMeasure = (c) => { c.sitMode(true); c.root.position.set(0, 0, 0); c.root.rotation.set(0, 0, 0); c.pose(SITP); c.root.updateMatrixWorld(true);
    const feet = new THREE.Box3().setFromObject(c.LL.an).union(new THREE.Box3().setFromObject(c.RL.an)), seat = new THREE.Box3().setFromObject(c.pelvis);
    for (const L of [c.LL, c.RL]) seat.union(new THREE.Box3().setFromObject(L.hp.children[0]));
    const kz = c.LL.kn.getWorldPosition(new V3()).z, back = seat.min.z; c.pose({}); c.sitMode(false); return { seat: seat.min.y - feet.min.y, kz, back }; };
  const chairP = (x, z, ry, m) => { const g = new THREE.Group(); g.position.set(x, DY, z); g.rotation.y = ry; scene.add(g); const st = m.seat - 0.012, z0 = Math.min(-0.42, m.back - 0.06), z1 = m.kz - 0.32;
    mesh(rbox(1.3, 0.14, z1 - z0, 0.05), WOOD, [0, st - 0.07, (z0 + z1) / 2], g);
    for (const [a, b] of [[-0.56, z0 + 0.08], [0.56, z0 + 0.08], [-0.56, z1 - 0.08], [0.56, z1 - 0.08]]) mesh(new THREE.CylinderGeometry(0.06, 0.07, st - 0.14, 10), WOOD2, [a, (st - 0.14) / 2, b], g);
    for (const a of [-0.56, 0.56]) mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.9, 10), WOOD2, [a, st + 0.95, z0 - 0.1], g);
    for (const y of [1.2, 1.7]) mesh(rbox(1.24, 0.22, 0.08, 0.03), WOOD, [0, st + y, z0 - 0.1], g); };
  const SM = { mgma: sitMeasure(gma), mortiz: sitMeasure(ortiz) };
  const SEAT = { mortiz: [TCX, TCZ - 2.15, 0], mgma: [TCX, TCZ + 2.15, Math.PI] };
  for (const key of ["mortiz", "mgma"]) chairP(SEAT[key][0], SEAT[key][1], SEAT[key][2], SM[key]);

  // =========================================================================================== per-shot helpers
  const actors = [HL, NOTE, CAR, ...PUPS];
  const GG = {
    ss, ramp,
    reset(f, H) { G2.H = H; for (const o of actors) o.visible = false; DAY.visible = false; lily.party.visible = false; gma.sitMode(false); ortiz.sitMode(false); gma.gaze = null; lily.gaze = null; LIST.visible = true; },
    head: (key) => CH[key].headG.getWorldPosition(new V3()).toArray(),
    at: (key) => CH[key].root.position.toArray(),
    // camera on a face: yaw = direction from the head to the camera (0 = +z), d = horizontal distance, up = camera height over the head, sy = face height on screen (0 top)
    aim(key, yaw, d, fov, sy = 0.4, up = 0, o = {}) { const h = GG.head(key), dist = Math.hypot(d, up), fh = 2 * dist * Math.tan((fov * Math.PI) / 360), a = GG.at(key);
      return { pos: [h[0] + Math.sin(yaw) * d, h[1] + up, h[2] + Math.cos(yaw) * d], look: [h[0], h[1] - (0.5 - sy) * fh, h[2]], fov, o: { center: [a[0], a[1], a[2]], ...o } }; },
    aim2(k1, k2, yaw, d, fov, sy, up, o) { const a = GG.head(k1), b = GG.head(k2), h = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], dist = Math.hypot(d, up), fh = 2 * dist * Math.tan((fov * Math.PI) / 360), r = GG.at(k1);
      return { pos: [h[0] + Math.sin(yaw) * d, h[1] + up, h[2] + Math.cos(yaw) * d], look: [h[0], h[1] - (0.5 - sy) * fh, h[2]], fov, o: { center: [h[0], r[1], h[2]], ...o } }; },
    cam(f, H, S, sh) {
      const c = sh.cam(f, GG), o = c.o || {};
      S.center = o.center || [c.look[0], 0, c.look[2]]; S.shadowR = o.shadowR ?? 26;
      H.move(sh.f0, sh.f1, c.pos, c.look, c.fov, o);
      const MD = { sky: ["day", "mattesky"], day: ["day", "matte"], in: ["amber", "mattein"], ins: ["amber", "mattein"], sun: ["sunset", "mattesun"] }[sh.mood];
      H.mood(MD[0]); S.look = MD[1]; S.motion = false;
      const tint = sh.mood === "ins" ? [1.05, 1.0, 0.92] : sh.mood === "in" ? [1.035, 1.0, 0.95] : sh.mood === "sun" ? [1.04, 0.99, 0.93] : [1.015, 1.0, 0.98];
      S.grade = { expo: o.expo ?? (sh.mood === "in" || sh.mood === "ins" ? 1.0 : 0.98), sat: o.sat ?? 0.97, vig: sh.mood === "ins" ? 0.3 : 0.22, tint };
      S.bloom = sh.mood === "sun" ? 0.3 : 0.12; S.bloomT = 0.9; S.rim = o.rim ?? (sh.mood === "sun" ? 1.8 : 1.2); S.fill = o.fill ?? 0.36;
      const [px, , pz] = S.cam.pos, [lx, , lz] = S.cam.look, dx = px - lx, dzz = pz - lz, n = Math.hypot(dx, dzz) || 1, a = o.keyA ?? 0.75, kh = o.keyH ?? 62;
      const kx = (dx / n) * Math.cos(a) - (dzz / n) * Math.sin(a), kz = (dx / n) * Math.sin(a) + (dzz / n) * Math.cos(a);
      S.sunFrom = sh.mood === "in" || sh.mood === "ins" ? [kx * 24 - 6, 56, -40 + kz * 12] : [kx * 46, kh, kz * 46];
    },
    hook(f) { const m = W.ov.ephook; G2.H.S.ov.push(() => { paintHook(m); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); A.overlay(m, 0, 0.7, 0.12 * p); }); },
    day(S, f, t, f0) { S.ov.push(() => { paintDay(t, ss(ramp(f, f0, f0 + 5))); A.overlay(DAY, 0, 0.72, 0.075); }); },
    stand(c, pos, ry, p, face, bk = 3) { placeChar(c, pos, ry, p, face, G2.H.blink(bk)); G2.H.feet(c, pos[1]); c.root.updateMatrixWorld(true); },
    // ---- the sky
    fallHook(f) { const y = SKY0 - 1.3 * f, fl = Math.sin(f * 0.7);
      const p = { shLX: -1.0, shRX: -1.0, elL: -0.75, elR: -0.75, shLZ: 0.22, shRZ: -0.22, wrL: 0.3, wrR: 0.3, hipLX: -0.6 + 0.06 * fl, hipRX: -0.3 - 0.06 * fl, knL: 1.1, knR: 0.85, anL: 0.35, anR: 0.3, neckX: -0.2, waistX: -0.06 };
      placeChar(gma, [SKX, y, 0], 0, p, "whee", 0); gma.root.rotation.x = -0.72; gma.root.updateMatrixWorld(true);
      const a = gma.L.hand.getWorldPosition(new V3()), b = gma.R.hand.getWorldPosition(new V3()), m = a.add(b).multiplyScalar(0.5);
      HL.quaternion.copy(gma.root.quaternion); HL.rotateX(-0.3 + 0.04 * Math.sin(f * 0.9)); const fw = new V3(0, 0, 1).applyQuaternion(HL.quaternion), up = new V3(0, 1, 0).applyQuaternion(HL.quaternion);
      HL.position.copy(m).addScaledVector(fw, 0.06).addScaledVector(up, -0.3); HL.userData.holder = "mgma"; G2.H.actor(HL); },
    fallTue(f) { const t = f - 1078, y = SKY0 - 1.3 * t, fl = Math.sin(f * 0.8);
      const spread = (s) => ({ shLZ: -1.25 + 0.06 * s, shRZ: 1.25 - 0.06 * s, shLX: -0.25, shRX: -0.25, elL: -0.9, elR: -0.9, hipLX: -0.5, hipRX: -0.5, hipLZ: -0.12, hipRZ: 0.12, knL: 1.2, knR: 1.2, anL: 0.4, anR: 0.4, neckX: -0.25 });
      placeChar(gma, [SKX2 - 1.55, y, 0], 0.12, spread(fl), "scream", 0); gma.root.rotation.x = -0.72;
      placeChar(lily, [SKX2 + 1.55, y + 0.3, -1.7], -0.12, spread(-fl), "whee", 0); lily.root.rotation.x = -0.72; lily.gaze = -0.6; },
    // ---- the porch: Mr. Ortiz (z -2.15, faces +z) and Grandma (z +2.15, faces -z) at the chess table
    chess(f, o) { gma.sitMode(true); ortiz.sitMode(true);
      const oz = { think: { shRX: -1.55, elR: -2.05, shRZ: 0.25, wrR: 0.4, shLX: -1.0, elL: -0.55, shLZ: 0.12, neckX: 0.22, face: "soft" }, lean: { shRX: -0.3, elR: -0.95, shLX: -0.3, elL: -0.95, shLZ: 0.12, shRZ: -0.12, neckX: 0.3, waistX: 0.12, face: "soft" } }[o.ortiz || "lean"];
      const t = ss(ramp(f, 300, 318)), sp = o.gma === "spare" ? Math.sin(Math.PI * ss(ramp(f, 1436, 1456))) : 0;
      const gz = { wait: { shRX: -0.3, elR: -0.95, shLX: -0.3, elL: -0.95, shLZ: 0.12, shRZ: -0.12, neckX: 0.18, face: "smile" }, move: { shRX: -0.3 - 1.2 * t, elR: -0.95 + 0.5 * t, shLX: -0.3, elL: -0.95, shLZ: 0.12, shRZ: -0.12, neckX: 0.2, face: "smirk" },
        spare: { shRX: -0.3 - 1.2 * sp, elR: -0.95 + 0.5 * sp, shLX: -0.3, elL: -0.95, shLZ: 0.12, shRZ: -0.12, neckX: 0.2, face: "smirk" } }[o.gma || "wait"];
      const sit = (c, key, p) => { const [x, z, ry] = SEAT[key]; const { face, ...q } = p; placeChar(c, [x, DY, z], ry, { ...SITP, ...q }, face, G2.H.blink(key === "mgma" ? 3 : 11)); G2.H.feet(c, DY); c.root.updateMatrixWorld(true); };
      sit(ortiz, "mortiz", oz); sit(gma, "mgma", gz); },
    // ---- the mail lady (sidewalk, left) + the puppies
    mail(f, mode) { const M0 = [STX - 13, 0.3, -30];
      const pet = mode === "pet" ? 0.5 + 0.5 * Math.sin(f * 0.45) : 0, up = mode === "pet" ? 0 : ss(ramp(f, 406, 424));
      const p = addPose(POSES.idle(f), { waistX: 0.42 * (1 - up), neckX: -0.1 * (1 - up) + 0.05, shLX: -0.95 * (1 - up) - 0.35 * up, elL: -0.25 - 0.1 * pet - 0.9 * up, shLZ: 0.05, shRX: -0.15 - 0.3 * up, elR: -0.3 - 0.7 * up, shRZ: -0.06 });
      GG.stand(mail, M0, Math.PI / 2 - 0.25, p, mode === "pet" ? "smile" : "laugh", 7);
      const ar = (f0, f1, a, b) => { const t = ss(ramp(f, f0, f1)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, t < 1 && f >= f0]; };
      const spots = [[1.5, 0.2, -Math.PI / 2], [0.9, -1.7, -2.3], [0.2, 1.8, 2.9], [2.2, 1.5, -2.2], [2.2, -1.2, -1.0], [-1.4, -1.9, 0.5], [-1.6, 1.4, 2.4], [1.6, 2.9, -2.7]];
      const from = [null, null, null, [2.2, 13], [2.2, -13], [-1.4, -14], [-1.6, 14], [1.6, 14]], win = [null, null, null, [404, 428], [408, 432], [410, 436], [412, 438], [418, 444]];
      PUPS.forEach((pp, i) => { if (mode === "pet" && i > 2) return; const s = spots[i]; let x = s[0], z = s[1], ry = s[2], walk = false;
        if (i > 2 && mode === "more") { const [a, b, w] = ar(win[i][0], win[i][1], from[i], [s[0], s[1]]); x = a; z = b; walk = w; if (walk) ry = Math.atan2(s[0] - from[i][0], s[1] - from[i][1]); }
        GG.pup(pp, [M0[0] + x, M0[1], M0[2] + z], ry, f + i * 7, walk, i === 0 && mode === "pet"); }); },
    pup(p, pos, ry, t, walk, petted) { p.position.set(...pos); p.rotation.set(0, ry, 0);
      p.userData.legs.forEach((lg, i) => { lg.rotation.x = walk ? 0.55 * Math.sin(t * 0.7 + (i === 0 || i === 3 ? Math.PI : 0)) : 0; });
      p.userData.tail.rotation.z = 0.5 * Math.sin(t * (petted ? 1.1 : 0.6)); p.userData.hd.rotation.x = petted ? -0.25 : 0.05 * Math.sin(t * 0.1);
      p.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(p); p.position.y += pos[1] - b.min.y + 0.002; G2.H.actor(p); },
    // ---- the kitchen
    list(st) { paintList(st); if (st.note > 0 || st.peel) { const k = st.peel || 0, a = Math.min(1, k * 1.6) * 2.3, lift = Math.max(0, k - 0.55) / 0.45;
      NOTE.position.set(LC[0] + 0.04, LC[1] + 0.004 + lift * 0.9, pz(0.77) - NH / 2 - lift * 0.5); NOTE.rotation.set(-a, 0, -0.05 * k); NOTE.userData.holder = null; G2.H.actor(NOTE); } },
    map(f, f0, f1) { const t = ss(ramp(f, f0, f1)), p = routeC.getPointAt(Math.min(0.999, t)), d = routeC.getTangentAt(Math.min(0.999, t));
      const u = p.x / 1024 - 0.5, v = p.y / 768 - 0.5, c = Math.cos(0.06), s = Math.sin(0.06), lx = u * 1.5, lz = v * 1.125;
      CAR.position.set(MC[0] + lx * c + lz * s, MC[1] + 0.002, MC[2] - lx * s + lz * c); CAR.rotation.set(0, -Math.atan2(d.y, d.x) - 0.06, 0); CAR.userData.holder = null; G2.H.actor(CAR); },
    typo(f) { const sh = Math.sin(Math.PI * ss(ramp(f, 880, 912))); gma.gaze = f > 872 ? 0.9 : -0.1;
      GG.stand(gma, [KX - 5.2, 0, -4.2], 0.1, addPose(POSES.idle(f), { shLZ: -0.25 - 0.25 * sh, shRZ: 0.25 + 0.25 * sh, shLX: -0.35, shRX: -0.35, elL: -1.2, elR: -1.2, neckZ: 0.08 * sh, neckY: 0.15 }), f > 868 ? "smirk" : "smile", 5); },
    beach(f) { lily.party.visible = true; const turn = ss(ramp(f, 960, 980));
      GG.stand(gma, [BX - 1.15, 0, -18.4], 0.12, addPose(POSES.idle(f), { neckY: -0.55 * turn, neckX: -0.05 }), turn > 0.5 ? "smile" : "soft", 5);
      GG.stand(lily, [BX + 1.15, 0, -18.6], -0.1, addPose(POSES.idle(f + 30), { neckX: -0.08, neckZ: 0.06 * Math.sin(f * 0.09), shLZ: -0.12, shRZ: 0.12 }), "happy", 9);
      foam.position.z = -20.6 + 0.35 * Math.sin(f * 0.05); waveT.offset.set(f * 0.0006, f * 0.0012); },
    hug(f) { const sq = 0.04 * Math.sin(f * 0.08);
      GG.stand(gma, [KX - 6.1, 0, 3.75], Math.PI / 2, addPose(POSES.idle(f), { shLX: -1.35, shRX: -1.35, elL: -0.8, elR: -0.8, shLZ: 0.5 - sq, shRZ: -0.5 + sq, waistX: 0.1, neckY: -0.35, neckX: 0.12 }), "happy", 0);
      GG.stand(lily, [KX - 5.0, 0, 3.2], -Math.PI / 2, addPose(POSES.idle(f), { shLX: -1.45, shRX: -1.45, elL: -0.8, elR: -0.8, shLZ: 0.5 + sq, shRZ: -0.5 - sq, waistX: 0.08, neckY: -0.3, neckX: 0.12 }), f > 1270 ? "teary" : "sad", 4); },
    door(f, face) { GG.stand(gma, [KX - 10.2, 0, 4.25], Math.PI / 2, addPose(POSES.idle(f), { neckZ: face === "smirk" ? 0.08 : 0, shLZ: -0.05, elL: -0.2, shRX: -0.2, elR: -0.5 }), face, 6); },
    lilyK(f, ry, face) { lily.gaze = -0.1; GG.stand(lily, [KX - 5.8, 0, 4.8], ry, addPose(POSES.idle(f), {}), face, 9); },
  };
  return GG;
}
