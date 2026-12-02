// Blockburb prop library: detailed, rounded "toy plastic" props. Every builder returns a THREE.Group with its origin on the ground.
// Units: studs (Patch is ~5.3 tall). Our own designs, inspired by (never copied from) hq/style-references.
import * as THREE from "./three.module.js";
import { plastic, roundedBoxGeo, ctex } from "./blocky.js";

const M = new Map();
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!M.has(k)) M.set(k, plastic({ color: c, ...o })); return M.get(k); };
const flat = (c) => mat(c, { flatShading: true, roughness: 0.75 });
const glow = (c, i = 1.2) => mat(c, { emissive: c, emissiveIntensity: i, roughness: 0.4 });
function add(g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; g.add(o); return o;
}
const rb = (g, w, h, d, c, x, y, z, r = 0.08, ry = 0) => add(g, roundedBoxGeo(w, h, d, r), typeof c === "string" ? mat(c) : c, x, y, z, 0, ry);
const cyl = (g, rt, rb_, h, c, x, y, z, seg = 20, rx = 0, rz = 0) => add(g, new THREE.CylinderGeometry(rt, rb_, h, seg), typeof c === "string" ? mat(c) : c, x, y, z, rx, 0, rz);
const sph = (g, r, c, x, y, z, s = [1, 1, 1]) => { const o = add(g, new THREE.SphereGeometry(r, 24, 16), typeof c === "string" ? mat(c) : c, x, y, z); o.scale.set(...s); return o; };
const blob = (g, r, c, x, y, z, s = [1, 1, 1], detail = 1) => { const o = add(g, new THREE.IcosahedronGeometry(r, detail), flat(c), x, y, z, x * 3.1, z * 1.7, y); o.scale.set(...s); return o; };
const G = () => new THREE.Group();
const iron = "#2e333d", wood = "#9a6a42", woodD = "#6e4a2e";

