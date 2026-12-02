// "Earth Update v1.02 — On My Way": shots, cameras, lights, poses, effects. Pure functions of the frame (30 fps, 822 frames).
import { bodyFront, MAX, DEV, BOSS, folk, fxBulb, fxPuff, fxPoof, fxWeb } from "./cast.js";
import { paintPanel, paintChip, paintChat, paintSticky, drawPanel, drawMonitor, drawClock, drawWindow } from "./ui.js";

// ---------------------------------------------------------------- helpers
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const ss = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const eout = (t) => 1 - (1 - clamp(t)) ** 3;
const back = (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const rnd = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
const r2 = (v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v);
const keyOf = (o) => JSON.stringify(o, (k, v) => r2(v));
function blink(f, seed) {
  let t = Math.floor(rnd(seed) * 40);
  while (t <= f) { const d = f - t; if (d < 4) return [0.5, 1, 1, 0.5][d]; t += 15 + Math.floor(rnd(seed + t * 0.37) * 54); }
  return 0;
}
const idle = (f, seed, amt = 1) => ({ sy: 1 + 0.007 * amt * Math.sin(f * 0.12 + seed * 1.7), rot: 0.45 * amt * Math.sin(f * 0.053 + seed * 2.3) });
const popS = (f, a, b = 1e9, d = 7) => (f < a || f >= b + 5 ? 0 : f >= b ? 1 - ramp(f, b, b + 5) : back(ramp(f, a, a + d)));
/** teleport in/out scale for a person: pops in at a, shrinks out at b */
const tele = (f, a, b = 1e9) => (f < a ? 0 : f >= b + 4 ? 0 : f >= b ? 1 - ss(ramp(f, b, b + 4)) : back(ramp(f, a, a + 6)));

// ---------------------------------------------------------------- lights
export const LIGHTS = {
  day: { hemiSky: "#dce8f7", hemiGround: "#d6b98c", hemiI: 1.3, sun: "#fff1dc", sunI: 3.3, el: 50, top: "#4a87d8", hor: "#d4e3f1", fogN: 60, fogF: 520,
    card: [1, 1, 1], sat: 1.08, gain: [1.0, 1.0, 0.99], lift: [0, 0, 0.004], vig: 0.22, cloud: "#ffffff", cloudA: 1 },
  morning: { hemiSky: "#e6dcf2", hemiGround: "#c9a77c", hemiI: 1.3, sun: "#ffd9a8", sunI: 3.2, el: 34, top: "#6f9ad6", hor: "#ffe3c4", fogN: 50, fogF: 460,
    card: [1, 0.96, 0.92], sat: 1.07, gain: [1.02, 1.0, 0.97], lift: [0.004, 0, 0.008], vig: 0.24, cloud: "#fff0e0", cloudA: 0.9 },
  morningroom: { hemiSky: "#fff0dc", hemiGround: "#c9a07a", hemiI: 1.3, sun: "#ffe2b0", sunI: 2.7, el: 28, top: "#7fb0e8", hor: "#ffe8c8", fogN: 60, fogF: 500,
    card: [1, 0.97, 0.92], sat: 1.07, gain: [1.02, 1.0, 0.97], lift: [0.004, 0.002, 0.004], vig: 0.22 },
  office: { hemiSky: "#f2f6ff", hemiGround: "#b9b2a6", hemiI: 1.4, sun: "#fff6e8", sunI: 2.3, el: 34, top: "#7fb0e8", hor: "#e8f0fa", fogN: 60, fogF: 500,
    card: [1, 1, 1], sat: 1.06, gain: [1.0, 1.0, 1.0], lift: [0.002, 0.002, 0.006], vig: 0.22 },
  space: { hemiSky: "#9a8ad8", hemiGround: "#2a2040", hemiI: 1.05, sun: "#ffffff", sunI: 3.0, el: 35, top: "#04050d", hor: "#191e4a", fogN: 300, fogF: 1200,
    card: [1, 0.98, 1], sat: 1.08, gain: [1, 1, 1.02], lift: [0.002, 0.0, 0.01], vig: 0.38, stars: 1, cloudA: 0, ink0: 300, ink1: 900 },
};

// ---------------------------------------------------------------- shots (voice ends ≈ f777; tail to 822)
const KX = -410.15, OX = 44, SX = 1000, OFF = -420;
export const N = 822;
const MAXF = -420.78;
const CARS = [-3, -9.5, -16, -22.5, -29, -35.5, -42].map((x) => [x, 5.0]).concat([-6, -12.5, -19, -25.5, -32, -38.5, -45].map((x) => [x, 10.6])); // Max's frozen spot, one millimetre from his chair
export const SHOTS = [
  { id: "update", a: 0, b: 136, light: "day", sunRel: -35, center: [-20, 0, 2], shadowR: 40,
    cams: [{ f: 0, pos: [14, 1.7, 6.5], look: [-175, 31, 6.5], fov: 60 }, { f: 103, pos: [11.4, 1.75, 6.5], look: [-175, 32, 6.5], fov: 58 },
      { f: 135, pos: [10.4, 1.8, 6.5], look: [-175, 44, 6.5], fov: 47, e: "out" }], dof: [[0, 0, 10]] },
  { id: "text", a: 136, b: 200, light: "morningroom", sunRel: -25, sunEl: 30, center: [KX, 0, -1.2], shadowR: 4,
    cams: [{ f: 136, pos: [KX, 1.62, 1.95], look: [KX, 1.62, -1.45], fov: 50 }, { f: 199, pos: [KX, 1.62, 1.6], look: [KX, 1.63, -1.45], fov: 50 }],
    dof: [[136, 4, 3.4], [199, 4, 3.05]] },
  { id: "arrive", a: 200, b: 253, light: "morning", sunRel: -40, center: [2, 0, -2], shadowR: 6,
    cams: [{ f: 200, pos: [2.05, 1.62, 2.5], look: [2.05, 1.58, -2.0], fov: 42 }, { f: 252, pos: [2.05, 1.62, 2.1], look: [2.05, 1.6, -2.0], fov: 42 }],
    dof: [[200, 6, 4.5], [252, 6, 4.1]] },
  { id: "ontime", a: 253, b: 332, light: "morning", sunRel: -30, center: [OX, 0, -2], shadowR: 7,
    cams: [{ f: 253, pos: [OX, 1.7, 4.9], look: [OX, 1.75, -3.0], fov: 52 }, { f: 331, pos: [OX, 1.7, 4.4], look: [OX, 1.75, -3.0], fov: 52 }],
    dof: [[253, 0, 6]] },
  { id: "traffic", a: 332, b: 414, light: "day", sunRel: -60, center: [-20, 0, 8], shadowR: 32,
    cams: [{ f: 332, pos: [11, 5.2, 8.0], look: [-40, 0.2, 7.8], fov: 52 }, { f: 413, pos: [9.5, 5.0, 8.0], look: [-40, 0.3, 7.8], fov: 52 }], dof: [[332, 0, 10]] },
  { id: "loophole", a: 414, b: 459, light: "morningroom", sunRel: 25, sunEl: 26, center: [-399.5, 0, -1.2], shadowR: 4,
    cams: [{ f: 414, pos: [-399.85, 1.68, 2.05], look: [-399.85, 1.66, -1.0], fov: 46 }, { f: 458, pos: [-399.85, 1.68, 1.8], look: [-399.85, 1.66, -1.0], fov: 46 }],
    dof: [[414, 5, 2.8], [458, 5, 2.55]] },
  { id: "again1", a: 459, b: 495, light: "morning", sunRel: -40, center: [-12, 0, -2], shadowR: 6,
    cams: [{ f: 459, pos: [-12, 1.62, 2.4], look: [-12, 1.6, -2.0], fov: 42 }, { f: 494, pos: [-12, 1.62, 2.15], look: [-12, 1.6, -2.0], fov: 42 }],
    dof: [[459, 6, 4.4], [494, 6, 4.15]] },
  { id: "again2", a: 495, b: 527, light: "morning", sunRel: -30, center: [OX, 0, -2], shadowR: 7,
    cams: [{ f: 495, pos: [OX + 0.4, 1.62, 2.2], look: [OX + 0.4, 1.62, -3.0], fov: 44 }, { f: 526, pos: [OX + 0.4, 1.62, 1.95], look: [OX + 0.4, 1.62, -3.0], fov: 44 }],
    dof: [[495, 4, 5.0], [526, 4, 4.7]] },
  { id: "again3", a: 527, b: 568, light: "office", sunRel: -25, sunEl: 32, center: [OFF, 0, -1.4], shadowR: 4,
    cams: [{ f: 527, pos: [OFF - 0.55, 1.62, 2.35], look: [OFF - 0.55, 1.5, -1.4], fov: 50 }, { f: 567, pos: [OFF - 0.55, 1.62, 2.05], look: [OFF - 0.55, 1.5, -1.4], fov: 50 }],
    dof: [[527, 3, 3.6], [567, 3, 3.3]] },
  { id: "known", a: 568, b: 671, light: "space", sunRel: -45, sunEl: 35, center: [SX, 0, -0.8], shadowR: 5,
    cams: [{ f: 568, pos: [SX - 0.15, 1.55, 3.3], look: [SX - 0.15, 1.62, -1.2], fov: 50 }, { f: 670, pos: [SX - 0.15, 1.55, 2.95], look: [SX - 0.15, 1.62, -1.2], fov: 50 }],
    dof: [[568, 3, 3.9], [670, 3, 3.6]] },
  { id: "stuck", a: 671, b: 822, light: "office", sunRel: -25, sunEl: 32, center: [OFF, 0, -1.4], shadowR: 4,
    cams: [{ f: 671, pos: [OFF - 0.3, 1.6, 2.2], look: [OFF - 0.3, 1.52, -1.4], fov: 50 }, { f: 821, pos: [OFF - 0.3, 1.6, 1.72], look: [OFF - 0.3, 1.52, -1.4], fov: 50, e: "lin" }],
    dof: [[671, 3, 3.6], [821, 3, 3.12]] },
];
for (const s of SHOTS) s.dofKeys = s.dof;
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f < s.b) || SHOTS[SHOTS.length - 1];

