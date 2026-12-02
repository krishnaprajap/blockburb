// Motion pack (add-on, OFF by default): swaying trees, flowing fountain water, waving flag, birds, drifting clouds,
// chimney smoke, cycling traffic lights, passing cars. A shot turns it on with S.motion = true; otherwise reset() puts
// every touched prop back exactly as it was. Nothing in the locked town or characters is edited.
import * as THREE from "./three.module.js";
import * as P from "./props.js";
import { plastic } from "./blocky.js";

const M = { on: false, ready: false, trees: [], fountains: [], traffic: [], houses: [], flags: [], spawned: [], cars: [], birds: null, clouds: [], smoke: [] };

function streamTex() { // soft moving bands for the water streams
  const c = document.createElement("canvas"); c.width = 16; c.height = 128; const g = c.getContext("2d");
  for (let y = 0; y < 128; y++) { const v = 0.75 + 0.25 * Math.sin((y / 128) * Math.PI * 6); g.fillStyle = `rgb(${200 * v | 0},${235 * v | 0},${255 * v | 0})`; g.fillRect(0, y, 16, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3); return t;
}

function init(scene, SHOW) {
  scene.traverse((o) => {
    const k = o.userData && o.userData.kind;
    if (k === "tree") M.trees.push({ o, rz: o.rotation.z, rx: o.rotation.x, ph: (o.position.x * 0.37 + o.position.z * 0.21) % 6.28 });
    else if (k === "fountain") M.fountains.push(o);
    else if (k === "traffic") M.traffic.push(o);
    else if (k === "house") M.houses.push(o);
    else if (k === "school") M.flags.push(o.userData.flag);
  });
  M.stream = streamTex();
  M.laneParked = scene.children.filter((o) => o.userData && o.userData.kind === "car" && ((Math.abs(o.position.x - SHOW.SX) < 6) || Math.abs(o.position.z - SHOW.CZ) < 6));
  for (const fl of M.flags) { fl.userData.geo0 = fl.geometry; fl.userData.geo1 = new THREE.PlaneGeometry(3, 1.9, 16, 4); }
  const X = SHOW.SX, CZ = SHOW.CZ;
  // passing cars: [colour, lane x or z, axis, start, end, speed]
  for (const [col, lane, axis, a, b, sp, off] of [["#3fbf9f", 4, "z", 45, -205, -0.55, 0], ["#ff8a3d", -4, "z", -205, 45, 0.5, 190], ["#f4f4f2", CZ - 4, "x", X + 165, X - 165, -0.6, 120], ["#7b5ac9", CZ + 4, "x", X - 165, X + 165, 0.5, 100]]) {
    const c = P.car(col); scene.add(c); c.visible = false; M.cars.push({ c, lane, axis, a, b, sp, X, off }); M.spawned.push(c);
  }
  // birds: a small flock of V shapes
  const bird = new THREE.Group(), bm = plastic({ color: "#2e333d", roughness: 0.6 });
  for (let i = 0; i < 9; i++) { const b = new THREE.Group(); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.5), bm); w.position.x = s * 0.7; w.rotation.z = s * 0.35; b.add(w); }
    b.position.set((i % 3) * 3 - 3 + (i * 1.7) % 2, (i % 4) * 1.2, Math.floor(i / 3) * 3); bird.add(b); }
  scene.add(bird); bird.visible = false; M.birds = bird; M.spawned.push(bird);
  // clouds: soft low-poly puffs drifting across the sky
  const cm = plastic({ color: "#ffffff", roughness: 0.95, flatShading: true, emissive: "#ffffff", emissiveIntensity: 0.15 });
  for (let i = 0; i < 12; i++) { const cl = new THREE.Group();
    for (const [dx, dy, r] of [[0, 0, 7], [7, -1, 5.5], [-7, -1.5, 5], [3, 3, 5.5]]) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), cm); p.position.set(dx, dy, 0); p.scale.y = 0.6; cl.add(p); }
    cl.position.set(X - 300 + i * 55, 95 + (i % 4) * 12, CZ - 260 + (i * 97) % 420); cl.scale.setScalar(1.2 + (i % 3) * 0.4); cl.userData.x0 = cl.position.x;
    scene.add(cl); cl.visible = false; M.clouds.push(cl); M.spawned.push(cl); }
  // chimney smoke: 5 puffs per house, reused
  const sm = new THREE.MeshStandardMaterial({ color: "#e6e8ec", roughness: 1, transparent: true, opacity: 0.55, depthWrite: false });
  for (const h of M.houses) for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.7, 1), sm); p.visible = false; scene.add(p); M.smoke.push({ p, h, k }); M.spawned.push(p); }
  M.ready = true;
}

