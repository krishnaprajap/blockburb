// Town detail pass (owner, 6 Dec 2026: "upgrade everything"). ADDITIVE ONLY: nothing of the locked town (showcase.js) moves or goes.
// Street life + signs: cafe sets, sandwich boards, a notice board with flyers, news boxes, parking meters, festoon lights between the
// shop-street lamps, manholes + drains, bins + flower beds + a gnome on the house street, pigeons, picnic tables, ducks, lily pads, reeds,
// roof units on the shops, a school sign. Zones on Main St (engine/STAGING.md): shop fronts x X-17..X-15.3 and the curb x X-10..X-8.4
// (mirrored east); the middle lane stays free for staging. After any change: overlapcheck + floatcheck must list nothing new.
import * as THREE from "./three.module.js";
import { plastic, roundedBoxGeo, ctex } from "./blocky.js";

const M = new Map();
const mat = (c, o = {}) => { if (typeof c !== "string") return c; const k = c + JSON.stringify(o); if (!M.has(k)) M.set(k, plastic({ color: c, ...o })); return M.get(k); };
const G = () => new THREE.Group();
function add(g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, mat(m)); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; g.add(o); return o;
}
const box = (g, w, h, d, m, x, y, z, rx, ry, rz) => add(g, new THREE.BoxGeometry(w, h, d), m, x, y, z, rx, ry, rz);
const rbox = (g, w, h, d, m, x, y, z, r = 0.08) => add(g, roundedBoxGeo(w, h, d, r), m, x, y, z);
const cyl = (g, r0, r1, h, m, x, y, z, seg = 16, rx, ry, rz) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), m, x, y, z, rx, ry, rz);
const sph = (g, r, m, x, y, z, sc = [1, 1, 1]) => { const o = add(g, new THREE.SphereGeometry(r, 16, 12), m, x, y, z); o.scale.set(...sc); return o; };
const card = (g, w, h, tex, x, y, z, ry = 0, rz = 0) => { const o = add(g, new THREE.PlaneGeometry(w, h), plastic({ map: tex, roughness: 0.85 }), x, y, z, 0, ry, rz); o.castShadow = false; return o; };
const put = (scene, g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; scene.add(g); return g; };
const txt = (c, s, x, y, px, col, fam = "Anton, sans-serif", wt = "") => { c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle";   // shrinks to fit the canvas
  const fit = c.canvas.width - 18; c.font = `${wt} ${px}px ${fam}`; const m = c.measureText(s).width; if (m > fit) c.font = `${wt} ${Math.floor((px * fit) / m)}px ${fam}`; c.fillText(s, x, y); };
const hand = "bold", sans = "Arial, sans-serif";

