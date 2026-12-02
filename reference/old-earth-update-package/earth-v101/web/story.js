// "Earth Update v1.01 — Screen Time": shots, cameras, lights, poses, effects. Pure functions of the frame (30 fps, 1170 frames).
import { bodyFront, MAX, DEV, folk, fxBattery, fxHeart, fxBulb, fxZ, fxPhone, fxSplash, fxPuff } from "./cast.js";
import { paintPanel, paintNotif, paintChip, drawPanel, drawMonitor, drawClock, drawWindow, drawFeed } from "./ui.js";

// ---------------------------------------------------------------- helpers
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const ss = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const eout = (t) => 1 - (1 - clamp(t)) ** 3;
const back = (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const pick = (f, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (f >= k) v = x; return v; };
const rnd = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
const r2 = (v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v);
const keyOf = (o) => JSON.stringify(o, (k, v) => r2(v));
function blink(f, seed) {
  let t = Math.floor(rnd(seed) * 40);
  while (t <= f) { const d = f - t; if (d < 4) return [0.5, 1, 1, 0.5][d]; t += 15 + Math.floor(rnd(seed + t * 0.37) * 54); }
  return 0;
}
const idle = (f, seed, amt = 1) => ({ sy: 1 + 0.007 * amt * Math.sin(f * 0.12 + seed * 1.7), rot: 0.45 * amt * Math.sin(f * 0.053 + seed * 2.3) });
/** pop-in scale: 0 before a, overshoot, 1 after; optional pop-out at b */
const popS = (f, a, b = 1e9, d = 7) => (f < a || f >= b + 5 ? 0 : f >= b ? 1 - ramp(f, b, b + 5) : back(ramp(f, a, a + d)));

// ---------------------------------------------------------------- lights
export const LIGHTS = {
  day: { hemiSky: "#dce8f7", hemiGround: "#d6b98c", hemiI: 1.3, sun: "#fff1dc", sunI: 3.3, el: 50, top: "#4a87d8", hor: "#d4e3f1", fogN: 60, fogF: 520,
    card: [1, 1, 1], sat: 1.08, gain: [1.0, 1.0, 0.99], lift: [0, 0, 0.004], vig: 0.22, cloud: "#ffffff", cloudA: 1 },
  morning: { hemiSky: "#e6dcf2", hemiGround: "#c9a77c", hemiI: 1.25, sun: "#ffd9a8", sunI: 3.3, el: 24, top: "#6f9ad6", hor: "#ffe3c4", fogN: 50, fogF: 460,
    card: [1, 0.95, 0.9], sat: 1.07, gain: [1.02, 1.0, 0.97], lift: [0.004, 0, 0.008], vig: 0.25, cloud: "#fff0e0", cloudA: 0.9 },
  evening: { hemiSky: "#ffd6bd", hemiGround: "#7a5a5a", hemiI: 1.05, sun: "#ffad72", sunI: 2.4, el: 20, top: "#e27a5d", hor: "#ffd59a", fogN: 60, fogF: 500,
    card: [1, 0.9, 0.82], sat: 1.07, gain: [1.02, 0.98, 0.95], lift: [0.006, 0.002, 0.01], vig: 0.3 },
  nightroom: { hemiSky: "#4d5ea8", hemiGround: "#262848", hemiI: 0.8, sun: "#9fb4ff", sunI: 0.9, el: 30, top: "#0c1534", hor: "#2d4079", fogN: 60, fogF: 500,
    card: [0.74, 0.82, 1.0], sat: 1.05, gain: [0.95, 1.0, 1.08], lift: [0.0, 0.004, 0.018], vig: 0.42 },
  morningroom: { hemiSky: "#fff0dc", hemiGround: "#c9a07a", hemiI: 1.3, sun: "#ffe2b0", sunI: 2.7, el: 28, top: "#7fb0e8", hor: "#ffe8c8", fogN: 60, fogF: 500,
    card: [1, 0.97, 0.92], sat: 1.07, gain: [1.02, 1.0, 0.97], lift: [0.004, 0.002, 0.004], vig: 0.22 },
  space: { hemiSky: "#9a8ad8", hemiGround: "#2a2040", hemiI: 1.05, sun: "#ffffff", sunI: 3.0, el: 35, top: "#04050d", hor: "#191e4a", fogN: 300, fogF: 1200,
    card: [1, 0.98, 1], sat: 1.08, gain: [1, 1, 1.02], lift: [0.002, 0.0, 0.01], vig: 0.38, stars: 1, cloudA: 0, ink0: 300, ink1: 900 },
};

// ---------------------------------------------------------------- shots (voice ends ≈ f1108; tail to 1170)
const BED = -399, KX = -410.15, PX = 400, SX = 1000;
export const N = 1170;
export const SHOTS = [
  { id: "update", a: 0, b: 127, light: "day", sunRel: -35, center: [-20, 0, 2], shadowR: 40,
    cams: [{ f: 0, pos: [14, 1.7, 6.5], look: [-175, 31, 6.5], fov: 60 }, { f: 98, pos: [11.5, 1.75, 6.5], look: [-175, 32, 6.5], fov: 58 },
      { f: 126, pos: [10.5, 1.8, 6.5], look: [-175, 44, 6.5], fov: 47, e: "out" }], dof: [[0, 0, 10]] },
  { id: "phone", a: 127, b: 227, light: "day", sunRel: -40, center: [2, 0, -2], shadowR: 6,
    cams: [{ f: 127, pos: [2.05, 1.62, 2.4], look: [2.05, 1.6, -2.0], fov: 42 }, { f: 226, pos: [2.05, 1.62, 1.85], look: [2.05, 1.62, -2.0], fov: 42 }],
    dof: [[127, 6, 4.4], [226, 6, 3.85]] },
  { id: "tired", a: 227, b: 316, light: "morning", sunRel: -22, sunEl: 42, center: [26.5, 0, -2.4], shadowR: 6,
    cams: [{ f: 227, pos: [26.6, 1.55, 3.55], look: [26.6, 1.42, -3.0], fov: 52 }, { f: 315, pos: [26.6, 1.53, 3.15], look: [26.6, 1.42, -3.0], fov: 52 }],
    dof: [[227, 4, 6.0], [315, 4, 5.5]] },
  { id: "lake", a: 316, b: 432, light: "day", sunRel: -30, center: [400, 0, -7], shadowR: 9,
    cams: [{ f: 316, pos: [400.35, 2.55, 2.6], look: [400.35, 0.95, -9], fov: 50 }, { f: 431, pos: [400.35, 2.5, 2.0], look: [400.35, 0.95, -9], fov: 50 }],
    dof: [[316, 0, 9]] },
  { id: "loophole", a: 432, b: 563, light: "evening", sunRel: 25, sunEl: 22, center: [-399.5, 0, -1.2], shadowR: 4,
    cams: [{ f: 432, pos: [-399.95, 1.66, 1.75], look: [-399.97, 1.62, -1.0], fov: 42 }, { f: 480, pos: [-399.95, 1.66, 1.55], look: [-399.97, 1.62, -1.0], fov: 42 },
      { f: 504, pos: [-399.55, 1.78, 2.6], look: [-399.55, 1.72, -1.2], fov: 50, e: "out" }, { f: 562, pos: [-399.55, 1.78, 2.35], look: [-399.55, 1.72, -1.2], fov: 50 }],
    dof: [[432, 5, 2.5], [480, 5, 2.3], [504, 3, 3.35], [562, 3, 3.1]] },
  { id: "sleepscroll", a: 563, b: 647, light: "nightroom", sunRel: 30, sunEl: 35, center: [BED, 0, -1.5], shadowR: 4,
    cams: [{ f: 563, pos: [BED, 1.55, 1.6], look: [BED, 1.38, -1.9], fov: 42 }, { f: 646, pos: [BED, 1.5, 0.85], look: [BED, 1.36, -1.9], fov: 42 }],
    dof: [[563, 4, 3.4], [646, 4, 2.7]] },
  { id: "eight", a: 647, b: 694, light: "nightroom", sunRel: -20, sunEl: 35, center: [BED, 0, -1.5], shadowR: 4,
    cams: [{ f: 647, pos: [BED + 0.35, 1.25, 0.7], look: [BED, 1.72, -2.5], fov: 46 }, { f: 693, pos: [BED + 0.3, 1.27, 0.45], look: [BED, 1.74, -2.5], fov: 46 }],
    dof: [[647, 0, 3]] },
  { id: "rested", a: 694, b: 803, light: "morningroom", sunRel: -25, sunEl: 30, center: [KX, 0, -1.2], shadowR: 4,
    cams: [{ f: 694, pos: [KX, 1.6, 2.05], look: [KX, 1.58, -1.45], fov: 50 }, { f: 802, pos: [KX, 1.6, 1.65], look: [KX, 1.6, -1.45], fov: 50 }],
    dof: [[694, 4, 3.5], [802, 4, 3.05]] },
  { id: "known", a: 803, b: 921, light: "space", sunRel: -45, sunEl: 35, center: [SX, 0, -0.8], shadowR: 5,
    cams: [{ f: 803, pos: [SX - 0.15, 1.55, 3.3], look: [SX - 0.15, 1.62, -1.2], fov: 50 }, { f: 920, pos: [SX - 0.15, 1.55, 2.95], look: [SX - 0.15, 1.62, -1.2], fov: 50 }],
    dof: [[803, 3, 3.9], [920, 3, 3.6]] },
  { id: "insert", a: 921, b: 1100, light: "nightroom", sunRel: 30, sunEl: 35, center: [BED, 0, -1.2], shadowR: 3,
    cams: [{ f: 921, pos: [BED, 1.31, -0.655], look: [BED, 1.246, -1.0], fov: 50 }, { f: 1052, pos: [BED + 0.004, 1.31, -0.67], look: [BED, 1.246, -1.0], fov: 50 },
      { f: 1099, pos: [BED + 0.004, 1.31, -0.685], look: [BED, 1.246, -1.0], fov: 50 }],
    dof: [[921, 9, 0.34]] },
  { id: "wake", a: 1100, b: 1170, light: "morningroom", sunRel: -25, sunEl: 30, center: [BED, 0, -1.5], shadowR: 4,
    cams: [{ f: 1100, pos: [BED, 1.6, 1.75], look: [BED, 1.56, -1.7], fov: 46 }, { f: 1170, pos: [BED, 1.6, 1.25], look: [BED, 1.58, -1.7], fov: 46 }],
    dof: [[1100, 3, 3.4], [1170, 3, 2.95]] },
];
for (const s of SHOTS) s.dofKeys = s.dof;
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f < s.b) || SHOTS[SHOTS.length - 1];