// ================================================================ STREET
export function lampPost() { // ornate lamp with a lantern head
  const g = G();
  cyl(g, 0.55, 0.7, 0.8, iron, 0, 0.4, 0, 16); cyl(g, 0.28, 0.36, 1.2, iron, 0, 1.3, 0, 16);
  cyl(g, 0.17, 0.2, 9, iron, 0, 6.3, 0, 12); for (const y of [2.1, 10.5]) cyl(g, 0.3, 0.3, 0.25, iron, 0, y, 0, 16);
  cyl(g, 0.5, 0.25, 0.4, iron, 0, 11, 0, 8); cyl(g, 0.62, 0.48, 1.6, glow("#ffd98a", 1.6), 0, 12, 0, 8);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; rb(g, 0.1, 1.7, 0.1, iron, Math.cos(a) * 0.62, 12, Math.sin(a) * 0.62, 0.03); }
  cyl(g, 0.05, 0.85, 0.7, iron, 0, 13.15, 0, 8); sph(g, 0.16, iron, 0, 13.6, 0);
  g.userData.light = [0, 12, 0]; return g;
}
export function bench() { // slatted wooden bench with cast iron sides
  const g = G();
  for (const x of [-2.4, 2.4]) { rb(g, 0.3, 1.9, 1.9, iron, x, 0.95, 0, 0.1); rb(g, 0.3, 2.0, 0.3, iron, x, 2.4, -0.85, 0.1); }
  for (let i = 0; i < 4; i++) rb(g, 5.6, 0.16, 0.42, i % 2 ? wood : "#a87548", 0, 1.95, -0.75 + i * 0.5, 0.06);
  for (let i = 0; i < 3; i++) rb(g, 5.6, 0.42, 0.14, i % 2 ? wood : "#a87548", 0, 2.55 + i * 0.55, -0.95, 0.06);
  return g;
}
export function car(body = "#e2453c") { // rounded city car: wheels with hubcaps, windows, lights, mirrors
  const g = G(), glass = mat("#9fd3f2", { roughness: 0.08, envMapIntensity: 1.4 });
  rb(g, 6, 2.0, 11.5, mat(body, { roughness: 0.25 }), 0, 1.9, 0, 0.6); rb(g, 5.2, 2.0, 6.2, mat(body, { roughness: 0.25 }), 0, 3.6, -0.6, 0.7);
  rb(g, 5.3, 1.4, 5.6, glass, 0, 3.75, -0.6, 0.55);
  rb(g, 6.15, 0.5, 11.7, "#2a2d36", 0, 1.1, 0, 0.25);
  for (const [x, z] of [[2.75, 3.6], [-2.75, 3.6], [2.75, -3.6], [-2.75, -3.6]]) {
    cyl(g, 1.25, 1.25, 0.9, "#1d1e24", x, 1.25, z, 24, 0, Math.PI / 2);
    cyl(g, 0.75, 0.75, 0.95, mat("#d9dde3", { metalness: 0.7, roughness: 0.25 }), x, 1.25, z, 16, 0, Math.PI / 2);
    cyl(g, 0.22, 0.22, 1.0, "#9aa1aa", x, 1.25, z, 10, 0, Math.PI / 2);
  }
  for (const x of [-1.9, 1.9]) { rb(g, 1.2, 0.55, 0.2, glow("#fff3c4", 0.8), x, 2.2, 5.8, 0.15); rb(g, 1.0, 0.45, 0.2, glow("#ff3b30", 0.6), x, 2.2, -5.8, 0.12); rb(g, 0.6, 0.35, 0.5, body, x * 1.62, 3.4, 1.9, 0.12); }
  rb(g, 2.6, 0.35, 0.15, "#c7ccd3", 0, 1.5, 5.85, 0.1); rb(g, 1.6, 0.5, 0.1, "#f4f4f2", 0, 1.5, -5.85, 0.05);
  g.userData.kind = "car"; return g;
}
export function trafficLight() {
  const g = G();
  cyl(g, 0.28, 0.35, 12, "#8c929c", 0, 6, 0, 12); rb(g, 4.5, 0.3, 0.3, "#8c929c", 2.2, 11.5, 0, 0.1);
  rb(g, 1.3, 3.6, 1.1, "#2a2d36", 4.2, 10.0, 0.1, 0.25);
  const lampM = []; g.userData.kind = "traffic"; g.userData.lamps = lampM;
  [["#ff3b30", 1.5], ["#ffcc00", 0.15], ["#2fd36b", 0.15]].forEach(([c, i], k) => { const lm = plastic({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4 }); lampM.push(lm); cyl(g, 0.42, 0.42, 0.2, lm, 4.2, 11.1 - k * 1.1, 0.7, 20, Math.PI / 2); rb(g, 1.1, 0.12, 0.5, "#2a2d36", 4.2, 11.6 - k * 1.1, 0.85, 0.04); });
  rb(g, 0.9, 1.6, 0.7, "#2a2d36", 0, 4.5, 0.45, 0.15); cyl(g, 0.25, 0.25, 0.1, glow("#ffffff", 0.9), 0, 4.9, 0.83, 16, Math.PI / 2);
  return g;
}
export function hydrant() {
  const g = G(), r = mat("#e2453c", { roughness: 0.3 });
  cyl(g, 0.75, 0.8, 0.3, r, 0, 0.15, 0); cyl(g, 0.55, 0.6, 2.0, r, 0, 1.3, 0); cyl(g, 0.7, 0.7, 0.25, r, 0, 2.3, 0); sph(g, 0.55, r, 0, 2.45, 0, [1, 0.8, 1]);
  cyl(g, 0.15, 0.2, 0.3, "#f0c23a", 0, 2.95, 0); for (const s of [-1, 1]) cyl(g, 0.25, 0.25, 0.5, "#f0c23a", s * 0.7, 1.6, 0, 12, 0, Math.PI / 2);
  cyl(g, 0.32, 0.32, 0.4, "#f0c23a", 0, 1.6, 0.65, 12, Math.PI / 2); return g;
}
export function trashBin() {
  const g = G();
  cyl(g, 0.95, 0.8, 2.6, "#3f8f5a", 0, 1.3, 0, 20); for (const y of [0.6, 2.0]) cyl(g, 0.98, 0.98, 0.18, "#2e6b43", 0, y, 0, 20);
  cyl(g, 1.05, 1.0, 0.35, "#2e6b43", 0, 2.75, 0, 20); rb(g, 0.9, 0.3, 0.3, "#2e6b43", 0, 3.05, 0, 0.1);
  rb(g, 0.7, 0.4, 0.05, "#f4f4f2", 0, 1.4, 0.88, 0.05); return g;
}
export function mailbox() {
  const g = G();
  cyl(g, 0.15, 0.15, 3, woodD, 0, 1.5, 0, 10); rb(g, 1.4, 1.2, 2.2, "#2f6fd6", 0, 3.4, 0, 0.5);
  rb(g, 0.12, 0.9, 0.12, "#e2453c", 0.76, 3.9, -0.6, 0.04); rb(g, 0.12, 0.25, 0.5, "#e2453c", 0.76, 4.3, -0.45, 0.04);
  rb(g, 1.2, 1.0, 0.06, "#2a56a8", 0, 3.4, 1.1, 0.1); return g;
}
export function busStop() {
  const g = G(), gl = mat("#cfe9f5", { roughness: 0.05, transparent: true, opacity: 0.35 });
  for (const x of [-3.8, 3.8]) cyl(g, 0.15, 0.15, 7, "#8c929c", x, 3.5, -1.2, 10);
  rb(g, 8.4, 0.3, 3.2, "#8c929c", 0, 7.1, -0.4, 0.1); rb(g, 7.6, 5.5, 0.1, gl, 0, 3.8, -1.3, 0.02);
  rb(g, 1.8, 3.0, 0.15, glow("#f4f1e4", 0.35), 2.6, 3.8, -1.2, 0.05);
  const sign = ctex(256, 256, (c, w) => { c.fillStyle = "#2f6fd6"; c.beginPath(); c.arc(w / 2, w / 2, 120, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = "bold 150px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", w / 2, w / 2 + 8); });
  add(g, new THREE.CircleGeometry(0.8, 24), plastic({ map: sign }), -3.8, 7.9, -1.05); cyl(g, 0.08, 0.08, 1.0, "#8c929c", -3.8, 7.6, -1.2, 8);
  const b = bench(); b.scale.setScalar(0.85); b.position.set(-0.5, 0, -0.4); g.add(b); return g;
}
export function vendingMachine() {
  const g = G();
  rb(g, 3.2, 6.2, 2.0, mat("#e2453c", { roughness: 0.35 }), 0, 3.1, 0, 0.2);
  rb(g, 2.2, 3.4, 0.1, glow("#eaf6ff", 0.5), -0.3, 4.1, 1.0, 0.05);
  const cans = ["#2f6fd6", "#f0c23a", "#3fbf5f", "#7b5ac9", "#ff8a3d", "#e2453c"];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) cyl(g, 0.12, 0.12, 0.5, cans[(i + r) % 6], -1.2 + i * 0.36, 5.1 - r * 1.05, 1.0, 10);
  rb(g, 0.6, 1.4, 0.15, "#2a2d36", 1.15, 4.0, 1.02, 0.08); for (let i = 0; i < 4; i++) rb(g, 0.15, 0.15, 0.1, glow("#ffcc00", 0.6), 1.15, 4.5 - i * 0.3, 1.1, 0.03);
  rb(g, 2.4, 0.8, 0.25, "#1d1e24", -0.2, 1.2, 1.0, 0.1); return g;
}
export function bike(col = "#3fbf9f") {
  const g = G(), tire = "#1d1e24";
  for (const z of [-1.7, 1.7]) { add(g, new THREE.TorusGeometry(1.05, 0.13, 10, 28), mat(tire), 0, 1.15, z, 0, Math.PI / 2); add(g, new THREE.TorusGeometry(0.5, 0.04, 6, 20), mat("#c7ccd3"), 0, 1.15, z, 0, Math.PI / 2); }
  const bar = (len, y, z, rx) => add(g, new THREE.CylinderGeometry(0.09, 0.09, len, 8), mat(col, { roughness: 0.3 }), 0, y, z, rx);
  bar(2.6, 1.9, -0.25, Math.PI / 2 - 0.15); bar(2.0, 1.55, 0.6, 0.55); bar(1.9, 1.55, -1.0, -0.65); bar(1.3, 2.2, 1.55, -0.2);
  rb(g, 0.45, 0.15, 1.0, "#2a2d36", 0, 2.65, -0.9, 0.06); rb(g, 1.5, 0.12, 0.12, "#2a2d36", 0, 2.85, 1.75, 0.05);
  rb(g, 1.0, 0.6, 0.9, "#c7ccd3", 0, 2.4, 2.3, 0.1); return g;
}
export function planter(flowers = ["#ff6b8a", "#ffd84a", "#ffffff"]) {
  const g = G();
  rb(g, 3.4, 1.4, 1.6, "#c98a5e", 0, 0.7, 0, 0.15); rb(g, 3.2, 0.2, 1.4, "#5a3f2a", 0, 1.38, 0, 0.05);
  for (let i = 0; i < 7; i++) { const x = -1.3 + i * 0.43; blob(g, 0.45, "#4caf50", x, 1.7 + (i % 2) * 0.15, (i % 2 ? 0.25 : -0.25), [1, 0.8, 1], 0);
    sph(g, 0.17, flowers[i % flowers.length], x + 0.1, 2.2 + (i % 3) * 0.1, (i % 2 ? 0.15 : -0.3)); }
  return g;
}
export function hedge(len = 6) { const g = G(); rb(g, len, 2.2, 1.6, flat("#3e9a4a"), 0, 1.1, 0, 0.35); for (let i = 0; i < len * 1.5; i++) blob(g, 0.5, i % 2 ? "#4caf50" : "#3e9a4a", -len / 2 + 0.4 + i * 0.65, 2.15, (i % 3 - 1) * 0.4, [1, 0.6, 1], 0); return g; }
export function fountain() { // stone basin, two tiers, smooth water arcs (no spikes), foam rings
  const g = G(), stone = "#c9ccd2", water = mat("#7fd0f2", { roughness: 0.03, emissive: "#3a9fd0", emissiveIntensity: 0.25, envMapIntensity: 1.6 });
  const stream = mat("#8fd4f5", { roughness: 0.02, emissive: "#4fb4e8", emissiveIntensity: 0.3, transparent: true, opacity: 0.62, envMapIntensity: 1.8 });
  const ring = (r0, r1, y0, y1) => new THREE.LatheGeometry([new THREE.Vector2(r0, y0), new THREE.Vector2(r1, y0), new THREE.Vector2(r1, y1), new THREE.Vector2(r0, y1), new THREE.Vector2(r0, y0)], 48);
  add(g, ring(5.5, 6.3, 0, 1.4), mat(stone)); cyl(g, 5.5, 5.5, 0.8, mat("#b9bcc2"), 0, 0.4, 0, 32); cyl(g, 5.5, 5.5, 0.1, water, 0, 0.95, 0, 32);
  cyl(g, 1.0, 1.2, 3.0, stone, 0, 2.5, 0, 16); cyl(g, 2.3, 1.8, 0.5, stone, 0, 3.95, 0, 24); add(g, ring(2.3, 2.6, 3.95, 4.5), mat(stone)); cyl(g, 2.3, 2.3, 0.1, water, 0, 4.25, 0, 24);
  cyl(g, 0.45, 0.55, 1.4, stone, 0, 5.1, 0, 12); cyl(g, 1.1, 0.7, 0.4, stone, 0, 5.9, 0, 16);
  add(g, new THREE.CylinderGeometry(0.12, 0.3, 1.6, 12), stream, 0, 6.9, 0); sph(g, 0.45, stream, 0, 7.75, 0, [1, 0.7, 1]);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const top = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 7.7, 0), d.clone().multiplyScalar(0.9).setY(8.0), d.clone().multiplyScalar(1.8).setY(6.6), d.clone().multiplyScalar(2.1).setY(4.45)]);
    add(g, new THREE.TubeGeometry(top, 24, 0.2, 10), stream);
    const low = new THREE.CatmullRomCurve3([d.clone().multiplyScalar(2.6).setY(4.45), d.clone().multiplyScalar(3.35).setY(3.6), d.clone().multiplyScalar(3.9).setY(1.0)]);
    add(g, new THREE.TubeGeometry(low, 20, 0.17, 10), stream); }
  const foam = []; for (const [r, yy] of [[2.0, 4.3], [3.9, 1.02]]) foam.push(add(g, new THREE.TorusGeometry(r, 0.1, 8, 48), mat("#ffffff", { roughness: 0.2, emissive: "#cfeeff", emissiveIntensity: 0.3 }), 0, yy, 0, Math.PI / 2));
  g.userData.kind = "fountain"; g.userData.stream = stream; g.userData.foam = foam; return g;
}
export function powerPole() {
  const g = G();
  cyl(g, 0.3, 0.42, 16, "#a39a8c", 0, 8, 0, 10); rb(g, 5, 0.3, 0.3, "#8c8478", 0, 14.6, 0, 0.05); rb(g, 3.6, 0.25, 0.25, "#8c8478", 0, 13.4, 0, 0.05);
  for (const x of [-2.2, -0.8, 0.8, 2.2]) cyl(g, 0.12, 0.12, 0.4, "#e8e8e8", x, 14.95, 0, 8);
  cyl(g, 0.6, 0.6, 1.4, "#8c929c", 0.9, 11.5, 0.3, 12); return g;
}

