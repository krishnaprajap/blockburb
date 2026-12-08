// CLEAN 1: White World + One Colour. A matte white city and a faceless white crowd; only one girl has colour.
// Niche: high-concept rule / mystery / soulmate stories (our current lane).
export default async function (C) {
  const { THREE, W, H } = C;
  const R = C.renderer({ exposure: 1.08, alpha: true }); R.shadowMap.type = THREE.VSMShadowMap;
  const S = new THREE.Scene(), FOG = '#eeeae4', world = new THREE.Group(); S.add(world);
  S.fog = new THREE.Fog(FOG, 9, 46);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: C.tex(C.cv(8, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#d9e2e8'); g.addColorStop(0.47, FOG); g.addColorStop(1, FOG); x.fillStyle = g; x.fillRect(0, 0, 8, 256); })) }));
  S.add(sky);
  S.environment = C.env(R, [{ size: [60, 1, 60], pos: [0, 30, 0], color: '#ffffff', i: 0.9 }, { size: [1, 30, 60], pos: [-30, 6, 0], color: '#fff2e6', i: 0.55 }, { size: [1, 30, 60], pos: [30, 6, 0], color: '#e8eef8', i: 0.35 }], 0x8d8981);
  // camera: low (0.95 m), level, lens shifted up so verticals stay straight; face at ~0.40, horizon at ~0.67
  const F = 1.45, D0 = 3.2, T = 1.92, CY = 0.95, SH = 1 + 2 * ((T - CY) / F - 0.5);
  const cam = new THREE.PerspectiveCamera(2 * Math.atan(F / (2 * D0) * SH) * 180 / Math.PI, W / (H * SH), 0.1, 500);
  cam.setViewOffset(W, H * SH, 0, 0, W, H); cam.position.set(0, CY, D0); cam.lookAt(0, CY, -10);

  const M = (c, r = 0.9, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...o });
  const add = (geo, m, p = [0, 0, 0], par = world, sh = true) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = sh; me.receiveShadow = true; par.add(me); return me; };
  const WH = M('#f5f3ef'), WH2 = M('#efece7');

  // ground: near sidewalk, road with a zebra crossing, far sidewalk
  const tiles = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#ece8e2'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#ddd8d0'; x.lineWidth = 3; x.strokeRect(0, 0, 256, 256); }), { rep: [30, 6] });
  add(new THREE.BoxGeometry(60, 0.2, 12), M('#ece8e2', 1, { map: tiles }), [0, -0.1, 3.5], world, false);
  add(new THREE.BoxGeometry(60, 0.2, 9.5), M('#e2ded7', 1), [0, -0.22, -7.25], world, false);
  add(new THREE.BoxGeometry(60, 0.2, 30), M('#ebe7e1', 1, { map: tiles }), [0, -0.1, -27], world, false);
  for (let i = -6; i <= 6; i++) add(new THREE.BoxGeometry(0.42, 0.01, 8.6), M('#f7f5f1', 1), [i * 0.85, -0.115, -7.25], world, false);

  // low white buildings with a side street right behind her head, trees, lamp, signal
  const facade = (cols, rows) => C.tex(C.cv(512, 512, (x) => { x.fillStyle = '#f3f0eb'; x.fillRect(0, 0, 512, 512); const cw = 512 / cols, rh = 512 / rows; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const wx = i * cw + cw * 0.24, wy = j * rh + rh * 0.22; x.fillStyle = '#dcd8d1'; x.fillRect(wx, wy, cw * 0.52, rh * 0.56); x.fillStyle = '#faf8f5'; x.fillRect(wx - 4, wy + rh * 0.56, cw * 0.52 + 8, 6); } }));
  [[-8.6, 7, 9], [-3.1, 3.2, 10.5], [3.3, 3.4, 9.5], [8.8, 7, 8.5]].forEach(([x, w, h]) => {
    add(new THREE.BoxGeometry(w, h, 7), [WH2, WH2, WH2, WH2, M('#f1eee9', 0.95, { map: facade(Math.max(2, Math.round(w / 1.6)), Math.round(h / 2.6)) }), WH2], [x, h / 2, -24]);
    add(new THREE.BoxGeometry(w + 0.3, 0.3, 7.3), WH, [x, h + 0.15, -24]);
  });
  [[-3, 8], [3.5, 7]].forEach(([x, h]) => add(new THREE.BoxGeometry(5, h, 6), WH2, [x, h / 2, -62]));
  const tree = (x, z, s) => { add(new THREE.CylinderGeometry(0.09 * s, 0.13 * s, 2.4 * s, 12), WH2, [x, 1.2 * s, z]); [[0, 3.1, 0, 1.15], [-0.6, 2.7, 0.2, 0.8], [0.65, 2.8, -0.1, 0.85], [0.1, 3.7, 0.1, 0.75]].forEach(([a, b, c, r]) => add(new THREE.SphereGeometry(r * s, 32, 20), WH, [x + a * s, b * s, z + c * s])); };
  tree(-2.7, -17.5, 1); tree(3.0, -18, 1.05);
  add(new THREE.CylinderGeometry(0.05, 0.07, 4.6, 12), WH, [-1.95, 2.3, -12.6]); add(C.rbox(0.9, 0.12, 0.26, 0.05), WH, [-1.6, 4.55, -12.6]);
  add(new THREE.CylinderGeometry(0.05, 0.06, 3, 12), WH, [1.85, 1.5, -12.4]); const sig = add(C.rbox(0.3, 0.82, 0.24, 0.06), WH, [1.85, 3.2, -12.4]);
  for (let k = 0; k < 3; k++) add(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 20), WH2, [0, 0.25 - k * 0.25, 0.12], sig).rotation.x = Math.PI / 2;

  // stylized body (head : height = 1 : 4.6), ~1.53 m at s = 1. Used for the faceless crowd.
  function person({ x, y = 0, z, ry = 0, s = 1, walk = 0, m, coat, bag, pack, hat, par = world }) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); par.add(g);
    for (const sd of [-1, 1]) {
      const a = walk * sd, hip = new THREE.Group(); hip.position.set(sd * 0.075, 0.7, 0); hip.rotation.x = a; g.add(hip);
      add(C.caps(0.062, 0.24, 16, 16), m.leg, [0, -0.17, 0], hip);
      const kn = new THREE.Group(); kn.position.y = -0.33; kn.rotation.x = a > 0 ? a * 0.7 : 0; hip.add(kn);
      add(C.caps(0.052, 0.24, 16, 16), m.leg, [0, -0.15, 0], kn); add(C.rbox(0.095, 0.07, 0.2, 0.033, 4), m.shoe, [0, -0.335, 0.035], kn);
      const sh = new THREE.Group(); sh.position.set(sd * 0.17, 1.08, 0); sh.rotation.set(-walk * sd * 0.9, 0, sd * 0.1); g.add(sh);
      add(C.caps(0.046, 0.16, 16, 16), m.arm, [0, -0.12, 0], sh);
      const el = new THREE.Group(); el.position.y = -0.23; el.rotation.x = -0.2; sh.add(el);
      add(C.caps(0.04, 0.15, 16, 16), m.arm, [0, -0.11, 0], el); add(new THREE.SphereGeometry(0.045, 16, 12), m.arm, [0, -0.25, 0], el);
      if (bag && sd === 1) add(C.rbox(0.06, 0.2, 0.26, 0.03, 4), m.arm, [0, -0.4, 0], el);
    }
    add(C.lathe([[0, 0.62], [0.14, 0.63], [0.158, 0.7], [0.148, 0.8], [0.15, 0.92], [0.158, 1.02], [0.15, 1.09], [0.11, 1.135], [0.05, 1.16], [0, 1.165]], 24), m.body, [0, 0, 0], g).scale.z = 0.7;
    if (coat) add(C.lathe([[0, 0.42], [0.19, 0.42], [0.178, 0.6], [0.16, 0.8], [0.162, 0.95], [0.168, 1.04], [0.158, 1.1], [0.115, 1.142], [0.05, 1.165], [0, 1.17]], 24), m.body, [0, 0, 0], g).scale.z = 0.75;
    if (pack) add(C.rbox(0.26, 0.3, 0.13, 0.05, 4), m.body, [0, 0.92, -0.15], g);
    add(new THREE.CylinderGeometry(0.04, 0.045, 0.08, 12), m.body, [0, 1.17, 0], g);
    add(new THREE.SphereGeometry(0.17, 32, 24), m.body, [0, 1.355, 0], g).scale.set(1, 0.97, 0.96);
    if (hat) { add(new THREE.CylinderGeometry(0.25, 0.25, 0.014, 32), m.body, [0, 1.45, 0], g); add(new THREE.CylinderGeometry(0.15, 0.16, 0.13, 32), m.body, [0, 1.52, 0], g); }
    return g;
  }
  const WM = { leg: WH, arm: WH, body: WH, shoe: WH2 };
  const r = C.rng(11), P = Math.PI, crowd = [
    [-0.95, -6.8, 0], [1.0, -7.0, P], [-0.4, -8.3, P], [1.4, -8.5, 0], [-1.5, -8.9, P], [0.5, -9.8, 0], [-1.9, -10.3, 0], [1.9, -10.1, P],
    [-1.05, -11.3, P], [0.95, -11.5, 0], [-0.15, -11.0, 0],
    [-2.0, -13.4, P / 2], [-1.0, -13.9, -P / 2], [0.15, -13.3, P / 2], [1.15, -14.1, -P / 2], [2.05, -13.6, P / 2], [-1.6, -15.3, -P / 2], [-0.35, -15.6, P / 2], [0.95, -15.2, P / 2], [2.2, -15.7, -P / 2],
  ];
  crowd.forEach(([x, z, ry], i) => person({ x, z, y: z < -2.5 && z > -12 ? -0.12 : 0, ry, s: 0.98 + r() * 0.16, walk: (0.24 + r() * 0.12) * (i % 2 ? 1 : -1), m: WM, coat: r() < 0.45, bag: r() < 0.3, pack: r() < 0.2, hat: r() < 0.12 }));

  // the girl: the only colour in the world (own group, rendered sharp over the softened world)
  const girl = new THREE.Group(); girl.position.set(0.0, 0, 0); girl.rotation.y = -0.22; S.add(girl);
  const gadd = (geo, m, p) => add(geo, m, p, girl);
  const skin = M('#eec0a2', 0.7), coatM = M('#cf7a5f', 0.88), coatD = M('#b9654c', 0.8), scarf = M('#dcaa55', 1);
  gadd(C.lathe([[0, 0.36], [0.25, 0.36], [0.212, 0.55], [0.172, 0.74], [0.152, 0.84], [0.16, 0.95], [0.168, 1.04], [0.158, 1.1], [0.118, 1.142], [0.05, 1.165], [0, 1.17]], 64), coatM, [0, 0, 0]).scale.z = 0.74;
  const belt = gadd(new THREE.TorusGeometry(0.154, 0.014, 12, 64), coatD, [0, 0.84, 0]); belt.rotation.x = Math.PI / 2; belt.scale.y = 0.75;
  for (const sd of [-1, 1]) gadd(C.rbox(0.11, 0.024, 0.014, 0.007, 4), coatD, [sd * 0.125, 0.6, 0.118]).rotation.y = sd * 0.62;
  // arms bent, both hands around a warm cup at the chest
  for (const sd of [-1, 1]) { girl.add(C.between([sd * 0.168, 1.09, 0], [sd * 0.21, 0.875, 0.035], 0.058, 0.052, coatM)); girl.add(C.between([sd * 0.21, 0.875, 0.035], [sd * 0.075, 0.955, 0.16], 0.052, 0.055, coatM)); gadd(new THREE.SphereGeometry(0.04, 20, 14), skin, [sd * 0.05, 0.965, 0.185]).scale.set(1, 1.1, 0.8); }
  gadd(C.lathe([[0, 0.9], [0.036, 0.9], [0.044, 1.0], [0.046, 1.012], [0, 1.012]], 40), M('#a9c7b5', 0.6), [0, 0, 0.205]);
  gadd(C.lathe([[0, 1.008], [0.049, 1.008], [0.047, 1.025], [0.02, 1.03], [0.015, 1.04], [0, 1.04]], 40), M('#d9b38c', 0.5), [0, 0, 0.205]);
  gadd(new THREE.CylinderGeometry(0.039, 0.0425, 0.045, 40, 1, true), M('#c98f6b', 0.9), [0, 0.955, 0.205]);
  gadd(new THREE.CylinderGeometry(0.036, 0.04, 0.06, 16), skin, [0, 1.165, 0]);
  gadd(new THREE.TorusGeometry(0.088, 0.05, 20, 48), scarf, [0, 1.15, 0.006]).rotation.x = Math.PI / 2 - 0.1;
  gadd(new THREE.TorusGeometry(0.07, 0.04, 20, 48), scarf, [0, 1.197, 0.004]).rotation.x = Math.PI / 2 + 0.08;
  const head = new THREE.Group(); head.position.set(0, 1.36, 0); head.rotation.set(0.06, 0.28, 0.08); girl.add(head);
  const face = C.tex(C.cv(2048, 1024, (x) => {
    x.fillStyle = '#eec0a2'; x.fillRect(0, 0, 2048, 1024); const fx = 512, ey = 566;
    let g = x.createLinearGradient(0, 420, 0, 515); g.addColorStop(0, 'rgba(140,70,52,0.42)'); g.addColorStop(1, 'rgba(140,70,52,0)'); x.fillStyle = g; x.fillRect(0, 420, 2048, 95);
    for (const s of [-1, 1]) { g = x.createLinearGradient(fx + s * 160, 0, fx + s * 232, 0); g.addColorStop(0, 'rgba(140,70,52,0)'); g.addColorStop(1, 'rgba(140,70,52,0.16)'); x.fillStyle = g; x.fillRect(Math.min(fx + s * 160, fx + s * 240), 0, 80, 1024); }
    g = x.createLinearGradient(0, 700, 0, 820); g.addColorStop(0, 'rgba(160,90,70,0)'); g.addColorStop(1, 'rgba(160,90,70,0.3)'); x.fillStyle = g; x.fillRect(0, 700, 2048, 324);
    for (const s of [-1, 1]) { g = x.createRadialGradient(fx + s * 200, 662, 4, fx + s * 200, 662, 78); g.addColorStop(0, 'rgba(236,124,108,0.4)'); g.addColorStop(1, 'rgba(236,124,108,0)'); x.fillStyle = g; x.fillRect(fx + s * 200 - 85, 575, 170, 170); }
    C.eye(x, fx - 134, ey, 92, { iris: '#5b3526', irisLo: '#c99062', ly: 0.4, lx: -0.1, flip: true, lash: '#2b1812' });
    C.eye(x, fx + 134, ey, 92, { iris: '#5b3526', irisLo: '#c99062', ly: 0.4, lx: -0.1, lash: '#2b1812' });
    x.lineCap = 'round'; x.strokeStyle = 'rgba(176,100,80,0.45)'; x.lineWidth = 7; x.beginPath(); x.moveTo(fx + 4, 626); x.quadraticCurveTo(fx + 12, 638, fx + 1, 644); x.stroke();
    x.strokeStyle = '#9a4a40'; x.lineWidth = 9; x.beginPath(); x.moveTo(fx - 30, 688); x.quadraticCurveTo(fx, 708, fx + 30, 688); x.stroke();
  }));
  const hg = new THREE.SphereGeometry(0.17, 96, 64), hp = hg.attributes.position;
  for (let i = 0; i < hp.count; i++) { const yy = hp.getY(i); if (yy < -0.03) { const k = 1 - 0.16 * Math.pow((-yy - 0.03) / 0.14, 1.5); hp.setX(i, hp.getX(i) * k); hp.setZ(i, hp.getZ(i) * (1 - (1 - k) * 0.3)); } }
  hg.computeVertexNormals(); add(hg, M('#ffffff', 0.72, { map: face }), [0, 0, 0], head).scale.set(1, 0.97, 0.96);
  // bob with blunt bangs: a shell with an alpha-cut face window and hem, flared toward the hem
  const cut = C.tex(C.cv(1024, 512, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#000';
    x.beginPath(); x.moveTo(0, 384); for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * 1024, 384 - 50 * Math.pow(0.5 - 0.5 * Math.cos((u - 0.25) * Math.PI * 2), 1.2) + 4 * Math.sin(u * Math.PI * 48)); } x.lineTo(1024, 512); x.lineTo(0, 512); x.fill();
    x.beginPath(); x.moveTo(132, 640); x.lineTo(132, 262); x.quadraticCurveTo(132, 228, 166, 228); for (let i = 0; i <= 48; i++) { const t = i / 48; x.lineTo(166 + t * 180, 228 + 5 * Math.abs(Math.sin(t * Math.PI * 6.5))); } x.quadraticCurveTo(380, 228, 380, 262); x.lineTo(380, 640); x.fill(); }), { srgb: false });
  const strands = C.tex(C.cv(1024, 512, (x) => { x.fillStyle = '#6c4232'; x.fillRect(0, 0, 1024, 512); const q = C.rng(5); for (let i = 0; i < 700; i++) { const u = q() * 1024; x.strokeStyle = q() < 0.5 ? 'rgba(40,20,12,0.16)' : 'rgba(170,110,80,0.13)'; x.lineWidth = 1 + q() * 2; x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + (q() - 0.5) * 30, 200, u + (q() - 0.5) * 20, 512); x.stroke(); } }));
  const shell = new THREE.SphereGeometry(0.184, 96, 64), sp = shell.attributes.position;
  for (let i = 0; i < sp.count; i++) { const yy = sp.getY(i); if (yy < 0.02) { const k = 1 + Math.pow((0.02 - yy) / 0.13, 1.3) * 0.13; sp.setX(i, sp.getX(i) * k); sp.setZ(i, sp.getZ(i) * k); } const a = Math.atan2(sp.getZ(i), sp.getX(i)), w = 1 + (0.018 * Math.sin(a * 5) + 0.01 * Math.sin(a * 11 + 1)) * Math.min(1, Math.max(0, (0.12 - yy) / 0.12)); sp.setX(i, sp.getX(i) * w); sp.setZ(i, sp.getZ(i) * w); }
  shell.computeVertexNormals();
  add(shell, M('#ffffff', 0.5, { map: strands, alphaMap: cut, alphaTest: 0.5 }), [0, 0.012, -0.008], head).scale.set(1, 0.98, 0.98);
  add(shell, M('#4a2a1e', 0.8, { alphaMap: cut, alphaTest: 0.5, side: THREE.BackSide }), [0, 0.012, -0.008], head).scale.set(1, 0.98, 0.98);

  // light: soft overcast key, cool rim from behind, sky fill
  const key = new THREE.DirectionalLight('#fff4e8', 2.1); key.position.set(-6, 12, 9); key.target.position.set(0, 0, -6); S.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); key.shadow.radius = 7; key.shadow.blurSamples = 16; key.shadow.bias = -0.0004;
  const rim = new THREE.DirectionalLight('#ffffff', 1.3); rim.position.set(4, 6, -12); S.add(rim);
  const grim = new THREE.DirectionalLight('#ffe0c4', 0); grim.position.set(-3, 4, -6); S.add(grim);
  S.add(new THREE.HemisphereLight('#ffffff', '#d6cfc4', 0.5));
  // pass 1: the white world, softened (lens blur); pass 2: the girl, sharp, composited on top
  girl.visible = false; R.render(S, cam); const bgc = C.grab(R.domElement, 7);
  girl.visible = true; world.visible = false; sky.visible = false; grim.intensity = 2.2; R.setClearColor(0x000000, 0); R.render(S, cam);
  const out = C.cv(bgc.width, bgc.height, (x) => { x.drawImage(bgc, 0, 0); x.drawImage(R.domElement, 0, 0); });
  return { canvas: out, hook: ['ONLY MY SOULMATE', 'HAS *COLOR*'], clean: { y: 0.1, size: 104, color: '#2b2926', accent: '#cf6c50', shadow: 'rgba(255,255,255,0.55)' }, grain: 0.03, vignette: 0.08 };
}
