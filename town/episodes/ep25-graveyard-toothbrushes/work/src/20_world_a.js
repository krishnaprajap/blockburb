
function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {}, V3 = THREE.Vector3;
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const sph = (r, m, s = 20) => new THREE.Mesh(new THREE.SphereGeometry(r, s, Math.max(8, s >> 1)), m);
  const shadowed = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const hide = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "hide"; m.userData.ndDraw = true; } }); return o; };   // drawn, left out of the clip checks (far decor only)
  const named = (o, name) => { o.userData.name = name; o.traverse((m) => { if (m.isMesh) m.userData.name = name; }); return o; };
  const txt = (g, s, x, y, size, col = "#fff", font = "Anton, Impact, sans-serif", stroke = null) => { g.font = `${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; if (stroke) { g.lineWidth = size * 0.16; g.strokeStyle = stroke; g.lineJoin = "round"; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room; W.tops = [];
  // the clip gate labels a contact by the top-level group's kind: every named solid goes into a top-level group of its kind at the room's origin (room coordinates unchanged)
  const KG = {}, K = (kind) => KG[kind] || (KG[kind] = (() => { const g = new THREE.Group(); g.position.set(PX, 0, PZ); g.userData.kind = kind; scene.add(g); W.tops.push(g); return g; })());
  const add = (m, x, y, z, name, par = room) => { m.position.set(x, y, z); shadowed(m); if (name) { named(m, name); if (par === room) par = K(name); } par.add(m); return m; };
  const deco = (m, x, y, z, par = room) => { m.position.set(x, y, z); shadowed(m); hide(m); par.add(m); return m; };
  const signT = (lines, bg = "#ffffff", fg = "#e0243f", w = 512, h = 256, bw = 14) => tex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = bw; g.strokeRect(bw * 0.7, bw * 0.7, w - bw * 1.4, h - bw * 1.4);
    const n = lines.length; lines.forEach(([s, c, sz], i) => txt(g, s, w / 2, h * (i + 0.5) / n + 4, sz || Math.min(110, (h - 40) / n * 0.8), c || fg)); });
  const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: o.double ? THREE.DoubleSide : THREE.FrontSide }));
  const board = (w, h, t, x, y, z, ry = 0, post = true, par = room, name = null) => { const g = new THREE.Group(); const wood = std("#c98d4c"); const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), [wood, wood, wood, wood, new THREE.MeshBasicMaterial({ map: t }), wood]);
    p.position.y = post ? h / 2 + 2.6 : 0; g.add(p); if (post) for (const s of [-1, 1]) { const q = box(0.4, h + 2.6, 0.4, std("#8a5a2a")); q.position.set(s * (w / 2 - 0.6), (h + 2.6) / 2, -0.2); g.add(q); }
    g.rotation.y = ry; return add(g, x, y, z, name, par); };
  W.add = add; W.deco = deco; W.hide = hide; W.named = named; W.K = K;
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }

  // ---- costume bits on the rigs: Hex = waist apron + knee pads (the HEX print stays bare), Grandma's flour apron, the rock guy's beard, the cousin's top hat + monocle, the mayor's sash ----
  { const bt = box(2.16, 0.3, 1.34, std("#3a2a1a", { roughness: 0.6 })); bt.position.set(0, 0.02, 0); bt.userData.nd = "skip"; CH.hex.hip.add(bt);
    const bk = box(0.4, 0.34, 0.1, std("#ffd23f", { metalness: 0.6, roughness: 0.3 })); bk.position.set(0, 0.02, 0.7); bk.userData.nd = "skip"; CH.hex.hip.add(bk);
    for (const sx of [-1, 1]) { const pk = box(0.62, 0.72, 0.4, std("#2f8fff", { roughness: 0.6 })); pk.position.set(sx * 0.85, -0.3, 0.56); pk.userData.nd = "skip"; CH.hex.hip.add(pk); }
    for (const lg of [CH.hex.LL, CH.hex.RL]) { const kp = box(1.08, 0.62, 0.3, std("#1d3b8f", { roughness: 0.55 })); kp.position.set(0, 0.0, 0.52); kp.userData.nd = "skip"; lg.kn.add(kp); } }
  { const ap = box(2.1, 1.7, 0.2, std("#fff8ea", { roughness: 0.9 })); ap.position.set(0, -0.4, 0.62); ap.userData.nd = "skip"; CH.gran.hip.add(ap);
    for (let i = 0; i < 5; i++) { const fl = box(0.22, 0.05, 0.05, std("#ffffff")); fl.position.set(-0.7 + i * 0.35, -0.2 - (i % 3) * 0.28, 0.74); fl.userData.nd = "skip"; CH.gran.hip.add(fl); } }
  { const bd = box(1.0, 1.5, 0.35, std("#d8d8de", { roughness: 0.9 })); bd.position.set(0, -0.95, 0.52); CH.beard.headG.add(bd); const bd2 = box(0.7, 0.9, 0.3, std("#d8d8de", { roughness: 0.9 })); bd2.position.set(0, -2.0, 0.55); CH.beard.headG.add(bd2);
    W.beardTail = box(0.5, 0.5, 0.28, std("#d8d8de", { roughness: 0.9 })); W.beardTail.position.set(0, -2.9, 0.55); CH.beard.headG.add(W.beardTail); W.beardTail.scale.y = 0.01; W.beardTail.visible = false; }
  { const hat = new THREE.Group(); const bk = std("#15151a", { roughness: 0.4 }); const cr = cyl(0.56, 0.6, 1.15, bk, 28); cr.position.y = 0.98; hat.add(cr); const br = cyl(1.0, 1.0, 0.09, bk, 32); br.position.y = 0.43; hat.add(br);
    const bn = cyl(0.62, 0.62, 0.2, std("#ffd23f", { roughness: 0.3 }), 28); bn.position.y = 0.62; hat.add(bn); hat.userData.nd = "skip"; CH.cousin.headG.add(hat);
    const mo = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 24), std("#ffd23f", { metalness: 0.7, roughness: 0.25 })); mo.position.set(0.24, 0.12, 0.7); mo.userData.nd = "skip"; CH.cousin.headG.add(mo);
    const ch = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 8, 24, Math.PI), std("#ffd23f", { metalness: 0.8, roughness: 0.2 })); ch.rotation.set(0, 0, Math.PI); ch.position.set(0, 1.0, 0.56); ch.scale.set(1, 0.9, 0.5); ch.userData.nd = "skip"; CH.cousin.waist.add(ch); }
  { const sash = new THREE.Group(); const sm2 = box(0.5, 2.6, 0.12, std("#e0243f")); sm2.position.set(0, 0, 0.6); sm2.userData.nd = "skip"; sash.add(sm2); sash.rotation.z = 0.62; sash.position.set(0, 0.95, 0); CH.mayor.waist.add(sash); }

  // ======== GROUND, HILLS, SKY DECOR ========
  const grassT = tex(256, 256, (g, w, h) => { g.fillStyle = "#6fa84c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = i % 3 ? "#5f9a42" : "#80b85c"; g.fillRect((i * 97) % w, (i * 53) % h, 5, 10); } for (let i = 0; i < 14; i++) { g.fillStyle = ["#ffffff", "#ffd23f", "#ff7aa8"][i % 3]; g.fillRect((i * 83) % w, (i * 61) % h, 5, 5); } }, [160, 160]);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(2600, 96), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 })); ground.rotation.x = -HP; ground.position.y = 0; ground.receiveShadow = true; ground.userData.ground = true; room.add(ground);
  const pathT = tex(64, 64, (g, w, h) => { g.fillStyle = "#ead9a8"; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = "#dcc690"; g.fillRect((i * 23) % w, (i * 41) % h, 4, 4); } }, [4, 40]);
  const path = (x, z, len, w, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshStandardMaterial({ map: pathT, roughness: 1 })); p.rotation.set(-HP, 0, ry); p.position.set(x, 0.03, z); p.receiveShadow = true; p.userData.ground = true; room.add(p); };
  path(0, -60, 240, 7);                                                          // the central path through the rows
  const dotsT = tex(256, 256, (g, w, h) => { g.fillStyle = "#7ed957"; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 12; x++) { g.fillStyle = "#f4f4f8"; g.fillRect(x * 21 + (y % 2) * 10 + 4, y * 16 + 3, 8, 11); g.beginPath(); g.arc(x * 21 + (y % 2) * 10 + 8, y * 16 + 3, 4, 0, 7); g.fill(); } }, [3, 2]);
  W.hills = [];
  [[-300, -520, 210, 64], [90, -640, 260, 80], [420, -500, 190, 58], [-640, -330, 230, 70], [700, -260, 240, 66], [-120, -900, 400, 100], [-900, -700, 360, 90], [880, -760, 380, 92]].forEach(([x, z, r, h], i) => {
    const hl = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 14, 0, TAU, 0, HP), new THREE.MeshStandardMaterial({ map: dotsT, roughness: 1 })); hl.scale.y = h / r; hl.position.set(x, -1, z); hl.rotation.y = i; hl.receiveShadow = true; hl.userData.ground = true; room.add(hide(hl)); W.hills.push(hl); });
  W.clouds = []; const cloudM = std("#ffffff", { roughness: 1 });
  for (let i = 0; i < 12; i++) { const c = new THREE.Group(); const n = 5 + (i % 3); for (let j = 0; j < n; j++) { const s = sph(28 + 14 * ((i + j) % 3), cloudM, 16); s.position.set((j - n / 2) * 34, ((j * 7) % 3) * 9, ((j * 5) % 3) * 12); c.add(s); }
    const a = i * 0.9 + 0.3, r = 260 + (i * 71) % 520; c.position.set(Math.cos(a) * r, 380 + (i * 37) % 160, Math.sin(a) * r - 500); c.userData.base = c.position.clone(); room.add(hide(c)); W.clouds.push(c); }

  // ======== TOMBSTONES (an extruded outline: a rect + a round top, the front painted by a canvas) ========
  const SW = 3.4, SH = 4.0, SHT = SH + SW / 2;
  const stoneShape = new THREE.Shape(); stoneShape.moveTo(-SW / 2, 0); stoneShape.lineTo(SW / 2, 0); stoneShape.lineTo(SW / 2, SH); stoneShape.absarc(0, SH, SW / 2, 0, Math.PI, false); stoneShape.lineTo(-SW / 2, 0);
  const stoneGeo = new THREE.ExtrudeGeometry(stoneShape, { depth: 0.9, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2, curveSegments: 14 }); stoneGeo.translate(0, 0, -0.45);
  // dirty, mushy, veined stone: grey-green base, brown rain streaks, a dirt band at the foot, thick moss, dark crack veins + green ivy veins
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  W.grime = (g, w, h, seed = 1) => {
    for (let i = 0; i < 9; i++) { const x = rnd(seed + i) * w, len = h * (0.25 + rnd(seed * 3 + i) * 0.5), gr = g.createLinearGradient(0, 0, 0, len); gr.addColorStop(0, "rgba(96,70,40,0.42)"); gr.addColorStop(1, "rgba(96,70,40,0)"); g.fillStyle = gr; g.fillRect(x, 0, 5 + rnd(i + seed * 7) * 9, len); }
    const dg = g.createLinearGradient(0, h, 0, h * 0.62); dg.addColorStop(0, "rgba(86,58,32,0.85)"); dg.addColorStop(0.55, "rgba(96,68,38,0.45)"); dg.addColorStop(1, "rgba(96,68,38,0)"); g.fillStyle = dg; g.fillRect(0, h * 0.62, w, h * 0.38);
    for (let i = 0; i < 26; i++) { const x = rnd(seed * 5 + i) * w, y = h * (0.5 + rnd(seed * 9 + i) * 0.5), r = 6 + rnd(i * 3 + seed) * 12; g.fillStyle = ["#5a8a34", "#46752c", "#76a043"][i % 3]; g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0, 0, 7); g.fill(); g.fillStyle = "rgba(190,230,120,0.35)"; g.beginPath(); g.ellipse(x - r * 0.25, y - r * 0.3, r * 0.4, r * 0.25, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 9; i++) { const x = rnd(seed * 11 + i) * w, y = h * (0.04 + rnd(seed * 13 + i) * 0.14), r = 8 + rnd(i + seed) * 9; g.fillStyle = ["#4f8030", "#6a9a3c"][i % 2]; g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0, 0, 7); g.fill(); }
    const vein = (x, y, a, len, wd, col, depth) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < len; k++) { a += (rnd(x + y + k + seed) - 0.5) * 0.9; x += Math.cos(a) * 7; y += Math.sin(a) * 7; g.lineTo(x, y); } g.stroke(); if (depth > 0) { vein(x, y, a + 0.7, len * 0.6 | 0, wd * 0.7, col, depth - 1); vein(x, y, a - 0.7, len * 0.55 | 0, wd * 0.7, col, depth - 1); } };
    for (let i = 0; i < 4; i++) vein(rnd(seed * 17 + i) * w, h * (0.08 + rnd(seed * 19 + i) * 0.2), 1.2 + rnd(i + seed * 2) * 0.8, 9, 3, "rgba(46,40,34,0.85)", 2);
    for (let i = 0; i < 3; i++) vein(rnd(seed * 23 + i) * w, h * (0.55 + rnd(seed * 29 + i) * 0.3), -1.2 + rnd(i + seed) * 0.6, 8, 2.4, "rgba(60,120,40,0.85)", 2);
  };
  let stoneSeed = 1;
  const stoneTexFor = (draw, w = 192, h = 276) => { const sd = stoneSeed++; const t = tex(w, h, (g) => { g.fillStyle = "#c2c5b8"; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(90,95,80,0.13)" : "rgba(235,235,215,0.10)"; g.fillRect((i * 37) % w, (i * 61) % h, 7, 3); } draw(g, w, h); W.grime(g, w, h, sd); }); t.repeat.set(1 / SW, 1 / SHT); t.offset.set(0.5, 0); return t; };
  const cross = (g, w, h) => { g.fillStyle = "#566050"; g.fillRect(w / 2 - 6, h * 0.22, 12, h * 0.42); g.fillRect(w / 2 - 22, h * 0.32, 44, 11); };
  const mossAt = (g, w, h, n, seed = 1) => { for (let i = 0; i < n; i++) { g.fillStyle = ["#4fae3a", "#6cc94a", "#3f9a30"][i % 3]; const x = ((i * 73 + seed * 41) % 100) / 100 * w, y = h * (0.45 + ((i * 37 + seed * 17) % 55) / 100); g.beginPath(); g.arc(x, y, 7 + (i % 4) * 5, 0, 7); g.fill(); } };
  W.stoneTex = [
    stoneTexFor((g, w, h) => { cross(g, w, h); txt(g, "RIP", w / 2, h * 0.76, 34, "#566050"); }),
    stoneTexFor((g, w, h) => { txt(g, "HERE", w / 2, h * 0.3, 26, "#566050"); txt(g, "LIES", w / 2, h * 0.43, 26, "#566050"); g.fillStyle = "#7c8574"; g.fillRect(w * 0.22, h * 0.56, w * 0.56, 6); g.fillRect(w * 0.28, h * 0.66, w * 0.44, 6); }),
    stoneTexFor((g, w, h) => { cross(g, w, h); mossAt(g, w, h, 14, 2); }),
    stoneTexFor((g, w, h) => { g.fillStyle = "#e88aa8"; g.beginPath(); g.moveTo(w / 2, h * 0.5); g.bezierCurveTo(w * 0.1, h * 0.28, w * 0.3, h * 0.12, w / 2, h * 0.3); g.bezierCurveTo(w * 0.7, h * 0.12, w * 0.9, h * 0.28, w / 2, h * 0.5); g.fill(); txt(g, "RIP", w / 2, h * 0.76, 34, "#566050"); }),
    stoneTexFor((g, w, h) => { txt(g, "R.I.P.", w / 2, h * 0.3, 34, "#566050"); g.fillStyle = "#7c8574"; g.fillRect(w * 0.2, h * 0.5, w * 0.6, 6); g.fillRect(w * 0.3, h * 0.6, w * 0.4, 6); mossAt(g, w, h, 8, 5); }),
  ];
  W.stoneMats = W.stoneTex.map((t) => [new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), std("#a3a698", { roughness: 0.9 })]);
  const dirtT = tex(160, 200, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283, rx = w * 0.46 * (0.9 + rnd(i) * 0.15), ry = h * 0.46 * (0.9 + rnd(i + 9) * 0.15); g.fillStyle = i % 2 ? "#5b3f26" : "#6a4a2e"; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * rx * 0.1, h / 2 + Math.sin(a) * ry * 0.1, rx * (0.88 + rnd(i + 3) * 0.12), ry * (0.88 + rnd(i + 5) * 0.12), 0, 0, 7); g.fill(); } for (let i = 0; i < 90; i++) { g.fillStyle = ["#7b5a38", "#4a3320", "#8a6a44"][i % 3]; g.beginPath(); g.arc(w * (0.15 + rnd(i * 2) * 0.7), h * (0.12 + rnd(i * 3) * 0.76), 2 + rnd(i) * 5, 0, 7); g.fill(); } g.strokeStyle = "rgba(40,28,18,0.7)"; g.lineWidth = 2.5; for (let i = 0; i < 6; i++) { let x = w * (0.25 + rnd(i * 5) * 0.5), y = h * 0.2, a = 1.4 + (rnd(i) - 0.5); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (rnd(i * 9 + k) - 0.5) * 1.0; x += Math.cos(a) * 9; y += Math.sin(a) * 9; g.lineTo(x, y); } g.stroke(); } });
  const dirtM = new THREE.MeshStandardMaterial({ map: dirtT, roughness: 1, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  W.stone = (kind = 0, flowers = true) => { const g = new THREE.Group(); const m = new THREE.Mesh(stoneGeo, W.stoneMats[kind % W.stoneMats.length]); g.add(m);
    for (const [pw, pd, pz] of [[3.2, 4.2, -2.6], [3.6, 1.6, 0.9]]) { const dp = new THREE.Mesh(new THREE.PlaneGeometry(pw, pd), dirtM); dp.rotation.x = -Math.PI / 2; dp.position.set(0, 0.05, pz); dp.userData.ground = true; dp.receiveShadow = true; g.add(dp); }
    if (flowers) for (let i = 0; i < 3; i++) { const c = ["#ff6f9c", "#ffd23f", "#ff8f3a", "#ffffff"][(kind + i) % 4]; const fl = box(0.28, 0.28, 0.28, std(c, { roughness: 0.6 })); fl.position.set(-1.0 + i * 1.0, 0.45, 0.95); fl.rotation.y = i; g.add(fl); const st = box(0.06, 0.4, 0.06, std("#3fae32")); st.position.set(-1.0 + i * 1.0, 0.2, 0.95); g.add(st); }
    return g; };

  // ======== THE GRAVEYARD (12 rows x 15, the gate arch + sign, a picket fence) ========
  W.rows = []; W.stoneAt = [];
  for (let r = 0; r < 12; r++) for (let kk = -10; kk < 10; kk++) { const k = kk < 0 ? -kk - 1 : kk, sg = kk < 0 ? -1 : 1, c = kk, x = sg * ((r % 2 ? 7.2 : 4.0) + 6.4 * k), z = -2 - r * 9; if (x > 5 && x < 38 && z < -8 && z > -40) continue;
    const kind = (r * 7 + kk * 3 + 40) % 5; const g = W.stone(kind, (r + kk + 20) % 3 === 0); g.rotation.y = ((r * 5 + kk * 11 + 80) % 7 - 3) * 0.03; g.scale.set(1, 0.88 + ((r * 3 + kk + 30) % 5) * 0.06, 1); add(g, x, 0, z, "tomb"); W.stoneAt.push({ x, z, r, c }); }
  const fenceT = tex(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(i * 16 + 2, h); g.lineTo(i * 16 + 2, 14); g.lineTo(i * 16 + 8, 2); g.lineTo(i * 16 + 14, 14); g.lineTo(i * 16 + 14, h); g.fill(); g.fillStyle = "#e6e9f0"; g.fillRect(i * 16 + 2, 0, 3, h); } g.fillStyle = "#d5d9e4"; g.fillRect(0, 18, w, 5); g.fillRect(0, 44, w, 5); }, [18, 1]);
  { const fm = new THREE.MeshStandardMaterial({ map: fenceT, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 });
    for (const [x0, z0, x1, z1] of [[-74, 4, -74, -160], [74, 4, 74, -160], [-74, -160, 74, -160]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(Math.hypot(x1 - x0, z1 - z0), 3.4), fm); f.position.set((x0 + x1) / 2, 1.7, (z0 + z1) / 2); f.rotation.y = Math.abs(x1 - x0) < 1 ? HP : 0; room.add(hide(f)); } }
  // the gate arch: two posts + a beam + the sign GRAVEYARD 1 OF 10,000 (above the caption band in the frames that show it)
  W.arch = (() => { const g = new THREE.Group(); const wd = std("#8a5a2a", { roughness: 0.8 });
    for (const s of [-1, 1]) { const p = box(1.5, 11, 1.5, wd); p.position.set(s * 6.9, 5.5, 0); g.add(p); const cap = box(2.1, 0.8, 2.1, std("#e0243f")); cap.position.set(s * 6.9, 11.3, 0); g.add(cap); }
    const beam = box(14.6, 1.3, 1.5, wd); beam.position.set(0, 11.0, 0); g.add(beam);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 5.0), new THREE.MeshBasicMaterial({ map: signT([["GRAVEYARD", "#ffd23f", 150], ["1 OF 10,000", "#ffffff", 130]], "#1f6fd6", "#ffffff", 1024, 400, 26) })); sg.position.set(0, 14.4, 0.15); g.add(sg);
    const sg2 = sg.clone(); sg2.rotation.y = Math.PI; sg2.position.z = -0.15; g.add(sg2);
    for (const s of [-1, 1]) { const b = box(0.5, 5.4, 0.5, wd); b.position.set(s * 6.7, 14.0, 0); g.add(b); }
    const top = box(14.2, 0.6, 1.1, wd); top.position.set(0, 17.2, 0); g.add(top); return g; })();
  add(W.arch, 0, 0, -6.5, "arch");
  // a few trees + bushes
  const treeAt = (x, z, s = 1) => { const g = new THREE.Group(); const t = cyl(0.8 * s, 1.0 * s, 6 * s, std("#8a5a2a"), 10); t.position.y = 3 * s; g.add(t); for (let j = 0; j < 3; j++) { const b = sph((4.4 - j * 0.8) * s, std(["#4fc23a", "#6cd84a", "#3fae32"][j], { roughness: 0.9 }), 14); b.position.set((j - 1) * 1.6 * s, (7.5 + j * 2.4) * s, ((j * 7) % 3 - 1) * 1.2 * s); g.add(b); } return deco(g, x, 0, z); };
  [[-70, 8], [-70, -40], [78, -30], [-82, -90], [84, -100], [-62, 26], [30, 24], [56, 12]].forEach(([x, z], i) => treeAt(x, z, 1 + (i % 3) * 0.2));
