// Indoor sets at real scale (1 m = 3.1 units, doors 6.8, Patch 5.3): Patch's upstairs hallway + bathroom (x = -6000)
// and the Developer's office (x = -7000). Built for EU v1.01 (re-shoot). Lights start at 0; a shot turns them on via SETS.
import * as THREE from "./three.module.js";
import { plastic, roundedBoxGeo, ctex } from "./blocky.js";
import * as P from "./props.js";

export const SETS = { HX: -6000, DX: -7000, hall: [], dev: [], leds: [] };
const M = new Map();
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!M.has(k)) M.set(k, plastic({ color: c, ...o })); return M.get(k); };
const glow = (c, i = 1.2) => mat(c, { emissive: c, emissiveIntensity: i, roughness: 0.4 });
const rep = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };

export function buildSets(scene, W) {
  const add = (geo, m, x, y, z, ry = 0, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = cast; o.receiveShadow = true; o.userData.nd = "world"; scene.add(o); return o; };
  const box = (w, h, d, c, x, y, z, r = 0.05, ry = 0, cast = true) => add(roundedBoxGeo(w, h, d, r), typeof c === "string" ? mat(c) : c, x, y, z, ry, cast);
  const slab = (w, h, d, m, x, y, z, cast = false) => add(new THREE.BoxGeometry(w, h, d), m, x, y, z, 0, cast);
  const cyl = (rt, rb, h, c, x, y, z, seg = 20, rx = 0, rz = 0) => { const o = add(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === "string" ? mat(c) : c, x, y, z); o.rotation.x = rx; o.rotation.z = rz; return o; };
  const sph = (r, c, x, y, z, s = [1, 1, 1]) => { const o = add(new THREE.SphereGeometry(r, 24, 16), typeof c === "string" ? mat(c) : c, x, y, z); o.scale.set(...s); return o; };
  const put = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; scene.add(g); return g; };
  const light = (arr, col, x, y, z, on, dist = 30, decay = 1.4) => { const l = new THREE.PointLight(col, 0, dist, decay); l.position.set(x, y, z); l.userData.on = on; scene.add(l); arr.push(l); return l; };
  const planks = (base) => rep(ctex(512, 512, (c, w) => { const cols = base; for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(0, i * 64, w, 64); c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(0, i * 64, w, 3); c.fillRect(((i * 173) % 400) + 40, i * 64, 3, 64); c.fillStyle = "rgba(255,255,255,0.05)"; c.fillRect(0, i * 64 + 8, w, 6); } }), 5, 3);
  // a framed door: panel with 4 recessed panels + knob; hinge at local x = 0, panel extends to +x
  const door = (col, w = 3.0, h = 6.6) => { const g = new THREE.Group(), m = mat(col);
    const a = (geo, mm, x, y, z) => { const o = new THREE.Mesh(geo, mm); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; g.add(o); };
    a(roundedBoxGeo(w, h, 0.22, 0.04), m, w / 2, h / 2, 0);
    for (const [px, py, ph] of [[0.27, 0.72, 2.2], [0.73, 0.72, 2.2], [0.27, 0.28, 2.6], [0.73, 0.28, 2.6]]) for (const s of [-1, 1]) a(roundedBoxGeo(w * 0.36, ph, 0.08, 0.04), mat(col, { roughness: 0.5 }), w * px, h * py - (py > 0.5 ? 0 : 0.1), s * 0.13);
    for (const s of [-1, 1]) { a(new THREE.SphereGeometry(0.17, 16, 12), mat("#d9b25a", { roughness: 0.25, metalness: 0.6 }), w - 0.35, 3.2, s * 0.3); a(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 16), mat("#d9b25a", { roughness: 0.25, metalness: 0.6 }), w - 0.35, 3.2, s * 0.14); }
    return g; };
  const trim = (x, z, w = 3.2, h = 6.8, c = "#fbf8f1") => { box(0.35, h + 0.2, 0.4, c, x - w / 2 - 0.17, (h + 0.2) / 2, z, 0.04); box(0.35, h + 0.2, 0.4, c, x + w / 2 + 0.17, (h + 0.2) / 2, z, 0.04); box(w + 0.9, 0.4, 0.45, c, x, h + 0.2, z, 0.05); };

  // ======================= HALLWAY + BATHROOM (HX). Hall: x -20..20, z -6.5..14, ceiling 10. Bathroom behind the doorway (x -1.6..1.6).
  const HX = SETS.HX, WZ = -6.5, CH = 10;
  slab(40, 0.5, 21, plastic({ map: planks(["#a8744a", "#b5814f", "#9c6a42", "#b07a4b"]), roughness: 0.5 }), HX, -0.25, 4);
  slab(40, 0.4, 21, mat("#f6f1e6"), HX, CH + 0.2, 4);
  const paper = rep(ctex(256, 256, (c, w) => { c.fillStyle = "#cfdcc8"; c.fillRect(0, 0, w, w); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#c3d2bc" : "#d8e3d2"; c.fillRect(i * 32, 0, 16, w); } c.fillStyle = "rgba(255,255,255,0.35)"; for (let y = 16; y < w; y += 64) for (let x = 8; x < w; x += 32) { c.beginPath(); c.arc(x + ((y / 64) % 2) * 16, y, 3, 0, 7); c.fill(); } }), 6, 2);
  const wallM = plastic({ map: paper, roughness: 0.85 });
  // back wall in 3 pieces around the doorway, side walls
  slab(18.4, CH, 0.6, wallM, HX - 10.8, CH / 2, WZ); slab(18.4, CH, 0.6, wallM, HX + 10.8, CH / 2, WZ); slab(3.2, CH - 6.8, 0.6, wallM, HX, 6.8 + (CH - 6.8) / 2, WZ);
  for (const s of [-1, 1]) slab(0.6, CH, 21, wallM, HX + s * 20, CH / 2, 4);
  // wainscoting + chair rail + skirting on the back wall (not across the doorway)
  for (const [x0, x1] of [[-20, -2.15], [2.15, 20]]) { const w = x1 - x0, cx = HX + (x0 + x1) / 2;
    slab(w, 3.0, 0.15, mat("#fbf8f1", { roughness: 0.6 }), cx, 1.5, WZ + 0.37); box(w, 0.22, 0.3, "#fbf8f1", cx, 3.05, WZ + 0.45, 0.05); box(w, 0.55, 0.22, "#f0ebe0", cx, 0.28, WZ + 0.47, 0.04);
    for (let x = x0 + 1.2; x < x1 - 1; x += 2.4) box(1.9, 2.0, 0.08, "#f3eee3", HX + x + 0.95, 1.55, WZ + 0.46, 0.05); }
  for (const s of [-1, 1]) { box(0.22, 0.55, 21, "#f0ebe0", HX + s * 19.6, 0.28, 4, 0.04); box(0.3, 0.22, 21, "#fbf8f1", HX + s * 19.6, 3.05, 4, 0.05); }
  box(40, 0.4, 0.4, "#fbf8f1", HX, CH - 0.2, WZ + 0.45, 0.05);   // crown moulding
  // bathroom doorway: frame + open door (swung inward against the bathroom's right wall)
  trim(HX, WZ + 0.2); const bd = put(door("#fbf8f1"), HX + 1.6, 0, WZ - 0.25, Math.PI / 2 + 0.25); SETS.bathDoor = bd;
  // Patch's bedroom door (closed) on the left with a name sign, and a linen closet on the right
  trim(HX - 11, WZ + 0.2); put(door("#e8dcc8"), HX - 12.5, 0, WZ + 0.42);
  const sign = ctex(256, 128, (c, w, h) => { c.fillStyle = "#f0c23a"; c.beginPath(); c.roundRect(6, 6, w - 12, h - 12, 26); c.fill(); c.fillStyle = "#c0392b"; c.font = "bold 70px Anton, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PATCH", w / 2, h / 2 + 4); });
  add(new THREE.PlaneGeometry(1.7, 0.85), plastic({ map: sign, roughness: 0.5 }), HX - 11, 5.0, WZ + 0.7, 0, false);
  trim(HX + 12, WZ + 0.2, 3.0); put(door("#fbf8f1", 2.8), HX + 10.6, 0, WZ + 0.42);
  // hall dressing: runner, console table with lamp + plant + bowl, framed photos, sconces, switch, radiator, laundry basket
  const runner = rep(ctex(256, 64, (c, w, h) => { c.fillStyle = "#8f2f3a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#e8c27a"; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = "#2c3a5a"; for (let x = 20; x < w; x += 40) { c.beginPath(); c.moveTo(x, h / 2 - 12); c.lineTo(x + 12, h / 2); c.lineTo(x, h / 2 + 12); c.lineTo(x - 12, h / 2); c.fill(); } }), 4, 1);
  add(new THREE.BoxGeometry(30, 0.06, 3.6), plastic({ map: runner, roughness: 0.95 }), HX, 0.03, -2.6, 0, false);
  box(5.2, 0.25, 1.6, "#7b4a2e", HX + 5.6, 2.55, WZ + 1.15, 0.06); for (const dx of [-2.3, 2.3]) for (const dz of [-0.55, 0.55]) box(0.22, 2.45, 0.22, "#6e4a2e", HX + 5.6 + dx, 1.22, WZ + 1.15 + dz, 0.05);
  box(4.8, 0.15, 1.3, "#7b4a2e", HX + 5.6, 0.7, WZ + 1.15, 0.04);
  put(P.tableLamp(), HX + 7.2, 2.68, WZ + 1.1).scale.setScalar(0.8); put(P.plant(false), HX + 3.9, 2.68, WZ + 1.1).scale.setScalar(0.8);
  cyl(0.6, 0.35, 0.3, "#3f8fd8", HX + 5.5, 2.83, WZ + 1.2, 20); for (const [dx, c] of [[-0.2, "#e2453c"], [0.2, "#f0c23a"]]) sph(0.18, c, HX + 5.5 + dx, 3.0, WZ + 1.2);
  box(1.6, 0.9, 1.2, "#c9a46a", HX + 5.6, 1.15, WZ + 1.15, 0.12);   // wicker basket on the lower shelf
  for (const [x, y, c, w, h] of [[-16, 5.6, "#ff8a3d", 1.8, 2.3], [-7.2, 6.2, "#3fbf5f", 2.0, 1.6], [4.4, 6.0, "#3f8fd8", 1.6, 2.0], [6.9, 5.9, "#c45cff", 1.9, 2.5], [16, 5.6, "#f0c23a", 2.2, 1.7]]) put(P.frame(c, w, h), HX + x, y, WZ + 0.42);
  for (const x of [-5.5, 15]) { box(0.6, 0.9, 0.35, mat("#fff3d6", { emissive: "#ffd79a", emissiveIntensity: 0.9 }), HX + x, 7.3, WZ + 0.5, 0.15, 0, false); box(0.8, 0.2, 0.4, "#d9b25a", HX + x, 6.8, WZ + 0.45, 0.06); }
  box(0.45, 0.7, 0.1, "#fbf8f1", HX + 2.4, 4.1, WZ + 0.36, 0.04); box(0.12, 0.25, 0.08, "#e0dbd0", HX + 2.4, 4.1, WZ + 0.42, 0.03);
  for (let i = 0; i < 7; i++) box(0.3, 2.2, 0.35, "#f4f4f2", HX - 18 + i * 0.45, 1.6, WZ + 0.6, 0.08);   // radiator fins
  box(3.3, 0.15, 0.45, "#e6e6e4", HX - 16.65, 2.75, WZ + 0.6, 0.04);
  sph(0.25, glow("#9fd3ff", 1.4), HX - 3.2, 1.0, WZ + 0.45);   // little night light by the bathroom
  put(P.ceilingLight(), HX - 4, CH, 3); put(P.ceilingLight(), HX + 8, CH, 3);
  // bathroom: x -6..6, z -6.8..-16, tiles, vanity + mirror, bathtub, towels, mat, toilet, shelf with bottles
  const tiles = (col, line, rx, ry) => rep(ctex(128, 128, (c, w) => { c.fillStyle = col; c.fillRect(0, 0, w, w); c.strokeStyle = line; c.lineWidth = 4; c.strokeRect(0, 0, w, w); c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(8, 8, 40, 10); }), rx, ry);
  const checker = rep(ctex(128, 128, (c, w) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? "#2c3550" : "#f4f1ea"; c.fillRect(i * 32, j * 32, 32, 32); } }), 3, 2.5);
  slab(12, 0.5, 9.6, plastic({ map: checker, roughness: 0.3 }), HX, -0.25, -11.6);
  slab(12, 0.4, 9.6, mat("#ffffff"), HX, CH + 0.2, -11.6);
  const tw = plastic({ map: tiles("#e6f2f4", "#b9ccd2", 6, 5), roughness: 0.25 });
  slab(12, CH, 0.5, tw, HX, CH / 2, -16.4); for (const s of [-1, 1]) slab(0.5, CH, 9.6, tw, HX + s * 6.25, CH / 2, -11.6);
  box(3.2, 2.7, 1.8, "#7fa7b8", HX - 2.6, 1.35, -15.2, 0.1); box(3.5, 0.3, 2.0, "#f4f4f2", HX - 2.6, 2.85, -15.15, 0.08);
  cyl(0.85, 0.6, 0.25, "#ffffff", HX - 2.6, 3.02, -15.05, 24); cyl(0.12, 0.12, 0.9, "#c9ccd2", HX - 2.6, 3.4, -15.85, 12); cyl(0.09, 0.09, 0.6, "#c9ccd2", HX - 2.6, 3.8, -15.6, 12, Math.PI / 2);
  for (const dx of [-0.8, 0.8]) box(1.3, 1.0, 0.08, "#8fb7c8", HX - 2.6 + dx * 0.95, 1.6, -14.28, 0.06);
  box(3.0, 3.4, 0.2, "#d9b25a", HX - 2.6, 6.2, -16.05, 0.08); box(2.6, 3.0, 0.08, mat("#dfeaf2", { roughness: 0.03, metalness: 0.85 }), HX - 2.6, 6.2, -15.93, 0.04);
  for (const [dx, c] of [[-1.2, "#ff6b8a"], [-0.9, "#3fbf5f"]]) cyl(0.14, 0.14, 0.5, c, HX - 2.6 + dx, 3.25, -15.6, 12);
  cyl(0.22, 0.2, 0.5, "#3f8fd8", HX - 1.3, 3.25, -15.6, 16); for (const [dx, c] of [[-0.06, "#f0c23a"], [0.08, "#e2453c"]]) cyl(0.04, 0.04, 0.8, c, HX - 1.3 + dx, 3.6, -15.6, 6);
  box(4.4, 2.2, 7.6, "#ffffff", HX + 3.65, 1.1, -12.2, 0.4); box(3.6, 0.3, 6.8, "#bfe3f0", HX + 3.65, 1.9, -12.2, 0.1); cyl(0.1, 0.1, 1.2, "#c9ccd2", HX + 3.65, 2.8, -15.8, 12);
  for (const [z, c] of [[-9.4, "#ff8a3d"], [-10.6, "#3fbf9f"]]) { box(0.15, 0.15, 1.0, "#c9ccd2", HX - 5.9, 5.2, z, 0.04); box(0.18, 2.6, 0.95, mat(c, { roughness: 0.95 }), HX - 5.85, 4.0, z, 0.1); }
  box(2.6, 0.08, 1.7, mat("#7fd1c8", { roughness: 1 }), HX - 2.6, 0.04, -13.2, 0.06);
  box(1.6, 1.5, 1.2, "#ffffff", HX - 4.9, 0.75, -9.0, 0.3); box(1.5, 0.25, 2.0, "#ffffff", HX - 4.9, 1.6, -9.2, 0.2); box(1.6, 2.0, 0.7, "#ffffff", HX - 5.6, 2.2, -9.0, 0.15);
  box(0.5, 0.15, 2.4, "#f4f4f2", HX - 5.8, 7.4, -13.2, 0.04); for (const [dz, c] of [[-0.8, "#ff6b8a"], [0, "#7b5ac9"], [0.8, "#f0c23a"]]) cyl(0.2, 0.2, 0.8, c, HX - 5.75, 7.9, -13.2 + dz, 12);
  sph(0.35, "#f0c23a", HX + 3.0, 2.15, -10.2, [1, 0.8, 1.2]);   // rubber duck in the tub
  box(1.6, 0.4, 0.4, glow("#fff6e0", 1.6), HX - 2.6, 8.2, -16.0, 0.15, 0, false);
  light(SETS.hall, 0xfff1d0, HX, 8.5, -11.5, 60, 26);   // bathroom (bright, spills out)
  light(SETS.hall, 0xffcf8a, HX - 5.5, 7.4, -5.6, 10, 18); light(SETS.hall, 0xffcf8a, HX + 15, 7.4, -5.6, 10, 18);   // sconces
  light(SETS.hall, 0xffd9a0, HX + 7.2, 4.4, -5.2, 8, 12);   // console lamp
  light(SETS.hall, 0x7f9fff, HX, 8, 12, 6, 30);   // cool night fill from the stairwell side

  // ======================= DEV OFFICE (DX). x -17..17, z -14..14, ceiling 12
  const DX = SETS.DX, DC = 12;
  const carpet = rep(ctex(128, 128, (c, w) => { c.fillStyle = "#2a2d3a"; c.fillRect(0, 0, w, w); for (let i = 0; i < 200; i++) { c.fillStyle = i % 2 ? "#30344a" : "#252836"; c.fillRect((i * 37) % w, (i * 71) % w, 3, 3); } }), 8, 8);
  slab(34, 0.5, 28, plastic({ map: carpet, roughness: 0.95 }), DX, -0.25, 0);
  const dwall = rep(ctex(256, 256, (c, w) => { c.fillStyle = "#1d2238"; c.fillRect(0, 0, w, w); c.strokeStyle = "rgba(127,147,255,0.08)"; c.lineWidth = 2; for (let i = 0; i <= w; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, w); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } }), 6, 2);
  const dW = plastic({ map: dwall, roughness: 0.8 });
  slab(34, DC, 0.6, dW, DX, DC / 2, -14); for (const s of [-1, 1]) slab(0.6, DC, 28, dW, DX + s * 17, DC / 2, 0); slab(34, 0.4, 28, mat("#161a2c"), DX, DC + 0.2, 0);
  for (const [w, h, d, x, y, z] of [[34, 0.25, 0.25, 0, DC - 0.3, -13.6], [0.25, 0.25, 28, -16.6, DC - 0.3, 0], [0.25, 0.25, 28, 16.6, DC - 0.3, 0]]) box(w, h, d, glow("#c45cff", 1.6), DX + x, y, z, 0.05, 0, false);
  // window: Earth seen from space
  const earth = ctex(512, 320, (c, w, h) => { c.fillStyle = "#04060f"; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + (i % 5) * 0.14})`; c.fillRect((i * 97) % w, (i * 53) % h, i % 7 ? 1.5 : 3, i % 7 ? 1.5 : 3); }
    const gx = w * 0.62, gy = h * 1.05, r = h * 0.78; const gr = c.createRadialGradient(gx - r * 0.3, gy - r * 0.4, r * 0.1, gx, gy, r); gr.addColorStop(0, "#5fb4ff"); gr.addColorStop(0.8, "#1f5fb8"); gr.addColorStop(1, "#0d2a66"); c.fillStyle = gr; c.beginPath(); c.arc(gx, gy, r, 0, 7); c.fill();
    c.fillStyle = "#4caf50"; for (const [dx, dy, rr] of [[-0.35, -0.55, 0.22], [0.1, -0.7, 0.16], [0.35, -0.45, 0.2]]) { c.beginPath(); c.ellipse(gx + dx * r, gy + dy * r, rr * r, rr * r * 0.6, dx, 0, 7); c.fill(); }
    c.fillStyle = "rgba(255,255,255,0.75)"; for (const [dx, dy] of [[-0.2, -0.75], [0.25, -0.62], [-0.5, -0.4]]) { c.beginPath(); c.ellipse(gx + dx * r, gy + dy * r, r * 0.14, r * 0.04, 0.3, 0, 7); c.fill(); }
    c.strokeStyle = "rgba(140,200,255,0.6)"; c.lineWidth = 6; c.beginPath(); c.arc(gx, gy, r + 3, 0, 7); c.stroke(); });
  add(new THREE.PlaneGeometry(11, 6.9), new THREE.MeshBasicMaterial({ map: earth }), DX - 9.5, 7.2, -13.65, 0, false);
  for (const [w, h, dx, dy] of [[11.8, 0.45, 0, 3.65], [11.8, 0.45, 0, -3.65], [0.45, 7.7, -5.7, 0], [0.45, 7.7, 5.7, 0], [0.25, 6.9, 0, 0]]) box(w, h, 0.5, "#2e3448", DX - 9.5 + dx, 7.2 + dy, -13.5, 0.05);
  box(12.4, 0.3, 1.0, "#2e3448", DX - 9.5, 3.3, -13.3, 0.05);
  // standing desk: top 14 x 4.5 at y 3.3, two telescopic legs, cable tray
  box(14, 0.3, 4.5, "#3a2a22", DX, 3.15, -10.5, 0.08); box(14, 0.06, 4.5, "#4a372c", DX, 3.33, -10.5, 0.03);
  for (const dx of [-5.6, 5.6]) { box(0.7, 1.6, 0.7, "#2b2e38", DX + dx, 2.2, -10.8, 0.06); box(0.55, 1.5, 0.55, "#3a3e4a", DX + dx, 0.85, -10.8, 0.05); box(0.6, 0.25, 4.0, "#2b2e38", DX + dx, 0.15, -10.6, 0.06); }
  box(10, 0.25, 0.25, "#2b2e38", DX, 2.75, -11.6, 0.04); box(9, 0.6, 1.0, "#22252e", DX, 2.6, -12.1, 0.05);
  box(13.4, 0.12, 0.12, glow("#c45cff", 2.0), DX, 2.95, -8.3, 0.04, 0, false);   // LED strip under the desk front
  // monitors: main (bug tracker canvas), two angled side screens with code
  const code = (seed) => ctex(512, 320, (c, w, h) => { c.fillStyle = "#0e1424"; c.fillRect(0, 0, w, h); c.fillStyle = "#1c2440"; c.fillRect(0, 0, w, 28); for (let i = 0; i < 15; i++) { c.fillStyle = ["#7fd1ff", "#c78bff", "#9be38b", "#ffd27a", "#ff8a8a"][(i + seed) % 5]; c.fillRect(20 + ((i * seed) % 4) * 18, 40 + i * 18, 60 + ((i * 97 + seed * 31) % 300), 8); } });
  const mon = (x, ry, map, w, h) => { const g = new THREE.Group(); g.position.set(DX + x, 5.25, -11.9); g.rotation.y = ry; scene.add(g);
    const a = (geo, m, px, py, pz) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = true; o.receiveShadow = true; o.userData.nd = "world"; g.add(o); };
    a(roundedBoxGeo(w + 0.3, h + 0.3, 0.25, 0.08), mat("#15161c"), 0, 0, 0); a(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map }), 0, 0, 0.13);
    a(roundedBoxGeo(0.35, 1.6, 0.3, 0.06), mat("#22232b"), 0, -h / 2 - 0.65, -0.25); a(roundedBoxGeo(1.6, 0.12, 1.1, 0.05), mat("#22232b"), 0, -h / 2 - 1.45, 0); };
  mon(0, 0, W.devScreen.tex, 5.0, 3.13); mon(-5.1, 0.45, code(3), 3.4, 2.13); mon(5.1, -0.45, code(7), 3.4, 2.13);
  // keyboard (keys), mouse + pad, mug, rubber duck, little Earth globe, energy can, sticky notes, plant, desk lamp
  box(3.6, 0.15, 1.2, "#22232b", DX - 0.3, 3.42, -9.4, 0.05);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) box(0.24, 0.08, 0.22, glow(r === 1 && k === 5 ? "#c45cff" : "#2d3040", r === 1 && k === 5 ? 1.2 : 0.0), DX - 1.95 + k * 0.29, 3.52, -9.8 + r * 0.27, 0.03, 0, false);
  box(2.0, 0.04, 1.6, "#5a3f9a", DX + 2.9, 3.36, -9.4, 0.04); sph(0.28, "#e8e8ec", DX + 2.9, 3.48, -9.4, [0.8, 0.45, 1.2]);
  cyl(0.38, 0.34, 0.75, "#e2453c", DX + 5.0, 3.72, -9.6, 20); box(0.12, 0.45, 0.32, "#e2453c", DX + 5.45, 3.72, -9.6, 0.05);
  sph(0.45, "#f0c23a", DX - 5.4, 3.75, -9.5, [1, 0.85, 1.1]); sph(0.3, "#f0c23a", DX - 5.4, 4.3, -9.25); box(0.3, 0.1, 0.25, "#ff8a3d", DX - 5.4, 4.25, -8.95, 0.04);
  const globe = ctex(256, 128, (c, w, h) => { c.fillStyle = "#2f6fd6"; c.fillRect(0, 0, w, h); c.fillStyle = "#4caf50"; for (const [x, y, r] of [[40, 40, 22], [120, 60, 30], [190, 45, 20], [210, 90, 16], [70, 95, 14]]) { c.beginPath(); c.ellipse(x, y, r, r * 0.7, 0.4, 0, 7); c.fill(); } });
  add(new THREE.SphereGeometry(0.75, 24, 16), plastic({ map: globe, roughness: 0.35 }), DX - 3.4, 4.45, -11.4); cyl(0.4, 0.5, 0.15, "#d9b25a", DX - 3.4, 3.4, -11.4, 16); cyl(0.05, 0.05, 0.6, "#d9b25a", DX - 3.4, 3.65, -11.4, 8);
  cyl(0.2, 0.2, 0.6, "#3fbf5f", DX + 6.2, 3.6, -11.2, 16);
  for (const [x, y, c] of [[-2.2, 6.6, "#ffd84a"], [2.3, 6.6, "#ff8ab0"], [2.3, 4.1, "#9be38b"]]) box(0.55, 0.55, 0.03, c, DX + x, y, -11.72, 0.02, 0, false);
  put(P.plant(false), DX + 6.3, 3.3, -12.2).scale.setScalar(0.7);
  // whiteboard (left wall), poster, shelf with figures + books, server rack with blinking LEDs, bean bag, anti-fatigue mat
  const wb = ctex(512, 320, (c, w, h) => { c.fillStyle = "#f4f6f8"; c.fillRect(0, 0, w, h); c.fillStyle = "#2f6fd6"; c.font = "bold 44px Anton, sans-serif"; c.fillText("EARTH v1.02 TODO", 24, 56); c.font = "28px sans-serif"; c.fillStyle = "#2c3550";
    ["[x] shadows log off at 12", "[ ] mirrors still 1s late", "[ ] moon trial expires?", "[?] bug #0101 - leave it"].forEach((t, i) => c.fillText(t, 30, 110 + i * 48)); c.strokeStyle = "#e2453c"; c.lineWidth = 5; c.beginPath(); c.ellipse(190, 252, 180, 26, 0, 0, 7); c.stroke(); });
  add(new THREE.PlaneGeometry(9.6, 6), plastic({ map: wb, roughness: 0.3 }), DX - 16.6, 6.8, -2, Math.PI / 2, false); box(0.3, 6.4, 10, "#c9ccd2", DX - 16.8, 6.8, -2, 0.05); box(0.6, 0.2, 3, "#c9ccd2", DX - 16.5, 3.7, -2, 0.04);
  const poster = ctex(256, 360, (c, w, h) => { c.fillStyle = "#c45cff"; c.fillRect(0, 0, w, h); c.fillStyle = "#1d2238"; c.fillRect(14, 14, w - 28, h - 28); c.fillStyle = "#ffd84a"; c.font = "bold 74px Anton, sans-serif"; c.textAlign = "center"; c.fillText("SHIP", w / 2, 130); c.fillText("IT", w / 2, 210); c.fillStyle = "#c45cff"; c.font = "24px sans-serif"; c.fillText("(but be kind)", w / 2, 270); });
  add(new THREE.PlaneGeometry(3.2, 4.5), plastic({ map: poster, roughness: 0.6 }), DX + 9.5, 7.6, -13.65, 0, false);
  box(6, 0.25, 1.4, "#3a2a22", DX + 13.5, 6.0, -13.0, 0.05); box(6, 0.25, 1.4, "#3a2a22", DX + 13.5, 8.6, -13.0, 0.05);
  for (let i = 0; i < 7; i++) box(0.35, 1.5 + (i % 3) * 0.2, 1.0, ["#e2453c", "#2f6fd6", "#f0c23a", "#3fbf5f", "#7b5ac9"][i % 5], DX + 11 + i * 0.4, 6.9 + (i % 3) * 0.1, -13.0, 0.04);
  sph(0.45, "#ff8a3d", DX + 15.4, 9.2, -13.0); box(0.6, 0.8, 0.6, "#3f8fd8", DX + 14.2, 9.15, -13.0, 0.1);
  box(3.4, 9, 3.4, "#1a1c24", DX + 14.6, 4.5, -6.5, 0.08);
  for (let r = 0; r < 9; r++) { box(3.0, 0.75, 0.1, "#2b2e38", DX + 12.85, 1.0 + r * 0.9, -6.5, 0.03, Math.PI / 2, false);
    for (let k = 0; k < 3; k++) { const m = new THREE.MeshStandardMaterial({ color: k === 0 ? "#3fbf5f" : "#7fd1ff", emissive: k === 0 ? "#3fbf5f" : "#7fd1ff", emissiveIntensity: 1.5 }); const o = add(new THREE.SphereGeometry(0.07, 8, 6), m, DX + 12.78, 1.0 + r * 0.9, -7.6 + k * 0.25, 0, false); SETS.leds.push(o); } }
  sph(2.0, "#c45cff", DX + 12, 1.1, 6, [1.1, 0.6, 1.0]); sph(1.3, "#b04ae8", DX + 12.4, 2.0, 7.0, [1, 0.8, 0.6]);
  box(5, 0.08, 2.4, "#15161c", DX, 0.04, -7.0, 0.04, 0, false);
  light(SETS.dev, 0x9ab8ff, DX, 6.5, -8.5, 30, 22);    // screen glow
  light(SETS.dev, 0xc45cff, DX, 11, -12, 55, 34);       // purple LEDs
  light(SETS.dev, 0x5f7fff, DX - 9.5, 7, -11, 22, 20);  // Earth window
  light(SETS.dev, 0xffd9a0, DX + 2, 9, 6, 10, 30);      // soft fill from behind the camera
}
