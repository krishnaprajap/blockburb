// TOWN Ep30 "I Stole Gary's Face" (23 Dec 2026). 50-59.5 s, ~33 shots, bright daylight, every line its own literal shot.
// Voice = the owner's 3 fish.audio takes (fit_voice.py -> voice.py --raw --fit 58.6; fix_words.py). Narrator: Doug (voice-over, no lip sync).
// The world (room-local, empty land at PX): one street (road along x). Gary's house (z -22, faces +z) across from Doug's (z +22, faces -z);
// two more houses for the door rule (west). Every door has a big painting above it; its frame glows GREEN for the matching face, RED for anyone else.
// Every house front is a thin wall with a real doorway + window and a shallow room behind it (characters stand inside, never in a solid).
// East: the town square (the striped cannon, banners, crowd). North-east: the church tower with the big bell.
// Frame 0: Doug (bald, glued mustache) close + centred, eyes open, thumb at Gary's painting over the red door, which flashes green and swings open.
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";

const DOGGLB = await new GLTFLoader().loadAsync("/ep/dog.glb");   // Kenney Cube Pets dog, CC0 (dog.LICENSE.txt)

const END = 1768;                                   // the last word "haircut." ends at f1752 (58.4 s); hard cut on the bell at 58.9 s
const PX = -42000, PZ = 0;
const HP = Math.PI / 2;
const SQ = [300, 0];                                 // the square (cannon) room-local x, z
const CHU = [300, -170];                             // the church tower
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
let B = null;

