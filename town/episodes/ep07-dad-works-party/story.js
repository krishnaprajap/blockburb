// TOWN Ep07 "In This Town, Every Dad Parties Except Mine" (15 Dec 2026). Voice = the owner's 3 takes (+ his HUSS meme sound); captions + frames from work/words.json.
// The party floor = a big pink inflatable slab; the pump behind the tent keeps it up; Dad works it alone; 36 kids take the long handle for one night.
// Crowds = real characters (a pool of dads + kids placed only where the camera sees them); the pump, floor, tent, tower and car are the set. Rule 15: a bright frame 0.
import { begin, endEp } from "/eplib.js";

const END = 1752;                                  // the last word ends at 58.04 s = f1741: a hard cut 0.3 s later (it loops)
const PX = -23000, PZ = 0;                         // the party square on empty land
const HP = Math.PI / 2, TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
const FW = 75, FD = 45;                            // the floor: half width, half depth
const PIV = [128, 3.4, -62];                         // the pump's pivot (local): the long handle runs +x from here
const STROKES = [88, 94, 100, 845, 851, 857, 1344, 1352, 1360, 1368, 1376, 1384];   // the owner's HUSS hits (frames) = one pump stroke each
let B = null;

const DAD = [   // the dad crowd (data): 8 looks x 10 shirt colours
  { skin: "#e9c19c", shirt: { type: "polo", base: "#2f4f7a", collar: "#e8ecf2" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#6b4a2e", hair: { color: "#5a3a24", style: "short", top: 0.3 }, mustache: "#5a3a24", belly: true, anime: { style: "man", iris: "#5a3a24", brow: "#5a3a24" } },
  { skin: "#d6a27a", shirt: { type: "polo", base: "#4f8a4b", collar: "#3c6e3a" }, pants: { base: "#6b6f78", shorts: true }, shoes: "#f4f4f2", hair: { color: "#9a9aa2", style: "short", top: 0.3 }, glasses: true, belly: true, anime: { style: "man", iris: "#4a6a5a", brow: "#7a7a82" } },
  { skin: "#8d5a3b", shirt: { type: "hawaii", base: "#e86a3a", flower: "#ffd84a", leaf: "#2f7a4a" }, pants: { base: "#d9c79c", shorts: true }, shoes: "#3a2a20", hair: { color: "#2a2228", style: "curly" }, mustache: "#1c1a22", belly: true, anime: { style: "man", iris: "#5a3420", brow: "#2a2228" } },
  { skin: "#f0c8a8", shirt: { type: "polo", base: "#8fc3e8", collar: "#f4f4f2" }, pants: { base: "#b49a6e" }, shoes: "#5a3a24", hair: { color: "#7a5a3a", style: "neat" }, anime: { style: "man", iris: "#3a6a9a", brow: "#7a5a3a" } },
  { skin: "#c98d5e", shirt: { type: "tee", base: "#9aa0a8", stripe: "#2f6fd6" }, pants: { base: "#2c3550", shorts: true }, shoes: "#f4f4f2", hair: { color: "#1c1a22", style: "short" }, mustache: "#1c1a22", belly: true, anime: { style: "man", iris: "#5a3a24", brow: "#1c1a22" } },
  { skin: "#ecc19b", shirt: { type: "tee", base: "#ffd84a", stripe: "#e0435b" }, pants: { base: "#5a4636" }, shoes: "#2f6fd6", hair: { color: "#17141b", style: "short" }, stubble: "#17141b", anime: { style: "man", iris: "#5a3420", brow: "#2a2228" } },
  { skin: "#b8794f", shirt: { type: "hoodie", base: "#e0435b" }, pants: { base: "#3a4a6a" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "short" }, belly: true, anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" } },
  { skin: "#f0c8a8", shirt: { type: "polo", base: "#f2a33a", collar: "#fff4d6" }, pants: { base: "#6a6f8a" }, shoes: "#f4f4f2", hair: { color: "#2a2420", style: "short", top: 0.3 }, glasses: true, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
];
const PAL = ["#ff5e8a", "#ffd23f", "#3fc1ff", "#7be07a", "#ff8f3a", "#b58cff", "#ff6b6b", "#2fd6b0", "#f2f2ee", "#ff9ad5"];
const KID = [
  { skin: "#ecc19b", shirt: { type: "hoodie", base: "#ff9a3c" }, pants: { base: "#3a5fb0" }, shoes: "#f4f4f2", hair: { color: "#6a3a1c", style: "messy" }, anime: { style: "boy", iris: "#c07a22", brow: "#4a2c18" } },
  { skin: "#c98d5e", girl: true, shirt: { type: "cute", base: "#9fe3c8", accent: "#2fb28a" }, pants: { base: "#f2e6a8" }, shoes: "#ffd0dc", hair: { color: "#2a2420", style: "long" }, anime: { style: "girl", iris: "#3a7a5a", brow: "#2a2420" } },
  { skin: "#f0c8a8", shirt: { type: "hoodie", base: "#e0435b" }, pants: { base: "#3a4a6a" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "short" }, anime: { style: "boy", iris: "#3a6a9a", brow: "#7a5a3a" } },
  { skin: "#8d5a3b", shirt: { type: "tee", base: "#ffd84a", stripe: "#e0435b" }, pants: { base: "#5a4636" }, shoes: "#2f6fd6", hair: { color: "#17141b", style: "curls" }, anime: { style: "boy", iris: "#5a3420", brow: "#2a2228" } },
  { skin: "#ecc19b", girl: true, shirt: { type: "cute", base: "#ffc2d9", accent: "#ff6f9c" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" }, anime: { style: "girl", iris: "#6a4a2a", brow: "#5a3420" } },
];
const OUT = {
  hexp: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#ffd23f", tee: "#ffffff", print: "#e0243f", chain: true, tag: "HEX" }, pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  dadh: { skin: "#d9a77c", shirt: { type: "tee", base: "#f2f2ee", stripe: "#ff7a2f" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#6b4a2e", gloves: "#ffcf40", stubble: "#2a2420", hair: { color: "#2a2420", style: "short", top: 0.3 }, cap: { color: "#ff7a2f", back: true }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
  doyle: { skin: "#8d5a3b", shirt: { type: "hawaii", base: "#e0435b", flower: "#ffd84a", leaf: "#2f7a4a" }, pants: { base: "#f2e6a8", shorts: true }, shoes: "#3a2a20", hair: { color: "#2a2228", style: "curly" }, mustache: "#1c1a22", belly: true, anime: { style: "man", iris: "#5a3420", brow: "#2a2228" } },
  mayor: { skin: "#f0c8a8", shirt: { type: "suit", base: "#7a2a4a", tie: "#ffd84a" }, pants: { base: "#7a2a4a" }, shoes: "#2a2024", hair: { color: "#b0b4bc", style: "neat" }, anime: { style: "man", iris: "#4a6a8a", brow: "#8a9098" } },
};
const ND = 70, NK = 30;   // dads + kids in the pools
for (let i = 0; i < ND; i++) { const t = DAD[i % DAD.length], c = PAL[(i * 3 + 1) % PAL.length], sh = { ...t.shirt, base: c };
  OUT["d" + i] = { ...t, shirt: sh, cap: i % 3 === 0 ? { color: PAL[(i * 7 + 2) % PAL.length], back: true } : undefined }; if (!OUT["d" + i].cap) delete OUT["d" + i].cap; }
for (let i = 0; i < NK; i++) { const t = KID[i % KID.length], c = PAL[(i * 3 + 4) % PAL.length]; OUT["k" + i] = { ...t, shirt: { ...t.shirt, base: c } }; }
const CAST = Object.keys(OUT);
// the dad spots on the floor (local x, z) + each dad's own bounce: phase, period (frames), height (units; 28 = 30 feet)
const SP = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) { const n = r * 10 + c, h = (n * 2654435761 >>> 0) / 4294967296;
  SP.push({ x: -66 + c * 14.4 + (r % 2) * 6 + (h - 0.5) * 3, z: -38 + r * 12.8, ph: Math.floor(h * 40), per: 26 + Math.floor(((n * 40503) % 100) / 100 * 12), amp: 9 + ((n * 7919) % 100) / 100 * 17, ry: (h - 0.5) * 0.7 }); }

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {}, V3 = THREE.Vector3;
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const tag = (o, name, nd = "world") => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.userData.nd = m.userData.nd || nd; if (name) m.userData.name = name; } }); return o; };
  const decor = (m) => { m.userData.nd = "skip"; return m; };
  const txt = (g, s, x, y, size, col = "#fff", font = "Anton, Impact, sans-serif") => { g.font = `${size}px ${font}`; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room;
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  for (let i = 0; i < NK; i++) CH["k" + i].root.scale.setScalar(0.84);

  // ---- ground: grass + a pale paved square under the floor + a path to the pump ----
  const grass = tex(256, 256, (g, w, h) => { g.fillStyle = "#7fd05a"; g.fillRect(0, 0, w, h); g.fillStyle = "#6cc24a"; for (let i = 0; i < 200; i++) g.fillRect((i * 97) % w, (i * 53) % h, 6, 6); }, [240, 171]);
  const ground = box(3600, 1, 3000, new THREE.MeshStandardMaterial({ map: grass, roughness: 1 })); ground.position.set(0, -0.5, -20); ground.userData.ground = true; room.add(ground);
  const pave = tex(256, 256, (g, w, h) => { g.fillStyle = "#e9e2d2"; g.fillRect(0, 0, w, h); g.strokeStyle = "#d6cdb8"; g.lineWidth = 4; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [24, 16]);
  const sq = box(330, 0.2, 230, new THREE.MeshStandardMaterial({ map: pave, roughness: 0.95 })); sq.position.set(0, -0.08, 0); sq.userData.ground = true; room.add(sq);

  // ---- the party floor: a pink inflatable slab whose top plane is hb (back) -> hf (front), animated each frame ----
  const fTex = tex(256, 256, (g, w, h) => { g.fillStyle = "#ff7ab8"; g.fillRect(0, 0, w, h); g.fillStyle = "#ff9ccd"; for (let x = 0; x < w; x += 64) for (let y = 0; y < h; y += 64) if ((x / 64 + y / 64) % 2 === 0) g.fillRect(x, y, 64, 64);
    g.fillStyle = "#fff4a8"; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 71) % w, (i * 37) % h, 3, 0, TAU); g.fill(); } }, [10, 6]);
  const fgeo = new THREE.BoxGeometry(FW * 2, 1, FD * 2);
  W.floor = new THREE.Mesh(fgeo, [std("#ff5fa8", { roughness: 0.55 }), std("#ff5fa8", { roughness: 0.55 }), new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.5 }), std("#e04a90", { roughness: 0.6 }), std("#ff5fa8", { roughness: 0.55 }), std("#ff5fa8", { roughness: 0.55 })]);
  W.floor.castShadow = true; W.floor.receiveShadow = true; W.floor.userData.ground = true; W.floor.userData.nd = "world"; W.floor.userData.name = "floor"; room.add(W.floor);
  W.setFloor = (hb, hf) => { const p = fgeo.attributes.position; for (let i = 0; i < p.count; i++) { if (p.getY(i) > 0) p.setY(i, (hb + hf) / 2); else p.setY(i, 0); } p.needsUpdate = true; fgeo.computeVertexNormals(); fgeo.computeBoundingBox(); fgeo.computeBoundingSphere(); };
  W.setFloor(7, 7);
  // front arch + signs
  const archT = tex(512, 128, (g, w, h) => { g.fillStyle = "#3a2a8a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#ffd23f"; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); txt(g, "SATURDAY PARTY", w / 2, h / 2 + 4, 76, "#ffd23f"); });
  for (const x of [-148, -112]) { const p = cyl(1.0, 1.0, 16, std("#ffd23f")); p.position.set(x, 8, FD + 14); room.add(tag(p, "arch")); }
  const asg = box(40, 8, 1, new THREE.MeshBasicMaterial({ map: archT })); asg.position.set(-130, 14, FD + 14); asg.userData.nd = "skip"; room.add(asg);
  // bunting: strings from pole to pole around the floor, flags hanging
  const flagCols = ["#ff5e8a", "#ffd23f", "#3fc1ff", "#7be07a", "#ff8f3a", "#b58cff"]; let fi = 0;
  const bunting = (a, b, h) => { const n = 18; for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t), y = h - 3.2 * Math.sin(Math.PI * t);
    const fl = box(2.1, 2.6, 0.2, new THREE.MeshStandardMaterial({ color: flagCols[fi++ % 6], roughness: 0.9 })); fl.position.set(x, y - 1.3, z); fl.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + HP; fl.userData.nd = "skip"; room.add(fl); } };
  for (const [x, z] of [[-82, -52], [82, -52], [-82, 52], [82, 52]]) { const p = cyl(0.6, 0.6, 26, std("#c9a56a")); p.position.set(x, 13, z); room.add(tag(p, "pole")); }
  bunting([-82, -52], [82, -52], 25); bunting([-82, 52], [82, 52], 25); bunting([-82, -52], [-82, 52], 25); bunting([82, -52], [82, 52], 25);
  // clock tower (Mr. Doyle's bonk)
  const clk = tex(256, 256, (g, w, h) => { g.fillStyle = "#fff8e0"; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fill(); g.strokeStyle = "#3a2a2a"; g.lineWidth = 10; g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(176, 150); g.stroke(); });
  W.tower = new THREE.Group(); const tb = box(14, 52, 14, std("#f4ead0")); tb.position.y = 26; W.tower.add(tb);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(11, 14, 4), std("#e0435b")); roof.position.y = 59; roof.rotation.y = Math.PI / 4; W.tower.add(roof);
  for (const [dx, dz, ry] of [[7.2, 0, HP], [-7.2, 0, -HP], [0, 7.2, 0], [0, -7.2, Math.PI]]) { const f = new THREE.Mesh(new THREE.CircleGeometry(5.6, 32), new THREE.MeshBasicMaterial({ map: clk })); f.position.set(dx, 42, dz); f.rotation.y = ry; f.userData.nd = "skip"; W.tower.add(f); }
  W.tower.position.set(-96, 0, -10); room.add(tag(W.tower, "tower"));
  // the ticket booth + the mayor's sign
  const bth = new THREE.Group(); const bb = box(12, 9, 8, std("#ffd23f")); bb.position.y = 4.5; bth.add(bb);
  const aw = box(14, 0.8, 10, std("#e0243f")); aw.position.set(0, 10, 0.5); bth.add(aw);
  const bsT = tex(256, 128, (g, w, h) => { g.fillStyle = "#e0243f"; g.fillRect(0, 0, w, h); txt(g, "BOUNCE", w / 2, 36, 52); txt(g, "1 COIN", w / 2, 92, 52, "#ffd23f"); });
  const bsg = box(11, 5.5, 0.3, new THREE.MeshBasicMaterial({ map: bsT })); bsg.position.set(0, 4.8, 4.2); bsg.userData.nd = "skip"; bth.add(bsg);
  bth.position.set(-48, 0, 70); W.booth = bth; room.add(tag(bth, "booth"));
  const magT = tex(512, 160, (g, w, h) => { g.fillStyle = "#6a3fd6"; g.fillRect(0, 0, w, h); g.strokeStyle = "#ffd23f"; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); txt(g, "MAGIC FLOOR", w / 2, h / 2 + 4, 84, "#ffd23f"); });
  const mg = box(22, 6.9, 0.4, new THREE.MeshBasicMaterial({ map: magT })); mg.position.set(-70, 11, 70.5); mg.userData.nd = "skip"; room.add(mg);
  for (const x of [-34, -6]) { const p = cyl(0.5, 0.5, 14, std("#8a6a3a")); p.position.set(x, 7, 70); room.add(tag(p, "pole")); }
  // a windsock that hangs dead flat (the dads blame the wind)
  W.sock = new THREE.Group(); const sp = cyl(0.4, 0.4, 20, std("#999999")); sp.position.y = 10; W.sock.add(sp);
  const ss = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 0.6, 7, 14), std("#ff8f3a")); ss.position.set(0, 17, 0); ss.userData.nd = "skip"; W.sock.add(ss); W.sockMesh = ss;
  W.sock.position.set(55, 0, 66); room.add(tag(W.sock, "windsock"));
  // Mr. Doyle's car (a bright blue hatchback) at the floor's low front edge
  const car = new THREE.Group(); const cb = box(15, 4.2, 7.2, std("#2f6fd6", { roughness: 0.4 })); cb.position.y = 3.2; car.add(cb);
  const cc = box(8.5, 3.4, 6.6, std("#3a82f0", { roughness: 0.4 })); cc.position.set(-0.8, 6.6, 0); car.add(cc);
  const wm = std("#bfe8ff", { roughness: 0.1 }); const gl = box(8.6, 2.4, 6.8, wm); gl.position.set(-0.8, 6.8, 0); gl.userData.nd = "skip"; car.add(gl);
  for (const [wx, wz] of [[-4.6, 3.7], [4.6, 3.7], [-4.6, -3.7], [4.6, -3.7]]) { const w = cyl(1.5, 1.5, 1.0, std("#1a1a20")); w.rotation.x = HP; w.position.set(wx, 1.5, wz); car.add(w); }
  car.position.set(54, 0, 68); car.rotation.y = 0.2; W.car = car; room.add(tag(car, "car"));
  // ---- the tent (striped) + the hole, the pump, the hose, the long handle ----
  const stripe = tex(128, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#e0243f"; g.fillRect(i * 16, 0, 16, h); } }, [4, 1]);
  const tent = new THREE.Group(); const tw = new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.9 });
  const tb2 = box(34, 12, 26, tw); tb2.position.y = 6; tent.add(tb2);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 20, 9, 4, 1), tw); tr.rotation.y = Math.PI / 4; tr.scale.set(1, 1, 0.8); tr.position.y = 16.5; tent.add(tr);
  tent.position.set(100, 0, -40); W.tent = tent; room.add(tag(tent, "tent"));
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.3, 28), std("#1a1410")); hole.position.set(PIV[0], 0.25, PIV[2]); hole.userData.nd = "skip"; room.add(hole);
  const pump = new THREE.Group(); const pcol = cyl(1.5, 1.8, 10.6, std("#e0243f", { metalness: 0.2 })); pcol.position.y = 5.3; pump.add(pcol);
  const pbase = cyl(3.6, 4, 1, std("#3a3a44")); pbase.position.y = 0.5; pump.add(pbase);
  const pgauge = cyl(1.4, 1.4, 0.5, std("#fff8e0")); pgauge.rotation.x = HP; pgauge.position.set(0, 8.2, 1.8); pgauge.userData.nd = "skip"; pump.add(pgauge);
  pump.position.set(PIV[0], 0, PIV[2]); W.pump = pump; room.add(tag(pump, "pump"));
  const hoseM = std("#ffcf40", { roughness: 0.4 });
  const hosePts = [[PIV[0] - 3, 1.0, PIV[2] + 2], [112, 0.9, -52], [100, 0.9, -20], [88, 0.9, -5], [FW - 0.5, 1.4, 0]];
  for (let i = 0; i < hosePts.length - 1; i++) { const a = new V3(...hosePts[i]), b = new V3(...hosePts[i + 1]), d = b.clone().sub(a), len = d.length();
    const h = cyl(0.9, 0.9, len, hoseM, 10); h.position.copy(a.clone().add(b).multiplyScalar(0.5)); h.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); room.add(tag(h, "hose", "skip")); }
  // the long handle: a lever that pivots at PIV and runs +x for 110 units; Dad grips it near the pump, the kids all along it
  W.lever = new THREE.Group(); const bm = box(120, 1.3, 1.3, std("#c98d3a", { roughness: 0.6 })); bm.position.x = 54; W.lever.add(bm);
  const tbar = box(1.3, 1.3, 7, std("#c98d3a")); tbar.position.set(-6, 0, 0); W.lever.add(tbar);
  for (let i = 0; i < 6; i++) { const rng = box(0.5, 0.6, 3.4, std("#e0243f")); rng.position.set(18 + i * 18, 0, 0); rng.userData.nd = "skip"; W.lever.add(rng); }
  W.lever.position.set(PIV[0], PIV[1], PIV[2]); room.add(tag(W.lever, "handle", "skip"));
  // trees + backdrop houses + far hills (bright)
  const tree = (x, z, s = 1) => { const g = new THREE.Group(); const t = cyl(1.2 * s, 1.5 * s, 9 * s, std("#8a5a2a")); t.position.y = 4.5 * s; g.add(t); const cr = new THREE.Mesh(new THREE.SphereGeometry(7 * s, 14, 10), std("#3fb55a")); cr.position.y = 13 * s; cr.userData.nd = "skip"; g.add(cr); g.position.set(x, 0, z); return tag(g, "tree"); };
  for (const [x, z, s] of [[-150, -70, 1.2], [-140, 30, 1], [150, 40, 1.1], [330, -10, 1.3], [-170, -110, 1.4], [20, -135, 1.2], [-60, -140, 1], [60, -150, 1.3], [330, -90, 1.2], [-200, -20, 1.2]]) room.add(tree(x, z, s));
  const hseT = (c) => std(c, { roughness: 0.9 });
  const house = (x, z, w, h, d, c, rc) => { const g = new THREE.Group(); const b = box(w, h, d, hseT(c)); b.position.y = h / 2; g.add(b); const r = box(w + 2, 1.4, d + 2, hseT(rc)); r.position.y = h + 0.7; g.add(r);
    for (const wx of [-w * 0.25, w * 0.25]) { const wn = box(2.6, 2.6, 0.3, std("#bfe8ff", { roughness: 0.2 })); wn.position.set(wx, h * 0.6, d / 2 + 0.1); wn.userData.nd = "skip"; g.add(wn); } g.position.set(x, 0, z); return tag(g, "house"); };
  for (const [x, z, w, h, d, c, rc] of [[-120, -120, 22, 18, 16, "#fde7a8", "#e0435b"], [-70, -125, 20, 20, 16, "#ffd0d6", "#2fb28a"], [-20, -128, 24, 16, 16, "#c9f0e3", "#e0435b"], [30, -126, 20, 22, 16, "#fff3c4", "#6a3fd6"], [80, -122, 24, 18, 16, "#ffd9c2", "#e0435b"], [135, -118, 20, 16, 16, "#d6e8ff", "#2fb28a"], [-165, -60, 18, 16, 20, "#ffe0b8", "#6a3fd6"], [330, -40, 18, 18, 20, "#f9e4a8", "#e0435b"]]) room.add(house(x, z, w, h, d, c, rc));
  // confetti + pssh puffs + sparkles
  W.conf = []; for (let i = 0; i < 70; i++) { const c = box(0.5, 0.08, 0.3, new THREE.MeshBasicMaterial({ color: flagCols[i % 6] })); c.userData.nd = "skip"; c.visible = false; room.add(c); W.conf.push(c); }
  const puffT = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(255,255,255,0.9)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  W.puff = []; for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, opacity: 0.6, depthWrite: false })); s.visible = false; s.userData.nd = "skip"; room.add(s); W.puff.push(s); }
  const spkT = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 60); r.addColorStop(0, "rgba(255,240,140,1)"); r.addColorStop(1, "rgba(255,210,63,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  W.spark = []; for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spkT, transparent: true, opacity: 0.9, depthWrite: false })); s.visible = false; s.userData.nd = "skip"; room.add(s); W.spark.push(s); }
  // a coin for the mayor's hand + a tally sign by the pump (100 HUSS = 1 COIN)
  W.coin = cyl(1.0, 1.0, 0.25, std("#ffd23f", { metalness: 0.6, roughness: 0.3 })); W.coin.rotation.x = HP; W.coin.userData.nd = "skip"; W.coin.visible = false; room.add(W.coin);
  const tlT = tex(256, 160, (g, w, h) => { g.fillStyle = "#fff8e0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#3a2a2a"; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); txt(g, "100 HUSS", w / 2, 52, 60, "#e0243f"); txt(g, "= 1 COIN", w / 2, 112, 60, "#3a2a2a"); });
  const tl = box(14, 8.7, 0.4, new THREE.MeshBasicMaterial({ map: tlT })); tl.position.set(PIV[0] + 34, 11, PIV[2] - 14); tl.userData.nd = "skip"; room.add(tl);
  const tlp = cyl(0.3, 0.3, 11, std("#8a6a3a")); tlp.position.set(PIV[0] + 34, 5.5, PIV[2] - 14.3); room.add(tag(tlp, "pole"));
  room.traverse((o) => { if (o.isMesh && o.userData.nd === "skip") { o.userData.nd = "hide"; o.userData.ndDraw = true; } });   // decor (flags, signs, glass, leaves) is drawn, never checked
  return W;
}