// ================================================================ NATURE
export function tree(s = 1, greens = ["#4caf50", "#3e9a4a", "#5cbf5c"]) { // low-poly faceted tree with a forked trunk
  const g = G(), bark = flat("#7a5234");
  add(g, new THREE.CylinderGeometry(0.55 * s, 0.85 * s, 6 * s, 7), bark, 0, 3 * s, 0);
  add(g, new THREE.CylinderGeometry(0.25 * s, 0.45 * s, 3 * s, 6), bark, 0.9 * s, 6.6 * s, 0, 0, 0, -0.5);
  add(g, new THREE.CylinderGeometry(0.25 * s, 0.45 * s, 3 * s, 6), bark, -0.8 * s, 6.5 * s, 0.3 * s, 0.2, 0, 0.55);
  [[0, 8.8, 0, 3.1], [2.2, 7.9, 0.6, 2.3], [-2.1, 7.8, 0.4, 2.2], [0.4, 10.6, -0.4, 2.0], [-0.6, 8.2, -1.8, 2.0], [1.2, 8.6, 1.9, 1.8]]
    .forEach(([x, y, z, r], i) => blob(g, r * s, greens[i % 3], x * s, y * s, z * s, [1, 0.85, 1]));
  g.userData.kind = "tree"; return g;
}
export function pine(s = 1, col = "#2f7d4a") { const g = G(); add(g, new THREE.CylinderGeometry(0.35 * s, 0.5 * s, 3 * s, 6), flat("#6e4a2e"), 0, 1.5 * s, 0);
  for (let i = 0; i < 4; i++) add(g, new THREE.ConeGeometry((3 - i * 0.6) * s, 3.2 * s, 7), flat(i % 2 ? col : "#38924f"), 0, (3.6 + i * 2.0) * s, 0, 0, i * 0.4); g.userData.kind = "tree"; return g; }
export function bush(s = 1) { const g = G(); [[0, 1, 0, 1.4], [1.2, 0.8, 0.3, 1.0], [-1.1, 0.85, -0.2, 1.1], [0.2, 1.7, -0.3, 0.9]].forEach(([x, y, z, r], i) => blob(g, r * s, i % 2 ? "#3e9a4a" : "#4caf50", x * s, y * s, z * s, [1, 0.85, 1])); return g; }
export function rock(s = 1) { const g = G(); blob(g, 1.4 * s, "#8a8f99", 0, 0.7 * s, 0, [1.3, 0.75, 1]); blob(g, 0.8 * s, "#9aa0aa", 1.3 * s, 0.4 * s, 0.5 * s, [1, 0.7, 1]); return g; }
export function flowers(n = 9) { const g = G(), cols = ["#ff6b8a", "#ffd84a", "#ffffff", "#9b7bff", "#ff8a3d"];
  for (let i = 0; i < n; i++) { const x = (i % 3 - 1) * 0.8 + Math.sin(i * 7) * 0.2, z = (Math.floor(i / 3) - 1) * 0.8; cyl(g, 0.05, 0.05, 1.0 + (i % 3) * 0.3, "#3e9a4a", x, 0.5, z, 6);
    for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; sph(g, 0.16, cols[i % 5], x + Math.cos(a) * 0.17, 1.05 + (i % 3) * 0.3, z + Math.sin(a) * 0.17, [1, 0.5, 1]); }
    sph(g, 0.1, "#ffcc33", x, 1.08 + (i % 3) * 0.3, z); } return g; }
export function grass(n = 14) { const g = G(); for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.3 + (i % 4) * 0.25;
  add(g, new THREE.ConeGeometry(0.12, 1.0 + (i % 3) * 0.35, 4), flat(i % 2 ? "#4caf50" : "#5cbf5c"), Math.cos(a) * r, 0.5, Math.sin(a) * r, Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25); } return g; }

