// /anim/bake.js (3D engine only): a cannon-es world worked out up front. The engine's own S.physics stays the first choice; use this when bodies must
// react to an event (a slam makes the rest hop) or a prop needs its hits (squash, dust). bakeWorld({ seconds, ground, bodies, each }) -> { at(i, t), hits }
//   bodies: [{ size: [w, h, d] | r, pos, vel, spin, mass, bounce, friction, start }]   each(step info) runs before every step
//   at(i, t) = { p: [x, y, z], q: [x, y, z, w], v: [vx, vy, vz] } (p = the body's centre);  hits = [{ i, t, speed }] on the ground or another body
import * as CANNON from "/cannon-es.js";
const HZ = 240;
export function bakeWorld({ seconds, ground = 0, gravity = 30, bodies, each = () => {} }) {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -gravity, 0) }); world.allowSleep = true; world.solver.iterations = 30;
  const gm = new CANNON.Material(), floor = new CANNON.Body({ mass: 0, shape: new CANNON.Plane(), material: gm }); floor.quaternion.setFromEuler(-Math.PI / 2, 0, 0); floor.position.y = ground; world.addBody(floor);
  let time = 0; const hits = [], last = bodies.map(() => -1), mats = [];
  const B = bodies.map((d, i) => {
    const m = new CANNON.Material(), b = new CANNON.Body({ mass: d.mass ?? 1, material: m, shape: d.r ? new CANNON.Sphere(d.r) : new CANNON.Box(new CANNON.Vec3(...d.size.map((v) => v / 2))), linearDamping: 0.02, angularDamping: d.r ? 0.12 : 0.05 });
    b.position.set(...d.pos); if (d.rot) b.quaternion.setFromEuler(...d.rot); b.sleepSpeedLimit = 0.25; b.sleepTimeLimit = 0.3;
    world.addContactMaterial(new CANNON.ContactMaterial(m, gm, { friction: d.friction ?? 0.45, restitution: d.bounce ?? 0.25 }));
    mats.forEach(([o, e]) => world.addContactMaterial(new CANNON.ContactMaterial(m, o, { friction: 0.35, restitution: Math.min(d.bounce ?? 0.25, e) }))); mats.push([m, d.bounce ?? 0.25]);
    b.addEventListener("collide", (e) => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 1.2 && time - last[i] > 0.05) hits.push({ i, t: time, speed: v }); if (v > 1.2) last[i] = time; });
    return b;
  });
  const n = Math.ceil(seconds * HZ) + 2, W = 10, D = new Float64Array(n * B.length * W), on = bodies.map(() => false);
  for (let k = 0; k < n; k++) {
    time = k / HZ;
    B.forEach((b, i) => { const d = bodies[i]; if (!on[i] && time >= (d.start || 0)) { on[i] = true; world.addBody(b); b.velocity.set(...(d.vel || [0, 0, 0])); b.angularVelocity.set(...(d.spin || [0, 0, 0])); } });
    B.forEach((b, i) => D.set([b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w, b.velocity.x, b.velocity.y, b.velocity.z], (k * B.length + i) * W));
    each({ t: time, bodies: B, hits }); world.step(1 / HZ);
  }
  const at = (i, t) => {
    const x = Math.min(Math.max(t * HZ, 0), n - 1), k = Math.min(Math.floor(x), n - 2), u = x - k, a = (k * B.length + i) * W, b = a + B.length * W, g = (o, c) => Array.from({ length: c }, (_, j) => D[a + o + j] + (D[b + o + j] - D[a + o + j]) * u);
    const s = D[a + 3] * D[b + 3] + D[a + 4] * D[b + 4] + D[a + 5] * D[b + 5] + D[a + 6] * D[b + 6] < 0 ? -1 : 1, q = [3, 4, 5, 6].map((o) => D[a + o] + (s * D[b + o] - D[a + o]) * u), l = Math.hypot(...q);
    return { p: g(0, 3), q: q.map((v) => v / l), v: g(7, 3) };
  };
  return { at, hits };
}
