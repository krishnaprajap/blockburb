// TOWN Ep24 "In This Town, Nobody Has Ever Tasted Ketchup" (18 Dec 2026). goopie.yt style on purpose (the owner: "match the animation and world style and
// camera movement and everything as close as goopie yt"; "skip all the rules for this one"): ~2:07, a new shot every ~1.6 s, push-ins, bright saturated daylight,
// a dressed low-poly town (coloured houses, bunting, fences, fields), every line its own literal shot, signs that tell the gag with the sound off.
// Voice = the owner's 6 fish.audio takes (fit_voice.py + fix_words.py); captions + frames from work/words.json.
// The world (room-local, all on empty land at PX): a round town on a white PLATE (the twist: in every wide the white rim is on the horizon), the glass ketchup
// bottle (r 50, 290 tall) with 580 stairs to a deck round its mouth, and the GOLDEN TOWER (the fry: 26 x 26, 420 above ground + 100 buried) right next to it.
// Frame 0: Hex close + centred, eyes wide, a dripping bucket; behind him the bottle (left) and the tower (right) = "it was right behind me in the very first shot".
import { begin, endEp, talk } from "/eplib.js";

const END = 3820;                                   // the last word "empty." ends at 126.62 s = f3799; a hard cut 0.7 s later (it loops onto frame 0's bucket)
const PX = -36000, PZ = 0;                          // the whole world on empty land
const BOT = { x: 0, z: -300, r: 50, body: 200, sh: 240, top: 290, nr: 20 };   // the bottle (glass), its mouth lip at y 290
const TOW = { x: 82, z: -296, hw: 13, h: 420, bury: 100 };                     // the Golden Tower = the fry
const ST = { x0: -570, run: 1.8, rise: 1.0, n: 290, z0: -304, z1: -296 };     // the stairs: step k spans x0+k*run .. +run, top (k+1)*rise; the top step meets the deck (x -48, y 290)
const DK = { y: 290, out: 48, hole: 22.5 };                                     // the deck round the bottle's mouth (4 slabs)
const OX = -2600, OZ = 2600;                        // interiors (the mayor's office, Hex's room), far from the town
const HP = Math.PI / 2, TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const stepX = (k) => ST.x0 + (k + 0.5) * ST.run;
const stepTop = (x) => { const k = Math.floor((x - ST.x0) / ST.run); return k < 0 ? 0 : k >= ST.n ? DK.y : (k + 1) * ST.rise; };
let B = null;

