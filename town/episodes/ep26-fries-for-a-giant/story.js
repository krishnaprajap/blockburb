// TOWN Ep26 "In This Town, We Make Fries for a Giant" (21 Dec 2026). The Ep24 LONG FORMAT (town/FORMAT-LONG.md): ~2:07, a new shot every ~1.4 s,
// push-ins, bright saturated daylight, a dressed low-poly town, every line its own literal shot, signs that tell the gag with the sound off.
// Voice = the owner's 6 fish.audio takes (fit_voice.py + fix_words.py); captions + frames from work/words.json.
// The world (room-local, all on empty land at PX): a round town; north of it THE MOUNTAIN = a giant blue car (side-on, the driver's side facing the town)
// buried under a grassy mound, its cabin hidden in a cloud bank. 300 wooden stairs climb the mound to a deck under the driver's window (the pickup).
// At the foot of the stairs: the drive-thru SPEAKER post + the MENU board ("FRIES · S · M · L") = the clue in the very first shot.
// Frame 0: Hex close + centred, eyes wide; behind him the stairs, the speaker + menu, and at the top a giant hand lifting a house-sized FRIES box into the clouds.
// The reveal (3097+): the honk, the clouds slide away (the window, the giant in sunglasses), the mound is gone: a car; the drive-thru; a line of cars to the horizon.
import { begin, endEp, talk } from "/eplib.js";

const END = 3822;                                   // the last word "milkshake." ends at 126.88 s = f3806; a hard cut 0.5 s later
const PX = -38000, PZ = 0;                          // the whole world on empty land
const CAR = { len: 1400, side: -430, d: 520, y0: 70, top: 300, c0: -330, c1: 380, roof: 500, w0: -255, w1: 30, r0: 70, r1: 305, sill: 310, wtop: 455 };   // the car: x -700..700 (front at -x), its town side at z -430
const CZ = CAR.side - CAR.d / 2;                    // the car's centre line z (-690)
const ST = { z0: -70, run: 1.8, rise: 2.0, n: 150, hw: 4.5 };                  // the stairs up the mountain along -z: step k spans z0-k*run .. z0-(k+1)*run, top (k+1)*rise
const DK = { y: 300, z0: -340, z1: -428, hw: 36 };                                // the deck under the driver's window (the pickup)
const SPK = { x: 30, z: -360 }, MENU = { x: -30, z: -357 };                         // the drive-thru speaker post + the menu board at the foot of the stairs
const OX = -1900, OZ = 1500;                        // interiors (the potato hall, the kitchen, Hex's room), far from the town
const HP = Math.PI / 2, TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const stepZ = (k) => ST.z0 - (k + 0.5) * ST.run;
const stepTop = (z) => { const k = Math.floor((ST.z0 - z) / ST.run); return k < 0 ? 0 : k >= ST.n ? DK.y : (k + 1) * ST.rise; };
let B = null;

