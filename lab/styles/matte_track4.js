// SOFT MATTE 3D: "Track Four" (owner's script, 14 Dec 2026), frame 0. Soft family-film 3D: chunky rounded shapes, matte clay-like materials,
// warm golden-hour light (6 PM in June), a colourful station softly out of focus. Walter = a rounded grandpa sculpted in 3D
// (big nose, bushy brows, moustache, round glasses: real shapes, not a painted face). The two red tickets + the board + the clock carry the words.
export default async function (C) {
  const { THREE, W, H } = C;
  await document.fonts.load('800 60px "Inter Display"'); await document.fonts.load('700 40px Inter');
  const R = C.renderer({ exposure: 1.05, alpha: true }); R.shadowMap.type = THREE.PCFSoftShadowMap;
  const S = new THREE.Scene(), world = new THREE.Group(), hero = new THREE.Group(); S.add(world, hero);
  S.fog = new THREE.Fog('#f3c9a0', 18, 70);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: C.tex(C.cv(8, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#8fb3d6'); g.addColorStop(0.4, '#f2c7a2'); g.addColorStop(0.5, '#f8b98a'); g.addColorStop(1, '#e9a27c'); x.fillStyle = g; x.fillRect(0, 0, 8, 256); })) }));
  S.add(sky);
  S.environment = C.env(R, [{ size: [60, 1, 60], pos: [0, 30, 0], color: '#cfe0f2', i: 0.7 }, { size: [1, 20, 60], pos: [30, 4, 0], color: '#ffc58a', i: 1.2 }, { size: [1, 20, 60], pos: [-30, 4, 0], color: '#f0d6c0', i: 0.4 }], 0x6d5a4a);
  const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 400); cam.position.set(0.12, 1.52, 2.95); cam.lookAt(0.02, 1.5, 0);
  const M = (c, r = 0.95, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...o });
  const add = (geo, m, p = [0, 0, 0], par = world, sh = true) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = sh; me.receiveShadow = true; par.add(me); return me; };

  // ================================================================ the station (rendered soft, out of focus)
  const stone = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#cdb597'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#b99f80'; x.lineWidth = 4; x.strokeRect(0, 0, 256, 256); }), { rep: [6, 40] });
  add(new THREE.BoxGeometry(12, 1.2, 80), M('#cdb597', 1, { map: stone }), [5.4, -0.6, -35]);   // platform (top y 0), its edge at x -0.6
  add(new THREE.BoxGeometry(0.3, 0.02, 80), M('#f1c94f', 0.8), [-0.42, 0.01, -35]);   // the yellow line
  add(new THREE.BoxGeometry(8, 0.2, 80), M('#8d7466', 1), [-4.6, -1.3, -35]);   // track bed
  for (const xr of [-3.85, -2.35]) add(new THREE.BoxGeometry(0.1, 0.14, 80), M('#6f5f5a', 0.5, { metalness: 0.4 }), [xr, -1.13, -35]);
  for (let z = 4; z > -75; z -= 1.4) add(new THREE.BoxGeometry(2.4, 0.08, 0.3), M('#7a5c48'), [-3.1, -1.18, z], world, false);
  // green iron canopy: columns + a warm wooden underside
  for (let z = -3; z > -70; z -= 7) { add(new THREE.CylinderGeometry(0.12, 0.14, 4.4, 20), M('#3f6f5e', 0.6), [2.6, 2.2, z]); add(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 20), M('#3f6f5e', 0.6), [2.6, 0.1, z]); }
  add(new THREE.BoxGeometry(7, 0.18, 80), M('#a9714f', 0.9), [2.0, 4.45, -35]);
  add(new THREE.BoxGeometry(0.2, 0.5, 80), M('#3f6f5e', 0.6), [-1.4, 4.25, -35]);
  // brick back wall with warm windows
  const brick = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#b8664c'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#d9b59a'; for (let r = 0; r < 8; r++) { x.fillRect(0, r * 32, 256, 4); for (let c = 0; c < 4; c++) x.fillRect(((r % 2) * 32 + c * 64) % 256, r * 32, 4, 32); } }), { rep: [20, 2] });
  add(new THREE.BoxGeometry(0.3, 4.6, 80), M('#b8664c', 1, { map: brick }), [7.0, 2.3, -35]);
  for (let z = -6; z > -70; z -= 7) add(new THREE.BoxGeometry(0.1, 1.4, 1.6), M('#ffd79c', 0.6, { emissive: '#ffb86a', emissiveIntensity: 0.5 }), [6.82, 1.9, z]);
  // the 6 PM train, leaving (rear of the last carriage), deep green + a cream band, warm windows
  { const t = new THREE.Group(); t.position.set(-3.1, -1.05, -17); world.add(t);
    add(C.rbox(2.7, 3.4, 14, 0.5, 6), M('#3c6656', 0.7), [0, 1.9, -7], t); add(C.rbox(2.74, 0.36, 14.04, 0.12, 4), M('#f0dfc0', 0.8), [0, 1.55, -7], t);
    add(C.rbox(0.8, 1.7, 0.1, 0.08, 4), M('#2f5144', 0.7), [0, 1.65, 0.02], t);
    for (const s of [-1, 1]) { add(C.rbox(0.55, 0.6, 0.06, 0.08, 4), M('#ffd79c', 0.5, { emissive: '#ffb86a', emissiveIntensity: 0.9 }), [s * 0.85, 2.35, 0.03], t); add(new THREE.SphereGeometry(0.11, 20, 14), M('#ff7a4a', 0.4, { emissive: '#ff6a3a', emissiveIntensity: 1.2 }), [s * 0.95, 0.75, 0.04], t); }
    add(C.rbox(0.42, 0.5, 0.06, 0.08, 4), M('#ffd79c', 0.5, { emissive: '#ffb86a', emissiveIntensity: 0.9 }), [0, 2.1, 0.06], t); }
  // far city in the haze
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(4 + (i % 3) * 2, 6 + (i * 37) % 9, 4), M(i % 2 ? '#d49a86' : '#c98d7e', 1), [-14 + i * 4, 3, -78 - (i % 2) * 6], world, false);

  // ================================================================ WALTER (sharp)
  const skin = M('#e8b493', 0.75), skinD = M('#d99f80', 0.8), coatM = M('#b48659', 0.97), coatD = M('#9a6f47', 0.97), white = M('#f5f0e8', 0.9), capM = M('#6d635c', 1), dark = M('#2c2624', 0.4);
  const fabric = C.tex(C.noise(256, 256, { seed: 3, lo: 200, hi: 255, blur: 0.5 }), { srgb: false, rep: [4, 4] }); coatM.bumpMap = fabric; coatM.bumpScale = 0.6; capM.bumpMap = fabric; capM.bumpScale = 0.8;
  const W0 = new THREE.Group(); W0.position.set(0.04, 0, 0); W0.rotation.y = -0.12; hero.add(W0);
  const wadd = (geo, m, p, par = W0) => add(geo, m, p, par);
  // a round, heavy coat (pear) with a teal knit scarf
  wadd(C.lathe([[0, 0.45], [0.27, 0.45], [0.29, 0.7], [0.3, 0.95], [0.285, 1.1], [0.24, 1.24], [0.15, 1.32], [0, 1.34]], 64), coatM, [0, 0, 0]).scale.z = 0.78;
  for (const sd of [-1, 1]) wadd(C.rbox(0.14, 0.5, 0.04, 0.02, 4), coatD, [sd * 0.08, 1.06, 0.215]).rotation.set(0.08, sd * -0.35, sd * 0.18);   // lapels
  for (const y of [0.82, 0.66]) wadd(new THREE.SphereGeometry(0.018, 16, 12), dark, [0.06, y, 0.235]);
  const scarfM = M('#4e8c8a', 1); scarfM.bumpMap = fabric; scarfM.bumpScale = 1.2;
  wadd(new THREE.TorusGeometry(0.1, 0.042, 20, 48), scarfM, [0, 1.335, 0.01]).rotation.x = Math.PI / 2 - 0.12;
  wadd(C.rbox(0.11, 0.3, 0.05, 0.03, 4), scarfM, [0.07, 1.16, 0.2]).rotation.set(0.1, 0, 0.12);
  // arms bent, chunky, hands at the chest holding the tickets
  for (const sd of [-1, 1]) { W0.add(C.between([sd * 0.25, 1.22, 0], [sd * 0.32, 0.98, 0.08], 0.085, 0.078, coatM)); W0.add(C.between([sd * 0.32, 0.98, 0.08], [sd * 0.1, 1.08, 0.3], 0.078, 0.07, coatM));
    wadd(new THREE.CylinderGeometry(0.072, 0.072, 0.03, 24), coatD, [sd * 0.13, 1.074, 0.27]).rotation.set(1.3, 0, sd * 0.95);
    wadd(new THREE.SphereGeometry(0.058, 24, 18), skin, [sd * 0.075, 1.1, 0.33]).scale.set(1, 0.85, 1.1);
    }
  const tkt = (txt) => C.tex(C.cv(512, 256, (x) => { x.fillStyle = '#d8423a'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#b8332c'; x.fillRect(0, 190, 512, 66); x.fillStyle = '#fbe7d8'; for (let k = 0; k < 10; k++) { x.beginPath(); x.arc(380, 16 + k * 25, 6, 0, 7); x.fill(); }
    x.font = '800 104px "Inter Display"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('6 PM', 190, 100); x.font = '700 40px Inter'; x.fillText('TRACK 4', 190, 222); }));
  for (const [dx, dy, a] of [[-0.05, 1.165, 0.22], [0.055, 1.175, -0.14]]) { const tm = wadd(C.rbox(0.19, 0.095, 0.006, 0.006, 3), [M('#d8423a', 0.8), M('#d8423a', 0.8), M('#d8423a', 0.8), M('#d8423a', 0.8), M('#ffffff', 0.8, { map: tkt() }), M('#d8423a', 0.8)], [dx, dy, 0.355]); tm.rotation.set(-0.25, 0, a); }
  // head (turned to his right: watching the train go), sculpted features
  wadd(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 20), skinD, [0, 1.39, 0]);
  const hd = new THREE.Group(); hd.position.set(0, 1.56, 0.01); hd.rotation.set(0.1, -0.42, 0.05); W0.add(hd);
  const hadd = (geo, m, p) => add(geo, m, p, hd);
  hadd(new THREE.SphereGeometry(0.165, 64, 48), skin, [0, 0, 0]).scale.set(1.04, 1.02, 0.98);
  hadd(new THREE.SphereGeometry(0.13, 48, 32), skin, [0, -0.06, 0.03]).scale.set(1.08, 0.8, 1);   // jowls / round chin
  for (const sd of [-1, 1]) { hadd(new THREE.SphereGeometry(0.042, 24, 16), skinD, [sd * 0.168, -0.01, -0.01]).scale.set(0.5, 1, 0.8); hadd(new THREE.SphereGeometry(0.06, 24, 16), white, [sd * 0.152, 0.0, -0.07]).scale.set(0.6, 0.9, 1.1); }   // ears + white side hair
  hadd(new THREE.SphereGeometry(0.05, 32, 24), skinD, [0, -0.025, 0.16]).scale.set(0.95, 1.05, 1);   // the big nose
  for (const sd of [-1, 1]) {
    hadd(new THREE.SphereGeometry(0.03, 24, 16), M('#fffaf2', 0.3), [sd * 0.062, 0.035, 0.137]).scale.set(1, 0.8, 0.5);
    hadd(new THREE.SphereGeometry(0.019, 24, 16), M('#2a1f1a', 0.15), [sd * 0.062 - 0.008, 0.03, 0.148]);
    hadd(new THREE.SphereGeometry(0.006, 12, 8), M('#ffffff', 0.1, { emissive: '#ffffff', emissiveIntensity: 0.6 }), [sd * 0.062 - 0.014, 0.038, 0.162]);
    const lid = hadd(new THREE.SphereGeometry(0.033, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), skin, [sd * 0.062, 0.036, 0.137]); lid.rotation.x = 1.05; lid.scale.set(1.04, 1, 0.62);   // heavy, tired lids
    const br = hadd(C.caps(0.019, 0.06, 16, 12), white, [sd * 0.066, 0.075, 0.15]); br.rotation.z = Math.PI / 2 + sd * 0.3;   // bushy white brows, sad tilt
    const gl = hadd(new THREE.TorusGeometry(0.042, 0.0045, 10, 40), M('#3a2e28', 0.4), [sd * 0.064, 0.034, 0.168]);
    hadd(new THREE.SphereGeometry(0.045, 24, 16), white, [sd * 0.04, -0.07, 0.14]).scale.set(1.35, 0.5, 0.75); }   // moustache
  hadd(C.caps(0.003, 0.03, 8, 8), M('#3a2e28', 0.4), [0, 0.04, 0.175]).rotation.z = Math.PI / 2;   // glasses bridge
  const mouth = hadd(new THREE.TorusGeometry(0.024, 0.0045, 8, 24, Math.PI * 0.7), M('#a0584a', 0.7), [0, -0.094, 0.15]); mouth.rotation.z = Math.PI * 0.15; mouth.scale.set(1, 0.35, 1);
  // flat cap
  const cap = hadd(new THREE.SphereGeometry(0.182, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), capM, [0, 0.05, -0.012]); cap.scale.set(1.06, 0.78, 1.1); cap.rotation.x = -0.16;
  const brim = hadd(new THREE.CylinderGeometry(0.15, 0.15, 0.016, 32, 1, false, -Math.PI / 2, Math.PI), capM, [0, 0.098, 0.1]); brim.rotation.set(-0.2, 0, 0); brim.scale.set(1.05, 1, 0.9);

  // ---- the board + the clock (hang from the canopy, close behind him: kept sharp so the words read)
  const boardT = C.tex(C.cv(1024, 320, (x) => { x.fillStyle = '#244a3e'; x.fillRect(0, 0, 1024, 320); x.fillStyle = '#f6e6c3'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 58px Inter'; x.fillText('JUNE 3', 512, 90); x.font = '800 116px "Inter Display"'; const tw = x.measureText('6:00 PM · TRACK 4').width, k = Math.min(1, 900 / tw); x.save(); x.translate(512, 214); x.scale(k, k); x.fillText('6:00 PM · TRACK 4', 0, 0); x.restore(); }));
  add(C.rbox(1.2, 0.4, 0.05, 0.03, 4), M('#2f5d4e', 0.7), [0.02, 2.2, -1.25], hero); add(new THREE.PlaneGeometry(1.12, 0.35), M('#ffffff', 0.7, { map: boardT, emissive: '#ffffff', emissiveMap: boardT, emissiveIntensity: 0.15 }), [0.02, 2.2, -1.2], hero);
  for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.008, 0.008, 0.8, 8), M('#2f5d4e', 0.5), [s * 0.45, 2.77, -1.25], hero);
  const clockT = C.tex(C.cv(256, 256, (x) => { x.fillStyle = '#f8f1e4'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill(); x.strokeStyle = '#2c2624'; x.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; x.lineWidth = k % 3 ? 4 : 8; x.beginPath(); x.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); x.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114); x.stroke(); }
    x.lineWidth = 9; x.beginPath(); x.moveTo(128, 128); x.lineTo(128, 40); x.stroke(); x.lineWidth = 13; x.beginPath(); x.moveTo(128, 128); x.lineTo(128, 190); x.stroke(); }));
  const ck = new THREE.Group(); ck.position.set(0.74, 1.9, -1.6); ck.rotation.y = -0.15; hero.add(ck);
  add(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 48), M('#2f5d4e', 0.5), [0, 0, 0], ck).rotation.x = Math.PI / 2;
  add(new THREE.CircleGeometry(0.13, 48), M('#ffffff', 0.6, { map: clockT }), [0, 0, 0.041], ck);
  add(new THREE.CylinderGeometry(0.008, 0.008, 0.6, 8), M('#2f5d4e', 0.5), [0, 0.45, 0], ck);

  // ---- light: low golden sun from the right, a cool sky fill, a warm rim from behind
  const key = new THREE.DirectionalLight('#ffc48a', 3.2); key.position.set(5, 3.2, 3.5); key.target.position.set(0, 1.2, 0); S.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 30 }); key.shadow.radius = 6; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01;
  const rim = new THREE.DirectionalLight('#ffd7a6', 2.2); rim.position.set(-3, 3, -4); S.add(rim);
  S.add(new THREE.HemisphereLight('#bcd3ee', '#9a7356', 0.75));
  // pass 1: the station, soft (lens blur); pass 2: Walter + board + clock, sharp, on top
  hero.visible = false; R.render(S, cam); const bgc = C.grab(R.domElement, 10);
  hero.visible = true; world.visible = false; sky.visible = false; R.setClearColor(0x000000, 0); R.render(S, cam);
  const out = C.cv(bgc.width, bgc.height, (x) => { x.drawImage(bgc, 0, 0); x.drawImage(R.domElement, 0, 0); });
  return { canvas: out, hook: null, grain: 0.025, vignette: 0.16 };
}
