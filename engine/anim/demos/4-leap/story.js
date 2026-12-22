// DEMO 4 "Leap": character movement. Hex sizes up two crates, winds up, jumps (real arc), lands deep, overshoots, settles and celebrates.
// The hips move by physics; the feet are placed by leg IK (planted = planted); arms, head and torso trail behind (follow).
import { begin } from "/eplib.js";
import { ctex } from "/blocky.js";
import { keys, follow, legIK } from "/anim/kit.js";
export const END = 180; const SEC = END / 30, G = 0.01, TOP = 2.4, RY = Math.PI / 2 - 0.62, START = [-4.3, -28.2], GRAV = 30;

// fw = units along the way he faces, up = above the ground. Stand = hips 1.94 above the sole (knees soft).
const STAND = 1.93, OFF = 1.62, AIR = 0.68, LAND = OFF + AIR, HOP = 5.5;           // take-off, time in the air, distance between the feet's spots
const up0 = 2.26, fw0 = 0.62, up1 = TOP + 1.72, fw1 = HOP - 0.42;                 // hips at take-off (on the toes) and at touch-down (legs reaching ahead)
const vy = (up1 - up0 + 0.5 * GRAV * AIR * AIR) / AIR, vf = (fw1 - fw0) / AIR;
const herm = (p0, v0, p1, v1, T, t) => { const u = t / T, a = u * u, b = a * u; return (2 * b - 3 * a + 1) * p0 + (b - 2 * a + u) * T * v0 + (-2 * b + 3 * a) * p1 + (b - a) * T * v1; };
const pre = keys([[0, { up: STAND, fw: 0 }], [0.5, { up: STAND, fw: 0.02 }], [0.78, { up: STAND + 0.03, fw: 0.05 }], [1.3, { up: 1.36, fw: -0.26 }], [1.4, { up: 1.32, fw: -0.26 }]]), W1 = 1.4;
const ring = (x0, v0, f, z, t) => { const w = 2 * Math.PI * f, d = w * Math.sqrt(1 - z * z); return Math.exp(-z * w * t) * (x0 * Math.cos(d * t) + (v0 + z * w * x0) / d * Math.sin(d * t)); };   // a landing = a damped spring that starts with the falling speed
const pumpUp = keys([[3.5, { up: 0 }], [3.82, { up: -0.42 }], [4.02, { up: 0.24 }], [4.28, { up: -0.08 }], [4.5, { up: 0 }]]);
const hips = (t) => {
  if (t <= W1) return pre(t);
  if (t <= OFF) { const T = OFF - W1; return { up: herm(1.32, 0, up0, vy, T, t - W1), fw: herm(-0.26, 0, fw0, vf, T, t - W1) }; }
  if (t <= LAND) { const u = t - OFF; return { up: up0 + vy * u - 0.5 * GRAV * u * u, fw: fw0 + vf * u }; }
  const u = t - LAND; return { up: TOP + STAND + ring(up1 - TOP - STAND, vy - GRAV * AIR, 1.75, 0.5, u) + pumpUp(t).up, fw: HOP + ring(fw1 - HOP, vf, 1.55, 0.62, u) };
};
// feet: [ankle ahead of its spot, height, foot pitch (+ = heel up)]; the ball of the foot stays down while the heel lifts
const TOE = 0.67, ANK = 0.27, STEP = { L: 0.24, R: -0.2 };
const planted = (spot, ground, pitch) => ({ fw: spot + TOE - TOE * Math.cos(pitch) + ANK * Math.sin(pitch), up: ground + TOE * Math.sin(pitch) + ANK * Math.cos(pitch), pitch });
const heel0 = keys([[1.42, { p: 0 }], [1.52, { p: 0.35 }], [OFF, { p: 0.85 }]]);
const swing = { L: keys([[0, { fw: 0, up: 0, p: 0.85 }], [0.2, { fw: -0.62, up: -0.28, p: 1.0 }], [0.42, { fw: 0.5, up: 0.62, p: 0.25 }], [AIR, { fw: 0, up: 0, p: 0 }]]), R: keys([[0, { fw: 0, up: 0, p: 0.85 }], [0.24, { fw: -0.78, up: -0.2, p: 1.1 }], [0.47, { fw: 0.36, up: 0.66, p: 0.3 }], [AIR, { fw: 0, up: 0, p: 0 }]]) };
// a deep crouch: the shin leans, so the heel comes up just enough to keep the chunky calf out of the ground
const calf = (a, h) => { const q = legIK(a.fw - h.fw, h.up - a.up), th = q.hip + q.knee; return a.up - 0.04 * Math.cos(th) - 0.53 * Math.abs(Math.sin(th)); };
const down = (spot, ground, p, h) => { const f = (q) => calf(planted(spot, ground, q), h) - ground - 0.005; if (f(p) >= 0) return planted(spot, ground, p); let a = p, b = 1.15; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (f(m) >= 0) b = m; else a = m; } return planted(spot, ground, b); };
const foot = (side, t) => {
  const h = hips(t), s = STEP[side];
  if (t <= OFF) return down(s, G, heel0(t).p, h);
  if (t < LAND) { const u = t - OFF, k = u / AIR, a = planted(s, G, 0.85), H0 = hips(OFF), H1 = hips(LAND), b = down(HOP + s, TOP, 0, H1), w = swing[side](u);   // relative to the hips: from pushing off to reaching for the landing
    const e = k * k * (3 - 2 * k), rf = (a.fw - H0.fw) * (1 - e) + (b.fw - H1.fw) * e, ru = (a.up - H0.up) * (1 - e) + (b.up - H1.up) * e; return { fw: h.fw + rf + w.fw, up: h.up + ru + w.up, pitch: w.p + b.pitch * e }; }
  const need = h.up - (TOP + ANK) - 1.7, p = Math.min(0.6, Math.max(0, need) * 1.5); return down(HOP + s, TOP, p, h);   // rising past full height lifts the heels
};
// upper body: the poses (what he means to do), then each part trails with its own weight
const want = keys([
  [0, { lean: 0.02, neck: 0, turn: 0.5, aL: 0.02, aR: 0.02, oL: -0.07, oR: 0.07, eL: -0.15, eR: -0.15, twist: 0 }],
  [0.3, { turn: 0.45, neck: 0 }], [0.55, { turn: 0, neck: -0.14, lean: 0.05 }],                                            // looks at the crates first
  [0.8, { aL: -0.3, aR: -0.3, eL: -0.4, eR: -0.4, lean: -0.05 }],                                                       // a small up before the down
  [1.32, { lean: 0.82, neck: -0.62, aL: 1.15, aR: 1.15, oL: -0.2, oR: 0.2, eL: -0.35, eR: -0.35 }], [1.42, { lean: 0.86, neck: -0.66, aL: 1.22, aR: 1.22 }],
  [OFF, { lean: 0.1, neck: -0.2, aL: -2.1, aR: -2.1, eL: -0.2, eR: -0.2 }], [OFF + 0.2, { aL: -2.75, aR: -2.6, oL: -0.35, oR: 0.35, lean: -0.08 }],
  [OFF + 0.46, { lean: 0.42, neck: 0.12, aL: -1.7, aR: -1.6, oL: -0.62, oR: 0.62, eL: -0.45, eR: -0.45 }],
  [LAND, { lean: 0.36, neck: 0.1, aL: -1.0, aR: -1.0 }], [LAND + 0.18, { lean: 0.78, neck: -0.35, aL: 0.62, aR: 0.62, oL: -0.5, oR: 0.5, eL: -0.5, eR: -0.5 }],
  [LAND + 0.55, { lean: -0.04, neck: -0.05, aL: -0.12, aR: -0.12, oL: -0.16, oR: 0.16, eL: -0.25, eR: -0.25 }], [3.2, { lean: 0.02, neck: 0, turn: 0, aL: 0, aR: 0, oL: -0.09, oR: 0.09, eL: -0.15, eR: -0.15, twist: 0 }],
  [3.5, { turn: 0.62, neck: -0.04, aL: 0, aR: 0, oL: -0.09, oR: 0.09, eL: -0.15, eR: -0.15, lean: 0.02 }],
  [3.8, { aL: -0.35, aR: -0.35, oL: -0.05, oR: 0.05, eL: -1.35, eR: -1.35, lean: 0.2, neck: 0.08 }],                                 // yes! pulls everything in first
  [4.0, { aL: -0.25, aR: -0.25, oL: -2.95, oR: 2.95, eL: -0.05, eR: -0.05, lean: -0.1, neck: -0.16 }], [4.26, { oL: -2.4, oR: 2.4, eL: -0.45, eR: -0.45, lean: 0.02 }], [4.52, { oL: -2.72, oR: 2.72, eL: -0.2, eR: -0.2, lean: -0.03 }],
  [5.2, { oL: -2.6, oR: 2.6, eL: -0.3, eR: -0.3, turn: 0.62, neck: -0.08 }], [6, { oL: -2.66, oR: 2.66, eL: -0.24, eR: -0.24, turn: 0.6, lean: 0, aL: -0.25, aR: -0.25 }],
], { late: { aR: 0.025, eL: 0.05, eR: 0.07 } });
const W = {}; const trail = (n, f, z, r = 0.7) => { W[n] = follow((t) => want(t)[n], { seconds: SEC, f, z, r }); };
trail("lean", 5, 0.62); trail("neck", 3.6, 0.5); trail("turn", 3.2, 0.62); trail("aL", 4.4, 0.42); trail("aR", 4.4, 0.42); trail("oL", 3.4, 0.4); trail("oR", 3.4, 0.4); trail("eL", 3.6, 0.36, 0.4); trail("eR", 3.6, 0.36, 0.4); trail("twist", 3.6, 0.5);
const wrist = (n) => follow((t) => -(W[n](t + 0.01) - W[n](t - 0.01)) / 0.02 * 0.03, { seconds: SEC, f: 5, z: 0.45 }), wL = wrist("aL"), wR = wrist("aR");   // hands drag behind the arms
const crate = (t) => (t > LAND ? ring(0, -1.5, 5, 0.3, t - LAND) : 0);           // the crates take the weight
const camF = follow((t) => hips(t).fw, { seconds: SEC, f: 0.85, z: 0.95, r: 0.5 }), camU = follow((t) => hips(t).up, { seconds: SEC, f: 0.8, z: 1, r: 0.2 });
const FACE = [[0, "smile"], [0.42, "suspicious"], [1.05, "angry"], [OFF, "shock"], [OFF + 0.36, "worried"], [LAND, "worried"], [LAND + 0.4, "smile"], [3.45, "smile"], [3.9, "laugh"], [4.7, "grin"]];