const KICKS = [[99, 0.006], [445, 0.006], [803, 0.02], [1093, 0.012], [1110, 0.016], [1141, 0.008]];
export function camAt(f) {
  const s = shotAt(f), K = s.cams;
  let i = 0; while (i < K.length - 1 && f >= K[i + 1].f) i++;
  const k0 = K[i], k1 = K[Math.min(i + 1, K.length - 1)];
  const t = k1 === k0 ? 0 : (f - k0.f) / (k1.f - k0.f);
  const e = (k1.e === "out" ? eout : k1.e === "lin" ? (x) => clamp(x) : ss)(t);
  let pos = L3(k0.pos, k1.pos, e), look = L3(k0.look, k1.look, e), fov = lerp(k0.fov, k1.fov, e), roll = lerp(k0.roll || 0, k1.roll || 0, e);
  const sc = s.id === "insert" ? 0.12 : 1;
  for (const [kf, a] of KICKS) {
    const d = f - kf;
    if (d >= 0 && d < 7) { const m = a * sc * (1 - d / 7) * (d % 2 ? -1 : 1); pos = [pos[0] + m * 0.6, pos[1] + m, pos[2]]; look = [look[0] + m * 0.6, look[1] + m, look[2]]; roll += m * 30 / sc * 0.5; }
  }
  return { pos, look, fov, roll };
}
export function dofAt(f) {
  const s = shotAt(f), K = s.dofKeys;
  let i = 0; while (i < K.length - 1 && f >= K[i + 1][0]) i++;
  const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const t = a === b ? 0 : ss((f - a[0]) / (b[0] - a[0]));
  return { cInf: lerp(a[1], b[1], t), focus: lerp(a[2], b[2], t) };
}
export function postAt(f) {
  let flash = 0;
  for (const [fl, amt] of [[81, 0.35], [803, 0.6], [1093, 0.3]]) { const d = f - fl; if (d >= 0 && d < 7) flash = Math.max(flash, amt * [1, 0.8, 0.6, 0.4, 0.22, 0.1, 0.03][d]); }
  return { flash };
}

