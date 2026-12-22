// DEMO 2 "Weight": physics-based bouncing and landing. Rubber, wood and steel fall on Main St. A shadow grows; time holds its breath;
// the safe slams (ink frame + freeze) and everything lighter flies. One last, tiny ball.
import { begin } from "/eplib.js";
import { roundedBoxGeo, plastic, ctex } from "/blocky.js";
import { bakeWorld } from "/anim/bake.js";
import { stage, timing, smooth } from "/anim/toon.js";
import { film, path, shake, handheld, aim } from "/anim/cine.js";
export const END = 210; const G = 0.01, SEC = END / 30, CX = 0, CZ = -31;

const bodies = [   // this take was picked from 12,000 simulated ones: everything stays in frame, the safe lands on its feet
  { r: 1.25, pos: [-0.9, 8.6, CZ + 2.8], vel: [0.39, -3, 0], spin: [0.5, 0, -0.5], mass: 0.5, bounce: 0.8, friction: 0.5 },   // beach ball
  { size: [1.9, 1.9, 1.9], pos: [3.11, 14, CZ - 0.8], rot: [0.73, 0.6, 1.2], vel: [0, -6, 0], spin: [-1.33, -0.21, -1.91], mass: 5, bounce: 0.24, start: 0.25 },
  { size: [1.5, 1.5, 1.5], pos: [2.89, 16, CZ - 0.49], rot: [0.83, 0.32, 1.18], vel: [0, -6, 0], spin: [1.08, -0.23, -0.5], mass: 3, bounce: 0.26, start: 0.9 },
  { r: 0.5, pos: [3.7, 14, CZ + 4.6], vel: [-1.6, -5, 0], spin: [0, 0, 2.5], mass: 0.4, bounce: 0.86, friction: 0.5, start: 1.05 },   // rubber ball
  { size: [3.3, 3.7, 3.0], pos: [-2.0, 25, CZ - 2.4], rot: [0, 0.3, 0], vel: [0, -20, 0], mass: 300, bounce: 0.04, friction: 0.9, start: 2.35 },   // the safe
];
let slam = null;
const world = bakeWorld({ seconds: SEC + 0.2, ground: G, bodies, each: ({ t, bodies: B, hits }) => {
  if (slam !== null) return; const h = hits.find((q) => q.i === 4); if (!h) return; slam = h.t;   // the shock wave: lighter and nearer hops higher
  [[0, 12], [1, 7], [2, 9], [3, 15]].forEach(([i, k]) => { const b = B[i], d = Math.hypot(b.position.x - B[4].position.x, b.position.z - B[4].position.z), v = k / (1 + 0.09 * d); b.wakeUp(); b.velocity.y = Math.max(b.velocity.y, 0) + v;
    b.velocity.x += (b.position.x - B[4].position.x) / d * v * 0.035; b.velocity.z += (b.position.z - B[4].position.z) / d * v * 0.025; b.angularVelocity.x += v * 0.12 * (i % 2 ? 1 : -1); b.angularVelocity.z += v * 0.16 * (i % 3 ? -1 : 1); });
} });
const TM = timing([[slam - 0.12, 0.34], [slam + 0.034, 0.12]], 0.06), HITF = Math.round(TM.screen(slam + 0.001) * 30);   // a breath before, an impact hold after
film({ impact: (f) => (f === HITF ? { mode: "ink", x: 0.42, y: 0.62, clear: 0.22 } : f === HITF + 1 ? { x: 0.42, y: 0.62, k: 0.8, clear: 0.3 } : null), blur: (f) => (f >= HITF - 3 && f < HITF ? 8 : 1) });
const HITS = bodies.map((_, i) => world.hits.filter((h) => h.i === i));
// rubber: a soft ball stays pressed on the road for 2-3 frames (soft hits barely squash; time stands still at the hit, and the seconds around it make up for it),
// squashes while it touches, stretches with speed, rings out in the air; volume stays the same
const PRESS = HITS.map((L, i) => L.filter((h) => h.speed > 4).map((h, k, A) => { const w = Math.min(0.2, ...[A[k - 1], A[k + 1]].filter(Boolean).map((q) => Math.abs(q.t - h.t) / 2));
  return { t: h.t, w, c: Math.min(0.045, w * 0.35), a: Math.min(0.34, (h.speed - 4) * 0.028) * (i ? 0.8 : 1) }; }));