/** call once per frame before rendering. on = S.motion; t = seconds */
export function motion(scene, SHOW, on, t) {
  if (!M.ready) init(scene, SHOW);
  if (!on) { if (M.on) reset(); return; }
  M.on = true;
  for (const c of M.laneParked) c.visible = false;
  for (const tr of M.trees) { tr.o.rotation.z = tr.rz + 0.018 * Math.sin(t * 1.4 + tr.ph) + 0.006 * Math.sin(t * 3.1 + tr.ph); tr.o.rotation.x = tr.rx + 0.01 * Math.sin(t * 1.1 + tr.ph * 1.3); }
  for (const f of M.fountains) { const s = f.userData.stream; if (!s.userData.map0) s.userData.map0 = s.map || "none"; s.map = M.stream; s.needsUpdate = true;
    M.stream.offset.y = -t * 1.6; f.userData.foam.forEach((r, i) => r.scale.setScalar(1 + 0.05 * Math.sin(t * 6 + i * 1.7))); }
  const cyc = t % 9, phase = cyc < 4 ? 2 : cyc < 5 ? 1 : 0;   // green 4 s, yellow 1 s, red 4 s
  for (const tl of M.traffic) tl.userData.lamps.forEach((m, i) => { if (m.userData.e0 === undefined) m.userData.e0 = m.emissiveIntensity; m.emissiveIntensity = i === phase ? 1.6 : 0.1; });
  for (const fl of M.flags) { fl.geometry = fl.userData.geo1; const p = fl.geometry.attributes.position, base = fl.userData.geo0.attributes.position;
    if (!fl.userData.flat) fl.userData.flat = Float32Array.from(p.array);
    for (let i = 0; i < p.count; i++) { const x = fl.userData.flat[i * 3] + 1.5; p.setZ(i, 0.25 * x * Math.sin(x * 2.2 - t * 6)); } p.needsUpdate = true; fl.geometry.computeVertexNormals(); }
  for (const c of M.cars) { const span = Math.abs(c.b - c.a), d = ((t * Math.abs(c.sp) * 30 + c.off) % span); const v = c.a + Math.sign(c.b - c.a) * d;
    c.c.visible = true; if (c.axis === "z") { c.c.position.set(c.X + c.lane, 0, v); c.c.rotation.y = c.sp > 0 ? 0 : Math.PI; } else { c.c.position.set(v, 0, c.lane); c.c.rotation.y = c.sp > 0 ? Math.PI / 2 : -Math.PI / 2; } }
  const X = SHOW.SX, CZ = SHOW.CZ; M.birds.visible = true;
  M.birds.position.set(X - 160 + ((t * 9) % 320), 62 + 4 * Math.sin(t * 0.7), CZ - 70 + 10 * Math.sin(t * 0.3)); M.birds.rotation.y = -Math.PI / 2;
  M.birds.children.forEach((b, i) => b.children.forEach((w, s) => { w.rotation.z = (s ? 1 : -1) * (0.35 + 0.5 * Math.sin(t * 9 + i)); }));
  for (const cl of M.clouds) { cl.visible = true; cl.position.x = cl.userData.x0 + ((t * 2.2) % 60); }
  const v3 = new THREE.Vector3();
  for (const s of M.smoke) { const life = ((t * 0.5 + s.k / 5 + (s.h.id % 7) * 0.13) % 1); v3.set(...s.h.userData.chimney); s.h.localToWorld(v3);
    s.p.visible = true; s.p.position.set(v3.x + life * 2.5, v3.y + life * 7, v3.z + life * 1.2); s.p.scale.setScalar(0.6 + life * 1.8); s.p.material.opacity = 0.55; }
}

function reset() {
  for (const tr of M.trees) { tr.o.rotation.z = tr.rz; tr.o.rotation.x = tr.rx; }
  for (const f of M.fountains) { const s = f.userData.stream; if (s.userData.map0) { s.map = s.userData.map0 === "none" ? null : s.userData.map0; s.needsUpdate = true; } f.userData.foam.forEach((r) => r.scale.setScalar(1)); }
  for (const tl of M.traffic) tl.userData.lamps.forEach((m) => { if (m.userData.e0 !== undefined) m.emissiveIntensity = m.userData.e0; });
  for (const fl of M.flags) fl.geometry = fl.userData.geo0;
  for (const o of M.spawned) o.visible = false;
  for (const c of M.laneParked) c.visible = true;
  M.on = false;
}
