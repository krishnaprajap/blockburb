// TOWN Ep25 "In This Town, We Clean Graveyards With Toothbrushes" (20 Dec 2026). LONG format, goopie.yt style (the owner: "improve the animation, movement, physics and camera movement;
// don't pass until it matches goopie yt"). Source = work/src/*.js, joined by work/src/make.sh into story.js (never edit story.js by hand).
// Voice = the owner's 7 fish.audio takes (fit_voice.py + fix_words.py). The world (room-local on empty land at PX): a sunny valley of graveyards behind a gate, BRISTLE'S shop
// (the clue: Mrs. Bristle waves a cookie in frame 0), the church, the jail, the stage, the hill with THE LAST GRAVE, and interiors far away (Hex's room, Mom's kitchen).
// Frame 0 = frame0() below; shot 79 replays it with a circle round Mrs. Bristle's cookie.
import { begin, endEp, talk } from "/eplib.js";

const END = 3870;                                   // the last word "grave." ends at 128.30 s = f3849; a hard cut 0.7 s later (it loops onto frame 0)
const PX = -40000, PZ = 0;                          // the whole world on empty land
const OX = 600, OZ = 1500;                          // interiors (room-local), far from the valley: Hex's room (OX), Mom's kitchen (OX+200), the shop counter (OX+400)
const HP = Math.PI / 2, TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const outC = (x) => 1 - (1 - cl(x)) ** 3, inC = (x) => cl(x) ** 3;                 // ease out / ease in
const spring = (t, w = 0.55, d = 0.16) => (t < 0 ? 0 : Math.exp(-d * t) * Math.cos(w * t * 1.9));   // 1 -> overshoots -> settles (t in frames since the hit)
let B = null;

