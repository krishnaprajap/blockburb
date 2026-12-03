// TOWN Ep01 "Memory Shop". Shot in the LOCKED town (x=-4000) + two NEW episode-only sets built here (nothing locked changes):
//   the Memory Shop interior (x = -8000) and a hospital room (x = -8500).
// Voice 24.8 s + end bubble = 840 frames @ 30 fps (0-839). Word timings: work/words.json.
import { uiPanel } from "/world.js";
import { ctex, plastic, roundedBoxGeo } from "/blocky.js";

const END = 840, HEADF = "Anton, 'Inter', sans-serif", BODYF = "'Inter', 'DejaVu Sans', sans-serif";
const MS = -8000, HO = -8500;           // shop x, hospital x (both z around 0, floor y 0)
let UI = null, SET = null;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ------------------------------------------------------------------ UI panels
function makeUI(W) {
  UI = { hook: uiPanel(1, 0.36, 1024, 368), notes: uiPanel(0.5, 0.5, 512, 512), vig: uiPanel(0.5625, 1, 540, 960),
    card: uiPanel(1, 0.5, 1024, 512), bill: uiPanel(0.75, 1, 768, 1024), end: uiPanel(1, 0.5, 1024, 512) };
  for (const k in UI) { W.ov["ms" + k] = UI[k]; UI[k].visible = false; }
}
function once(m, key, draw) { if (m.userData.key === key) return; m.userData.key = key; const P = m.userData.P; draw(P.g); P.tex.needsUpdate = true; }
const bigText = (g, rows, size = 150) => { g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (const [t, y, c] of rows) { g.font = `${size}px ${HEADF}`; g.lineWidth = 26; g.strokeStyle = "#120c1a"; g.strokeText(t, 512, y, 980); g.fillStyle = c; g.fillText(t, 512, y, 980); } };
const paintHook = () => once(UI.hook, 1, (g) => { g.clearRect(0, 0, 1024, 368); bigText(g, [["HE SOLD", 110, "#ffffff"], ["300 MEMORIES", 262, "#ffd84a"]]); });
function paintNotes(t) { // little music notes drifting up (Grandpa humming)
  once(UI.notes, Math.floor(t * 2), (g) => {
    g.clearRect(0, 0, 512, 512); g.textAlign = "center"; g.textBaseline = "middle";
    for (let i = 0; i < 3; i++) {
      const p = ((t * 0.35 + i / 3) % 1), x = 256 + Math.sin((t + i * 2) * 1.3) * 60 + (i - 1) * 70, y = 470 - p * 420;
      g.globalAlpha = Math.min(1, p * 4) * (1 - p); g.font = `bold ${110 - i * 14}px ${BODYF}`;
      g.lineWidth = 10; g.strokeStyle = "rgba(20,14,30,0.8)"; g.strokeText(i % 2 ? "♫" : "♪", x, y); g.fillStyle = "#ffe9a8"; g.fillText(i % 2 ? "♫" : "♪", x, y);
    }
    g.globalAlpha = 1;
  });
}
const paintVig = () => once(UI.vig, 1, (g) => { // the inside of a glowing memory jar: warm glass rim + reflections
  const w = 540, h = 960; g.clearRect(0, 0, w, h);
  const r = g.createRadialGradient(w / 2, h / 2, w * 0.42, w / 2, h / 2, h * 0.62);
  r.addColorStop(0, "rgba(255,200,110,0)"); r.addColorStop(0.55, "rgba(255,190,90,0.35)"); r.addColorStop(1, "rgba(60,30,10,0.95)");
  g.fillStyle = r; g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 16; g.beginPath(); g.moveTo(70, 160); g.quadraticCurveTo(40, 480, 80, 800); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(110, 220); g.quadraticCurveTo(90, 480, 115, 720); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 10; g.beginPath(); g.moveTo(w - 60, 200); g.quadraticCurveTo(w - 35, 480, w - 70, 780); g.stroke();
});
function paintCard(k) { // 300 x $100 = $30,000
  once(UI.card, Math.round(k * 20), (g) => {
    g.clearRect(0, 0, 1024, 512); g.globalAlpha = Math.min(1, k * 1.5);
    g.fillStyle = "rgba(10,12,24,0.84)"; rr(g, 40, 40, 944, 432, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = "#ffd84a"; rr(g, 40, 40, 944, 432, 60); g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = `120px ${HEADF}`; g.fillText("300 × $100", 512, 160, 880);
    const n = Math.round(30000 * Math.min(1, Math.max(0, (k - 0.35) / 0.5)));
    g.fillStyle = "#ffd84a"; g.font = `150px ${HEADF}`; g.fillText("= $" + n.toLocaleString("en-US"), 512, 330, 880); g.globalAlpha = 1;
  });
}
function paintBill(stamp) {
  once(UI.bill, Math.round(stamp * 20), (g) => {
    const w = 768, h = 1024; g.clearRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.04); g.translate(-w / 2, -h / 2);
    g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(70, 70, 640, 900); g.fillStyle = "#fbf7ec"; g.fillRect(56, 52, 640, 900);
    g.fillStyle = "#2f8fd8"; g.fillRect(56, 52, 640, 120); g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("+ BLOCKBURB HOSPITAL", 90, 112, 580);
    g.fillStyle = "#1b2030"; g.font = `76px ${HEADF}`; g.fillText("SURGERY", 90, 250, 580);
    g.font = `600 40px ${BODYF}`; g.fillStyle = "#5a6275";
    [["Patient", "PATCH"], ["Age", "4"], ["Paid by", "Grandpa"]].forEach(([a, b], i) => { g.fillStyle = "#7a8298"; g.fillText(a, 90, 350 + i * 70); g.fillStyle = "#1b2030"; g.fillText(b, 300, 350 + i * 70, 360); });
    g.fillStyle = "#c9ccd6"; g.fillRect(90, 580, 572, 4);
    g.fillStyle = "#7a8298"; g.fillText("TOTAL", 90, 650); g.fillStyle = "#1b2030"; g.font = `96px ${HEADF}`; g.fillText("$30,000", 300, 655, 360);
    if (stamp > 0) { g.save(); g.translate(380, 820); g.rotate(-0.2); const s = 1 + 0.7 * (1 - Math.min(1, stamp)); g.scale(s, s); g.globalAlpha = Math.min(1, stamp * 2);
      g.strokeStyle = "#d63a3a"; g.lineWidth = 12; rr(g, -250, -70, 500, 140, 20); g.stroke(); g.fillStyle = "#d63a3a"; g.font = `78px ${HEADF}`; g.textAlign = "center"; g.fillText("PAID IN FULL", 0, 6, 470); g.restore(); }
    g.restore();
  });
}
function paintEnd(k) {
  once(UI.end, Math.round(k * 20), (g) => {
    g.clearRect(0, 0, 1024, 512); g.globalAlpha = k;
    g.fillStyle = "rgba(8,10,22,0.8)"; rr(g, 40, 40, 944, 400, 70); g.fill(); g.lineWidth = 10; g.strokeStyle = "#ffd84a"; rr(g, 40, 40, 944, 400, 70); g.stroke();
    g.fillStyle = "rgba(8,10,22,0.8)"; g.beginPath(); g.moveTo(512 - 46, 438); g.lineTo(512 + 46, 438); g.lineTo(512, 496); g.closePath(); g.fill();
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = `88px ${HEADF}`; g.fillStyle = "#ffffff"; g.fillText("YOU HAVE $100.", 512, 140, 880);
    g.fillStyle = "#ffd84a"; g.font = `76px ${HEADF}`; g.fillText("WHICH MEMORY", 512, 250, 880); g.fillText("DO YOU BUY BACK?", 512, 345, 880); g.globalAlpha = 1;
  });
}

