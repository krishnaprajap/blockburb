// DEMO 1 "Arrival": smooth cinematic entrance and exit. A car with a character: it stretches with speed, stands on its nose
// to stop, looks round (the headlights blink), sits back on its tail and launches on two wheels. The camera rides with it.
import { begin } from "/eplib.js";
import { roundedBoxGeo, plastic } from "/blocky.js";
import { follow, keys } from "/anim/kit.js";
import { stage, boing, smooth, elastic } from "/anim/toon.js";
import { film, path, shake, handheld, aim } from "/anim/cine.js";
export const END = 186; const SEC = END / 30, STOP = -22, LANE = 3.6;

// speed first, everything else comes from it: brake with a firm end, pull away gently then harder
const V0 = 27, B0 = 0.75, B1 = 2.25, GO = 4.25;
const vel = (t) => t < B0 ? V0 : t < B1 ? V0 * (1 - ((t - B0) / (B1 - B0)) ** 1.35) : t < GO ? 0 : 34 * (t - GO) ** 2 / (t - GO + 0.3);
const D = 1 / 240, dist = [0]; for (let i = 1; i <= SEC * 240 + 60; i++) dist.push(dist[i - 1] + D * (vel((i - 1) * D) + vel(i * D)) / 2);
const s = (t) => { const x = Math.min(Math.max(t / D, 0), dist.length - 1), i = Math.min(Math.floor(x), dist.length - 2); return dist[i] + (dist[i + 1] - dist[i]) * (x - i); };
const Z0 = STOP - s(B1), z = (t) => Z0 + s(t);
const lane = keys([[0, { x: -2.6 }], [34, { x: LANE }], [60, { x: LANE }], [130, { x: LANE - 0.6 }]]), xAt = (t) => lane(s(t)).x, yaw = (t) => Math.atan((lane(s(t) + 0.05).x - lane(s(t) - 0.05).x) / 0.1);
const acc = (t) => (vel(t + 0.004) - vel(t - 0.004)) / 0.008;
film({ blur: (f) => (f / 30 > GO + 0.12 && f / 30 < GO + 0.8 ? 5 : 1) });
const pitch = follow((t) => -acc(t) * 0.0044, { seconds: SEC, f: 1.9, z: 0.2 }), heave = follow((t) => -Math.abs(acc(t)) * 0.006, { seconds: SEC, f: 2.1, z: 0.35 });
const roll = follow((t) => (yaw(t + 0.02) - yaw(t - 0.02)) / 0.04 * vel(t) * 0.006, { seconds: SEC, f: 1.6, z: 0.35 });
const brake = keys([[0, { on: 0.5 }], [B0, { on: 0.5 }], [B0 + 0.08, { on: 3 }], [GO - 0.12, { on: 3 }], [GO, { on: 1.3 }]]);
// the camera operator: watches the car a little late, eases, never whips
const lookX = follow((t) => xAt(t), { seconds: SEC, f: 0.9, z: 0.95 }), lookZ = follow((t) => Math.max(z(t + 0.12), -52), { seconds: SEC, f: 1.0, z: 0.95, r: 0.6 });
const crane = keys([[0, { y: 1.7, x: -5.6, z: -0.5, fov: 40, up: 3.0 }], [2.6, { y: 2.0, x: -5.4, z: -1.6, fov: 47, up: 2.9 }], [4.4, { y: 3.0, x: -6.7, z: -2.0, fov: 60, up: 2.7 }], [SEC, { y: 6.6, x: -3.0, z: -4, fov: 46, up: 3.0 }]]);