const SKIN = ["#f0c8a8", "#e2b48e", "#c98d5e", "#8d5a3b", "#ecc19b"];
const GL = ["#ffe033", "#ff9ec4", "#7be0ff", "#9bff7a", "#ff9a3a"];                 // rubber glove colours
const OUT = {
  hex: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, gloves: "#ffe033",
    shirt: { type: "zip", base: "#ff8f3a", tee: "#ffffff", print: "#17317a", chain: true, tag: "HEX" }, pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  dad: { skin: "#e2b48e", gloves: "#ff9ec4", shirt: { type: "polo", base: "#2fb8c8", collar: "#ffffff" }, pants: { base: "#9a7a52" }, shoes: "#6b4a2e", stubble: "#2a2420",
    cap: { color: "#2a6fd6" }, hair: { color: "#2a2420", style: "short" }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, belly: true },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, gloves: "#7be0ff", skin: "#ecc19b", shirt: { type: "cute", base: "#ff6f9c", accent: "#ffd0dc" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  gran: { anime: { style: "girl", iris: "#5a7a9a", brow: "#d8d8de" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#b58cff", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#c0243f", hair: { color: "#f2f2f6", style: "bob" }, glasses: true },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#f2f2f6" }, skin: "#f0c8a8", belly: true, shirt: { type: "suit", base: "#2a2f6a", tie: "#e0243f" }, pants: { base: "#2a2f6a" }, shoes: "#1c1c22",
    hair: { color: "#f2f2f6", style: "neat" }, mustache: "#f2f2f6", fedora: { color: "#1c1c22", band: "#e0243f" } },
  beard: { anime: { style: "man", iris: "#4a3420", brow: "#d8d8de" }, skin: "#ecc19b", gloves: "#9bff7a", shirt: { type: "tee", base: "#7be07a", stripe: "#ffffff" }, pants: { base: "#5a4a3a" }, shoes: "#8a5a3a", hair: { color: "#d8d8de", style: "long" }, mustache: "#d8d8de" },
  lopez: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", gloves: "#ff9a3a", shirt: { type: "hoodie", base: "#5a6a3a" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  lopezJ: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", shirt: { type: "tee", base: "#ffffff", stripe: "#1c1c22" }, pants: { base: "#ffffff" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  cousin: { glasses: true, fedora: { color: "#1c1c22", band: "#ffd23f" }, anime: { style: "man", iris: "#3a6a9a", brow: "#7a3a1c" }, skin: "#f0c8a8", shirt: { type: "suit", base: "#1c1c22", tie: "#ffd23f" }, pants: { base: "#1c1c22" }, shoes: "#ffd23f", hair: { color: "#7a3a1c", style: "neat" }, mustache: "#7a3a1c" },
  e1: { anime: { style: "girl", iris: "#3a7a5a", brow: "#c9a040" }, girl: true, gloves: GL[0], skin: SKIN[0], shirt: { type: "cute", base: "#ffd23f", accent: "#ffffff" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffb02e", style: "long" } },
  e2: { anime: { style: "man", iris: "#5a3420", brow: "#1d1b21" }, gloves: GL[1], skin: SKIN[3], shirt: { type: "tee", base: "#ff5a7a", stripe: "#ffffff" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "spiky" } },
  e3: { anime: { style: "man", iris: "#4a3420", brow: "#7a5a3a" }, gloves: GL[2], skin: SKIN[1], shirt: { type: "bomber", base: "#a05ad8", tee: "#ffffff", rib: "#ffd23f" }, pants: { base: "#3a3a44" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "fringe" } },
  e4: { anime: { style: "girl", iris: "#5a3a24", brow: "#2a2420" }, girl: true, gloves: GL[3], skin: SKIN[2], shirt: { type: "cardigan", base: "#2fd6b0", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#2a2420", style: "curly" } },
  e5: { anime: { style: "man", iris: "#3a6a9a", brow: "#c96a2a" }, gloves: GL[4], skin: SKIN[0], shirt: { type: "tee", base: "#3fc1ff", stripe: "#ffffff" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#f4f4f2", hair: { color: "#c96a2a", style: "swoop" }, freckles: true },
  e6: { anime: { style: "girl", iris: "#3a6a9a", brow: "#1d1b21" }, girl: true, gloves: GL[0], skin: SKIN[4], shirt: { type: "tee", base: "#ff8f3a", stripe: "#ffffff" }, pants: { base: "#ff6f9c" }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "bob" } },
  e7: { anime: { style: "man", iris: "#5a3420", brow: "#9a9aa2" }, gloves: GL[2], skin: SKIN[2], shirt: { type: "polo", base: "#7be07a", collar: "#ffffff" }, pants: { base: "#5a4a3a" }, shoes: "#3a2a20", hair: { color: "#9a9aa2", style: "short" }, belly: true, glasses: true },
  e8: { anime: { style: "girl", iris: "#6a4a2a", brow: "#7a3a1c" }, girl: true, gloves: GL[1], skin: SKIN[1], shirt: { type: "cute", base: "#b58cff", accent: "#ffffff" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" } },
};
// 16 more extras (data only): every wide shot needs a real crowd, one rig = one body per frame
{ const SHC = ["#ff5a7a", "#3fc1ff", "#ffd23f", "#7be07a", "#b58cff", "#ff8f3a", "#2fd6b0", "#ff6f9c"], HC = ["#1d1b21", "#7a3a1c", "#c96a2a", "#ffb02e", "#2a2420", "#9a9aa2", "#7a5a3a"], PC = ["#3a5fb0", "#2a2a30", "#6a6f8a", "#c8b48a", "#8fb0dc", "#5a4a3a", "#ff6f9c", "#3a3a44"];
  for (let i = 9; i <= 24; i++) { const girl = i % 2 === 0, hc = HC[(i * 3) % 7], base = SHC[(i * 5) % 8], ty = ["tee", "cute", "polo", "bomber", "cardigan"][i % 5];
    const shirt = ty === "tee" ? { type: "tee", base, stripe: "#ffffff" } : ty === "cute" ? { type: "cute", base, accent: "#ffffff" } : ty === "polo" ? { type: "polo", base, collar: "#ffffff" } : ty === "bomber" ? { type: "bomber", base, tee: "#ffffff", rib: "#ffd23f" } : { type: "cardigan", base, inner: "#ffffff" };
    const hair = girl ? ["long", "bob", "curly"][i % 3] : ["short", "spiky", "fringe", "swoop", "neat"][i % 5];
    OUT["e" + i] = { anime: { style: girl ? "girl" : "man", iris: ["#3a7a5a", "#5a3420", "#3a6a9a", "#4a3420"][i % 4], brow: hc }, girl, gloves: GL[i % 5], skin: SKIN[(i * 2) % 5], shirt, pants: { base: PC[(i * 3) % 8], denim: i % 3 === 0 }, shoes: i % 2 ? "#ffffff" : "#3a2a20", hair: { color: hc, style: hair }, ...(i % 7 === 0 ? { glasses: true } : {}), ...(i % 6 === 0 ? { freckles: true } : {}) }; } }
const CAST = Object.keys(OUT);
const CROWD = Array.from({ length: 24 }, (_, i) => "e" + (i + 1));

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

  // ======== BRISTLE'S SHOP (the clue: a giant toothbrush on the roof, EST. 1726, Mrs. Bristle in the door waving a cookie) ========
  W.shop = (() => { const g = new THREE.Group(); const wall = std("#7be0c8", { roughness: 0.8 }), trim = std("#ffffff", { roughness: 0.7 });
    const body = box(16, 11, 12, wall); body.position.y = 5.5; g.add(body);
    for (const sx of [-1, 1]) { const pil = box(0.9, 11, 0.9, trim); pil.position.set(sx * 8, 5.5, 6.1); g.add(pil); }
    const sh = new THREE.Shape(); sh.moveTo(-9.6, 0); sh.lineTo(0, 6.5); sh.lineTo(9.6, 0); sh.lineTo(-9.6, 0); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 13.4, bevelEnabled: false }), std("#ff5a7a", { roughness: 0.7 })); rf.position.set(0, 11, -6.7); g.add(rf);
    // the giant toothbrush on the roof (blue handle, white head, bristle pins), tilted 14 degrees
    const tb = new THREE.Group(); const hnd = box(1.5, 11, 1.1, std("#2f8fff", { roughness: 0.3 })); hnd.position.y = 5.5; tb.add(hnd); const hd = box(2.5, 4.6, 1.1, std("#ffffff", { roughness: 0.3 })); hd.position.y = 13.3; tb.add(hd);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const b = box(0.5, 0.9, 1.3, std(["#ffd23f", "#ff6f9c"][(i + j) % 2])); b.position.set(-0.55 + j * 1.1, 11.6 + i * 1.1, 1.1); tb.add(b); }
    tb.position.set(0, 15.2, 1.2); tb.rotation.z = -0.24; g.add(tb);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 3.6), new THREE.MeshBasicMaterial({ map: signT([["BRISTLE'S TOOTHBRUSHES", "#2f8fff", 78], ["EST. 1726", "#e0243f", 74]], "#fff8e0", "#e0243f", 1024, 256, 20) })); sg.position.set(0, 9.0, 6.12); g.add(sg);
    const door = box(4.4, 6.6, 0.2, std("#20242e")); door.position.set(0, 3.3, 6.04); g.add(door);     // dark open doorway
    const dframe = [[4.4, 0.5, 0, 6.85], [0.5, 6.6, -2.45, 3.3], [0.5, 6.6, 2.45, 3.3]]; for (const [w, h, x, y] of dframe) { const f = box(w, h, 0.5, trim); f.position.set(x, y, 6.2); g.add(f); }
    for (const sx of [-1, 1]) { const wn = box(4.2, 3.6, 0.2, std("#bfe8ff", { roughness: 0.2 })); wn.position.set(sx * 5.6, 4.6, 6.06); g.add(wn);
      for (let i = 0; i < 6; i++) { const t2 = box(0.28, 2.0, 0.2, std(["#ff6f9c", "#ffd23f", "#2f8fff", "#7be07a", "#b58cff", "#ff8f3a"][i])); t2.position.set(sx * 5.6 - 1.5 + i * 0.6, 4.1, 6.22); t2.rotation.z = 0.1 * (i - 2.5); g.add(t2); } }
    const aw = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.4, 3.6), new THREE.MeshStandardMaterial({ map: tex(256, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#ffffff" : "#e0243f"; c.fillRect(i * 32, 0, 32, h); } }), roughness: 0.8 })); aw.position.set(0, 7.0, 7.9); aw.rotation.x = 0.22; g.add(aw);
    const ch = box(1.6, 3.6, 1.6, std("#c96a4a")); ch.position.set(5.4, 15.4, -2); g.add(ch); return g; })();
  add(W.shop, 16, 0, -27, "shop");
  // rocking chair at the shop door (Mrs. Bristle sits in it); its runners rock in the shots
  W.chair = (() => { const g = new THREE.Group(); const wd = std("#a05a2a"); const seat = box(2.4, 0.3, 2.0, wd); seat.position.y = 1.5; g.add(seat); const back = box(2.4, 2.6, 0.25, wd); back.position.set(0, 2.9, -0.95); back.rotation.x = -0.18; g.add(back);
    for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 6, 20, Math.PI), wd); r.rotation.set(0, HP, Math.PI); r.scale.set(1, 0.5, 1); r.position.set(sx * 1.2, 0.8, 0); g.add(r); const l = box(0.18, 1.0, 0.18, wd); l.position.set(sx * 1.1, 1.0, 0.7); g.add(l); const l2 = l.clone(); l2.position.z = -0.7; g.add(l2); } return g; })();
  W.chairPivot = new THREE.Group(); W.chairPivot.add(W.chair); add(W.chairPivot, 22.5, 0.0, -19.0, "rocker");
  // the price board + the empty church
  W.church = (() => { const g = new THREE.Group(); const wall = std("#f4efe4", { roughness: 0.9 }); const body = box(13, 9, 10, wall); body.position.y = 4.5; g.add(body);
    const sh = new THREE.Shape(); sh.moveTo(-7.4, 0); sh.lineTo(0, 5.4); sh.lineTo(7.4, 0); sh.lineTo(-7.4, 0); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 11, bevelEnabled: false }), std("#7a5a8a", { roughness: 0.8 })); rf.position.set(0, 9, -5.5); g.add(rf);
    const tw = box(3.6, 6, 3.6, wall); tw.position.set(0, 12, -1); g.add(tw); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.8, 5, 4), std("#7a5a8a")); sp.position.set(0, 17.4, -1); sp.rotation.y = Math.PI / 4; g.add(sp);
    const kx = box(0.4, 2.6, 0.4, std("#ffd23f")); kx.position.set(0, 21.4, -1); g.add(kx); const kx2 = box(1.5, 0.4, 0.4, std("#ffd23f")); kx2.position.set(0, 21.8, -1); g.add(kx2);
    const dr = box(3.6, 5.6, 0.2, std("#5a3a22")); dr.position.set(0, 2.8, 5.05); g.add(dr); for (const a of [0.5, -0.5]) { const pl = box(4.4, 0.5, 0.15, std("#8a6a42")); pl.position.set(0, 2.8, 5.18); pl.rotation.z = a; g.add(pl); }
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.6), new THREE.MeshBasicMaterial({ map: signT([["FUNERALS", "#2a2a30", 110]], "#f8f0d8", "#7a5a8a", 512, 160, 14) })); sg.position.set(0, 7.2, 5.08); g.add(sg);
    const web = tex(128, 128, (c, w, h) => { c.strokeStyle = "rgba(235,235,240,0.95)"; c.lineWidth = 2; for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(w, i * h / 6); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(i * w / 6, h); c.stroke(); } for (let r = 1; r < 5; r++) { c.beginPath(); c.arc(0, 0, r * 26, 0, HP); c.stroke(); } });
    for (const [x, y, s] of [[-1.9, 5.6, 2.8], [1.9, 5.6, 2.8]]) { const wb = plane(s, s, web, { alpha: true, double: true }); wb.position.set(x, y, 5.2); wb.scale.x = x < 0 ? 1 : -1; g.add(wb); }
    return g; })();
  add(W.church, -52, 0, -6, "church"); W.church.rotation.y = 0.5;
  W.tumble = (() => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(1.0 + i * 0.12, 0.07, 6, 18), std("#b58a4a")); t.rotation.set(i * 1.1, i * 0.7, i * 0.3); g.add(t); } return g; })(); W.tumble.visible = false; room.add(hide(shadowed(W.tumble)));

  // ======== THE ROCK GUY'S BOULDER + the 1996 calendar ========
  W.rock = (() => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), std("#9aa0ac", { roughness: 0.22, metalness: 0.1 })); m.scale.set(2.6, 2.1, 2.3); m.position.y = 1.6; g.add(m);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 8), std("#e8ecf4", { roughness: 0.05, metalness: 0.3, emissive: "#9aa6c0", emissiveIntensity: 0.4 })); sh.scale.set(1.4, 0.7, 1.2); sh.position.set(0.1, 3.4, 0.5); g.add(sh);   // polished to a shine
    return g; })(); add(W.rock, -36, 0, 46, "rock");
  W.cal = (() => { const t = tex(256, 320, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0243f"; g.fillRect(0, 0, w, 90); txt(g, "JANUARY", w / 2, 46, 58); txt(g, "1996", w / 2, 190, 110, "#2a2a30"); g.strokeStyle = "rgba(120,120,130,0.6)"; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(w, 0); g.lineTo(w - 60 - i * 6, 30 + i * 22); g.stroke(); } });
    const p = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4, 0.1), [std("#ffffff"), std("#ffffff"), std("#ffffff"), std("#ffffff"), new THREE.MeshBasicMaterial({ map: t }), std("#ffffff")]); b.position.y = 6; p.add(b); const post = box(0.3, 4.2, 0.3, std("#8a5a2a")); post.position.set(0, 2.1, -0.2); p.add(post); return p; })(); W.cal.visible = false; room.add(hide(shadowed(W.cal)));
  W.webs = plane(4, 4, tex(128, 128, (c, w, h) => { c.strokeStyle = "rgba(240,240,245,0.95)"; c.lineWidth = 2; for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(w, i * h / 6); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(i * w / 6, h); c.stroke(); } for (let r = 1; r < 5; r++) { c.beginPath(); c.arc(0, 0, r * 26, 0, HP); c.stroke(); } }), { alpha: true, double: true }); W.webs.visible = false; room.add(hide(W.webs));

  // ======== GRANDMA'S PORTRAIT (painted: young, apron, cookie, the wink) + speech bubble + the RECIPE stone ========
  W.portraitT = tex(320, 400, (g, w, h) => { g.fillStyle = "#ffe9b8"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd6e6"; g.beginPath(); g.arc(w * 0.5, h * 0.4, w * 0.5, 0, 7); g.fill();
    g.fillStyle = "#fff8ea"; g.beginPath(); g.moveTo(w * 0.12, h); g.lineTo(w * 0.2, h * 0.68); g.lineTo(w * 0.8, h * 0.68); g.lineTo(w * 0.88, h); g.fill(); g.fillStyle = "#e0243f"; g.fillRect(w * 0.36, h * 0.68, w * 0.28, h * 0.05);
    g.fillStyle = "#ffffff"; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(w * (0.28 + (i * 0.11) % 0.5), h * (0.8 + (i % 3) * 0.05), 5, 0, 7); g.fill(); }
    g.fillStyle = "#7a4a2a"; g.beginPath(); g.ellipse(w * 0.5, h * 0.34, w * 0.27, h * 0.2, 0, 0, 7); g.fill(); g.fillRect(w * 0.23, h * 0.34, w * 0.1, h * 0.2); g.fillRect(w * 0.67, h * 0.34, w * 0.1, h * 0.2);
    g.fillStyle = "#f6d2b0"; g.beginPath(); g.ellipse(w * 0.5, h * 0.42, w * 0.2, h * 0.17, 0, 0, 7); g.fill(); g.fillStyle = "#7a4a2a"; g.beginPath(); g.ellipse(w * 0.5, h * 0.3, w * 0.22, h * 0.09, 0, 0, 7); g.fill();
    g.strokeStyle = "#2a2020"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.arc(w * 0.4, h * 0.42, 14, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.fillStyle = "#2a2020"; g.beginPath(); g.arc(w * 0.6, h * 0.42, 11, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(w * 0.6 + 3, h * 0.42 - 3, 3.5, 0, 7); g.fill();   // the WINK (left eye shut)
    g.fillStyle = "#ff9ab0"; g.beginPath(); g.arc(w * 0.33, h * 0.5, 11, 0, 7); g.arc(w * 0.67, h * 0.5, 11, 0, 7); g.fill(); g.strokeStyle = "#c0505f"; g.lineWidth = 6; g.beginPath(); g.arc(w * 0.5, h * 0.5, 17, 0.2, Math.PI - 0.2); g.stroke();
    g.fillStyle = "#c98d4c"; g.beginPath(); g.arc(w * 0.82, h * 0.58, 34, 0, 7); g.fill(); g.fillStyle = "#6a3a1c"; for (const [x, y] of [[0.8, 0.56], [0.85, 0.6], [0.79, 0.62], [0.84, 0.54]]) { g.beginPath(); g.arc(w * x, h * y, 5, 0, 7); g.fill(); } });
  W.portrait = (() => { const g = new THREE.Group(); const gold = std("#ffcf3a", { metalness: 0.5, roughness: 0.3 }); const fr = box(5.6, 7.0, 0.5, gold); fr.position.y = 4.5; g.add(fr); const cv = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6.0), new THREE.MeshBasicMaterial({ map: W.portraitT })); cv.position.set(0, 4.5, 0.28); g.add(cv);
    for (const s of [-1, 1]) { const l = box(0.3, 5.0, 0.3, std("#8a5a2a")); l.position.set(s * 2.2, 2.5, -0.5); l.rotation.z = s * 0.1; g.add(l); } return g; })(); W.portrait.visible = false; room.add(hide(shadowed(W.portrait)));
  W.bubble = (s1, s2) => { const t = tex(512, 256, (g, w, h) => { g.fillStyle = "#ffffff"; g.strokeStyle = "#2a2a30"; g.lineWidth = 10; g.beginPath(); g.roundRect(14, 14, w - 28, h - 70, 40); g.fill(); g.stroke(); g.beginPath(); g.moveTo(w * 0.2, h - 58); g.lineTo(w * 0.12, h - 8); g.lineTo(w * 0.34, h - 58); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(w * 0.205, h - 66, w * 0.13, 12);
    txt(g, s1, w / 2, (h - 70) * (s2 ? 0.34 : 0.5) + 14, 64, "#2a2a30"); if (s2) txt(g, s2, w / 2, (h - 70) * 0.74 + 14, 64, "#e0243f"); }); const p = plane(5.2, 2.6, t, { alpha: true, double: true }); p.visible = false; room.add(hide(p)); return p; };
  W.bub1 = W.bubble("USE A", "TOOTHBRUSH"); W.bub2 = W.bubble("IT GETS IN", "THE CRACKS");
  W.recipe = (() => { const g = new THREE.Group(); const t = stoneTexFor((c, w, h) => { c.fillStyle = "#d89a52"; c.beginPath(); c.arc(w / 2, h * 0.36, 40, 0, 7); c.fill(); c.strokeStyle = "#a8682a"; c.lineWidth = 5; c.stroke(); c.fillStyle = "#5a3a1a"; for (const [x, y] of [[-12, -14], [14, -8], [-4, 10], [16, 16], [-20, 6]]) { c.beginPath(); c.arc(w / 2 + x, h * 0.36 + y, 6, 0, 7); c.fill(); } txt(c, "RECIPE", w / 2, h * 0.66, 38, "#8a5a2a"); txt(c, "INSIDE", w / 2, h * 0.78, 30, "#566050"); });
    const m = new THREE.Mesh(stoneGeo, [new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), std("#a3a698")]); g.add(m); g.scale.set(1.15, 1.15, 1.15); return g; })(); add(W.recipe, 17, 0, 16, "recipestone");

  // ======== DOGS (a blocky dog with a toothbrush in its mouth; the tail wags) + a tiny cap for kids is just a scaled character ========
  W.dogs = [0, 1, 2, 3].map((i) => { const g = new THREE.Group(); const c = ["#e0a040", "#8a5a3a", "#f2f2ee", "#3a3a44"][i], m = std(c, { roughness: 0.8 }), dk = std(["#a8702a", "#5a3a22", "#c8c8c0", "#1c1c22"][i], { roughness: 0.8 });
    const body = box(2.8, 1.5, 1.2, m); body.position.y = 1.9; g.add(body); const hd = new THREE.Group(); hd.position.set(1.8, 2.6, 0); const head = box(1.2, 1.1, 1.0, m); hd.add(head); const sn = box(0.7, 0.55, 0.6, dk); sn.position.set(0.8, -0.2, 0); hd.add(sn); const ns = box(0.2, 0.2, 0.2, std("#1c1c22")); ns.position.set(1.18, -0.05, 0); hd.add(ns);
    for (const s of [-1, 1]) { const ear = box(0.3, 0.8, 0.3, dk); ear.position.set(-0.1, 0.3, s * 0.55); ear.rotation.x = s * 0.3; hd.add(ear); const eye = box(0.14, 0.2, 0.1, std("#1c1c22")); eye.position.set(0.58, 0.18, s * 0.3); hd.add(eye); } g.add(hd);
    const tail = box(1.2, 0.3, 0.3, dk); tail.position.set(-1.4, 2.5, 0); tail.geometry.translate(-0.5, 0, 0); g.add(tail); g.userData.tail = tail; g.userData.head = hd;
    const legs = []; for (const [x, z] of [[1.0, 0.4], [1.0, -0.4], [-1.0, 0.4], [-1.0, -0.4]]) { const l = box(0.4, 1.2, 0.4, dk); l.geometry.translate(0, -0.6, 0); l.position.set(x, 1.3, z); g.add(l); legs.push(l); } g.userData.legs = legs;
    const tbr = new THREE.Group(); const hd2 = box(1.3, 0.2, 0.2, std(["#ff6f9c", "#2f8fff", "#7be07a", "#ffd23f"][i])); tbr.add(hd2); const bs = box(0.5, 0.2, 0.24, std("#ffffff")); bs.position.set(0.8, 0.0, 0); tbr.add(bs); tbr.position.set(1.0, -0.38, 0); sn.add(tbr);
    g.visible = false; named(g, "dog"); shadowed(g); scene.add(g); return g; });

  // ======== HELD PROPS: origin = bottom of the grip, grip along +y (H.hold). Toothbrushes are oversized (3.4 long) so they read at the size they appear on screen (MISTAKES D3) ========
  const held = (fn) => { const g = new THREE.Group(); fn(g); g.visible = false; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(g); return g; };
  // a brush (2.6 long): the grip (y 0..0.8) in the fist, a thin handle (0.8..1.5), the head plate (1.5..2.6); the bristles stick out along +x. pins: 0 = a full bristle block, n = n loose pins, -1 = bald
  const brushPart = (col, pins, name) => held((g) => { const gr = box(0.36, 0.8, 0.26, std(col, { roughness: 0.4 })); gr.position.y = 0.4; gr.userData.grip = true; g.add(gr);
    const tl = box(0.26, 0.8, 0.2, std(col, { roughness: 0.4 })); tl.position.y = 1.15; g.add(tl); const hd = box(0.3, 1.1, 0.34, std("#ffffff", { roughness: 0.4 })); hd.position.set(0, 2.05, 0); g.add(hd);
    if (pins === 0) { const bs = box(0.5, 1.0, 0.3, std("#7be0ff", { roughness: 0.9 })); bs.position.set(0.4, 2.05, 0); g.add(bs); for (let i = 0; i < 4; i++) { const t = box(0.5, 0.05, 0.32, std("#ffffff")); t.position.set(0.4, 1.7 + i * 0.25, 0); g.add(t); } }
    else for (let i = 0; i < pins; i++) { const p = box(0.66, 0.2, 0.2, std(["#ffd23f", "#ff6f9c", "#7be07a"][i % 3], { roughness: 0.6 })); p.position.set(0.48, 1.75 + i * 0.38, 0); g.add(p); }
    if (name) named(g, name); });
  W.brushes = ["#ff5a7a", "#2f8fff", "#ffd23f", "#7be07a", "#b58cff", "#ff8f3a", "#3fd6e0", "#ff6f9c"].flatMap((c) => [brushPart(c, 0), brushPart(c, 0), brushPart(c, 0)]);   // 24 crowd brushes
  W.bald = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => brushPart(["#ff5a7a", "#2f8fff", "#ffd23f", "#7be07a", "#b58cff", "#ff8f3a"][i % 6], -1));   // bald (pins = -1): the head plate only
  W.hexbrush = brushPart("#2f8fff", 3, "hexbrush");
  // Larry, Barry and Gary: name tags on the 3 pins (a canvas sprite plane each), shown by the macro shots
  W.tags = ["LARRY", "BARRY", "GARY"].map((n, i) => { const p = plane(2.4, 0.8, tex(256, 90, (g, w, h) => { g.fillStyle = "#ffffff"; g.strokeStyle = ["#e0b000", "#e0245f", "#2fa84a"][i]; g.lineWidth = 8; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 18); g.fill(); g.stroke(); txt(g, n, w / 2, h / 2 + 3, 54, "#2a2a30"); }), { alpha: true, double: true }); p.visible = false; scene.add(p); return p; });
  W.electric = held((g) => { const gr = box(0.7, 0.9, 0.5, std("#ffffff", { roughness: 0.3 })); gr.position.y = 0.45; gr.userData.grip = true; g.add(gr); const bd = box(0.7, 1.6, 0.5, std("#ffffff", { roughness: 0.3 })); bd.position.y = 1.7; g.add(bd);
    const bt = box(0.3, 0.3, 0.14, std("#e0243f")); bt.position.set(0, 1.5, 0.3); g.add(bt); const band = box(0.74, 0.3, 0.54, std("#2fb8c8")); band.position.y = 2.5; g.add(band); const nk = box(0.4, 0.8, 0.4, std("#ffffff")); nk.position.set(0, 3.05, 0); g.add(nk); const hd = box(0.5, 1.3, 0.4, std("#ffffff")); hd.position.set(0, 3.9, 0); g.add(hd);
    const bs = box(0.55, 1.2, 0.34, std("#ff5a7a")); bs.position.set(0.45, 3.9, 0); g.add(bs); named(g, "electric"); }); W.electric.userData.tip = [0.73, 3.9, 0];
  W.plug = held((g) => { const gr = box(0.4, 0.4, 0.4, std("#2a2a30")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr); for (const s of [-1, 1]) { const p = box(0.08, 0.4, 0.08, std("#c0c4cc", { metalness: 0.7 })); p.position.set(s * 0.12, 0.6, 0); g.add(p); } });
  W.hairbrush = held((g) => { const gr = box(0.3, 1.0, 0.26, std("#8a4a2a", { roughness: 0.4 })); gr.position.y = 0.5; gr.userData.grip = true; g.add(gr); const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.32, 20), std("#d83a8a", { roughness: 0.5 })); pad.scale.set(0.8, 1, 1.25); pad.rotation.x = HP; pad.position.set(0, 1.95, 0); g.add(pad);
    for (let i = 0; i < 14; i++) { const p = box(0.07, 0.07, 0.34, std("#ffffff")); p.position.set(-0.5 + (i % 5) * 0.25, 1.65 + Math.floor(i / 5) * 0.3, 0.33); g.add(p); } const jm = sph(0.16, std("#ffd23f", { metalness: 0.7, roughness: 0.2 }), 8); jm.position.set(0, 2.7, 0); g.add(jm); named(g, "hairbrush"); });
  W.cookie = held((g) => { const gr = box(0.3, 0.5, 0.26, std("#fff4d6")); gr.position.y = 0.25; gr.userData.grip = true; g.add(gr); const c = cyl(0.95, 0.95, 0.22, std("#d89a52", { roughness: 0.9 }), 24); c.rotation.x = HP; c.position.set(0, 1.55, 0.2); g.add(c);
    for (const [x, y] of [[-0.3, 0.2], [0.35, 0.3], [0.05, -0.25], [-0.45, -0.2], [0.4, -0.15], [0.0, 0.5]]) { const ch = box(0.2, 0.2, 0.1, std("#4a2a14")); ch.position.set(x, 1.55 + y, 0.33); ch.rotation.z = x * 4; g.add(ch); } named(g, "cookie"); });
  W.cookies = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => { const g = new THREE.Group(); const c = cyl(0.6, 0.6, 0.16, std("#d89a52", { roughness: 0.9 }), 20); g.add(c); for (let i = 0; i < 4; i++) { const ch = box(0.14, 0.05, 0.14, std("#4a2a14")); ch.position.set(Math.cos(i * 1.7) * 0.25, 0.1, Math.sin(i * 1.7) * 0.25); g.add(ch); } g.visible = false; shadowed(g); scene.add(g); return g; });
  W.washer = held((g) => { const gr = box(0.4, 0.9, 0.34, std("#ffd23f")); gr.position.y = 0.45; gr.userData.grip = true; g.add(gr); const gun = box(0.5, 0.7, 2.2, std("#ffd23f", { roughness: 0.4 })); gun.position.set(0, 1.2, 0.8); g.add(gun); const nz = cyl(0.12, 0.2, 1.6, std("#8a909c", { metalness: 0.6 }), 10); nz.rotation.x = HP; nz.position.set(0, 1.4, 2.4); g.add(nz);
    for (let i = 0; i < 7; i++) { const h = box(0.2, 0.2, 0.9, std("#2a6fd6")); h.position.set(0, 0.2 - i * 0.05, -0.3 - i * 0.8); h.rotation.y = Math.sin(i) * 0.3; g.add(h); } named(g, "washer"); });
  W.extinguisher = held((g) => { const gr = box(0.3, 0.6, 0.26, std("#2a2a30")); gr.position.y = 0.3; gr.userData.grip = true; g.add(gr); const bd = cyl(0.46, 0.46, 1.8, std("#e0243f", { roughness: 0.4 }), 14); bd.position.y = 1.5; g.add(bd); const nk = cyl(0.2, 0.2, 0.3, std("#2a2a30"), 10); nk.position.y = 2.55; g.add(nk); const hs = box(0.1, 0.1, 1.0, std("#2a2a30")); hs.position.set(0, 2.7, 0.5); g.add(hs); named(g, "extinguisher"); });
  W.mega = held((g) => { const gr = box(0.2, 0.5, 0.2, std("#2a2a30")); gr.position.y = 0.25; gr.userData.grip = true; g.add(gr); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.18, 1.4, 16, 1, true), std("#ffffff", { side: THREE.DoubleSide })); c.rotation.x = HP; c.position.set(0, 0.6, 0.6); g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 6, 20), std("#e0243f")); r.position.set(0, 0.6, 1.3); g.add(r); });
  W.shovel = held((g) => { const gr = box(0.3, 1.0, 0.26, std("#8a4a2a")); gr.position.y = 0.5; gr.userData.grip = true; g.add(gr); const sh = box(0.22, 3.0, 0.22, std("#a05a2a")); sh.position.y = 2.2; g.add(sh); const bl = box(1.3, 1.6, 0.14, std("#c0c4cc", { metalness: 0.6, roughness: 0.3 })); bl.position.set(0, 4.3, 0); g.add(bl); const gr2 = box(0.7, 0.2, 0.28, std("#8a4a2a")); gr2.position.y = 3.7; g.add(gr2); named(g, "shovel"); });
  W.tea = held((g) => { const gr = box(0.2, 0.3, 0.2, std("#ffffff")); gr.position.y = 0.15; gr.userData.grip = true; g.add(gr); const c = cyl(0.32, 0.26, 0.5, std("#ffffff", { roughness: 0.3 }), 14); c.position.y = 0.55; g.add(c); const t = cyl(0.28, 0.28, 0.04, std("#8a4a1c"), 14); t.position.y = 0.78; g.add(t); });

  // ======== STEVE (Ep24's pea-sized tomato, big cartoon eyes). squash(k): 1 = round, 0 = flat as a coin ========
  W.steve = (() => { const g = new THREE.Group(); const b = sph(0.3, std("#e8261c", { roughness: 0.3 }), 24); b.position.y = 0.3; g.add(b); W.steveBody = b;
    for (let i = 0; i < 5; i++) { const l = box(0.06, 0.03, 0.2, std("#2fb22f")); const a = i / 5 * TAU; l.position.set(Math.cos(a) * 0.08, 0.6, Math.sin(a) * 0.08); l.rotation.y = -a; g.add(l); } const stem = cyl(0.025, 0.03, 0.1, std("#2f8a2f"), 6); stem.position.y = 0.64; g.add(stem);
    const eyes = new THREE.Group(); eyes.position.set(0, 0.36, 0.22); g.add(eyes); W.steveEyes = eyes; W.stevePup = [];
    for (const s of [-1, 1]) { const e = sph(0.1, std("#ffffff", { roughness: 0.2 }), 14); e.position.set(s * 0.1, 0, 0); e.scale.z = 0.6; eyes.add(e); const p = sph(0.055, std("#1c1c22", { roughness: 0.2 }), 12); p.position.set(s * 0.1, -0.01, 0.06); eyes.add(p); W.stevePup.push(p); const hl = sph(0.018, std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.5 }), 8); hl.position.set(s * 0.1 + 0.025, 0.025, 0.085); eyes.add(hl); }
    W.steveShut = new THREE.Group(); for (const s of [-1, 1]) { const c = box(0.15, 0.025, 0.02, std("#1c1c22")); c.position.set(s * 0.1, 0.36, 0.29); W.steveShut.add(c); } g.add(W.steveShut);
    W.steveBrows = new THREE.Group(); for (const s of [-1, 1]) { const c = box(0.13, 0.03, 0.02, std("#1c1c22")); c.position.set(s * 0.1, 0.5, 0.25); c.rotation.z = s * -0.45; W.steveBrows.add(c); } g.add(W.steveBrows);
    W.steveMoss = new THREE.Group(); for (let i = 0; i < 6; i++) { const m = sph(0.07, std("#3f9a30", { roughness: 1 }), 6); m.position.set(Math.cos(i * 1.4) * 0.2, 0.42 + (i % 3) * 0.08, Math.sin(i * 1.4) * 0.2); W.steveMoss.add(m); } W.steveMoss.visible = false; g.add(W.steveMoss);
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.userData.name = "steve"; } }); return g; })(); W.steve.visible = false; room.add(W.steve);
  // ======== FX POOL: small cubes for dirt, bristles, sparkles, crumbs, spray, fire (positions are analytic, deterministic: shots call bits()/snow()) ========
  W.fxKinds = { dirt: ["#7a5a3a", 0.42], bristle: ["#ffffff", 0.3], spark: ["#ffe45a", 0.3], crumb: ["#c98d4c", 0.3], spray: ["#3fb4ff", 0.42], fire: ["#ff8a1f", 0.55], smoke: ["#555560", 0.7], moss: ["#5fae3a", 0.4], confetti: ["#ff5a7a", 0.3] };
  W.fx = {};
  for (const [k, [col, sz]] of Object.entries(W.fxKinds)) { W.fx[k] = []; for (let i = 0; i < (k === "bristle" ? 160 : 48); i++) { const m = box(sz, sz, sz, new THREE.MeshStandardMaterial({ color: col, roughness: 0.7, emissive: k === "spark" || k === "fire" ? col : "#000000", emissiveIntensity: k === "spark" ? 0.9 : k === "fire" ? 0.8 : 0 })); m.visible = false; m.castShadow = false; hide(m); scene.add(m); W.fx[k].push(m); } }
  W.rockSign = (() => { const g = new THREE.Group(); const post = box(0.3, 2.6, 0.3, std("#8a5a2a")); post.position.y = 1.3; g.add(post); const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.5), new THREE.MeshBasicMaterial({ map: signT([["ROCK", "#2a2a30", 150]], "#fff8e0", "#8a5a2a", 512, 240, 18) })); pl.position.set(0, 3.0, 0.2); g.add(pl); return g; })(); add(W.rockSign, -41.2, 0, 50.5, "rocksign");
  W.crack = (() => { const t = tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = "#2a1a10"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(w * 0.5, 4); for (const [x, y] of [[0.42, 0.14], [0.55, 0.28], [0.4, 0.42], [0.56, 0.56], [0.46, 0.7], [0.54, 0.86], [0.5, 1.0]]) g.lineTo(w * x, h * y); g.stroke();
      g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.55, h * 0.28); g.lineTo(w * 0.74, h * 0.34); g.moveTo(w * 0.4, h * 0.42); g.lineTo(w * 0.22, h * 0.5); g.stroke(); g.fillStyle = "#6a4a2a"; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(w * (0.44 + ((i * 37) % 14) / 70), h * (0.08 + i * 0.065), 6 + (i % 3) * 2, 0, 7); g.fill(); } g.fillStyle = "#5fae3a"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(w * (0.3 + ((i * 53) % 40) / 100), h * (0.1 + i * 0.1), 7, 0, 7); g.fill(); } });
    const p = plane(2.6, 2.6, t, { alpha: true }); p.visible = false; room.add(hide(p)); return p; })();

  // ======== SET PIECES for the middle of the story (room-local; interiors far away at OX/OZ) ========
  const room3 = (w, d, hgt, wall, floor, trim = "#ffffff") => { const g = new THREE.Group(); const fl = box(w, 0.4, d, std(floor, { roughness: 0.6 })); fl.position.y = -0.2; g.add(fl);
    const bk = box(w, hgt, 0.5, std(wall, { roughness: 0.9 })); bk.position.set(0, hgt / 2, -d / 2); g.add(bk); for (const s of [-1, 1]) { const sd = box(0.5, hgt, d, std(wall, { roughness: 0.9 })); sd.position.set(s * w / 2, hgt / 2, 0); g.add(sd); }
    const bb = box(w - 0.6, 0.7, 0.2, std(trim)); bb.position.set(0, 0.35, -d / 2 + 0.35); g.add(bb); return g; };
  const wallpaper = (w, h, draw) => plane(w, h, tex(512, Math.round(512 * h / w), draw));

  // ---- Mom's kitchen (800, 1500): back wall of tiles, window, fridge, counter, the oven with its window glowing ----
  W.kitchen = (() => { const g = room3(30, 18, 14, "#ffe29a", "#e8b86a"); const wp = wallpaper(29.4, 13.4, (c, w, h) => { c.fillStyle = "#fff3c4"; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) for (let j = 0; j < 7; j++) { c.fillStyle = (i + j) % 2 ? "#ffd86a" : "#fff3c4"; c.fillRect(i * w / 14, j * h / 7, w / 14, h / 7); } }); wp.position.set(0, 7, -8.72); g.add(wp);
    const win = new THREE.Group(); const fr = box(7.4, 5.4, 0.3, std("#ffffff")); win.add(fr); const gl = plane(6.6, 4.6, tex(128, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7cc8ff"); gr.addColorStop(1, "#d8f0ff"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = "#ffe45a"; c.beginPath(); c.arc(w * 0.75, h * 0.3, 14, 0, 7); c.fill(); })); gl.position.z = 0.17; win.add(gl); win.position.set(-1.5, 8.6, -8.5); g.add(win);
    const fridge = box(3.6, 8.6, 3.4, std("#ffffff", { roughness: 0.3 })); fridge.position.set(-12.6, 4.3, -6.8); g.add(fridge); const fh = box(0.2, 2.2, 0.3, std("#566050")); fh.position.set(-10.7, 5.4, -5.0); g.add(fh);
    const ct = box(10, 3.6, 3.6, std("#ff9ec4")); ct.position.set(-6.4, 1.8, -7.0); g.add(ct); const ctt = box(10.4, 0.35, 3.9, std("#ffffff")); ctt.position.set(-6.4, 3.75, -7.0); g.add(ctt); const bowl = cyl(1.2, 0.8, 1.0, std("#7be0ff"), 16); bowl.position.set(-8.2, 4.4, -7.0); g.add(bowl); const sp = box(0.18, 1.8, 0.18, std("#c98d4c")); sp.position.set(-8.0, 5.3, -7.0); sp.rotation.z = 0.4; g.add(sp);
    const ov = box(6.2, 5.0, 3.8, std("#3a3f4c", { roughness: 0.4 })); ov.position.set(4.6, 2.5, -6.8); g.add(ov); const ow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), new THREE.MeshBasicMaterial({ color: "#ff9a2a" })); ow.position.set(4.6, 2.6, -4.88); g.add(ow); W.ovenWin = ow;
    const hd = box(6.8, 2.4, 4.0, std("#c0c4cc", { metalness: 0.5, roughness: 0.4 })); hd.position.set(4.6, 9.4, -6.9); g.add(hd); for (let i = 0; i < 4; i++) { const kn = cyl(0.26, 0.26, 0.3, std("#ffffff"), 10); kn.rotation.x = HP; kn.position.set(2.5 + i * 1.4, 4.35, -4.8); g.add(kn); }
    const rug = cyl(5.5, 5.5, 0.06, std("#7be0ff"), 28); rug.position.set(0, 0.03, -1.0); g.add(rug); return g; })(); add(W.kitchen, OX + 200, 0, OZ, "kitchen");
  W.kit = (x, y, z) => [OX + 200 + x, y, OZ + z];       // room-local point in the kitchen

  // ---- Hex's room (600, 1500): bed against the back wall, nightstand with the lamp + the cup, the gold frame ----
  W.bedroom = (() => { const g = room3(26, 16, 13, "#8fd0ff", "#c98d4c"); const wp = wallpaper(25.4, 12.4, (c, w, h) => { c.fillStyle = "#a8dcff"; c.fillRect(0, 0, w, h); c.fillStyle = "#8fd0ff"; for (let i = 0; i < 12; i += 2) c.fillRect(i * w / 12, 0, w / 12, h); c.fillStyle = "#fff"; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(((i * 53) % 100) / 100 * w, ((i * 37) % 60) / 100 * h + 20, 5, 0, 7); c.fill(); } }); wp.position.set(0, 6.5, -7.72); g.add(wp);
    const fr = box(8.8, 1.2, 11.6, std("#8a5a2a")); fr.position.set(-4.5, 0.6, -2.0); g.add(fr); const ms = box(8.2, 1.4, 11.0, std("#ffffff", { roughness: 0.9 })); ms.position.set(-4.5, 1.9, -2.0); g.add(ms); const hb = box(8.8, 4.6, 0.5, std("#8a5a2a")); hb.position.set(-4.5, 3.0, -7.6); g.add(hb);
    const bl = box(8.4, 1.7, 7.8, std("#ff8f3a", { roughness: 0.9 })); bl.position.set(-4.5, 3.45, 0.8); g.add(bl); const pl = box(3.4, 0.9, 2.2, std("#ffffff", { roughness: 0.9 })); pl.position.set(-4.5, 3.1, -5.8); g.add(pl); W.pillowY = 3.55;
    const ns = box(3.2, 3.6, 3.0, std("#a05a2a")); ns.position.set(2.2, 1.8, -6.2); g.add(ns); const lb = cyl(0.8, 1.1, 0.5, std("#2a2a30"), 14); lb.position.set(3.2, 3.85, -6.4); g.add(lb); const sh = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.5, 14, 1, true), new THREE.MeshStandardMaterial({ color: "#ffd890", emissive: "#ffb040", emissiveIntensity: 1.3, side: THREE.DoubleSide })); sh.position.set(3.2, 5.4, -6.4); g.add(sh);
    W.cup = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.7, 1.7, 16, 1, true), new THREE.MeshStandardMaterial({ color: "#bfe8ff", transparent: true, opacity: 0.45, side: THREE.DoubleSide })); W.cup.position.set(1.4, 4.45, -5.6); g.add(W.cup); const cb = cyl(0.7, 0.7, 0.08, std("#bfe8ff"), 16); cb.position.set(1.4, 3.64, -5.6); g.add(cb);
    const rug = cyl(4.6, 4.6, 0.06, std("#ff6f9c"), 28); rug.position.set(3.5, 0.03, 1.0); g.add(rug); return g; })(); add(W.bedroom, OX, 0, OZ, "bedroom");
  W.bed = (x, y, z) => [OX + x, y, OZ + z];
  W.garyFrame = (() => { const g = new THREE.Group(); const gold = std("#ffcf3a", { metalness: 0.5, roughness: 0.3 }); const fr = box(3.4, 4.4, 0.4, gold); g.add(fr); const bg = plane(2.8, 3.8, tex(128, 160, (c, w, h) => { c.fillStyle = "#fff8e8"; c.fillRect(0, 0, w, h); txt(c, "GARY", w / 2, h * 0.86, 30, "#2a2a30"); })); bg.position.z = 0.22; g.add(bg);
    const pin = box(0.28, 1.7, 0.2, std("#7be07a", { roughness: 0.6 })); pin.position.set(0, 0.3, 0.32); g.add(pin); g.position.set(7.2, 7.4, -7.4); W.bedroom.add(g); return g; })();

  // ---- the shop counter (1000, 1500): shelves of brushes, the counter, the cookie jar ----
  W.counter = (() => { const g = room3(28, 16, 14, "#7be0c8", "#f4e4b8"); for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) { const b = box(0.4, 2.0, 0.4, std(["#ff6f9c", "#2f8fff", "#ffd23f", "#7be07a", "#b58cff", "#ff8f3a"][(i + r) % 6])); b.position.set(-11.2 + i * 1.32, 6.4 + r * 2.5, -7.2); g.add(b); const hh = box(0.7, 0.5, 0.4, std("#ffffff")); hh.position.set(-11.2 + i * 1.32, 7.6 + r * 2.5, -7.2); g.add(hh); }
    for (let r = 0; r < 3; r++) { const sf = box(26, 0.3, 1.2, std("#ffffff")); sf.position.set(0, 5.3 + r * 2.5, -7.1); g.add(sf); }
    const cnt = box(15, 2.8, 3.4, std("#fff8ea")); cnt.position.set(0, 1.4, -1.4); g.add(cnt); const ctop = box(15.6, 0.4, 3.9, std("#e0243f")); ctop.position.set(0, 3.0, -1.4); g.add(ctop);
    W.jar = new THREE.Group(); const gl = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 2.6, 18, 1, true), new THREE.MeshStandardMaterial({ color: "#d8f4ff", transparent: true, opacity: 0.35, side: THREE.DoubleSide })); gl.position.y = 1.3; W.jar.add(gl); for (let i = 0; i < 6; i++) { const ck = cyl(0.8, 0.8, 0.22, std("#d89a52", { roughness: 0.9 }), 14); ck.position.set(Math.cos(i * 2.1) * 0.35, 0.3 + i * 0.32, Math.sin(i * 2.1) * 0.3); W.jar.add(ck); } const lid = cyl(1.4, 1.4, 0.3, std("#e0243f"), 18); lid.position.y = 2.8; W.jar.add(lid); W.jar.position.set(4.6, 3.2, -1.4); g.add(W.jar);
    const bell = cyl(0.5, 0.7, 0.5, std("#ffd23f", { metalness: 0.6, roughness: 0.3 }), 14); bell.position.set(-3.0, 3.4, -1.0); g.add(bell); return g; })(); add(W.counter, OX + 400, 0, OZ, "counter");
  W.cnt = (x, y, z) => [OX + 400 + x, y, OZ + z];

  // ---- the price board, the jail, the hairbrush cushion, the three washed stones, the stack of 40 brushes ----
  W.priceT = tex(512, 336, (c, w, h) => { c.fillStyle = "#2f6a4a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#e8d8b0"; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); txt(c, "TOOTHBRUSH", w / 2, h * 0.24, 76, "#ffffff"); c.fillStyle = "#ffd23f"; c.fillRect(w * 0.18, h * 0.43, w * 0.64, 7); txt(c, "= 1 WEEK'S", w / 2, h * 0.61, 70, "#ffd23f"); txt(c, "PAY", w / 2, h * 0.84, 80, "#ffd23f"); });
  W.priceBoard = board(10.6, 7, W.priceT, 9, 0, 22, 0, true, room, "board");
  W.jail = (() => { const g = new THREE.Group(); const wl = std("#566050", { roughness: 0.8 }); const bk = box(12, 8, 0.6, wl); bk.position.set(0, 4, -4); g.add(bk); for (const s of [-1, 1]) { const sd = box(0.6, 8, 8, wl); sd.position.set(s * 6, 4, 0); g.add(sd); } const rf = box(13, 0.8, 9, std("#5a5a6a")); rf.position.y = 8.2; g.add(rf);
    const bar = std("#2a2a30", { metalness: 0.5, roughness: 0.4 }); W.jailBars = new THREE.Group(); g.add(W.jailBars); for (let i = 0; i < 11; i++) { const b = cyl(0.17, 0.17, 7.6, bar, 8); b.position.set(-5.5 + i * 1.1, 3.8, 3.8); W.jailBars.add(b); } const tp = box(11.6, 0.4, 0.5, bar); tp.position.set(0, 7.5, 3.8); W.jailBars.add(tp); const bt = box(11.6, 0.4, 0.5, bar); bt.position.set(0, 0.3, 3.8); W.jailBars.add(bt);
    const sg = plane(6, 1.7, signT([["JAIL", "#ffffff", 120]], "#2a2a30", "#e0243f", 384, 112, 10)); sg.position.set(0, 9.3, 4.2); g.add(sg); const cot = box(4, 0.9, 7, std("#c98d4c")); cot.position.set(-3.6, 0.5, -0.2); g.add(cot); return g; })(); add(W.jail, -24, 0, 24, "jail");
  W.cushion = (() => { const g = new THREE.Group(); const ct = box(3.6, 1.0, 2.6, std("#c81f4a", { roughness: 0.8 })); ct.position.y = 2.6; g.add(ct); const tb = box(4.2, 2.1, 3.2, std("#ffd23f", { metalness: 0.4, roughness: 0.4 })); tb.position.y = 1.05; g.add(tb); for (const [x, z] of [[-1.8, -1.3], [1.8, -1.3], [-1.8, 1.3], [1.8, 1.3]]) { const tl = sph(0.22, std("#ffd23f", { metalness: 0.6, roughness: 0.3 }), 8); tl.position.set(x, 2.2, z); g.add(tl); } return g; })(); add(W.cushion, -6, 0, 30, "cushion");
  W.blanks = [0, 1, 2].map((i) => { const t = stoneTexFor(() => {}); const g = new THREE.Group(); g.add(new THREE.Mesh(stoneGeo, [new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), std("#a3a698")])); g.scale.set(1.15, 1.15, 1.15); return add(g, 14 + i * 6.2, 0, 52, "blank"); });
  W.names = ["R.I.P.", "HERE LIES", "GONE BUT"].map((n, i) => { const t = tex(192, 276, (c, w, h) => { c.clearRect(0, 0, w, h); txt(c, n, w / 2, h * 0.3, 34, "#6a728a"); txt(c, ["ANNA", "JOE", "MAX"][i], w / 2, h * 0.5, 44, "#6a728a"); c.fillStyle = "#8a92a6"; c.fillRect(w * 0.25, h * 0.62, w * 0.5, 6); }); const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 1, depthWrite: false }); const p = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.0), m); p.position.set(14 + i * 6.2, 2.2, 52.62); p.visible = false; room.add(hide(p)); return p; });
  W.stack = Array.from({ length: 40 }, (_, i) => { const g = new THREE.Group(); const col = ["#ff5a7a", "#2f8fff", "#ffd23f", "#7be07a", "#b58cff", "#ff8f3a", "#3fd6e0", "#ff6f9c"][i % 8]; const hnd = box(1.7, 0.22, 0.3, std(col, { roughness: 0.4 })); g.add(hnd); const hd = box(0.7, 0.26, 0.34, std("#ffffff")); hd.position.set(1.0, 0, 0); g.add(hd); const bs = box(0.7, 0.14, 0.3, std("#7be0ff")); bs.position.set(1.0, 0.2, 0); g.add(bs); named(g, "bristlestack"); shadowed(g); g.visible = false; scene.add(g); return g; });
  W.bristle = held((g) => { const gr = box(0.2, 0.4, 0.2, std("#ffffff")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr); const bs = box(0.1, 1.7, 0.1, std("#ffffff", { roughness: 0.2, emissive: "#bfe8ff", emissiveIntensity: 0.4 })); bs.position.y = 1.2; g.add(bs); named(g, "bristle"); });
  W.hat40 = null;
  // the electric toothbrush's power cord: 18 short segments laid along a sagging curve by cord(a, b, sag) in the shots
  W.cord = Array.from({ length: 18 }, () => { const m = box(0.16, 0.16, 1, std("#1c1c22")); m.visible = false; m.castShadow = false; hide(m); scene.add(m); return m; });

  // ======== SET PIECES FOR THE SECOND HALF: stage + bell, THE LAST GRAVE hill, cake, calendar flip, blueprint, hollow stone, signs, pea ========
  W.stage = (() => { const g = new THREE.Group(); const wd = std("#a05a2a", { roughness: 0.8 });
    const dk = box(18, 2.4, 9, wd); dk.position.y = 1.2; g.add(dk); const cp = box(17.4, 0.14, 8.2, std("#e0243f")); cp.position.set(0, 2.47, 0); g.add(cp);
    const pod = box(3.2, 3.2, 2.0, std("#7a4a1a")); pod.position.set(0, 4.1, -0.5); g.add(pod);
    const bn = plane(13, 2.8, signT([["TOWN BRUSH DAY", "#ffffff", 66]], "#2f8fff", "#ffd23f", 700, 150, 12)); bn.position.set(0, 7.6, -4.3); g.add(bn);
    for (const s of [-1, 1]) { const p = box(0.5, 9, 0.5, wd); p.position.set(s * 8.9, 4.5, -4.3); g.add(p); }
    const post = box(0.5, 9.4, 0.5, wd); post.position.set(3.6, 7.1, 1.6); g.add(post); const arm = box(3.4, 0.4, 0.4, wd); arm.position.set(2.5, 11.6, 1.6); g.add(arm);
    W.bellP = new THREE.Group(); W.bellP.position.set(1.4, 11.4, 1.6); const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.6, 2.2, 14, 1, true), std("#ffd23f", { metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide })); bl.position.y = -1.3; W.bellP.add(bl);
    const cl = sph(0.38, std("#6a4a1a"), 8); cl.position.y = -2.3; W.bellP.add(cl); g.add(W.bellP); return g; })(); add(W.stage, 36, 0, 28, "stage");

  // the last graveyard: a green hill with a ramp path and one stone on top (its front is a live canvas: moss clears left to right, then NOT DEAD. GONE TO WORK.)
  W.hill = (() => { const g = new THREE.Group(); const grass = std("#7be07a", { roughness: 1 });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(13, 34, 15.4, 32), grass); cone.position.y = 7.7; g.add(cone); const cap = cyl(13, 13, 0.2, std("#9bff7a", { roughness: 1 }), 32); cap.position.y = 15.4; g.add(cap);
    const rp = box(7, 0.5, 26.04, std("#f4e4b8", { roughness: 1 })); rp.position.set(0, 7.95, 23.7); rp.rotation.x = 0.6338; g.add(rp); return g; })(); deco(W.hill, 0, 0, -170);
  W.lastSign = board(10, 5.4, signT([["GRAVEYARD", "#ffd23f", 74], ["10,000 OF 10,000", "#ffffff", 50]], "#2f8fff", "#ffffff", 640, 340, 14), 8, 0, -132, 0, true, room, "lastsign");
  { const LW = 192, LH = 276, QS = 3, lc = document.createElement("canvas"); lc.width = LW * QS; lc.height = LH * QS; const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8; lt.repeat.set(1 / SW, 1 / SHT); lt.offset.set(0.5, 0);
    W.lastDraw = (p) => { const g = lc.getContext("2d"); g.setTransform(QS, 0, 0, QS, 0, 0); g.fillStyle = "#c2c5b8"; g.fillRect(0, 0, LW, LH); for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(90,95,80,0.13)" : "rgba(235,235,215,0.10)"; g.fillRect((i * 37) % LW, (i * 61) % LH, 7, 3); } W.grime(g, LW, LH, 7);
      txt(g, "NOT DEAD.", LW / 2, LH * 0.3, 31, "#5a6278"); txt(g, "GONE TO", LW / 2, LH * 0.47, 31, "#5a6278"); txt(g, "WORK.", LW / 2, LH * 0.63, 38, "#5a6278");
      for (let i = 0; i < 460; i++) { const x = (i * 53) % LW, y = LH * 0.14 + ((i * 97) % Math.round(LH * 0.62)), edge = p * (LW + 30) - 15 + 12 * Math.sin(y * 0.09); if (x < edge) continue; g.fillStyle = ["#4fae3a", "#6cc94a", "#3f9a30"][i % 3]; g.beginPath(); g.arc(x, y, 5 + (i % 4) * 2, 0, 7); g.fill(); }
      lt.needsUpdate = true; };
    W.lastDraw(0); const grp = new THREE.Group(); grp.add(new THREE.Mesh(stoneGeo, [new THREE.MeshStandardMaterial({ map: lt, roughness: 0.8 }), std("#a3a698")])); grp.scale.setScalar(1.5); W.lastStone = add(grp, 0, 15.4, -168, "laststone"); }

  // the cake with 340 candles + a table, a "340" topper
  W.cake = (() => { const g = new THREE.Group(); const tb = box(10, 0.5, 10, std("#a05a2a")); tb.position.y = 2.6; g.add(tb); for (const [x, z] of [[-4.4, -4.4], [4.4, -4.4], [-4.4, 4.4], [4.4, 4.4]]) { const l = box(0.7, 2.6, 0.7, std("#8a4a1a")); l.position.set(x, 1.3, z); g.add(l); }
    const tiers = [[3.8, 1.5, "#fff0f5", 2.85], [2.8, 1.3, "#ffb3d1", 4.3], [1.8, 1.1, "#fff0f5", 5.5]]; for (const [r, h, c, y] of tiers) { const t = cyl(r, r, h, std(c, { roughness: 0.6 }), 32); t.position.y = y; g.add(t); }
    const cm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), std("#3fc1ff"), 340), fm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.2, 0.12), new THREE.MeshStandardMaterial({ color: "#ffd23f", emissive: "#ff9a1f", emissiveIntensity: 1.6 }), 340); const mx = new THREE.Matrix4();
    const tops = [[3.4, 3.6, 1.5, 3.6, 150], [2.5, 4.95, 0.85, 2.6, 110], [1.5, 6.05, 0.2, 1.6, 80]]; let n = 0; for (const [rr, y, r0, r1, cnt] of tops) for (let i = 0; i < cnt && n < 340; i++, n++) { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / cnt) * (r1 - r0) + r0 * 0.5, rad = Math.min(rr * 0.9, r); mx.makeTranslation(Math.cos(a) * rad, y + 0.25, Math.sin(a) * rad); cm.setMatrixAt(n, mx); mx.makeTranslation(Math.cos(a) * rad, y + 0.62, Math.sin(a) * rad); fm.setMatrixAt(n, mx); }
    for (; n < 340; n++) { mx.makeTranslation(0, 6.3, 0); cm.setMatrixAt(n, mx); fm.setMatrixAt(n, mx); } cm.instanceMatrix.needsUpdate = fm.instanceMatrix.needsUpdate = true; g.add(cm, fm);
    const top = plane(3.4, 1.6, signT([["340", "#e0243f", 120]], "#ffffff", "#e0243f", 256, 128, 10), { double: true }); top.position.set(0, 7.9, 0); g.add(top); const st = box(0.12, 1.4, 0.12, std("#8a4a1a")); st.position.set(0, 6.9, 0); g.add(st); return g; })(); add(W.cake, 24, 0, -9, "cake"); W.cake.visible = false;

  // the calendar that flips through 300 years of toothbrush ads (a live canvas)
  { const cw = 256, ch = 320, c = document.createElement("canvas"); c.width = cw; c.height = ch; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const ADS = [["BRISTLE'S", "BRUSH SALE"], ["FREE COOKIE", "WITH EVERY BRUSH"], ["NEW BRISTLES!", "BUY ONE"], ["BRISTLE'S", "SINCE FOREVER"], ["ASK ABOUT", "THE COOKIE"]], COL = ["#e0243f", "#2f8fff", "#2fa84a", "#b58cff", "#ff8f3a"];
    W.calDraw = (year, k = 0) => { const g = c.getContext("2d"), i = Math.floor(year / 7) % 5; g.fillStyle = "#ffffff"; g.fillRect(0, 0, cw, ch); g.fillStyle = COL[i]; g.fillRect(0, 0, cw, 96); txt(g, String(year), cw / 2, 50, 76, "#ffffff"); txt(g, ADS[i][0], cw / 2, 160, 36, "#2a2a30"); txt(g, ADS[i][1], cw / 2, 206, 32, COL[i]);
      g.fillStyle = "#2f8fff"; g.fillRect(cw / 2 - 52, 252, 104, 16); g.fillStyle = "#ffffff"; g.fillRect(cw / 2 + 30, 244, 30, 32); g.fillStyle = "#ffd23f"; for (let j = 0; j < 3; j++) g.fillRect(cw / 2 + 60, 246 + j * 11, 12, 7);
      if (k > 0) { g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(0, 0, cw, ch * 0.5 * k); } t.needsUpdate = true; }; W.calDraw(1726);
    const g = new THREE.Group(); const bk = box(5.4, 6.6, 0.3, std("#ffffff")); bk.position.y = 6; g.add(bk); const pl = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 6.1), new THREE.MeshBasicMaterial({ map: t })); pl.position.set(0, 6, 0.17); g.add(pl); const ps = box(0.4, 3.2, 0.4, std("#8a5a2a")); ps.position.y = 1.6; g.add(ps);
    W.calFlip = add(g, 29, 0, -13, "calflip"); W.calFlip.visible = false; }

  // the blueprint, the hollow (cardboard) tombstone, the signs for the sold-out shop and the new shovel shop, a pea, six shovels
  W.blueprint = board(14, 9, tex(640, 410, (g, w, h) => { g.fillStyle = "#1f4fb0"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 1; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = "#ffffff"; g.lineWidth = 3; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { g.strokeRect(36 + i * 56, 104 + j * 54, 34, 28); g.beginPath(); g.moveTo(36 + i * 56, 104 + j * 54 + 14); g.lineTo(w - 190, 270); g.globalAlpha = 0.25; g.stroke(); g.globalAlpha = 1; }
    g.strokeRect(w - 160, 190, 120, 110); g.beginPath(); g.moveTo(w - 160, 190); g.lineTo(w - 100, 140); g.lineTo(w - 40, 190); g.stroke(); txt(g, "SHOP", w - 100, 252, 36, "#ffd23f"); txt(g, "10,000 GRAVEYARDS", w * 0.42, 48, 46, "#ffffff"); txt(g, "= 1 SHOP", w * 0.42, 86, 36, "#ffd23f"); }), -56, 0, 40, 0.3, true, room, "blueprint");
  W.hollow = (() => { const t = stoneTexFor((g, w, h) => { txt(g, "RIP", w / 2, h * 0.6, 40, "#566050"); }); const g = new THREE.Group(); g.add(new THREE.Mesh(stoneGeo, [new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), std("#a3a698")])); g.scale.setScalar(1.15); return g; })(); shadowed(W.hollow); W.hollow.visible = false; hide(W.hollow); scene.add(W.hollow);
  W.soldout = plane(6.4, 2.4, signT([["SOLD OUT", "#e0243f", 118]], "#ffffff", "#e0243f", 512, 192, 16)); W.soldout.position.set(16, 3.6, -20.6); W.soldout.visible = false; room.add(hide(W.soldout));
  W.shovelSign = plane(14.4, 3.6, signT([["BRISTLE'S SHOVELS", "#7a4a1a", 82], ["NEW!  OPENED THIS MORNING", "#e0243f", 54]], "#fff8e0", "#e0243f", 1024, 256, 20)); W.shovelSign.position.set(16, 9.0, -20.8); W.shovelSign.visible = false; room.add(hide(W.shovelSign));
  W.pea = sph(0.27, std("#6fd05a", { roughness: 0.4 }), 14); W.pea.position.y = 0.27; W.pea.visible = false; room.add(hide(W.pea));
  W.shovels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(() => held((g) => { const gr = box(0.3, 1.0, 0.26, std("#8a4a2a")); gr.position.y = 0.5; gr.userData.grip = true; g.add(gr); const sh = box(0.22, 3.0, 0.22, std("#a05a2a")); sh.position.y = 2.2; g.add(sh); const bl = box(1.3, 1.6, 0.14, std("#c0c4cc", { metalness: 0.6, roughness: 0.3 })); bl.position.set(0, 4.3, 0); g.add(bl); const gr2 = box(0.7, 0.2, 0.28, std("#8a4a2a")); gr2.position.y = 3.7; g.add(gr2); named(g, "shovel"); }));
  W.ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.1, 8, 40), new THREE.MeshBasicMaterial({ color: "#ff1f3a" })); W.ring.visible = false; room.add(hide(W.ring));
  W.pinFx = [["#ffd23f"], ["#ff6f9c"], ["#7be07a"]].map(([c]) => { const m = box(0.66, 0.2, 0.2, std(c, { roughness: 0.6 })); m.visible = false; m.castShadow = true; hide(m); scene.add(m); return m; });
  { const ic = plane(1.5, 1.5, tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); txt(g, "RECIPE", w / 2, h / 2, 30, "#ffffff", "Anton, Impact, sans-serif", "#b87a3a"); }), { alpha: true }); ic.position.set(0, 1.55, 0.42); W.cookie.add(ic); }
  return W;
}

