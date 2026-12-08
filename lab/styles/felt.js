// STYLE: KNIT TOWN. Knitted/felt plush people with embroidered eyes and yarn hair. Sad people start to unravel.
export default async function (C) {
  const { THREE, rng } = C; const R = C.renderer({ exposure: 1.05 });
  const S = new THREE.Scene(); S.background = new THREE.Color(0x1a1420);
  const cam = C.camera(30, [0.4, 2.2, 12.5], [0.15, 1.95, 0]);
  // knit stitch texture (V columns) + matching bump
  const knit = (base, rep) => { const cw = 64, ch = 50, W2 = 1024, H2 = 1000;
    const draw = (x, bumpMode) => { x.fillStyle = bumpMode ? '#303030' : new THREE.Color(base).multiplyScalar(0.45).getStyle(); x.fillRect(0, 0, W2, H2);
      const c = new THREE.Color(base), r = rng(bumpMode ? 5 : 5);
      for (let j = -1; j < H2 / ch + 1; j++) for (let i = 0; i < W2 / cw; i++) for (const side of [-1, 1]) {
        const cx = i * cw + cw / 2 + side * cw * 0.22, cy = j * ch + ch / 2 + (i % 2) * 0;
        const g = x.createRadialGradient(cx, cy - 2, 1, cx, cy, cw * 0.36);
        if (bumpMode) { g.addColorStop(0, '#e8e8e8'); g.addColorStop(1, '#404040'); } else { const k = 0.9 + r() * 0.2; g.addColorStop(0, c.clone().multiplyScalar(1.15 * k).getStyle()); g.addColorStop(1, c.clone().multiplyScalar(0.55 * k).getStyle()); }
        x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, cw * 0.27, ch * 0.62, side * 0.55, 0, Math.PI * 2); x.fill();
      }
      x.globalAlpha = 0.18; x.globalCompositeOperation = 'overlay'; x.drawImage(C.noise(W2, H2, { seed: 8, blur: 0.5 }), 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; };
    return { map: C.tex(C.cv(W2, H2, (x) => draw(x, false)), { rep }), bump: C.tex(C.cv(W2, H2, (x) => draw(x, true)), { srgb: false, rep }) }; };
  const knitMat = (base, rep) => { const k = knit(base, rep); return new THREE.MeshStandardMaterial({ map: k.map, bumpMap: k.bump, bumpScale: 2.2, roughness: 0.95, color: 0xffffff }); };
  const fuzzT = C.tex(C.noise(512, 512, { seed: 21, lo: 0, hi: 255 }), { srgb: false, rep: [6, 6] });
  const fuzz = (mesh, color, n = 7, len = 0.035) => { for (let i = 1; i <= n; i++) { const m = new THREE.Mesh(mesh.geometry, new THREE.MeshStandardMaterial({ color: 0xffffff, map: mesh.material.map, roughness: 1, alphaMap: fuzzT, alphaTest: 0.35 + 0.6 * (i / n), transparent: false }));
      m.position.copy(mesh.position); m.rotation.copy(mesh.rotation); const k = 1 + (len * i) / n / Math.max(mesh.scale.x, 0.3); m.scale.copy(mesh.scale).multiplyScalar(k); S.add(m); } };
  const caps = (r, len, n = 120, seg = 64) => { const L = Math.PI * r + len, pts = []; for (let i = 0; i <= n; i++) { const d = (i / n) * L; let x, y;
      if (d < Math.PI * r / 2) { const a = d / r; x = Math.sin(a) * r; y = -len / 2 - Math.cos(a) * r; } else if (d < Math.PI * r / 2 + len) { x = r; y = -len / 2 + (d - Math.PI * r / 2); } else { const a = (d - Math.PI * r / 2 - len) / r; x = Math.cos(a) * r; y = len / 2 + Math.sin(a) * r; }
      pts.push(new THREE.Vector2(Math.max(x, 1e-4), y)); } return new THREE.LatheGeometry(pts, seg); };
  const add = (g, m, pos, rot, sc) => { const o = new THREE.Mesh(g, m); o.position.set(...pos); if (rot) o.rotation.set(...rot); if (sc) o.scale.set(...sc); o.castShadow = o.receiveShadow = true; S.add(o); return o; };
  // felt head with embroidered face (front = u 0.25)
  const hy = 3.05;
  const faceC = C.cv(2048, 1024, (x, w, h) => { x.fillStyle = '#f0b994'; x.fillRect(0, 0, w, h); x.globalAlpha = 0.35; x.drawImage(C.noise(w, h, { seed: 3, blur: 1, lo: 150, hi: 255 }), 0, 0); x.globalAlpha = 1;
    const fx = w * 0.25, fy = h * 0.47;
    for (const s of [-1, 1]) { C.eye(x, fx + s * 118, fy, 118, { flip: s < 0, sad: 1, tear: true, ly: 0.3, iris: '#1e2a4a', irisLo: '#5a7ac0', lash: '#2a1a1a' });
      x.save(); x.beginPath(); x.ellipse(fx + s * 118, fy, 74, 88, 0, 0, 7); x.clip(); x.strokeStyle = 'rgba(0,0,0,0.22)'; x.lineWidth = 2.5; for (let k = -110; k < 110; k += 7) { x.beginPath(); x.moveTo(fx + s * 118 + k - 50, fy - 100); x.lineTo(fx + s * 118 + k + 50, fy + 100); x.stroke(); } x.restore();
      x.strokeStyle = '#4a2a1e'; x.lineWidth = 10; x.setLineDash([16, 8]); x.lineCap = 'round'; x.beginPath(); x.moveTo(fx + s * 55, fy - 118); x.quadraticCurveTo(fx + s * 118, fy - 140, fx + s * 185, fy - 100); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(230,110,110,0.5)'; x.beginPath(); x.ellipse(fx + s * 200, fy + 90, 46, 24, 0, 0, 7); x.fill(); }
    x.strokeStyle = '#5a2a22'; x.lineWidth = 9; x.setLineDash([14, 7]); x.beginPath(); x.moveTo(fx - 42, fy + 150); x.quadraticCurveTo(fx, fy + 125, fx + 42, fy + 150); x.stroke(); x.setLineDash([]);
    C.tearDrop(x, fx - 128, fy + 120, 20); });
  const head = add(new THREE.SphereGeometry(0.85, 96, 64), new THREE.MeshStandardMaterial({ map: C.tex(faceC), roughness: 1, bumpMap: C.tex(C.noise(1024, 512, { seed: 6, blur: 0.7 }), { srgb: false }), bumpScale: 1 }), [0, hy, 0], [0, 0, 0], [1, 0.94, 0.92]);
  fuzz(head, 0xf0b994, 5, 0.022);
  // yarn hair: thick twisted loops
  const yarnT = C.tex(C.cv(256, 64, (x, w, h) => { x.fillStyle = '#b8601e'; x.fillRect(0, 0, w, h); for (let i = -h; i < w; i += 14) { const g = x.createLinearGradient(i, 0, i + h, h); g.addColorStop(0, '#f0a050'); g.addColorStop(1, '#6a2e0a'); x.strokeStyle = g; x.lineWidth = 8; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } }), { rep: [8, 1] });
  const YARN = new THREE.MeshStandardMaterial({ map: yarnT, roughness: 1 });
  const r = rng(7);
  for (let k = 0; k < 13; k++) { const a = -0.15 + (k / 12) * (Math.PI + 0.3), cx = Math.cos(a) * 0.62, cy = hy + 0.38 + Math.sin(a) * 0.48;
    const loop = new THREE.TorusGeometry(0.17 + r() * 0.05, 0.065, 12, 40); add(loop, YARN, [cx, cy, 0.18 + r() * 0.12], [r() * 1.2, r() * 1.2, a], null); }
  for (let k = 0; k < 7; k++) add(new THREE.TorusGeometry(0.2, 0.065, 12, 40), YARN, [-0.45 + k * 0.15, hy + 0.66 + (k % 2) * 0.06, -0.1], [1.2 + r(), 0.3, r()], null);
  // knit sweater body, sleeves, ribbed cuffs; knit pants, felt shoes
  const SWE = knitMat(0x2f9a8a, [2, 1.3]), PANTS = knitMat(0x3a4a8a, [1, 1]), SLV = knitMat(0x2f9a8a, [1, 1.2]);
  const body = add(caps(0.62, 0.85), SWE, [0, 1.62, 0], null, [1.1, 1, 0.78]);
  for (const s of [-1, 1]) { add(caps(0.22, 0.75, 60, 32), PANTS, [s * 0.3, 0.62, 0]); add(new THREE.SphereGeometry(0.25, 32, 24), new THREE.MeshStandardMaterial({ color: 0x4a2a20, roughness: 1 }), [s * 0.32, 0.13, 0.08], null, [1, 0.55, 1.4]); }
  add(caps(0.19, 0.95, 60, 32), SLV, [-0.86, 1.62, 0.02], [0, 0, -0.18]);
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 32), knitMat(0x237a6e, [1, 0.3]), [-0.98, 1.0, 0.04], [0, 0, -0.18]);
  add(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshStandardMaterial({ color: 0xf0b994, roughness: 1 }), [-1.01, 0.86, 0.05]);
  const thrLoop = new THREE.MeshStandardMaterial({ color: 0x2f9a8a, roughness: 1 });
  // right sleeve: unravelled to the elbow, the thread falls to the floor in kinks and runs off frame
  add(caps(0.19, 0.38, 60, 32), SLV, [0.82, 1.98, 0.02], [0, 0, 0.35]);
  for (let k = 0; k < 5; k++) add(new THREE.TorusGeometry(0.18 - k * 0.012, 0.035, 8, 32, Math.PI * (1.5 - k * 0.2)), thrLoop, [0.92 + k * 0.012, 1.72 - k * 0.05, 0.02], [Math.PI / 2, 0, 0.35 + k * 0.6]);
  const thrM = new THREE.MeshStandardMaterial({ map: C.tex(C.cv(128, 32, (x, w, h) => { x.fillStyle = '#2f9a8a'; x.fillRect(0, 0, w, h); for (let i = -h; i < w; i += 8) { x.strokeStyle = '#1c6a5e'; x.lineWidth = 3; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } }), { rep: [60, 1] }), roughness: 1 });
  const pts = [[0.95, 1.66, 0.05], [1.0, 1.45, 0.12], [0.93, 1.2, 0.2], [1.06, 0.95, 0.25], [0.98, 0.7, 0.32], [1.1, 0.42, 0.38], [1.05, 0.18, 0.45], [1.2, 0.05, 0.6]];
  for (let k = 0; k < 7; k++) { const a = k * 1.1; pts.push([1.45 + Math.cos(a) * 0.3 + k * 0.06, 0.05 + (k % 2) * 0.03, 0.75 + Math.sin(a) * 0.22]); }
  pts.push([2.3, 0.04, 0.9], [2.9, 0.04, 0.7], [3.8, 0.04, 1.0], [5, 0.04, 0.8]);
  const kink = pts.map(([a, b, c], i) => new THREE.Vector3(a + (i % 2 ? 0.03 : -0.03), b, c));
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(kink, false, 'catmullrom', 0.3), 400, 0.03, 8), thrM, [0, 0, 0]);
  // a few felt/knit room props: rug, a basket of yarn balls
  const rug = add(new THREE.CircleGeometry(2.6, 64), knitMat(0xb0505a, [4, 4]), [0.2, 0.01, 0.4], [-Math.PI / 2, 0, 0]);
  const floorM = new THREE.MeshStandardMaterial({ color: 0x6a4630, roughness: 0.8 }); add(new THREE.PlaneGeometry(30, 20), floorM, [0, 0, 0], [-Math.PI / 2, 0, 0]);
  for (const [bx, bz, col] of [[-1.9, -0.6, 0xe0a030], [-2.2, -0.2, 0xd06090], [-1.6, -0.15, 0x60a0d0]]) add(new THREE.SphereGeometry(0.28, 32, 24), knitMat(col, [1.5, 1.5]), [bx, 0.28, bz]);
  // blurred backdrop: sunset window (key), knitted wall, a lamp
  C.backplate(S, 14, 13, [0, 4.5, -4.5], (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a2540'); g.addColorStop(1, '#22172a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const sg = x.createLinearGradient(0, h * 0.2, 0, h * 0.62); sg.addColorStop(0, '#ff9a5a'); sg.addColorStop(1, '#ffd08a'); x.fillStyle = '#3a2238'; x.fillRect(w * 0.06, h * 0.18, w * 0.32, h * 0.46); x.fillStyle = sg; x.fillRect(w * 0.08, h * 0.2, w * 0.28, h * 0.42);
    x.fillStyle = '#3a2238'; x.fillRect(w * 0.215, h * 0.2, w * 0.012, h * 0.42); x.fillRect(w * 0.08, h * 0.4, w * 0.28, h * 0.012);
    const lg = x.createRadialGradient(w * 0.22, h * 0.42, 5, w * 0.22, h * 0.42, w * 0.5); lg.addColorStop(0, 'rgba(255,160,90,0.45)'); lg.addColorStop(1, 'rgba(255,160,90,0)'); x.fillStyle = lg; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffe0a0'; x.beginPath(); x.ellipse(w * 0.82, h * 0.45, w * 0.05, h * 0.04, 0, 0, 7); x.fill();
  }, { blur: 16 });
  S.add(new THREE.HemisphereLight(0x8a80c0, 0x302018, 0.5));
  const key = new THREE.SpotLight(0xffa868, 260, 40, 0.5, 0.6, 1.4); key.position.set(-6, 5.5, 6); key.target.position.set(0.3, 1.8, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.radius = 5; S.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8fa8ff, 3); rim.position.set(5, 4, -5); S.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffb090, 1.2); rim2.position.set(-4, 3, -5); S.add(rim2);
  const fill = new THREE.PointLight(0x9090ff, 10, 14, 2); fill.position.set(4, 2.5, 5); S.add(fill);
  R.render(S, cam);
  return { canvas: R.domElement, hook: ['SAD PEOPLE', '*UNRAVEL* HERE'], grain: 0.06, vignette: 0.5 };
}