// ---------------- props (our own designs; real scale 1 m = 3.1 units)
/** A-frame sandwich board, 1 m tall: chalk lines [text, px, colour] on each face (front faces +z). */
export function aBoard(front, back = front, frame = "#7b4a2e") {
  const g = G(), sp = 0.5, t = Math.atan2(sp, 3.0), L = Math.hypot(3.0, sp);
  for (const [s, lines] of [[1, front], [-1, back]]) {
    const p = G(); p.position.set(0, 1.5, (s * sp) / 2); p.rotation.x = -s * t; g.add(p);
    box(p, 1.9, L, 0.1, frame, 0, 0, 0);
    const tex = ctex(256, 384, (c, w, h) => { c.fillStyle = "#26302b"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,0.1)"; c.lineWidth = 3;
      for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(20 + i * 25, 30 + (i % 3) * 90); c.lineTo(60 + i * 22, 50 + (i % 3) * 90); c.stroke(); }
      let y = 70; for (const [s2, px, col] of lines) { txt(c, s2, w / 2, y, px, col); y += px * 1.25; } });
    card(p, 1.6, 2.55, tex, 0, 0.04, s * 0.056, s > 0 ? 0 : Math.PI);
  }
  cyl(g, 0.06, 0.06, 1.95, "#2b2d33", 0, 2.98, 0, 8, 0, 0, Math.PI / 2);
  return g;
}
/** two bistro chairs facing a round table (along z); a cup on the table */
export function cafeSet(col = "#3f8f5a") {
  const g = G(), iron = "#2b2d33";
  cyl(g, 1.05, 1.05, 0.12, "#f4f1ea", 0, 2.3, 0, 28); cyl(g, 0.09, 0.09, 2.2, iron, 0, 1.15, 0, 10); cyl(g, 0.6, 0.66, 0.1, iron, 0, 0.05, 0, 18);
  cyl(g, 0.26, 0.22, 0.04, "#ffffff", 0.32, 2.38, 0.18, 16); cyl(g, 0.15, 0.12, 0.3, "#ffffff", 0.32, 2.55, 0.18, 16); cyl(g, 0.12, 0.12, 0.02, "#6b3f22", 0.32, 2.7, 0.18, 14);
  for (const s of [-1, 1]) { const z = s * 1.75;
    box(g, 1.25, 0.12, 1.25, col, 0, 1.45, z);
    for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) cyl(g, 0.05, 0.05, 1.4, iron, dx, 0.7, z + dz, 6);
    for (const dx of [-0.52, 0.52]) cyl(g, 0.05, 0.05, 1.5, iron, dx, 2.15, z + s * 0.58, 6);
    box(g, 1.25, 0.55, 0.1, col, 0, 2.6, z + s * 0.6); }
  return g;
}
const FLY = [   // our own flyers: [paper, title, title colour, lines, doodle]
  ["#ffffff", "LOST CAT", "#d62f35", ["answers to", "\"SIR\""], "cat"],
  ["#ffe27a", "BAND NIGHT", "#2c3550", ["FRI 8PM", "THE SOGGY TOASTS"], null],
  ["#ffffff", "SEEN THIS", "#2c3550", ["GNOME?", "REWARD"], "gnome"],
  ["#bfe3ff", "YARD SALE", "#2c3550", ["SAT 9AM", "everything goes"], null],
  ["#ffc9d6", "FREE PIANO", "#7b2a45", ["(you carry it)"], null],
];
function flyerTex([paper, title, tc, lines, doodle]) {
  return ctex(200, 260, (c, w, h) => { c.fillStyle = paper; c.fillRect(0, 0, w, h); txt(c, title, w / 2, 34, 38, tc);
    if (doodle === "cat") { c.fillStyle = "#3a3a42"; c.beginPath(); c.arc(w / 2, 108, 34, 0, 7); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2 + s * 30, 92); c.lineTo(w / 2 + s * 30, 58); c.lineTo(w / 2 + s * 8, 78); c.fill(); }
      c.fillStyle = "#ffd84a"; for (const s of [-1, 1]) { c.beginPath(); c.arc(w / 2 + s * 13, 104, 6, 0, 7); c.fill(); } }
    if (doodle === "gnome") { c.fillStyle = "#e2453c"; c.beginPath(); c.moveTo(w / 2, 58); c.lineTo(w / 2 + 26, 100); c.lineTo(w / 2 - 26, 100); c.fill(); c.fillStyle = "#f0c8a0"; c.beginPath(); c.arc(w / 2, 108, 14, 0, 7); c.fill();
      c.fillStyle = "#f4f1ea"; c.beginPath(); c.moveTo(w / 2 - 20, 112); c.lineTo(w / 2 + 20, 112); c.lineTo(w / 2, 150); c.fill(); c.strokeStyle = "#2c3550"; c.lineWidth = 3; c.strokeRect(w / 2 - 44, 52, 88, 104); }
    let y = doodle ? 178 : 100; for (const s of lines) { txt(c, s, w / 2, y, doodle ? 26 : 30, "#2a2a30", sans, hand); y += doodle ? 30 : 40; }
    c.strokeStyle = "#9a9aa2"; c.lineWidth = 2; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo((i * w) / 7, h - 34); c.lineTo((i * w) / 7, h); c.stroke(); } });
}
/** a wooden notice board with flyers pinned on cork, a little roof (faces +z) */
export function noticeBoard() {
  const g = G(), wood = "#8a5a36", dark = "#6e4a2e";
  for (const x of [-1.75, 1.75]) rbox(g, 0.28, 6.5, 0.28, dark, x, 3.25, 0, 0.05);
  rbox(g, 3.7, 2.8, 0.2, wood, 0, 3.8, 0, 0.06);
  const cork = ctex(256, 192, (c, w, h) => { c.fillStyle = "#c99a62"; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = i % 2 ? "#b88a52" : "#d8b27a"; c.fillRect((i * 53) % w, (i * 31) % h, 3, 3); } });
  card(g, 3.3, 2.4, cork, 0, 3.8, 0.105);
  for (const s of [-1, 1]) box(g, 2.2, 0.14, 1.0, "#2f6fd6", s * 1.0, 6.7, 0.08, 0, 0, -s * 0.32);
  [[-1.15, 4.35, 0.06], [0.0, 4.4, -0.05], [1.15, 4.3, 0.04], [-0.6, 3.05, -0.04], [0.65, 3.0, 0.07]].forEach(([x, y, r], i) => {
    card(g, 0.95, 1.24, flyerTex(FLY[i]), x, y, 0.115 + i * 0.003, 0, r); sph(g, 0.06, ["#e2453c", "#2f6fd6", "#3fbf5f", "#f0b429", "#e2453c"][i], x, y + 0.6, 0.13 + i * 0.003); });   // pins on the top edge, clear of the titles
  return g;
}
/** a newspaper box (front faces +z): today's front page in the window */
export function newsBox(col = "#2f6fd6", name = "BURB DAILY", head = ["CAT RUNS", "FOR MAYOR"]) {
  const g = G();
  rbox(g, 1.0, 0.7, 0.9, "#55585f", 0, 0.35, 0, 0.05); rbox(g, 1.4, 2.1, 1.2, col, 0, 1.75, 0, 0.1); rbox(g, 1.5, 0.14, 1.3, "#2b2d33", 0, 2.87, 0, 0.04);
  card(g, 1.05, 0.86, ctex(200, 164, (c, w, h) => { c.fillStyle = "#f2efe6"; c.fillRect(0, 0, w, h); txt(c, name, w / 2, 20, 24, "#1d1e24");
    c.fillStyle = "#1d1e24"; c.fillRect(10, 36, w - 20, 3); txt(c, head[0], w / 2, 62, 30, "#1d1e24"); txt(c, head[1], w / 2, 94, 30, "#1d1e24");
    c.fillStyle = "#9aa3ae"; c.fillRect(14, 116, 70, 40); c.fillStyle = "#b9b9b9"; for (let i = 0; i < 4; i++) c.fillRect(94, 118 + i * 10, 92, 4); }), 0, 2.15, 0.605);
  card(g, 1.2, 0.3, ctex(200, 50, (c, w, h) => { c.fillStyle = "#f4f1e4"; c.fillRect(0, 0, w, h); txt(c, name, w / 2, h / 2 + 1, 30, col); }), 0, 1.22, 0.605);
  return g;
}
/** parking meters along local x (faces +z) */
function meters(xs) {
  const g = G(), dial = ctex(64, 48, (c, w, h) => { c.fillStyle = "#1d2a33"; c.fillRect(0, 0, w, h); c.fillStyle = "#e2453c"; c.fillRect(6, 26, 30, 10); c.fillStyle = "#cfe9f5"; c.fillRect(40, 8, 18, 30); });
  for (const x of xs) { cyl(g, 0.2, 0.24, 0.12, "#55585f", x, 0.06, 0, 12); cyl(g, 0.09, 0.1, 3.2, "#6b6f78", x, 1.7, 0, 10);
    rbox(g, 0.62, 0.95, 0.5, "#c9ccd2", x, 3.75, 0, 0.12); sph(g, 0.31, "#c9ccd2", x, 4.2, 0, [1, 0.5, 0.8]); card(g, 0.38, 0.29, dial, x, 3.85, 0.255); }
  return g;
}
/** festoon lights from this lamp to the next one len along +z (a child of the lamp, so it moves with it) */
function festoon(lamp, len, sag = 1.3) {
  const g = G(), N = Math.round(len / 1.5), yAt = (u) => 9.9 - sag * 4 * u * (1 - u), pts = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3(0, yAt(u), 0.2 + (len - 0.4) * u)); }
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.03, 5, false), "#2b2d33").castShadow = false;
  const bulb = plastic({ color: "#fff1c9", emissive: "#ffc46b", emissiveIntensity: 1.3, roughness: 0.3 });
  for (let i = 1; i < N; i++) { const u = i / N, y = yAt(u), z = 0.2 + (len - 0.4) * u;
    cyl(g, 0.07, 0.07, 0.16, "#2b2d33", 0, y - 0.1, z, 8); sph(g, 0.15, bulb, 0, y - 0.3, z, [1, 1.25, 1]).castShadow = false; }
  lamp.add(g); return g;
}
const MH = () => ctex(128, 128, (c, w) => { c.fillStyle = "#3a3c42"; c.fillRect(0, 0, w, w); c.strokeStyle = "#26282d"; c.lineWidth = 5;
  for (const r of [58, 42, 26]) { c.beginPath(); c.arc(64, 64, r, 0, 7); c.stroke(); } c.lineWidth = 4; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(64 + i * 12, 22); c.lineTo(64 + i * 12, 106); c.stroke(); } });