let M = null;
export function shot(f, A) {
  const { THREE, CH, PR, scene, placeChar } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30, d = [Math.sin(RY), Math.cos(RY)], side = [Math.cos(RY), -Math.sin(RY)];
  if (!M) {
    const tex = ctex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,0.8)"); g.addColorStop(0.5, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
    M = { box: [-1.2, 1.2].map((o) => { const c = PR.crate(TOP); c.rotation.y = RY; scene.add(c); c.userData.o = o; return c; }), puff: Array.from({ length: 22 }, () => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, color: "#e6dcc8", transparent: true, depthWrite: false })); p.userData.nd = "skip"; scene.add(p); return p; }) };
  }
  H.day([-24, 60, 40], false); A.camera.near = 1.2; const at = (fw, s = 0) => [X + START[0] + d[0] * fw + side[0] * s, START[1] + d[1] * fw + side[1] * s];
  const sag = crate(t); for (const c of M.box) { const [x, z] = at(HOP + 0.1, c.userData.o); c.position.set(x, G, z); c.scale.y = 1 + sag * 0.35; H.actor(c); }
  const h = hips(t), P = { waistX: W.lean(t), waistY: W.twist(t), neckX: W.neck(t), neckY: W.turn(t) * -1, shLX: W.aL(t), shRX: W.aR(t), shLZ: W.oL(t), shRZ: W.oR(t), elL: Math.min(0, W.eL(t)), elR: Math.min(0, W.eR(t)), wrL: wL(t), wrR: wR(t) };
  for (const k of ["L", "R"]) { const a = foot(k, t), q = legIK(a.fw - h.fw, h.up - a.up); P["hip" + k + "X"] = q.hip; P["kn" + k] = q.knee; P["an" + k] = a.pitch - q.hip - q.knee; }
  P.waistX += 0.012 * Math.sin(t * 2.4);   // breathing: never a dead hold
  const [x, z] = at(h.fw), face = FACE.filter((q) => q[0] <= t).pop()[1], bl = [0.4, 2.36, 3.42].some((b) => t >= b && t < b + 0.1) ? 1 : 0;
  M.hex = CH.hex.root; placeChar(CH.hex, [x, h.up - 2 + (t > LAND ? sag * 0.35 * TOP : 0), z], RY, P, face, bl);
  M.puff.forEach((p, i) => { const jump = i < 8, u = t - (jump ? OFF : LAND), life = jump ? 0.45 : 0.6, k = u / life, a = i * 2.4, r = 0.5 + (jump ? 1.3 : 1.9) * (1 - Math.exp(-5 * Math.max(u, 0))); p.visible = k > 0 && k < 1; if (!p.visible) return;
    const [px, pz] = at((jump ? 0.1 : HOP) + Math.cos(a) * r, Math.sin(a) * r), s = (jump ? 0.8 : 1.0) * (0.5 + 0.9 * Math.sqrt(k)); p.scale.set(s, s * 0.8, 1); p.position.set(px, (jump ? G : TOP) + 0.12 + s * 0.25 + 0.4 * k, pz); p.material.opacity = 0.6 * (1 - k) ** 1.5; });
  const [cx, cz] = at(camF(t) + 2.7 * Math.max(0, 1 - Math.max(0, t - 1.4) / 1.4) + 0.4), push = keys([[0, { d: 18.4, h: 3.4 }], [1.4, { d: 16.4, h: 2.9 }], [2.4, { d: 15.2, h: 4.6 }], [3.4, { d: 12.6, h: 5.3 }], [SEC, { d: 12.0, h: 5.7 }]])(t);
  S.cam = { pos: [cx + 1.6 - 0.35 * t, push.h, cz + push.d], look: [cx - 0.1, camU(t) + 1.05 + 0.9 * Math.min(1, Math.max(0, t - 3.3) / 0.8), cz], fov: 50 }; S.dof = [4, push.d]; S.center = [cx, 0, cz]; S.shadowR = 14;
  H.mood("day"); S.grade = { expo: 1.08, sat: 1.14, vig: 0.18 };
  return S;
}
export const info = { OFF, LAND };
export const things = () => [M.hex, ...M.box];   // for engine/anim/stress.mjs