// ====================================================== module-level context: set at the start of every shot() call ======================================================
let f = 0, AA = null, H = null, S = null, CH = null, THREE = null, POSES = null, addPose = null, placeChar = null, V3 = null;
const SH = [];                                       // the shot table: [from, to (exclusive), fn]
const k01 = (a, b) => cl((f - a) / (b - a));
const P = (x, y, z) => [PX + x, y, PZ + z];
const grade = (e = 1.12) => { S.grade = { expo: e, sat: 0.92, vig: 0.12, tint: [1, 1, 1] }; };
// the camera: H.move(push-in / drift / rise, auto background blur) in room coordinates; shake = handheld; every shot moves (the gate flags a still camera > 1 s)
const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [PX + pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.1, drift: o.drift ?? 0, blur: o.blur, fovTo: o.fovTo, rise: o.rise }); H.mood(o.mood || "day"); if (!o.mood) grade(o.expo); else if (o.expo) S.grade = { ...S.grade, expo: o.expo }; if (o.fog) S.fog = o.fog; };
// a free path between two camera set-ups (crane / track / dolly); ease = the curve
const path = (a, b, p0, p1, l0, l1, fov0, fov1 = fov0, o = {}) => { const k = (o.ease ?? sm)(k01(a, b)); cam(f, f + 1, L3(p0, p1, k), L3(l0, l1, k), lerp(fov0, fov1, k), { push: 0, drift: 0, blur: o.blur, fog: o.fog, expo: o.expo, shake: o.shake, mood: o.mood }); };
// an orbit round a centre c: radius r0 -> r1, angle a0 -> a1 (0 = looking from +z), camera height h0 -> h1, looking at (c, ly)
const orbit = (a, b, c, r0, r1, a0, a1, h0, h1, ly, fov0, fov1 = fov0, o = {}) => { const k = (o.ease ?? sm)(k01(a, b)), r = lerp(r0, r1, k), an = lerp(a0, a1, k);
  cam(f, f + 1, [c[0] + Math.sin(an) * r, lerp(h0, h1, k), c[1] + Math.cos(an) * r], [c[0], ly, c[1]], lerp(fov0, fov1, k), { push: 0, drift: 0, blur: o.blur, expo: o.expo, shake: o.shake, mood: o.mood }); };
const set = (cx, cz, r, sun = [30, 80, 40]) => { S.look = "day"; S.sunFrom = sun; S.motion = false; S.center = [PX + cx, 0, PZ + cz]; S.shadowR = r; S.fog = [500, 2600]; };
const put = (key, x, y, z, ry, pose, face, o = {}) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, o.noBlink ? 0 : H.blink(key.length * 7 + 5), o.mouth || null); c.root.visible = true; if (o.scale) c.root.scale.setScalar(o.scale); if (o.feet !== false) H.feet(c, y); return c; };
const idle = (extra = {}) => addPose(POSES.idle(f), extra);
const walk = (ph, amt = 1, extra = {}) => addPose(POSES.walk(ph, amt), extra);
const run = (ph, extra = {}) => addPose(POSES.walk(ph, 1.45), { shLX: 0, shRX: 0, ...extra, waistX: 0.18 });
const hold = (prop, key, side = "R") => { H.hold(prop, CH[key], key, side); prop.visible = true; return prop; };
// orient a held prop: its +y along hd, its +x (the bristles) as near to bd as possible
const aim = (p, hd, bd) => { const y = new V3(...hd).normalize(), x = new V3(...bd); x.sub(y.clone().multiplyScalar(x.dot(y))).normalize(); const z = new V3().crossVectors(x, y); p.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); return p; };
const fwd = (ry) => [Math.sin(ry), 0, Math.cos(ry)];
const front2 = (x, z, ry, d, lat = 0) => [x + Math.sin(ry) * d + Math.cos(ry) * lat, z + Math.cos(ry) * d - Math.sin(ry) * lat];
// a camera in front of someone facing ry: d away, lat sideways, at height y, looking at (x, ly, z)
const camAt = (a, b, x, z, ry, d, lat, y, ly, fov, o = {}) => { const [cx, cz] = front2(x, z, ry, d, lat); cam(a, b, [cx, y, cz], [x, ly, z], fov, o); };
const headOf = (key) => { CH[key].root.updateMatrixWorld(true); const v = CH[key].headG.getWorldPosition(new V3()); return [v.x - PX, v.y, v.z - PZ]; };
const wristOf = (key, side = "R") => { CH[key].root.updateMatrixWorld(true); const v = CH[key][side].wr.getWorldPosition(new V3()); return [v.x - PX, v.y, v.z - PZ]; };

// ---------- animation library: every reaction anticipates then overshoots (spring), every scrub is a whole-body cycle ----------
const TIPL = (br) => new V3(...(br.userData.tip || [0.7, 2.05, 0]));   // the bristle tip in the brush frame (the electric one is longer)
const SCRUB_W = 0.95;                                // rad per frame: ~4.8 strokes a second
const scrubPose = (ph = 0, amp = 1) => { const t = f * SCRUB_W + ph, s = Math.sin(t), c = Math.cos(t);
  return idle({ shRX: -1.1 + 0.1 * s * amp, shRZ: 0.04 + 0.1 * c * amp, elR: -0.55 + 0.3 * c * amp, wrR: 0.15 * s * amp, shLX: -0.45, shLZ: 0.28, elL: -1.0, waistX: 0.2 + 0.03 * s * amp, waistY: 0.18 * s * amp, neckX: 0.14, bob: 0.03 * Math.abs(c) * amp, sway: 0.05 * s * amp }); };