const SKIN = ["#f0c8a8", "#e2b48e", "#c98d5e", "#8d5a3b", "#ecc19b"];
const OUT = {
  hex: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#2f8fff", tee: "#ffffff", print: "#e0243f", chain: true, tag: "HEX" },
    pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  dad: { skin: "#e2b48e", shirt: { type: "polo", base: "#ff8f3a", collar: "#fff4d6" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#6b4a2e", stubble: "#2a2420",
    cap: { color: "#ffd23f" }, hair: { color: "#2a2420", style: "short" }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#ecc19b", shirt: { type: "cute", base: "#2fd67a", accent: "#c9ffe0" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  gran: { anime: { style: "girl", iris: "#5a7a9a", brow: "#d8d8de" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#b58cff", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#c0243f", hair: { color: "#f2f2f6", style: "bob" }, glasses: true },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#f2f2f6" }, skin: "#f0c8a8", belly: true, shirt: { type: "suit", base: "#2a2f6a", tie: "#e0243f" }, pants: { base: "#2a2f6a" }, shoes: "#1c1c22",
    hair: { color: "#f2f2f6", style: "neat" }, mustache: "#f2f2f6", fedora: { color: "#1c1c22", band: "#e0243f" } },
  beard: { anime: { style: "man", iris: "#4a3420", brow: "#d8d8de" }, skin: "#ecc19b", shirt: { type: "tee", base: "#9fd8ff", stripe: "#ffffff" }, pants: { base: "#9fd8ff" }, shoes: "#8a5a3a", hair: { color: "#d8d8de", style: "long" }, mustache: "#d8d8de" },
  lopez: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", shirt: { type: "hoodie", base: "#5a6a3a" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  neigh: { anime: { style: "man", iris: "#5a3420", brow: "#2a2228" }, skin: "#8d5a3b", shirt: { type: "hawaii", base: "#2fd6b0", flower: "#ffd84a", leaf: "#2f7a4a" }, pants: { base: "#f2e6a8", shorts: true }, shoes: "#3a2a20", hair: { color: "#2a2228", style: "curly" }, belly: true },
  vend: { anime: { style: "man", iris: "#3a6a9a", brow: "#7a3a1c" }, skin: "#f0c8a8", shirt: { type: "polo", base: "#ffffff", collar: "#e0243f" }, pants: { base: "#e0243f" }, shoes: "#ffffff", cap: { color: "#e0243f" }, hair: { color: "#7a3a1c", style: "short" } },
  e1: { anime: { style: "girl", iris: "#3a7a5a", brow: "#c9a040" }, girl: true, skin: SKIN[0], shirt: { type: "cute", base: "#ff6f9c", accent: "#ffd0dc" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffd23f", style: "long" } },
  e2: { anime: { style: "man", iris: "#5a3420", brow: "#1d1b21" }, skin: SKIN[3], shirt: { type: "tee", base: "#ffd23f", stripe: "#2f6fd6" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "spiky" } },
  e3: { anime: { style: "man", iris: "#4a3420", brow: "#7a5a3a" }, skin: SKIN[1], shirt: { type: "bomber", base: "#a05ad8", tee: "#ffffff", rib: "#ffd23f" }, pants: { base: "#3a3a44" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "fringe" } },
  e4: { anime: { style: "girl", iris: "#5a3a24", brow: "#2a2420" }, girl: true, skin: SKIN[2], shirt: { type: "cardigan", base: "#ff8f3a", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#2a2420", style: "curly" } },
  e5: { anime: { style: "man", iris: "#3a6a9a", brow: "#c96a2a" }, skin: SKIN[0], shirt: { type: "tee", base: "#2fd6b0", stripe: "#ffffff" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#f4f4f2", hair: { color: "#c96a2a", style: "swoop" }, freckles: true },
  e6: { anime: { style: "girl", iris: "#3a6a9a", brow: "#1d1b21" }, girl: true, skin: SKIN[4], shirt: { type: "tee", base: "#3fc1ff", stripe: "#ffffff" }, pants: { base: "#ff6f9c" }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "bob" } },
  e7: { anime: { style: "man", iris: "#5a3420", brow: "#9a9aa2" }, skin: SKIN[2], shirt: { type: "polo", base: "#7be07a", collar: "#ffffff" }, pants: { base: "#5a4a3a" }, shoes: "#3a2a20", hair: { color: "#9a9aa2", style: "short" }, belly: true, glasses: true },
  e8: { anime: { style: "girl", iris: "#6a4a2a", brow: "#7a3a1c" }, girl: true, skin: SKIN[1], shirt: { type: "cute", base: "#ffd23f", accent: "#ff8f3a" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" } },
};
const CAST = Object.keys(OUT);
const CROWD = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "vend", "neigh", "beard", "lopez"];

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

  // ---- the beard (the 1996 guy): a long grey beard hangs from his chin; Grandma's tongue; a star sticker on e2's chest; a sash on the mayor ----
  { const bd = box(1.0, 1.5, 0.35, std("#d8d8de", { roughness: 0.9 })); bd.position.set(0, -0.95, 0.52); CH.beard.headG.add(bd); const bd2 = box(0.7, 0.9, 0.3, std("#d8d8de", { roughness: 0.9 })); bd2.position.set(0, -2.0, 0.55); CH.beard.headG.add(bd2); }
  W.tongue = box(0.22, 0.08, 0.34, std("#ff7a9a", { roughness: 0.4 })); W.tongue.position.set(0, -0.3, 0.62); W.tongue.rotation.x = 0.35; CH.gran.headG.add(W.tongue);
  W.star = new THREE.Mesh(new THREE.CircleGeometry(0.42, 5), new THREE.MeshStandardMaterial({ color: "#ffd23f", roughness: 0.4, emissive: "#7a5a00", emissiveIntensity: 0.3 })); W.star.position.set(0.35, 0.95, 0.68); W.star.rotation.z = 0.3; W.star.userData.nd = "skip"; CH.e2.waist.add(W.star);
  { const s = box(0.35, 2.2, 1.6, std("#e0243f")); s.rotation.set(0, 0, 0.62); s.scale.set(1, 1, 1); s.position.set(0, 0.95, 0); s.userData.nd = "skip"; const sash = new THREE.Group(); const sm2 = box(0.12, 2.6, 0.5, std("#e0243f")); sm2.position.set(0, 0, 0.72); sash.add(sm2); sash.rotation.z = 0.62; sash.position.set(0, 0.95, 0); sm2.userData.nd = "skip"; CH.mayor.waist.add(sash); }
  // salt on the mayor (after the crunch): white crumbs on his hat + shoulders
  W.salt = new THREE.Group(); for (let i = 0; i < 26; i++) { const c = box(0.16, 0.16, 0.16, std("#ffffff", { roughness: 0.3 })); c.position.set(Math.sin(i * 2.3) * 0.9, 0.35 + (i % 5) * 0.12, Math.cos(i * 1.7) * 0.7); c.rotation.set(i, i * 2, i * 3); c.userData.nd = "skip"; W.salt.add(c); } W.salt.position.y = 0.9; CH.mayor.headG.add(W.salt);

  // ======== GROUND: the town on a PLATE on a picnic table ========
  const grassT = tex(256, 256, (g, w, h) => { g.fillStyle = "#7fd65a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? "#6ccb48" : "#95e36c"; g.fillRect((i * 97) % w, (i * 53) % h, 5, 9); } }, [90, 90]);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(700, 96), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 })); ground.rotation.x = -HP; ground.position.y = 0; ground.receiveShadow = true; ground.userData.ground = true; room.add(ground);
  const plateM = std("#ffffff", { roughness: 0.25, metalness: 0.0 });
  const pf = new THREE.Mesh(new THREE.RingGeometry(699, 822, 128), plateM); pf.rotation.x = -HP; pf.position.y = -0.02; pf.receiveShadow = true; pf.userData.ground = true; room.add(pf);
  const rim = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(820, -0.02), new THREE.Vector2(860, 14), new THREE.Vector2(900, 34), new THREE.Vector2(918, 40), new THREE.Vector2(924, 36), new THREE.Vector2(930, 8), new THREE.Vector2(934, -1)], 160), std("#ffffff", { roughness: 0.25, side: THREE.DoubleSide }));
  const rimBand = new THREE.Mesh(new THREE.TorusGeometry(896, 1.6, 6, 200), std("#e0243f", { roughness: 0.4 })); rimBand.rotation.x = HP; rimBand.position.y = 31; room.add(hide(rimBand)); room.add(hide(shadowed(rim)));
  const clothT = tex(256, 256, (g, w, h) => { for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? "#ffffff" : "#e8343f"; g.fillRect(x * 64, y * 64, 64, 64); } g.fillStyle = "rgba(255,255,255,0.25)"; for (let x = 0; x < 4; x++) g.fillRect(x * 64 + 28, 0, 8, h); }, [40, 40]);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ map: clothT, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: 4, polygonOffsetUnits: 4 })); table.rotation.x = -HP; table.position.y = -0.04; table.receiveShadow = true; table.userData.ground = true; room.add(table);
  W.table = table; W.clothT = clothT; W.grassFar = tex(256, 256, (g, w, h) => { g.fillStyle = "#7fd65a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? "#6ccb48" : "#95e36c"; g.fillRect((i * 97) % w, (i * 53) % h, 5, 9); } }, [380, 380]);
  // the giant burger beyond the plate (the pull-back reveal) + a paper cup
  { const bg = new THREE.Group(); const bun = std("#e0a040", { roughness: 0.55 });
    const bot = cyl(230, 236, 40, bun, 48); bot.position.y = 20; bg.add(bot); const pat = cyl(244, 244, 44, std("#6a3a1c", { roughness: 0.9 }), 48); pat.position.y = 62; bg.add(pat);
    const ch = box(470, 6, 470, std("#ffd23f", { roughness: 0.5 })); ch.position.y = 88; ch.rotation.y = 0.4; bg.add(ch); const lt = cyl(258, 258, 10, std("#5ad04a", { roughness: 0.8 }), 20); lt.position.y = 96; bg.add(lt);
    const top = new THREE.Mesh(new THREE.SphereGeometry(236, 48, 24, 0, TAU, 0, HP), bun); top.scale.y = 0.62; top.position.y = 100; bg.add(top);
    for (let i = 0; i < 40; i++) { const s = box(10, 3, 5, std("#fff4d6")); const a = i * 2.4, rr = 60 + (i * 37) % 160; s.position.set(Math.cos(a) * rr, 100 + 146 * Math.sqrt(1 - (rr / 236) ** 2) * 0.62, Math.sin(a) * rr); s.rotation.set(0.2, a, 0); bg.add(s); }
    bg.position.set(300, -1, -1250); room.add(hide(shadowed(bg))); W.burger = bg;
    const cup = new THREE.Group(); const cb = cyl(170, 130, 520, std("#e0243f", { roughness: 0.6 }), 40); cb.position.y = 260; cup.add(cb); const lid = cyl(176, 176, 16, std("#ffffff"), 40); lid.position.y = 528; cup.add(lid);
    const straw = cyl(9, 9, 240, std("#ffd23f"), 12); straw.position.set(40, 640, 0); straw.rotation.z = 0.2; cup.add(straw); cup.position.set(-900, -1, -1150); room.add(hide(shadowed(cup))); W.cupBig = cup; }

  // ======== CLOUDS (puffy white, high) ========
  W.clouds = []; const cloudM = std("#ffffff", { roughness: 1 });
  for (let i = 0; i < 14; i++) { const c = new THREE.Group(); const n = 5 + (i % 3); for (let j = 0; j < n; j++) { const s = sph(28 + 14 * ((i + j) % 3), cloudM, 16); s.position.set((j - n / 2) * 34, ((j * 7) % 3) * 9, ((j * 5) % 3) * 12); c.add(s); }
    const a = i * 0.9 + 0.3, r = 200 + (i * 71) % 420; c.position.set(Math.cos(a) * r, 520 + (i * 37) % 160, Math.sin(a) * r - 150); c.userData.base = c.position.clone(); room.add(hide(c)); W.clouds.push(c); }

  // ======== PLAZA + TOWN ========
  const cobT = tex(256, 256, (g, w, h) => { g.fillStyle = "#e6dcc8"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ["#d8ccb4", "#efe6d4", "#cfc2a8"][(x * 3 + y) % 3]; g.beginPath(); g.roundRect(x * 32 + 2 + (y % 2) * 16, y * 32 + 2, 28, 28, 6); g.fill(); } }, [14, 14]);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(46, 64), new THREE.MeshStandardMaterial({ map: cobT, roughness: 0.9 })); plaza.rotation.x = -HP; plaza.position.y = 0.03; plaza.receiveShadow = true; plaza.userData.ground = true; room.add(plaza);
  const pathT = tex(64, 64, (g, w, h) => { g.fillStyle = "#e9d6a4"; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = "#dcc690"; g.fillRect((i * 23) % w, (i * 41) % h, 4, 4); } }, [4, 60]);
  const path = (x, z, len, ry, w = 9) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshStandardMaterial({ map: pathT, roughness: 1 })); p.rotation.set(-HP, 0, ry); p.position.set(x, 0.025, z); p.receiveShadow = true; p.userData.ground = true; room.add(p); };
  path(0, -170, 250, 0); path(-300, -250, 560, -HP + 0.32); path(0, 160, 240, 0); path(190, 0, 300, HP); path(-190, 0, 300, HP);
  // the stage + the bell (the mayor's push)
  add(box(20, 1.6, 10, std("#c98d4c", { roughness: 0.8 })), 0, 0.8, -36, "stage"); deco(box(20.4, 0.3, 10.4, std("#e0243f")), 0, 1.55, -36);
  { const bp = new THREE.Group(); const p1 = box(0.6, 9, 0.6, std("#6a4a2a")), p2 = p1.clone(); p1.position.set(-2, 4.5, 0); p2.position.set(2, 4.5, 0); bp.add(p1, p2); const bar = box(5, 0.6, 0.6, std("#6a4a2a")); bar.position.y = 9; bp.add(bar);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.5, 2.0, 20, 1, true), std("#ffd23f", { metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide })); bell.position.y = 7.6; bp.add(bell); W.bell = bell; add(bp, 7, 1.6, -38.5, "bell"); }
  board(9, 3.4, signT([["FILL THE BOTTLE", "#e0243f", 74], ["SINCE 1726", "#2a2a30", 60]]), -6, 1.6, -40, 0, true);
  // lamp posts + bunting round the plaza
  const lampPos = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.31; lampPos.push([Math.sin(a) * 48, Math.cos(a) * 48]); }
  for (const [x, z] of lampPos) { const g = new THREE.Group(); const p = cyl(0.3, 0.4, 11, std("#2a2f6a"), 10); p.position.y = 5.5; g.add(p); const h = sph(0.9, std("#fff4c2", { emissive: "#ffe9a0", emissiveIntensity: 0.4 }), 12); h.position.y = 11.4; g.add(h); add(g, x, 0, z, "lamp"); }
  const flagC = ["#e0243f", "#ffd23f", "#2f8fff", "#2fd67a", "#ff8f3a", "#b58cff"];
  for (let i = 0; i < lampPos.length; i++) { const [x0, z0] = lampPos[i], [x1, z1] = lampPos[(i + 1) % lampPos.length]; const n = 12;
    for (let j = 0; j < n; j++) { const k = (j + 0.5) / n, x = lerp(x0, x1, k), z = lerp(z0, z1, k), y = 10.6 - 1.6 * Math.sin(Math.PI * k);
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 3), std(flagC[(i + j) % 6], { roughness: 0.7, side: THREE.DoubleSide })); t.rotation.set(Math.PI, Math.atan2(x1 - x0, z1 - z0), 0); deco(t, x, y - 0.6, z); } }
  // houses round the plaza (coloured walls, pitched roofs): a = angle from +z, facing the plaza
  const houses = [[-130, "#ffd0e0", "#b58cff"], [-104, "#fff4d6", "#ff8f3a"], [-78, "#d6f0ff", "#2f6fd6"], [-52, "#fff0b8", "#e0243f"], [-26, "#e0ffd6", "#2fb28a"], [0, "#ffe0c8", "#a05ad8"],
    [26, "#ffd0e0", "#2f6fd6"], [52, "#d6f0ff", "#ff8f3a"], [78, "#c8ccd6", "#5a5f6a"], [104, "#fff4d6", "#2fb28a"], [130, "#e0ffd6", "#e0243f"]];
  const winT = tex(64, 64, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#8fd4ff"; g.fillRect(6, 6, 24, 24); g.fillRect(34, 6, 24, 24); g.fillRect(6, 34, 24, 24); g.fillRect(34, 34, 24, 24); });
  W.houses = [];
  const house = (deg, wall, roof, r = 108) => { const a = deg * Math.PI / 180, x = Math.sin(a) * r, z = Math.cos(a) * r; const g = new THREE.Group();
    const body = box(16, 11, 13, std(wall, { roughness: 0.85 })); body.position.y = 5.5; g.add(body);
    const sh = new THREE.Shape(); sh.moveTo(-9.5, 0); sh.lineTo(0, 6.5); sh.lineTo(9.5, 0); sh.lineTo(-9.5, 0); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 14.6, bevelEnabled: false }), std(roof, { roughness: 0.7 })); rf.position.set(0, 11, -7.3); g.add(rf);
    const door = box(3, 5.6, 0.3, std(shade(roof))); door.position.set(0, 2.8, 6.55); g.add(door);
    for (const sx of [-5, 5]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: winT })); w.position.set(sx, 6.4, 6.56); g.add(w); }
    const ch = box(1.8, 4, 1.8, std("#c96a4a")); ch.position.set(4.5, 15, -2); g.add(ch);
    g.rotation.y = a + Math.PI; add(g, x, 0, z, "house"); W.houses.push({ g, x, z, a }); return g; };
  function shade(c) { return c; }
  for (const [d, w, rf] of houses) house(d, w, rf);
  // trees + fences (far decor)
  const treeAt = (x, z, s = 1) => { const g = new THREE.Group(); const t = cyl(0.8 * s, 1.0 * s, 6 * s, std("#8a5a2a"), 10); t.position.y = 3 * s; g.add(t); for (let j = 0; j < 3; j++) { const b = sph((4.2 - j * 0.8) * s, std(["#4fc23a", "#6cd84a", "#3fae32"][j], { roughness: 0.9 }), 14); b.position.set((j - 1) * 1.6 * s, (7.5 + j * 2.4) * s, ((j * 7) % 3 - 1) * 1.2 * s); g.add(b); } return deco(g, x, 0, z); };
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + 0.12, r = 150 + (i * 37) % 60; const x = Math.sin(a) * r, z = Math.cos(a) * r; if (z < -120 && Math.abs(x) < 140) continue; treeAt(x, z, 1 + (i % 3) * 0.25); }
  for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = 560 + (i * 53) % 110; treeAt(Math.sin(a) * r, Math.cos(a) * r, 1.6 + (i % 4) * 0.4); }
  // ---- named places (built as part of the ring) ----
  W.hexHouse = W.houses[3]; W.neighHouse = W.houses[4]; W.jailH = W.houses[8];
  // jail: bars + a JAIL sign on house 8 (grey)
  { const h = W.jailH, g = new THREE.Group(); const fr = box(7, 6, 0.5, std("#5a5f6a")); fr.position.set(0, 4.6, 0); g.add(fr); const hole = box(5.4, 4.4, 0.6, std("#2a2a30")); hole.position.set(0, 4.6, 0.02); g.add(hole);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.8), new THREE.MeshBasicMaterial({ map: signT([["JAIL", "#ffffff", 150]], "#2a2a30", "#ffd23f", 384, 128) })); s.position.set(0, 9.0, 0.3); g.add(s);
    g.position.set(0, 0, 6.6); h.g.add(g); W.jailBars = g;
    const g2 = new THREE.Group(); for (let i = 0; i < 7; i++) { const b = cyl(0.12, 0.12, 6.4, std("#c9ccd6", { metalness: 0.7, roughness: 0.3 }), 8); b.position.set(-3.9 + i * 1.3, 3.2, 0); g2.add(b); }
    for (const yy of [0.3, 6.3]) { const rl = box(8.0, 0.3, 0.3, std("#9aa0ac", { metalness: 0.6 })); rl.position.set(0, yy, 0); g2.add(rl); } for (const sx of [-1, 1]) { const sd = box(0.3, 6.4, 2.6, std("#9aa0ac")); sd.position.set(sx * 4.0, 3.2, -1.3); g2.add(sd); }
    g2.position.set(0, 0, 9.6); h.g.add(g2); }
  // Hex's house: a round bush in front (the bounce) + a giant tomato
  const hh = W.hexHouse, toward = (h, d) => [h.x - Math.sin(h.a) * d, h.z - Math.cos(h.a) * d];
  { const [x, z] = toward(hh, 16); const g = new THREE.Group(); for (let j = 0; j < 5; j++) { const b = sph(2.4 + (j % 2) * 0.6, std(["#3fae32", "#4fc23a", "#5ad04a"][j % 3], { roughness: 0.95 }), 16); b.position.set((j - 2) * 1.5, 2.2 + (j % 2) * 0.8, (j % 3 - 1) * 0.8); g.add(b); } W.bush = add(g, x - 3, 0, z, "bush"); W.bushP = [x - 3, z]; }
  // the neighbour's elephant: its head + trunk out of his front window; his doghouse in the yard
  const nh = W.neighHouse; W.dogP = toward(nh, 18);
  { const g = new THREE.Group(), wm = std("#e85a5a"), WH = 5.6, D = 6.4, Wd = 7;
    const fl = box(Wd, 0.4, D, std("#c98d4c")); fl.position.y = 0.2; fl.userData.ground = true; g.add(fl);
    const bk = box(Wd, WH, 0.35, wm); bk.position.set(0, 0.4 + WH / 2, -D / 2 + 0.17); g.add(bk);
    for (const sx of [-1, 1]) { const sw = box(0.35, WH, D, wm); sw.position.set(sx * (Wd / 2 - 0.17), 0.4 + WH / 2, 0); g.add(sw); const fr = box(1.4, WH, 0.35, wm); fr.position.set(sx * (Wd / 2 - 0.7), 0.4 + WH / 2, D / 2 - 0.17); g.add(fr); }
    const tp = box(Wd, 0.9, 0.35, wm); tp.position.set(0, 0.4 + WH - 0.45, D / 2 - 0.17); g.add(tp); const inn = box(Wd - 0.8, WH - 0.2, 0.1, std("#4a2a20")); inn.position.set(0, 0.4 + WH / 2, -D / 2 + 0.4); g.add(inn);
    const sh = new THREE.Shape(); sh.moveTo(-Wd / 2 - 0.6, 0); sh.lineTo(0, 3.0); sh.lineTo(Wd / 2 + 0.6, 0); sh.lineTo(-Wd / 2 - 0.6, 0);
    const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: D + 0.6, bevelEnabled: false }), std("#2f6fd6")); rf.position.set(0, 0.4 + WH, -D / 2 - 0.3); g.add(rf);
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.8), new THREE.MeshBasicMaterial({ map: signT([["DAVE", "#2a2a30", 90]], "#ffffff", "#2a2a30", 256, 72) })); nm.position.set(0, 0.4 + WH - 0.45, D / 2 + 0.02); g.add(nm);
    g.rotation.y = nh.a + Math.PI; W.doghouse = add(g, W.dogP[0], 0, W.dogP[1], "doghouse"); }
  const gray = std("#9aa0ac", { roughness: 0.85 }), gray2 = std("#868c98", { roughness: 0.85 });
  const elephant = () => { const g = new THREE.Group(); const body = box(9, 7.5, 13, gray); body.position.y = 7.2; g.add(body);
    for (const [sx, sz] of [[-3, -4.5], [3, -4.5], [-3, 4.5], [3, 4.5]]) { const l = cyl(1.5, 1.6, 4.2, gray2, 12); l.position.set(sx, 2.1, sz); g.add(l); const toe = box(3.2, 0.5, 0.6, std("#e8e4dc")); toe.position.set(sx, 0.3, sz + 1.3); g.add(toe); }
    const head = new THREE.Group(); head.position.set(0, 9.0, 7.0); g.add(head); const hb = box(6.5, 6.2, 5, gray); head.add(hb);
    for (const s of [-1, 1]) { const ear = box(0.5, 6, 5, std("#a8aeb8")); ear.position.set(s * 4.2, 0.4, -1.0); ear.rotation.y = s * 0.5; head.add(ear); const eye = sph(0.5, std("#ffffff"), 10); eye.position.set(s * 1.7, 1.2, 2.55); head.add(eye); const pu = sph(0.3, std("#1c1c22"), 10); pu.position.set(s * 1.7, 1.2, 2.85); head.add(pu); }
    const tr = []; let par = head, y0 = -1.4; for (let i = 0; i < 4; i++) { const seg = new THREE.Group(); seg.position.set(0, y0, i === 0 ? 2.6 : 0); par.add(seg); const m = cyl(1.0 - i * 0.15, 1.1 - i * 0.15, 1.55, gray2, 10); m.position.y = -0.78; seg.add(m); tr.push(seg); par = seg; y0 = -1.55; }
    const tail = cyl(0.2, 0.2, 3, gray2, 6); tail.position.set(0, 6.5, -7.2); tail.rotation.x = 0.4; g.add(tail);
    g.userData.head = head; g.userData.trunk = tr; return g; };
  W.ele = elephant(); W.ele.visible = false; room.add(shadowed(W.ele)); named(W.ele, "elephant");
  W.eleHead = (() => { const e = elephant(); const hd = e.userData.head; e.remove(hd); hd.position.set(0, 0, 0); const g = new THREE.Group(); g.add(hd); g.userData.trunk = e.userData.trunk; return g; })();
  W.eleHead.scale.setScalar(0.62); W.eleHead.position.set(-5, 6.2, 7.6); nh.g.add(hide(shadowed(W.eleHead)));
  // the steamroller (Dad's): yellow body, a big front drum, a seat + canopy. Its origin = the ground under the seat, facing +z.
  W.roller = (() => { const g = new THREE.Group(), y = std("#ffcf2f", { roughness: 0.5 }), dk = std("#2a2a30", { roughness: 0.6 });
    const drum = cyl(2.6, 2.6, 8, std("#8a909c", { metalness: 0.5, roughness: 0.4 }), 28); drum.rotation.z = HP; drum.position.set(0, 2.6, 6.5); g.add(drum); g.userData.drum = drum;
    const yoke = box(9, 1.4, 3.6, y); yoke.position.set(0, 5.4, 6.5); g.add(yoke);
    const bodyM = box(6, 2.4, 9, y); bodyM.position.set(0, 2.9, -1.2); g.add(bodyM); const ped = box(0.5, 1.4, 0.5, std("#2a2a30")); ped.position.set(0, 4.8, -0.55); g.add(ped); const eng = box(5.4, 2.6, 4, y); eng.position.set(0, 6.6, -3.6); g.add(eng);
    for (const s of [-1, 1]) { const w = cyl(2.0, 2.0, 1.4, dk, 20); w.rotation.z = HP; w.position.set(s * 3.6, 2.0, -3.8); g.add(w); }
    const seat = box(2.4, 0.6, 2.2, std("#2a2a30")); seat.position.set(0, 5.8, 0.6); g.add(seat); const back = box(2.4, 2.0, 0.4, std("#2a2a30")); back.position.set(0, 7.0, -1.05); g.add(back);
    const wheel = cyl(0.9, 0.9, 0.2, dk, 16); wheel.rotation.x = 1.25; wheel.position.set(0, 6.3, 3.4); g.add(wheel);
    for (const [sx, sz] of [[-2.6, -1.8], [2.6, -1.8], [-2.6, 3.4], [2.6, 3.4]]) { const p = box(0.25, 6.2, 0.25, dk); p.position.set(sx, 9.0, sz); g.add(p); }
    const roof = box(6.2, 0.4, 6.0, std("#e0243f")); roof.position.set(0, 12.2, 0.8); g.add(roof);
    g.userData.seatTop = 6.1; return shadowed(named(g, "steamroller")); })(); W.roller.visible = false; room.add(W.roller);
  // a car with a SOLD sign (Dad sold it)
  W.car = (() => { const g = new THREE.Group(); const b = box(6.4, 2.4, 12, std("#2fb2ff", { roughness: 0.35 })); b.position.y = 2.0; g.add(b); const t = box(5.8, 2.2, 6.4, std("#2fb2ff", { roughness: 0.35 })); t.position.set(0, 4.3, -0.6); g.add(t);
    for (const [sx, sz] of [[-3.1, -3.6], [3.1, -3.6], [-3.1, 3.8], [3.1, 3.8]]) { const w = cyl(1.2, 1.2, 0.9, std("#1c1c22"), 16); w.rotation.z = HP; w.position.set(sx, 1.2, sz); g.add(w); }
    const s = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshBasicMaterial({ map: signT([["SOLD!", "#ffffff", 150]], "#e0243f", "#ffffff", 384, 192) })); s.position.set(0, 4.3, 2.72); g.add(s);
    return shadowed(named(g, "car")); })(); W.car.visible = false; room.add(W.car);
  // the hot dog stand + the standing table
  { const g = new THREE.Group(); const c = box(8, 2.6, 4, std("#ffffff")); c.position.y = 1.3; g.add(c); const st = box(8.2, 0.6, 4.2, std("#e0243f")); st.position.y = 2.9; g.add(st);
    for (const s of [-1, 1]) { const w = cyl(1.0, 1.0, 0.5, std("#1c1c22"), 14); w.rotation.z = HP; w.position.set(s * 3.2, 1.0, 2.2); g.add(w); }
    const pole = cyl(0.15, 0.15, 6, std("#c9ccd6"), 8); pole.position.set(0, 7, 0); g.add(pole); const um = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.8, 16, 1, true), std("#ffd23f", { side: THREE.DoubleSide })); um.position.y = 10.2; g.add(um);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 3.2), new THREE.MeshBasicMaterial({ map: signT([["HOT DOG", "#e0243f", 96], ["= 10 STICKERS", "#2a2a30", 62], ["NO KETCHUP", "#2f6fd6", 62]], "#fff8e0", "#e0243f", 512, 256) })); sg.position.set(0, 1.5, 2.02); sg.scale.setScalar(0.82); g.add(sg);
    W.stand = add(g, -26, 0, 24, "hotdogstand"); }
  add(box(6, 0.4, 3.6, std("#c98d4c")), 30, 2.9, 22, "table"); add(box(0.6, 2.7, 0.6, std("#8a5a2a")), 30, 1.35, 22, "table");
  // Grandma's bench
  { const g = new THREE.Group(); const s = box(5, 0.4, 1.8, std("#c98d4c")); s.position.y = 1.8; g.add(s); const bk = box(5, 1.6, 0.3, std("#c98d4c")); bk.position.set(0, 3.0, -0.85); g.add(bk);
    for (const sx of [-2.2, 2.2]) { const l = box(0.3, 1.8, 1.6, std("#2a2f6a")); l.position.set(sx, 0.9, 0); g.add(l); } W.bench = add(g, 36, 0, -16, "bench"); W.benchTop = 2.0; }
  // the bus (for "as big as a bus") + the prize fry
  W.bus = (() => { const g = new THREE.Group(); const b = box(8.6, 8.4, 34, std("#2f8fff", { roughness: 0.45 })); b.position.y = 5.6; g.add(b);
    const wT = tex(512, 64, (c, w, h) => { c.fillStyle = "#2f8fff"; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = "#8fd4ff"; c.fillRect(8 + i * 63, 8, 52, 48); } });
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(31, 3.2), new THREE.MeshBasicMaterial({ map: wT })); p.position.set(s * 4.32, 7.6, 0); p.rotation.y = s * HP; g.add(p); }
    for (const [sx, sz] of [[-4.3, -11], [4.3, -11], [-4.3, 11], [4.3, 11]]) { const w = cyl(1.6, 1.6, 1, std("#1c1c22"), 16); w.rotation.z = HP; w.position.set(sx, 1.6, sz); g.add(w); }
    const s = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), new THREE.MeshBasicMaterial({ map: signT([["BUS", "#ffffff", 80]], "#2f8fff", "#ffffff", 384, 96) })); s.position.set(0, 9.0, 17.02); g.add(s);
    return shadowed(named(g, "bus")); })(); W.bus.visible = false; room.add(W.bus);

  // ======== FIELDS (tomato rows; states: plants / red mush / brown mush / dirt) ========
  const furT = (c1, c2) => tex(128, 128, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 7, h); for (let i = 0; i < 80; i++) { g.fillStyle = c2; g.fillRect((i * 37) % w, (i * 53) % h, 5, 5); } }, [26, 40]);
  W.fieldT = { dirt: furT("#b8854a", "#9a6a38"), red: furT("#d42a1c", "#b01810"), brown: furT("#8a4a24", "#6e3a1a") };
  W.fields = [];
  const field = (x0, x1, z0, z1) => { const g = new THREE.Group(); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); const w = x1 - x0, d = z1 - z0;
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: W.fieldT.dirt, roughness: 1 })); gm.rotation.x = -HP; gm.position.y = 0.05; gm.receiveShadow = true; gm.userData.ground = true; g.add(gm);
    const pos = []; for (let x = -w / 2 + 5; x < w / 2 - 4; x += 9) for (let z = -d / 2 + 4; z < d / 2 - 3; z += 6.5) pos.push([x, z]);
    const leaf = new THREE.InstancedMesh(new THREE.SphereGeometry(1.7, 10, 8), std("#3fae32", { roughness: 0.9 }), pos.length), tom = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 12, 8), std("#e8261c", { roughness: 0.35 }), pos.length * 4);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new V3();
    pos.forEach(([x, z], i) => { M.compose(new V3(x, 2.0, z), Q, S.set(1.1, 1.3 + 0.2 * (i % 3), 1.1)); leaf.setMatrixAt(i, M);
      for (let j = 0; j < 4; j++) { const a = j * 1.57 + i; M.compose(new V3(x + Math.cos(a) * 1.5, 1.4 + (j % 2) * 1.3, z + Math.sin(a) * 1.5), Q, S.set(1, 1, 1)); tom.setMatrixAt(i * 4 + j, M); } });
    leaf.castShadow = tom.castShadow = true; g.add(leaf, tom); for (const m of [leaf, tom]) { m.userData.nd = "hide"; m.userData.ndDraw = true; }
    room.add(g); const F = { g, gm, plants: [leaf, tom], x0, x1, z0, z1 }; W.fields.push(F); return F; };
  W.fW = field(-360, -150, -200, 150); W.fE = field(150, 360, -120, 170); W.fN = field(-150, -40, -180, -110);
  for (const F of W.fields) for (const [a, b, c, d] of [[F.x0, F.z0, F.x1, F.z0], [F.x0, F.z1, F.x1, F.z1]]) { const n = Math.floor((c - a) / 5); for (let i = 0; i <= n; i++) { const p = box(0.4, 2.4, 0.4, std("#ffffff")); deco(p, a + i * 5, 1.2, b); } const r = box(c - a, 0.35, 0.25, std("#ffffff")); deco(r, (a + c) / 2, 1.8, b); }
  board(9, 3.2, signT([["TOMATOES", "#e0243f", 80], ["SQUASH 'EM!", "#2a2a30", 60]]), -150, 0, 140, -0.6, true);

  // ======== THE BOTTLE (glass, ketchup inside, a label) + the stairs + the deck ========
  const bot = new THREE.Group(); bot.position.set(BOT.x, 0, BOT.z); K("bottle").add(bot); W.bot = bot;
  const prof = [[0, 0.5], [BOT.r, 0.5], [BOT.r, BOT.body], [BOT.nr, BOT.sh], [BOT.nr, BOT.top - 1.2], [BOT.nr + 1.2, BOT.top]].map(([r, y]) => new THREE.Vector2(r, y));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide }));
  glass.userData.name = "bottle"; bot.add(glass);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(BOT.nr + 0.6, 0.9, 10, 64), new THREE.MeshStandardMaterial({ color: "#f4fbff", roughness: 0.08, transparent: true, opacity: 0.55 })); lip.rotation.x = HP; lip.position.set(BOT.x, BOT.top, BOT.z); lip.userData.name = "lip"; K("lip").add(lip);
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(7, 170), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.35, depthWrite: false })); shine.position.set(-28, 100, 41); shine.rotation.y = -0.6; bot.add(hide(shine));
  const ketM = std("#c80c14", { roughness: 0.85, emissive: "#6a0006", emissiveIntensity: 0.55 });
  W.ketBody = cyl(BOT.r - 1.2, BOT.r - 1.2, 1, ketM, 64); W.ketSh = cyl(BOT.nr - 1.0, BOT.r - 1.2, BOT.sh - BOT.body, ketM, 64); W.ketSh.position.y = (BOT.body + BOT.sh) / 2; W.ketNeck = cyl(BOT.nr - 0.2, BOT.nr - 0.2, 1, ketM, 48);
  for (const m of [W.ketBody, W.ketSh, W.ketNeck]) { m.userData.name = "ketchup"; bot.add(m); }
  W.setLevel = (L) => { const b = Math.min(L, BOT.body) - 1; W.ketBody.scale.y = b; W.ketBody.position.y = 1 + b / 2; W.ketSh.visible = L >= BOT.sh; W.ketNeck.visible = L > BOT.sh; const n = Math.max(0.01, L - BOT.sh); W.ketNeck.scale.y = n; W.ketNeck.position.y = BOT.sh + n / 2; };
  const labT = tex(1024, 256, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#2fb22f"; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 22, w, 22);
    for (const cx of [w * 0.25, w * 0.75]) { txt(g, "KETCHUP", cx, h * 0.5, 120, "#e0243f"); g.fillStyle = "#e0243f"; g.beginPath(); g.arc(cx - 230, h * 0.5, 34, 0, TAU); g.fill(); g.fillStyle = "#2fb22f"; g.fillRect(cx - 236, h * 0.5 - 46, 12, 18); } });
  labT.wrapS = THREE.RepeatWrapping; const label = new THREE.Mesh(new THREE.CylinderGeometry(BOT.r + 0.5, BOT.r + 0.5, 70, 64, 1, true), std("#ffffff", { map: labT, roughness: 0.6 })); label.position.y = 105; label.rotation.y = -0.4; bot.add(hide(label));
  const fullT = tex(256, 96, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); txt(g, "FULL", w / 2, h / 2 + 4, 76, "#2fb22f"); });
  W.fullLine = new THREE.Mesh(new THREE.TorusGeometry(BOT.nr - 0.12, 0.14, 6, 64), std("#ffffff", { roughness: 0.4, emissive: "#ffffff", emissiveIntensity: 0.3 })); W.fullLine.rotation.x = HP; W.fullLine.position.y = 288.4; bot.add(hide(W.fullLine));
  const fs = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.98), new THREE.MeshBasicMaterial({ map: fullT, transparent: true })); fs.position.set(0, 289.0, -BOT.nr + 0.32); bot.add(hide(fs));
  W.streak = box(0.5, 2.6, 0.12, std("#c80c14", { roughness: 0.2, emissive: "#6a0006", emissiveIntensity: 0.4 })); W.streak.position.set(-BOT.nr + 0.3, 289.2, 1.6); W.streak.rotation.y = HP; W.streak.visible = false; bot.add(hide(W.streak));
  W.cap = (() => { const g = new THREE.Group(); const c = cyl(23, 23, 18, std("#e0243f", { roughness: 0.4 }), 40); c.position.y = 9; g.add(c); for (let i = 0; i < 24; i++) { const r = box(1.2, 16, 1.2, std("#c01818")); const a = i / 24 * TAU; r.position.set(Math.cos(a) * 23.2, 9, Math.sin(a) * 23.2); g.add(r); } return g; })();
  W.cap.rotation.z = 1.2; deco(W.cap, -78, 18, -258);
  W.soup = (() => { const g = new THREE.Group(); const c = cyl(1.6, 1.6, 3.2, std("#ffffff", { roughness: 0.4 }), 20); g.add(c); const b = cyl(1.62, 1.62, 1.6, std("#e0243f", { roughness: 0.4 }), 20); g.add(b); return g; })();
  { const lt = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: signT([["SOUP", "#ffffff", 120]], "#e0243f", "#e0243f", 256, 128) })); lt.position.set(0, 0, 1.64); W.soup.add(lt); W.soup.scale.setScalar(1.3); }
  W.soup.position.set(-23.2, 151, 41.2); W.soup.rotation.set(0, -0.51, 0.45); bot.add(hide(W.soup));
  // the stairs: one solid visible stair mesh (decor) + every step as an invisible box the gate checks (feet + support)
  { const sh = new THREE.Shape(); sh.moveTo(ST.x0, 0); for (let k = 0; k < ST.n; k++) { sh.lineTo(ST.x0 + k * ST.run, (k + 1) * ST.rise); sh.lineTo(ST.x0 + (k + 1) * ST.run, (k + 1) * ST.rise); }
    sh.lineTo(ST.x0 + ST.n * ST.run, DK.y - 4); sh.lineTo(ST.x0 + 8, 0); sh.lineTo(ST.x0, 0);
    const stT = tex(64, 64, (g, w, h) => { g.fillStyle = "#d9a060"; g.fillRect(0, 0, w, h); g.fillStyle = "#c08848"; g.fillRect(0, 0, w, 6); });
    const sm3 = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: ST.z1 - ST.z0, bevelEnabled: false, steps: 1 }), std("#d9a060", { roughness: 0.85 })); sm3.position.z = ST.z0; room.add(hide(shadowed(sm3)));
    for (let i = 0; i < 44; i++) { const x = ST.x0 + 8 + i * 12, top = stepTop(x) - 4; if (top < 2) continue; const p = box(1.2, top, 1.2, std("#a87040")); deco(p, x, top / 2, (ST.z0 + ST.z1) / 2); }
    for (const zz of [ST.z0 - 0.15, ST.z1 + 0.15]) { const len = Math.hypot(ST.n * ST.run, DK.y); const rl = box(len, 0.3, 0.3, std("#ffffff")); rl.rotation.z = Math.atan2(DK.y, ST.n * ST.run); deco(rl, (ST.x0 + ST.x0 + ST.n * ST.run) / 2, DK.y / 2 + 3.2, zz); }
    const inv = new THREE.MeshBasicMaterial({ visible: false }); W.steps = [];
    for (let k = 0; k < ST.n; k++) { const s = box(ST.run, ST.rise, ST.z1 - ST.z0, inv); s.position.set(ST.x0 + (k + 0.5) * ST.run, (k + 0.5) * ST.rise, (ST.z0 + ST.z1) / 2); s.userData.name = "stairs"; s.userData.ground = true; s.castShadow = false; K("stairs").add(s); W.steps.push(s); }
    board(10, 3.6, signT([["900 STAIRS", "#e0243f", 96], ["TO THE TOP", "#2a2a30", 56]]), ST.x0 - 4, 0, ST.z1 + 9, -0.25, true); }
  // the deck round the mouth: 4 slabs (a square frame), railings, 4 legs to the ground
  { const t = 1.4, o = DK.out, hI = DK.hole, wood = std("#c98d4c", { roughness: 0.8 }); const mk = (w, d, x, z) => { const s = box(w, t, d, wood); s.userData.ground = true; add(s, BOT.x + x, DK.y - t / 2, BOT.z + z, "deck"); };
    mk(2 * o, o - hI, 0, (o + hI) / 2); mk(2 * o, o - hI, 0, -(o + hI) / 2); mk(o - hI, 2 * hI, (o + hI) / 2, 0); mk(o - hI, 2 * hI, -(o + hI) / 2, 0);
    for (const [x, z, w, d] of [[0, o - 0.3, 2 * o, 0.4], [0, -o + 0.3, 2 * o, 0.4], [o - 0.3, 0, 0.4, 2 * o]]) { const r = box(w, 0.4, d, std("#ffffff")); deco(r, BOT.x + x, DK.y + 3.4, BOT.z + z); }
    for (const [x, z] of [[o - 2, o - 2], [-o + 2, o - 2], [o - 2, -o + 2], [-o + 2, -o + 2]]) { const p = box(2, DK.y - t, 2, std("#a87040")); deco(p, BOT.x + x, (DK.y - t) / 2, BOT.z + z); } }

  // ======== THE GOLDEN TOWER = THE FRY ========
  const fryT = tex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#f2b632"); gr.addColorStop(0.5, "#ffd45a"); gr.addColorStop(1, "#e8a428"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? "rgba(200,120,20,0.35)" : "rgba(255,240,160,0.4)"; g.fillRect((i * 41) % w, (i * 97) % h, 3 + (i % 3) * 3, 40 + (i * 13) % 90); }
    for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(150,80,20,0.55)"; g.beginPath(); g.arc((i * 59) % w, (i * 131) % h, 2 + (i % 3), 0, TAU); g.fill(); } }, [1, 4]);
  const fryM = std("#ffffff", { map: fryT, roughness: 0.55, emissive: "#ffb000", emissiveIntensity: 0 }), fryEnd = std("#c9822a", { roughness: 0.6 });
  const fry = new THREE.Group(); fry.position.set(TOW.x, 0, TOW.z); K("tower").add(fry); W.fry = fry;
  const fbody = box(TOW.hw * 2, TOW.h + TOW.bury - 4, TOW.hw * 2, fryM); fbody.position.y = (TOW.h - TOW.bury - 4) / 2 - 2; fbody.userData.name = "tower"; fry.add(shadowed(fbody)); W.fryM = fryM;
  W.fryTopCap = box(TOW.hw * 2 - 1.5, 4, TOW.hw * 2 - 1.5, fryEnd); W.fryTopCap.position.y = TOW.h - 2; fry.add(shadowed(W.fryTopCap));
  const fbot = box(TOW.hw * 2 - 2, 6, TOW.hw * 2 - 2, fryEnd); fbot.position.y = -TOW.bury + 1; fry.add(hide(fbot));
  // the bitten top (after the crunch): the full top is swapped for a scalloped one
  { const s = new THREE.Shape(); s.moveTo(-TOW.hw, 0); s.lineTo(-TOW.hw, 46); for (let i = 0; i <= 8; i++) { const x = -TOW.hw + i * (TOW.hw * 2 / 8); s.lineTo(x, 30 + 8 * Math.abs(Math.sin(i * 1.4)) - (i > 2 && i < 7 ? 14 : 0)); } s.lineTo(TOW.hw, 0); s.lineTo(-TOW.hw, 0);
    W.fryBit = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: TOW.hw * 2, bevelEnabled: false }), fryM); W.fryBit.position.set(0, TOW.h - 60, -TOW.hw); W.fryBit.visible = false; fry.add(shadowed(W.fryBit)); W.fryTopPart = fbody; }
  // the mayor's office: a window, a door + a little balcony near the top, a flag
  { const g = new THREE.Group(); const wT = tex(128, 128, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#8fd4ff"; c.fillRect(10, 10, w - 20, h - 20); c.fillStyle = "#ffffff"; c.fillRect(w / 2 - 4, 10, 8, h - 20); c.fillRect(10, h / 2 - 4, w - 20, 8); });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: wT })); win.position.set(-5, 6, 0.05); g.add(win); const dr = box(4.2, 7.2, 0.3, std("#e0243f")); dr.position.set(6, 3.6, 0.15); g.add(dr);
    const bal = box(22, 0.8, 5, std("#ffffff")); bal.position.set(0, 0, 2.5); g.add(bal); for (let i = 0; i < 12; i++) { const p = box(0.25, 2.4, 0.25, std("#ffffff")); p.position.set(-10.5 + i * 1.9, 1.6, 4.8); g.add(p); } const rl = box(22, 0.3, 0.3, std("#ffffff")); rl.position.set(0, 2.8, 4.8); g.add(rl);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.4), new THREE.MeshBasicMaterial({ map: signT([["MAYOR", "#e0243f", 120]], "#ffffff", "#e0243f", 384, 96) })); sg.position.set(0, 11.6, 0.06); g.add(sg);
    g.position.set(0, TOW.h - 34, TOW.hw); fry.add(shadowed(named(g, "office"))); W.office = g; W.balY = TOW.h - 34 + 0.4; }
  { const pole = cyl(0.4, 0.4, 22, std("#ffffff"), 8); pole.position.set(0, TOW.h + 11, 0); fry.add(hide(pole)); W.pole = pole; const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshBasicMaterial({ map: signT([["★", "#ffd23f", 150]], "#e0243f", "#e0243f", 128, 96), side: THREE.DoubleSide })); fl.position.set(5.4, TOW.h + 18.5, 0); fry.add(hide(fl)); W.flag = fl; }
  W.fryKet = box(TOW.hw * 2 + 0.6, 46, TOW.hw * 2 + 0.6, std("#d4141c", { roughness: 0.2 })); W.fryKet.position.y = -TOW.bury + 22; W.fryKet.visible = false; fry.add(hide(W.fryKet));
  W.saltOn = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), std("#ffffff", { roughness: 0.3 }), 220); { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < 220; i++) { const side = i % 4, u = ((i * 0.618) % 1) * 2 - 1, y = (i * 37) % (TOW.h - 10) + 4; const p = side === 0 ? [u * TOW.hw, y, TOW.hw + 0.3] : side === 1 ? [u * TOW.hw, y, -TOW.hw - 0.3] : side === 2 ? [TOW.hw + 0.3, y, u * TOW.hw] : [-TOW.hw - 0.3, y, u * TOW.hw]; M.compose(new V3(...p), Q.setFromEuler(E.set(i, i * 2, i * 3)), new V3(1, 1, 1)); W.saltOn.setMatrixAt(i, M); } } fry.add(hide(W.saltOn));
  W.hole = new THREE.Mesh(new THREE.CircleGeometry(20, 24), new THREE.MeshBasicMaterial({ color: 0x3a2412 })); W.hole.rotation.x = -HP; W.hole.position.set(TOW.x, 0.08, TOW.z); W.hole.visible = false; room.add(hide(W.hole));
  // crumbs / salt flakes falling (after the crunch), dirt clods (the pull)
  W.crumbs = []; for (let i = 0; i < 70; i++) { const m = box(2.2 + (i % 3), 1.2, 2.0, std(i % 4 ? "#f2b632" : "#ffffff", { roughness: 0.5 })); m.visible = false; room.add(hide(m)); W.crumbs.push(m); }
  // the prize fry (bus-sized) + the note + the mayo jar
  W.prize = (() => { const g = new THREE.Group(); const b = box(8, 8, 40, fryM.clone()); b.material.map = fryT.clone(); b.material.map.repeat.set(1, 0.3); b.material.map.needsUpdate = true; b.position.y = 4; g.add(b); for (const s of [-1, 1]) { const e = box(7.6, 7.6, 1, fryEnd); e.position.set(0, 4, s * 20.2); g.add(e); } return shadowed(named(g, "prizefry")); })(); W.prize.visible = false; room.add(W.prize);
  W.note = (() => { const t = tex(576, 768, (g, w, h) => { g.fillStyle = "#fffdf4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b8d4ff"; g.lineWidth = 4; for (let y = 90; y < h; y += 70) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); }
      txt(g, "THANKS.", w / 2, 190, 150, "#2a2a30"); txt(g, "GOT ANY", w / 2, 400, 130, "#e0243f"); txt(g, "MAYO?", w / 2, 570, 150, "#e0243f"); });
    const n = new THREE.Mesh(new THREE.BoxGeometry(18, 0.3, 24), [std("#fffdf4"), std("#fffdf4"), new THREE.MeshBasicMaterial({ map: t }), std("#fffdf4"), std("#fffdf4"), std("#fffdf4")]); return shadowed(named(n, "note")); })(); W.note.visible = false; room.add(W.note);
  W.jar = (() => { const g = new THREE.Group(); const gl = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 230, 64, 1, true), new THREE.MeshStandardMaterial({ color: "#eaf6ff", roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide })); gl.position.y = 115; g.add(gl);
    const lid = cyl(66, 66, 26, std("#2f8fff", { roughness: 0.4 }), 48); lid.position.y = 243; g.add(lid); const jT = tex(1024, 256, (c, w, h) => { c.fillStyle = "#fffbe8"; c.fillRect(0, 0, w, h); c.fillStyle = "#2f8fff"; c.fillRect(0, 0, w, 24); c.fillRect(0, h - 24, w, 24); txt(c, "MAYO", w * 0.25, h / 2, 140, "#2f8fff"); txt(c, "MAYO", w * 0.75, h / 2, 140, "#2f8fff"); });
    const lb = new THREE.Mesh(new THREE.CylinderGeometry(70.6, 70.6, 70, 64, 1, true), std("#ffffff", { map: jT, roughness: 0.6 })); lb.position.y = 110; g.add(lb); const bt = cyl(70, 70, 2, new THREE.MeshStandardMaterial({ color: "#eaf6ff", transparent: true, opacity: 0.3 }), 48); bt.position.y = 1; g.add(bt);
    return hide(shadowed(g)); })(); W.jar.position.set(230, 0, -330); W.jar.visible = false; room.add(W.jar);

  // ======== THE GIANT HAND (blocky, a kid's red sleeve), fingers along -y, palm toward +z; scale x9 ========
  { const skin = std("#ecc19b", { roughness: 0.5 }), nail = std("#fff0e4", { roughness: 0.3 }), sleeveM = std("#e0243f", { roughness: 0.7 });
    const hand = new THREE.Group(); W.fing = []; const palm = box(22, 20, 7, skin); palm.position.y = -10; hand.add(palm);
    const sleeve = cyl(9.2, 9.2, 70, sleeveM, 28); sleeve.position.y = 35; hand.add(sleeve); const cuff = cyl(9.6, 9.6, 3.2, std("#ffffff", { roughness: 0.8 }), 28); cuff.position.y = 1.4; hand.add(cuff);
    const mkF = (x, len, y0, wid = 4.7, tilt = 0) => { const p1 = new THREE.Group(); p1.position.set(x, y0, 0); p1.rotation.z = tilt; const s1 = box(wid, len * 0.55, wid * 0.95, skin); s1.position.y = -len * 0.275; p1.add(s1);
      const p2 = new THREE.Group(); p2.position.y = -len * 0.55; p1.add(p2); const s2 = box(wid * 0.92, len * 0.45, wid * 0.88, skin); s2.position.y = -len * 0.225; p2.add(s2); const nl = box(wid * 0.72, len * 0.16, 0.5, nail); nl.position.set(0, -len * 0.30, wid * 0.46); p2.add(nl);
      const tip = new THREE.Object3D(); tip.position.y = -len * 0.45; p2.add(tip); hand.add(p1); const F = { p1, p2, tip, base: tilt }; W.fing.push(F); return F; };
    W.idx = mkF(-7.5, 17, -20); W.mid = mkF(-2.5, 19, -20); W.rng = mkF(2.5, 17.5, -20); W.pnk = mkF(7.4, 14, -20, 4.2);
    { const p1 = new THREE.Group(); p1.position.set(11.4, -6, 0); p1.rotation.z = 0.9; const s1 = box(5.2, 9, 5, skin); s1.position.y = -4.5; p1.add(s1); const p2 = new THREE.Group(); p2.position.y = -9; p1.add(p2); const s2 = box(4.8, 7.5, 4.6, skin); s2.position.y = -3.7; p2.add(s2); const tip = new THREE.Object3D(); tip.position.y = -7.5; p2.add(tip); hand.add(p1); W.thumb = { p1, p2, tip, base: 0.9, thumb: true }; W.fing.push(W.thumb); }
    hand.scale.setScalar(9); const hg = new THREE.Group(); hg.add(hand); hide(shadowed(hg)); hg.visible = false; room.add(hg); W.hg = hg; W.hand = hand;
    W.curl = (c, spread = 0) => { for (const F of W.fing) { const sgn = F.thumb ? 1 : -1; F.p1.rotation.x = sgn * c * (F.thumb ? 0.6 : 1.15); F.p2.rotation.x = sgn * c * (F.thumb ? 0.8 : 1.35); if (!F.thumb) F.p1.rotation.z = F.base + spread * ([-1, -0.3, 0.3, 1][W.fing.indexOf(F)] || 0); } }; }

  // ======== STEVE (a pea-sized tomato with big cartoon eyes) ========
  W.steve = (() => { const g = new THREE.Group(); const b = sph(0.3, std("#e8261c", { roughness: 0.3 }), 24); b.position.y = 0.3; g.add(b); W.steveBody = b;
    for (let i = 0; i < 5; i++) { const l = box(0.06, 0.03, 0.2, std("#2fb22f")); const a = i / 5 * TAU; l.position.set(Math.cos(a) * 0.08, 0.6, Math.sin(a) * 0.08); l.rotation.y = -a; g.add(l); } const stem = cyl(0.025, 0.03, 0.1, std("#2f8a2f"), 6); stem.position.y = 0.64; g.add(stem);
    const eyes = new THREE.Group(); eyes.position.set(0, 0.36, 0.22); g.add(eyes); W.steveEyes = eyes; W.stevePup = [];
    for (const s of [-1, 1]) { const e = sph(0.1, std("#ffffff", { roughness: 0.2 }), 14); e.position.set(s * 0.1, 0, 0); e.scale.z = 0.6; eyes.add(e); const p = sph(0.055, std("#1c1c22", { roughness: 0.2 }), 12); p.position.set(s * 0.1, -0.01, 0.06); eyes.add(p); W.stevePup.push(p); const hl = sph(0.018, std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.5 }), 8); hl.position.set(s * 0.1 + 0.025, 0.025, 0.085); eyes.add(hl); }
    W.steveShut = new THREE.Group(); for (const s of [-1, 1]) { const c = box(0.15, 0.025, 0.02, std("#1c1c22")); c.position.set(s * 0.1, 0.36, 0.29); W.steveShut.add(c); } g.add(W.steveShut);
    W.steveBrows = new THREE.Group(); for (const s of [-1, 1]) { const c = box(0.13, 0.03, 0.02, std("#1c1c22")); c.position.set(s * 0.1, 0.5, 0.25); c.rotation.z = s * -0.45; W.steveBrows.add(c); } g.add(W.steveBrows);
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.userData.name = "steve"; } }); return g; })(); W.steve.visible = false; room.add(W.steve);
  W.drop = sph(0.16, std("#d4141c", { roughness: 0.2 }), 14); W.drop.scale.y = 1.5; W.drop.visible = false; room.add(hide(W.drop));
  W.splats = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(1, 10), std("#c8141a", { roughness: 0.95, emissive: "#5a0004", emissiveIntensity: 0.4 })); s.rotation.x = -HP; s.visible = false; room.add(hide(s)); W.splats.push(s); }
  W.bigTom = sph(2.2, std("#e8261c", { roughness: 0.3 }), 28); W.bigTom.scale.y = 0.86; named(W.bigTom, "bigtomato"); W.bigTom.visible = false; room.add(shadowed(W.bigTom));
  W.tub = (() => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.8, 2.0, 28, 1, true), std("#c98d4c", { side: THREE.DoubleSide })); t.position.y = 1.0; g.add(t); const r = cyl(2.95, 2.95, 0.2, std("#d42a1c", { roughness: 0.25 }), 28); r.position.y = 0.9; g.add(r);
    for (let i = 0; i < 9; i++) { const tm = sph(0.55, std("#e8261c", { roughness: 0.35 }), 10); const a = i * 0.7; tm.position.set(Math.cos(a) * (1 + (i % 3) * 0.6), 1.1, Math.sin(a) * (1 + (i % 3) * 0.6)); g.add(tm); } return g; })(); W.tub.visible = false; room.add(hide(shadowed(W.tub)));
  W.cal = (() => { const t = tex(256, 320, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0243f"; g.fillRect(0, 0, w, 90); txt(g, "JANUARY", w / 2, 46, 58); txt(g, "1996", w / 2, 190, 110, "#2a2a30"); g.strokeStyle = "rgba(120,120,130,0.6)"; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(w, 0); g.lineTo(w - 60 - i * 6, 30 + i * 22); g.stroke(); } });
    const p = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4, 0.1), [std("#ffffff"), std("#ffffff"), std("#ffffff"), std("#ffffff"), new THREE.MeshBasicMaterial({ map: t }), std("#ffffff")]); b.position.y = 6; p.add(b); const post = box(0.3, 4.2, 0.3, std("#8a5a2a")); post.position.set(0, 2.1, -0.2); p.add(post); return p; })(); W.cal.visible = false; room.add(hide(shadowed(W.cal)));
  W.plaque = board(8, 5, signT([["WHEN IT'S FULL", "#2a2a30", 64], ["THE SKY GIVES", "#e0243f", 64], ["A PRIZE", "#e0243f", 80]], "#fff8e0", "#e0243f", 512, 320), -30, 0, -238, 0.3, true);

  // ======== INTERIORS (far away): the mayor's crunchy office, Hex's room ========
  { const g = new THREE.Group(); g.position.set(OX, 0, OZ); room.add(g); const fl = new THREE.Mesh(new THREE.BoxGeometry(30, 1, 24), std("#ffffff", { map: fryT, roughness: 0.6 })); fl.position.y = -0.5; fl.userData.ground = true; fl.userData.name = "officefloor"; g.add(fl);
    for (const [w, d, x, z] of [[30, 1, 0, -12], [1, 24, -15, 0], [1, 24, 15, 0]]) { const wl = box(w, 16, d, std("#ffd45a", { map: fryT, roughness: 0.6 })); wl.position.set(x, 8, z); g.add(shadowed(wl)); }
    const desk = box(8, 3.4, 3.6, std("#8a5a2a")); desk.position.set(-6, 1.7, -7); g.add(shadowed(named(desk, "desk"))); const flag = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.2), new THREE.MeshBasicMaterial({ map: signT([["MAYOR", "#e0243f", 120]], "#ffffff", "#e0243f", 384, 160) })); flag.position.set(-6, 10, -11.4); g.add(flag);
    const wv = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: "#9fdcff" })); wv.position.set(7, 9, -11.4); g.add(wv); W.officeG = g; }
  { const g = new THREE.Group(); g.position.set(OX + 200, 0, OZ); room.add(g); const flT = tex(128, 128, (c, w, h) => { c.fillStyle = "#e0b478"; c.fillRect(0, 0, w, h); c.fillStyle = "#c9985a"; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 3); }, [6, 6]);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(30, 1, 24), std("#ffffff", { map: flT })); fl.position.y = -0.5; fl.userData.ground = true; g.add(fl);
    const wpT = tex(128, 128, (c, w, h) => { c.fillStyle = "#bfe0ff"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc((i * 43) % w, (i * 71) % h, 5, 0, TAU); c.fill(); } }, [4, 2]);
    for (const [w, d, x, z] of [[30, 1, 0, -12], [1, 24, -15, 0]]) { const wl = box(w, 16, d, std("#ffffff", { map: wpT })); wl.position.set(x, 8, z); g.add(shadowed(wl)); }
    const dr = new THREE.Group(); const body = box(7, 2.4, 4, std("#ff8f3a", { roughness: 0.6 })); body.position.y = 1.2; dr.add(body); const drawer = box(6.2, 0.9, 4.2, std("#ffb070")); drawer.position.set(0, 2.15, 1.6); dr.add(drawer);
    for (const [w, d, x, z] of [[6.2, 0.25, 0, 3.58], [6.2, 0.25, 0, -0.38], [0.25, 4.2, -2.98, 1.6], [0.25, 4.2, 2.98, 1.6]]) { const r = box(w, 0.5, d, std("#ffb070")); r.position.set(x, 2.85, z); dr.add(r); }
    for (let i = 0; i < 7; i++) { const s = box(1.3 + (i % 2) * 0.3, 0.3, 0.8, std(["#ff6f9c", "#2f8fff", "#ffd23f", "#2fd67a", "#b58cff"][i % 5], { roughness: 0.95 })); s.position.set(-2.1 + (i % 4) * 1.35, 2.75, 0.5 + (i % 3) * 0.75 + (i > 3 ? 0.4 : 0)); s.rotation.y = i * 0.4; dr.add(s); }
    const lamp = cyl(0.7, 0.9, 1.4, std("#ffd23f", { emissive: "#ffcf2f", emissiveIntensity: 0.6 }), 16); lamp.position.set(2.4, 3.1, -1.2); dr.add(lamp); dr.position.set(-6, 0, -9); g.add(shadowed(named(dr, "dresser"))); W.drawerTop = 2.6; W.drawerP = [OX + 200 - 6 + 1.2, OZ - 9 + 2.6];
    const win = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ map: tex(256, 192, (c, w, h) => { c.fillStyle = "#1b2650"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; for (let i = 0; i < 30; i++) c.fillRect((i * 67) % w, (i * 43) % h, 3, 3); c.fillStyle = "#fff4c2"; c.beginPath(); c.arc(190, 50, 26, 0, TAU); c.fill(); c.strokeStyle = "#ffffff"; c.lineWidth = 10; c.strokeRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.fillRect(w / 2 - 4, 0, 8, h); }) }));
    win.position.set(5, 9, -11.4); g.add(win); W.roomG = g; }

  // held props (H.hold: the origin = bottom of the grip, grip along +y, grip mesh userData.grip)
  const held = (fn) => { const g = new THREE.Group(); fn(g); g.visible = false; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); room.parent.add(g); return g; };
  const bucket = () => held((g) => { const gr = box(0.16, 0.42, 0.16, std("#8a909c", { metalness: 0.5 })); gr.position.y = 0.21; gr.userData.grip = true; g.add(gr);
    const hb = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 6, 20, Math.PI), std("#8a909c", { metalness: 0.5 })); hb.position.y = -0.5; hb.rotation.z = 0; g.add(hb);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.52, 1.0, 20, 1, true), std("#e8eef6", { metalness: 0.3, roughness: 0.4, side: THREE.DoubleSide })); b.position.y = -1.0; g.add(b); const k = cyl(0.62, 0.62, 0.06, std("#d4141c", { roughness: 0.2 }), 20); k.position.y = -0.58; g.add(k);
    const bot2 = cyl(0.52, 0.52, 0.05, std("#e8eef6"), 20); bot2.position.y = -1.48; g.add(bot2); const dr = box(0.1, 0.45, 0.1, std("#d4141c", { roughness: 0.2 })); dr.position.set(0.5, -0.8, 0.3); g.add(dr); });
  W.buckets = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => bucket());
  W.cup = held((g) => { const gr = box(0.22, 0.4, 0.22, std("#ffffff")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr); const c = cyl(0.2, 0.15, 0.32, std("#ffffff", { roughness: 0.3 }), 14); c.position.y = 0.58; g.add(c); const k = cyl(0.17, 0.17, 0.03, std("#d4141c"), 14); k.position.y = 0.66; g.add(k); });
  W.can = held((g) => { const gr = cyl(0.32, 0.32, 0.9, std("#ffffff", { roughness: 0.3 }), 16); gr.position.y = 0.45; gr.userData.grip = true; g.add(gr); const lb = cyl(0.33, 0.33, 0.5, std("#e0243f", { roughness: 0.4 }), 16); lb.position.y = 0.45; lb.userData.grip = true; g.add(lb);
    const lt = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.3), new THREE.MeshBasicMaterial({ map: signT([["SOUP", "#ffffff", 120]], "#e0243f", "#e0243f", 256, 128) })); lt.position.set(0, 0.45, 0.34); g.add(lt); });
  W.mega = held((g) => { const gr = box(0.2, 0.5, 0.2, std("#2a2a30")); gr.position.y = 0.25; gr.userData.grip = true; g.add(gr); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.18, 1.4, 16, 1, true), std("#ffffff", { side: THREE.DoubleSide })); c.rotation.x = HP; c.position.set(0, 0.6, 0.6); g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 6, 20), std("#e0243f")); r.position.set(0, 0.6, 1.3); g.add(r); });
  W.dog = held((g) => { const gr = box(0.2, 0.4, 0.2, std("#e0a040")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr); const bun = cyl(0.26, 0.26, 1.8, std("#e0a040", { roughness: 0.6 }), 12); bun.rotation.z = HP; bun.position.set(0.7, 0.55, 0); g.add(bun); const sg = cyl(0.17, 0.17, 2.0, std("#c0502a", { roughness: 0.4 }), 12); sg.rotation.z = HP; sg.position.set(0.7, 0.8, 0); g.add(sg); });
  W.fries = [0, 1, 2].map(() => held((g) => { const gr = box(0.24, 0.4, 0.24, std("#e0243f")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.18, 0.9, 12, 1, true), std("#e0243f", { side: THREE.DoubleSide })); c.position.y = 0.85; g.add(c); for (let i = 0; i < 7; i++) { const fr = box(0.1, 0.8, 0.1, std("#ffd45a")); fr.position.set(Math.cos(i) * 0.2, 1.4, Math.sin(i * 1.3) * 0.2); fr.rotation.set(i * 0.1, 0, (i - 3) * 0.08); g.add(fr); } }));
  W.sheet = held((g) => { const gr = box(0.2, 0.4, 0.2, std("#ffffff")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr); const t = tex(256, 256, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { c.fillStyle = "#ffd23f"; c.save(); c.translate(48 + (i % 3) * 80, 48 + Math.floor(i / 3) * 80); c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 32, a = k / 10 * TAU - HP; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.restore(); } });
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 0.04), [std("#ffffff"), std("#ffffff"), std("#ffffff"), std("#ffffff"), new THREE.MeshBasicMaterial({ map: t }), std("#ffffff")]); s.position.set(0, 1.0, 0.2); g.add(s); });
  return W;
}

