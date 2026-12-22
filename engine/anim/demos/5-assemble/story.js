// DEMO 5 "Assemble": 174 blocks, staggered. Blocks leap off four pallets and build a tower in a spiral, the crown closes, a flag springs up,
// a wave runs through it; one block is late. The camera flies through the swarm, finds the late one, and lets it have its moment.
import { begin } from "/eplib.js";
import { roundedBoxGeo, plastic } from "/blocky.js";
import { track, springAt } from "/anim/index.js";
import { follow, keys } from "/anim/kit.js";
import { stage, smooth } from "/anim/toon.js";
import { film, path, shake, handheld, aim } from "/anim/cine.js";
export const END = 240; const SEC = END / 30, B = 0.9, G = 0.01, CZ = -33;

// the tower, in building order: rings from the ground up, each ring a spiral; a door, windows, a wider crown with teeth
const ring = (n) => { const h = (n - 1) / 2, P = []; for (let i = 0; i < n - 1; i++) P.push([-h + i, h]); for (let i = 0; i < n - 1; i++) P.push([h, h - i]); for (let i = 0; i < n - 1; i++) P.push([h - i, -h]); for (let i = 0; i < n - 1; i++) P.push([-h, -h + i]); return P; };
const RINGS = 9, T = [];
for (let y = 0; y < RINGS; y++) { const R = ring(5); for (let i = 0; i < R.length; i++) { const [x, z] = R[(i + y * 3) % R.length]; if (z === 2 && x === 0 && y < 2) continue; if (y === 5 && (x === 0 || z === 0)) continue; T.push([x, y, z, y]); } }
for (const [x, z] of ring(7)) T.push([x, RINGS, z, RINGS]);
ring(7).forEach(([x, z], i) => { if (i % 2 === 0) T.push([x, RINGS + 1, z, RINGS + 1]); });
const N = T.length, COL = ["#1d4fae", "#2259bd", "#2965cc", "#3273d8", "#3f83e0", "#5095e6", "#66a8ea", "#80bbee", "#9ccdf1", "#f3efe6", "#e8453c"];
// four pallets, taken from the top
const S0 = Array.from({ length: N }, (_, i) => { const p = i % 4, k = Math.floor(i / 4), last = Math.ceil(N / 4) - 1, q = last - k, y = Math.floor(q / 16), c = q % 16; return [(p % 2 ? 4.75 : -4.75) + (c % 4 - 1.5) * B, y, (p < 2 ? 2.2 : -3.4) + (Math.floor(c / 4) - 1.5) * B]; });
const LATE = N - 1, t0 = (i) => (i === LATE ? 5.25 : 0.02 + 4.08 * (i / N) ** 0.86);
// each block: dips, springs up, sails over (its own arc), drops in, squashes, rings out. Many overlap at any moment.
const blocks = track(Array.from({ length: N }, () => ({ go: 0, rise: 0, drop: 0, turn: 0, sq: 0, wave: 0, hop: 0 })), (tl, all) => all.forEach((o, i) => {
  if (i === LATE) for (const w of [4.35, 4.72]) tl.to(o, { hop: 0.55, duration: 0.13, ease: "power2.out" }, w).to(o, { hop: 0, duration: 0.13, ease: "power2.in" }, w + 0.13);   // the late one notices
  const s = t0(i), slow = i === LATE ? 1.25 : 1;
  tl.to(o, { sq: -0.22, duration: 0.1 * slow, ease: "sine.out" }, s).to(o, { sq: 0.24, duration: 0.09 * slow, ease: "power2.in" }, ">").to(o, { sq: 0, duration: 0.3 * slow, ease: "sine.inOut" }, ">");
  tl.to(o, { rise: 1, duration: 0.42 * slow, ease: "power2.out" }, s + 0.12 * slow).to(o, { go: 1, duration: 0.56 * slow, ease: "sine.inOut" }, s + 0.14 * slow).to(o, { turn: 1, duration: 0.6 * slow, ease: "sine.inOut" }, s + 0.12 * slow);
  tl.to(o, { drop: 1, duration: 0.24 * slow, ease: "power2.in" }, s + 0.54 * slow);
  const hit = s + 0.78 * slow; tl.to(o, { sq: -0.3, duration: 0.05 }, hit).to(o, { sq: 0, duration: 0.5, ease: "elastic.out(1.1,0.32)" }, hit + 0.05);
  const w = 6.25 + (RINGS + 1 - T[i][1]) * 0.05 + 0.02 * Math.abs(T[i][0]); tl.to(o, { wave: 1, duration: 0.14, ease: "sine.out" }, w).to(o, { wave: 0, duration: 0.6, ease: "elastic.out(1,0.4)" }, w + 0.14);
}));
const FLAG = 6.05 + 0.1, height = keys([[0.6, { y: 1.5 }], [4.6, { y: 9.4 }], [5.4, { y: 9 }], [SEC, { y: 7.4 }]]), look = follow((t) => height(t).y * 0.62 + 1.1, { seconds: SEC, f: 0.7, z: 1 });
const HITL = 5.25 + 0.78 * 1.25; film({ impact: (f) => (f === Math.round(HITL * 30) ? { x: 0.5, y: 0.34, k: 0.5, clear: 0.36, n: 50 } : null) });
let M = null;
function make(A) {
  const { THREE, scene } = A, im = new THREE.InstancedMesh(roundedBoxGeo(B * 0.985, B * 0.985, B * 0.985, 0.09), plastic({ roughness: 0.32 }), N); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.userData.nd = "skip"; im.name = "tower";
  T.forEach((p, i) => im.setColorAt(i, new THREE.Color(COL[p[3]]).offsetHSL(0, 0, ((i * 0.618) % 1 - 0.5) * 0.05))); scene.add(im);
  const flag = new THREE.Group(), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.2, 12), plastic({ color: "#f4f4f2", metalness: 0.4 })); pole.position.y = 2.1; pole.castShadow = true; flag.add(pole);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), plastic({ color: "#ffd84a", metalness: 0.6 })); knob.position.y = 4.25; flag.add(knob);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.5, 18, 6), new THREE.MeshStandardMaterial({ color: "#e0245e", roughness: 0.7, side: THREE.DoubleSide })); cloth.castShadow = true; cloth.userData.rest = cloth.geometry.attributes.position.array.slice(); flag.add(cloth);
  flag.traverse((m) => { if (m.isMesh) m.userData.nd = "skip"; }); scene.add(flag); const lamp = new THREE.PointLight("#ffb14a", 0, 22, 1.6); scene.add(lamp);
  return { im, flag, cloth, lamp };
}
export function shot(f, A) {
  const { THREE } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30; M = M || make(A); H.sunset([X, 0, CZ]); S.motion = false; A.camera.near = 1.2;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), st = blocks(t); M.im.position.set(X, 0, CZ);
  for (let i = 0; i < N; i++) {
    const o = st[i], a = S0[i], b = T[i], y0 = G + a[1] * B, y1 = G + b[1] * B, over = Math.max(y0, y1) + 1.7 + 0.5 * ((i * 0.618) % 1), y = o.drop > 0 ? over + (y1 - over) * o.drop : y0 + (over - y0) * o.rise + o.hop, k = 1 + o.sq * (1 - 2 * o.turn) ** 2, w = 1 / Math.sqrt(k), out = 0.34 * o.wave;
    const bx = b[0] * B, bz = b[2] * B, l = Math.hypot(bx, bz) || 1; p.set(a[0] + (bx - a[0]) * o.go + bx / l * out, y + B * k / 2, a[2] + (bz - a[2]) * o.go + bz / l * out);
    q.setFromEuler(e.set((i % 3 ? 1 : -1) * Math.PI / 2 * o.turn, (i % 2 ? 1 : -1) * Math.PI / 2 * o.turn, 0));
    s.set(w, k, w); if (o.turn >= 0.999) q.identity(); M.im.setMatrixAt(i, m.compose(p, q, s));
  }
  M.im.instanceMatrix.needsUpdate = true; M.im.visible = true; M.im.computeBoundingSphere();
  const up = t < FLAG ? 0 : springAt(t - FLAG, 0, 1, { stiffness: 230, damping: 11 }), top = G + (RINGS) * B; M.flag.visible = up > 0.01; M.flag.position.set(X, top - 4.4 * (1 - up), CZ); M.flag.scale.set(1, Math.max(0.05, up), 1);
  const open = Math.min(1, Math.max(0, (t - FLAG - 0.1) / 0.35)), R = M.cloth.userData.rest, C = M.cloth.geometry.attributes.position; for (let i = 0; i < C.count; i++) { const u = (R[i * 3] + 1.25) / 2.5; C.setXYZ(i, 0.08 + u * 2.5 * open, 3.35 + R[i * 3 + 1] * (0.4 + 0.6 * open) - 0.12 * u * u, 0.34 * u * Math.sin(u * 5.2 - t * 8.5) + 0.1 * u * Math.sin(u * 9 - t * 13)); } C.needsUpdate = true; M.cloth.geometry.computeVertexNormals(); M.cloth.geometry.computeBoundingSphere();
  M.lamp.position.set(X, 4.6, CZ); M.lamp.intensity = 46 * Math.min(1, Math.max(0, (t - 5.9) / 0.5));
  const fx = (M.fx ??= stage(A)); fx.begin(); const top0 = G + (RINGS + 2) * B, lt = T[LATE]; fx.dust(t - HITL, [X + lt[0] * B, top0 - B, CZ + lt[2] * B], { size: 0.7, n: 12, life: 0.55 }); fx.ring(t - HITL, [X, top0 - B, CZ], { size: 6, life: 0.4, op: 0.5 }); for (let i = 0; i < N; i += 7) { const h = t0(i) + 0.78, q = T[i]; fx.dust(t - h, [X + q[0] * B, G + q[1] * B, CZ + q[2] * B], { size: 0.32, n: 5, life: 0.35, seed: i, op: 0.6 }); }
  const ly = look(t), ls = S0[LATE], polar = (an, d, y, l, o = {}) => ({ pos: [Math.sin(an) * d, y, Math.cos(an) * d], look: l, fov: 50, ...o }); let c;   // through the swarm - the late one - follow it up - the reveal
  if (t < 4.3) c = path([[0, polar(0.5, 13.5, 1.3, [1.0, 2.2, 0], { fov: 56, roll: 0.05 })], [1.6, polar(0.2, 12.5, 1.5, [0, 3.2, 0], { fov: 60, roll: -0.04 })], [3.0, polar(-0.2, 15, 3.6, [0, 6.0, 0], { fov: 58 })], [4.3, polar(-0.4, 18.5, 8.0, [0, 7.4, 0], { fov: 54 })]])(t);
  else if (t < 5.42) { const w = t - 4.3; c = { pos: [ls[0] + 4.6 - 0.5 * w, 1.0, ls[2] + 5.4 - 0.7 * w], look: [ls[0], 0.95 + 0.3 * w, ls[2]], fov: 40, roll: 0.03 }; }
  else c = path([[5.42, { pos: [5.2, 1.4, 11.5], look: [-1, 7.6, 0], fov: 66, roll: -0.07 }], [6.05, { pos: [4.4, 3.4, 12.5], look: [0, 9.6, 0], fov: 60, roll: -0.03 }], [6.7, { pos: [5.5, 7.0, 16.5], look: [0, 8.6, 0], fov: 54 }], [SEC, { pos: [1.5, 10.5, 21.5], look: [0, 7.4, 0], fov: 50 }]])(t);
  aim(S, { ...c, pos: [X + c.pos[0], c.pos[1], CZ + c.pos[2]], look: [X + c.look[0], c.look[1], CZ + c.look[2]] }, A.camera, [handheld(t, 0.7), shake(t, [[HITL, 0.4], [FLAG + 0.05, 0.2]])]); void ly; void smooth; S.ov.push(fx.end); S.center = [X, 0, CZ]; S.shadowR = 16;
  H.mood("sunset"); S.grade = { expo: 1.0, sat: 1.02, vig: 0.26 }; S.bloom = 0.3; if (M.im) H.actor(M.im);
  return S;
}
export const info = { N };
export const things = () => [M.im, M.flag];   // for engine/anim/stress.mjs
export const cuts = [4.3, 5.42];