const BZZ = (amp = 1) => ({ neckZ: 0.05 * amp * Math.sin(f * 2.9), neckY: 0.04 * amp * Math.sin(f * 3.7), shRZ: 0.05 * amp * Math.sin(f * 3.3), sway: 0.05 * amp * Math.sin(f * 3.1) });   // a 12 Hz tremor
const RUN = (ph, o = {}) => addPose(POSES.walk(ph, 1.45), { shLX: 0, shRX: 0, ...o, waistX: 0.3 + (o.waistX || 0), shLZ: -0.1, shRZ: 0.1, elL: -1.1, elR: -1.1, neckX: -0.1 });
const POPS = { shLZ: -0.75, shRZ: 0.75, shLX: -0.3, shRX: -0.3, elL: -0.7, elR: -0.7, waistX: -0.1, neckX: -0.12 };
const SHRUG = { shLZ: -0.55, shRZ: 0.55, shLX: -0.35, shRX: -0.35, elL: -1.5, elR: -1.5, neckX: -0.32 };
const ARMS = { shLX: -0.55, shRX: -0.55, shLZ: 0.62, shRZ: -0.62, elL: -1.95, elR: -1.95 };   // arms crossed
const PALM = { shRX: -1.05, shRZ: -0.28, elR: -1.25, neckX: 0.32 };
const KNEEL = (extra = {}) => addPose(POSES.idle(f), { hipLX: 0, hipRX: 0, knL: 1.5, knR: 1.5, anL: 0.2, anR: 0.2, waistX: 0.2, ...extra });   // knees on the grass: put() at y -1.0 with feet:false
// a reaction at frame f0: lean back (anticipation, 5 frames), then a spring overshoot forward
const react = (f0, amp = 1) => { const t = f - f0; if (t < 0) return {}; const a = t < 5 ? -0.12 * amp * Math.sin(t / 5 * Math.PI) : 0.1 * amp * spring(t - 5, 0.5, 0.14); return { waistX: a, neckX: a * 0.7, bob: 0.06 * amp * Math.max(0, spring(t, 0.7, 0.2)) }; };
// the crowd: one scrubber at a stone (the brush head is solved onto the stone face every frame, so the bristles always touch)
const scrubAt = (key, bi, sx, sz, ph = 0, o = {}) => { const ry = Math.PI + (o.yaw || 0), amp = o.amp ?? 1, br = o.brush || B.brushes[bi], faceZ = sz + 0.6; let cz = faceZ + 2.5;
  for (let i = 0; i < 2; i++) { put(key, sx + (o.dx || 0), 0, cz, ry, o.extra ? addPose(scrubPose(ph, amp), o.extra) : scrubPose(ph, amp), o.face || "grin", { scale: o.scale }); hold(br, key); const fw = fwd(ry); aim(br, [0.9, 0.35, fw[2] * 0.25], [fw[0], 0, fw[2]]);
    const tip = br.localToWorld(TIPL(br)); cz += faceZ + 0.04 - (tip.z - PZ); }
  return CH[key]; };
// ---- the crowd is chosen BY THE CAMERA: only people who fit whole in the frame (no half people), then unseen feet get culled ----
let PC = null, PCf = -1, RAYC = null;
const camObj = () => { if (PC && PCf === f) return PC; const c = S.cam; PC = new THREE.PerspectiveCamera(c.fov, 9 / 16, 0.5, 6000); PC.position.set(c.pos[0], c.pos[1], c.pos[2]); PC.lookAt(new V3(...c.look)); PC.updateMatrixWorld(true); PCf = f; return PC; };
const bbox = (pc, x, y, z, hx = 1.25, hz = 0.8, hh = 6.8) => { let mnx = 9, mxx = -9, mny = 9, mxy = -9, bad = false;
  for (const dx of [-hx, hx]) for (const dz of [-hz, hz]) for (const dy of [0, hh]) { const v = new V3(x + dx, y + dy, z + dz); if (v.clone().applyMatrix4(pc.matrixWorldInverse).z > -0.5) { bad = true; continue; } v.project(pc); mnx = Math.min(mnx, v.x); mxx = Math.max(mxx, v.x); mny = Math.min(mny, v.y); mxy = Math.max(mxy, v.y); }
  return { mnx, mxx, mny, mxy, bad, inside: !bad && mnx >= -0.995 && mxx <= 0.995 && mny >= -1.0 && mxy <= 0.985, outside: mxx < -1.05 || mnx > 1.05 || mxy < -1.05 || mny > 1.05 }; };
const CULL = [];
const cull = () => { const c = S.cam; if (!c) return; RAYC = RAYC || new THREE.Raycaster(); const pc = camObj(); const occ = ["tomb", "shop", "arch", "board", "cushion", "jail", "kitchen"].map((k) => B.K(k)).filter(Boolean);
  for (const [key, br] of CULL.splice(0)) { const ch = CH[key]; if (!ch.root.visible) continue; const p = ch.root.position; const bb = bbox(pc, p.x, p.y, p.z); let hid = !bb.inside && !bb.outside;
    if (bb.inside) { const chars = [...CAST.filter((k) => k !== key && CH[k].root.visible).map((k) => CH[k].root), ...B.dogs.filter((d) => d.visible)]; let nProp = 0;
      for (const an of [ch.LL.an, ch.RL.an]) { const fp = an.getWorldPosition(new V3()), d = fp.clone().sub(pc.position), dist = d.length(); RAYC.set(pc.position, d.normalize()); RAYC.near = 0; RAYC.far = dist - 0.35;
        if (RAYC.intersectObjects(chars, true).length) { hid = true; break; } if (RAYC.intersectObjects(occ, true).length) nProp++; }
      if (nProp >= 2) hid = true;
      if (!hid) { const hp = new V3(p.x, p.y + 4.7 * (ch.root.scale.y || 1), p.z), d = hp.clone().sub(pc.position), dist = d.length(); RAYC.set(pc.position, d.normalize()); RAYC.near = 0; RAYC.far = dist - 0.6;   // the face must be seen too
        if (RAYC.intersectObjects(chars, true).length || RAYC.intersectObjects(occ, true).length) hid = true; } }
    if (hid) { ch.root.visible = false; if (br) br.visible = false; } } };
// the crowd: scrubbers on the stones r0..r1 that fit whole in the current frame (call AFTER the camera), nearest first; named chars placed before are never doubled
const crowd = (r0, r1, o = {}) => { if (!S.cam) return 0; const pc = camObj(), keys = o.keys || CROWD, avoid = [...(o.avoid || []), [6.9, -6.5, 2.7], [-6.9, -6.5, 2.7]], spots = [];
  for (const s of B.stoneAt) { if (s.r < r0 || s.r > r1) continue; if ((o.not || []).some(([nr, nc]) => nr === s.r && nc === s.c)) continue; const ex = s.x, ez = s.z + 3.1;
    if (avoid.some(([ax, az, ar]) => Math.hypot(ex - ax, ez - az) < ar)) continue; if (o.xmin !== undefined && (ex < o.xmin || ex > o.xmax)) continue;
    if (hash(s.r * 13 + s.c + 77, 3) < (o.gap ?? 0.15)) continue; const bb = bbox(pc, PX + ex, 0, PZ + ez); if (!bb.inside) continue; spots.push([Math.hypot(PX + ex - pc.position.x, PZ + ez - pc.position.z), s]); }
  spots.sort((a, b) => a[0] - b[0]); let n = 0;
  for (const [, s] of spots) { if (n >= (o.max ?? 99)) break; const key = keys[(s.r * 7 + s.c * 5 + 90) % keys.length]; if (CH[key].root.visible) continue; const bi = (s.r * 5 + s.c * 3 + 100) % 24, br = B.brushes[bi], kid = (o.kids || []).includes(key);
    scrubAt(key, bi, s.x, s.z, o.sync ? 0 : s.r * 1.3 + s.c * 0.7, { yaw: ((s.r + s.c + 20) % 5 - 2) * 0.07, scale: kid ? 0.64 : undefined, amp: o.amp }); if (kid) br.scale.setScalar(0.64); CULL.push([key, br]); n++; }
  return n; };
// head turn toward a camera at (cx, cz) for a char at (px, pz) facing ry (neckY + = toward the char's right = + ry)
const glanceTo = (px, pz, ry, cx, cz, mag = 1.0, up = 0.08) => { let rel = Math.atan2(cx - px, cz - pz) - ry; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); return { neckY: Math.max(-1.15, Math.min(1.15, rel * mag)), neckX: up }; };
// a scrubber at an arbitrary target point: the char stands facing ry, moved along its own forward axis until the bristle tip lands on (tx, tz)
const scrubTo = (key, br, tx, tz, ry, ph = 0, o = {}) => { const fw = fwd(ry), amp = o.amp ?? 1; let px = tx - fw[0] * 2.6, pz = tz - fw[2] * 2.6;
  for (let i = 0; i < 3; i++) { put(key, px, o.y || 0, pz, ry, o.extra ? addPose(scrubPose(ph, amp), o.extra) : scrubPose(ph, amp), o.face || "grin", { scale: o.scale, feet: o.feet }); hold(br, key); aim(br, [0.9 * -fw[2] + 0.25 * fw[0], 0.35, 0.9 * fw[0] + 0.25 * fw[2]], [fw[0], 0, fw[2]]);
    const tip = br.localToWorld(TIPL(br)); px += tx - (tip.x - PX); pz += tz - (tip.z - PZ); }
  return CH[key]; };
const tipOf = (br) => { const t = br.localToWorld(TIPL(br)); return [t.x - PX, t.y, t.z - PZ]; };
// a dog (faces +x at ry 0) with its tail wagging and a toothbrush in its mouth
const dogAt = (i, x, z, ry, trot = 0) => { const d = B.dogs[i]; d.visible = true; d.position.set(...P(x, 0, z)); d.rotation.y = ry; d.userData.tail.rotation.y = 0.55 * Math.sin(f * 0.9 + i); d.userData.head.rotation.z = 0.08 * Math.sin(f * 0.7 + i);
  d.userData.legs.forEach((l, j) => { l.rotation.z = trot * 0.7 * Math.sin(f * 0.8 + (j % 2 ? 0 : Math.PI) + (j > 1 ? Math.PI / 2 : 0)); }); H.actor(d); return d; };
const GLANCE = (s = 1, up = 0.1) => ({ neckY: 1.0 * s, neckX: up, waistY: 0 });   // head turned to the lens while the body works (s = -1 when the camera is on +x of a char facing -z, +1 on -x)
const stoneXZ = (r, c) => { const s = B.stoneAt.find((q) => q.r === r && q.c === c); return s ? [s.x, s.z] : null; };
// every shot table entry is found by frame; shots return nothing (they set S)

// everything a shot may switch on is switched off again at the top of every frame (frames render out of order)
const HIDE = ["crack", "hexbrush", "electric", "plug", "hairbrush", "cookie", "washer", "extinguisher", "mega", "shovel", "tea", "steve", "portrait", "bub1", "bub2", "cal", "webs", "tumble", "pea", "hollow", "calFlip", "soldout", "shovelSign", "cake", "ring"];
function hideProps() { for (const k of HIDE) if (B[k]) B[k].visible = false; for (const g of [B.brushes, B.bald, B.tags, B.cookies, B.cord, B.names, B.stack, B.shovels, B.pinFx, B.dogs, B.extra || [], ...Object.values(B.fx)]) g.forEach((o) => (o.visible = false)); }
function resetWorld() {
  hideProps(); CH.mayor.waist.children.forEach((c) => { if (Math.abs(c.rotation.z - 0.62) < 1e-6) c.visible = true; });
  B.steve.scale.set(1, 1, 1); B.steve.rotation.set(0, 0, 0); B.steveEyes.visible = true; B.steveShut.visible = false; B.steveBrows.visible = false; B.steveEyes.scale.set(1, 1, 1); B.steveEyes.position.set(0, 0.36, 0.22); B.steveMoss.visible = false;
  B.stevePup.forEach((q, i) => q.position.set(i ? 0.1 : -0.1, -0.01, 0.06));
  B.beardTail.visible = false; for (const c of B.clouds) { c.visible = true; c.position.copy(c.userData.base); }
  B.chairPivot.rotation.z = 0.05 * Math.sin(f * 0.11);
  B.hexbrush.children.slice(3).forEach((c, i) => { c.scale.set(1, 1, 1); c.position.set(0.48, 1.75 + i * 0.38, 0); c.rotation.set(0, 0, 0); }); B.bellP.rotation.z = 0; B.shovels.forEach((q) => q.scale.setScalar(1)); B.jailBars.position.y = 0; SQ = 1; B.calDraw(1726); B.lastDraw(0);
  if (B.reset) B.reset();
}
// physics.js puts the objects of the last physics shot back after a shot placed them: a shot without physics re-applies its own placements (v1.03's fix, MISTAKES E1)
function keepPhysics() { const L = B.physList || []; if (!L.length) return; const keep = L.map((o) => [o, o.position.clone(), o.quaternion.clone(), o.visible]); S.ov.unshift(() => { for (const [o, p, q, v] of keep) { o.position.copy(p); o.quaternion.copy(q); o.visible = v; } }); }
const steveAt = (x, y, z, ry = 0) => { B.steve.visible = true; B.steve.position.set(x - PX, y, z - PZ); B.steve.rotation.y = ry; H.actor(B.steve); };
const steveOn = (key, dy = 0.17) => { const c = CH[key]; c.root.updateMatrixWorld(true); const w = c.R.wr.localToWorld(new V3(0, -0.45, 0.05)); steveAt(w.x, w.y + dy, w.z, c.root.rotation.y); return w; };
const steveLook = (dx, dy) => { for (const p of B.stevePup) { p.position.x = Math.sign(p.position.x || 1) * 0.1 + dx * 0.035; p.position.y = -0.01 + dy * 0.035; } };
const steveBlink = (k) => { B.steveEyes.scale.y = ((f + k) % 70 > 66 ? 0.15 : 1) / SQ; };
let SQ = 1; const steveSq = (k) => { SQ = k; const w = 1 + 0.75 * (1 - k); B.steve.scale.set(w, k, w); B.steveEyes.scale.set(1 / w, 1 / k, 1 / w); B.steveEyes.position.y = lerp(0.36, 0.6 + 0.1 / k, 1 - k); };   // k = 1 round ... 0.08 flat as a coin (the eyes stay round)
const stackAt = (bx, by, bz, wob = 1, lean = 0) => { for (let i = 0; i < 40; i++) { const g = B.stack[i], sw = wob * i * 0.045 * Math.sin(f * 0.23 + i * 0.09) + lean * i * i * 0.004; g.visible = true; g.position.set(...P(bx + sw, by + 0.3 + i * 0.27, bz + wob * i * 0.02 * Math.sin(f * 0.17 + i))); g.rotation.set(0, (i % 2 ? 0.4 : -0.4) + 0.05 * wob * Math.sin(i + f * 0.1), 0); H.actor(g); } };
// ---------- analytic particles (no simulation: a particle's place is a function of the frame) ----------
const hash = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
// a burst from o at frame f0: n bits flung up/out, gravity g, life in frames
const bits = (kind, f0, o, opt = {}) => { const n = Math.min(opt.n ?? 14, 48), life = opt.life ?? 24, up = opt.up ?? 9, sp = opt.spread ?? 5, g = opt.g ?? 30, pool = B.fx[kind], t0 = (f - f0) / 30;
  for (let i = 0; i < n; i++) { const m = pool[i], tt = t0 - (opt.delay ?? 0) * hash(i, 5); if (tt < 0 || tt * 30 > life) continue;
    const a = hash(i, 1) * TAU, r = (0.3 + 0.7 * hash(i, 2)) * sp, vy = up * (0.4 + 0.6 * hash(i, 3)), dir = opt.dir ? 1 : 0;
    const x = o[0] + (opt.dir ? opt.dir[0] * r * 0.8 : Math.cos(a) * r) * tt + (hash(i, 9) - 0.5) * 0.4, z = o[2] + (opt.dir ? opt.dir[2] * r * 0.8 : Math.sin(a) * r) * tt + (hash(i, 8) - 0.5) * 0.4, y = Math.max((opt.floor ?? 0.1), o[1] + vy * tt - 0.5 * g * tt * tt);
    m.position.set(...P(x, y, z)); m.rotation.set(hash(i, 4) * 6 + tt * 6, hash(i, 6) * 6 + tt * 5, 0); m.scale.setScalar((opt.size ?? 1) * Math.max(0.05, 1 - Math.pow(tt * 30 / life, 3))); m.visible = true; } };
// a rising/falling column (fire, smoke, spray): bits loop over the frame
const plume = (kind, o, opt = {}) => { const n = Math.min(opt.n ?? 20, 48), pool = B.fx[kind], sp = opt.spread ?? 1, rise = opt.rise ?? 8, per = opt.life ?? 20;
  for (let i = 0; i < n; i++) { const m = pool[i], ph = ((f * (opt.rate ?? 1) + i * per / n) % per) / per, a = hash(i, 1) * TAU, r = hash(i, 2) * sp;
    m.position.set(...P(o[0] + Math.cos(a) * r * (0.4 + ph) + (opt.dx ?? 0) * ph * 8 + Math.sin(f * 0.3 + i) * 0.2, o[1] + rise * ph, o[2] + Math.sin(a) * r * (0.4 + ph) + (opt.dz ?? 0) * ph * 8)); m.rotation.set(i, f * 0.1 + i, 0);
    m.scale.setScalar((opt.size ?? 1) * (opt.shrink === false ? 1 : Math.sin(ph * Math.PI) + 0.1)); m.visible = true; } };
// bristles falling like snow over a box [x0..x1] x [z0..z1], from height h
const snow = (x0, x1, z0, z1, h, opt = {}) => { const pool = B.fx.bristle, n = Math.min(opt.n ?? 48, pool.length), speed = opt.speed ?? 3.2;
  for (let i = 0; i < n; i++) { const m = pool[i], t = f / 30 * speed + hash(i, 7) * h, y = h - (t % h);
    m.position.set(...P(x0 + (x1 - x0) * hash(i, 1) + Math.sin(f * 0.07 + i) * 0.7, y, z0 + (z1 - z0) * hash(i, 2))); m.rotation.set(f * 0.05 + i, f * 0.07, f * 0.03 + i); m.scale.set(opt.size ?? 1, 2.6 * (opt.size ?? 1), opt.size ?? 1); m.visible = true; } };
// the power cord: a sagging line of 18 segments from a to b (room-local points)
const cord = (a, b, sag = 1.0) => { const N = B.cord.length, pt = (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t)];
  for (let i = 0; i < N; i++) { const p0 = pt(i / N), p1 = pt((i + 1) / N), m = B.cord[i], d = new V3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); m.position.set(...P((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2)); m.scale.set(1, 1, d.length() + 0.1); m.lookAt(m.position.clone().add(d)); m.visible = true; } };
// a medium close-up in front of someone facing ry: the face lands at ~0.40 of the frame height whatever the distance
const mcu = (a, b, x, z, ry, o = {}) => { const d = o.d ?? 8.6, fov = o.fov ?? 40, Hf = 2 * d * Math.tan(fov * Math.PI / 360), ly = o.ly ?? (o.head ?? 4.6) - 0.11 * Hf;
  camAt(a, b, x, z, ry, d, o.lat ?? -0.5, o.y ?? 2.4, ly, fov, { push: o.push ?? 0.15, blur: o.blur ?? 0.2, shake: o.shake, mood: o.mood, expo: o.expo, drift: o.drift, rise: o.rise, fovTo: o.fovTo }); };
// physics for one shot: bodies are placed at their start pose by the caller, t = seconds since the shot began
const phys = (id, f0, bodies, o = {}) => { S.physics = { id, ground: o.ground ?? 0, colliders: o.colliders || [], bodies }; S.pt = (f - f0) / 30; };
const mixP = (p, k) => Object.fromEntries(Object.entries(p).map(([a, b]) => [a, b * k]));   // a pose scaled by k (0 = none, 1 = full)

// ======================= 0-250: THE RULE, THE GOAL, THE ROCK GUY (a close face in every shot) =======================
// frame 0 (also replayed by shot 79 with a circle round Mrs. Bristle's cookie): Hex low + close, brush up beside his face, the town scrubbing behind the gate, the sign over his head, the shop with Mrs. Bristle waving a cookie
function frame0(ry = 0.05, raise = 1, gx = -3.8) {
  set(0, -30, 100);
  // Hex, a little left of centre, facing the lens, the brush up beside his head
  const c = put("hex", -1.4, 0, 10, ry, idle({ shRZ: 2.55 * raise, shRX: -0.15, elR: -0.7 * raise, shLZ: -0.2, waistX: -0.05 }), "shock", { mouth: f > 0 ? talk(f) : null });
  hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush);
  // Mrs. Bristle on the path under the gate, waving a cookie at him (the payoff of the very last story beat)
  put("gran", gx, 0, 4.2, 0.0, idle({ shLZ: -2.75, shLX: -0.2, elL: -0.35 + 0.3 * Math.sin(f * 0.5), neckZ: -0.05 }), "wink");
  hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0], [1, 0, 0]); H.actor(B.cookie);
}
const f0crowd = () => crowd(0, 7, { max: 24, gap: 0.12, avoid: [[-1.4, 10, 4.2], [-3.8, 4.2, 3.4]] });
SH.push([0, 36, () => { frame0(); cam(0, 35, [-3.8, 2.4, 25.2], [-1.85, 4.9, 10], 50, { push: 0.1, blur: 0.15 }); f0crowd(); cull(); }]);
SH.push([36, 78, () => { const k = sm(k01(36, 77)); frame0(0.05 - 0.9 * k, 1, lerp(-3.8, -3.0, Math.min(1, k * 4))); orbit(36, 77, [-1.4, 10], 15.5, 19.5, -0.14, -0.8, 2.4, 7.5, 4.6, 50, 54, { blur: 0.2 }); f0crowd(); cull(); }]);
// 3 (78-106) "We're looking for Grandma.": Mom + Dad scrubbing at neighbouring stones, the camera down the row, their faces turned to us
SH.push([78, 107, () => { set(7, 2, 40); const a = stoneXZ(0, 0), b = stoneXZ(0, 1); scrubAt("dad", 2, a[0], a[1], 0.3, { extra: GLANCE(-1), face: "smile" }); scrubAt("mom", 3, b[0], b[1], 1.9, { extra: GLANCE(-1), face: "smile" });
  cam(78, 106, [27, 4.3, 13], [6.4, 4.3, 1.1], 48, { push: 0.1, blur: 0.2 }); crowd(0, 5, { not: [[0, 0], [0, 1]], max: 8, gap: 0.3 }); cull(); }]);
// 4 (107-136) "She took her cookie recipe": Grandma's portrait, young, apron, cookie, wink; sparkles
SH.push([107, 137, () => { set(-14, 14, 40); B.portrait.visible = true; B.portrait.position.set(-14, 0, 14); cam(107, 136, [-14, 4.6, 31], [-14, 4.7, 14], 42, { push: 0.2, blur: 0.25 }); plume("spark", [-14, 1.5, 15.5], { n: 22, spread: 3.2, rise: 6.5, life: 46, size: 0.8 }); }]);
// 5 (137-154) "to the grave.": the RECIPE stone, Mom gasps beside it
SH.push([137, 155, () => { set(14, 16, 40); const m = put("mom", 11.2, 0, 18.4, Math.PI / 2 - 0.55, idle({ ...POPS, ...react(139, 1.4) }), "shock"); path(137, 154, [25.0, 3.8, 27], [20.5, 3.9, 23.0], [11.6, 3.9, 18.4], [11.2, 3.9, 18.4], 46, 42, { blur: 0.2 }); }]);
// 6 (155-175) "See that guy?": Hex points, low
SH.push([155, 176, () => { set(-18, 36, 40); put("hex", -18, 0, 36, 0.35, idle({ shRZ: 1.35, shRX: -0.5, elR: -0.05, neckY: -0.2, neckX: -0.05, ...react(157, 0.8) }), "smug", { mouth: talk(f) }); cam(155, 175, [-14.5, 2.7, 46], [-18.3, 5.0, 36], 42, { push: 0.14, blur: 0.2 }); }]);
// 7 (176-257) "He's been brushing the same tombstone since 1996.": the rock guy scrubbing, beard to the grass, the 1996 calendar beside him
const rockGuy = (cx, cz, extra = {}) => { B.rock.position.set(-36, 0, 46); B.cal.visible = true; B.cal.position.set(-27.4, 0, 43.5); B.cal.rotation.y = 0.45; B.beardTail.visible = true; B.beardTail.scale.y = 5;
  return scrubTo("beard", B.brushes[4], -33.6, 46, -Math.PI / 2, 2.2, { extra: { ...glanceTo(-31, 46, -Math.PI / 2, cx, cz, 0.85), ...extra }, face: "smile" }); };
