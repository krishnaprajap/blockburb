// /anim/toon.js (3D engine only): the cartoon grammar as reusable systems. Everything is a pure function of time (any frame order).
//   squash(k) hits(...)      squash + stretch that keeps the volume; a landing that flattens, then rings
//   timing([...])            impact holds + comedic pauses: story time stops while the screen keeps running
//   take(t, opts)            the oversized reaction (shrink in, burst out, quiver, settle)
//   boing, wobble            elastic movement; chain(...) = secondary motion for tails, ears, cloth, straps (springs follow springs)
//   stage(A)                 the effects: dust, rings, debris, sweat, stars, action lines, eye pops, cracks
import * as THREE from "/three.module.js";
import { follow } from "./kit.js";
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), TAU = Math.PI * 2;
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const ramp = (t, a, b) => clamp((t - a) / (b - a));
export const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // the same "random" number for the same n, always

// squash(k): k > 0 stretches along y, k < 0 squashes. [xz scale, y scale] with the volume kept
export const squash = (k) => { const y = k >= 0 ? 1 + k : 1 / (1 - k); return [1 / Math.sqrt(y), y]; };
// a ring after a hit: starts at 0 with full speed, amplitude a, f times a second, dies out with z
export const boing = (t, a = 1, f = 3, z = 0.25) => (t <= 0 ? 0 : a * Math.exp(-z * TAU * f * t) * Math.sin(TAU * f * Math.sqrt(1 - z * z) * t));
export const wobble = (t, a = 1, f = 9, decay = 5) => (t <= 0 ? 0 : a * Math.exp(-decay * t) * Math.sin(TAU * f * t));
// hits(t, [[time, strength], ...]): the squash of every landing added up (negative first = flat, then a stretch, then rest)
export const hits = (t, list, f = 2.6, z = 0.28) => list.reduce((s, [h, k]) => s - boing(t - h, k, f, z), 0);
// from one value to another like a rubber band: overshoot = how far past, f = speed
export const elastic = (t, from, to, f = 2.4, z = 0.32) => { if (t <= 0) return from; const w = TAU * f, d = w * Math.sqrt(1 - z * z); return to + (from - to) * Math.exp(-z * w * t) * (Math.cos(d * t) + (z * w / d) * Math.sin(d * t)); };

// timing([[storyTime, hold], ...]) -> { at(screen) = story seconds, screen(story) = when that story moment is on screen, extra }
// An impact hold = 0.07-0.13 s, a comedic pause = 0.4-0.9 s. creep = how much still moves during the hold (a dead freeze looks broken).
export function timing(list, creep = 0.04) {
  const L = [...list].sort((a, b) => a[0] - b[0]); let e = 0; const S = L.map(([s, h]) => { const o = { s, h, on: s + e }; e += h * (1 - creep); return o; });
  return { at: (t) => { let off = 0; for (const o of S) { if (t <= o.on) break; if (t < o.on + o.h) return o.s + (t - o.on) * creep; off += o.h * (1 - creep); } return t - off; }, screen: (s) => { let off = 0; for (const o of S) if (s > o.s) off += o.h * (1 - creep); return s + off; }, extra: e };
}

// take(t, { size, hold }): what a cartoon body does when it sees something. t = seconds since it saw it.
// st = body stretch, hd = head stretch, up = hop, open = eyes / mouth 0..1.3, shake = quiver. Phases: shrink in 0.16 s, burst out 0.1 s, hold + quiver, settle.
export function take(t, { size = 1, hold = 0.55 } = {}) {
  if (t <= 0) return { st: 1, hd: 1, up: 0, open: 0, shake: 0, phase: 0 };
  const a = 0.17, b = 0.27, inn = smooth(t / a) * (1 - smooth((t - a) / (b - a))), out = elastic(t - a, 0, 1, 3.1, 0.3) * (1 - smooth((t - b - hold) / 0.4)), q = t > b && t < b + hold ? Math.sin(t * TAU * 13) * (1 - (t - b) / hold) : 0;
  return { st: 1 - 0.2 * size * inn + 0.26 * size * out, hd: 1 - 0.22 * size * inn + 0.42 * size * out, up: 0.7 * size * Math.max(0, out) * (1 - smooth((t - b) / 0.35)) - 0.25 * size * inn, open: Math.max(0, out) * 1.05, shake: q * 0.05 * size, phase: t < a ? 1 : t < b + hold ? 2 : 3 };
}