const MAN = (iris, brow) => ({ style: "man", iris, brow });
const OUT = {
  dougC: { anime: MAN("#3a7a3a", "#5a3418"), skin: "#f0c8a8", shirt: { type: "polo", base: "#3fbf5a", collar: "#ffd23f" }, pants: { base: "#c8b48a" }, shoes: "#6b4a2e", hair: { color: "#6a3a1c", style: "curly" } },
  dougB: { anime: MAN("#3a7a3a", "#5a3418"), skin: "#f0c8a8", shirt: { type: "polo", base: "#3fbf5a", collar: "#ffd23f" }, pants: { base: "#c8b48a" }, shoes: "#6b4a2e" },
  doug: { anime: MAN("#3a7a3a", "#5a3418"), skin: "#f0c8a8", shirt: { type: "polo", base: "#3fbf5a", collar: "#ffd23f" }, pants: { base: "#c8b48a" }, shoes: "#6b4a2e" },
  gary: { anime: MAN("#4a5a8a", "#1d1b21"), skin: "#e2b48e", shirt: { type: "polo", base: "#e0243f", collar: "#ffffff" }, pants: { base: "#2f4f9f", denim: true }, shoes: "#ffffff" },
  garyS: { anime: MAN("#4a5a8a", "#1d1b21"), skin: "#e2b48e", shirt: { type: "polo", base: "#e0243f", collar: "#ffffff" }, pants: { base: "#2f4f9f", denim: true }, shoes: "#ffffff" },
  garyW: { anime: MAN("#4a5a8a", "#1d1b21"), skin: "#e2b48e", shirt: { type: "polo", base: "#ffd23f", collar: "#e0243f" }, pants: { base: "#9fd8ff", shorts: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "curly" } },
  lady: { anime: { style: "girl", iris: "#6a4a2a", brow: "#c9a040" }, girl: true, skin: "#ecc19b", shirt: { type: "cute", base: "#ff6f9c", accent: "#ffffff" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffd23f", style: "long" } },
  hippie: { anime: MAN("#5a3420", "#7a4a2a"), skin: "#e2b48e", shirt: { type: "hoodie", base: "#ff8f3a" }, pants: { base: "#5a4a3a" }, shoes: "#3a2a20", hair: { color: "#7a4a2a", style: "long" } },
  bowl: { anime: MAN("#5a3420", "#7a4a2a"), skin: "#e2b48e", shirt: { type: "polo", base: "#3fc1ff", collar: "#ffffff" }, pants: { base: "#3a3a44" }, shoes: "#f4f4f2", hair: { color: "#7a4a2a", style: "bob" } },
  e1: { anime: { style: "girl", iris: "#3a7a5a", brow: "#1d1b21" }, girl: true, skin: "#c98d5e", shirt: { type: "cute", base: "#ffd23f", accent: "#e0243f" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "bob" } },
  e2: { anime: MAN("#5a3420", "#1d1b21"), skin: "#8d5a3b", shirt: { type: "polo", base: "#3fc1ff", collar: "#ffd23f" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "spiky" } },
  e3: { anime: MAN("#4a3420", "#9a9aa2"), skin: "#f0c8a8", shirt: { type: "polo", base: "#b58cff", collar: "#ffffff" }, pants: { base: "#3a3a44" }, shoes: "#3a2a20", hair: { color: "#9a9aa2", style: "short" }, belly: true },
  e4: { anime: { style: "girl", iris: "#5a3a24", brow: "#7a3a1c" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#3fbf5a", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#c96a2a", style: "long" } },
};
const BALD = ["dougB", "doug", "gary", "garyS"];   // bald heads: makeChar needs a hair option, so they get one and its group is hidden
for (const k of BALD) OUT[k].hair = { color: "#1d1b21", style: "short" };
const CAST = Object.keys(OUT);

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {}, V3 = THREE.Vector3;
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
  const tex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const sph = (r, m, s = 20) => new THREE.Mesh(new THREE.SphereGeometry(r, s, Math.max(8, s >> 1)), m);
  const onTop = (m, n) => { for (const x of [].concat(m.material)) { x.polygonOffset = true; x.polygonOffsetFactor = -n; x.polygonOffsetUnits = -n; } return m; };
  const shadowed = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const hide = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "hide"; m.userData.ndDraw = true; } }); return o; };
  const named = (o, name) => { o.userData.name = name; o.traverse((m) => { if (m.isMesh) m.userData.name = name; }); return o; };
  const skip = (o) => { o.traverse((m) => { if (m.isMesh) m.userData.nd = "skip"; }); return o; };
  const txt = (g, s, x, y, size, col = "#fff", stroke = null) => { g.font = `${size}px Anton, Impact, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; if (stroke) { g.lineWidth = size * 0.16; g.strokeStyle = stroke; g.lineJoin = "round"; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room; W.tops = [];
  const KG = {}, K = (kind) => KG[kind] || (KG[kind] = (() => { const g = new THREE.Group(); g.position.set(PX, 0, PZ); g.userData.kind = kind; scene.add(g); W.tops.push(g); return g; })());
  const add = (m, x, y, z, name, par = room) => { m.position.set(x, y, z); shadowed(m); if (name) { named(m, name); if (par === room) par = K(name); } par.add(m); return m; };
  const deco = (m, x, y, z, par = room) => { m.position.set(x, y, z); shadowed(m); hide(m); par.add(m); return m; };
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  for (const k of BALD) { const hg = CH[k].headG.children.find((c) => c.isGroup); if (hg) { hg.visible = false; hg.traverse((m) => { if (m.isMesh) m.userData.nd = "skip"; }); } }

  // ---- ground, road, far houses ----
  const grassT = tex(256, 256, (g, w, h) => { g.fillStyle = "#7fd05a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? "#8fe066" : "#6cc24c"; g.fillRect((i * 97) % w, (i * 61) % h, 3, 6); } });
  grassT.wrapS = grassT.wrapT = THREE.RepeatWrapping; grassT.repeat.set(160, 160);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(2400, 96), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 })); ground.rotation.x = -HP; ground.receiveShadow = true; ground.userData.ground = true; room.add(ground);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(900, 14), std("#5a5f6a", { roughness: 0.95 })); road.rotation.x = -HP; road.position.set(150, 0.04, 0); onTop(road, 2); road.receiveShadow = true; road.userData.ground = true; room.add(road);
  for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.5), std("#fff4c0", { roughness: 0.9 })); d.rotation.x = -HP; d.position.set(-280 + i * 22, 0.08, 0); onTop(d, 4); d.userData.ground = true; room.add(d); }
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(60, 64), std("#e8d2a8", { roughness: 0.9 })); plaza.rotation.x = -HP; plaza.position.set(SQ[0], 0.06, SQ[1] - 40); onTop(plaza, 3); plaza.receiveShadow = true; plaza.userData.ground = true; room.add(plaza);

  // ---- paintings (canvas faces) ----
  const portraitT = (o) => tex(320, 400, (g, w, h) => {
    g.fillStyle = o.bg; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < 12; i++) g.fillRect(0, i * 36, w, 14);
    const cx = w / 2, cy = h * 0.52;
    if (o.hair === "long") { g.fillStyle = o.hc; g.beginPath(); g.roundRect(cx - 108, cy - 120, 216, 250, 70); g.fill(); }
    g.fillStyle = o.shirt; g.beginPath(); g.roundRect(cx - 130, h * 0.82, 260, 120, 40); g.fill();
    g.fillStyle = o.skin; g.beginPath(); g.roundRect(cx - 82, cy - 100, 164, 196, 46); g.fill();
    if (o.hair === "curly") { g.fillStyle = o.hc; for (let i = 0; i < 26; i++) { const a = Math.PI * (0.95 + 1.1 * (i / 25)); g.beginPath(); g.arc(cx + Math.cos(a) * 92, cy - 40 + Math.sin(a) * 92, 30, 0, 7); g.fill(); } g.beginPath(); g.arc(cx, cy - 92, 60, 0, 7); g.fill(); }
    if (o.hair === "bald") { g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(cx - 30, cy - 78, 26, 11, -0.3, 0, 7); g.fill(); }
    if (o.hair === "long") { g.fillStyle = o.hc; g.beginPath(); g.roundRect(cx - 90, cy - 116, 180, 52, 26); g.fill(); }
    if (o.hair === "bob") { g.fillStyle = o.hc; g.beginPath(); g.arc(cx, cy - 40, 96, Math.PI, 0); g.fill(); }
    g.fillStyle = "#1d1b21"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 36, cy - 14, 11, 15, 0, 0, 7); g.fill(); }
    g.fillStyle = "#ffffff"; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 36 - 3, cy - 19, 4, 0, 7); g.fill(); }
    if (o.lady) { g.fillStyle = "#ff6f9c"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 52, cy + 18, 13, 8, 0, 0, 7); g.fill(); } }
    if (o.must) { g.fillStyle = "#1d1b21"; g.beginPath(); g.moveTo(cx, cy + 26); g.quadraticCurveTo(cx - 40, cy + 14, cx - 62, cy + 40); g.quadraticCurveTo(cx - 34, cy + 34, cx, cy + 44); g.quadraticCurveTo(cx + 34, cy + 34, cx + 62, cy + 40); g.quadraticCurveTo(cx + 40, cy + 14, cx, cy + 26); g.fill(); }
    g.strokeStyle = "#3a1418"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.arc(cx, cy + 40, 28, 0.25, Math.PI - 0.25); g.stroke(); });

  // ---- a house: thin front wall (doorway + window), a shallow room behind it, a solid body behind that; painting + glowing frame over the door ----
  W.glow = {}; W.door = {}; W.house = {}; W.pic = {};
  const house = (key, x, z, s, wall, roof, doorC, pt) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = s > 0 ? 0 : Math.PI; room.add(g); W.house[key] = g;
    const Wm = std(wall), Rm = std(roof, { roughness: 0.6 }), In = std("#fff1d6", { roughness: 0.9 }), Tr = std("#ffffff", { roughness: 0.5 });
    const part = (w, h, d, m, px, py, pz) => { const b = box(w, h, d, m); b.position.set(px, py, pz); g.add(b); return b; };
    // front wall at local z +6 (0.4 thick): door hole x -1.7..1.7, y 0..6.4; window hole x 3.2..8.4, y 3.0..7.6
    const zf = 6;
    part(7.3, 12, 0.4, Wm, -5.35, 6, zf); part(1.5, 12, 0.4, Wm, 2.45, 6, zf); part(0.6, 12, 0.4, Wm, 8.7, 6, zf);
    part(3.4, 5.6, 0.4, Wm, 0, 9.2, zf); part(5.2, 3.0, 0.4, Wm, 5.8, 1.5, zf); part(5.2, 4.4, 0.4, Wm, 5.8, 9.8, zf);
    part(5.6, 0.35, 1.2, Tr, 5.8, 3.0, zf + 0.3);                                    // window sill
    for (const [w2, h2, px, py] of [[0.3, 4.6, 3.08, 5.3], [0.3, 4.6, 8.52, 5.3], [5.8, 0.3, 5.8, 7.72]]) part(w2, h2, 0.6, Tr, px, py, zf + 0.15);
    // the shallow room (z 2.6..5.8): floor, ceiling, side walls, back wall
    part(17.4, 0.1, 3.15, In, 0, 0.06, 4.225); part(17.4, 0.3, 3.15, In, 0, 11.8, 4.225); part(0.3, 12, 3.15, In, -8.85, 6, 4.225); part(0.3, 12, 3.15, In, 8.85, 6, 4.225);
    part(18, 12, 0.3, In, 0, 6, 2.5);
    part(18, 12, 8.4, Wm, 0, 6, -1.85);                                             // the solid body behind
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 7.6, 18.8, 4, 1), Rm); rf.rotation.set(0, 0, HP); rf.scale.set(1, 1, 0.62); rf.rotation.x = Math.PI / 4; rf.position.set(0, 15.6, 0); g.add(rf);
    const ch = box(1.6, 3.4, 1.6, std("#b0503a")); ch.position.set(-5.5, 18, -1.5); g.add(ch);
    // the door: hinged at x -1.6, opens inward
    const dp = new THREE.Group(); dp.position.set(-1.6, 0, zf); g.add(dp); const dr = box(3.2, 6.3, 0.22, std(doorC, { roughness: 0.5 })); dr.position.set(1.6, 3.2, 0); dp.add(dr);
    const kn = sph(0.18, std("#ffd23f", { metalness: 0.7, roughness: 0.3 }), 10); kn.position.set(2.8, 3.1, 0.2); dp.add(kn); W.door[key] = dp;
    // the glowing frame round the door + the painting over it
    const gm = new THREE.MeshBasicMaterial({ color: "#ffffff" }); W.glow[key] = gm;
    for (const [w2, h2, px, py] of [[0.32, 6.7, -1.86, 3.35], [0.32, 6.7, 1.86, 3.35], [4.04, 0.32, 0, 6.66]]) { const b = box(w2, h2, 0.3, gm); b.position.set(px, py, zf + 0.22); g.add(b); }
    const fr = box(5.0, 5.0 * 1.25 + 0.6, 0.3, std("#d9a520", { metalness: 0.6, roughness: 0.35 })); fr.position.set(0, 10.35, zf + 0.4); g.add(fr);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 4.3 * 1.25), new THREE.MeshBasicMaterial({ map: portraitT(pt) })); pic.position.set(0, 10.35, zf + 0.58); g.add(pic);
    named(pic, "painting_" + key); named(fr, "painting_" + key); W.pic[key] = pic;
    // path to the road
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 9.5), std("#e8e0cc", { roughness: 0.95 })); pa.rotation.x = -HP; pa.position.set(0, 0.05, zf + 5.0); onTop(pa, 2); pa.userData.ground = true; g.add(pa);
    shadowed(g); g.userData.kind = "house"; named(g, "house_" + key); pic.userData.name = "painting"; fr.userData.name = "painting";
    if (key !== "gary") { pic.userData.name = "painting_" + key; fr.userData.name = "painting_" + key; }
    return g; };
  house("gary", 0, -22, 1, "#fff4e0", "#e0243f", "#e0243f", { bg: "#3fc1ff", skin: "#e2b48e", hair: "bald", must: true, shirt: "#e0243f" });
  house("doug", 0, 22, -1, "#d8f0ff", "#2f6fd6", "#3fbf5a", { bg: "#ffd23f", skin: "#f0c8a8", hair: "curly", hc: "#6a3a1c", shirt: "#3fbf5a" });
  house("lady", -40, -22, 1, "#ffe0ec", "#b58cff", "#ff6f9c", { bg: "#b58cff", skin: "#ecc19b", hair: "long", hc: "#ffd23f", shirt: "#ff6f9c", lady: true });
  house("hippie", -40, 22, -1, "#fff0c8", "#3fbf5a", "#ff8f3a", { bg: "#ff8f3a", skin: "#e2b48e", hair: "long", hc: "#7a4a2a", shirt: "#ff8f3a" });
  for (const [x, z, s, w, r] of [[-80, -22, 1, "#e0f8e0", "#ff8f3a"], [-80, 22, -1, "#ffe8d0", "#e0243f"], [40, -22, 1, "#e8e0ff", "#3fc1ff"], [40, 22, -1, "#fff8d0", "#b58cff"], [80, -22, 1, "#ffe0e0", "#2f6fd6"], [80, 22, -1, "#e0f0ff", "#e0243f"]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = s > 0 ? 0 : Math.PI; const b = box(18, 12, 12, std(w)); b.position.set(0, 6, 0); g.add(b);
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 7.6, 18.8, 4, 1), std(r, { roughness: 0.6 })); rf.rotation.set(Math.PI / 4, 0, HP); rf.scale.set(1, 1, 0.62); rf.position.set(0, 15.6, 0); g.add(rf);
    const d = box(3.2, 6.3, 0.3, std("#ffffff")); d.position.set(0, 3.15, 6.05); g.add(d); const p = box(4.6, 5.8, 0.3, std("#d9a520")); p.position.set(0, 10.3, 6.1); g.add(p); room.add(hide(shadowed(g))); }
  for (let i = 0; i < 30; i++) { const t = new THREE.Group(); const tr = cyl(0.5, 0.7, 5, std("#8a5a2a")); tr.position.y = 2.5; t.add(tr); const c = sph(3.6, std(i % 2 ? "#4fb848" : "#62c95a", { roughness: 0.9 }), 10); c.position.y = 7; t.add(c);
    const a = i * 0.8; deco(t, -150 + (i % 15) * 26 + (i % 3) * 5, 0, (i < 15 ? -58 : 58) + Math.sin(a) * 6); }
  // a hedge in Doug's yard (Doug peeks over it), a lamp or two
  W.hedge = add(box(9, 3.4, 1.6, std("#3f9a3a", { roughness: 0.95 })), -6.0, 1.7, 12.4, "hedge");

  // ---- Gary's red car + pool, Doug's hammock ----
  W.car = (() => { const g = new THREE.Group(); const p = std("#e0243f", { roughness: 0.3, metalness: 0.2 }); const b1 = box(8.4, 1.9, 4.0, p); b1.position.y = 1.55; g.add(b1);
    const b2 = box(4.4, 1.7, 3.6, p); b2.position.set(-0.4, 3.3, 0); g.add(b2); const gl = box(4.5, 1.2, 3.7, std("#9fdcff", { roughness: 0.1, metalness: 0.3 })); gl.position.set(-0.4, 3.4, 0); g.add(gl);
    for (const [x, z] of [[-2.7, 2.0], [2.7, 2.0], [-2.7, -2.0], [2.7, -2.0]]) { const w = cyl(1.0, 1.0, 0.6, std("#1d1b21"), 16); w.rotation.x = HP; w.position.set(x, 1.0, z); g.add(w); }
    for (const s of [-1, 1]) { const l = box(0.2, 0.5, 0.9, std("#fff7c0", { emissive: "#fff7c0", emissiveIntensity: 0.4 })); l.position.set(4.25, 1.9, s * 1.3); g.add(l); }
    return g; })(); add(W.car, -13.5, 0, -10.8, "car"); W.car.rotation.y = 0;
  W.pool = (() => { const g = new THREE.Group(); const rim = std("#ffffff", { roughness: 0.5 }); for (const [w, d, x, z] of [[12, 0.8, 0, 3.6], [12, 0.8, 0, -3.6], [0.8, 8, 6, 0], [0.8, 8, -6, 0]]) { const b = box(w, 0.9, d, rim); b.position.set(x, 0.45, z); g.add(b); }
    const wt = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 6.4), std("#3fc1ff", { roughness: 0.1, metalness: 0.2, emissive: "#1a7fd0", emissiveIntensity: 0.25 })); wt.rotation.x = -HP; wt.position.y = 0.72; g.add(wt);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.3, 8, 20), std("#ff6f9c")); ring.rotation.x = HP; ring.position.set(2, 0.8, 0.5); g.add(ring); return g; })(); add(W.pool, 17.5, 0, -11.0, "pool");
  W.hammock = (() => { const g = new THREE.Group(); const wd = std("#8a5a2a"); for (const x of [-3.8, 3.8]) { const p = cyl(0.3, 0.35, 6.2, wd, 10); p.position.set(x, 3.1, 0); g.add(p); }
    const cloth = new THREE.Mesh(new THREE.CylinderGeometry(5.07, 5.07, 2.8, 32, 1, true, -0.789, 1.578), std("#ff6f3a", { roughness: 0.9, side: THREE.DoubleSide })); cloth.rotation.x = HP; cloth.position.y = 7.17; g.add(cloth);
    for (let i = 0; i < 5; i++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(5.09, 5.09, 0.3, 32, 1, true, -0.789, 1.578), std("#ffd23f", { side: THREE.DoubleSide })); st.rotation.x = HP; st.position.set(0, 7.17, -1.1 + i * 0.55); g.add(st); }
    for (const s of [-1, 1]) { const r = box(0.6, 0.06, 0.06, std("#ffffff")); r.position.set(s * 3.65, 3.7, 0); r.rotation.z = s * -0.4; g.add(r); } return g; })(); add(W.hammock, 15.5, 0, 11.5, "hammock");

  // ---- the square: the striped cannon, banners, the church tower + bell ----
  const stripeT = tex(256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#e0243f"; g.fillRect(i * 32, 0, 32, h); } g.fillStyle = "#ffd23f"; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(i * 32 + 16, h / 2, 7, 0, 7); g.fill(); } });
  stripeT.wrapS = THREE.RepeatWrapping;
  W.cannon = new THREE.Group(); add(W.cannon, SQ[0], 0, SQ[1] - 30, "cannon");
  { const g = W.cannon; const base = box(7, 2.2, 10, std("#3a5fb0")); base.position.y = 1.1; g.add(base);
    for (const s of [-1, 1]) { const wh = cyl(2.6, 2.6, 0.8, std("#ffd23f", { roughness: 0.4 }), 20); wh.rotation.z = HP; wh.position.set(s * 3.9, 2.6, 1.0); g.add(wh); const hb = cyl(0.6, 0.6, 1.0, std("#1d1b21"), 10); hb.rotation.z = HP; hb.position.set(s * 4.1, 2.6, 1.0); g.add(hb); }
    const piv = new THREE.Group(); piv.position.set(0, 3.6, 1.5); piv.rotation.x = 0.5; g.add(piv); W.barrel = piv;
    const br = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.7, 15, 32, 1, true), new THREE.MeshStandardMaterial({ map: stripeT, roughness: 0.5, side: THREE.DoubleSide })); br.rotation.x = -HP; br.position.z = -5.5; piv.add(br);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.35, 10, 32), std("#ffd23f", { metalness: 0.6, roughness: 0.3 })); rim.position.z = -13.0; piv.add(rim);
    const inside = new THREE.Mesh(new THREE.CircleGeometry(2.15, 32), std("#120f14", { roughness: 1 })); inside.position.z = -1.0; piv.add(inside);
    const back = sph(2.7, std("#e0243f", { roughness: 0.5 }), 20); back.scale.set(1, 1, 0.6); back.position.z = 2.0; piv.add(back);
    W.mouth = new THREE.Object3D(); W.mouth.position.z = -12.6; piv.add(W.mouth); }
  W.flash = sph(3.6, new THREE.MeshBasicMaterial({ color: "#fff2a0", transparent: true, opacity: 0.9 }), 16); W.flash.visible = false; room.add(skip(W.flash));
  W.smoke = []; for (let i = 0; i < 10; i++) { const s = sph(1.6 + (i % 3) * 0.6, std("#f2f2f6", { transparent: true, opacity: 0.85, roughness: 1 }), 10); s.visible = false; room.add(skip(s)); W.smoke.push(s); }
  const ban = (t, x, z, ry) => { const g = new THREE.Group(); for (const s of [-1, 1]) { const p = cyl(0.25, 0.25, 12, std("#ffffff"), 8); p.position.set(s * 6.4, 6, 0); g.add(p); }
    const c = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 4.6), new THREE.MeshBasicMaterial({ map: tex(620, 230, (gg, w, h) => { gg.fillStyle = "#e0243f"; gg.fillRect(0, 0, w, h); gg.strokeStyle = "#ffd23f"; gg.lineWidth = 14; gg.strokeRect(8, 8, w - 16, h - 16); txt(gg, t, w / 2, h / 2 + 6, 150, "#ffffff", "#7a0a14"); }), side: THREE.DoubleSide }));
    c.position.y = 9.4; g.add(c); g.rotation.y = ry; deco(g, x, 0, z); return g; };
  ban("GARY!", SQ[0] - 30, SQ[1] - 50, 0.5); ban("GARY!", SQ[0] + 30, SQ[1] - 50, -0.5); ban("GO GARY", SQ[0] + 44, SQ[1] - 30, -1.2);
  W.church = new THREE.Group(); deco(W.church, CHU[0], 0, CHU[1]);
  { const g = W.church, st = std("#f4ead8", { roughness: 0.9 }); const t = box(14, 46, 14, st); t.position.y = 23; g.add(t);
    for (const [x, z] of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) { const p = box(2, 14, 2, st); p.position.set(x, 53, z); g.add(p); }
    const cap = box(16, 1.6, 16, st); cap.position.y = 60.6; g.add(cap); const sp = new THREE.Mesh(new THREE.ConeGeometry(10, 18, 4), std("#2f6fd6", { roughness: 0.6 })); sp.rotation.y = Math.PI / 4; sp.position.y = 70.4; g.add(sp);
    const ck = new THREE.Mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshBasicMaterial({ map: tex(256, 256, (gg, w) => { gg.fillStyle = "#ffffff"; gg.beginPath(); gg.arc(w / 2, w / 2, w / 2 - 4, 0, 7); gg.fill(); gg.strokeStyle = "#1d1b21"; gg.lineWidth = 12; gg.stroke(); gg.lineWidth = 10; gg.beginPath(); gg.moveTo(128, 128); gg.lineTo(128, 50); gg.moveTo(128, 128); gg.lineTo(185, 128); gg.stroke(); }) }));
    ck.position.set(0, 36, 7.05); g.add(ck);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 4.6, 6.4, 32, 1, true), std("#e8b030", { metalness: 0.8, roughness: 0.25, side: THREE.DoubleSide })); bell.position.y = 52.6; g.add(bell); W.bellMesh = bell;
    const bt = sph(2.0, std("#e8b030", { metalness: 0.8, roughness: 0.25 }), 16); bt.scale.y = 0.6; bt.position.y = 55.8; g.add(bt); W.bellY = 52.6; }

  // ---- the mustaches: big black handlebars on the face (the story's whole premise has to read at a glance) ----
  W.must = {}; for (const k of ["doug", "gary"]) { const g = new THREE.Group(), mm = std("#1d1b21", { roughness: 0.6 });
    const c = box(0.42, 0.2, 0.14, mm); g.add(c); for (const sd of [-1, 1]) { const a = box(0.5, 0.2, 0.14, mm); a.position.set(sd * 0.4, -0.06, -0.03); a.rotation.z = sd * -0.42; g.add(a); const t = box(0.18, 0.16, 0.12, mm); t.position.set(sd * 0.66, 0.02, -0.06); t.rotation.z = sd * 0.5; g.add(t); }
    g.position.set(0, -0.36, 0.84); CH[k].headG.add(skip(g)); W.must[k] = g; }
  // ---- props: helmet, bandages, sling, suitcase, razor, foam, superglue, hair clump, a drink ----
  W.helmet = sph(0.95, std("#e0243f", { roughness: 0.3, metalness: 0.2 }), 20); W.helmet.scale.set(1, 0.7, 1); W.helmet.position.set(0, 0.78, -0.02); CH.gary.headG.add(skip(W.helmet));
  { const st = std("#ffd23f"); const s = box(0.18, 0.2, 1.95, st); s.position.set(0, 0.55, 0); W.helmet.add(skip(s)); }
  W.bandage = new THREE.Group(); { const wb = std("#ffffff", { roughness: 0.9 }); const r = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.1, 8, 28), wb); r.rotation.x = HP; r.position.y = 0.36; W.bandage.add(r);
    const p = box(0.32, 0.12, 0.08, std("#f0dcc0")); p.position.set(0.12, -0.05, 0.86); W.bandage.add(p); } CH.gary.headG.add(skip(W.bandage));
  W.sling = box(0.66, 0.75, 0.66, std("#ffffff", { roughness: 0.9 })); W.sling.position.set(0.0, 0.42, 0.0); CH.gary.R.wr.add(skip(W.sling));
  W.suitcase = (() => { const g = new THREE.Group(); const sc = std("#2f6fd6", { roughness: 0.5 }); const b = box(2.4, 0.5, 1.5, sc); b.position.y = 0.25; g.add(b);
    const lid = new THREE.Group(); lid.position.set(0, 0.5, -0.75); const l = box(2.4, 0.45, 1.5, sc); l.position.set(0, 0.22, 0.75); lid.add(l); g.add(lid); W.lid = lid;
    for (let i = 0; i < 4; i++) { const c = box(0.5, 0.12, 1.1, std(["#ffd23f", "#e0243f", "#ffffff", "#3fbf5a"][i])); c.position.set(-0.85 + i * 0.56, 0.52, 0); g.add(c); }
    const h = box(0.9, 0.16, 0.16, std("#1d1b21")); h.position.set(0, 0.5, 0.82); g.add(h); return g; })(); room.add(named(W.suitcase, "suitcase")); W.suitcase.visible = false;
  W.case2 = (() => { const g = new THREE.Group(); const b = box(1.5, 1.5, 0.6, std("#2f6fd6", { roughness: 0.5 })); b.position.y = -1.0; g.add(b); const h = box(0.7, 0.14, 0.14, std("#1d1b21")); h.position.y = -0.22; g.add(h);
    for (let i = 0; i < 2; i++) { const s = box(1.55, 0.18, 0.62, std("#ffd23f")); s.position.y = -1.4 + i * 0.8; g.add(s); } const grip = new THREE.Object3D(); grip.position.y = 2.3; g.add(grip); return g; })();
  scene.add(named(W.case2, "suitcase")); W.case2.visible = false;
  W.razor = (() => { const g = new THREE.Group(); const h = box(0.16, 0.9, 0.16, std("#3fc1ff")); h.position.y = 0.45; g.add(h); const hd = box(0.6, 0.12, 0.2, std("#e8eef6", { metalness: 0.7, roughness: 0.2 })); hd.position.y = 0.95; g.add(hd); return g; })(); scene.add(named(W.razor, "razor")); W.razor.visible = false;
  W.foam = sph(0.5, std("#ffffff", { roughness: 1 }), 12); W.foam.scale.set(1.3, 0.55, 0.6); W.foam.position.set(0, -0.32, 0.72); CH.garyS.headG.add(skip(W.foam));
  W.glue = (() => { const g = new THREE.Group(); g.scale.setScalar(0.55); const t = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.4, 0.7), [std("#ffd23f"), std("#ffd23f"), std("#ffd23f"), std("#ffd23f"),
    new THREE.MeshBasicMaterial({ map: tex(160, 360, (gg, w, h) => { gg.fillStyle = "#ffd23f"; gg.fillRect(0, 0, w, h); gg.fillStyle = "#e0243f"; gg.fillRect(0, h * 0.18, w, h * 0.64); gg.save(); gg.translate(w / 2, h / 2); gg.rotate(-HP); txt(gg, "SUPERGLUE", 0, 4, 64, "#ffffff", "#7a0a14"); gg.restore(); }) }), std("#ffd23f")]);
    t.position.y = 1.7; g.add(t); const cap = cyl(0.25, 0.35, 0.8, std("#e0243f"), 12); cap.position.y = 3.8; g.add(cap); return g; })(); scene.add(named(W.glue, "superglue")); W.glue.visible = false;
  W.clump = new THREE.Group(); W.clump.scale.setScalar(0.62); { const hc = std("#6a3a1c", { roughness: 0.5 }); for (let i = 0; i < 14; i++) { const s = sph(0.32 + (i % 3) * 0.06, hc, 8); const a = i * 0.9; s.position.set(Math.cos(a) * 0.55, (i % 4) * 0.12, Math.sin(a) * 0.55); W.clump.add(s); } } room.add(named(W.clump, "curls")); W.clump.visible = false;
  W.drink = (() => { const g = new THREE.Group(); const c = cyl(0.28, 0.22, 0.8, std("#ff8f3a", { transparent: true, opacity: 0.9 }), 12); c.position.y = 0.4; g.add(c); const s = box(0.05, 0.9, 0.05, std("#e0243f")); s.position.set(0.1, 0.9, 0); s.rotation.z = 0.3; g.add(s); return g; })(); scene.add(named(W.drink, "drink")); W.drink.visible = false;
  // the dog (Kenney Cube Pets, CC0): node-animated
  W.dog = DOGGLB.scene; W.dog.scale.setScalar(1.25); room.add(named(shadowed(W.dog), "dog")); W.dogMix = new THREE.AnimationMixer(W.dog); W.dogClips = DOGGLB.animations;
  W.inLight = new THREE.PointLight("#ffe2b0", 60, 18, 1.6); W.inLight.position.set(5.8, 6.5, -19); room.add(W.inLight);
  return W;
}

export function shot(f, A) {
  const HELD = () => [B.suitcase, B.case2, B.razor, B.glue, B.clump, B.drink, B.pillow].filter(Boolean);
  if (f >= END) { if (B) { B.room.visible = false; B.tops.forEach((g) => (g.visible = false)); HELD().forEach((p) => (p.visible = false)); } return endEp(A); }
  const { CH, placeChar, POSES, addPose, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, V3 = THREE.Vector3;
  if (H.lamps) H.lamps(false);
  B.room.visible = true; B.tops.forEach((g) => (g.visible = true));
  for (const k of CAST) { CH[k].root.visible = false; CH[k].root.rotation.set(0, 0, 0); }
  HELD().forEach((p) => { p.visible = false; p.rotation.set(0, 0, 0); });
  B.helmet.visible = false; B.bandage.visible = false; B.sling.visible = false; B.foam.visible = false; B.flash.visible = false; B.smoke.forEach((s) => (s.visible = false));
  B.dog.visible = false; B.bellMesh.rotation.x = 0; B.lid.rotation.x = 0; B.inLight.visible = false; B.must.doug.visible = true; B.must.gary.visible = true;
  for (const k of Object.keys(B.door)) { B.door[k].rotation.y = 0; B.glow[k].color.set("#ffffff"); }
  const k01 = (a, b) => cl((f - a) / (b - a));
  const P = (x, y, z) => [PX + x, y, PZ + z];
  const grade = (e = 1.14, o = {}) => { S.grade = { expo: e, sat: o.sat ?? 1.22, vig: o.vig ?? 0.12, tint: o.tint || [1, 1, 1] }; };
  const cam = (a, b, pos, look, fov, o = {}) => { H.move(a, b, [PX + pos[0], pos[1], PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.1, drift: o.drift ?? 0.6, blur: o.blur, fovTo: o.fovTo, rise: o.rise }); H.mood("day"); grade(o.expo); };
  const path = (a, b, p0, p1, l0, l1, fov, o = {}) => { const k = sm(k01(a, b)); cam(f, f + 1, L3(p0, p1, k), L3(l0, l1, k), fov, { ...o, push: 0, drift: 0 }); };
  const set = (cx, cz, r = 40, sun = [30, 80, 40]) => { S.look = "day"; S.sunFrom = sun; S.motion = false; S.center = [PX + cx, 0, PZ + cz]; S.shadowR = r; S.fog = [500, 2200]; };
  const put = (key, x, y, z, ry, pose, face, o = {}) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, o.noBlink ? 0 : H.blink(key.length * 7 + 5), null); c.root.visible = true; if (o.feet !== false) H.feet(c, y); return c; };
  const idle = (e = {}) => addPose(POSES.idle(f), e);
  const walk = (ph, e = {}) => addPose(POSES.walk(ph, 1), e);
  const front2 = (x, z, ry, d, lat = 0) => [x + Math.sin(ry) * d + Math.cos(ry) * lat, z + Math.cos(ry) * d - Math.sin(ry) * lat];
  const face = (a, b, key, d, lat = 0, up = 0.2, fov = 44, o = {}) => { const c = CH[key]; c.root.updateMatrixWorld(true); const h = c.headG.getWorldPosition(new V3()); const ry = o.ry ?? c.root.rotation.y; const [cx, cz] = front2(h.x - PX, h.z - PZ, ry, d, lat); cam(a, b, [cx, h.y + up, cz], [h.x - PX, h.y - 0.1 + (o.ly || 0), h.z - PZ], fov, o); };
  const hold = (prop, key, side = "R", o = {}) => { const c = CH[key]; H.hold(prop, c, key, side); const ry = c.root.rotation.y; prop.rotation.y = ry + (o.ry || 0); prop.visible = true;
    if (o.out || o.fwd || o.dy) { const hw = c[side].wr.getWorldPosition(new V3()), r = c.root.getWorldPosition(new V3()); const lx = hw.x - r.x, lz = hw.z - r.z, l = Math.hypot(lx, lz) || 1;
      prop.position.x += (lx / l) * (o.out || 0) + Math.sin(ry) * (o.fwd || 0); prop.position.z += (lz / l) * (o.out || 0) + Math.cos(ry) * (o.fwd || 0); prop.position.y += o.dy || 0; }
    return prop; };
  const glow = (k, col, a, b = a + 999) => { if (f >= a && f < b) B.glow[k].color.set(col); };
  const open = (k, a, n = 14) => { B.door[k].rotation.y = 1.25 * sm(k01(a, a + n)); };   // inward, into the hall
  const dogPlay = (name, t) => { const c = B.dogClips.find((x) => x.name === name); B.dogMix.stopAllAction(); const ac = B.dogMix.clipAction(c); ac.reset(); ac.play(); B.dogMix.setTime(t % c.duration); };
  const gaze = (key, tx, ty, tz) => { const c = CH[key]; c.root.updateMatrixWorld(true); const h = c.headG.getWorldPosition(new V3()); const dx = PX + tx - h.x, dz = PZ + tz - h.z; const yaw = Math.atan2(dx, dz) - c.root.rotation.y; return { neckY: Math.max(-0.9, Math.min(0.9, Math.atan2(Math.sin(yaw), Math.cos(yaw)))), neckX: -Math.atan2(ty - h.y, Math.hypot(dx, dz)) * 0.8 }; };
  const THUMB = { shRX: -0.9, shRZ: -0.15, elR: -1.7, neckX: -0.05 }, WAVE = { shRX: -2.6, shRZ: -0.5, elR: -0.4 - 0.35 * Math.sin(f * 0.5) }, CHEER = { shLX: -2.7, shRX: -2.7, shLZ: 0.25, shRZ: -0.25, elL: -0.2, elR: -0.2 };
  const FLY = { shLX: -2.9, shRX: -2.9, shLZ: 0.12, shRZ: -0.12, elL: -0.05, elR: -0.05, hipL: 0.1, hipR: -0.1, neckX: -0.6 };
  const DOOR = (k) => B.house[k];
  set(0, 0, 40);

  const frame = (a, b, objs, o = {}) => { A.scene.updateMatrixWorld(true); const bx = new THREE.Box3(); for (const ob of objs) { if (!ob) continue; if (ob.isVector3) { bx.expandByPoint(ob); continue; } ob.updateMatrixWorld(true); bx.expandByObject(ob); }
    const c = bx.getCenter(new V3()), sz = bx.getSize(new V3()), fov = o.fov || 46, vt = 2 * Math.tan(fov * Math.PI / 360), hz = vt * 9 / 16;
    const ry = o.ry ?? 0, el = o.el ?? 0.22, band = o.band || 0.42, top = o.top ?? 0.13;
    const across = Math.abs(sz.x * Math.cos(ry)) + Math.abs(sz.z * Math.sin(ry)), along = Math.abs(sz.x * Math.sin(ry)) + Math.abs(sz.z * Math.cos(ry));
    const d = Math.max((sz.y * Math.cos(el) + along * Math.sin(el)) / (band * vt), across / (0.78 * hz), o.min || 3) + along / 2;
    const pos = c.clone().add(new V3(Math.sin(ry) * Math.cos(el), Math.sin(el), Math.cos(ry) * Math.cos(el)).multiplyScalar(d));
    const look = c.clone(); look.y -= (0.5 - (top + band / 2)) * vt * (d - along / 2) / Math.cos(el);
    if (o.lat) { const sx = Math.cos(ry) * o.lat, sz2 = -Math.sin(ry) * o.lat; pos.x += sx; pos.z += sz2; look.x += sx; look.z += sz2; }
    cam(a, b, [pos.x - PX, pos.y, pos.z - PZ], [look.x - PX, look.y, look.z - PZ], fov, o); };
  const hd = (k) => CH[k].headG;
  for (const k of CAST) CH[k].root.rotation.order = "YXZ";
  const headTo = (k, t) => { const c = CH[k]; c.root.updateWorldMatrix(true, true); const h = c.headG.getWorldPosition(new V3()); c.root.position.x += PX + t[0] - h.x; c.root.position.y += t[1] - h.y; c.root.position.z += PZ + t[2] - h.z; c.root.updateWorldMatrix(true, true); return c.headG.getWorldPosition(new V3()); };
  const chase = (a, b, k, off, lookAt, fov = 46, o = {}) => { const h = CH[k].headG.getWorldPosition(new V3()); cam(a, b, [h.x - PX + off[0], h.y + off[1], h.z - PZ + off[2]], lookAt || [h.x - PX, h.y, h.z - PZ], fov, { push: 0, drift: 0, blur: 0, ...o }); };
  const pitch = (k, a) => { CH[k].root.rotation.x = a; CH[k].root.updateMatrixWorld(true); };

  // ---------- 1 (0-51) "As of this morning, I'm Gary." FRAME 0: Doug under Gary's painting, the door flashes green + opens ----------
  if (f < 52) { set(0, -12, 24); glow("gary", "#36ff6a", 0); open("gary", 4, 18);
    put("doug", 2.0, 0, -11.0, 0.12, idle({ ...THUMB, neckY: 0.05, neckX: -0.12 }), "smug");
    cam(0, 51, [2.4, 3.1, -4.6], [0.9, 6.0, -15.0], 68, { push: 0.07, drift: -0.3, blur: 0 }); return S; }
  // ---------- 2 (52-123) "Every door here opens for whoever matches the painting above it." the lady at her door: green ----------
  if (f < 124) { set(-40, -10, 30); glow("lady", "#36ff6a", 86); open("lady", 88, 16);
    const k = k01(52, 82); const at = k >= 1; put("lady", -41.4, 0, lerp(-4.0, -11.6, k), at ? 0.5 : Math.PI + 0.25, at ? idle({ shRX: -0.8, shRZ: -0.2, elR: -1.3 }) : walk(f * 0.22), "smile");
    frame(52, 123, [hd("lady"), B.pic.lady], { ry: 0.45, el: 0.05, band: 0.44, top: 0.11, fov: 62 }); return S; }
  // ---------- 3 (124-169) "Not the owner. The face." the long-haired stranger: green, a smug look back, in ----------
  if (f < 170) { set(-40, 12, 30); glow("hippie", "#36ff6a", 140); open("hippie", 142, 12);
    const k = k01(124, 140), w = k01(158, 169); const at = k >= 1 && w <= 0; put("hippie", -40.4, 0, lerp(4.0, 11.4, k) + 2.4 * w, at ? Math.PI - 0.5 : 0, at ? idle({ ...THUMB }) : walk(f * 0.22), "smug");
    frame(124, 169, [hd("hippie"), B.pic.hippie], { ry: Math.PI - 0.45, el: 0.05, band: 0.44, top: 0.11, fov: 62 }); return S; }
  // ---------- 4 (170-250) "Look like the painting, and the house is yours. The job too." in the doorway, the owner's chef hat on ----------
  if (f < 251) { set(-40, 14, 26); glow("hippie", "#36ff6a", 0); open("hippie", 0, 1);
    put("hippie", -40.0, 0, 12.4, Math.PI, idle({ ...THUMB, neckX: -0.05 }), "grin");
    if (!B.chef) { B.chef = new THREE.Group(); const w = std2(THREE, "#ffffff"); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.7, 0.9, 16), w); b.position.y = 0.95; B.chef.add(b); const t = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 10), w); t.scale.y = 0.6; t.position.y = 1.5; B.chef.add(t); CH.hippie.headG.add(B.chef); B.chef.traverse((m) => { if (m.isMesh) m.userData.nd = "skip"; }); }
    B.chef.visible = true;
    frame(170, 250, [hd("hippie"), B.pic.hippie], { ry: Math.PI + 0.25, el: 0.04, band: 0.46, top: 0.1, fov: 62, push: 0.1 }); return S; }
  if (B.chef) B.chef.visible = false;
  // ---------- 5 (251-317) "Get a bad haircut, and you're sleeping outside." the owner with a bowl cut: red, pillow under his arm ----------
  if (f < 318) { set(-40, 14, 26); glow("hippie", "#ff2a2a", 251); B.door.hippie.rotation.y = 0;
    put("bowl", -40.4, 0, 9.6, Math.PI, idle({ shLX: -0.2, shLZ: 0.3, elL: -0.2, neckX: 0.05 }), f < 285 ? "shock" : "sad");
    if (!B.pillow) { B.pillow = new THREE.Group(); const pm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.3, 1.0), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1 })); pm.position.y = -0.55; B.pillow.add(pm); pm.userData.name = "pillow"; pm.castShadow = true; A.scene.add(B.pillow); }
    B.pillow.visible = true; hold(B.pillow, "bowl", "L", { out: 0.55 });
    frame(251, 317, [hd("bowl"), B.pic.hippie], { ry: Math.PI - 0.3, el: 0.04, band: 0.46, top: 0.1, fov: 62 }); return S; }
  if (B.pillow) B.pillow.visible = false;
  // ---------- 6 (318-375) "For 20 years, I've wanted Gary's life." Doug (curls) behind his hedge, his own painting behind him ----------
  if (f < 376) { set(-3, 14, 26); put("dougC", -3.0, 0, 14.4, Math.PI + 0.15, idle({ neckX: 0.06 }), "smug");
    frame(318, 375, [hd("dougC"), B.pic.doug], { ry: Math.PI - 0.3, el: 0.06, band: 0.46, top: 0.1, fov: 62, drift: 0.5 }); return S; }
  // ---------- 7 (376-397) "The red car." / (398-422) "The pool." ----------
  if (f < 398) { set(-13, -10, 20); cam(376, 397, [-4.4, 3.4, -1.8], [-13.5, 2.4, -10.8], 46, { push: 0.12, drift: -0.8 }); return S; }
  if (f < 423) { set(17, -11, 20); B.must.gary.visible = true; put("gary", 14.6, 0, -6.2, 0.55, idle({ shRX: -0.4, elR: -0.4 }), "smile");
    cam(398, 422, [17.2, 4.6, 3.8], [15.4, 3.3, -8.0], 50, { push: 0.1, drift: 0.5 }); return S; }
  // ---------- 8 (423-492) "The best job in town: human cannonball." BOOM, Gary in his helmet flies over the cheering square ----------
  if (f < 493) { set(SQ[0], SQ[1] - 40, 60); const T = 440; B.helmet.visible = true;
    if (f >= T && f < T + 6) { B.flash.visible = true; const m = B.mouth.getWorldPosition(new V3()); B.flash.position.set(m.x - PX, m.y, m.z - PZ); }
    puff(f, T);
    if (f >= T) { const t = (f - T) / 30, m0 = [SQ[0], 13.5, SQ[1] - 40.5]; const x = m0[0] + 6 * t, z = m0[2] - 22 * t, y = m0[1] + 26 * t - 7 * t * t;
      put("gary", x, y, z, Math.PI, addPose(POSES.idle(f), FLY), "laugh", { feet: false }); pitch("gary", 0.6); }
    if (f >= 450) { chase(450, 492, "gary", [2.6, -1.0, -8.5], null, 44); return S; }
    cam(423, 449, [SQ[0] + 14, 5, SQ[1] - 12], [SQ[0], 9.5, SQ[1] - 36], 56, { push: 0.06, drift: 0.4 }); return S; }
  // ---------- 9 (493-564) "Always in bandages. That's how tough he is." Gary limps past ----------
  if (f < 565) { set(-4, 2, 24); B.bandage.visible = true; B.sling.visible = true;
    const x = lerp(-12, 0, k01(493, 564)); put("gary", x, 0, 3.0, HP, walk(f * 0.16, { shLX: -0.1, shRX: -0.6, shRZ: -0.1, elR: -1.5, neckX: 0.1, neckY: 0.4 }), "worried");
    frame(493, 564, [hd("gary"), B.sling], { ry: 0.85, el: 0.06, band: 0.42, top: 0.12, fov: 46 }); return S; }
  // ---------- 10 (565-651) "This morning, Gary shaved off his mustache. In his window." he snaps a packed suitcase shut, then the razor ----------
  if (f < 652) { set(5, -18, 20); B.inLight.visible = true; const SH = 620;
    const key = f < SH ? "gary" : "garyS"; if (f >= SH && f < SH + 22) B.foam.visible = true;
    const sc = B.suitcase; sc.visible = true; sc.position.set(4.3, 3.18, -15.3); sc.rotation.y = 0.25; B.lid.rotation.x = -1.7 * (1 - sm(k01(574, 592)));
    const pose = f < 600 ? idle({ neckX: 0.4, neckY: 0.45 }) : idle({ shRX: -1.25, shRZ: -0.55, elR: -2.0 + 0.25 * Math.sin(f * 0.6), neckX: -0.05 });
    put(key, 6.8, 0, -17.4, -0.1, pose, f < 600 ? "smile" : "smug"); if (f >= 600) hold(B.razor, key, "R");
    frame(565, 651, [hd(key), sc], { ry: 0.05, el: 0.04, band: 0.42, top: 0.12, fov: 44, push: 0.08 }); return S; }
  // ---------- 11 (652-687) "Looking right at me." Gary, shaved, stares straight out of the window ----------
  if (f < 688) { set(5, -18, 20); B.inLight.visible = true; const sc = B.suitcase; sc.visible = true; sc.position.set(4.3, 3.18, -15.3); sc.rotation.y = 0.25;
    put("garyS", 6.8, 0, -17.4, 0, idle({ neckX: 0.02 }), "suspicious", { noBlink: true }); face(652, 687, "garyS", 8.6, 0, 0.1, 40, { push: 0.1, ly: -0.9 }); return S; }
  // ---------- 12 (688-720) "Big mistake, Gary." Doug's slow grin ----------
  if (f < 721) { set(-4, 14, 24); put("dougC", -3.0, 0, 14.4, Math.PI + 0.05, idle({ neckX: 0.05 }), f < 700 ? "suspicious" : "smug"); face(688, 720, "dougC", 7.6, 0.4, 0.1, 42, { push: 0.12, ly: -0.9 }); return S; }
  // ---------- 13 (721-779) "I shaved my head. Bye bye, curls." the curls drop off ----------
  if (f < 780) { set(-4, 14, 24); const D = 750; const key = f < D ? "dougC" : "dougB";
    put(key, -3.0, 0, 14.4, Math.PI + 0.05, idle({ shRX: -2.4, shRZ: -0.3, elR: -1.2 + 0.4 * Math.sin(f * 0.8), neckX: 0.15 }), f < D ? "worried" : "grin");
    if (f >= D && f < D + 16) { const t = k01(D, D + 14), c = B.clump; c.visible = true; const h = CH[key].headG.getWorldPosition(new V3()); c.position.set(h.x - PX + 0.8 + 0.6 * t, lerp(h.y + 0.6, 3.4, t * t), h.z - PZ - 0.9); c.rotation.z = 2 * t; }
    if (f >= D) hold(B.razor, key, "R");
    face(721, 779, key, 8.4, 0.3, 0.2, 44, { push: 0.1, ly: -0.9 }); return S; }
  // ---------- 14 (780-847) "I glued on a mustache. Superglue. The good stuff." ----------
  if (f < 848) { set(-4, 14, 24); const G = 802; const key = f < G ? "dougB" : "doug"; B.must.doug.visible = true;
    put(key, -3.0, 0, 14.4, Math.PI + 0.05, f < G ? idle({ shRX: -1.6, shRZ: -0.4, elR: -1.9, neckX: 0.05 }) : idle({ shRX: -1.0, shRZ: -0.25, elR: -1.25, neckX: 0.15 }), f < G ? "suspicious" : "grin");
    if (f >= 812) hold(B.glue, key, "R", { fwd: 0.7, out: 0.2 });
    if (f < 812) face(780, 811, key, 7.6, 0, 0.1, 42, { push: 0.1, ly: -0.9 }); else frame(812, 847, [hd(key), B.glue], { ry: Math.PI - 0.2, el: 0.05, band: 0.44, top: 0.11, fov: 44 }); return S; }
  // ---------- 15 (848-897) "Gary's door went green." Doug walks up: green, open, in ----------
  if (f < 898) { set(0, -12, 24); glow("gary", "#36ff6a", 866); open("gary", 868, 12);
    const k = k01(848, 866), w = k01(884, 897); const at = k >= 1 && w <= 0; put("doug", 0.4, 0, lerp(-3.6, -11.2, k) - 2.6 * w, at ? 0.6 : Math.PI, at ? idle({ ...THUMB }) : walk(f * 0.22), "grin");
    frame(848, 897, [hd("doug"), B.pic.gary], { ry: 0.5, el: 0.05, band: 0.46, top: 0.1, fov: 62 }); return S; }
  // ---------- 16 (898-918) "His car." / (919-937) "His pool." ----------
  if (f < 919) { set(-13, -10, 20); put("doug", -9.4, 0, -6.2, 0.4, idle({ shRX: -1.2, shRZ: -0.3, elR: -0.5, neckX: 0.05 }), "laugh");
    cam(898, 918, [-7.4, 4.6, 4.4], [-10.4, 3.0, -8.0], 48, { push: 0.1, drift: -0.5 }); return S; }
  if (f < 938) { set(17, -11, 20); put("doug", 14.6, 0, -6.2, 0.55, idle({ ...WAVE }), "laugh");
    cam(919, 937, [17.2, 4.6, 3.8], [15.4, 3.3, -8.0], 50, { push: 0.1, drift: -0.5 }); return S; }
  // ---------- 17 (938-1006) "His dog. Dogs don't check paintings." the dog shakes its head "no" and barks; Doug backs off ----------
  if (f < 1007) { set(0, -6, 20); const back = k01(972, 995);
    put("doug", 0.4, 0, -3.4 + 1.2 * back, Math.PI - 0.7, idle({ shLZ: -0.5, shRZ: 0.5, shLX: -0.4, shRX: -0.4, elL: -1.2, elR: -1.2, neckX: 0.3 }), f < 966 ? "smile" : "worried");
    B.dog.visible = true; B.dog.scale.setScalar(1.5); B.dog.position.set(0.2, 0, -7.4 + 0.3 * back); B.dog.rotation.y = 0.5; dogPlay(f < 966 ? "sniff" : (f < 990 ? "negative" : "jump"), (f - 938) / 30);
    cam(938, 1006, [24.0, 3.0, -5.2], [0.3, 2.8, -5.2], 46, { push: 0.12, drift: 0.3 }); return S; }
  // ---------- 18 (1007-1123) "And Gary? ...No door opens for him." Gary (shaved) tries two doors: red, red. He turns round smiling ----------
  if (f < 1124) { const first = f < 1076, k = first ? "hippie" : "doug", a = first ? 1007 : 1076, red = a + 28, hx = first ? -40 : 0; set(hx, 12, 26);
    const w = k01(a, red - 2), turn = sm(k01(red + 4, red + 12)); glow(k, "#ff2a2a", red);
    put("garyS", hx + 0.4, 0, lerp(5.2, 12.0, w), lerp(0, Math.PI, turn), w < 1 ? walk(f * 0.2) : idle({ shLZ: 0.5 * turn, shRZ: -0.5 * turn, elL: -0.4 * turn, elR: -0.4 * turn }), turn > 0.5 ? "smile" : "suspicious");
    frame(a, first ? 1075 : 1123, [hd("garyS"), B.pic[k]], { ry: Math.PI - 0.3, el: 0.05, band: 0.42, top: 0.07, fov: 62 }); return S; }
  // ---------- 19 (1124-1199) "He grabbed his suitcase and left. Smiling." skipping off with the suitcase ----------
  if (f < 1200) { set(30, 0, 30); const x = lerp(10, 40, k01(1124, 1199)); const hop = 0.35 * Math.abs(Math.sin(f * 0.22));
    put("garyS", x, hop, 2.6, HP, walk(f * 0.22, { shRX: 0.1 }), "laugh", { feet: false }); hold(B.case2, "garyS", "R", { out: 0.3, ry: HP, dy: 0.4 });
    frame(1124, 1199, [hd("garyS"), B.case2], { ry: HP - 0.7, el: 0.08, band: 0.46, top: 0.11, fov: 46 }); return S; }
  // ---------- 20 (1200-1234) "Then came Sunday." the square: cannon, banners ----------
  if (f < 1235) { set(SQ[0], SQ[1] - 40, 60); crowd(f, put, idle, CHEER, 1);
    cam(1200, 1234, [SQ[0] + 2, 9, SQ[1] + 6], [SQ[0], 8, SQ[1] - 40], 58, { push: 0.1 }); return S; }
  // ---------- 21 (1235-1302) "The whole town chanted my name. Well, his." Doug waves like a star ----------
  if (f < 1276) { set(SQ[0] - 24, SQ[1] - 40, 50); const ry = 0.5, cx = SQ[0] - 30 + Math.sin(ry) * 8, cz = SQ[1] - 50 + Math.cos(ry) * 8;
    ["e1", "e4", "e2", "hippie", "e3"].forEach((k, i) => { const o = (i - 2) * 3.3; const dz = i % 2 ? -2.6 : 0; put(k, cx + Math.cos(ry) * o + Math.sin(ry) * dz, 0, cz - Math.sin(ry) * o + Math.cos(ry) * dz, ry, idle({ ...CHEER, shLZ: 0.06, shRZ: -0.06, shLX: -2.5 - 0.25 * Math.sin(f * 0.4 + i), shRX: -2.5 - 0.25 * Math.cos(f * 0.4 + i) }), "laugh"); });
    const lx = cx + Math.cos(ry) * 0.9, lz = cz - Math.sin(ry) * 0.9;
    cam(1235, 1275, [lx + Math.sin(ry) * 38, 7.0, lz + Math.cos(ry) * 38], [lx, 4.6, lz], 50, { push: 0.06 }); return S; }
  if (f < 1303) { set(SQ[0], SQ[1] - 40, 60);
    put("doug", SQ[0] + 5.5, 0, SQ[1] - 22, 0.3, idle(f < 1276 ? WAVE : { ...WAVE, neckY: -0.3 }), f < 1276 ? "laugh" : "smug");
    face(1276, 1302, "doug", 8.4, 0.6, 0.2, 44, { push: 0.08, ly: -0.9 }); return S; }
  // ---------- 22 (1303-1338) "They loaded me into the cannon." Doug's head at the cannon mouth, eyes wide ----------
  const inCannon = (fc, extra = {}) => { A.scene.updateMatrixWorld(true); const m = B.mouth.getWorldPosition(new V3()); const q = B.barrel.getWorldQuaternion(new THREE.Quaternion()); const dir = new V3(0, 0, -1).applyQuaternion(q);
    const c = CH.doug; placeChar(c, [m.x, m.y, m.z], Math.PI, idle({ neckX: -0.9, ...extra }), fc, H.blink(31), null); c.root.visible = true; pitch("doug", Math.atan2(-dir.z, dir.y));
    const t = m.clone().addScaledVector(dir, 0.7); headTo("doug", [t.x - PX, t.y, t.z - PZ]); return m; };
  if (f < 1339) { set(SQ[0], SQ[1] - 30, 40); const m = inCannon("shock");
    cam(1303, 1338, [m.x - PX + 2.6, m.y - 1.2, m.z - PZ - 7.4], [m.x - PX, m.y + 0.2, m.z - PZ], 44, { push: 0.1 }); return S; }
  // ---------- 23 (1339-1414) "From inside, you see where Gary lands. The church bell." looking out of the barrel at the tower, then the zoom on the bell ----------
  if (f < 1415) { set(SQ[0], SQ[1] - 90, 90); B.barrel.updateWorldMatrix(true, false); const e = B.barrel.localToWorld(new V3(0, 0.5, -6.0 - 2.5 * k01(1339, 1414))); const bell = [CHU[0], B.bellY, CHU[1]];
    const k = sm(k01(1388, 1412)); cam(f, f + 1, [e.x - PX, e.y, e.z - PZ], [lerp(CHU[0], bell[0], k), lerp(B.bellY + 6, bell[1], k), bell[2]], lerp(52, 11, k), { push: 0, drift: 0, blur: 0 }); return S; }
  // ---------- 24 (1415-1491) "I pulled at the mustache. Superglue. The good stuff." ----------
  if (f < 1492) { set(SQ[0], SQ[1] - 30, 40); const m = inCannon(f < 1450 ? "worried" : "horror", { shRX: -2.0 - 0.3 * Math.sin(f * 0.9), shRZ: -0.2, elR: -1.4 });
    cam(1415, 1491, [m.x - PX + 0.6, m.y - 1.0, m.z - PZ - 7.0], [m.x - PX, m.y + 0.1, m.z - PZ], 42, { push: 0.1 }); return S; }
  // ---------- 25 (1492-1510) "Boom." ----------
  if (f < 1511) { set(SQ[0], SQ[1] - 40, 60); const T = 1492; puff(f, T);
    if (f < T + 6) { B.flash.visible = true; const m = B.mouth.getWorldPosition(new V3()); B.flash.position.set(m.x - PX, m.y, m.z - PZ); }
    { const t = (f - T) / 30, m0 = [SQ[0], 13.5, SQ[1] - 40.5]; put("doug", m0[0] + 5 * t, m0[1] + 24 * t - 6 * t * t, m0[2] - 22 * t, Math.PI, addPose(POSES.idle(f), FLY), "horror", { feet: false }); pitch("doug", 1.1); }
    cam(1492, 1510, [SQ[0] + 14, 5, SQ[1] - 12], [SQ[0], 9.5, SQ[1] - 36], 56, { push: 0.04, drift: 0.3 }); return S; }
  // ---------- 26 (1511-1589) "Halfway over, I saw my old house. My door went green." ----------
  if (f < 1590) { set(0, 10, 40); glow("doug", "#36ff6a", 1560); open("doug", 1562, 12);
    if (f < 1560) { const x = lerp(-16, -2, k01(1511, 1559)), y = 24; put("doug", x, y, 4, HP, addPose(POSES.idle(f), { ...FLY, neckX: -0.9 }), "shock", { feet: false }); pitch("doug", 1.1);
      cam(1511, 1559, [x + 6, 34, -8], [x + 0.5, 8, 16], 46, { push: 0.04, blur: 0, drift: 0 }); }
    else frame(1560, 1589, [B.pic.doug, B.door.doug], { ry: Math.PI + 0.35, el: 0.55, band: 0.42, top: 0.12, fov: 50, blur: 0 });
    return S; }
  // ---------- 27 (1590-1662) "For a man in a curly wig, lying in my hammock." starts on the wig, pulls back to the whole hammock ----------
  const lounge = (pose, fc) => { const c = put("garyW", 15.5, 0, 11.5, -HP, addPose(A.bedSit, pose), fc, { feet: false }); pitch("garyW", -0.45);
    A.scene.updateMatrixWorld(true); const w = c.waist.getWorldPosition(new V3()); c.root.position.x += PX + 15.9 - w.x; c.root.position.y += 2.95 - w.y; c.root.position.z += PZ + 11.5 - w.z; A.scene.updateMatrixWorld(true);
    return c.headG.getWorldPosition(new V3()); };
  if (f < 1663) { set(15, 10, 24); const h = lounge({ shLX: -0.3, shLZ: 0.5, elL: -1.9, shRX: -0.3, shRZ: -0.5, elR: -1.9, neckX: 0.25 }, "smug"); const hx = h.x - PX, hz = h.z - PZ;
    path(1590, 1662, [hx - 5.0, h.y + 1.8, hz - 2.8], [hx - 13.0, h.y + 4.6, hz - 7.5], [hx, h.y - 0.2, hz], [15.3, 2.9, 11.5], 46); return S; }
  // ---------- 28 (1663-1678) "Gary waved." up at the sky ----------
  if (f < 1679) { set(15, 10, 24); lounge({ ...WAVE, shRX: -2.9, shLX: -0.3, shLZ: 0.5, elL: -1.9, neckX: -0.2 }, "laugh");
    frame(1663, 1678, [hd("garyW"), CH.garyW.R.wr], { ry: -HP - 0.4, el: 0.35, band: 0.44, top: 0.11, fov: 46 }); return S; }
  // ---------- 29 (1679-1767) "Twenty years. All he needed was a fool with a haircut." Doug flies at the bell: BONG on the cut ----------
  { set(CHU[0], CHU[1], 60); const bx = CHU[0], bz = CHU[1];
    if (f < 1712) { put("doug", bx + 2, B.bellY - 30, bz + 120, Math.PI + 0.1, addPose(POSES.idle(f), { ...FLY, neckX: -0.95 }), "shock", { feet: false }); pitch("doug", 1.1);
      face(1679, 1711, "doug", 9.0, 0, 0.6, 46, { ry: Math.PI, push: 0.08, ly: -0.6 }); return S; }
    const k = Math.pow(k01(1712, 1752), 1.25), hit = f >= 1752;
    put("doug", bx, 0, bz, Math.PI, addPose(POSES.idle(f), hit ? { shLX: -1.5, shRX: -1.5, shLZ: 1.2, shRZ: -1.2, elL: 0, elR: 0, neckX: -0.4 } : FLY), hit ? "horror" : "shock", { feet: false }); pitch("doug", 1.35);
    headTo("doug", [bx + 1.8, B.bellY + 0.4, bz + lerp(70, 3.7, k)]);
    if (hit) { B.bellMesh.rotation.x = -0.14 * Math.sin((f - 1752) * 0.55) * Math.exp(-(f - 1752) / 20); cam(1752, 1767, [bx + 15.0, B.bellY + 2.4, bz + 1.0], [bx + 1.4, B.bellY - 0.2, bz + 2.8], 44, { push: 0.06, blur: 0 }); }
    else chase(1712, 1751, "doug", [3.5, 4.5, 13], [bx, B.bellY, bz], 46);
    return S; }
}

function std2(THREE, c) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }); }
// the crowd in the square: 4 in a row in front of the banners, cheering (they never cross)
function crowd(f, put, idle, CHEER, v) {
  const row = [["e1", -18], ["e2", -9.5], ["e3", 9.5], ["e4", 18]];
  for (const [k, dx] of row) put(k, SQ[0] + dx, 0, SQ[1] - 46, 0.0, idle({ ...CHEER, shLX: -2.5 - 0.25 * Math.sin(f * 0.4 + dx), shRX: -2.5 - 0.25 * Math.cos(f * 0.4 + dx) }), "laugh");
}
// smoke puffs from the cannon mouth after the shot at T
function puff(f, T) {
  if (f < T) return; B.mouth.updateMatrixWorld(true); const m = B.mouth.getWorldPosition(B.mouth.position.clone().set(0, 0, 0)), t = (f - T) / 30;
  B.smoke.forEach((s, i) => { if (t > 1.6) return; s.visible = true; const a = i * 0.63; s.position.set(m.x - PX + Math.cos(a) * 3 * t, m.y + 1.4 * t + (i % 3) * 0.4, m.z - PZ + Math.sin(a) * 3 * t - 1.5 * t); s.scale.setScalar(0.6 + 1.2 * t); });
}
