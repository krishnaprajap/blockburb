// TOWN Ep11 "In This Town, We Live in a Mom's Purse" (14 Dec 2026). Voice = the owner's 3 takes (voice.wav, words.json frames).
// The kid's giant hand = the owner's rigged model (Elena FF, CC BY-SA 4.0): skinned natively, lightened skin, an orange sleeve, a dinosaur bandage on the index finger;
// the gate checks invisible proxy boxes that follow its bones (the model itself is drawn, never checked: nd "hide").
// Giants (the kid + Mom, looking down through the zipper gap) are scaled characters: intended, in allow.txt. Rule 15: no hook-text box, a bright frame 0.
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";

const HAND = await new GLTFLoader().loadAsync("/ep/models/rigged_hand.glb");
const END = 1690;                                // the last word ends at 55.96 s: a hard cut 0.4 s later (it loops)
const PX = -21000, PZ = 0;                       // the purse interior on empty land
const TAU = Math.PI * 2, HP = Math.PI / 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const HS = 25;                                   // hand scale: 2.0 model units wrist-to-fingertip -> 50 (Hex 5.3): a finger ~3.8 wide
const HW = 130, HD = 80, HT = 78, OPEN = 26;     // the bag: half width, half depth, height, half the zipper gap
const GS = 21;                                   // the giants (kid, Mom): head ~40 wide, fits the 52 gap
let B = null;

