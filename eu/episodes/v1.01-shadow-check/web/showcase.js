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
  // ================= BLOCKBURB TOWN: square in the middle, 4 districts on 4 roads, hills + mountains around
  const X = SHOW.SX, CZ = -60, Q = 22, y = 0.5;   // square = x X-22..X+22, z CZ-22..CZ+22, sidewalk/square top y = 0.5
  const grass = tex(256, 256, (c, w) => { c.fillStyle = "#5fae4e"; c.fillRect(0, 0, w, w); for (let i = 0; i < 400; i++) { c.fillStyle = i % 2 ? "#6cbb58" : "#549f45"; c.fillRect((i * 97) % w, (i * 57) % w, 6, 10); } }, 200, 200);
  plane(scene, 1000, 1000, grass, X, -0.02, CZ);
  const asphalt = (rx, ry) => tex(256, 256, (c, w) => { c.fillStyle = "#4b4f58"; c.fillRect(0, 0, w, w); for (let i = 0; i < 300; i++) { c.fillStyle = i % 2 ? "#52565f" : "#43474f"; c.fillRect((i * 73) % w, (i * 151) % w, 4, 4); } }, rx, ry);
  const tileT = (rx, ry) => tex(256, 256, (c, w) => { c.fillStyle = "#d9c9b0"; c.fillRect(0, 0, w, w); c.strokeStyle = "#bfae94"; c.lineWidth = 6; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); for (let j = 0; j < 4; j++) { const x = j * 64 + (i % 2) * 32; c.beginPath(); c.moveTo(x, i * 64); c.lineTo(x, i * 64 + 64); c.stroke(); } } }, rx, ry);
  const box = (w, h, d, c, x, yy, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plastic({ color: c })); m.position.set(x, yy, z); m.receiveShadow = true; m.userData.nd = "world"; scene.add(m); };
  // a road segment along z (dir "z") or along x ("x") with curbs, sidewalks and centre dashes
  function road(dir, a, b) {
    const len = Math.abs(b - a), mid = (a + b) / 2;
    if (dir === "z") { plane(scene, 16, len, asphalt(4, len / 16), X, 0.01, mid); for (const s of [-1, 1]) { slab(scene, 9, 0.5, len, tileT(3, len / 9), X + s * 12.5, 0.25, mid); box(0.6, 0.6, len, "#a9adb5", X + s * 8.1, 0.3, mid); }
      for (let z = Math.min(a, b) + 3; z < Math.max(a, b) - 3; z += 9) box(0.5, 0.04, 4.5, "#f4f1e4", X, 0.03, z); }
    else { plane(scene, len, 16, asphalt(len / 16, 4), mid, 0.01, CZ); for (const s of [-1, 1]) { slab(scene, len, 0.5, 9, tileT(len / 9, 3), mid, 0.25, CZ + s * 12.5); box(len, 0.6, 0.6, "#a9adb5", mid, 0.3, CZ + s * 8.1); }
      for (let x = Math.min(a, b) + 3; x < Math.max(a, b) - 3; x += 9) box(4.5, 0.04, 0.5, "#f4f1e4", x, 0.03, CZ); }
  }
  road("z", CZ + Q, 40); road("z", -200, CZ - Q); road("x", X + Q, X + 160); road("x", X - 160, X - Q);
  // crossings where each road meets the square
  for (let i = 0; i < 7; i++) { box(1.4, 0.05, 5, "#f4f1e4", X - 6 + i * 2, 0.03, CZ + Q + 4); box(1.4, 0.05, 5, "#f4f1e4", X - 6 + i * 2, 0.03, CZ - Q - 4); box(5, 0.05, 1.4, "#f4f1e4", X + Q + 4, 0.03, CZ - 6 + i * 2); box(5, 0.05, 1.4, "#f4f1e4", X - Q - 4, 0.03, CZ - 6 + i * 2); }
  // the square: cobbles, raised to sidewalk height, fountain in the middle
  const cobble = tex(512, 512, (c, w) => { c.fillStyle = "#8f8a82"; c.fillRect(0, 0, w, w); for (let i = 0; i < 160; i++) { const x = (i * 131) % w, yy = (i * 211) % w; c.fillStyle = ["#b8b0a3", "#a9a194", "#c4bcae"][i % 3]; c.beginPath(); c.ellipse(x, yy, 22 + (i % 3) * 4, 16, (i % 5) * 0.4, 0, 7); c.fill(); } }, 5, 5);
  slab(scene, 2 * Q + 18, 0.5, 2 * Q + 18, cobble, X, 0.25, CZ);
  put(scene, P.fountain(), X, y, CZ);
  const lamps = [];
  for (const [dx, dz] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) { lamps.push(put(scene, P.lampPost(), X + dx, y, CZ + dz)); put(scene, P.tree(0.8), X + dx * 1.45, y, CZ + dz * 1.45); }
  for (const [dx, dz, ry] of [[-10, 0, Math.PI / 2], [10, 0, -Math.PI / 2], [0, -10, 0], [0, 10, Math.PI]]) put(scene, P.bench(), X + dx, y, CZ + dz, ry);
  for (const [dx, dz, ry] of [[-6, -26, 0], [6, 26, Math.PI]]) put(scene, P.planter(), X + dx * 2.2, y, CZ + dz, ry);
  put(scene, P.streetSign("MAIN ST", "PARK AVE"), X + 9, y, CZ + 27);
  put(scene, P.townHall("11:59"), X + 42, 0, CZ - 33);
  // SOUTH: shop street (z CZ+22 .. 40)
  for (const [nm, b, aw, sc, s, z] of [["CAFE", "#f2dcb3", ["#3fbf5f", "#ffffff"], "#7b4a2e", -1, 28], ["PIZZA", "#f4c9b0", ["#e2453c", "#ffffff"], "#c0392b", -1, 13], ["BOOKS", "#c9d8ea", ["#2f6fd6", "#ffffff"], "#2c3550", 1, 28], ["TOYS", "#f6e3a8", ["#7b5ac9", "#ffffff"], "#5a3f9a", 1, 13]])
    put(scene, P.shop(nm, b, aw, sc), X + s * 23, 0, z, -s * Math.PI / 2);
  lamps.push(put(scene, P.lampPost(), X - 9.5, y, 20)); lamps.push(put(scene, P.lampPost(), X + 9.5, y, 6));
  put(scene, P.vendingMachine(), X - 15, y, 5, Math.PI / 2); put(scene, P.hydrant(), X - 9.8, y, 32); put(scene, P.trashBin(), X + 9.8, y, 20);
  put(scene, P.bike("#3fbf9f"), X + 14, y, 21, 0.3); put(scene, P.busStop(), X + 13, y, -2.5, -Math.PI / 2); put(scene, P.trafficLight(), X + 9.2, y, CZ + 30, Math.PI);
  put(scene, P.car("#e2453c"), X + 4, 0, 18, Math.PI); put(scene, P.car("#2f6fd6"), X - 4, 0, 30);
  // NORTH: residential lane (z -200 .. CZ-22): houses with fences, mailboxes, yard trees
  const hc = [["#f4e7d0", "#c9483f"], ["#e8f0d8", "#3f6fb5"], ["#f6d9e0", "#7b4a2e"], ["#dfe8f4", "#c9483f"]];
  [-104, -126, -148, -170].forEach((z, i) => { for (const s of [-1, 1]) { const k = (i + (s > 0 ? 2 : 0)) % 4;
    put(scene, P.house(...hc[k]), X + s * 27, 0, z, -s * Math.PI / 2);
    put(scene, P.fence(8), X + s * 17.2, y, z - 6, Math.PI / 2); put(scene, P.fence(8), X + s * 17.2, y, z + 6, Math.PI / 2);
    put(scene, P.mailbox(), X + s * 16.6, y, z + 1.5, -s * Math.PI / 2);
    if ((i + s) % 2) put(scene, P.tree(0.9), X + s * 36, 0, z + 8); else put(scene, P.bush(1), X + s * 20, 0, z - 9); } });
  for (const z of [-96, -140, -184]) { lamps.push(put(scene, P.lampPost(), X - 9.5, y, z)); lamps.push(put(scene, P.lampPost(), X + 9.5, y, z - 22)); }
  put(scene, P.car("#3fbf5f"), X + 4, 0, -132, Math.PI);
  // WEST: park (north of the road) + houses (south of the road)
  const PX = X - 70, PZ = CZ - 38;
  put(scene, P.pond(10), PX, 0, PZ); put(scene, P.swingSet(), PX - 30, 0, PZ + 6, 0.2); put(scene, P.slide(), PX - 30, 0, PZ - 10, -0.5);
  for (const [dx, dz, ry] of [[14, 4, -1.2], [-4, 15, Math.PI]]) put(scene, P.bench(), PX + dx, 0, PZ + dz, ry);
  for (const [dx, dz, s] of [[22, -12, 1.1], [-14, -18, 1.0], [10, -24, 1.2], [-44, -2, 1.0], [-50, -22, 1.1], [30, 10, 0.9]]) put(scene, P.tree(s), PX + dx, 0, PZ + dz);
  for (const [dx, dz] of [[-10, 12], [12, 12], [-36, -20], [26, -4]]) put(scene, P.flowers(9), PX + dx, 0, PZ + dz);
  for (const [dx, dz] of [[18, 14], [-22, 8], [6, -18]]) put(scene, P.bush(1), PX + dx, 0, PZ + dz);
  for (const [dx, dz, s] of [[-18, -6, 1], [16, -16, 0.8]]) put(scene, P.rock(s), PX + dx, 0, PZ + dz);
  for (let i = 0; i < 30; i++) put(scene, P.grass(12), PX - 50 + (i * 37) % 90, 0, PZ - 28 + (i * 23) % 44);
  lamps.push(put(scene, P.lampPost(), X - 44, y, CZ - 9.5)); lamps.push(put(scene, P.lampPost(), X - 90, y, CZ - 9.5));
  [-46, -72, -98, -124].forEach((x, i) => { put(scene, P.house(...hc[(i + 1) % 4]), X + x, 0, CZ + 27, Math.PI); put(scene, P.fence(8), X + x - 6, y, CZ + 17.2); put(scene, P.fence(8), X + x + 6, y, CZ + 17.2); });
  // EAST: gas station (south) + town hall (north, by the square)
  put(scene, P.gasStation(), X + 50, 0, CZ + 26, Math.PI);
  put(scene, P.car("#f0c23a"), X + 47, 0, CZ + 26, Math.PI / 2); put(scene, P.hedge(8), X + 72, y, CZ + 17.5);
  [82, 108, 134].forEach((x, i) => put(scene, P.house(...hc[i % 4]), X + x, 0, CZ + 28, Math.PI));
  [74, 100, 126].forEach((x) => put(scene, P.tree(1.0), X + x, 0, CZ - 24));
  put(scene, P.powerPole(), X + 66, y, CZ - 9.6); put(scene, P.powerPole(), X + 110, y, CZ - 9.6);
  lamps.push(put(scene, P.lampPost(), X + 88, y, CZ + 9.5));
  // edge of the world: forest ring, hills, mountains
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r = 210 + (i % 3) * 18; put(scene, i % 3 ? P.pine(1.4 + (i % 4) * 0.2) : P.tree(1.3), X + Math.cos(a) * r, 0, CZ + Math.sin(a) * r); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + 0.2; put(scene, P.hill(1.4 + (i % 3) * 0.3), X + Math.cos(a) * 270, 0, CZ + Math.sin(a) * 270, a); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + 0.5; put(scene, P.mountain(1.4 + (i % 3) * 0.35), X + Math.cos(a) * 400, 0, CZ + Math.sin(a) * 400); }
  for (const g of lamps) { const L2 = new THREE.PointLight(0xffc979, 0, 40, 1.6); L2.position.set(g.position.x, g.position.y + 11.4, g.position.z); scene.add(L2); SHOW.lamps.push(L2); }
  SHOW.CZ = CZ;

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