SH.push([176, 258, () => { set(-35, 48, 40); const cx = -22.5, cz = 57.5; rockGuy(cx, cz); cam(176, 257, [cx, 4.4, cz], [-32.2, 4.0, 46.0], 38, { push: 0.16, blur: 0.2 }); }]);
// 8 (258-282) "It's a rock.": pull back + crane: the whole thing is one boulder with a sign
SH.push([258, 283, () => { set(-35, 48, 60); const cx = -22.5, cz = 57.5; rockGuy(cx, cz); path(258, 282, [cx, 4.4, cz], [-12, 14, 82], [-32.2, 4.0, 46.0], [-35, 2.4, 46], 38, 48, { blur: 0.3 }); }]);
// 9 (283-307) "My name is Hex,": MCU to camera, low, the gate behind
SH.push([283, 308, () => { set(-2, 12, 40); put("hex", -2, 0, 12, 0.12, idle({ shRZ: 0.12, shLZ: -0.12, ...react(285, 0.7) }), "smile", { mouth: talk(f) }); cam(283, 307, [-1.4, 2.4, 20.5], [-2, 3.9, 12], 40, { push: 0.15, blur: 0.2 }); }]);
// 10 (308-372) "and there are 10 thousand graveyards in our town.": crane up behind Hex over the endless rows
SH.push([308, 373, () => { set(0, -30, 100); put("hex", 0, 0, 12, Math.PI, idle({ shRZ: 0.1, shLZ: -0.1, ...react(310, 0.5) }), "smile"); path(308, 372, [0.5, 3.6, 25], [0, 36, 44], [0, 4.2, 10], [0, 2.5, -38], 48, 60, { ease: (k) => 1 - Math.pow(1 - k, 2.2) }); crowd(0, 11, { max: 24, gap: 0.1, avoid: [[0, 12, 3]] }); cull(); }]);
// 11 (373-423) "Nobody's ever been to a funeral.": the empty church, the tumbleweed
SH.push([373, 424, () => { set(-50, -2, 60); const k = k01(373, 423); B.tumble.visible = true; B.tumble.position.set(lerp(-26, -60, k), 1.2 + 0.9 * Math.abs(Math.sin(f * 0.35)), lerp(15.5, 9.5, k)); B.tumble.rotation.set(f * 0.2, f * 0.1, f * 0.25);
  path(373, 423, [-37, 3.4, 20], [-44, 2.8, 11], [-49.6, 4.2, -1.6], [-50.4, 4.6, -1.6], 46, 44, { blur: 0.3 }); }]);
// 12 (424-491) "Grandma's last words were, Use a toothbrush.": the portrait again from a low angle; the speech bubble pops
SH.push([424, 492, () => { set(-14, 14, 40); B.portrait.visible = true; B.portrait.position.set(-14, 0, 14); const t = f - 464, s = t < 0 ? 0.001 : 1 + 0.35 * spring(t, 0.5, 0.2) - 0.35 * Math.max(0, 1 - t / 3) * 0 ; B.bub1.visible = t >= 0; B.bub1.position.set(-12.7, 9.2, 14.5); B.bub1.scale.setScalar(Math.max(0.01, t < 0 ? 0.01 : 0.78 * (1 - 0.3 * spring(t, 0.55, 0.16))));
  cam(424, 491, [-10.4, 2.9, 31], [-13.4, 5.4, 14], 44, { push: 0.15, blur: 0.25 }); plume("spark", [-14, 1.5, 15.5], { n: 14, spread: 3.2, rise: 6.5, life: 60, size: 0.7 }); }]);
// 13 (492-525) "It gets in the cracks.": macro, bristles in the stone, dirt pops out
SH.push([492, 526, () => { set(-4, 1, 30); const p = stoneXZ(0, -1); const c = scrubAt("e2", 6, p[0], p[1], 0.4, { amp: 1.15 }); const T = tipOf(B.brushes[6]); B.crack.visible = true; B.crack.position.set(T[0] + 0.1, T[1] - 0.1, p[1] + 0.64);
  for (const f0 of [496, 504, 512, 520]) bits("dirt", f0, [T[0], T[1], T[2] + 0.3], { n: 8, up: 4, spread: 2.2, life: 16, size: 0.45, floor: 0.3 }); cam(492, 525, [T[0] + 3.7, T[1] + 0.7, T[2] + 2.2], T, 34, { push: 0.08, blur: 0.4 }); }]);
// 14 (526-562) "So everybody brushes.": wide crane over the whole town, kids and dogs too
SH.push([526, 563, () => { set(0, -10, 80);
  dogAt(0, 3.5, 12, -1.9, 1); dogAt(1, -5, 9.5, -0.8, 1); dogAt(2, 6.5, 6.5, 2.2, 0.5); dogAt(3, -9, 14.5, 0.3, 1);
  path(526, 562, [-8, 7.5, 34], [6, 17, 26], [0, 2.2, -6], [0, 2.5, -14], 52, 56, { blur: 0.2 }); crowd(0, 6, { max: 26, kids: ["e17", "e18", "e19", "e20", "e21"], gap: 0.05, avoid: [[3.5, 12, 3], [-5, 9.5, 3], [6.5, 6.5, 3], [-9, 14.5, 3]] }); cull(); }]);

// ======================= 563-1296: DAD'S BZZZ, MOM'S OVEN, THE MONEY, LOPEZ'S WASHER, BRISTLE'S SHOP =======================
const elec = (key, hd = [0, 1, 0.1]) => { hold(B.electric, key); aim(B.electric, hd, [1, 0, 0.05]); H.actor(B.electric); };
const K = (x, y, z) => B.kit(x, y, z), BD = (x, y, z) => B.bed(x, y, z), CN = (x, y, z) => B.cnt(x, y, z);
// 16 (563-610) "My dad bought an electric toothbrush.": Dad proud, the new brush up beside his face, sparkles
SH.push([563, 611, () => { set(-4, 24, 40);
  put("dad", -4, 0, 24, 0.12, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, shLZ: -0.3, waistX: -0.04, ...react(566, 1.0) }), "grin"); elec("dad");
  mcu(563, 610, -4, 24, 0.12, { d: 11.4, fov: 42, ly: 5.2 }); plume("spark", [-2.6, 8.2, 25.4], { n: 12, spread: 1.4, rise: 2.5, life: 28, size: 0.5 });
  crowd(0, 5, { max: 10, gap: 0.2, avoid: [[-4, 24, 3.5]] }); cull(); }]);
// 17 (611-640) "We don't have electricity,": the cord's plug is stuck in the grass; Dad looks down, shrugs
SH.push([611, 641, () => { set(-4, 24, 40); const sh = sm(k01(624, 634));
  put("dad", -4, 0, 24, 0.45, idle({ shRX: -0.9, elR: -1.1, neckX: 0.32, shLZ: -0.1, ...mixP(SHRUG, sh), ...(sh > 0 ? { shRX: -0.9 + 0.35 * sh, elR: -1.1 } : {}), ...react(626, 0.9) }), f < 625 ? "worried" : "sad"); elec("dad", [0.25, 1, 0.5]);
  B.plug.visible = true; B.plug.position.set(...P(-2.4, 0.75, 26.4)); B.plug.rotation.set(0, 0, Math.PI); H.actor(B.plug); const w = wristOf("dad", "R"); cord([w[0], w[1] - 0.2, w[2]], [-2.4, 0.95, 26.4], 1.5);
  path(611, 640, [-1.0, 2.2, 34], [-1.0, 3.2, 33], [-3.0, 3.3, 26], [-3.9, 4.0, 24], 46, 42, { blur: 0.25 });
  crowd(0, 4, { max: 8, gap: 0.2, avoid: [[-4, 24, 3.5]] }); cull(); }]);
// 18 (641-669) "so he just goes,": Dad at his stone takes a big breath, brush up
SH.push([641, 670, () => { set(10, 4, 40); const k = k01(641, 668);
  put("dad", 10.4, 0, 6, 0.0, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, shLZ: -0.3, waistX: -0.14 * Math.sin(k * Math.PI), bob: 0.08 * k }), "grin"); elec("dad");
  mcu(641, 669, 10.4, 6, 0.0, { d: 11.4, fov: 42, ly: 4.8, push: 0.2 }); crowd(0, 3, { max: 8, gap: 0.2, avoid: [[10.4, 6, 3.5]], not: [[0, 1]] }); cull(); }]);
// 19 (670-693) "Bzzzz.": side view, the whole body trembles, dirt flies, handheld shake
SH.push([670, 694, () => { set(8, 0, 40); const p = stoneXZ(0, 1), shk = f < 686 ? 0.5 : 0.28;
  scrubAt("dad", 0, p[0], p[1], 0.3, { brush: B.electric, dx: -2.0, yaw: -0.6, amp: 0.35, extra: { ...glanceTo(8.4, 1.9, Math.PI - 0.6, 25, 2.4, 1.0), ...BZZ(2.4) }, face: "laugh" });
  const T = tipOf(B.electric); plume("dirt", [T[0], T[1], T[2] + 0.4], { n: 18, spread: 1.6, rise: 3.4, life: 12, size: 0.5, dz: 0.3 });
  cam(670, 693, [25.5, 4.5, 2.6], [8.0, 4.3, 0.4], 42, { push: 0.1, shake: shk, blur: 0.25 }); crowd(0, 4, { max: 8, gap: 0.3, not: [[0, 1]] }); cull(); }]);
// 20 (694-736) "Mom wants that recipe most.": Mom rolls her sleeves, jaw set, the RECIPE stone behind her
SH.push([694, 737, () => { set(14, 22, 40); const s = Math.sin(f * 0.55);
  put("mom", 16.6, 0, 25.5, 0.05, idle({ shLX: -0.75, shRX: -0.75, shLZ: 0.3, shRZ: -0.3, elL: -1.95, elR: -1.95, wrL: 0.7 * s, wrR: -0.7 * s, neckX: 0.12, ...react(718, 1.3) }), f < 716 ? "angry" : "grin");
  orbit(694, 736, [16.6, 25.5], 9.5, 7.8, -0.35, 0.1, 2.5, 2.6, 3.9, 40, 37, { blur: 0.25 }); }]);
// 21 (737-784) "Everything she bakes catches fire.": the oven bursts into flames, cookies fly (physics), Mom grabs the extinguisher
SH.push([737, 785, () => { set(OX + 200, OZ, 40); const grab = f >= 762;
  put("mom", ...K(0.9, 0, 1.2), 1.0, idle({ ...(f < 745 ? { shRX: -0.3, shLX: -0.3, elL: -1.3, elR: -1.3 } : grab ? { shRX: -1.35, elR: -0.2, shLX: -0.8, elL: -0.5, waistX: 0.1 } : { ...POPS, ...react(745, 1.6) }) }), f < 745 ? "grin" : "shock");
  if (grab) { hold(B.extinguisher, "mom"); aim(B.extinguisher, [0.1, 0.8, 0.6], [0.4, 0, -0.9]); H.actor(B.extinguisher); }
  const [ox, oy, oz] = K(4.6, 2.9, -4.6); if (f >= 742) { plume("fire", [ox, oy, oz + 0.3], { n: 34, spread: 1.7, rise: 6.5, life: 18, size: 1.05 }); plume("smoke", [ox, oy + 5, oz], { n: 14, spread: 2, rise: 5, life: 34, size: 1.1 }); }
  if (grab) plume("spray", [ox - 2.6, 4.2, oz + 4.2], { n: 40, spread: 0.4, rise: 0, life: 10, dx: 0.38, dz: -0.18, size: 0.8, shrink: false });
  const bodies = B.cookies.map((c, i) => { c.visible = f >= 743; c.position.set(...P(...K(4.6 + (i - 4.5) * 0.28, 3.0, -4.3))); c.rotation.set(0, 0, 0); H.actor(c);
    return { obj: c, mass: 0.3, shape: "box", vel: [(hash(i, 3) - 0.35) * 9, 13 + 6 * hash(i, 4), 6 + 6 * hash(i, 5)], spin: [hash(i, 6) * 9, hash(i, 7) * 9, hash(i, 8) * 9], start: 0.2 + i * 0.012, bounce: 0.55, friction: 0.5 }; });
  phys("kit", 737, bodies);
  cam(737, 784, K(3.0, 4.7, 15.5), K(3.0, 3.9, -3), 52, { push: 0.1, shake: f > 745 ? 0.22 : 0, blur: 0.3 }); }]);
// 22 (785-827) "A toothbrush costs a week's pay,": the price board, Hex deadpan beside it
SH.push([785, 828, () => { set(9, 24, 40);
  put("hex", 13.0, 0, 31, 0.25, idle({ shRZ: 1.45, elR: -0.12, neckY: -0.22, ...react(790, 0.6) }), "smug", { mouth: talk(f) });
  cam(785, 827, [12.2, 4.4, 47], [12.2, 4.2, 24], 40, { push: 0.2, blur: 0.2 }); crowd(0, 3, { max: 6, gap: 0.3 }); cull(); }]);
// 23 (828-860) "so bristles are money.": a man holds one bristle up like a diamond, cross-eyed
SH.push([828, 861, () => { set(3, 25, 40);
  put("e5", 3, 0, 25, 0.3, idle({ shRX: -1.25, shRZ: -0.95, elR: -0.9, neckX: 0.18, ...react(832, 0.9) }), "laugh"); hold(B.bristle, "e5"); aim(B.bristle, [0, 1, 0.1], [1, 0, 0]); H.actor(B.bristle);
  const w = wristOf("e5", "R"); plume("spark", [w[0], w[1] + 1.4, w[2] + 0.4], { n: 14, spread: 1.0, rise: 2.4, life: 22, size: 0.45 });
  mcu(828, 860, 3, 25, 0.3, { d: 8.4, fov: 40, push: 0.2 }); }]);
// 24 (861-878) "My cousin's rich.": the cousin in the top hat, monocle, smug
SH.push([861, 879, () => { set(-8, 26, 40);
  put("cousin", -6, 0, 12, 0.18, idle({ shLZ: -0.9, shLX: -0.4, elL: -1.4, shRZ: 0.35, ...react(863, 0.8) }), "smug");
  mcu(861, 878, -6, 12, 0.18, { d: 7.8, fov: 38, push: 0.2 }); }]);
// 25 (879-924) "He has a hairbrush.": the hairbrush on a velvet cushion, the crowd bows
SH.push([879, 925, () => { set(-6, 28, 40); const bow = sm(k01(892, 904));
  B.hairbrush.visible = true; B.hairbrush.position.set(...P(-6, 3.15, 30)); B.hairbrush.rotation.set(0, 0, 0); H.actor(B.hairbrush);
  put("cousin", -3.6, 0, 25.5, 0.3, idle({ shLZ: -1.0, shLX: -0.5, elL: -0.9, shRZ: 0.2, ...react(882, 0.8) }), "smug");
  const ring = [["e1", -10.1, 30.6, HP], ["e2", -9.8, 24.6, HP * 0.8]];
  for (const [k, x, z, ry] of ring) put(k, x, 0, z, ry, idle({ waistX: 0.75 * bow, neckX: 0.25 * bow, shLX: 0.3 * bow, shRX: 0.3 * bow }), bow > 0.5 ? "smile" : "shock");
  path(879, 924, [-6, 3.0, 54], [-6.2, 4.2, 48], [-6.4, 4.0, 28.5], [-6, 4.0, 28.5], 50, 46, { blur: 0.25 }); plume("spark", [-6, 6.0, 30], { n: 12, spread: 1.3, rise: 2, life: 24, size: 0.5 }); ring.forEach(([k]) => CULL.push([k, null])); cull();
  crowd(0, 4, { max: 8, gap: 0.25 }); cull(); }]);
// 26 (925-976) "Mr. Lopez cheated with a power washer.": Lopez blasts a stone clean, spray + dirt everywhere
SH.push([925, 977, () => { set(5, 4, 40);
  put("lopez", 4.4, 0, 3.4, Math.PI, idle({ shRX: -1.2, shLX: -0.9, elR: -0.3, elL: -0.5, waistX: 0.1, waistY: 0.1 * Math.sin(f * 0.4), ...BZZ(0.5), ...glanceTo(4.4, 3.4, Math.PI, -7, 9, 0.9), ...react(928, 1.0) }), "laugh"); hold(B.washer, "lopez"); aim(B.washer, [0, 1, 0], [-1, 0, 0]); H.actor(B.washer);
  const w = wristOf("lopez", "R"); plume("spray", [w[0], w[1] + 1.0, w[2] - 2.6], { n: 44, spread: 0.45, rise: 0, life: 9, dz: -0.3, size: 1.2, shrink: false }); plume("dirt", [4.2, 3, -0.8], { n: 16, spread: 2, rise: 3, life: 12, size: 0.5 });
  cam(925, 976, [-7.5, 3.6, 9.5], [5.0, 3.6, 1.2], 46, { push: 0.1, shake: 0.2, blur: 0.25 }); crowd(0, 4, { max: 10, gap: 0.2, avoid: [[4.4, 3.4, 3.5]] }); cull(); }]);
// 27 (977-1033) "He washed the names off 3 graveyards.": three stones, the names washed away one after another
SH.push([977, 1034, () => { set(20, 52, 50); const x = lerp(11, 29, sm(k01(982, 1030)));
  for (let i = 0; i < 3; i++) { B.names[i].visible = true; B.names[i].material.opacity = 1 - sm(k01(986 + i * 15, 1000 + i * 15)); }
  const cx = lerp(2, 24, k01(977, 1033)); put("lopez", x, 0, 58.6, Math.PI, idle({ shRX: -1.2, shLX: -0.9, elR: -0.3, elL: -0.5, waistX: 0.1, ...BZZ(0.4), ...glanceTo(x, 58.6, Math.PI, cx, 66, 1.0) }), "smug"); hold(B.washer, "lopez"); aim(B.washer, [0, 1, 0], [-1, 0, 0]); H.actor(B.washer);
  const w = wristOf("lopez", "R"); plume("spray", [w[0], w[1] + 1.0, w[2] - 2.6], { n: 44, spread: 0.45, rise: 0, life: 9, dz: -0.32, size: 1.2, shrink: false });
  path(977, 1033, [8, 4.6, 70], [26, 4.4, 70], [11.5, 3.6, 57], [29.5, 3.6, 57], 46, 46, { blur: 0.25 }); }]);
// 28 (1034-1060) "He's in jail.": Lopez in stripes between the bars, a sad little wave
SH.push([1034, 1061, () => { set(-24, 25, 40);
  put("lopezJ", -24.55, 0, 24.4, 0.0, idle({ ...POSES.wave(f), neckZ: 0.1, shLZ: -0.1 }), "sad");
  mcu(1034, 1060, -24.55, 24.4, 0, { d: 10.6, fov: 40, push: 0.2 }); }]);
// 29 (1061-1125) "Every toothbrush in town comes from Mrs.": the queue at the shop, crane in
SH.push([1061, 1126, () => { set(22, -12, 60); const q = ["e9", "e10", "e11", "e12", "e13", "e14", "e15"];
  q.forEach((k, i) => put(k, 20.5 + i * 2.7, 0, -17.2 + 0.25 * (i % 2), -HP, idle({ bob: 0.04 * Math.abs(Math.sin(f * 0.2 + i)), shLX: -0.2, ...react(1064 + i * 4, 0.4) }), i % 3 ? "smile" : "grin"));
  path(1061, 1125, [48, 15, 12], [34, 11.5, 5], [30, 3.8, -17.4], [19, 5.6, -20], 46, 42, { blur: 0.3 }); q.forEach((k) => CULL.push([k, null])); cull(); }]);
// 30 (1126-1151) "Bristle's shop.": the sign, then up the giant toothbrush on the roof
SH.push([1126, 1152, () => { set(16, -22, 60);
  path(1126, 1151, [20.2, 4.0, 2], [17, 13, -6], [16, 7.6, -24], [15, 21, -25], 48, 54, { blur: 0.3 }); }]);
// 31 (1152-1186) "She never cleans graves.": Mrs. Bristle rocks in her chair with her tea
SH.push([1152, 1187, () => { set(22, -17, 40); const rk = 0.07 * Math.sin(f * 0.14);
  B.chairPivot.rotation.x = rk; put("gran", 22.5, 0, -18.6, 0.0, idle({ ...POSES.sit(), shRX: -0.95, elR: -1.5, shLX: -0.5, waistX: 0.0 }), "smile"); hold(B.tea, "gran"); aim(B.tea, [0, 1, 0], [1, 0, 0]); H.actor(B.tea); CH.gran.root.rotation.x = rk;
  mcu(1152, 1186, 22.5, -18.6, 0.0, { d: 10.4, fov: 40, y: 2.8, push: 0.18 }); }]);
// 32 (1187-1252) "She says her knees are 300 years old.": her knees, cobwebs, a crack, then the wink
SH.push([1187, 1253, () => { set(22, -17, 40); const rk = 0.04 * Math.sin(f * 0.14);
  B.chairPivot.rotation.x = rk; put("gran", 22.5, 0, -18.6, 0.0, idle({ ...POSES.sit(), shRX: -0.8, shLX: -0.8, elR: -0.6, elL: -0.6, ...(f > 1226 ? { shRX: -0.95, elR: -1.5 } : {}) }), f > 1226 ? "wink" : "worried"); CH.gran.root.rotation.x = rk;
  B.webs.visible = f < 1226; B.webs.position.set(22.0, 1.9, -16.2); B.webs.scale.setScalar(0.7); if (f > 1226) { hold(B.tea, "gran"); aim(B.tea, [0, 1, 0], [1, 0, 0]); H.actor(B.tea); }
  if (f < 1226) cam(1187, 1225, [24.6, 1.5, -9.8], [22.2, 2.0, -17.2], 40, { push: 0.1, blur: 0.3 }); else mcu(1226, 1252, 22.5, -18.6, 0.0, { d: 8.6, fov: 38, y: 2.8, push: 0.2 }); }]);
// 33 (1253-1296) "Every brush comes with a free cookie.": the counter, the cookie jar, a free cookie held out to the lens
SH.push([1253, 1297, () => { set(OX + 400, OZ, 40); const [gx, , gz] = CN(0.4, 0, -4.8);
  put("gran", ...CN(0.4, 0, -4.8), 0.0, idle({ shLZ: -0.2, shRX: -1.1, shRZ: -0.85, elR: -1.0, shLX: -0.2, ...react(1262, 1.0) }), f > 1280 ? "wink" : "smile"); hold(B.cookie, "gran"); aim(B.cookie, [0, 1, 0.1], [0, 0, 1]); H.actor(B.cookie);
  mcu(1253, 1296, gx, gz, 0.0, { d: 8.2, fov: 38, y: 3.6, lat: -0.4, push: 0.2, drift: 0.6 }); }]);

// ======================= 1297-1752: THE MAYOR, HEX'S WORST BRUSH, STEVE, THE NIGHT TALK =======================
const queue = (t0 = 0) => { ["e9", "e10", "e11", "e12", "e13", "e14", "e15"].forEach((k) => CULL.push([k, null])); ["e9", "e10", "e11", "e12", "e13", "e14", "e15"].forEach((k, i) => put(k, 20.5 + i * 2.7, 0, -17.2 + 0.25 * (i % 2), -HP, idle({ bob: 0.04 * Math.abs(Math.sin(f * 0.2 + i)), shLX: -0.2 }), i % 3 ? "smile" : "grin")); };
const M0 = [17.4, 0, -8.4];                          // where the mayor stops
// 34 (1297-1347) "Our mayor buys 40 toothbrushes a day.": out of the shop with a wobbling tower of 40 brushes
SH.push([1297, 1348, () => { set(18, -12, 60); const k = k01(1297, 1346), x = lerp(15.6, M0[0], sm(k)), z = lerp(-19.0, M0[2], sm(k)), wob = 0.5 + 1.2 * k;
  put("mayor", x, 0, z, 0.55, walk(Math.hypot(M0[0] - 15.6, M0[2] + 19.0) * sm(k) / 0.66, 0.7 * (1 - 0.6 * sm(k01(1334, 1346))), { shRZ: 0.9, shRX: -0.2, elR: -1.55, neckY: 0.1 * Math.sin(f * 0.2), sway: 0.05 * Math.sin(f * 0.23) }), "grin");
  const w = wristOf("mayor", "R"); stackAt(w[0] + 0.2, w[1] + 0.4, w[2], wob); queue();
  path(1297, 1347, [41, 14.5, 7], [33, 13.4, 3], [17.5, 7.4, -13.0], [17.8, 5.6, -11.0], 52, 50, { blur: 0.3 }); cull(); }]);
// 35 (1348-1367) "He doesn't brush.": he lets go, the tower topples (physics), a shrug
SH.push([1348, 1368, () => { set(18, -12, 60); const dn = sm(k01(1348, 1356)), f0 = f;
  f = 1348; put("mayor", M0[0], 0, M0[2], 0.55, idle({ shRZ: 0.9, shRX: -0.2, elR: -1.55 }), "smug"); const w0 = wristOf("mayor", "R"); f = f0;   // the tower's start pose never depends on the frame being rendered (physics replays from it)
  put("mayor", M0[0], 0, M0[2], 0.55, idle({ shRZ: 0.9 * (1 - dn) + dn * -0.55, shRX: -0.2 * (1 - dn) - 0.35 * dn, elR: -1.55 * (1 - dn) - 1.5 * dn, shLZ: -0.55 * dn, shLX: -0.35 * dn, elL: -1.5 * dn, neckX: -0.3 * dn }), "smug");
  const bodies = B.stack.map((g, i) => { g.visible = true; g.position.set(...P(w0[0] + 0.2, w0[1] + 0.7 + i * 0.27, w0[2])); g.rotation.set(0, i % 2 ? 0.4 : -0.4, 0); H.actor(g);
    return { obj: g, mass: 0.2, shape: "box", vel: [1.4 + (i / 40) * 4 * (0.5 + hash(i, 1)), 0, -1.2 - (i / 40) * 3 * hash(i, 2)], spin: [(hash(i, 3) - 0.5) * 7, (hash(i, 4) - 0.5) * 7, (hash(i, 5) - 0.5) * 9], bounce: 0.35, friction: 0.5, start: (i % 3) * 0.02 }; });
  phys("tower", 1348, bodies); queue();
  path(1348, 1367, [34, 7.6, 4], [29, 7.0, 0.5], [18.4, 5.8, -9.5], [18.4, 5.4, -9.8], 50, 48, { blur: 0.3, shake: 0.15 }); cull(); }]);