const rubber = (i, t) => {
  let at = t, press = 0, free = 1, last = null;
  for (const h of PRESS[i]) { const u = t - h.t, d = Math.abs(u) - h.c; if (u > h.c) last = h; if (Math.abs(u) >= h.w) continue; at = h.t + Math.sign(u) * Math.max(0, d) * h.w / (h.w - h.c); press = d < 0 ? h.a * Math.cos(Math.PI * u / 2 / h.c) : 0; free = Math.min(1, Math.max(0, d) / Math.min(0.06, h.w - h.c)); }
  const v = last ? t - last.t - last.c : 0, ring = last ? last.a * 0.3 * Math.exp(-9 * v) * Math.sin(26 * v) : 0;
  return { at, k: 1 + (Math.min(0.16, Math.abs(world.at(i, at).v[1]) * 0.007) * (i ? 0.8 : 1) + ring) * free - press };
};

let M = null;
function make(A) {
  const { THREE, scene, PR } = A, add = (o) => { scene.add(o); return o; }, mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; return o; };
  const ball = (r, cols) => { const g = new THREE.Group(), sq = new THREE.Group(), tex = ctex(512, 256, (c, w, h) => { cols.forEach((k, i) => { c.fillStyle = k; c.fillRect(i * w / cols.length, 0, w / cols.length + 1, h); }); c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h * 0.09); c.fillRect(0, h * 0.91, w, h * 0.09); });
    const m = mesh(new THREE.SphereGeometry(r, 40, 28), plastic({ map: tex, roughness: 0.28 })); sq.add(m); g.add(sq); return add(Object.assign(g, { sq, m, r })); };
  const crate = (s) => { const g = new THREE.Group(), c = PR.crate(s); c.position.y = -s / 2; g.add(c); return add(g); };
  const safe = new THREE.Group(), box = (w, h, d, col, x, y, z, r = 0.08, o = {}) => { const m = mesh(roundedBoxGeo(w, h, d, r), plastic({ color: col, roughness: 0.35, metalness: 0.45, ...o })); m.position.set(x, y, z); safe.add(m); return m; };
  const cyl = (r, h, col, x, y, z) => { const m = mesh(new THREE.CylinderGeometry(r, r, h, 28), plastic({ color: col, metalness: 0.7, roughness: 0.25 })); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); safe.add(m); return m; };
  box(3.3, 3.45, 2.9, "#39485a", 0, 0.125, 0, 0.16); box(2.7, 2.85, 0.16, "#4a5c72", 0, 0.125, 1.45, 0.08); cyl(0.5, 0.22, "#d9dde3", 0.35, 0.3, 1.58); cyl(0.16, 0.34, "#2a2d36", 0.35, 0.3, 1.62);
  for (let k = 0; k < 3; k++) { const b = box(0.12, 1.25, 0.12, "#e8c15a", -0.75, 0.3, 1.66, 0.05, { metalness: 0.8 }); b.rotation.z = k * Math.PI / 3; }
  for (const x of [-1.2, 1.2]) for (const z of [-1, 1]) box(0.5, 0.26, 0.5, "#20242c", x, -1.72, z, 0.05); add(safe);
  const puffTex = ctex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,0.85)"); g.addColorStop(0.5, "rgba(255,255,255,0.4)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const puffs = Array.from({ length: 46 }, () => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: puffTex, color: "#d8cbb5", transparent: true, depthWrite: false })); p.userData.nd = "skip"; return add(p); });
  const chips = Array.from({ length: 16 }, (_, i) => add(mesh(roundedBoxGeo(0.16 + 0.1 * (i % 3), 0.12, 0.18, 0.03), plastic({ color: ["#6b6f78", "#8a8f99", "#555962"][i % 3], roughness: 0.9 }))));
  return { items: [ball(1.25, ["#ff4d4d", "#ffffff", "#2f8fff", "#ffffff", "#ffc93a", "#ffffff"]), crate(1.9), crate(1.5), ball(0.5, ["#ff3fa4", "#ff3fa4", "#ffd0ea", "#ff3fa4"]), safe], puffs, chips };
}
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export function shot(f, A) {
  const { THREE } = A, H = begin(f, A), S = H.S, X = H.X, T = f / 30, t = Math.min(TM.at(T), SEC + 0.15); M = M || make(A); H.day([26, 60, 34], false); A.camera.near = 1.2;
  const q = new THREE.Quaternion();
  M.items.forEach((o, i) => { const ru = o.sq ? rubber(i, t) : null, b = world.at(i, ru ? ru.at : t); o.visible = t >= (bodies[i].start || 0); o.position.set(X + b.p[0], b.p[1], b.p[2]); q.set(...b.q);
    if (o.sq) { const k = ru.k, low = b.p[1] - o.r - G; o.m.quaternion.copy(q); o.sq.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); o.position.y += Math.max(0, -low) + Math.max(0, o.r * k - o.r - Math.max(low, 0)) - (k < 1 ? o.r * (1 - k) * Math.max(0, 1 - Math.max(low, 0) / 0.6) : 0); }
    else o.quaternion.copy(q); if (o.visible) H.actor(o); });
  // dust: a ring from the slam, a small kick under each wooden landing; stones flicked up by the safe
  let n = 0; const puff = (x, z, u, life, size, col) => { const p = M.puffs[n++]; if (!p) return; const k = u / life; p.visible = k > 0 && k < 1; if (!p.visible) return; const s = size * (0.45 + 0.9 * Math.sqrt(k)); p.scale.set(s, s * 0.8, 1); p.position.set(X + x, G + s * 0.3 + 0.7 * k, z); p.material.opacity = 0.62 * (1 - k) ** 1.6; p.material.color.set(col); };
  for (const p of M.puffs) p.visible = false;
  const sp = world.at(4, slam + 0.05).p;
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + rnd(i, 1) * 0.3, u = t - slam, r = 1.9 + (4.6 + 2 * rnd(i, 2)) * (1 - Math.exp(-3.6 * Math.max(u, 0))); puff(sp[0] + Math.cos(a) * r, sp[2] + Math.sin(a) * r * 0.8, u, 0.85 + 0.4 * rnd(i, 3), 2.0 + 1.1 * rnd(i, 4), "#dccfb8"); }
  for (const i of [1, 2]) { const h = HITS[i][0]; if (h) for (let k = 0; k < 6; k++) { const a = k * 1.05 + i, u = t - h.t, b = world.at(i, h.t).p, r = 0.8 + 1.7 * (1 - Math.exp(-5 * Math.max(u, 0))); puff(b[0] + Math.cos(a) * r, b[2] + Math.sin(a) * r, u, 0.5, 1.0, "#e6dcc8"); } }
  M.chips.forEach((c, i) => { const u = t - slam, a = i * 2.4, v = 5 + 6 * rnd(i, 6), air = 2 * v / 30, w = Math.min(Math.max(u, 0), air); c.visible = u > 0; const r = 1.9 + (3 + 4 * rnd(i, 5)) * w; c.position.set(X + sp[0] + Math.cos(a) * r, G + 0.07 + v * w - 15 * w * w, sp[2] + Math.sin(a) * r); c.rotation.set(w * 9 * (w < air ? 1 : 0), a, w < air ? w * 7 : 0); });
  const fx = (M.fx ??= stage(A)), ts = TM.screen(slam), u = T - ts, sp0 = world.at(4, slam).p, near = smooth((T - ts + 1.0) / 0.9) * (1 - smooth(u / 0.02)); fx.begin();   // the shadow that says: move
  if (near > 0) for (let k = 0; k < 3; k++) { const m = fx.glow([0, 0, 0], 1, "#000000", 0); m.visible = false; } M.warn ??= (() => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: "#0b1024", transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.userData.nd = "skip"; A.scene.add(m); return m; })(); M.warn.visible = near > 0.01; M.warn.position.set(X + sp0[0], G + 0.03, sp0[2]); M.warn.scale.setScalar(0.6 + 2.6 * near); M.warn.material.opacity = 0.5 * near;
  fx.crack(u, [X + sp0[0], G, sp0[2]], { size: 13, op: 0.85 }); fx.ring(u, [X + sp0[0], G, sp0[2]], { size: 14, life: 0.45 }); fx.debris(u, [X + sp0[0], G, sp0[2] + 1], { n: 18, size: 0.34, speed: 13 });
  const c = path([[0, { pos: [-3.6, 2.0, 19], look: [0.2, 4.6, 0], fov: 50 }], [ts - 1.1, { pos: [-2.6, 1.6, 16.5], look: [0.4, 3.0, 0], fov: 50 }], [ts - 0.35, { pos: [-3.0, 0.9, 13.6], look: [-0.9, 6.4, -1], fov: 58, roll: -0.05 }], [ts, { pos: [-3.0, 0.9, 13.4], look: [-0.8, 3.4, -1], fov: 58, roll: -0.05 }], [ts + 0.35, { pos: [-2.6, 1.5, 16.5], look: [0.2, 4.8, 0], fov: 55 }], [ts + 2.2, { pos: [0.4, 2.2, 16.8], look: [0.3, 3.0, 0], fov: 48 }], [SEC, { pos: [1.4, 2.0, 15.6], look: [0.4, 2.6, 0], fov: 46 }]])(T);
  aim(S, { ...c, pos: [X + c.pos[0], c.pos[1], CZ + c.pos[2]], look: [X + c.look[0], c.look[1], CZ + c.look[2]] }, A.camera, [handheld(T, 0.6), shake(T, [[ts, 1.15]])]);
  H.mood("day"); S.center = [X, 0, CZ]; S.shadowR = 14; S.grade = { expo: 1.06, sat: 1.14, vig: 0.18 + 0.3 * near }; S.sunI = 3 - 0.9 * near; S.ov.push(fx.end);
  return S;
}
export const info = { slam };
export const things = () => M.items;   // for engine/anim/stress.mjs
