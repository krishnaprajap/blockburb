// STYLE: LIVING OBJECTS. Glossy ceramic mug with an anime face, a crack from the rim. Kitchen at 2 AM, fridge light as the key.
export default async function (C) {
  const { THREE, rng } = C; const R = C.renderer({ exposure: 1.0 });
  const S = new THREE.Scene(); S.background = new THREE.Color(0x0a0c12);
  S.environment = C.env(R, [{ size: [0.2, 6, 4], pos: [6, 1, 2], color: 0xdfeaff, i: 6 }, { size: [8, 0.2, 1], pos: [-2, 5, 0], color: 0xffb066, i: 3 }, { size: [3, 3, 0.2], pos: [0, 2, 8], color: 0x404860, i: 1 }]);
  const cam = C.camera(30, [0.5, 1.55, 7.6], [0.3, 0.5, 0]);
  // mug body texture: glaze colour, face, crack, "#1 DAD"
  const tw = 2048, th = 1024;
  const body = C.cv(tw, th, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6efe4'); g.addColorStop(1, '#e8dccb'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#d9463b'; x.fillRect(0, h * 0.04, w, h * 0.035); x.fillRect(0, h * 0.92, w, h * 0.03);
    const fx = w * (0.5 + 0.55 / 6.283), fy = h * 0.42; // front centre (u 0.5)
    C.eye(x, fx - 128, fy, 122, { flip: true, tear: true, sad: 1, iris: '#2a3d6a', irisLo: '#7fb0e8', ly: 0.15 });
    C.eye(x, fx + 128, fy, 122, { tear: true, sad: 1, iris: '#2a3d6a', irisLo: '#7fb0e8', ly: 0.15 });
    x.strokeStyle = '#3a2418'; x.lineWidth = 15; x.lineCap = 'round';
    x.beginPath(); x.moveTo(fx - 205, fy - 128); x.quadraticCurveTo(fx - 140, fy - 140, fx - 72, fy - 175); x.stroke();
    x.beginPath(); x.moveTo(fx + 205, fy - 128); x.quadraticCurveTo(fx + 140, fy - 140, fx + 72, fy - 175); x.stroke();
    x.fillStyle = 'rgba(240,110,120,0.45)'; x.beginPath(); x.ellipse(fx - 225, fy + 105, 55, 26, 0, 0, 7); x.ellipse(fx + 225, fy + 105, 55, 26, 0, 0, 7); x.fill();
    x.strokeStyle = '#3a1a18'; x.lineWidth = 12; x.beginPath(); x.moveTo(fx - 45, fy + 150); x.bezierCurveTo(fx - 22, fy + 128, fx + 22, fy + 128, fx + 45, fy + 150); x.stroke();
    C.tearDrop(x, fx - 150, fy + 140, 24); C.tearDrop(x, fx + 150, fy + 175, 19);
    x.font = 'bold 104px Anton'; x.textAlign = 'center'; x.fillStyle = '#d9463b'; x.fillText('#1 DAD', fx, h * 0.86);
    // the crack: from the rim, right of the face, zigzag down
    const r = rng(8); let cx = fx + 250, cy = h * 0.02; x.lineJoin = 'miter';
    const pts = [[cx, cy]]; for (let i = 0; i < 9; i++) { cx += (r() - 0.45) * 55; cy += 30 + r() * 30; pts.push([cx, cy]); }
    for (const [lw, col] of [[16, 'rgba(255,255,255,0.7)'], [9, '#3a2a22'], [4, '#120a08']]) { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); }
    x.lineWidth = 4; x.strokeStyle = '#2a1a14'; x.beginPath(); x.moveTo(pts[4][0], pts[4][1]); x.lineTo(pts[4][0] + 60, pts[4][1] + 30); x.lineTo(pts[4][0] + 85, pts[4][1] + 70); x.stroke();
  });
  const bump = C.cv(tw, th, (x, w, h) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, h); x.globalAlpha = 0.25; x.drawImage(C.noise(w, h, { seed: 4, blur: 2, lo: 100, hi: 160 }), 0, 0); });
  const glaze = new THREE.MeshPhysicalMaterial({ map: C.tex(body), bumpMap: C.tex(bump, { srgb: false }), bumpScale: 0.3, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 });
  const plain = new THREE.MeshPhysicalMaterial({ color: 0xefe6d8, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.06 });
  const mug = new THREE.Group(); S.add(mug); mug.rotation.y = -0.55;
  const H1 = 1.18, RT = 0.66, RB = 0.6;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(RT, RB, H1, 160, 40, true, Math.PI, Math.PI * 2), glaze); wall.position.y = H1 / 2; mug.add(wall);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(RT - 0.05, RB - 0.05, H1 - 0.06, 120, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xe9dfcf, roughness: 0.3, clearcoat: 1, side: THREE.BackSide })); inner.position.y = H1 / 2 + 0.03; mug.add(inner);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(RT - 0.025, 0.026, 16, 160), plain); rim.rotation.x = Math.PI / 2; rim.position.y = H1; mug.add(rim);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(RB, RB - 0.03, 0.04, 120), plain); base.position.y = 0.02; mug.add(base);
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(RT - 0.06, 96), new THREE.MeshPhysicalMaterial({ color: 0x2a140a, roughness: 0.08, clearcoat: 1 })); coffee.rotation.x = -Math.PI / 2; coffee.position.y = H1 - 0.22; mug.add(coffee);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.075, 32, 96, Math.PI * 1.2), plain); handle.rotation.z = Math.PI / 2 - Math.PI * 0.1; handle.position.set(-RT + 0.03, H1 * 0.5, 0); handle.scale.set(0.85, 1, 1); mug.add(handle);
  mug.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  // wooden counter
  const wood = C.cv(2048, 1024, (x, w, h) => { x.fillStyle = '#6b4a32'; x.fillRect(0, 0, w, h); const r = rng(3);
    for (let i = 0; i < 400; i++) { const y = r() * h; x.strokeStyle = `rgba(${r() < .5 ? '40,25,15' : '150,110,75'},${0.15 + r() * 0.2})`; x.lineWidth = 1 + r() * 4; x.beginPath(); x.moveTo(0, y); for (let u = 0; u < w; u += 64) x.lineTo(u, y + Math.sin(u * 0.004 + i) * 6); x.stroke(); }
    for (let i = 1; i < 5; i++) { x.fillStyle = 'rgba(20,10,5,0.6)'; x.fillRect(0, (h * i) / 5, w, 3); } });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 6), new THREE.MeshStandardMaterial({ map: C.tex(wood, { rep: [2, 1] }), roughness: 0.55 })); counter.position.set(0, -0.1, 0); counter.receiveShadow = true; S.add(counter);
  // spilled drop + spoon (small story details)
  // a salt shaker friend, worried, looking at the mug
  const shk = C.cv(1024, 512, (x, w, h) => { x.fillStyle = '#f4f7fb'; x.fillRect(0, 0, w, h); C.eye(x, w * 0.5 - 70, h * 0.45, 70, { flip: true, lx: -1.2, iris: '#3a2a1a', irisLo: '#c09060' }); C.eye(x, w * 0.5 + 40, h * 0.45, 70, { lx: -1.2, iris: '#3a2a1a', irisLo: '#c09060' });
    x.strokeStyle = '#3a2418'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(w * 0.5 - 115, h * 0.26); x.lineTo(w * 0.5 - 35, h * 0.2); x.moveTo(w * 0.5 + 85, h * 0.26); x.lineTo(w * 0.5 + 5, h * 0.2); x.stroke();
    x.beginPath(); x.arc(w * 0.5 - 15, h * 0.72, 16, 0, 7); x.fillStyle = '#4a1a1a'; x.fill(); });
  const glass = new THREE.MeshPhysicalMaterial({ map: C.tex(shk), roughness: 0.15, clearcoat: 1 });
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.27, 0.62, 64, 1, false, Math.PI, Math.PI * 2), glass); sh.position.set(1.02, 0.31, 1.05); sh.rotation.y = -0.5; sh.castShadow = false; S.add(sh);
  const capM = new THREE.MeshStandardMaterial({ color: 0xc9ced8, metalness: 0.9, roughness: 0.25 });
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.25, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), capM); cap.position.set(1.02, 0.62, 1.05); cap.scale.y = 0.75; cap.castShadow = false; S.add(cap);
  // blurred kitchen: open fridge glow right, window left, a trash can with its lid open (the clue), a sleeping toaster
  C.backplate(S, 9, 9.5, [0, 2.6, -4], (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141a2a'); g.addColorStop(1, '#0b0d14'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { x.strokeStyle = 'rgba(80,95,130,0.25)'; x.lineWidth = 3; x.strokeRect(i * w / 8, h * 0.45 + j * h * 0.09, w / 8, h * 0.09); }
    const fg = x.createRadialGradient(w * 0.95, h * 0.55, 10, w * 0.95, h * 0.55, w * 0.5); fg.addColorStop(0, 'rgba(230,245,255,1)'); fg.addColorStop(0.3, 'rgba(170,205,255,0.5)'); fg.addColorStop(1, 'rgba(120,160,255,0)'); x.fillStyle = fg; x.fillRect(0, 0, w, h);
    x.fillStyle = '#f0f8ff'; x.fillRect(w * 0.86, h * 0.2, w * 0.2, h * 0.7);
    x.fillStyle = '#26345a'; x.fillRect(w * 0.06, h * 0.12, w * 0.3, h * 0.26); x.fillStyle = '#9fb4e8'; x.beginPath(); x.arc(w * 0.27, h * 0.2, w * 0.03, 0, 7); x.fill();
    x.fillStyle = '#3c4250'; x.fillRect(w * 0.12, h * 0.64, w * 0.15, h * 0.3); x.save(); x.translate(w * 0.12, h * 0.64); x.rotate(-0.9); x.fillRect(0, -h * 0.02, w * 0.16, h * 0.02); x.restore();
    x.fillStyle = '#7a7f8a'; x.fillRect(w * 0.6, h * 0.7, w * 0.17, h * 0.11); x.fillStyle = '#1a1a1a'; x.fillRect(w * 0.64, h * 0.735, w * 0.03, h * 0.008); x.fillRect(w * 0.7, h * 0.735, w * 0.03, h * 0.008);
  }, { blur: 14 });
  // lights: cold fridge key (right), warm under-cabinet top light (left), rim behind
  S.add(new THREE.HemisphereLight(0x405070, 0x1a120a, 0.4));
  const key = new THREE.SpotLight(0xd8e8ff, 85, 25, 0.55, 0.6, 1.5); key.position.set(4.2, 1.6, 2.6); key.target.position.set(0, 0.7, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.radius = 5; S.add(key, key.target);
  const top = new THREE.SpotLight(0xffb070, 16, 12, 0.7, 0.8, 1.5); top.position.set(-0.4, 4.2, 2.2); top.target.position.set(0, 0.6, 0); top.castShadow = true; S.add(top, top.target);
  const rimL = new THREE.DirectionalLight(0x9fb8ff, 3); rimL.position.set(-2, 2.5, -4); S.add(rimL);
  const rim2 = new THREE.DirectionalLight(0xffc890, 1.2); rim2.position.set(3, 2, -3); S.add(rim2);
  R.render(S, cam);
  return { canvas: R.domElement, hook: ['THIS MUG HAS', '*2 DAYS* LEFT'], grain: 0.05, vignette: 0.5 };
}