// 36 (1368-1408) "He just really likes the cookies.": cheeks full, cookie in hand, crumbs
SH.push([1368, 1409, () => { set(18, -12, 60); const ch = Math.sin(f * 0.7);
  put("mayor", M0[0], 0, M0[2], 0.55, idle({ shRX: -1.2, shRZ: -0.3, elR: -1.9, neckX: 0.1 + 0.06 * ch, waistX: 0.04 * ch, shLX: -0.7, shLZ: 0.1, elL: -1.5 }), "grin", { mouth: talk(f * 0.8) });
  hold(B.cookie, "mayor"); aim(B.cookie, [0, 1, 0.2], [0, 0, 1]); H.actor(B.cookie); const hd = headOf("mayor"); plume("crumb", [hd[0] + 0.8, hd[1] - 0.6, hd[2] + 0.9], { n: 18, spread: 1.4, rise: 2.2, life: 16, size: 0.4 });
  mcu(1368, 1408, M0[0], M0[2], 0.55, { d: 8.6, fov: 42, push: 0.25 }); }]);
// 37 (1409-1425) "And me?": Hex, deadpan
SH.push([1409, 1426, () => { set(-2, 16, 40);
  put("hex", -2, 0, 16, 0.1, idle({ ...react(1410, 0.5) }), "sad", { mouth: talk(f) }); mcu(1409, 1425, -2, 16, 0.1, { d: 7.4, fov: 38, push: 0.18 }); }]);
// 38 (1426-1473) "I've got the worst toothbrush in town.": Hex's 3 pins in front of a row of huge full brushes
SH.push([1426, 1474, () => { set(-2, 16, 40); const up = { shRZ: 2.3, shRX: -0.15, elR: -0.8 };
  put("hex", -3, 0, 22, 0.1, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, ...react(1428, 0.6) }), "sad", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush);
  [["e1", -6.0], ["e4", 0.0]].forEach(([k, x], i) => { put(k, x, 0, 13.5 + (i % 2) * 1.5, 0.1 - x * 0.02, idle({ ...up, shLZ: -0.2, ...react(1432 + i * 3, 0.7) }), "grin"); hold(B.brushes[i * 3 + 1], k); aim(B.brushes[i * 3 + 1], [0, 1, 0], [1, 0, 0.05]); H.actor(B.brushes[i * 3 + 1]); });
  mcu(1426, 1473, -3, 22, 0.1, { d: 11.5, fov: 48, ly: 4.7, push: 0.2 }); CULL.push(["e1", B.brushes[1]], ["e4", B.brushes[4]]); cull(); }]);
// 39 (1474-1502) "3 bristles.": macro, the three pins pop up one by one
const ARMOUT = { shRZ: 1.0, shRX: -0.5, elR: -1.25 };   // the palm held out to his side: for the macros, so his head stays out of the frame
const hexMacro = () => { put("hex", -3, 0, 22, 0.1, idle({ shRZ: 2.55, shRX: -0.15, elR: -0.7, waistX: -0.05 }), "sad", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush); return tipOf(B.hexbrush); };
SH.push([1474, 1503, () => { set(-2, 20, 40); const T = hexMacro();
  [0, 1, 2].forEach((i) => { const t = f - (1476 + i * 8), s = t < 0 ? 0.001 : 1 + 0.5 * spring(t, 0.7, 0.2) * 1.0; B.hexbrush.children[3 + i].scale.set(Math.max(0.001, Math.min(1.3, s * Math.min(1, t / 3 + 0.2))), Math.max(0.001, Math.min(1.3, s)), 1); });
  cam(1474, 1502, [T[0] - 0.15, T[1] - 0.2, T[2] + 5.4], [T[0] - 0.2, T[1] - 0.45, T[2]], 24, { push: 0.1, blur: 0.5 }); }]);
// 40 (1503-1537) "Larry, Barry and Gary.": the three name tags, dolly-zoom
SH.push([1503, 1538, () => { set(-2, 20, 40); const T = hexMacro(); const pins = [0, 1, 2].map((i) => { const v = B.hexbrush.children[3 + i].localToWorld(new V3(0.2, 0, 0)); return [v.x - PX, v.y, v.z - PZ]; });
  [1503, 1514, 1522].forEach((t0, i) => { const t = f - t0, tg = B.tags[i]; tg.visible = t >= 0; const sc = t < 0 ? 0.01 : Math.max(0.01, 1 - 0.3 * (1 - spring(t, 0.6, 0.15)) - 0.5 * Math.max(0, 1 - t / 4)); tg.scale.setScalar(sc * 0.62); tg.position.set(pins[i][0] + 1.9 + PX - PX, pins[i][1], pins[i][2] + 0.4); tg.position.x = pins[i][0] + 1.85 + 0; tg.position.set(PX + pins[i][0] + 1.25, pins[i][1], PZ + pins[i][2] + 0.4); H.actor(tg); });
  const k = sm(k01(1503, 1537)), d = lerp(12, 5.0, k), fv = 2 * Math.atan(2.5 / d) * 180 / Math.PI;
  cam(f, f + 1, [T[0] + 0.7, T[1] - 0.2, T[2] + d], [T[0] + 0.7, T[1] - 0.2, T[2]], fv, { push: 0, drift: 0, blur: 0.5 }); }]);
// 41 (1538-1574) "And my best friend is Steve.": Hex smiles, palm up, Steve round with huge eyes
const palmHex = (x, z, face, arm = { shRZ: -0.95, shRX: -0.95, elR: -1.2 }) => { put("hex", x, 0, z, 0.1, idle({ ...PALM, ...arm, shLZ: -0.1, neckX: 0.2, ...react(1540, 0.6) }), face, { mouth: talk(f) }); return steveOn("hex", 0.17); };
SH.push([1538, 1575, () => { set(-2, 18, 40); const w = palmHex(-2, 18, "smile"); steveBlink(11); steveLook(0.4 * Math.sin(f * 0.1), 0.3);
  mcu(1538, 1574, -2, 18, 0.1, { d: 7.6, fov: 40, ly: 3.6, push: 0.2 }); }]);
// 42 (1575-1621) "He's a tomato the size of a pea.": macro, Steve and a pea side by side on the palm
SH.push([1575, 1622, () => { set(-2, 18, 40); const w = palmHex(-2, 18, "smile", ARMOUT); steveBlink(25); steveLook(0.9 + 0.3 * Math.sin(f * 0.15), 0);
  B.pea.visible = true; B.pea.position.set(w.x - PX + 0.85, w.y + 0.17 + 0.27, w.z - PZ - 0.02); H.actor(B.pea);
  cam(1575, 1621, [w.x - PX + 0.4, w.y + 0.9, w.z - PZ + 4.6], [w.x - PX + 0.35, w.y + 0.55, w.z - PZ], 30, { push: 0.3, blur: 0.5 }); }]);
// 43 (1622-1648) "He's flat.": Steve squashed flat as a coin
SH.push([1622, 1649, () => { set(-2, 18, 40); const w = palmHex(-2, 18, "smile", ARMOUT); const t = f - 1624; steveSq(t < 0 ? 1 : Math.max(0.08, 1 - 0.92 * outC(t / 5) + 0.12 * Math.max(0, spring(t - 5, 0.8, 0.2)) * (t > 5 ? 1 : 0))); steveBlink(40); steveLook(0, 0.2);
  cam(1622, 1648, [w.x - PX + 0.1, w.y + 0.45, w.z - PZ + 4.0], [w.x - PX + 0.05, w.y + 0.35, w.z - PZ], 30, { push: 0.25, blur: 0.5 }); }]);
// 44 (1649-1672) "Long story.": flash of what happened: Hex sits down hard, SPLAT
SH.push([1649, 1673, () => { set(-14, 8, 40); const t = f - 1658, yy = t < 0 ? lerp(9, 1.45, Math.pow(k01(1649, 1658), 2)) : 1.45;
  put("hex", -14, yy, 8, HP, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.15, knR: 0.15, shLX: -0.9, shRX: -0.9, shLZ: -0.5, shRZ: 0.5, waistX: t < 0 ? 0.1 : -0.08 * spring(t, 0.8, 0.15), neckX: -0.1 }), t < 0 ? "shock" : "horror", { feet: false });
  B.steve.visible = true; B.steve.position.set(-14 + 0.6, 0.0, 8.2); steveSq(t < 0 ? 1 : 0.1); H.actor(B.steve); if (t >= 0) bits("confetti", 1658, [-13.4, 0.8, 8.2], { n: 30, up: 9, spread: 6, life: 24, size: 0.9, floor: 0.2 });
  cam(1649, 1672, [-8.5, 3.6, 22], [-13.6, 3.6, 8], 46, { push: 0.15, blur: 0.25, expo: 1.12 + 0.7 * Math.max(0, 1 - Math.abs(f - 1658) / 4) }); }]);
// 45 (1673-1707) "Every night I tell them all,": Hex in bed, the amber lamp, the three pins in the cup
const bedSet = () => { set(OX, OZ, 40); put("hex", ...BD(-2.6, 3.0, -3.4), 0.0, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: -0.04, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, shRZ: 0.2, shLZ: -0.2, ...react(1675, 0.4) }), "smile", { mouth: talk(f) });
  const c = BD(1.4, 3.7, -5.6); B.hexbrush.visible = true; B.hexbrush.position.set(...P(...c)); B.hexbrush.rotation.set(0, 0, 0); H.actor(B.hexbrush); steveAt(PX + BD(2.5, 3.6, -5.0)[0], 3.6, PZ + BD(2.5, 3.6, -5.0)[2], -0.3); steveLook(-0.3, 0.1); steveBlink(15); };
SH.push([1673, 1708, () => { bedSet(); const [bx, , bz] = BD(-2.6, 0, -3.4); cam(1673, 1707, BD(-0.9, 6.0, 11.0), BD(-0.7, 5.5, -4.5), 46, { push: 0.07, blur: 0.25, mood: "amber" }); }]);
// 46 (1708-1752) "Hold on, guys." / "Last week,": a whisper to the cup, Steve listening, the lamp glowing
SH.push([1708, 1753, () => { bedSet(); put("hex", ...BD(-2.6, 3.0, -3.4), 0.5, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: 0.06, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, neckY: 0.5 * sm(k01(1708, 1720)), neckX: 0.1 }), f < 1730 ? "smile" : "worried", { mouth: talk(f) });
  cam(1708, 1752, BD(-1.0, 6.0, 11.5), BD(-0.9, 5.4, -4.5), 46, { push: 0.1, blur: 0.25, mood: "amber" }); }]);

// ======================= 1753-2518: THE LAST GRAVEYARD, THE STAGE, THE TOWN BRUSHES AT ONCE, THE CHASE, THE HILL =======================
const hillY = (z) => cl((-136 - z) / 21) * 15.4;     // the ramp's height at world z
const STAGE = [36, 0, 28], MY = [35.6, 2.54, 29.6];  // stage origin, where the mayor stands on it
const lineup = (keys, x0, dx, z0, dz, ry, pose, face, extraFn) => keys.forEach((k, i) => { put(k, x0 + dx * i + (i % 2 ? dx * 0.3 : 0), 0, z0 + dz * (i % 3), ry, idle({ ...pose, ...(extraFn ? extraFn(i) : {}) }), typeof face === "function" ? face(i) : face); });
// 47 (1753-1804) "we reached the very last graveyard.": the green hill, the one stone on top, the whole town gathered at its foot
SH.push([1753, 1805, () => { set(0, -140, 80);
  const g = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12"]; g.forEach((k, i) => put(k, -15 + i * 2.7 + (i % 2) * 0.8, 0, -124 - (i % 3) * 3.6, Math.PI + (i % 4 - 1.5) * 0.08, idle({ bob: 0.02 * Math.sin(f * 0.1 + i) }), "smile"));
  put("hex", 0.5, 0, -118, Math.PI, idle({ shRZ: 0.1 }), "smile");
  path(1753, 1804, [-6, 3.0, -108], [8, 19, -122], [0, 9, -150], [0, 16.8, -168], 52, 48, { blur: 0.3 }); plume("spark", [0, 24.5, -168], { n: 10, spread: 1.6, rise: 2.6, life: 26, size: 0.5 }); g.forEach((k) => CULL.push([k, null])); cull(); }]);
// 48 (1805-1829) "The mayor said,": the mayor on his stage with the megaphone, the bell above
SH.push([1805, 1830, () => { set(36, 28, 40); const bw = 0.7 * spring(f - 1806, 0.45, 0.09); B.bellP.rotation.z = bw;
  const [cx, cz] = front2(MY[0], MY[2], -0.85, 10.4, -0.3);
  put("mayor", MY[0], MY[1], MY[2], 0.0, idle({ shRX: -1.45, shRZ: -0.9, elR: -1.5, shLZ: -0.4, ...glanceTo(MY[0], MY[2], 0.0, cx, cz, 0.9), ...react(1807, 1.0) }), "grin", { mouth: talk(f) }); hold(B.mega, "mayor"); aim(B.mega, [0, 1, 0.1], [1, 0, 0]); H.actor(B.mega);
  mcu(1805, 1829, MY[0], MY[2], -0.85, { d: 10.4, fov: 50, head: 7.2, y: 6.4, ly: 6.9, push: 0.2, lat: -0.3 }); }]);
// 49 (1830-1868) "Every toothbrush in town.": over his shoulder, the whole town cheering with brushes up
SH.push([1830, 1869, () => { set(38, 40, 60);
  put("mayor", MY[0], MY[1], MY[2], 0.0, idle({ shRX: -1.45, shRZ: -0.9, elR: -1.5, shLZ: -0.4 }), "grin"); hold(B.mega, "mayor"); aim(B.mega, [0, 1, 0.1], [1, 0, 0]); H.actor(B.mega);
  const ks = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12", "e13", "e14", "e15"];
  ks.forEach((k, i) => { const r = Math.floor(i / 5), x = 26.5 + (i % 5) * 4.3 + (r % 2) * 2.1, z = 39 + r * 5.6; put(k, x, 0, z, Math.PI + 0.1 * Math.sin(i), idle({ shRZ: 2.5, shRX: -0.1, elR: -0.5, shLZ: -0.3, bob: 0.07 * Math.abs(Math.sin(f * 0.3 + i)) }), "grin"); hold(B.brushes[(i * 5) % 24], k); aim(B.brushes[(i * 5) % 24], [0, 1, 0], [1, 0, 0.05]); H.actor(B.brushes[(i * 5) % 24]); });
  path(1830, 1868, [29.6, 6.4, 32], [33, 6.0, 34], [36, 5.4, 47], [36, 5.2, 45], 56, 52, { blur: 0.3 }); ks.forEach((k, i) => CULL.push([k, B.brushes[(i * 5) % 24]])); cull(); }]);
// 50 (1869-1894) "Tonight.": low on the mayor, fist up, the bell clangs, the sky turns to sunset
SH.push([1869, 1895, () => { set(36, 28, 40); B.bellP.rotation.z = 0.8 * spring(f - 1869, 0.5, 0.09); const k = sm(k01(1869, 1878));
  const [cx, cz] = front2(MY[0], MY[2], -0.85, 9.6, -0.3);
  CH.mayor.waist.children.forEach((c) => { if (Math.abs(c.rotation.z - 0.62) < 1e-6) c.visible = false; });   // the sash would cross his mouth in this low close-up
  put("mayor", MY[0], MY[1], MY[2], 0.1, idle({ shLZ: -2.6 * k, shLX: 0, elL: -0.2, shRX: -1.45, shRZ: -0.9, elR: -1.5, ...glanceTo(MY[0], MY[2], 0.1, cx, cz, 0.9, 0.08), ...react(1870, 1.3) }), "angry", { mouth: talk(f) }); hold(B.mega, "mayor"); aim(B.mega, [0, 1, 0.1], [1, 0, 0]); H.actor(B.mega);
  mcu(1869, 1894, MY[0], MY[2], -0.85, { d: 9.6, fov: 48, head: 7.2, y: 7.3, ly: 7.9, push: 0.25, mood: "sunset", expo: 1.3, lat: -0.3 }); }]);
// 51 (1895-1938) "The whole town brushed at once.": a crane over the valley, everybody in sync
SH.push([1895, 1939, () => { set(0, -10, 80); path(1895, 1938, [-3, 2.8, 46], [-2, 9, 12], [0, 4.6, 12], [0, 4.2, -30], 56, 58, { blur: 0.2 });
  crowd(0, 11, { max: 40, gap: 0.04, sync: true }); cull(); }]);
// 52 (1939-1965) "Dad went bzzzz.": Dad and the electric brush, shaking again, the rows around him in sync
const dadBzz = (a, b, camf) => { const p = stoneXZ(0, 1);
  scrubAt("dad", 0, p[0], p[1], 0.3, { brush: B.electric, dx: -2.0, yaw: -0.6, amp: 0.35, extra: { ...glanceTo(8.4, 1.9, Math.PI - 0.6, 25, 2.4, 1.0), ...BZZ(2.6) }, face: "laugh" });
  const T = tipOf(B.electric); plume("dirt", [T[0], T[1], T[2] + 0.4], { n: 20, spread: 1.8, rise: 3.6, life: 12, size: 0.5, dz: 0.3 }); camf(); crowd(0, 5, { max: 10, gap: 0.2, not: [[0, 1]], sync: true }); cull(); };
SH.push([1939, 1966, () => { set(8, 0, 40); dadBzz(1939, 1965, () => cam(1939, 1965, [24, 3.8, 3.4], [8.0, 4.4, 0.4], 42, { push: 0.15, shake: 0.55, blur: 0.25 })); }]);
// 53 (1966-1998) "Mom went in circles.": the camera stands still in the middle, Mom runs round it, dizzy
SH.push([1966, 1999, () => { set(-6, 20, 60); const a = 2.0 - (f - 1966) * 0.08, R = 7.2, cx = -9, cz = 18.5, mx = cx + R * Math.cos(a), mz = cz + R * Math.sin(a), ry = Math.atan2(Math.sin(a), -Math.cos(a));
  put("mom", mx, 0, mz, ry, addPose(RUN((f - 1966) * 0.42, { ...glanceTo(mx, mz, ry, cx, cz, 1.0), neckZ: 0.1 * Math.sin(f * 0.4) }), { shLX: -0.1, shLZ: -1.7, elL: -0.3, shRX: 0.7, shRZ: 0.35, elR: -0.3 }), f > 1985 ? "worried" : "laugh"); hold(B.brushes[3], "mom", "L"); aim(B.brushes[3], [0.4 * Math.cos(ry), 1, -0.4 * Math.sin(ry)], [1, 0, 0]); H.actor(B.brushes[3]);
  cam(f, f + 1, [cx, 3.2, cz], [mx, 3.7, mz], 66, { push: 0, drift: 0, blur: 0.3 }); }]);
// 54 (1999-2041) "They let Mr. Lopez out to help.": the bars rise, he steps out with a brush
SH.push([1999, 2042, () => { set(-24, 28, 50); const up = sm(k01(2004, 2018)), w = sm(k01(2014, 2041)); B.jailBars.position.y = 8.2 * up; const z = lerp(24.4, 35, w);
  put("lopezJ", -24.55, 0, z, 0.0, f < 2014 ? idle({ shRZ: 0.0, ...react(2006, 0.6) }) : walk((z - 24.4) / 0.805, 0.85, { shRZ: 1.0, elR: -1.5, neckY: 0.05 * Math.sin(f * 0.2) }), f < 2012 ? "worried" : "grin"); hold(B.brushes[0], "lopezJ"); aim(B.brushes[0], [0, 1, 0], [1, 0, 0.05]); H.actor(B.brushes[0]);
  path(1999, 2041, [-24, 3.2, 40], [-23, 3.8, 51], [-24.5, 4.4, 26], [-24.5, 4.4, 34], 40, 42, { blur: 0.25 }); }]);
// 55 (2042-2065) "For 3 days,": day 1, day 2, day 3: the bristle pile round Mom and Dad grows
const pile = (n, cx, cz, r) => { const pool = B.fx.bristle; for (let i = 0; i < n; i++) { const m = pool[100 + i]; m.position.set(...P(cx + (hash(i, 21) - 0.5) * 2 * r, 0.15, cz + (hash(i, 22) - 0.5) * 2 * r)); m.rotation.set(0, hash(i, 23) * 6, HP); m.scale.set(1, 2.6, 1); m.visible = true; } };
SH.push([2042, 2066, () => { const d = f < 2049 ? 0 : f < 2056 ? 1 : 2; set(7, 2, 40, [30 - 22 * d, 70 - 30 * d, 40]); const a = stoneXZ(0, 0), b = stoneXZ(0, 1);
  scrubAt("dad", 2, a[0], a[1], 0.3, { extra: GLANCE(-1), face: d ? "worried" : "smile" }); scrubAt("mom", 3, b[0], b[1], 1.9, { extra: GLANCE(-1), face: d ? "worried" : "smile" });
  pile([14, 50, 60][d], 7, 3, 6); for (const t0 of [2043, 2047, 2051, 2055, 2059, 2063]) bits("bristle", t0, [4, 4.6, 0.6], { n: 8, up: 7, spread: 3, life: 18, size: 1.0 });
  cam(2042, 2065, [24, 3.2, 12], [6.4, 3.4, 1.1], 46, { push: 0.1, blur: 0.2, shake: 0.12 }); }]);
// 56 (2066-2104) "bristles fell like snow.": bristles drift past the lens, kids and dogs catching them
SH.push([2066, 2105, () => { set(0, 12, 80); dogAt(0, 8.8, 11.5, -1.9, 0.6); dogAt(1, -9.4, 9.5, -0.8, 0.6);
  snow(-24, 22, 2, 30, 22, { n: 160, speed: 3.4, size: 2.2 });
  ["e17", "e18", "e19", "e20", "e21"].forEach((k, i) => { const x = -4.6 + i * 2.3, z = 12.5 + ((i + 1) % 2) * 2.4; put(k, x, 0, z, 0.5 - i * 0.25, idle({ shRZ: 2.2 + 0.2 * Math.sin(f * 0.4 + i), shLZ: -2.2, shRX: -0.2, neckX: -0.6, bob: 0.1 * Math.abs(Math.sin(f * 0.35 + i)) }), "laugh", { scale: 0.64 }); });
  path(2066, 2104, [-13, 3.0, 28], [-5, 3.6, 24], [-1, 4.2, 10], [2, 3.6, 8], 52, 48, { blur: 0.25 });
  ["e17", "e18", "e19", "e20", "e21"].forEach((k) => CULL.push([k, null])); crowd(0, 5, { max: 12, gap: 0.05, avoid: [[8.8, 11.5, 3], [-9.4, 9.5, 3], [-0.4, 13.7, 8]] }); cull(); }]);
// 57 (2105-2154) "Mrs. Bristle sold out in an hour.": SOLD OUT over the door, coins flying
SH.push([2105, 2155, () => { set(16, -14, 50); const t = f - 2114; B.soldout.visible = t >= 0; B.soldout.scale.setScalar(t < 0 ? 0.01 : 1 + 0.3 * spring(t, 0.55, 0.13) - 0.3 * Math.max(0, 1 - t / 3)); H.actor(B.soldout);
  put("gran", 14.4, 0, -19.2, 0.0, idle({ shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6, shLX: -0.3, shRX: -0.3, ...react(2116, 1.0) }), "laugh"); for (const t0 of [2116, 2124, 2132, 2140, 2148]) bits("spark", t0, [14.4, 7.4, -18.8], { n: 14, up: 9, spread: 6, life: 24, size: 0.9, floor: 0.2 });
  path(2105, 2154, [23, 7.2, 2], [19.8, 7.0, -5.5], [15.2, 4.6, -21], [15.2, 4.4, -20.6], 52, 48, { blur: 0.25 }); }]);
// 58 (2155-2201) "We cleaned every grave but one,": dolly down the sparkling clean rows towards the hill
SH.push([2155, 2202, () => { set(0, -50, 100); const k = k01(2155, 2201);
  path(2155, 2201, [0, 2.8, 36], [0, 4.2, -88], [0, 3.8, -20], [0, 8.6, -150], 56, 54, { blur: 0.15, ease: (x) => x });
  for (let i = 0; i < 3; i++) plume("spark", [-8 + i * 8, 3, 8 - ((f * 2 + i * 40) % 90)], { n: 12, spread: 2, rise: 3, life: 22, size: 0.6 }); crowd(0, 11, { max: 24, gap: 0.2, amp: 0.7 }); cull(); }]);
