// DEMO 1 "Arrival": smooth cinematic entrance and exit. One take: a car glides in at night, brakes (nose dips, rocks back), waits, squats and pulls away.
import { begin } from "/eplib.js";
import { roundedBoxGeo, plastic } from "/blocky.js";
import { follow, keys } from "/anim/kit.js";
export const END = 210; const SEC = END / 30, STOP = -22, LANE = 3.6;

// speed first, everything else comes from it: brake with a firm end, pull away gently then harder
const V0 = 27, B0 = 0.75, B1 = 2.25, GO = 3.45;
const vel = (t) => t < B0 ? V0 : t < B1 ? V0 * (1 - ((t - B0) / (B1 - B0)) ** 1.35) : t < GO ? 0 : 15 * (t - GO) ** 2 / (t - GO + 0.45);
const D = 1 / 240, dist = [0]; for (let i = 1; i <= SEC * 240 + 60; i++) dist.push(dist[i - 1] + D * (vel((i - 1) * D) + vel(i * D)) / 2);
const s = (t) => { const x = Math.min(Math.max(t / D, 0), dist.length - 1), i = Math.min(Math.floor(x), dist.length - 2); return dist[i] + (dist[i + 1] - dist[i]) * (x - i); };
const Z0 = STOP - s(B1), z = (t) => Z0 + s(t);
const lane = keys([[0, { x: -2.6 }], [34, { x: LANE }], [60, { x: LANE }], [130, { x: LANE - 0.6 }]]), xAt = (t) => lane(s(t)).x, yaw = (t) => Math.atan((lane(s(t) + 0.05).x - lane(s(t) - 0.05).x) / 0.1);
const acc = (t) => (vel(t + 0.004) - vel(t - 0.004)) / 0.008;
const pitch = follow((t) => -acc(t) * 0.0032, { seconds: SEC, f: 1.7, z: 0.3 }), heave = follow((t) => -Math.abs(acc(t)) * 0.006, { seconds: SEC, f: 2.1, z: 0.35 });
const roll = follow((t) => (yaw(t + 0.02) - yaw(t - 0.02)) / 0.04 * vel(t) * 0.006, { seconds: SEC, f: 1.6, z: 0.35 });
const brake = keys([[0, { on: 0.5 }], [B0, { on: 0.5 }], [B0 + 0.08, { on: 3 }], [GO - 0.1, { on: 3 }], [GO, { on: 1.3 }]]);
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
  M.root.position.set(X + xAt(t), 0.01, z(t)); M.root.rotation.y = yaw(t);
  M.body.position.y = heave(t); M.body.rotation.set(pitch(t), 0, roll(t));
  for (const w of M.wheels) w.rotation.x = s(t) / 1.25;
  const b = brake(t).on; for (const m of M.red) m.emissiveIntensity = b; M.glow.intensity = b * 26;
  H.actor(M.root);
  const c = crane(t), jolt = t > B1 ? 0.09 * Math.exp(-6 * (t - B1)) * Math.sin(15 * (t - B1)) : 0;   // the stop is felt in the camera too
  S.cam = { pos: [X + c.x, c.y + jolt, c.z], look: [X + lookX(t), c.up + jolt * 0.5, lookZ(t)], fov: c.fov };
  S.center = [X + xAt(t), 0, z(t)]; S.shadowR = 16; S.dof = [3, Math.hypot(lookX(t) - c.x, lookZ(t) - c.z)];
  H.mood("night"); S.grade = { expo: 0.86, sat: 1.12, vig: 0.4 }; S.bloom = 0.9;
  return S;
}
export const things = () => [M.root];   // for engine/anim/stress.mjs