// ================================================================ BUILDINGS
function facadeTex(base, trim, floors, cols) {
  return ctex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(0,0,0,0.05)"; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 2);
    const fh = h / floors, cw = w / cols;
    for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) { const x = k * cw + cw * 0.22, y = f * fh + fh * 0.2, ww = cw * 0.56, hh = fh * 0.55;
      c.fillStyle = trim; c.fillRect(x - 8, y - 8, ww + 16, hh + 22); c.fillStyle = (f * 3 + k) % 4 === 0 ? "#ffe3a0" : "#8fc4e8"; c.fillRect(x, y, ww, hh);
      c.fillStyle = trim; c.fillRect(x + ww / 2 - 3, y, 6, hh); c.fillRect(x, y + hh / 2 - 3, ww, 6); c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(x + 6, y + 6, 8, hh * 0.4); } });
}
export function shop(name = "CAFE", base = "#f2dcb3", awning = ["#3fbf5f", "#ffffff"], signCol = "#7b4a2e") { // ground floor sized to the characters (door 6.8)
  const g = G(), W = 12, H = 20, D = 10, G0 = 9;
  add(g, new THREE.BoxGeometry(W, H - G0, D), [mat(base), mat(base), mat("#6a6f7a"), mat(base), plastic({ map: facadeTex(base, "#ffffff", 2, 3) }), mat(base)], 0, G0 + (H - G0) / 2, 0);
  rb(g, W, G0, D, base, 0, G0 / 2, 0, 0.1); rb(g, W + 0.6, 0.8, D + 0.6, "#ffffff", 0, H + 0.4, 0, 0.15); rb(g, W + 0.4, 0.5, 0.6, "#ffffff", 0, G0, D / 2 + 0.1, 0.1);
  rb(g, 7, 5.6, 0.2, mat("#a8d8f0", { roughness: 0.05, envMapIntensity: 1.3, emissive: "#ffe8b0", emissiveIntensity: 0.25 }), -1.8, 3.8, D / 2 + 0.05, 0.05);
  for (const x of [-5.3, -1.8, 1.7]) rb(g, 0.25, 5.8, 0.3, "#ffffff", x, 3.8, D / 2 + 0.1, 0.05); rb(g, 7.2, 0.3, 0.4, "#ffffff", -1.8, 0.9, D / 2 + 0.12, 0.05);
  rb(g, 2.8, 6.8, 0.25, mat(signCol), 3.9, 3.4, D / 2 + 0.05, 0.1); rb(g, 2.2, 2.6, 0.1, mat("#a8d8f0", { roughness: 0.05 }), 3.9, 5.0, D / 2 + 0.2, 0.05); sph(g, 0.15, "#d9b25a", 2.9, 3.4, D / 2 + 0.25);
  const aw = ctex(256, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = awning[i % 2]; c.fillRect(i * w / 8, 0, w / 8, h); } });
  const a = add(g, new THREE.BoxGeometry(W - 0.6, 0.15, 2.6), plastic({ map: aw }), 0, 8.0, D / 2 + 1.2, 0.35); a.castShadow = true;
  for (let i = 0; i < 12; i++) add(g, new THREE.CylinderGeometry(0.48, 0.48, 0.12, 12, 1, false, 0, Math.PI), mat(awning[i % 2]), -W / 2 + 0.75 + i * 0.95, 7.5, D / 2 + 2.45, 0, 0, Math.PI / 2);
  const sign = ctex(512, 128, (c, w, h) => { c.fillStyle = signCol; c.fillRect(0, 0, w, h); c.fillStyle = "#fff"; c.font = "bold 84px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(name, w / 2, h / 2 + 4); });
  add(g, new THREE.BoxGeometry(6, 1.5, 0.3), [mat(signCol), mat(signCol), mat(signCol), mat(signCol), plastic({ map: sign, emissive: "#ffffff", emissiveIntensity: 0.15, emissiveMap: sign }), mat(signCol)], 0, 10.1, D / 2 + 0.2);
  const pl = planter(); pl.position.set(-3.5, 0, D / 2 + 3.6); g.add(pl);
  return g;
}
export function house(wall = "#f4e7d0", roof = "#c9483f") { // two-storey half-timbered house; door 6.6, windows at character height
  const g = G(), W = 11, H = 12, D = 9, beam = woodD;
  rb(g, W, H, D, wall, 0, H / 2, 0, 0.1);
  for (const x of [-W / 2, -1.8, 1.8, W / 2]) rb(g, 0.4, H, 0.3, beam, x, H / 2, D / 2 + 0.05, 0.05); rb(g, W, 0.4, 0.3, beam, 0, 7.6, D / 2 + 0.05, 0.05);
  for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(0.3, 4.4, 0.3), mat(beam), s * 3.7, 9.8, D / 2 + 0.05, 0, 0, s * 0.6);
  const tiles = ctex(256, 256, (c, w) => { c.fillStyle = roof; c.fillRect(0, 0, w, w); c.fillStyle = "rgba(0,0,0,0.18)"; for (let y = 0; y < w; y += 32) { c.fillRect(0, y, w, 5); for (let x = (y / 32) % 2 * 16; x < w; x += 32) c.fillRect(x, y, 4, 32); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(3, 2);
  for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(W + 1.4, 0.5, 7.4), plastic({ map: tiles }), 0, H + 2.4, s * 2.55, s * 0.72);
  const tri = new THREE.Shape([new THREE.Vector2(-D / 2, 0), new THREE.Vector2(D / 2, 0), new THREE.Vector2(0, 5)]);
  for (const s of [-1, 1]) add(g, new THREE.ExtrudeGeometry(tri, { depth: 0.3, bevelEnabled: false }), mat(wall), s * (W / 2 - 0.15), H, 0, 0, Math.PI / 2);
  rb(g, 1.3, 4, 1.3, "#b45a40", 3, H + 4, -1.5, 0.08); rb(g, 1.6, 0.4, 1.6, "#8a4430", 3, H + 6.1, -1.5, 0.08);
  const win = mat("#ffe3a0", { emissive: "#ffcf70", emissiveIntensity: 0.5 });
  for (const x of [-3.6, 3.6]) { for (const [y, h] of [[4.4, 3.0], [10, 2.4]]) { rb(g, 2.2, h, 0.25, win, x, y, D / 2 + 0.1, 0.05); rb(g, 0.15, h, 0.3, "#ffffff", x, y, D / 2 + 0.2, 0.03); }
    rb(g, 2.6, 0.3, 0.6, "#ffffff", x, 2.75, D / 2 + 0.25, 0.05); }
  rb(g, 2.6, 6.6, 0.3, mat("#3f6fb5"), 0, 3.3, D / 2 + 0.1, 0.1); sph(g, 0.15, "#d9b25a", 0.85, 3.3, D / 2 + 0.3); rb(g, 3.2, 0.4, 1.4, "#c9ccd2", 0, 0.2, D / 2 + 0.7, 0.05);
  g.userData.kind = "house"; g.userData.chimney = [3, H + 6.4, -1.5]; return g;
}

// ================================================================ INTERIOR
export function bed(blanket = "#2f6fd6") { // wooden bed with posts
  const g = G();
  for (const [x, z, h] of [[-4.2, -7, 4.8], [4.2, -7, 4.8], [-4.2, 7, 2.6], [4.2, 7, 2.6]]) { rb(g, 0.8, h, 0.8, woodD, x, h / 2, z, 0.12); sph(g, 0.45, woodD, x, h + 0.2, z); }
  rb(g, 7.6, 3.2, 0.5, wood, 0, 2.6, -7, 0.15); rb(g, 7.6, 1.4, 0.5, wood, 0, 1.8, 7, 0.15); for (const x of [-4.2, 4.2]) rb(g, 0.4, 0.8, 13.6, woodD, x, 1.0, 0, 0.1);
  rb(g, 8, 0.9, 13.6, "#f4f4f2", 0, 1.9, 0, 0.35); rb(g, 8.3, 0.5, 8.5, mat(blanket, { roughness: 0.9 }), 0, 2.5, 2.4, 0.25);
  rb(g, 8.3, 0.3, 1.6, mat("#ffffff", { roughness: 0.9 }), 0, 2.6, -2.6, 0.15); rb(g, 4.6, 1.0, 2.2, mat("#ffffff", { roughness: 0.95 }), 0, 2.85, -5.4, 0.45);
  return g;
}
export function nightstand() {
  const g = G();
  rb(g, 3, 2.8, 2.6, "#a06a40", 0, 1.6, 0, 0.12); rb(g, 3.2, 0.25, 2.8, woodD, 0, 3.1, 0, 0.08);
  for (const y of [1.0, 2.1]) { rb(g, 2.6, 0.9, 0.12, "#b47a4a", 0, y, 1.3, 0.08); sph(g, 0.16, "#d9b25a", 0, y, 1.42); }
  for (const [x, z] of [[-1.3, -1.1], [1.3, -1.1], [-1.3, 1.1], [1.3, 1.1]]) rb(g, 0.3, 0.3, 0.3, woodD, x, 0.15, z, 0.05);
  const l = tableLamp(); l.position.set(0.6, 3.2, -0.3); g.add(l); return g;
}
export function tableLamp() { const g = G(); cyl(g, 0.5, 0.6, 0.2, "#d9b25a", 0, 0.1, 0); cyl(g, 0.08, 0.08, 1.6, "#d9b25a", 0, 1, 0, 8); cyl(g, 0.55, 0.9, 1.1, glow("#fff1d6", 0.7), 0, 2.2, 0, 16); g.userData.light = [0, 2.1, 0]; return g; }
export function desk() {
  const g = G();
  rb(g, 8, 0.4, 3.6, "#e9e4da", 0, 4.2, 0, 0.08); rb(g, 2.6, 4, 3.4, "#d8d2c6", 2.5, 2, 0, 0.08);
  for (let i = 0; i < 3; i++) { rb(g, 2.3, 1.1, 0.1, "#e9e4da", 2.5, 3.2 - i * 1.25, 1.72, 0.05); rb(g, 0.8, 0.15, 0.1, "#9aa1a8", 2.5, 3.4 - i * 1.25, 1.8, 0.04); }
  for (const z of [-1.5, 1.5]) rb(g, 0.3, 4, 0.3, "#9aa1a8", -3.7, 2, z, 0.05);
  rb(g, 4.2, 2.6, 0.25, "#22232b", -0.5, 6.2, -1.2, 0.12); rb(g, 3.9, 2.3, 0.05, glow("#2a3a7a", 0.7), -0.5, 6.2, -1.05, 0.04); rb(g, 0.4, 1.2, 0.4, "#22232b", -0.5, 4.7, -1.3, 0.1); rb(g, 1.6, 0.15, 1.0, "#22232b", -0.5, 4.45, -1.3, 0.06);
  rb(g, 3.0, 0.15, 1.0, "#2a2d36", -0.5, 4.48, 0.6, 0.06); rb(g, 0.5, 0.2, 0.8, "#f4f4f2", 1.6, 4.5, 0.6, 0.12);
  cyl(g, 0.35, 0.3, 0.8, "#e2453c", 3.3, 4.8, -0.6, 12); rb(g, 1.2, 0.2, 1.6, "#f4f4f2", -3, 4.5, 0.3, 0.03);
  return g;
}
export function chair(col = "#2c3550") {
  const g = G();
  rb(g, 2.8, 0.5, 2.8, col, 0, 2.8, 0, 0.2); rb(g, 2.8, 3.0, 0.45, col, 0, 4.6, -1.25, 0.2); cyl(g, 0.15, 0.15, 2.3, "#9aa1a8", 0, 1.5, 0, 10);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; rb(g, 1.5, 0.2, 0.3, "#5a5f6a", Math.cos(a) * 0.7, 0.35, Math.sin(a) * 0.7, 0.08, -a); sph(g, 0.22, "#22232b", Math.cos(a) * 1.4, 0.22, Math.sin(a) * 1.4); }
  return g;
}
export function bookshelf() {
  const g = G(), cols = ["#e2453c", "#2f6fd6", "#f0c23a", "#3fbf5f", "#7b5ac9", "#ff8a3d", "#f4f4f2"];
  rb(g, 5, 9, 0.3, woodD, 0, 4.5, -1.1, 0.05); for (const x of [-2.4, 2.4]) rb(g, 0.3, 9, 2.4, wood, x, 4.5, 0, 0.06);
  for (let s = 0; s < 5; s++) { const y = 0.3 + s * 2.15; rb(g, 5, 0.25, 2.4, wood, 0, y, 0, 0.05);
    if (s < 4) { let x = -2.05, k = s * 3; while (x < 1.9) { const w = 0.28 + (k % 3) * 0.08, h = 1.3 + (k % 4) * 0.15; rb(g, w, h, 1.6, cols[k % 7], x + w / 2, y + 0.12 + h / 2, 0, 0.04, k % 5 === 4 ? 0.0 : 0); x += w + 0.04; k++; if (k % 9 === 0) x += 0.5; } } }
  rb(g, 1.4, 1.0, 1.0, "#f4f4f2", 1.2, 9.1, 0, 0.1); return g;
}
export function rug(col = "#f08a2c") { const g = G(); add(g, new THREE.CylinderGeometry(5, 5, 0.1, 40), mat(col, { roughness: 0.95 }), 0, 0.05, 0); add(g, new THREE.CylinderGeometry(3.8, 3.8, 0.11, 40), mat("#f4d0a0", { roughness: 0.95 }), 0, 0.06, 0); add(g, new THREE.CylinderGeometry(2.4, 2.4, 0.12, 40), mat(col, { roughness: 0.95 }), 0, 0.07, 0); return g; }
export function sofa(col = "#4a5a6a") {
  const g = G(), c = mat(col, { roughness: 0.8 });
  rb(g, 10, 1.6, 4, c, 0, 1.4, 0, 0.4); rb(g, 10, 3.2, 1.2, c, 0, 3.0, -1.6, 0.45); for (const x of [-4.8, 4.8]) rb(g, 1.2, 2.6, 4, c, x, 2.0, 0, 0.45);
  for (const x of [-2.1, 2.1]) rb(g, 4.1, 0.8, 3.0, c, x, 2.5, 0.3, 0.35); rb(g, 1.6, 1.6, 0.6, "#e8a04a", -3, 3.4, -0.7, 0.3, 0.3);
  for (const x of [-4.6, 4.6]) for (const z of [-1.6, 1.6]) rb(g, 0.4, 0.6, 0.4, woodD, x, 0.3, z, 0.08);
  return g;
}
export function coffeeTable() { const g = G(); rb(g, 6, 0.4, 3.4, wood, 0, 2.2, 0, 0.1); for (let i = 0; i < 5; i++) rb(g, 5.9, 0.05, 0.02, woodD, 0, 2.42, -1.3 + i * 0.65, 0.01);
  for (const [x, z] of [[-2.6, -1.3], [2.6, -1.3], [-2.6, 1.3], [2.6, 1.3]]) rb(g, 0.4, 2.0, 0.4, woodD, x, 1.0, z, 0.08); rb(g, 1.8, 0.1, 1.3, "#ff6b8a", -1, 2.46, 0.2, 0.03, 0.3); return g; }
export function tvUnit() { const g = G(); rb(g, 8, 2.4, 2.6, woodD, 0, 1.2, 0, 0.1); for (const x of [-2, 2]) { rb(g, 3.6, 1.8, 0.1, "#7a5234", x, 1.2, 1.3, 0.05); sph(g, 0.14, "#d9b25a", x + (x < 0 ? 1.5 : -1.5), 1.2, 1.38); }
  rb(g, 6.4, 3.8, 0.3, "#15161c", 0, 4.8, -0.4, 0.1); rb(g, 6.0, 3.4, 0.05, glow("#4aa3ff", 0.5), 0, 4.8, -0.24, 0.05); rb(g, 1.2, 0.6, 0.8, "#15161c", 0, 2.7, -0.4, 0.08); return g; }
export function plant(big = true) { const g = G(), s = big ? 1 : 0.55;
  cyl(g, 0.9 * s, 0.7 * s, 1.6 * s, "#c9764a", 0, 0.8 * s, 0, 16); cyl(g, 0.95 * s, 0.95 * s, 0.25 * s, "#b5653d", 0, 1.6 * s, 0, 16);
  for (let i = 0; i < 9; i++) { const a = i * 0.7; const l = add(g, new THREE.SphereGeometry(0.5 * s, 10, 8), flat(i % 2 ? "#3e9a4a" : "#4caf50"), Math.cos(a) * 0.6 * s, (2.2 + (i % 3) * 0.6) * s, Math.sin(a) * 0.6 * s, 0.6 * Math.sin(a), a, 0.6 * Math.cos(a)); l.scale.set(0.5, 1.6, 0.25); }
  return g; }
export function frame(col = "#3f8fd8", w = 2.4, h = 3) { const g = G(); rb(g, w, h, 0.2, "#d9b25a", 0, 0, 0, 0.06);
  const art = ctex(128, 160, (c, W, H) => { c.fillStyle = "#fbf3e2"; c.fillRect(0, 0, W, H); c.fillStyle = col; c.beginPath(); c.arc(W * 0.5, H * 0.45, 34, 0, 7); c.fill(); c.fillStyle = "#3fbf5f"; c.fillRect(0, H * 0.7, W, H * 0.3); });
  add(g, new THREE.PlaneGeometry(w - 0.4, h - 0.4), plastic({ map: art }), 0, 0, 0.11); return g; }
export function ceilingLight() { const g = G(); cyl(g, 0.15, 0.15, 1.2, "#2e333d", 0, -0.6, 0, 8); add(g, new THREE.SphereGeometry(1.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat("#e8d8b8"), 0, -1.2, 0, Math.PI); sph(g, 0.5, glow("#fff1c8", 2), 0, -1.5, 0); g.userData.light = [0, -1.6, 0]; return g; }
export function wardrobe() { const g = G(); rb(g, 5, 8.5, 2.6, "#8a5a36", 0, 4.25, 0, 0.12); rb(g, 5.3, 0.4, 2.9, woodD, 0, 8.8, 0, 0.08);
  for (const x of [-1.25, 1.25]) { rb(g, 2.3, 6.2, 0.12, "#9a6a42", x, 5, 1.3, 0.06); rb(g, 0.12, 1.2, 0.15, "#d9b25a", x + (x < 0 ? 0.95 : -0.95), 5, 1.42, 0.04); }
  rb(g, 4.6, 1.2, 0.12, "#9a6a42", 0, 1.1, 1.3, 0.06); rb(g, 1.0, 0.15, 0.15, "#d9b25a", 0, 1.1, 1.42, 0.04); return g; }
export function toyCar(col = "#f0c23a") { const g = G(); rb(g, 1.0, 0.45, 2, col, 0, 0.42, 0, 0.18); rb(g, 0.85, 0.4, 1.0, col, 0, 0.8, -0.1, 0.18); rb(g, 0.87, 0.28, 0.9, mat("#9fd3f2", { roughness: 0.1 }), 0, 0.82, -0.1, 0.1);
  for (const [x, z] of [[0.5, 0.6], [-0.5, 0.6], [0.5, -0.6], [-0.5, -0.6]]) cyl(g, 0.22, 0.22, 0.15, "#1d1e24", x, 0.22, z, 12, 0, Math.PI / 2); return g; }
export function curtains(col = "#e8c9a0", w = 8, h = 7) { const g = G(); cyl(g, 0.1, 0.1, w + 1, "#5a3f2a", 0, h, 0, 8, 0, Math.PI / 2);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) cyl(g, 0.3, 0.38, h - 0.3, mat(col, { roughness: 0.9 }), s * (w / 2 - 0.3 - i * 0.5), h / 2, (i % 2) * 0.15, 10); return g; }

// ================================================================ TOWN (round 2)
export function fence(len = 8, col = "#f4f1ea") { const g = G(); for (const y of [0.9, 1.9]) rb(g, len, 0.25, 0.15, col, 0, y, 0, 0.05);
  for (let x = -len / 2 + 0.3; x <= len / 2; x += 0.9) { rb(g, 0.35, 2.4, 0.2, col, x, 1.2, 0.1, 0.06); add(g, new THREE.ConeGeometry(0.25, 0.35, 4), mat(col), x, 2.55, 0.1, 0, Math.PI / 4); } return g; }
export function clockFace(time = "12:00") { // round clock dial drawn on a canvas; hands from "h:mm"
  const [h, m] = time.split(":").map(Number);
  return ctex(256, 256, (c, w) => { c.fillStyle = "#fbf6e8"; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = "#2e333d"; c.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillStyle = "#2e333d"; c.fillRect(128 + Math.sin(a) * 98 - 4, 128 - Math.cos(a) * 98 - 4, 8, 8); }
    const hand = (a, l, wd) => { c.lineWidth = wd; c.lineCap = "round"; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); c.stroke(); };
    hand(((h % 12) + m / 60) / 12 * Math.PI * 2, 60, 12); hand(m / 60 * Math.PI * 2, 92, 7); c.fillStyle = "#2e333d"; c.beginPath(); c.arc(128, 128, 10, 0, 7); c.fill(); });
}
export function townHall(time = "11:59") {
  const g = G(), stone = "#e9e1cf", trim = "#ffffff", roof = "#3f5a8a";
  rb(g, 26, 12, 14, stone, 0, 6, 0, 0.15); rb(g, 27, 0.8, 15, trim, 0, 12.4, 0, 0.15);
  for (let i = 0; i < 3; i++) rb(g, 14 - i * 1.5, 0.6, 3 - i * 0.6, "#cfc6b2", 0, 0.3 + i * 0.6, 8.2 + i * 0.3, 0.08);
  for (const x of [-5.5, -2, 2, 5.5]) { cyl(g, 0.75, 0.85, 9.6, trim, x, 6.6, 8, 16); rb(g, 2, 0.5, 2, trim, x, 11.6, 8, 0.08); }
  rb(g, 14, 1.2, 4, trim, 0, 12.6, 8, 0.1); const tri = new THREE.Shape([new THREE.Vector2(-7.5, 0), new THREE.Vector2(7.5, 0), new THREE.Vector2(0, 3.2)]);
  add(g, new THREE.ExtrudeGeometry(tri, { depth: 4, bevelEnabled: false }), mat(trim), 0, 13.2, 6);
  for (const x of [-10, -6.5, 6.5, 10]) for (const y of [4, 9]) { rb(g, 2, 3, 0.3, mat("#ffe3a0", { emissive: "#ffcf70", emissiveIntensity: 0.35 }), x, y, 7.05, 0.05); rb(g, 2.5, 0.4, 0.6, trim, x, y - 1.7, 7.2, 0.05); }
  rb(g, 3.4, 7.5, 0.3, "#6e4a2e", 0, 3.75, 7.05, 0.1);
  rb(g, 6, 14, 6, stone, 0, 19, -1, 0.15); rb(g, 6.6, 0.8, 6.6, trim, 0, 26.2, -1, 0.1);
  const face = clockFace(time); for (const [x, z, ry] of [[0, 2.05, 0], [3.05, -1, Math.PI / 2], [-3.05, -1, -Math.PI / 2]]) { const d = add(g, new THREE.CircleGeometry(2.2, 32), plastic({ map: face }), x, 20.5, z, 0, ry); g.userData.clock = d; rb(g, 0.3, 0.3, 0.1, "#2e333d", x, 20.5, z, 0.05, ry); }
  add(g, new THREE.ConeGeometry(4.6, 6, 4), mat(roof), 0, 29.6, -1, 0, Math.PI / 4); sph(g, 0.4, "#d9b25a", 0, 32.8, -1);
  const sign = ctex(512, 96, (c, w, h) => { c.fillStyle = "#2c3550"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffd84a"; c.font = "64px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BLOCKBURB TOWN HALL", w / 2, h / 2 + 3); });
  add(g, new THREE.PlaneGeometry(9, 1.7), plastic({ map: sign }), 0, 14.2, 10.05);
  g.userData.face = face; return g;
}
export function gasStation() {
  const g = G();
  for (const [x, z] of [[-6, -3], [6, -3], [-6, 3], [6, 3]]) rb(g, 0.8, 8, 0.8, "#d9dde3", x, 4, z, 0.1);
  rb(g, 16, 1.2, 10, "#f4f4f2", 0, 8.4, 0, 0.2); rb(g, 16.2, 0.6, 10.2, "#e2453c", 0, 7.7, 0, 0.1);
  for (let i = 0; i < 4; i++) rb(g, 3, 0.1, 1, glow("#ffffff", 1.2), -5 + i * 3.4, 7.3, 0, 0.03);
  for (const x of [-3, 3]) { rb(g, 3.6, 0.4, 2, "#a9adb5", x, 0.2, 0, 0.1); rb(g, 1.6, 3.6, 1.2, "#f4f4f2", x, 2.2, 0, 0.2); rb(g, 1.2, 0.9, 0.1, glow("#9be38b", 0.6), x, 2.9, 0.62, 0.05); rb(g, 1.7, 0.6, 1.3, "#e2453c", x, 4.2, 0, 0.15); cyl(g, 0.08, 0.08, 1.6, "#1d1e24", x + 0.9, 2.2, 0.4, 6, 0.4); }
  rb(g, 10, 9, 7, "#f2e6d0", 0, 4.5, -10, 0.15); rb(g, 10.4, 0.6, 7.4, "#e2453c", 0, 9.2, -10, 0.1);
  rb(g, 5, 4, 0.2, mat("#a8d8f0", { emissive: "#ffe8b0", emissiveIntensity: 0.3 }), -1.6, 3.8, -6.45, 0.05); rb(g, 2.4, 6.8, 0.2, "#2c3550", 3.4, 3.4, -6.45, 0.05);
  const s = ctex(256, 96, (c, w, h) => { c.fillStyle = "#e2453c"; c.fillRect(0, 0, w, h); c.fillStyle = "#fff"; c.font = "72px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GAS", w / 2, h / 2 + 3); });
  cyl(g, 0.3, 0.3, 9, "#d9dde3", 9.5, 4.5, 4, 8); rb(g, 3.4, 1.6, 0.4, plastic({ map: s, emissive: "#ffffff", emissiveIntensity: 0.2, emissiveMap: s }), 9.5, 9.6, 4, 0.1);
  return g;
}
export function pond(r = 9) {
  const g = G();
  add(g, new THREE.CylinderGeometry(r, r, 0.1, 9), mat("#4aa8d8", { roughness: 0.05, metalness: 0.1, emissive: "#1d6a9a", emissiveIntensity: 0.2, envMapIntensity: 1.5 }), 0, 0.08, 0);
  add(g, new THREE.CylinderGeometry(r + 0.8, r + 1.2, 0.12, 9), flat("#d8c79a"), 0, 0.04, 0);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + (i % 3) * 0.1; blob(g, 0.7 + (i % 3) * 0.25, i % 2 ? "#8a8f99" : "#9aa0aa", Math.cos(a) * (r + 0.6), 0.25, Math.sin(a) * (r + 0.6), [1.3, 0.6, 1], 0); }
  for (const [x, z] of [[-3, 2], [2, -3], [4, 3], [-5, -2]]) { add(g, new THREE.CylinderGeometry(0.7, 0.7, 0.05, 12, 1, false, 0, Math.PI * 1.8), mat("#4caf50"), x, 0.16, z); }
  sph(g, 0.25, "#ff9ad0", -3, 0.3, 2);
  for (let i = 0; i < 10; i++) { const a = 2 + i * 0.12; cyl(g, 0.05, 0.05, 1.8 + (i % 3) * 0.5, "#5a8a3a", Math.cos(a) * (r - 0.5), 1.0, Math.sin(a) * (r - 0.5), 5); sph(g, 0.12, "#7a5234", Math.cos(a) * (r - 0.5), 1.9 + (i % 3) * 0.25, Math.sin(a) * (r - 0.5), [1, 2.2, 1]); }
  return g;
}
export function swingSet() { const g = G(), red = "#e2453c";
  for (const x of [-4, 4]) for (const s of [-1, 1]) add(g, new THREE.CylinderGeometry(0.2, 0.2, 7.4, 8), mat(red), x, 3.5, s * 1.4, s * 0.4);
  cyl(g, 0.22, 0.22, 8.6, "#2f6fd6", 0, 6.9, 0, 10, 0, Math.PI / 2);
  for (const x of [-2, 2]) { for (const dz of [-0.45, 0.45]) cyl(g, 0.04, 0.04, 4.6, "#9aa1a8", x, 4.6, dz, 6); rb(g, 1.6, 0.2, 1.2, "#f0c23a", x, 2.3, 0, 0.08); } return g; }