const KICKS = [[104, 0.006], [196, 0.01], [432, 0.006], [568, 0.02], [800, 0.006]];
export function camAt(f) {
  const s = shotAt(f), K = s.cams;
  let i = 0; while (i < K.length - 1 && f >= K[i + 1].f) i++;
  const k0 = K[i], k1 = K[Math.min(i + 1, K.length - 1)];
  const t = k1 === k0 ? 0 : (f - k0.f) / (k1.f - k0.f);
  const e = (k1.e === "out" ? eout : k1.e === "lin" ? (x) => clamp(x) : ss)(t);
  let pos = L3(k0.pos, k1.pos, e), look = L3(k0.look, k1.look, e), fov = lerp(k0.fov, k1.fov, e), roll = lerp(k0.roll || 0, k1.roll || 0, e);
  for (const [kf, a] of KICKS) {
    const d = f - kf;
    if (d >= 0 && d < 7) { const m = a * (1 - d / 7) * (d % 2 ? -1 : 1); pos = [pos[0] + m * 0.6, pos[1] + m, pos[2]]; look = [look[0] + m * 0.6, look[1] + m, look[2]]; roll += m * 30; }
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
  for (const [fl, amt] of [[83, 0.35], [196, 0.25], [568, 0.6]]) { const d = f - fl; if (d >= 0 && d < 7) flash = Math.max(flash, amt * [1, 0.8, 0.6, 0.4, 0.22, 0.1, 0.03][d]); }
  return { flash };
}

// ---------------------------------------------------------------- distance read-outs
const HALVE_ENT = ["2 KM", "1 KM", "500 M", "250 M", "125 M", "62 M", "31 M", "16 M"];
const HALVE_OFF = ["8 M", "4 M", "2 M", "1 M", "50 CM", "25 CM", "12 CM", "6 CM", "3 CM", "15 MM", "8 MM", "4 MM", "2 MM", "1 MM"];
const stepAt = (f, a, every, n) => clamp(Math.floor((f - a) / every), 0, n - 1);
/** Max's x in the office: halves the gap to his frozen spot on each step */
const officeX = (f) => { const k = f < 529 ? 0 : stepAt(f, 531, 2.6, HALVE_OFF.length) + 1; return MAXF - 1.3 * 0.5 ** k; };

// ---------------------------------------------------------------- world animation
const lastKeys = {};
const once = (name, key, fn) => { if (lastKeys[name] !== key) { lastKeys[name] = key; fn(); } };
export function worldAt(f, W) {
  const s = shotAt(f);
  const pp = W.panelMesh;
  pp.visible = s.id === "update";
  if (pp.visible) {
    const sc = f < 8 ? back(ramp(f, 0, 8)) * 0.85 + 0.15 : f >= 104 && f < 111 ? 1 + 0.06 * Math.sin(ramp(f, 104, 111) * Math.PI) : 1;
    pp.scale.setScalar(sc);
    const phase = f < 83 ? "install" : f < 104 ? "done" : "new", pct = ss(ramp(f, 10, 82));
    once("panel", phase + Math.round(pct * 100), () => drawPanel(W.panel, phase, pct, { ver: "v1.02", body: "Text “on my way” and you teleport halfway there." }));
  }
  once("win", "day", () => drawWindow(W.winBed, "day"));
  once("clock", "8:58", () => drawClock(W.clock, "8:58"));
  once("clock2", "8:59", () => drawClock(W.clock2, "8:59"));
  W.phoneGlow.intensity = 0; W.bedLamp.intensity = 0; W.kitLamp.intensity = s.id === "text" ? 1.2 : 0;
  W.phone.visible = false;
  if (s.id === "known") {
    const al = f >= 568;
    once("mon", al ? "a" + (Math.floor((f - 568) / 7.5) % 2) : "n", () => drawMonitor(W.mon, al, (f - 568) / 30, {
      lines: ["$ deploy earth --v 1.02", "> feature: on_my_way", "> while dist > 0:", ">     dist = dist / 2", "> ETA: never"], hi: 4, hiCol: "#ff6b6b", sub: "ETA: never" }));
  }
  W.earth.rotation.y = f * 0.004;
  // traffic: cars vanish one by one from "disappeared"
  W.cars.forEach((c, i) => { const t = 374 + i * 1.6; c.visible = !(s.id === "traffic" && f >= t + 2); c.position.y = s.id === "traffic" && f < t + 2 ? 0.02 * Math.sin(f * 0.9 + i) * (f > 340 ? 1 : 0) : 0; });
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
function ui(id, pos, h, dw, dh, key, draw, o = {}) {
  return { id, key, draw: (p, g) => draw(p, g), pos, h, dw, dh, res: o.res || 1, soles: 0.5, shadow: false, blob: 0, tint: o.tint || [1, 1, 1], scale: o.scale ?? 1, rot: o.rot || 0 };
}
function fx(id, kind, pos, h, t, o = {}) {
  const T = { puff: [300, 300, (p) => fxPuff(p, t)], poof: [400, 400, (p) => fxPoof(p, t)], web: [300, 300, (p) => fxWeb(p)] }[kind];
  return { id, fx: true, key: kind + r2(t), draw: T[2], pos, h, dw: T[0], dh: T[1], res: o.res || 1, soles: o.soles ?? 0.5, alpha: o.alpha ?? 1, blob: 0, tint: o.tint || [1, 1, 1], scale: o.scale ?? 1, rot: o.rot || 0 };
}
const chip = (id, pos, text, col, scale, h = 0.16, tick = false) => ui(id, pos, h, 560, 170, "chip" + text + col + tick, (p, g) => paintChip(g, 560, 170, text, col, tick), { scale });
/** poof effect around a person's body for 14 frames from f0 */
const poof = (out, id, f, f0, pos, h = 1.7) => { if (f >= f0 && f < f0 + 14) out.push(fx(id, "poof", [pos[0], pos[1] + 0.95, pos[2] + 0.06], h, (f - f0) / 14)); };

export function actorsAt(f, camera) {
  const s = shotAt(f), out = [];
  if (s.id === "update") {
    const crowd = [[-4, -2.7, 2, 0.04], [-11, 0.5, 4, 0.035], [-18, -1.7, 6, 0.042], [-27, 0.9, 7, 0.038], [-36, -2.4, 0, 0.04]];
    crowd.forEach(([x0, z, v, sp], i) => {
      const stop = 86 + i * 2, walk = Math.min(f, stop), x = x0 + walk * sp, moving = f < stop;
      out.push(person("c" + i, f, [x, 0.16, z], folk(v), { mode: moving ? "stroll" : "stand", phase: walk / 26, seed: 10 + i,
        expr: f < 104 ? "neutral" : "shock", pose: moving ? null : { r: "phone" }, idle: moving ? 0 : 1 }));
    });
  }
  if (s.id === "text") {
    const P = [KX, 0, -1.45];
    out.push(person("woman", f, P, folk(1), { seed: 21, expr: f < 168 ? "smile" : "grin", pose: { r: "phone" }, scale: tele(f, 0, 195) }));
    poof(out, "wpoof", f, 195, P);
    if (f < 199) out.push(chip("w2km", [KX - 0.2, 2.45, -1.4], "WORK: 2 KM", "#2f6fd6", popS(f, 140, 194), 0.2));
    const typed = "On my way".slice(0, Math.max(0, Math.round((f - 147) / 2.3)));
    if (f >= 144 && f < 199) out.push(ui("chat", [KX + 0.22, 1.98, -1.25], 0.26, 760, 230, f < 168 ? "t" + typed + (Math.floor(f / 5) % 2) : "sent",
      (p, g) => paintChat(g, 760, 230, f < 168 ? { text: typed, t: f / 10 } : { text: "On my way", sent: true }), { scale: f < 168 ? popS(f, 144) : 1 + 0.08 * Math.sin(ramp(f, 168, 174) * Math.PI) }));
  }
  if (s.id === "arrive") {
    const P = [2.05, 0.16, -2.0];
    poof(out, "apoof", f, 199, P);
    out.push(person("woman2", f, P, folk(1), { seed: 21, expr: f < 216 ? "shock" : "grin", pose: f < 216 ? { r: "phone" } : { l: "up", r: "phone" }, scale: tele(f, 201) }));
    out.push(chip("w1km", [2.05, 2.52, -1.95], "WORK: 1 KM", "#3fbf5f", popS(f, 213), 0.2));
  }
  if (s.id === "ontime") {
    const ppl = [[OX - 1.25, -2.0, 3, 285], [OX - 0.35, -1.45, 6, 294], [OX + 0.55, -2.15, 2, 303], [OX + 1.35, -1.6, 7, 311]];
    for (const [x, z, v, a] of ppl) { const P = [x, 0.16, z]; poof(out, "op" + v, f, a - 3, P, 1.5); out.push(person("o" + v, f, P, folk(v), { seed: 30 + v, expr: f < a + 10 ? "shock" : "grin", scale: tele(f, a), pose: { r: "phone" } })); }
    out.push(chip("ontime", [OX - 0.2, 2.55, -2.6], "ON TIME", "#3fbf5f", popS(f, 312), 0.34, true));
  }
  if (s.id === "loophole") {
    const P = [-400.05, 0, -0.75];
    out.push(person("max", f, P, MAX, { seed: 51, expr: f < 432 ? "nervous" : "idea", pose: { r: "phone" }, shake: f >= 446 && f < 452 ? 1 : 0, scale: tele(f, 0, 454) }));
    poof(out, "mpoof", f, 454, P);
    out.push(chip("m8km", [-400.05, 2.3, -0.7], "WORK: 8 KM", "#e2453c", popS(f, 417, 430), 0.2));
    if (f >= 432 && f < 452) out.push(ui("bulb", [-399.55, 2.15, -0.75], 0.34, 300, 400, "bulb" + Math.floor(f / 3) % 2, (p) => fxBulb(p, Math.floor(f / 3) * 0.13), { scale: popS(f, 432, 448) }));
  }
  if (s.id === "again1") {
    const P = [-12, 0.16, -2.0];
    poof(out, "g1in", f, 459, P); poof(out, "g1out", f, 490, P);
    out.push(person("max1", f, P, MAX, { seed: 52, expr: "grin", pose: { r: "phone" }, shake: f >= 482 && f < 488 ? 1 : 0, scale: tele(f, 461, 490) }));
    if (f < 494) out.push(chip("m4km", [-12, 2.52, -1.95], "WORK: 4 KM", "#f08a2c", popS(f, 465, 489), 0.2));
  }
  if (s.id === "again2") {
    const P = [OX + 0.4, 0.16, -2.0];
    poof(out, "g2in", f, 495, P); poof(out, "g2out", f, 521, P);
    out.push(person("max2", f, P, MAX, { seed: 53, expr: "grin", pose: { r: "phone" }, shake: f >= 508 ? 1 : 0, scale: tele(f, 497, 521) }));
    if (f < 525) out.push(chip("m2", [OX + 0.4, 2.5, -1.95], "WORK: " + HALVE_ENT[stepAt(f, 500, 2.9, HALVE_ENT.length)], "#f0b429", popS(f, 499, 520), 0.2));
  }
  if (s.id === "again3") {
    const x = officeX(f), P = [x, 0, -1.2];
    poof(out, "g3in", f, 527, [MAXF - 1.3, 0, -1.2]);
    out.push(person("max3", f, P, MAX, { seed: 54, expr: f < 556 ? "grin" : "pained", mode: f < 556 ? "stand" : "stroll", phase: 0.3, pose: { r: "reach", k: 1 }, scale: tele(f, 529), idle: f < 556 ? 1 : 0, noBlink: f >= 556 }));
    out.push(chip("m3", [x, 2.42, -1.15], "DESK: " + HALVE_OFF[stepAt(f, 531, 2.6, HALVE_OFF.length)], "#7b5ac9", popS(f, 531), 0.19));
  }
  if (s.id === "traffic") CARS.forEach(([x, z], i) => { const t = 374 + i * 1.6 + 2; if (f >= t - 1 && f < t + 13) out.push(fx("cp" + i, "poof", [x - 0.2, 1.1, z], 4.6, (f - t + 1) / 14)); });
  if (s.id === "known") {
    const pt = f >= 604 && f < 644, fp = f >= 644;
    out.push(person("dev", f, [SX - 0.75, 0.0, -0.55], DEV, { seed: 61, expr: f < 590 ? "shock" : "nervous", pose: fp ? { l: "facepalm" } : pt ? { r: "point" } : null, shake: f >= 568 && f < 580 ? 1 : 0 }));
    out.push(ui("issue", [SX - 0.15, 2.78, -0.95], 0.95, 1024, 600, "issue2", (p, g) => paintPanel(g, 1024, 600, { phase: "issue", ver: "v1.02", label: "STATUS: MATH CHECKS OUT", body: "Halfway never reaches zero." }),
      { scale: f < 568 ? 0 : f < 574 ? 1.5 - 0.5 * eout(ramp(f, 568, 574)) : 1 }));
  }
  if (s.id === "stuck") {
    const P = [MAXF, 0, -1.2];
    out.push(person("maxs", f, P, MAX, { seed: 54, expr: "pained", mode: "stroll", phase: 0.3, pose: { r: "reach", k: 1 }, idle: 0, noBlink: true }));
    out.push(chip("m1mm", [MAXF, 2.42, -1.15], "DESK: 1 MM", "#7b5ac9", 1, 0.19));
    if (f >= 700) out.push(fx("web", "web", [MAXF - 0.32, 1.62, -1.15], 0.42, 0, { alpha: ramp(f, 700, 712), scale: 0.6 + 0.4 * ramp(f, 700, 712) }));
    // the boss walks in for the tail and leaves a note
    if (f >= 772) {
      const x = lerp(OFF + 1.3, OFF + 0.25, ss(ramp(f, 772, 790))), walking = f < 790;
      out.push(person("boss", f, [x, 0, -0.9], BOSS, { mode: walking ? "stroll" : "stand", phase: f / 22, seed: 72, expr: f < 806 ? "stern" : "smile", look: -1, pose: walking ? null : f < 806 ? { r: "point" } : { r: "cup" }, idle: walking ? 0 : 1 }));
      if (f >= 798) out.push(ui("note", [MAXF + 0.02, 1.2, -1.1], 0.34, 420, 400, "note", (p, g) => paintSticky(g, 420, 400, ["ALMOST", "THERE"]), { scale: f < 804 ? 1.6 - 0.6 * eout(ramp(f, 798, 804)) : 1 }));
    }
  }
  return out;
}
