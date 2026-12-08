// CLEAN 5: Isometric Miniature. A tidy low-poly floating island town, soft sun, tilt-shift blur, pastel sky.
// Niche: world-building / "a town where..." / how-it-works simulations (rules, economy, disasters).
export default async function (C) {
  const { THREE } = C;
  const R = C.renderer({ exposure: 1.02 }); R.shadowMap.type = THREE.VSMShadowMap;
  const S = new THREE.Scene();
  S.background = C.tex(C.cv(8, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#c7dbe7'); g.addColorStop(0.6, '#e7edef'); g.addColorStop(1, '#f4ede2'); x.fillStyle = g; x.fillRect(0, 0, 8, 512); }));
  S.environment = C.env(R, [{ size: [40, 1, 40], pos: [0, 20, 0], color: '#ffffff', i: 1.0 }, { size: [1, 20, 40], pos: [-20, 5, 0], color: '#fff0de', i: 0.6 }], 0xb9c4cc);
  const az = Math.PI / 4, el = 0.62, dist = 51, look = new THREE.Vector3(0.4, -3.0, 0.4);
  const cam = C.camera(30, [look.x + dist * Math.cos(el) * Math.sin(az), look.y + dist * Math.sin(el), look.z + dist * Math.cos(el) * Math.cos(az)], [look.x, look.y, look.z]);
  const M = (c, r = 0.85, o = {}) => { const { flat, ...rest } = o; return new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, flatShading: !!flat, envMapIntensity: 0.6, ...rest }); };
  const add = (geo, m, p = [0, 0, 0], par = S, sh = true) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = sh; me.receiveShadow = true; par.add(me); return me; };
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const q = C.rng(17), hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

  // island: grass top, soft layered soil, faceted rock underneath
  const band = C.tex(C.cv(256, 128, (x) => { const cols = ['#cdb397', '#c2a68b', '#b69b82']; x.fillStyle = cols[0]; x.fillRect(0, 0, 256, 128); let y = 30;
    [1, 2].forEach((i) => { x.fillStyle = cols[i]; x.beginPath(); x.moveTo(0, 128); x.lineTo(0, y); for (let k = 0; k <= 16; k++) x.lineTo(k * 16, y + Math.sin(k * 1.7 + i) * 2.5); x.lineTo(256, 128); x.fill(); y += 44; }); }), { rep: [3, 1] });
  const soil = M('#ffffff', 0.95, { map: band }), grass = M('#a9c690', 0.95), rock = M('#ada69d', 0.95, { flat: true }), ground = [soil, soil, grass, rock, soil, soil];
  add(C.rbox(10, 1.2, 10, 0.12, 6), ground, [0, -0.6, 0]);
  const RS = 12, cone = new THREE.ConeGeometry(1, 9, RS, 8, true); cone.rotateX(Math.PI); const cp = cone.attributes.position;
  for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), r = Math.hypot(x, z), t = (y + 4.5) / 9; if (r < 1e-5) continue;
    const th = Math.atan2(z, x), sq = 4.97 / Math.max(Math.abs(Math.cos(th)), Math.abs(Math.sin(th)));
    const ring = Math.round(t * 8), seg = Math.round(((th + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI / RS)) % RS, top = t > 0.99;
    const rad = sq * Math.pow(t, 0.75) * (top ? 1 : 1 + (hash(ring, seg) - 0.5) * 0.35);
    cp.setXYZ(i, Math.cos(th) * rad, y + (top ? 0 : (hash(seg, ring) - 0.5) * 0.5), Math.sin(th) * rad); }
  cone.computeVertexNormals(); add(cone, rock, [0, -5.65, 0]);

  // roads (they end at the cliff) + plaza fountain
  const path = M('#e6e0d5', 1), red = M('#d4553f', 0.7), white = M('#f4f1ea', 0.8), glass = M('#8ea4b4', 0.3), doorM = M('#7b6458', 0.7);
  add(B(10, 0.02, 0.9), path, [0, 0.01, 0.2], S, false); add(B(0.9, 0.02, 10), path, [-0.4, 0.012, 0], S, false);
  add(new THREE.CylinderGeometry(1.25, 1.25, 0.03, 48), path, [-0.4, 0.015, 0.2], S, false);
  add(new THREE.CylinderGeometry(0.32, 0.36, 0.14, 24), M('#d9d2c6'), [-0.4, 0.08, 0.2]); add(new THREE.CylinderGeometry(0.24, 0.24, 0.02, 24), M('#9cc3cf', 0.3), [-0.4, 0.15, 0.2]);

  // houses
  const roofGeo = (w, d, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.06, 0); s.lineTo(w / 2 + 0.06, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d + 0.12, bevelEnabled: false }); g.translate(0, 0, -(d + 0.12) / 2); return g; };
  function house(x, z, w, d, h, wall, roof, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g);
    add(C.rbox(w, h, d, 0.04, 3), M(wall, 0.9), [0, h / 2, 0], g); add(roofGeo(w, d, w * 0.42), M(roof, 0.8, { flat: true }), [0, h, 0], g);
    add(B(0.16, 0.26, 0.02), doorM, [0, 0.13, d / 2 + 0.005], g);
    [-1, 1].forEach((s) => add(B(0.15, 0.17, 0.02), glass, [s * w * 0.28, h * 0.62, d / 2 + 0.005], g));
    [-1, 1].forEach((s) => add(B(0.02, 0.17, 0.15), glass, [w / 2 + 0.005, h * 0.62, s * d * 0.25], g));
  }
  const walls = ['#f3ece0', '#e9dfd0', '#dbe3e6', '#efdad0', '#f1e6cf'], roofs = ['#c98a70', '#7e93a6', '#8c8191', '#b9775f', '#94a08a'];
  [[-3.6, -3.4, 1.1, 0.9, 0.75, 0], [-2.1, -3.6, 0.9, 0.9, 0.7, 0], [-3.7, -1.6, 0.9, 1.1, 0.7, Math.PI / 2], [1.2, -3.5, 1.2, 0.9, 0.8, 0], [2.8, -3.4, 0.9, 0.9, 0.95, 0], [3.9, -1.6, 0.9, 1.1, 0.7, -Math.PI / 2], [1.6, -1.6, 1.0, 0.9, 0.7, 0],
   [-3.6, 1.6, 1.0, 0.9, 0.75, Math.PI / 2], [-2.0, 1.7, 0.9, 0.9, 0.7, 0], [-3.4, 3.4, 1.1, 0.9, 0.8, 0], [-1.6, 3.6, 0.9, 0.9, 0.7, 0], [1.2, 1.6, 1.0, 0.9, 0.75, 0], [2.6, 1.6, 0.9, 0.9, 0.9, 0], [0.9, 3.4, 1.0, 0.9, 0.75, 0]]
    .forEach(([x, z, w, d, h, ry], i) => house(x, z, w, d, h, walls[i % 5], roofs[(i * 3) % 5], ry));
  // town hall with a clock tower
  add(C.rbox(1.6, 0.9, 1.1, 0.04, 3), M('#efe8db', 0.9), [-1.8, 0.45, -1.6]); add(roofGeo(1.6, 1.1, 0.5), M('#7e93a6', 0.8, { flat: true }), [-1.8, 0.9, -1.6]);
  add(C.rbox(0.5, 1.9, 0.5, 0.03, 3), M('#e6dccb', 0.9), [-1.0, 0.95, -1.6]); add(new THREE.ConeGeometry(0.42, 0.6, 4), M('#6f8597', 0.8, { flat: true }), [-1.0, 2.2, -1.6]).rotation.y = Math.PI / 4;
  add(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 24), M('#f8f4ea', 0.5), [-1.0, 1.55, -1.34]).rotation.x = Math.PI / 2;
  // trees + pines
  const leaf = [M('#8fb08a', 0.9, { flat: true }), M('#7c9e78', 0.9, { flat: true }), M('#a3bd8d', 0.9, { flat: true })], trunk = M('#8a6a52');
  const tree = (x, z, s = 1, par = S, y = 0) => { add(new THREE.CylinderGeometry(0.04 * s, 0.05 * s, 0.3 * s, 6), trunk, [x, y + 0.15 * s, z], par); add(new THREE.IcosahedronGeometry(0.28 * s, 0), leaf[Math.floor(q() * 3)], [x, y + 0.45 * s, z], par).rotation.set(q(), q(), q()); };
  const pine = (x, z, s = 1, par = S, y = 0) => { add(new THREE.CylinderGeometry(0.03 * s, 0.04 * s, 0.16 * s, 6), trunk, [x, y + 0.08 * s, z], par); add(new THREE.ConeGeometry(0.22 * s, 0.62 * s, 7), leaf[1], [x, y + 0.45 * s, z], par); };
  [[-4.4, -0.6], [-2.6, -0.7], [0.6, -0.7], [2.2, -0.6], [3.4, -0.5], [0.3, 2.4], [0.3, -2.5], [-4.3, 4.4], [4.3, -4.3], [-1.2, -4.4], [-1.15, 4.6], [4.45, 1.2], [-4.5, 2.9], [4.4, -2.9]]
    .forEach(([x, z], i) => (i % 3 ? tree : pine)(x, z, 0.9 + q() * 0.4));

  // cars + tiny people
  const car = (x, z, c, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); add(C.rbox(0.42, 0.13, 0.22, 0.04, 3), M(c, 0.5), [0, 0.1, 0], g); add(C.rbox(0.22, 0.1, 0.19, 0.04, 3), M(c, 0.5), [-0.02, 0.2, 0], g); [-1, 1].forEach((a) => [-1, 1].forEach((b) => add(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), M('#3c3a3f'), [a * 0.13, 0.045, b * 0.11], g).rotation.x = Math.PI / 2)); };
  car(-2.6, 0.4, '#e6c36a', 0); car(1.9, -0.05, '#8fbab8', Math.PI);
  const skin = M('#efc7a8', 0.7), cardboard = M('#c9a27a', 0.9);
  const person = (x, z, c, ry = 0, s = 1, carry = false) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); S.add(g);
    add(C.caps(0.05, 0.1, 10, 10), M(c, 0.8), [0, 0.1, 0], g); add(new THREE.SphereGeometry(0.045, 14, 10), skin, [0, 0.245, 0], g); if (carry) add(C.rbox(0.11, 0.09, 0.09, 0.01, 2), cardboard, [0, 0.15, 0.075], g); };
  [[-0.9, 0.95, '#c96f5f'], [0.3, 0.55, '#6f8fa6'], [-1.5, -0.55, '#e0b45e'], [-2.9, -0.2, '#9c7fa3'], [1.0, -0.4, '#7f9a72']].forEach(([x, z, c]) => person(x, z, c, q() * 6));

  // the edge: red dashed line (tomorrow's edge) all round + barriers where the roads will end
  const E = 4.55; for (let t = -E + 0.17; t < E; t += 0.34) { [[t, -E, 0], [t, E, 0], [E, t, 1], [-E, t, 1]].forEach(([a, b, r]) => add(B(0.2, 0.02, 0.05), red, [a, 0.03, b], S, false).rotation.y = r * Math.PI / 2); }
  const barrier = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); [-1, 1].forEach((k) => add(B(0.03, 0.17, 0.03), white, [k * 0.33, 0.085, 0], g)); for (let i = 0; i < 6; i++) add(B(0.12, 0.05, 0.03), i % 2 ? white : red, [-0.3 + i * 0.12, 0.14, 0], g); };
  barrier(4.3, 0.2, Math.PI / 2); barrier(-0.4, 4.3, 0);

  // the hero: a house cut clean in half at the edge (dollhouse cross-section); the other half is falling
  const woodF = M('#d6b690', 0.85), woodD = M('#a8825f', 0.8), sheet = M('#f7f4ee', 0.9), blanketM = M('#8ea8c2', 0.9), paperW = M('#dfe4d4', 0.9), rug = M('#c98a70', 0.95);
  function half(par, w, dd, h, rh, wallC, roofC, front) {
    const s = front ? 1 : -1, T = 0.07, zc = s * dd / 2, wall = M(wallC, 0.9), roof = M(roofC, 0.8, { flat: true });
    add(B(w, 0.08, dd), woodF, [0, 0.04, zc], par);
    [-1, 1].forEach((k) => add(B(T, h, dd), wall, [k * (w / 2 - T / 2), h / 2, zc], par));
    add(B(w, h, T), wall, [0, h / 2, s * (dd - T / 2)], par);
    const gs = new THREE.Shape(); gs.moveTo(-w / 2, 0); gs.lineTo(w / 2, 0); gs.lineTo(0, rh); gs.closePath();
    add(new THREE.ExtrudeGeometry(gs, { depth: T, bevelEnabled: false }), wall, [0, h, front ? dd - T : -dd], par);
    const n = Math.hypot(w / 2, rh), ang = Math.atan2(rh, w / 2);
    [-1, 1].forEach((k) => { const dir = [k * w / 2 / n, -rh / n], nr = [k * rh / n, w / 2 / n];
      add(B(n + 0.16, 0.08, dd + 0.08), roof, [k * w / 4 + dir[0] * 0.08 + nr[0] * 0.04, h + rh / 2 + dir[1] * 0.08 + nr[1] * 0.04, zc + s * 0.04], par).rotation.z = -k * ang; });
    add(B(0.08, 0.08, dd + 0.08), roof, [0, h + rh + 0.035, zc + s * 0.04], par).rotation.z = Math.PI / 4;
    [-1, 1].forEach((k) => add(B(0.02, 0.2, 0.2), glass, [k * (w / 2 + 0.005), h * 0.58, s * dd * 0.5], par));
  }
  const HW = 1.5, HD = 0.75, HH = 0.95, HR = 0.55, T = 0.07;
  const keepG = new THREE.Group(); keepG.position.set(2.2, 0, 5.0); S.add(keepG); half(keepG, HW, HD, HH, HR, '#efdad0', '#c98a70', false);
  add(B(HW - 2 * T, HH - 0.08, 0.012), paperW, [0, 0.08 + (HH - 0.08) / 2, -HD + T + 0.006], keepG);
  add(B(0.012, HH - 0.08, HD - T), paperW, [-(HW / 2 - T - 0.006), 0.08 + (HH - 0.08) / 2, -(HD - T) / 2], keepG);
  add(B(0.5, 0.12, 0.66), woodD, [-0.32, 0.14, -0.35], keepG); add(B(0.48, 0.07, 0.64), sheet, [-0.32, 0.235, -0.35], keepG); add(B(0.52, 0.06, 0.42), blanketM, [-0.32, 0.285, -0.22], keepG);
  add(C.rbox(0.32, 0.06, 0.13, 0.02, 2), sheet, [-0.32, 0.3, -0.58], keepG); add(B(0.52, 0.36, 0.04), woodD, [-0.32, 0.26, -HD + T + 0.02], keepG);
  add(B(0.14, 0.17, 0.14), woodD, [0.1, 0.165, -0.56], keepG); add(new THREE.CylinderGeometry(0.05, 0.07, 0.08, 16), M('#ffe2b0', 0.4, { emissive: '#ffcf8a', emissiveIntensity: 1.6 }), [0.1, 0.31, -0.56], keepG);
  const lamp = new THREE.PointLight('#ffc98a', 0.35, 1.8, 2); lamp.position.set(2.3, 0.42, 4.5); S.add(lamp);
  add(new THREE.CylinderGeometry(0.26, 0.26, 0.012, 32), rug, [0.3, 0.086, -0.3], keepG).scale.z = 0.7;
  add(B(0.012, 0.18, 0.26), M('#c98a70', 0.6), [-(HW / 2 - T - 0.014), 0.62, -0.35], keepG); add(B(0.014, 0.13, 0.2), M('#9fb6c6', 0.5), [-(HW / 2 - T - 0.016), 0.62, -0.35], keepG);
  // the other half, mid-fall, still on its slab of ground (with the foot of the bed)
  const fallG = new THREE.Group(); fallG.position.set(1.0, -1.3, 7.4); fallG.rotation.set(0.4, Math.PI + 0.5, -0.62); S.add(fallG); half(fallG, HW, HD, HH, HR, '#efdad0', '#c98a70', true);
  add(B(0.2, 0.32, 0.02), doorM, [0, 0.2, HD + 0.005], fallG); [-1, 1].forEach((k) => add(B(0.2, 0.2, 0.02), glass, [k * 0.45, 0.58, HD + 0.005], fallG));
  add(B(0.5, 0.12, 0.24), woodD, [-0.32, 0.14, 0.12], fallG); add(B(0.48, 0.07, 0.24), sheet, [-0.32, 0.235, 0.12], fallG); add(B(0.52, 0.06, 0.24), blanketM, [-0.32, 0.285, 0.12], fallG);
  add(C.rbox(HW + 0.35, 0.5, HD + 0.25, 0.05, 2), ground, [0, -0.25, HD / 2 + 0.05], fallG);
  // the family moves its boxes inward; a kid looks over the edge
  person(2.5, 4.0, '#6f8fa6', Math.PI, 1, true); person(2.95, 3.85, '#c96f5f', Math.PI + 0.2, 1, true); person(3.3, 4.1, '#e0b45e', Math.PI - 0.2, 0.72);
  person(1.05, 4.86, '#7f9a72', 0.15, 0.75);
  const truck = new THREE.Group(); truck.position.set(3.75, 0, 3.3); truck.rotation.y = Math.PI / 2; S.add(truck);
  add(C.rbox(0.62, 0.36, 0.3, 0.03, 3), white, [-0.12, 0.25, 0], truck); add(C.rbox(0.24, 0.24, 0.28, 0.04, 3), M('#d77a5f', 0.6), [0.33, 0.19, 0], truck);
  [-0.3, 0.06, 0.33].forEach((a) => [-1, 1].forEach((b) => add(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), M('#3c3a3f'), [a, 0.05, b * 0.14], truck).rotation.x = Math.PI / 2));
  [[3.62, 3.98, 0], [3.82, 3.95, 0], [3.7, 3.96, 0.13]].forEach(([x, z, y]) => add(C.rbox(0.15, 0.13, 0.15, 0.015, 2), cardboard, [x, 0.065 + y, z]).rotation.y = q());
  // crumbs of ground falling off the edges
  const chunk = (x, y, z, s, withTree) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(q() * 1.2, q() * 3, q() * 1.2); S.add(g); add(C.rbox(s, s * 0.55, s * 0.9, s * 0.08, 2), ground, [0, 0, 0], g); if (withTree) (q() < 0.5 ? tree : pine)(0, 0, 0.7, g, s * 0.27); };
  [[3.1, -1.4, 5.7, 0.4, false], [0.4, -3.8, 6.1, 0.5, true], [2.9, -4.6, 6.8, 0.3, false], [5.8, -1.6, 1.6, 0.45, true], [5.9, -3.6, -0.8, 0.32, false], [-2.6, -3.2, 5.8, 0.36, false], [5.5, -5.2, 3.1, 0.26, false], [0.5, -3.0, 7.8, 0.34, false], [1.5, -4.8, 8.3, 0.24, false]].forEach((a) => chunk(...a));
  // clouds far below and far behind
  const cloudM = M('#ffffff', 1, { emissive: '#ffffff', emissiveIntensity: 0.25 });
  const cloud = (x, y, z, s) => { for (let i = 0; i < 7; i++) { const m = add(new THREE.SphereGeometry((0.9 + q() * 0.7) * s, 24, 16), cloudM, [x + (q() - 0.5) * 3.2 * s, y + q() * 0.6 * s, z + (q() - 0.5) * 2.2 * s], S, false); m.scale.y = 0.55; m.receiveShadow = false; } };
  [[5, -9, 5, 1.8], [8.5, -9, 1.5, 1.6], [1.5, -9, 8.5, 1.6], [-1.5, -9.5, 11.5, 1.5], [11.5, -9.5, -1.5, 1.5], [6, -11.5, 6, 2.2], [10, -11.5, 2, 2], [2, -11.5, 10, 2], [-6, -7, -20, 1.2], [-20, -7, -6, 1.2]].forEach((a) => cloud(...a));

  const sun = new THREE.DirectionalLight('#fff3e2', 2.8); sun.position.set(-10, 18, 6); S.add(sun);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 70 }); sun.shadow.radius = 4; sun.shadow.blurSamples = 12; sun.shadow.bias = -0.0005;
  S.add(new THREE.HemisphereLight('#e4eef6', '#c9b9a6', 0.6));
  const rim = new THREE.DirectionalLight('#dfe9ff', 0.7); rim.position.set(8, 6, -12); S.add(rim);
  R.render(S, cam);
  return { canvas: R.domElement, post2d: (x) => C.tiltShift(x, { a: 0.22, b: 0.62, blur: 6 }), hook: ['THIS TOWN SHRINKS', '*1 METER* A DAY'], clean: { y: 0.09, size: 104, color: '#2b2d33', accent: '#d4553f', shadow: 'rgba(255,255,255,0.6)' }, grain: 0.03, vignette: 0.1 };
}
