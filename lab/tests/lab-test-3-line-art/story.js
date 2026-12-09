// LAB-TEST 3 Line Art + One Accent: "212 Days of Rain" (DRAFT: nothing is approved until the owner says so).
// The LAB style "Line Art + One Accent" (lab/styles/line.js: hand-inked lines on cream paper, the only colour = one red thing) rebuilt
// INSIDE the shared renderer, so every gate check runs on it. Nothing in the engine changes:
//  - toon (cel) materials, 3 tones of paper, + an ink outline on every solid mesh (an inverted hull: a back-face copy pushed out a fixed
//    number of pixels on screen; it is userData.nd = "hide", so the gate and the depth pass never see it, only the eye does)
//  - its own places on empty land: the street (x 30400: the tally wall, Tyler, Mr. Pruitt's porch, Grandma's flooded drive, the bus stop,
//    the school gate, the sorry line) and the lake (x 31700)
//  - the soft rig of LAB-TEST 1/2 (blocky.js joint names), inked; every person is in CH, so clipcheck checks every one of them
//  - looks "line*" added to the engine's LOOKS table at run time + H.move / H.mood on every shot (style 2)
// Real scale: 1 m = 3.1 units. People 1.56-1.78 m. The narrator (never named) is "mgirl"; Eli holds the red umbrella over her.
// The only red in the film: Eli's umbrella (and HEART in the hook text). No intended contacts: nobody sits, lies or touches.
import { begin } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1734;   // "own." ends 57.17 s; hard cut at 57.8 s, no end card (it loops to frame 0's rain)
const STX = 30400, LKX = 31700, U = 3.1, SW = 0.3;   // street / lake origins, sidewalk top
let G = null;

// =================================================================================================== the shots
// every shot: stage({ f, G, S, H }) places people + props, cam(f, G) -> { pos, look, fov, o }   (o: H.move options + center, keyA, keyH)
const HOOK = { E: [13.0, SW, -1.6], ry: -Math.PI / 2 };   // the tally wall spot (hook, never, flip, hates)
const SHOTS = [
  { id: "hook", f0: 0, f1: 111, mood: "day",   // You break a heart, it rains on you. Day 212.
    stage: ({ f, G }) => { G.pair(f, HOOK.E, HOOK.ry, { girl: "soft", gUp: 0.25, eli: "smile" }); G.hook(f); },
    cam: (f, G) => G.aim2("mgirl", "meli", -Math.PI / 2 + 0.24, 18.5, 40, 0.53, 1.6, { push: 0.16, drift: 0.7, keyA: 0.7, rise: 0.3 }) },
  { id: "never", f0: 112, f1: 190, mood: "day",   // But I never broke 1 before. Why?
    stage: ({ f, G }) => G.pair(f, HOOK.E, HOOK.ry, { girl: f > 165 ? "sad" : "soft", gUp: 0.35 - 0.3 * G.ss(G.ramp(f, 160, 176)), eli: "smile" }),
    cam: (f, G) => G.aim("mgirl", -Math.PI / 2 + 0.55, 6.6, 36, 0.4, 0.2, { push: 0.12, drift: -0.4, keyA: 0.6 }) },
  { id: "tyler", f0: 191, f1: 232, mood: "day",   // Tyler left a girl on read.
    stage: ({ f, G }) => G.tyler(f),
    cam: (f, G) => G.aim("mtyler", -Math.PI / 2 - 0.45, 10.2, 36, 0.46, 1.2, { push: 0.12, drift: 0.5, keyA: 0.7 }) },
  { id: "phone", f0: 233, f1: 266, mood: "day",   // 3-day drizzle. (the phone: "Read 2:14 AM" + the weather banner)
    stage: ({ f, G }) => G.tyler(f),
    cam: (f, G) => G.phoneCam(f) },
  { id: "pruitt", f0: 267, f1: 330, mood: "day",   // Mr. Pruitt forgot 1 anniversary
    stage: ({ f, G }) => G.porch(f, false),
    cam: (f, G) => G.aim2("mpruitt", "mwife", -Math.PI / 2 + 0.72, 13.5, 38, 0.44, 1.0, { push: 0.12, drift: -0.5, keyA: 0.7 }) },
  { id: "cal", f0: 331, f1: 362, mood: "day",   // in 1981.
    stage: ({ f, G }) => G.porch(f, false),
    cam: () => ({ pos: [STX + 20.1, 5.4, -81.8], look: [STX + 23.7, 5.1, -81.3], fov: 42, o: { push: 0.12, drift: 0.25, keyA: 0.6, center: [STX + 23, 0, -81.3] } }) },
  { id: "towel", f0: 363, f1: 400, mood: "day",   // Still carries a towel.
    stage: ({ f, G }) => G.porch(f, true),
    cam: (f, G) => G.aim("mpruitt", -Math.PI / 2 - 0.35, 6.8, 36, 0.42, 0.4, { push: 0.12, drift: 0.4, keyA: 0.7 }) },
  { id: "gma1", f0: 401, f1: 465, mood: "day",   // Grandma turned down 40 proposals.
    stage: ({ f, G }) => G.boat(f),
    cam: (f, G) => G.aim("mgma", -Math.PI / 2 + 0.5, 15, 40, 0.48, 4.8, { push: 0.12, drift: 0.8, keyA: 0.6 }) },
  { id: "gma2", f0: 466, f1: 497, mood: "day",   // She owns a boat.
    stage: ({ f, G }) => G.boat(f),
    cam: (f, G) => G.aim("mgma", -Math.PI / 2 - 0.4, 7.6, 36, 0.42, 0.6, { push: 0.12, drift: -0.4, keyA: 0.6 }) },
  { id: "lake1", f0: 498, f1: 560, mood: "lake", day: "DAY 1",   // It started at the lake. Eli said,
    stage: ({ f, G }) => G.lake1(f),
    cam: () => ({ pos: [LKX + 3.5, 5.6, 14], look: [LKX + 0.4, 3.6, -8], fov: 42, o: { push: 0.12, drift: 0.8, keyA: 0.6, center: [LKX, 0, -6] } }) },
  { id: "justus", f0: 561, f1: 588, mood: "lake",   // "Just us."
    stage: ({ f, G }) => G.lake1(f),
    cam: (f, G) => G.aim("meli", 0.35, 6.6, 36, 0.42, 0.3, { push: 0.12, drift: -0.4, keyA: 0.6 }) },
  { id: "friends", f0: 589, f1: 629, mood: "lake",   // I brought 9 friends. (the first drop: her cloud is born)
    stage: ({ f, G }) => G.friends(f),
    cam: () => ({ pos: [LKX + 0.2, 30.0, -3.5], look: [LKX + 0.2, 1.0, 6.0], fov: 44, o: { push: 0.1, drift: -0.5, keyA: 0.6, center: [LKX, 0, 7] } }) },
  { id: "umb1", f0: 630, f1: 681, mood: "day",   // Eli holds an umbrella over me.
    stage: ({ f, G }) => G.pair(f, [12.8, SW, -122], -Math.PI / 2, { girl: "soft", eli: "smile" }),
    cam: (f, G) => G.aim2("mgirl", "meli", -Math.PI / 2 - 0.35, 13.5, 40, 0.46, 1.0, { push: 0.12, drift: 0.7, keyA: 0.6 }) },
  { id: "umb2", f0: 682, f1: 705, mood: "day",   // Every day.
    stage: ({ f, G }) => G.pair(f, [12.8, SW, 98], -Math.PI / 2, { girl: "soft", eli: "smile" }),
    cam: (f, G) => G.aim2("mgirl", "meli", -Math.PI / 2 + 0.4, 13.5, 40, 0.46, 1.0, { push: 0.12, drift: -0.7, keyA: 0.6 }) },
  { id: "soaked", f0: 706, f1: 763, mood: "day",   // He's soaked. Says he likes rain.
    stage: ({ f, G }) => G.pair(f, [13.0, SW, -5.4], HOOK.ry, { girl: "soft", eli: f > 735 ? "happy" : "smile", drips: true }),   // a few steps down the tally wall (the board stays out of this shot)
    cam: (f, G) => G.aim("meli", -Math.PI / 2 - 0.3, 6.4, 36, 0.4, 0.3, { push: 0.12, drift: 0.4, keyA: -0.6 }) },
  { id: "monday", f0: 764, f1: 844, mood: "day", day: "MONDAY",   // Monday, I said sorry to 31 boys.
    stage: ({ f, G }) => G.queue(f),
    cam: () => ({ pos: [STX + 13.2, 23.5, 151.5], look: [STX + 13.0, 1.5, 130.0], fov: 40, o: { push: 0.1, drift: 0.6, keyA: 0.6, center: [STX + 13, 0, 131] } }) },
  { id: "except", f0: 845, f1: 922, mood: "day",   // Except Eli. Eli's just Eli.
    stage: ({ f, G }) => G.pair(f, [12.8, SW, 108], -Math.PI / 2, { girl: f > 880 ? "smirk" : "soft", shrug: G.ss(G.ramp(f, 882, 896)), eli: "smile", drips: true }),
    cam: (f, G) => G.aim2("mgirl", "meli", -Math.PI / 2 + 0.3, 11.6, 38, 0.46, 0.7, { push: 0.14, drift: -0.5, keyA: 0.6 }) },
  { id: "tuesday", f0: 923, f1: 982, mood: "day", day: "TUESDAY",   // Tuesday, I said Marco was cute.
    stage: ({ f, G }) => G.marco(f, false),
    cam: (f, G) => G.aim2("mgirl", "mmarco", -Math.PI / 2 - 0.12, 14.5, 40, 0.47, 1.2, { push: 0.12, drift: 0.7, keyA: 0.6 }) },
  { id: "hail", f0: 983, f1: 1022, mood: "day",   // Hail.
    stage: ({ f, G, S }) => G.marco(f, true, S),
    cam: (f, G) => G.aimN(["mgirl", "meli", "mmarco"], -Math.PI / 2 + 0.3, 13.5, 42, 0.52, 1.8, { push: 0.1, drift: -0.6, keyA: 0.6 }) },
  { id: "dents", f0: 1023, f1: 1049, mood: "day",   // 4 dents in Eli's umbrella.
    stage: ({ f, G, S }) => { G.marco(f, true, S); for (const k of ["mgirl", "meli", "mmarco"]) CH[k].root.visible = false; },
    cam: (f, G) => G.dentCam(f) },
  { id: "wed1", f0: 1050, f1: 1100, mood: "day", day: "WEDNESDAY",   // Wednesday, Eli said, "Someone
    stage: ({ f, G }) => G.pair(f, [12.4, SW, -26], -Math.PI / 2 + 0.3, { girl: "soft", gTurn: -0.35, eli: "soft", eTurn: 0.25 }),
    cam: (f, G) => G.aim2("mgirl", "meli", -Math.PI / 2 - 0.1, 12.5, 38, 0.46, 0.8, { push: 0.12, drift: 0.6, keyA: 0.6 }) },
  { id: "wed2", f0: 1101, f1: 1170, mood: "day",   // you'd never suspect." He looked away.
    stage: ({ f, G }) => G.pair(f, [12.4, SW, -26], -Math.PI / 2 + 0.3, { girl: "soft", gTurn: -0.35, eli: f > 1141 ? "sad" : "soft", eTurn: 0.3 - 0.95 * G.ss(G.ramp(f, 1141, 1152)), eGaze: f > 1141 ? -0.7 : 0.4, drips: true }),
    cam: (f, G) => G.aim("meli", -Math.PI / 2 + 0.75, 6.2, 36, 0.42, 0.25, { push: 0.1, drift: -0.35, keyA: -0.6 }) },
  { id: "thu1", f0: 1171, f1: 1250, mood: "flash", day: "THURSDAY",   // Thursday. 9 friends, so we'd never be alone.
    stage: ({ f, G }) => G.crowded(f),
    cam: () => ({ pos: [LKX, 28.0, 6.5], look: [LKX, 0.5, -8.4], fov: 44, o: { push: 0.1, drift: 0.6, keyA: 0.6, center: [LKX, 0, -6.5] } }) },
  { id: "thu2", f0: 1251, f1: 1284, mood: "flash",   // "Just Eli."
    stage: ({ f, G }) => G.pair(f, [12.8, SW, 108], -Math.PI / 2, { girl: "smirk", shrug: 1, eli: "smile" }),
    cam: (f, G) => G.aim("mgirl", -Math.PI / 2 + 0.25, 6.4, 36, 0.4, 0.2, { push: 0.14, drift: 0.3, keyA: 0.6 }) },
  { id: "thu3", f0: 1285, f1: 1332, mood: "flash",   // Marco isn't even cute. (he yawns)
    stage: ({ f, G }) => G.marcoYawn(f),
    cam: (f, G) => G.aim("mmarco", -Math.PI / 2 - 0.3, 6.6, 36, 0.42, 0.3, { push: 0.12, drift: -0.35, keyA: 0.6 }) },
  { id: "flip1", f0: 1333, f1: 1399, mood: "day",   // It wasn't Eli's heart. It was mine.
    stage: ({ f, G }) => G.pair(f, HOOK.E, HOOK.ry, { girl: f > 1376 ? "teary" : "sad", chest: G.ss(G.ramp(f, 1372, 1386)), eli: "soft" }),
    cam: (f, G) => G.aim("mgirl", -Math.PI / 2 + 0.55, 6.2, 36, 0.4, 0.15, { push: 0.1, drift: -0.3, keyA: 0.6 }) },
  { id: "flip2", f0: 1400, f1: 1481, mood: "day",   // I'd been breaking it for 212 days.
    stage: ({ f, G }) => G.pair(f, HOOK.E, HOOK.ry, { girl: "teary", chest: 1, eli: "soft" }),
    cam: () => ({ pos: [STX + 1.5, 6.2, 4.2], look: [STX + 15.0, 4.9, 1.8], fov: 40, o: { push: 0.14, drift: 0.5, keyA: 0.6, center: [STX + 14, 0, 1.5] } }) },
  { id: "hates", f0: 1482, f1: 1529, mood: "day",   // And Eli hates rain. (he shivers, then a tiny sneeze)
    stage: ({ f, G }) => G.pair(f, HOOK.E, HOOK.ry, { girl: "teary", eli: f >= 1509 && f < 1517 ? "yawn" : f >= 1517 && f < 1523 ? "happy" : "soft", shiver: f < 1509 ? 1 : 0, sneeze: Math.sin(Math.PI * G.ss(G.ramp(f, 1515, 1525))), drips: true }),
    cam: (f, G) => G.aim("meli", -Math.PI / 2 - 0.4, 6.0, 36, 0.42, 0.2, { push: 0.12, drift: 0.35, keyA: -0.6 }) },
  { id: "fri1", f0: 1530, f1: 1583, mood: "lake", day: "FRIDAY",   // Friday, I asked him to the lake.
    stage: ({ f, G }) => G.friday(f),
    cam: (f, G) => G.aim2("mgirl", "meli", 0.15, 14.5, 40, 0.48, 1.3, { push: 0.12, drift: 0.7, keyA: 0.6 }) },
  { id: "fri2", f0: 1584, f1: 1606, mood: "lake",   // Just us.
    stage: ({ f, G }) => G.friday(f),
    cam: (f, G) => G.aim("mgirl", 0.3, 6.2, 36, 0.4, 0.2, { push: 0.12, drift: -0.3, keyA: 0.6 }) },
  { id: "stopped", f0: 1607, f1: 1635, mood: "sun",   // The rain stopped.
    stage: ({ f, G }) => G.friday(f),
    cam: (f, G) => G.aim2("mgirl", "meli", -0.1, 13.5, 42, 0.52, 0.2, { push: 0.1, drift: -0.6, keyA: 0.6 }) },
  { id: "echo", f0: 1636, f1: END - 1, mood: "sun",   // You break a heart, it rains on you. Even your own. (hard cut)
    stage: ({ f, G }) => G.friday(f),
    cam: (f, G) => G.aim2("mgirl", "meli", 0.22, 12.0, 38, 0.44, 0.5, { push: 0.1, drift: 0.4, keyA: 0.6 }) },
];

