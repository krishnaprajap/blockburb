// /anim/rig.js (3D engine only): full-body acting for the town's blocky characters. The locked model (blocky.js) is not changed: this only turns its joints.
//   perform(list, opts)  pose-to-pose acting: you write the poses, every part follows with its own weight (hips lead, chest, head, arms, hands trail)
//   actor(c)             .set(pose): hips move + lean + tilt, feet planted by IK (heel, toe, step), hands reach a point, body parts squash and stretch
//   gait(opts)           a walk / run / sneak worked out from the distance travelled: the planted foot never slides
//   ik(...)              the two-bone solver, shared with monster.js
import * as THREE from "/three.module.js";
import { keys, follow } from "./kit.js";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion();
const basis = (m, d, n) => { const x = d.clone().normalize(), z = n.clone().addScaledVector(x, -n.dot(x)).normalize(); return m.makeBasis(x, V().crossVectors(z, x), z); };

// ik(limb, target, pole): limb = { up, lo, a, b, rest }: joints up -> lo, rest offsets a (up -> lo) and b (lo -> end), rest = the way the elbow / knee
// points in the rest pose. target + pole are in the space of up's parent. Too far = the limb stretches (max). Returns the stretch.
export function ik({ up, lo, a, b, rest }, target, pole, max = 1.3) {
  const A = a.length(), B = b.length(), t = target.clone().sub(up.position), far = t.length(), st = clamp(far / ((A + B) * 0.999), 1, max);
  const LA = A * st, LB = B * st, d = clamp(far, Math.abs(LA - LB) + 1e-3, (LA + LB) * 0.9999), T = t.multiplyScalar(1 / (far || 1));
  let P = pole.clone().addScaledVector(T, -pole.dot(T)); if (P.lengthSq() < 1e-6) P = V(0.01, 0, 1).addScaledVector(T, -T.z); P.normalize();
  const along = (LA * LA + d * d - LB * LB) / (2 * d), h = Math.sqrt(Math.max(0, LA * LA - along * along));
  const e = T.clone().multiplyScalar(along).addScaledVector(P, h), w = T.clone().multiplyScalar(d).sub(e), n = V().crossVectors(P, T);
  const rn = V().crossVectors(rest, a.clone().add(b)).normalize();
  q1.setFromRotationMatrix(basis(m2, e, n).multiply(basis(m1, a, rn).invert())); q2.setFromRotationMatrix(basis(m2, w, n).multiply(basis(m1, b, rn).invert()));
  up.quaternion.copy(q1); lo.quaternion.copy(q1.invert().multiply(q2)); lo.position.copy(a).multiplyScalar(st);
  return st;
}

// ---- acting: pose to pose -----------------------------------------------------------------------------------------------------------------
// perform([[0, pose], [0.5, pose], ...], { seconds, snap, weight }): the poses of a performance. Every channel runs through a spring of its own:
// the hips start, chest, neck, arms, elbows and wrists follow later and overshoot a little = follow-through + overlapping action without extra keys.
const DRAG = { hx: [7, 0.8, 0.9], hy: [7.5, 0.72, 0.9], hz: [7, 0.8, 0.9], hrx: [6.5, 0.7, 0.8], hry: [6, 0.65, 0.8], hrz: [6, 0.6, 0.8], cx: [5, 0.55, 0.7], cy: [4.6, 0.52, 0.7], cz: [4.6, 0.5, 0.7],
  nx: [4.2, 0.46, 0.6], ny: [4.4, 0.55, 0.7], nz: [3.8, 0.42, 0.5], Lx: [4.6, 0.44, 0.7], Rx: [4.5, 0.44, 0.7], Ly: [4.6, 0.5, 0.7], Ry: [4.6, 0.5, 0.7], Lz: [4.2, 0.42, 0.7], Rz: [4.1, 0.42, 0.7], Le: [3.7, 0.38, 0.4], Re: [3.6, 0.38, 0.4] };
