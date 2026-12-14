// WHITE WORLD + ONE COLOUR: "Track Four" (owner's script, 14 Dec 2026), frame 0. A matte white station, a white train, a faceless white crowd;
// Walter is the only colour (navy coat, mustard scarf, the two red tickets). Slim toy figure with a painted face (not the sculpted Soft Matte look).
export default async function (C) {
  const { THREE, W, H } = C;
  await document.fonts.load('800 60px "Inter Display"'); await document.fonts.load('700 40px Inter');
  const R = C.renderer({ exposure: 1.08, alpha: true }); R.shadowMap.type = THREE.VSMShadowMap;
  const S = new THREE.Scene(), FOG = '#eeeae4', world = new THREE.Group(), hero = new THREE.Group(); S.add(world, hero);
  S.fog = new THREE.Fog(FOG, 8, 42);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: C.tex(C.cv(8, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#d9e2e8'); g.addColorStop(0.47, FOG); g.addColorStop(1, FOG); x.fillStyle = g; x.fillRect(0, 0, 8, 256); })) }));
  S.add(sky);
  S.environment = C.env(R, [{ size: [60, 1, 60], pos: [0, 30, 0], color: '#ffffff', i: 0.9 }, { size: [1, 30, 60], pos: [-30, 6, 0], color: '#fff2e6', i: 0.55 }, { size: [1, 30, 60], pos: [30, 6, 0], color: '#e8eef8', i: 0.35 }], 0x8d8981);
  const cam = new THREE.PerspectiveCamera(38, W / H, 0.05, 400); cam.position.set(0.05, 1.33, 2.4); cam.lookAt(0.0, 1.25, 0);
  const M = (c, r = 0.9, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...o });
  const add = (geo, m, p = [0, 0, 0], par = world, sh = true) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = sh; me.receiveShadow = true; par.add(me); return me; };
  const WH = M('#f5f3ef'), WH2 = M('#efece7'), GR = M('#e6e2dc');

  // ================================================================ the white station
  const tiles = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#ece8e2'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#ddd8d0'; x.lineWidth = 3; x.strokeRect(0, 0, 256, 256); }), { rep: [10, 60] });
  add(new THREE.BoxGeometry(12, 1, 90), M('#ece8e2', 1, { map: tiles }), [5.5, -0.5, -40], world, false);   // platform top y 0, edge x -0.5
  add(new THREE.BoxGeometry(0.25, 0.012, 90), M('#f8f6f2', 1), [-0.37, 0.006, -40], world, false);
  add(new THREE.BoxGeometry(8, 0.2, 90), M('#e2ded7', 1), [-4.5, -1.2, -40], world, false);
  for (const xr of [-3.6, -2.1]) add(new THREE.BoxGeometry(0.09, 0.12, 90), WH2, [xr, -1.04, -40], world, false);
  for (let z = 4; z > -80; z -= 1.3) add(new THREE.BoxGeometry(2.2, 0.06, 0.28), GR, [-2.85, -1.08, z], world, false);
  for (let z = -2; z > -70; z -= 6) add(new THREE.CylinderGeometry(0.1, 0.12, 4.2, 20), WH, [2.4, 2.1, z]);
  add(new THREE.BoxGeometry(6.5, 0.16, 90), WH2, [2.0, 4.25, -40]);
  add(new THREE.BoxGeometry(0.3, 4.4, 90), WH, [6.6, 2.2, -40]);
  // the white train, leaving
  { const t = new THREE.Group(); t.position.set(-2.85, -0.95, -12); world.add(t);
    add(C.rbox(2.6, 3.3, 14, 0.5, 6), WH, [0, 1.85, -7], t); add(C.rbox(0.8, 1.6, 0.08, 0.08, 4), WH2, [0, 1.6, 0.02], t);
    for (const s of [-1, 1]) add(C.rbox(0.5, 0.55, 0.06, 0.08, 4), GR, [s * 0.82, 2.3, 0.03], t); }
  // the faceless white crowd (other people's evening: they all get on)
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
  const r = C.rng(11), P = Math.PI;
  [[0.9, -4.6, P * 0.9], [1.7, -5.4, P], [0.5, -6.8, -P / 2 - 0.4], [2.2, -7.3, P], [1.2, -8.6, P / 2], [0.2, -10.2, -P / 2], [1.9, -10.8, P], [-0.1, -12.6, -P / 2], [1.4, -13.5, P], [2.4, -15.1, P]]
    .forEach(([x, z, ry], i) => person({ x, z, ry, s: 0.98 + r() * 0.16, walk: (0.22 + r() * 0.12) * (i % 2 ? 1 : -1), m: WM, coat: r() < 0.5, bag: r() < 0.3, pack: r() < 0.2, hat: r() < 0.15 }));

  // ---- the board + the clock: white, grey type (sharp, so the words read)
  const boardT = C.tex(C.cv(1024, 300, (x) => { x.fillStyle = '#f7f5f1'; x.fillRect(0, 0, 1024, 300); x.fillStyle = '#8a847c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 54px Inter'; x.fillText('JUNE 3', 512, 80);
    x.font = '800 112px "Inter Display"'; const tw = x.measureText('6:00 PM · TRACK 4').width, k = Math.min(1, 920 / tw); x.save(); x.translate(512, 198); x.scale(k, k); x.fillText('6:00 PM · TRACK 4', 0, 0); x.restore(); }));
  add(C.rbox(0.96, 0.3, 0.04, 0.02, 4), WH, [0, 1.78, -0.95], hero); add(new THREE.PlaneGeometry(0.92, 0.27), M('#ffffff', 0.9, { map: boardT }), [0, 1.78, -0.925], hero);
  for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.006, 0.006, 0.8, 8), WH, [s * 0.38, 2.32, -0.95], hero);
  const clockT = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#f8f6f2'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill(); x.strokeStyle = '#9a948c'; x.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; x.lineWidth = k % 3 ? 4 : 8; x.beginPath(); x.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); x.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114); x.stroke(); }
    x.strokeStyle = '#7d776f'; x.lineWidth = 9; x.beginPath(); x.moveTo(128, 128); x.lineTo(128, 40); x.stroke(); x.lineWidth = 13; x.beginPath(); x.moveTo(128, 128); x.lineTo(128, 190); x.stroke(); }));
  const ck = new THREE.Group(); ck.position.set(0.47, 1.55, -1.25); ck.rotation.y = -0.2; hero.add(ck);
  add(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 48), WH, [0, 0, 0], ck).rotation.x = Math.PI / 2; add(new THREE.CircleGeometry(0.095, 48), M('#ffffff', 0.8, { map: clockT }), [0, 0, 0.031], ck);
  add(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 8), WH, [0, 0.4, 0], ck);

  // ================================================================ WALTER: the only colour
  const g0 = new THREE.Group(); g0.position.set(0.02, 0, 0); g0.rotation.y = 0.05; hero.add(g0);
  const gadd = (geo, m, p) => add(geo, m, p, g0);
  const skin = M('#e9b796', 0.7), coatM = M('#3f5d88', 0.88), coatD = M('#344e74', 0.8), scarf = M('#d9a63f', 1), capM = M('#7a6c60', 0.95);
  gadd(C.lathe([[0, 0.36], [0.235, 0.36], [0.212, 0.55], [0.182, 0.74], [0.17, 0.84], [0.172, 0.95], [0.174, 1.04], [0.162, 1.1], [0.12, 1.142], [0.05, 1.165], [0, 1.17]], 64), coatM, [0, 0, 0]).scale.z = 0.76;
  for (const sd of [-1, 1]) gadd(C.rbox(0.1, 0.34, 0.014, 0.007, 4), coatD, [sd * 0.06, 0.96, 0.128]).rotation.set(0.06, sd * -0.4, sd * 0.2);
  for (const y of [0.74, 0.6, 0.46]) gadd(new THREE.SphereGeometry(0.012, 12, 8), coatD, [0.03, y, 0.133]);
  for (const sd of [-1, 1]) { g0.add(C.between([sd * 0.168, 1.09, 0], [sd * 0.215, 0.875, 0.035], 0.056, 0.05, coatM)); g0.add(C.between([sd * 0.215, 0.875, 0.035], [sd * 0.07, 0.95, 0.165], 0.05, 0.05, coatM));
    gadd(new THREE.SphereGeometry(0.038, 20, 14), skin, [sd * 0.05, 0.955, 0.19]).scale.set(1, 1.05, 0.85); }
  const tkt = C.tex(C.cv(512, 256, (x) => { x.fillStyle = '#d8423a'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#b8332c'; x.fillRect(0, 190, 512, 66); x.fillStyle = '#fbe7d8'; for (let k = 0; k < 10; k++) { x.beginPath(); x.arc(380, 16 + k * 25, 6, 0, 7); x.fill(); }
    x.font = '800 104px "Inter Display"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('6 PM', 190, 100); x.font = '700 40px Inter'; x.fillText('TRACK 4', 190, 222); }));
  for (const [dx, dy, a] of [[-0.038, 0.995, 0.2], [0.042, 1.002, -0.13]]) { const tm = gadd(new THREE.PlaneGeometry(0.15, 0.075), M('#ffffff', 0.8, { map: tkt, side: THREE.DoubleSide }), [dx, dy, 0.2]); tm.rotation.set(-0.2, 0, a); }
  gadd(new THREE.CylinderGeometry(0.036, 0.04, 0.06, 16), skin, [0, 1.165, 0]);
  gadd(new THREE.TorusGeometry(0.082, 0.034, 20, 48), scarf, [0, 1.16, 0.006]).rotation.x = Math.PI / 2 - 0.1;
  gadd(C.rbox(0.07, 0.2, 0.03, 0.015, 4), scarf, [0.05, 1.02, 0.125]).rotation.set(0.05, 0, 0.1);
  // head: painted old face (small tired eyes looking left, white brows, white moustache, wrinkles)
  const head = new THREE.Group(); head.position.set(0, 1.36, 0); head.rotation.set(0.05, -0.35, 0.03); g0.add(head);
  const face = C.tex(C.cv(2048, 1024, (x) => {
    x.fillStyle = '#e9b796'; x.fillRect(0, 0, 2048, 1024); const fx = 512, ey = 566;
    let g = x.createLinearGradient(0, 700, 0, 820); g.addColorStop(0, 'rgba(160,90,70,0)'); g.addColorStop(1, 'rgba(160,90,70,0.25)'); x.fillStyle = g; x.fillRect(0, 700, 2048, 324);
    for (const s of [-1, 1]) { g = x.createRadialGradient(fx + s * 190, 660, 4, fx + s * 190, 660, 70); g.addColorStop(0, 'rgba(226,120,104,0.28)'); g.addColorStop(1, 'rgba(226,120,104,0)'); x.fillStyle = g; x.fillRect(fx + s * 190 - 80, 580, 160, 160); }
    for (const s of [-1, 1]) C.eye(x, fx + s * 120, ey, 66, { iris: '#4a3326', irisLo: '#8a6a52', ly: 0.45, lx: -0.55 * s, flip: s < 0, lash: '#3a2a22', open: 0.7 });
    x.fillStyle = '#e9b796'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(fx + s * 120, ey - 34, 50, 26, 0, 0, 7); x.fill(); }   // heavy lids
    x.strokeStyle = '#5a3e30'; x.lineCap = 'round'; x.lineWidth = 8; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(fx + s * 82, ey - 14); x.quadraticCurveTo(fx + s * 120, ey - 26, fx + s * 160, ey - 12); x.stroke(); }
    x.strokeStyle = '#f7f3ec'; x.lineWidth = 22; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(fx + s * 70, ey - 66); x.quadraticCurveTo(fx + s * 116, ey - 84, fx + s * 172, ey - 60); x.stroke(); }   // white brows, sad tilt
    x.strokeStyle = 'rgba(150,90,70,0.45)'; x.lineWidth = 5; for (const y of [418, 446]) { x.beginPath(); x.moveTo(fx - 110, y); x.quadraticCurveTo(fx, y - 10, fx + 110, y); x.stroke(); }
    for (const s of [-1, 1]) for (const a of [-14, 0, 14]) { x.beginPath(); x.moveTo(fx + s * 180, ey + a * 0.6); x.lineTo(fx + s * 206, ey + a * 1.4); x.stroke(); }   // crow's feet
    x.strokeStyle = 'rgba(176,100,80,0.55)'; x.lineWidth = 8; x.beginPath(); x.moveTo(fx + 6, 600); x.quadraticCurveTo(fx + 20, 650, fx - 2, 662); x.stroke();
    for (const s of [-1, 1]) { x.lineWidth = 5; x.beginPath(); x.moveTo(fx + s * 54, 672); x.quadraticCurveTo(fx + s * 74, 712, fx + s * 68, 740); x.stroke(); }
    x.fillStyle = '#f7f3ec'; x.beginPath(); x.moveTo(fx - 86, 712); x.quadraticCurveTo(fx - 50, 664, fx, 676); x.quadraticCurveTo(fx + 50, 664, fx + 86, 712); x.quadraticCurveTo(fx + 40, 702, fx, 708); x.quadraticCurveTo(fx - 40, 702, fx - 86, 712); x.fill();
    x.strokeStyle = 'rgba(150,140,130,0.6)'; x.lineWidth = 3; x.stroke();
    x.strokeStyle = '#9a4a40'; x.lineWidth = 7; x.beginPath(); x.moveTo(fx - 22, 736); x.quadraticCurveTo(fx, 742, fx + 22, 736); x.stroke();
  }));
  const hg = new THREE.SphereGeometry(0.17, 96, 64), hp = hg.attributes.position;
  for (let i = 0; i < hp.count; i++) { const yy = hp.getY(i); if (yy < -0.03) { const k = 1 - 0.12 * Math.pow((-yy - 0.03) / 0.14, 1.5); hp.setX(i, hp.getX(i) * k); hp.setZ(i, hp.getZ(i) * (1 - (1 - k) * 0.3)); } }
  hg.computeVertexNormals(); add(hg, M('#ffffff', 0.72, { map: face }), [0, 0, 0], head).scale.set(1.02, 0.98, 0.96);
  for (const sd of [-1, 1]) { add(new THREE.SphereGeometry(0.03, 20, 14), skin, [sd * 0.168, -0.01, -0.01], head).scale.set(0.5, 1, 0.8); add(new THREE.SphereGeometry(0.06, 24, 16), M('#f4f1ec', 0.9), [sd * 0.15, -0.0, -0.06], head).scale.set(0.55, 0.85, 1.1); }
  const capG = new THREE.SphereGeometry(0.188, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5); add(capG, capM, [0, 0.01, 0.0], head).scale.set(1.04, 0.92, 1.12);
  const brim = add(new THREE.CylinderGeometry(0.13, 0.13, 0.012, 32, 1, false, -Math.PI / 2, Math.PI), capM, [0, 0.03, 0.115], head); brim.rotation.set(-0.22, 0, 0); brim.scale.set(1.05, 1, 0.9);

  // light: soft overcast key, cool rim from behind, sky fill
  const key = new THREE.DirectionalLight('#fff4e8', 2.1); key.position.set(-6, 12, 9); key.target.position.set(0, 0, -6); S.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); key.shadow.radius = 7; key.shadow.blurSamples = 16; key.shadow.bias = -0.0004;
  const rim = new THREE.DirectionalLight('#ffffff', 1.3); rim.position.set(4, 6, -12); S.add(rim);
  S.add(new THREE.HemisphereLight('#ffffff', '#d6cfc4', 0.5));
  // pass 1: the white world, softened; pass 2: Walter + board + clock, sharp
  hero.visible = false; R.render(S, cam); const bgc = C.grab(R.domElement, 8);
  hero.visible = true; world.visible = false; sky.visible = false; R.setClearColor(0x000000, 0); R.render(S, cam);
  const out = C.cv(bgc.width, bgc.height, (x) => { x.drawImage(bgc, 0, 0); x.drawImage(R.domElement, 0, 0); });
  return { canvas: out, hook: null, grain: 0.03, vignette: 0.08 };
}