export function shot(f, A) {
  if (f >= END) return null;
  if (!G) G = build(A);
  const H = begin(f, A), S = H.S, sh = SHOTS.find((s) => f >= s.f0 && f <= s.f1);
  G.reset(f, H);
  sh.stage({ f, G, S, H });
  G.flush(f);
  if (sh.day) G.day(S, f, sh.day, sh.f0);
  G.cam(f, H, S, sh);
  return S;
}

// ============================================================================================================== build (once)
function build(A) {
  const { THREE, CH, W, scene, POSES, addPose, placeChar, ss, ramp } = A;
  const V3 = THREE.Vector3;
  // ---- the line-art looks (added to the engine's table; nothing in the engine changes): cream paper sky + fog, soft light
  const LOOKS = window.CHK.LOOKS;
  LOOKS.line = { top: "#f6f0e4", hor: "#efe7d8", ground: "#e6dccb", fog: [0xefe7d8, 140, 520], env: LOOKS.day.env, hemi: [0xfffaf0, 0xd8cdbb, 1.3], sun: [0xfff6e6, 1.45], expo: 1.04, sat: 0.9, tint: [1.0, 0.99, 0.96] };
  LOOKS.linelake = { top: "#f4efe3", hor: "#ece5d6", ground: "#e2d9c6", fog: [0xece5d6, 160, 600], env: LOOKS.day.env, hemi: [0xfffaf0, 0xd5cab6, 1.3], sun: [0xfff3e0, 1.45], expo: 1.04, sat: 0.9, tint: [1.0, 0.99, 0.96] };
  LOOKS.lineflash = { top: "#ece9e2", hor: "#e4e0d8", ground: "#d8d3ca", fog: [0xe4e0d8, 120, 480], env: LOOKS.day.env, hemi: [0xf6f4ef, 0xcfc9bf, 1.25], sun: [0xf4f1ea, 1.35], expo: 1.0, sat: 0.0, tint: [0.99, 0.99, 0.99] };
  LOOKS.linesun = { top: "#fbf1dc", hor: "#f6e6c8", ground: "#e9dbc0", fog: [0xf6e6c8, 170, 640], env: LOOKS.sunset.env, hemi: [0xfff4e0, 0xdccbb0, 1.3], sun: [0xffe9c8, 1.7], expo: 1.05, sat: 0.95, tint: [1.02, 0.995, 0.95] };

  // ---- ink: toon gradient (3 tones) + the outline hull
  const GRAD = new THREE.DataTexture(new Uint8Array([178, 178, 178, 255, 222, 222, 222, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
  GRAD.minFilter = GRAD.magFilter = THREE.NearestFilter; GRAD.generateMipmaps = false; GRAD.needsUpdate = true;
  const INKC = new THREE.Color("#2b2521"), INKPX = 1;
  const INK = { u: { value: 0.0042 }, asp: { value: 1080 / 1920 } };   // line width = 0.24% of the frame height (~4.6 px at 1920)
  const hullMats = new Map();
  const hullMat = (q, src) => { const am = src && !Array.isArray(src) ? src.alphaMap : null, key = q.toFixed(2) + (am ? am.uuid : "");
    if (hullMats.has(key)) return hullMats.get(key);
    const m = new THREE.MeshBasicMaterial({ color: INKC, side: THREE.BackSide, fog: true, alphaMap: am || null, alphaTest: am ? 0.5 : 0 });
    m.onBeforeCompile = (sh) => { sh.uniforms.uInk = INK.u; sh.uniforms.uAsp = INK.asp; sh.uniforms.uQ = { value: q };
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 snormal;\nuniform float uInk;\nuniform float uAsp;\nuniform float uQ;")
        .replace("#include <project_vertex>", "#include <project_vertex>\n{ vec3 sn = normalize(normalMatrix * snormal); vec4 cn = projectionMatrix * vec4(sn, 0.0); vec2 d = vec2(cn.x * uAsp, cn.y); float l = length(d);\n  if (l > 1e-5) { d /= l; float k = uInk * uQ * clamp(14.0 / max(gl_Position.w, 0.01), 0.45, 1.0); gl_Position.xy += vec2(d.x / uAsp, d.y) * 2.0 * k * gl_Position.w; } }"); };
    m.customProgramCacheKey = () => "lineink"; hullMats.set(key, m); return m; };
  const addSN = (g) => { if (g.attributes.snormal) return; if (!g.attributes.normal) g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, acc = new Map(), keys = [];
    for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) * 2000) + "," + Math.round(p.getY(i) * 2000) + "," + Math.round(p.getZ(i) * 2000); keys.push(k);
      const a = acc.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); acc.set(k, a); }
    const out = new Float32Array(p.count * 3); keys.forEach((k, i) => { const a = acc.get(k), l = Math.hypot(a[0], a[1], a[2]) || 1; out[i * 3] = a[0] / l; out[i * 3 + 1] = a[1] / l; out[i * 3 + 2] = a[2] / l; });
    g.setAttribute("snormal", new THREE.BufferAttribute(out, 3)); };
  const inkify = (o, q = 1) => { if (!q || o.isInstancedMesh) return; const m = o.material; if (!Array.isArray(m) && (m.side !== THREE.FrontSide || (m.transparent && m.opacity < 1) || m.isMeshBasicMaterial)) return;
    const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); addSN(g);
    const f = Math.max(0.3, Math.min(1, g.boundingSphere.radius / 0.3)) * q, h = new THREE.Mesh(g, hullMat(Math.round(f * 20) / 20, m));
    h.userData.nd = "hide"; Object.defineProperty(h.userData, "grip", { get: () => o.userData.grip, enumerable: true }); h.castShadow = false; h.receiveShadow = false; h.raycast = () => {}; o.add(h); o.userData.hull = h; };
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
  const mesh = (geo, m, p = [0, 0, 0], par = null, cast = true, ink = INKPX) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; o.userData.nd = "world"; if (par) par.add(o); inkify(o, ink); return o; };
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
    const wide = expr === "scream" || expr === "whee" ? 1 : 0, shut = expr === "happy" || expr === "laugh" || expr === "yawn", smirk = expr === "smirk";
    const open = blink > 0.5 ? 0 : blink > 0.2 ? 0.45 : shut ? 0.08 : wide ? 1.0 : sad ? 0.82 : smirk ? 0.8 : 0.95;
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
      else { const smile = expr === "smile" || expr === "happy" ? 12 : expr === "tearsmile" ? 7 : expr === "soft" ? 4 : sad ? -5 : 3, wd = expr === "smile" || expr === "happy" ? 19 : 15;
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

  // ---- a person = the soft rig + line-art extras (Mr. Pruitt's towel)
  function person(o) { const c = person0(o), k = c.k;
    if (o.towel) { const tm = mat("#f4efe6", 0.9, { map: tex(cv(256, 256, (x) => { x.fillStyle = "#f4efe6"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#3a332e"; for (const y of [40, 60, 196, 216]) x.fillRect(0, y, 256, 8); })) });
      c.towel = new THREE.Group(); c.headG.add(c.towel);
      const dome = mesh(new THREE.SphereGeometry(0.2 * k, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.42), tm, [0, 0.06 * k, -0.02 * k], c.towel); dome.scale.set(1.02, 0.85, 1.05); dome.rotation.x = -0.25;
      for (const sd of [-1, 1]) { const fl = mesh(rbox(0.03 * k, 0.3 * k, 0.24 * k, 0.012 * k), tm, [sd * 0.2 * k, -0.08 * k, -0.06 * k], c.towel); fl.rotation.z = sd * 0.1; }
      mesh(rbox(0.3 * k, 0.26 * k, 0.03 * k, 0.012 * k), tm, [0, -0.06 * k, -0.2 * k], c.towel); }
    return c; }
  const FACE = (o = {}) => ({ skin: "#f7f0e6", iris: "#3a332e", irisLo: "#8f877f", lash: "#1f1a17", brow: "#3b3430", lip: "#7a6a62", ink: true, ...o });
  const SK = "#f7f0e6";
  const girl = person({ h: 1.6, body: "#ebe5da", legs: "#5b5550", sleeve: "#ebe5da", skin: SK, shoe: "#f2ede4", face: FACE(), hair: "bob", hairC: "#3b3430", hairIn: "#2a2420" }); CH.mgirl = girl;
  const eli = person({ h: 1.76, body: "#f2ede3", coat: "#8f8780", sleeve: "#8f8780", legs: "#6c655f", skin: SK, shoe: "#2f2a27", face: FACE({ man: true }), hair: "short", hairC: "#2f2a27" }); CH.meli = eli;
  const tyler = person({ h: 1.72, body: "#bdb5aa", legs: "#4e4944", sleeve: "#bdb5aa", skin: SK, shoe: "#efeae1", face: FACE({ man: true }), hair: "cap", hairC: "#3a3430", capC: "#5d5651" }); CH.mtyler = tyler;
  const pruitt = person({ h: 1.68, body: "#e7e1d6", coat: "#a89f94", buttons: "#f3eee6", sleeve: "#a89f94", legs: "#7a736c", skin: SK, shoe: "#4a433e", face: FACE({ man: true, mustache: "#efebe5", brow: "#d8d2ca", old: 1 }), hair: "short", hairC: "#eeeae4", glasses: "#4a433e", towel: true, hunch: 0.08 }); CH.mpruitt = pruitt;
  const wife = person({ h: 1.6, body: "#ddd5c9", coat: "#b7aea2", sleeve: "#b7aea2", skirt: "#8a827a", legs: "#e8dfd2", skin: SK, shoe: "#5a534d", face: FACE({ brow: "#d8d2ca", old: 1 }), hair: "bun", hairC: "#efebe5", glasses: "#4a433e", pearls: true, hunch: 0.04 }); CH.mwife = wife;
  const gma = person({ h: 1.56, body: "#f1ece4", coat: "#cfc6ba", sleeve: "#cfc6ba", buttons: "#3b3430", skirt: "#7d766f", legs: "#e8dfd2", skin: SK, shoe: "#4a433e", face: FACE({ brow: "#d8d2ca", old: 1 }), hair: "bun", hairC: "#f2efe9", glasses: "#4a433e", hunch: 0.05 }); CH.mgma = gma;
  const marco = person({ h: 1.78, body: "#d2cbc0", coat: "#3d3733", sleeve: "#3d3733", legs: "#8a837b", skin: SK, shoe: "#efeae1", face: FACE({ man: true }), hair: "short", hairC: "#24201d" }); CH.mmarco = marco;
  const CROWD = [["short", "#3a3430", 1.74, "#c9c1b6", "#56504a", 1], ["cap", "#2f2a27", 1.7, "#e4ddd2", "#6b645e", 1], ["bob", "#4a423c", 1.62, "#d8d0c4", "#5b5550", 0], ["short", "#5a524b", 1.77, "#b0a89e", "#3f3a36", 1],
    ["bun", "#3b3430", 1.6, "#ece6dc", "#7a736c", 0], ["cap", "#3a3430", 1.73, "#a79f95", "#5d5651", 1], ["bob", "#2a2420", 1.58, "#c4bcb1", "#4e4944", 0], ["short", "#2f2a27", 1.8, "#e9e3d8", "#6c655f", 1], ["short", "#6a625a", 1.69, "#d5cdc2", "#4a4540", 1]]
    .map(([hair, hairC, h, body, legs, man], i) => { const c = person({ h, body, legs, sleeve: body, skin: SK, shoe: i % 2 ? "#efeae1" : "#3a3430", face: FACE({ man: !!man }), hair, hairC, hairIn: "#2a2420", capC: i % 3 ? "#5d5651" : "#8a837b" }); CH["mc" + i] = c; return c; });
  const ALL = [girl, eli, tyler, pruitt, wife, gma, marco, ...CROWD];
  const G2 = { H: null };

  // =========================================================================================== paper textures
  const paperT = (base, rep, seed, fib = 0.05) => tex(cv(256, 256, (x) => { x.fillStyle = base; x.fillRect(0, 0, 256, 256); const q = rng(seed);
    for (let i = 0; i < 900; i++) { x.fillStyle = q() < 0.5 ? `rgba(90,80,70,${fib * q()})` : `rgba(255,255,250,${0.3 * q()})`; x.fillRect(q() * 256, q() * 256, 1 + q() * 2, 1 + q() * 2); }
    x.strokeStyle = "rgba(90,80,70,0.06)"; x.lineWidth = 1; for (let i = 0; i < 40; i++) { const a = q() * 256, b = q() * 256; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (q() - 0.5) * 40, b + (q() - 0.5) * 40); x.stroke(); } }), true, rep);
  // hatching (an ink-drawn lawn / road texture): short pen strokes
  const hatchT = (base, rep, seed, n, a = 0.22, len = 14, ang = 1.1) => tex(cv(256, 256, (x) => { x.fillStyle = base; x.fillRect(0, 0, 256, 256); const q = rng(seed);
    x.strokeStyle = `rgba(43,37,33,${a})`; x.lineCap = "round"; x.lineWidth = 1.6; for (let i = 0; i < n; i++) { const u = q() * 256, v = q() * 256, d = len * (0.6 + q() * 0.6); x.beginPath(); x.moveTo(u, v); x.lineTo(u + Math.cos(ang) * d * 0.35, v - Math.sin(ang) * d); x.stroke(); } }), true, rep);
  const brickT = (base, rep) => tex(cv(256, 256, (x) => { x.fillStyle = base; x.fillRect(0, 0, 256, 256); x.strokeStyle = "rgba(43,37,33,0.32)"; x.lineWidth = 2;
    for (let r = 0; r < 8; r++) { x.beginPath(); x.moveTo(0, r * 32); x.lineTo(256, r * 32); x.stroke(); for (let c = 0; c < 4; c++) { const u = c * 64 + (r % 2) * 32; x.beginPath(); x.moveTo(u, r * 32); x.lineTo(u, r * 32 + 32); x.stroke(); } } }), true, rep);
  // a sign / note painted on paper with an ink border
  const signT = (w, h, draw, bg = "#f8f3e9") => tex(cv(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = "#2b2521"; g.lineWidth = Math.max(6, w / 90); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); draw(g); }));
  // the tally wall: DAY 212 + chalk tally marks (5-gates), drawn on the cream brick
  const tallyT = signT(1024, 640, (g) => { g.fillStyle = "#f8f3e9"; g.fillRect(8, 8, 1008, 624);
    ink(g, `150px ${HEAD}`, "#2b2521", "DAY 212", 512, 120, "center", 900);
    g.strokeStyle = "#2b2521"; g.lineCap = "round"; g.lineWidth = 7; const q = rng(212); let n = 0;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9 && n < 42; c++, n++) { const x0 = 70 + c * 100, y0 = 240 + r * 76;
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + i * 16 + (q() - 0.5) * 3, y0); g.lineTo(x0 + i * 16 + (q() - 0.5) * 4, y0 + 52); g.stroke(); }
      g.beginPath(); g.moveTo(x0 - 8, y0 + 44); g.lineTo(x0 + 60, y0 + 8); g.stroke(); }
    g.lineWidth = 7; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(770 + i * 16, 544); g.lineTo(770 + i * 16, 596); g.stroke(); } }, "#f8f3e9");
  const sorryT = signT(512, 768, (g) => { ink(g, `92px ${HEAD}`, "#2b2521", "SORRY", 256, 110, "center", 440); ink(g, `92px ${HEAD}`, "#2b2521", "LINE", 256, 210, "center", 440);
    g.strokeStyle = "#2b2521"; g.lineWidth = 8; g.beginPath(); g.moveTo(80, 280); g.lineTo(432, 280); g.stroke();
    ink(g, `300px ${HEAD}`, "#2b2521", "31", 256, 470, "center", 440); ink(g, `600 46px ${BODY}`, "#2b2521", "boys · this way", 256, 668, "center", 440); });
  const schoolT = signT(1024, 256, (g) => ink(g, `170px ${HEAD}`, "#2b2521", "SCHOOL", 512, 132, "center", 940));
  const busT = signT(256, 256, (g) => { g.fillStyle = "#2b2521"; g.beginPath(); g.arc(128, 128, 100, 0, 7); g.fill(); ink(g, `110px ${HEAD}`, "#f8f3e9", "BUS", 128, 132, "center", 180); });
  // Mr. Pruitt's calendar: JUNE 1981, the 14th circled ("ANNIVERSARY"), never turned since
  const calT = signT(560, 760, (g) => { g.fillStyle = "#2b2521"; g.fillRect(0, 0, 560, 150); ink(g, `110px ${HEAD}`, "#f8f3e9", "JUNE 1981", 280, 80, "center", 520);
    g.save(); g.translate(280, 222); g.rotate(-0.08); ink(g, `70px ${HEAD}`, "#2b2521", "ANNIVERSARY!!", 0, 0, "center", 500); g.restore();
    ink(g, `330px ${HEAD}`, "#2b2521", "14", 280, 470, "center", 400);
    g.strokeStyle = "#2b2521"; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.ellipse(280, 468, 190, 168, -0.06, 0.2, Math.PI * 2.08); g.stroke();
    ink(g, `600 54px ${BODY}`, "#2b2521", "SUNDAY", 280, 690, "center", 500); });
  // Tyler's phone (480 x 960): a chat left on read + the weather banner
  const phoneT = tex(cv(480, 960, (g) => { g.fillStyle = "#2b2521"; g.fillRect(0, 0, 480, 960); g.fillStyle = "#f8f3e9"; g.beginPath(); g.roundRect(18, 18, 444, 924, 40); g.fill();
    g.fillStyle = "#2b2521"; g.beginPath(); g.roundRect(34, 46, 412, 190, 26); g.fill();   // the banner
    g.strokeStyle = "#f8f3e9"; g.lineWidth = 7; g.beginPath(); g.arc(96, 120, 24, Math.PI, 0); g.arc(132, 128, 18, Math.PI * 1.2, Math.PI * 0.2); g.lineTo(72, 146); g.arc(78, 132, 14, Math.PI * 0.5, Math.PI * 1.4); g.stroke();
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(78 + i * 18, 168); g.lineTo(72 + i * 18, 190); g.stroke(); }
    ink(g, `56px ${HEAD}`, "#f8f3e9", "DRIZZLE: 3 DAYS", 170, 112, "left", 260); ink(g, `600 34px ${BODY}`, "#f8f3e9", "just you, Tyler", 172, 180, "left", 260);
    ink(g, `600 40px ${BODY}`, "#2b2521", "Maya", 240, 300, "center"); g.fillStyle = "rgba(43,37,33,0.25)"; g.fillRect(34, 336, 412, 3);
    g.fillStyle = "#e4ddd1"; g.beginPath(); g.roundRect(46, 380, 330, 160, 34); g.fill(); g.strokeStyle = "#2b2521"; g.lineWidth = 4; g.stroke();
    ink(g, `600 44px ${BODY}`, "#2b2521", "do you still", 74, 432, "left", 290); ink(g, `600 44px ${BODY}`, "#2b2521", "like me?", 74, 490, "left", 290);
    ink(g, `90px ${HEAD}`, "#2b2521", "Read", 420, 640, "right"); ink(g, `600 40px ${BODY}`, "#2b2521", "2:14 AM", 420, 712, "right");
    g.fillStyle = "#e4ddd1"; g.beginPath(); g.roundRect(46, 820, 388, 80, 40); g.fill(); g.stroke(); ink(g, `600 34px ${BODY}`, "rgba(43,37,33,0.55)", "Message...", 80, 860, "left"); }));
  // the umbrella canopy (lathe uv: u around, v along the profile; outer skin v 0..0.5): red panels, ink seams; dented = 4 ink dents near the top
  const UMBR = "#d6382e";
  const umbT = (dents) => tex(cv(1024, 512, (g) => { g.fillStyle = UMBR; g.fillRect(0, 0, 1024, 512); g.strokeStyle = "#5a1712"; g.lineWidth = 5;
    for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
    g.fillStyle = "rgba(90,23,18,0.45)"; g.fillRect(0, 236, 1024, 40);
    if (dents) { g.strokeStyle = "#2b2521"; g.lineCap = "round"; g.lineWidth = 9; for (const [u, v] of [[160, 70], [430, 110], [610, 60], [880, 130]]) {
      g.fillStyle = "rgba(60,14,10,0.55)"; g.beginPath(); g.ellipse(u, v, 34, 22, 0, 0, 7); g.fill(); g.beginPath(); g.arc(u, v + 6, 30, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } } }));
  const UMB_T = umbT(false), UMB_TD = umbT(true);
  const waterT = tex(cv(256, 256, (x) => { x.fillStyle = "#d9d3c8"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "rgba(43,37,33,0.5)"; x.lineWidth = 2.5; x.lineCap = "round"; const q = rng(77);
    for (let i = 0; i < 46; i++) { const u = q() * 256, v = q() * 256, w = 16 + q() * 30; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + w / 2, v - 5, u + w, v); x.stroke(); } }), true, [30, 30]);
  const blanketT = tex(cv(256, 256, (x) => { x.fillStyle = "#f5f0e6"; x.fillRect(0, 0, 256, 256); x.fillStyle = "rgba(43,37,33,0.2)"; for (let i = 0; i < 8; i++) { x.fillRect(i * 32, 0, 14, 256); x.fillRect(0, i * 32, 256, 14); }
    x.strokeStyle = "#2b2521"; x.lineWidth = 5; x.strokeRect(3, 3, 250, 250); }));

  // =========================================================================================== the street (x = STX): road, sidewalks, the tally wall, houses, the porch, the flood
  const street = new THREE.Group(); street.position.set(STX, 0, 0); scene.add(street);
  const PAPER = "#f3ede1", LINE = "#2b2521";
  const lawn = mesh(new THREE.BoxGeometry(1100, 1, 520), mat("#ffffff", 1, { map: hatchT("#efe8db", [210, 100], 5, 260, 0.2) }), [150, -0.5, 0], street, false, 0); lawn.userData.ground = true;
  const road = mesh(new THREE.BoxGeometry(20, 0.04, 520), mat("#ffffff", 1, { map: paperT("#e6dfd2", [4, 100], 11, 0.08) }), [0, 0.02, 0], street, false, 0); road.userData.ground = true;
  for (let z = 250; z > -250; z -= 12) mesh(new THREE.BoxGeometry(0.4, 0.02, 5), mat("#2b2521"), [0, 0.05, z], street, false, 0);
  for (const sd of [-1, 1]) { const sw = mesh(new THREE.BoxGeometry(6, SW, 520), mat("#ffffff", 1, { map: paperT("#f1ebdf", [6, 520 / 6], 12 + sd, 0.05) }), [sd * 13.1, SW / 2, 0], street, false, 0); sw.userData.ground = true;
    for (let z = 250; z > -250; z -= 6) mesh(new THREE.BoxGeometry(5.6, 0.01, 0.06), mat("#8a8178"), [sd * 13.1, SW + 0.006, z], street, false, 0);
    mesh(new THREE.BoxGeometry(0.36, SW + 0.04, 520), mat("#e6dfd2"), [sd * 10.2, (SW + 0.04) / 2, 0], street, false); }
  const roofG = (w, rh, d) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, rh); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const WIN = mat("#d9d2c6"), FRAME = mat("#f8f3e9"), DOOR = mat("#a39b91");
  // a house: front face at x = fx (facing the road), z0..z1, height h
  const house = (sd, z0, z1, h, col, roof, fx = sd < 0 ? -26 : 26, wins = true) => { const d = Math.abs(z0 - z1), cz = (z0 + z1) / 2, cx = fx + sd * 9;
    const b = mesh(new THREE.BoxGeometry(18, h, d), mat(col), [cx, h / 2, cz], street); b.userData.kind = "building";
    const r = mesh(roofG(d + 1.6, 6.5, 19.5), mat(roof, 1, { map: hatchT(roof, [3, 2], 30 + z0, 120, 0.28, 10, 0.2) }), [cx, h, cz], street); r.rotation.y = Math.PI / 2;
    if (wins) for (let i = 0; i < Math.floor(d / 6); i++) { const z = Math.min(z0, z1) + 3 + i * 6; if (Math.abs(z - cz) < 2.4) continue;
      for (const y of [3.6, 8.6]) { if (y > h - 2) continue; mesh(new THREE.BoxGeometry(0.3, 2.6, 2.4), FRAME, [fx - sd * 0.12, y, z], street); mesh(new THREE.BoxGeometry(0.32, 2.1, 1.9), WIN, [fx - sd * 0.14, y, z], street);
        mesh(new THREE.BoxGeometry(0.34, 2.1, 0.08), FRAME, [fx - sd * 0.15, y, z], street); } }
    if (wins) { mesh(new THREE.BoxGeometry(0.3, 6.4, 3.0), FRAME, [fx - sd * 0.1, 3.2, cz], street); mesh(new THREE.BoxGeometry(0.34, 5.8, 2.4), DOOR, [fx - sd * 0.14, 2.9, cz], street); } };
  const HC = ["#f3ede1", "#ebe4d6", "#f6f1e7", "#e7e0d3"], RC = ["#cfc6b8", "#bdb4a7", "#d8d0c3"];
  for (let i = 0, z = 240; z > -240; i++, z -= 26) { if (!(z < 128 && z > -12) && !(z < -62 && z > -98)) house(1, z, z - 22, 11 + (i % 3) * 2, HC[i % 4], RC[i % 3]); house(-1, z - 4, z - 24, 11 + ((i + 1) % 3) * 2, HC[(i + 2) % 4], RC[(i + 1) % 3]); }
  // the tally wall (hook spot): a cream brick wall behind the sidewalk, x 17.6 (front), z -14..14, with the DAY 212 tally at head height
  mesh(new THREE.BoxGeometry(1.2, 9.6, 30), mat("#ffffff", 1, { map: brickT("#f1eadd", [8, 2.4]) }), [18.2, 4.8, 0], street).userData.kind = "building";
  mesh(new THREE.BoxGeometry(1.5, 0.5, 30.4), mat("#e6dfd2"), [18.2, 9.85, 0], street);
  plane(2.4, 1.5, mat("#ffffff", 1, { map: tallyT }), [17.58, 6.0, 2.2], street, -Math.PI / 2).receiveShadow = false;
  // trees + lamp posts along the sidewalks (never at an action spot)
  const tree = (x, z, s = 1) => { mesh(new THREE.CylinderGeometry(0.3 * s, 0.42 * s, 6 * s, 14), mat("#d9d1c4"), [x, 3 * s, z], street);
    for (const [a, b, c, r] of [[0, 8.0, 0, 3.0], [-1.7, 7.0, 0.5, 2.2], [1.8, 7.2, -0.3, 2.3], [0.2, 9.6, 0.3, 2.0]]) mesh(new THREE.SphereGeometry(r * s, 22, 16), mat("#ffffff", 1, { map: hatchT("#ece5d7", [2, 2], 40 + Math.round(a * 10), 90, 0.25, 10, 2.4) }), [x + a * s, b * s, z + c * s], street); };
  for (const [x, z] of [[-21, -60], [-21, -20], [-21, 24], [-21, 70], [-21, 130], [-21, -130], [21.5, -40], [21.5, 140], [21.5, -170]]) tree(x, z);
  const lamp = (x, z) => { mesh(new THREE.CylinderGeometry(0.14, 0.2, 11, 12), mat("#5a534d"), [x, SW + 5.5, z], street); mesh(rbox(1.6, 0.4, 0.6, 0.15), mat("#5a534d"), [x + 0.7, SW + 11, z], street); };
  for (const z of [-60, -27, 30, 60, 90, -100, -140, 150]) lamp(10.9, z);
  // Mr. Pruitt's porch (z -86..-72): deck top 0.9, house front x 24, the calendar by the door
  const PD = 0.9;
  const deck = mesh(new THREE.BoxGeometry(7.6, PD, 14), mat("#ffffff", 1, { map: tex(cv(256, 256, (x) => { x.fillStyle = "#e6ddcf"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "rgba(43,37,33,0.35)"; x.lineWidth = 3; for (let i = 0; i < 256; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); } }), true, [2, 4]) }), [20.2, PD / 2, -79], street, false);
  deck.userData.ground = true;
  { const st = mesh(new THREE.BoxGeometry(1.2, PD / 2, 5), mat("#e0d7c9"), [15.8, PD / 4, -79], street, false); st.userData.ground = true; }
  mesh(new THREE.BoxGeometry(18, 13, 26), mat("#efe8dc"), [33, 6.5, -79], street).userData.kind = "building";
  { const r = mesh(roofG(27.6, 6.5, 19.5), mat("#c9c0b2", 1, { map: hatchT("#c9c0b2", [3, 2], 61, 120, 0.28, 10, 0.2) }), [33, 13, -79], street); r.rotation.y = Math.PI / 2; }
  mesh(new THREE.BoxGeometry(0.3, 6.6, 3.2), FRAME, [23.92, PD + 3.3, -75.2], street); mesh(new THREE.BoxGeometry(0.34, 6.0, 2.6), DOOR, [23.88, PD + 3.0, -75.2], street);
  for (const z of [-84, -71]) { mesh(new THREE.BoxGeometry(0.3, 3.0, 3.0), FRAME, [23.92, 6.2, z], street); mesh(new THREE.BoxGeometry(0.32, 2.5, 2.5), WIN, [23.9, 6.2, z], street); }
  mesh(new THREE.BoxGeometry(8.2, 0.35, 15), mat("#ece5d9"), [20.2, 10.8, -79], street);   // porch roof
  for (const z of [-85.8, -72.2]) mesh(new THREE.CylinderGeometry(0.2, 0.22, 10.6 - PD, 14), mat("#f8f3e9"), [16.8, PD + (10.6 - PD) / 2, z], street);
  plane(1.4, 1.9, mat("#ffffff", 1, { map: calT }), [23.7, 5.35, -81.3], street, -Math.PI / 2).receiveShadow = false;
  mesh(rbox(1.5, 2.0, 0.06, 0.02), mat("#8a8178"), [23.77, 5.35, -81.3], street).rotation.y = -Math.PI / 2;
  // Grandma's flooded drive (z 40..64): the water reaches the curb; her house stands in it
  const flood = mesh(new THREE.BoxGeometry(34, 0.9, 24), mat("#ffffff", 1, { map: waterT }), [27.4, 0.45, 52], street, false); flood.userData.ground = true;
  mesh(new THREE.BoxGeometry(18, 12, 20), mat("#f1eadd"), [40, 6, 52], street).userData.kind = "building";
  { const r = mesh(roofG(21.6, 6.5, 19.5), mat("#bdb4a7", 1, { map: hatchT("#bdb4a7", [3, 2], 62, 120, 0.28, 10, 0.2) }), [40, 12, 52], street); r.rotation.y = Math.PI / 2; }
  for (const z of [46, 58]) { mesh(new THREE.BoxGeometry(0.3, 2.6, 2.4), FRAME, [30.92, 5.0, z], street); mesh(new THREE.BoxGeometry(0.32, 2.1, 1.9), WIN, [30.9, 5.0, z], street); }
  mesh(new THREE.BoxGeometry(0.3, 6.4, 3.0), FRAME, [30.92, 3.2, 52], street); mesh(new THREE.BoxGeometry(0.34, 5.8, 2.4), DOOR, [30.9, 2.9, 52], street);
  { const mb = new THREE.Group(); mb.position.set(14.8, 0.9, 43); street.add(mb); mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.4, 8), mat("#5a534d"), [0, 1.2, 0], mb); mesh(rbox(0.8, 0.7, 1.3, 0.2), mat("#d9d1c4"), [0, 2.6, 0], mb); }
  // the bus stop (z -128..-114): a shelter behind the sidewalk + the BUS sign
  { const bs = new THREE.Group(); bs.position.set(0, 0, -121); street.add(bs);
    mesh(new THREE.BoxGeometry(0.3, 7.4, 9), mat("#e6dfd2"), [19.6, 3.7, 0], bs); mesh(new THREE.BoxGeometry(4.4, 0.3, 9.6), mat("#d5cdc0"), [17.6, 7.55, 0], bs);
    for (const z of [-4.5, 4.5]) mesh(new THREE.BoxGeometry(3.6, 7.4, 0.2), mat("#ece6dc"), [17.6, 3.7, z], bs);
    mesh(new THREE.CylinderGeometry(0.1, 0.1, 9, 8), mat("#5a534d"), [15.6, SW + 4.5, 5.6], bs); const s = plane(1.6, 1.6, mat("#ffffff", 1, { map: busT }), [15.5, SW + 8.4, 5.6], bs, -Math.PI / 2); }
  // the school gate (z 92..104): two posts + the SCHOOL arch, a fence behind the sidewalk
  { const sg = new THREE.Group(); sg.position.set(0, 0, 98); street.add(sg);
    for (const z of [-6.2, 6.2]) mesh(rbox(1.2, 10.4, 1.2, 0.1), mat("#e6dfd2"), [17.4, 5.2, z], sg);
    mesh(rbox(1.0, 1.9, 13.6, 0.1), mat("#f8f3e9"), [17.4, 10.6, 0], sg); plane(12.2, 1.6, mat("#ffffff", 1, { map: schoolT }), [16.88, 10.6, 0], sg, -Math.PI / 2);
    for (let z = -30; z <= 30; z += 1.2) { if (Math.abs(z) < 6.8) continue; mesh(new THREE.BoxGeometry(0.18, 4.6, 0.18), mat("#5a534d"), [17.4, 2.3, z], sg); }
    for (const y of [1.2, 4.0]) for (const sd of [-1, 1]) mesh(new THREE.BoxGeometry(0.12, 0.18, 23), mat("#5a534d"), [17.4, y, sd * 18.4], sg);
    mesh(new THREE.BoxGeometry(60, 0.02, 40), mat("#ffffff", 1, { map: paperT("#ebe4d7", [10, 8], 21, 0.06) }), [47.4, 0.01, 0], sg, false, 0).userData.ground = true;
    mesh(new THREE.BoxGeometry(22, 14, 30), mat("#efe8dc"), [44, 7, 0], sg).userData.kind = "building";
    for (let i = 0; i < 4; i++) for (const y of [4.6, 10]) { mesh(new THREE.BoxGeometry(0.3, 2.8, 3.6), FRAME, [32.9, y, -10.5 + i * 7], sg); mesh(new THREE.BoxGeometry(0.32, 2.3, 3.1), WIN, [32.88, y, -10.5 + i * 7], sg); } }
  // the sorry line's sign (Monday): an A-frame board on the sidewalk
  { const sb = new THREE.Group(); sb.position.set(15.9, SW, 135.6); sb.rotation.y = -0.15; sb.scale.setScalar(1.0); street.add(sb);
    for (const sd of [-1, 1]) { const pnl = new THREE.Group(); pnl.position.set(0, 0, sd * 0.86); pnl.rotation.x = -sd * 0.3; sb.add(pnl);
      mesh(rbox(1.9, 2.95, 0.1, 0.04), mat("#d9d1c4"), [0, 1.47, 0], pnl); if (sd > 0) plane(1.7, 2.55, mat("#ffffff", 1, { map: sorryT }), [0, 1.5, 0.06], pnl).receiveShadow = false; } }

  // =========================================================================================== the lake (x = LKX): meadow, the lake at z < -16, a dock, far hills, the blanket for 2
  const lake = new THREE.Group(); lake.position.set(LKX, 0, 0); scene.add(lake);
  const mead = mesh(new THREE.BoxGeometry(420, 1, 260), mat("#ffffff", 1, { map: hatchT("#efe9dc", [90, 60], 8, 300, 0.24, 12) }), [0, -0.5, 114], lake, false, 0); mead.userData.ground = true;
  const water = mesh(new THREE.BoxGeometry(420, 1, 400), mat("#ffffff", 1, { map: waterT }), [0, -0.46, -216], lake, false); water.userData.ground = true;
  for (const [x, z, sx, sy] of [[-90, -260, 90, 34], [10, -300, 120, 46], [120, -250, 80, 30], [-200, -300, 110, 40], [220, -310, 120, 44]]) mesh(new THREE.SphereGeometry(1, 30, 16), mat("#e4dccd", 1, { map: hatchT("#e4dccd", [6, 3], 70 + x, 140, 0.18, 12, 0.3) }), [x, -4, z], lake).scale.set(sx, sy, 30);
  { const dk = new THREE.Group(); dk.position.set(9, 0, -16); lake.add(dk); const dm = mat("#ddd3c4");
    mesh(new THREE.BoxGeometry(3.0, 0.3, 12), dm, [0, 0.45, -6], dk).userData.ground = true; for (const [x, z] of [[-1.3, -1], [1.3, -1], [-1.3, -11.5], [1.3, -11.5]]) mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.6, 8), dm, [x, -0.1, z], dk); }
  const ltree = (x, z, s = 1) => { mesh(new THREE.CylinderGeometry(0.34 * s, 0.5 * s, 7 * s, 14), mat("#d9d1c4"), [x, 3.5 * s, z], lake);
    for (const [a, b, c, r] of [[0, 9.0, 0, 3.4], [-2.0, 7.8, 0.5, 2.5], [2.0, 8.2, -0.3, 2.6], [0.2, 11, 0.3, 2.2]]) mesh(new THREE.SphereGeometry(r * s, 22, 16), mat("#ffffff", 1, { map: hatchT("#ebe4d6", [2, 2], 90 + Math.round(a * 10), 90, 0.25, 10, 2.4) }), [x + a * s, b * s, z + c * s], lake); };
  for (const [x, z, s] of [[-16, -10, 1.2], [18, -6, 1.0], [-28, 12, 1.1], [26, 22, 1.2], [-8, 34, 1.0], [12, 40, 1.1], [-40, -4, 1.3], [40, 4, 1.0]]) ltree(x, z, s);
  for (let i = 0; i < 60; i++) { const q = rng(500 + i), x = (q() - 0.5) * 90, z = -14 + q() * 70; if (Math.abs(x) < 9 && z < 14) continue; mesh(new THREE.ConeGeometry(0.1, 0.9, 4), mat("#5a534d"), [x, 0.45, z], lake, false, 0).rotation.z = (q() - 0.5) * 0.5; }
  const BL = [0, 0.02, -7.2];   // the blanket for 2 + a basket + 2 cups
  { const b = mesh(new THREE.BoxGeometry(3.4, 0.04, 3.0), mat("#ffffff", 1, { map: blanketT }), BL, lake, false); b.userData.ground = true;
    mesh(rbox(0.9, 0.6, 0.6, 0.1), mat("#d9cbb4", 1, { map: hatchT("#d9cbb4", [1, 1], 99, 120, 0.4, 8, 0.7) }), [BL[0] - 0.8, 0.34, BL[2] - 0.6], lake);
    for (const [a, c] of [[0.6, 0.5], [1.0, 0.2]]) mesh(lathe([[0, 0], [0.12, 0], [0.15, 0.26], [0, 0.26]], 18), mat("#f8f3e9"), [BL[0] + a, 0.04, BL[2] + c], lake); }

  // =========================================================================================== props
  const G3 = (name) => { const g = new THREE.Group(); g.userData.name = name; g.visible = false; scene.add(g); return g; };
  // Eli's red umbrella (held): origin = the centre of his fist; the handle is the grip; the shaft length is set per frame so the rim clears both heads
  const UMB = G3("umbrella"), UMBM = mat(UMBR, 0.6, { map: UMB_T }), METAL = mat("#5a534d");
  { const gr = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.56, 12), mat("#3b3430"), [0, 0, 0], UMB); gr.userData.grip = true;
    const crook = mesh(new THREE.TorusGeometry(0.17, 0.06, 8, 18, Math.PI), mat("#3b3430"), [0.17, -0.28, 0], UMB); crook.rotation.z = Math.PI; crook.userData.grip = true; }
  const SHAFT = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 10), METAL, [0, 1, 0], UMB);
  const CANOPY = new THREE.Group(); UMB.add(CANOPY);
  const CANM = mesh(lathe([[0, 0.62], [0.5, 0.56], [1.0, 0.42], [1.5, 0.2], [1.95, -0.05], [1.9, -0.02], [1.45, 0.18], [0.97, 0.38], [0.48, 0.51], [0, 0.56]].reverse(), 48), UMBM, [0, 0, 0], CANOPY);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; mesh(new THREE.SphereGeometry(0.05, 8, 6), METAL, [Math.cos(a) * 1.93, -0.06, Math.sin(a) * 1.93], CANOPY); }
  const TIP = mesh(new THREE.ConeGeometry(0.05, 0.3, 10), METAL, [0, 0.77, 0], CANOPY);
  // the closed umbrella on the grass (Friday, after the rain): a furled red cone + shaft + handle, lying along x
  const CUMB = new THREE.Group(); CUMB.position.set(LKX - 0.25, 0, -4.8); CUMB.rotation.y = 1.5; scene.add(CUMB); CUMB.visible = false;
  { const f = mesh(new THREE.ConeGeometry(0.24, 2.6, 16), mat(UMBR, 0.6, { map: UMB_TD }), [0.3, 0.24, 0], CUMB); f.rotation.z = Math.PI / 2;
    const s = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 8), METAL, [-1.45, 0.24, 0], CUMB); s.rotation.z = Math.PI / 2;
    const h = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 10), mat("#3b3430"), [-2.2, 0.24, 0], CUMB); h.rotation.z = Math.PI / 2;
    const c = mesh(new THREE.TorusGeometry(0.17, 0.06, 8, 18, Math.PI), mat("#3b3430"), [-2.45, 0.41, 0], CUMB); c.rotation.z = Math.PI / 2; }
  // the clouds: a few inked, hatched puffs (one per person in a shot)
  const CLM = mat("#ffffff", 1, { map: hatchT("#dcd5ca", [2, 2], 123, 160, 0.3, 9, 0.35) });
  const CL = [0, 1, 2, 3].map((i) => { const g = G3("cloud" + i), q = rng(40 + i);
    for (const [x, y, z, r] of [[0, 0.3, 0, 1.25], [-1.2, 0, 0.2, 0.95], [1.25, 0.05, -0.1, 1.0], [-0.5, 0.75, -0.3, 0.9], [0.6, 0.7, 0.35, 0.85], [-2.0, -0.2, -0.2, 0.6], [2.05, -0.15, 0.2, 0.65], [0.1, 0.05, 0.9, 0.8], [0, 0, -0.9, 0.8]])
      { const o = mesh(new THREE.SphereGeometry(r, 22, 14), CLM, [x + (q() - 0.5) * 0.2, y, z], g, false); o.scale.y = 0.78; o.userData.p0 = o.position.clone(); }
    return g; });
  // rain: one instanced pool of thin ink streaks (not solid: nd hide; the gate ignores them)
  const RAINN = 2600, RAIN = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: "#4a433e", transparent: true, opacity: 0.42, depthWrite: false, fog: true }), RAINN);
  RAIN.userData.nd = "hide"; RAIN.frustumCulled = false; RAIN.count = 0; scene.add(RAIN);
  const DRIPN = 80, DRIP = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: "#4a433e", transparent: true, opacity: 0.5, depthWrite: false, fog: true }), DRIPN);
  DRIP.userData.nd = "hide"; DRIP.frustumCulled = false; DRIP.count = 0; scene.add(DRIP);
  // hail (Tuesday): 30 inked ice balls, a physics shot
  const HAIL = Array.from({ length: 30 }, (_, i) => { const g = G3("hail"); mesh(new THREE.SphereGeometry(0.11 + (i % 3) * 0.015, 14, 10), mat("#fbf8f2"), [0, 0, 0], g); return g; });
  // Tyler's phone: every part is the grip (it lies in his hand); the screen faces the group's +y, its top toward +z
  const PH = G3("phone"); { const b = mesh(rbox(0.25, 0.04, 0.5, 0.015), mat("#3b3430"), [0, 0, 0], PH); b.userData.grip = true;
    const s = mesh(new THREE.PlaneGeometry(0.226, 0.452), new THREE.MeshBasicMaterial({ map: phoneT, toneMapped: true }), [0, 0.025, 0], PH, false, 0); s.rotation.order = "YXZ"; s.rotation.set(-Math.PI / 2, Math.PI, 0); s.userData.grip = true; }
  // Grandma's pole (punting her boat): grip = the part in her fist; the rest goes down into the water
  const POLE = G3("pole"); { const gp = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 10), mat("#cbbfae"), [0, 0, 0], POLE); gp.userData.grip = true;
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 10), mat("#cbbfae"), [0, -0.8, 0], POLE).userData.seg = true; }
  const POLESEG = POLE.children.find((o) => o.userData.seg);
  // Grandma's boat on the flooded drive (long axis along x; bow toward the road)
  const BOAT = new THREE.Group(); BOAT.position.set(STX + 19.4, 0, 52); scene.add(BOAT); const BF = 1.02;
  { const bm = mat("#9d958b"), bm2 = mat("#857d74");
    const fl = mesh(rbox(5.2, 0.22, 1.9, 0.06), bm2, [0, BF - 0.11, 0], BOAT); fl.userData.ground = true;
    for (const sd of [-1, 1]) mesh(rbox(5.4, 0.8, 0.14, 0.05), bm, [0, BF + 0.28, sd * 0.98], BOAT);
    mesh(rbox(0.14, 0.8, 2.1, 0.05), bm, [2.66, BF + 0.28, 0], BOAT); const bow = mesh(new THREE.ConeGeometry(1.05, 1.5, 4, 1), bm, [-3.3, BF + 0.28, 0], BOAT); bow.rotation.set(0, Math.PI / 4, Math.PI / 2); bow.scale.set(0.55, 1, 0.75);
    mesh(rbox(0.5, 0.12, 1.8, 0.04), bm2, [1.7, BF + 0.4, 0], BOAT); }

  // ---- the day label (top of the frame, a cream paper pill with ink letters)
  const DAY = uiPanel(1, 0.22, 1024, 224); DAY.userData.name = "daylabel"; DAY.visible = false;
  const paintDay = (t, a) => { const key = t + a.toFixed(2); if (DAY.userData.key === key) return; DAY.userData.key = key; const g = DAY.userData.P.g; g.clearRect(0, 0, 1024, 224);
    g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `150px ${HEAD}`; { const w = Math.min(960, g.measureText(t).width) + 110; g.fillStyle = "rgba(248,243,233,0.97)"; g.strokeStyle = LINE; g.lineWidth = 9; g.beginPath(); g.roundRect(512 - w / 2, 34, w, 164, 82); g.fill(); g.stroke(); }
    g.fillStyle = LINE; g.fillText(t, 512, 120, 900); g.globalAlpha = 1; DAY.userData.P.tex.needsUpdate = true; };
  // ---- the hook text: WHOSE HEART / DID I BREAK? ("HEART" in the accent red), on the engine's hook panel so the gate reads it
  const paintHook = (m) => { if (m.userData.key === "line-hook") return; m.userData.key = "line-hook"; const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368);
    g.textBaseline = "middle"; g.font = `150px ${HEAD}`; g.lineJoin = "round"; g.lineWidth = 16; g.strokeStyle = LINE;
    const line = (parts, y) => { const ws = parts.map(([t]) => g.measureText(t).width), x0 = 512 - ws.reduce((a, b) => a + b, 0) / 2; let x = x0; g.textAlign = "left";
      parts.forEach(([t, c], i) => { g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); x += ws[i]; }); };
    line([["WHOSE ", "#fbf7ef"], ["HEART", "#e0423a"]], 104); line([["DID I BREAK?", "#fbf7ef"]], 262); m.userData.P.tex.needsUpdate = true; };

  // =========================================================================================== per-shot helpers
  const actors = [UMB, PH, POLE, ...HAIL, ...CL];
  const RN = [], m4 = new THREE.Matrix4(), qI = new THREE.Quaternion(), vP = new V3(), vS = new V3();
  let drips = null;
  const UMBP = { shRZ: 2.0, shRX: -0.2, elR: -0.12 };   // Eli's umbrella arm: raised to the side, the fist above the girl's shoulder
  const ASP = 1080 / 1920;
  const right = (ry) => [Math.cos(ry), 0, -Math.sin(ry)], MP = [STX + 15.0, SW, -146.6];   // Marco
  const GG = {
    ss, ramp,
    reset(f, H) { G2.H = H; for (const o of actors) o.visible = false; DAY.visible = false; CUMB.visible = false; RN.length = 0; drips = null;
      for (const c of ALL) c.gaze = null; UMBM.map = f >= 1000 ? UMB_TD : UMB_T; for (const g of CL) { g.scale.setScalar(1); for (const o of g.children) if (o.userData.p0) o.position.copy(o.userData.p0); } },
    head: (key) => CH[key].headG.getWorldPosition(new V3()).toArray(),
    at: (key) => CH[key].root.position.toArray(),
    // the head as the gate sees it: the box of the head mesh (turned heads = a wider box); hr = half its widest horizontal extent
    hr(key) { const h = CH[key].head; if (!h.geometry.boundingSphere) h.geometry.computeBoundingSphere(); return h.geometry.boundingSphere.radius * h.getWorldScale(new V3()).x * Math.SQRT2; },
    // the distance that keeps every listed head inside the frame (sides at 0.5 +- m) for the whole push-in; never closer than d
    fit(keys, yaw, d, fov, up, push, m = 0.37) { const tH = Math.tan((fov * Math.PI) / 360) * ASP, rx = Math.cos(yaw), rz = -Math.sin(yaw); let lo = 1e9, hi = -1e9, hw = 0;
      for (const k of keys) { const h = GG.head(k), p = h[0] * rx + h[2] * rz; lo = Math.min(lo, p); hi = Math.max(hi, p); hw = Math.max(hw, GG.hr(k)); }
      const D = ((hi - lo) / 2 + hw * 1.15 + 0.15) / (m * 2 * tH) / (1 - push); return Math.max(d, Math.sqrt(Math.max(0, D * D - up * up))); },
    aim(key, yaw, d, fov, sy = 0.4, up = 0, o = {}) { d = GG.fit([key], yaw, d, fov, up, o.push ?? 0.08, 0.4); const h = GG.head(key), dist = Math.hypot(d, up), fh = 2 * dist * Math.tan((fov * Math.PI) / 360), a = GG.at(key);
      return { pos: [h[0] + Math.sin(yaw) * d, h[1] + up, h[2] + Math.cos(yaw) * d], look: [h[0], h[1] - (0.5 - sy) * fh, h[2]], fov, o: { center: [a[0], a[1], a[2]], ...o } }; },
    // several heads: the middle of the outermost ones sits a touch left of centre (clear of the Like/Share column)
    aimN(keys, yaw, d, fov, sy, up, o = {}) { d = GG.fit(keys, yaw, d, fov, up, o.push ?? 0.08); const hs = keys.map(GG.head), rx = Math.cos(yaw), rz = -Math.sin(yaw), pr = hs.map((h) => h[0] * rx + h[2] * rz);
      const lo = Math.min(...pr), hi = Math.max(...pr), av = [0, 1, 2].map((i) => hs.reduce((t, h) => t + h[i], 0) / hs.length), dc = (lo + hi) / 2 - (av[0] * rx + av[2] * rz);
      const dist = Math.hypot(d, up), fh = 2 * dist * Math.tan((fov * Math.PI) / 360), r = GG.at(keys[0]), sx = dc + 0.03 * fh * ASP;
      const h = [av[0] + rx * sx, av[1], av[2] + rz * sx];
      return { pos: [h[0] + Math.sin(yaw) * d, h[1] + up, h[2] + Math.cos(yaw) * d], look: [h[0], h[1] - (0.5 - sy) * fh, h[2]], fov, o: { center: [h[0], r[1], h[2]], ...o } }; },
    aim2(k1, k2, yaw, d, fov, sy, up, o = {}) { return GG.aimN([k1, k2], yaw, d, fov, sy, up, o); },
    cam(f, H, S, sh) {
      const c = sh.cam(f, GG), o = { blur: 1.0, ...(c.o || {}) };
      S.center = o.center || [c.look[0], 0, c.look[2]]; S.shadowR = o.shadowR ?? 24;
      H.move(sh.f0, sh.f1, c.pos, c.look, c.fov, o);
      const MD = { day: ["day", "line"], lake: ["day", "linelake"], flash: ["day", "lineflash"], sun: ["day", "linesun"] }[sh.mood];
      H.mood(MD[0]); S.look = MD[1]; S.motion = false;
      S.grade = { expo: 1.0, sat: 1.0, vig: sh.mood === "flash" ? 0.36 : 0.16, tint: [1, 1, 1] };
      S.bloom = 0; S.bloomT = 1; S.rim = o.rim ?? 0.9; S.fill = o.fill ?? 0.25;
      const [px, , pz] = S.cam.pos, [lx, , lz] = S.cam.look, dx = px - lx, dzz = pz - lz, n = Math.hypot(dx, dzz) || 1, a = o.keyA ?? 0.75, kh = o.keyH ?? 58;
      const kx = (dx / n) * Math.cos(a) - (dzz / n) * Math.sin(a), kz = (dx / n) * Math.sin(a) + (dzz / n) * Math.cos(a);
      S.sunFrom = [kx * 46, kh, kz * 46];
      INK.asp.value = A.camera.aspect || 1080 / 1920;
    },
    hook(f) { const m = W.ov.ephook; G2.H.S.ov.push(() => { paintHook(m); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); A.overlay(m, 0, 0.7, 0.12 * p); }); },
    day(S, f, t, f0) { S.ov.push(() => { paintDay(t, ss(ramp(f, f0, f0 + 5))); A.overlay(DAY, 0, 0.72, 0.075); }); },
    stand(c, pos, ry, p, face, bk = 3) { placeChar(c, pos, ry, p, face, G2.H.blink(bk)); G2.H.feet(c, pos[1]); c.root.updateMatrixWorld(true); },
    // ---- weather
    cloud(i, x, y, z, s = 1, open = 0) { const g = CL[i]; g.position.set(x, y, z); g.scale.setScalar(Math.max(0.001, s)); g.visible = true;
      for (const o of g.children) if (o.userData.p0) o.position.copy(o.userData.p0).multiplyScalar(1 + open * 1.6); G2.H.actor(g); },
    rain(r) { RN.push(r); },
    flush(f) { let k = 0;
      for (const r of RN) { const q = rng(r.seed || 7), H0 = r.y0 - r.gy, sp = r.sp ?? 0.95, len = r.len ?? 1.0;
        for (let i = 0; i < r.n && k < RAINN; i++) { const a = q() * Math.PI * 2, rr = Math.sqrt(q()) * r.r, x = r.x + Math.cos(a) * rr, z = r.z + Math.sin(a) * rr, ph = q();
          let y = r.y0 - ((f * sp + ph * H0) % H0); let lo = r.gy;
          { const du = r.umb ? Math.hypot(x - r.umb.x, z - r.umb.z) : 99; if (du < r.umb?.R) lo = r.umb.y - 0.67 * Math.pow(du / r.umb.R, 1.7); }
          if (y - len < lo) { if (y < lo) continue; }
          const top = Math.min(r.y0, y), bot = Math.max(lo, y - len); if (top - bot < 0.05) continue;
          vP.set(x, (top + bot) / 2, z); vS.set(r.w ?? 0.009, top - bot, r.w ?? 0.009); m4.compose(vP, qI, vS); RAIN.setMatrixAt(k++, m4); } }
      RAIN.count = k; RAIN.instanceMatrix.needsUpdate = true;
      let d = 0; if (drips) { const c = drips, q = rng(31), hd = c.headG.getWorldPosition(new V3()), R = 0.62 * (c.k / 3.5);
        for (let i = 0; i < DRIPN; i++) { const a = q() * Math.PI * 2, from = q() < 0.6 ? 0 : 1, ph = q(), per = 22 + q() * 14, t = ((f + ph * per) % per) / per;
          const sx = from ? hd.x + Math.cos(a) * 0.5 : hd.x + Math.cos(a) * R, sz = from ? hd.z + Math.sin(a) * 0.5 : hd.z + Math.sin(a) * R, sy = from ? hd.y - 1.25 : hd.y - 0.25 - q() * 0.2;
          const y = sy - t * t * 3.2; if (y < 0.4) continue; vP.set(sx, y, sz); vS.set(0.012, 0.12, 0.012); m4.compose(vP, qI, vS); DRIP.setMatrixAt(d++, m4); } }
      DRIP.count = d; DRIP.instanceMatrix.needsUpdate = true; },
    // ---- Eli holds the umbrella: its rim clears both heads; returns the canopy (axis, top, radius)
    holdUmb(c, key) { c.root.updateMatrixWorld(true); const hp = c.R.hand.getWorldPosition(new V3());
      let top = 0; for (const p of [girl, eli]) if (p.root.visible) top = Math.max(top, new THREE.Box3().setFromObject(p.headG).max.y);
      const L = Math.min(3.4, Math.max(1.6, top + 0.5 - hp.y + 0.55));
      SHAFT.scale.y = L - 0.28; SHAFT.position.y = 0.28 + (L - 0.28) / 2; CANOPY.position.y = L - 0.5;
      UMB.position.copy(hp); UMB.rotation.set(0, 0, 0); UMB.userData.holder = key; G2.H.actor(UMB); UMB.updateMatrixWorld(true);
      return { x: hp.x, z: hp.z, y: hp.y + L + 0.12, rim: hp.y + L - 0.55, R: 1.97 }; },
    // ---- the pair: Eli at E (facing ry), the girl 3.2 to his right (his umbrella side), her cloud above, the rain
    pair(f, E0, ry, o = {}) { const E = [E0[0] + (E0[0] > 1000 ? 0 : STX), E0[1], E0[2]], rv = right(ry), Gp = [E[0] + rv[0] * 3.2, E[1], E[2] + rv[2] * 3.2];
      const sh = o.shiver ? 0.025 * Math.sin(f * 2.1) : 0, sn = o.sneeze || 0, s = o.shrug || 0, ch = o.chest || 0;
      eli.gaze = o.eGaze ?? 0.35;
      GG.stand(eli, E, ry, addPose(POSES.idle(f), { ...UMBP, ...(o.eArm || {}), neckY: (o.eTurn ?? 0.22) + sh * 2, neckX: 0.08 + 0.35 * sn, waistX: 0.12 * sn, waistZ: sh, shLZ: -0.04 - sh * 2 }), o.eli || "smile", 2);
      girl.gaze = o.gGaze ?? -0.25;
      GG.stand(girl, Gp, o.gRy ?? ry, addPose(POSES.idle(f + 40), { neckX: -(o.gUp || 0) + 0.06 * ch, neckY: o.gTurn ?? -0.18, neckZ: 0.1 * s,
        shLZ: -0.5 * s, shRZ: 0.5 * s - 0.3 * ch, shLX: -0.25 * s, shRX: -0.25 * s - 0.75 * ch, elL: -1.15 * s, elR: -1.15 * s - 1.55 * ch }), o.girl || "soft", 6);
      const u = GG.holdUmb(eli, "meli"), hg = girl.headG.getWorldPosition(new V3()), cx = Gp[0] + (E[0] - Gp[0]) * 0.4, cz = Gp[2] + (E[2] - Gp[2]) * 0.4;
      const cs = o.cloudS ?? 1, cy = u.y + 1.3 * cs + (o.cloudUp || 0);
      if (cs > 0.01) GG.cloud(0, cx, cy, cz, cs, o.cloudOpen || 0);
      if ((o.rainN ?? 460) > 0) GG.rain({ x: cx, z: cz, y0: cy - 0.4 * cs, r: 2.75 * Math.max(cs, 0.3), n: o.rainN ?? 460, len: 1.3, gy: E[1], umb: u, seed: 3 });
      if (o.drips) drips = eli;
      return { u, Gp, E }; },
    // ---- Tyler (left a girl on read): his phone, a drizzle of his own
    tyler(f) { const T = [STX + 12.8, SW, -42], ry = -Math.PI / 2;
      tyler.gaze = 0.0; GG.stand(tyler, T, ry, addPose(POSES.idle(f), { shRX: -0.62, shRZ: -0.28, elR: -1.45, wrR: 0.1, neckX: 0.42, shLZ: -0.05 }), f > 214 ? "sad" : "soft", 8);
      const hp = tyler.R.hand.getWorldPosition(new V3()); PH.rotation.order = "YXZ"; PH.rotation.set(-0.9, ry - 0.6, 0); PH.updateMatrixWorld(true); PH.position.copy(hp).addScaledVector(new V3(0, 1, 0).applyQuaternion(PH.quaternion), 0.165).addScaledVector(new V3(0, 0, 1).applyQuaternion(PH.quaternion), 0.1); PH.userData.holder = "mtyler"; G2.H.actor(PH); PH.updateMatrixWorld(true);
      const hd = tyler.headG.getWorldPosition(new V3()); GG.cloud(1, hd.x, hd.y + 2.3, hd.z, 0.5); GG.rain({ x: hd.x, z: hd.z, y0: hd.y + 2.0, r: 1.15, n: 140, gy: SW, sp: 0.6, len: 0.45, seed: 9 }); },
    phoneCam(f) { PH.updateMatrixWorld(true); const c = PH.getWorldPosition(new V3()), n = new V3(0, 1, 0).applyQuaternion(PH.quaternion), up = new V3(0, 0, 1).applyQuaternion(PH.quaternion);
      const pos = c.clone().addScaledVector(n, 1.15), look = c.clone().addScaledVector(up, -0.1);
      return { pos: pos.toArray(), look: look.toArray(), fov: 40, o: { push: 0.06, drift: 0.04, keyA: 0.6, center: [c.x, 0, c.z] } }; },
    // ---- Mr. Pruitt (drizzle since 1981, a towel on his head) + his wife, dry, arms crossed
    porch(f, rub) { const P = [STX + 19.3, PD, -80.8], Wp = [STX + 19.5, PD, -77.4];
      const r = rub ? Math.sin(f * 0.5) : 0;
      GG.stand(pruitt, P, -Math.PI / 2, addPose(POSES.idle(f), rub ? { shLX: -2.7, shRX: -2.7, shLZ: 0.18 + 0.05 * r, shRZ: -0.18 - 0.05 * r, elL: -0.85, elR: -0.85, neckX: 0.06 } : { neckX: 0.05 }), rub ? "sad" : "soft", 4);
      wife.gaze = -0.9; GG.stand(wife, Wp, -Math.PI / 2 - 0.42, addPose(POSES.idle(f + 20), { shLX: -0.3, shRX: -0.3, shLY: 0.95, shRY: -0.95, shLZ: 0.12, shRZ: -0.12, elL: -1.65, elR: -1.75, neckY: -0.25 }), "smirk", 12);
      const hd = pruitt.headG.getWorldPosition(new V3()); GG.cloud(1, hd.x, hd.y + 2.15, hd.z, 0.45); GG.rain({ x: hd.x, z: hd.z, y0: hd.y + 1.9, r: 1.05, n: 160, gy: PD, sp: 0.75, len: 0.6, seed: 13 }); },
    // ---- Grandma (40 proposals): punting her boat across her flooded drive under a big storm
    boat(f) { const B = [STX + 19.6, BF, 52], ry = -Math.PI / 2, pu = Math.sin(f * 0.06);
      gma.gaze = -0.2; GG.stand(gma, B, ry, addPose(POSES.idle(f), { shRX: -0.45 - 0.15 * pu, shRZ: 0.32, elR: -0.7, wrR: 0.1, shLX: -0.2, elL: -0.5, neckY: 0.12 }), f > 469 ? "smile" : "soft", 5);
      const hp = gma.R.hand.getWorldPosition(new V3()), tilt = 0.42, len = (hp.y - 1.0) / Math.cos(tilt);
      POLESEG.scale.y = len - 0.3; POLESEG.position.y = -0.3 - (len - 0.3) / 2;
      POLE.rotation.order = "YXZ"; POLE.rotation.set(0, ry, tilt); POLE.position.copy(hp); POLE.userData.holder = "mgma"; G2.H.actor(POLE);
      const hd = gma.headG.getWorldPosition(new V3()); GG.cloud(1, hd.x - 0.4, hd.y + 3.0, hd.z, 1.15); GG.rain({ x: hd.x - 0.4, z: hd.z, y0: hd.y + 2.6, r: 3.4, n: 700, gy: 0.9, sp: 1.1, len: 1.4, seed: 21 }); },
    // ---- the lake, day 1: Eli alone at the blanket for 2
    lake1(f) { eli.gaze = 0; GG.stand(eli, [LKX + 1.2, 0, -5.4], 0.08, addPose(POSES.idle(f), f > 540 ? POSES.wave(f) : {}), f > 560 ? "happy" : "smile", 2); },
    friends(f) { const w = 1 - ss(ramp(f, 600, 614)), ph = f * 0.42, step = (1 - ss(ramp(f, 589, 614))) * 1.2;
      girl.gaze = 0; GG.stand(girl, [LKX + 0.4, 0, 3.6 + step], Math.PI, addPose(POSES.idle(f), POSES.walk(ph, w)), "happy", 6);
      const SPOT = [[-2.7, 6.4], [-1.15, 6.5], [1.5, 6.3], [3.5, 6.4], [-1.8, 9.6], [0.4, 9.7], [2.6, 9.6], [-0.7, 12.8], [1.5, 12.9]];   // a crane shot: rows 2.5 apart, staggered (no one hides anyone)
      CROWD.forEach((c, i) => GG.stand(c, [LKX + SPOT[i][0], 0, SPOT[i][1] + step], Math.PI + (i % 2 ? 0.08 : -0.08), addPose(POSES.idle(f + i * 13), POSES.walk(ph + i, w)), i % 3 ? "smile" : "happy", 10 + i * 7));
      const b = ss(ramp(f, 612, 626)); if (b > 0.01) { const hd = girl.headG.getWorldPosition(new V3()); GG.cloud(0, hd.x, hd.y + 2.2, hd.z + 0.7, 0.46 * b); if (f > 616) GG.rain({ x: hd.x, z: hd.z + 0.7, y0: hd.y + 2.0, r: 0.9, n: 26, gy: 0, sp: 0.8, len: 0.5, seed: 5 }); } },
    // ---- Thursday, the list-back: day 1 again, the 9 friends standing between her and Eli
    crowded(f) { girl.gaze = 0; GG.stand(girl, [LKX - 1.3, 0, -0.8], Math.PI, POSES.idle(f), "happy", 6);
      eli.gaze = 0; GG.stand(eli, [LKX - 1.2, 0, -12.4], 0, POSES.idle(f + 30), "soft", 2);
      const SPOT = [[-2.8, -3.0], [0.2, -3.2], [3.0, -2.9], [-1.4, -5.6], [1.6, -5.8], [-3.0, -8.2], [0.0, -8.4], [2.9, -8.1], [1.4, -10.6]];
      CROWD.forEach((c, i) => GG.stand(c, [LKX + SPOT[i][0], 0, SPOT[i][1]], (i % 2 ? 1 : -1) * (Math.PI / 2 - 0.2), POSES.idle(f + i * 11), i % 3 ? "smile" : "laugh", 10 + i * 7)); },
    // ---- Monday: the sorry line (she bows to the first boy; Eli holds the umbrella over her)
    queue(f) { const bow = ss(ramp(f, 784, 796)) * (1 - ss(ramp(f, 826, 840)));
      const r = GG.pair(f, [10.8, SW, 126], 0, { girl: bow > 0.3 ? "sad" : "soft", eli: "smile", gTurn: 0, eTurn: 0.35, eArm: { shRX: 0.3 } });   // the umbrella a little behind her: from the crane in front her face stays in view
      GG.stand(girl, r.Gp, 0, addPose(POSES.idle(f + 40), { waistX: 0.62 * bow, neckX: 0.25 * bow, shLX: 0.1 * bow, shRX: 0.1 * bow }), bow > 0.3 ? "sad" : "soft", 6);
      // the line zigzags over 3 columns so from the crane no boy hides another (we see their backs, her face)
      const LINE = [[15.4, 130.2], [12.4, 132.2], [13.9, 134.8], [11.0, 137.4]];
      [0, 1, 3, 5].forEach((ci, i) => { const c = CROWD[ci]; c.gaze = 0; GG.stand(c, [STX + LINE[i][0], SW, LINE[i][1]], Math.PI + [-0.3, 0.2, -0.1, 0.15][i], POSES.idle(f + i * 17), i === 0 ? "soft" : i % 2 ? "smile" : "soft", 9 + i * 7); }); },
    // ---- Tuesday: Marco (cute?), then hail from her cloud (physics: the hail bounces off the canopy and the sidewalk)
    marco(f, hail, S) { const dent = f >= 1023, r = GG.pair(f, [12.4, SW, -152], -Math.PI / 2, { girl: hail ? (f < 1008 ? "scream" : "sad") : "happy", eli: hail ? (f < 1008 ? "scream" : "sad") : "sad", gTurn: hail ? 0 : 0.55, eTurn: hail ? 0.2 : 0.5, gGaze: hail ? -0.2 : 0.6, eGaze: 0.6, rainN: dent ? 0 : hail ? 620 : 460, cloudS: dent ? 0 : 1, cloudUp: hail ? 2.2 : 0 });
      marco.gaze = 0.2; const duck = hail ? ss(ramp(f, 985, 995)) : 0;
      GG.stand(marco, MP, -2.05, addPose(POSES.idle(f), { shLX: -2.5 * duck, shRX: -2.5 * duck, elL: -1.4 * duck, elR: -1.4 * duck, shLZ: 0.2 * duck, shRZ: -0.2 * duck, neckX: 0.15 * duck }), hail ? "scream" : "smirk", 4);
      if (!hail) return;
      // the hail is born just under her (raised) cloud: some on the canopy, the rest around it (a ball waiting for its start time is hidden).
      // The physics floor sits 0.15 over the sidewalk: a ball landing at speed (~20/s) sinks up to 0.18 into it for 1 step (1/120 s), so never more than 0.03 into the stone.
      const u = r.u, q = rng(983), bodies = [], avoid = [r.E, r.Gp, MP], cb = u.y + 1.3 + 2.2 - 1.05, pt = (f - 978) / 30;
      HAIL.forEach((h, i) => { let x, z, ok = false; const y = cb - (i % 3) * 0.12;
        for (let t = 0; t < 80 && !ok; t++) { const a = q() * Math.PI * 2, rr = i < 9 ? Math.sqrt(q()) * 1.4 : 2.35 + q() * 1.1; x = u.x + Math.cos(a) * rr; z = u.z + Math.sin(a) * rr;
          ok = i < 9 || (x > STX + 10.6 && x < STX + 15.8 && avoid.every((p) => Math.hypot(x - p[0], z - p[2]) > 1.7)); }
        const st = i < 9 ? i * 0.07 : 0.1 + (i - 9) * 0.045;
        h.position.set(x, y, z); h.rotation.set(0, 0, 0); h.visible = pt >= st; if (h.visible) G2.H.actor(h); h.updateMatrixWorld(true);
        bodies.push({ obj: h, mass: 0.05, shape: "sphere", vel: [0, -2, 0], start: st, bounce: 0.3, friction: 0.9 }); });
      S.physics = { id: "lab3-hail", ground: SW + 0.15, colliders: [CANM], bodies }; S.pt = pt; },
    dentCam(f) { CANOPY.updateMatrixWorld(true); const c = CANOPY.getWorldPosition(new V3()); const top = c.y + 0.62;
      return { pos: [c.x - 0.2, top + 7.4, c.z + 2.0], look: [c.x, top - 0.4, c.z + 0.1], fov: 40, o: { push: 0.1, drift: 0.3, keyA: 0.6, center: [c.x, 0, c.z] } }; },
    marcoYawn(f) { const y = ss(ramp(f, 1290, 1300)) * (1 - ss(ramp(f, 1318, 1328)));
      marco.gaze = 0; GG.stand(marco, MP, -Math.PI / 2 + 0.2, addPose(POSES.idle(f), { shLZ: -2.2 * y, shRZ: 2.2 * y, elL: -0.5 * y, elR: -0.5 * y, neckX: -0.22 * y, waistX: -0.05 * y }), y > 0.3 ? "yawn" : "soft", 4); },
    // ---- Friday at the lake: the rain stops (her cloud breaks up), the umbrella goes down on the grass
    friday(f) { const stop = ss(ramp(f, 1608, 1628)), after = f >= 1636;
      if (!after) { const look = ss(ramp(f, 1609, 1618));
        GG.pair(f, [LKX - 1.6, 0, -3.4], 0, { girl: f >= 1607 ? "happy" : f > 1588 ? "tearsmile" : "soft", eli: f >= 1607 ? "happy" : "smile", gUp: 0.45 * look, eTurn: 0.22 * (1 - look), gTurn: -0.25 * (1 - look),
          cloudS: Math.max(0.02, 1 - stop), cloudUp: 5 * stop, rainN: Math.round(460 * (1 - ss(ramp(f, 1607, 1612)))), drips: f < 1607 });
        return; }
      const h = ss(ramp(f, 1697, 1705));
      eli.gaze = 0.5; GG.stand(eli, [LKX - 1.6, 0, -3.4], 0.1, addPose(POSES.idle(f), { neckY: 0.3 }), "smile", 2);
      girl.gaze = -0.5; GG.stand(girl, [LKX + 1.4, 0, -3.4], -0.1, addPose(POSES.idle(f + 40), { neckY: -0.3 - 0.08 * h, neckZ: 0.05 * h }), h > 0.5 ? "happy" : "smile", 6);
      CUMB.visible = true; },
  };
  return GG;
}