const SKIN = ["#f0c8a8", "#e2b48e", "#c98d5e", "#8d5a3b", "#ecc19b"];
const OUT = {
  hex: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#e0243f", tee: "#ffffff", print: "#e0243f", chain: true, tag: "HEX" },
    pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  dad: { skin: "#e2b48e", shirt: { type: "polo", base: "#ffd23f", collar: "#e0243f" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#6b4a2e", stubble: "#2a2420",
    hair: { color: "#2a2420", style: "short" }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#ecc19b", shirt: { type: "cute", base: "#ffd23f", accent: "#ffffff" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  gran: { anime: { style: "girl", iris: "#5a7a9a", brow: "#d8d8de" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#b58cff", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#c0243f", hair: { color: "#f2f2f6", style: "bob" }, glasses: true },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#f2f2f6" }, skin: "#f0c8a8", belly: true, shirt: { type: "suit", base: "#2a2f6a", tie: "#e0243f" }, pants: { base: "#2a2f6a" }, shoes: "#1c1c22",
    hair: { color: "#f2f2f6", style: "neat" }, mustache: "#f2f2f6", fedora: { color: "#1c1c22", band: "#ffd23f" } },
  beard: { anime: { style: "man", iris: "#4a3420", brow: "#d8d8de" }, skin: "#ecc19b", shirt: { type: "polo", base: "#e0243f", collar: "#ffd23f" }, pants: { base: "#9fd8ff" }, shoes: "#8a5a3a", hair: { color: "#d8d8de", style: "long" }, mustache: "#d8d8de" },
  lopez: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", shirt: { type: "hoodie", base: "#3fc1ff" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  cousin: { anime: { style: "boy", iris: "#5a3420", brow: "#7a3a1c" }, skin: SKIN[0], freckles: true, shirt: { type: "suit", base: "#ffd23f", tie: "#e0243f" }, pants: { base: "#ffd23f" }, shoes: "#ffffff",
    hair: { color: "#c96a2a", style: "swoop" }, fedora: { color: "#ffffff", band: "#e0243f" } },
  e1: { anime: { style: "girl", iris: "#3a7a5a", brow: "#c9a040" }, girl: true, skin: SKIN[0], shirt: { type: "cute", base: "#e0243f", accent: "#ffd0dc" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffd23f", style: "long" } },
  e2: { anime: { style: "man", iris: "#5a3420", brow: "#1d1b21" }, skin: SKIN[3], shirt: { type: "polo", base: "#ffd23f", collar: "#e0243f" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "spiky" } },
  e3: { anime: { style: "man", iris: "#4a3420", brow: "#7a5a3a" }, skin: SKIN[1], shirt: { type: "polo", base: "#e0243f", collar: "#ffffff" }, pants: { base: "#3a3a44" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "fringe" } },
  e4: { anime: { style: "girl", iris: "#5a3a24", brow: "#2a2420" }, girl: true, skin: SKIN[2], shirt: { type: "cardigan", base: "#ff8f3a", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#2a2420", style: "curly" } },
  e5: { anime: { style: "man", iris: "#3a6a9a", brow: "#c96a2a" }, skin: SKIN[0], shirt: { type: "polo", base: "#ffd23f", collar: "#e0243f" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#f4f4f2", hair: { color: "#c96a2a", style: "swoop" }, freckles: true },
  e6: { anime: { style: "girl", iris: "#3a6a9a", brow: "#1d1b21" }, girl: true, skin: SKIN[4], shirt: { type: "cute", base: "#3fc1ff", accent: "#ffffff" }, pants: { base: "#ff6f9c" }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "bob" } },
  e7: { anime: { style: "man", iris: "#5a3420", brow: "#9a9aa2" }, skin: SKIN[2], shirt: { type: "polo", base: "#e0243f", collar: "#ffd23f" }, pants: { base: "#5a4a3a" }, shoes: "#3a2a20", hair: { color: "#9a9aa2", style: "short" }, belly: true, glasses: true },
  e8: { anime: { style: "girl", iris: "#6a4a2a", brow: "#7a3a1c" }, girl: true, skin: SKIN[1], shirt: { type: "cute", base: "#ffd23f", accent: "#e0243f" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" } },
};
const CAST = Object.keys(OUT);
const APRON = { hex: "#ffd23f", dad: "#e0243f", mom: "#e0243f", e1: "#ffffff", e2: "#e0243f", e3: "#ffd23f", e5: "#e0243f", e7: "#ffd23f", e8: "#ffffff" };

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {}, V3 = THREE.Vector3;
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  /* onTop: a surface lying on/in another (floor on the grass, path on the plaza) always wins the depth test: the PC's graphics card flickered them (z-fight) */
  /* a real potato (owner, 21 Dec 2026: "you cant see the potatos clearly"): lumpy, a bit flat, darker eyes + speckle in vertex colours */
  const potGeo = (seed, det = 3) => { const g = new THREE.IcosahedronGeometry(1, det), p = g.attributes.position, col = [], v = new V3();
    const eyes = Array.from({ length: 6 }, (_, i) => new V3(Math.sin(seed * 7.1 + i * 2.3), Math.cos(seed * 3.7 + i * 1.7), Math.sin(seed * 5.3 + i * 3.1)).normalize());
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize();
      const n = 1 + 0.08 * Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.7 + seed * 2) + 0.06 * Math.sin(v.z * 4.3 + seed * 3) + 0.035 * Math.sin((v.x + v.y) * 6 + seed);
      let e = 0; for (const q of eyes) e = Math.max(e, Math.max(0, v.dot(q) - 0.955) / 0.045);
      const r = n * (1 - 0.06 * e); p.setXYZ(i, v.x * r * 1.32, v.y * r * 0.86, v.z * r);
      const sp = 1 - 0.62 * e - 0.13 * (Math.sin(v.x * 23 + v.z * 17 + seed * 4) > 0.55 ? 1 : 0); col.push(sp, sp * 0.96, sp * 0.9); }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; };
  const potSkin = () => std("#b9783c", { roughness: 0.8, vertexColors: true });
  /* onTop alone is NOT enough (Ep26: the room floor lost to the 3200-wide ground circle for 3 frames): every layer also sits 0.025+ above the one below */
  const onTop = (m, n) => { for (const x of [].concat(m.material)) { x.polygonOffset = true; x.polygonOffsetFactor = -n; x.polygonOffsetUnits = -n; } return m; };
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const sph = (r, m, s = 20) => new THREE.Mesh(new THREE.SphereGeometry(r, s, Math.max(8, s >> 1)), m);
  const shadowed = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const hide = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "hide"; m.userData.ndDraw = true; } }); return o; };   // drawn, left out of the clip checks (far decor only)
  const named = (o, name) => { o.userData.name = name; o.traverse((m) => { if (m.isMesh) m.userData.name = name; }); return o; };
  const txt = (g, s, x, y, size, col = "#fff", font = "Anton, Impact, sans-serif", stroke = null) => { g.font = `${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; if (stroke) { g.lineWidth = size * 0.16; g.strokeStyle = stroke; g.lineJoin = "round"; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room; W.tops = [];
  // the clip gate labels a contact by the top-level group's kind: so every named solid goes into a top-level group of its kind at the room's origin (room coordinates unchanged)
  const KG = {}, K = (kind) => KG[kind] || (KG[kind] = (() => { const g = new THREE.Group(); g.position.set(PX, 0, PZ); g.userData.kind = kind; scene.add(g); W.tops.push(g); return g; })());
  const add = (m, x, y, z, name, par = room) => { m.position.set(x, y, z); shadowed(m); if (name) { named(m, name); if (par === room) par = K(name); } par.add(m); return m; };
  const deco = (m, x, y, z, par = room) => { m.position.set(x, y, z); shadowed(m); hide(m); par.add(m); return m; };
  const signT = (lines, bg = "#ffffff", fg = "#e0243f", w = 512, h = 256) => tex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    const n = lines.length; lines.forEach(([s, c, sz], i) => txt(g, s, w / 2, h * (i + 0.5) / n + 4, sz || Math.min(110, (h - 40) / n * 0.8), c || fg)); });
  const board = (w, h, t, x, y, z, ry = 0, post = true, par = room) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), [std("#c98d4c"), std("#c98d4c"), std("#c98d4c"), std("#c98d4c"), new THREE.MeshBasicMaterial({ map: t }), std("#c98d4c")]);
    p.position.y = post ? h / 2 + 2.6 : 0; g.add(p); if (post) for (const s of [-1, 1]) { const q = box(0.4, h + 2.6, 0.4, std("#8a5a2a")); q.position.set(s * (w / 2 - 0.6), (h + 2.6) / 2, -0.2); g.add(q); }
    g.rotation.y = ry; return add(g, x, y, z, null, par); };
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }

  // ---- costume bits: aprons, the fry behind Hex's ear, the 1996 guy's beard, the mayor's sash, frost on Lopez, a party hat ----
  for (const [k, col] of Object.entries(APRON)) { const g = new THREE.Group(); const a = box(1.62, 1.05, 0.06, std(col, { roughness: 0.8 })); a.position.set(0, 0.12, 0.66); g.add(a);
    const pk = box(0.7, 0.32, 0.07, std(col === "#ffffff" ? "#e0243f" : "#ffffff", { roughness: 0.8 })); pk.position.set(0.32, -0.05, 0.69); g.add(pk);
    g.traverse((m) => { if (m.isMesh) m.userData.nd = "skip"; }); CH[k].waist.add(g); }
  W.earFry = box(0.13, 0.78, 0.13, std("#ffd45a", { roughness: 0.5 })); W.earFry.position.set(0.74, 0.18, -0.12); W.earFry.rotation.set(0.5, 0, -0.35); W.earFry.userData.nd = "skip"; CH.hex.headG.add(W.earFry);
  W.party = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.95, 16), std("#2f8fff", { roughness: 0.6 })); W.party.position.set(0.12, 1.32, 0.05); W.party.rotation.z = -0.15; W.party.userData.nd = "skip"; CH.hex.headG.add(W.party);
  { const pp = sph(0.12, std("#ffd23f"), 8); pp.position.y = 0.5; pp.userData.nd = "skip"; W.party.add(pp); }
  { const bd = box(1.0, 1.5, 0.35, std("#d8d8de", { roughness: 0.9 })); bd.position.set(0, -0.95, 0.52); bd.userData.nd = "skip"; CH.beard.headG.add(bd); const bd2 = box(0.7, 0.9, 0.3, std("#d8d8de", { roughness: 0.9 })); bd2.position.set(0, -2.0, 0.55); bd2.userData.nd = "skip"; CH.beard.headG.add(bd2); }
  { const sash = new THREE.Group(); const sm2 = box(0.12, 2.6, 0.5, std("#ffd23f")); sm2.position.set(0, 0, 0.72); sm2.userData.nd = "skip"; sash.add(sm2); sash.rotation.z = 0.62; sash.position.set(0, 0.95, 0); CH.mayor.waist.add(sash); }
  W.frost = new THREE.Group(); for (let i = 0; i < 22; i++) { const c = box(0.18, 0.12, 0.18, std("#eaf8ff", { roughness: 0.2, emissive: "#9fdcff", emissiveIntensity: 0.3 })); c.position.set(Math.sin(i * 2.3) * 0.65, 0.55 + (i % 4) * 0.12, Math.cos(i * 1.7) * 0.55); c.userData.nd = "skip"; W.frost.add(c); }
  for (let i = 0; i < 6; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 6), std("#eaf8ff", { roughness: 0.1 })); ic.rotation.x = Math.PI; ic.position.set(-0.3 + i * 0.12, -0.5, 0.62); ic.userData.nd = "skip"; W.frost.add(ic); } CH.lopez.headG.add(W.frost);

  // ======== GROUND ========
  const grassT = tex(256, 256, (g, w, h) => { g.fillStyle = "#7fd65a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? "#6ccb48" : "#95e36c"; g.fillRect((i * 97) % w, (i * 53) % h, 5, 9); } }, [500, 500]);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(3200, 96), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 })); ground.rotation.x = -HP; onTop(ground, 1); ground.receiveShadow = true; ground.userData.ground = true; room.add(ground);

  // ======== CLOUDS (high) ========
  W.clouds = []; const cloudM = std("#ffffff", { roughness: 1 });
  for (let i = 0; i < 14; i++) { const c = new THREE.Group(); const n = 5 + (i % 3); for (let j = 0; j < n; j++) { const s = sph(28 + 14 * ((i + j) % 3), cloudM, 16); s.position.set((j - n / 2) * 34, ((j * 7) % 3) * 9, ((j * 5) % 3) * 12); c.add(s); }
    const a = i * 0.9 + 0.3, r = 300 + (i * 71) % 520; c.position.set(Math.cos(a) * r, 640 + (i * 37) % 160, Math.sin(a) * r + 200); room.add(hide(c)); W.clouds.push(c); }

  // ======== PLAZA + TOWN ========
  const cobT = tex(256, 256, (g, w, h) => { g.fillStyle = "#e6dcc8"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ["#d8ccb4", "#efe6d4", "#cfc2a8"][(x * 3 + y) % 3]; g.beginPath(); g.roundRect(x * 32 + 2 + (y % 2) * 16, y * 32 + 2, 28, 28, 6); g.fill(); } }, [14, 14]);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(46, 64), new THREE.MeshStandardMaterial({ map: cobT, roughness: 0.9 })); plaza.rotation.x = -HP; plaza.position.y = 0.03; onTop(plaza, 2); plaza.receiveShadow = true; plaza.userData.ground = true; room.add(plaza);
  const pathT = tex(64, 64, (g, w, h) => { g.fillStyle = "#e9d6a4"; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = "#dcc690"; g.fillRect((i * 23) % w, (i * 41) % h, 4, 4); } }, [4, 60]);
  const path = (x, z, len, ry, w = 9) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshStandardMaterial({ map: pathT, roughness: 1 })); p.rotation.set(-HP, 0, ry); p.position.set(x, 0.025, z); onTop(p, 1); p.receiveShadow = true; p.userData.ground = true; room.add(p); };
  path(0, -58, 26, 0); path(0, 160, 240, 0); path(120, 0, 160, HP); path(-120, 0, 160, HP);
  // the stage + the mayor's podium
  add(box(20, 1.6, 10, std("#c98d4c", { roughness: 0.8 })), 0, 0.8, -36, "stage"); deco(box(20.4, 0.3, 10.4, std("#e0243f")), 0, 1.55, -36);
  board(10, 3.4, signT([["FRY TOWN", "#e0243f", 80], ["SINCE 1726", "#2a2a30", 60]]), -7, 1.6, -40, 0, true);
  const lampPos = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.31; lampPos.push([Math.sin(a) * 48, Math.cos(a) * 48]); }
  for (const [x, z] of lampPos) { const g = new THREE.Group(); const p = cyl(0.3, 0.4, 11, std("#e0243f"), 10); p.position.y = 5.5; g.add(p); const h = sph(0.9, std("#fff4c2", { emissive: "#ffe9a0", emissiveIntensity: 0.4 }), 12); h.position.y = 11.4; g.add(h); add(g, x, 0, z, "lamp"); }
  const flagC = ["#e0243f", "#ffd23f", "#ffffff", "#e0243f", "#ffd23f", "#2f8fff"];
  for (let i = 0; i < lampPos.length; i++) { const [x0, z0] = lampPos[i], [x1, z1] = lampPos[(i + 1) % lampPos.length]; const n = 12;
    for (let j = 0; j < n; j++) { const k = (j + 0.5) / n, x = lerp(x0, x1, k), z = lerp(z0, z1, k), y = 10.6 - 1.6 * Math.sin(Math.PI * k);
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 3), std(flagC[(i + j) % 6], { roughness: 0.7, side: THREE.DoubleSide })); t.rotation.set(Math.PI, Math.atan2(x1 - x0, z1 - z0), 0); deco(t, x, y - 0.6, z); } }
  const houses = [[-130, "#ffd0e0", "#b58cff"], [-104, "#fff4d6", "#ff8f3a"], [-78, "#d6f0ff", "#2f6fd6"], [-52, "#fff0b8", "#e0243f"], [-26, "#e0ffd6", "#2fb28a"], [0, "#ffe0c8", "#a05ad8"],
    [26, "#ffd0e0", "#2f6fd6"], [52, "#d6f0ff", "#ff8f3a"], [78, "#fff4d6", "#e0243f"], [104, "#fff4d6", "#2fb28a"], [130, "#e0ffd6", "#e0243f"]];
  const winT = tex(64, 64, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#8fd4ff"; g.fillRect(6, 6, 24, 24); g.fillRect(34, 6, 24, 24); g.fillRect(6, 34, 24, 24); g.fillRect(34, 34, 24, 24); });
  W.houses = [];
  const house = (deg, wall, roof, r = 108) => { const a = deg * Math.PI / 180, x = Math.sin(a) * r, z = Math.cos(a) * r; const g = new THREE.Group();
    const body = box(16, 11, 13, std(wall, { roughness: 0.85 })); body.position.y = 5.5; g.add(body);
    const sh = new THREE.Shape(); sh.moveTo(-9.5, 0); sh.lineTo(0, 6.5); sh.lineTo(9.5, 0); sh.lineTo(-9.5, 0); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 14.6, bevelEnabled: false }), std(roof, { roughness: 0.7 })); rf.position.set(0, 11, -7.3); g.add(rf);
    const door = box(3, 5.6, 0.3, std(roof)); door.position.set(0, 2.8, 6.55); g.add(door);
    for (const sx of [-5, 5]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: winT })); w.position.set(sx, 6.4, 6.56); g.add(w); }
    const ch = box(1.8, 4, 1.8, std("#c96a4a")); ch.position.set(4.5, 15, -2); g.add(ch);
    g.rotation.y = a + Math.PI; add(g, x, 0, z, "house"); W.houses.push({ g, x, z, a }); return g; };
  for (const [d, w, rf] of houses) house(d, w, rf);
  const front = (h, d) => [h.x - Math.sin(h.a) * d, h.z - Math.cos(h.a) * d, h.a + Math.PI]; W.front = front;
  // the cousin's two houses: SOLD signs (1 curly fry each)
  W.soldT = signT([["SOLD", "#ffffff", 110], ["FOR 1 CURLY FRY", "#ffd23f", 56]], "#e0243f", "#ffffff", 512, 256);
  for (const i of [5, 6]) { const h = W.houses[i]; const s = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.8), new THREE.MeshBasicMaterial({ map: W.soldT })); s.position.set(0, 3.3, 9.2); const p = box(0.3, 3.0, 0.3, std("#8a5a2a")); p.position.set(0, 1.5, 9.0); h.g.add(s, p); }
  const treeAt = (x, z, s = 1) => { const g = new THREE.Group(); const t = cyl(0.8 * s, 1.0 * s, 6 * s, std("#8a5a2a"), 10); t.position.y = 3 * s; g.add(t); for (let j = 0; j < 3; j++) { const b = sph((4.2 - j * 0.8) * s, std(["#4fc23a", "#6cd84a", "#3fae32"][j], { roughness: 0.9 }), 14); b.position.set((j - 1) * 1.6 * s, (7.5 + j * 2.4) * s, ((j * 7) % 3 - 1) * 1.2 * s); g.add(b); } return deco(g, x, 0, z); };
  for (let i = 0; i < 30; i++) { const a = i / 30 * TAU + 0.12, r = 150 + (i * 37) % 60; const x = Math.sin(a) * r, z = Math.cos(a) * r; if (z < -60) continue; if (Math.abs(z - 10) < 70 && Math.abs(Math.abs(x) - 215) < 90) continue; treeAt(x, z, 1 + (i % 3) * 0.25); }
  for (let i = 0; i < 50; i++) { const a = i / 50 * TAU, r = 520 + (i * 53) % 400; const x = Math.sin(a) * r, z = Math.cos(a) * r; if (z < -40 && Math.abs(x) < 1100) continue; treeAt(x, z, 1.6 + (i % 4) * 0.4); }
  // Grandma's bench
  { const g = new THREE.Group(); const s = box(5, 0.4, 1.8, std("#c98d4c")); s.position.y = 1.8; g.add(s); const bk = box(5, 1.6, 0.3, std("#c98d4c")); bk.position.set(0, 3.0, -0.85); g.add(bk);
    for (const sx of [-2.2, 2.2]) { const l = box(0.3, 1.8, 1.6, std("#e0243f")); l.position.set(sx, 0.9, 0); g.add(l); } g.rotation.y = 0.5; W.bench = add(g, -30, 0, 20, "bench"); W.benchTop = 2.0; }
  // the freezer jail (a chest freezer, lid up, a JAIL sign): hollow, Lopez stands on its floor
  W.freezer = (() => { const g = new THREE.Group(), wm = std("#f4f8fc", { roughness: 0.35 }), Wd = 7.6, D = 5.2, Hh = 4.2;
    const fl = box(Wd, 0.4, D, wm); fl.position.y = 0.2; fl.userData.ground = true; g.add(fl);
    for (const s of [-1, 1]) { const sw = box(0.4, Hh, D, wm); sw.position.set(s * (Wd / 2 - 0.2), Hh / 2, 0); g.add(sw); const fw = box(Wd, Hh, 0.4, wm); fw.position.set(0, Hh / 2, s * (D / 2 - 0.2)); g.add(fw); }
    const lid = box(Wd, 0.5, D, wm); lid.position.set(0, Hh + D / 2 - 0.2, -D / 2 - 0.5); lid.rotation.x = -HP + 0.1; g.add(lid); W.fzLid = lid;
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.1), new THREE.MeshBasicMaterial({ map: signT([["JAIL", "#2f8fff", 130], ["❄ KEEP FROZEN ❄", "#2a2a30", 44]], "#ffffff", "#2f8fff", 384, 144) })); sg.position.set(0, 2.2, D / 2 + 0.02); g.add(sg);
    const in2 = box(Wd - 1, 0.1, D - 1, std("#bfe8ff", { roughness: 0.2, emissive: "#9fdcff", emissiveIntensity: 0.4 })); in2.position.y = 0.42; in2.userData.ground = true; g.add(in2);
    return shadowed(named(g, "freezer")); })(); room.add(W.freezer); W.fzP = [36, 0, 30]; W.freezer.position.set(36, 0, 30); W.freezer.rotation.y = -0.4; W.freezer.updateMatrixWorld(true);
  W.mist = []; for (let i = 0; i < 8; i++) { const m = sph(0.9, std("#eaf8ff", { transparent: true, opacity: 0.45, roughness: 1 }), 10); room.add(hide(m)); W.mist.push(m); }

  // ======== THE POTATO HALL (east): a stadium-sized barn ========
  { const g = new THREE.Group(), red = std("#e0243f", { roughness: 0.7 }), wht = std("#fff8e8", { roughness: 0.8 });
    const body = box(120, 40, 100, red); body.position.y = 20; g.add(body);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(50, 50, 122, 40, 1, false, 0, Math.PI), std("#ffd23f", { roughness: 0.6 })); roof.rotation.set(0, 0, HP); roof.position.y = 40; g.add(roof);
    for (let i = 0; i < 7; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(50.6, 0.9, 6, 40, Math.PI), wht); rib.rotation.y = HP; rib.position.set(-54 + i * 18, 40, 0); g.add(rib); }
    const door = box(0.6, 30, 34, std("#3a2416")); door.position.set(-60.1, 15, 0); g.add(door); for (const s of [-1, 1]) { const tr = box(0.8, 31, 2, wht); tr.position.set(-60.3, 15.5, s * 18); g.add(tr); } const lint = box(0.8, 2, 38, wht); lint.position.set(-60.3, 31, 0); g.add(lint);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(64, 15), new THREE.MeshBasicMaterial({ map: signT([["POTATO HALL", "#e0243f", 120]], "#ffffff", "#ffd23f", 1024, 240) })); sg.position.set(-61.8, 52, 0); sg.rotation.y = -HP; g.add(sg);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const w = box(0.4, 7, 9, std("#8fd4ff", { roughness: 0.2 })); w.position.set(s * 60.1, 26, -36 + i * 24); if (s < 0 && Math.abs(-36 + i * 24) < 22) continue; g.add(w); }
    g.position.set(215, 0, 10); room.add(hide(shadowed(g))); W.hall = g; }

  // ======== THE OIL LAKE (west) ========
  { const g = new THREE.Group(); g.position.set(-215, 0, 10); room.add(g); W.lakeG = g;
    const rim = new THREE.Mesh(new THREE.CircleGeometry(1, 48), std("#e9d6a4", { roughness: 1 })); rim.scale.set(74, 60, 1); rim.rotation.x = -HP; rim.position.y = 0.05; onTop(rim, 2); rim.receiveShadow = true; rim.userData.ground = true; g.add(rim);
    W.oilM = std("#f5b82e", { roughness: 0.12, metalness: 0.1, emissive: "#b87400", emissiveIntensity: 0.35 });
    const oil = new THREE.Mesh(new THREE.CircleGeometry(1, 48), W.oilM); oil.scale.set(66, 52, 1); oil.rotation.x = -HP; oil.position.y = 0.1; onTop(oil, 3); oil.userData.ground = true; g.add(oil);
    W.bub = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 6, 0, TAU, 0, HP), std("#ffd774", { roughness: 0.05, emissive: "#c88a10", emissiveIntensity: 0.3 }), 90); W.bub.userData.nd = "hide"; W.bub.userData.ndDraw = true; g.add(W.bub);
    W.floatFry = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.4, 3.2), std("#ffd45a", { roughness: 0.5 }), 60); { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < 60; i++) { const a = i * 2.4, r = 6 + (i * 13) % 52; M.compose(new V3(Math.cos(a) * r, 0.2, Math.sin(a) * r * 0.78), Q.setFromEuler(E.set(0, i * 1.3, 0)), new V3(1, 1, 1)); W.floatFry.setMatrixAt(i, M); } } W.floatFry.userData.nd = "hide"; W.floatFry.userData.ndDraw = true; g.add(W.floatFry);
    const dock = new THREE.Group(); for (let i = 0; i < 10; i++) { const p = box(8, 0.5, 2.6, std(i % 2 ? "#c98d4c" : "#b87a3c", { roughness: 0.85 })); p.position.set(0, 1.2, -i * 2.8); dock.add(p); } for (const [x, z] of [[-3.6, 0], [3.6, 0], [-3.6, -25], [3.6, -25]]) { const q = cyl(0.4, 0.4, 2.6, std("#8a5a2a"), 8); q.position.set(x, 0.5, z); dock.add(q); }
    dock.rotation.y = HP - 0.2; dock.position.set(62, 0, 4); g.add(hide(shadowed(dock))); W.dockP = [-215 + 62 - 12, 1.45, 10 + 4 - 2.4];
    for (let i = 0; i < 10; i++) { const d = box(8, 0.5, 2.6, new THREE.MeshBasicMaterial({ visible: false })); d.position.set(-215 + 62 - i * 2.8 * Math.cos(0.2), 1.2, 10 + 4 - i * 2.8 * Math.sin(0.2)); d.rotation.y = HP - 0.2; d.userData.ground = true; d.userData.name = "dock"; K("dock").add(d); }
    W.nswim = board(9, 5, signT([["NO", "#e0243f", 100], ["SWIMMING", "#e0243f", 80]], "#ffffff", "#e0243f", 384, 256), -215 + 48, 0, 10 + 40, 0.5, true);
    const fs = board(10, 3, signT([["FRYER LAKE", "#ff8f3a", 90]], "#fff8e0", "#ff8f3a", 512, 160), -215 + 66, 0, 10 - 26, -1.7, true); }

  // ======== THE MOUNTAIN = the giant's car under a grassy mound, its cabin in a cloud bank ========
  const moundT = tex(256, 256, (g, w, h) => { g.fillStyle = "#6fcd4c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = ["#5fbd40", "#86dc62", "#4fae36"][i % 3]; g.fillRect((i * 97) % w, (i * 53) % h, 6, 10); } for (let i = 0; i < 14; i++) { g.fillStyle = "#a8a29a"; g.beginPath(); g.ellipse((i * 71) % w, (i * 113) % h, 14, 8, 0, 0, TAU); g.fill(); } }, [40, 12]);
  W.mound = new THREE.Group(); room.add(W.mound);
  { const slopeY = (z) => (DK.y - 4) * (ST.z0 - z) / (ST.z0 - DK.z0);
    /* the rear (behind the car's side): as before */
    const s = new THREE.Shape(); s.moveTo(CAR.side, 0); s.lineTo(CAR.side, DK.y); s.lineTo(CZ - 260, DK.y + 2); s.lineTo(CZ - 560, 0); s.lineTo(CAR.side, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1440, bevelEnabled: false }), std("#ffffff", { map: moundT, roughness: 0.95, side: THREE.DoubleSide })); m.rotation.y = -HP; m.position.x = 720; W.mound.add(m);
    for (const sx of [-1, 1]) { const cap = sph(1, std("#ffffff", { map: moundT, roughness: 0.95 }), 32); cap.scale.set(300, DK.y + 2, (CZ - 560 - ST.z0) / -2); cap.position.set(sx * 700, 0, (ST.z0 + CZ - 560) / 2); W.mound.add(cap); }
    /* THE MOUNTAIN FACE (owner, 21 Dec 2026: "the mountain is not as good as goopie"): ridges + gullies, grass with rock bands, rockier up high;
       the stairs corridor (|x| < 14) and the deck ledge stay exactly the measured slope / 296 */
    const mH = (x, z) => { const base = z > ST.z0 ? 0 : z >= DK.z0 ? slopeY(z) : DK.y - 4, ax = Math.abs(x), cor = cl((ax - (z < DK.z0 + 12 ? 46 : 14)) / 50);
      const r = Math.sin(x * 0.019 + 0.7) * 0.55 + Math.sin(x * 0.043 + z * 0.011 + 2.1) * 0.3 + Math.sin(x * 0.11 + z * 0.05) * 0.15;
      return base + cor * cl(base / 70) * cl((z - CAR.side) / 40) * (13 + 15 * r); };
    { const g = new THREE.PlaneGeometry(1440, 400, 240, 134); g.rotateX(-HP); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = -230 + p.getZ(i); p.setZ(i, z); p.setY(i, mH(x, z)); }
      g.computeVertexNormals(); const nr = g.attributes.normal, col = [], C = new THREE.Color();
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), st = 1 - nr.getY(i), pt = 0.5 + 0.5 * Math.sin(x * 0.07 + z * 0.09) * Math.sin(x * 0.031 - z * 0.05);
        const band = (Math.floor(y / 42) % 3 === 1 ? 1 : 0) * cl((pt - 0.35) / 0.2), rock = (cl((st - 0.3) / 0.1) * 0.9 + band * 0.85 + cl((y - 150) / 110) * 0.7) * cl((Math.abs(x) - 16) / 24);
        C.set(pt > 0.55 ? "#52c242" : "#64d24e"); const R = new THREE.Color(pt > 0.5 ? "#8f8276" : "#7a6e63"); C.lerp(R, sm(cl(rock * 1.7 - 0.25))); col.push(C.r, C.g, C.b); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); const face = new THREE.Mesh(g, std("#ffffff", { roughness: 0.95, vertexColors: true })); face.userData.ground = true; W.mound.add(face); }
    /* the massif: rocky flanks with snow on top and crags either side of the stairs, the summit itself in the cloud bank */
    const rockM = std("#ffffff", { roughness: 0.95, vertexColors: true, flatShading: true }), peak = (cx, cy, cz, sx, sy, sz, seed) => {
      const g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position, v = new V3(), col = [], C = new THREE.Color();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const n = 1 + 0.16 * Math.sin(v.x * 5.1 + seed) * Math.cos(v.z * 4.3 + seed * 2) + 0.09 * Math.sin(v.y * 9 + v.x * 7 + seed * 3);
        const top = 1 + 0.35 * Math.max(0, v.y) ** 3; p.setXYZ(i, v.x * n * sx, v.y * n * sy * top, v.z * n * sz); const wy = cy + v.y * n * sy * top;
        C.set(sy > 100 && wy > cy + sy * 0.78 ? "#f4f8ff" : wy < 130 && sy > 100 ? "#58c445" : (Math.floor(wy / (sy > 100 ? 38 : 6)) % 2 ? "#958a7e" : "#a99e91")); col.push(C.r, C.g, C.b); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, rockM); m.position.set(cx, cy, cz); W.mound.add(m); return m; };
    peak(-1010, -40, -620, 470, 640, 440, 1.3); peak(1010, -40, -600, 470, 600, 440, 2.9);
    peak(-560, -20, -470, 170, 420, 150, 4.1); peak(560, -20, -480, 160, 400, 150, 5.7); peak(-300, -10, -455, 95, 330, 80, 7.2); peak(320, -10, -455, 90, 320, 80, 8.4);
    W.crags = [peak(-118, 150, -395, 52, 230, 40, 9.1), peak(124, 150, -398, 48, 215, 40, 10.3), peak(-190, 120, -405, 60, 250, 45, 11.7), peak(200, 110, -410, 62, 240, 45, 12.2)];   /* hidden in shots 80-81: they stood between the camera and the giant in the window */
    for (let i = 0; i < 16; i++) { const sx = i % 2 ? 1 : -1, z = -120 - (i >> 1) * 30 - (i % 3) * 7, x = sx * (34 + (i * 23) % 70); peak(x, mH(x, z) - 4, z, 9 + (i % 4) * 4, 14 + (i % 3) * 7, 8 + (i % 3) * 3, 20 + i); }
    for (let i = 0; i < 90; i++) { const x = ((i * 137) % 1300) - 650, z = ST.z0 - 20 - ((i * 59) % 300); if (Math.abs(x) < 26) continue; const y = mH(x, z);
      if (i % 3) { const t = new THREE.Group(); const tr = cyl(1.4, 1.8, 12, std("#8a5a2a"), 8); tr.position.y = 6; t.add(tr); const cn = new THREE.Mesh(new THREE.ConeGeometry(7, 18, 10), std(["#2f9a3a", "#3fae32", "#2a8a36"][i % 3], { roughness: 0.9 })); cn.position.y = 17; t.add(cn); t.scale.setScalar(1 + (i % 4) * 0.35); t.position.set(x, y - 1.5, z); W.mound.add(t); }
      else { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(6 + (i % 5) * 3, 0), std(["#a8a29a", "#bdb7ae", "#948e86"][i % 3], { roughness: 0.95 })); r.position.set(x, y + 1, z); r.rotation.set(i, i * 2, 0); r.scale.y = 0.7; W.mound.add(r); } }
    hide(shadowed(W.mound)); W.slopeY = slopeY; W.mH = mH; }
  // the stairs: one solid visible stair mesh (decor) + every step as an invisible box the gate checks (feet + support)
  { const sh = new THREE.Shape(); sh.moveTo(0, 0); for (let k = 0; k < ST.n; k++) { sh.lineTo(k * ST.run, (k + 1) * ST.rise); sh.lineTo((k + 1) * ST.run, (k + 1) * ST.rise); } sh.lineTo(ST.n * ST.run, 0); sh.lineTo(0, 0);
    const sm3 = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: ST.hw * 2, bevelEnabled: false, steps: 1 }), std("#d9a060", { roughness: 0.85 })); sm3.rotation.y = HP; sm3.position.set(-ST.hw, 0, ST.z0); room.add(hide(shadowed(sm3))); W.stairsV = sm3;
    for (const sx of [-1, 1]) { const len = Math.hypot(ST.n * ST.run, DK.y); const rl = box(0.3, 0.3, len, std("#ffffff")); rl.rotation.x = Math.atan2(DK.y, ST.n * ST.run); deco(rl, sx * (ST.hw + 0.15), DK.y / 2 + 3.2, ST.z0 - ST.n * ST.run / 2); W.rails = W.rails || []; W.rails.push(rl); }
    for (let i = 0; i < 40; i++) { const z = ST.z0 - 6 - i * 6.6, top = stepTop(z); for (const sx of [-1, 1]) { const p = box(0.3, 3.2, 0.3, std("#ffffff")); deco(p, sx * (ST.hw + 0.15), top + 1.6, z); } }
    const inv = new THREE.MeshBasicMaterial({ visible: false }); W.steps = [];
    for (let k = 0; k < ST.n; k++) { const s = box(ST.hw * 2, ST.rise, ST.run, inv); s.position.set(0, (k + 0.5) * ST.rise, ST.z0 - (k + 0.5) * ST.run); s.userData.name = "stairs"; s.userData.ground = true; s.castShadow = false; K("stairs").add(s); W.steps.push(s); }
    W.sign96 = board(5.4, 3.4, signT([["STARTED", "#2a2a30", 80], ["1996", "#e0243f", 130]], "#fff8e0", "#8a5a2a", 384, 256), -ST.hw - 3.4, stepTop(stepZ(73)) - 0.2, stepZ(73) - 1.5, 0.5, true);
    W.half = board(6, 2.4, signT([["HALFWAY", "#e0243f", 96]], "#ffffff", "#e0243f", 384, 128), ST.hw + 3.5, stepTop(stepZ(75)) - 0.2, stepZ(75), -0.4, true); }
  // the deck under the driver's window (the pickup) + its legs
  { const t = 2, wood = std("#c98d4c", { roughness: 0.8 }); const s = box(DK.hw * 2, t, DK.z0 - DK.z1, wood); s.userData.ground = true; add(s, 0, DK.y - t / 2, (DK.z0 + DK.z1) / 2, "deck");
    for (const [x, z, w, d] of [[-DK.hw + 0.3, (DK.z0 + DK.z1) / 2, 0.4, DK.z0 - DK.z1], [DK.hw - 0.3, (DK.z0 + DK.z1) / 2, 0.4, DK.z0 - DK.z1]]) { const r = box(w, 0.4, d, std("#ffffff")); deco(r, x, DK.y + 3.4, z); }
    for (const [x, z] of [[-DK.hw + 2, DK.z0 - 2], [DK.hw - 2, DK.z0 - 2], [-DK.hw + 2, DK.z1 + 2], [DK.hw - 2, DK.z1 + 2]]) { const p = box(3, DK.y - t, 3, std("#a87040")); deco(p, x, (DK.y - t) / 2, z); }
    }
  // the cloud bank (a curtain in front of the cabin + a dome over it): hides the car's top until the clouds move
  W.bank = []; { const cm = std("#ffffff", { roughness: 1 });
    for (let x = -460; x <= 460; x += 40) for (let row = 0; row < 5; row++) { const r = 44 + ((x / 40 + row) % 3) * 6, y = 312 + r + row * 50 + ((x / 40) % 2 ? 10 : 0);
      for (const z of [CAR.side + 6, CAR.side - 44]) { const s = sph(r, cm, 14); s.position.set(x, y, z); room.add(hide(s)); W.bank.push({ m: s, base: s.position.clone() }); } }
    for (let i = 0; i < 40; i++) { const s = sph(80 + (i % 3) * 20, cm, 14); s.position.set(-520 + (i % 10) * 116, 560 + (i % 2) * 40, CZ + 220 - Math.floor(i / 10) * 150); room.add(hide(s)); W.bank.push({ m: s, base: s.position.clone() }); } }
  // the drive-thru SPEAKER post + the MENU board at the foot of the stairs (the clue)
  { const g = new THREE.Group(), gm = std("#8a909c", { metalness: 0.5, roughness: 0.4 }); const p = cyl(0.8, 1.0, 16, gm, 14); p.position.y = 8; g.add(p);
    const hd = box(8, 10, 4.4, std("#5a606c", { metalness: 0.4, roughness: 0.5 })); hd.position.y = 20; g.add(hd); W.spkHead = hd;
    const gr = new THREE.Mesh(new THREE.CircleGeometry(3.0, 28), new THREE.MeshStandardMaterial({ map: tex(128, 128, (c, w, h) => { c.fillStyle = "#2a2d34"; c.fillRect(0, 0, w, h); c.fillStyle = "#6a707c"; for (let y = 8; y < h; y += 12) for (let x = 8; x < w; x += 12) { c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); } }), roughness: 0.6 })); gr.position.set(0, 21, 2.22); g.add(gr); W.grille = gr;
    const bt = cyl(0.7, 0.7, 0.4, std("#e0243f", { emissive: "#e0243f", emissiveIntensity: 0.4 }), 14); bt.rotation.x = HP; bt.position.set(0, 16.6, 2.3); g.add(bt);
    W.rust = []; for (let i = 0; i < 9; i++) { const r = box(1.0 + (i % 3) * 0.5, 0.7, 0.1, std("#b8622a", { roughness: 1 })); r.position.set(-3 + (i * 1.7) % 6, 15.6 + (i * 2.3) % 8.4, 2.24); g.add(r); W.rust.push(r); }
    const web = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: tex(128, 128, (c, w, h) => { c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * 0.26) * 128, Math.sin(i * 0.26) * 128); c.stroke(); } for (let r = 20; r < 128; r += 22) { c.beginPath(); c.arc(0, 0, r, 0, HP); c.stroke(); } }), transparent: true, depthWrite: false })); web.position.set(-2.0, 23.0, 2.26); web.rotation.z = Math.PI; g.add(web);
    const wire = cyl(0.12, 0.12, 5, std("#1c1c22"), 6); wire.position.set(3.2, 13.5, 2.0); wire.rotation.z = 0.3; g.add(wire);
    g.rotation.y = -0.2; add(g, SPK.x, DK.y, SPK.z, "speaker"); W.spk = g; }
  W.menuT = (lit) => signT([["FRIES", "#e0243f", 92], [lit ? "S ★  M   L" : "S   M   L", "#2a2a30", 70], ["SHAKES", "#2f8fff", 64]], "#fff8e0", "#e0243f", 512, 384);
  W.menuA = W.menuT(false); W.menuB = W.menuT(true);
  { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.BoxGeometry(13, 9.5, 0.6), [std("#2a2a30"), std("#2a2a30"), std("#2a2a30"), std("#2a2a30"), new THREE.MeshBasicMaterial({ map: W.menuA }), std("#2a2a30")]); p.position.y = 11.5; g.add(p); W.menuFace = p;
    for (const s of [-1, 1]) { const q = box(0.7, 7, 0.7, std("#2a2a30")); q.position.set(s * 5.5, 3.5, -0.2); g.add(q); }
    g.rotation.y = 0.2; add(g, MENU.x, DK.y, MENU.z, "menu"); W.menu = g; }
  W.ring = new THREE.Mesh(new THREE.TorusGeometry(7.4, 0.55, 8, 48), new THREE.MeshBasicMaterial({ color: "#ff2a2a" })); W.ring.visible = false; room.add(hide(W.ring));

  // ======== THE CAR (hidden under the mound until the reveal) + the giant + his dog ========
  W.car = new THREE.Group(); room.add(W.car); { const g = W.car, paint = std("#2f8fff", { roughness: 0.3, metalness: 0.15 }), chrome = std("#e8eef6", { metalness: 0.8, roughness: 0.2 }), dk = std("#1c1c22", { roughness: 0.7 });
    const body = box(CAR.len, CAR.top - 120, CAR.d, paint); body.position.set(0, (CAR.top + 120) / 2, CZ); g.add(body);
    const prof = (holes) => { const s = new THREE.Shape(); s.moveTo(CAR.c0, CAR.top); s.lineTo(CAR.c0 + 80, CAR.roof); s.lineTo(CAR.c1 - 80, CAR.roof); s.lineTo(CAR.c1, CAR.top); s.lineTo(CAR.c0, CAR.top);
      if (holes) for (const [a, b] of [[CAR.w0, CAR.w1], [CAR.r0, CAR.r1]]) { const hh = new THREE.Path(); hh.moveTo(a, CAR.sill); hh.lineTo(b, CAR.sill); hh.lineTo(b, CAR.wtop); hh.lineTo(a, CAR.wtop); hh.lineTo(a, CAR.sill); s.holes.push(hh); } return s; };
    const near = new THREE.Mesh(new THREE.ExtrudeGeometry(prof(true), { depth: 22, bevelEnabled: false }), paint); near.position.z = CAR.side - 22; g.add(near);
    const farS = new THREE.Mesh(new THREE.ExtrudeGeometry(prof(false), { depth: 22, bevelEnabled: false }), std("#cfe4f6", { roughness: 0.3 })); farS.position.z = CAR.side - CAR.d; g.add(farS);
    const roof = box(CAR.c1 - CAR.c0 - 160, 20, CAR.d, paint); roof.position.set((CAR.c0 + CAR.c1) / 2, CAR.roof - 10, CZ); g.add(roof);
    const glassM = std("#bfe6ff", { roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.45 });
    for (const [x0, s] of [[CAR.c0, 1], [CAR.c1, -1]]) { const L = Math.hypot(80, CAR.roof - CAR.top); const gl = box(L, 6, CAR.d - 30, glassM); gl.rotation.z = s * Math.atan2(CAR.roof - CAR.top, 80); gl.position.set(x0 + s * 40, (CAR.top + CAR.roof) / 2, CZ); g.add(gl); }
    const inM = std("#d8dce4", { roughness: 0.8 }); const flr = box(CAR.c1 - CAR.c0, 8, CAR.d - 60, inM); flr.position.set((CAR.c0 + CAR.c1) / 2, CAR.top + 4, CZ); g.add(flr);
    for (const x of [-20, 345]) { const st = box(30, 150, CAR.d - 80, std(x < 0 ? "#3a3f4a" : "#4a505c", { roughness: 0.9 })); st.position.set(x, CAR.top + 75, CZ); g.add(st); }
    const sw = new THREE.Mesh(new THREE.TorusGeometry(42, 6, 8, 28), dk); sw.position.set(-230, 400, CZ + 130); sw.rotation.y = HP; sw.rotation.x = 0.4; g.add(sw);
    for (const x of [-470, 470]) for (const z of [CAR.side + 8, CAR.side - CAR.d - 8]) { const w = cyl(118, 118, 76, dk, 36); w.rotation.x = HP; w.position.set(x, 118, z + (z > CZ ? -30 : 30)); g.add(w); const hub = cyl(60, 60, 80, chrome, 24); hub.rotation.x = HP; hub.position.copy(w.position); g.add(hub); }
    for (const sx of [-1, 1]) { const bp = box(24, 50, CAR.d + 20, chrome); bp.position.set(sx * (CAR.len / 2 + 10), 140, CZ); g.add(bp); }
    for (const s of [-1, 1]) { const hl = new THREE.Mesh(new THREE.CircleGeometry(40, 24), std("#fff6c8", { emissive: "#fff0a0", emissiveIntensity: 0.6 })); hl.rotation.y = -HP; hl.position.set(-CAR.len / 2 - 1, 230, CZ + s * 170); g.add(hl);
      const tl = box(4, 40, 90, std("#ff2a2a", { emissive: "#c00000", emissiveIntensity: 0.5 })); tl.position.set(CAR.len / 2 + 1, 240, CZ + s * 180); g.add(tl); }
    for (const x of [CAR.w0 - 10, CAR.w1 + 20]) { const ln = box(4, 170, 2, dk); ln.position.set(x, 210, CAR.side + 1); g.add(ln); } const hdl = box(50, 10, 6, chrome); hdl.position.set(-60, 260, CAR.side + 3); g.add(hdl);
    const mir = box(40, 32, 50, paint); mir.position.set(CAR.c0 + 20, 340, CAR.side + 40); g.add(mir); const mg = box(36, 28, 2, chrome); mg.position.set(CAR.c0 + 20, 340, CAR.side + 66); g.add(mg);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(120, 50), new THREE.MeshBasicMaterial({ map: signT([["FRY 1", "#2a2a30", 120]], "#ffffff", "#2f6fd6", 384, 160) })); pl.rotation.y = HP; pl.position.set(CAR.len / 2 + 23, 150, CZ); g.add(pl);
    for (let i = 0; i < 9; i++) { const moss = box(60 + (i % 3) * 30, 6, 50 + (i % 2) * 40, std("#5fbd40", { roughness: 1 })); moss.position.set(-200 + i * 60, CAR.roof + 2, CZ - 150 + (i * 77) % 300); g.add(moss); }
    hide(shadowed(g)); }
  // the giant in the driver's seat (head turns from the road (-x) to the town (+z)), his chewing mouth
  W.giant = new THREE.Group(); W.giant.position.set(-120, 0, CAR.side - 120); room.add(W.giant); { const g = W.giant, skin = std("#ecc19b", { roughness: 0.6 });
    const tor = box(170, 130, 110, std("#ffd23f", { roughness: 0.8 })); tor.position.y = 265; g.add(tor);
    const hg = new THREE.Group(); hg.position.y = 392; g.add(hg); W.gHead = hg;
    const hb = box(112, 128, 112, skin); hg.add(hb); const hair = box(118, 30, 118, std("#5a3420")); hair.position.y = 64; hg.add(hair); const bk = box(118, 90, 26, std("#5a3420")); bk.position.set(0, 20, -50); hg.add(bk);
    const capm = box(122, 22, 122, std("#e0243f")); capm.position.y = 80; hg.add(capm); const bill = box(110, 6, 60, std("#e0243f")); bill.position.set(0, 72, 82); hg.add(bill);
    const gl = box(106, 26, 8, std("#141418", { roughness: 0.2, metalness: 0.4 })); gl.position.set(0, 16, 58); hg.add(gl); const gl2 = box(16, 6, 2, std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.6 })); gl2.position.set(-26, 22, 63); hg.add(gl2);
    const nose = box(18, 24, 16, skin); nose.position.set(0, -6, 62); hg.add(nose); W.gMouth = box(40, 10, 6, std("#8a2a2a")); W.gMouth.position.set(0, -36, 57); hg.add(W.gMouth);
    for (const s of [-1, 1]) { const ear = box(14, 30, 22, skin); ear.position.set(s * 62, 4, 0); hg.add(ear); }
    hide(shadowed(g)); }
  // his dog in the back seat (a huge round dog) + 300 years of fries round it
  W.dog = new THREE.Group(); room.add(W.dog); { const g = W.dog, fur = std("#c98d4c", { roughness: 0.9 }), lt = std("#f2d6b0", { roughness: 0.9 });
    const body = sph(210, fur, 32); body.position.set(185, 330, CZ - 30); body.scale.set(0.9, 0.85, 1); g.add(body);
    const hd = new THREE.Group(); hd.position.set(185, 392, CAR.side - 70); g.add(hd); W.dogHead = hd; const hs = sph(62, fur, 24); hd.add(hs);
    const mz = sph(30, lt, 16); mz.position.set(0, -14, 52); mz.scale.set(1.1, 0.8, 1); hd.add(mz); const ns = sph(10, std("#1c1c22", { roughness: 0.3 }), 10); ns.position.set(0, -4, 82); hd.add(ns);
    for (const s of [-1, 1]) { const e = sph(11, std("#ffffff"), 10); e.position.set(s * 24, 16, 50); hd.add(e); const p = sph(6, std("#1c1c22"), 8); p.position.set(s * 24, 16, 59); hd.add(p); const ear = box(20, 56, 34, std("#8a5a2a", { roughness: 0.9 })); ear.position.set(s * 58, -6, 0); ear.rotation.z = s * 0.25; hd.add(ear); }
    W.tongue = box(20, 6, 34, std("#ff7a9a", { roughness: 0.4 })); W.tongue.position.set(0, -34, 66); W.tongue.rotation.x = 0.6; hd.add(W.tongue);
    W.backFries = new THREE.InstancedMesh(new THREE.BoxGeometry(34, 40, 24), std("#e0243f", { roughness: 0.6 }), 70); { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < 70; i++) { const x = CAR.r0 + 20 + (i * 37) % (CAR.r1 - CAR.r0 - 30), z = CAR.side - 40 - (i * 53) % 220, y = CAR.top + 30 + ((i * 29) % 4) * 32; M.compose(new V3(x, y, z), Q.setFromEuler(E.set(i * 0.3, i, i * 0.2)), new V3(1, 1, 1)); W.backFries.setMatrixAt(i, M); } } g.add(W.backFries);
    W.backSticks = new THREE.InstancedMesh(new THREE.BoxGeometry(5, 46, 5), std("#ffd45a", { roughness: 0.5 }), 160); { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < 160; i++) { const x = CAR.r0 + 10 + (i * 41) % (CAR.r1 - CAR.r0 - 20), z = CAR.side - 30 - (i * 67) % 230, y = CAR.top + 60 + ((i * 31) % 5) * 26; M.compose(new V3(x, y, z), Q.setFromEuler(E.set(i * 0.7, i, i * 1.3)), new V3(1, 1, 1)); W.backSticks.setMatrixAt(i, M); } } g.add(W.backSticks);
    hide(shadowed(g)); }
  // the drive-thru road, the DRIVE THRU sign, the line of cars to the horizon (all after the reveal)
  W.farG = new THREE.Mesh(new THREE.RingGeometry(3200, 40000, 96, 1), std("#8fd468", { roughness: 1 })); W.farG.rotation.x = -HP; W.farG.position.set(0, -0.02, 0); W.farG.userData.ground = true; W.farG.visible = false; room.add(W.farG);   // a ring round the ground disc, the same 96 segments so they meet vertex to vertex: no overlap (the old 15-unit overlap shimmered at 3 km)
  W.after = new THREE.Group(); room.add(W.after); { const g = W.after;
    const rd = new THREE.Mesh(new THREE.PlaneGeometry(20000, 640), std("#5a5f6a", { roughness: 0.95 })); rd.rotation.x = -HP; rd.position.set(8500, 1.0, CZ); onTop(rd, 1); g.add(rd);
    for (let i = 0; i < 60; i++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(160, 10), std("#ffffff")); d.rotation.x = -HP; d.position.set(-1400 + i * 340, 1.1, CZ + 330); onTop(d, 2); g.add(d); }
    const sg = new THREE.Group(); const post = box(16, 300, 16, std("#e0243f")); post.position.y = 150; sg.add(post);
    const bd = new THREE.Mesh(new THREE.BoxGeometry(300, 100, 10), [std("#e0243f"), std("#e0243f"), std("#e0243f"), std("#e0243f"), new THREE.MeshBasicMaterial({ map: signT([["◀ DRIVE THRU", "#ffffff", 130]], "#e0243f", "#ffd23f", 768, 256) }), std("#e0243f")]); bd.position.y = 340; sg.add(bd);
    sg.scale.setScalar(1.6); sg.position.set(-980, 0, -330); g.add(sg);
    const cols = ["#ffd23f", "#2fd67a", "#ff6f9c", "#b58cff", "#ff8f3a", "#3fc1ff", "#ffffff", "#e0243f"];
    for (let i = 0; i < 8; i++) { const c = new THREE.Group(), pm = std(cols[i], { roughness: 0.35 }), s = 0.92 + (i % 3) * 0.06; const b = box(1400, 200, 520, pm); b.position.y = 200; c.add(b); const cb = box(700, 190, 480, pm); cb.position.set(40, 390, 0); c.add(cb);
      const wn = box(640, 120, 490, std("#bfe6ff", { roughness: 0.1 })); wn.position.set(40, 400, 0); c.add(wn); for (const x of [-470, 470]) for (const z of [-250, 250]) { const w = cyl(118, 118, 60, std("#1c1c22"), 24); w.rotation.x = HP; w.position.set(x, 118, z); c.add(w); }
      for (const z of [-170, 170]) { const hl = new THREE.Mesh(new THREE.CircleGeometry(40, 20), std("#fff6c8", { emissive: "#fff0a0", emissiveIntensity: 0.6 })); hl.rotation.y = -HP; hl.position.set(-701, 230, z); c.add(hl); }
      c.scale.setScalar(s); c.position.set(1750 + i * 1700, 0, CZ + Math.sin(i * 0.7) * 40); g.add(c); }
    hide(shadowed(g)); g.visible = false; }
  // the coin (exact change)
  W.coin = (() => { const g = new THREE.Group(); const c = cyl(24, 24, 3.4, std("#ffcf2f", { metalness: 0.85, roughness: 0.25 }), 48); g.add(c); const s = new THREE.Mesh(new THREE.CircleGeometry(14, 5), std("#ffe680", { metalness: 0.8, roughness: 0.2 })); s.rotation.x = -HP; s.position.y = 1.75; g.add(s); const r = new THREE.Mesh(new THREE.TorusGeometry(21, 0.9, 6, 48), std("#e8b020", { metalness: 0.8 })); r.rotation.x = HP; r.position.y = 1.75; g.add(r); return shadowed(named(g, "coin")); })(); W.coin.visible = false; room.add(W.coin);
  // birds (the honk)
  W.birds = []; for (let i = 0; i < 26; i++) { const b = new THREE.Group(); for (const s of [-1, 1]) { const w = box(5, 0.5, 2.2, std("#ffffff")); w.position.x = s * 2.4; b.add(w); b.userData["w" + (s > 0 ? "R" : "L")] = w; } const bd = box(1.6, 1.2, 2.8, std("#ffffff")); b.add(bd); room.add(hide(b)); b.visible = false; W.birds.push(b); }
  // the river of fries up the stairs (three days)
  W.river = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.45, 2.4), std("#ffd45a", { roughness: 0.45, emissive: "#a87000", emissiveIntensity: 0.15 }), 2400); W.river.userData.nd = "hide"; W.river.userData.ndDraw = true; W.river.frustumCulled = false; W.river.visible = false; room.add(W.river);
  W.crumbs = []; for (let i = 0; i < 60; i++) { const m = box(1.6 + (i % 3) * 0.8, 1.0, 1.4, std(i % 4 ? "#ffd45a" : "#e0a040", { roughness: 0.5 })); m.visible = false; room.add(hide(m)); W.crumbs.push(m); }

  // ======== THE GIANT HAND (blocky, the giant's red sleeve), fingers along -y, nails toward +z; scale x3.4 ========
  { const skin = std("#ecc19b", { roughness: 0.5 }), nail = std("#fff0e4", { roughness: 0.3 }), sleeveM = std("#ffd23f", { roughness: 0.7 });
    const hand = new THREE.Group(); W.fing = []; const palm = box(22, 20, 7, skin); palm.position.y = -10; hand.add(palm);
    const sleeve = cyl(9.2, 9.2, 70, sleeveM, 28); sleeve.position.y = 35; hand.add(sleeve); const cuff = cyl(9.6, 9.6, 3.2, std("#ffffff", { roughness: 0.8 }), 28); cuff.position.y = 1.4; hand.add(cuff); sleeve.userData.sleeve = cuff.userData.sleeve = true;
    const mkF = (x, len, y0, wid = 4.7, tilt = 0) => { const p1 = new THREE.Group(); p1.position.set(x, y0, 0); p1.rotation.z = tilt; const s1 = box(wid, len * 0.55, wid * 0.95, skin); s1.position.y = -len * 0.275; p1.add(s1);
      const p2 = new THREE.Group(); p2.position.y = -len * 0.55; p1.add(p2); const s2 = box(wid * 0.92, len * 0.45, wid * 0.88, skin); s2.position.y = -len * 0.225; p2.add(s2); const nl = box(wid * 0.72, len * 0.16, 0.5, nail); nl.position.set(0, -len * 0.30, wid * 0.46); p2.add(nl);
      const tip = new THREE.Object3D(); tip.position.y = -len * 0.45; p2.add(tip); hand.add(p1); const F = { p1, p2, tip, base: tilt }; W.fing.push(F); return F; };
    W.idx = mkF(-7.5, 17, -20); W.mid = mkF(-2.5, 19, -20); W.rng = mkF(2.5, 17.5, -20); W.pnk = mkF(7.4, 14, -20, 4.2);
    { const p1 = new THREE.Group(); p1.position.set(11.4, -6, 0); p1.rotation.z = 0.9; const s1 = box(5.2, 9, 5, skin); s1.position.y = -4.5; p1.add(s1); const p2 = new THREE.Group(); p2.position.y = -9; p1.add(p2); const s2 = box(4.8, 7.5, 4.6, skin); s2.position.y = -3.7; p2.add(s2); const tip = new THREE.Object3D(); tip.position.y = -7.5; p2.add(tip); hand.add(p1); W.thumb = { p1, p2, tip, base: 0.9, thumb: true }; W.fing.push(W.thumb); }
    hand.traverse((m) => { if (m.isMesh && !m.userData.sleeve) m.userData.name = "gianthand"; });
    hand.scale.setScalar(4.0); const hg = new THREE.Group(); hg.add(hand); hide(shadowed(hg)); hg.visible = false; room.add(hg); W.hg = hg; W.hand = hand;
    hand.traverse((m) => { if (m.isMesh && !m.userData.sleeve) m.userData.name = "gianthand"; });
    W.curl = (c, spread = 0) => { for (const F of W.fing) { const sgn = F.thumb ? 1 : -1; F.p1.rotation.x = sgn * c * (F.thumb ? 0.6 : 1.15); F.p2.rotation.x = sgn * c * (F.thumb ? 0.8 : 1.35); if (!F.thumb) F.p1.rotation.z = F.base + spread * ([-1, -0.3, 0.3, 1][W.fing.indexOf(F)] || 0); } }; }
  // the house-sized FRIES box (the pickup): a red carton, a white FRIES print, fries sticking out (one slot can be empty: the last box)
  W.boxT = tex(512, 512, (g, w, h) => { g.fillStyle = "#e0243f"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(w / 2, h * 0.55, w * 0.38, h * 0.22, 0, 0, TAU); g.fill(); txt(g, "FRIES", w / 2, h * 0.56, 150, "#e0243f"); g.fillStyle = "#ffd23f"; g.fillRect(0, h - 40, w, 40); });
  W.bigBox = (() => { const g = new THREE.Group(); const bm = std("#ffffff", { map: W.boxT, roughness: 0.6 }), side = std("#e0243f", { roughness: 0.6 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(44, 50, 30), [side, side, side, side, bm, bm]); b.position.y = 25; g.add(b);
    W.bigFries = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const fr = box(4.6, 26 + ((i * 3 + j) % 4) * 3, 4.6, std("#ffd45a", { roughness: 0.5 })); fr.position.set(-16 + i * 5.4, 50 + 4, -9 + j * 6); fr.rotation.set(((i + j) % 3 - 1) * 0.08, 0, ((i * j) % 3 - 1) * 0.1); g.add(fr); W.bigFries.push(fr); }
    return shadowed(named(g, "friesbox")); })(); room.add(W.bigBox);
  W.gap = W.bigFries[3 * 4 + 3]; W.hole = box(5.2, 0.3, 5.2, std("#3a1408", { roughness: 1 })); W.hole.position.set(W.gap.position.x, 50.1, W.gap.position.z); W.hole.visible = false; W.bigBox.add(W.hole);
  W.camObj = scene.children.find((o) => o.isCamera);

  // ======== STEVE (a pea-sized tomato with big cartoon eyes; flat as a coin, long story) ========
  W.steve = (() => { const g = new THREE.Group(); const b = sph(0.3, std("#e8261c", { roughness: 0.3 }), 24); b.scale.set(1.7, 0.32, 1.7); b.position.y = 0.1; g.add(b); W.steveBody = b;
    for (let i = 0; i < 5; i++) { const l = box(0.06, 0.03, 0.2, std("#2fb22f")); const a = i / 5 * TAU; l.position.set(Math.cos(a) * 0.08, 0.21, Math.sin(a) * 0.08 - 0.1); l.rotation.y = -a; g.add(l); } const stem = cyl(0.025, 0.03, 0.1, std("#2f8a2f"), 6); stem.position.set(0, 0.25, -0.1); g.add(stem);
    const eyes = new THREE.Group(); eyes.position.set(0, 0.27, 0.22); g.add(eyes); W.steveEyes = eyes; W.stevePup = [];
    for (const s of [-1, 1]) { const e = sph(0.1, std("#ffffff", { roughness: 0.2 }), 14); e.position.set(s * 0.1, 0, 0); e.scale.z = 0.6; eyes.add(e); const p = sph(0.055, std("#1c1c22", { roughness: 0.2 }), 12); p.position.set(s * 0.1, -0.01, 0.06); eyes.add(p); W.stevePup.push(p); const hl = sph(0.018, std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.5 }), 8); hl.position.set(s * 0.1 + 0.025, 0.025, 0.085); eyes.add(hl); }
    W.steveShut = new THREE.Group(); for (const s of [-1, 1]) { const c = box(0.15, 0.025, 0.02, std("#1c1c22")); c.position.set(s * 0.1, 0.27, 0.29); W.steveShut.add(c); } g.add(W.steveShut);
    W.steveBrows = new THREE.Group(); for (const s of [-1, 1]) { const c = box(0.13, 0.03, 0.02, std("#1c1c22")); c.position.set(s * 0.1, 0.41, 0.25); c.rotation.z = s * -0.45; W.steveBrows.add(c); } g.add(W.steveBrows);
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.userData.name = "steve"; } }); return g; })(); W.steve.visible = false; room.add(W.steve);
  W.drop = sph(0.07, std("#d4141c", { roughness: 0.2 }), 12); W.drop.scale.y = 1.4; W.drop.visible = false; room.add(hide(W.drop));

  // ======== INTERIORS (far away): the potato hall inside, the kitchen, Hex's room ========
  { const g = new THREE.Group(); g.position.set(OX, 0, OZ); room.add(g); W.hallIn = g;
    const flT = tex(128, 128, (c, w, h) => { c.fillStyle = "#d8b886"; c.fillRect(0, 0, w, h); c.fillStyle = "#c9a774"; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 3); }, [16, 12]);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(220, 1, 160), std("#ffffff", { map: flT, roughness: 0.9 })); fl.position.y = -0.44; onTop(fl, 4); fl.userData.ground = true; fl.userData.name = "hallfloor"; g.add(fl);
    const wallM = std("#e0243f", { roughness: 0.8 }); for (const [w, d, x, z] of [[220, 2, 0, -80], [2, 160, -110, 0], [2, 160, 110, 0]]) { const wl = box(w, 60, d, wallM); wl.position.set(x, 30, z); g.add(hide(shadowed(wl))); }
    for (let i = 0; i < 8; i++) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), new THREE.MeshBasicMaterial({ color: "#bfe8ff" })); wn.position.set(-91 + i * 26, 40, -78.9); g.add(wn); }
    for (let i = 0; i < 6; i++) { const b = box(2.4, 2.4, 160, std("#ffd23f")); b.position.set(-90 + i * 36, 62, 0); g.add(hide(b)); }
    { const ce = box(224, 2, 164, std("#fff4d6", { roughness: 0.9 })); ce.position.set(0, 66, 0); ce.castShadow = false; g.add(hide(ce)); ce.castShadow = false; }
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(50, 10), new THREE.MeshBasicMaterial({ map: signT([["PEEL · CUT · FRY", "#e0243f", 90]], "#ffffff", "#ffd23f", 768, 160) })); sg.position.set(0, 50, -78.8); g.add(sg);
    W.pile = new THREE.Group(); const pm = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, TAU, 0, HP), std("#8f5c2c", { roughness: 1 })); pm.scale.set(57, 35.5, 33.5); W.pile.add(pm);
    { const NP = 3400, pg = potGeo(1.7, 1), pot = new THREE.InstancedMesh(pg, potSkin(), NP), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(); let sd = 7;
      const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
      for (let i = 0; i < NP; i++) { let x, y, z, sc;
        if (i < 3000) { const a = rnd() * TAU, u = Math.pow(rnd(), 0.85) * 0.985, r = Math.sqrt(1 - u * u); x = Math.cos(a) * r * 59.5; y = u * 37.6 + 0.4; z = Math.sin(a) * r * 35.6; sc = 2.5 + rnd() * 1.3; }
        else { const a = rnd() * TAU, r = 1.02 + rnd() * 0.16; x = Math.cos(a) * r * 60; y = 1.1; z = Math.sin(a) * r * 36; sc = 2.4 + rnd() * 1.0; }
        M.compose(new V3(x, y, z), Q.setFromEuler(E.set(rnd() * TAU, rnd() * TAU, rnd() * TAU)), new V3(sc, sc, sc)); pot.setMatrixAt(i, M);
        const t = 0.82 + rnd() * 0.3; pot.setColorAt(i, C.setRGB(t, t * (0.95 + rnd() * 0.06), t * (0.9 + rnd() * 0.1))); }
      pot.castShadow = pot.receiveShadow = true; W.pile.add(pot); }
    W.pile.position.set(0, 0, -36); g.add(hide(shadowed(W.pile)));
    W.onePot = new THREE.Mesh(potGeo(4.2), potSkin()); W.onePot.scale.setScalar(1.15); W.onePot.position.set(0, 0.98, 0); g.add(shadowed(named(W.onePot, "lastpotato"))); W.onePot.visible = false;
    W.beam = new THREE.Mesh(new THREE.CylinderGeometry(4, 14, 62, 24, 1, true), new THREE.MeshBasicMaterial({ color: "#fff4c2", transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide })); W.beam.position.set(0, 31, 0); g.add(hide(W.beam)); W.beam.visible = false;
    W.dust = []; for (let i = 0; i < 6; i++) { const t = new THREE.Group(); const tb = box(12, 0.5, 6, std("#c98d4c")); tb.position.y = 2.65; t.add(tb); for (const [x, z] of [[-5, -2.4], [5, -2.4], [-5, 2.4], [5, 2.4]]) { const l = box(0.6, 2.4, 0.6, std("#8a5a2a")); l.position.set(x, 1.2, z); t.add(l); } t.position.set(-60 + (i % 3) * 60, 0, 30 + Math.floor(i / 3) * 22); g.add(shadowed(named(t, "table"))); W.dust.push(t); } }
  { const g = new THREE.Group(); g.position.set(OX + 300, 0, OZ); room.add(g); W.kitchen = g;
    const flT = tex(128, 128, (c, w, h) => { for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { c.fillStyle = (x + y) % 2 ? "#ffffff" : "#ffd0d6"; c.fillRect(x * 32, y * 32, 32, 32); } }, [8, 6]);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(40, 1, 30), std("#ffffff", { map: flT })); fl.position.y = -0.44; onTop(fl, 4); fl.userData.ground = true; g.add(fl);
    W.wallT = tex(256, 256, (c, w, h) => { c.fillStyle = "#fff4c2"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = "#ffd23f"; c.fillRect(x, 0, 12, h); } c.fillStyle = "#e0243f"; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc((i * 64) % w + 22, Math.floor(i / 4) * 64 + 32, 5, 0, TAU); c.fill(); } }, [4, 2]);
    for (const [w, d, x, z] of [[40, 1, 0, -15], [1, 30, -20, 0]]) { const wl = box(w, 18, d, std("#ffffff", { map: W.wallT })); wl.position.set(x, 9, z); g.add(hide(shadowed(wl))); }
    const win = new THREE.Mesh(new THREE.PlaneGeometry(9, 6.5), new THREE.MeshBasicMaterial({ map: tex(256, 192, (c, w, h) => { c.fillStyle = "#9fdcff"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(70, 60, 26, 0, TAU); c.arc(100, 56, 32, 0, TAU); c.fill(); c.strokeStyle = "#ffffff"; c.lineWidth = 12; c.strokeRect(0, 0, w, h); c.fillRect(w / 2 - 5, 0, 10, h); }) })); win.position.set(8, 10, -14.4); g.add(win);
    const tb = new THREE.Group(); const top = box(10, 0.5, 6, std("#ffffff")); top.position.y = 3.4; tb.add(top); for (const [x, z] of [[-4.4, -2.4], [4.4, -2.4], [-4.4, 2.4], [4.4, 2.4]]) { const l = box(0.5, 3.2, 0.5, std("#e0243f")); l.position.set(x, 1.6, z); tb.add(l); }
    tb.position.set(2, 0, -2); g.add(shadowed(named(tb, "table"))); W.tableTop = 3.65;
    W.cake = new THREE.Group(); { /* the birthday cake cut into fries (self-review, 21 Dec 2026: the old 6x6 cubes read as sugar cubes): long sponge sticks with pink frosting standing in a red fries carton, one candle */
      const ct = box(1.9, 1.25, 1.2, std("#e8202e", { roughness: 0.55 })); ct.position.y = 0.625; W.cake.add(ct);
      const lb = box(1.0, 0.42, 0.02, std("#ffd23f", { roughness: 0.6 })); lb.position.set(0, 0.7, 0.61); W.cake.add(lb);
      const sp = std("#f3d39a", { roughness: 0.75 }), fr = std("#ff8fc0", { roughness: 0.5 }), cr = std("#fff6ee", { roughness: 0.6 });
      for (let i = 0; i < 26; i++) { const st = new THREE.Group(); const L = 2.0 + (i * 37 % 9) * 0.07; const b = box(0.26, L, 0.26, sp); b.position.y = L / 2; st.add(b);
        const fz = box(0.28, 0.12, 0.28, i % 3 ? fr : cr); fz.position.y = L + 0.02; st.add(fz); const sd = box(0.27, L * 0.55, 0.06, i % 3 ? fr : cr); sd.position.set(0, L * 0.72, 0.11); st.add(sd);
        if (i === 10) { const cd = cyl(0.06, 0.06, 0.6, std("#2f8fff"), 8); cd.position.y = L + 0.38; st.add(cd); const fm = sph(0.1, std("#ffd23f", { emissive: "#ff9a00", emissiveIntensity: 1 }), 8); fm.scale.y = 1.6; fm.position.y = L + 0.78; st.add(fm); }
        st.position.set(-0.75 + (i % 7) * 0.25, 0.35, -0.38 + Math.floor(i / 7) * 0.25); st.rotation.set(((i * 53) % 11 - 5) * 0.045, i, ((i * 29) % 11 - 5) * 0.05); W.cake.add(st); }
    }
    W.cake.position.set(2, W.tableTop, -2); g.add(shadowed(named(W.cake, "cake")));
    W.strip = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1, 1, 12), std("#ffffff", { map: W.wallT, side: THREE.DoubleSide })); W.strip.visible = false; g.add(hide(W.strip));
    W.bare = onTop(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1), std("#d8ccb2", { roughness: 0.95 })), 2); W.bare.visible = false; g.add(hide(W.bare)); }
  { const g = new THREE.Group(); g.position.set(OX + 600, 0, OZ); room.add(g); W.hexRoom = g; const flT = tex(128, 128, (c, w, h) => { c.fillStyle = "#e0b478"; c.fillRect(0, 0, w, h); c.fillStyle = "#c9985a"; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 3); }, [6, 6]);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(30, 1, 24), std("#ffffff", { map: flT })); fl.position.y = -0.44; onTop(fl, 4); fl.userData.ground = true; g.add(fl);
    const wpT = tex(128, 128, (c, w, h) => { c.fillStyle = "#ffd6a8"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc((i * 43) % w, (i * 71) % h, 5, 0, TAU); c.fill(); } }, [4, 2]);
    for (const [w, d, x, z] of [[30, 1, 0, -12], [1, 24, -15, 0], [30, 1, 0, 12], [1, 24, 15, 0]]) { const wl = box(w, 16, d, std("#ffffff", { map: wpT })); wl.position.set(x, 8, z); g.add(hide(shadowed(wl))); }
    const dr = new THREE.Group(); const body = box(7, 2.4, 4, std("#ff8f3a", { roughness: 0.6 })); body.position.y = 1.2; dr.add(body); const lamp = cyl(0.7, 0.9, 1.4, std("#ffd23f", { emissive: "#ffcf2f", emissiveIntensity: 0.9 }), 16); lamp.position.set(2.4, 3.1, -1.2); dr.add(lamp);
    dr.position.set(-6, 0, -9); g.add(shadowed(named(dr, "dresser"))); W.drawerTop = 2.4;
    W.capBed = new THREE.Group(); { const cp = cyl(0.42, 0.42, 0.16, std("#e0243f", { metalness: 0.5, roughness: 0.3 }), 20); cp.position.y = 0.08; W.capBed.add(cp); const bl = box(0.52, 0.05, 0.4, std("#9fdcff")); bl.position.set(0, 0.2, 0.1); W.capBed.add(bl); const pw = box(0.3, 0.07, 0.16, std("#ffffff")); pw.position.set(0, 0.2, -0.22); W.capBed.add(pw); }
    W.capBed.position.set(-3.6, W.drawerTop, -7.9); g.add(named(W.capBed, "capbed"));
    const win = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ map: tex(256, 192, (c, w, h) => { c.fillStyle = "#1b2650"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; for (let i = 0; i < 30; i++) c.fillRect((i * 67) % w, (i * 43) % h, 3, 3); c.fillStyle = "#fff4c2"; c.beginPath(); c.arc(190, 50, 26, 0, TAU); c.fill(); c.strokeStyle = "#ffffff"; c.lineWidth = 10; c.strokeRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.fillRect(w / 2 - 4, 0, 8, h); }) }));
    win.position.set(5, 9, -11.4); g.add(win); }

  // ======== held props (H.hold: the origin = bottom of the grip, grip along +y, grip mesh userData.grip) ========
  const held = (fn) => { const g = new THREE.Group(); fn(g); g.visible = false; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); room.parent.add(g); return g; };
  const grip = (g, w, h, col) => { const gr = box(w, h, w, std(col)); gr.position.y = h / 2; gr.userData.grip = true; g.add(gr); return gr; };
  W.carton = () => held((g) => { grip(g, 0.24, 0.4, "#e0243f"); const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.5), [std("#e0243f"), std("#e0243f"), std("#e0243f"), std("#e0243f"), std("#ffffff", { map: W.boxT }), std("#ffffff", { map: W.boxT })]); c.position.set(0, 1.02, 0.32); g.add(c);
    for (let i = 0; i < 7; i++) { const fr = box(0.11, 0.7, 0.11, std("#ffd45a")); fr.position.set(-0.3 + i * 0.1, 1.72, 0.32 + ((i * 3) % 3 - 1) * 0.12); fr.rotation.z = (i - 3) * 0.06; g.add(fr); } });
  W.cartons = [0, 1, 2, 3, 4, 5, 6, 7].map(() => W.carton());
  W.icy = held((g) => { grip(g, 0.24, 0.4, "#9fdcff"); const c = box(0.9, 1.0, 0.5, std("#bfe8ff", { roughness: 0.15, emissive: "#9fdcff", emissiveIntensity: 0.3 })); c.position.set(0, 1.02, 0.32); g.add(c);
    for (let i = 0; i < 7; i++) { const fr = box(0.11, 0.7, 0.11, std("#eaf8ff", { roughness: 0.1 })); fr.position.set(-0.3 + i * 0.1, 1.72, 0.32); g.add(fr); } for (let i = 0; i < 5; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), std("#ffffff", { roughness: 0.1 })); ic.rotation.x = Math.PI; ic.position.set(-0.36 + i * 0.18, 0.4, 0.6); g.add(ic); } });
  W.peeler = held((g) => { grip(g, 0.16, 0.5, "#e0243f"); const sh = box(0.06, 0.5, 0.06, std("#c9ccd6", { metalness: 0.8 })); sh.position.set(0, 0.75, 0.12); g.add(sh); const bl = box(0.36, 0.08, 0.06, std("#e8eef6", { metalness: 0.8, roughness: 0.2 })); bl.position.set(0, 1.0, 0.12); g.add(bl); });
  W.knife = held((g) => { grip(g, 0.16, 0.45, "#2a2a30"); const bl = box(0.06, 1.1, 0.5, std("#e8eef6", { metalness: 0.8, roughness: 0.2 })); bl.position.set(0, 1.0, 0.38); g.add(bl); });
  W.broom = held((g) => { grip(g, 0.13, 0.5, "#c98d4c"); const st = cyl(0.06, 0.06, 2.0, std("#c98d4c"), 8); st.position.y = -0.9; g.add(st); const br = box(1.4, 0.6, 0.3, std("#ffd23f", { roughness: 1 })); br.position.y = -2.3; g.add(br); const bd = box(1.5, 0.25, 0.36, std("#e0243f")); bd.position.y = -1.95; g.add(bd); });
  W.bagT = signT([["HEX'S", "#e0243f", 120], ["BITS", "#2a2a30", 120]], "#e8c690", "#8a5a2a", 256, 256);
  W.bag = held((g) => { grip(g, 0.2, 0.36, "#d8b47a"); const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.8, 0.4), [std("#d8b47a"), std("#d8b47a"), std("#d8b47a"), std("#d8b47a"), new THREE.MeshBasicMaterial({ map: W.bagT }), std("#d8b47a")]); b.position.set(0, 0.88, 0.28); g.add(b);
    for (let i = 0; i < 6; i++) { const c = box(0.12, 0.08, 0.1, std("#ffd45a")); c.position.set(-0.2 + (i % 3) * 0.2, 1.3, 0.28 + ((i % 2) - 0.5) * 0.18); c.rotation.y = i; g.add(c); } W.bagDot = sph(0.07, std("#d4141c", { roughness: 0.2 }), 10); W.bagDot.position.set(0.02, 1.33, 0.3); W.bagDot.scale.y = 0.5; g.add(W.bagDot); });
  W.fbag = held((g) => { grip(g, 0.2, 0.34, "#e0243f"); const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 0.3), std("#e0243f", { roughness: 0.6 })); b.position.set(0, 0.92, 0.42); g.add(b); const lb = box(0.4, 0.3, 0.02, std("#ffd23f")); lb.position.set(0, 0.92, 0.58); g.add(lb); });
  W.mega = held((g) => { grip(g, 0.2, 0.5, "#2a2a30"); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.18, 1.4, 16, 1, true), std("#ffffff", { side: THREE.DoubleSide })); c.rotation.x = HP; c.position.set(0, 0.6, 0.6); g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 6, 20), std("#e0243f")); r.position.set(0, 0.6, 1.3); g.add(r); });
  W.salt = held((g) => { grip(g, 0.3, 0.6, "#ffffff"); const b = cyl(0.3, 0.32, 0.9, std("#ffffff", { roughness: 0.2, transparent: true, opacity: 0.85 }), 16); b.position.set(0, 0.95, 0.22); g.add(b); const t = cyl(0.31, 0.31, 0.3, std("#c9ccd6", { metalness: 0.8, roughness: 0.2 }), 16); t.position.set(0, 1.52, 0.22); g.add(t); });
  const curlyGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => new V3(Math.cos(i * 0.55) * 0.3, 0.62 + i * 0.038, 0.2 + Math.sin(i * 0.55) * 0.3))), 120, 0.09, 8, false);
  W.curly = [0, 1].map(() => held((g) => { grip(g, 0.16, 0.4, "#ffd45a"); const c = new THREE.Mesh(curlyGeo, std("#ffc43a", { roughness: 0.45 })); g.add(c); }));
  W.apple = held((g) => { grip(g, 0.16, 0.3, "#ffffff"); const a = sph(0.4, std("#f2f0d0"), 16); a.position.set(0, 0.62, 0.72); g.add(a); const pl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => new V3(Math.cos(i * 0.9) * (0.42 - i * 0.005), 0.62 - i * 0.07, 0.72 + Math.sin(i * 0.9) * (0.42 - i * 0.005)))), 80, 0.05, 6, false), std("#e0243f")); g.add(pl); W.applePeel = pl; });
  W.orange = held((g) => { grip(g, 0.16, 0.3, "#ffffff"); const a = sph(0.42, std("#fff2c8"), 16); a.position.set(0, 0.64, 0.74); g.add(a); const pl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => new V3(Math.cos(i * 0.9) * (0.44 - i * 0.005), 0.64 - i * 0.07, 0.74 + Math.sin(i * 0.9) * (0.44 - i * 0.005)))), 80, 0.06, 6, false), std("#ff8f1a")); g.add(pl); });
  W.potato = held((g) => { grip(g, 0.16, 0.3, "#c48a4c"); const a = new THREE.Mesh(potGeo(2.9), potSkin()); a.scale.setScalar(0.5); a.position.set(0, 0.6, 0.78); g.add(a); });
  W.peelRib = held((g) => { grip(g, 0.08, 0.2, "#c9925a"); const pl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => new V3(Math.sin(i * 0.8) * 0.3, -i * 0.09, Math.cos(i * 0.8) * 0.2))), 60, 0.05, 5, false), std("#a8743e")); g.add(pl); });
  W.scroll = held((g) => { grip(g, 0.16, 0.4, "#c98d4c"); const t = tex(384, 512, (c, w, h) => { c.fillStyle = "#f2e2b0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a060"; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20); txt(c, "ORDER", w / 2, 80, 70, "#8a5a2a"); txt(c, "ALL THE", w / 2, 210, 84, "#e0243f"); txt(c, "FRIES", w / 2, 320, 110, "#e0243f"); txt(c, "1726", w / 2, 440, 76, "#2a2a30"); });
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.0, 0.04), [std("#f2e2b0"), std("#f2e2b0"), std("#f2e2b0"), std("#f2e2b0"), new THREE.MeshBasicMaterial({ map: t }), std("#f2e2b0")]); p.position.set(0, 1.5, 0.3); g.add(p); for (const y of [0.5, 2.5]) { const r = cyl(0.09, 0.09, 1.7, std("#8a5a2a"), 8); r.rotation.z = HP; r.position.set(0, y, 0.3); g.add(r); } });
  for (const [k, n] of [["peeler", "peeler"], ["knife", "knife"], ["icy", "icybox"], ["broom", "broom"], ["bag", "hexbag"], ["fbag", "granbag"], ["potato", "potato"], ["scroll", "scroll"], ["salt", "salt"], ["apple", "apple"], ["orange", "orange"], ["strip", "wallpaper"]]) W[k].userData.name = n;
  /* flying peel (the peeling reads at a glance) */
  { const pg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => new V3(Math.sin(i * 0.9) * 0.18, i * 0.07, Math.cos(i * 0.9) * 0.12))), 30, 0.07, 5, false), pm = std("#9c6a36", { roughness: 0.8 });
    W.peels = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(pg, pm); m.visible = false; room.add(hide(m)); return m; });
    W.heap = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(pg, pm); m.visible = false; room.add(hide(m)); return m; }); }
  W.board = box(3.2, 0.16, 2.0, std("#e8c08a", { roughness: 0.7 })); W.board.visible = false; room.add(named(W.board, "board"));
  return W;
}

export function shot(f, A) {
  const HELD = () => [...B.cartons, B.icy, B.peeler, B.knife, B.broom, B.bag, B.fbag, B.mega, B.salt, ...B.curly, B.apple, B.orange, B.potato, B.scroll];
  if (f >= END) { if (B) { B.room.visible = false; B.tops.forEach((g) => (g.visible = false)); HELD().forEach((p) => (p.visible = false)); } return endEp(A); }
  const { CH, placeChar, POSES, addPose, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, V3 = THREE.Vector3;
  H.lamps(false); B.room.visible = true; B.tops.forEach((g) => (g.visible = true));
  for (const k of CAST) { CH[k].root.visible = false; CH[k].root.scale.setScalar(1); }
  HELD().forEach((p) => (p.visible = false)); B.applePeel.visible = true;
  // ---- reset everything a shot may change ----
  const REVEAL = f >= 3181 && !(f >= 3351 && f < 3422);
  B.mound.visible = !REVEAL; B.after.visible = REVEAL; B.farG.visible = REVEAL; B.car.visible = true; B.giant.visible = true; B.dog.visible = true;
  for (const c of B.bank) { c.m.position.copy(c.base); c.m.visible = !REVEAL; c.m.scale.setScalar(1); }
  B.hg.visible = false; B.bigBox.visible = false; B.bigBox.scale.setScalar(1); B.bigBox.rotation.set(0, 0, 0); B.gap.visible = true; B.hole.visible = false; { const wide = f >= 3233 && f < 3351, fa = wide ? 14000 : 3000, ne = wide ? 5 : f >= 3181 && f < 3208 ? 2 : f >= 2476 && f < 2524 ? 1.5 : 0.2;   /* 2476-2523: the town 500 below, its 3-5 cm layers need a near of 1.5 */ if (B.camObj && (B.camObj.far !== fa || B.camObj.near !== ne)) { B.camObj.far = fa; B.camObj.near = ne; B.camObj.updateProjectionMatrix(); } }   // the two far wides see 14 km: a far plane + a near plane of 5 (no ground flicker)
  for (const b of B.birds) b.visible = false; B.river.visible = false; for (const c of B.crumbs) { c.visible = false; c.scale.setScalar(1); } for (const m of B.peels) m.visible = false; B.peeler.scale.setScalar(1); B.salt.scale.setScalar(1); B.ring.rotation.set(0, 0, 0); B.ring.scale.setScalar(1); for (const m of B.heap) m.visible = false; B.board.visible = false; B.coin.visible = false; B.ring.visible = false;
  B.steve.visible = false; B.steve.scale.setScalar(1); B.steve.rotation.set(0, 0, 0); B.steveBody.scale.set(1.7, 0.32, 1.7); B.steveEyes.visible = true; B.steveEyes.scale.set(1, 1, 1); B.steveShut.visible = false; B.steveBrows.visible = false;
  B.stevePup.forEach((q, i) => q.position.set(i ? 0.1 : -0.1, -0.01, 0.06)); B.drop.visible = false; B.bagDot.visible = f >= 2700;
  B.party.visible = false; B.earFry.visible = true; B.frost.visible = true; for (const m of B.mist) m.visible = false;
  B.pile.visible = true; B.onePot.visible = false; B.beam.visible = false; B.beam.scale.set(1, 1, 1); B.beam.material.opacity = 0.22; B.strip.visible = false; B.bare.visible = false; B.menuFace.material[4].map = f >= 3022 && f < 3097 ? B.menuB : B.menuA;
  B.cake.visible = f >= 811 && f < 860; B.crags.forEach((m) => { m.visible = !(f >= 3124 && f < 3181); }); B.gHead.rotation.set(0, -HP, 0); B.gMouth.scale.set(1, 1, 1); B.dogHead.position.set(185, 392, CAR.side - 70); B.dogHead.rotation.set(0, 0, 0); B.tongue.rotation.x = 0.6;
  B.freezer.position.set(36, 0, 30); B.freezer.rotation.set(0, -0.4, 0); B.car.position.set(0, 0, 0); B.mound.position.set(0, 0, 0); B.giant.position.set(-120, 0, CAR.side - 120); B.dog.position.set(0, 0, 0);
  const k01 = (a, b) => cl((f - a) / (b - a));
  const P = (x, y, z) => [PX + x, y, PZ + z];
  const grade = (e = 1.12, o = {}) => { S.grade = { expo: e, sat: o.sat ?? 1.2, vig: o.vig ?? 0.12, tint: o.tint || [1, 1, 1] }; };
  let SEPIA = false;
  const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [PX + pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.1, drift: o.drift ?? 0, blur: o.blur, fovTo: o.fovTo, rise: o.rise }); H.mood(o.mood || "day"); if (!o.mood) grade(o.expo, SEPIA ? { sat: 0.32, vig: 0.3, tint: [1.14, 0.98, 0.76] } : {}); if (o.fog) S.fog = o.fog; };
  const path = (a, b, p0, p1, l0, l1, fov0, fov1 = fov0, o = {}) => { const k = (o.ease ?? sm)(k01(a, b)); cam(f, f + 1, L3(p0, p1, k), L3(l0, l1, k), lerp(fov0, fov1, k), { ...o, push: 0, drift: 0 }); };
  const set = (cx, cz, r, sun = [30, 80, 40]) => { S.look = "day"; S.sunFrom = sun; S.motion = false; S.center = [PX + cx, 0, PZ + cz]; S.shadowR = r; S.fog = [600, 2900]; };
  const put = (key, x, y, z, ry, pose, face, o = {}) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, o.noBlink ? 0 : H.blink(key.length * 7 + 5), o.mouth || null); c.root.visible = true; if (o.feet !== false) H.feet(c, y); return c; };
  const idle = (extra = {}) => addPose(POSES.idle(f), extra);
  const walk = (ph, amt = 1, extra = {}) => addPose(POSES.walk(ph, amt), extra);
  const run = (ph, extra = {}) => addPose(POSES.walk(ph, 1.45), { shLX: 0, shRX: 0, ...extra, waistX: 0.18 });
  // the left fist: H.hold's bone offset misses it on this rig, so grip the centre of the left hand's box (same rule: the grip ends in the fist)
  const hold = (prop, key, side = "R") => { if (side === "L") { const c = CH[key]; c.root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(c.L.wr), m = bb.getCenter(new V3());
      prop.position.set(m.x, m.y - 0.3, m.z); prop.rotation.set(0, 0, 0); prop.userData.holder = key; H.actor(prop); } else H.hold(prop, CH[key], key, side); prop.rotation.y = CH[key].root.rotation.y; prop.visible = true; return prop; };
  const ct = (i, key, side = "R") => hold(B.cartons[i], key, side);
  const CARRY = { shRX: -0.75, elR: -1.05 }, UPCARRY = { shRX: -0.85, elR: -1.0 }, FWD = { shRX: -0.9, elR: -0.9 };
  const SHRUG = { shLZ: -0.55, shRZ: 0.55, shLX: -0.35, shRX: -0.35, elL: -1.5, elR: -1.5, neckX: -0.32 }, LOOKUP = { neckX: -0.55 };
  const PALM = { shRX: -1.05, shRZ: -0.28, elR: -1.25, neckX: 0.32 }, PALM2 = { shRX: -0.8, shRZ: -0.22, elR: -0.5, neckX: 0.4 };
  const ARMS = { shLX: -0.55, shRX: -0.55, shLZ: 0.62, shRZ: -0.62, elL: -1.95, elR: -1.95 }, UPR = { shRX: -2.7, shRZ: -0.2, elR: -0.2 }, UP2 = { shLX: -2.6, shRX: -2.6, shLZ: 0.2, shRZ: -0.2, elL: -0.2, elR: -0.2 };
  const PEEL = (sp = 0.6) => ({ shLX: -1.0, shLZ: 0.1, elL: -1.4, shRX: -1.05, shRZ: -0.06, elR: -1.45 + 0.3 * Math.sin(f * sp), wrR: 0.3 * Math.sin(f * sp + 1), neckX: 0.22 });   /* hands + potato up in front of the chest: in frame with the face */
  const CHOP = (sp = 0.7) => ({ shRX: -1.0 - 0.6 * Math.max(0, Math.sin(f * sp)), elR: -0.7 - 0.7 * Math.max(0, Math.sin(f * sp)), shLX: -0.8, shLZ: -0.15, elL: -1.0, neckX: 0.25 });
  const steveAt = (x, y, z, ry = 0) => { B.steve.visible = true; B.steve.position.set(x - PX, y, z - PZ); B.steve.rotation.y = ry; H.actor(B.steve); };
  const steveOn = (key, dy = 0.5) => { const c = CH[key]; c.root.updateMatrixWorld(true); const w = c.R.wr.localToWorld(new V3(0, -0.45, 0.05)); steveAt(w.x, w.y + dy, w.z, c.root.rotation.y); return w; };
  const steveLook = (dx, dy) => { for (const p of B.stevePup) { p.position.x = Math.sign(p.position.x || 1) * 0.1 + dx * 0.035; p.position.y = -0.01 + dy * 0.035; } };
  const steveBlink = (k) => { B.steveEyes.scale.y = (f + k) % 70 > 66 ? 0.15 : 1; };
  const front2 = (x, z, ry, d, lat = 0) => [x + Math.sin(ry) * d + Math.cos(ry) * lat, z + Math.cos(ry) * d - Math.sin(ry) * lat];
  const camAt = (a, b, x, z, ry, d, lat, y, ly, fov, o = {}) => { const [cx, cz] = front2(x, z, ry, d, lat); cam(a, b, [cx, y, cz], [x, ly, z], fov, o); };
  // a close face: the camera d in front of `key` (who faces ry), at its eye height + up, looking at the face
  /* frame (owner, 21 Dec 2026: "cant see the dad peeling / mom cutting"): the camera that shows the ACTION: the face + the hands + the prop together, inside
     the clear band between the top UI and the captions (top 0.12 .. 0.12 + band of the height); ry = the side the camera stands on (a character's own ry = his front) */
  const frame = (a, b, objs, o = {}) => { const bx = new THREE.Box3(); for (const ob of objs) { if (!ob) continue; if (ob.isVector3) { bx.expandByPoint(ob); continue; } ob.updateMatrixWorld(true); bx.expandByObject(ob); }
    const c = bx.getCenter(new V3()), sz = bx.getSize(new V3()), fov = o.fov || 46, vt = 2 * Math.tan(fov * Math.PI / 360), hz = vt * 9 / 16;
    const ry = o.ry ?? 0, el = o.el ?? 0.22, band = o.band || 0.42, top = o.top ?? 0.13;
    const across = Math.abs(sz.x * Math.cos(ry)) + Math.abs(sz.z * Math.sin(ry)), along = Math.abs(sz.x * Math.sin(ry)) + Math.abs(sz.z * Math.cos(ry));
    const d = Math.max((sz.y * Math.cos(el) + along * Math.sin(el)) / (band * vt), across / (0.78 * hz), o.min || 3) + along / 2;
    const pos = c.clone().add(new V3(Math.sin(ry) * Math.cos(el), Math.sin(el), Math.cos(ry) * Math.cos(el)).multiplyScalar(d));
    const look = c.clone(); look.y -= (0.5 - (top + band / 2)) * vt * (d - along / 2) / Math.cos(el);
    if (o.lat) { const sx = Math.cos(ry) * o.lat, sz2 = -Math.sin(ry) * o.lat; pos.x += sx; pos.z += sz2; look.x += sx; look.z += sz2; }
    cam(a, b, [pos.x - PX, pos.y, pos.z - PZ], [look.x - PX, look.y, look.z - PZ], fov, o); };
  const hd = (k) => CH[k].headG;
  /* peel flying off the potato in arcs */
  const peelFly = (prop) => { const p = prop.children[1].getWorldPosition(new V3()).sub(B.room.position); B.peels.forEach((m, i) => { const t = (f * 0.05 + i * 0.0714) % 1, a = i * 2.4; m.visible = true;
    m.position.set(p.x + Math.cos(a) * (0.3 + 2.0 * t), p.y + 1.3 * t - 3.6 * t * t, p.z + 0.25 + Math.abs(Math.sin(a)) * 0.9 * t); m.rotation.set(f * 0.2 + i, i, f * 0.13 + i); }); };
  const face = (a, b, key, d, lat = 0, up = 0.2, fov = 44, o = {}) => { const c = CH[key]; c.root.updateMatrixWorld(true); const h = c.headG.getWorldPosition(new V3()); const ry = c.root.rotation.y; const [cx, cz] = front2(h.x - PX, h.z - PZ, ry, d, lat); cam(a, b, [cx, h.y + up, cz], [h.x - PX, h.y - 0.1 + (o.ly || 0), h.z - PZ], fov, o); };
  // the giant hand: the middle fingertip lands on `tip` (room coords); rot = [rx, ry, rz]; c = finger curl
  const handAt = (tip, rot, c = 0.2, spread = 0.1) => { const hg = B.hg; hg.visible = true; hg.rotation.order = "YXZ"; hg.rotation.set(rot[0], rot[1], rot[2]); hg.position.set(0, 0, 0); B.curl(c, spread); hg.updateMatrixWorld(true);
    const tp = B.mid.tip.getWorldPosition(new V3()); hg.position.set(tip[0] - (tp.x - PX), tip[1] - tp.y, tip[2] - (tp.z - PZ)); hg.updateMatrixWorld(true); };
  // the pickup: the big box on the deck, the hand's fingertips in its fries; lift raises both
  const BOXZ = -362;
  const pickup = (lift, c = 0.42) => { const b = B.bigBox; b.visible = true; b.position.set(0, DK.y + lift, BOXZ); H.actor(b); handAt([16, DK.y + 38 + lift, BOXZ + 17], [0, 0, -0.9], c * 0.6, 0.16); };
  const bankMove = (k) => { for (const c of B.bank) { const s = Math.sign(c.base.x || 1); c.m.position.set(c.base.x + s * 900 * k, c.base.y + 160 * k, c.base.z); c.m.scale.setScalar(1 - 0.4 * k); } };
  const birds = (k, x0 = 0, y0 = 300, z0 = -380) => { B.birds.forEach((b, i) => { if (k <= 0) return; b.visible = true; const a = i * 2.4, r = 40 + k * (160 + (i % 5) * 40); b.position.set(x0 + Math.cos(a) * r, y0 + k * (60 + (i % 4) * 25) + (i % 3) * 20, z0 + Math.sin(a) * r * 0.4 + k * 120);
    b.rotation.y = -a + HP; const fl = Math.sin(f * 0.9 + i) * 0.7; b.userData.wL.rotation.z = fl; b.userData.wR.rotation.z = -fl; b.scale.setScalar(1.4); }); };
  const crumbsAt = (n, x, y, z, spread = 2, sc = 0.25, col = null) => { for (let i = 0; i < n; i++) { const c = B.crumbs[i]; c.visible = true; c.scale.setScalar(sc); c.position.set(x + Math.cos(i * 2.4) * spread * ((i % 5) + 1) / 5, y, z + Math.sin(i * 2.4) * spread * ((i % 5) + 1) / 5); c.rotation.set(0, i * 1.3, 0); } };
  const benchSeat = () => { const b = B.bench; return [b.position.x + Math.sin(0.5) * 0.1, B.benchTop - 2.0 + 0.3, b.position.z + Math.cos(0.5) * 0.1]; };
  const granSit = (extra, face) => { const [x, y0, z] = benchSeat(), y = y0 + 0.25; put("gran", x, y, z, 0.5, addPose(POSES.sit(), { shLX: -0.4, shRX: -0.4, elL: -0.6, elR: -0.6, ...extra }), face, { feet: false }); };
  const HD = [0, DK.y, -348];                       // Hex's spot on the deck (the front edge, the clouds behind him)

  // ======================= 0-205: THE GIANT, DAD, THE CLOUDS =======================
  // 1 (0-70) FRAME 0: Hex close + centred, eyes wide; behind him the mountain, the speaker + menu at its foot, and at the top a giant hand lifting a house-sized FRIES box
  const frame0 = (a, b, lift, o = {}) => { set(0, 300, 60); put("hex", 0, 0, 300, 0, idle({ neckX: -0.12 }), o.face || "shock"); pickup(lift);
    cam(a, b, [0, 0.6, 313], [0, 4.3, 301.27], 38, { push: 0.05, blur: 0.1, expo: o.expo }); };
  if (f < 71) { frame0(0, 70, 26 * sm(k01(4, 70))); return S; }
  // 2 (71-116) "He ordered in 1726,": the mayor on the stage holds up the old order: ALL THE FRIES, 1726
  if (f < 117) { set(0, -36, 30); put("mayor", 0, 1.6, -36, 0, idle({ shRX: -1.45, shRZ: 0.6, elR: -0.5, neckY: 0.12 }), "smug"); hold(B.scroll, "mayor");
    frame(71, 116, [hd("mayor"), B.scroll], { ry: 0.1, push: 0.08 }); return S; }
  // 3 (117-160) "and my dad's still peeling.": Dad, tired, peeling, a heap of peel round his feet
  if (f < 161) { set(14, 6, 30); put("dad", 14, 0, 6, -0.25, idle(PEEL(0.9)), "sad"); hold(B.potato, "dad", "L"); hold(B.peeler, "dad", "R");
    B.heap.forEach((m, i) => { const r = 0.9 + (i % 7) * 0.32, a = i * 2.4; m.visible = true; m.scale.setScalar(1.5); m.position.set(14 + Math.cos(a) * r, 0.1 + (i % 3) * 0.12, 6 + Math.sin(a) * r); m.rotation.set(HP + (i % 4) * 0.4, i, 0); });
    peelFly(B.potato); frame(117, 160, [hd("dad"), B.potato, B.peeler], { ry: -0.25, push: 0.1 }); return S; }
  // 4 (161-205) "Nobody's ever seen his face.": Hex looks up; the hand carries the box up into the clouds
  if (f < 206) { set(0, 300, 60); put("hex", 0, 0, 300, 0, idle({ neckX: -0.45 }), "suspicious"); pickup(26 + 190 * sm(k01(161, 205)), 0.5);
    cam(161, 205, [0.8, 0.5, 311.5], [0, 4.5, 301], 48, { push: 0.04, blur: 0.15 }); return S; }

  // ======================= 206-343: THE 1996 GUY =======================
  const GZ = (k) => stepZ(Math.floor(k / 2)), GY = (k) => stepTop(GZ(k));   // k in half-steps (0..300)
  // 5 (206-226) "See that guy?": an old man with a knee-long beard climbs toward us with one box of fries
  if (f < 227) { set(0, GZ(140), 30); const kk = 138; put("beard", 0.4, GY(kk), GZ(kk), 0.25, idle(UPCARRY), "laugh"); ct(0, "beard");
    frame(206, 226, [hd("beard"), B.cartons[0]], { ry: 0.25, el: 0.05, push: 0.08 }); return S; }
  // 6 (227-269) "He's been carrying one box up the mountain": from the side: him, and the stairs climbing on past him into the clouds
  if (f < 270) { set(0, GZ(140), 60); const kk = 140; put("beard", 0.4, GY(kk), GZ(kk), 0.3, idle(UPCARRY), "smile"); ct(0, "beard");
    /* he stops, turns to us with his one box; the stairs climb on behind him into the clouds (from his back + side the long hair hid his face) */
    frame(227, 269, [CH.beard.root, hd("beard")], { ry: 0.65, el: 0.04, band: 0.4, top: 0.2, fov: 50, push: 0.04 }); return S; }
  // 7 (270-314) "since 1996.": the STARTED 1996 sign by the stairs (cobwebs); he shuffles past it
  if (f < 315) { set(0, GZ(146), 30); const kk = 146; put("beard", -3.0, GY(kk), GZ(kk), 0.3, idle(UPCARRY), "smile"); ct(0, "beard");
    frame(270, 314, [hd("beard"), B.sign96], { ry: 0.3, el: 0.05, push: 0.06 }); return S; }
  // 8 (315-343) "He's halfway.": the HALFWAY sign, he gives a happy, wobbly thumbs-up
  if (f < 344) { set(0, GZ(150), 30); const kk = 149; put("beard", 3.0, GY(kk), GZ(kk), -0.3, idle({ shRX: -1.3, shRZ: -0.4, elR: -1.4 }), "laugh");
    frame(315, 343, [hd("beard"), B.half, CH.beard.R.wr], { ry: -0.3, el: 0.05, push: 0.06 }); return S; }

  // ======================= 344-547: HEX + 1726 =======================
  // 9 (344-372) "My name is Hex.": Hex, medium, talking; the mountain behind
  if (f < 373) { set(2, 14, 40); put("hex", 2, 0, 14, 0.05, idle({ shRZ: 0.1 }), "grin", { mouth: talk(f) });
    cam(344, 372, [2.4, 5.4, 22.5], [2, 4.6, 14], 46, { push: 0.1 }); return S; }
  // 10-12 (373-501) 1726, sepia: the first townspeople look up at the mountain; a crackly voice; "All the fries."
  if (f < 502) { SEPIA = true; set(0, -10, 40);
    const old = [["e7", -3.6, -6, 0.2], ["e4", 0, -8, 0], ["e2", 3.6, -6, -0.2]];
    if (f < 410) { old.forEach(([k, x, z, ry]) => put(k, x, 0, z, Math.PI + ry, idle(LOOKUP), "suspicious"));
      cam(373, 409, [0, 4.6, 16], [0, 36, -200], 54, { push: 0.01 }); return S; }
    if (f < 467) { old.forEach(([k, x, z, ry], i) => put(k, x, 0, z, ry * 1.5, idle({ ...LOOKUP, shRX: -1.6, shRZ: i === 1 ? -1.2 : 1.2 * 0, elR: -2.2, neckY: (i - 1) * -0.2 }), i === 1 ? "worried" : "suspicious"));
      cam(410, 466, [0, 5.0, 2.6], [0, 4.4, -7], 44, { push: 0.1 }); return S; }
    old.forEach(([k, x, z, ry]) => put(k, x, 0, z, ry * 1.5, idle(POSES.shock()), "horror"));
    cam(467, 501, [0, 4.9, 1.4], [0, 4.7, -7], 44, { push: 0.16, shake: 0.08 }); return S; }
  // 13 (502-547) "So our whole town makes fries.": a high wide: lines of workers carrying boxes to the stairs, people on the stairs, the mountain
  if (f < 548) { set(0, -40, 120); const kk = k01(502, 547);
    ["e1", "e3", "e5", "e8"].forEach((k, i) => { const z = -30 - i * 11 - kk * 8; put(k, i % 2 ? 19 : 30, 0, z, Math.PI, walk(f * 0.3 + i, 0.8, CARRY), "smile"); ct(i, k); });
    ["e4", "e6", "dad", "mom"].forEach((k, i) => { const s = 20 + i * 22 + Math.floor(kk * 6); put(k, (i % 2 ? 1.6 : -1.6), GY(s), GZ(s), Math.PI, walk(f * 0.3 + i, 0.6, UPCARRY), "smile"); });
    cam(502, 547, [46, 34, 34], [0, 24, -120], 52, { push: 0.05, drift: 3 }); return S; }

  // ======================= 548-1000: THE HALL, DAD, MOM, THE LAKE, LOPEZ =======================
  // 14 (548-630) "In the middle of town, there's a hall as big as a stadium,": low and looking up at POTATO HALL, tiny workers at its door
  if (f < 631) { set(150, 10, 80); ["e3", "e5", "e8"].forEach((k, i) => { const x = lerp(126, 146, (k01(548, 630) + i * 0.3) % 1); put(k, x, 0, 4 + i * 6, HP, walk(f * 0.3 + i, 0.8), "smile"); });
    cam(548, 630, [40, 72, 190], [196, 30, 10], 54, { push: 0.06, drift: 3 }); return S; }
  const HI = (x, z) => [OX + x, OZ + z];
  // 15 (631-670) "full of potatoes.": inside: a hill of potatoes to the rafters, peelers tiny at their tables
  if (f < 671) { set(OX, OZ, 120); [["e1", -3.0, 47.6, 0.25], ["e3", 3.0, 47.6, 0.1], ["e5", 57.5, 47.6, -0.1], ["e7", 62.5, 47.6, -0.2]].forEach(([k, x, z, ry], i) => put(k, OX + x, 0, OZ + z, ry, idle(PEEL(1.2 + i * 0.2)), i % 2 ? "angry" : "worried"));
    cam(631, 670, [OX + 22, 4.4, OZ + 70], [OX + 6, 15, OZ - 20], 60, { push: 0.06 }); return S; }
  const dadHall = (a, b, sp, o = {}) => { set(OX, OZ + 30, 40); put("dad", OX + 0.5, 0, OZ + 25.4, 0, idle(PEEL(sp)), "angry"); hold(B.potato, "dad", "L"); hold(B.peeler, "dad", "R"); peelFly(B.potato);
    frame(a, b, [hd("dad"), B.potato, B.peeler], { ry: 0.15, el: 0.2, band: 0.46, push: 0.1, ...o }); };
  const momHall = (a, b, sp, o = {}) => { set(OX + 60, OZ + 30, 40); put("mom", OX + 60.5, 0, OZ + 25.4, 0, idle(CHOP(sp)), "angry"); hold(B.knife, "mom", "R");
    B.board.visible = true; B.board.position.set(OX + 60.3, 2.98, OZ + 27.6);
    for (let i = 0; i < 24; i++) { const c = B.crumbs[i]; c.visible = true; c.scale.set(0.13, 0.13, 1.0); if (i < 16) c.position.set(OX + 59.2 + (i % 8) * 0.3, 3.13 + Math.floor(i / 8) * 0.14, OZ + 27.8 + ((i * 7) % 3) * 0.12);
      else { const t = (f * 0.06 + i * 0.125) % 1; c.position.set(OX + 60.6 + Math.cos(i * 2.4) * 1.6 * t, 3.2 + 2.2 * t - 2.6 * t * t, OZ + 27.6 + Math.sin(i) * 0.8 * t); } c.rotation.set(f * (i >= 16 ? 0.3 : 0), (i % 3) * 0.3, 0); }
    frame(a, b, [hd("mom"), B.knife, B.board], { ry: -0.15, el: 0.3, band: 0.46, push: 0.1, ...o }); };
  // 16 (671-694) "Dad peels.": Dad at his table, a blur of peel
  if (f < 695) { dadHall(671, 694, 1.6); return S; }
  // 17 (695-718) "He can't stop.": at the dinner table at home, still peeling, eyes twitching
  if (f < 719) { set(OX + 300, OZ, 30); put("dad", OX + 302, 0, OZ + 3.6, Math.PI, idle(PEEL(2.2)), (f >> 2) % 2 ? "shock" : "angry"); hold(B.potato, "dad", "L"); hold(B.peeler, "dad", "R");
    peelFly(B.potato); frame(695, 718, [hd("dad"), B.potato, B.peeler], { ry: Math.PI + 1.1, el: 0.2, push: 0.08, shake: 0.03 }); return S; }
  // 18-20 (719-786) "He peels apples, oranges, the wallpaper.": three fast cuts in the kitchen
  if (f < 747) { set(OX + 300, OZ, 30); put("dad", OX + 296, 0, OZ + 4, 0.3, idle(PEEL(1.2)), "laugh"); hold(B.apple, "dad", "L"); hold(B.peeler, "dad", "R");
    frame(719, 746, [hd("dad"), B.apple, B.peeler], { ry: 0.3, el: 0.2, push: 0.1 }); return S; }
  if (f < 760) { set(OX + 300, OZ, 30); put("dad", OX + 296, 0, OZ + 4, 0.3, idle(PEEL(1.4)), "laugh"); hold(B.orange, "dad", "L"); hold(B.peeler, "dad", "R");
    frame(747, 759, [hd("dad"), B.orange, B.peeler], { ry: 0.1, el: 0.2, push: 0.08 }); return S; }
  if (f < 787) { set(OX + 300, OZ, 30); const k = sm(k01(760, 786)); put("dad", OX + 291, 0, OZ - 12.4, 0.3, idle({ shLX: -2.5 + 0.8 * k, shLZ: -0.5, elL: -0.2, shRX: -0.3, elR: -0.5 }), "laugh");
    const g0 = B.strip.parent.getWorldPosition(new V3()), bot = new THREE.Box3().setFromObject(CH.dad.L.wr).getCenter(new V3()).sub(g0), top = new V3(bot.x - 0.3, 9.4, -14.42), dv = new V3().subVectors(top, bot), L = dv.length();
    B.bare.visible = true; B.bare.scale.set(1, 9.4 - 4.0, 1); B.bare.position.set(top.x, (9.4 + 4.0) / 2, -14.46); B.strip.visible = true; B.strip.scale.set(1, L, 1); B.strip.position.copy(bot).addScaledVector(dv, 0.5); B.strip.quaternion.setFromUnitVectors(new V3(0, 1, 0), dv.normalize());
    frame(760, 786, [hd("dad"), CH.dad.L.wr, top.clone().add(g0)], { ry: 0.3, el: 0.1, push: 0.08 }); return S; }
  // 21 (787-810) "Mom cuts.": Mom at a hall table, the knife a blur, sticks flying
  if (f < 811) { momHall(787, 810, 1.1); return S; }
  // 22 (811-859) "She cut my birthday cake into fries.": the cake, in sticks, one candle; Hex in a party hat, deadpan; Mom proud
  if (f < 860) { set(OX + 300, OZ, 30); B.party.visible = true; B.cake.position.x = 4.6; put("hex", OX + 302, 0, OZ - 6.4, 0, idle(), "sad"); put("mom", OX + 313.5, 0, OZ - 5.0, -0.5, idle({ shRX: -0.4, elR: -0.9 }), "laugh"); hold(B.knife, "mom", "R");
    frame(811, 859, [hd("hex"), B.cake], { ry: 0.1, el: 0.38, band: 0.5, push: 0.08 }); return S; }
  const LK = [-215, 10];
  // 23 (860-883) "We fry them in the lake.": the golden lake, workers on the dock tipping whole boxes in
  const bubbles = (amp = 1) => { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(); for (let i = 0; i < 90; i++) { const a = i * 2.39996, r = 4 + (i * 13) % 58, t = ((f * 0.04 * amp + i * 0.37) % 1); const s = (0.4 + (i % 4) * 0.35) * Math.sin(Math.PI * t) * amp;
      M.compose(new V3(Math.cos(a) * r, 0.1, Math.sin(a) * r * 0.78), Q, new V3(s, s, s)); B.bub.setMatrixAt(i, M); } B.bub.instanceMatrix.needsUpdate = true; };
  bubbles(f >= 2075 && f < 2105 ? 2.2 : 1);
  if (f < 884) { set(LK[0] + 45, LK[1], 60); const dp = B.dockP;
    ["e2", "e7"].forEach((k, i) => { const x = dp[0] - 4 - i * 5, z = dp[2] + (i ? -1.7 : 1.4); put(k, x, dp[1], z, -HP - 0.2, idle({ shRX: -1.5, shLX: -1.5, elR: -0.3, elL: -0.3, waistX: 0.25 }), "laugh", { feet: false }); H.feet(CH[k], dp[1]); ct(i, k); });
    /* from over the oil, facing the workers (self-review, 21 Dec 2026: their backs + no lake read as nothing): their faces, the boxes, the bubbling gold below */
    frame(860, 883, [hd("e2"), hd("e7"), new V3(dp[0] - 14 + PX, 0.1, dp[2] + PZ)], { ry: -HP + 0.15, el: 0.3, band: 0.5, push: 0.06 }); return S; }
  // 24 (884-916) "The lake is oil.": low over the bubbling gold, a worker on the dock sweating
  if (f < 917) { set(LK[0] + 45, LK[1], 40); const dp = B.dockP; put("e5", dp[0] - 6, dp[1], dp[2] - 0.6, -HP - 0.5, idle({ shRX: -0.4, elR: -0.6 }), "worried", { feet: false }); H.feet(CH.e5, dp[1]);
    frame(884, 916, [hd("e5"), new V3(dp[0] - 12 + PX, 0.1, dp[2] - 1 + PZ)], { ry: -HP - 0.2, el: 0.2, band: 0.5, push: 0.08 }); return S; }
  // 25 (917-949) "Nobody swims.": the NO SWIMMING sign; a kid in a rubber ring turns away, sad
  if (f < 950) { set(LK[0] + 48, LK[1] + 40, 30); put("e6", LK[0] + 57, 0.05, LK[1] + 50, 0.3 + 1.2 * sm(k01(932, 946)), idle({ shLZ: -0.4, shRZ: 0.4, elL: -1.0, elR: -1.0 }), "teary");
    if (!B.ringE6) { B.ringE6 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.32, 10, 24), new THREE.MeshStandardMaterial({ color: "#ff6f9c", roughness: 0.4 })); B.ringE6.rotation.x = HP; B.ringE6.position.set(0, 0.3, 0); B.ringE6.userData.nd = "skip"; CH.e6.waist.add(B.ringE6); } B.ringE6.visible = true;
    frame(917, 949, [B.nswim, hd("e6")], { ry: 0.45, el: 0.08, band: 0.46, push: 0.08 }); return S; }
  if (B.ringE6) B.ringE6.visible = false;
  // 26 (950-999) "Mr. Lopez sent up frozen fries.": Lopez at the foot of the stairs, proudly holding up an ice-blue box of frozen fries
  if (f < 1000) { set(4, -60, 30); B.frost.visible = false; put("lopez", 4, 0, -50, 0.2, idle({ shRX: -1.55, shRZ: 0.25, elR: -0.7 }), "smug"); hold(B.icy, "lopez");
    frame(950, 999, [hd("lopez"), B.icy], { ry: 0.2, push: 0.08 }); return S; }
  // 27 (1000-1019) "He's in jail.": Lopez inside the chest freezer, frosted, shivering
  const FZ = B.freezer, fzy = 0.47;
  const mist = (x, y, z) => B.mist.forEach((m, i) => { const t = ((f * 0.02 + i * 0.125) % 1); m.visible = true; m.position.set(x + Math.cos(i * 2.4) * (1 + 2 * t), y + 3 * t, z + Math.sin(i * 2.4) * (1 + 2 * t)); m.scale.setScalar(0.6 + t); });
  if (f < 1020) { set(36, 30, 30); put("lopez", 36, fzy, 30, -0.4, idle({ shLZ: 0.1, shRZ: -0.1, shLX: -0.5, shRX: -0.5, elL: -1.9, elR: -1.9, bob: 0.03 * Math.sin(f * 2.1) }), "sad", { feet: false }); H.feet(CH.lopez, fzy);
    frame(1000, 1019, [hd("lopez"), new V3(PX + 36, 1.6, PZ + 32.6)], { ry: -0.4, el: 0.22, band: 0.46, push: 0.06, shake: 0.02 }); return S; }
  // 28 (1020-1054) "Our jail is a freezer.": wider: the freezer, its JAIL sign, Lopez's frosty head over the rim
  if (f < 1055) { set(36, 30, 30); put("lopez", 36, fzy, 30, -0.4, idle({ shLX: -0.5, shRX: -0.5, elL: -1.9, elR: -1.9, bob: 0.03 * Math.sin(f * 2.1) }), "teary", { feet: false }); H.feet(CH.lopez, fzy); mist(36, 4, 30);
    camAt(1020, 1054, 36, 30, -0.4, 17, 1.2, 5.0, 3.2, 44, { push: 0.1 }); return S; }
  // 29 (1055-1098) "A curly fry buys a house.": in front of a house with a SOLD sign, a curly fry changes hands
  const H5 = B.houses[5], H6 = B.houses[6];
  if (f < 1099) { set(H5.x, H5.z - 14, 30); const [x, z, ry] = B.front(H5, 15.5);
    put("e1", x - 1.9, 0, z, ry - 0.7, idle({ shRX: -1.1, elR: -0.4 }), "smile"); hold(B.curly[0], "e1"); put("e7", x + 1.9, 0, z, ry + 0.7, idle({ shRX: -0.9, elR: -0.6 }), "laugh");
    camAt(1055, 1098, x, z, ry, 12.5, 0, 5.4, 4.4, 50, { push: 0.03 }); return S; }
  // 30-31 (1099-1158) "My cousin's rich. He has two.": the cousin in a gold suit outside his SOLD house; then two curly fries up
  if (f < 1159) { set(H6.x, H6.z - 13, 30); const [x, z, ry] = B.front(H6, 13);
    if (f < 1126) { put("cousin", x, 0, z, ry, idle(ARMS), "smug"); face(1099, 1125, "cousin", 7.4, 0.6, 0.2, 44, { push: 0.1, ly: -0.8 }); return S; }
    put("cousin", x, 0, z, ry, idle({ shLX: -2.5, shRX: -2.5, shLZ: 0.35, shRZ: -0.35, elL: -0.3, elR: -0.3 }), "laugh"); hold(B.curly[0], "cousin", "R"); hold(B.curly[1], "cousin", "L");
    face(1126, 1158, "cousin", 9.0, 0, 0.4, 46, { push: 0.1, ly: 0.2 }); return S; }
  // 32 (1159-1203) "Every morning, the mountain honks.": the mountain, birds burst out of it, the town jumps
  if (f < 1204) { set(0, -10, 60); const hk = k01(1166, 1180), j = f > 1166 && f < 1180 ? Math.sin(Math.PI * hk) * 0.9 : 0;
    B.mound.position.x = f > 1166 && f < 1186 ? Math.sin(f * 2.7) * 1.2 : 0; birds(k01(1166, 1203), 0, 150, -220); B.birds.forEach((b) => b.scale.setScalar(4));
    cam(1159, 1203, [0.5, 4.5, 6], [0, 120, -300], 58, { push: 0.03, shake: f > 1166 && f < 1186 ? 0.35 : 0 }); return S; }
  // 33 (1204-1253) "The mayor says it means hurry.": on the stage, the megaphone; workers dash behind him
  if (f < 1254) { set(0, -40, 40); put("mayor", 0, 1.6, -36, 0, idle({ shRX: -1.55, shRZ: -0.1, elR: -1.25, neckX: -0.1 }), "angry", { mouth: (f >> 2) % 2 ? "O" : "A" }); hold(B.mega, "mayor");
    ["e2", "e5", "e1"].forEach((k, i) => { const x = lerp(-30, 30, ((k01(1204, 1253) * 1.4 + i * 0.33) % 1)); put(k, x, 0, -42.9, HP, run(f * 0.5 + i, CARRY), "worried"); ct(i, k); });
    cam(1204, 1253, [1.2, 6.8, -26.6], [0, 5.8, -38], 50, { push: 0.1 }); return S; }
  // 34 (1254-1284) "Grandma never works.": Grandma on her bench, feet up, while everybody runs past behind her
  if (f < 1285) { set(-30, 20, 30); granSit({}, "smug"); hold(B.fbag, "gran", "R");
    ["e4", "e7"].forEach((k, i) => { const x = lerp(-43, -14, ((k01(1254, 1284) * 1.3 + i * 0.5) % 1)); put(k, x, 0, -1 - i * 2.5, HP, run(f * 0.5 + i, CARRY), "worried"); ct(i, k); });
    camAt(1254, 1284, -30, 20, 0.5, 12, 0, 7.2, 3.4, 46, { push: 0.1 }); return S; }
  // 35 (1285-1350) "She just eats the crunchy bits at the bottom of the bag.": she tips the bag up; crumbs tumble into her mouth
  if (f < 1351) { set(-30, 20, 30); granSit({ shRX: -1.25, shRZ: 0.95, elR: -0.45, neckX: -0.4 }, "laugh"); hold(B.fbag, "gran", "R");
    const c = CH.gran; c.root.updateMatrixWorld(true); const m = c.headG.localToWorld(new V3(0, -0.35, 0.7));
    for (let i = 0; i < 4; i++) { const cr = B.crumbs[i], t = ((f * 0.06 + i * 0.25) % 1); cr.visible = true; cr.scale.setScalar(0.07); cr.position.set(m.x - PX + 0.5 * (1 - t), m.y + 0.6 * (1 - t), m.z - PZ + 0.15); }
    frame(1285, 1350, [hd("gran"), B.fbag], { ry: 0.5, el: 0.12, band: 0.44, push: 0.08 }); return S; }
  // 36 (1351-1408) "She says the small ones are the best.": she holds up one tiny crumb and winks
  if (f < 1409) { set(-30, 20, 30); granSit({ shRX: -1.6, shRZ: -0.3, elR: -1.3 }, f > 1378 ? "smug" : "smile"); const c = CH.gran; c.root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(c.R.wr);
    const cr = B.crumbs[0]; cr.visible = true; cr.scale.setScalar(0.32); cr.position.set((bb.min.x + bb.max.x) / 2 - PX, bb.max.y + 0.08, (bb.min.z + bb.max.z) / 2 - PZ);
    frame(1351, 1408, [hd("gran"), CH.gran.R.wr], { ry: 0.5, el: 0.1, band: 0.4, push: 0.1 }); return S; }

  // ======================= 1409-1797: HEX + STEVE =======================
  // 37 (1409-1425) "And me?": Hex points at himself
  if (f < 1426) { set(-6, 14, 30); put("hex", -6, 0, 14, 0.15, idle({ shRX: -1.15, shRZ: -0.62, elR: -1.5, neckX: 0.05 }), "worried");
    frame(1409, 1425, [hd("hex"), CH.hex.R.wr], { ry: 0.15, el: 0.05, band: 0.4, push: 0.12 }); return S; }
  // 38 (1426-1490) "I'm too small to peel, cut or carry.": Hex strains against a fries box twice his height; it doesn't move
  if (f < 1491) { set(-8, 10, 30); const bb = B.bigBox; bb.visible = true; bb.scale.setScalar(0.2); bb.position.set(-8, 0.03, 8); bb.rotation.y = 0; H.actor(bb);
    put("hex", -5.0, 0, 13.8, 0.1 + 0.04 * Math.sin(f * 1.7), idle({ ...SHRUG, neckX: 0.05 }), "cry");
    cam(1426, 1490, [-6.0, 4.4, 31], [-6.6, 3.5, 10], 50, { push: 0.1 }); return S; }
  // 39 (1491-1546) "So I sweep up the tiny bits nobody wants,": the broom, a little pile of crumbs on the plaza
  if (f < 1547) { set(-8, 10, 30); const sw = Math.sin(f * 0.35); put("hex", -8, 0, 12, 0.4, idle({ shRX: -0.3 + 0.25 * sw, shRZ: 0.34, elR: -0.3, shLX: -0.6, elL: -1.0, waistX: 0.18, neckX: 0.35 }), "smile"); hold(B.broom, "hex");
    { const ch = B.broom.children; ch[2].position.y = -2.3; ch[3].position.y = -1.95; ch[1].scale.y = 1; ch[1].position.y = -0.9; B.broom.updateMatrixWorld(true); const lo = new THREE.Box3().setFromObject(ch[2]).min.y, up = Math.max(0, 0.03 - lo); ch[2].position.y += up; ch[3].position.y += up; const L = 2.0 - up; ch[1].scale.y = L / 2.0; ch[1].position.y = 0.1 - L / 2; }
    crumbsAt(24, -7.0, 0.1, 14.2, 1.4, 0.12);
    frame(1491, 1546, [hd("hex"), B.broom, new V3(PX - 7.0, 0.1, PZ + 14.2)], { ry: 0.55, el: 0.16, top: 0.1, band: 0.48, push: 0.08 }); return S; }
  // 40 (1547-1584) "and I keep them in a bag.": he holds up his bag, HEX'S BITS, proud
  if (f < 1585) { set(-8, 10, 30); put("hex", -8, 0, 12, 0.3, idle({ shRX: -2.1, shRZ: 0.5, elR: -0.9 }), "grin"); hold(B.bag, "hex");
    frame(1547, 1584, [hd("hex"), B.bag], { ry: 0.3, el: 0.08, band: 0.42, push: 0.1 }); return S; }
  // 41 (1585-1615) "And I've got Steve.": Steve on Hex's palm
  if (f < 1616) { set(-6, 18, 20); put("hex", -6, 0, 18, 0.2, idle(PALM2), "smile"); const w = steveOn("hex"); steveLook(0, 1); steveBlink(3);
    { const hh = CH.hex.headG.getWorldPosition(new V3()), mx = (hh.x + w.x) / 2 - PX, my = (hh.y + w.y) / 2 + 0.2, mz = (hh.z + w.z) / 2 - PZ; cam(1585, 1615, [mx + Math.sin(0.2) * 8, my + 0.4, mz + Math.cos(0.2) * 8], [mx, my, mz], 44, { push: 0.06 }); } return S; }
  // 42 (1616-1665) "He's a tomato the size of a pea.": a macro: Steve blinks; a real pea beside him
  if (f < 1666) { set(-6, 18, 20); put("hex", -6, 0, 18, 0.2, idle(PALM2), "smile"); const w = steveOn("hex"); steveLook(0.5, 0.4); steveBlink(11);
    if (!B.pea) { B.pea = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), new THREE.MeshStandardMaterial({ color: "#5ad04a", roughness: 0.4 })); B.pea.userData.name = "pea"; B.room.add(B.pea); } B.pea.visible = true; B.pea.position.set(w.x - PX + 0.62, w.y + 0.5 + 0.14, w.z - PZ + 0.1); H.actor(B.pea);
    cam(1616, 1665, [w.x - PX + 0.6, w.y + 2.8, w.z - PZ + 1.7], [w.x - PX + 0.3, w.y + 0.55, w.z - PZ], 36, { push: 0.15, drift: 0.3, blur: 3 }); return S; }
  if (B.pea) B.pea.visible = false;
  // 43 (1666-1687) "He's flat.": from the side, eye level: flat as a coin
  if (f < 1688) { set(-6, 18, 20); put("hex", -6, 0, 18, 0.2, idle(PALM2), "smile"); const w = steveOn("hex"); steveLook(1, 0);
    cam(1666, 1687, [w.x - PX + 8, w.y + 1.2, w.z - PZ - 0.7], [w.x - PX, w.y + 1.0, w.z - PZ - 0.7], 40, { push: 0.04, blur: 2 }); return S; }
  // 44 (1688-1713) "Long story.": Hex, deadpan
  if (f < 1714) { set(-6, 18, 20); put("hex", -6, 0, 18, 0.2, idle(PALM2), "suspicious"); steveOn("hex");
    face(1688, 1713, "hex", 7.0, 0, 0.1, 44, { push: 0.1, ly: -0.3 }); return S; }
  // 45-46 (1714-1797) "Every night I tell him, "Nobody's making you ketchup, Steve."": Hex's room, night; Steve tucked into a bottle-cap bed
  const RM = [OX + 600, OZ];
  if (f < 1798) { set(RM[0] - 5, RM[1] - 7, 20); const cb = B.capBed.getWorldPosition(new V3());
    put("hex", RM[0] - 0.9, 0, RM[1] - 8.0, -HP + 0.3, idle({ waistX: 0.3, neckX: 0.25, shRX: -0.3, elR: -0.3 }), f < 1747 ? "smile" : "teary", { mouth: f >= 1747 ? talk(f) : null });
    steveAt(cb.x, cb.y + 0.19, cb.z - 0.08, -0.35); B.steveShut.visible = f > 1770; B.steveEyes.visible = f <= 1770;
    const hh = CH.hex.headG.getWorldPosition(new V3()), mx = (hh.x + cb.x) / 2 - PX, my = (hh.y + cb.y) / 2, mz = (hh.z + cb.z) / 2 - PZ;
    /* Hex at the dresser's end, leaning over the cap bed, the camera in front of both faces (self-review, 21 Dec 2026: Steve read as a red dot, Hex as a back) */
    if (f < 1747) frame(1714, 1746, [hd("hex"), B.capBed], { ry: -0.25, el: 0.1, band: 0.56, fov: 48, push: 0.05, mood: "amber" });
    else frame(1747, 1797, [hd("hex"), B.capBed], { ry: -0.5, el: 0.08, band: 0.62, fov: 46, push: 0.06, mood: "amber" });
    S.look = "day"; return S; }

  // ======================= 1798-2301: THE LAST POTATO, THREE DAYS, ONE FRY SHORT =======================
  // 47 (1798-1847) "Last week, the hall ran out.": the hall, empty; three workers look round in the echo
  if (f < 1848) { set(OX, OZ + 20, 90); B.pile.visible = false; [["e1", -5, 6, 0.4], ["e5", 7, 3, -0.5], ["e3", -3.4, 35, 0.35]].forEach(([k, x, z, ry], i) => put(k, OX + x, 0, OZ + z, ry, idle({ ...SHRUG, neckY: (i - 1) * 0.4 * Math.sin(f * 0.05) }), "shock"));
    B.heap.forEach((m, i) => { const a = i * 2.4, r = 6 + (i * 37) % 40; m.visible = i < 30; m.scale.setScalar(2.2); m.position.set(OX + Math.cos(a) * r, 0.15, OZ - 36 + Math.sin(a) * r * 0.6); m.rotation.set(HP, i, 0); });
    cam(1798, 1847, [2.4 + OX, 7.6, OZ + 46], [OX + 1.5, 3.0, OZ + 10], 52, { push: 0.08 }); return S; }
  // 48 (1848-1901) "One potato left in the whole town.": one potato under a beam of light
  if (f < 1902) { set(OX, OZ + 30, 40); B.pile.visible = false; B.onePot.visible = true; B.onePot.position.set(0, 3.86, 30); B.beam.visible = false;
    [["e1", -4.2, 25.4, 0.35], ["e5", 4.2, 25.4, -0.35]].forEach(([k, x, z, ry]) => put(k, OX + x, 0, OZ + z, ry, idle({ neckX: 0.3 }), "shock"));
    frame(1848, 1901, [B.onePot, hd("e1"), hd("e5")], { ry: 0, el: 0.14, band: 0.46, push: 0.12, blur: 0 }); return S; }
  // 49-50 (1902-1978) "The mayor said, "That's it. All the fries."": the megaphone; then the shout
  if (f < 1979) { set(0, -40, 40); const sh = f >= 1930; put("mayor", 0, 1.6, -36, 0, idle({ shRX: -1.55, shRZ: -0.1, elR: -1.25, neckX: sh ? -0.2 : 0 }), sh ? "angry" : "suspicious", { mouth: sh ? ((f >> 2) % 2 ? "O" : "A") : null }); hold(B.mega, "mayor");
    if (!sh) cam(1902, 1929, [3.5, 5.6, -24], [0, 5.6, -36], 46, { push: 0.08 }); else face(1930, 1978, "mayor", 7.6, 0.5, 0.2, 44, { push: 0.12, shake: f > 1946 ? 0.06 : 0 }); return S; }
  // 51 (1979-2028) "The whole town worked at once.": the busiest wide yet: everyone runs with boxes; the stairs crowded
  if (f < 2029) { set(0, -40, 120); const kk = k01(1979, 2028);
    ["e1", "e2", "e3", "e5", "e7", "e8"].forEach((k, i) => { const z = -26 - Math.floor(i / 2) * 13 - (i % 2) * 6.5 - kk * 14; put(k, i % 2 ? 22 : 28, 0, z, Math.PI, run(f * 0.5 + i, CARRY), "worried"); ct(i, k); });
    cam(1979, 2028, [40, 28, 30], [0, 18, -100], 54, { push: 0.06, drift: 3 }); return S; }
  // 52-54 (2029-2104) "Dad peeled, Mom cut, the lake bubbled.": three fast, shaky cuts
  if (f < 2054) { dadHall(2029, 2053, 2.4, { shake: 0.04, push: 0.14 }); return S; }
  if (f < 2075) { momHall(2054, 2074, 2.0, { shake: 0.04, push: 0.14 }); return S; }
  if (f < 2105) { set(LK[0], LK[1], 60); for (let i = 0; i < 30; i++) { const c = B.crumbs[i], t = ((f * 0.05 + i * 0.07) % 1); c.visible = true; c.scale.set(0.3, 0.3, 1.6); c.position.set(LK[0] + Math.cos(i * 2.4) * (8 + (i % 7) * 6), 8 * Math.sin(Math.PI * t), LK[1] + Math.sin(i * 2.4) * (8 + (i % 7) * 5)); c.rotation.set(t * 8, i, 0); }
    cam(2075, 2104, [LK[0] + 30, 6, LK[1] + 34], [LK[0], 2, LK[1]], 50, { push: 0.08, shake: 0.12 }); return S; }
  // 55-56 (2105-2193) "For three days, fries went up the mountain like a river.": a golden river up the stairs; the sun races across the sky
  const river = () => { B.river.visible = true; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); const n = B.river.count;
    for (let i = 0; i < n; i++) { const u = ((i * 0.6180339 + f * 0.0035) % 1), z = ST.z0 + 6 - u * (ST.n * ST.run + 6), x = (((i * 0.7548776) % 1) - 0.5) * 7.2, y = stepTop(z) + 0.35 + ((i * 0.5698403) % 1) * 1.6;
      M.compose(new V3(x, y, z), Q.setFromEuler(E.set(0.8 + (i % 7) * 0.3, i * 0.9, (i % 5) * 0.4)), new V3(1, 1, 1)); B.river.setMatrixAt(i, M); } B.river.instanceMatrix.needsUpdate = true; };
  if (f < 2151) { set(0, -120, 80); river(); cam(2105, 2150, [7.5, GY(40) + 4.5, GZ(40) + 6], [0, GY(140), GZ(140)], 52, { push: 0.05, drift: 1 }); return S; }
  if (f < 2194) { set(0, -200, 400, [Math.cos(f * 0.12) * 60, 70, 40]); river(); cam(2151, 2193, [60, 40, 80], [0, 160, -230], 54, { push: 0.04 }); return S; }
  // 57 (2194-2256) "And the last box was one fry short.": on the deck, the last box; one empty slot; the mayor + Dad stare into it
  if (f < 2257) { set(0, -360, 60); const b = B.bigBox; b.visible = true; b.position.set(0, DK.y, BOXZ); H.actor(b); B.gap.visible = false; B.hole.visible = true;
    B.ring.visible = true; B.ring.scale.setScalar(0.55 + 0.04 * Math.sin(f * 0.5)); B.ring.position.set(0.2, DK.y + 52.5, BOXZ + 10.5); B.ring.rotation.set(-0.62, 0, 0);
    cam(2194, 2256, [0.2, DK.y + 112, BOXZ + 58], [0.2, DK.y + 54, BOXZ + 2], 48, { push: 0.1, blur: 0 }); return S; }
  // 58 (2257-2301) "Then everybody looked at my bag.": the town's heads turn as one; Hex clutches his bag
  if (f < 2281) { set(0, 0, 30); const t = sm(k01(2258, 2270)); [["e1", -4.2, -2, 0.2], ["dad", 0, -3, 0], ["mom", 4.2, -2, -0.2], ["e7", -2.2, -7, 0.1], ["e2", 2.4, -7.4, -0.1]].forEach(([k, x, z, ry], i) => put(k, x, 0, z, ry - 0.5 * t, idle({ neckY: -0.3 * t }), i % 2 ? "suspicious" : "shock"));
    cam(2257, 2280, [1.2, 6.0, 23], [0.8, 4.4, -4], 52, { push: 0.03 }); return S; }
  if (f < 2302) { set(-8, 12, 30); put("hex", -8, 0, 12, -0.5, idle({ shRX: -0.9, shRZ: -0.4, elR: -1.5, shLX: -0.6, elL: -1.4 }), "shock"); hold(B.bag, "hex");
    face(2281, 2301, "hex", 7.0, 0.2, 0.2, 44, { push: 0.12 }); return S; }

  // ======================= 2302-2572: THE CHASE =======================
  // 59 (2302-2323) "I ran.": Hex sprints for the mountain, the bag clutched
  if (f < 2324) { set(0, -20, 40); const z = lerp(-6, -24, k01(2302, 2323)); put("hex", 0, 0, z, Math.PI, run(f * 0.55, { shRX: -0.7, elR: -1.5 }), "horror"); hold(B.bag, "hex");
    cam(2302, 2323, [0.8, 4.6, z - 11], [0, 4.2, z], 48, { push: 0.03, shake: 0.1 }); return S; }
  // 60 (2324-2365) "The whole town ran after me.": a wall of people charging at us
  if (f < 2366) { set(0, -10, 60); const z = lerp(14, -14, k01(2324, 2365));
    ["e1", "mom", "cousin", "e3", "e5", "e7", "e8"].forEach((k, i) => { const back = i >= 4, x = back ? (i - 5) * 4.4 * 37 / 29 : -6.6 + i * 4.4; put(k, x, 0, z + (back ? 8 : 0), Math.PI, run(f * 0.5 + i, { shLX: -0.4, shRX: -0.4 }), i % 2 ? "angry" : "shock"); });
    cam(2324, 2365, [0, 6.0, z - 29], [0, 4.5, z], 62, { push: 0.02, shake: 0.15 }); return S; }
  // 61-63 (2366-2475) "Dad with his peeler, the mayor with the salt, Mr. Lopez still in his freezer.": three chase cuts
  if (f < 2396) { set(0, -10, 30); const z = lerp(4, -10, k01(2366, 2395)); put("dad", 0, 0, z, Math.PI, run(f * 0.55, { shRX: -2.6, shRZ: -0.15, elR: -0.3 }), "angry"); B.peeler.scale.setScalar(2.4); hold(B.peeler, "dad");
    frame(2366, 2395, [hd("dad"), B.peeler], { ry: Math.PI, el: 0.05, band: 0.46, push: 0.03, shake: 0.12 }); return S; }
  if (f < 2428) { set(0, -10, 30); const z = lerp(4, -10, k01(2396, 2427)); put("mayor", 0, 0, z, Math.PI, run(f * 0.5, { shRX: -2.6, shRZ: -0.15, elR: -0.3 }), "angry"); B.salt.scale.setScalar(1.8); hold(B.salt, "mayor");
    frame(2396, 2427, [hd("mayor"), B.salt], { ry: Math.PI, el: 0.05, band: 0.46, push: 0.03, shake: 0.12 }); return S; }
  if (f < 2476) { set(0, -10, 30); const z = lerp(6, -12, k01(2428, 2475)), hop = 1.6 * Math.abs(Math.sin(f * 0.32)); FZ.position.set(0, hop, z); FZ.rotation.set(0, Math.PI, 0); FZ.updateMatrixWorld(true);
    put("lopez", 0, fzy + hop, z, Math.PI, idle({ shLZ: -0.9, shRZ: 0.9, elL: -0.6, elR: -0.6 }), "angry", { feet: false }); H.feet(CH.lopez, fzy + hop);
    frame(2428, 2475, [hd("lopez"), FZ], { ry: Math.PI + 0.3, el: 0.12, band: 0.48, push: 0.03, shake: 0.12 }); return S; }
  // 64 (2476-2523) "All the way to the top of the mountain.": Hex bounding up the last stairs, the town far below behind him
  if (f < 2524) { set(0, GZ(270), 80); const s = Math.floor(lerp(262, 292, k01(2476, 2523))), y = GY(s) + 0.3 * Math.abs(Math.sin(f * 0.5));
    put("hex", 0, y, GZ(s), Math.PI, walk(f * 0.5, 0.55, { shRX: -0.7, elR: -1.5 }), "horror", { feet: false }); H.feet(CH.hex, y); hold(B.bag, "hex");
    cam(2476, 2523, [4, B.slopeY(GZ(s) - 14) + 6, GZ(s) - 14], [0, GY(s) + 2.5, GZ(s) + 2], 50, { push: 0.03 }); return S; }
  // 65 (2524-2572) "A hand came out of the clouds.": on the deck: Hex looks up; a giant open hand comes down out of the clouds behind him
  const deckHex = (pose, face, o = {}) => put("hex", HD[0], HD[1], HD[2], 0, pose, face, o);
  /* frame 0's look (self-review, 21 Dec 2026: from 60 away Hex was a dot and the fingers read as beige blocks): low in front of Hex, his face big, the giant fingers coming down out of the sky above him */
  const handWide = (a, b, o = {}) => cam(a, b, [2, DK.y + 30, HD[2] + 190], [2, DK.y + 12, HD[2] - 26], 50, { push: 0.05, blur: 0, ...o });
  const giantCam = (a, b, o = {}) => cam(a, b, [1.5, DK.y + 0.5, HD[2] + 12], [0.8, DK.y + 6.0, HD[2] - 0.5], 64, { push: 0.04, blur: 0, ...o });
  if (f < 2573) { set(0, -360, 80); deckHex(idle({ neckX: -0.5, shLZ: -0.4, shRX: -0.7, shRZ: 0.1, elR: -1.1 }), "horror"); hold(B.bag, "hex"); const k = sm(k01(2524, 2552));
    handAt([4, lerp(380, 336, k), -376], [0, 0, 0], 0.06, 0.32);
    /* the whole hand needs distance (wrist to fingertips = 160 units, Hex = 5.3): the wide from the town side, four fingers + thumb (nails toward us) coming down out of the cloud bank, Hex small on the deck below */
    handWide(2524, 2572); return S; }

  // ======================= 2573-2872: STEVE, THE CHOICE, CRUNCH =======================
  const handWait = () => handAt([4, 330 + 2 * Math.sin(f * 0.05), -374], [-0.25, 0, 0], 0.1, 0.3);
  // 66 (2573-2600) "Steve looked at me.": Steve on Hex's palm looks up
  if (f < 2601) { set(0, -360, 30); handWait(); deckHex(idle(PALM2), "worried"); const w = steveOn("hex"); steveLook(0, 1); steveBlink(5);
    cam(2573, 2600, [w.x - PX - 0.4, w.y + 2.6, w.z - PZ + 2.0], [w.x - PX, w.y + 0.45, w.z - PZ + 0.3], 36, { push: 0.06, blur: 3 }); return S; }
  // 67 (2601-2624) "I looked at Steve.": Hex looks down at his hand
  if (f < 2625) { set(0, -360, 30); handWait(); deckHex(idle({ ...PALM, neckX: 0.42 }), "teary"); steveOn("hex");
    face(2601, 2624, "hex", 5.6, 1.0, 0.4, 42, { push: 0.12, ly: -0.4 }); return S; }
  // 68 (2625-2667) "Steve nodded.": one slow, brave nod (the music stops)
  if (f < 2668) { set(0, -360, 30); handWait(); deckHex(idle(PALM2), "teary"); const w = steveOn("hex"); steveLook(0, 1); B.steve.rotation.x = 0.35 * Math.sin(Math.PI * k01(2632, 2656));
    cam(2625, 2667, [w.x - PX - 0.4, w.y + 2.6, w.z - PZ + 1.8], [w.x - PX, w.y + 0.45, w.z - PZ], 36, { push: 0.08, blur: 3 }); return S; }
  // 69 (2668-2712) "He squeezed. Just a little.": over the bag, Steve squeezes; one red drop falls onto the crumbs
  if (f < 2713) { set(0, -360, 30); handWait(); deckHex(idle({ ...PALM2, shLX: -0.75, shLZ: 0.32, elL: -0.75 }), "teary"); hold(B.bag, "hex", "L"); const w = steveOn("hex");
    const q = Math.sin(Math.PI * k01(2672, 2690)); B.steveBody.scale.set(1.7 + 0.35 * q, 0.32 - 0.12 * q, 1.7 + 0.35 * q); B.steveShut.visible = q > 0.3; B.steveEyes.visible = q <= 0.3;
    B.bag.updateMatrixWorld(true); const bt = B.bag.localToWorld(new V3(0, 1.21, 0)), dk = k01(2684, 2700);
    if (f >= 2684 && f < 2700) { B.drop.visible = true; B.drop.position.set(lerp(w.x, bt.x, dk) - PX, lerp(w.y + 0.08, bt.y, dk * dk), lerp(w.z, bt.z, dk) - PZ); }
    const mx = (w.x + bt.x) / 2 - PX, my = (w.y + bt.y) / 2, mz = (w.z + bt.z) / 2 - PZ; cam(2668, 2712, [mx + 0.8, my + 0.8, mz + 8.5], [mx, my + 0.5, mz], 46, { push: 0.1, blur: 3 }); return S; }
  // 70 (2713-2764) "You can't send fries without ketchup.": Hex, teary, smiling, the bag with its red dot
  if (f < 2765) { set(0, -360, 30); handWait(); deckHex(idle({ shRX: -0.9, shRZ: -0.3, elR: -1.2 }), f < 2735 ? "teary" : "smile"); hold(B.bag, "hex");
    face(2713, 2764, "hex", 5.8, 0.4, 0.2, 44, { push: 0.12, ly: -0.4 }); return S; }
  // 71 (2765-2815) "I held up my bag of tiny bits.": arm up, the tiny bag against the giant hand
  if (f < 2816) { set(0, -360, 40); const k = sm(k01(2766, 2782)); deckHex(idle({ shRX: -2.8 * k, shRZ: -0.15, elR: -0.2, neckX: -0.45 }), "smile"); hold(B.bag, "hex"); handAt([4, 330 + 2 * Math.sin(f * 0.05), -374], [-0.25, 0, 0], 0.1, 0.25);
    giantCam(2765, 2815, { push: 0.07 }); return S; }
  // 72 (2816-2851) "The hand took it.": a macro: two giant fingertips pinch the tiny bag out of his hand
  if (f < 2852) { set(0, -360, 30); const k = k01(2818, 2840); deckHex(idle({ shRX: -2.8, shRZ: -0.15, elR: -0.2, neckX: -0.45 }), "shock");
    const c = CH.hex; c.root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(c.R.wr), top = new V3((bb.min.x + bb.max.x) / 2 - PX, bb.max.y, (bb.min.z + bb.max.z) / 2 - PZ);
    const up = sm(k01(2836, 2851)) * 30; handAt([top.x + 0.2, top.y + 9 - 6 * sm(k) + up, top.z - 1.2], [0, 0, 0], 0.1 + 0.35 * sm(k), 0.12);
    if (f < 2836) hold(B.bag, "hex"); else { const b = B.bag; b.visible = true; b.position.set(top.x + PX, top.y + 1.6 + up, top.z + PZ); b.rotation.set(0, 0, 0); H.actor(b); }
    const hh = c.headG.getWorldPosition(new V3()); const lx = (hh.x - PX + top.x) / 2, ly = (hh.y + top.y) / 2, lz = (hh.z - PZ + top.z) / 2;
    handWide(2816, 2851, { push: 0.08 }); return S; }
  // 73 (2852-2872) "Crunch.": up into the clouds, CRUNCH; crumbs rain down on Hex
  if (f < 2873) { set(0, -360, 60); deckHex(idle({ neckX: -0.5 }), "shock"); handAt([4, 330 + 160 * k01(2852, 2866), -374], [-0.25, 0, 0], 0.6, 0.05);
    for (let i = 0; i < 24; i++) { const c = B.crumbs[i]; const t = cl((f - 2856 - (i % 8)) / 14); if (t <= 0 || t >= 1) continue; c.visible = true; c.scale.setScalar(0.9); c.position.set(Math.cos(i * 1.7) * (2 + i * 0.8), lerp(380, DK.y + 0.5, t), HD[2] + Math.sin(i * 1.3) * (2 + i * 0.6)); c.rotation.set(f * 0.1 + i, i, 0); }
    giantCam(2852, 2872, { push: 0.03, shake: f < 2860 ? 0.3 : 0.08 }); return S; }

  // ======================= 2873-3207: SMALL FRIES, THE HONK, THE CAR =======================
  const foot = [["dad", -6, -50, Math.PI + 0.5], ["mom", 0, -48, Math.PI], ["mayor", 6, -50, Math.PI - 0.5]];
  // 74 (2873-2937) "Then the mountain spoke, clear for the first time:": the speaker at the foot of the stairs, its grille shaking; the town turns to it
  if (f < 2938) { set(SPK.x, SPK.z, 40); const v = 1 + 0.05 * Math.sin(f * 2.2); B.grille.scale.set(v, v, 1);
    put("hex", SPK.x - 6, DK.y, SPK.z + 7, lerp(0.2, HP + 0.2, sm(k01(2886, 2902))), idle({ neckX: -0.15 }), "suspicious");
    cam(2873, 2937, [SPK.x - 6, DK.y + 8, SPK.z + 30], [SPK.x - 4.5, DK.y + 10, SPK.z], 50, { push: 0.1 }); B.grille.scale.set(1, 1, 1); return S; }
  // 75 (2938-2980) ""Finally. Small fries."": Dad, Mom, the mayor: stunned
  if (f < 2981) { set(0, -44, 30); foot.forEach(([k, x, z]) => put(k, x * 0.45, 0, z + 6, Math.PI + (x > 0 ? -0.3 : x < 0 ? 0.3 : 0), idle({ ...SHRUG, neckX: 0 }), k === "mom" ? "horror" : "shock"));
    cam(2938, 2980, [0, 6.2, -66], [0, 4.6, -43.5], 48, { push: 0.04 }); return S; }
  // 76 (2981-3021) "He never said "all the fries."": Hex on the deck, deadpan
  if (f < 3022) { set(0, -360, 30); deckHex(idle(), "suspicious"); face(2981, 3021, "hex", 5.4, 0.2, 0.2, 42, { push: 0.1 }); return S; }
  // 77 (3022-3059) "He said "small fries."": the menu board: S lights up
  if (f < 3060) { set(MENU.x, MENU.z, 30); cam(3022, 3059, [MENU.x + 2.6, DK.y + 11.5, MENU.z + 16], [MENU.x, DK.y + 11.5, MENU.z], 44, { push: 0.12 }); return S; }
  // 78 (3060-3096) "The speaker's just old.": rust, a cobweb, a dangling wire, a spark
  if (f < 3097) { set(SPK.x, SPK.z, 30); if (!B.spark) { B.spark = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshBasicMaterial({ color: "#fff3a0" })); B.spark.userData.nd = "hide"; B.room.add(B.spark); }
    B.spark.visible = (f % 13) < 3; B.spark.position.set(SPK.x + 3.0, DK.y + 11.6, SPK.z + 2.6);
    cam(3060, 3096, [SPK.x + 3.4, DK.y + 19.5, SPK.z + 12.5], [SPK.x, DK.y + 18.6, SPK.z], 40, { push: 0.12 }); return S; }
  if (B.spark) B.spark.visible = false;
  // 79 (3097-3123) "Then the mountain honked,": the whole mountain shakes, birds explode out, dirt slides
  if (f < 3124) { set(0, -10, 60); const sh = f > 3104 && f < 3122; B.mound.position.set(sh ? Math.sin(f * 2.7) * 2 : 0, sh ? Math.abs(Math.sin(f * 3.1)) * 1.2 : 0, 0); birds(k01(3104, 3123));
    cam(3097, 3123, [0.5, 4.5, 6], [0, 120, -300], 58, { push: 0.03, shake: sh ? 0.5 : 0 }); return S; }
  // 80 (3124-3155) "and the clouds moved.": the clouds slide apart: a window, and in it a face turning toward us
  if (f < 3156) { set(0, -400, 200); const k = sm(k01(3124, 3152)); bankMove(k); B.gHead.rotation.y = lerp(-HP, -0.25, sm(k01(3136, 3155))); B.gMouth.scale.y = 1 + 0.8 * Math.max(0, Math.sin(f * 0.5));
    cam(3124, 3155, [-60, 260, -150], [-100, 390, -470], 54, { push: 0.04, fog: [900, 2950] }); return S; }
  // 81 (3156-3180) "It wasn't a mountain.": the giant's face in the window, sunglasses, chewing, looking down at us
  if (f < 3181) { set(0, -400, 200); bankMove(1); B.gHead.rotation.y = -0.25; B.gMouth.scale.y = 1 + 0.8 * Math.max(0, Math.sin(f * 0.5));
    cam(3156, 3180, [-85, 330, -300], [-118, 395, -548], 46, { push: 0.1, fog: [900, 2950] }); return S; }
  // 82 (3181-3207) "It was a car.": the huge pull-back: a blue car, the stairs leaning on its door, the town small beside it
  if (f < 3208) { set(0, -500, 900); bankMove(1); B.gHead.rotation.y = -0.25;
    path(3181, 3207, [-40, 320, -260], [700, 420, 1500], [-80, 330, -520], [0, 200, -640], 54, 54, { ease: (x) => 1 - (1 - x) ** 2.4, fog: [2400, 3000] }); return S; }
  // 83 (3208-3232) "We're not a town.": Hex on the deck, deadpan; the blue door behind him
  if (f < 3233) { set(0, -360, 30); bankMove(1); deckHex(idle(), "suspicious"); face(3208, 3232, "hex", 5.6, -0.4, 0.4, 44, { push: 0.1, ly: -0.7 }); return S; }
  // 84 (3233-3268) "We're a drive-thru.": the high wide: the lane, the DRIVE THRU sign, the car at the window, the town = the kitchen
  if (f < 3269) { set(0, -300, 900); bankMove(1); cam(3233, 3268, [-1000, 720, 1500], [-720, 170, -400], 52, { push: 0.05, fog: [3000, 9000] }); return S; }
  // 85 (3269-3350) "Behind him, a line of cars to the end of the world.": along the queue into the haze
  if (f < 3351) { set(2000, CZ, 900); bankMove(1); cam(3269, 3350, [800, 520, CZ + 980], [5600, 160, CZ], 50, { push: 0.08, fog: [3500, 13500] }); return S; }

  // ======================= 3351-3822: THE FIRST SHOT, THE COIN, THE DOG, THE MILKSHAKE =======================
  // 86 (3351-3421) "The speaker was right behind me in the very first shot.": frame 0 again; a red ring round the speaker
  if (f < 3422) { frame0(3351, 3421, 70 * sm(k01(3351, 3415)), { face: "suspicious" }); const r = B.ring; r.visible = true; const pu = 1 + 0.08 * Math.sin(f * 0.4);
    r.position.set(SPK.x, DK.y + 18, SPK.z + 2.6); r.scale.setScalar(3 * pu); r.updateMatrixWorld(true); r.lookAt(new V3(...S.cam.pos)); return S; }
  // 87 (3422-3455) "He paid one coin.": a coin the size of the plaza drops out of the sky: CLANG
  const COIN = [0, 0, 4];
  if (f < 3456) { set(0, 4, 60); const k = k01(3422, 3436), c = B.coin; c.visible = true; const wob = f > 3436 ? Math.exp(-(f - 3436) * 0.12) * Math.sin((f - 3436) * 0.9) * 0.06 : 0;
    c.position.set(COIN[0], lerp(300, 1.75, k * k) + Math.abs(wob) * 48 + 0.2, COIN[2]); c.rotation.set(wob, 0, wob * 0.6); H.actor(c);
    [["e1", -16, 36], ["e2", 16, 36]].forEach(([kk, x, z], i) => put(kk, x, 0, z, Math.PI + (i ? 0.4 : -0.4), idle(f > 3436 ? POSES.shock() : LOOKUP), "shock"));
    cam(3422, 3455, [0, 34, 62], [0, 3, 2], 54, { push: 0.06, shake: f > 3436 && f < 3446 ? 0.5 : 0 }); return S; }
  // 88 (3456-3488) "Exact change.": the mayor beside it: a thumbs-up
  if (f < 3489) { set(0, 30, 40); const c = B.coin; c.visible = true; c.position.set(COIN[0], 1.75, COIN[2]); c.rotation.set(0, 0, 0); H.actor(c);
    put("mayor", 6, 0, 31.5, -0.15, idle({ shRX: -1.3, shRZ: -0.35, elR: -1.4 }), "smug"); face(3456, 3488, "mayor", 6.8, 1.2, 0.3, 44, { push: 0.1, ly: -0.3 }); return S; }
  // 89-91 (3489-3612) "The other three hundred years of fries? He gave them to his dog. The dog's huge.": the back seat
  if (f < 3613) { set(185, CAR.side, 300); bankMove(1);
    if (f < 3544) { B.dogHead.position.y = 220; cam(3489, 3543, [190, 392, CAR.side + 235], [188, 372, CAR.side - 120], 58, { push: 0.1, blur: 0, fog: [900, 2950] }); return S; }
    if (f < 3577) { const k = sm(k01(3546, 3560)); B.dogHead.position.y = lerp(220, 392, k); B.tongue.rotation.x = 0.6 + 0.3 * Math.sin(f * 0.6); cam(3544, 3576, [200, 400, CAR.side + 150], [185, 380, CAR.side - 70], 50, { push: 0.1, fog: [900, 2950] }); return S; }
    const k = sm(k01(3578, 3594)); B.dogHead.position.set(185, 392, CAR.side - 70 + 110 * k); B.tongue.rotation.x = 0.4 + 0.4 * Math.sin(f * 0.8);
    cam(3577, 3612, [260, 330, CAR.side + 420], [185, 360, CAR.side], 54, { push: 0.06, fog: [900, 2950] }); return S; }
  // 92-93 (3613-3693) "Grandma said, "Told you. The small ones are the best."": smug on her bench; then a crumb, and a wink
  if (f < 3694) { set(-30, 20, 30); if (f < 3650) { granSit({}, "smug"); hold(B.fbag, "gran", "R"); face(3613, 3649, "gran", 7.8, 0.3, 0.4, 44, { push: 0.1, ly: -0.3 }); return S; }
    granSit({ shRX: -1.9, shRZ: 0.05, elR: -1.9, neckX: -0.1 }, f > 3672 ? "smug" : "laugh", {}); const c = CH.gran; c.root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(c.R.wr);
    const cr = B.crumbs[0]; cr.visible = true; cr.scale.setScalar(0.32); cr.position.set((bb.min.x + bb.max.x) / 2 - PX, bb.max.y + 0.08, (bb.min.z + bb.max.z) / 2 - PZ);
    face(3650, 3693, "gran", 7.6, -0.3, 0.3, 44, { push: 0.1 }); return S; }
  // 94-95 (3694-3757) "Steve's a little smaller now. He's not talking to me.": smaller, on Hex's palm; then he turns his back, brows down
  if (f < 3758) { set(-6, 18, 20); put("hex", -6, 0, 18, 0.2, idle(PALM2), f < 3727 ? "smile" : "worried"); const w = steveOn("hex", 0.5); B.steve.scale.setScalar(0.72);
    if (f >= 3727) { B.steve.rotation.y = 0.2 + Math.PI * 0.85 * sm(k01(3729, 3740)); B.steveBrows.visible = true; }
    const tx = lerp(-6, w.x - PX, 0.4), tz = lerp(18, w.z - PZ, 0.4);
    if (f < 3727) cam(3694, 3726, [w.x - PX + 0.3, w.y + 2.5, w.z - PZ + 1.7], [w.x - PX, w.y + 0.45, w.z - PZ], 34, { push: 0.08, blur: 3 });
    else camAt(3727, 3757, tx, tz, 0.2, 8.4, 0, w.y + 1.3, w.y + 0.9, 42, { push: 0.06 }); return S; }
  // 96 (3758-3790) "And the next car just ordered": the speaker crackles; at its foot the town turns, slowly
  if (f < 3791) { set(SPK.x, SPK.z, 40); const t = sm(k01(3759, 3770)); const v = 1 + 0.05 * Math.sin(f * 2.2); B.grille.scale.set(v, v, 1);
    foot.forEach(([k, x, z], i) => put(k, x * 0.6 - 0.5, 0, z - 6, lerp(Math.PI * 0, (i - 1) * -0.5 + Math.PI, t), idle(), "horror"));
    cam(3758, 3790, [-1.1, 11.5, -79], [-1.1, 1.5, -50], 48, { push: 0.05 }); return S; }
  B.grille.scale.set(1, 1, 1);
  // 97 (3791-3821) "a milkshake.": Hex, close, horror; hard cut (loops onto frame 0)
  set(0, -20, 30); put("hex", 0, 0, -20, 0, idle({ neckX: -0.06 }), "horror"); cam(3791, 3821, [0, 4.8, -14.4], [0, 4.6, -20], 44, { push: 0.12 }); return S;
}