let mhTex = null;
/** a manhole cover on the road (y 0.012 sits on the asphalt) */
export function manhole() { const g = G(); mhTex = mhTex || MH(); cyl(g, 0.95, 0.95, 0.03, plastic({ map: mhTex, roughness: 0.6, metalness: 0.3 }), 0, 0.015, 0, 28); return g; }
/** a storm drain grate against the curb (long side along z) */
export function drain() { const g = G(); box(g, 0.7, 0.03, 1.6, "#2b2d33", 0, 0.015, 0); for (let i = 0; i < 6; i++) box(g, 0.5, 0.012, 0.08, "#121317", 0, 0.033, -0.6 + i * 0.24); return g; }
/** two wheelie bins side by side (fronts face +z, wheels at the back) */
export function wheelieBins(cols = ["#3f8f5a", "#2f6fd6"]) {
  const g = G();
  cols.forEach((col, i) => { const x = (i - (cols.length - 1) / 2) * 2.1;
    rbox(g, 1.8, 2.9, 2.0, col, x, 1.55, 0, 0.12); rbox(g, 1.95, 0.18, 2.2, col, x, 3.06, 0.05, 0.06); box(g, 1.5, 0.12, 0.3, col, x, 0.06, 0.8);
    for (const s of [-1, 1]) cyl(g, 0.32, 0.32, 0.25, "#1d1e24", x + s * 0.8, 0.32, -0.85, 14, 0, 0, Math.PI / 2);
    box(g, 1.4, 0.12, 0.12, "#2b2d33", x, 2.95, -1.1); });
  return g;
}
/** a garden bed: soil, an edging, flowers growing out of the soil (long side along z) */
export function flowerBed(n = 10, seed = 0) {
  const g = G(), cols = ["#ff6b8a", "#ffd84a", "#ffffff", "#9b7bff", "#ff8a3d"];
  box(g, 1.5, 0.16, 2.8, "#5a3f2a", 0, 0.08, 0); for (const s of [-1, 1]) { box(g, 0.14, 0.24, 3.0, "#c9ccd2", s * 0.82, 0.12, 0); box(g, 1.78, 0.24, 0.14, "#c9ccd2", 0, 0.12, s * 1.47); }
  for (let i = 0; i < n; i++) { const x = (((i * 37 + seed * 11) % 10) / 10 - 0.45) * 1.1, z = (i / (n - 1) - 0.5) * 2.4, h = 0.7 + ((i + seed) % 3) * 0.25;
    cyl(g, 0.04, 0.05, h, "#3e9a4a", x, 0.16 + h / 2, z, 6); sph(g, 0.22, "#4caf50", x, 0.3, z, [1.2, 0.6, 1.2]);
    for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; sph(g, 0.15, cols[(i + seed) % 5], x + Math.cos(a) * 0.16, 0.18 + h, z + Math.sin(a) * 0.16, [1, 0.5, 1]); }
    sph(g, 0.08, "#f0c23a", x, 0.2 + h, z); }
  return g;
}
/** a garden gnome, 0.6 m */
export function gnome() {
  const g = G();
  for (const s of [-1, 1]) sph(g, 0.16, "#3a2a20", s * 0.14, 0.1, 0.06, [1, 0.6, 1.4]);
  cyl(g, 0.3, 0.4, 0.7, "#2f6fd6", 0, 0.5, 0, 16); cyl(g, 0.31, 0.31, 0.08, "#3a2a20", 0, 0.62, 0, 16);
  sph(g, 0.22, "#f0c8a0", 0, 1.05, 0.02); sph(g, 0.07, "#e89a8a", 0, 1.03, 0.23);
  cyl(g, 0.24, 0.02, 0.5, "#f4f1ea", 0, 0.82, 0.14, 12); cyl(g, 0.02, 0.27, 0.75, "#e2453c", 0, 1.5, -0.02, 16);
  return g;
}
/** pigeons on paving: [x, z, heading, pecking] */
export function pigeons(list) {
  const g = G();
  for (const [x, z, h, peck] of list) { const p = G(); p.position.set(x, 0, z); p.rotation.y = h; g.add(p);
    sph(p, 0.3, "#8c929c", 0, 0.42, 0, [0.75, 0.7, 1.25]); sph(p, 0.17, "#6b7280", 0, peck ? 0.28 : 0.72, peck ? 0.42 : 0.3); sph(p, 0.12, "#5aa08a", 0, peck ? 0.38 : 0.6, peck ? 0.3 : 0.22, [1, 0.8, 1]);
    cyl(p, 0.03, 0.06, 0.12, "#e8b080", 0, peck ? 0.22 : 0.7, peck ? 0.58 : 0.47, 6, Math.PI / 2); box(p, 0.3, 0.06, 0.4, "#6b7280", 0, 0.42, -0.42, 0.3);
    for (const s of [-1, 1]) cyl(p, 0.025, 0.025, 0.22, "#e88a7a", s * 0.09, 0.11, 0.02, 5); }
  return g;
}
/** a picnic table with its two benches (long side along x) */
export function picnicTable(col = "#a8744a") {
  const g = G(), dk = "#8a5a36";
  for (let i = 0; i < 4; i++) box(g, 5.6, 0.16, 0.56, col, 0, 2.35, -0.87 + i * 0.58);
  for (const s of [-1, 1]) { box(g, 5.6, 0.16, 0.85, col, 0, 1.42, s * 2.05); for (const x of [-2.1, 2.1]) { box(g, 0.2, 2.55, 0.22, dk, x, 1.2, s * 1.25, s * 0.5); box(g, 0.2, 0.16, 5.0, dk, x, 1.28, 0); } }
  return g;
}
/** a mallard + ducklings in a line (on the water: bodies sit just above y 0) */
export function ducks(n = 3) {
  const g = G(), one = (z, x, s, body, head) => { const d = G(); d.position.set(x, 0, z); d.scale.setScalar(s); g.add(d);
    sph(d, 0.5, body, 0, 0.3, 0, [0.85, 0.6, 1.3]); sph(d, 0.27, head, 0, 0.78, 0.45); box(d, 0.2, 0.08, 0.3, "#f0a02a", 0, 0.74, 0.78); cyl(d, 0.18, 0.02, 0.4, body, 0, 0.42, -0.7, 8, -1.2); };
  one(0, 0, 1, "#8a6a4a", "#2f7d4a");
  for (let i = 0; i < n; i++) one(-1.5 - i * 1.0, (i % 2 ? 0.3 : -0.3), 0.5, "#f0d24a", "#f0d24a");
  return g;
}
/** lily pads (flat, on the water), one with a flower */
export function lilyPads(list) {
  const g = G();
  list.forEach(([x, z, r, a], i) => { const m = add(g, new THREE.CircleGeometry(r, 18, 0.4, Math.PI * 2 - 0.6), mat("#3e9a4a", { side: THREE.DoubleSide }), x, 0.012, z, -Math.PI / 2, 0, a); m.castShadow = false;
    if (i === 1) for (let p = 0; p < 6; p++) { const b = (p / 6) * Math.PI * 2; sph(g, 0.14, "#ff9ab8", x + Math.cos(b) * 0.14, 0.12, z + Math.sin(b) * 0.14, [1, 0.6, 0.6]); } });
  return g;
}
/** cattails at the shore */
export function reeds(n = 11) {
  const g = G();
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.25 + (i % 4) * 0.28, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 2.2 + (i % 3) * 0.5;
    cyl(g, 0.035, 0.045, h, "#5c8f3a", x, h / 2, z, 6, (i % 2 ? 0.08 : -0.06), 0, (i % 3 - 1) * 0.08);
    if (i % 2 === 0) cyl(g, 0.1, 0.1, 0.5, "#7a4a2a", x + (i % 3 - 1) * 0.05, h - 0.35, z, 8);
    else box(g, 0.12, h * 0.8, 0.02, "#6aa04a", x + 0.1, h * 0.4, z, 0, a, 0.12); }
  return g;
}
/** roof clutter for a flat shop roof: an AC unit with a fan, a vent pipe, an aerial */
export function roofUnits(aerial = false) {
  const g = G();
  rbox(g, 2.6, 1.5, 2.0, "#c9ccd2", 0, 0.75, 0, 0.1); cyl(g, 0.7, 0.7, 0.06, "#55585f", 0, 1.52, 0, 20); box(g, 1.3, 0.04, 0.1, "#2b2d33", 0, 1.56, 0, 0, 0.6);
  cyl(g, 0.25, 0.25, 1.1, "#a9adb5", 2.6, 0.55, 3.0, 12); cyl(g, 0.42, 0.42, 0.14, "#8c929c", 2.6, 1.18, 3.0, 12);
  cyl(g, 0.1, 0.1, 0.6, "#a9adb5", 1.6, 0.3, 0.2, 8, 0, 0, Math.PI / 2);
  if (aerial) { cyl(g, 0.05, 0.05, 4.0, "#55585f", -2.4, 2.0, 2.6, 6); for (const [y, w] of [[3.2, 2.0], [3.6, 1.5], [3.95, 1.0]]) box(g, w, 0.05, 0.05, "#55585f", -2.4, y, 2.6); }
  return g;
}
/** a yellow school warning sign on a pole (faces +z; the back stays plain) */
export function schoolSign() {
  const g = G(); cyl(g, 0.08, 0.08, 7.0, "#8c929c", 0, 3.5, 0, 8);
  const d = ctex(160, 160, (c, w) => { c.fillStyle = "#f0c23a"; c.fillRect(0, 0, w, w); c.strokeStyle = "#1d1e24"; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, w - 20); c.fillStyle = "#1d1e24";
    for (const [x, s] of [[62, 1], [100, 0.85]]) { c.beginPath(); c.arc(x, 52 + (1 - s) * 30, 11 * s, 0, 7); c.fill(); c.fillRect(x - 9 * s, 66 + (1 - s) * 30, 18 * s, 34 * s); c.fillRect(x - 9 * s, 98 + (1 - s) * 22, 7 * s, 28 * s); c.fillRect(x + 2 * s, 98 + (1 - s) * 22, 7 * s, 28 * s); } });
  const back = mat("#a9adb5"), face = plastic({ map: d, roughness: 0.5 });
  add(g, new THREE.BoxGeometry(1.9, 1.9, 0.08), [back, back, back, back, face, back], 0, 6.3, 0.1, 0, 0, Math.PI / 4);
  const pl = ctex(200, 70, (c, w, h) => { c.fillStyle = "#f0c23a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#1d1e24"; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); txt(c, "SCHOOL", w / 2, h / 2 + 2, 46, "#1d1e24"); });
  add(g, new THREE.BoxGeometry(2.0, 0.7, 0.06), [back, back, back, back, plastic({ map: pl, roughness: 0.5 }), back], 0, 4.55, 0.1);
  return g;
}
/** a bargain book cart (long side along z, faces +x) */
export function bookCart() {
  const g = G(), wood = "#8a5a36", cols = ["#e2453c", "#2f6fd6", "#3fbf5f", "#f0b429", "#7b5ac9", "#f4f1ea"];
  for (const z of [-1.0, 1.0]) for (const x of [-0.4, 0.4]) cyl(g, 0.06, 0.06, 1.2, "#2b2d33", x, 0.6, z, 6);
  rbox(g, 1.1, 0.8, 2.5, wood, 0, 1.55, 0, 0.05); box(g, 0.95, 0.06, 2.3, "#5a3f2a", 0, 1.96, 0);
  for (let i = 0; i < 14; i++) box(g, 0.62, 0.48 + (i % 3) * 0.08, 0.13, cols[i % 6], 0.05, 2.2 + (i % 3) * 0.04, -1.0 + i * 0.155, 0, 0, (i % 4 === 3) * 0.15);
  const sg = ctex(160, 60, (c, w, h) => { c.fillStyle = "#f4f1e4"; c.fillRect(0, 0, w, h); txt(c, "ANY BOOK $1", w / 2, h / 2 + 2, 30, "#2c3550"); });
  card(g, 1.2, 0.45, sg, 0.56, 1.55, 0, Math.PI / 2);
  return g;
}
/** a two-step flower stand with buckets (long side along z, faces +x) */
export function flowerStand() {
  const g = G(), cols = ["#ff6b8a", "#ffd84a", "#ffffff", "#9b7bff", "#ff8a3d", "#ff6b8a"];
  rbox(g, 1.2, 1.0, 2.4, "#8a5a36", -0.15, 0.5, 0, 0.05); rbox(g, 0.6, 1.8, 2.4, "#8a5a36", -0.45, 0.9, 0, 0.05);
  for (let i = 0; i < 6; i++) { const hi = i >= 3, x = hi ? -0.45 : 0.15, y = hi ? 1.8 : 1.0, z = -0.75 + (i % 3) * 0.75;
    cyl(g, 0.3, 0.24, 0.5, "#a9adb5", x, y + 0.25, z, 14); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; sph(g, 0.15, cols[(i + k) % 6], x + Math.cos(a) * 0.17, y + 0.72 + (k % 2) * 0.1, z + Math.sin(a) * 0.17); }
    sph(g, 0.2, "#4caf50", x, y + 0.56, z, [1, 0.6, 1]); }
  return g;
}
/** a fruit stand: a low table with three crates (long side along z, faces +x) */
export function produceStand() {
  const g = G(), fr = [["#e2453c", "#c0392b"], ["#f0b429", "#e8a020"], ["#7cc24a", "#5aa03a"]];
  rbox(g, 1.5, 1.4, 4.2, "#6e4a2e", 0, 0.7, 0, 0.05);
  fr.forEach(([a, b], i) => { const z = -1.4 + i * 1.4; rbox(g, 1.3, 0.55, 1.25, "#c99a62", 0, 1.68, z, 0.04);
    for (let k = 0; k < 9; k++) sph(g, 0.2, k % 2 ? a : b, -0.38 + (k % 3) * 0.38, 2.02 + ((k * 7) % 3) * 0.03, z - 0.38 + Math.floor(k / 3) * 0.38); });
  const sg = ctex(160, 60, (c, w, h) => { c.fillStyle = "#f4f1e4"; c.fillRect(0, 0, w, h); txt(c, "FRESH FRUIT", w / 2, h / 2 + 2, 30, "#3f8f5a"); });
  card(g, 1.4, 0.5, sg, 0.76, 0.9, 0, Math.PI / 2);
  return g;
}