// 59 (2202-2260) "and every toothbrush in town was bald.": a row of sad faces, the bald brushes slip out of their fingers (physics)
SH.push([2202, 2261, () => { set(0, 24, 50); const keys = ["e2", "e4"], xs = [-2.0, 1.7], f0 = f, rel = sm(k01(2234, 2246)); const starts = [];
  f = 2202; keys.forEach((k, i) => { put(k, xs[i], 0, 22 + (i % 2), 0.0, idle({ shRX: -1.3, shRZ: -0.55, elR: -1.1 }), "sad"); hold(B.bald[i], k); aim(B.bald[i], [0, 1, 0], [1, 0, 0.05]); starts.push([B.bald[i].position.clone(), B.bald[i].quaternion.clone()]); }); f = f0;
  keys.forEach((k, i) => { put(k, xs[i], 0, 22 + (i % 2), 0.0, idle({ shRX: -1.3 + 1.3 * rel, shRZ: -0.55 + 0.55 * rel, elR: -1.1 + 1.0 * rel, neckX: 0.25 * rel }), f > 2240 ? "cry" : "sad"); });
  const bodies = B.bald.slice(0, 2).map((g, i) => { g.visible = true; g.position.copy(starts[i][0]); g.quaternion.copy(starts[i][1]); H.actor(g); return { obj: g, mass: 0.2, shape: "box", vel: [(i - 2) * 0.6, 0.5, 1.2], spin: [2 + i, 1, 3 - i], bounce: 0.4, friction: 0.5, start: 1.1 + i * 0.05 }; });
  phys("bald", 2202, bodies); camAt(2202, 2260, -0.2, 23, 0.0, 22, 0, 4.4, 4.0, 40, { push: 0.2, blur: 0.2 }); }]);
// 60 (2261-2300) "Then the whole town looked at Larry,": every head turns to the lens, one after another
const arc = () => { const ks = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12", "e13", "e14", "e15", "e16"]; return ks; };
SH.push([2261, 2301, () => { set(0, -2, 60);
  arc().slice(0, 5).forEach((k, i) => { const r = i < 3 ? 0 : 1, x = r ? (i - 3) * 3.3 - 1.65 : (i - 1) * 3.3, z = r ? 5.4 : 9, side = i % 2 ? 1 : -1, t = sm(k01(2264 + i * 1.6, 2278 + i * 1.6)); put(k, x, 0, z, 0.0, idle({ neckY: side * 0.9 * (1 - t), neckX: 0.05 }), t > 0.5 ? "suspicious" : "smile"); });
  cam(2261, 2300, [0, 8.5, 25], [0, 4.4, 6], 56, { push: 0.05, blur: 0.25 }); arc().slice(0, 5).forEach((k) => CULL.push([k, null])); crowd(0, 3, { max: 10, gap: 0.2, avoid: [[0, 7, 5.5]] }); cull(); }]);
// 61 (2301-2334) "Barry and Gary.": dolly-zoom on Hex, sweating, the three pins trembling
SH.push([2301, 2335, () => { set(0, 6, 60);
  const ar = arc().slice(0, 10); ar.forEach((k, i) => { const r = Math.floor(i / 5), x = -8.6 + (i % 5) * 4.3 + r * 2.1, z = 5.5 - r * 3.6; put(k, x, 0, z, 0.0, idle({ neckX: 0.05 }), "suspicious"); });
  put("hex", 0, 0, 14, 0.0, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, ...BZZ(1.6), neckX: 0.1 }), "horror", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush);
  bits("spray", 2301, [-0.8, 6.0, 15], { n: 6, up: 3, spread: 1.0, life: 20, size: 0.4, floor: 3 });
  const k = sm(k01(2301, 2334)), d = lerp(15, 6, k), fv = 2 * Math.atan(3.4 / d) * 180 / Math.PI;
  cam(f, f + 1, [0.2, 4.2, 14 + d], [0.2, 4.4, 14], fv, { push: 0, drift: 0, blur: 0.3 }); ar.forEach((k) => CULL.push([k, null])); cull(); }]);
// 62 (2335-2356) "I ran.": Hex bursts into a run, straight at the lens
SH.push([2335, 2357, () => { set(0, 22, 60); const k = k01(2335, 2356), z = 12 + 9 * k * k + 0.0, sp = 0.5 * Math.min(1, k * 3);
  put("hex", 0.4 * Math.sin(k * 3), 0, z, 0.0 + 0.1 * Math.sin(k * 5), RUN((z - 12) / 1.37, { shRZ: 0.2, ...react(2336, 1.2) }), "horror", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush);
  cam(2335, 2356, [1.8, 1.7, z + 9.5], [0, 3.8, z], 52, { push: 0.0, shake: 0.2, blur: 0.25 }); }]);
// 63 (2357-2394) "The whole town ran after me,": the mob charges, brushes up (a V behind Hex across the open plaza)
SH.push([2357, 2395, () => { set(0, 10, 80); const t = f - 2357, lz = 46 + 0.5 * t;
  put("hex", 0, 0, lz, 0.0, RUN((f - 2357) * 0.365, { ...BZZ(0.3) }), "horror", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush);
  const mob = [["dad", -4.0, -5.4], ["mom", 3.4, -5.8], ["e1", -3.0, -11.4], ["e2", 3.0, -12.2], ["e3", 0.0, -14.5], ["e4", -1.2, -18.0], ["e5", 3.0, -18.6]];
  mob.forEach(([k, dx, dz], i) => { put(k, dx, 0, lz + dz, 0.0, RUN((f - 2357) * 0.365 + i * 1.3, { shRZ: 2.2, shRX: -0.2, elR: -0.7, shLZ: -0.5 }), "angry"); hold(B.brushes[(i * 3) % 24], k); aim(B.brushes[(i * 3) % 24], [0, 1, 0.1], [1, 0, 0]); H.actor(B.brushes[(i * 3) % 24]); if (k[0] === "e") CULL.push([k, B.brushes[(i * 3) % 24]]); });
  cam(f, f + 1, [0.6, 9.6, lz + 10.0], [0, 2.6, lz - 3.2], 60, { push: 0, drift: 0, blur: 0.2, shake: 0.2 }); cull(); }]);
// 64 (2395-2444) "and Dad went bzzzz the whole way.": a tracking shot ahead of the runners, Dad buzzing in front
SH.push([2395, 2445, () => { set(0, -40, 100); const t = f - 2395, lz = -20 - 0.62 * t;
  put("dad", 0.15, 0, lz, Math.PI, addPose(RUN((f - 2395) * 0.45 + 1, { ...BZZ(0.9), ...glanceTo(0, lz, Math.PI, 0.2, lz - 18, 0.9) }), { shRX: -0.35, shRZ: 0.3, elR: -0.4 }), "laugh"); elec("dad", [0.4, 1, -0.2]);
  [["e1", -0.55, 6.2], ["e2", 0.55, 12.4], ["e3", -0.55, 18.6]].forEach(([k, dx, dz], i) => { CULL.push([k, B.brushes[(i * 5 + 3) % 24]]); put(k, dx, 0, lz + dz, Math.PI, RUN((f - 2395) * 0.45 + i * 1.7, { shRZ: 2.1, elR: -0.7, ...glanceTo(dx, lz + dz, Math.PI, 0.2, lz - 18, 0.8) }), "angry"); hold(B.brushes[(i * 5 + 3) % 24], k); aim(B.brushes[(i * 5 + 3) % 24], [0, 1, 0.1], [1, 0, 0]); H.actor(B.brushes[(i * 5 + 3) % 24]); });
  cam(f, f + 1, [0.0, 5.4, lz - 11.5], [0.0, 3.6, lz + 3.5], 54, { push: 0, drift: 0, blur: 0.25, shake: 0.35 }); cull(); }]);
// 65 (2445-2518) "Up the hill, to the very last grave.": Hex climbs the ramp, the camera cranes up with him, the town stops at the foot
SH.push([2445, 2519, () => { set(0, -150, 80); const k = sm(k01(2450, 2502)), z = lerp(-132, -166.4, k), y = hillY(z) + 0.28, pant = k01(2502, 2518) > 0 ? 1 : 0;
  put("hex", 0, y, z, Math.PI, k < 1 ? RUN(k * 30.1, { shLZ: -0.1 }) : idle({ waistX: 0.18 + 0.04 * Math.sin(f * 0.5), neckX: 0.2, bob: 0.03 * Math.sin(f * 0.5), shRX: -0.4, elR: -0.9 }), k < 1 ? "horror" : "worried"); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush);
  ["dad", "mom", "mayor", "lopezJ", "e1", "e2", "e3", "e4"].forEach((key, i) => { const x = -9 + i * 2.6, zz = -124 - (i % 3) * 2.6; put(key, x, 0, zz, Math.PI, idle({ shRZ: 2.2, elR: -0.7, bob: 0.04 * Math.abs(Math.sin(f * 0.3 + i)) }), "angry"); hold(B.brushes[(i * 3) % 24], key); aim(B.brushes[(i * 3) % 24], [0, 1, 0.1], [1, 0, 0]); H.actor(B.brushes[(i * 3) % 24]); });
  path(2445, 2518, [17, 5.4, -132], [5, 21.0, -153], [0, 4.6, -139], [0, 17.4, -168], 52, 48, { blur: 0.25 }); }]);

// ======================= 2519-2799: THE LAST GRAVE: "I brushed", Larry, Barry, Gary, the moss, Steve =======================
const HY = 15.5;                                              // the plateau top (world y)
let ZF = null; const zface = () => { if (ZF === null) { B.room.updateMatrixWorld(true); ZF = new THREE.Box3().setFromObject(B.lastStone).max.z - PZ; } return ZF; };   // the stone's front face (room-local z)
const edgeX = (p) => ((p * 222 - 15) / 192 - 0.5) * 3.4 * 1.5;   // stone-face x where the moss still starts (p = 0 all moss ... 1 all clean)
const HXZ = [-0.6, -161.2];                                   // Hex when he faces the lens on the hill
const hexMac = (face = "sad") => { put("hex", HXZ[0], HY, HXZ[1], 0.1, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, ...BZZ(0.4) }), face, { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush); return tipOf(B.hexbrush); };
const pinAt = (f1, i) => { const f0 = f; f = f1; hexMac(); B.hexbrush.updateMatrixWorld(true); const v = B.hexbrush.children[3 + i].localToWorld(new V3(0.2, 0, 0)); f = f0; return [v.x - PX, v.y, v.z - PZ]; };
// pin i pops off at frame t0 and flies (a plain ballistic arc with spin, gravity -14 so it hangs in the macro frame)
const pop = (i, t0, v) => { if (f < t0) return; const s = pinAt(t0, i), t = (f - t0) / 30, m = B.pinFx[i], kid = B.hexbrush.children[3 + i]; kid.scale.set(0.001, 0.001, 0.001);
  m.visible = true; m.position.set(...P(s[0] + v[0] * t, s[1] + v[1] * t - 7 * t * t, s[2] + v[2] * t)); m.rotation.set(2.5 * t, 3 * t, 4.2 * t + 0.3); H.actor(m);
  bits("spark", t0, s, { n: 10, up: 3, spread: 3, life: 12, size: 0.5, floor: s[1] - 1 }); bits("moss", t0 + 1, s, { n: 8, up: 2, spread: 1.6, life: 14, size: 0.35, floor: s[1] - 1 }); };
const gone = (i) => { B.hexbrush.children[3 + i].scale.set(0.001, 0.001, 0.001); };
// 66 (2519-2544) "I brushed.": Hex scrubs the last stone with everything he has, moss flying
SH.push([2519, 2545, () => { set(0, -164, 40); const zf = zface(), k = k01(2519, 2544), p = 0.1 * k, tx = edgeX(p) + 0.5 + 0.9 * Math.sin(f * 0.55); B.lastDraw(p);
  const ry = Math.PI - 0.9, px = tx - Math.sin(ry) * 2.6, pz = zf + 0.15 - Math.cos(ry) * 2.6, cx = 8.5, cz = -161.5;
  scrubTo("hex", B.hexbrush, tx, zf + 0.15, ry, f * 0.55, { y: HY, amp: 1.3, face: "angry", extra: { waistY: -0.25, ...glanceTo(px, pz, ry - 0.25, cx, cz, 0.95), ...BZZ(0.7) } });
  const T = tipOf(B.hexbrush); plume("moss", [T[0], T[1], zf + 0.4], { n: 18, spread: 1.4, rise: 3.2, life: 12, size: 0.55, dz: 0.5 }); plume("dirt", [T[0], T[1], zf + 0.4], { n: 10, spread: 1.0, rise: 2.4, life: 10, size: 0.35, dz: 0.4 });
  cam(2519, 2544, [cx, 18.6, cz], [-2.2, 19.5, -166.4], 52, { push: 0.2, shake: 0.3, blur: 0.3 }); }]);
// 67 (2545-2565) "Larry fell out.": macro, the yellow pin pops off the brush
SH.push([2545, 2566, () => { set(-1, -163, 40); const T = hexMac("worried"); pop(0, 2549, [2.4, 4.4, 1.6]);
  cam(2545, 2565, [T[0] - 0.1, T[1] - 0.05, T[2] + 5.0], [T[0] - 0.35, T[1] + 0.05, T[2]], 30, { push: 0.15, blur: 0.5, shake: 0.12 }); }]);
// 68 (2566-2576) "Then Barry.": the other side, the pink pin pops
SH.push([2566, 2577, () => { set(-1, -163, 40); const T = hexMac("worried"); gone(0); pop(1, 2569, [-2.4, 4.6, 1.8]);
  cam(2566, 2576, [T[0] - 1.3, T[1] + 0.25, T[2] + 4.6], [T[0] - 0.3, T[1] + 0.2, T[2]], 30, { push: 0.1, blur: 0.5, shake: 0.12 }); }]);
// 69 (2577-2604) "Gary held on.": the last pin trembles, a slow push-in, the music has stopped
SH.push([2577, 2605, () => { set(-1, -163, 40); const T = hexMac("worried"); gone(0); gone(1); const g = B.hexbrush.children[5], tr = 0.05 * Math.sin(f * 3.1) * (1 + 0.4 * Math.sin(f * 0.3)); g.rotation.z = tr; g.position.y = 1.75 + 0.76 + 0.02 * Math.sin(f * 4.3);
  const t = f - 2583, tg = B.tags[2]; tg.visible = t >= 0; tg.scale.setScalar(t < 0 ? 0.01 : Math.max(0.01, 0.62 * (1 - 0.3 * (1 - spring(t, 0.6, 0.15))))); const gp = g.localToWorld(new V3(0.2, 0, 0)); tg.position.set(gp.x + 1.25, gp.y, gp.z + 0.4); H.actor(tg);
  const k = k01(2577, 2604); cam(f, f + 1, [T[0] - 0.35 - 0.1 * k, T[1] + 0.5, T[2] + lerp(4.8, 2.9, sm(k))], [T[0] - 0.38, T[1] + 0.46, T[2]], lerp(32, 28, k), { push: 0, drift: 0, blur: 0.5, shake: 0.06 }); }]);
// 70 (2605-2613): Hex's relief, the brush at his chest
SH.push([2605, 2614, () => { set(-1, -163, 40); put("hex", HXZ[0], HY, HXZ[1], 0.1, idle({ shRX: -1.2, shRZ: -0.5, elR: -1.5, neckX: 0.15, ...react(2606, 0.5) }), "teary", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush); gone(0); gone(1);
  mcu(2605, 2613, HXZ[0], HXZ[1], 0.1, { d: 8.6, fov: 40, head: HY + 4.6, y: HY + 2.4, push: 0.2 }); }]);
// 71 (2614-2640) "But moss was still stuck": Hex turns from the stone, a worried look at the lens, the moss still on the letters
SH.push([2614, 2641, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(0.2); const cx = 3.2, cz = -153.5, hx = -1.6, hz = -163.6, ry = 0.35;
  put("hex", hx, HY, hz, ry, idle({ shRX: -0.35, elR: -0.9, waistX: 0.1, ...glanceTo(hx, hz, ry, cx, cz, 0.95, 0.0), ...react(2616, 0.5) }), "worried", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush); gone(0); gone(1);
  bits("moss", 2618, [1.4, 20.6, zf + 0.3], { n: 6, up: 1, spread: 0.8, life: 20, size: 0.4, g: 8 });
  cam(2614, 2640, [cx, 19.0, cz], [-0.6, 19.5, -164.4], 46, { push: 0.25, blur: 0.3, shake: 0.08 }); }]);
// 72 (2641-2667): the macro: the clean left edge, and the letters still buried in moss
SH.push([2641, 2668, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(0.22); const k = k01(2641, 2667);
  bits("moss", 2645, [-1.2, 20.8, zf + 0.3], { n: 5, up: 1, spread: 0.5, life: 20, size: 0.3, g: 6 });
  cam(f, f + 1, [-2.0 + 1.0 * k, 19.9, zf + lerp(5.0, 4.0, sm(k))], [-1.9 + 1.0 * k, 19.9, zf], 34, { push: 0, drift: 0, blur: 0.35 }); }]);
// palm shots: Steve on Hex's palm, up on the hill
const palmHill = (face, ry = 0.1, pose = {}) => { put("hex", HXZ[0], HY, HXZ[1], ry, idle({ ...PALM, shRZ: -0.95, shRX: -0.95, elR: -1.2, shLZ: -0.1, neckX: 0.2, ...pose }), face, { mouth: talk(f) }); return steveOn("hex", 0.17); };
// 73 (2668-2687) "Steve looked at me.": Steve turns his big eyes up at the lens
SH.push([2668, 2688, () => { set(-1, -163, 40); const w = palmHill("worried"); steveBlink(11); const k = sm(k01(2668, 2680)); steveLook(0.0, 0.5 * k); B.steveBrows.visible = true;
  cam(2668, 2687, [w.x - PX + 0.1, w.y + 0.55, w.z - PZ + 3.8], [w.x - PX + 0.05, w.y + 0.45, w.z - PZ], 30, { push: 0.25, blur: 0.5 }); }]);
// 74 (2688-2715) "I looked at Steve.": Hex's face, close, eyes down on the little tomato
SH.push([2688, 2716, () => { set(-1, -163, 40); const w = palmHill("suspicious", 0.1, { neckX: 0.5 }); steveBlink(30); steveLook(0, 0.4);
  mcu(2688, 2715, HXZ[0], HXZ[1], 0.1, { d: 7.6, fov: 38, head: HY + 4.5, y: HY + 3.3, push: 0.3, blur: 0.3 }); }]);
// 75 (2716-2739) "Steve nodded.": macro, a firm double nod, brows set
SH.push([2716, 2740, () => { set(-1, -163, 40); const w = palmHill("grin"); steveBlink(50); steveLook(0, -0.2); B.steveBrows.visible = true; const t = f - 2722; B.steve.rotation.x = t < 0 ? 0 : 0.5 * Math.max(0, Math.sin(t / 4 * Math.PI)) * (t < 8 ? 1 : 0) + 0.5 * Math.max(0, Math.sin((t - 8) / 4 * Math.PI)) * (t >= 8 && t < 16 ? 1 : 0);
  cam(2716, 2739, [w.x - PX + 0.1, w.y + 0.5, w.z - PZ + 3.6], [w.x - PX + 0.05, w.y + 0.42, w.z - PZ], 30, { push: 0.2, blur: 0.5 }); }]);
// 76-78 (2740-2799) "He's flat, so he slid right into the cracks.": a flat coin on the stone, wiping the moss away as he goes
const steveCoin = (k) => { const w = 1 + 0.5 * (1 - k); B.steve.scale.set(w, w, k); B.steveEyes.position.set(0, 0.3, 0.34); B.stevePup.forEach((q, i) => q.position.z = 0.08); };
const slideP = (ff) => 0.22 + 0.78 * sm(k01(2744, 2797));
const slideAt = () => { const zf = zface(), p = slideP(f), x = edgeX(p) + 0.2, k = k01(2740, 2764), y = 19.9 + 1.5 * Math.sin((f - 2740) * 0.3) * sm(k01(2744, 2752)) - 0.4 * (1 - sm(k)), sq = f < 2748 ? Math.max(0.1, 1 - 0.9 * outC((f - 2740) / 8)) : 0.1;
  B.lastDraw(p); steveAt(PX + x, y - 0.45, PZ + zf + 0.12 + 0.04 * (sq - 0.1) * 4, -0.55); steveCoin(sq); B.steveBrows.visible = true; steveBlink(20); steveLook(1, 0);
  plume("moss", [x + 0.5, y, zf + 0.45], { n: 18, spread: 1.0, rise: 2.6, life: 14, size: 0.55, dz: 0.6 }); if (f > 2748) plume("spark", [x + 0.3, y, zf + 0.5], { n: 8, spread: 0.8, rise: 1.8, life: 10, size: 0.3, dz: 0.5 }); return [x, y, zf]; };
SH.push([2740, 2765, () => { set(0, -164, 40); const [x, y, zf] = slideAt(); cam(f, f + 1, [x - 0.4, y + 0.2, zf + 5.0], [x + 0.2, y, zf], 32, { push: 0, drift: 0, blur: 0.45 }); }]);
SH.push([2765, 2783, () => { set(0, -164, 40); const [x, y, zf] = slideAt(); cam(f, f + 1, [x + 0.8, y + 0.3, zf + 3.6], [x + 0.1, y, zf], 30, { push: 0, drift: 0, blur: 0.5, shake: 0.1 }); }]);
SH.push([2783, 2800, () => { set(0, -164, 40); const [x, y, zf] = slideAt(); const k = k01(2783, 2799); cam(f, f + 1, [lerp(x - 2.6, 0.4, k), lerp(y + 0.4, 20.2, k), zf + lerp(6.0, 12.0, sm(k))], [lerp(x + 0.5, 0.2, k), lerp(y, 20, k), zf], 38, { push: 0, drift: 0, blur: 0.3 }); }]);

// ======================= 2800-3353: THE REVEAL, GRANDMA, THE 300 YEARS =======================
// 76 (2800-2822) "The tombstone said,": hero shot, Hex holds Steve up to the clean stone, the camera low and pushing in
SH.push([2800, 2823, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(1);
  const w = (() => { put("hex", -3.0, HY, -163.8, Math.PI - 0.1, idle({ ...PALM, shRZ: -0.95, shRX: -0.95, elR: -1.2, shLZ: -0.1, neckX: -0.1 }), "smile"); return steveOn("hex", 0.17); })(); steveBlink(10); steveLook(0, 0.9); B.steveBrows.visible = true;
  plume("spark", [0, 19.8, zf + 0.5], { n: 24, spread: 3.4, rise: 4.5, life: 30, size: 0.6 });
  path(2800, 2822, [3.6, 16.8, -151], [1.6, 18.0, -148.5], [-1.0, 19.4, -167], [-0.6, 19.8, -167], 58, 54, { blur: 0.3 }); }]);
// 77 (2823-2848) "Not dead.": macro push to the first line, a burst of light
SH.push([2823, 2849, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(1); const k = k01(2823, 2848);
  bits("spark", 2827, [-0.4, 21.2, zf + 0.4], { n: 40, up: 6, spread: 9, life: 24, size: 0.7, floor: 18 }); plume("spark", [0, 21.2, zf + 0.6], { n: 14, spread: 2.4, rise: 2.4, life: 22, size: 0.45 });
  cam(f, f + 1, [lerp(-0.8, 0.0, k), lerp(20.8, 21.2, k), zf + lerp(14.0, 11.6, sm(k))], [0, 21.2, zf], 36, { push: 0, drift: 0, blur: 0.3 }); }]);
// 78 (2849-2877) "Gone to work.": the camera slides down the stone to the last two lines
SH.push([2849, 2878, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(1); const k = k01(2849, 2877);
  bits("spark", 2855, [0, 19.9, zf + 0.4], { n: 36, up: 5, spread: 8, life: 24, size: 0.6, floor: 17 }); bits("spark", 2866, [0, 18.6, zf + 0.4], { n: 36, up: 5, spread: 8, life: 24, size: 0.6, floor: 17 });
  cam(f, f + 1, [lerp(0.0, 0.8, k), lerp(21.2, 19.2, k), zf + lerp(11.6, 12.6, sm(k))], [0, lerp(21.2, 19.4, k), zf], 36, { push: 0, drift: 0, blur: 0.3 }); }]);
// 79 (2878-2919) "The whole town turned around.": the town at the foot of the hill spins round, one after another
const TOWN = ["dad", "mom", "mayor", "lopezJ", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12"];
SH.push([2878, 2920, () => { set(0, -124, 60); B.lastDraw(1); const t = f - 2878;
  const LAY = [[-4.3, -123], [0, -123], [4.3, -123], [2.15, -127.4], [-2.15, -127.4], [-4.3, -131.8], [0, -131.8], [-2.15, -136.2]];
  TOWN.slice(0, 8).forEach((k, i) => { const [x, z] = LAY[i], turn = sm(cl((t - 4 - hash(i, 3) * 20) / 6)), sd = i % 2 ? 1 : -1;
    put(k, x, 0, z, Math.PI + sd * Math.PI * turn, idle({ shRZ: 2.2 * (1 - turn) + 0.2 * turn, elR: -0.7 * (1 - turn), bob: 0.25 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 4 - hash(i, 3) * 20) / 6))), neckX: -0.1 * turn }), turn > 0.4 ? "shock" : "angry"); if (turn < 0.5) { const b = B.brushes[(i * 3) % 24]; hold(b, k); aim(b, [0, 1, 0.1], [1, 0, 0]); H.actor(b); } });
  path(2878, 2919, [-4, 5.6, -104], [4, 6.0, -110], [0, 4.6, -125], [0, 4.4, -125], 62, 56, { blur: 0.25 }); TOWN.slice(0, 8).forEach((k, i) => CULL.push([k, null])); cull(); }]);