// ---------------------------------------------------------------- feed timeline (insert)
const FLICKS = [[954, 961, 0, 1], [974, 981, 1, 2], [994, 1001, 2, 3], [1014, 1021, 3, 4], [1054, 1083, 4, 7]];
const POPS = [947, 966, 988, 1008, 1029, 1066, 1074, 1093];
function feedScroll(f) {
  let s = 0;
  for (const [a, b, s0, s1] of FLICKS) { if (f >= b) s = s1; else if (f >= a) { const t = ramp(f, a, b); s = lerp(s0, s1, b - a > 12 ? ss(t) : eout(t)); } }
  return s - 0.08;
}
export const CLOCK8 = (f) => { const m = Math.round(lerp(0, 480, ramp(f, 650, 684))); const h = (23 + Math.floor(m / 60)) % 12 || 12; return `${h}:${String(m % 60).padStart(2, "0")}`; };

// ---------------------------------------------------------------- world animation
let lastKeys = {};
const once = (name, key, fn) => { if (lastKeys[name] !== key) { lastKeys[name] = key; fn(); } };
export function worldAt(f, W, ctx) {
  const s = shotAt(f);
  // sky pop-up
  const pp = W.panelMesh;
  pp.visible = s.id === "update";
  if (pp.visible) {
    const sc = f < 8 ? back(ramp(f, 0, 8)) * 0.85 + 0.15 : f >= 99 && f < 106 ? 1 + 0.06 * Math.sin(ramp(f, 99, 106) * Math.PI) : 1;
    pp.scale.setScalar(sc);
    const phase = f < 81 ? "install" : f < 99 ? "done" : "new";
    const pct = ss(ramp(f, 10, 80));
    once("panel", phase + Math.round(pct * 100), () => drawPanel(W.panel, phase, pct));
  }
  // bedroom / kitchen windows, clock, lights
  const winMode = s.id === "loophole" ? "evening" : s.id === "sleepscroll" || s.id === "insert" ? "night" : s.id === "eight" ? (f < 680 ? "night" : "dawn") : "day";
  once("win", winMode, () => drawWindow(W.winBed, winMode));
  const clockT = s.id === "loophole" ? "7:58" : s.id === "sleepscroll" ? "3:12" : s.id === "eight" ? CLOCK8(f) : s.id === "insert" ? "3:12" : "7:42";
  once("clock", clockT, () => drawClock(W.clock, clockT));
  W.phoneGlow.intensity = s.id === "sleepscroll" || s.id === "eight" || s.id === "insert" ? 2.2 + 0.5 * Math.sin(f * 0.9) * Math.sin(f * 0.23) : 0;
  W.bedLamp.intensity = s.id === "loophole" ? 3.0 : 0;
  W.kitLamp.intensity = s.id === "rested" ? 1.2 : 0;
  // developer monitor
  if (s.id === "known") { const al = f >= 803; once("mon", al ? "a" + (Math.floor((f - 803) / 7.5) % 2) : "n", () => drawMonitor(W.mon, al, (f - 803) / 30)); }
  W.earth.rotation.y = f * 0.004;
  W.waterTex.offset.set(f * 0.0016, f * 0.0009);
  // phone insert
  W.phone.visible = s.id === "insert";
  if (W.phone.visible) {
    W.phone.rotation.set(-0.06, 0.03, 0.035 + 0.01 * Math.sin(f * 0.05));
    const sc = feedScroll(f), pops = POPS.map((p) => (f >= p ? f - p : -1)), st = f >= 1095 ? ramp(f, 1095, 1105) : 0;
    once("feed", keyOf([sc, pops.map((d) => Math.min(d, 10)), st]), () => drawFeed(W.feed, sc, pops, st));
  }
}

