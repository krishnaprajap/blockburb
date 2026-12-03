// Physics add-on (OFF by default). A shot turns it on for chosen objects only:
//   S.physics = { id: "unique", ground: 0.5, colliders: [obj...], bodies: [{ obj, mass, shape: "box"|"sphere", vel, spin, start, bounce, friction, size }] }
//   For a character pass size: CHAR_BOX (torso + legs) so outstretched arms do not prop it up.
// The simulation is replayed deterministically from t = 0 (fixed 1/120 s steps, cached per id), so every render of a frame is identical.
// Objects touched are put back exactly where the shot placed them when a later frame has no physics. Uses cannon-es (MIT).
import * as THREE from "./three.module.js";
import * as CANNON from "./cannon-es.js";

export const CHAR_BOX = [2.2, 5.1, 1.2];
const G = -30;           // gravity in studs/s^2 (1 m is about 3.1 studs)
let cur = null;          // { id, world, items, steps, frames: [] }
const touched = new Map(); // obj -> { p, q } as placed by the shot

function build(spec) {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, G, 0) });
  world.allowSleep = true; world.defaultContactMaterial.friction = 0.4; world.defaultContactMaterial.restitution = 0.25;
  const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0); ground.position.y = spec.ground ?? 0; world.addBody(ground);
  for (const c of spec.colliders || []) { const bb = new THREE.Box3().setFromObject(c), s = bb.getSize(new THREE.Vector3()), m = bb.getCenter(new THREE.Vector3());
    const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(s.x / 2, s.y / 2, s.z / 2)) }); b.position.set(m.x, m.y, m.z); world.addBody(b); }
  const items = (spec.bodies || []).map((d) => {
    const o = d.obj; o.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(o), s = bb.getSize(new THREE.Vector3()), m = bb.getCenter(new THREE.Vector3());
    if (d.size) { s.set(...d.size); m.copy(o.position).add(new THREE.Vector3(0, d.size[1] / 2 + (d.lift ?? 0), 0).applyQuaternion(o.quaternion)); }   // characters: body-sized box
    const shape = d.shape === "sphere" ? new CANNON.Sphere(Math.max(s.x, s.y, s.z) / 2) : new CANNON.Box(new CANNON.Vec3(s.x / 2, s.y / 2, s.z / 2));
    const mat = new CANNON.Material(); const body = new CANNON.Body({ mass: d.mass ?? 1, shape, material: mat, linearDamping: 0.05, angularDamping: 0.15 });
    body.position.set(m.x, m.y, m.z);
    world.addContactMaterial(new CANNON.ContactMaterial(mat, world.defaultMaterial, { friction: d.friction ?? 0.4, restitution: d.bounce ?? 0.25 }));
    const q0 = o.quaternion.clone(), off = m.clone().sub(o.position).applyQuaternion(q0.clone().invert());   // body centre in the object's own frame
    body.quaternion.set(q0.x, q0.y, q0.z, q0.w);
    const later = (d.start ?? 0) > 0;   // a delayed body waits still (kinematic, no velocity) until its start time
    if (!later && d.vel) body.velocity.set(...d.vel); if (!later && d.spin) body.angularVelocity.set(...d.spin);
    body.type = later ? CANNON.Body.KINEMATIC : CANNON.Body.DYNAMIC; world.addBody(body);
    return { d, o, body, off, q0 };
  });
  return { id: spec.id, world, items, steps: 0, frames: [] };
}
function snap(st) { return st.items.map(({ body }) => [body.position.x, body.position.y, body.position.z, body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w]); }

/** call once per frame after the shot has placed everything */
export function physics(scene, spec, t) {
  for (const [o, r] of touched) { o.position.copy(r.p); o.quaternion.copy(r.q); }   // undo last frame's physics first
  touched.clear();
  if (!spec) return;
  for (const d of spec.bodies) touched.set(d.obj, { p: d.obj.position.clone(), q: d.obj.quaternion.clone() });
  if (!cur || cur.id !== spec.id) cur = build(spec);
  const fi = Math.max(0, Math.round(t * 30));
  while (cur.frames.length <= fi) {
    if (cur.frames.length > 0) for (let k = 0; k < 4; k++) {
      const time = cur.steps / 120;
      for (const it of cur.items) if (it.body.type === CANNON.Body.KINEMATIC && time >= (it.d.start ?? 0)) { it.body.type = CANNON.Body.DYNAMIC; it.body.mass = it.d.mass ?? 1; it.body.updateMassProperties(); if (it.d.vel) it.body.velocity.set(...it.d.vel); if (it.d.spin) it.body.angularVelocity.set(...it.d.spin); it.body.wakeUp(); }
      cur.world.step(1 / 120); cur.steps++;
    }
    cur.frames.push(snap(cur));
  }
  cur.frames[fi].forEach((p, i) => { const { o, off } = cur.items[i]; const q = new THREE.Quaternion(p[3], p[4], p[5], p[6]);
    o.quaternion.copy(q); o.position.set(p[0], p[1], p[2]).sub(off.clone().applyQuaternion(q)); });
}
