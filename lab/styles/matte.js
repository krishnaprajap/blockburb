// CLEAN 2: Soft Matte 3D. Pastel toy-like forms, studio-soft light, muted colours.
// Niche: family / relationship storytime, wholesome-emotional ("my grandma...", "my dad...", couples).
export default async function (C) {
  const { THREE, W, H } = C;
  const R = C.renderer({ exposure: 1.0, alpha: true }); R.shadowMap.type = THREE.VSMShadowMap;
  const S = new THREE.Scene(), room = new THREE.Group(), mid = new THREE.Group(), front = new THREE.Group(); S.add(room, mid, front);
  S.environment = C.env(R, [{ size: [0.6, 0.3, 0.6], pos: [0, 1.7, 0], color: '#ffd9a0', i: 5 }, { size: [1.2, 1.4, 0.1], pos: [0, 1.4, -1.3], color: '#7c95c4', i: 1.2 }, { size: [8, 0.1, 8], pos: [0, 2.6, 0], color: '#6b5a4c', i: 0.8 }, { size: [8, 3, 0.1], pos: [0, 1.4, 3], color: '#5a4c42', i: 0.6 }], 0x2a2420);
  // camera: level at 1.3 m, long lens, lens shifted down so her face sits at ~0.40
  const cam = C.camera(39, [0.7, 1.76, 2.9], [0.21, 0.96, -0.15]);

  const M = (c, r = 0.85, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...o });
  const add = (geo, m, p = [0, 0, 0], par = mid, sh = true) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = sh; me.receiveShadow = true; par.add(me); return me; };
  const radd = (geo, m, p) => add(geo, m, p, room);

  // room: two-tone wall, window with a night sky, photo, clock, wood floor, round rug
  radd(new THREE.BoxGeometry(8, 3, 0.1), M('#8494a4', 0.95), [0, 1.5, -1.4]);
  radd(new THREE.BoxGeometry(8, 0.9, 0.12), M('#e7dccb', 0.9), [0, 0.45, -1.35]);
  radd(C.rbox(8, 0.05, 0.06, 0.02, 3), M('#f1e9dc', 0.8), [0, 0.92, -1.3]);
  radd(new THREE.BoxGeometry(8, 0.1, 6), M('#b8946f', 0.75, { map: C.tex(C.cv(512, 512, (x) => { x.fillStyle = '#b8946f'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? 'rgba(90,60,40,0.06)' : 'rgba(255,240,220,0.05)'; x.fillRect(i * 64, 0, 64, 512); x.fillStyle = 'rgba(70,45,30,0.25)'; x.fillRect(i * 64, 0, 2, 512); } }), { rep: [8, 6] }) }), [0, -0.05, 1.9]);
  radd(new THREE.CylinderGeometry(1.25, 1.25, 0.012, 64), M('#bba39b', 1, { map: C.tex(C.cv(512, 512, (x) => { x.fillStyle = '#bba39b'; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#e6d6cb'; x.lineWidth = 10; [235, 200].forEach((rr) => { x.beginPath(); x.arc(256, 256, rr, 0, 7); x.stroke(); }); })) }), [0, 0.006, 0]);
  const sky = C.tex(C.cv(512, 640, (x) => { const g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#2f3b55'); g.addColorStop(1, '#5d6c88'); x.fillStyle = g; x.fillRect(0, 0, 512, 640); const q = C.rng(4); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,240,${0.3 + q() * 0.5})`; x.beginPath(); x.arc(q() * 512, q() * 420, 1 + q() * 1.6, 0, 7); x.fill(); } const m = x.createRadialGradient(360, 150, 10, 360, 150, 120); m.addColorStop(0, 'rgba(255,250,225,0.5)'); m.addColorStop(1, 'rgba(255,250,225,0)'); x.fillStyle = m; x.fillRect(200, 0, 312, 320); x.fillStyle = '#fbf4dc'; x.beginPath(); x.arc(360, 150, 44, 0, 7); x.fill(); }));
  radd(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshBasicMaterial({ map: sky }), [0.05, 1.42, -1.34]);
  const frameM = M('#efe6d6', 0.7);
  [[0.05, 1.93, 0.92, 0.07], [0.05, 0.91, 0.92, 0.07], [0.05, 1.42, 0.05, 1.0]].forEach(([x, y, w, h]) => radd(C.rbox(w, h, 0.06, 0.02, 3), frameM, [x, y, -1.32]));
  [-0.4, 0.44].forEach((x) => radd(C.rbox(0.06, 1.0, 0.06, 0.02, 3), frameM, [x + 0.05, 1.42, -1.32]));
  radd(C.rbox(1.02, 0.05, 0.16, 0.02, 3), frameM, [0.05, 0.89, -1.27]);
  const curtain = M('#efe2cf', 1); [-0.55, 0.65].forEach((x) => { for (let k = 0; k < 4; k++) radd(new THREE.CylinderGeometry(0.045, 0.06, 1.35, 20), curtain, [x - 0.08 + k * 0.055, 1.38, -1.28 + (k % 2) * 0.02]); });
  radd(C.lathe([[0, 0.92], [0.06, 0.92], [0.075, 1.04], [0, 1.04]], 24), M('#c98f75', 0.8), [0.33, 0, -1.25]);
  [[0.33, 1.12, -1.25, 0.07], [0.3, 1.08, -1.21, 0.05], [0.37, 1.09, -1.23, 0.05]].forEach(([x, y, z, r]) => radd(new THREE.SphereGeometry(r, 20, 14), M('#8ea98a', 0.9), [x, y, z]));
  const photo = C.tex(C.cv(256, 320, (x) => { x.fillStyle = '#e9dcc3'; x.fillRect(0, 0, 256, 320); x.fillStyle = '#c9b69a'; x.fillRect(0, 200, 256, 120); x.fillStyle = '#8a7462'; [[90, 150, 34], [170, 140, 38]].forEach(([cx, cy, r]) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx, cy + 105, r * 1.3, 70, 0, 0, 7); x.fill(); }); }));
  radd(C.rbox(0.3, 0.36, 0.04, 0.015, 3), M('#a9805e', 0.6), [-0.75, 1.62, -1.33]);
  radd(new THREE.PlaneGeometry(0.24, 0.3), M('#ffffff', 0.9, { map: photo }), [-0.75, 1.62, -1.305]);
  const clock = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#f6f0e4'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = '#7a6a5c'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.beginPath(); x.arc(128 + Math.sin(a) * 104, 128 - Math.cos(a) * 104, 6, 0, 7); x.fill(); } x.strokeStyle = '#4d4038'; x.lineCap = 'round'; x.lineWidth = 9; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.sin(7.2 / 12 * 6.283) * 58, 128 - Math.cos(7.2 / 12 * 6.283) * 58); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.sin(0.2 * 6.283) * 88, 128 - Math.cos(0.2 * 6.283) * 88); x.stroke(); }));
  radd(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 48), M('#d9c3a5', 0.6), [0.85, 1.7, -1.33]).rotation.x = Math.PI / 2;
  radd(new THREE.CircleGeometry(0.128, 48), M('#ffffff', 0.8, { map: clock }), [0.85, 1.7, -1.305]);

  // table, chairs
  const wood = M('#c49a72', 0.6), woodD = M('#a77d58', 0.65);
  add(C.rbox(0.86, 0.045, 0.66, 0.02, 4), wood, [0, 0.7425, 0]);
  [[-0.37, -0.27], [0.37, -0.27], [-0.37, 0.27], [0.37, 0.27]].forEach(([x, z]) => add(new THREE.CylinderGeometry(0.026, 0.018, 0.72, 16), woodD, [x, 0.36, z]));
  function chair(x, z, ry, par) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; par.add(g); const ca = (geo, m, p) => add(geo, m, p, g);
    ca(C.rbox(0.42, 0.045, 0.42, 0.018, 4), woodD, [0, 0.44, 0]); ca(C.rbox(0.38, 0.05, 0.36, 0.024, 4), M('#d8b46a', 0.95), [0, 0.485, 0.01]);
    [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([a, b]) => ca(new THREE.CylinderGeometry(0.02, 0.016, 0.44, 12), woodD, [a, 0.22, b]));
    [-0.18, 0.18].forEach((a) => ca(new THREE.CylinderGeometry(0.019, 0.019, 0.52, 12), woodD, [a, 0.7, -0.19]));
    ca(C.rbox(0.42, 0.13, 0.03, 0.014, 4), woodD, [0, 0.89, -0.19]); ca(C.rbox(0.36, 0.035, 0.02, 0.01, 3), woodD, [0, 0.73, -0.19]);
    return g;
  }
  chair(0, -0.62, 0, mid); chair(0.56, 0.04, -Math.PI / 2 + 0.3, mid);
  // his flat cap on the empty chair's back post
  const capM = M('#8c7d6c', 1, { map: C.tex(C.cv(128, 128, (x) => { x.fillStyle = '#8c7d6c'; x.fillRect(0, 0, 128, 128); const q = C.rng(8); for (let i = 0; i < 900; i++) { x.fillStyle = q() < 0.5 ? 'rgba(60,50,40,0.25)' : 'rgba(200,185,165,0.2)'; x.fillRect(q() * 128, q() * 128, 2, 2); } }), { rep: [2, 2] }) });
  // his walking cane leaning on the empty chair
  const caneM = M('#5b4232', 0.45); mid.add(C.between([0.84, 0.012, 0.3], [0.78, 0.84, 0.2], 0.011, 0.011, caneM));
  const crook = add(new THREE.TorusGeometry(0.042, 0.011, 12, 32, Math.PI), caneM, [0.738, 0.84, 0.2]); crook.rotation.y = -0.1;

  // dinner for two: placemats, plates, soup bowls, spoons, teapot, cups, his folded glasses
  const plateM = M('#f4efe6', 0.55, { envMapIntensity: 0.6 }), rimM = M('#7d98b4', 0.4), soup = M('#e2a462', 0.5);
  function setting(x, z, ry) {
    const g = new THREE.Group(); g.position.set(x, 0.765, z); g.rotation.y = ry; mid.add(g); const sa = (geo, m, p) => add(geo, m, p, g);
    sa(new THREE.CylinderGeometry(0.16, 0.16, 0.004, 48), M('#e8dcc6', 1), [0, 0.002, 0]);
    sa(C.lathe([[0, 0.004], [0.08, 0.004], [0.11, 0.012], [0.125, 0.022], [0.12, 0.024], [0.1, 0.016], [0, 0.014]], 48), plateM, [0, 0, 0]);
    sa(new THREE.TorusGeometry(0.121, 0.0035, 8, 64), rimM, [0, 0.023, 0]).rotation.x = Math.PI / 2;
    sa(C.lathe([[0, 0.016], [0.035, 0.016], [0.06, 0.03], [0.074, 0.062], [0.07, 0.064], [0.055, 0.035], [0, 0.03]], 48), plateM, [0, 0, 0]);
    sa(new THREE.CylinderGeometry(0.066, 0.066, 0.004, 40), soup, [0, 0.055, 0]).receiveShadow = false;
    sa(C.rbox(0.13, 0.006, 0.018, 0.003, 3), M('#c9c4bc', 0.3, { metalness: 0.7 }), [0.17, 0.008, 0.02]);
    return g;
  }
  const mine = setting(-0.02, -0.155, 0), his = setting(0.215, 0.05, -Math.PI / 2);
  [[-0.2, -0.26], [0.3, 0.24]].forEach(([x, z]) => { add(C.lathe([[0, 0.765], [0.025, 0.765], [0.036, 0.81], [0.034, 0.812], [0, 0.79]], 32), plateM, [x, 0, z]); add(new THREE.TorusGeometry(0.016, 0.004, 8, 24), plateM, [x + 0.04, 0.79, z]); });
  [-1, 1].forEach((s) => add(new THREE.TorusGeometry(0.022, 0.0025, 8, 32), M('#b99566', 0.3, { metalness: 0.8 }), [0.1 + s * 0.026, 0.768, 0.25]).rotation.x = Math.PI / 2);
  add(new THREE.CylinderGeometry(0.0022, 0.0022, 0.014, 6), M('#b99566', 0.3, { metalness: 0.8 }), [0.1, 0.768, 0.25]).rotation.z = Math.PI / 2;
  add(C.lathe([[0, 0.765], [0.03, 0.765], [0.035, 0.8], [0.018, 0.86], [0.02, 0.88], [0, 0.88]], 32), M('#c7d3cc', 0.3), [-0.3, 0, -0.22]);
  mid.add(C.between([-0.3, 0.87, -0.22], [-0.29, 1.0, -0.22], 0.003, 0.003, M('#7f9a72', 0.8)));
  add(new THREE.SphereGeometry(0.026, 16, 12), M('#e2a9a2', 0.8), [-0.29, 1.02, -0.22]).scale.set(1, 1.3, 1);

  // grandma: seated, hands folded by her plate, smiling at the empty chair
  const gma = new THREE.Group(); gma.position.set(0, 0, -0.6); gma.rotation.y = 0; mid.add(gma); const ga = (geo, m, p) => add(geo, m, p, gma);
  const skin = M('#f0c8ad', 0.7), card = M('#9fb09a', 0.95), skirt = M('#7b879b', 0.95), cream = M('#f2eadc', 0.9);
  ga(C.rbox(0.34, 0.15, 0.4, 0.07, 6), skirt, [0, 0.565, 0.06]);
  ga(C.rbox(0.33, 0.3, 0.1, 0.05, 6), skirt, [0, 0.37, 0.28]);
  [-0.07, 0.07].forEach((x) => { ga(new THREE.CylinderGeometry(0.038, 0.034, 0.2, 16), M('#e6c2ab', 0.8), [x, 0.15, 0.29]); ga(C.rbox(0.085, 0.06, 0.16, 0.028, 4), M('#5e4a3e', 0.6), [x, 0.03, 0.33]); });
  ga(C.lathe([[0, 0.52], [0.18, 0.52], [0.178, 0.62], [0.168, 0.74], [0.172, 0.86], [0.162, 0.94], [0.12, 0.99], [0.05, 1.015], [0, 1.02]], 48), card, [0, 0, -0.02]).scale.z = 0.8;
  [0.9, 0.82, 0.74].forEach((y) => ga(new THREE.SphereGeometry(0.011, 12, 8), cream, [0, y, -0.02 + (y > 0.85 ? 0.128 : 0.134)]));
  ga(new THREE.TorusGeometry(0.06, 0.02, 12, 32), cream, [0, 1.0, -0.015]).rotation.x = Math.PI / 2 - 0.15;
  for (const sd of [-1, 1]) { gma.add(C.between([sd * 0.15, 0.94, -0.02], [sd * 0.19, 0.775, 0.1], 0.052, 0.046, card)); gma.add(C.between([sd * 0.19, 0.775, 0.1], [sd * 0.05, 0.79, 0.255], 0.046, 0.042, card)); ga(new THREE.SphereGeometry(0.04, 20, 14), skin, [sd * 0.03, 0.795, 0.275]).scale.set(1.15, 0.85, 1); }
  ga(new THREE.CylinderGeometry(0.036, 0.04, 0.06, 16), skin, [0, 1.03, -0.01]);
  const head = new THREE.Group(); head.position.set(0, 1.2, 0.0); head.rotation.set(0.1, 0.55, 0.06); gma.add(head);
  const face = C.tex(C.cv(2048, 1024, (x) => {
    x.fillStyle = '#f0c8ad'; x.fillRect(0, 0, 2048, 1024); const fx = 512, ey = 552;
    for (const s of [-1, 1]) { const g = x.createRadialGradient(fx + s * 168, 640, 4, fx + s * 168, 640, 72); g.addColorStop(0, 'rgba(232,120,110,0.42)'); g.addColorStop(1, 'rgba(232,120,110,0)'); x.fillStyle = g; x.fillRect(fx + s * 168 - 80, 560, 160, 160); }
    x.lineCap = 'round';
    for (const s of [-1, 1]) {
      const ex = fx + s * 108;
      x.fillStyle = '#3a2620'; x.beginPath(); x.ellipse(ex, ey, 17, 22, 0, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.arc(ex - 6, ey - 8, 6, 0, 7); x.fill(); x.beginPath(); x.arc(ex + 6, ey + 7, 2.5, 0, 7); x.fill();
      x.strokeStyle = 'rgba(150,90,70,0.6)'; x.lineWidth = 4; for (const k of [-1, 0, 1]) { x.beginPath(); x.moveTo(ex + s * 30, ey + k * 9); x.lineTo(ex + s * 44, ey + k * 13); x.stroke(); }
      x.strokeStyle = '#b8aea6'; x.lineWidth = 9; x.beginPath(); x.moveTo(ex - s * 32, ey - 44); x.quadraticCurveTo(ex - s * 2, ey - 62, ex + s * 30, ey - 52); x.stroke();
    }
    x.strokeStyle = 'rgba(170,100,80,0.35)'; x.lineWidth = 5; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(fx + s * 52, 612); x.quadraticCurveTo(fx + s * 66, 646, fx + s * 50, 672); x.stroke(); }
    x.strokeStyle = '#8e4a40'; x.lineWidth = 9; x.beginPath(); x.moveTo(fx - 36, 660); x.quadraticCurveTo(fx, 686, fx + 36, 660); x.stroke();
  }));
  add(new THREE.SphereGeometry(0.165, 96, 64), M('#ffffff', 0.7, { map: face }), [0, 0, 0], head).scale.set(1, 0.96, 0.95);
  add(new THREE.SphereGeometry(0.024, 20, 14), skin, [0, -0.028, 0.158], head);
  [-1, 1].forEach((s) => add(new THREE.SphereGeometry(0.03, 16, 12), skin, [s * 0.162, -0.012, -0.005], head).scale.set(0.45, 1, 0.8));
  const gold = M('#c9a36b', 0.3, { metalness: 0.7 });
  [-1, 1].forEach((s) => { const ring = add(new THREE.TorusGeometry(0.04, 0.0045, 10, 40), gold, [s * 0.053, -0.008, 0.162], head); ring.rotation.y = s * 0.3; });
  add(new THREE.CylinderGeometry(0.003, 0.003, 0.03, 6), gold, [0, 0.002, 0.172], head).rotation.z = Math.PI / 2;
  const strands = C.tex(C.cv(1024, 512, (x) => { x.fillStyle = '#e6e2dc'; x.fillRect(0, 0, 1024, 512); const q = C.rng(9); for (let i = 0; i < 800; i++) { const u = q() * 1024; x.strokeStyle = q() < 0.55 ? 'rgba(120,115,110,0.16)' : 'rgba(255,255,255,0.3)'; x.lineWidth = 1 + q() * 2; x.beginPath(); x.moveTo(u, 512); x.quadraticCurveTo(u + (q() - 0.5) * 40, 250, u + (q() - 0.5) * 30, 0); x.stroke(); } }));
  const cut = C.tex(C.cv(1024, 512, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#000';
    x.beginPath(); x.moveTo(0, 330); for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * 1024, 300 + 34 * (0.5 - 0.5 * Math.cos((u - 0.25) * Math.PI * 2))); } x.lineTo(1024, 512); x.lineTo(0, 512); x.fill();
    x.beginPath(); x.moveTo(256 - 150, 512); x.lineTo(256 - 150, 250); x.bezierCurveTo(256 - 130, 196, 256 - 60, 178, 256, 184); x.bezierCurveTo(256 + 60, 178, 256 + 130, 196, 256 + 150, 250); x.lineTo(256 + 150, 512); x.fill(); }), { srgb: false });
  const hairM = M('#ffffff', 0.6, { map: strands, alphaMap: cut, alphaTest: 0.5 });
  add(new THREE.SphereGeometry(0.176, 96, 64), hairM, [0, 0.012, -0.01], head).scale.set(1.0, 0.97, 0.97);
  add(new THREE.SphereGeometry(0.176, 96, 64), M('#b9b2aa', 0.8, { alphaMap: cut, alphaTest: 0.5, side: THREE.BackSide }), [0, 0.012, -0.01], head).scale.set(1.0, 0.97, 0.97);
  add(new THREE.SphereGeometry(0.085, 40, 28), M('#ffffff', 0.6, { map: strands }), [0, 0.15, -0.08], head);
  add(new THREE.TorusGeometry(0.045, 0.012, 10, 32), M('#c98f8a', 0.7), [0, 0.115, -0.05], head).rotation.x = 1.0;

  // pendant lamp over the table (the motivated key), moonlight rim from the window
  const key = new THREE.SpotLight('#ffd29a', 12, 7, 0.8, 0.8, 2); key.position.set(0, 1.99, -0.05); key.target.position.set(0, 0, 0.0); S.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 9; key.shadow.blurSamples = 20; key.shadow.bias = -0.0003; key.shadow.camera.near = 0.1;
  const glow = new THREE.PointLight('#ffcf94', 2.2, 8, 2); glow.position.set(0, 2.1, 0.05);
  const bounce = new THREE.PointLight('#ffc994', 0.9, 2.2, 2); bounce.position.set(0.05, 0.92, -0.12); S.add(bounce); S.add(glow);
  const fill = new THREE.DirectionalLight('#ffe6cc', 0.55); fill.position.set(0.6, 1.8, 3); S.add(fill);
  const moon = new THREE.DirectionalLight('#9db6ea', 1.1); moon.position.set(0.3, 2.0, -3); S.add(moon);
  S.add(new THREE.HemisphereLight('#596c94', '#3b2f28', 0.55));

  // pass 1: the room (softened); pass 2: table, chairs, grandma (sharp). Mid objects still cast shadows in pass 1.
  const show = (g, v) => g.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.colorWrite = v; o.material.depthWrite = v; } });
  show(mid, false); R.render(S, cam); const bgc = C.grab(R.domElement, 6);
  show(mid, true); show(room, false); R.setClearColor(0x000000, 0); R.render(S, cam);
  const out = C.cv(bgc.width, bgc.height, (x) => { x.drawImage(bgc, 0, 0); x.drawImage(R.domElement, 0, 0); });
  // steam over both bowls + a soft warm bloom around the lamp
  const P = (v) => { const p = new THREE.Vector3(...v).project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
  const bowls = [mine, his].map((g) => P([g.position.x, 0.85, g.position.z])), lamp = P([0, 2.02, -0.05]);
  return { canvas: out, hook: ['MY GRANDMA SETS', '*2 PLATES* EVERY NIGHT'], clean: { y: 0.085, size: 92, color: '#fffaf2', accent: '#f2c47c', shadow: 'rgba(10,12,25,0.55)' }, grain: 0.035, vignette: 0.3,
    post2d: (x) => {
      x.save(); x.globalCompositeOperation = 'screen'; const g = x.createRadialGradient(lamp[0], lamp[1], 4, lamp[0], lamp[1], 260); g.addColorStop(0, 'rgba(255,214,150,0.55)'); g.addColorStop(1, 'rgba(255,214,150,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore();
      x.save(); x.lineCap = 'round'; x.filter = 'blur(3px)';
      bowls.forEach(([bx, by], i) => { for (let k = 0; k < 3; k++) { const ox = bx + (k - 1) * 14; x.strokeStyle = `rgba(255,248,236,${0.42 - k * 0.08})`; x.lineWidth = 8; x.beginPath(); x.moveTo(ox, by - 6); x.bezierCurveTo(ox - 16, by - 40, ox + 18, by - 66, ox + (i ? -4 : 4), by - 104 - k * 10); x.stroke(); } });
      x.restore();
    } };
}