// ---------------------------------------------------------------- cards
function person(id, f, pos, outfit, o = {}) {
  const seed = o.seed ?? 3;
  const opts = { mode: o.mode || "stand", expr: o.expr || "neutral", seed, look: o.look || 0, blink: o.noBlink ? 0 : blink(f, seed * 7.3),
    pose: o.pose || null, shake: o.shake || 0, headTilt: o.headTilt || 0, tilt: o.tilt || 0, phase: o.phase || 0, facing: o.facing || 0 };
  const id2 = idle(f, seed, o.idle ?? 1);
  return { id, key: keyOf([outfit, opts]), draw: (p) => bodyFront(p, outfit, opts), pos, h: o.h || 2.25, res: o.res || 1.4,
    sy: id2.sy * (o.sy ?? 1), sx: o.sx ?? 1, rot: (o.rot ?? 0) + id2.rot, tint: o.tint, ground: o.ground, blob: o.blob, scale: o.scale };
}
/** flat UI card (masks ink, no shadow, unlit) */
function ui(id, pos, h, dw, dh, key, draw, o = {}) {
  return { id, key, draw: (p, g) => draw(p, g), pos, h, dw, dh, res: o.res || 1, soles: 0.5, shadow: false, blob: 0, tint: o.tint || [1, 1, 1], scale: o.scale ?? 1, rot: o.rot || 0 };
}
function fx(id, kind, pos, h, t, o = {}) {
  const T = { z: [300, 300, (p) => fxZ(p, t)], puff: [300, 300, (p) => fxPuff(p, t)], splash: [800, 800, (p) => fxSplash(p, t)], phone: [200, 300, (p) => fxPhone(p, t)],
    heart: [300, 300, (p) => fxHeart(p, t)] }[kind];
  return { id, fx: true, key: kind + r2(t), draw: T[2], pos, h, dw: T[0], dh: T[1], res: o.res || 1, soles: o.soles ?? 0.5, alpha: o.alpha ?? 1, blob: 0, tint: o.tint || [1, 1, 1], scale: o.scale ?? 1, rot: o.rot || 0 };
}
const battery = (id, pos, level, h = 0.3, scale = 1) => ui(id, pos, h, 300, 160, "bat" + r2(level), (p) => fxBattery(p, level), { scale });
const chip = (id, pos, text, col, scale, h = 0.2, tick = true) => ui(id, pos, h, 560, 170, "chip" + text + col, (p, g) => paintChip(g, 560, 170, text, col, tick), { scale });
const zzz = (id, f, base, a, period = 26, n = 3) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t0 = a + i * (period / n); const t = (((f - t0) % period) + period) % period / period;
    if (f < t0) continue;
    out.push(fx(id + i, "z", [base[0] + 0.12 * t + 0.05 * Math.sin(t * 6), base[1] + 0.55 * t, base[2]], 0.22 + 0.1 * t, t));
  }
  return out;
};