let M = null;
function make(A) {
  const { THREE, scene, PR } = A, root = new THREE.Group(), body = new THREE.Group(), car = PR.car("#d8342f"), wheels = []; root.add(body); scene.add(root);
  for (const m of [...car.children]) {
    if (m.geometry.type !== "CylinderGeometry") { body.add(m); continue; }
    let w = wheels.find((g) => g.position.x * m.position.x > 0 && g.position.z * m.position.z > 0);
    if (!w) { w = new THREE.Group(); w.position.copy(m.position); wheels.push(w); root.add(w); const side = Math.sign(m.position.x);
      for (let k = 0; k < 5; k++) { const sp = new THREE.Mesh(roundedBoxGeo(0.1, 0.62, 0.2, 0.04), plastic({ color: "#3a3f4a" })), a = k * Math.PI * 0.4; sp.position.set(side * 0.49, Math.cos(a) * 0.38, Math.sin(a) * 0.38); sp.rotation.x = a; w.add(sp); } }
    m.position.set(0, 0, 0); w.add(m);
  }
  const red = [], lamps = []; body.traverse((m) => { if (m.isMesh && m.material.emissive) { const h = m.material.emissive.getHexString(); if (h === "ff3b30") red.push(m.material = m.material.clone()); if (h === "fff3c4") { m.material = m.material.clone(); m.material.emissiveIntensity = 2.0; } } });
  for (const x of [-1.9, 1.9]) { const l = new THREE.SpotLight("#ffe9b8", 260, 60, 0.42, 0.7, 1.6); l.position.set(x, 2.2, 6.1); l.target.position.set(x * 1.3, -0.6, 22); body.add(l, l.target); lamps.push(l); }
  const glow = new THREE.PointLight("#ff3b30", 0, 16, 1.8); glow.position.set(0, 2.1, -6.8); body.add(glow);
  root.userData.kind = "democar"; return { root, body, wheels, red, glow };
}
export function shot(f, A) {
  const H = begin(f, A), S = H.S, X = H.X, t = f / 30; M = M || make(A);
  H.night([X, 0, -14], 210); S.motion = false; A.camera.near = 1.2;   // the town's grass lies 0.03 under the road: with the default 0.2 a low camera makes them flicker
  // cartoon body: long and low at speed, short and tall when it stops, back on its haunches before it goes, front wheels in the air when it does
  const wind = smooth((t - GO + 0.62) / 0.42) * (1 - smooth((t - GO - 0.02) / 0.08)), wheelie = t > GO ? 0.24 * smooth((t - GO) / 0.14) * (1 - smooth((t - GO - 0.45) / 0.35)) : 0, shiver = wind * 0.035 * Math.sin(t * 70), nose = 0.13 * smooth((t - B1 + 0.3) / 0.3) * (1 - smooth((t - B1 - 0.02) / 0.12));
  const len = 1 + 0.1 * Math.min(1, vel(t) / V0) * smooth(2 - t) - 0.16 * nose / 0.13 - boing(t - B1, 0.1, 2.4, 0.22) - 0.13 * wind + (t > GO ? 0.24 * smooth((t - GO) / 0.12) * (1 - smooth((t - GO - 0.5) / 0.5)) : 0), tall = 1 / Math.sqrt(len), look = 0.16 * (smooth((t - 2.75) / 0.18) - 2 * smooth((t - 3.1) / 0.2) + smooth((t - 3.45) / 0.18));
  M.root.position.set(X + xAt(t), 0.01, z(t) + shiver); M.root.rotation.set(0, yaw(t), 0, "YXZ"); { const piv = nose > wheelie ? 4.1 : -4.1, a = nose - wheelie; M.root.rotation.x = a; const back = piv - piv * Math.cos(a); M.root.position.y += Math.abs(piv * Math.sin(a)); M.root.position.z += back; }
  M.body.scale.set(tall, tall, len); M.body.position.y = heave(t) + 0.5 * boing(t - B1, 0.35, 2.4, 0.25); M.body.rotation.set(pitch(t) * (t > GO ? 0.3 : 1) - 0.1 * wind, look, roll(t) + 0.35 * look);
  { M.root.updateMatrixWorld(true); const low = new A.THREE.Box3(), b = new A.THREE.Box3(); M.body.traverse((m) => { if (m.isMesh) low.union(b.setFromObject(m, true)); }); M.body.position.y += Math.max(0, 0.12 - low.min.y); }   // the tail squats onto the road, never into it
  for (const w of M.wheels) w.rotation.x = s(t) / 1.25;
  const blink = [2.62, 3.62].some((q) => t > q && t < q + 0.1); M.body.traverse((m) => { if (m.isSpotLight) m.visible = true, m.intensity = blink ? 8 : 260; }); const b = brake(t).on; for (const m of M.red) m.emissiveIntensity = b; M.glow.intensity = b * 26;
  H.actor(M.root);
  const fx = (M.fx ??= stage(A)); fx.begin(); for (let k = 0; k < 9; k++) { const h = B1 - 0.62 + k * 0.075; for (const x of [-1.8, 1.8]) fx.dust(t - h, [X + xAt(h) + x, 0.03, z(h) + 3.6], { size: 0.75, n: 4, life: 0.6, seed: k + x, color: "#c9cfe2", op: 0.5 }); } for (let k = 0; k < 14; k++) { const h = GO - 0.42 + k * 0.05; for (const x of [-1.8, 1.8]) fx.dust(t - h, [X + xAt(h) + x, 0.03, z(h) - 4.6], { size: 1.0, n: 4, life: 0.7, seed: k * 3 + x, color: "#c9cfe2", op: 0.55, dir: Math.PI, spread: 0.7 }); }
  // the camera: low in the lane ahead, backs off as it fills the frame; the launch goes past the lens and we whip round after it
  const go = smooth((t - GO - 0.02) / 0.2), away = z(t), c = path([[0, { pos: [0.6, 1.1, 6], look: [0.8, 2.8, -40], fov: 46, roll: 0.03 }], [1.3, { pos: [-0.6, 1.2, 1.5], look: [LANE - 1.0, 2.6, STOP - 4], fov: 50, roll: -0.03 }], [B1, { pos: [0.4, 1.4, -3.6], look: [LANE + 0.45, 2.7, STOP], fov: 60, roll: -0.05 }], [2.9, { pos: [1.5, 2.0, -4.6], look: [LANE + 0.4, 2.7, STOP], fov: 58 }], [GO - 0.1, { pos: [0.2, 1.1, -4.4], look: [LANE + 0.5, 2.8, STOP], fov: 62, roll: 0.05 }], [GO + 0.5, { pos: [-4.6, 1.4, -7], look: [LANE + 1.2, 2.8, STOP], fov: 76, roll: -0.08 }], [GO + 1.0, { pos: [-4.4, 2.2, -8], look: [LANE - 0.5, 2.3, STOP], fov: 62, roll: 0.05 }], [SEC, { pos: [0.4, 4.0, -9], look: [LANE, 2.2, STOP], fov: 42 }]])(t); c.look = [c.look[0] + (xAt(t) - LANE) * go, c.look[1], c.look[2] + (away - STOP) * go];
  aim(S, { ...c, pos: [X + c.pos[0], c.pos[1], c.pos[2]], look: [X + c.look[0], c.look[1], c.look[2]] }, A.camera, [handheld(t, 0.8), shake(t, [[B1, 0.3], [GO + 0.5, 0.2]])]); void lookX; void crane; void elastic;
  S.center = [X + xAt(t), 0, z(t)]; S.shadowR = 16; S.dof = [2.4, 12];
  H.mood("night"); S.grade = { expo: 0.86, sat: 1.12, vig: 0.4 }; S.bloom = 0.9; S.ov.push(fx.end);
  return S;
}
export const things = () => [M.root];   // for engine/anim/stress.mjs