export function perform(list, { seconds, snap = 1, z = 1, late } = {}) {
  const K = keys(list, { late }), names = Object.keys(K(0)), end = seconds ?? list[list.length - 1][0] + 1.5, F = {};
  for (const n of names) { const d = DRAG[n]; F[n] = d ? follow((t) => K(t)[n], { seconds: end, f: d[0] * snap, z: clamp(d[1] * z, 0.2, 1), r: d[2] }) : (t) => K(t)[n]; }
  for (const s of ["L", "R"]) if (F[s + "x"]) F[s + "w"] ??= follow((t) => -(F[s + "x"](t + 0.01) - F[s + "x"](t - 0.01)) * 1.2, { seconds: end, f: 5, z: 0.45 });   // hands drag behind the arms
  return (t) => { const o = {}; for (const n in F) o[n] = F[n](t); return o; };
}

// ---- the blocky actor ---------------------------------------------------------------------------------------------------------------------
// pose names (all optional, character space: +z = the way he faces, y up from the ground; L = his arm on the -x side):
//   x y z ry        where he stands + the way he faces      tilt / roll   the whole body leans about the feet (balance)      spin [x,y,z] about the hips (air)
//   hx hy hz        hips away from standing                 hrx hry hrz   hips turn (forward, twist, side)
//   cx cy cz        chest    nx ny nz  head                 st            torso stretch (1 = normal, volume kept)   hd  head stretch   arm  leg  limb stretch
//   Lx Ly Lz Le Lw  left arm: shoulder x y z, elbow, wrist (Rx.. the right one)     handL / handR: [x, y, z] in the WORLD, the hand's middle goes there
//   fL / fR         feet { x, y, z, p, yaw, roll }: where the sole is, p = heel up (+, on the toes) or toes up (-)
const SOLE = 0.27, TOE = 0.6, HEEL = 0.45, X0 = 0.5;
export function actor(c) {
  if (c.__actor) return c.__actor;
  const mesh = (g) => g.children.find((o) => o.isMesh), P = { lower: mesh(c.hip), upper: mesh(c.waist) }, S0 = new Map(), base = (m) => { if (!S0.has(m)) S0.set(m, { s: m.scale.clone(), p: m.position.clone() }); return S0.get(m); };
  const extra = c.waist.children.filter((o) => o !== P.upper && o !== c.neck && o !== c.L.sh && o !== c.R.sh);   // a lanyard, a bag
  const joint = { neck: c.neck.position.clone(), head: c.headG.position.clone(), waist: c.waist.position.clone() }, arms = { L: c.L, R: c.R }, legs = { L: c.LL, R: c.RL }, side = { L: -1, R: 1 };
  const part = (m, sx, sy) => { const b = base(m); m.scale.set(b.s.x * sx, b.s.y * sy, b.s.z * sx); m.position.set(b.p.x * sx, b.p.y * sy, b.p.z * sx); };
  const A = { c }; c.root.rotation.order = "YXZ"; c.hip.rotation.order = "YXZ"; c.waist.rotation.order = "YXZ"; c.neck.rotation.order = "YXZ";
  A.set = (p) => {
    const v = (k, d = 0) => p[k] ?? d, st = v("st", 1), w = 1 / Math.sqrt(st), hd = v("hd", 1), hw = 1 / Math.sqrt(hd);
    c.root.visible = true; c.root.position.set(v("x"), v("y"), v("z")); c.root.rotation.set(v("tilt"), v("ry"), v("roll"));
    if (p.spin) { const o = V(0, 2 + v("hy"), 0), r = o.clone().applyEuler(new THREE.Euler(...p.spin, "YXZ")); c.root.rotation.set(0, v("ry"), 0); q1.setFromEuler(new THREE.Euler(...p.spin, "YXZ")); c.root.quaternion.multiply(q1); r.sub(o).applyAxisAngle(V(0, 1, 0), v("ry")); c.root.position.sub(r); }
    c.hip.position.set(v("hx"), 2 + v("hy"), v("hz")); c.hip.rotation.set(v("hrx"), v("hry"), v("hrz"));
    c.waist.rotation.set(v("cx"), v("cy"), v("cz")); c.neck.rotation.set(v("nx"), v("ny"), v("nz"));
    part(P.lower, w, st); part(P.upper, w, st); c.waist.position.set(0, joint.waist.y * st, 0); c.neck.position.set(0, joint.neck.y * st, 0); c.headG.scale.set(hw, hd, hw); c.headG.position.y = joint.head.y * hd;
    for (const e of extra) { const b = base(e); e.position.set(b.p.x, b.p.y * st, b.p.z * w); }
    c.root.updateWorldMatrix(true, true);
    for (const s of ["L", "R"]) {   // arms
      const a = arms[s], k = side[s]; a.sh.position.set(k * (1.0 * w + 0.5), 1.35 * st, 0); let as = v("arm", 1) * v("arm" + s, 1);
      const T = p["hand" + s];
      if (T) { const pole = V(...(p["pole" + s] || [k * 0.7, -0.6, -1])), t = c.waist.worldToLocal(V(...T)), away = t.clone().sub(a.sh.position); t.addScaledVector(away.normalize(), -0.17); a.wr.rotation.set(v(s + "w"), 0, 0); as = ik({ up: a.sh, lo: a.el, a: V(0, -0.8 * as, 0), b: V(0, -0.7 * as, 0), rest: V(0, 0, -1) }, t, pole, 1.45) * as; }
      else { a.sh.rotation.set(v(s + "x"), v(s + "y"), v(s + "z") + k * 0.05); a.el.rotation.set(Math.min(0, v(s + "e")), 0, 0); a.wr.rotation.set(v(s + "w"), 0, 0); a.el.position.set(0, -0.8 * as, 0); }
      a.wr.position.y = -0.7 * as; const aw = 1 / Math.sqrt(as); part(mesh(a.sh), aw, as); part(mesh(a.el), aw, as); a.wr.scale.setScalar(v("fist" + s, 1));
    }
    for (const s of ["L", "R"]) {   // legs: the ankle goes where the sole + heel want it, the knee points along the foot
      const l = legs[s], k = side[s], f = p["f" + s] || {}, pitch = f.p || 0, yaw = f.yaw || 0; l.hp.position.set(k * X0 * w, 0, 0);
      const R = new THREE.Euler(0, yaw, 0), piv = pitch >= 0 ? TOE : -HEEL, an = V(0, SOLE * Math.cos(pitch) + piv * Math.sin(pitch), piv - piv * Math.cos(pitch) + SOLE * Math.sin(pitch)).applyEuler(R);
      if (f.free) {   // a leg off the ground, posed by hand: hip x z, knee, ankle
        const ls = v("leg", 1); l.hp.rotation.set(f.hx || 0, 0, f.hz || 0); l.kn.rotation.set(Math.max(0, f.k || 0), 0, 0); l.an.rotation.set(f.a || 0, 0, 0); l.kn.position.set(0, -0.95 * ls, 0); l.an.position.y = -0.78 * ls; const lw = 1 / Math.sqrt(ls); part(mesh(l.hp), lw, ls); part(mesh(l.kn), lw, ls); continue; }
      const w0 = c.root.localToWorld(V((f.x ?? k * X0) + an.x, (f.y || 0) + an.y, (f.z || 0) + an.z)), t = c.hip.worldToLocal(w0), pole = V(Math.sin(yaw), 0, Math.cos(yaw)).applyQuaternion(q2.copy(c.hip.quaternion).invert());
      const ls = ik({ up: l.hp, lo: l.kn, a: V(0, -0.95, 0), b: V(0, -0.78, 0), rest: V(0, 0, 1) }, t, pole, p.legMax ?? 1.12);
      l.an.position.y = -0.78 * ls; const lw = 1 / Math.sqrt(ls); part(mesh(l.hp), lw, ls); part(mesh(l.kn), lw, ls);
      q1.copy(c.hip.quaternion).multiply(l.hp.quaternion).multiply(l.kn.quaternion).invert(); l.an.quaternion.copy(q1).multiply(q2.setFromEuler(new THREE.Euler(pitch, yaw, f.roll || 0, "YXZ")));
    }
    if (p.face) c.setFace(p.face, p.blink || 0, p.mouth || null); c.phone.visible = false; c.root.updateMatrixWorld(true); return A;
  };
  A.reset = () => { A.set({}); for (const e of extra) e.position.copy(base(e).p); c.root.rotation.set(0, 0, 0); };
  A.head = () => c.headG.getWorldPosition(V()).toArray();
  A.hand = (s) => arms[s].wr.localToWorld(V(0, -0.17, 0)).toArray();
  return (c.__actor = A);
}