// chain((t) => [x, y, ...], { n, seconds, f, z, lag }): n links, each one a spring chasing the link before it. Returns at(t) = [[x, y, ..], ...]
export function chain(root, { n = 4, seconds, f = 3.2, z = 0.35, slower = 0.86, gain = 1.12 } = {}) {
  const w = root(0).length, L = []; let prev = (t, c) => root(t)[c];
  for (let i = 0; i < n; i++) { const p = prev, S = Array.from({ length: w }, (_, c) => follow((t) => p(t, c) * (i ? gain : 1), { seconds, f: f * slower ** i, z, r: 0.2 })); prev = (t, c) => S[c](t); L.push(prev); }
  return (t) => L.map((g) => Array.from({ length: w }, (_, c) => g(t, c)));
}

// ---- effects ------------------------------------------------------------------------------------------------------------------------------
// const fx = stage(A) once; fx.begin() at the top of every shot call (hides everything), then ask for what the frame needs. Never checked as solids.
export function stage({ scene, camera }, room = {}) {
  // the town's grass is one 1000 x 1000 rectangle: at some low camera angles the software renderer gets its depth wrong for a frame and it flashes through the road.
  // Here (only for shots that use this stage) the same grass in small pieces takes its place: same picture, no flash
  const lawns = []; scene.traverse((o) => { const g = o.isMesh && !o.userData.lawn && o.geometry.type === "PlaneGeometry" && o.geometry.parameters; if (g && g.width >= 400 && g.height >= 400 && g.widthSegments === 1) lawns.push(o); });
  for (const o of lawns) { const { width: w, height: h } = o.geometry.parameters; o.geometry = new THREE.PlaneGeometry(w, h, Math.ceil(w / 10), Math.ceil(h / 10)); o.userData.lawn = true; }
  let ready = false; const all = [], pools = {}, V = (a) => new THREE.Vector3(...a);
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const puffT = canvas(128, 128, (g) => { for (const [x, y, r] of [[64, 70, 44], [40, 74, 28], [90, 76, 28], [52, 46, 28], [80, 48, 26]]) { const q = g.createRadialGradient(x, y - r * 0.2, r * 0.1, x, y, r); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.72, "rgba(255,255,255,0.85)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } });
  const softT = canvas(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.4, "rgba(255,255,255,0.45)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  const starT = canvas(128, 128, (g) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 24 : 56; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.lineJoin = "round"; g.lineWidth = 9; g.strokeStyle = "#7a4a00"; g.stroke(); g.fillStyle = "#ffd42e"; g.fill(); });
  const dropT = canvas(64, 96, (g) => { g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(44, 34, 58, 48, 58, 64); g.arc(32, 64, 26, 0, Math.PI); g.bezierCurveTo(6, 48, 20, 34, 32, 4); g.fillStyle = "#7fd4ff"; g.fill(); g.lineWidth = 4; g.strokeStyle = "#ffffff"; g.stroke(); g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(22, 62, 6, 11, 0.3, 0, 7); g.fill(); });
  const crackT = canvas(1024, 1024, (g) => { g.translate(512, 512); g.lineCap = "round"; for (let i = 0; i < 15; i++) { let a = i / 15 * TAU + rnd(i) * 0.3, x = Math.cos(a) * 60, y = Math.sin(a) * 60; const n = 7 + Math.floor(rnd(i + 9) * 4); for (let k = 0; k < n; k++) { const a2 = a + (rnd(i * 31 + k) - 0.5) * 1.1, l = 34 + rnd(i * 7 + k) * 30, x2 = x + Math.cos(a2) * l, y2 = y + Math.sin(a2) * l; g.lineWidth = 15 * (1 - k / n) + 2; g.strokeStyle = "rgba(24,24,32,0.92)"; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); if (k > 1 && rnd(i * 13 + k) > 0.55) { const a3 = a2 + (rnd(k + i) > 0.5 ? 0.9 : -0.9); g.lineWidth = 5; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 + Math.cos(a3) * 46, y2 + Math.sin(a3) * 46); g.stroke(); } x = x2; y = y2; } } });
  const add = (m) => { m.userData.nd = "skip"; m.frustumCulled = false; m.visible = false; scene.add(m); all.push(m); return m; };
  const pool = (name, make) => { const p = (pools[name] ??= { L: [], i: 0 }); if (ready && p.i >= p.L.length) throw new Error(`stage: more than ${p.L.length} "${name}" sprites at once: stage(A, { ${name}: ${p.L.length * 2} })`); if (p.i >= p.L.length) p.L.push(add(make())); const m = p.L[p.i++]; m.visible = true; return m; };
  const sprite = (tex, blend) => () => new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, ...(blend ? { blending: THREE.AdditiveBlending } : {}) }));
  const face = []; const bill = (m, p, w, h, rot = 0) => { m.position.set(...p); m.scale.set(w, h, 1); face.push([m, rot]); };
  const X = {
    begin() { for (const m of all) m.visible = false; for (const k in pools) pools[k].i = 0; face.length = 0; },
    end() { camera.updateMatrixWorld(); for (const [m, r] of face) { m.quaternion.copy(camera.quaternion); m.rotateZ(r); } },   // put into S.ov: turns every sprite to the final camera
    // a burst of cartoon dust. t = seconds since; at = [x, y, z] ground point; size, n, dir (0 = ring all round, or an angle + spread)
    dust(t, at, { size = 1, n = 12, life = 0.7, color = "#e8dcc6", dir = null, spread = 1.1, seed = 0, up = 1, op = 0.85 } = {}) {
      if (t < 0 || t > life) return; for (let i = 0; i < n; i++) { const r = (k) => rnd(seed * 17 + i * 5.3 + k), a = dir === null ? i / n * TAU + r(1) * 0.5 : dir + (r(1) - 0.5) * 2 * spread, k = clamp(t / (life * (0.7 + 0.3 * r(2)))); if (k >= 1) continue;
        const d = size * (0.5 + 2.4 * (1 - Math.exp(-4.5 * k)) * (0.6 + 0.6 * r(3))), s = size * (0.75 + 0.7 * r(4)) * (0.35 + 1.05 * Math.sqrt(k)) * (k > 0.5 ? 1 - 0.55 * ((k - 0.5) / 0.5) : 1);
        const m = pool("puff", sprite(puffT)); m.material.color.set(color); m.material.opacity = op * (1 - k ** 3); bill(m, [at[0] + Math.sin(a) * d, at[1] + s * 0.36 + up * size * k * (0.3 + 0.7 * r(5)), at[2] + Math.cos(a) * d], s, s, r(6) * 6 + k * (r(7) - 0.5) * 2); } },
    // a flat shock ring running out over the ground
    ring(t, at, { size = 6, life = 0.38, color = "#ffffff", op = 0.8 } = {}) { if (t < 0 || t > life) return; const k = t / life, m = pool("ring", () => { const g = new THREE.RingGeometry(0.76, 1, 72); g.rotateX(-Math.PI / 2); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide })); });
      m.position.set(at[0], at[1] + 0.06, at[2]); m.scale.setScalar(size * (0.12 + 0.88 * (1 - (1 - k) ** 3))); m.material.color.set(color); m.material.opacity = op * (1 - k) ** 1.4; },
    // chunks of road flying up (real parabolas, they bounce once)
    debris(t, at, { n = 16, size = 0.3, speed = 11, color = "#565a64", life = 1.5, seed = 0, g = 30, dir = null, spread = 1, from = 0 } = {}) { /* from: how far out the pieces start (outside whoever landed) */ if (t < 0 || t > life) return; for (let i = 0; i < n; i++) { const r = (k) => rnd(seed * 23 + i * 3.7 + k), a = dir === null ? r(1) * TAU : dir + (r(1) - 0.5) * 2 * spread, vh = speed * (0.3 + 0.6 * r(2)), vy = speed * (0.6 + 0.7 * r(3)), T1 = 2 * vy / g; let y, h;
        if (t < T1) { y = vy * t - 0.5 * g * t * t; h = vh * t; } else { const u = Math.min(t - T1, 0.56 * vy / g), v2 = vy * 0.28; y = Math.max(0, v2 * u - 0.5 * g * u * u); h = vh * T1 + vh * 0.35 * u; } const s = size * (0.5 + r(4)) * (1 - smooth((t - life + 0.3) / 0.3)), m = pool("chunk", () => { const q = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true })); q.castShadow = true; return q; });
        m.material.color.set(color); m.scale.set(s, s * 0.75, s * 0.9); const w = Math.min(t, T1 + 0.2); m.rotation.set(r(5) * 6 + w * 9 * (r(6) - 0.5), r(7) * 6 + w * 7, 0); m.position.set(at[0] + Math.sin(a) * (from + h), at[1] + y + s * 0.3, at[2] + Math.cos(a) * (from + h)); } },
    crack(t, at, { size = 9, op = 1, rot = 0 } = {}) { if (t < 0) return; const m = pool("crack", () => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: crackT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 })); }); m.position.set(at[0], at[1] + 0.05, at[2]); m.rotation.y = rot; m.scale.setScalar(size * (0.35 + 0.65 * (1 - (1 - clamp(t / 0.09)) ** 3))); m.material.opacity = op; },
    // drops that jump off a frightened head
    sweat(t, head, { n = 5, size = 0.4, life = 0.55, every = 0, seed = 0, ry = 0 } = {}) { if (t < 0) return; const u = every ? t % every : t, c = every ? Math.floor(t / every) : 0; if (u > life) return; for (let i = 0; i < n; i++) { const r = (k) => rnd(seed + c * 41 + i * 7.1 + k), a = (i / Math.max(1, n - 1) - 0.5) * 2.7, v = 4.5 + 2 * r(1), k = u / life, x = Math.sin(a) * (0.75 + v * 0.55 * u), y = 0.45 + Math.cos(a) * (0.5 + v * u) - 9 * u * u, m = pool("drop", sprite(dropT)); m.material.opacity = 1 - k ** 4; const s = size * (0.7 + 0.5 * r(2)) * smooth(u / 0.05); bill(m, [head[0] + Math.cos(ry) * x, head[1] + y, head[2] - Math.sin(ry) * x], s * 0.66, s, -a); } },
    // stars going round a hurt head
    stars(t, head, { n = 5, r = 1.35, size = 0.5, life = 9 } = {}) { if (t < 0 || t > life) return; const k = smooth(t / 0.18) * (1 - smooth((t - life + 0.25) / 0.25)); for (let i = 0; i < n; i++) { const a = i / n * TAU + t * 4.6, m = pool("star", sprite(starT)); m.material.opacity = 1; bill(m, [head[0] + Math.cos(a) * r * k, head[1] + 0.18 * Math.sin(a * 2 + t * 3), head[2] + Math.sin(a) * r * k], size * k, size * k, Math.sin(t * 7 + i) * 0.4); } },
    // a soft glow in the world (a light bulb, an eye, a door)
    glow(at, size, color, op = 1) { const m = pool("glow", sprite(softT, true)); m.material.color.set(color); m.material.opacity = op; bill(m, at, size, size); return m; },
    pools,
  };
  // every sprite is made now, in a fixed order: three draws see-through things of equal depth in the order they were made, so making them on demand would
  // let a render that starts at frame 300 differ from one that starts at 0
  const ROOM = { puff: 220, ring: 6, chunk: 60, crack: 6, drop: 24, star: 12, glow: 110, ...room }, fill = { puff: () => X.dust(0.01, [0, 0, 0], { n: 1 }), ring: () => X.ring(0.01, [0, 0, 0]), chunk: () => X.debris(0.01, [0, 0, 0], { n: 1 }), crack: () => X.crack(0.01, [0, 0, 0]), drop: () => X.sweat(0.01, [0, 0, 0], { n: 1 }), star: () => X.stars(0.01, [0, 0, 0], { n: 1 }), glow: () => X.glow([0, 0, 0], 1, "#fff") };
  for (const n in fill) for (let i = 0; i < ROOM[n]; i++) fill[n](); X.begin(); ready = true;
  X.puffTexture = puffT; X.softTexture = softT; return X;
}