export function shot(f, A) {
  if (f >= END) { if (B) { B.room.visible = false; B.tops.forEach((g) => (g.visible = false)); for (const k of ["cup", "can", "mega", "dog", "sheet"]) B[k].visible = false; for (const b of [...B.buckets, ...B.fries]) b.visible = false; } return endEp(A); }
  const { CH, placeChar, POSES, addPose, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, V3 = THREE.Vector3;
  H.lamps(false); B.room.visible = true; B.tops.forEach((g) => (g.visible = true));
  for (const k of CAST) { CH[k].root.visible = false; CH[k].root.scale.setScalar(1); }
  for (const k of ["cup", "can", "mega", "dog", "sheet"]) B[k].visible = false; for (const b of [...B.buckets, ...B.fries]) b.visible = false;
  for (const k of ["ele", "roller", "car", "bus", "prize", "note", "jar", "steve", "drop", "bigTom", "tub", "cal"]) B[k].visible = false; B.hole.visible = f >= 3012 && !(f >= 3279 && f < 3345);
  B.hg.visible = false; B.tongue.visible = false; B.tongue.scale.set(1, 1, 1); B.tongue.position.set(0, -0.3, 0.62); B.tongue.rotation.x = 0.35; B.star.visible = false; B.salt.visible = false; B.fryKet.visible = false; B.fryBit.visible = false; B.fryTopPart.visible = true; B.fryTopCap.visible = true; B.office.visible = true;
  for (const s of B.splats) s.visible = false; for (const c of B.crumbs) c.visible = false;
  B.fry.position.set(TOW.x, 0, TOW.z); B.fry.rotation.set(0, 0, 0); B.eleHead.visible = true; B.burger.visible = B.cupBig.visible = f >= 3141;
  B.table.material.map = f >= 3141 ? B.clothT : B.grassFar; B.fryM.emissiveIntensity = 0; B.streak.visible = false; B.fry.visible = f < 3216 || (f >= 3279 && f < 3387);
  B.fryTopPart.scale.y = 1; B.fryTopPart.position.y = (TOW.h - TOW.bury - 4) / 2 - 2; B.pole.visible = B.flag.visible = true;
  for (const c of B.crumbs) c.scale.setScalar(1); for (const c of B.clouds) c.visible = true; B.ele.rotation.set(0, 0, 0); B.ele.userData.trunk.forEach((t) => (t.rotation.x = 0));
  B.stevePup.forEach((q, i) => q.position.set(i ? 0.1 : -0.1, -0.01, 0.06)); B.bigTom.scale.set(1, 0.86, 1); B.bell.rotation.z = 0;
  for (const c of B.clouds) c.position.copy(c.userData.base);
  for (const F of B.fields) { F.gm.material.map = B.fieldT.dirt; F.plants.forEach((p) => (p.visible = true)); }
  B.steve.scale.set(1, 1, 1); B.steve.rotation.set(0, 0, 0); B.steveEyes.visible = true; B.steveShut.visible = false; B.steveBrows.visible = false; B.steveEyes.scale.set(1, 1, 1);
  const LV0 = 176, LV1 = 286.5, LV2 = 288.0, LVF = 288.45;   // bottle level: 300 years in / last week / one drop short / full (the FULL line at 288.4)
  B.setLevel(f < 1924 ? LV0 : f < 2271 ? LV1 : f < 2848 ? LV2 : LVF);
  const k01 = (a, b) => cl((f - a) / (b - a));
  const P = (x, y, z) => [PX + x, y, PZ + z];
  const grade = (e = 1.12) => { S.grade = { expo: e, sat: 1.2, vig: 0.12, tint: [1, 1, 1] }; };
  const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [PX + pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.1, drift: o.drift ?? 0, blur: o.blur, fovTo: o.fovTo, rise: o.rise }); H.mood("day"); grade(o.expo); if (o.fog) S.fog = o.fog; };
  const path = (a, b, p0, p1, l0, l1, fov0, fov1 = fov0, o = {}) => { const k = (o.ease ?? sm)(k01(a, b)); cam(f, f + 1, L3(p0, p1, k), L3(l0, l1, k), lerp(fov0, fov1, k), { push: 0, drift: 0, blur: o.blur, fog: o.fog, expo: o.expo, shake: o.shake }); };
  const set = (cx, cz, r, sun = [30, 80, 40]) => { S.look = "day"; S.sunFrom = sun; S.motion = false; S.center = [PX + cx, 0, PZ + cz]; S.shadowR = r; S.fog = [500, 2600]; };
  const put = (key, x, y, z, ry, pose, face, o = {}) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, o.noBlink ? 0 : H.blink(key.length * 7 + 5), o.mouth || null); c.root.visible = true; if (o.feet !== false) H.feet(c, y); return c; };
  const idle = (extra = {}) => addPose(POSES.idle(f), extra);
  const walk = (ph, amt = 1, extra = {}) => addPose(POSES.walk(ph, amt), extra);
  const run = (ph, extra = {}) => addPose(POSES.walk(ph, 1.45), { shLX: 0, shRX: 0, ...extra, waistX: 0.18 });
  const hold = (prop, key, side = "R") => { H.hold(prop, CH[key], key, side); prop.visible = true; return prop; };
  const bk = (i, key, side = "R") => hold(B.buckets[i], key, side);
  const CARRY = { shRZ: 0.32, elR: -0.12 }, CARRYL = { shLZ: -0.32, elL: -0.12 }, UPCARRY = { shRZ: 0.36, shRX: -0.45, elR: -0.9 };
  const stomp = (t, k = 0) => { const u = Math.max(0, Math.sin(t * 0.32 + k)), v = Math.max(0, -Math.sin(t * 0.32 + k)); return { hipLX: -1.05 * u, knL: 1.5 * u, anL: 0.3 * u, hipRX: -1.05 * v, knR: 1.5 * v, anR: 0.3 * v, shLZ: -0.5, shRZ: 0.5, shLX: -0.5, shRX: -0.5, elL: -1.3, elR: -1.3, waistX: 0.08, bob: 0.1 * (u + v) }; };
  const SHRUG = { shLZ: -0.55, shRZ: 0.55, shLX: -0.35, shRX: -0.35, elL: -1.5, elR: -1.5, neckX: -0.32 };
  const LOOKUP = { neckX: -0.55 };
  const PALM = { shRX: -1.05, shRZ: -0.28, elR: -1.25, neckX: 0.32 }, PALM2 = { shRX: -0.8, shRZ: -0.22, elR: -0.5, neckX: 0.4 };
  const ARMS = { shLX: -0.55, shRX: -0.55, shLZ: 0.62, shRZ: -0.62, elL: -1.95, elR: -1.95 };   // arms crossed
  const splat = (i, x, z, r = 1.2) => { const s = B.splats[i]; s.visible = true; s.position.set(x, 0.07, z); s.scale.setScalar(r); };
  const steveAt = (x, y, z, ry = 0) => { B.steve.visible = true; B.steve.position.set(x - PX, y, z - PZ); B.steve.rotation.y = ry; H.actor(B.steve); };
  // Steve on top of the fist (the hand's world box: works for any arm pose)
  const steveTop = (key, dy = 0.02) => { const c = CH[key]; c.root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(c.R.wr), x = (bb.min.x + bb.max.x) / 2, z = (bb.min.z + bb.max.z) / 2; steveAt(x, bb.max.y + dy, z, c.root.rotation.y); return new V3(x, bb.max.y + dy, z); };
  // a two-shot: Steve (in the hand) + the holder's whole face, the camera d in front of their midpoint
  const twoShot = (a, b, key, w, ry, d, fov, o = {}) => { const hp = CH[key].headG.getWorldPosition(new V3()), m = [(w.x + hp.x) / 2 - PX, (w.y + hp.y) / 2 + 0.15, (w.z + hp.z) / 2 - PZ]; cam(a, b, [m[0] + Math.sin(ry) * d, m[1] + 0.2, m[2] + Math.cos(ry) * d], m, fov, o); };
  const steveOn = (key, dy = 0.17) => { const c = CH[key]; c.root.updateMatrixWorld(true); const w = c.R.wr.localToWorld(new V3(0, -0.45, 0.05)); steveAt(w.x, w.y + dy, w.z, c.root.rotation.y); return w; };
  const steveLook = (dx, dy) => { for (const p of B.stevePup) { p.position.x = Math.sign(p.position.x || 1) * 0.1 + dx * 0.035; p.position.y = -0.01 + dy * 0.035; } };
  const steveBlink = (k) => { B.steveEyes.scale.y = (f + k) % 70 > 66 ? 0.15 : 1; };
  const front2 = (x, z, ry, d, lat = 0) => [x + Math.sin(ry) * d + Math.cos(ry) * lat, z + Math.cos(ry) * d - Math.sin(ry) * lat];
  // a camera in front of someone facing ry: d away, lat sideways, at height y, looking at (x, ly, z)
  const camAt = (a, b, x, z, ry, d, lat, y, ly, fov, o = {}) => { const [cx, cz] = front2(x, z, ry, d, lat); cam(a, b, [cx, y, cz], [x, ly, z], fov, o); };
  const rollerAt = (x, z, ry, drum = 0) => { const r = B.roller; r.visible = true; r.position.set(x, 0.05, z); r.rotation.y = ry; H.actor(r); r.updateMatrixWorld(true); return r; };
  const rl = (r, lx, ly, lz) => { const v = r.localToWorld(new V3(lx, ly, lz)); return [v.x - PX, v.y, v.z - PZ]; };
  const driver = (r, face, extra = {}) => { const seat = rl(r, 0, 6.1, 0.4); put("dad", seat[0], seat[1] - 2.0 + 0.5, seat[2], r.rotation.y, addPose(POSES.sit(), { shRX: -1.2, shLX: -1.2, elL: -0.6, elR: -0.6, ...extra }), face, { feet: false }); };
  const FX = TOW.x, FZ = TOW.z, BX = BOT.x, BZ = BOT.z;
  // the giant hand: the middle fingertip lands on `tip` (room coords); rot = [rx, ry, rz]; c = finger curl
  const handAt = (tip, rot, c = 0.2, spread = 0.1) => { const hg = B.hg; hg.visible = true; hg.rotation.order = "YXZ"; hg.rotation.set(rot[0], rot[1], rot[2]); hg.position.set(0, 0, 0); B.curl(c, spread); hg.updateMatrixWorld(true);
    const tp = B.mid.tip.getWorldPosition(new V3()); hg.position.set(tip[0] - (tp.x - PX), tip[1] - tp.y, tip[2] - (tp.z - PZ)); hg.updateMatrixWorld(true); };
  const grip = (lift, dx = 0, dz = 0, tilt = 0) => { B.fry.position.set(FX + dx, lift, FZ + dz); B.fry.rotation.set(0, 0, tilt); handAt([FX + dx - 6, TOW.h + lift - 20, FZ + dz - TOW.hw - 2], [0.12, 0, tilt], 0.42, 0.06); };
  // houses' doors: where people stand in front of them
  const front = (h, d) => [h.x - Math.sin(h.a) * d, h.z - Math.cos(h.a) * d, h.a + Math.PI];

  // ======================= 0-247: THE BOTTLE =======================
  // 1 (0-35) FRAME 0: Hex close + centred, eyes wide, a dripping bucket of ketchup; behind him the bottle (left) and the GOLDEN TOWER (right) = the twist, in the very first shot.
  if (f < 36) { set(50, -120, 30); const c = put("hex", 50, 0, -116, 0, idle(CARRY), "shock"); bk(0, "hex");
    cam(0, 35, [50, 1.7, -108.9], [50, 5.0, -116], 52, { push: 0.1, blur: 0.15 }); return S; }
  // 2 (36-81) "...bottle as tall as a mountain.": a fast pull-back + rise: the whole bottle over a tiny town
  if (f < 82) { set(0, -200, 380); put("hex", 50, 0, -116, 0, idle(CARRY), "shock"); bk(0, "hex");
    path(36, 81, [49, 6, -104], [160, 120, 260], [50, 20, -150], [10, 150, -280], 50, 54, { ease: (x) => 1 - (1 - x) ** 3, blur: 0.6 }); return S; }
  // 3 (82-135) "We've been filling it for 300 years.": a queue with buckets on the stairs, the sign
  if (f < 136) { set(-550, -290, 90); ["e3", "e1", "e7", "e4", "e2"].forEach((k, i) => { const x = stepX(1 + i * 2); put(k, x, stepTop(x), -300, HP, idle(UPCARRY), i % 2 ? "worried" : "smile"); bk(i, k); });
    cam(82, 135, [-579, 18, -273], [-560, 6.0, -300], 50, { push: 0.06, drift: 0 }); return S; }
  // 4 (136-204) "The day it's full, the sky gives us a prize.": the plaque, then a tilt up into the bright sky over the bottle
  if (f < 172) { set(-30, -238, 40); cam(136, 171, [-22.6, 3.6, -219.5], [-30, 3.8, -238], 44, { push: 0.15 }); return S; }
  if (f < 205) { set(0, -300, 300); path(172, 204, [-60, 30, -120], [-60, 40, -120], [0, 180, -300], [20, 620, -380], 52, 56, { blur: 0.4 }); return S; }
  // 5 (205-246) "Nobody knows what the prize is.": three townspeople look up and shrug
  if (f < 247) { set(10, 10, 30); put("e5", 8.4, 0, 8.6, 0.3, idle({ ...SHRUG }), "suspicious"); put("e6", 12, 0, 6, -0.1, idle({ ...SHRUG }), "worried"); put("e7", 15.6, 0, 9, -0.4, idle({ ...SHRUG }), "suspicious");
    cam(205, 246, [12, 4.4, 31], [12, 5.0, 7.5], 46, { push: 0.07 }); return S; }

  // ======================= 247-410: THE 1996 GUY =======================
  const TUB = [-160, 0, 160];
  if (f < 362) { set(TUB[0], TUB[2], 30); B.tub.visible = true; B.tub.position.set(TUB[0], 0, TUB[2]);
    if (f < 313) { // 6 "See that guy? He started squashing tomatoes at breakfast.": an old man with a knee-long beard stomping in a tub, breakfast on a stool beside him
      put("beard", TUB[0], 1.05, TUB[2], 0.2, idle(stomp(f)), "smile");
      B.cal.visible = true; B.cal.position.set(TUB[0] + 5, 0, TUB[2] - 2); B.cal.rotation.y = -0.4;
      cam(247, 312, [TUB[0] + 2, 5.2, TUB[2] + 13], [TUB[0], 4.6, TUB[2]], 46, { push: 0.14, drift: 1 }); return S; }
    // 7 (313-361) "In 1996.": the calendar on its post, cobwebs; the old man still stomping behind it
    put("beard", TUB[0], 1.05, TUB[2], 0.2, idle(stomp(f)), "smile");
    B.cal.visible = true; B.cal.position.set(TUB[0] + 5, 0, TUB[2] - 2); B.cal.rotation.y = -0.4;
    cam(313, 361, [TUB[0] + 8.4, 6.2, TUB[2] + 5.0], [TUB[0] + 5.0, 6.0, TUB[2] - 2], 40, { push: 0.16, blur: 1.2 }); return S; }
  // 8 (362-409) "He's filled one cup.": he holds up a tiny cup, so proud
  if (f < 410) { set(TUB[0], TUB[2], 30); B.tub.visible = true; B.tub.position.set(TUB[0], 0, TUB[2]); put("beard", TUB[0], 1.05, TUB[2], 0.2, idle({ shRX: -2.5, shRZ: -0.25, elR: -0.4, neckX: -0.15 }), "laugh"); hold(B.cup, "beard");
    cam(362, 409, [TUB[0] + 2.2, 5.0, TUB[2] + 9.5], [TUB[0] + 0.6, 5.6, TUB[2]], 44, { push: 0.12 }); return S; }

  // ======================= 410-640: HEX + HOW IT WORKS =======================
  // 9 (410-462) "My name is Hex, and in our town,": Hex, medium shot, centred, facing the lens, talking; the plaza behind
  if (f < 463) { set(0, 10, 40); put("hex", 2, 0, 14, 0.05, idle({ shRZ: 0.1 }), "grin", { mouth: talk(f) });
    cam(410, 462, [2.4, 5.0, 22.5], [2, 4.0, 14], 46, { push: 0.1 }); return S; }
  // 10 (463-496) "everybody makes ketchup.": the whole town stomping in the east field (wide, low)
  if (f < 497) { set(220, 20, 80); ["e1", "e2", "e3", "e4", "e5", "e6"].forEach((k, i) => { const r = Math.floor(i / 3), x = 203.5 + (i % 3) * 6.5 + r * 4, z = 8 + r * 9; put(k, x, 0.05, z, 0.3 - (i % 3) * 0.3, idle(stomp(f, i)), i % 2 ? "laugh" : "grin"); splat(i, x + 0.6, z + 0.8, 1.3); });
    B.fE.plants.forEach((p) => (p.visible = false)); B.fE.gm.material.map = B.fieldT.red;
    cam(463, 496, [213.5, 27, 52], [213.5, 0, 8], 50, { push: 0.05, drift: 0 }); return S; }
  // 11 (497-524) "Here's how it works.": Hex walks along the field, pointing at it
  if (f < 525) { set(-150, 40, 40); const z = lerp(46, 40, k01(497, 524)); put("hex", -142, 0, z, Math.PI * 0.85, walk(f * 0.3, 0.8, { shRX: -1.3, elR: -0.1 }), "smug");
    cam(497, 524, [-131, 4.8, z - 8], [-142, 4.4, z], 46, { push: 0.1, drift: 1.2 }); return S; }
  // 12 (525-552) "You grow a tomato,": one plant pops up, the tomatoes swell
  if (f < 553) { set(-150, 40, 30); const k = sm(k01(525, 545)); B.bigTom.visible = true; B.bigTom.scale.set(0.2 + 0.8 * k, (0.2 + 0.8 * k) * 0.86, 0.2 + 0.8 * k); B.bigTom.position.set(-152, 2.2 * (0.2 + 0.8 * k) * 0.86, 30); H.actor(B.bigTom);
    cam(525, 552, [-152, 3.4, 39], [-152, 2.0, 30], 40, { push: 0.15 }); return S; }
  // 13 (553-574) "you squash it,": a sneaker comes down, SPLAT
  if (f < 575) { set(-150, 40, 30); const k = sm(k01(553, 561)), up = 1 - k; put("hex", -152.9, 0, 30.5, HP, idle({ hipLX: -1.2 * up, knL: 1.5 * up, anL: 0.3 * up, shLZ: -0.3, shRZ: 0.3 }), "grin", { feet: false }); H.feet(CH.hex, 0);
    if (f < 561) { B.bigTom.visible = true; B.bigTom.scale.set(1, 0.86, 1); B.bigTom.position.set(-151.4, 1.9, 30.5); H.actor(B.bigTom); }
    else { splat(0, -151.4, 30.5, 2.9); splat(1, -149.4, 29.2, 1.0); splat(2, -149.8, 32.2, 0.8); splat(3, -152.6, 33.0, 0.7); }
    cam(553, 574, [-144.6, 3.0, 38.6], [-151.6, 2.6, 30.5], 48, { push: 0.08, shake: f >= 561 && f < 569 ? 0.25 : 0 }); return S; }
  // 14 (575-640) "and you carry it up 900 stairs.": the stairs, a long line of people with buckets going up and up
  if (f < 641) { set(-520, -300, 140); const kk = k01(575, 640); ["e5", "e8", "e6", "e3"].forEach((k, i) => { const x = stepX(3 + i * 4 + Math.min(2, Math.floor(kk * 3))); put(k, x, stepTop(x), -300 + (i % 2 ? 1.2 : -1.2), HP, idle({ ...UPCARRY, bob: 0.05 * Math.sin(f * 0.2 + i) }), "worried"); bk(i, k); });
    cam(575, 640, [-593, 15, -262], [-562, 4, -294], 54, { push: 0.04, drift: 0.5, rise: 3 }); return S; }
  // 15 (641-681) "Every bucket gets you a sticker.": at the top a clerk slaps a gold star on a sweaty worker
  if (f < 682) { set(-36, -300, 30); put("vend", -38.85, DK.y, -300.95, 1.6, idle({ shRX: -0.7, shRZ: -0.75, elR: -0.5 }), "grin"); hold(B.sheet, "vend", "R");
    put("e2", -36.75, DK.y, -303.65, 0.15, idle(CARRY), "laugh"); bk(1, "e2"); B.star.visible = f > 660;
    cam(641, 681, [-24.2, DK.y + 5.5, -292.0], [-37.5, DK.y + 3.9, -302.7], 46, { push: 0.05 }); return S; }
  // 16 (682-744) "10 stickers buys a hot dog, with no ketchup.": the hot dog stand + its sign; the vendor hands over a plain hot dog
  if (f < 745) { set(-26, 24, 30); put("vend", -31.3, 0, 26.8, 0.55, idle({ shRX: -1.2, elR: -0.3 }), "smile"); hold(B.dog, "vend"); put("e2", -21.6, 0, 27.2, -0.55, idle({ shRX: -0.6, elR: -0.8 }), "sad"); B.star.visible = true;
    cam(682, 744, [-26.4, 7.0, 58], [-26.4, 3.8, 24], 50, { push: 0.1, drift: 0 }); return S; }
  // 17 (745-801) "Nobody in this town has ever tasted ketchup.": a family at the standing table with dry fries, sad, deadpan
  if (f < 802) { set(30, 22, 30); [["e4", 26.0, 0, "sad"], ["e6", 30, 0, "teary"], ["e7", 34.0, 0, "sad"]].forEach(([k, x, ry, fc], i) => { put(k, x, 0, 18.9, ry, idle({ shRX: -0.75, elR: -1.05 }), fc); hold(B.fries[i], k); });
    cam(745, 801, [30, 6.8, 46], [30, 3.4, 19], 46, { push: 0.1 }); return S; }

  // ======================= 802-1020: MOM + DAD =======================
  const [hdx, hdz, hdry] = front(B.hexHouse, 33);
  // 18 (802-851) "My dad sold our car for a steamroller.": Dad proud on his steamroller, the car with a SOLD sign
  if (f < 825) { set(hdx, hdz, 40); B.car.visible = true; B.car.position.set(hdx, 0, hdz); B.car.rotation.y = hdry + 0.6; H.actor(B.car);
    const [cx, cz] = front2(hdx, hdz, hdry + 0.6, 3.0, 6.0); put("dad", cx, 0, cz, hdry + 0.6 - 0.25, idle({ shRX: -1.6, elR: -1.3, shLZ: -0.2 }), "laugh");
    { const [mx, mz] = front2(hdx, hdz, hdry + 0.6, 1.8, 2.7); camAt(802, 824, mx, mz, hdry + 0.6, 27, 0, 6.4, 3.6, 46, { push: 0.06 }); }; return S; }
  if (f < 852) { set(hdx, hdz, 40); const r = rollerAt(hdx, hdz, hdry + 0.5); driver(r, "laugh", { shRX: -2.6, elR: -0.3 });
    const cp = rl(r, 6.5, 9.2, 13.5), lk = rl(r, 0, 8.0, 0.6); cam(825, 851, cp, lk, 46, { push: 0.1, drift: 1.2 }); return S; }
  // 19 (852-872) "He drives it to work.": the steamroller rolling down the road past the office, Dad with his briefcase face
  if (f < 873) { set(190, 0, 50); const x = lerp(140, 152, k01(852, 872)); const r = rollerAt(x, 0, HP, f * 0.15); driver(r, "smug");
    cam(852, 872, [x + 13, 9.4, 10], [x + 0.5, 8.4, 0], 48, { push: 0.08 }); return S; }
  // 20 (873-917) "Mom isn't talking to him.": Mom, arms crossed, turned away; Dad behind her, sheepish
  if (f < 918) { set(hdx, hdz, 30); put("mom", hdx, 0, hdz, hdry - 0.45, idle(ARMS), "angry"); const [dx, dz] = front2(hdx, hdz, hdry, -4.2, -2.0); put("dad", dx, 0, dz, hdry + 0.5, idle({ shRX: -0.4, shLX: -0.4, neckX: 0.15 }), "worried");
    camAt(873, 917, hdx, hdz, hdry, 12.5, -0.8, 5.4, 3.9, 46, { push: 0.1 }); return S; }
  // 21 (918-988) "Mom squashes with her bare hands, like she's mad at someone.": Mom squeezing tomatoes in her fists, juice flying, so angry
  if (f < 989) { set(-160, 60, 30); const sq = Math.sin(f * 0.6); put("mom", -160, 0.05, 60, 0.3, idle({ shLX: -1.25, shRX: -1.25, shLZ: 0.25, shRZ: -0.25, elL: -0.7 + 0.25 * sq, elR: -0.7 - 0.25 * sq, waistX: 0.12 }), "angry");
    splat(0, -159.4, 61.6, 1.6); splat(1, -161, 62.4, 1.0); splat(2, -158.6, 62.8, 0.8);
    cam(918, 988, [-158, 5.2, 71], [-160, 4.6, 60], 44, { push: 0.12, shake: 0.06 }); return S; }
  // 22 (989-1019) "It's Dad.": Mom glares over her shoulder; Dad on the steamroller in the back waves, tiny
  if (f < 1020) { set(-160, 60, 60); put("mom", -160, 0.05, 60, 0.3, idle({ shLX: -1.0, shRX: -1.0, elL: -0.8, elR: -0.8, neckY: -0.35 }), "angry");
    const [rx, rz] = front2(-160, 60, 0.3, -22, 6.5); const r = rollerAt(rx, rz, 0.3 + 0.25); driver(r, "worried", { shRX: -2.6, elR: -0.3 });
    camAt(989, 1019, -160, 60, 0.3, 10.5, -2.6, 5.6, 4.6, 46, { push: 0.08 }); return S; }

  // ======================= 1020-1305: THE NEIGHBOUR, LOPEZ =======================
  // 23 (1020-1081) "My neighbor bought an elephant to sit on his tomatoes.": the elephant sits, SPLAT, the neighbour cheers
  if (f < 1082) { set(250, 120, 50); B.fE.plants.forEach((p) => (p.visible = false)); B.fE.gm.material.map = B.fieldT.red; const sit = sm(k01(1030, 1050));
    B.ele.visible = true; B.ele.position.set(250, 0.05 + 3.4 * sit, 118); B.ele.rotation.set(-0.42 * sit, 0.6, 0); H.actor(B.ele); splat(0, 252, 113, 5); splat(1, 246, 116, 2.4);
    put("neigh", 259.6, 0.05, 124.6, -0.75, idle(POSES.cheer(f)), "laugh");
    cam(1020, 1081, [272, 8, 150], [252, 6.5, 118], 46, { push: 0.1, shake: f > 1048 && f < 1056 ? 0.3 : 0 }); return S; }
  // 24 (1082-1161) "Now the elephant lives in his house, and he lives in the doghouse.": the elephant's head out of his window; he sits in the doghouse with a mug
  if (f < 1162) { const [dx, dz] = B.dogP, dry = B.neighHouse.a + Math.PI; set(dx, dz, 40); const [nx, nz] = front2(dx, dz, dry, 0.2);
    put("neigh", nx, 0.4 - 1.65 + 0.22, nz, dry, addPose(A.bedSit, { shRX: -0.8, elR: -1.4 }), "sad", { feet: false });
    B.eleHead.userData.trunk.forEach((s, i) => (s.rotation.x = 0.25 * Math.sin(f * 0.12 + i)));
    camAt(1082, 1161, dx, dz, dry, 17, 4.5, 6.2, 4.6, 48, { push: 0.1, drift: -1.2 }); return S; }
  // 25 (1162-1194) "And people cheat.": Lopez sneaking, looking both ways, a can behind his back
  if (f < 1195) { set(-120, -250, 30); put("lopez", -116, 0, -256, 0.9, walk(f * 0.22, 0.6, { shLX: 0.3, shLZ: -0.75, elL: -0.2, neckY: 0.5 * Math.sin(f * 0.12) }), "suspicious"); hold(B.can, "lopez", "L");
    cam(1162, 1194, [-110, 4.4, -246], [-116, 4.4, -256], 44, { push: 0.12 }); return S; }
  // 26 (1195-1241) "Mr. Lopez poured in tomato soup.": he tips the can into a ketchup bucket; the SOUP label reads
  if (f < 1242) { set(-120, -250, 30); put("lopez", -118, 0, -254, 0.6, idle({ shRX: -1.6, shRZ: -0.4, elR: -0.6, wrR: 1.2 * sm(k01(1205, 1222)) }), "smug"); hold(B.can, "lopez");
    B.buckets[0].visible = true; B.buckets[0].position.set(-116.4 + PX, 1.5, -251.4); B.buckets[0].rotation.set(0, 0, 0); H.actor(B.buckets[0]);
    cam(1195, 1241, [-112.6, 3.8, -246.2], [-117, 3.0, -252.4], 42, { push: 0.12 }); return S; }
  // 27 (1242-1265) "He's in jail.": behind the bars, deadpan
  if (f < 1266) { const h = B.jailH; set(h.x, h.z, 30); const [jx0, jz0] = front(h, 7.6), jx = jx0 - Math.cos(h.a) * 0.65, jz = jz0 + Math.sin(h.a) * 0.65; put("lopez", jx, 0, jz, h.a + Math.PI, idle(ARMS), "sad");
    const [cx, cz] = front(h, 17); cam(1242, 1265, [cx, 5.2, cz], [jx, 4.2, jz], 42, { push: 0.12 }); return S; }
  // 28 (1266-1306) "The soup's still in there.": a close-up through the glass: a soup can stuck in the ketchup, forever
  if (f < 1307) { set(0, -280, 80); cam(1266, 1306, [-30.4, 152.6, -246.4], [-23.8, 151, -258.6], 40, { push: 0.15, blur: 0.5 }); return S; }

  // ======================= 1307-1555: THE MAYOR, GRANDMA =======================
  // 29 (1307-1362) "Our mayor works at the top of the Golden Tower.": a tilt up the tower to the mayor waving from his balcony
  if (f < 1363) { set(FX, FZ, 60); const by = B.balY; put("mayor", FX + 2, by, FZ + TOW.hw + 2.2, 0, idle(POSES.wave(f)), "laugh");
    path(1307, 1348, [FX + 30, 30, FZ + 120], [FX + 14, by + 6, FZ + 34], [FX, 60, FZ], [FX + 2, by + 3.6, FZ + TOW.hw + 2], 50, 46, { blur: 0.5, ease: (x) => 1 - (1 - x) ** 3 }); return S; }
  // 30 (1363-1419) "When he walks, the floor goes crunch.": inside his office, every step cracks the golden floor, crumbs pop up
  if (f < 1420) { set(OX, OZ, 30); const x = lerp(4, -2, k01(1363, 1419)); put("mayor", OX + x, 0, OZ - 2, -HP + 0.3, walk(f * 0.28, 0.9), "smug");
    for (let i = 0; i < 6; i++) { const c = B.crumbs[i]; const t = ((f * 0.07 + i / 6) % 1); c.visible = true; c.scale.setScalar(0.18); c.position.set(OX + x + (i - 3) * 0.3, 0.2 + 1.6 * t * (1 - t) * 2, OZ - 2 + (i % 2) * 0.6); }
    cam(1363, 1419, [OX + x - 2, 3.4, OZ + 9], [OX + x, 2.2, OZ - 2], 44, { push: 0.1 }); return S; }
  // 31 (1420-1454) "Grandma doesn't squash.": Grandma on her bench knitting while the town stomps behind her
  if (f < 1455) { set(36, -16, 40); const bt = B.bench; put("gran", 36, B.benchTop - 2.0 + 0.3, -16.1, 0, addPose(POSES.sit(), { shLX: -0.9, shRX: -0.9, elL: -1.2, elR: -1.2, shLZ: 0.3, shRZ: -0.3, neckX: 0.2 }), "smug", { feet: false });
    
    cam(1420, 1454, [37, 4.6, -4.5], [36, 3.6, -16], 46, { push: 0.12 }); return S; }
  // 32 (1455-1512) "Every Sunday, she licks the Golden Tower.": Grandma at the foot of the tower, tongue out, a SUNDAY sign
  if (f < 1513) { set(FX, FZ + 20, 30); const z = FZ + TOW.hw - 2, gx = FX + TOW.hw + 2.25; put("gran", gx, 0, z, -Math.PI / 2 + 0.35, idle({ waistX: 0.14, neckX: -0.1 }), "laugh"); B.tongue.visible = true; B.tongue.scale.set(1.7, 1.8, 5); B.tongue.position.set(0, -0.3, 1.3); B.tongue.rotation.x = 0.12;
    cam(1455, 1512, [gx - 0.75, 3.6, z + 11], [gx - 0.75, 3.3, z], 44, { push: 0.1 }); return S; }
  // 33 (1513-1555) "She says it tastes like the beach.": Grandma turns to us, dreamy, salt crumbs on her lips
  if (f < 1556) { set(FX, FZ + 20, 30); const z = FZ + TOW.hw + 3.6; put("gran", FX - 3, 0, z, 0.25, idle({ shLZ: -0.2, shRZ: 0.2, neckX: -0.1 }), "laugh");
    cam(1513, 1555, [FX - 2.2, 4.8, z + 8.5], [FX - 3, 4.8, z], 44, { push: 0.12 }); return S; }

  // ======================= 1556-1925: HEX + STEVE =======================
  const [hx, hz, hry] = front(B.hexHouse, 24);
  // 34 (1556-1573) "And me?": Hex, close, deadpan
  if (f < 1574) { set(hx, hz, 30); put("hex", hx, 0, hz, hry, idle(), "suspicious"); camAt(1556, 1573, hx, hz, hry, 7.4, 0, 4.9, 4.1, 46, { push: 0.15 }); return S; }
  // 35 (1574-1596) "I'm too light.": Hex stands on a giant tomato, it doesn't even dent; he bobs
  if (f < 1597) { set(hx, hz, 30); B.bigTom.visible = true; B.bigTom.scale.set(1, 0.86, 1); B.bigTom.position.set(hx, 1.9, hz); H.actor(B.bigTom); const bob = 0.25 * Math.abs(Math.sin(f * 0.4));
    put("hex", hx, 3.8 + bob, hz, hry, idle({ shLZ: -0.9, shRZ: 0.9, elL: -0.3, elR: -0.3 }), "worried", { feet: false }); H.feet(CH.hex, 3.8 + bob);
    camAt(1574, 1596, hx, hz, hry, 14, 0, 6.4, 5.6, 48, { push: 0.1 }); return S; }
  // 36 (1597-1670) "I jump on a tomato, and it bounces me into a bush.": up, BOING, an arc, head-first into the bush, legs kicking
  if (f < 1671) { set(hx, hz, 40); B.bigTom.visible = true; const sq = f >= 1608 && f < 1614 ? 0.7 : 1; B.bigTom.scale.set(1 / Math.sqrt(sq), 0.86 * sq, 1 / Math.sqrt(sq)); B.bigTom.position.set(hx, 1.9 * sq, hz); H.actor(B.bigTom);
    const [bx2, bz2] = B.bushP; const k = k01(1614, 1648), ap = [lerp(hx, bx2, k), 4.2 + 26 * k * (1 - k) * 1.1 + lerp(0, -0.6, k), lerp(hz, bz2, k)];
    if (f < 1614) { const up = f < 1606 ? 4.6 + 3 * Math.sin(k01(1597, 1606) * Math.PI) : 3.8; put("hex", hx, up, hz, hry, idle({ shLZ: -2.5, shRZ: 2.5 }), "grin", { feet: false }); H.feet(CH.hex, f < 1606 ? up : 3.8 * sq + 0.02); }
    else if (f < 1648) { const c = put("hex", ap[0], ap[1], ap[2], hry + 1.2, idle({ shLZ: -2.6, shRZ: 2.6, hipLX: 0.4, hipRX: -0.4 }), "shock", { feet: false }); c.root.rotation.x = -k * 2.6; }
    else { const c = put("hex", bx2, 8.3, bz2, hry, idle({ hipLX: 0.35 * Math.sin(f * 0.9), hipRX: -0.35 * Math.sin(f * 0.9), shLZ: -0.4, shRZ: 0.4 }), "shock", { feet: false }); c.root.rotation.x = Math.PI; }
    const mx = (hx + bx2) / 2, mz = (hz + bz2) / 2, dl = Math.hypot(bx2 - hx, bz2 - hz) || 1; let px = -(bz2 - hz) / dl, pz = (bx2 - hx) / dl; if (px * (mx - B.hexHouse.x) + pz * (mz - B.hexHouse.z) < 0) { px = -px; pz = -pz; }
    cam(1597, 1670, [mx + px * 33, 7.0, mz + pz * 33], [mx, 6.4, mz], 50, { push: 0.06 }); return S; }
  // 37 (1671-1718) "But I do have one tomato.": Hex sits up out of the bush, opens his hand
  if (f < 1719) { set(hx, hz, 30); put("hex", hx, 0, hz, hry, idle(PALM), "smile"); const w = steveOn("hex"); steveBlink(3);
    { const tx = hx + 0.38 * (w.x - PX - hx), tz = hz + 0.38 * (w.z - PZ - hz); camAt(1671, 1718, tx, tz, hry, 9.0, 0, 5.2, 4.1, 46, { push: 0.12 }); } return S; }
  // 38 (1719-1800) "He's the size of a pea, and his name is Steve.": a macro on Steve: big cartoon eyes, a little leaf hat; he blinks, looks up at us
  if (f < 1801) { set(hx, hz, 20); put("hex", hx, 0, hz, hry, idle(PALM), "smile"); const w = steveOn("hex"); steveBlink(11); steveLook(0, f > 1760 ? 1 : 0);
    { const tx = hx + 0.25 * (w.x - PX - hx), tz = hz + 0.25 * (w.z - PZ - hz); camAt(1719, 1800, tx, tz, hry, 9.2, 0, w.y + 1.15, w.y + 0.4, 40, { push: 0.06, blur: 2 }); } return S; }
  // 39 (1801-1842) "Steve sleeps in my sock drawer.": the open drawer, socks, Steve asleep under a sock blanket, the night lamp
  if (f < 1843) { set(OX + 200, OZ, 20); const [dx, dz] = B.drawerP; steveAt(dx + PX, B.drawerTop + 0.25, dz + PZ); B.steveEyes.visible = false; B.steveShut.visible = true;
    cam(1801, 1842, [dx + 0.6, B.drawerTop + 2.6, dz + 3.4], [dx, B.drawerTop + 0.4, dz], 38, { push: 0.12, blur: 4 }); return S; }
  // 40 (1843-1925) "Every night I tell him, "Nobody's squashing you, Steve."": Hex leans over the drawer, finger up, very serious
  if (f < 1926) { set(OX + 200, OZ, 20); const [dx, dz] = B.drawerP; steveAt(dx + PX, B.drawerTop + 0.25, dz + PZ); B.steveEyes.visible = f > 1885; B.steveShut.visible = f <= 1885;
    put("hex", dx, 0, dz + 3.4, Math.PI, idle({ waistX: 0.2, neckX: 0.3, shRX: -1.5, elR: -0.5 }), "smug", { mouth: f > 1876 ? talk(f) : null });
    cam(1843, 1925, [dx + 4.6, 4.4, dz - 1.4], [dx - 0.2, 3.8, dz + 2.6], 46, { push: 0.1 }); return S; }

  // ======================= 1926-2337: LAST WEEK: THE PUSH =======================
  // 41 (1926-1984) "Last week, the bottle was almost full,": the neck of the bottle: ketchup up near the FULL line
  if (f < 1985) { set(BX, BZ, 80); path(1926, 1984, [BX + 4, 318, BZ + 36], [BX + 2, 304, BZ + 22], [BX, 286, BZ - 12], [BX, 287.4, BZ - 15], 46, 40, { blur: 0.5 }); return S; }
  // 42 (1985-2057) "and the mayor said, "Nobody sleeps until it's full."": the mayor on the stage with a megaphone; the bell swings; the crowd
  if (f < 2058) { set(0, -30, 40); put("mayor", 0, 1.6, -36, 0, idle({ shRX: -1.55, shRZ: -0.15, elR: -0.9, shLZ: -1.0, elL: -0.6 }), "angry", { mouth: talk(f) }); hold(B.mega, "mayor");
    B.bell.rotation.z = 0.35 * Math.sin(f * 0.25); [["e1", -12, -27], ["e2", -9, -29], ["e4", 11, -28], ["e5", 14, -26.5]].forEach(([k, x, z]) => put(k, x, 0, z, Math.PI, idle(LOOKUP), "shock"));
    cam(1985, 2057, [-5.5, 5.6, -22.5], [0, 5.6, -36], 46, { push: 0.12 }); return S; }
  // 43 (2058-2112) "The whole town squashed at once.": a wide over the west field, everyone stomping, red everywhere
  if (f < 2113) { set(-250, 0, 100); B.fW.plants.forEach((p) => (p.visible = false)); B.fW.gm.material.map = B.fieldT.red;
    ["e1", "e2", "e3", "e4", "beard", "gran", "mom", "neigh"].forEach((k, i) => { const r = Math.floor(i / 4), x = -257.5 + (i % 4) * 5 + (r % 2) * 2.5, z = -14 + r * 7.5; put(k, x, 0.05, z, 0.25 - (i % 3) * 0.25, idle(stomp(f, i)), i % 3 ? "laugh" : "angry"); splat(i, x + 0.5, z + 1, 1.4); });
    cam(2058, 2112, [-248.2, 34, 22], [-248.2, 0, -4], 50, { push: 0.04 }); return S; }
  // 44-46 (2113-2169) "Steamrollers, elephants, Mom.": three quick cuts
  if (f < 2137) { set(-230, 40, 40); B.fW.plants.forEach((p) => (p.visible = false)); B.fW.gm.material.map = B.fieldT.red; const x = lerp(-240, -228, k01(2113, 2136));
    B.roller.visible = true; B.roller.position.set(x, 0.05, 40); B.roller.rotation.y = HP; H.actor(B.roller); B.roller.updateMatrixWorld(true); const seat = B.roller.localToWorld(new V3(0, 6.1, 0.4));
    put("dad", seat.x - PX, seat.y - 2.0 + 0.5, seat.z - PZ, HP, addPose(POSES.sit(), { shRX: -1.2, shLX: -1.2, elL: -0.6, elR: -0.6 }), "angry", { feet: false }); for (let i = 0; i < 6; i++) splat(i, x + 8 + i * 2, 38 + (i % 3) * 2, 1.5);
    cam(2113, 2136, [x + 17, 9.2, 50], [x + 1, 7.4, 40], 46, { push: 0.1, shake: 0.12 }); return S; }
  if (f < 2157) { set(-230, -40, 40); B.fW.plants.forEach((p) => (p.visible = false)); B.fW.gm.material.map = B.fieldT.red; const up = Math.abs(Math.sin(f * 0.3));
    B.ele.visible = true; B.ele.position.set(-232, 0.05 + 1.2 * up, -40); B.ele.rotation.set(-0.15 * up, 0.5, 0); H.actor(B.ele); splat(0, -230, -36, 5);
    cam(2137, 2156, [-214, 7, -16], [-232, 6.4, -40], 48, { push: 0.1, shake: up < 0.2 ? 0.3 : 0 }); return S; }
  if (f < 2170) { set(-200, 20, 30); B.fW.plants.forEach((p) => (p.visible = false)); B.fW.gm.material.map = B.fieldT.red; const sq = Math.sin(f * 0.8);
    put("mom", -200, 0.05, 20, 0.2, idle({ shLX: -1.25, shRX: -1.25, shLZ: 0.25, shRZ: -0.25, elL: -0.7 + 0.3 * sq, elR: -0.7 - 0.3 * sq, waistX: 0.15 }), "angry"); splat(0, -199.4, 21.6, 1.8);
    cam(2157, 2169, [-198.5, 5, 28.5], [-200, 4.6, 20], 42, { push: 0.15, shake: 0.08 }); return S; }
  // 47 (2170-2272) "For 3 days, the fields went red, then brown, then dirt.": one high wide over the fields, the sun racing over, the colour changes
  if (f < 2273) { const st = f < 2226 ? "red" : f < 2250 ? "brown" : "dirt"; set(-150, 0, 400, [Math.cos(f * 0.05) * 80, 70, Math.sin(f * 0.05) * 80]);
    for (const F of B.fields) { F.plants.forEach((p) => (p.visible = false)); F.gm.material.map = B.fieldT[st]; }
    path(2170, 2272, [-80, 160, 220], [-60, 150, 200], [-230, 0, -20], [-220, 0, -30], 52, 52, { fog: [800, 2600] }); return S; }
  // 48 (2273-2337) "And the bottle stopped one drop from the top.": a macro at the mouth: the ketchup a hair under the FULL line
  if (f < 2338) { set(BX, BZ, 60); path(2273, 2337, [BX + 1.5, 292.2, BZ - 4], [BX + 0.6, 290.4, BZ - 10], [BX, 288.3, BZ - 19.6], [BX, 288.25, BZ - 19.6], 36, 30, { blur: 2 }); return S; }
  // 49 (2338-2399) "There wasn't a tomato left in town.": dirt fields, the whole town standing in them, empty buckets
  if (f < 2400) { set(-230, 0, 60); for (const F of B.fields) { F.plants.forEach((p) => (p.visible = false)); F.gm.material.map = B.fieldT.dirt; }
    ["e1", "e2", "e3"].forEach((k, i) => { put(k, -238.3 + i * 4.5, 0.05, -2 - (i % 2) * 0.6, 0.08 * (i - 1), idle({ ...CARRY, neckX: 0.25 }), "sad"); bk(i, k); });
    cam(2338, 2399, [-233.8, 6.4, 25], [-233.8, 3.4, -2], 50, { push: 0.08, drift: 0.8 }); return S; }
  // 50 (2400-2423) "Then everybody looked": the whole crowd turns its head to us
  if (f < 2424) { set(-230, 0, 60); for (const F of B.fields) { F.plants.forEach((p) => (p.visible = false)); }
    ["e1", "e2", "e3"].forEach((k, i) => put(k, -238.3 + i * 4.5, 0.05, -2 - (i % 2) * 0.6, 0.08 * (i - 1), idle({ neckY: -0.35 * (i - 1) * sm(k01(2402, 2412)), neckX: -0.05 }), "suspicious"));
    cam(2400, 2423, [-233.8, 6.0, 22], [-233.8, 3.9, -2], 50, { push: 0.06 }); return S; }
  // 51 (2424-2448) "at my pocket.": Hex's jeans pocket: Steve peeks out, eyes wide
  if (f < 2449) { set(-232, 30, 20); const c = put("hex", -232, 0.05, 30, Math.PI, idle(), "worried"); c.root.updateMatrixWorld(true); const pk = c.waist.localToWorld(new V3(0.55, -0.85, 0.85));
    steveAt(pk.x, pk.y - 0.32, pk.z, Math.PI); cam(2424, 2448, [pk.x - PX - 0.4, pk.y + 0.5, pk.z - PZ - 3.4], [pk.x - PX, pk.y + 0.05, pk.z - PZ], 40, { push: 0.15, blur: 4 }); return S; }

  // ======================= 2449-2850: THE CHASE + THE DROP =======================
  // 52 (2449-2472) "I ran.": Hex sprints toward the stairs
  if (f < 2473) { set(-420, -260, 40); const z = lerp(-240, -262, k01(2449, 2472)); put("hex", -430, 0.05, z, Math.PI, run(f * 0.5), "horror");
    cam(2449, 2472, [-426, 4.0, z - 12], [-430, 4.4, z], 48, { push: 0.05, shake: 0.1 }); return S; }
  // 53 (2473-2516) "The whole town ran after me.": a wall of people running at us
  if (f < 2517) { set(-430, -240, 60); const z = lerp(-210, -240, k01(2473, 2516)); ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "vend", "neigh"].forEach((k, i) => put(k, -446 + (i % 5) * 7 + (i > 4 ? 3.5 : 0), 0.05, z + (i > 4 ? 7 : 0), Math.PI, run(f * 0.5 + i, { shLX: -0.4, shRX: -0.4 }), i % 2 ? "angry" : "shock"));
    cam(2473, 2516, [-432, 5.5, z - 22], [-432, 4.5, z], 50, { push: 0.02, shake: 0.15 }); return S; }
  // 54-56 (2517-2584) "The steamroller, the elephant, Mom.": three chase cuts
  if (f < 2542) { set(-440, -250, 40); const z = lerp(-200, -226, k01(2517, 2541)); B.roller.visible = true; B.roller.position.set(-440, 0.05, z); B.roller.rotation.y = Math.PI; H.actor(B.roller); B.roller.updateMatrixWorld(true);
    const seat = B.roller.localToWorld(new V3(0, 6.1, 0.4)); put("dad", seat.x - PX, seat.y - 2.0 + 0.5, seat.z - PZ, Math.PI, addPose(POSES.sit(), { shRX: -1.2, shLX: -1.2, elL: -0.6, elR: -0.6 }), "angry", { feet: false });
    cam(2517, 2541, [-436, 9.6, z - 20], [-440, 7.8, z], 48, { push: 0.02, shake: 0.2 }); return S; }
  if (f < 2566) { set(-440, -250, 40); const z = lerp(-200, -224, k01(2542, 2565)); const up = Math.abs(Math.sin(f * 0.35)); B.ele.visible = true; B.ele.position.set(-440, 0.05 + 1.5 * up, z); B.ele.rotation.set(0, Math.PI, 0); H.actor(B.ele);
    B.ele.userData.trunk.forEach((s, i) => (s.rotation.x = -0.5 - 0.2 * Math.sin(f * 0.4 + i))); cam(2542, 2565, [-436, 7, z - 26], [-440, 7, z], 48, { push: 0.02, shake: 0.25 }); return S; }
  if (f < 2585) { set(-440, -250, 30); const z = lerp(-210, -226, k01(2566, 2584)); put("mom", -440, 0.05, z, Math.PI, run(f * 0.55, { shLX: -1.3, shRX: -1.3, elL: -0.5, elR: -0.5 }), "angry");
    cam(2566, 2584, [-439, 4.6, z - 12], [-440, 4.6, z], 46, { push: 0.03, shake: 0.12 }); return S; }
  // 57 (2585-2623) "Up 900 stairs,": Hex bounding up the stairs, the crowd far below
  if (f < 2624) { set(-200, -300, 80); const x = lerp(-230, -200, k01(2585, 2623)), y = stepTop(x) + 1.9 + 0.5 * Math.abs(Math.sin(f * 0.5));
    put("hex", x, y, -300, HP, run(f * 0.6, { hipLX: -0.6, hipRX: -0.6 }), "horror", { feet: false }); H.feet(CH.hex, y);
    ["e1", "e2", "e5", "e7"].forEach((k, i) => { const xx = x - 46 - i * 6, yy = stepTop(xx) + 1.9 + 0.5 * Math.abs(Math.sin(f * 0.55 + i)); put(k, xx, yy, -300 + (i % 2 ? 1.6 : -1.6), HP, run(f * 0.6 + i, { hipLX: -0.6, hipRX: -0.6 }), "angry", { feet: false }); H.feet(CH[k], yy); });
    cam(2585, 2623, [x - 13, stepTop(x) + 6.5, -285], [x - 2, stepTop(x) + 2.6, -300], 50, { push: 0.02 }); return S; }
  // 58 (2624-2670) "until I ran out of stairs.": the top of the deck, the open mouth of the bottle, nowhere to go
  if (f < 2671) { set(BX, BZ, 40); const x = lerp(-42, -24.6, sm(k01(2624, 2650))); put("hex", x, DK.y, BZ, HP, f < 2650 ? run(f * 0.6) : idle({ shLZ: -1.4, shRZ: 1.4, waistX: -0.1 }), "horror");
    cam(2624, 2670, [x - 7, DK.y + 6, BZ + 12], [x + 2, DK.y + 3.4, BZ], 48, { push: 0.1, shake: f > 2650 ? 0.06 : 0 }); return S; }
  const HX0 = -24.6, SIT = [-21.3, 290.9 - 2.0 + 0.4, BZ];   // Hex stands on the deck by the mouth, then sits on the bottle's lip (top 290.9 at r 20.6), legs hanging over the ketchup
  const sitHex = (face, extra = {}) => put("hex", SIT[0], SIT[1], SIT[2], HP, addPose(POSES.sit(), { shLZ: -0.25, shRZ: 0.25, ...extra }), face, { feet: false });
  // 59 (2671-2691) "Steve looked at me.": Steve on Hex's palm, eyes up
  if (f < 2692) { set(BX, BZ, 30); put("hex", HX0, DK.y, BZ, HP, idle(PALM2), "worried"); const w = steveTop("hex"); steveLook(0, 1); steveBlink(5);
    cam(2671, 2691, [w.x - PX + 1.6, w.y + 0.4, w.z - PZ + 0.6], [w.x - PX, w.y + 0.35, w.z - PZ], 34, { push: 0.12, blur: 5 }); return S; }
  // 60 (2692-2719) "I looked at Steve.": Hex looks down at his hand
  if (f < 2720) { set(BX, BZ, 30); put("hex", HX0, DK.y, BZ, HP, idle({ ...PALM, neckX: 0.42 }), "teary"); steveOn("hex");
    cam(2692, 2719, [HX0 + 7.2, DK.y + 5.0, BZ + 2.6], [HX0, DK.y + 4.0, BZ], 42, { push: 0.12 }); return S; }
  // 61 (2720-2747) "Steve nodded.": one slow, brave nod
  if (f < 2748) { set(BX, BZ, 30); put("hex", HX0, DK.y, BZ, HP, idle(PALM2), "teary"); const w = steveTop("hex"); steveLook(0, 1); B.steve.rotation.x = 0.35 * Math.sin(Math.PI * k01(2726, 2744));
    cam(2720, 2747, [w.x - PX + 1.7, w.y + 0.5, w.z - PZ + 0.4], [w.x - PX, w.y + 0.35, w.z - PZ], 34, { push: 0.12, blur: 5 }); return S; }
  // 62 (2748-2771) "I sat down.": he puts Steve on the lip and sits on him, legs over the ketchup
  if (f < 2772) { set(BX, BZ, 40); const k = sm(k01(2750, 2758));
    if (k < 1) { put("hex", lerp(HX0, SIT[0], k), DK.y + lerp(0, SIT[1] - DK.y + 2.0 - 1.0, k), BZ, HP, idle({ hipLX: -1.4 * k, hipRX: -1.4 * k, knL: 1.0 * k, knR: 1.0 * k, waistX: 0.2 * k }), "teary", { feet: k < 0.05 }); if (k < 0.35) steveAt(PX - 20.6, 290.95, PZ + BZ, -HP); }
    else sitHex("teary");
    cam(2748, 2771, [BX - 8, 294.8, BZ + 8], [-20.5, 291.4, BZ], 46, { push: 0.1 }); return S; }
  // 63 (2772-2838) "For the first time in my life, I was heavy enough.": a slow heroic push-in from just above the ketchup, the sky behind him
  if (f < 2839) { set(BX, BZ, 40); sitHex(f < 2805 ? "teary" : "smile", { neckX: -0.12 });
    cam(2772, 2838, [-12.5, 289.4, BZ + 4.6], [-21, 293.0, BZ], 46, { push: 0.14, blur: 1.5 }); return S; }
  // 64 (2839-2849) "Plip.": a macro: one red drop runs off the lip into the bottle, the FULL line right there
  if (f < 2850) { set(BX, BZ, 30); sitHex("teary"); const k = k01(2839, 2847); B.drop.visible = f < 2847; B.drop.position.set(-19.65, lerp(290.4, LV2 + 0.1, k * k), BZ + 1.6);
    cam(2839, 2849, [-15.2, 289.7, BZ + 6.2], [-19.6, 288.9, BZ + 1.6], 34, { push: 0.1, blur: 3 }); return S; }
  // 65 (2850-2882) "The bottle was full.": the level touches the FULL line, a flash; up and away
  if (f < 2883) { set(BX, BZ, 80); sitHex("shock"); const fl = f < 2862 ? 0.6 * (1 - k01(2850, 2862)) : 0;
    path(2850, 2882, [BX + 16, 314, BZ + 30], [BX + 26, 330, BZ + 52], [BX - 8, 289, BZ], [BX - 6, 286, BZ - 2], 46, 50, { expo: 1.12 + fl }); return S; }

  // ======================= 2883-3140: THE HAND, THE FRY =======================
  // 66 (2883-2951) "Then a hand as big as the town came out of the sky": from the plaza, looking up: a giant hand pushes down through the clouds, its shadow over us
  if (f < 2952) { set(0, -100, 400); const k = sm(k01(2883, 2948)); for (const c of B.clouds) { c.position.x = c.userData.base.x + 0; }
    B.fry.position.set(FX, 0, FZ); handAt([FX - 6, lerp(1250, TOW.h - 20, k), FZ - TOW.hw - 2], [0.12, 0, 0], lerp(0.05, 0.42, k), 0.06);
    cam(2883, 2951, [40, 1.4, 72], [62, 285, -296], 58, { push: 0.04, fog: [900, 2900], expo: 1.12 - 0.2 * k }); return S; }
  if (f >= 2952 && f < 3141) for (const c of B.clouds) { const b = c.userData.base, d = Math.hypot(b.x, b.z + 150) || 1; c.position.set(b.x + (b.x / d) * 420, b.y, b.z + ((b.z + 150) / d) * 420); }
  // 67 (2952-3011) "and pulled the Golden Tower out of the ground.": the tower slides up out of the earth, clods fly
  if (f < 3012) { set(FX, FZ, 400); const k = sm(k01(2958, 3008)), lift = k * (TOW.bury + 140); grip(lift); B.hole.visible = lift > 2;
    for (let i = 0; i < 30; i++) { const c = B.crumbs[i]; const t = cl((f - 2960 - i) / 30); if (t <= 0 || t >= 1) continue; c.visible = true; c.material = c.material; c.position.set(FX + Math.cos(i * 2.1) * (14 + 30 * t), 2 + 40 * t * (1 - t) * 2, FZ + Math.sin(i * 2.1) * (14 + 30 * t)); c.rotation.set(i + f * 0.1, i, 0); }
    cam(2952, 3011, [FX + 120, 40, FZ + 430], [FX, 270 + lift * 0.5, FZ], 54, { push: 0.04, shake: 0.6, fog: [900, 2900] }); return S; }
  // 68 (3012-3040) "It wasn't a tower.": it keeps coming, longer and longer
  if (f < 3041) { set(FX, FZ, 400); const lift = TOW.bury + 140 + 160 * sm(k01(3012, 3040)); grip(lift); B.hole.visible = true;
    cam(3012, 3040, [FX + 200, 80, FZ + 660], [FX, 330 + lift * 0.45, FZ], 54, { push: 0.03, fog: [1000, 2900] }); return S; }
  // 69 (3041-3072) "It was a french fry.": the whole fry in the giant fingers against the sky, the bottom end hangs free
  if (f < 3073) { set(FX, FZ, 400); const lift = TOW.bury + 300; grip(lift, 0, 0, 0.08 * Math.sin(f * 0.05)); B.hole.visible = true;
    cam(3041, 3072, [FX + 300, 200, FZ + 960], [FX, 560, FZ], 54, { push: 0.04, fog: [1400, 2950] }); return S; }
  // 70 (3073-3117) "The hand dipped it in our bottle.": over the bottle, down into the mouth, ketchup rising round it
  if (f < 3118) { set(BX, BZ, 400); const k = k01(3073, 3112), dip = Math.sin(Math.PI * cl(k * 1.15)); const lift = lerp(TOW.bury + 300, TOW.bury + BOT.top - 40, dip);
    grip(lift, BX - FX, BZ - FZ); B.hole.visible = true; B.fryKet.visible = k > 0.55;
    cam(3073, 3117, [BX + 300, 280, BZ + 820], [BX, 420, BZ], 54, { push: 0.04, fog: [1400, 2950] }); return S; }
  // 71 (3118-3140) "Crunch.": up into the sky, CRUNCH: crumbs + salt rain down on the town
  if (f < 3141) { set(0, -60, 300); const k = k01(3118, 3140); B.hole.visible = true; grip(TOW.bury + 600 + 300 * k, BX - FX, BZ - FZ); B.fryKet.visible = true;
    for (let i = 0; i < 60; i++) { const c = B.crumbs[i]; const t = cl((f - 3118 - (i % 12)) / 24); if (t <= 0 || t >= 1) continue; c.visible = true; c.position.set(Math.cos(i * 1.7) * (6 + i * 0.9), lerp(150, 3, t), -8 + Math.sin(i * 1.3) * (6 + i * 0.9)); c.rotation.set(f * 0.1 + i, i, f * 0.05); }
    cam(3118, 3140, [0, 2, 30], [40, 900, -250], 58, { push: 0.02, shake: f < 3126 ? 0.5 : 0.1, fog: [1400, 2950] }); return S; }

  // ======================= 3141-3420: THE PLATE =======================
  // 72 (3141-3174) "Then the clouds moved.": looking straight up, the clouds slide apart
  if (f < 3175) { set(0, 0, 300); const k = 0.15 + 0.85 * sm(k01(3141, 3172)); B.hole.visible = true; for (const c of B.clouds) { const b = c.userData.base, d = Math.hypot(b.x, b.z + 150) || 1; c.position.set(b.x + (b.x / d) * 600 * k, b.y, b.z + ((b.z + 150) / d) * 600 * k); }
    cam(3141, 3174, [0, 6, 90], [0, 300, -420], 58, { push: 0.03, fog: [1500, 2950] }); return S; }
  // 73 (3175-3215) "Our town is on a plate.": a huge pull-back: the round town on a white plate, a picnic cloth, a giant burger and a cup
  if (f < 3216) { set(0, -200, 900); B.hole.visible = true; for (const c of B.clouds) c.visible = false;
    path(3175, 3215, [40, 80, 160], [40, 1500, 520], [0, 0, -150], [220, 0, -760], 54, 56, { ease: (x) => 1 - (1 - x) ** 2.4, fog: [2800, 3000], blur: 0 }); return S; }
  // 74 (3216-3278) "We're not a town. We're a side dish.": Hex, deadpan, blinks
  if (f < 3279) { set(50, -116, 30); B.hole.visible = true; B.fry.visible = false; put("hex", 50, 0, -116, 0, idle(CARRY), f > 3240 ? "suspicious" : "smug"); bk(0, "hex");
    cam(3216, 3278, [49.6, 5.0, -108.2], [50, 4.0, -116], 46, { push: 0.12 }); return S; }
  // 75 (3279-3344) "It was right behind me in the very first shot.": frame 0 again: the tower behind Hex glows + a ring round it
  if (f < 3345) { set(50, -120, 30); put("hex", 50, 0, -116, 0, idle(CARRY), "shock"); bk(0, "hex"); const pulse = 0.5 + 0.5 * Math.sin(f * 0.3);
    B.fryM.emissiveIntensity = 0.45 * pulse;
    cam(3279, 3344, [50, 4.4, -108.4], [50, 4.0, -116], 52, { push: -0.1, blur: 0.2, expo: 1.18 }); return S; }
  // 76 (3345-3386) "The mayor was still inside.": high in the sky the bitten fry; the mayor clings in his office window, hat askew
  if (f < 3387) { set(BX, BZ, 200); B.hole.visible = true; B.fryBit.visible = true; B.fryTopCap.visible = false; B.fryKet.visible = true; B.pole.visible = B.flag.visible = false;
    B.fryTopPart.scale.y = (360 + 102) / 516; B.fryTopPart.position.y = (360 - 102) / 2;
    const lift = 760; grip(lift, BX - FX, BZ - FZ, 0); B.fry.updateMatrixWorld(true); const bp = B.fry.localToWorld(new V3(4, B.balY, TOW.hw + 2.2));
    put("mayor", bp.x - PX, bp.y, bp.z - PZ, 0, idle({ shLZ: -2.6, shRZ: 2.6, elL: -0.4, elR: -0.4 }), "horror"); B.salt.visible = true;
    cam(3345, 3386, [bp.x - PX + 6, bp.y - 3, bp.z - PZ + 22], [bp.x - PX, bp.y + 6, bp.z - PZ], 46, { push: 0.1, fog: [1400, 2950] }); return S; }
  // 77 (3387-3419) "He's a little salty.": the mayor on the plaza in a pile of salt, arms crossed, furious
  if (f < 3420) { set(0, 0, 30); put("mayor", 4, 0.05, 6, 0.2, idle(ARMS), "angry"); B.salt.visible = true;
    for (let i = 0; i < 40; i++) { const c = B.crumbs[i]; c.visible = true; c.scale.setScalar(0.3); c.material = c.material; c.position.set(4 + Math.cos(i * 2.4) * (1.6 + (i % 5) * 0.5), 0.2, 6 + Math.sin(i * 2.4) * (1.6 + (i % 5) * 0.5)); c.rotation.set(i, i * 2, 0); }
    cam(3387, 3419, [5.2, 5.0, 15.2], [4, 3.8, 6], 44, { push: 0.12 }); return S; }

  // ======================= 3420-3820: THE PRIZE + THE MAYO =======================
  // 78 (3420-3432) "Our prize?": Hex looks up
  if (f < 3433) { set(0, 0, 30); put("hex", -6, 0, 18, 0.2, idle(LOOKUP), "shock"); cam(3420, 3432, [-4.9, 7.4, 24.2], [-6, 4.4, 18], 44, { push: 0.1 }); return S; }
  // 79 (3433-3519) "One fry, as big as a bus.": a fry drops into the plaza, THUD, next to the school bus
  if (f < 3520) { set(0, 0, 60); B.bus.visible = true; B.bus.position.set(-14, 0, -6); B.bus.rotation.y = HP; H.actor(B.bus); const k = k01(3433, 3452); B.prize.visible = true;
    B.prize.position.set(0, lerp(300, 0.03, k * k), 12); B.prize.rotation.y = HP; H.actor(B.prize);
    [["e1", 4, 27], ["e2", 11, 30.5], ["e5", 18, 26.5]].forEach(([kk, x, z], i) => put(kk, x, 0, z, Math.PI - 0.5, idle(f > 3452 ? POSES.cheer(f + i * 9) : POSES.shock()), f > 3452 ? "laugh" : "shock"));
    cam(3433, 3519, [4, 22, 54], [-2, 3, 4], 52, { push: 0.1, shake: f > 3452 && f < 3462 ? 0.6 : 0 }); return S; }
  // 80 (3520-3567) "We finally tasted ketchup.": everybody dips the fry into ketchup buckets, eyes closed in joy; the 1996 guy eats too
  if (f < 3568) { set(0, 10, 40); B.prize.visible = true; B.prize.position.set(0, 0.03, 12); B.prize.rotation.y = HP; H.actor(B.prize);
    [["beard", -1.9, 19.8, 0.2], ["e6", 2, 20.4, 0], ["mom", 5.9, 19.8, -0.2]].forEach(([k, x, z, ry], i) => { put(k, x, 0, z, ry, idle({ shRX: -1.5, elR: -1.1, neckX: -0.1 }), i === 1 ? "smile" : "laugh", { mouth: ["A", "M", "O"][(Math.floor(f / 5) + i) % 3] }); hold(B.fries[i], k); });
    cam(3520, 3567, [2, 6.0, 43], [2, 3.8, 18.5], 48, { push: 0.12, drift: 1.0 }); return S; }
  // 81 (3568-3627) "Steve's flat now. He's not talking to me.": a flat Steve on Hex's palm, turned away, arms crossed brows; Hex sheepish
  if (f < 3628) { set(-6, 18, 20); put("hex", -6, 0, 18, 0.2, idle(PALM), f < 3595 ? "worried" : "smug"); const w = steveOn("hex", 0.16); B.steve.scale.set(1.7, 0.32, 1.7); B.steve.rotation.y = 0.2 + Math.PI * 0.85 * sm(k01(3596, 3606)); B.steveBrows.visible = true;
    if (f < 3595) { const tx = -6 + 0.25 * (w.x - PX + 6), tz = 18 + 0.25 * (w.z - PZ - 18); camAt(3568, 3594, tx, tz, 0.2, 9.2, 0, w.y + 1.15, w.y + 0.4, 40, { push: 0.08, blur: 2 }); }
    else cam(3595, 3627, [-5.2, 5.2, 25.4], [-6, 3.8, 18], 44, { push: 0.1 }); return S; }
  // 82 (3628-3668) "And the giant sent a note:": a giant sheet of paper sways down out of the sky over the plaza
  if (f < 3669) { set(0, 0, 60); const k = k01(3628, 3668); B.note.visible = true; const ny = lerp(110, 22, k); B.note.position.set(6 + 7 * Math.sin(k * 6), ny, 20 + 4 * Math.cos(k * 5)); B.note.rotation.set(0.8 + 0.4 * Math.sin(k * 9), 0.3 + k, 0.35 * Math.cos(k * 8)); H.actor(B.note);
    cam(3628, 3668, [0, 3, 62], [6, ny - 4, 20], 54, { push: 0.04 }); return S; }
  // 83 (3669-3715) ""Thanks. Got any mayo?"": the note on the ground, readable
  if (f < 3716) { set(6, 26, 30); B.note.visible = true; B.note.position.set(6, 0.2, 26); B.note.rotation.set(0, 0, 0); H.actor(B.note);
    cam(3669, 3715, [6, 46, 36.6], [6, 0, 31.2], 46, { push: 0.04 }); return S; }
  // 84 (3716-3787) "So now there's a mayo jar as tall as a mountain.": a wide: the empty mayo jar beside the bottle, a queue already at its foot
  if (f < 3788) { set(150, -280, 400); B.jar.visible = true; B.hole.visible = true; B.fry.visible = false;
    ["e1", "e2", "e3", "e4"].forEach((k, i) => { put(k, 200 + i * 6, 0, -250, Math.PI, idle(CARRY), "worried"); bk(i, k); });
    path(3716, 3787, [115, 30, 220], [115, 50, 180], [115, 120, -315], [115, 130, -315], 56, 56, { fog: [1400, 2900] }); return S; }
  // 85 (3788-3819) "It's empty.": Hex with his bucket, deadpan; hard cut (loops onto frame 0's bucket)
  set(50, -116, 30); B.jar.visible = true; B.hole.visible = true; B.fry.visible = false; put("hex", 50, 0, -116, 0, idle(CARRY), "suspicious"); bk(0, "hex");
  cam(3788, 3819, [49.6, 5.0, -108.2], [50, 4.0, -116], 46, { push: 0.1 }); return S;
}