// 80 (2920-2970) "Mrs. Bristle winked from her shop door.": what they see: a long lens down the valley to the little old lady in the door, winking
SH.push([2920, 2971, () => { set(16, -20, 60); const t = f - 2920;
  put("gran", 16, 0, -16.2, 0.0, idle({ shLZ: -2.3, shLX: -0.3, elL: -0.45 + 0.3 * Math.sin(f * 0.5), neckZ: -0.05 }), t > 28 ? "wink" : "smile"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0], [1, 0, 0]); H.actor(B.cookie);
  path(2920, 2970, [22.5, 16.4, 58], [21.5, 15.4, 58], [16, 4.1, -16.6], [16, 3.7, -16.6], 11, 6.4, { blur: 0.5 }); }]);
// 81 (2971-3007) "Gets in the cracks, dear.": her face, close, the wink and the cookie
SH.push([2971, 3008, () => { set(16, -14, 40); put("gran", 16, 0, -19.2, 0.0, idle({ shLZ: -1.1, shLX: -0.5, elL: -1.9, neckZ: -0.06, ...react(2973, 0.6) }), f > 2990 ? "wink" : "smile", { mouth: f > 2990 ? null : talk(f) }); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0.1], [1, 0, 0]); H.actor(B.cookie);
  mcu(2971, 3007, 16, -19.2, 0.0, { d: 8.2, fov: 38, y: 3.8, lat: -0.3, push: 0.25 }); }]);
// 82 (3008-3022) "Mrs. Bristle was Grandma.": the portrait of young Grandma, the very first picture of the story ...
SH.push([3008, 3023, () => { set(-14, 14, 40); B.portrait.visible = true; B.portrait.position.set(-14, 0, 14); cam(3008, 3022, [-14, 4.6, 31], [-14, 4.7, 14], 42, { push: 0.2, blur: 0.25 }); plume("spark", [-14, 1.5, 15.5], { n: 22, spread: 3.2, rise: 6.5, life: 46, size: 0.8 }); }]);
// 83 (3023-3045): ... match-cut to Mrs. Bristle in the same frame, same wink, the cookie in her hand
SH.push([3023, 3046, () => { set(-14, 14, 40); put("gran", -14, 0, 14, 0.0, idle({ shLZ: -1.1, shLX: -0.5, elL: -1.9, neckZ: -0.05, ...react(3024, 0.7) }), "wink"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0.1], [1, 0, 0]); H.actor(B.cookie);
  plume("spark", [-14, 1.5, 15.5], { n: 22, spread: 3.2, rise: 6.5, life: 46, size: 0.8 }); cam(3023, 3045, [-14, 4.6, 31], [-14, 4.7, 14], 42, { push: 0.2, blur: 0.25 }); }]);
// 84 (3046-3087) "She's 340.": the cake with 340 candles, Mrs. Bristle beside it, shot from the shop yard
SH.push([3046, 3088, () => { set(32, -12, 40); B.cake.visible = true; B.cake.position.set(30, 0, -11); B.cake.rotation.y = Math.PI; const k = k01(3046, 3087);
  put("gran", 37.7, 0, -13.4, Math.PI, idle({ shLZ: -0.2, shRZ: 0.2, ...react(3050, 0.6), neckZ: 0.04 * Math.sin(f * 0.2) }), "smile");
  for (let i = 0; i < 3; i++) plume("smoke", [30 + (i - 1) * 1.1, 7.2 + i * 0.3, -11], { n: 6, spread: 0.5, rise: 1.6, life: 30, size: 0.4 });
  cam(f, f + 1, [lerp(33.0, 33.6, sm(k)), lerp(6.8, 5.8, sm(k)), lerp(-36, -33.4, sm(k))], [33.0, 5.0, -11], lerp(64, 62, k), { push: 0, drift: 0, blur: 0.3 }); }]);
// 85 (3088-3162) "She'd been selling us toothbrushes for 300 years.": the calendar flips through 300 years of ads
SH.push([3088, 3163, () => { set(29, -13, 40); B.calFlip.visible = true; const k = sm(k01(3090, 3150)), yr = 1726 + 300 * k;
  B.calDraw(Math.floor(yr), 0); B.calFlip.rotation.y = Math.PI + 0.1 * Math.sin(f * 0.12);
  for (const t0 of [3100, 3112, 3124, 3136, 3148]) bits("confetti", t0, [29, 8, -14.5], { n: 14, up: 6, spread: 6, life: 22, size: 0.8, floor: 0.2 });
  cam(f, f + 1, [lerp(29.8, 29.2, k), lerp(6.4, 6.2, k), lerp(-33, -26, sm(k01(3088, 3162)))], [29, 6.4, -13], lerp(44, 36, k01(3088, 3162)), { push: 0, drift: 0, blur: 0.25 }); }]);
// 86 (3163-3180) "Every grave was empty.": Hex lifts a tombstone with one finger
const hexLift = (f1) => { const f0 = f; f = f1; put("hex", 24, 0, 28, 0.0, idle({ shRZ: 2.55, shRX: -0.15, elR: -0.7, shLZ: -0.2 }), "shock"); const w = wristOf("hex", "R"); f = f0; return w; };
SH.push([3163, 3181, () => { set(24, 26, 40); const t = f - 3163, up = sm(k01(3163, 3172)); const w = hexLift(3180);
  put("hex", 24, 0, 28, 0.0, idle({ shRZ: 2.55 * up + 0.2 * (1 - up), shRX: -0.15 * up, elR: -0.7 * up, shLZ: -0.2, ...react(3164, 0.6) }), t > 6 ? "grin" : "shock", { mouth: talk(f) });
  const wr = wristOf("hex", "R"); B.hollow.visible = true; B.hollow.position.set(...P(wr[0], wr[1] + 0.9 + 0.12 * Math.sin(f * 0.6), wr[2])); B.hollow.rotation.set(0, 0, 0.03 * Math.sin(f * 0.5)); H.actor(B.hollow);
  cam(3163, 3180, [23.4, 4.8, 46], [24.4, 4.9, 27], 52, { push: 0.15, blur: 0.25 }); }]);
// 87 (3181-3198): it is hollow, it floats off his finger and tumbles (physics)
SH.push([3181, 3199, () => { set(24, 26, 40); const w = hexLift(3180);
  put("hex", 24, 0, 28, 0.0, idle({ shRZ: 2.55, shRX: -0.15, elR: -0.7, shLZ: -0.2, ...react(3181, 0.5) }), "shock", { mouth: talk(f) });
  B.hollow.visible = true; B.hollow.position.set(...P(w[0], w[1] + 0.9, w[2])); B.hollow.rotation.set(0, 0, 0); H.actor(B.hollow);
  phys("hollow", 3181, [{ obj: B.hollow, mass: 0.15, shape: "box", vel: [3.4, 7, 1.6], spin: [2.2, 1.4, 4.2], bounce: 0.5, friction: 0.5 }]);
  cam(3181, 3198, [23.4, 4.8, 46], [25.4, 5.0, 27], 52, { push: 0.1, blur: 0.25 }); }]);
// 88 (3199-3246) "She built them to sell toothbrushes.": the blueprint: 10,000 graveyards = one shop
SH.push([3199, 3247, () => { set(-56, 40, 40); const k = k01(3199, 3246);
  put("hex", -50.8, 0, 47, -0.9, idle({ shRX: -1.3, shRZ: 0.8, elR: -0.4, neckY: 0.0, ...react(3201, 0.7) }), f > 3225 ? "worried" : "suspicious", { mouth: talk(f) });
  cam(f, f + 1, [lerp(-42, -49, sm(k)), lerp(5.4, 6.2, k), lerp(70, 62, sm(k))], [-54.8, 5.6, 40], lerp(50, 44, k), { push: 0, drift: 0, blur: 0.25 }); }]);
// 89 (3247-3309) "And the free cookie with every brush was the recipe.": the cookie close, the icing says RECIPE
SH.push([3247, 3310, () => { set(OX + 400, OZ, 40); const [gx, , gz] = CN(0.4, 0, -4.8), k = k01(3247, 3309);
  put("gran", ...CN(0.4, 0, -4.8), 0.0, idle({ shLZ: -2.3, shLX: -0.3, elL: -0.45 + 0.1 * Math.sin(f * 0.5), neckZ: -0.05, ...react(3250, 0.8) }), f > 3290 ? "wink" : "smile"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0.1], [1, 0, 0]); H.actor(B.cookie);
  const T = (() => { B.cookie.updateMatrixWorld(true); const v = B.cookie.localToWorld(new V3(0, 1.55, 0.3)); return [v.x - PX, v.y, v.z - PZ]; })();
  cam(f, f + 1, [T[0] + 0.1, T[1] + 0.45, T[2] + lerp(5.2, 3.6, sm(k))], [T[0], T[1] + 0.4, T[2]], lerp(30, 28, k), { push: 0, drift: 0, blur: 0.4 }); }]);
// 90 (3310-3353) "We'd been eating it every day.": the whole town, a cookie each, munching, crumbs everywhere
const munch = (keys, x0, dx, z, ry) => keys.forEach((k, i) => { const x = x0 + dx * i, zz = z + (i % 2) * 2.0, ph = f * 0.9 + i * 1.7, ck = B.cookies[i % 10], ryy = ry + 0.25 * Math.sin(i * 2.3);
  put(k, x, 0, zz, ryy, idle({ shRX: -1.55, shRZ: -0.3, elR: -2.0 + 0.25 * Math.sin(ph), shLZ: -0.15, neckX: 0.06 * Math.sin(ph) }), i % 3 ? "grin" : "smile", { mouth: talk(f * 0.6 + 40 + i * 13) });
  const w = wristOf(k, "R"), h = headOf(k); ck.visible = true; ck.position.set(...P(w[0], w[1] + 0.2, w[2])); ck.rotation.set(HP * 0.8, ryy, 0); H.actor(ck);
  if (i % 2 === 0) plume("crumb", [h[0], h[1] - 0.8, h[2]], { n: 3, spread: 0.5, rise: 1.4, life: 12, size: 0.3 }); });
SH.push([3310, 3354, () => { set(32, -16, 40);
  const who = ["dad", "mom", "mayor", "lopezJ", "e1"]; munch(who, 25.4, 2.6, -15.4, Math.PI);
  path(3310, 3353, [30, 5.8, -41], [32, 5.6, -40], [31, 4.4, -15], [31, 4.4, -15], 58, 56, { blur: 0.25 }); who.forEach((k) => CULL.push([k, null])); cull(); }]);

// ======================= 3354-3869: THE CLUE REPLAYED, THE ROCK GUY, GRANDMA AT THE COUNTER, THE ROOM, THE SHOVELS =======================
// 91 (3354-3418) "She was waving one at me in the very first shot.": frame 0 again, a red circle round Mrs. Bristle's cookie, the camera pushes in on it
SH.push([3354, 3419, () => { frame0(); CULL.length = 0; const k = sm(k01(3354, 3418)), t = f - 3366;
  // after the cut to the macro, Mrs. Bristle stands a step right so the lens lane to her cookie is clear
  if (f >= 3384) { put("gran", -2.4, 0, 4.2, 0.0, idle({ shLZ: -2.75, shLX: -0.2, elL: -0.35 + 0.3 * Math.sin(f * 0.5), neckZ: -0.05 }), "wink"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0], [1, 0, 0]); H.actor(B.cookie); }
  B.cookie.updateMatrixWorld(true); const ck = B.cookie.localToWorld(new V3(0, 1.55, 0.2)); const cp = [ck.x - PX, ck.y, ck.z - PZ];
  B.ring.visible = t >= 0; B.ring.position.set(cp[0], cp[1], cp[2]); B.ring.scale.setScalar(t < 0 ? 0.01 : Math.max(0.01, 1.5 - 0.5 * outC(t / 8) + 0.06 * Math.sin(f * 0.5))); B.ring.updateWorldMatrix(true, false); H.actor(B.ring);
  // wide push-in (3354-3383), then a hard cut to a tight macro on the circled cookie
  const wk = sm(k01(3354, 3383)), mk = sm(k01(3384, 3418));
  const c = f < 3384 ? [lerp(-3.6, -2.6, wk), lerp(2.4, 3.0, wk), lerp(25.2, 21.5, wk)] : [cp[0] + 0.3, cp[1] + 0.9, cp[2] + lerp(6.6, 5.4, mk)];
  const lk = f < 3384 ? [lerp(-0.6, -1.7, wk), lerp(4.9, 5.6, wk), lerp(10, cp[2], wk)] : [cp[0] + 0.05, cp[1] + 0.55, cp[2]];
  cam(f, f + 1, c, lk, f < 3384 ? lerp(50, 38, wk) : lerp(26, 24, mk), { push: 0, drift: 0, blur: 0.25 }); B.ring.lookAt(c[0] + PX, c[1], c[2] + PZ); f0crowd(); cull(); }]);
// 92 (3419-3466) "The rock guy is still brushing.": the crane from the wide to the old man and his rock
SH.push([3419, 3467, () => { set(-35, 48, 60); const cx = -29.5, cz = 58.5; rockGuy(cx, cz); path(3419, 3466, [-12, 14, 82], [cx, 4.4, cz], [-35, 2.4, 46], [-32.8, 4.0, 46.0], 48, 38, { blur: 0.3 }); }]);
// 93 (3467-3511) "He says it's a nice rock.": his face, the rock gleaming
SH.push([3467, 3512, () => { set(-35, 48, 40); const cx = -29.5, cz = 58.5; rockGuy(cx, cz); bits("spark", 3480, [-36, 6.2, 46], { n: 30, up: 6, spread: 6, life: 30, size: 0.7, floor: 2 }); plume("spark", [-36, 5.4, 46.6], { n: 10, spread: 2.4, rise: 2.4, life: 26, size: 0.4 });
  cam(3467, 3511, [cx, 4.4, cz], [-31.6, 4.2, 46.0], 38, { push: 0.22, blur: 0.2 }); }]);
// 94 (3512-3557) "Mom asked Grandma for the recipe.": the shop counter, Mom begging, hands together
SH.push([3512, 3558, () => { set(OX + 400, OZ, 40); const [mx, , mz] = CN(-1.6, 0, 1.8);
  put("gran", ...CN(1.9, 0, -4.8), 0.0, idle({ shLZ: -0.2, shRZ: 0.2, ...react(3520, 0.4) }), "smile");
  put("mom", mx + 0.7, 0, mz, 0.7, idle({ shRX: -0.75, shRZ: -0.4, elR: -1.7, shLX: -0.75, shLZ: 0.4, elL: -1.7, neckX: 0.1, ...BZZ(0.2), ...react(3516, 0.6) }), "teary", { mouth: talk(f * 0.6) });
  cam(3512, 3557, CN(lerp(-1.3, -0.7, sm(k01(3512, 3557))), 4.8, 9.4), CN(-0.5, 4.3, -1.6), 54, { push: 0.1, blur: 0.25 }); }]);
// 95 (3558-3603) "Grandma said, 'Buy a toothbrush.'": Grandma thumbs up over her shoulder at the brush wall, a wink
SH.push([3558, 3604, () => { set(OX + 400, OZ, 40); const [gx, , gz] = CN(0.4, 0, -4.8);
  put("gran", gx, 0, gz, 0.0, idle({ shRZ: 1.7 * sm(k01(3562, 3574)), shRX: -0.15, elR: -1.2 * sm(k01(3562, 3574)), shLZ: -0.2, ...react(3560, 0.7) }), f > 3590 ? "wink" : "smile");
  mcu(3558, 3603, gx, gz, 0.0, { d: 8.4, fov: 38, y: 3.8, lat: -0.5, push: 0.22 }); }]);
// 96 (3604-3623): Mom's face drops
SH.push([3604, 3624, () => { set(OX + 400, OZ, 40); const [mx, , mz] = CN(-1.6, 0, 1.6);
  put("mom", mx, 0, mz, 0.0, idle({ shRX: -0.2, shRZ: 0.1, shLX: -0.2, ...react(3606, 1.0) }), f < 3612 ? "shock" : "sad", { mouth: null });
  mcu(3604, 3623, mx, mz, 0.0, { d: 8.2, fov: 38, y: 3.4, push: 0.25 }); }]);
// 97 (3624-3663) "Gary's in a frame on my wall.": from Hex's face in bed to the gold frame on the wall
SH.push([3624, 3664, () => { set(OX, OZ, 40); put("hex", ...BD(-2.6, 3.0, -3.4), 0.0, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: -0.04, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, shRZ: 0.2, shLZ: -0.2, neckY: 0.5 * sm(k01(3626, 3640)), ...react(3626, 0.4) }), "smile", { mouth: talk(f) });
  bits("spark", 3640, BD(7.2, 7.4, -7.0), { n: 20, up: 4, spread: 5, life: 26, size: 0.5, floor: 4 });
  path(3624, 3663, BD(-6.5, 5.2, 8.5), BD(3.8, 6.6, 3.4), BD(-2.6, 5.0, -3.4), BD(7.2, 7.2, -7.4), 40, 36, { blur: 0.3, mood: "amber", ease: (k) => k < 0.2 ? 0 : k > 0.6 ? 1 : sm((k - 0.2) / 0.4) }); }]);
// 98 (3664-3693) "Steve's still a little mossy.": Steve, moss on his head, sulking on the bedside
const steveBed = (ry = 0, near = false) => { const p = near ? BD(-0.7, 4.32, -2.3) : BD(2.5, 3.6, -5.0); steveAt(PX + p[0], p[1], PZ + p[2], ry); };
SH.push([3664, 3694, () => { set(OX, OZ, 40); steveBed(-0.25); B.steveMoss.visible = true; B.steveBrows.visible = true; steveBlink(5); steveLook(-0.6, -0.3);
  const [sx, , sz] = BD(2.5, 3.6, -5.0); bits("moss", 3672, [sx, 5, sz + 0.3], { n: 6, up: 2, spread: 1.2, life: 22, size: 0.3, g: 6 });
  cam(3664, 3693, [sx - 0.4, 4.5, sz + 5.4], [sx, 4.0, sz], 32, { push: 0.25, blur: 0.4, mood: "amber" }); }]);
// 99 (3694-3728) "He's not talking to me.": Steve turned to the wall, Hex sad in the foreground
SH.push([3694, 3729, () => { set(OX, OZ, 40); steveBed(Math.PI, true); B.steveMoss.visible = true; steveLook(0, 0);
  put("hex", ...BD(-2.6, 3.0, -3.4), 0.5, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: 0.08, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, neckY: 0.35, neckX: 0.15, ...react(3696, 0.4) }), "sad", { mouth: talk(f) });
  cam(3694, 3728, BD(-1.5, 6.4, 10.0), BD(-1.5, 6.3, -3.4), 44, { push: 0.2, blur: 0.25, mood: "amber" }); }]);
// 100 (3729-3760) "And this morning,": the new sign over the shop
const shovelKeys = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10"];
const shopQueue = (n, aim0 = 0) => shovelKeys.slice(0, n).forEach((k, i) => { const x = [12.6, 19.4, 10.2, 21.8, 8.0, 24.2, 5.8, 26.4, 3.6, 28.6][i], z = -13.4 - (i % 3) * 1.9; put(k, x, 0, z, Math.PI + 0.08 * Math.sin(i * 3), idle({ shRZ: 2.2, shRX: -0.2, elR: -0.7, shLZ: -0.3, bob: 0.06 * Math.abs(Math.sin(f * 0.3 + i)) }), "grin"); const sh = B.shovels[i % 6]; sh.scale.setScalar(0.62); hold(sh, k); aim(sh, [0, 1, 0], [1, 0, 0.05]); H.actor(sh); if (k[0] === "e") CULL.push([k, sh]); });
SH.push([3729, 3761, () => { set(16, -16, 50); const t = f - 3733; B.shovelSign.visible = t >= 0; B.shovelSign.scale.setScalar(t < 0 ? 0.01 : 1 + 0.2 * spring(t, 0.55, 0.13) - 0.2 * Math.max(0, 1 - t / 3)); H.actor(B.shovelSign);
  put("gran", 16, 0, -19.2, 0.0, idle({ shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6, shLX: -0.3, shRX: -0.3, ...react(3736, 1.0) }), "laugh");
  shopQueue(6); bits("confetti", 3735, [16, 11, -19], { n: 40, up: 8, spread: 9, life: 30, size: 0.9, floor: 0.2 });
  path(3729, 3760, [16.4, 21.0, 4.0], [16.4, 15.0, -4.0], [16, 6.6, -19], [16, 6.0, -19.2], 54, 50, { blur: 0.25 }); cull(); }]);
// 101 (3761-3792) "Grandma opened a shovel shop.": Grandma with a shovel in the door, the town queuing with theirs
SH.push([3761, 3793, () => { set(16, -16, 50); B.shovelSign.visible = true; B.shovelSign.position.set(16, 9.0, -20.8); H.actor(B.shovelSign);
  put("gran", 16, 0, -16.4, 0.0, idle({ shRZ: 2.5, shRX: -0.15, elR: -0.6, shLZ: -0.2, ...react(3764, 0.6) }), f > 3780 ? "wink" : "smile"); B.shovels[5].scale.setScalar(0.62); hold(B.shovels[5], "gran"); aim(B.shovels[5], [0, 1, 0], [1, 0, 0.05]); H.actor(B.shovels[5]);
  shopQueue(5);
  path(3761, 3792, [16.4, 17.0, -1.0], [16.4, 11.6, -6.4], [16, 6.4, -17.4], [16, 4.2, -16.8], 52, 46, { blur: 0.25 }); cull(); }]);
// 102 (3793-3826) "She says Grandpa took his pizza recipe": Hex, a shovel over his shoulder, a deadpan look
SH.push([3793, 3827, () => { set(-2, 12, 40); put("hex", -2, 0, 12, 0.12, idle({ shRZ: 1.2 + 1.35 * sm(k01(3793, 3803)), shRX: -0.15, elR: -0.7, shLZ: -0.12, ...react(3795, 0.6) }), f > 3812 ? "smug" : "suspicious", { mouth: talk(f) });
  B.shovels[5].scale.setScalar(0.62); hold(B.shovels[5], "hex"); aim(B.shovels[5], [0, 1, 0], [1, 0, 0.05]); H.actor(B.shovels[5]);
  cam(3793, 3826, [-0.4, 2.6, 24.0], [-1.1, 5.0, 12], 46, { push: 0.2, blur: 0.2 }); }]);
// 103 (3827-3869) "to the grave.": the whole town marches into the endless graveyards with shovels, the camera cranes up and away; hard cut
SH.push([3827, 3870, () => { set(0, -6, 100); const k = k01(3827, 3869);
  const rowA = ["dad", "mom", "mayor", "lopezJ"], rowB = ["e1", "e2", "e3"], rowC = ["e4", "e5", "e6", "e7"];
  const place = (keys, xs, z0, base) => keys.forEach((key, i) => { const z = z0 - 0.14 * (f - 3827);
    put(key, xs[i], 0, z, Math.PI, walk(0.174 * (f - 3827) + base + i, 0.85, { shRZ: 0.3, shRX: -0.3, elR: -1.5, shLZ: -0.1 }), "grin"); const sh = B.shovels[(base + i) % 14]; sh.scale.setScalar(0.62); hold(sh, key); aim(sh, [0, 1, -0.5], [1, 0, 0.05]); H.actor(sh); if (key[0] === "e") CULL.push([key, sh]); });
  place(rowA, [-8.4, -4.2, 0, 4.2], 18, 0); place(rowB, [-6.3, -2.1, 2.1], 13.2, 4); place(rowC, [-8.4, -4.2, 0, 4.2], 8.4, 7);
  path(3827, 3869, [-2.4, 8.5, 50], [-2.4, 15, 40], [-2.1, 4.6, -6], [-2.1, 4.6, -60], 56, 60, { blur: 0.2 }); cull(); }]);
// every frame 0-3869 has a shot now (the fallback is gone)

export function shot(f_, A) {
  if (f_ >= END) { if (B) { B.room.visible = false; B.tops.forEach((g) => (g.visible = false)); hideProps(); } return endEp(A); }
  AA = A; f = f_; CH = A.CH; THREE = A.THREE; POSES = A.POSES; addPose = A.addPose; placeChar = A.placeChar; V3 = THREE.Vector3;
  if (!B) B = build(A);
  H = begin(f, A); S = H.S;
  H.lamps(false); B.room.visible = true; B.tops.forEach((g) => (g.visible = true));
  for (const k of CAST) { CH[k].root.visible = false; CH[k].root.scale.setScalar(1); CH[k].root.rotation.x = 0; }
  resetWorld();
  const e = SH.find(([a, b]) => f >= a && f < b);
  if (!e) throw new Error("no shot for frame " + f);
  e[2]();
  if (!S.physics) keepPhysics();
  return S;
}