// eyePop(c, k): telescope eyes for a blocky head, k = 0 (hidden) .. 1.3. Two white balls shoot out of the face on stalks; look = [x, y] pupils
export function eyePop(c, k, { look = [0, 0], shake = 0, size = 1 } = {}) {
  let E = c.__pop; if (!E) { E = c.__pop = [-1, 1].map((s) => { const g = new THREE.Group(), w = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.25 }), ball = new THREE.Mesh(new THREE.SphereGeometry(0.27, 28, 20), w), stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 1, 20), w), pupil = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 12), new THREE.MeshStandardMaterial({ color: "#121218", roughness: 0.2 }));
      stalk.rotation.x = Math.PI / 2; g.add(ball, stalk, pupil); g.userData = { s, ball, stalk, pupil }; g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.userData.nd = "world"; } }); c.headG.add(g); return g; }); }
  for (const g of E) { const { s, ball, stalk, pupil } = g.userData; g.visible = k > 0.02; if (!g.visible) continue; const out = 0.42 + 0.78 * k * size, w = 0.55 + 0.6 * Math.min(1, k); g.position.set(s * 0.25, 0.1, 0.32); ball.position.set(s * 0.05 * k + shake * s, 0.05 * k, out); ball.scale.set(w, w * (1 + 0.32 * k), w); stalk.position.set(0, 0.02 * k, out / 2); stalk.scale.set(w * 0.9, out, w * 0.9);
    pupil.position.set(ball.position.x + look[0] * 0.12, ball.position.y + look[1] * 0.12, out + 0.27 * w - 0.02); pupil.scale.set(0.9, 1.1, 0.5); }
}
