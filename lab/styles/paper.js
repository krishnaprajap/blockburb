// STYLE: PAPER TOWN. Layered cardstock shadow-box diorama: cut-paper hills + houses, a paper moon on a string (cut), a split-pin puppet kid.
export default async function (C) {
  const { THREE, rng } = C; const R = C.renderer({ exposure: 1.0 });
  const S = new THREE.Scene(); S.background = new THREE.Color(0x0b1430);
  const cam = C.camera(35, [0, 0.4, 12], [0, 0.7, 0]);
  const fiber = C.tex(C.cv(1024, 1024, (x, w, h) => { x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, w, h); const r = rng(4);
    for (let i = 0; i < 2600; i++) { x.strokeStyle = `rgba(${r() < .5 ? '120,110,100' : '255,255,255'},${0.08 + r() * 0.12})`; x.lineWidth = 0.6 + r(); const a = r() * 6.28, l = 4 + r() * 16, px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a + 1) * l * .5, py + Math.sin(a + 1) * l * .5, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
    x.globalAlpha = 0.25; x.drawImage(C.noise(w, h, { seed: 2, blur: 0.8, lo: 170, hi: 255 }), 0, 0); }), { rep: [0.35, 0.35] });
  const tooth = C.tex(C.noise(512, 512, { seed: 9, blur: 0.6, lo: 90, hi: 170 }), { srgb: false, rep: [0.5, 0.5] });
  const paper = (color, o = {}) => [new THREE.MeshStandardMaterial({ color, map: fiber, bumpMap: tooth, bumpScale: 0.6, roughness: 0.95, emissive: o.em ?? 0x000000, emissiveIntensity: o.ei ?? 1 }),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.45), roughness: 1 })];
  const cut = (shape, mat, z, o = {}) => { const g = new THREE.ExtrudeGeometry(shape, { depth: o.d ?? 0.035, bevelEnabled: false, curveSegments: 48 }); const m = new THREE.Mesh(g, mat); m.position.z = z; m.castShadow = o.cast ?? true; m.receiveShadow = true; S.add(m); return m; };
  const hill = (yTop, amp, f, ph, wd, bot, r = rng(3)) => { const s = new THREE.Shape(); s.moveTo(-wd, bot); s.lineTo(-wd, yTop); const n = 28;
    for (let i = 1; i <= n; i++) { const u = -wd + (2 * wd * i) / n; s.lineTo(u, yTop + amp * Math.sin(u * f + ph) + amp * 0.35 * Math.sin(u * f * 2.3 + ph * 1.7) + (r() - .5) * 0.03); } s.lineTo(wd, bot); s.lineTo(-wd, bot); return s; };
  const rect = (x, y, w, h, rr = 0) => { const s = new THREE.Shape(); if (!rr) { s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h); s.lineTo(x, y + h); s.lineTo(x, y); return s; }
    s.moveTo(x + rr, y); s.lineTo(x + w - rr, y); s.quadraticCurveTo(x + w, y, x + w, y + rr); s.lineTo(x + w, y + h - rr); s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h); s.lineTo(x + rr, y + h); s.quadraticCurveTo(x, y + h, x, y + h - rr); s.lineTo(x, y + rr); s.quadraticCurveTo(x, y, x + rr, y); return s; };
  const circ = (x, y, r) => { const s = new THREE.Shape(); s.absarc(x, y, r, 0, Math.PI * 2, false); return s; };
  const star = (x, y, r) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; i ? s.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : s.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } return s; };
  const thread = (x, y0, y1, z, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, Math.abs(y1 - y0), 6), mat); m.position.set(x, (y0 + y1) / 2, z); m.castShadow = true; S.add(m); return m; };
  const TH = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.8 });
  // sky card with a soft painted gradient + paper stars on threads
  const sky = C.tex(C.cv(512, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0a1233'); g.addColorStop(0.55, '#1d2a66'); g.addColorStop(1, '#3a3f86'); x.fillStyle = g; x.fillRect(0, 0, w, h); }));
  const skyM = new THREE.Mesh(new THREE.PlaneGeometry(26, 30), [new THREE.MeshStandardMaterial({ map: sky, roughness: 1, bumpMap: tooth, bumpScale: 0.4 })][0]); skyM.position.set(0, 2, -7); skyM.receiveShadow = true; S.add(skyM);
  const r = rng(12);
  for (const [sx, sy, sr] of [[-3.4, 5.6, 0.22], [-1.9, 6.6, 0.16], [2.2, 6.2, 0.2], [3.6, 4.9, 0.17], [-3.9, 3.4, 0.13], [1.0, 7.2, 0.14], [4.3, 6.9, 0.15], [-2.6, 4.4, 0.12]]) {
    cut(star(sx, sy, sr), paper(0xffe7a0, { em: 0x5a4a10, ei: 0.6 }), -5.6, { d: 0.02 }); thread(sx, sy + sr * 0.9, 9.5, -5.59, TH); }
  // the moon: cream disc + crater circles, string CUT (frayed gap), tilting as it drops
  const moon = new THREE.Group(); moon.position.set(0.3, 2.05, -4.4); moon.rotation.z = -0.22; S.add(moon);
  const addTo = (grp, shape, mat, z, d = 0.04) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 64 }), mat); m.position.z = z; m.castShadow = m.receiveShadow = true; grp.add(m); return m; };
  addTo(moon, circ(0, 0, 0.98), paper(0xfff1c8, { em: 0x8a6a2a, ei: 0.55 }), 0, 0.06);
  for (const [cx, cy, cr] of [[-0.35, 0.3, 0.22], [0.4, -0.15, 0.16], [-0.1, -0.5, 0.12], [0.5, 0.45, 0.09], [-0.6, -0.2, 0.08]]) addTo(moon, circ(cx, cy, cr), paper(0xe9d29a, { em: 0x5a4418, ei: 0.4 }), 0.06, 0.015);
  moon.traverse((o) => { o.castShadow = false; });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5.5), new THREE.MeshBasicMaterial({ map: C.tex(C.cv(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, w * 0.17, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,230,160,0.55)'); g.addColorStop(1, 'rgba(255,230,160,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); })), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); halo.position.set(0.3, 2.05, -4.5); S.add(halo);
  const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.55, 6), TH); stub.position.set(-0.05, 1.22, 0.03); stub.rotation.z = 0.3; moon.add(stub);
  const tape = addTo(moon, rect(-0.1, 0.86, 0.2, 0.2), paper(0xd8d0b8), 0.065, 0.005);
  thread(0.12, 3.62, 10, -4.39, TH); // the upper piece, cut end hanging just under the hook text
  for (const a of [-0.5, 0, 0.5]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 4), TH); f.position.set(0.12 + a * 0.03, 3.59, -4.39); f.rotation.z = a; S.add(f); }
  // far hills, the town hill with lit houses, the near hill
  cut(hill(-0.2, 0.35, 0.55, 1.2, 14, -6), paper(0x4a3c88), -3.8);
  cut(hill(-0.9, 0.25, 0.8, 2.7, 14, -6), paper(0x2e2f6e), -2.8);
  const houses = [[-3.0, -0.75, 0.9, 0.8, 0xd96a5a], [-1.9, -0.8, 0.7, 1.1, 0x6aa0c8], [1.6, -0.85, 0.8, 0.9, 0xe0b25a], [2.7, -0.7, 0.95, 0.7, 0x8fc07a], [3.7, -0.8, 0.7, 1.0, 0xc87aa8]];
  for (const [hx, hy, hw, hh, col] of houses) {
    cut(rect(hx, hy, hw, hh), paper(col), -2.55); const roof = new THREE.Shape(); roof.moveTo(hx - 0.1, hy + hh); roof.lineTo(hx + hw / 2, hy + hh + hw * 0.6); roof.lineTo(hx + hw + 0.1, hy + hh); roof.lineTo(hx - 0.1, hy + hh); cut(roof, paper(0x3a2a40), -2.52);
    for (const [wx, wy] of [[0.18, 0.45], [0.58, 0.45]]) if (wx * hw + 0.22 < hw) cut(rect(hx + wx * hw, hy + wy * hh, 0.2, 0.24, 0.02), paper(0xffd36a, { em: 0xffb030, ei: 1.6 }), -2.5, { d: 0.01, cast: false });
    const pl = new THREE.PointLight(0xffb050, 1.6, 2.2, 2); pl.position.set(hx + hw / 2, hy + hh * 0.5, -2.2); S.add(pl);
  }
  cut(hill(-1.4, 0.3, 0.45, 0.4, 14, -6), paper(0x1f5a5a), -1.6);
  cut(hill(-1.62, 0.14, 0.7, 4.0, 14, -6), paper(0x163f46), -0.3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.4), paper(0x1d4d52)[0]); floor.rotation.x = -Math.PI / 2; floor.position.set(0, -1.565, 0.2); floor.receiveShadow = true; S.add(floor);
  // the kid: split-pin paper puppet, pointing up at the moon
  const kid = new THREE.Group(); kid.position.set(-0.55, -1.52, 0.05); S.add(kid);
  const part = (shape, col, z, o) => addTo(kid, shape, paper(col, o), z, 0.03);
  part(rect(-0.26, 0, 0.2, 0.62, 0.05), 0x2b3f73, 0); part(rect(0.06, 0, 0.2, 0.62, 0.05), 0x2b3f73, 0);
  part(rect(-0.32, -0.04, 0.3, 0.14, 0.06), 0x30202a, 0.03); part(rect(0.04, -0.04, 0.3, 0.14, 0.06), 0x30202a, 0.03);
  const coat = new THREE.Shape(); coat.moveTo(-0.42, 0.5); coat.lineTo(0.42, 0.5); coat.lineTo(0.3, 1.45); coat.quadraticCurveTo(0, 1.55, -0.3, 1.45); coat.lineTo(-0.42, 0.5); part(coat, 0xf2b632, 0.05);
  part(rect(-0.03, 0.55, 0.06, 0.88), 0xd99a1e, 0.085);
  for (const by of [0.8, 1.05, 1.3]) part(circ(0.09, by, 0.035), 0x7a4a10, 0.09);
  // arms: left hangs, right points up; brass split pins at the shoulders
  const BR = new THREE.MeshStandardMaterial({ color: 0xd8a640, metalness: 0.85, roughness: 0.3 });
  const arm = (px, py, rot, len) => { const g = new THREE.Group(); g.position.set(px, py, 0.1); g.rotation.z = rot; kid.add(g);
    addTo(g, rect(-0.09, -len, 0.18, len + 0.08, 0.08), paper(0xf2b632), 0, 0.03); addTo(g, circ(0, -len - 0.04, 0.1), paper(0xf3c9a0), 0.005, 0.03);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), BR); pin.rotation.x = Math.PI / 2; pin.position.z = 0.04; g.add(pin); return g; };
  arm(-0.32, 1.36, -0.25, 0.62); arm(0.3, 1.38, 2.55, 0.7);
  // head: thick card circle + drawn face (looking up), cut-paper hair on top
  part(circ(0, 1.98, 0.46), 0xf3c9a0, 0.12);
  const face = C.tex(C.cv(512, 512, (x, w, h) => { x.fillStyle = '#f3c9a0'; x.fillRect(0, 0, w, h);
    C.eye(x, 172, 262, 122, { ly: -1.1, lx: -0.4, flip: true, iris: '#3b2a5a', irisLo: '#8a6ad0' }); C.eye(x, 340, 262, 122, { ly: -1.1, lx: 0.1, iris: '#3b2a5a', irisLo: '#8a6ad0' });
    x.strokeStyle = '#3a2418'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(112, 150); x.quadraticCurveTo(170, 108, 226, 128); x.stroke(); x.beginPath(); x.moveTo(286, 128); x.quadraticCurveTo(342, 108, 400, 150); x.stroke();
    x.fillStyle = '#5a2020'; x.beginPath(); x.ellipse(258, 392, 24, 30, 0, 0, 7); x.fill(); x.fillStyle = '#c04848'; x.beginPath(); x.ellipse(258, 404, 15, 13, 0, 0, 7); x.fill();
    x.fillStyle = 'rgba(240,120,120,0.45)'; x.beginPath(); x.ellipse(108, 352, 38, 20, 0, 0, 7); x.ellipse(404, 352, 38, 20, 0, 0, 7); x.fill();
    x.fillStyle = 'rgba(150,90,60,0.5)'; for (const [fx, fy] of [[96, 330], [114, 342], [126, 326], [386, 330], [404, 342], [416, 326]]) { x.beginPath(); x.arc(fx, fy, 4, 0, 7); x.fill(); } }));
  const fm = new THREE.Mesh(new THREE.CircleGeometry(0.44, 64), new THREE.MeshStandardMaterial({ map: face, roughness: 0.95, bumpMap: tooth, bumpScale: 0.4 })); fm.position.set(0, 1.98, 0.155); fm.receiveShadow = true; kid.add(fm);
  const hair = new THREE.Shape(); hair.moveTo(-0.5, 1.95); hair.quadraticCurveTo(-0.55, 2.55, 0, 2.56); hair.quadraticCurveTo(0.55, 2.55, 0.5, 1.95);
  for (const [hx, hy] of [[0.44, 2.12], [0.36, 2.26], [0.26, 2.2], [0.16, 2.3], [0.04, 2.22], [-0.08, 2.32], [-0.2, 2.22], [-0.3, 2.3], [-0.4, 2.16], [-0.47, 2.02]]) hair.lineTo(hx, hy);
  hair.lineTo(-0.5, 1.95); part(hair, 0x2a1a22, 0.17);
  // foreground grass strip (darkest), soft cut edge
  cut(hill(-2.3, 0.18, 1.3, 0.9, 14, -6), paper(0x0f2a2a), 1.4);
  // light: cool moon-blue key from upper left (drop shadows between layers) + warm glow from the moon + rim from behind
  S.add(new THREE.HemisphereLight(0x8090d0, 0x101020, 0.55));
  const key = new THREE.DirectionalLight(0xbfd0ff, 2.2); key.position.set(-2.5, 5, 14); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); Object.assign(key.shadow.camera, { left: -9, right: 9, top: 10, bottom: -8, near: 1, far: 40 }); key.shadow.bias = -0.0006; key.shadow.radius = 6; S.add(key);
  const glow = new THREE.PointLight(0xffd890, 26, 14, 1.6); glow.position.set(0.3, 1.9, -3.1); S.add(glow);
  const warm = new THREE.SpotLight(0xffc27a, 30, 20, 0.5, 0.7, 1.5); warm.position.set(3.5, 2.5, 7); warm.target.position.set(-0.5, 0.2, 0); S.add(warm, warm.target);
  const back = new THREE.DirectionalLight(0x9ab0ff, 1.2); back.position.set(2, 3, -8); S.add(back);
  R.render(S, cam);
  return { canvas: R.domElement, hook: ['SOMEONE CUT', "THE *MOON'S* STRING"], hookY: 0.095, grain: 0.07, vignette: 0.55 };
}