export function shot(f, A) {
  if (f >= END) { if (B) B.room.visible = false; return endEp(A); }
  const { CH, placeChar, POSES, addPose } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S;
  H.lamps(false); B.room.visible = true;
  const dawn = f >= 1500;
  if (dawn) { H.dawn(); S.sunFrom = [-60, 24, -50]; } else { S.look = "day"; S.sunFrom = [30, 90, 40]; }
  S.center = [PX, 0, 10]; S.shadowR = 130;
  for (const k of CAST) CH[k].root.visible = false;
  const k01 = (a, b) => cl((f - a) / (b - a));
  const P = (x, y, z) => [PX + x, y, PZ + z];
  // ---- the floor's height over time: hb (back) -> hf (front) ----
  let hb = 7, hf = 7;
  { const sigh = f >= 478 && f < 535 ? sm(k01(478, 492)) * (1 - sm(k01(506, 534))) : 0; hb = hf = 7 - 3.2 * sigh;
    if (f >= 864 && f < 930) { const u = sm(k01(864, 880)) * (1 - sm(k01(896, 930))); hb = hf = 7 + 3.5 * u; }
    if (f >= 1019 && f < 1066) { hb = hf = 7 - 0.8 * sm(k01(1019, 1066)); }
    if (f >= 1066 && f < 1385) { const d = sm(k01(1066, 1112)), t = sm(k01(1112, 1180)); hb = hf = lerp(6.2, 1.4, sm(k01(1066, 1180))); if (f > 1180) { hb = hf = 1.4; } }
    if (f >= 1385 && f < 1440) { const u = sm(k01(1385, 1425)); hb = hf = lerp(1.4, 7.5, u); }
    if (f >= 1440) { hb = hf = 7.5 + (f > 1560 ? 0.3 : 0); } }
  B.setFloor(hb, hf);
  const top = (z) => lerp(hb, hf, (z + FD) / (2 * FD));
  const ampF = cl((Math.min(hb, hf) + 1.2) / 6) * ((f >= 864 && f < 910) || (f >= 1385 && f < 1450) ? 1.35 : 1);   // sunk floor = small hops; pumped = full height
  // ---- the lever (Dad's one man, then the kids): a pump stroke per HUSS hit + a steady beat while pumping ----
  const stroke = (g) => { let s = 0; for (const t0 of STROKES) { const d = f - t0; if (d >= 0 && d < 9) s = Math.max(s, Math.sin(Math.PI * d / 9) ** 2); } return s; };
  let th = 0; const steady = (f >= 1570 && f < 1700) ? 0.5 + 0.5 * Math.sin(f * 0.8) : (f >= 1390 && f < 1500) ? 0.5 + 0.5 * Math.sin(f * 0.8) : (f >= 860 && f < 905) ? 0 : 0;
  th = -0.045 * Math.max(stroke(), steady);
  B.lever.rotation.z = th; B.pump.visible = true;
  // ---- helpers ----
  const view = { p: [0, 0, 0], l: [0, 0, -1] };
  const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; view.p = pos; view.l = look; H.move(a, b, [PX + pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.06, drift: o.drift ?? 0 }); H.mood(dawn ? "sunset" : "day");
    if (!dawn) { S.grade = { expo: 1.12, sat: 1.18, vig: 0.12, tint: [1, 1, 1] }; } };
  const put = (key, x, y, z, ry, pose, face) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, H.blink(key.length * 7 + 5)); c.root.visible = true; H.feet(c, y + 0.0); return c; };
  const idle = (extra = {}) => addPose(POSES.idle(f), extra);
  const walk = (ph) => POSES.walk(ph, 1);
  // the crowd: dads bounce on the floor (a parabola each); only dads the camera can see are placed
  const crowd = (o = {}) => { const [cx, cy, cz] = view.p, d = [view.l[0] - cx, view.l[1] - cy, view.l[2] - cz], dl = Math.hypot(...d); let n = 0;
    SP.forEach((s, i) => { if (n >= (o.max ?? 70) || (o.skip && o.skip(s, i))) return; const vx = s.x - cx, vy = top(s.z) + 8 - cy, vz = s.z - cz, vl = Math.hypot(vx, vy, vz); if (vl > (o.far ?? 190) || (vx * d[0] + vy * d[1] + vz * d[2]) / (vl * dl) < (o.cone ?? 0.55)) return;
      const u = (((f + s.ph) % s.per) + s.per) % s.per / s.per, h = 4 * u * (1 - u) * s.amp * ampF * (o.amp ?? 1), air = h > 1.2;
      const pose = air ? { shLZ: -2.55 + 0.3 * Math.sin(f * 0.4 + i), shRZ: 2.55 - 0.3 * Math.sin(f * 0.4 + i), elL: -0.25, elR: -0.25, hipLX: -0.55, hipRX: -0.25, knL: 0.95, knR: 0.55, neckX: -0.1 }
        : { shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6, hipLX: -0.35, hipRX: -0.35, knL: 0.6, knR: 0.6, bob: -0.05 };
      put("d" + i, s.x, top(s.z) + h + 0.2, s.z, o.ry ?? s.ry, pose, air ? (i % 3 ? "laugh" : "grin") : "smile"); n++; }); };
  const C = (f0, f1, sx, sz, az, dist, h, fov, shift = 0, o = {}) => { const s = Math.sin(az), c = Math.cos(az); cam(f0, f1, [sx + s * dist, h, sz + c * dist], [sx + c * shift, o.ly ?? 4.4, sz - s * shift], fov, o); };
  const confetti = (k0 = 0) => { B.conf.forEach((c, i) => { const q = ((f * 0.35 + i * 13 + k0) % 40) / 40; c.visible = true; c.position.set(((i * 37) % 150) - 75, 34 - q * 34, ((i * 53) % 90) - 30); c.rotation.set(f * 0.1 + i, f * 0.13, i); }); };
  const poof = (cx, cy, cz, f0, n = 8) => { B.puff.slice(0, n).forEach((s, i) => { const q = (f - f0) / 26; if (q < 0 || q > 1) return; s.visible = true; s.position.set(cx + (i - n / 2) * 2.2, cy + q * 6, cz + Math.sin(i) * 3); s.scale.setScalar(5 + q * 9); s.material.opacity = 0.7 * (1 - q); }); };
  const doyleArc = (f0, f1, apex) => { const u = k01(f0, f1); return [lerp(-68, -84, Math.sin(Math.PI * u) ** 0.8), 4 * u * (1 - u) * apex]; };

  const hexpose = (e = {}) => idle(e);
  // ===== 1 (0-58): FRAME 0: Hex big + centred, shocked, one arm up at a sky of bouncing dads; the pink floor + bunting fill the picture =====
  if (f < 59) { const k = k01(0, 58);
    put("hexp", -9, 0, 52, 0.0, idle({ shRZ: 2.7, shRX: -0.15, elR: -0.2, shLZ: -0.5, neckX: -0.32, neckZ: 0.05 }), f < 40 ? "shock" : "horror");
    cam(0, 58, [-9, 0.3, 61.5], [-9, 5.0, 52], 46, { push: 0.1 });
    [[-12, 41], [-6, 41.5], [-16, 34], [-10.5, 33.5], [-4.5, 34.5], [-19.5, 27], [-14, 26.5], [-8.5, 27.5], [-3, 27], [-22, 20], [-16.5, 20.5], [-11, 19.5]].forEach(([x, z], j) => {
      const per = 34 + (j % 5) * 6, u = (((f + (0.25 + (j * 0.19) % 0.5) * per) % per) + per) % per / per, h = 4 * u * (1 - u) * (13 + (j % 4) * 5), air = h > 1.2;
      put("d" + j, x, top(z) + h, z, (j % 3 - 1) * 0.15, air ? { shLZ: -2.55 + 0.3 * Math.sin(f * 0.4 + j), shRZ: 2.55 - 0.3 * Math.sin(f * 0.4 + j), elL: -0.25, elR: -0.25, hipLX: -0.55, hipRX: -0.25, knL: 0.95, knR: 0.55, neckX: -0.1 } : { shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6, hipLX: -0.35, hipRX: -0.35, knL: 0.6, knR: 0.6, bob: -0.05 }, j % 3 ? "laugh" : "grin"); });
    confetti();
    return S; }
  // ===== 2-3 (59-126): "He works hard. HUSS HUSS HUSS, so he can feed us.": Dad at the long handle, MCU, the pump strokes on each hit =====
  if (f < 127) { const dip = th * 14;   // his body dips with each stroke
    put("dadh", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45 + 1.2 * (th * 22), shRX: -1.45 + 1.2 * (th * 22), shLZ: -0.1, shRZ: 0.1, elL: -0.35, elR: -0.35, waistX: 0.2 - th * 6, hipLX: -0.25, hipRX: -0.25, knL: 0.5 - th * 8, knR: 0.5 - th * 8, bob: dip * 0.1 }), f < 107 ? "angry" : "smile");
    cam(59, 126, [PIV[0] + 14, 7.4, PIV[2] - 12], [PIV[0] + 9, 4.0, PIV[2] + 3], 42, { push: 0.1 });
    return S; }
  // ===== 4 (127-188): "Eleven years, and he's never gone in.": Dad at the floor's edge, sad, looking at the party =====
  if (f < 189) {
    put("dadh", FW + 9, 0, 8, 0.0, idle({ shLZ: -0.2, shRZ: 0.2, neckY: 0.8 }), "sad");
    cam(127, 188, [FW + 11, 4.7, 24], [FW + 9, 4.4, 8], 44, { push: 0.1 }); crowd({ cone: 0.0, far: 120, max: 14, ry: HP }); return S; }
  // ===== 5 (189-212): "See that floor?": Hex points up at the floor from the front, big bouncing wide =====
  if (f < 213) {
    put("hexp", -14, 0, 62, 0.25, addPose(POSES.point(), { neckY: 0.1 }), "grin");
    cam(189, 212, [-14, 3.2, 80], [-14, 3.4, 62], 50, { push: 0.08 }); crowd({ cone: 0.35, skip: (s, i) => i === 54 }); confetti(5); return S; }
  // ===== 6 (213-280): "Two hundred dads, thirty feet up, in party hats.": low angle up into the sky of dads =====
  if (f < 281) {
    cam(213, 280, [-6, 3.5, 56], [0, 30, -20], 56, { push: 0.05, drift: 1.5 }); crowd({ cone: 0.2, amp: 1.2 }); confetti(11); return S; }
  // ===== 7 (281-352): "Mr. Doyle hit the clock tower twice and called it cardio.": Doyle arcs into the tower, bonk, bonk, then a smug jog pose =====
  if (f < 353) { const a1 = f < 320, [dx, dy] = a1 ? doyleArc(284, 320, 24) : doyleArc(320, 350, 20), tight = f >= 328;
    put("doyle", dx, top(-10) + (f < 350 ? dy : 0), -10, HP, idle({ shLZ: -2.4, shRZ: 2.0, elL: -0.2, hipLX: -0.5, knL: 0.8, knR: 0.5, neckZ: 0.1 }), (f >= 305 && f < 312) || (f >= 330 && f < 338) ? "horror" : "grin");
    if ((f >= 306 && f < 314) || (f >= 330 && f < 338)) poof(-89, top(-10) + 20, -10, f >= 330 ? 330 : 306, 5);
    cam(281, 352, [-70, 22, 36], [-80, 19, -10], 52, { push: 0.04, drift: -1 }); crowd({ cone: 0.1, far: 130, max: 12 }); return S; }
  // ===== 8 (353-412): "The mayor sells bounces, one coin each,": the booth, dads queue =====
  if (f < 413) {
    put("mayor", -42.5, 0, 80, 0.3, idle({ shRZ: 0.9, shRX: -0.4, elR: -0.5 }), "smug");
    [["d3", -54, 78], ["d10", -58, 90], ["d17", -62, 102]].forEach(([k, x, z], i) => put(k, x - 0, 0, z, Math.PI, idle({ shLZ: -0.2, shRZ: 0.2 }), "grin"));
    cam(353, 412, [-48, 5.5, 108], [-48, 5.4, 76], 56, { push: 0.08 }); return S; }
  // ===== 9 (413-455): "...and says the floor is magic.": the mayor spreads his arms, sparkles over the MAGIC FLOOR sign =====
  if (f < 456) {
    put("mayor", -70, 0, 84, 0, idle({ shLZ: -2.4, shRZ: 2.4, elL: -0.2, elR: -0.2 }), "smug");
    B.spark.forEach((s, i) => { s.visible = true; const q = ((f * 0.5 + i * 7) % 30) / 30; s.position.set(-80 + i * 1.5 + Math.sin(i + f * 0.1), 9 + q * 6, 71.5); s.scale.setScalar(2.4 - q * 1.5); s.material.opacity = 1 - q; });
    cam(413, 455, [-70, 6.0, 118], [-70, 8.5, 72], 56, { push: 0.07 }); return S; }
  // ===== 10 (456-530): "Sometimes it sighs, pssh, and sinks a foot.": the floor sags, dads dip, a puff of air =====
  if (f < 531) { poof(FW - 2, 5, 0, 484, 8);
    cam(456, 530, [60, 12, 78], [10, 8, 10], 56, { push: 0.04, drift: 1 }); crowd({ cone: 0.3, amp: 0.9 }); return S; }
  // ===== 11 (531-584): "The dads blame the wind.": the windsock hangs dead, dads look up and shrug =====
  if (f < 585) { B.sockMesh.rotation.z = 0.02;
    [["d12", 30, 80, 0.3], ["d19", 56, 80, -0.3], ["d25", 43, 84, 0.1]].forEach(([k, x, z, r], i) => put(k, x, 0, z, r, idle({ shLZ: -2.2 + (i === 1 ? 0 : 0.2), shRZ: 0.9 + 0.1 * Math.sin(f * 0.5), elR: -1.1 }), i === 1 ? "suspicious" : "worried"));
    cam(531, 584, [43, 4.2, 100], [43, 6.5, 82], 52, { push: 0.06 }); return S; }
  // ===== 12 (585-655): "My name is Hex, and my dad's hands are the shape of a handle.": Hex smiles, then Dad's gripping hands =====
  if (f < 622) { put("hexp", 12, 0, 62, -0.2, idle({ shLZ: -0.3, shRZ: 0.3 }), "smile"); cam(585, 621, [8, 4.6, 72], [12, 4.5, 62], 44, { push: 0.1 }); crowd({ cone: 0.5, max: 12 }); return S; }
  if (f < 656) {
    put("dadh", 70, 0, 46, 0.4, idle({ shLX: -1.35, shRX: -1.35, shLZ: 0.0, shRZ: 0.0, elL: -0.9, elR: -0.9 }), "smile");
    cam(622, 655, [71, 4.2, 54], [70, 3.9, 46], 36, { push: 0.1 }); return S; }
  // ===== 13 (656-718): "Last Saturday, I followed him behind the tent.": Hex sneaks round the tent =====
  if (f < 719) { const k = k01(656, 718);
    const hx = k < 0.6 ? 78 : lerp(78, 114, sm((k - 0.6) / 0.4)), hz = k < 0.6 ? lerp(-6, -64, k / 0.6) : -64;
    put("hexp", hx, 0, hz, k < 0.6 ? Math.PI : HP, walk(f * 0.35), "suspicious");
    cam(656, 718, [64, 3.6, -88], [84, 3.8, -62], 52, { push: 0.04, drift: 2 }); return S; }
  // ===== 14 (719-796): "There's a hole, a hose, and a pump twice his height.": three inserts =====
  if (f < 730) { cam(719, 729, [PIV[0] - 2, 3.2, PIV[2] + 9], [PIV[0], 0.3, PIV[2]], 46, { push: 0.1 }); return S; }
  if (f < 757) { cam(730, 756, [96, 3, -28], [106, 0.8, -40], 46, { push: 0.1, drift: 1 }); return S; }
  if (f < 797) { put("dadh", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45, shRX: -1.45, elL: -0.35, elR: -0.35, waistX: 0.2 }), "smile");
    cam(757, 796, [PIV[0] + 4.5, 4.5, PIV[2] - 34], [PIV[0] + 4.5, 5.4, PIV[2] + 3], 44, { push: 0.04 }); return S; }
  // ===== 15 (797-843): "One man. One handle.": Dad alone at the long handle, wide, hose behind him toward the floor =====
  if (f < 844) {
    put("dadh", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45, shRX: -1.45, elL: -0.35, elR: -0.35, waistX: 0.25, knL: 0.4, knR: 0.4 }), "angry");
    cam(797, 843, [PIV[0] + 36, 5.5, PIV[2] - 30], [PIV[0] + 8, 4.6, PIV[2] + 2], 56, { push: 0.06 }); return S; }
  // ===== 16 (844-863): HUSS HUSS HUSS: Dad pumps three times, close =====
  if (f < 864) { const dip = th * 14;
    put("dadh", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45 + 1.2 * (th * 22), shRX: -1.45 + 1.2 * (th * 22), elL: -0.35, elR: -0.35, waistX: 0.2 - th * 6, hipLX: -0.25, hipRX: -0.25, knL: 0.5 - th * 8, knR: 0.5 - th * 8, bob: dip * 0.1 }), "angry");
    cam(844, 863, [PIV[0] + 14, 7.2, PIV[2] - 11], [PIV[0] + 9, 4.0, PIV[2] + 3], 40, { push: 0.1, shake: 0.2 }); return S; }
  // ===== 17 (864-905): "and the whole floor goes up.": the floor pops up, dads thrown higher =====
  if (f < 906) { poof(FW + 2, 8, 0, 866, 8);
    cam(864, 905, [20, 10, 92], [0, 14, 10], 62, { push: 0.05, shake: 0.25 }); crowd({ cone: 0.3, amp: 1.2 }); confetti(3); return S; }
  // ===== 18 (906-973): "The mayor pays him one coin per hundred huss. That's our dinner.": the mayor flips a coin to Dad at the tally sign =====
  if (f < 974) { const k = k01(930, 962), cx = lerp(PIV[0] + 14, PIV[0] + 11, k);
    put("mayor", PIV[0] + 20, 0, PIV[2] + 12, -2.3, idle({ shRX: -0.9, shRZ: 0.2 }), "smug");
    put("dadh", PIV[0] + 10, 0, PIV[2] + 11, 1.0, idle({ shLZ: -0.2, shRZ: 0.3, shRX: -0.7, elR: -0.9 }), f < 962 ? "smile" : "grin");
    B.coin.visible = f >= 930 && f < 962; if (B.coin.visible) B.coin.position.set(lerp(PIV[0] + 18, PIV[0] + 11.4, k), 3.4 + 2.2 * Math.sin(Math.PI * k), PIV[2] + 11.4); B.coin.rotation.z = f * 0.5;
    cam(906, 973, [PIV[0] + 15, 5, PIV[2] + 26], [PIV[0] + 15, 4.2, PIV[2] + 11], 48, { push: 0.07 }); return S; }
  // ===== 19 (974-1018): "Then his knees gave out.": Dad's knees buckle, he slumps on the ground, off the handle =====
  if (f < 1019) { const k = sm(k01(986, 1010));
    put("dadh", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: lerp(-1.3, -0.4, k), shRX: lerp(-1.3, -0.4, k), elL: -0.35, elR: -0.35, waistX: 0.2 + 0.3 * k, hipLX: -0.25 - 1.2 * k, hipRX: -0.25 - 1.2 * k, knL: 0.5 + 1.0 * k, knR: 0.5 + 1.0 * k }), k < 0.5 ? "worried" : "sad");
    cam(974, 1018, [PIV[0] + 14, 7.4, PIV[2] - 12], [PIV[0] + 9, 3.8, PIV[2] + 3], 44, { push: 0.1 }); return S; }
  // ===== 20 (1019-1065): "Eleven years, and he stopped.": Dad on the ground, Hex runs to him? (Hex horror at the handle) =====
  if (f < 1066) {
    put("dadh", PIV[0] + 9, 0, PIV[2] + 5, 0.3, addPose(POSES.sit(), { shLX: -0.3, shRX: -0.3, waistX: 0.15 }), "sad");
    put("hexp", PIV[0] + 14.8, 0, PIV[2] + 4.7, 0.36, idle({ shLZ: -0.8, shRZ: 0.8 }), "horror");
    cam(1019, 1065, [PIV[0] + 22, 4.4, PIV[2] + 24], [PIV[0] + 13, 3.3, PIV[2] + 5], 52, { push: 0.1 }); return S; }
  // ===== 21 (1066-1082): "Pssssh.": the hose end, a huge hiss =====
  if (f < 1083) { poof(FW + 1, 3, 0, 1066, 10);
    cam(1066, 1082, [FW + 20, 4.8, 22], [FW, 3, 0], 50, { push: 0.1, shake: 0.35 }); crowd({ cone: 0.0, far: 120, max: 16, ry: HP, skip: (s, i) => i === 18 }); return S; }
  // ===== 22 (1083-1165): "The floor sank with two hundred dads on it, and nobody stopped dancing.": wide, the floor sinks, dads keep hopping =====
  if (f < 1166) {
    cam(1083, 1165, [-46, 13, 80], [0, 3.5, 18], 62, { push: 0.04, shake: 0.4 }); crowd({ cone: 0.3 }); return S; }
  // ===== 23 (1166-1209): "Straight toward Mr. Doyle's car.": dads slide down the slope toward the blue car; Doyle at the bonnet =====
  if (f < 1210) { const q = sm(k01(1166, 1209)), slid = SP.map((s, i) => [s, i]).filter(([s]) => s.z > 24 && s.x > 8 && s.x < 36).slice(0, 7);
    put("doyle", 65, 0, 64, -1.4, idle({ shLZ: -1.6, shRZ: 1.6, elL: -0.5, elR: -0.5 }), "horror");
    cam(1166, 1209, [50, 8, 114], [50, 4.5, 60], 62, { push: 0.05, shake: 0.3 });
    slid.forEach(([s, i], j) => { const z = s.z + 22 * q, y = z > FD ? Math.max(0, top(FD) - (z - FD) * 0.5) : top(z); put("d" + i, s.x, y, z, 0, idle({ shLZ: -2.3, shRZ: 2.3, elL: -0.4, elR: -0.4, hipLX: -0.3, hipRX: -0.3, neckX: 0.2, waistX: -0.25 }), "horror"); });
    crowd({ cone: 0.4, far: 130, max: 22, ry: 0, skip: (s, i) => slid.some(([, k]) => k === i) }); return S; }
  // ===== 24 (1210-1270): "So I ran and got every kid in town.": Hex runs toward the camera/playground, kids gather =====
  if (f < 1271) { const k = k01(1210, 1270), hz = lerp(-14, 36, sm(k));
    put("hexp", 100, 0, hz, 0, addPose(walk(f * 0.7), { shLX: -0.9 * Math.sin(f * 0.7), shRX: 0.9 * Math.sin(f * 0.7) }), "shock");
    for (let i = 0; i < 8; i++) { const r = Math.floor(i / 4), z = hz - 9 - r * 6; if (z < -24 || k < 0.3) continue; put("k" + i, 100 + (r ? [-16.8, -7.6, 7.6, 16.8] : [-12, -4, 4, 12])[i % 4], 0, z, 0, walk(f * 0.5 + i), "grin"); }
    cam(1210, 1270, [100, 9, 62], [100, 4.2, 14], 56, { push: 0.12, drift: -2 }); return S; }
  // ===== 25 (1271-1340): "Two hundred and twelve kids, one handle.": the kids line up along the long handle =====
  if (f < 1341) { const k = sm(k01(1271, 1322));
    kids(k); put("dadh", PIV[0] + 9, 0, PIV[2] + 5, 0.3, addPose(POSES.sit(), { shLX: -0.3, shRX: -0.3, waistX: 0.15 }), "sad");
    cam(1271, 1340, [PIV[0] + 46, 17, PIV[2] + 62], [PIV[0] + 48, 3, PIV[2]], 56, { push: 0.05, drift: -2 }); return S; }
  // ===== 26 (1341-1384): HUSS HUSS HUSS: all kids pump the long handle =====
  if (f < 1385) {
    put("hexp", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45, shRX: -1.45, shLZ: -0.1, shRZ: 0.1, waistX: 0.2 - th * 8, knL: 0.5 - th * 9, knR: 0.5 - th * 9 }), "angry");
    put("dadh", PIV[0] + 5, 0, PIV[2] + 9, 0.5, addPose(POSES.sit(), { shLX: -0.3, shRX: -0.3, waistX: 0.15 }), "smile");
    cam(1341, 1384, [PIV[0] + 104, 34, PIV[2] + 32], [PIV[0] + 56, 2.0, PIV[2] - 2], 50, { push: 0.1, shake: 0.2 }); kids(1, { cone: 0.9, omit: [2, 18, 19] }); return S; }
  // ===== 27 (1385-1416): "The floor rose.": wide, the floor swells =====
  if (f < 1417) { poof(FW + 2, 6, 0, 1388, 8);
    cam(1385, 1416, [-34, 12, 82], [0, 8, 16], 62, { push: 0.05, shake: 0.2 }); crowd({ cone: 0.3, amp: 1.2 }); confetti(2); return S; }
  // ===== 28 (1417-1446): "The dads cheered.": the dads in the air, arms up =====
  if (f < 1447) {
    cam(1417, 1446, [12, 11, 92], [0, 24, 10], 58, { push: 0.05, drift: 2 }); crowd({ cone: 0.2, amp: 1.25 }); confetti(8); return S; }
  // ===== 29 (1447-1504): "Mr. Doyle said, 'Best floor ever.'": Doyle mid-air close, delighted =====
  if (f < 1505) { const u = k01(1447, 1504), h = 4 * ((u * 2) % 1) * (1 - (u * 2) % 1) * 12;
    put("doyle", -10, top(10) + h, 10, 0.3, idle({ shLZ: -2.5, shRZ: 2.5, hipLX: -0.5, knL: 0.9, knR: 0.5 }), "laugh");
    cam(1447, 1504, [-8, top(10) + 8, 44], [-10, top(10) + 7, 10], 52, { push: 0.1 }); crowd({ cone: 0.3, max: 18 }); return S; }
  // ===== 30 (1505-1569): "At sunrise, Dad was still holding the handle.": sunrise, Dad at the handle, kids asleep on their feet around =====
  if (f < 1570) { kids(1, { tired: true });
    put("dadh", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45, shRX: -1.45, elL: -0.35, elR: -0.35, waistX: 0.25 }), "smile");
    cam(1505, 1569, [PIV[0] + 14, 7.4, PIV[2] - 12], [PIV[0] + 9, 4.0, PIV[2] + 3], 42, { push: 0.1 }); return S; }
  // ===== 31 (1570-1600): "So we pumped,": kids + Hex pump, wide =====
  if (f < 1601) {
    put("hexp", PIV[0] + 9, 0, PIV[2] + 3.2, Math.PI, idle({ shLX: -1.45, shRX: -1.45, waistX: 0.2 - th * 8, knL: 0.5 - th * 9, knR: 0.5 - th * 9 }), "laugh");
    cam(1570, 1600, [PIV[0] + 44, 8, PIV[2] + 40], [PIV[0] + 38, 4, PIV[2]], 54, { push: 0.05 }); kids(1, { cone: 0.965, omit: [3] }); return S; }
  // ===== 32 (1601-1660): "and Dad bounced, once, thirty feet, laughing.": Dad launches off the floor, low angle against the sunrise sky =====
  if (f < 1661) { const u = k01(1612, 1660), h = 4 * u * (1 - u) * 28;
    put("dadh", 0, top(0) + (f > 1612 ? h : 0), 0, 0.2, f > 1612 ? idle({ shLZ: -2.6, shRZ: 2.6, hipLX: -0.5, knL: 0.9, knR: 0.5 }) : idle({ shLZ: -1.0, shRZ: 1.0, knL: 0.6, knR: 0.6, hipLX: -0.35, hipRX: -0.35 }), f > 1612 ? "laugh" : "grin");
    cam(1601, 1660, [0, top(0) + (f > 1612 ? h : 0) + 3.5, 24], [0, top(0) + (f > 1612 ? h : 0) + 5.5, 0], 52, { push: 0.04 }); crowd({ cone: 0.3, max: 16, skip: (s, i) => Math.hypot(s.x, s.z) < 12 || i === 12 || i === 14 || i === 15 }); return S; }
  // ===== 33 (1661-1752): "In this town, every dad parties. Even mine.": Dad's laughing face in the air, Hex cheering; the hard cut =====
  { const u = k01(1661, 1752), h = 4 * ((u * 1.0) % 1) * (1 - (u * 1.0) % 1) * 16 + 4;
    put("dadh", 0, top(0) + h, 0, 0.1, idle({ shLZ: -2.6, shRZ: 2.6, hipLX: -0.4, knL: 0.8, knR: 0.5 }), "laugh");
    put("hexp", -6, top(5), 5, 0.1, POSES.cheer(f), "laugh");
    cam(1661, 1752, [-2, top(0) + h + 3, 19], [0, top(0) + h + 1.6, 0], 48, { push: 0.06 }); crowd({ cone: 0.3, max: 14, skip: (s) => Math.hypot(s.x, s.z) < 14 });
    return S; }

  // the kids on the long handle (36): both sides, arms up on the beam; k = how many have arrived
  function kids(k, o = {}) { for (let i = 0; i < NK; i++) { const t = cl(k * 1.6 - (i / NK) * 0.9); if (t <= 0) continue;
      if (o.omit && o.omit.includes(i)) continue;
      if (o.cone) { const [cx, cy, cz] = view.p, d = [view.l[0] - cx, view.l[1] - cy, view.l[2] - cz], dl = Math.hypot(...d), ddx = PIV[0] + 18 + (Math.floor(i / 2) + 0.5 * (i % 2)) * 6.4 - cx, ddy = 3 - cy, ddz = PIV[2] - cz, vl = Math.hypot(ddx, ddy, ddz); if ((ddx * d[0] + ddy * d[1] + ddz * d[2]) / (vl * dl) < o.cone) continue; } const side = i % 2, dx = 18 + (Math.floor(i / 2) + 0.5 * side) * 6.4, x = PIV[0] + dx, z = PIV[2] + (side ? 2.6 : -2.6), hh = Math.max(0, -th * dx * 1.3 * 0 + 0);
      const beamY = PIV[1] + Math.sin(th) * dx, jump = Math.max(0, Math.sin(f * 0.8 + i)) * 0.4 * (o.tired ? 0 : 1);
      put("k" + i, lerp(x + 30, x, t), jump, z, side ? Math.PI : 0, idle({ shLX: -1.5, shRX: -1.5, shLZ: -0.12, shRZ: 0.12, elL: -0.4, elR: -0.4, waistX: o.tired ? 0.35 : 0.15 - th * 6, knL: 0.35 - th * 9, knR: 0.35 - th * 9, neckX: o.tired ? 0.3 : 0 }), o.tired ? "sleep" : "laugh"); } }
}