// ------------------------------------------------------------------ NEW SETS (episode-only)
function buildSets(THREE, scene, PR) {
  const M = new Map(), mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!M.has(k)) M.set(k, plastic({ color: c, ...o })); return M.get(k); };
  const tag = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "world"; m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const add = (geo, m, x, y, z, ry = 0, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = cast; o.receiveShadow = true; o.userData.nd = "world"; scene.add(o); return o; };
  const box = (w, h, d, c, x, y, z, r = 0.05, ry = 0, cast = true) => add(roundedBoxGeo(w, h, d, r), typeof c === "string" ? mat(c) : c, x, y, z, ry, cast);
  const slab = (w, h, d, m, x, y, z) => add(new THREE.BoxGeometry(w, h, d), typeof m === "string" ? mat(m) : m, x, y, z, 0, false);
  const cyl = (rt, rb, h, c, x, y, z, seg = 20) => add(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === "string" ? mat(c) : c, x, y, z);
  const put = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; scene.add(tag(g)); return g; };
  const lights = { shop: [], hosp: [] };
  const light = (arr, col, x, y, z, on, dist = 34, decay = 1.3) => { const l = new THREE.PointLight(col, 0, dist, decay); l.position.set(x, y, z); l.userData.on = on; scene.add(l); arr.push(l); return l; };
  const rep = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  const planks = rep(ctex(512, 512, (c, w) => { const cols = ["#7a4f30", "#86583a", "#6f4529", "#8c5e3c"]; for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % 4]; c.fillRect(0, i * 64, w, 64); c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, i * 64, w, 3); c.fillRect((i * 173) % w, i * 64, 3, 64); } }), 6, 6);
  const paper = rep(ctex(256, 256, (c, w, h) => { c.fillStyle = "#2f4a5a"; c.fillRect(0, 0, w, h); c.fillStyle = "#355363"; for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 30, h); c.fillStyle = "rgba(255,216,120,0.25)"; for (let y = 32; y < h; y += 64) for (let x = 47; x < w; x += 64) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } }), 8, 3);

  // ===== MEMORY SHOP: x -18..18, z -12..14, ceiling 12. Counter x -7..3 at z -4 (top 3.4). Shelves of jars on the back wall (z -12) + left wall.
  const CC = 12;
  slab(36, 0.4, 26, plastic({ map: planks, roughness: 0.55 }), MS, -0.2, 1); slab(36, 0.4, 26, "#3a2a22", MS, CC + 0.2, 1);
  const wallM = plastic({ map: paper, roughness: 0.8 });
  slab(36, CC, 0.5, wallM, MS, CC / 2, -12.25); slab(0.5, CC, 26, wallM, MS - 18.25, CC / 2, 1); slab(0.5, CC, 26, wallM, MS + 18.25, CC / 2, 1);
  slab(14, CC, 0.5, wallM, MS - 11, CC / 2, 14.25); slab(14, CC, 0.5, wallM, MS + 11, CC / 2, 14.25); slab(8, CC - 7, 0.5, wallM, MS, 7 + (CC - 7) / 2, 14.25);
  for (const [w, x, z, ry] of [[36, 0, -11.9, 0], [26, -17.9, 1, Math.PI / 2], [26, 17.9, 1, Math.PI / 2]]) { box(w, 2.6, 0.2, "#4a2e1e", MS + x, 1.3, z, 0.04, ry); box(w, 0.25, 0.35, "#c99a62", MS + x, 2.7, z, 0.04, ry); }
  box(8, 7, 0.3, "#5a3a26", MS, 3.5, 14.1, 0.05); box(3.2, 6.6, 0.2, "#7b4a2e", MS, 3.4, 13.9, 0.05); add(new THREE.SphereGeometry(0.18, 16, 12), mat("#d9b25a", { metalness: 0.6, roughness: 0.25 }), MS + 1.2, 3.3, 13.7);
  add(new THREE.PlaneGeometry(2.4, 2.0), mat("#ffd9a0", { emissive: "#ffcf8a", emissiveIntensity: 0.6 }), MS, 5.4, 13.78, Math.PI, false);   // door window glow
  // shelves + jars (back wall: 6 rows x 30; left wall: 6 rows x 20 = 300 jars)
  const rows = [1.4, 3.1, 4.8, 6.5, 8.2, 9.9], jars = [];
  for (const y of rows) {
    box(34.5, 0.22, 1.5, "#6e4529", MS, y - 0.11, -11.25, 0.04); box(0.3, 0.22, 24, "#6e4529", MS - 17.25, y - 0.11, -0.5, 0.04);
    slab(1.4, 0.22, 24, "#6e4529", MS - 17.3, y - 0.11, -0.5);
    for (let i = 0; i < 30; i++) jars.push([MS - 16.2 + i * 1.12, y, -11.3]);
    for (let i = 0; i < 20; i++) jars.push([MS - 17.25, y, -11 + 1.12 * i + 0.4]);
  }
  for (const x of [-17.6, -8.8, 0, 8.8, 17.6]) box(0.35, 11.4, 1.5, "#5a3a22", MS + Math.max(-17.2, Math.min(17.2, x)), 5.7, -11.25, 0.04);
  const n = jars.length, dummy = new THREE.Object3D(), cols = ["#ffb43c", "#ff9a2e", "#ffc85a", "#ffa640", "#ffd070"];
  const glass = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.4, 0.4, 1.05, 18, 1, true), plastic({ color: "#a9cfdc", transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }), n);
  const core = new THREE.InstancedMesh(new THREE.SphereGeometry(0.26, 14, 10), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), n);
  const lid = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.44, 0.44, 0.18, 18), mat("#b8893a", { metalness: 0.5, roughness: 0.3 }), n);
  const labT = ctex(256, 128, (c, w, h) => { c.fillStyle = "#f6edd6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = "#3a2a1a"; c.font = `64px ${HEADF}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GRANDPA", w / 2, h / 2 + 4, w - 20); });
  const lab = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.62, 0.31), plastic({ map: labT, roughness: 0.8 }), n);
  jars.forEach(([x, y, z], i) => {
    const side = x < MS - 17; const ry = side ? Math.PI / 2 : 0;
    dummy.rotation.set(0, ry, 0); dummy.scale.set(1, 1, 1);
    dummy.position.set(x, y + 0.53, z); dummy.updateMatrix(); glass.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x, y + 0.48, z); const s = 0.8 + ((i * 37) % 7) / 14; dummy.scale.setScalar(s); dummy.updateMatrix(); core.setMatrixAt(i, dummy.matrix);
    core.setColorAt(i, new THREE.Color(cols[(i * 7) % cols.length]));
    dummy.scale.set(1, 1, 1); dummy.position.set(x, y + 1.12, z); dummy.updateMatrix(); lid.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x + (side ? 0.41 : 0), y + 0.45, z + (side ? 0 : 0.41)); dummy.updateMatrix(); lab.setMatrixAt(i, dummy.matrix);
  });
  for (const o of [glass, core, lid, lab]) { o.userData.nd = "world"; o.castShadow = o === lid; o.receiveShadow = true; scene.add(o); }
  // counter (front faces +z): x -7..3, z -5.1..-2.9, top 3.4
  box(10, 3.1, 2.0, "#5a3622", MS - 2, 1.55, -4, 0.08); box(10.6, 0.3, 2.5, "#c99a62", MS - 2, 3.25, -4, 0.06);
  for (let i = 0; i < 5; i++) box(1.6, 2.0, 0.1, "#6e4529", MS - 6 + i * 2, 1.6, -2.95, 0.05);
  box(1.6, 1.0, 1.2, "#b8893a", MS + 1.6, 3.9, -4.4, 0.1); box(1.2, 0.5, 0.2, "#2a2a2a", MS + 1.6, 4.6, -4.95, 0.05);   // brass till
  cyl(0.28, 0.32, 0.12, "#d9b25a", MS - 5.8, 3.46, -3.4); add(new THREE.SphereGeometry(0.22, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat("#d9b25a", { metalness: 0.6, roughness: 0.2 }), MS - 5.8, 3.5, -3.4);   // bell
  const signT = ctex(1024, 300, (c, w, h) => { c.fillStyle = "#2a1a12"; c.fillRect(0, 0, w, h); c.strokeStyle = "#d9b25a"; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = "#ffd27a"; c.font = `140px ${HEADF}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MEMORY SHOP", w / 2, 120, w - 80); c.fillStyle = "#f6edd6"; c.font = `600 56px ${BODYF}`; c.fillText("WE BUY MEMORIES · $100 EACH", w / 2, 225, w - 80); });
  add(new THREE.PlaneGeometry(9, 2.64), plastic({ map: signT, roughness: 0.6, emissive: "#ffffff", emissiveMap: signT, emissiveIntensity: 0.25 }), MS - 2, 10.6, -4.05, 0, false);
  add(new THREE.PlaneGeometry(9, 2.64), plastic({ map: signT, roughness: 0.6, emissive: "#ffffff", emissiveMap: signT, emissiveIntensity: 0.25 }), MS - 2, 10.6, -4.1, Math.PI, false);
  for (const s of [-1, 1]) cyl(0.04, 0.04, 0.4, "#2a2a2a", MS - 2 + s * 4, 11.9, -4.07, 6);
  // pendant lamps + light
  for (const x of [-6, -2, 2]) { cyl(0.03, 0.03, 3, "#2a2a2a", MS + x, 10.5, -1.2, 6); add(new THREE.ConeGeometry(0.9, 0.8, 20, 1, true), mat("#2f4a3a", { side: THREE.DoubleSide }), MS + x, 8.9, -1.2);
    add(new THREE.SphereGeometry(0.32, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff1c8" }), MS + x, 8.6, -1.2, 0, false); light(lights.shop, 0xffcf8a, MS + x, 8.3, -1.2, 70); }
  light(lights.shop, 0xffc070, MS - 4, 6, -9.5, 40, 22); light(lights.shop, 0xffc070, MS + 8, 6, -9.5, 40, 22); light(lights.shop, 0xffb060, MS - 15, 6, -1, 30, 20); light(lights.shop, 0xffd9a8, MS + 4, 7, 9, 28, 30);
  // dressing: rug, plants, armchair-ish stool, display table with a few jars, wall clock
  add(new THREE.CylinderGeometry(4.5, 4.5, 0.06, 40), mat("#8a2f3a", { roughness: 0.95 }), MS + 2, 0.03, 5, 0, false);
  put(PR.plant(true), MS + 15.5, 0, 11.5); put(PR.plant(false), MS - 15.5, 0, 11.8); put(PR.plant(false), MS + 15.8, 0, -8.5);
  box(5, 0.3, 3, "#6e4529", MS + 12, 3.0, 4, 0.06); for (const dx of [-2.2, 2.2]) for (const dz of [-1.2, 1.2]) box(0.25, 2.85, 0.25, "#5a3a22", MS + 12 + dx, 1.42, 4 + dz, 0.04);
  const clockT = ctex(256, 256, (c, w, h) => { c.fillStyle = "#f6edd6"; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.strokeStyle = "#3a2a1a"; c.lineWidth = 10; c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(128, 128); c.lineTo(128, 50); c.moveTo(128, 128); c.lineTo(180, 150); c.stroke(); });
  add(new THREE.CircleGeometry(1.2, 32), plastic({ map: clockT }), MS + 18, 8.5, -2, -Math.PI / 2, false);
  const tableJars = [[MS + 10.8, 3.15, 3.4], [MS + 12.2, 3.15, 4.6], [MS + 13.3, 3.15, 3.6]];

  // ===== HOSPITAL ROOM: x -14..14, z -10..12, ceiling 11. Bed along z (head at z -8), mattress top 2.6. Chair at x +4.8.
  const HC = 11, tiles = rep(ctex(256, 256, (c, w, h) => { c.fillStyle = "#dfe6ea"; c.fillRect(0, 0, w, h); c.fillStyle = "#cdd6dc"; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); }), 10, 8);
  slab(28, 0.4, 22, plastic({ map: tiles, roughness: 0.4 }), HO, -0.2, 1); slab(28, 0.4, 22, "#eef2f2", HO, HC + 0.2, 1);
  const hw = mat("#bfe3d6", { roughness: 0.85 });
  slab(28, HC, 0.5, hw, HO, HC / 2, -10.25); slab(0.5, HC, 22, hw, HO - 14.25, HC / 2, 1); slab(0.5, HC, 22, hw, HO + 14.25, HC / 2, 1);
  box(28, 0.6, 0.2, "#9fcbbd", HO, 3.4, -10.05, 0.04);
  // window with blinds (back wall, right of the bed)
  box(7.4, 5.4, 0.3, "#f4f6f6", HO + 7, 6.3, -10.0, 0.05); add(new THREE.PlaneGeometry(6.6, 4.6), new THREE.MeshBasicMaterial({ color: "#ffe2b0" }), HO + 7, 6.3, -9.84, 0, false);
  for (let i = 0; i < 9; i++) box(6.8, 0.16, 0.12, "#f8f8f4", HO + 7, 8.3 - i * 0.5, -9.7, 0.03);
  // bed
  box(4.8, 0.8, 10.4, "#d9dee3", HO, 1.4, -3, 0.15); box(4.6, 0.7, 10, "#ffffff", HO, 2.25, -3, 0.25);
  for (const [x, z] of [[-2.1, -7.8], [2.1, -7.8], [-2.1, 1.8], [2.1, 1.8]]) { cyl(0.12, 0.12, 1.2, "#aeb6bf", HO + x, 0.6, z, 10); add(new THREE.SphereGeometry(0.28, 12, 10), mat("#3a3f48"), HO + x, 0.28, z); }
  box(4.8, 4.2, 0.4, "#e8eef2", HO, 2.6, -8.3, 0.2); box(4.8, 2.4, 0.4, "#e8eef2", HO, 1.8, 2.3, 0.2);
  for (const s of [-1, 1]) { box(0.12, 0.7, 4.2, "#aeb6bf", HO + s * 2.45, 3.2, -4.5, 0.05); for (const z of [-6.4, -2.6]) cyl(0.06, 0.06, 0.7, "#aeb6bf", HO + s * 2.45, 2.85, z, 8); }
  const back = box(4.2, 0.5, 3.6, "#ffffff", HO, 3.6, -6.7, 0.2); back.rotation.x = -1.0;   // raised backrest pillow
  box(4.7, 0.5, 3.2, "#7fb6e0", HO, 2.75, 0.2, 0.2);   // folded blanket at the foot
  // monitor + IV
  cyl(0.1, 0.1, 5.4, "#aeb6bf", HO - 5, 2.7, -7, 10); cyl(0.9, 0.9, 0.12, "#aeb6bf", HO - 5, 0.06, -7, 16);
  box(2.4, 1.8, 0.5, "#2a2f38", HO - 5, 5.6, -7, 0.12);
  const ecgT = ctex(256, 192, (c, w, h) => { c.fillStyle = "#06120c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3dff8a"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 110);
    for (let x = 0; x < w; x += 4) { const p = x % 96; c.lineTo(x, p > 40 && p < 48 ? 30 : p > 48 && p < 54 ? 160 : 110); } c.stroke(); c.fillStyle = "#3dff8a"; c.font = `bold 34px ${BODYF}`; c.fillText("72", 190, 40); });
  add(new THREE.PlaneGeometry(2.0, 1.45), new THREE.MeshBasicMaterial({ map: ecgT, toneMapped: false }), HO - 5, 5.6, -6.74, 0, false);
  cyl(0.06, 0.06, 7.5, "#aeb6bf", HO - 3.4, 3.75, -5.5, 8); box(0.9, 1.3, 0.3, mat("#d8f0ff", { transparent: true, opacity: 0.8 }), HO - 3.4, 6.9, -5.5, 0.15);
  // chair (seat top 1.95), balloon, flowers
  box(2.6, 0.35, 2.4, "#4f7fa8", HO + 5, 1.78, -4.5, 0.12); box(0.35, 2.6, 2.4, "#4f7fa8", HO + 6.2, 3.1, -4.5, 0.12);
  for (const dx of [-1.1, 1.1]) for (const dz of [-1.0, 1.0]) cyl(0.08, 0.08, 1.6, "#aeb6bf", HO + 5 + dx, 0.8, -4.5 + dz, 8);
  const balT = ctex(256, 256, (c, w, h) => { c.fillStyle = "#ff6b8a"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.font = `58px ${HEADF}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GET", w / 2, 100); c.fillText("WELL", w / 2, 160); });
  const bal = add(new THREE.SphereGeometry(1.0, 24, 18), plastic({ map: balT, roughness: 0.25 }), HO - 6.5, 8.2, -4, 0); bal.scale.set(1, 1.15, 0.9); bal.rotation.y = 0.5;
  cyl(0.015, 0.015, 4.2, "#ffffff", HO - 6.5, 5.1, -4, 4);
  box(2.6, 2.4, 2.0, "#e8eef2", HO - 5.5, 1.2, -3.2, 0.1); put(PR.plant(false), HO - 5.5, 2.4, -3.2);
  light(lights.hosp, 0xfff4e0, HO, 10, -2, 60, 34); light(lights.hosp, 0xffd9a0, HO + 7, 6, -8, 45, 24); light(lights.hosp, 0xdfefff, HO - 4, 7, 6, 25, 30);

  // ===== hero jar (moves around): glass + glowing core + lid + label; a light inside makes faces glow
  const hero = new THREE.Group();
  const hg = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.35, 24, 1, true), plastic({ color: "#cfe6f0", transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); hg.position.y = 0.68; hero.add(hg);
  const hb = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 24), plastic({ color: "#cfe6f0", transparent: true, opacity: 0.35 })); hb.position.y = 0.03; hero.add(hb);
  const hc = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffd27a").multiplyScalar(1.3), transparent: true, opacity: 0.55, toneMapped: false })); hc.position.y = 0.62; hero.add(hc);
  const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.2, 24), mat("#b8893a", { metalness: 0.5, roughness: 0.3 })); hl.position.y = 1.42; hero.add(hl);
  const hlab = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.35), plastic({ map: labT, roughness: 0.8 })); hlab.position.set(0, 0.45, 0.51); hero.add(hlab);
  const hlight = new THREE.PointLight(0xffc36a, 0, 9, 1.6); hlight.position.y = 0.7; hero.add(hlight);
  hero.traverse((m) => { if (m.isMesh) m.userData.nd = "world"; }); hero.visible = false; scene.add(hero);
  // Sam's jar (plain, sits on the counter)
  const sj = hero.clone(true); sj.children[2].material = new THREE.MeshBasicMaterial({ color: new THREE.Color("#9fd8ff").multiplyScalar(1.3), transparent: true, opacity: 0.6, toneMapped: false }); sj.children[4].visible = false; sj.children[5].intensity = 0; sj.visible = false; scene.add(sj);
  return { lights, hero, hlight, hl, sj, tableJars };
}

