// /anim/cloth.js (3D engine only): a hooded cloak that hangs, swings and folds by itself. A pure function of time: no simulation state, any frame order.
//   const K = makeCloak(A, { color, lining });   K.set({ x y z ry, t, speed, stride, lean, turn, crouch, hood, dark })     K.hide()
//   speed = how fast he walks (the cloth trails behind), stride = the gait's phase 0..1 (the knees push the front), turn = how fast he turns (it wraps round him),
//   hood 1 = up, 0 = fallen back on his shoulders; dark = the face lost in the shadow of the hood
import * as THREE from "/three.module.js";
const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, ss = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export function makeCloak({ scene }, { color = "#262a40", rows = 26, cols = 72, hem = 0.32 } = {}) {
  const root = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color, roughness: 0.88, side: THREE.DoubleSide }), n = (rows + 1) * (cols + 1), g = new THREE.BufferGeometry(), P = new THREE.BufferAttribute(new Float32Array(n * 3), 3), I = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * (cols + 1) + c, b = a + cols + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } P.setUsage(THREE.DynamicDrawUsage); g.setAttribute("position", P); g.setIndex(I);
  const body = new THREE.Mesh(g, mat); body.frustumCulled = false; const gap = 1.75, hg = new THREE.SphereGeometry(1, 48, 30, Math.PI / 2 + gap / 2, TAU - gap, 0, Math.PI * 0.86), hp = hg.attributes.position;
  for (let i = 0; i < hp.count; i++) { const row = Math.floor(i / 49), c = (i % 49) / 48, th = row / 30 * Math.PI * 0.86, ga = gap * ss((th - 0.5) / 0.75), ph = Math.PI / 2 + ga / 2 + c * (TAU - ga), x = -Math.cos(ph) * Math.sin(th), y = Math.cos(th), z = Math.sin(ph) * Math.sin(th), tip = ss((y - 0.35) / 0.65) * ss((0.4 - z) / 1.2), rim = ss((z - 0.25) / 0.5); hp.setXYZ(i, x * (1.2 + 0.05 * rim), y * 1.2 + 0.12 * tip + 0.05 * rim, z * 1.22 - 0.42 * tip + 0.2 * rim * ss(y + 0.4)); } hg.computeVertexNormals();
  const hood = new THREE.Mesh(hg, mat), voidM = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshBasicMaterial({ color: "#020206", fog: false })), clasp = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.05, 10, 24), new THREE.MeshStandardMaterial({ color: "#d9b25a", metalness: 0.7, roughness: 0.35 })); voidM.scale.set(0.98, 1.0, 0.86);
  root.add(body, hood, voidM, clasp); for (const m of [body, hood, clasp]) { m.castShadow = m.receiveShadow = true; m.userData.nd = "world"; } voidM.userData.nd = "world"; root.visible = false; scene.add(root);
  const K = { root, mat }; K.hide = () => { root.visible = false; };
  K.set = ({ x = 0, y = 0, z = 0, ry = 0, t = 0, speed = 0, stride = 0, lean = 0, turn = 0, crouch = 0, hood: hd = 1, dark = 1, nod = 0, look = 0, wind = 1, open = 0, feet = [{ x: -0.5, z: 0 }, { x: 0.5, z: 0 }] }) => {
    root.visible = true; root.position.set(x, y, z); root.rotation.set(0, ry, 0); const kick = Math.sin(TAU * stride), a = P.array; let q = 0;
    for (let r = 0; r <= rows; r++) { const k = r / rows, sh = ss(k / 0.1), dn = ss((k - 0.1) / 0.9), rx = mix(0.78, 2.12, sh) + 0.26 * dn, rz = mix(0.72, 0.98, sh) + 0.62 * dn, yy = mix(4.3 - crouch, hem, k) + 0.12 * Math.sin(Math.PI * Math.min(1, k / 0.1)), back = -(0.05 + 0.16 * speed) * dn * dn, tw = -turn * 0.5 * dn * dn;
      for (let c = 0; c <= cols; c++) { const th = c / cols * TAU + tw, s = Math.sin(th), co = Math.cos(th), p = 2 / 3.1, X = Math.sign(s) * Math.abs(s) ** p * rx, Z = Math.sign(co) * Math.abs(co) ** p * rz, front = ss(co), w = 1 + dn * (0.105 * Math.sin(th * 11 + 0.6 * Math.sin(t * 1.7)) + 0.06 * Math.sin(th * 7 - t * 2.1 * wind + k * 5)) + 0.03 * wind * dn * Math.sin(t * 3.1 - k * 6 + th * 2);
        const knee = front * ss((k - 0.42) / 0.3) * (0.8 * Math.max(0, kick * -Math.tanh(X * 2.4)) * Math.min(1, speed)), flap = back * (1.1 - 0.5 * front) * 1.0 * (1 + 0.14 * Math.sin(t * 5.2 - k * 4)), split = open * front * ss((k - 0.15) / 0.4);
        a[q++] = X * w + Math.sign(X || 1) * split * 0.8 * (1 - Math.min(1, Math.abs(X) / rx)); a[q++] = yy + 0.07 * dn * dn * Math.sin(th * 5 + t * 1.3) + 0.12 * Math.max(0, -flap) * (1 - front) * dn; let zz = Z * w + knee + flap + lean * (1 - k) * 4.2; if (co > 0 && k > 0.5) { let need = 0; for (const f of feet) need = Math.max(need, (Math.max(0, f.z || 0) + 1.32 - zz) * ss((1.15 - Math.abs(X - f.x)) / 0.55)); zz += Math.max(0, need) * ss((k - 0.5) / 0.32) * ss(co * 3); }   // a shoe never comes through: the hem is pushed out ahead of it
        a[q++] = zz; } }
    P.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); const hz = lean * 4.6, dr = 1 - hd;   // the hood slides off: over the top, down onto the shoulders
    hood.position.set(0, 4.72 - crouch - 0.62 * dr, hz - 0.02 - 0.86 * dr); hood.rotation.set(nod - 1.5 * dr, look, 0, "YXZ"); hood.scale.set(1 + 0.12 * dr, 1 - 0.42 * dr, 1 - 0.3 * dr); voidM.position.set(0, 4.7 - crouch, hz - 0.02); voidM.rotation.set(nod, look, 0, "YXZ"); voidM.visible = dark > 0.5; clasp.position.set(0, 3.86 - crouch, hz + 1.04 - 0.2 * open);
    root.updateMatrixWorld(true); return K; };
  return K;
}
