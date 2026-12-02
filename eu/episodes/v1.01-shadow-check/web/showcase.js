// Prop showcase sets (for the owner's review): a street at x=-4000 and a room at x=-5000. Every prop in props.js appears.
import * as THREE from "./three.module.js";
import * as P from "./props.js";
import { plastic, ctex } from "./blocky.js";

export const SHOW = { SX: -4000, RX: -5000, lamps: [], room: [] };
const tex = (w, h, draw, rx = 1, ry = 1) => { const t = ctex(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
function put(scene, g, x, y, z, ry = 0, s = 1) { g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); scene.add(g); return g; }
function plane(scene, w, d, map, x, y, z, rough = 0.8) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), plastic({ map, roughness: rough })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; m.userData.nd = "world"; scene.add(m); return m; }
function slab(scene, w, h, d, map, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plastic({ map, roughness: 0.8 })); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = true; m.userData.nd = "world"; scene.add(m); return m; }

export function buildShowcase(scene) {
  const X = SHOW.SX;
  // ground: grass, asphalt road with markings, tiled sidewalks with curbs, cobblestone plaza
  const grass = tex(256, 256, (c, w) => { c.fillStyle = "#5fae4e"; c.fillRect(0, 0, w, w); for (let i = 0; i < 400; i++) { c.fillStyle = i % 2 ? "#6cbb58" : "#549f45"; c.fillRect((i * 97) % w, (i * 57) % w, 6, 10); } }, 60, 60);
  plane(scene, 300, 300, grass, X, -0.02, -40);
  const road = tex(256, 256, (c, w) => { c.fillStyle = "#4b4f58"; c.fillRect(0, 0, w, w); for (let i = 0; i < 300; i++) { c.fillStyle = i % 2 ? "#52565f" : "#43474f"; c.fillRect((i * 73) % w, (i * 151) % w, 4, 4); } }, 4, 30);
  plane(scene, 16, 120, road, X, 0.01, -30);
  for (let z = 20; z > -88; z -= 9) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 4.5), plastic({ color: "#f4f1e4" })); m.position.set(X, 0.03, z); m.userData.nd = "world"; scene.add(m); }
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 6), plastic({ color: "#f4f1e4" })); m.position.set(X - 6 + i * 2, 0.03, 6); m.userData.nd = "world"; scene.add(m); }
  const tiles = tex(256, 256, (c, w) => { c.fillStyle = "#d9c9b0"; c.fillRect(0, 0, w, w); c.strokeStyle = "#bfae94"; c.lineWidth = 6; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); for (let j = 0; j < 4; j++) { const x = j * 64 + (i % 2) * 32; c.beginPath(); c.moveTo(x, i * 64); c.lineTo(x, i * 64 + 64); c.stroke(); } } }, 3, 30);
  for (const s of [-1, 1]) { slab(scene, 9, 0.5, 120, tiles, X + s * 12.5, 0.25, -30); const curb = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 120), plastic({ color: "#a9adb5" })); curb.position.set(X + s * 8.1, 0.3, -30); curb.userData.nd = "world"; scene.add(curb); }
  const cobble = tex(512, 512, (c, w) => { c.fillStyle = "#8f8a82"; c.fillRect(0, 0, w, w); for (let i = 0; i < 160; i++) { const x = (i * 131) % w, y = (i * 211) % w; c.fillStyle = ["#b8b0a3", "#a9a194", "#c4bcae"][i % 3]; c.beginPath(); c.ellipse(x, y, 22 + (i % 3) * 4, 16, (i % 5) * 0.4, 0, 7); c.fill(); } }, 6, 6);
  plane(scene, 60, 40, cobble, X, 0.02, -110);
  // left side (sidewalk top y = 0.5)
  const L = X - 10, R = X + 10, y = 0.5;
  put(scene, P.vendingMachine(), X - 14.5, y, -4, Math.PI / 2);
  put(scene, P.lampPost(), L, y, -8); put(scene, P.lampPost(), L, y, -48);
  put(scene, P.bench(), X - 14, y, -18, Math.PI / 2);
  put(scene, P.hydrant(), L + 0.3, y, -25); put(scene, P.trashBin(), L + 0.4, y, -30);
  put(scene, P.bike("#3fbf9f"), X - 13.5, y, -36, 0.25); put(scene, P.planter(), X - 15, y, -42, Math.PI / 2);
  put(scene, P.shop("CAFE", "#f2dcb3", ["#3fbf5f", "#ffffff"], "#7b4a2e"), X - 23, 0, -14, Math.PI / 2);
  put(scene, P.shop("PIZZA", "#f4c9b0", ["#e2453c", "#ffffff"], "#c0392b"), X - 23, 0, -28, Math.PI / 2);
  put(scene, P.house("#f4e7d0", "#c9483f"), X - 23, 0, -44, Math.PI / 2);
  put(scene, P.powerPole(), X - 16.5, y, -55);
  // right side
  put(scene, P.trafficLight(), X + 9.2, y, -2, Math.PI);
  put(scene, P.busStop(), X + 13, y, -16, -Math.PI / 2);
  put(scene, P.mailbox(), R - 0.5, y, -26, -Math.PI / 2); put(scene, P.lampPost(), R, y, -30);
  put(scene, P.tree(1.0), X + 14, y, -36); put(scene, P.hedge(6), X + 15.5, y, -44, Math.PI / 2);
  put(scene, P.shop("BOOKS", "#c9d8ea", ["#2f6fd6", "#ffffff"], "#2c3550"), X + 23, 0, -14, -Math.PI / 2);
  put(scene, P.house("#e8f0d8", "#3f6fb5"), X + 23, 0, -30, -Math.PI / 2);
  put(scene, P.house("#f6d9e0", "#7b4a2e"), X + 23, 0, -46, -Math.PI / 2);
  put(scene, P.powerPole(), X + 16.5, y, -58);
  // road
  put(scene, P.car("#e2453c"), X + 4, 0, -24, Math.PI); put(scene, P.car("#2f6fd6"), X - 4, 0, -50);
  // plaza + park at the end of the street
  put(scene, P.fountain(), X, 0, -110);
  for (const [dx, dz] of [[-12, -100], [12, -100], [-12, -122], [12, -122]]) put(scene, P.lampPost(), X + dx, 0, dz);
  put(scene, P.bench(), X - 9, 0, -110, Math.PI / 2); put(scene, P.bench(), X + 9, 0, -110, -Math.PI / 2);
  for (const [dx, dz, s] of [[-26, -95, 1.1], [24, -98, 1.0], [-30, -125, 1.2], [28, -128, 1.1], [-8, -138, 1.0], [10, -140, 0.9]]) put(scene, P.tree(s), X + dx, 0, dz);
  for (const [dx, dz, s] of [[-40, -110, 1.3], [40, -112, 1.4], [-20, -150, 1.2], [22, -152, 1.3], [0, -160, 1.5]]) put(scene, P.pine(s), X + dx, 0, dz);
  for (const [dx, dz] of [[-18, -96], [18, -96], [-16, -126], [17, -128]]) put(scene, P.bush(1), X + dx, 0, dz);
  for (const [dx, dz, s] of [[-22, -108, 1], [21, -116, 0.8], [-6, -132, 0.7]]) put(scene, P.rock(s), X + dx, 0, dz);
  for (const [dx, dz] of [[-5, -97], [5, -97], [-15, -118], [15, -104]]) put(scene, P.flowers(9), X + dx, 0, dz);
  for (let i = 0; i < 24; i++) put(scene, P.grass(12), X - 30 + (i * 37) % 60, 0, -92 - (i * 23) % 50);
  // lamp lights (off unless night)
  scene.traverse((o) => { if (o.userData.light && o.parent && o.position.x < -3000 && o.position.x > -4500) {} });
  for (const g of scene.children) if (g.userData && g.userData.light && g.position.x < -3500 && g.position.x > -4500) {
    const L2 = new THREE.PointLight(0xffc979, 0, 40, 1.6); const p = g.userData.light; L2.position.set(g.position.x + p[0], g.position.y + p[1] - 0.6, g.position.z + p[2]); scene.add(L2); SHOW.lamps.push(L2); }

  // ---------------- room (x = -5000): living-bedroom combo, floor y 0, back wall z -14, side walls x +-16
  const RX = SHOW.RX;
  const planks = tex(512, 512, (c, w) => { const cols = ["#a8744a", "#b5814f", "#9c6a42", "#b07a4b"]; for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % 4]; c.fillRect(0, i * 64, w, 64); c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, i * 64, w, 3); c.fillRect(((i * 173) % 400) + 40, i * 64, 3, 64); } }, 4, 4);
  slab(scene, 34, 0.5, 30, planks, RX, -0.25, -1);
  const wall = tex(256, 256, (c, w) => { c.fillStyle = "#efe2c8"; c.fillRect(0, 0, w, w); for (let i = 0; i < 30; i++) { c.fillStyle = "rgba(160,120,80,0.08)"; c.fillRect((i * 83) % w, (i * 41) % w, 40, 18); } }, 6, 3);
  slab(scene, 34, 18, 1, wall, RX, 9, -14.5); slab(scene, 1, 18, 30, wall, RX - 16.5, 9, -1); slab(scene, 1, 18, 30, wall, RX + 16.5, 9, -1); slab(scene, 34, 0.6, 30, wall, RX, 18.2, -1);
  const wain = new THREE.Mesh(new THREE.BoxGeometry(34, 4, 0.3), plastic({ color: "#8a5a36" })); wain.position.set(RX, 2, -13.9); wain.userData.nd = "world"; scene.add(wain);
  for (const z of [-14, 14.5]) { } const trim = new THREE.Mesh(new THREE.BoxGeometry(34, 0.4, 0.4), plastic({ color: "#6e4a2e" })); trim.position.set(RX, 4.1, -13.8); trim.userData.nd = "world"; scene.add(trim);
  // window with a night city view + curtains
  const view = tex(256, 192, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0d1638"); gr.addColorStop(1, "#2a3f7a"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = "#fff6c8"; c.beginPath(); c.arc(w * 0.75, h * 0.25, 14, 0, 7); c.fill(); for (let i = 0; i < 8; i++) { c.fillStyle = "#1a2240"; const bh = 50 + (i * 37) % 70; c.fillRect(i * 34, h - bh, 30, bh); c.fillStyle = "#ffd27a"; for (let k = 0; k < 4; k++) c.fillRect(i * 34 + 6 + (k % 2) * 12, h - bh + 10 + Math.floor(k / 2) * 18, 6, 8); } });
  const vm = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ map: view })); vm.position.set(RX - 7, 10, -13.95); vm.userData.nd = "world"; scene.add(vm);
  for (const [w2, h2, dx, dy] of [[8.8, 0.5, 0, 3.2], [8.8, 0.5, 0, -3.2], [0.5, 6.8, -4.2, 0], [0.5, 6.8, 4.2, 0], [0.3, 6, 0, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, 0.5), plastic({ color: "#ffffff" })); b.position.set(RX - 7 + dx, 10 + dy, -13.7); b.castShadow = true; b.userData.nd = "world"; scene.add(b); }
  put(scene, P.curtains("#d9b48a", 10, 7.6), RX - 7, 6.6, -13.3);
  put(scene, P.bed("#2f6fd6"), RX + 9.5, 0, -6.2);
  put(scene, P.nightstand(), RX + 3.4, 0, -11.6);
  put(scene, P.wardrobe(), RX + 13.4, 0, 10, -Math.PI / 2);
  put(scene, P.desk(), RX - 12.5, 0, -3, Math.PI / 2); put(scene, P.chair(), RX - 9.6, 0, -2.6, -Math.PI / 2 + 0.3);
  put(scene, P.bookshelf(), RX - 1.6, 0, -12.8);
  put(scene, P.rug("#e2453c"), RX - 2, 0, 1);
  put(scene, P.sofa("#4a5a6a"), RX - 2, 0, 10, Math.PI); put(scene, P.coffeeTable(), RX - 2, 0, 3.6);
  put(scene, P.tvUnit(), RX - 15, 0, 9, Math.PI / 2);
  put(scene, P.plant(true), RX + 3.4, 0, 1.5); put(scene, P.plant(false), RX - 13.5, 4.4, -7);
  for (const [dx, dy, c] of [[2.5, 11, "#3f8fd8"], [6.0, 10.6, "#ff8a3d"]]) put(scene, P.frame(c), RX + dx, dy, -13.85);
  put(scene, P.ceilingLight(), RX - 1, 18, -1);
  put(scene, P.toyCar("#f0c23a"), RX + 1, 0, 5, 0.6); put(scene, P.toyCar("#2f6fd6"), RX + 2.3, 0, 6.4, -0.9);
  for (const [dx, dy, dz, c, i] of [[-1, 15.5, -1, 0xffd9a0, 55], [3.9, 5.6, -11.8, 0xffc27a, 22], [-7, 11, -10, 0x7f9fff, 10]]) { const l = new THREE.PointLight(c, 0, 45, 1.4); l.position.set(RX + dx, dy, dz); l.userData.on = i; scene.add(l); SHOW.room.push(l); }
}
