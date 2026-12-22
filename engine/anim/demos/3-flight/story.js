// DEMO 3 "Flight": advanced curved paths. Three paper planes shoot over the lens down Main St, loop the loop, carve a banked turn
// and come back over our heads; the two wingmen corkscrew around the leader all the way. We fly with them: the camera is a fourth plane.
import { begin } from "/eplib.js";
import { flight, ride, follow } from "/anim/kit.js";
import { stage, smooth } from "/anim/toon.js";
import { film, path, shake, aim } from "/anim/cine.js";
export const END = 163; const SEC = END / 30;
const lead = flight([[2.5, 8.8, 4], [1.9, 6.6, -9], [0.7, 4.7, -21], [0, 5.2, -32], [0.1, 9.8, -38], [0.2, 14.8, -34.8], [0.35, 14.6, -28.6], [0.6, 9.6, -25.6], [1.0, 5.0, -30], [2.4, 4.8, -38], [4.6, 6, -44.5], [2.6, 7.6, -49], [-2.6, 8.6, -46], [-5, 9, -38.5], [-2.8, 8.6, -31], [1.8, 8, -25.5], [2.3, 7.4, -18], [0, 7.4, -11], [-1.4, 8.8, -3], [-1.6, 11.5, 8]], { speed: 22, gravity: 14, lift: 17, slowest: 12 });
const T0 = 0.74;   // frame 0 = the planes already in the picture
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const wing = (k) => (t) => { const L = lead(t + T0 - 0.16 * k), r = 1.75 + 0.45 * Math.sin(t * 1.3 + k), a = (k === 1 ? 1 : -1) * t * 2.7 + k * 2.6, R = cross(L.dir, L.up); return L.p.map((v, i) => v + R[i] * Math.cos(a) * r + L.up[i] * Math.sin(a) * r); };
const paths = [(t) => lead(t + T0).p, wing(1), wing(2)];
const rides = [1, 2].map((k) => ride(paths[k], { from: -1, seconds: SEC + 0.1, lift: 26 })), pose = (k, t) => (k ? rides[k - 1](t) : lead(t + T0));   // lift 26: the wingmen roll less than their corkscrew
const CUT1 = 0.95, CUT2 = 4.15; film({ blur: (f) => (f / 30 > 0.2 && f / 30 < 0.5 ? 4 : 1) });
// the chase plane: same track, a moment behind and a little outside; it banks (roll) with the leader but always a bit later
const chase = [0, 1, 2].map((i) => follow((t) => lead(t + T0 - 0.66).p[i], { seconds: SEC, f: 2.6, z: 0.9, r: 0.6 })), chU = [0, 1, 2].map((i) => follow((t) => lead(t + T0 - 0.3).up[i], { seconds: SEC, f: 1.7, z: 0.8, r: 0.5 }));
const cam = [0, 1, 2].map((i) => follow((t) => { const p = lead(t + T0 + 0.05).p; return i === 2 ? Math.min(p[2], -17) : i === 1 ? p[1] * 0.8 + 1 : p[0] * 0.8; }, { seconds: SEC, f: 0.95, z: 0.9, r: 0.4 }));

