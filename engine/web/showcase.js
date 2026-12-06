// Prop showcase sets (for the owner's review): a street at x=-4000 and a room at x=-5000. Every prop in props.js appears.
import * as THREE from "./three.module.js";
import * as P from "./props.js";
import { plastic, ctex } from "./blocky.js";
import { buildDetail } from "./detail.js";   // the town detail pass (owner, 6 Dec 2026): additive only

export const SHOW = { SX: -4000, RX: -5000, lamps: [], room: [] };
const tex = (w, h, draw, rx = 1, ry = 1) => { const t = ctex(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
function put(scene, g, x, y, z, ry = 0, s = 1) { g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); scene.add(g); return g; }
function plane(scene, w, d, map, x, y, z, rough = 0.8) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), plastic({ map, roughness: rough })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; m.userData.nd = "world"; m.userData.ground = true; scene.add(m); return m; }
function slab(scene, w, h, d, map, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plastic({ map, roughness: 0.8 })); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = true; m.userData.nd = "world"; if (h < 1) m.userData.ground = true; scene.add(m); return m; }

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
  const cobble = tex(512, 512, (c, w) => { c.fillStyle = "#8f8a82"; c.fillRect(0, 0, w, w); for (let i = 0; i < 160; i++) { const x = (i * 131) % w, yy = (i * 211) % w; c.fillStyle = ["#b8b0a3", "#a9a194", "#c4bcae"][i % 3]; c.beginPath(); c.ellipse(x, yy, 22 + (i % 3) * 4, 16, (i % 5) * 0.4, 0, 7); c.fill(); } }, 3, 3);
  // ---- roads: one N-S main street and one E-W avenue crossing in a real intersection
  plane(scene, 16, 270, asphalt(4, 17), X, 0.01, -80); plane(scene, 340, 16, asphalt(21, 4), X, 0.013, CZ);
  const yel = "#f0c23a";   // double yellow centre lines
  for (const d of [-0.35, 0.35]) { box(0.25, 0.04, 36, yel, X + d, 0.03, CZ + 32); box(0.25, 0.04, 136, yel, X + d, 0.03, -142);
    box(156, 0.04, 0.25, yel, X + 92, 0.03, CZ + d); box(156, 0.04, 0.25, yel, X - 92, 0.03, CZ + d); }
  const walk = (x0, x1, z0, z1) => { const w = Math.abs(x1 - x0), d = Math.abs(z1 - z0); slab(scene, w, 0.5, d, tileT(w / 9, d / 9), (x0 + x1) / 2, 0.25, (z0 + z1) / 2); };
  for (const s2 of [-1, 1]) { walk(X + s2 * 8, X + s2 * 17, CZ + 8, 50); if (s2 < 0) walk(X - 8, X - 17, -210, CZ - 8); else { walk(X + 8, X + 17, -210, -156); walk(X + 8, X + 17, -140, CZ - 8); } walk(X + 8, X + 170, CZ + s2 * 8, CZ + s2 * 17); walk(X - 170, X - 8, CZ + s2 * 8, CZ + s2 * 17);
    box(0.6, 0.6, 42, "#a9adb5", X + s2 * 8.1, 0.3, CZ + 29); if (s2 < 0) box(0.6, 0.6, 142, "#a9adb5", X - 8.1, 0.3, -139); else { box(0.6, 0.6, 54, "#a9adb5", X + 8.1, 0.3, -183); box(0.6, 0.6, 72, "#a9adb5", X + 8.1, 0.3, -104); } box(162, 0.6, 0.6, "#a9adb5", X + 89, 0.3, CZ + s2 * 8.1); box(162, 0.6, 0.6, "#a9adb5", X - 89, 0.3, CZ + s2 * 8.1); }
  for (let i = 0; i < 7; i++) { box(1.4, 0.05, 4.5, "#f4f1e4", X - 6 + i * 2, 0.03, CZ + 11.5); box(1.4, 0.05, 4.5, "#f4f1e4", X - 6 + i * 2, 0.03, CZ - 11.5); box(4.5, 0.05, 1.4, "#f4f1e4", X + 11.5, 0.03, CZ - 6 + i * 2); box(4.5, 0.05, 1.4, "#f4f1e4", X - 11.5, 0.03, CZ - 6 + i * 2); }
  for (const s2 of [-1, 1]) { box(16, 0.05, 0.6, "#f4f1e4", X, 0.03, CZ + s2 * 14.2); box(0.6, 0.05, 16, "#f4f1e4", X + s2 * 14.2, 0.03, CZ); }
  put(scene, P.trafficLight(), X + 10, y, CZ + 10, Math.PI); put(scene, P.trafficLight(), X - 10, y, CZ - 10, 0);
  put(scene, P.streetSign("MAIN ST", "PARK AVE"), X - 10.5, y, CZ + 10.5);
  const lamps = [];
  const hc = [["#f4e7d0", "#c9483f"], ["#e8f0d8", "#3f6fb5"], ["#f6d9e0", "#7b4a2e"], ["#dfe8f4", "#c9483f"], ["#f6ecc0", "#3f8f5a"]];
  const cars = ["#e2453c", null, null, "#2f6fd6", null, null];   // owner 2 Dec 2026: fewer parked cars outside houses
  // ---- SOUTH: shop street
  [["CAFE", "#f2dcb3", ["#3fbf5f", "#ffffff"], "#7b4a2e", -32], ["PIZZA", "#f4c9b0", ["#e2453c", "#ffffff"], "#c0392b", -18], ["BOOKS", "#c9d8ea", ["#2f6fd6", "#ffffff"], "#2c3550", 10], ["TOYS", "#f6e3a8", ["#7b5ac9", "#ffffff"], "#5a3f9a", 24]]
    .forEach(([nm, b2, aw, sc, z]) => put(scene, P.shop(nm, b2, aw, sc), X - 23, 0, z, Math.PI / 2));
  put(scene, P.bakery(), X - 23, 0, -4, Math.PI / 2); put(scene, P.supermarket(), X + 26, 0, -24, -Math.PI / 2);
  put(scene, P.shop("ARCADE", "#dcd0f4", ["#f0b429", "#ffffff"], "#7b5ac9"), X + 23, 0, 2, -Math.PI / 2); put(scene, P.shop("FLOWERS", "#e8f4dc", ["#ff6b8a", "#ffffff"], "#3f8f5a"), X + 23, 0, 16, -Math.PI / 2);
  put(scene, P.houseLot(...hc[2], "#3fbf5f"), X + 30, 0, 36, -Math.PI / 2); put(scene, P.houseLot(...hc[0]), X - 30, 0, 40, Math.PI / 2);
  for (const z of [-26, 4, 34]) lamps.push(put(scene, P.lampPost(), X - 9.5, y, z)); for (const z of [-40, -10, 26]) lamps.push(put(scene, P.lampPost(), X + 9.5, y, z));
  put(scene, P.vendingMachine(), X - 15, y, -11, Math.PI / 2); put(scene, P.hydrant(), X - 9.8, y, 18); put(scene, P.trashBin(), X + 9.8, y, -3);
  put(scene, P.bike("#3fbf9f"), X - 14, y, 3.5, 0.3); put(scene, P.busStop(), X + 12.2, y, 9, -Math.PI / 2); put(scene, P.benchS(), X - 14, y, 17, Math.PI / 2);
  put(scene, P.car("#2f6fd6"), X - 4, 0, 24);
  // ---- NORTH: houses with garages + driveways
  [-88, -112, -136, -160, -184].forEach((z, i) => { for (const s2 of [-1, 1]) { if (s2 > 0 && (z === -88 || z === -136 || z === -160)) continue; /* owner OK 2 Dec 2026: no house inside the town hall */ const k = (i * 2 + (s2 > 0 ? 1 : 0));
    put(scene, P.houseLot(...hc[k % 5], cars[k % 6]), X + s2 * 30, 0, z, -s2 * Math.PI / 2);
    put(scene, P.mailbox(), X + s2 * 15.6, y, z - 6, -s2 * Math.PI / 2); const tz = z === -88 ? z + 4 : z + 9;   // trees clear of the hedge, town hall + side-street houses
    if (s2 < 0 && Math.hypot(X + s2 * 44 - (X - 55), tz - (CZ - 48)) > 20) put(scene, P.tree(0.85), X + s2 * 44, 0, tz); } });
  put(scene, P.tree(0.85), X + 44, 0, -79);
  for (const z of [-100, -148, -196]) { lamps.push(put(scene, P.lampPost(), X - 9.5, y, z)); lamps.push(put(scene, P.lampPost(), X + 9.5, y, z + 24)); }
  // ---- WEST (north side): the park. Fountain plaza set back from the road, a stone path leads in from the sidewalk.
  const FX = X - 55, FZ = CZ - 48;
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 0.3, 40), plastic({ map: cobble, roughness: 0.85 })); plaza.position.set(FX, 0.15, FZ); plaza.userData.ground = true; plaza.receiveShadow = true; plaza.userData.nd = "world"; scene.add(plaza);
  put(scene, P.fountain(), FX, 0.3, FZ, 0, 0.85);
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; put(scene, P.benchS(), FX + Math.cos(a) * 9.5, 0.3, FZ + Math.sin(a) * 9.5, -a - Math.PI / 2); lamps.push(put(scene, P.lampPost(), FX + Math.cos(a + 0.4) * 11.5, 0.3, FZ + Math.sin(a + 0.4) * 11.5)); }
  put(scene, P.stonePath(19, 3.2), FX, 0, CZ - 26.5);
  put(scene, P.stonePath(26, 2.6), FX - 26, 0, FZ, Math.PI / 2);
  for (const [x0, x1] of [[X - 16, FX + 2.5], [FX - 2.5, X - 160]]) { const len = Math.abs(x1 - x0); put(scene, P.hedge(len), (x0 + x1) / 2, 0, CZ - 18.2); }
  put(scene, P.gazebo(), X - 100, 0, FZ - 2); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; put(scene, P.flowers(9), X - 100 + Math.cos(a) * 10, 0, FZ - 2 + Math.sin(a) * 10); } put(scene, P.swingSet(), X - 132, 0, FZ + 8, 0.3); put(scene, P.slide(), X - 140, 0, FZ - 12, -0.6);
  for (const [dx, dz, s3] of [[-28, -21, 1.1], [10, -30, 1.0], [10, 16, 1.2], [-62, -30, 1.0], [-90, 0, 1.1], [-30, -40, 1.2], [8, -46, 1.0], [-100, -30, 1.2]]) put(scene, P.tree(s3), FX + dx, 0, FZ + dz);
  for (const [dx, dz] of [[-16, 10], [17, 12], [-60, -14], [-36, 6]]) put(scene, P.flowers(9), FX + dx, 0, FZ + dz);
  for (const [dx, dz] of [[12, -12], [-24, -6], [-80, -12]]) put(scene, P.bush(1), FX + dx, 0, FZ + dz);
  for (const [dx, dz, s3] of [[-32, -14, 1], [-58, 8, 0.8]]) put(scene, P.rock(s3), FX + dx, 0, FZ + dz);
  for (let i = 0; i < 40; i++) { const gx = X - 150 + (i * 37) % 130, gz = CZ - 24 - (i * 23) % 50; if (Math.hypot(gx - (X - 100), gz - (FZ - 2)) < 8) continue; put(scene, P.grass(12), gx, 0, gz); }
  // ---- WEST (south side): school + houses
  put(scene, P.school(), X - 52, 0, CZ + 32, Math.PI);
  [-100, -124, -148].forEach((x, i) => put(scene, P.houseLot(...hc[(i + 3) % 5], cars[(i + 2) % 6]), X + x, 0, CZ + 32, Math.PI));
  for (const x of [-30, -80, -130]) lamps.push(put(scene, P.lampPost(), X + x, y, CZ + 9.5));
  // ---- EAST: town hall + hospital (north side), gas station + houses (south side)
  put(scene, P.townHall("11:59"), X + 42, 0, CZ - 35); put(scene, P.hospital(), X + 88, 0, CZ - 33);
  put(scene, P.houseLot(...hc[4], "#e2453c"), X + 128, 0, CZ - 32); put(scene, P.houseLot(...hc[1]), X + 152, 0, CZ - 32);
  put(scene, P.gasStation(), X + 44, 0, CZ + 26, Math.PI); put(scene, P.car("#f0c23a"), X + 58.5, 0, CZ + 26, Math.PI / 2);
  [84, 108, 132, 156].forEach((x, i) => put(scene, P.houseLot(...hc[i % 5], cars[(i + 3) % 6]), X + x, 0, CZ + 32, Math.PI));
  for (const x of [30, 70, 110, 150]) lamps.push(put(scene, P.lampPost(), X + x, y, CZ - 9.5));
  put(scene, P.powerPole(), X + 64, y, CZ + 9.6); put(scene, P.powerPole(), X + 120, y, CZ + 9.6);
  // ---- parking lots, sports field, water tower, lake
  put(scene, P.parkingLot(30, 22, 8, [1, 2, 5, 6]), X + 52, 0, -6, Math.PI / 2 * 0); put(scene, P.parkingLot(30, 20, 8, [0, 3, 4]), X + 88, 0, -118);
  put(scene, P.sportsField(38, 26), X - 56, 0, 0, Math.PI);
  put(scene, P.waterTower(), X - 70, 0, -122); put(scene, P.lake(40, 26), X - 100, 0, -172);
  // ---- east side street (z = ES): more houses
  const ES = -148; plane(scene, 152, 16, asphalt(10, 1), X + 84, 0.011, ES);
  for (const d of [-0.35, 0.35]) box(150, 0.04, 0.25, yel, X + 86, 0.03, ES + d);
  for (const s2 of [-1, 1]) { walk(X + 8, X + 160, ES + s2 * 8, ES + s2 * 17); box(152, 0.6, 0.6, "#a9adb5", X + 84, 0.3, ES + s2 * 8.1); }
  for (let i = 0; i < 7; i++) box(4.5, 0.05, 1.4, "#f4f1e4", X + 12.5, 0.03, ES - 6 + i * 2); box(0.6, 0.05, 8, "#f4f1e4", X + 15.5, 0.03, ES + 4);
  [46, 68, 92, 116, 140].forEach((x, i) => put(scene, P.houseLot(...hc[i % 5], cars[(i + 1) % 6]), X + x, 0, ES - 32));
  [46, 116, 140].forEach((x, i) => put(scene, P.houseLot(...hc[(i + 2) % 5], cars[(i + 4) % 6]), X + x, 0, ES + 32, Math.PI));
  for (const x of [30, 80, 130]) lamps.push(put(scene, P.lampPost(), X + x, y, ES - 9.5));
  // ---- SOUTH district: main street continues to a second avenue (z = S2): police, fire station, flats, houses
  const S2 = 100; plane(scene, 16, 120, asphalt(4, 8), X, 0.012, 110); plane(scene, 340, 16, asphalt(21, 1), X, 0.014, S2);
  for (const d of [-0.35, 0.35]) { box(0.25, 0.04, 34, yel, X + d, 0.03, 69); box(0.25, 0.04, 56, yel, X + d, 0.03, 142); box(156, 0.04, 0.25, yel, X + 92, 0.03, S2 + d); box(156, 0.04, 0.25, yel, X - 92, 0.03, S2 + d); }
  for (const s2 of [-1, 1]) { walk(X + s2 * 8, X + s2 * 17, 50, S2 - 8); walk(X + s2 * 8, X + s2 * 17, S2 + 8, 170); walk(X + 8, X + 170, S2 + s2 * 8, S2 + s2 * 17); walk(X - 170, X - 8, S2 + s2 * 8, S2 + s2 * 17);
    box(0.6, 0.6, 34, "#a9adb5", X + s2 * 8.1, 0.3, 75); box(0.6, 0.6, 62, "#a9adb5", X + s2 * 8.1, 0.3, 139); box(162, 0.6, 0.6, "#a9adb5", X + 89, 0.3, S2 + s2 * 8.1); box(162, 0.6, 0.6, "#a9adb5", X - 89, 0.3, S2 + s2 * 8.1); }
  for (let i = 0; i < 7; i++) { box(1.4, 0.05, 4.5, "#f4f1e4", X - 6 + i * 2, 0.03, S2 + 11.5); box(1.4, 0.05, 4.5, "#f4f1e4", X - 6 + i * 2, 0.03, S2 - 11.5); box(4.5, 0.05, 1.4, "#f4f1e4", X + 11.5, 0.03, S2 - 6 + i * 2); box(4.5, 0.05, 1.4, "#f4f1e4", X - 11.5, 0.03, S2 - 6 + i * 2); }
  put(scene, P.trafficLight(), X + 10, y, S2 + 10, Math.PI); put(scene, P.trafficLight(), X - 10, y, S2 - 10, 0); put(scene, P.streetSign("MAIN ST", "OAK AVE"), X + 10.5, y, S2 - 10.5);
  put(scene, P.fireStation(), X - 36, 0, S2 - 33); put(scene, P.policeStation(), X + 36, 0, S2 - 32);
  put(scene, P.apartments("#e9d6c0", 5), X - 32, 0, S2 + 30, Math.PI); put(scene, P.apartments("#d6e2ec", 6), X + 32, 0, S2 + 30, Math.PI);
  [64, 88, 112, 136, 160].forEach((x, i) => { for (const s2 of [-1, 1]) { put(scene, P.houseLot(...hc[(i + (s2 > 0 ? 1 : 3)) % 5], cars[(i + (s2 > 0 ? 0 : 3)) % 6]), X + s2 * x, 0, S2 - 32);
    put(scene, P.houseLot(...hc[(i + (s2 > 0 ? 4 : 2)) % 5], cars[(i + (s2 > 0 ? 5 : 1)) % 6]), X + s2 * x, 0, S2 + 32, Math.PI); } });
  for (const z of [154]) for (const s2 of [-1, 1]) put(scene, P.houseLot(   // (z 130 removed: it sat inside the apartments)
    ...hc[(z / 2 + s2 + 5) % 5 | 0], cars[(z + s2 + 6) % 6]), X + s2 * 30, 0, z, -s2 * Math.PI / 2);
  for (const x of [-140, -100, -60, 60, 100, 140]) lamps.push(put(scene, P.lampPost(), X + x, y, S2 - 9.5)); for (const z of [70, 130, 160]) lamps.push(put(scene, P.lampPost(), X - 9.5, y, z));
  for (const [dx, dz] of [[-150, 40], [-120, 50], [150, 40], [124, 45], [-80, 140], [90, 145], [-150, 150], [150, 155]]) put(scene, P.tree(1.0 + (dx % 3) * 0.1), X + dx, 0, dz);
  // groves filling the open land between the town and the forest ring
  for (let i = 0; i < 90; i++) { const a = i * 2.399, r = 195 + (i * 37) % 90, gx = Math.cos(a) * r, gz = CZ + Math.sin(a) * r + 40;
    if (Math.abs(gx) < 182 && gz > -222 && gz < 182) continue; put(scene, i % 3 ? P.tree(1.0 + (i % 4) * 0.15) : P.pine(1.2 + (i % 3) * 0.2), X + gx, 0, gz); }
  // edge of the world: forest ring, hills, mountains
  for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2, r = 300 + (i % 3) * 18; put(scene, i % 3 ? P.pine(1.4 + (i % 4) * 0.2) : P.tree(1.3), X + Math.cos(a) * r, 0, CZ + Math.sin(a) * r); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + 0.2; put(scene, P.hill(1.4 + (i % 3) * 0.3), X + Math.cos(a) * 370, 0, CZ + Math.sin(a) * 370, a); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + 0.5; put(scene, P.mountain(1.4 + (i % 3) * 0.35), X + Math.cos(a) * 470, 0, CZ + Math.sin(a) * 470); }
  buildDetail(scene, lamps, X, CZ);   // street clutter, signs, flyers, festoon lights, park life (engine/web/detail.js)
  for (const g of lamps) { const L2 = new THREE.PointLight(0xffc979, 0, 40, 1.6); L2.position.set(g.position.x, g.position.y + 11.4, g.position.z); scene.add(L2); SHOW.lamps.push(L2); }
  SHOW.CZ = CZ; SHOW.scene = scene;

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
  put(scene, P.curtains("#d9b48a", 8.6, 7.6), RX - 7, 6.6, -13.3);
  put(scene, P.bedS("#2f6fd6"), RX + 9.5, 0, -6.2);
  put(scene, P.nightstandS(), RX + 4.3, 0, -11.6);
  put(scene, P.wardrobe(), RX + 13.4, 0, 10, -Math.PI / 2);
  put(scene, P.deskS(), RX - 12.5, 0, -3, Math.PI / 2); put(scene, P.chairS(), RX - 9.6, 0, -2.6, -Math.PI / 2 + 0.3);
  put(scene, P.bookshelf(), RX + 0.0, 0, -12.8);
  put(scene, P.rug("#e2453c"), RX - 2, 0, 1);
  put(scene, P.sofaS("#4a5a6a"), RX - 2, 0, 10, Math.PI); put(scene, P.coffeeTableS(), RX - 2, 0, 3.6);
  put(scene, P.tvUnitS(), RX - 15, 0, 9, Math.PI / 2);
  put(scene, P.plant(true), RX + 3.4, 0, 1.5); put(scene, P.plant(false), RX - 11.9, 3.17, -4.7);
  for (const [dx, dy, c] of [[2.5, 11, "#3f8fd8"], [6.0, 10.6, "#ff8a3d"]]) put(scene, P.frame(c), RX + dx, dy, -13.85);
  put(scene, P.ceilingLight(), RX - 1, 18, -1);
  put(scene, P.toyCar("#f0c23a"), RX + 1, 0, 5, 0.6); put(scene, P.toyCar("#2f6fd6"), RX + 2.3, 0, 6.4, -0.9);
  for (const [dx, dy, dz, c, i] of [[-1, 15.5, -1, 0xffd9a0, 55], [3.9, 5.6, -11.8, 0xffc27a, 22], [-7, 11, -10, 0x7f9fff, 10]]) { const l = new THREE.PointLight(c, 0, 45, 1.4); l.position.set(RX + dx, dy, dz); l.userData.on = i; scene.add(l); SHOW.room.push(l); }
}