// ---------------- placement (all positions measured against showcase.js + STAGING.md)
export function buildDetail(scene, lamps, X, CZ) {
  const y = 0.5, E = Math.PI / 2;   // sidewalk top; ry E = faces +x, -E = faces -x
  // shop street, west fronts (x X-16): cafe sets, sandwich boards, the notice board, the book cart
  put(scene, cafeSet("#3f8f5a"), X - 16.0, y, -31.4); put(scene, cafeSet("#3f8f5a"), X - 16.0, y, -42.2);
  put(scene, aBoard([["COFFEE", 64, "#f4f1e4"], ["+ CAKE", 52, "#ffd84a"], ["$3", 72, "#ff8aa8"]], [["OPEN", 70, "#f4f1e4"], ["7AM-6PM", 40, "#bfe3ff"]]), X - 15.9, y, -38.4);
  put(scene, aBoard([["SLICE", 64, "#f4f1e4"], ["$2", 90, "#ffd84a"], ["HOT NOW", 40, "#ff8a6a"]]), X - 16.0, y, -24.9);
  put(scene, aBoard([["FRESH", 60, "#f4f1e4"], ["BREAD", 60, "#ffd84a"], ["DAILY", 44, "#f4f1e4"]]), X - 16.0, y, -5.3);
  put(scene, noticeBoard(), X - 16.4, y, 2.6, E);
  put(scene, bookCart(), X - 16.3, y, 9.6);
  // curb zone (x X-9.4 / X+9.4): news boxes + parking meters
  const pair = G(); for (const [dx, c, n, h] of [[-0.8, "#2f6fd6", "BURB DAILY", ["CAT RUNS", "FOR MAYOR"]], [0.8, "#e2453c", "THE WEEKLY", ["RAIN?", "MAYBE"]]]) { const b = newsBox(c, n, h); b.position.x = dx; pair.add(b); }
  put(scene, pair, X - 9.4, y, 30.0, -E);   // clear of the "street wide" cam at z 9
  put(scene, newsBox("#3fbf5f", "BURB DAILY", ["CAT RUNS", "FOR MAYOR"]), X + 9.4, y, 15.0, E);
  put(scene, meters([-44, -36, -14, -2, 13.5, 22.5, 40, 46]), X - 8.9, y, 0, -E);   // none at z -24..-16: keeps the STAGING cams at PIZZA/CAFE clear
  put(scene, meters([46, 32, 22, 16, -2, -18, -32, -40]), X + 8.9, y, 0, E);   // local x = -world z here
  // east fronts (x X+16.3): flowers + fruit
  put(scene, flowerStand(), X + 16.2, y, 15.6, Math.PI);
  put(scene, produceStand(), X + 16.2, y, -17.5, Math.PI);   // north of the MEGAMART carts (z -33..-29)
  // festoon lights between the shop-street lamps (children of the lamps: they rest on the lamp posts)
  const lampAt = (x, z) => lamps.find((l) => Math.abs(l.position.x - x) < 0.1 && Math.abs(l.position.z - z) < 0.1);
  for (const [x, z0, z1] of [[X - 9.5, -26, 4], [X - 9.5, 4, 34], [X + 9.5, -40, -10], [X + 9.5, -10, 26]]) { const l = lampAt(x, z0); if (l) festoon(l, z1 - z0); }
  // road: manholes in the lanes, drains at the curbs
  for (const [x, z] of [[4, -36], [-4, -22], [4, 12], [-4, 40], [-4, -100], [4, -130], [-4, -176], [40, CZ - 4], [-30, CZ + 4], [100, CZ + 4], [-90, CZ - 4]]) put(scene, manhole(), X + x, 0, z);
  for (const [x, z] of [[-7.35, -30], [7.35, -16], [-7.35, 14], [7.35, 36], [-7.35, -120], [7.35, -170]]) put(scene, drain(), X + x, 0, z);
  // house street: bins at the driveway ends, flower beds by the front paths, a gnome
  for (const z0 of [-88, -112, -136, -160, -184]) { put(scene, wheelieBins(), X - 18.4, 0, z0 - 11.9, E);
    if (z0 !== -136) put(scene, flowerBed(10, z0), X - 23.5, 0, z0 + 6.2); put(scene, flowerBed(10, z0 + 1), X - 23.5, 0, z0 - 0.2); }
  for (const z0 of [-112, -184]) put(scene, wheelieBins(["#a9adb5", "#3f8f5a"]), X + 18.4, 0, z0 + 11.9, -E);
  put(scene, gnome(), X - 22.0, 0, -130.4, E - 0.3);   // lot -136 has the gnome instead of its second bed (a grass tuft sits there)
  // park: pigeons on the plaza, picnic tables, ducks, lily pads, reeds
  const FX = X - 55, FZ = CZ - 48;
  put(scene, pigeons([[0, 0, 0.4, 0], [0.9, 1.1, 2.2, 1], [-0.6, 1.7, -1.0, 0], [1.4, -0.8, 1.2, 1], [-0.5, -1.3, 2.8, 0]]), FX + 7.2, 0.3, FZ + 0.6);
  put(scene, picnicTable(), X - 62, 0, -88, 0.3); put(scene, picnicTable(), X - 80, 0, -92, -0.2);
  put(scene, ducks(3), X - 92, 0.165, -157, 2.2); put(scene, ducks(0), X - 111, 0.165, -165, -0.8);
  put(scene, lilyPads([[0, 0, 0.75, 0.2], [1.4, 0.6, 0.6, 2.0], [0.5, 1.6, 0.7, 4.0], [-1.2, 1.0, 0.55, 1.1], [2.4, -0.4, 0.5, 5.0], [-0.6, -1.3, 0.65, 3.1]]), X - 122, 0.15, -160);
  put(scene, reeds(11), X - 84.8, 0.09, -145.9); put(scene, reeds(9), X - 128, 0.09, -151.1);
  // shop roofs (top y 20.8): AC units, vents, aerials
  [-32, -18, -4, 10, 24].forEach((z0, i) => put(scene, roofUnits(i % 2 === 0), X - 24.5, 20.8, z0 - 2.5, (i % 2) * Math.PI));
  [2, 16].forEach((z0, i) => put(scene, roofUnits(i === 0), X + 24.5, 20.8, z0 + 2.5, Math.PI));
  // the school zone sign on Park Ave (faces east, toward the shops)
  put(scene, schoolSign(), X - 40, y, CZ + 9.9, E);
}
