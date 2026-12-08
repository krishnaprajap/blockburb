// STYLE: CLAY TOWN. Plasticine kid, fingerprints, a hand-shaped dent where someone hugged him. Night bedroom, warm lamp key + blue rim.
export default async function (C) {
  const { THREE, rng } = C; const R = C.renderer({ exposure: 1.05 });
  const S = new THREE.Scene(); S.background = new THREE.Color(0x10121c);
  const cam = C.camera(27, [0.25, 1.1, 9.4], [0.05, 0.85, 0]);
  // fingerprint + tool-mark bump
  const bump = C.tex(C.cv(1024, 1024, (x, w, h) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h); x.drawImage(C.noise(w, h, { seed: 11, blur: 1.2, lo: 105, hi: 150 }), 0, 0);
    const r = rng(5);
    for (let k = 0; k < 46; k++) {
      const cx = r() * w, cy = r() * h, rx = 18 + r() * 26, ry = rx * (1.2 + r() * 0.3), a = r() * 3.14, a0 = r() * 6.28, span = 1.4 + r() * 2.6;
      for (let i = 1; i < 11; i++) { x.strokeStyle = i % 2 ? 'rgba(40,40,40,0.38)' : 'rgba(220,220,220,0.32)'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(cx, cy, rx * i / 10, ry * i / 10, a, a0, a0 + span); x.stroke(); }
    }
    for (let k = 0; k < 60; k++) { x.strokeStyle = 'rgba(60,60,60,0.25)'; x.lineWidth = 1 + r() * 2; const sx = r() * w, sy = r() * h; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + (r() - .5) * 60, sy + (r() - .5) * 20); x.stroke(); }
  }), { srgb: false, rep: [2, 2] });
  const clay = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: o.rough ?? 0.58, bumpMap: bump, bumpScale: o.bump ?? 1.4, sheen: 0.35, sheenColor: new THREE.Color(0xffffff), sheenRoughness: 0.6, clearcoat: o.cc ?? 0.06, clearcoatRoughness: 0.5 });
  const lumpy = (g, amp, seed) => { const p = g.attributes.position, r = rng(seed), ph = [r() * 9, r() * 9, r() * 9, r() * 9];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = Math.sin(x * 3.1 + ph[0]) * Math.sin(y * 2.7 + ph[1]) + 0.6 * Math.sin(z * 4.3 + ph[2] + y * 1.7) + 0.35 * Math.sin((x + z) * 7.9 + ph[3]); const s = 1 + amp * n; p.setXYZ(i, x * s, y * s, z * s); }
    g.computeVertexNormals(); return g; };
  const add = (g, m, pos, rot, sc) => { const o = new THREE.Mesh(g, m); o.position.set(...pos); if (rot) o.rotation.set(...rot); if (sc) o.scale.set(...sc); o.castShadow = o.receiveShadow = true; S.add(o); return o; };
  const SK = clay(0xe9a47c), HAIR = clay(0x3a2316, { rough: 0.5 }), SW = clay(0x2f8f86), DARK = clay(0x1d1210, { rough: 0.3, cc: 0.6 });
  // head
  const hy = 1.42;
  add(lumpy(new THREE.SphereGeometry(0.8, 128, 128), 0.012, 3), SK, [0, hy, 0], null, [1, 0.94, 0.9]);
  add(lumpy(new THREE.SphereGeometry(0.17, 32, 32), 0.03, 4), SK, [-0.79, hy - 0.02, -0.05], null, [0.5, 1, 0.8]);
  add(lumpy(new THREE.SphereGeometry(0.17, 32, 32), 0.03, 5), SK, [0.79, hy - 0.02, -0.05], null, [0.5, 1, 0.8]);
  add(new THREE.SphereGeometry(0.075, 24, 24), SK, [0.02, hy - 0.08, 0.73]);
  // eyes: pressed white discs + glossy black beads + highlight beads (looking up-left, wet)
  const WH = clay(0xfbf6ee, { rough: 0.35, bump: 0.5 }), BEAD = new THREE.MeshPhysicalMaterial({ color: 0x120c0a, roughness: 0.12, clearcoat: 1 }), HI = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const s of [-1, 1]) {
    const ex = s * 0.29, ey = hy + 0.07;
    add(new THREE.SphereGeometry(0.2, 48, 48), WH, [ex, ey, 0.6], [0, s * 0.32, 0], [0.92, 1.12, 0.5]);
    add(new THREE.SphereGeometry(0.13, 48, 48), BEAD, [ex - 0.02, ey + 0.02, 0.69], [0, s * 0.3, 0], [0.9, 1.1, 0.45]);
    add(new THREE.SphereGeometry(0.035, 16, 16), HI, [ex - 0.065, ey + 0.08, 0.745]);
    add(new THREE.SphereGeometry(0.017, 12, 12), HI, [ex + 0.04, ey - 0.04, 0.745]);
    // worried brows (inner end up)
    const bc = new THREE.CatmullRomCurve3([new THREE.Vector3(ex + s * 0.17, ey + 0.21, 0.58), new THREE.Vector3(ex, ey + 0.27, 0.63), new THREE.Vector3(ex - s * 0.14, ey + 0.33, 0.6)]);
    add(new THREE.TubeGeometry(bc, 20, 0.035, 12), HAIR, [0, 0, 0]);
    // cheek blush pressed discs
    add(new THREE.SphereGeometry(0.11, 24, 24), clay(0xf0807a, { bump: 0.8 }), [s * 0.43, hy - 0.2, 0.6], [0, s * 0.6, 0], [1.2, 0.7, 0.25]);
  }
  // wobbly happy-sad mouth
  const mc = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.15, hy - 0.27, 0.69), new THREE.Vector3(-0.05, hy - 0.31, 0.71), new THREE.Vector3(0.06, hy - 0.3, 0.71), new THREE.Vector3(0.15, hy - 0.25, 0.69)]);
  add(new THREE.TubeGeometry(mc, 24, 0.022, 10), clay(0x6b2a22), [0, 0, 0]);
  // tear (glossy clear clay)
  add(new THREE.SphereGeometry(0.045, 24, 24), new THREE.MeshPhysicalMaterial({ color: 0x9fd4ff, emissive: 0x2a5a8a, roughness: 0.04, clearcoat: 1 }), [-0.36, hy - 0.12, 0.68], null, [0.8, 1.35, 0.6]);
  // hair: a solid clay cap + rolled clumps + a pressed fringe
  const r = rng(9);
  const cap = new THREE.SphereGeometry(0.86, 96, 64, 0, Math.PI * 2, 0, 1.35); add(lumpy(cap, 0.02, 31), HAIR, [0, hy + 0.06, -0.06], [-0.32, 0, 0], [1.02, 0.95, 0.96]);
  for (let k = 0; k < 14; k++) { const a = Math.PI * (0.15 + 0.7 * k / 13), rr = 0.55 + r() * 0.2; add(lumpy(new THREE.SphereGeometry(0.2 + r() * 0.07, 32, 32), 0.06, 40 + k), HAIR, [Math.cos(a) * rr, hy + 0.6 + r() * 0.12 - Math.abs(Math.cos(a)) * 0.12, Math.sin(a) * rr * 0.8 - 0.1], [r(), r(), r()], [1.3, 0.8, 1]); }
  for (const [x, rz, l] of [[-0.42, 0.75, 0.36], [-0.17, 0.3, 0.42], [0.1, -0.1, 0.4], [0.35, -0.55, 0.36], [0.55, -0.9, 0.3]]) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.15, -0.1), new THREE.Vector3(0, 0, 0.08), new THREE.Vector3(Math.sign(-rz) * 0.05, -l * 0.6, 0.1)]);
    add(new THREE.TubeGeometry(c, 16, 0.09, 16), HAIR, [x, hy + 0.58, 0.48], [0, 0, rz * 0.5], [1.5, 1, 1]); }
  // torso with two hand-shaped dents (someone hugged him from behind) + raised clay rims
  const tg = new THREE.SphereGeometry(1, 420, 320); tg.scale(1.02, 1.32, 0.7);
  const hands = [{ c: [-0.47, 0.42], a: 0.28, s: 1, k: 1.05 }, { c: [0.5, 0.36], a: -0.34, s: -1, k: 1.05 }];
  const handSD = (u, v, hd) => { // signed-ish distance to a 2D hand (palm + 4 fingers + thumb), fingers pointing down
    const ca = Math.cos(hd.a), sa = Math.sin(hd.a); let px = ((u - hd.c[0]) * ca - (v - hd.c[1]) * sa) / hd.k, py = ((u - hd.c[0]) * sa + (v - hd.c[1]) * ca) / hd.k;
    const cap = (ax, ay, bx, by, rr) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - ax - t * dx, py - ay - t * dy) - rr; };
    let d = Math.hypot(px / 0.15, (py - 0.08) / 0.13) - 1; d *= 0.13;
    for (const [fx, len] of [[-0.11, 0.21], [-0.037, 0.25], [0.037, 0.24], [0.105, 0.19]]) d = Math.min(d, cap(fx, 0, fx * 1.15, -len, 0.032));
    d = Math.min(d, cap(hd.s * 0.13, 0.08, hd.s * 0.27, -0.02, 0.035)); return d * hd.k; };
  const p = tg.attributes.position, ty = -0.55; tg.computeVertexNormals(); const nn = tg.attributes.normal;
  const sst = (e0, e1, v) => { const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + ty, z = p.getZ(i); if (z < 0.15) continue;
    let dd = 0; for (const hd of hands) { const d = handSD(x, y, hd); dd += -0.07 * sst(0.014, -0.022, d) + 0.016 * Math.exp(-((d - 0.03) ** 2) / 0.0005); }
    p.setXYZ(i, x + nn.getX(i) * dd, p.getY(i) + nn.getY(i) * dd, z + nn.getZ(i) * dd); }
  tg.computeVertexNormals();
  add(lumpy(tg, 0.006, 12), SW, [0, ty, 0]);
  add(new THREE.CylinderGeometry(0.3, 0.36, 0.5, 48), SK, [0, 0.62, -0.05]);
  for (const s of [-1, 1]) add(lumpy(new THREE.CapsuleGeometry(0.26, 1.1, 24, 48), 0.01, 60 + s), SW, [s * 0.98, -0.55, 0.0], [0, 0, s * 0.2]);
  // sweater collar roll
  add(new THREE.TorusGeometry(0.4, 0.09, 24, 64), SW, [0, 0.48, 0.0], [Math.PI / 2 + 0.2, 0, 0], [1.1, 1, 1]);
  // backdrop: night bedroom, blurred (lamp at left, window + moon at right, a shelf)
  C.backplate(S, 9, 16, [0, 0.9, -5], (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1b2040'); g.addColorStop(1, '#0d0f1c'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2b3a6e'; x.fillRect(w * 0.6, h * 0.16, w * 0.32, h * 0.24); x.fillStyle = '#5b78c4'; x.fillRect(w * 0.63, h * 0.18, w * 0.26, h * 0.2);
    x.fillStyle = '#e8eefc'; x.beginPath(); x.arc(w * 0.8, h * 0.23, w * 0.045, 0, 7); x.fill(); x.fillStyle = '#2b3a6e'; x.fillRect(w * 0.755, h * 0.18, w * 0.012, h * 0.2); x.fillRect(w * 0.63, h * 0.275, w * 0.26, h * 0.008);
    const lg = x.createRadialGradient(w * 0.12, h * 0.42, 5, w * 0.12, h * 0.42, w * 0.45); lg.addColorStop(0, 'rgba(255,190,110,0.95)'); lg.addColorStop(0.25, 'rgba(255,150,70,0.35)'); lg.addColorStop(1, 'rgba(255,140,60,0)'); x.fillStyle = lg; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffcf8a'; x.beginPath(); x.moveTo(w * 0.05, h * 0.4); x.lineTo(w * 0.19, h * 0.4); x.lineTo(w * 0.16, h * 0.35); x.lineTo(w * 0.08, h * 0.35); x.fill();
    x.fillStyle = '#20263f'; x.fillRect(w * 0.0, h * 0.55, w, h * 0.012); for (const [bx, bw, bh, c] of [[0.05, 0.05, 0.05, '#7a3b52'], [0.11, 0.04, 0.07, '#3b6a7a'], [0.16, 0.05, 0.045, '#8a6a3b'], [0.72, 0.09, 0.05, '#5a3b7a']]) { x.fillStyle = c; x.fillRect(w * bx, h * (0.55 - bh), w * bw, h * bh); }
  }, { blur: 16 });
  // lights: warm lamp key (left), cool moon rim (back right), low fill
  S.add(new THREE.HemisphereLight(0x6070b0, 0x201010, 0.35));
  const key = new THREE.SpotLight(0xffb070, 95, 30, 0.6, 0.6, 1.6); key.position.set(-4.2, 2.6, 4.2); key.target.position.set(0, 0.9, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.radius = 4; S.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8fb0ff, 3.2); rim.position.set(3.5, 3, -4); S.add(rim);
  const rim2 = new THREE.DirectionalLight(0x8fb0ff, 1.4); rim2.position.set(-3, 2, -4); S.add(rim2);
  const fill = new THREE.PointLight(0x7080ff, 6, 12, 2); fill.position.set(3, 0.5, 4); S.add(fill);
  R.render(S, cam);
  return { canvas: R.domElement, hook: ['EVERY HUG', 'LEAVES A *DENT*'], grain: 0.1, vignette: 0.5 };
}