export function slide() { const g = G();
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) rb(g, 0.3, 5, 0.3, "#2f6fd6", x, 2.5, z - 3, 0.05);
  rb(g, 2.6, 0.3, 2.6, "#f0c23a", 0, 5, -3, 0.06); for (let i = 0; i < 6; i++) rb(g, 2, 0.15, 0.25, "#9aa1a8", 0, 0.6 + i * 0.75, -4.4, 0.04);
  const s = add(g, new THREE.BoxGeometry(2, 0.2, 7.2), mat("#3fbf5f", { roughness: 0.2 }), 0, 2.7, 0.9, -0.72); for (const x of [-1, 1]) add(g, new THREE.BoxGeometry(0.15, 0.5, 7.2), mat("#3fbf5f"), x, 2.95, 0.9, -0.72);
  rb(g, 2, 0.2, 1.4, "#3fbf5f", 0, 0.35, 4.0, 0.06); return g; }
export function hill(s = 1, col = "#5fae4e") { const g = G(); blob(g, 20 * s, col, 0, -4 * s, 0, [1.4, 0.55, 1.1], 1); blob(g, 12 * s, "#6cbb58", 10 * s, 2 * s, 6 * s, [1.2, 0.6, 1], 1); return g; }
export function mountain(s = 1) { const g = G(); add(g, new THREE.ConeGeometry(40 * s, 70 * s, 6), flat("#8f98a6"), 0, 35 * s, 0); add(g, new THREE.ConeGeometry(14.5 * s, 25 * s, 6), flat("#f4f6f8"), 0, 57.5 * s, 0); return g; }
export function streetSign(a = "MAIN ST", b = "PARK AVE") { const g = G(); cyl(g, 0.12, 0.12, 8, "#2f7d4a", 0, 4, 0, 8);
  for (const [t, y, ry] of [[a, 7.8, 0], [b, 7.2, Math.PI / 2]]) { const tx = ctex(256, 64, (c, w, h) => { c.fillStyle = "#2f7d4a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#fff"; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = "#fff"; c.font = "40px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, w / 2, h / 2 + 2); });
    add(g, new THREE.BoxGeometry(3.6, 0.8, 0.1), [mat("#2f7d4a"), mat("#2f7d4a"), mat("#2f7d4a"), mat("#2f7d4a"), plastic({ map: tx }), plastic({ map: tx })], 0, y, 0, 0, ry); } return g; }

// ================================================================ TOWN (round 3): civic buildings, lots, paths
function bigBuilding(W, H, D, wall, floors, cols, name, signBg, signFg = "#ffffff") {
  const g = G();
  add(g, new THREE.BoxGeometry(W, H, D), [mat(wall), mat(wall), mat("#6a6f7a"), mat(wall), plastic({ map: facadeTex(wall, "#ffffff", floors, cols) }), mat(wall)], 0, H / 2, 0);
  rb(g, W + 0.8, 0.8, D + 0.8, "#ffffff", 0, H + 0.4, 0, 0.15);
  const s = ctex(1024, 160, (c, w, h) => { c.fillStyle = signBg; c.fillRect(0, 0, w, h); c.fillStyle = signFg; c.font = "110px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(name, w / 2, h / 2 + 4); });
  add(g, new THREE.BoxGeometry(Math.min(W - 2, 16), 2.4, 0.4), [mat(signBg), mat(signBg), mat(signBg), mat(signBg), plastic({ map: s, emissive: "#ffffff", emissiveIntensity: 0.15, emissiveMap: s }), mat(signBg)], 0, H - 1.8, D / 2 + 0.3);
  return g;
}
export function school() {
  const g = bigBuilding(34, 12, 12, "#e8b98a", 2, 7, "BLOCKBURB SCHOOL", "#2c3550", "#ffd84a");
  rb(g, 8, 9, 3, "#ffffff", 0, 4.5, 7.4, 0.1); rb(g, 3.6, 6.8, 0.2, mat("#3f6fb5"), 0, 3.4, 9.0, 0.1);
  for (let i = 0; i < 3; i++) rb(g, 10 - i * 1.4, 0.4, 1.5, "#cfc6b2", 0, 0.2 + i * 0.4, 9.6 + (2 - i) * 0.5, 0.06);
  const f = clockFace("8:15"); add(g, new THREE.CircleGeometry(0.85, 28), plastic({ map: f }), 0, 7.95, 8.95);
  cyl(g, 0.15, 0.15, 14, "#d9dde3", 15, 7, 12, 10); const fl = ctex(128, 80, (c, w, h) => { c.fillStyle = "#2f6fd6"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffd84a"; c.beginPath(); c.arc(w / 2, h / 2, 18, 0, 7); c.fill(); });
  g.userData.flag = add(g, new THREE.PlaneGeometry(3, 1.9), new THREE.MeshStandardMaterial({ map: fl, side: THREE.DoubleSide }), 16.6, 13, 12); g.userData.kind = "school";
  return g;
}
export function hospital() {
  const g = bigBuilding(26, 14, 14, "#f4f6f8", 3, 6, "HOSPITAL", "#e2453c");
  rb(g, 12, 0.6, 6, "#e2453c", 0, 8.4, 9.5, 0.1); for (const x of [-5.5, 5.5]) rb(g, 0.6, 8.4, 0.6, "#d9dde3", x, 4.2, 12, 0.1);
  rb(g, 8, 6.8, 0.2, mat("#a8d8f0", { roughness: 0.05, emissive: "#e8f4ff", emissiveIntensity: 0.3 }), 0, 3.4, 7.05, 0.05);
  const cross = glow("#ff3b30", 1.4); rb(g, 3.6, 1.2, 0.4, cross, 0, 16.8, 0, 0.1); rb(g, 1.2, 3.6, 0.4, cross, 0, 16.8, 0, 0.1); rb(g, 4.2, 4.2, 0.3, "#ffffff", 0, 16.8, -0.3, 0.3);
  return g;
}
export function supermarket() {
  const g = bigBuilding(26, 12, 16, "#f2f2ee", 1, 1, "MEGAMART", "#3fbf5f");
  rb(g, 22, 7.6, 0.2, mat("#a8d8f0", { roughness: 0.05, emissive: "#fff2c8", emissiveIntensity: 0.35 }), 0, 4.0, 8.05, 0.05);
  for (let x = -11; x <= 11; x += 2.75) rb(g, 0.25, 7.8, 0.35, "#d9dde3", x, 4.0, 8.15, 0.05);
  rb(g, 26.6, 0.5, 3.2, "#3fbf5f", 0, 8.6, 9.4, 0.1);
  for (let i = 0; i < 3; i++) { const cg = G(); rb(cg, 1.4, 1.1, 2, mat("#c7ccd3", { metalness: 0.6, roughness: 0.3 }), 0, 1.4, 0, 0.1); rb(cg, 0.1, 1.2, 0.1, "#c7ccd3", 0, 2.1, -1, 0.03);
    for (const [x, z] of [[-0.6, -0.8], [0.6, -0.8], [-0.6, 0.8], [0.6, 0.8]]) sph(cg, 0.18, "#22232b", x, 0.2, z); cg.position.set(-9 + i * 1.6, 0, 11); g.add(cg); }
  return g;
}
export function bakery() { return shop("BAKERY", "#f6dcc8", ["#ff8a3d", "#ffffff"], "#a0522d"); }
export function houseLot(wall, roof, carCol = null) { // house + garage + driveway (front faces +z, driveway runs to z +11)
  const g = G(); const h = house(wall, roof); h.position.x = -3; g.add(h);
  rb(g, 7, 7.5, 8, wall, 6.5, 3.75, 0.5, 0.1); rb(g, 7.6, 0.6, 8.6, roof, 6.5, 7.8, 0.5, 0.1);
  const door = ctex(128, 128, (c, w) => { c.fillStyle = "#e8e4dc"; c.fillRect(0, 0, w, w); c.fillStyle = "#c9c4ba"; for (let y = 0; y < w; y += 16) c.fillRect(0, y, w, 4); });
  add(g, new THREE.PlaneGeometry(5.8, 5.6), plastic({ map: door }), 6.5, 2.8, 4.55);
  rb(g, 6, 0.12, 11, "#c9ccd2", 6.5, 0.06, 10, 0.03);
  rb(g, 1.4, 0.1, 6, "#d8c9a6", -3, 0.05, 7.5, 0.03);
  if (carCol) { const c = car(carCol); c.scale.setScalar(0.82); c.position.set(6.5, 0.12, 9.3); c.rotation.y = Math.PI; g.add(c); }
  return g;
}
export function stonePath(len = 20, w = 3) { const g = G(); add(g, new THREE.BoxGeometry(w + 0.6, 0.08, len), mat("#cdb88f", { roughness: 0.95 }), 0, 0.04, 0);
  for (let z = -len / 2 + 0.8; z < len / 2; z += 1.4) for (let k = 0; k < 2; k++) rb(g, w / 2 - 0.25, 0.14, 1.1, ["#b9b3a8", "#c8c2b6", "#a9a398"][(Math.round(z) + k) % 3], -w / 4 + k * w / 2, 0.1, z + (k ? 0.35 : 0), 0.08); return g; }
export function parkingLot(w = 30, d = 22, stalls = 8, carsAt = [1, 2, 5]) { const g = G();
  add(g, new THREE.BoxGeometry(w, 0.1, d), mat("#55595f", { roughness: 0.9 }), 0, 0.05, 0);
  const sw = w / stalls; for (const s of [-1, 1]) for (let i = 0; i <= stalls; i++) add(g, new THREE.BoxGeometry(0.3, 0.04, d * 0.32), mat("#f4f1e4"), -w / 2 + i * sw, 0.12, s * d * 0.3);
  const cols = ["#e2453c", "#2f6fd6", "#f0c23a", "#3fbf5f", "#f4f4f2", "#7b5ac9"];
  carsAt.forEach((i, k) => { const c = car(cols[k % 6]); c.scale.setScalar(0.85); c.position.set(-w / 2 + sw * (i + 0.5), 0.1, (k % 2 ? 1 : -1) * d * 0.3); c.rotation.y = k % 2 ? 0 : Math.PI; g.add(c); });
  return g; }
export function sportsField(w = 44, d = 28) { const g = G();
  add(g, new THREE.CylinderGeometry(1, 1, 0.1, 48), mat("#c4553a", { roughness: 0.9 }), 0, 0.05, 0).scale.set(w / 2 + 4, 1, d / 2 + 4);
  add(g, new THREE.BoxGeometry(w, 0.12, d), mat("#3f9a4a", { roughness: 0.9 }), 0, 0.08, 0);
  for (let i = 0; i < 6; i++) add(g, new THREE.BoxGeometry(w / 6, 0.13, d), mat("#46a652", { roughness: 0.9 }), -w / 2 + w / 12 + i * w / 6, 0.085, 0).visible = i % 2 === 0;
  const line = (x, z, lw, ld) => add(g, new THREE.BoxGeometry(lw, 0.15, ld), mat("#ffffff"), x, 0.1, z);
  line(0, d / 2, w, 0.3); line(0, -d / 2, w, 0.3); line(w / 2, 0, 0.3, d); line(-w / 2, 0, 0.3, d); line(0, 0, 0.3, d);
  add(g, new THREE.TorusGeometry(4, 0.15, 6, 32), mat("#ffffff"), 0, 0.12, 0, Math.PI / 2);
  for (const s of [-1, 1]) { for (const z of [-3, 3]) cyl(g, 0.15, 0.15, 3.2, "#ffffff", s * w / 2, 1.6, z, 8); cyl(g, 0.15, 0.15, 6.3, "#ffffff", s * w / 2, 3.2, 0, 8, Math.PI / 2); }
  for (let i = 0; i < 3; i++) rb(g, 16, 0.6, 1.6, i % 2 ? "#2f6fd6" : "#d9dde3", 0, 0.5 + i * 0.9, -d / 2 - 6 - i * 1.4, 0.1);
  return g; }
export function waterTower() { const g = G();
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; add(g, new THREE.CylinderGeometry(0.4, 0.5, 22, 8), mat("#c9ccd2"), Math.cos(a) * 4, 11, Math.sin(a) * 4, Math.sin(a) * 0.1, 0, -Math.cos(a) * 0.1); }
  for (const yy of [7, 14]) add(g, new THREE.TorusGeometry(4.2, 0.15, 6, 24), mat("#c9ccd2"), 0, yy, 0, Math.PI / 2);
  cyl(g, 7, 7, 8, "#e8ecf2", 0, 26, 0, 32); add(g, new THREE.SphereGeometry(7, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat("#3f6fb5"), 0, 30, 0).scale.y = 0.45;
  add(g, new THREE.SphereGeometry(7, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat("#e8ecf2"), 0, 22, 0).scale.y = 0.35;
  const t = ctex(512, 96, (c, w, h) => { c.fillStyle = "#e8ecf2"; c.fillRect(0, 0, w, h); c.fillStyle = "#2f6fd6"; c.font = "70px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BLOCKBURB", w / 2, h / 2 + 3); });
  add(g, new THREE.CylinderGeometry(7.05, 7.05, 2, 32, 1, true, -0.9, 1.8), plastic({ map: t }), 0, 26, 0); return g; }
export function lake(rx = 40, rz = 26) { const g = G();
  add(g, new THREE.CylinderGeometry(1, 1, 0.12, 14), flat("#d8c79a"), 0, 0.03, 0).scale.set(rx + 4, 1, rz + 4);
  add(g, new THREE.CylinderGeometry(1, 1, 0.1, 14), mat("#3f9fd6", { roughness: 0.04, emissive: "#1d6a9a", emissiveIntensity: 0.2, envMapIntensity: 1.6 }), 0, 0.1, 0).scale.set(rx, 1, rz);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; blob(g, 1.2 + (i % 3) * 0.4, "#8a8f99", Math.cos(a) * (rx + 3), 0.3, Math.sin(a) * (rz + 3), [1.4, 0.6, 1], 0); }
  const dock = G(); for (let i = 0; i < 8; i++) rb(dock, 3.4, 0.25, 0.9, i % 2 ? "#9a6a42" : "#a87548", 0, 0.9, i * 1.0, 0.05); for (const z of [0, 7]) for (const x of [-1.6, 1.6]) cyl(dock, 0.18, 0.18, 1.8, "#6e4a2e", x, 0.3, z, 8);
  dock.position.set(0, 0, rz - 3); g.add(dock); return g; }

export function gazebo() { const g = G(), w = "#f4f1ea";
  cyl(g, 6, 6.2, 0.8, "#c9ccd2", 0, 0.4, 0, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; cyl(g, 0.25, 0.3, 6.5, w, Math.cos(a) * 5.2, 4, Math.sin(a) * 5.2, 10);
    if (i !== 2) rb(g, 0.2, 1.4, 4.0, w, Math.cos(a + Math.PI / 8) * 4.9, 1.6, Math.sin(a + Math.PI / 8) * 4.9, 0.05, -(a + Math.PI / 8)); }
  add(g, new THREE.ConeGeometry(7.4, 4, 8), mat("#3f8f5a"), 0, 9.2, 0, 0, Math.PI / 8); sph(g, 0.4, "#d9b25a", 0, 11.4, 0);
  rb(g, 1.6, 0.8, 0.5, "#cfc6b2", Math.cos(2 / 8 * Math.PI * 2 + Math.PI / 4) * 6.6, 0.4, Math.sin(2 / 8 * Math.PI * 2 + Math.PI / 4) * 6.6, 0.05); return g; }
export function policeStation() { const g = bigBuilding(24, 11, 14, "#dfe6f0", 2, 6, "POLICE", "#2c3e8a");
  rb(g, 6, 8.5, 2.5, "#2c3e8a", 0, 4.25, 8.2, 0.1); rb(g, 3, 6.8, 0.2, mat("#a8d8f0", { roughness: 0.05 }), 0, 3.4, 9.5, 0.05);
  for (const s of [-1, 1]) { rb(g, 0.6, 0.4, 0.4, glow(s < 0 ? "#2f6fd6" : "#ff3b30", 1.5), s * 2.6, 8.9, 9.5, 0.1); }
  const c = car("#f4f4f2"); c.scale.setScalar(0.85); rb(c, 3.6, 0.5, 1, glow("#2f6fd6", 1.0), -0.9, 4.75, -0.6, 0.1); rb(c, 3.6, 0.5, 1, glow("#ff3b30", 1.0), 0.9, 4.75, -0.6, 0.1);
  rb(c, 6.1, 0.6, 6, "#1d2a5a", 0, 2.2, -0.6, 0.1); c.position.set(-9, 0, 13); c.rotation.y = Math.PI / 2; g.add(c); return g; }
export function fireStation() { const g = bigBuilding(26, 12, 14, "#c9483f", 2, 3, "FIRE STATION", "#2a2d36", "#ffd84a");
  for (const x of [-6.5, 0, 6.5]) rb(g, 5.6, 7, 0.3, "#e8e4dc", x, 3.5, 7.05, 0.08);
  const t = G(); rb(t, 6, 3.2, 14, mat("#d6302a", { roughness: 0.25 }), 0, 2.6, 0, 0.4); rb(t, 5.6, 2, 4, mat("#d6302a"), 0, 5, 4.4, 0.4); rb(t, 5.7, 1.4, 3.6, mat("#9fd3f2", { roughness: 0.1 }), 0, 5.1, 4.6, 0.3);
  rb(t, 1.4, 0.4, 10, "#c7ccd3", 0, 4.6, -2, 0.1); for (let i = 0; i < 10; i++) rb(t, 1.5, 0.12, 0.12, "#e8e8e8", 0, 4.85, -6.5 + i, 0.03);
  for (const z of [4, -4]) for (const x of [2.9, -2.9]) cyl(t, 1.2, 1.2, 0.8, "#1d1e24", x, 1.2, z, 20, 0, Math.PI / 2);
  rb(t, 4, 0.4, 0.6, glow("#ff3b30", 1.3), 0, 6.2, 4.4, 0.1); t.position.set(0, 0, 14); g.add(t); return g; }
export function apartments(col = "#e9d6c0", floors = 5) { const H = floors * 3.6 + 1; const g = bigBuilding(18, H, 14, col, floors, 4, "BLOCKBURB FLATS", "#5a4a3a");
  for (let f = 1; f < floors; f++) for (const x of [-5, 5]) { rb(g, 4.2, 0.3, 1.6, "#ffffff", x, f * 3.6 + 0.4, 7.7, 0.05); rb(g, 4.2, 1.0, 0.12, "#ffffff", x, f * 3.6 + 1.0, 8.45, 0.04); }
  rb(g, 4, 4, 0.3, mat("#6e4a2e"), 0, 2, 7.1, 0.1); return g; }

// ---- scale wrappers: furniture sized to the characters (seat ~1.9, desk top ~3.0)
function scaled(fn, k) { return (...a) => { const o = G(), g = fn(...a); g.scale.setScalar(k); o.add(g); o.userData = g.userData; return o; }; }
export const benchS = scaled(bench, 0.82), deskS = scaled(desk, 0.72), chairS = scaled(chair, 0.7), sofaS = scaled(sofa, 0.8), coffeeTableS = scaled(coffeeTable, 0.75), nightstandS = scaled(nightstand, 0.8), bedS = scaled(bed, 0.85), tvUnitS = scaled(tvUnit, 0.9);

// ================================================================ PHYSICS DEMO PROPS (new, small)
export function crate(s = 1.6) { const g = G(); rb(g, s, s, s, "#c99a62", 0, s / 2, 0, 0.06);
  rb(g, s * 1.01, s * 0.18, s * 1.01, "#d8b27a", 0, s * 0.92, 0, 0.03); rb(g, s * 0.2, s * 1.005, s * 1.01, "#b88a52", 0, s / 2, 0, 0.02);
  return g; }
export function ball(r = 0.75) { const g = G(); const tex = ctex(256, 128, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#1d1e24"; for (let i = 0; i < 10; i++) { const x = (i % 5) * w / 5 + (Math.floor(i / 5) ? w / 10 : 0), y = Math.floor(i / 5) * h / 2 + h / 4; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; c.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); } c.fill(); } });
  add(g, new THREE.SphereGeometry(r, 28, 18), plastic({ map: tex, roughness: 0.4 }), 0, r, 0); return g; }
export function phoneProp() { const g = G(); rb(g, 0.42, 0.08, 0.74, "#22232b", 0, 0.04, 0, 0.03); add(g, new THREE.PlaneGeometry(0.36, 0.66), new THREE.MeshBasicMaterial({ color: "#8fd0ff" }), 0, 0.085, 0, -Math.PI / 2); return g; }