export function shot(f, A) {
  const { THREE, CH, W, SHOW, PR, POSES, addPose, mixPose, placeChar, overlay, ss, ramp, lerp, setCast, camera } = A;
  if (f >= END) return null;
  if (!UI) makeUI(W);
  if (!SET) SET = buildSets(THREE, SHOW.scene, PR);
  for (const c of Object.values(CH)) { c.root.visible = false; c.root.rotation.x = 0; }
  for (const k of ["ava", "boss", "sam", "patch", "grandpa", "dev", "kid"]) setCast(CH[k], true);
  CH.kid.root.scale.setScalar(0.72);
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  for (const l of SHOW.room) l.intensity = 0;
  for (const l of A.SETS.hall) l.intensity = 0; for (const l of A.SETS.dev) l.intensity = 0;
  for (const l of SET.lights.shop) l.intensity = 0; for (const l of SET.lights.hosp) l.intensity = 0;
  SET.hero.visible = false; SET.sj.visible = false; SET.hlight.intensity = 0; SET.hl.position.y = 1.42; SET.hl.rotation.set(0, 0, 0);
  const X = SHOW.SX, blink = (k) => ((f + k) % 97 > 92 ? 1 : 0);
  const lamps = (on, at, I = 170, n = 14) => {
    if (!on) { for (const l of SHOW.lamps) { l.visible = false; l.intensity = 0; } return; }
    const ls = SHOW.lamps.map((l) => [l, Math.hypot(l.position.x - at[0], l.position.z - at[2])]).sort((a, b) => a[1] - b[1]);
    ls.forEach(([l], k) => { l.visible = k < n; l.intensity = I; l.distance = 40; });
  };
  const S = { look: "day", center: [X, 0, -60], shadowR: 30, dof: [0, 10], ov: [] };
  const hum = (c, up = 7.0, cx = 0.18) => S.ov.push(() => { // music notes beside a head
    camera.updateMatrixWorld(); const v = new THREE.Vector3(c.root.position.x, c.root.position.y + up, c.root.position.z).project(camera);
    paintNotes(f / 30); overlay(UI.notes, v.x + cx, v.y + 0.12, 0.22);
  });
  const inside = (look) => { // indoor sets: dark sky, set lights on
    lamps(false); S.look = "room"; S.sunFrom = [10, 30, 30]; S.sunI = 0.05; S.hemiI = 0.28;
    for (const l of SET.lights[look]) l.intensity = l.userData.on;
  };
  const holdJar = (c, glow = 1) => { // put the hero jar between a character's hands
    c.root.updateMatrixWorld(true); const a = new THREE.Vector3(), b = new THREE.Vector3();
    c.L.wr.getWorldPosition(a); c.R.wr.getWorldPosition(b); a.add(b).multiplyScalar(0.5);
    SET.hero.position.set(a.x, a.y - 0.55, a.z); SET.hero.rotation.y = c.root.rotation.y; SET.hero.visible = true; SET.hlight.intensity = 14 * glow;
  };
  const shop = () => { inside("shop"); S.center = [MS - 2, 0, -4]; S.shadowR = 18; };

  // ================= 1 (0-66): FRAME 0. Memory Shop: Grandpa sells a glowing jar (a tiny kid Patch inside); Patch shocked by the shelves.
  if (f < 67) {
    shop();
    placeChar(CH.boss, [MS - 2.6, 0, -6.2], 0.35, addPose(POSES.idle(f + 70), { shLX: -0.9, shRX: -0.9, elL: -0.5, elR: -0.5, shLZ: 0.22, shRZ: -0.22 }), "smug", blink(50));
    placeChar(CH.grandpa, [MS - 2.3, 0, -1.3], Math.PI - 0.35, addPose(POSES.idle(f), { shLX: -1.05, shRX: -1.05, elL: -0.45, elR: -0.45, shLZ: 0.2, shRZ: -0.2, neckX: 0.15 }), "smile", blink(11));
    placeChar(CH.patch, [MS - 8.4, 0, -0.2], Math.PI / 2 - 0.15, addPose(POSES.shock(), { neckY: 0.2 }), "shock", blink(3));
    SET.hero.position.set(MS - 2.45, 3.4, -3.75); SET.hero.rotation.y = 0.2; SET.hero.visible = true; SET.hlight.intensity = 16;
    // tiny kid Patch curled inside the jar (the memory)
    CH.kid.root.scale.setScalar(0.11); placeChar(CH.kid, [MS - 2.45, 3.45 - 0.11 * 0.0, -3.75], 0.3, addPose(POSES.sit(), { neckX: 0.25 }), "sad", 0); CH.kid.root.position.y = 3.45 + 0.11 * 0.0; setCast(CH.kid, false);
    const k = ss(ramp(f, 0, 14)), u = f;
    S.cam = { pos: [MS + 8.6 - u * 0.02 - 1.5 * (1 - k), 5.6, -1.4], look: [MS - 3.6, 4.1, -3.2], fov: 54 }; S.dof = [0.9, 10];
    S.ov.push(() => { paintHook(); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); overlay(UI.hook, 0, 0.82, 0.12 * p); });
    return S;
  }
  // ================= 2 (67-132): "Most people sell one. A breakup. A dumb fall." Sam sells one jar (from behind the counter)
  if (f < 133) {
    shop();
    placeChar(CH.sam, [MS - 3.2, 0, -1.3], Math.PI, addPose(POSES.idle(f + 40), { shRX: -1.0, elR: -0.5, shRZ: -0.15 }), "grin", blink(30));
    placeChar(CH.boss, [MS + 0.6, 0, -6.4], -0.5, addPose(POSES.idle(f + 70), { shLX: -0.5, elL: -0.6 }), "smile", blink(50));
    SET.sj.position.set(MS - 3.0, 3.4, -3.7); SET.sj.visible = true;
    const u = f - 67; S.cam = { pos: [MS - 4.6 + u * 0.01, 5.6, -10.0 + u * 0.01], look: [MS - 3.2, 4.4, -1.3], fov: 50 }; S.dof = [0.9, 9];
    return S;
  }
  // ================= 3 (133-179): "My grandpa sold three hundred." The wall of GRANDPA jars, push along the shelves
  if (f < 180) {
    shop();
    const u = f - 133, k = ss(ramp(u, 0, 46));
    S.cam = { pos: [MS + 9 - 3 * k, 6.2, -4.5 - 1.5 * k], look: [MS - 4, 6.0, -11.4], fov: 50 }; S.dof = [0.6, 9];
    return S;
  }

  // ================= bench at the fountain plaza (measured, see STAGING.md)
  const BR = -3 * Math.PI / 4, BC = Math.cos(BR), BS = Math.sin(BR), B = [X - 55 + 6.7175, 0.3, -108 + 6.7175];
  const bw = (lx, y, lz) => [B[0] + lx * BC + lz * BS, y, B[2] - lx * BS + lz * BC];
  const sitY = B[1] + 1.665 - 2.0, PS = [-5.0, 1.2], PRY = BR + 0.75;
  const benchCam = (lx, y, lz, tlx, ty, tlz, fov) => ({ pos: bw(lx, y, lz), look: bw(tlx, ty, tlz), fov });
  const bench = (look, patchOn, gFace, pFace, pPose, gPose, pry = PRY, gMouth = null, pMouth = null) => {
    S.look = look; S.center = bw(-1.5, 0, 1); S.shadowR = 18;
    if (look === "night") { S.sunFrom = [8, 70, -34]; lamps(true, B, 170); } else { lamps(look === "sunset" || look === "dusk", B, 60); S.sunFrom = look === "sunset" || look === "dusk" ? [60, 28, 40] : [40, 60, 30]; }
    S.motion = look !== "night"; S.t = f / 30;
    placeChar(CH.grandpa, bw(0, sitY, 0.05), BR, gPose || addPose(POSES.sit(), { neckY: patchOn ? -0.35 : 0 }), gFace, blink(11), gMouth);
    if (patchOn) placeChar(CH.patch, bw(PS[0], B[1], PS[1]), pry, pPose || addPose(POSES.idle(f), { neckY: -0.25 }), pFace, blink(3), pMouth);
  };
  // ================= 4 (180-255): "Now he calls me kiddo... because he doesn't know my name." Polite stranger smile.
  if (f < 256) {
    bench("day", true, "smile", "sad", addPose(POSES.idle(f), { neckY: -0.3, neckX: 0.12 }), addPose(POSES.sit(), { neckY: -0.4 }), PRY, f < 215 ? ["A", "E", "O", "M"][Math.floor(f / 4) % 4] : null);
    const u = f - 180; S.cam = benchCam(7.0 - u * 0.012, 6.0, 9.0 - u * 0.012, -2.2, 4.3, 0.5, 54); S.dof = [0.9, 10];
    return S;
  }
  // ================= 5 (256-337): "But every night he hums this one song." PLANT: Grandpa alone at dusk, humming (notes)
  if (f < 338) {
    bench("dusk", false, "smile", null, null, addPose(POSES.sit(), { neckX: -0.12, neckY: 0.1 * Math.sin(f * 0.08) }), PRY, "M");
    const u = f - 256; S.cam = benchCam(6.0 - u * 0.02, 5.0, 7.5 - u * 0.02, 0, 3.6, 0, 46); S.dof = [1.0, 9.5];
    hum(CH.grandpa, 6.6, 0.2);
    return S;
  }
  // ================= 6 (338-395): "So I went to the shop to find out what he sold." Patch walks down Main St at dusk
  if (f < 396) {
    lamps(true, [X - 12, 0, 8], 60); S.look = "dusk"; S.motion = true; S.t = f / 30; S.sunFrom = [60, 28, 40];
    const u = f - 338, z = 13.5 - u * 0.1;
    placeChar(CH.patch, [X - 12.4, 0.5, z], Math.PI, addPose(POSES.walk(u * 0.32), { neckX: 0.05 }), "worried", blink(3));
    S.cam = { pos: [X - 10.6, 5.2, z - 8.5], look: [X - 12.4, 4.0, z + 1], fov: 50 }; S.dof = [0.9, 9]; S.center = [X - 12, 0, z]; S.shadowR = 16;
    return S;
  }
  // shop, Patch by the shelves (back to the GRANDPA wall)
  const PP = [MS + 5.5, 0, -8.4];
  const holding = addPose(POSES.idle(f), { shLX: -0.7, shRX: -0.7, elL: -0.8, elR: -0.8, shLZ: 0.32, shRZ: -0.32, neckX: 0.22 });
  // ================= 7 (396-424): "I opened one." Jar glow on his face
  if (f < 425) {
    shop(); S.center = [PP[0], 0, PP[2]];
    placeChar(CH.patch, PP, 0, holding, "worried", blink(3)); holdJar(CH.patch, 1.3);
    const open = ss(ramp(f, 400, 414)); SET.hl.position.y = 1.42 + 0.45 * open; SET.hl.rotation.z = 0.6 * open; SET.hlight.intensity = 14 + 20 * open;
    const u = f - 396; S.cam = { pos: [PP[0] + 1.2, 5.0, PP[2] + 7.4 - u * 0.03], look: [PP[0], 4.2, PP[2]], fov: 46 }; S.dof = [1.0, 8];
    return S;
  }
  // ================= 8 (425-448): "It was me." INSIDE THE JAR: hospital room, little Patch in bed, Grandpa holding his hand
  if (f < 449) {
    inside("hosp"); S.center = [HO, 0, -4]; S.shadowR = 14;
    CH.kid.root.scale.setScalar(0.72);
    placeChar(CH.kid, [HO - 0.2, 2.6 - 1.19, -5.6], 0.25, addPose(A.bedSit, { shRZ: 0.9, shRX: -0.6, elR: -0.3, neckY: 0.5, waistX: -0.15 }), "sad", blink(7));
    placeChar(CH.grandpa, [HO + 5.0, 1.95 - 2.0, -4.5], -Math.PI / 2 - 0.25, addPose(POSES.sit(), { shLX: -1.25, elL: -0.2, shLZ: 0.05, neckY: -0.1 }), "smile", blink(11), "M");
    const u = f - 425; S.cam = { pos: [HO - 5.0 + u * 0.03, 6.4, 7.0 - u * 0.03], look: [HO + 2.2, 3.4, -5.0], fov: 52 }; S.dof = [0.9, 9];
    hum(CH.grandpa, 6.4, 0.15);
    S.ov.push(() => { paintVig(); overlay(UI.vig, 0, 0, 1); });
    return S;
  }
  // ================= 9 (449-489): "The next one was me. And the next." Two quick jar memories with kid Patch + Grandpa
  if (f < 490) {
    if (f < 469) { // lake dock, sunset (measured sitters)
      S.look = "sunset"; S.sunFrom = [60, 28, 40]; lamps(false); S.motion = true; S.t = f / 30; S.center = [X - 100, 0, -150]; S.shadowR = 16;
      placeChar(CH.grandpa, [X - 101.55, 1.025 - 1.65, -147.6], Math.PI, addPose(A.bedSit, { neckY: -0.35 }), "laugh", blink(11));
      placeChar(CH.kid, [X - 98.6, 1.025 - 1.65 * 0.72, -145.8], Math.PI, addPose(A.bedSit, { neckY: 0.4 }), "laugh", blink(3));
      const u = f - 449; S.cam = { pos: [X - 97.0 - u * 0.02, 4.0, -157], look: [X - 100.2, 3.0, -146.8], fov: 50 }; S.dof = [0.9, 11];
    } else { // Main St outside TOYS, day: kid cheering, Grandpa laughing
      lamps(false); S.look = "day"; S.sunFrom = [40, 60, 30]; S.motion = true; S.t = f / 30; S.center = [X - 13, 0, 23]; S.shadowR = 14;
      placeChar(CH.grandpa, [X - 14.6, 0.5, 23], Math.PI / 2 - 0.4, addPose(POSES.idle(f), { neckY: -0.3, neckX: 0.15 }), "laugh", blink(11));
      placeChar(CH.kid, [X - 11.4, 0.5, 23.4], -Math.PI / 2 + 0.5, POSES.cheer(f), "grin", blink(3));
      const u = f - 469; S.cam = { pos: [X - 13.0, 5.4, 36 - u * 0.04], look: [X - 13.0, 3.8, 23], fov: 50 }; S.dof = [0.9, 11];
    }
    S.ov.push(() => { paintVig(); overlay(UI.vig, 0, 0, 1); });
    return S;
  }
  // ================= 10 (490-526): "They were all me." Patch in the shop, every jar glowing around him, camera pulls back
  if (f < 527) {
    shop(); S.center = [PP[0], 0, PP[2]];
    placeChar(CH.patch, PP, 0, addPose(POSES.shock(), { neckY: 0.15 * Math.sin(f * 0.1) }), "shock", blink(3));
    const u = f - 490, k = ss(ramp(u, 0, 36));
    S.cam = { pos: [PP[0] - 0.5 - 3 * k, 5.4 + 1.2 * k, PP[2] + 7.0 + 4 * k], look: [PP[0] - 1.5 * k, 4.6 + 0.6 * k, PP[2] - 1], fov: 50 }; S.dof = [0.8, 10];
    return S;
  }
  // ================= 11 (527-583): "Three hundred memories... thirty thousand dollars." Card counts up.
  if (f < 584) {
    shop(); S.center = [PP[0], 0, PP[2]];
    placeChar(CH.patch, PP, -0.35, addPose(POSES.idle(f), { neckY: 0.5, neckX: -0.2 }), "worried", blink(3));
    const u = f - 527; S.cam = { pos: [PP[0] + 2.8 - u * 0.015, 5.2, PP[2] + 8.6], look: [PP[0] - 0.6, 4.8, PP[2] - 1.5], fov: 50 }; S.dof = [0.9, 9];
    S.ov.push(() => { paintCard(ramp(f, 529, 570)); overlay(UI.card, 0, 0.66, 0.2 * (0.85 + 0.15 * ss(ramp(f, 529, 537)))); });
    return S;
  }
  // ================= 12 (584-630): "And I found the hospital bill." Paper in his hand, PAID IN FULL stamp
  if (f < 631) {
    shop(); S.center = [PP[0], 0, PP[2]];
    placeChar(CH.patch, PP, 0, addPose(POSES.idle(f), { shRX: -0.55, shRZ: -0.32, elR: -1.55, wrR: 0.15, neckX: 0.28 }), "shock", blink(3));
    const u = f - 584; S.cam = { pos: [PP[0] - 1.8, 5.4, PP[2] + 8.0 - u * 0.02], look: [PP[0] + 1.2, 4.3, PP[2]], fov: 50 }; S.dof = [0.9, 9];
    S.ov.push(() => { paintBill(ramp(f, 606, 614)); overlay(UI.bill, 0.36, -0.12 - 0.7 * (1 - ss(ramp(f, 584, 594))), 0.46); });
    return S;
  }
  // ================= 13 (631-708): "He didn't forget me. He sold me... so I'd get to grow up." Bench at night, Grandpa humming
  if (f < 709) {
    bench("night", true, "smile", "sad", addPose(POSES.idle(f), { neckY: -0.3 }), addPose(POSES.sit(), { neckX: -0.1 }), PRY, "M");
    const u = f - 631; S.cam = benchCam(5.0 - u * 0.012, 5.8, 10.5 - u * 0.012, -2.2, 4.2, 0.5, 56); S.dof = [0.9, 10];
    hum(CH.grandpa, 6.6, 0.18);
    return S;
  }
  // ================= 14 (709-839): "The shop never bought the song." Patch hums too; Grandpa turns and almost remembers. Freeze + end bubble.
  {
    const turn = ss(ramp(f, 722, 740)), fz = Math.min(f, 760);
    bench("night", true, turn > 0.5 ? "suspicious" : "smile", "sad", addPose(POSES.idle(fz), { neckY: -0.35, neckX: 0.1 }), addPose(POSES.sit(), { neckY: -0.55 * turn, neckX: -0.05 }), PRY, f < 760 ? "M" : null, f < 760 ? "M" : null);
    if (f < 760) hum(CH.patch, 6.6, -0.18);
    const u = Math.min(f, 790) - 709; S.cam = benchCam(4.0 - u * 0.01, 5.6, 10.5 - u * 0.01, -1.8, 4.6, 0.5, 50); S.dof = [0.9, 11];
    if (f >= 762) S.motion = false;
    if (f >= 768) S.ov.push(() => { paintEnd(ss(ramp(f, 768, 778))); overlay(UI.end, 0, 0.74, 0.2 * (0.85 + 0.15 * ss(ramp(f, 768, 778)))); });
    return S;
  }
}