const N = 40, LEN = 0.85; let M = null;
function make(A) {
  const { THREE, scene } = A, planes = ["#ff7a2f", "#22c4e8", "#ff4fa0"].map((col) => {
    // a folded dart: two wings, a keel, a coloured stripe; nose = +z
    const g = new THREE.Group(), tri = (P, c) => { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(P.flat(), 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(P.flatMap(() => [0, 0]), 2)); b.computeVertexNormals(); const m = new THREE.Mesh(b, new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, side: THREE.DoubleSide, emissive: c, emissiveIntensity: 0.16 })); m.castShadow = true; m.userData.nd = "skip"; g.add(m); };
    for (const s of [-1, 1]) { tri([[0, 0, 1.5], [s * 0.95, 0.2, -1.1], [s * 0.1, 0, -1.1]], col); tri([[s * 0.62, 0.141, -0.2], [s * 0.95, 0.21, -1.1], [s * 0.7, 0.158, -1.1]], "#ffffff"); tri([[0, 0, 1.5], [s * 0.1, 0, -1.1], [0, -0.5, -1.0]], "#ffffff"); }
    scene.add(g);
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 6), 3)); geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 8), 4)); const ix = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } geo.setIndex(ix);
    const c = new THREE.Color(col), C = geo.attributes.color; for (let i = 0; i < N; i++) for (const j of [0, 1]) C.setXYZW(i * 2 + j, c.r, c.g, c.b, 0.85 * (1 - i / (N - 1)) ** 1.3);
    const rib = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false })); rib.frustumCulled = false; rib.userData.nd = "skip"; scene.add(rib);
    return { g, rib };
  });
  return { planes };
}
export function shot(f, A) {
  const { THREE } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30; M = M || make(A); H.day([34, 58, 26], false); A.camera.near = 1.2;
  const z = new THREE.Vector3(), y = new THREE.Vector3(), x = new THREE.Vector3(), m = new THREE.Matrix4();
  M.planes.forEach(({ g, rib }, k) => {
    const P = pose(k, t); z.set(...P.dir).normalize(); y.set(...P.up); y.addScaledVector(z, -y.dot(z)).normalize(); x.crossVectors(y, z); g.quaternion.setFromRotationMatrix(m.makeBasis(x, y, z)); g.position.set(X + P.p[0], P.p[1], P.p[2]); g.scale.setScalar(k ? 1.45 : 1.9); g.visible = true;
    const pos = rib.geometry.attributes.position; rib.position.set(X, 0, 0);   // ribbon points stay small numbers (no jitter from the town's x = -4000)
    for (let i = 0; i < N; i++) { const Q = pose(k, t - 0.05 - LEN * i / (N - 1)), d = new THREE.Vector3(...Q.dir).normalize(), r = new THREE.Vector3().crossVectors(new THREE.Vector3(...Q.up), d).normalize(), w = (k ? 0.34 : 0.5) * (1 - 0.8 * i / N); pos.setXYZ(i * 2, Q.p[0] - r.x * w, Q.p[1] - r.y * w, Q.p[2] - r.z * w); pos.setXYZ(i * 2 + 1, Q.p[0] + r.x * w, Q.p[1] + r.y * w, Q.p[2] + r.z * w); }
    pos.needsUpdate = true; rib.geometry.computeBoundingSphere(); rib.visible = true;
  });
  const L = cam.map((c) => c(t)), P = lead(t + T0).p, fx = (M.fx ??= stage(A)); fx.begin(); let c, roll = 0;
  if (t < CUT1) c = path([[0, { pos: [1.9, 3.0, -9.5], look: L, fov: 62 }], [CUT1, { pos: [1.7, 3.2, -10.2], look: L, fov: 56 }]])(t);
  else if (t < CUT2) { const q = chase.map((g) => g(t)), up = chU.map((g) => g(t)), F = P.map((v, i) => v - q[i]), n = Math.hypot(...F) || 1, f0 = F.map((v) => v / n), R = cross(f0, up), Rn = Math.hypot(...R) || 1, r = R.map((v) => v / Rn), U = cross(r, f0), pull = 1 + 0.22 * Math.sin(t * 1.7);   // the camera's own up = the plane's up: the whole town turns over in the loop
    const pos = q.map((v, i) => v - f0[i] * (8.6 * pull - Math.min(n, 11)) * 0.9 + U[i] * 1.9 + r[i] * 0.9 * Math.sin(t * 1.3)); pos[1] = Math.max(1.2, pos[1]); c = { pos, look: P.map((v, i) => v + f0[i] * 2.5), fov: 68 }; M.up = U; }
  else { const w = t - CUT2; c = { pos: [0.6 + 0.1 * w, 2.2 + 0.4 * w, -8.5], look: [P[0] * 0.7, P[1] * 0.92, Math.min(P[2], -13)], fov: 62 - 8 * smooth(w), roll: 0.05 * Math.sin(w * 3) }; }
  aim(S, { ...c, pos: [X + c.pos[0], c.pos[1], c.pos[2]], look: [X + c.look[0], c.look[1], c.look[2]] }, A.camera, [shake(t, [[0.28, 0.25]])]); if (t >= CUT1 && t < CUT2) { const U = M.up; S.ov.unshift(() => { A.camera.up.set(...U); A.camera.lookAt(X + c.look[0], c.look[1], c.look[2]); A.camera.up.set(0, 1, 0); A.camera.updateMatrixWorld(); }); } void roll; S.ov.push(fx.end); S.dof = [1.6, Math.max(6, Math.hypot(P[0] - c.pos[0], P[1] - c.pos[1], P[2] - c.pos[2]))];
  S.center = [X, 0, -32]; S.shadowR = 32; H.mood("day"); S.grade = { expo: 1.05, sat: 1.15, vig: 0.18 }; S.bloom = 0.2;
  return S;
}
export const things = () => M.planes.flatMap((p) => [p.g, p.rib]);   // for engine/anim/stress.mjs
export const cuts = [CUT1, CUT2];