// ---- walking and running -------------------------------------------------------------------------------------------------------------------
// gait({ stride, duty, lift, ... }) -> at(d): feet + hips + counter-swing for d units travelled. stride = both steps. duty = share of the cycle a foot
// stays on the ground (0.6 walk, 0.35 run = both feet in the air in between). The planted foot moves back exactly as fast as he moves forward.
export function gait({ stride = 3.6, duty = 0.6, lift = 0.5, bounce = 0.1, lean = 0.05, arms = 0.6, bend = 0.4, twist = 0.14, sway = 0.12, width = 0.42, crouch = 0.06, heel = 0.5 } = {}) {
  const fr = (x) => x - Math.floor(x), TAU = Math.PI * 2, reach = stride * duty / 2;
  const foot = (u) => { if (u < duty) { const k = u / duty, late = clamp((k - 0.62) / 0.38, 0, 1); return { z: reach - k * 2 * reach, y: 0, p: k < 0.18 ? -0.35 * (1 - k / 0.18) * (heel > 0.7 ? 0.3 : 1) : heel * late * late * (3 - 2 * late) }; }
    const k = (u - duty) / (1 - duty), e = k * k * (3 - 2 * k), up = Math.sin(Math.PI * Math.pow(k, 0.8)); return { z: -reach + 2 * reach * e, y: lift * up, p: heel * (1 - k) ** 1.2 + 0.5 * up * (1 - k) - 0.35 * (heel > 0.7 ? 0.3 : 1) * k ** 3 }; };
  return (d) => { const u = fr(d / stride), L = foot(u), R = foot(fr(u + 0.5)), s = Math.cos(TAU * (u - duty / 2) ), b = Math.cos(2 * TAU * (u - (duty > 0.5 ? 0.04 : duty / 2 + 0.01)));
    return { fL: { x: -width, ...L }, fR: { x: width, ...R }, hy: -crouch - bounce * b, hx: -sway * s * 0.6, hrz: 0.05 * s, hry: 0.5 * twist * Math.sin(TAU * u + Math.PI * (0.5 - duty)), cy: -twist * 1.4 * Math.sin(TAU * u + Math.PI * (0.5 - duty)), cx: lean, nx: -lean * 0.7,
      Lx: -arms * -Math.cos(TAU * (u - 0.02)), Rx: arms * -Math.cos(TAU * (u - 0.02)), Le: -bend - 0.35 * arms * Math.max(0, -Math.cos(TAU * (u - 0.07))), Re: -bend - 0.35 * arms * Math.max(0, Math.cos(TAU * (u - 0.07))), phase: u }; };
}
export const mixPose = (a, b, k) => { const o = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[n], y = b[n];
  if (typeof (x ?? y) === "number") o[n] = (x ?? (n === "st" || n === "hd" || n === "arm" || n === "leg" ? 1 : 0)) * (1 - k) + (y ?? (n === "st" || n === "hd" || n === "arm" || n === "leg" ? 1 : 0)) * k;
  else if (n === "fL" || n === "fR") { const f = {}, X = x || { x: n === "fL" ? -X0 : X0 }, Y = y || { x: n === "fL" ? -X0 : X0 }; for (const q of new Set([...Object.keys(X), ...Object.keys(Y)])) f[q] = q === "free" ? (k < 0.5 ? X.free : Y.free) : (X[q] || 0) * (1 - k) + (Y[q] || 0) * k; o[n] = f; }
  else o[n] = k < 0.5 ? x ?? y : y ?? x; } return o; };