const OUT = {   // per-story looks (data): Hex keeps his face + hair, the rest is dressed for the purse. HEX printed on his chest = his identity.
  hexp: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#2fb28a", tee: "#ffffff", print: "#e0243f", chain: true, tag: "HEX" },
    pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  guy: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#d9a77c", shirt: { type: "polo", base: "#f2a33a", collar: "#fff4d6" }, pants: { base: "#6a6f8a" }, shoes: "#f4f4f2", hair: { color: "#2a2420", style: "short", top: 0.3 } },
  lady: { anime: { style: "girl", iris: "#6a4a2a", brow: "#5a3420" }, girl: true, skin: "#ecc19b", shirt: { type: "cute", base: "#ffc2d9", accent: "#ff6f9c" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" } },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#8a9098" }, skin: "#f0c8a8", shirt: { type: "suit", base: "#7a2a4a", tie: "#ffd84a" }, pants: { base: "#7a2a4a" }, shoes: "#2a2024", hair: { color: "#b0b4bc", style: "neat" } },
  e1: { anime: { style: "boy", iris: "#3a6a9a", brow: "#7a5a3a" }, skin: "#f0c8a8", shirt: { type: "hoodie", base: "#e0435b" }, pants: { base: "#3a4a6a" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "short" } },
  e2: { anime: { style: "girl", iris: "#3a7a5a", brow: "#2a2420" }, girl: true, skin: "#c98d5e", shirt: { type: "cute", base: "#9fe3c8", accent: "#2fb28a" }, pants: { base: "#f2e6a8" }, shoes: "#ffd0dc", hair: { color: "#2a2420", style: "long" } },
  e3: { anime: { style: "man", iris: "#5a3420", brow: "#2a2228" }, skin: "#8d5a3b", shirt: { type: "tee", base: "#ffd84a", stripe: "#e0435b" }, pants: { base: "#5a4636" }, shoes: "#2f6fd6", hair: { color: "#17141b", style: "short" } },
  kid: { anime: { style: "boy", iris: "#c07a22", brow: "#4a2c18" }, skin: "#ecc19b", shirt: { type: "hoodie", base: "#ff9a3c" }, pants: { base: "#3a5fb0" }, shoes: "#f4f4f2", hair: { color: "#6a3a1c", style: "messy" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#ecc19b", shirt: { type: "hoodie", base: "#ffffff" }, pants: { base: "#ffffff" }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
};
const CAST = Object.keys(OUT);

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const V3 = THREE.Vector3, W = {};
  const tag = (o, name) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.userData.nd = m.userData.nd || "world"; if (name) m.userData.name = name; } }); return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room;
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  const txt = (g, s, x, y, size, col = "#fff", font = "Anton, Impact, sans-serif") => { g.font = `${size}px ${font}`; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

  // ---- the bag: mint quilted walls, cream lining floor, a zipper gap onto a bathroom ceiling ----
  const quilt = tex(256, 256, (g, w, h) => { g.fillStyle = "#8fe0c4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#5fc6a4"; g.lineWidth = 5; for (let i = -h; i < w + h; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); }
    g.fillStyle = "#bff3df"; for (let x = 32; x < w; x += 64) for (let y = 32; y < h; y += 64) { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); } }, [14, 6]);
  const lining = tex(256, 256, (g, w, h) => { g.fillStyle = "#f6e8d6"; g.fillRect(0, 0, w, h); g.fillStyle = "#efd3c0"; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 14, h); }, [12, 8]);
  const floor = box(HW * 2, 1, HD * 2 + 80, new THREE.MeshStandardMaterial({ map: lining, roughness: 0.95 })); floor.position.set(0, -0.5, 40); floor.userData.ground = true; room.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ map: quilt, roughness: 0.85 });
  const back = box(HW * 2, HT, 2, wallM); back.position.set(0, HT / 2, -HD); room.add(back);
  const wl = box(2, HT, HD * 2 + 80, wallM); wl.position.set(-HW, HT / 2, 40); room.add(wl);
  const wr = box(2, HT, HD * 2 + 80, wallM); wr.position.set(HW, HT / 2, 40); room.add(wr);
  for (const s of [-1, 1]) {
    const fl = box(HW - OPEN, 2, HD * 2 + 80, std("#7ad6b8")); fl.position.set(s * (OPEN + (HW - OPEN) / 2), HT + 1, 40); fl.userData.ground = true; room.add(fl);
    for (let z = -HD + 2; z < HD + 78; z += 3) { const t = box(2.2, 1.3, 1.4, std("#f1c75a", { metalness: 0.7, roughness: 0.35 })); t.position.set(s * (OPEN - 0.8 + (Math.round(z / 3) % 2) * 1.2), HT + 1.9, z); t.userData.nd = "skip"; room.add(t); }
  }
  const tiles = tex(256, 256, (g, w, h) => { g.fillStyle = "#cfeaf2"; g.fillRect(0, 0, w, h); g.strokeStyle = "#ffffff"; g.lineWidth = 6; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [10, 10]);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshBasicMaterial({ map: tiles })); ceil.rotation.x = HP; ceil.position.set(0, HT + 120, 0); ceil.userData.nd = "hide"; ceil.userData.ndDraw = true; room.add(ceil);
  const lamp = new THREE.Mesh(new THREE.PlaneGeometry(90, 36), new THREE.MeshBasicMaterial({ color: 0xffffff })); lamp.rotation.x = HP; lamp.position.set(0, HT + 119, 10); lamp.userData.nd = "hide"; lamp.userData.ndDraw = true; room.add(lamp);

  // ---- the street (grey felt + a red dashed line) ----
  const road = box(HW * 1.9, 0.12, 22, std("#c9ced8", { roughness: 1 })); road.position.set(0, 0.06, 6); room.add(road);
  for (let x = -HW + 14; x < HW - 10; x += 12) { const d = box(6, 0.14, 0.9, std("#e0435b")); d.position.set(x, 0.1, 6); d.userData.nd = "skip"; room.add(d); }

  // ---- lipstick towers (a gold case + a red bullet + lit windows) ----
  const gold = std("#f2c75c", { metalness: 0.75, roughness: 0.3 }), redM = std("#e0233f", { roughness: 0.45 }), winM = new THREE.MeshStandardMaterial({ color: "#ffe9a8", emissive: "#ffd66b", emissiveIntensity: 1.1 });
  const lipstick = (x, z, h) => { const g = new THREE.Group(); const cs = cyl(3.6, 3.6, h, gold, 28); cs.position.y = h / 2; g.add(cs);
    const bl = cyl(3.1, 3.1, 8, redM, 28); bl.position.y = h + 4; g.add(bl);
    for (let y = 3; y < h - 1.5; y += 3.4) { const w = box(1.5, 1.7, 0.4, winM); w.position.set(0, y, 3.55); w.userData.nd = "skip"; g.add(w); const w2 = box(1.5, 1.7, 0.4, winM); w2.position.set(0, y, -3.55); w2.userData.nd = "skip"; g.add(w2); }
    const dr = box(1.9, 2.8, 0.5, std("#7a3b2a")); dr.position.set(0, 1.4, 3.6); dr.userData.nd = "skip"; g.add(dr);
    g.position.set(x, 0, z); return tag(g, "lipstick"); };
  W.tw = {}; for (const [x, z, h] of [[-26, -9, 24], [-40, -10, 18], [-56, -9, 28], [-76, -11, 20], [-96, -10, 26], [26, -9, 20], [42, -10, 28], [60, -9, 17], [80, -11, 24], [112, -10, 19]]) { const t = lipstick(x, z, h); W.tw[x] = t; room.add(t); }
  const houseBox = (x, z, w, h, d, c, rc) => { const g = new THREE.Group(); const b = box(w, h, d, std(c)); b.position.y = h / 2; g.add(b); const r = box(w + 1, 1, d + 1, std(rc)); r.position.y = h + 0.5; g.add(r);
    for (const wx of [-w * 0.22, w * 0.22]) { const wn = box(1.5, 1.6, 0.3, winM); wn.position.set(wx, h * 0.62, d / 2 + 0.1); wn.userData.nd = "skip"; g.add(wn); } const dr = box(1.6, 2.6, 0.3, std("#6a3a22")); dr.position.set(0, 1.3, d / 2 + 0.1); dr.userData.nd = "skip"; g.add(dr);
    g.position.set(x, 0, z); return tag(g, "house"); };
  for (const [x, z, w, h, d, c, rc] of [[-16, -9, 8, 7, 7, "#f9e4a8", "#e0435b"], [-46, -20, 9, 8, 7, "#ffd0d6", "#2fb28a"], [16, -9, 8, 8, 7, "#c9f0e3", "#e0435b"], [-70, -24, 9, 7, 8, "#fff3c4", "#2fb28a"], [38, -22, 8, 9, 7, "#ffd9c2", "#e0435b"], [72, -22, 9, 7, 7, "#d6f2ff", "#e0435b"], [-88, -26, 8, 8, 7, "#f9e4a8", "#2fb28a"]]) room.add(houseBox(x, z, w, h, d, c, rc));
  const hotel = new THREE.Group(); const hb = box(15, 22, 8, std("#fdfdfb")); hb.position.y = 11; hotel.add(hb);
  const hs = tex(256, 64, (g, w, h) => { g.fillStyle = "#2f6fd6"; g.fillRect(0, 0, w, h); txt(g, "HOTEL", w / 2, h / 2 + 2, 44); });
  const hsg = box(10, 2.5, 0.4, new THREE.MeshBasicMaterial({ map: hs })); hsg.position.set(0, 19.5, 4.2); hsg.userData.nd = "skip"; hotel.add(hsg);
  for (let y = 3; y < 15; y += 4) for (const x of [-4.5, 0, 4.5]) { const w = box(2, 2, 0.3, winM); w.position.set(x, y, 4.1); w.userData.nd = "skip"; hotel.add(w); }
  hotel.position.set(-58, 0, -40); hotel.rotation.y = 0.15; room.add(tag(hotel, "hotel"));
  const lib = new THREE.Group(); for (let i = 0; i < 26; i++) { const r = box(10, 0.8, 7, std(i % 2 ? "#ffffff" : "#f1efe6")); r.position.set((i % 3 - 1) * 0.35, 0.4 + i * 0.84, 0); r.rotation.y = (i % 5 - 2) * 0.04; lib.add(r); }
  const ls = tex(256, 64, (g, w, h) => { g.fillStyle = "#e0435b"; g.fillRect(0, 0, w, h); txt(g, "LIBRARY", w / 2, h / 2 + 2, 40); });
  const lsg = box(9, 2.3, 0.4, new THREE.MeshBasicMaterial({ map: ls })); lsg.position.set(0, 24.5, 3.7); lsg.userData.nd = "skip"; lib.add(lsg);
  const rcpT = tex(64, 256, (g, w, h) => { g.fillStyle = "#fffdf5"; g.fillRect(0, 0, w, h); g.fillStyle = "#9a948a"; for (let y = 10; y < h; y += 14) g.fillRect(8, y, 20 + ((y * 7) % 30), 3); });
  for (let i = 0; i < 3; i++) { const st = box(2.6, 20, 0.12, new THREE.MeshStandardMaterial({ map: rcpT, roughness: 0.9 })); st.position.set(-3.2 + i * 3.2, 14.8, 3.9 + i * 0.1); st.rotation.z = 0.05 * (i - 1); st.userData.nd = "skip"; lib.add(st); }
  lib.position.set(52, 0, -42); room.add(tag(lib, "library"));
  const gum = new THREE.Mesh(new THREE.SphereGeometry(9, 28, 20), std("#ff8fb8", { roughness: 0.35 })); gum.scale.set(1.25, 0.7, 1); gum.position.set(0, 5.5, -52); gum.castShadow = true; gum.userData.nd = "world"; gum.userData.name = "gum"; room.add(gum); W.gum = gum;
  const cau = tex(128, 128, (g, w, h) => { g.fillStyle = "#ffd84a"; g.fillRect(0, 0, w, h); g.fillStyle = "#222"; for (let i = -h; i < w; i += 28) { g.beginPath(); g.moveTo(i, h); g.lineTo(i + 14, h); g.lineTo(i + 14 + h, 0); g.lineTo(i + h, 0); g.fill(); } txt(g, "NO", w / 2, h / 2, 54, "#e0243f"); });
  const cgn = box(7, 7, 0.4, new THREE.MeshBasicMaterial({ map: cau })); cgn.position.set(-9, 8, -42); cgn.rotation.y = 0.2; cgn.userData.nd = "skip"; room.add(cgn); const cpost = cyl(0.25, 0.25, 8, std("#555")); cpost.position.set(-9, 4, -42.3); cpost.userData.nd = "skip"; room.add(cpost);
  // ---- mints ----
  const mintT = tex(128, 128, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? "#e0435b" : "#2fb28a"; g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, w * 0.46, i * TAU / 3, i * TAU / 3 + TAU / 6); g.fill(); } });
  const mintMats = [std("#fbfbf6", { roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: mintT, roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: mintT, roughness: 0.5 })];
  const mintG = new THREE.CylinderGeometry(1.8, 1.8, 0.7, 26);
  const mint = () => { const m = new THREE.Mesh(mintG, mintMats); m.castShadow = true; m.userData.nd = "skip"; return m; };
  const pile = (x, z, n) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = mint(); const a = i * 2.4, r = 0.4 + 5.2 * Math.sqrt(i / n); const lay = Math.floor(i / 9); m.position.set(Math.cos(a) * r * (1 - lay * 0.12), 0.45 + lay * 0.74, Math.sin(a) * r * (1 - lay * 0.12)); m.rotation.set(Math.sin(i * 3.1) * 0.25, a, Math.cos(i * 1.7) * 0.25); g.add(m); }
    g.position.set(x, 0, z); return g; };
  W.pile = pile(10, 6, 40); room.add(W.pile); room.add(pile(-34, 15, 26)); room.add(pile(36, 16, 22)); room.add(pile(-6, 36, 14));
  W.held = mint(); W.held.visible = false; room.add(W.held);
  W.slide = []; for (let i = 0; i < 16; i++) { const m = mint(); m.visible = false; room.add(m); W.slide.push(m); }
  // the key ring (the clue: it never takes keys)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(5, 0.55, 10, 36), gold); ring.rotation.x = HP; ring.position.set(-4, 0.6, 26); ring.castShadow = true; ring.userData.nd = "skip"; room.add(ring);
  for (let i = 0; i < 3; i++) { const k = box(1.6, 0.4, 7, gold); k.position.set(-4 + (i - 1) * 3, 0.5, 33.5); k.rotation.y = (i - 1) * 0.3; k.userData.nd = "skip"; room.add(k); }
  // ---- the clock (7:40), the phone, the price sign, the growth chart ----
  const clk = tex(256, 128, (g, w, h) => { g.fillStyle = "#1a1a22"; g.fillRect(0, 0, w, h); g.shadowColor = "#ff3b3b"; g.shadowBlur = 18; txt(g, "7:40", w / 2, h / 2 + 4, 92, "#ff5a5a", "'Courier New', monospace"); });
  const cb = new THREE.Group(); const cbody = box(26, 15, 9, std("#e0435b")); cbody.position.y = 7.5; cb.add(cbody);
  const cscr = box(22, 10, 0.4, new THREE.MeshBasicMaterial({ map: clk })); cscr.position.set(0, 8, 4.7); cscr.userData.nd = "skip"; cb.add(cscr);
  cb.position.set(84, 0, -54); cb.rotation.y = -0.3; room.add(tag(cb, "clock")); W.clock = cb;
  const phT = tex(256, 512, (g, w, h) => { g.fillStyle = "#101820"; g.fillRect(0, 0, w, h); g.fillStyle = "#2fb28a"; g.fillRect(14, 14, w - 28, h - 28); txt(g, "MOM", w / 2, 150, 88); g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, 300, 52, 0, TAU); g.fill(); g.fillStyle = "#2fb28a"; g.fillRect(w / 2 - 22, 286, 44, 28); txt(g, "CALLING", w / 2, 410, 46); });
  const phB = tex(256, 512, (g, w, h) => { g.fillStyle = "#101820"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0435b"; g.fillRect(14, 14, w - 28, h - 28); txt(g, "47", w / 2, 170, 150); txt(g, "MISSED", w / 2, 300, 62); txt(g, "CALLS", w / 2, 370, 62); });
  W.phone = new THREE.Group(); const pbody = box(15, 1.4, 30, std("#2a2a34")); pbody.position.y = 0.7; W.phone.add(pbody);
  W.phoneScr = new THREE.Mesh(new THREE.PlaneGeometry(13.6, 28.4), new THREE.MeshBasicMaterial({ map: phT })); W.phoneScr.rotation.x = -HP; W.phoneScr.position.y = 1.45; W.phoneScr.userData.nd = "skip"; W.phone.add(W.phoneScr); W.phT = phT; W.phB = phB;
  W.phone.position.set(-56, 0, 30); W.phone.rotation.y = 0.5; room.add(tag(W.phone, "phone"));
  const sgn = (n, col) => tex(256, 192, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.strokeStyle = "#fff"; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); txt(g, String(n), w / 2, 78, 120); txt(g, n === 1 ? "MINT" : "MINTS", w / 2, 150, 44); });
  W.sgT = { 2: sgn(2, "#2f6fd6"), 9: sgn(9, "#e0243f"), 1: sgn(1, "#2fb28a") };
  W.sign = new THREE.Group(); const sb = box(10, 7.5, 0.5, new THREE.MeshBasicMaterial({ map: W.sgT[2] })); sb.position.y = 9; sb.userData.nd = "skip"; W.sign.add(sb); W.signB = sb;
  const spost = cyl(0.3, 0.3, 9, std("#6a6a74")); spost.position.y = 4.5; W.sign.add(spost); W.sign.position.set(100, 0, 10); room.add(tag(W.sign, "sign"));
  const chartT = (mom) => tex(512, 256, (g, w, h) => { g.fillStyle = "#fffdf5"; g.fillRect(0, 0, w, h); g.strokeStyle = "#cfc8b8"; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12);
    const print = (cx, cy, s, c) => { g.fillStyle = c; const pw = s * 0.62, ph = s * 0.5;   // a hand: a squarish palm, four long fingers, a spread thumb
      g.beginPath(); g.roundRect(cx - pw / 2, cy - ph * 0.1, pw, ph, s * 0.08); g.fill();
      [-0.36, -0.12, 0.12, 0.36].forEach((u, i) => { const fl = s * (0.52 - 0.07 * Math.abs(i - 1.5) + (i === 1 || i === 2 ? 0.05 : 0)); g.beginPath(); g.roundRect(cx + u * pw - s * 0.075, cy - ph * 0.1 - fl, s * 0.15, fl + 2, s * 0.07); g.fill(); });
      g.save(); g.translate(cx - pw * 0.5, cy + ph * 0.3); g.rotate(-0.9); g.beginPath(); g.roundRect(-s * 0.07, -s * 0.3, s * 0.15, s * 0.34, s * 0.07); g.fill(); g.restore(); };
    if (!mom) { txt(g, "THE HAND", w / 2, 28, 34, "#e0243f"); [["3 YEARS AGO", 0.45], ["LAST YEAR", 0.65], ["NOW", 0.95]].forEach(([l, k], i) => { const cx = 90 + i * 168; print(cx, 168, 96 * k + 34, "#ff9a3c"); txt(g, l, cx, 236, 22, "#444"); }); }
    else { txt(g, "MOM'S HAND", w / 2, 24, 28, "#2f6fd6"); [0, 1, 2].forEach((i) => print(90 + i * 168, 104, 70, "#2f6fd6")); txt(g, "KID'S HAND", w / 2, 150, 28, "#e0243f"); [0.45, 0.7, 1].forEach((k, i) => print(90 + i * 168, 228, 96 * k + 6, "#ff9a3c")); } });
  W.chart = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: chartT(false) })); W.chart.position.set(-4, 36, -78.8); W.chart.userData.nd = "skip"; room.add(W.chart); W.chA = W.chart.material.map; W.chB = chartT(true);
  // ---- steam, drops, mint breath ----
  const puffT = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(255,255,255,0.9)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const mintPuffT = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(120,240,190,0.95)"); r.addColorStop(1, "rgba(120,240,190,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  W.steam = []; for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, opacity: 0.5, depthWrite: false })); s.visible = false; s.userData.nd = "skip"; room.add(s); W.steam.push(s); }
  W.breath = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mintPuffT, transparent: true, opacity: 0.8, depthWrite: false })); s.visible = false; s.userData.nd = "skip"; room.add(s); W.breath.push(s); }
  W.drops = []; for (let i = 0; i < 10; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), new THREE.MeshStandardMaterial({ color: "#8fd0ff", roughness: 0.1, emissive: "#3a8fd0", emissiveIntensity: 0.4 })); d.userData.nd = "skip"; d.visible = false; room.add(d); W.drops.push(d); }

  // ---- the kid's hand: the owner's rigged model, fair skin, bandage, sleeve, gum on the fingertips ----
  const hand = HAND.scene, rm = []; hand.traverse((o) => { if (o.name === "Light" || o.name === "Camera") rm.push(o); }); for (const o of rm) o.parent.remove(o);
  const mx = new THREE.AnimationMixer(hand); mx.clipAction(HAND.animations[0]).play(); const DUR = HAND.animations[0].duration;
  let skm = null; hand.traverse((o) => { if (o.isSkinnedMesh) skm = o; });
  const mat = skm.material, im = mat.map.image, cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const cg = cv.getContext("2d"); cg.drawImage(im, 0, 0);
  const id = cg.getImageData(0, 0, cv.width, cv.height), dd = id.data; let sr = 0, sg2 = 0, sb2 = 0, n = 0; for (let i = 0; i < dd.length; i += 4 * 13) { if (dd[i] + dd[i + 1] + dd[i + 2] < 150 || dd[i + 3] < 200) continue; sr += dd[i]; sg2 += dd[i + 1]; sb2 += dd[i + 2]; n++; }
  const T = [232, 182, 150], gm = (m, t) => Math.log(t / 255) / Math.log(m / 255), gr = gm(sr / n, T[0]), gg = gm(sg2 / n, T[1]), gb = gm(sb2 / n, T[2]);
  for (let i = 0; i < dd.length; i += 4) { dd[i] = 255 * Math.pow(dd[i] / 255, gr); dd[i + 1] = 255 * Math.pow(dd[i + 1] / 255, gg); dd[i + 2] = 255 * Math.pow(dd[i + 2] / 255, gb); }
  cg.putImageData(id, 0, 0); const nt = new THREE.CanvasTexture(cv); nt.flipY = false; nt.colorSpace = THREE.SRGBColorSpace; nt.anisotropy = 8; mat.map = nt; mat.roughness = 0.7; mat.metalness = 0; mat.color.setRGB(1, 1, 1); if (mat.emissive) mat.emissive.setRGB(0, 0, 0); mat.emissiveMap = null; mat.sheen = 0; mat.clearcoat = 0; mat.specularIntensity = 0.3; mat.needsUpdate = true;
  skm.frustumCulled = false; skm.castShadow = true; skm.receiveShadow = true; skm.userData.nd = "hide"; skm.userData.ndDraw = true; skm.userData.name = "hand";
  const hg = new THREE.Group(); hg.add(hand); hg.scale.setScalar(HS); room.add(hg); W.hg = hg; W.skm = skm; hg.updateMatrixWorld(true);
  const bone = (nm) => hand.getObjectByName(nm);
  const attach = (b, m, p, q, s) => { b.updateMatrixWorld(true); const ws = new V3(); b.matrixWorld.decompose(new V3(), new THREE.Quaternion(), ws); if (p) m.position.copy(p); if (q) m.quaternion.copy(q); m.scale.set(s[0] / ws.x, s[1] / ws.y, s[2] / ws.z); b.add(m); };
  // the dinosaur bandage on index_02 (between its two joints)
  const b2 = bone("index_02R_018"), b3 = bone("index_03R_019");
  const bt = tex(256, 256, (g, w, h) => { g.fillStyle = "#c9f2dd"; g.fillRect(0, 0, w, h); g.fillStyle = "#f6b7c4"; g.fillRect(0, h * 0.34, w, h * 0.32);
    g.fillStyle = "#2f9c5e"; for (let k = 0; k < 4; k++) { const x = 30 + k * 62, y = 56; g.beginPath(); g.moveTo(x, y + 20); g.lineTo(x + 12, y - 8); g.lineTo(x + 24, y + 14); g.lineTo(x + 36, y - 12); g.lineTo(x + 46, y + 22); g.fill(); }
    for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(30 + k * 62 + 26, 200, 17, 0, TAU); g.fill(); g.fillRect(30 + k * 62 + 26, 196, 24, 9); g.fillRect(30 + k * 62 + 14, 210, 7, 14); } });
  const seg = b3.position.clone(), L = seg.length(), band = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, L * 0.6, 20, 1, true), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.6, side: THREE.DoubleSide }));
  attach(b2, band, seg.clone().multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), seg.clone().normalize()), [1, 1, 1]); band.castShadow = true; band.userData.nd = "hide"; band.userData.ndDraw = true;
  // the sleeve (the kid's orange hoodie) from the wrist, a white cuff
  const arm = new THREE.Group(); const sl = cyl(0.4, 0.34, 4.2, std("#ff9a3c", { roughness: 0.9 }), 28); sl.position.set(0.03, -1.95, 0.09); arm.add(sl);
  const cuff = cyl(0.34, 0.34, 0.22, std("#ffffff", { roughness: 0.9 }), 28); cuff.position.set(0.03, 0.0, 0.09); arm.add(cuff);
  tag(arm, "sleeve"); arm.traverse((m) => { if (m.isMesh) { m.userData.nd = "hide"; m.userData.ndDraw = true; } }); hg.add(arm); W.arm = arm;
  // gum on the fingertips (the evidence): pink blobs + strings placed at the tip bones' world positions each frame (shot 28)
  W.gumBits = []; const gpink = std("#ff8fb8", { roughness: 0.35, depthTest: false });
  W.gumTips = ["index_03R_end_053", "middle_03R_end_056", "thumb_03R_end_051", "ring_03R_end_059", "pinky_03R_end_062"];
  for (const nm of W.gumTips) { const blob = new THREE.Mesh(new THREE.SphereGeometry(1.5, 14, 10), gpink), str = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.12, 3.2, 8), gpink);
    blob.scale.set(1.15, 0.75, 1); str.position.y = -2.2; blob.add(str); blob.visible = false; for (const m of [blob, str]) { m.renderOrder = 20; m.userData.nd = "hide"; m.userData.ndDraw = true; m.castShadow = true; } room.add(blob); W.gumBits.push(blob); }
  // proxy boxes the gate checks (the model is never checked): one box per finger segment + the palm, following the bones
  const ghost = new THREE.MeshBasicMaterial({ visible: false }), Y = new V3(0, 1, 0);
  const proxy = (bn, a, bpt, w, h) => { const bb = bone(bn); bb.updateMatrixWorld(true); const dir = bpt.clone().sub(a), len = dir.length(), mid = a.clone().add(bpt).multiplyScalar(0.5), inv = bb.matrixWorld.clone().invert();
    const wq = new THREE.Quaternion(), ws = new V3(); bb.matrixWorld.decompose(new V3(), wq, ws); const q = new THREE.Quaternion().setFromUnitVectors(Y, dir.normalize()), lq = wq.clone().invert().multiply(q);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, h, 1, 1, 1), ghost); m.position.copy(mid.applyMatrix4(inv)); m.quaternion.copy(lq); m.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z); m.userData.name = "hand"; m.userData.nd = "world"; bb.add(m); return m; };
  mx.setTime(0); hg.updateMatrixWorld(true);
  const wp = (nm) => bone(nm).getWorldPosition(new V3());
  const chains = { index: ["index_01R_017", "index_02R_018", "index_03R_019", "index_03R_end_053"], middle: ["middle_01R_025", "middle_02R_026", "middle_03R_027", "middle_03R_end_056"],
    ring: ["ring_01R_033", "ring_02R_034", "ring_03R_035", "ring_03R_end_059"], pinky: ["pinky_01R_041", "pinky_02R_042", "pinky_03R_043", "pinky_03R_end_062"], thumb: ["thumb_01R_08", "thumb_02R_09", "thumb_03R_010", "thumb_03R_end_051"] };
  W.proxies = []; for (const [fn, ch] of Object.entries(chains)) for (let i = 0; i < 3; i++) { if (!bone(ch[i]) || !bone(ch[i + 1])) { console.log("MISSING BONE", ch[i], ch[i + 1]); continue; } W.proxies.push(proxy(ch[i], wp(ch[i]), wp(ch[i + 1]), fn === "thumb" ? 0.2 : 0.15, fn === "thumb" ? 0.2 : 0.15)); }
  W.proxies.push(proxy("handR_02", wp("handR_02"), wp("index_baseR_012").lerp(wp("pinky_baseR_036"), 0.5), 0.6, 0.3));   // the palm: wrist -> the middle of the knuckles
  mx.setTime(0);
  W.pose = (t) => { mx.setTime(t % DUR); hg.updateMatrixWorld(true); };
  W.tipPos = (nm = "middle_03R_end_056") => bone(nm).getWorldPosition(new V3());
  W.bone = bone; W.ray = new THREE.Raycaster();
  room.traverse((o) => { if (o.isMesh && o.userData.nd === "skip") { o.userData.nd = "hide"; o.userData.ndDraw = true; } });   // decor (mints, windows, signs, glass) is drawn, never checked
  return W;
}