/** phone flight: hand -> water, with splash */
function flight(out, id, f, a, from, to, dur = 18) {
  if (f >= a && f < a + dur) {
    const t = (f - a) / dur, y = lerp(from[1], to[1], t) + 2.6 * Math.sin(Math.PI * t);
    out.push(fx(id, "phone", [lerp(from[0], to[0], t), y, lerp(from[2], to[2], t)], 0.32, t * 11, { soles: 0.5 }));
  }
  if (f >= a + dur && f < a + dur + 16) out.push(fx(id + "s", "splash", [to[0], 0.04, to[2]], 2.0, (f - a - dur) / 16, { soles: 0.125 }));
}

export function actorsAt(f, camera) {
  const s = shotAt(f), out = [];
  if (s.id === "update") {
    const crowd = [[-4, -2.7, 2, 0.04], [-11, 0.5, 4, 0.035], [-18, -1.7, 6, 0.042], [-27, 0.9, 7, 0.038], [-36, -2.4, 0, 0.04]];
    crowd.forEach(([x0, z, v, sp], i) => {
      const stop = 84 + i * 2, walk = Math.min(f, stop);
      const x = x0 + walk * sp, moving = f < stop;
      out.push(person("c" + i, f, [x, 0.16, z], folk(v), { mode: moving ? "stroll" : "stand", phase: walk / 26, seed: 10 + i,
        expr: f < 99 ? "neutral" : "shock", pose: moving ? null : { r: "phone" }, idle: moving ? 0 : 1 }));
    });
  }
  if (s.id === "phone") {
    const steps = [129, 146, 170, 181, 205], lv = 1 - 0.16 * steps.filter((x) => f >= x).length;
    out.push(person("woman", f, [2.0, 0.16, -2.0], folk(1), { seed: 21, expr: f < 190 ? "smile" : "nervous", pose: { r: "phone" } }));
    out.push(battery("wbat", [2.0, 2.46, -2.0], lv, 0.3, 1 + 0.12 * Math.max(0, 1 - Math.min(...steps.map((x) => (f >= x ? f - x : 99))) / 5)));
    steps.forEach((x, i) => { if (f >= x && f < x + 22) { const t = (f - x) / 22; out.push(chip("min" + i, [2.42 + (i % 2 ? -0.75 : 0), 1.6 + 0.5 * t, -1.85], "-1 MIN SLEEP", "#e2453c", back(ramp(f, x, x + 5)) * (1 - ramp(f, x + 16, x + 22)), 0.12, false)); } });
    const wx = -2.5 + (f - 127) * 0.045;
    out.push(person("walker", f, [wx, 0.16, -3.35], folk(5), { mode: "stroll", phase: f / 26, seed: 22, expr: "tired", pose: { r: "phone" }, idle: 0 }));
  }
  if (s.id === "tired") {
    const yawn = f >= 283 && f < 305;
    out.push(person("t1", f, [26.05, 0.92, -3.0], folk(2), { mode: "sit", seed: 31, expr: "tired", tilt: -4, headTilt: -6 }));
    out.push(person("t2", f, [27.15, 0.92, -3.0], folk(6), { mode: "sit", seed: 32, expr: f < 270 ? "tired" : "sleep", tilt: f < 270 ? 3 : 3 + 6 * ss(ramp(f, 270, 280)), headTilt: f < 270 ? 4 : 14 }));
    out.push(person("t3", f, [25.5, 0.16, -1.7], folk(3), { seed: 33, expr: yawn ? "yawn" : "tired", pose: yawn ? { r: "up" } : null, tilt: -2 }));
    out.push(person("t4", f, [27.72, 0.16, -2.0], folk(7), { seed: 34, expr: "tired", tilt: 7, headTilt: 6 }));
    for (const [id, x, y, z, lv] of [["b1", 26.05, 2.5, -3.0, 0.12], ["b2", 27.15, 2.45, -3.0, 0.06], ["b3", 25.5, 2.45, -1.7, 0.1], ["b4", 27.72, 2.42, -2.0, 0.14]])
      out.push(battery(id, [x, y, z], lv, 0.28, 1 + 0.06 * Math.sin(f * 0.5 + x)));
    if (f >= 272) out.push(...zzz("zz", f, [27.4, 2.05, -2.95], 272));
  }
  if (s.id === "lake") {
    const T = [["l1", 399.3, -3.6, 3, 367], ["l2", 401.45, -4.3, 6, 350], ["l3", 400.4, -5.3, 4, 384]];
    for (const [id, x, z, v, tf] of T) {
      const k = ramp(f, tf - 5, tf + 2), thrown = f >= tf + 2, after = f >= tf + 12;
      out.push(person(id, f, [x, 0, z], folk(v), { seed: 40 + v, expr: after ? "relief_open" : "angry",
        pose: after ? { l: "up", r: "up" } : f >= tf - 10 ? { r: "throw", k } : { r: "phone" }, shake: !thrown && f >= tf - 16 ? 1 : 0 }));
      flight(out, id + "p", f, tf + 1, [x + 0.35, 2.0, z], [x + (rnd(v) - 0.5) * 3, 0.05, z - 6 - rnd(v + 3) * 4]);
    }
    flight(out, "o1", f, 396, [398.0, 1.9, -2.0], [399.0, 0.05, -11]);
    flight(out, "o2", f, 409, [402.8, 1.9, -2.2], [401.8, 0.05, -12.5]);
  }
  if (s.id === "loophole") {
    const idea = f >= 445;
    out.push(person("max", f, [-400.05, 0, -0.75], MAX, { seed: 51, expr: f < 445 ? "tired" : f < 482 ? "idea" : "smile",
      pose: f < 482 ? { r: "phone" } : { l: "phone", r: "point" } }));
    if (idea && f < 484) out.push(ui("bulb", [-400.05, 2.12, -0.75], 0.36, 300, 400, "bulb" + Math.floor(f / 3) % 2, (p) => fxBulb(p, Math.floor(f / 3) * 0.13), { scale: popS(f, 445, 478) }));
    if (f >= 478 && f < 490) out.push(fx("bpuff", "puff", [-400.05, 2.12, -0.7], 0.6, ramp(f, 478, 490)));
    if (f >= 482) out.push(ui("fine", [-399.25, 2.2, -1.2], 0.62, 1024, 600, "fine", (p, g) => paintPanel(g, 1024, 600, { phase: "fine" }), { scale: popS(f, 484) }));
  }
  if (s.id === "sleepscroll" || s.id === "eight" || s.id === "insert" || s.id === "wake") {
    const wake = s.id === "wake";
    const expr = !wake ? "sleep" : f < 1104 ? "sleep" : f < 1110 ? "neutral" : "horror";
    out.push(person("maxbed", f, [BED, 0.58, -1.75], MAX, { mode: "sit", seed: 52, expr, pose: { r: "phone" }, noBlink: !wake || f < 1104,
      headTilt: !wake ? 8 + 4 * Math.sin(f * 0.07) : f < 1104 ? 8 : 0, shake: wake && f >= 1110 && f < 1122 ? 1 : 0, idle: wake ? 1 : 0.6 }));
    if (s.id === "sleepscroll" || s.id === "eight") out.push(...zzz("bz", f, [BED + 0.25, 2.0, -1.7], 563, 30));
    if (s.id === "sleepscroll") for (const h0 of [592, 612, 628]) if (f >= h0 && f < h0 + 20) { const t = (f - h0) / 20; out.push(fx("h" + h0, "heart", [BED - 0.25 - 0.1 * t, 1.25 + 0.6 * t, -1.5], 0.16, t, { alpha: 1 - ramp(f, h0 + 14, h0 + 20) })); }
    if (s.id === "eight") out.push(battery("mbat", [BED + 0.42, 1.75, -1.65], 1, 0.22, popS(f, 651)));
    if (wake && f >= 1118) {
      const typing = f < 1141;
      out.push(ui("notif", [BED, 2.1, -1.2], 0.25, 900, 260, typing ? "ty" + (Math.floor(f / 4) % 3) : "msg", (p, g) => paintNotif(g, 900, 260, typing ? { t: f / 30 } : { text: "Can we talk?" }),
        { scale: f < 1141 ? popS(f, 1118) : 1 + 0.08 * Math.sin(ramp(f, 1141, 1147) * Math.PI) }));
    }
  }
  if (s.id === "rested") {
    const up = f < 729;
    out.push(person("maxk", f, [KX, 0, -1.45], MAX, { seed: 53, expr: up ? "relief_open" : "smile", pose: up ? { l: "up", r: "up" } : { r: "phone" } }));
    out.push(battery("kbat", [KX, 2.4, -1.45], 1, 0.24, popS(f, 699)));
    const C = [["NEWS", "#2f6fd6", 742, [KX - 0.5, 2.22, -1.3]], ["MEMES", "#c25a7a", 754, [KX + 0.5, 2.08, -1.3]], ["DRAMA", "#f08a2c", 766, [KX - 0.52, 1.84, -1.3]], ["ALL OF IT", "#3fbf5f", 780, [KX + 0.5, 1.7, -1.3]]];
    for (const [t, col, a, pos] of C) if (f >= a) out.push(chip("ch" + t, [pos[0], pos[1] + 0.012 * Math.sin(f * 0.15 + a), pos[2]], t, col, popS(f, a), 0.14));
  }
  if (s.id === "known") {
    const fp = f >= 862;
    out.push(person("dev", f, [SX - 0.75, 0.0, -0.55], DEV, { seed: 61, expr: f < 834 ? "shock" : "nervous", pose: fp ? { l: "facepalm" } : null, shake: f >= 803 && f < 815 ? 1 : 0 }));
    out.push(ui("issue", [SX - 0.15, 2.78, -0.95], 0.95, 1024, 600, "issue", (p, g) => paintPanel(g, 1024, 600, { phase: "issue" }), { scale: f < 803 ? 0 : f < 809 ? 1.5 - 0.5 * eout(ramp(f, 803, 809)) : 1 }));
  }
  return out;
}