export function shot(f, A) {
  if (f >= END) { if (B) B.room.visible = false; return endEp(A); }
  const { CH, placeChar, THREE, POSES, addPose } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, hg = B.hg, V3 = THREE.Vector3;
  H.lamps(false);
  B.room.visible = true;
  S.look = "day"; S.sunFrom = [14, 90, 30]; S.center = [PX, 0, 4]; S.shadowR = 80;
  for (const k of CAST) CH[k].root.visible = false;
  for (const o of [B.held, ...B.slide, ...B.steam, ...B.breath, ...B.drops, ...B.gumBits]) o.visible = false;
  B.gum.position.set(0, 5.5, -52); B.gum.rotation.set(0, 0, 0); B.gum.scale.set(1.25, 0.7, 1);
  B.pile.visible = true; B.phone.position.set(-56, 0, 30); B.signB.material.map = B.sgT[2]; B.chart.material.map = B.chA; B.phoneScr.material.map = B.phT;
  for (const t of Object.values(B.tw)) t.position.y = 0;
  B.arm.visible = true; hg.visible = false;
  const P = (x, y, z) => [PX + x, y, PZ + z], k01 = (a, b) => cl((f - a) / (b - a));
  const hex = CH.hexp;
  const put = (key, x, z, ry, pose, face, y = 0) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, H.blink(key.length * 7 + 5)); c.root.visible = true; H.feet(c, y + 0.12); return c; };
  const idle = (extra = {}) => addPose(POSES.idle(f), extra);
  const walk = (ph) => POSES.walk(ph, 1);
  // the hand: posed (clip time t), rotated, then moved so a chosen fingertip lands on `tip` (room coordinates)
  const handAt = (tip, ry, rz, t, name = "middle_03R_end_056") => { hg.visible = true; hg.rotation.order = "YXZ"; hg.rotation.set(0, ry, rz); hg.position.set(0, 0, 0); B.pose(t); const tp = B.tipPos(name); hg.position.set(tip[0] - (tp.x - PX), tip[1] - tp.y, tip[2] - (tp.z - PZ)); hg.updateMatrixWorld(true); };
  const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), pos[2]], look, fov, { push: o.push ?? 0.06, drift: o.drift ?? 0 }); H.mood("day"); };
  const giant = (key, pos, face, ry = 0, th = 1.1) => { const c = CH[key]; placeChar(c, pos, 0, idle(), face, H.blink(key.length * 9)); c.root.scale.setScalar(GS); c.root.rotation.order = "XYZ"; c.root.rotation.set(th, ry, 0); c.root.visible = true; c.root.updateMatrixWorld(true); return c; };
  const surfY = (x, z) => { B.ray.set(new V3(PX + x, 90, PZ + z), new V3(0, -1, 0)); const h = B.ray.intersectObject(B.skm, false); return h.length ? h[0].point.y : null; };
  const heldAt = () => { const a = B.tipPos("index_03R_end_053"), b = B.tipPos("thumb_03R_end_051"); B.held.position.set((a.x + b.x) / 2 - PX, (a.y + b.y) / 2 - 0.2, (a.z + b.z) / 2 - PZ); B.held.rotation.set(HP * 0.8, 0.4, 0); B.held.visible = true; };

  // camera helper: stands `dist` from a subject (room-local x,z) at azimuth `az` (0 = in front, +z), `h` high, looking at its chest (y 4.2: faces stay above the caption band), `shift` to the right
  const C = (f0, f1, sx, sz, az, dist, h, fov, shift = 0, o = {}) => { const s = Math.sin(az), c = Math.cos(az); cam(f0, f1, [PX + sx + s * dist, h, sz + c * dist], [PX + sx + c * shift, o.ly ?? 4.2, sz - s * shift], fov, o); };

  // ===== 1 (0-92): FRAME 0: Hex big and centred, shocked; two giant fingers reach down at him, the dinosaur bandage on one (the clue). "And the hand's coming." =====
  if (f < 93) { const k = k01(0, 92);
    put("hexp", 0, 8, 0.25 + 0.2 * k, idle({ neckX: -0.32 + 0.2 * k, shLZ: -0.55, shRZ: 0.55 }), f < 75 ? "shock" : "horror");
    hg.visible = true; hg.rotation.order = "YXZ"; hg.rotation.set(0, 1.5, Math.PI - 0.3); hg.position.set(-9 + 4 * sm(k01(55, 92)), 56 - 2 * sm(k), -2); B.pose(0.35 + 0.5 * sm(k01(55, 92))); hg.updateMatrixWorld(true);
    cam(0, 92, [PX - 2, 2.6, 22.5], [PX + 1.5, 4.8, 4], 60, { push: 0.1, shake: f > 66 ? 0.22 : 0 });
    return S; }
  // ===== 2 (93-150): "Every morning at 7:40, it digs through Main Street": a wide, the hand drags through the street, the town runs =====
  if (f < 151) { const k = k01(93, 150);
    handAt([lerp(-34, 30, sm(k)), 2.4, 10], -1.5, Math.PI, 1.0 + 0.15 * Math.sin(f * 0.5));
    put("hexp", -26, 30, 0.5, idle({ shLZ: -0.5, shRZ: 0.5 }), "shock");
    for (const [kk, x, z, s] of [["e1", -20, -1, 1], ["e2", 6, 6, -1], ["e3", 18, 4, 1]]) put(kk, x + (f - 93) * 0.18 * s, z, s > 0 ? 1.4 : -1.4, walk(f * 0.45 + x), "horror");
    cam(93, 150, [PX - 10, 9, 84], [PX + 6, 10, 8], 54, { push: 0.06, shake: 0.3 });
    return S; }
  // ===== 3 (151-194): "...and takes our money.": the hand lifts one mint, Hex shakes his fist =====
  if (f < 195) {
    handAt([10, lerp(2.6, 18, sm(k01(170, 194))), 7], -1.5, Math.PI, lerp(0.5, 1.3, sm(k01(151, 175)))); if (f > 172) heldAt();
    put("hexp", -1, 24, 0.8, idle({ shRZ: 2.3, shRX: -0.3 }), "angry");
    cam(151, 194, [PX + 2, 6, 46], [PX + 3, 12, 10], 58, { push: 0.04 });
    return S; }
  // ===== 4 (195-228): "Our money is mints.": Hex beside the mint tower, smug =====
  if (f < 229) {
    put("hexp", -29, 22, 0.2, idle({ shRZ: -1.0 - 0.1 * Math.sin(f * 0.3), shRX: -0.2, elL: -0.5 }), "smug");
    C(195, 228, -30, 18, 0.0, 19, 4.2, 56, 0, { push: 0.05, ly: 4.6 });
    return S; }
  // ===== 5 (229-261): "See that guy?": Hex points across the street at the guy by his lipstick tower =====
  if (f < 262) {
    put("hexp", 54, 13, 2.26, addPose(POSES.point(), { neckY: 0.2 }), "grin");
    put("guy", 60, 8, 0.69, idle({ shRZ: 2.4, elR: -0.3 + 0.3 * Math.sin(f * 0.5) }), "grin");
    C(229, 261, 57, 10.5, 0.69, 21, 4.2, 56, 0, { push: 0.05, ly: 4.4 });
    return S; }
  // ===== 6 (262-324): "He lived in a lipstick. Then she needed lipstick.": the guy by his tower, then the tower is plucked up by two giant fingers =====
  if (f < 325) { const up = 46 * sm(k01(286, 318));
    B.tw[60].position.y = up;
    if (f < 290) {
      put("guy", 60, 8, 0.69, idle({ shRZ: 2.4, elR: -0.3 + 0.3 * Math.sin(f * 0.5) }), "grin");
      put("hexp", 54, 13, 2.26, idle({ shLZ: -0.4, shRZ: 0.4 }), "smug");
      C(262, 289, 57, 10.5, 0.69, 21, 4.2, 56, 0, { push: 0.05, ly: 4.4 }); return S; }
    handAt([60, 21 + up, -9], 1.5, Math.PI - 0.1, lerp(0.35, 1.4, sm(k01(286, 298))), "index_03R_end_053");
    cam(290, 324, [PX + 57, 4, 46], [PX + 60, 24, -9], 58, { push: 0.03 });
    return S; }
  // ===== 7 (325-349): "My name is Hex.": the HEX print is his identity =====
  if (f < 350) {
    put("hexp", 0, 8, 0.15, idle({ shRZ: 0.1, shLZ: -0.1 }), "smile");
    cam(325, 349, [PX + 0.5, 3.1, 15.5], [PX, 3.3, 8], 46, { push: 0.1 });
    return S; }
  // ===== 8 (350-410): "Our library is 3,000 receipts.": the receipts stack =====
  if (f < 411) {
    cam(350, 410, [PX + 58, 5, -16], [PX + 50, 14, -40], 58, { push: 0.1, drift: 1.5 });
    return S; }
  // ===== 9 (411-448): "Nobody goes near the gum." =====
  if (f < 449) {
    put("lady", 7, -38, 0.3, idle({ shLZ: -0.9, shRZ: 0.9 }), "worried"); put("mayor", -7, -38, -0.3, idle({ shLZ: -0.9, shRZ: 0.9 }), "horror");
    put("hexp", 0, -26, 0.1, idle({ shLZ: -0.8, shRZ: 0.8, elL: -0.7, elR: -0.7 }), "horror");
    cam(411, 448, [PX, 4, -6], [PX, 5, -40], 58, { push: 0.08 });
    return S; }
  // ===== 10 (449-512): "When her phone rings, the whole town shakes." =====
  if (f < 513) { const buzz = Math.sin(f * 2.9) * 0.5;
    B.phone.position.set(-56 + buzz * 0.5, 0, 30 + buzz * 0.4);
    put("hexp", -40, 22, 0.5, idle({ shLZ: -0.8, shRZ: 0.8, elL: -0.5, elR: -0.5 }), "shock");
    for (const [kk, x, z] of [["e1", -26, 8], ["e2", -14, 12]]) put(kk, x, z, 0.3, idle({ shLZ: -0.9, shRZ: 0.9 }), "worried");
    cam(449, 512, [PX - 34, 11, 54], [PX - 52, 2, 30], 54, { push: 0.06, shake: 0.7 });
    return S; }
  // ===== 11 (513-548): "Her mom calls a lot." =====
  if (f < 549) { B.phone.position.set(-56 + Math.sin(f * 2.9) * 0.25, 0, 30); B.phoneScr.material.map = B.phB;
    cam(513, 548, [PX - 38, 14, 52], [PX - 55, 1, 30], 46, { push: 0.08 });
    return S; }
  // ===== 12 (549-615): "Everybody says it's her hand, looking for her keys.": the town points up at the hand =====
  if (f < 616) {
    handAt([8, 24, 2], 1.5, Math.PI + 0.1, 0.25 + 0.08 * Math.sin(f * 0.2));
    [["guy", 0, 18], ["lady", 4.5, 18], ["mayor", 13.5, 18], ["e1", 18, 18]].forEach(([kk, x, z], i) => put(kk, x, z, 0.0, idle({ shRZ: 2.4, shRX: -0.4, elR: -0.2 }), i % 2 ? "worried" : "suspicious"));
    put("hexp", 9, 21, 0.0, idle({ shRZ: 0.9, shRX: -0.2 }), "smile");
    cam(549, 615, [PX + 9, 6, 58], [PX + 9, 8, 18], 58, { push: 0.06 });
    return S; }
  // ===== 13 (616-683): "But it never takes keys, only mints.": the hand reaches past the key ring to the mints =====
  if (f < 684) { const k = k01(616, 683), kk = sm(k01(630, 660));
    handAt([lerp(10, 12, kk), lerp(14, 2.6, kk) + (k > 0.75 ? 14 * sm(k01(665, 683)) : 0), 6], -1.5, Math.PI, lerp(0.45, 1.3, kk)); if (k > 0.55) heldAt();
    put("hexp", -18, 24, 0.8, idle({ shRZ: 0.6, shLZ: -0.6, elL: -0.6, elR: -0.6 }), k < 0.5 ? "suspicious" : "smug");
    cam(616, 683, [PX + 4, 6, 52], [PX + 4, 9, 12], 58, { push: 0.04 });
    return S; }
  // ===== 14 (684-728): "It only comes when the shower's running.": Hex listens, steam and drops fall through the gap =====
  if (f < 729) {
    put("hexp", 0, 12, 0.2, idle({ shRZ: 2.2, elR: -2.2, neckZ: 0.15 }), "suspicious");
    for (let i = 0; i < 10; i++) { const d = B.drops[i]; d.visible = true; d.position.set(-14 + i * 3.1 + Math.sin(i) * 2, HT - ((f * 1.1 + i * 17) % 70), 4 + (i % 4) * 3); }
    for (let i = 0; i < 14; i++) { const s = B.steam[i]; s.visible = true; const q = ((f * 0.35 + i * 9) % 60); s.position.set(-20 + i * 3 + Math.sin(f * 0.05 + i) * 3, HT - q * 0.9, 6 + (i % 3) * 5); s.scale.setScalar(10 + q * 0.2); s.material.opacity = 0.35 * (1 - q / 60); }
    C(684, 728, 0, 12, 0, 13, 3.2, 58, 0, { push: 0.08, ly: 4.1 });
    return S; }
  // ===== 15 (729-792): "And every year, it gets a little bigger.": the growth chart =====
  if (f < 793) {
    cam(729, 792, [PX - 22, 8, -34], [PX - 6, 30, -78], 56, { push: 0.1, drift: 1 });
    return S; }
  // ===== 16 (793-868): "Last year, a house cost two mints. Now it's nine.": the sign flips =====
  if (f < 869) { const nine = f >= 849;
    B.signB.material.map = nine ? B.sgT[9] : B.sgT[2];
    put("hexp", 96, 24, 0.5, idle({ shRX: -1.2, shRZ: 0.4 }), nine ? "shock" : "worried");
    C(793, 868, 96, 24, 0.0, 22, 5, 56, 3.5, { push: 0.015, ly: 5 });
    return S; }
  // ===== 17 (869-982): "Last week, the mayor hid every mint in town under the gum.": the mints slide under it =====
  if (f < 983) { const k = k01(869, 982);
    put("mayor", 4, -30, Math.PI, idle({ shRX: -0.9, shRZ: 0.2 }), "smug");
    B.pile.visible = k < 0.5;
    B.slide.forEach((m, i) => { const t0 = 0.05 + i * 0.045, kk = cl((k - t0) / 0.3); if (kk <= 0 || kk >= 1) return; m.visible = true; m.position.set(lerp(12 - (i % 5) * 2, 0, kk), 0.5 + 4 * Math.sin(kk * Math.PI), lerp(8, -46, kk) + (i % 3)); });
    B.gum.scale.set(1.25, 0.7 + 0.12 * Math.sin(f * 0.4), 1);
    C(869, 982, 4, -30, 0.7, 20, 5, 56, 2, { push: 0.04, ly: 5 });
    return S; }
  // ===== 18 (983-1044): "Monday, 7:40. The shower started.": the clock, the water starts =====
  if (f < 1045) { const k = k01(983, 1044);
    for (let i = 0; i < 10; i++) if (k > 0.45) { const d = B.drops[i]; d.visible = true; d.position.set(60 + i * 3, HT - ((f * 1.1 + i * 17) % 70), -20 + (i % 4) * 3); }
    for (let i = 0; i < 14; i++) if (k > 0.45) { const s = B.steam[i]; s.visible = true; const q = ((f * 0.35 + i * 9) % 60); s.position.set(58 + i * 2.4, HT - q * 0.9, -14 + (i % 3) * 5); s.scale.setScalar(9 + q * 0.2); s.material.opacity = 0.32 * (1 - q / 60); }
    cam(983, 1044, [PX + 62, 5, -22], [PX + 84, 7.5, -54], 50, { push: 0.1 });
    return S; }
  // ===== 19 (1045-1125): "The hand dug through the whole town, found the gum, and stopped." =====
  if (f < 1126) { const a = sm(k01(1045, 1092)), b = sm(k01(1092, 1118));
    handAt([lerp(46, 0, a), 2.6 + 2 * b, lerp(10, -44, b)], -1.5, Math.PI, 1.0 + 0.15 * Math.sin(f * 0.5));
    put("hexp", -24, 30, 0.5, idle({ shLZ: -0.5, shRZ: 0.5 }), "suspicious");
    cam(1045, 1125, [PX - 10, 11, 86], [PX + 2, 9, 4], 54, { push: 0.05, shake: 0.25 });
    return S; }
  // ===== 20 (1126-1180): "Then it went under.": the fingers slip under the gum edge, it bulges =====
  if (f < 1181) { const u = sm(k01(1140, 1170));
    handAt([0, lerp(4, 1.2, u), lerp(-44, -50, u)], -1.5, Math.PI, 1.0);
    B.gum.position.y = 5.5 + 3 * u; B.gum.rotation.x = -0.18 * u; B.gum.scale.set(1.25, 0.7 + 0.1 * u, 1);
    put("hexp", -16, -26, 0.9, idle({ shLZ: -0.9, shRZ: 0.9 }), "horror");
    cam(1126, 1180, [PX - 6, 8, -4], [PX - 4, 5, -46], 56, { push: 0.1 });
    return S; }
  // ===== 21-23 (1181-1304): the hand lies sloped, Hex jumps on a finger and climbs: finger -> back of the hand -> wrist -> the orange sleeve =====
  if (f < 1305) { const slope = 0.4;
    hg.visible = true; hg.rotation.order = "YXZ"; hg.rotation.set(0, 0, HP + slope); hg.position.set(0, 0, 0); B.pose(0); hg.updateMatrixWorld(true);
    const i2 = B.bone("index_02R_018").getWorldPosition(new V3()); hg.position.set(8 - (i2.x - PX), 2.4 - i2.y, 14 - (i2.z - PZ)); hg.updateMatrixWorld(true);
    const A0 = B.bone("index_03R_end_053").getWorldPosition(new V3()), A1 = B.bone("handR_02").getWorldPosition(new V3()), A2 = new V3(PX + 8 + 38 * Math.cos(slope), 2.4 + 38 * Math.sin(slope) + 4, PZ + 14);
    const t = sm(k01(1181, 1296)), x = lerp(A0.x, A2.x, t), z = lerp(A0.z, A1.z, 0.7), run = f > 1195;
    let sy = surfY(x - PX, z - PZ); if (sy === null) sy = lerp(A0.y, A2.y, t) + 2;
    put("hexp", x - PX, z - PZ, HP - 0.3 + 0.2 * Math.sin(f * 0.2), run ? addPose(walk(f * 0.6), { shLX: -1.0 + 0.4 * Math.sin(f * 0.6), shRX: -1.0 - 0.4 * Math.sin(f * 0.6) }) : idle({ shLX: -0.9, shRX: -0.9 }), f < 1200 ? "grin" : "horror", sy);
    cam(1181, 1304, [x + 12, sy + 5, 34], [x, sy + 3, 14], 52, { push: 0.05, drift: 1 });
    return S; }
  // ===== 24 (1305-1333): "It wasn't her hand.": Hex on the rim in the bathroom light; the music stops =====
  if (f < 1334) {
    put("hexp", OPEN + 9, 6, -0.4, idle({ shLZ: -0.5, shRZ: 0.5 }), "shock", HT + 1.9);
    C(1305, 1333, OPEN + 9, 6, 0.5, 14, HT + 5, 58, 0, { push: 0.1, ly: HT + 6 });
    return S; }
  // ===== 25 (1334-1420): "It was her kid's. Six years old, mint breath.": the kid's face fills the gap =====
  if (f < 1421) { const k = k01(1334, 1420);
    giant("kid", P(0, HT + 8, -68), k < 0.15 ? "shock" : "smug");
    put("hexp", OPEN + 9, 6, -0.4, idle({ shLZ: -0.5, shRZ: 0.5 }), "shock", HT + 1.9);
    for (let i = 0; i < 6; i++) { const s = B.breath[i]; s.visible = k > 0.55; const q = ((f * 0.5 + i * 7) % 30); s.position.set(-6 + i * 2.4 + q * 0.3, HT + 28 - q * 0.8, 20); s.scale.setScalar(6 + q * 0.4); s.material.opacity = 0.8 * (1 - q / 30); }
    cam(1334, 1420, [PX + OPEN + 8, HT + 16, 108], [PX + 2, HT + 38, 18], 58, { push: 0.08 });
    return S; }
  // ===== 26 (1421-1487): "Moms' hands don't grow. Kids' hands do.": the chart, Mom's hands against the kid's =====
  if (f < 1488) { B.chart.material.map = B.chB;
    cam(1421, 1487, [PX - 22, 8, -34], [PX - 6, 30, -78], 56, { push: 0.1, drift: -1 });
    return S; }
  // ===== 27 (1488-1520): "Then the shower stopped.": the kid freezes =====
  if (f < 1521) {
    giant("kid", P(0, HT + 8, -68), "shock");
    put("hexp", OPEN + 9, 6, -0.4, idle({ shLZ: -0.5, shRZ: 0.5 }), "worried", HT + 1.9);
    cam(1488, 1520, [PX + OPEN + 8, HT + 16, 108], [PX + 2, HT + 38, 18], 58, { push: 0.1 });
    return S; }
  // ===== 28 (1521-1600): "His mom looked at the gum on his fingers." (the real hand, gum on its fingertips) -> "Are those my mints?" (Mom's face in the gap) =====
  if (f < 1601) {
    if (f < 1572) { handAt([4, 14, 10], 1.5, Math.PI + 0.1, 0.5); B.gumTips.forEach((nm, i) => { const p = B.tipPos(nm), g = B.gumBits[i]; g.position.set(p.x - PX, p.y - 4.8, p.z - PZ + 5.0); g.visible = true; });
      cam(1521, 1571, [PX + 4, 2.5, 38], [PX + 4, 15, 10], 52, { push: 0.05 }); return S; }
    giant("mom", P(0, HT + 8, -68), f < 1586 ? "suspicious" : "angry");
    cam(1572, 1600, [PX + OPEN + 8, HT + 16, 108], [PX + 2, HT + 38, 18], 58, { push: 0.08 });
    return S; }
  // ===== 29 (1601-1639): "He's grounded for a month.": the kid, sad; Hex smug =====
  if (f < 1640) {
    giant("kid", P(0, HT + 8, -68), "sad");
    put("hexp", OPEN + 9, 6, -0.4, idle({ shLX: -0.9, shRX: -0.9, shLZ: 0.5, shRZ: -0.5, elL: -1.8, elR: -1.8 }), "smug", HT + 1.9);
    cam(1601, 1639, [PX + OPEN + 8, HT + 16, 108], [PX + 2, HT + 38, 18], 58, { push: 0.08 });
    return S; }
  // ===== 30 (1640-1689): "A house costs one mint again.": the sign flips to ONE MINT, the town cheers; a hard cut =====
  B.signB.material.map = f >= 1660 ? B.sgT[1] : B.sgT[9];
  put("hexp", 98, 24, 0.5, f >= 1660 ? POSES.cheer(f) : idle({ shRX: -1.2, shRZ: 0.4 }), f >= 1660 ? "laugh" : "worried");
  if (f >= 1660) { put("guy", 104, 22, -0.3, POSES.cheer(f + 3), "laugh"); }
  C(1640, 1689, 101, 24, 0.0, 26, 5, 58, 2.5, { push: 0.015, ly: 5 });
  return S;
}
