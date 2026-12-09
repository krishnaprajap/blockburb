// TOWN Ep05 "Mom's Battery" (script 9 Dec 2026, voice = the owner's ElevenLabs Adam via the Voice FX tab, fitted to 57.5 s). END 1740 frames (58.0 s), hard cut (loops).
// Episode-only builds on empty land (nothing locked changes):
//   - HEX'S HOUSE downstairs at x = HS: kitchen (counter, stove, fridge, window), the breakfast table + chairs, the stairs on the left wall
//   - MOM'S BEDROOM at x = MB (bed, nightstand, lamp, wardrobe, window)
//   - town: Main St at night (Mr. Doyle), Main St by day (the mayor), the north street with a car (Mr. Ruiz + 2 kids)
// Battery bars over heads = screen panels that follow each head (like the eplib counter tags).
// 🔴 rules: hq/MISTAKES.md + the template's header (engine/template/story.js). Places/cameras: engine/STAGING.md.
import { begin, endEp, talk } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1723;   // voice 56.94 s (1708 frames) + a 0.5 s tail, hard cut (loops)
// The shots are timed on the first fitted voice (words at 0/55/72/112/165...). The hook gaps were then shortened by 0.57 s (work/edit_voice.py,
// silence only) so the first 5 s carry "But": the new voice frame n plays the old frame OLD(n) (same words, piecewise-linear before 148, +17 after).
const MAP = [[0, 0], [55, 55], [68, 72], [106, 112], [148, 165]];
const OLD = (n) => { if (n >= 148) return n + 17; for (let i = 1; i < MAP.length; i++) if (n <= MAP[i][0]) { const [a0, b0] = MAP[i - 1], [a1, b1] = MAP[i]; return Math.round(b0 + (n - a0) * (b1 - b0) / (a1 - a0)); } return n + 17; };
const OEND = 1740;
const HEADF = "Anton, 'Inter', sans-serif";
const HS = -17000, MB = -19000;   // the house (kitchen + stairs), Mom's bedroom
let B = null;

const canvasTex = (THREE, w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, g }; return t; };
const faceTo = (x0, z0, x1, z1) => Math.atan2(x1 - x0, z1 - z0);

// TOWN-only cast (never EU's): Mom (new, 9 Dec 2026), Mr. Ruiz (new extra), ep03's Mr. Doyle + the mayor, ep04's two kids
const OUT = {
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#d9893a", inner: "#f4efe4" },
    pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
  ruiz: { anime: { style: "man", iris: "#5a3a24", brow: "#1c1a22" }, skin: "#c98d5e", belly: true, shirt: { type: "polo", base: "#3a8a8a", collar: "#f4f4f2" },
    pants: { base: "#c8b48a", shorts: true }, socks: "#f4f4f2", shoes: "#f4f4f2", hair: { color: "#1c1a22", style: "short" }, cap: { color: "#2f4f7a", logo: "#f4f4f2" }, stubble: "#1c1a22" },
  doyle: { anime: { style: "old", iris: "#5a6a7a", brow: "#e8e8ea" }, skin: "#f0c8a8", belly: true, shirt: { type: "polo", base: "#6f7d3a", collar: "#e8e2c8" },
    pants: { base: "#c8b48a", shorts: true }, socks: "#f4f4f2", sandals: "#4a3426", shoes: "#4a3426", hair: { color: "#e8e8ea", style: "short", top: 0.3 } },
  mayor: { anime: { style: "man", iris: "#3a5a8a", brow: "#2a2228" }, skin: "#c98d5e", belly: true, shirt: { type: "suit", base: "#6a2a35", tie: "#e8c33a" },
    pants: { base: "#6a2a35" }, shoes: "#1c1c22", hair: { color: "#2a2228", style: "swoop" } },
  kidA: { anime: { style: "girl", iris: "#4a7a5a", brow: "#7a5424" }, girl: true, skin: "#e9c19c", shirt: { type: "jacket", base: "#3f6fa8", tee: "#f2f2ee" },
    pants: { base: "#2c2c34" }, shoes: "#f4f4f2", hair: { color: "#d9a441", style: "long" } },
  kidB: { anime: { style: "boy", iris: "#3a5a8a", brow: "#5a3a1a" }, skin: "#f0c8a8", shirt: { type: "hoodie", base: "#c8483a" },
    pants: { base: "#2f3340" }, shoes: "#f0c23a", hair: { color: "#6b3e1e", style: "swoop" } },
};

function build(A) {
  const { THREE, scene, makeChar, CH, PR } = A;
  const R = { lights: [] };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const box = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const cyl = (g, r0, r1, h, m, x, y, z, s = 20) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, s), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const sph = (g, r, m, x, y, z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const plane = (g, w, h, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
  const light = (col, I, dist, x, y, z) => { const l = new THREE.PointLight(col, 0, dist, 1.3); l.position.set(x, y, z); l.userData.on = I; scene.add(l); R.lights.push(l); return l; };
  const world = (g) => { g.traverse((o) => { if (o.isMesh && o.userData.nd === undefined) o.userData.nd = "world"; }); return g; };

  // ---------- cast ----------
  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }

  // ---------- small props ----------
  // pancake face on a plate (blueberry eyes, banana smile). Origin = plate bottom centre.
  const pancake = (withGrip) => { const g = new THREE.Group();
    if (withGrip) { const gr = box(g, 0.3, 1.1, 0.3, std("#f4f2ee", { roughness: 0.4 }), 0, 0.55, 0); gr.userData.grip = true; gr.castShadow = false; }
    const y0 = withGrip ? 1.1 : 0;
    cyl(g, 1.05, 0.9, 0.1, std("#f7f5f0", { roughness: 0.35 }), 0, y0 + 0.05, 0, 28);
    cyl(g, 0.82, 0.82, 0.16, std("#d9a050", { roughness: 0.8 }), 0, y0 + 0.18, 0, 28); cyl(g, 0.8, 0.8, 0.14, std("#c98a3c", { roughness: 0.8 }), 0, y0 + 0.33, 0, 28);
    const berry = std("#2a2f6a", { roughness: 0.4 }), banana = std("#f6e6a0", { roughness: 0.6 });
    for (const x of [-0.28, 0.28]) sph(g, 0.13, berry, x, y0 + 0.44, -0.2);
    for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; cyl(g, 0.12, 0.12, 0.06, banana, Math.sin(a) * 0.42, y0 + 0.43, Math.cos(a) * 0.32 + 0.04, 12); }
    g.userData.name = "pancake"; return g; };
  R.plate = pancake(false); scene.add(R.plate); R.plate.visible = false;
  R.plateH = pancake(true); scene.add(R.plateH); R.plateH.visible = false;
  // phone (held): origin = grip bottom
  R.phone = new THREE.Group(); { const gr = box(R.phone, 0.3, 0.7, 0.06, std("#22232b", { roughness: 0.3 }), 0, 0.35, 0); gr.userData.grip = true; gr.castShadow = false;
    box(R.phone, 0.42, 0.74, 0.08, std("#22232b", { roughness: 0.3 }), 0, 1.07, 0);
    const scr = plane(R.phone, 0.36, 0.62, new THREE.MeshBasicMaterial({ color: 0x8fd0ff, toneMapped: false }), 0, 1.08, 0.045); scr.userData.nd = "skip"; }
  R.phone.userData.name = "phone"; R.phone.visible = false; scene.add(R.phone);
  // the PARENTS' NIGHT A-frame sign (town, Main St sidewalk). Origin = ground.
  const signT = canvasTex(THREE, 512, 640, (g, w, h) => { g.fillStyle = "#1e2a22"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c9a24a"; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
    g.fillStyle = "#f4f0e0"; g.font = `130px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("PARENTS'", w / 2, 210); g.fillText("NIGHT", w / 2, 350);
    g.fillStyle = "#ffd84a"; g.font = `70px ${HEADF}`; g.fillText("6 PM - 11 PM", w / 2, 490); });
  R.sign = new THREE.Group(); { const fr = std("#5a3a24"); box(R.sign, 2.2, 2.8, 0.12, std("#ffffff", { map: signT, roughness: 0.8 }), 0, 1.75, 0.0);
    box(R.sign, 0.12, 3.2, 0.12, fr, -1.05, 1.6, -0.5); box(R.sign, 0.12, 3.2, 0.12, fr, 1.05, 1.6, -0.5); box(R.sign, 2.3, 2.8, 0.1, fr, 0, 1.6, -0.75); }
  R.sign.userData.name = "sign"; R.sign.visible = false; scene.add(R.sign);
  // a family car for Mr. Ruiz (town prop, placed on the north street road; measured once)
  R.car = PR.car ? PR.car("#c8483a") : new THREE.Group(); R.car.visible = false; R.car.userData.name = "car"; scene.add(R.car);

  // ---------- HEX'S HOUSE (HS): floor x -22..22, z -20..18, ceiling 16 ----------
  const H0 = new THREE.Group();
  const tiles = canvasTex(THREE, 256, 256, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#e9e2d2" : "#c9bfa8"; g.fillRect(i * 64, j * 64, 64, 64); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(11, 10);
  box(H0, 44.6, 0.5, 38.6, std("#ffffff", { map: tiles, roughness: 0.4 }), 0, -0.25, -1).userData.ground = true;
  const wallM = std("#e8d9b8", { roughness: 0.9 }), trimM = std("#f4efe4", { roughness: 0.6 });
  box(H0, 44.6, 16, 0.6, wallM, 0, 8, -20.3); box(H0, 0.6, 16, 38.6, wallM, -22.3, 8, -1); box(H0, 0.6, 16, 38.6, wallM, 22.3, 8, -1); box(H0, 44.6, 16, 0.6, wallM, 0, 8, 18.3);
  box(H0, 44.6, 0.5, 38.6, std("#f4efe4"), 0, 16.25, -1);
  box(H0, 44, 0.6, 0.2, trimM, 0, 0.3, -19.95); box(H0, 0.2, 0.6, 38, trimM, 21.95, 0.3, -1); box(H0, 0.2, 0.6, 38, trimM, -21.95, 0.3, -1);
  // kitchen counter along the back wall (x -6..16), stove, sink, upper cabinets, window with morning sky
  const cab = std("#6f8a7a", { roughness: 0.6 }), top = std("#f1ece0", { roughness: 0.3 });
  box(H0, 22, 4.2, 3.6, cab, 5, 2.1, -18.2); box(H0, 22.4, 0.3, 3.9, top, 5, 4.35, -18.1);
  for (let x = -5; x < 16; x += 3.6) { box(H0, 3.2, 3.4, 0.08, std("#7f9a8a"), x + 1.8, 2.1, -16.36); box(H0, 0.9, 0.12, 0.12, std("#c9a24a", { metalness: 0.6 }), x + 1.8, 3.4, -16.3); }
  box(H0, 4.4, 0.12, 3.0, std("#1c1c22", { roughness: 0.4 }), 11.5, 4.56, -18.2);
  for (const [dx, dz] of [[-1, -0.7], [1, -0.7], [-1, 0.7], [1, 0.7]]) cyl(H0, 0.6, 0.6, 0.04, std("#3a3a40"), 11.5 + dx, 4.64, -18.2 + dz, 16);
  cyl(H0, 0.75, 0.7, 0.25, std("#2a2a30", { metalness: 0.5, roughness: 0.4 }), 12.5, 4.78, -17.5, 20); box(H0, 1.8, 0.14, 0.24, std("#2a2a30"), 14.0, 4.86, -17.5);   // frying pan
  box(H0, 4.0, 0.2, 2.6, std("#b8c0c8", { metalness: 0.6, roughness: 0.3 }), 2.0, 4.42, -18.2);   // sink
  box(H0, 22, 3.8, 2.2, cab, 5, 11.9, -19.1); for (let x = -5; x < 16; x += 3.6) box(H0, 0.9, 0.12, 0.12, std("#c9a24a", { metalness: 0.6 }), x + 1.8, 10.4, -17.95);
  const sky = canvasTex(THREE, 256, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fd0ff"); gr.addColorStop(1, "#ffe6b8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#6fae5a"; g.fillRect(0, h * 0.78, w, h); });
  R.winSky = plane(H0, 8, 3.4, new THREE.MeshBasicMaterial({ map: sky, toneMapped: false }), -14, 9.0, -19.95); R.winSky.userData.nd = "skip";
  for (const [w, h, x, y] of [[8.6, 0.35, -14, 10.85], [8.6, 0.35, -14, 7.15], [0.35, 3.9, -18.15, 9.0], [0.35, 3.9, -9.85, 9.0], [0.25, 3.4, -14, 9.0]]) box(H0, w, h, 0.4, trimM, x, y, -19.9);
  // fridge (right of the counter) with drawings stuck on it
  box(H0, 4.4, 10, 3.8, std("#e9ecef", { roughness: 0.3, metalness: 0.2 }), 19.4, 5, -17.9); box(H0, 0.16, 2.4, 0.2, std("#9aa1a8"), 17.6, 7.4, -15.9);
  for (const [x, y, c] of [[19.0, 8.0, "#ffd84a"], [20.4, 6.0, "#8fd0ff"]]) box(H0, 1.4, 1.1, 0.05, std(c), x, y, -15.98);
  // the breakfast table (centre (0, -2), top 9 x 5.4, top surface y 4.2) + chairs (seat top 2.6)
  const woodT = std("#9a6a42", { roughness: 0.6 }), woodD = std("#6b4a2e", { roughness: 0.6 });
  R.furn = [];
  { const t = new THREE.Group(); box(t, 9, 0.3, 5.4, woodT, 0, 4.05, 0); for (const [x, z] of [[-4.1, -2.3], [4.1, -2.3], [-4.1, 2.3], [4.1, 2.3]]) box(t, 0.4, 3.9, 0.4, woodD, x, 1.95, z);
    t.position.set(HS, 0, -2); t.userData.kind = "table"; world(t); scene.add(t); R.furn.push(t); }
  const chair = (x, z, ry) => { const g = new THREE.Group(); box(g, 2.4, 0.3, 2.4, woodT, 0, 2.45, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, 0.25, 2.3, 0.25, woodD, a * 1.0, 1.15, b * 1.0);
    box(g, 2.4, 3.4, 0.25, woodT, 0, 4.3, -1.1); g.position.set(HS + x, 0, z); g.rotation.y = ry; g.userData.kind = "chair"; world(g); scene.add(g); R.furn.push(g); return g; };
  chair(-6.6, -2, Math.PI / 2);   // Mom's (head of the table, faces +x)
  chair(-3.6, -6.8, 0);           // Hex's (long side, corner next to Mom, faces +z)
  box(H0, 0.8, 0.9, 0.8, std("#ffd84a"), 2.6, 4.65, -4.0); box(H0, 0.6, 0.15, 0.6, std("#c62f35"), 2.6, 5.15, -4.0);   // juice
  // pendant lamp over the table
  cyl(H0, 0.05, 0.05, 3.2, std("#2a2a30"), 0, 14.4, -2, 6); const shade = cyl(H0, 0.5, 1.5, 1.2, std("#2f4f3a", { roughness: 0.5 }), 0, 12.4, -2, 20); shade.castShadow = false;
  const bulb = sph(H0, 0.35, new THREE.MeshBasicMaterial({ color: 0xffe2b0, toneMapped: false }), 0, 11.8, -2); bulb.userData.nd = "skip"; bulb.castShadow = false;
  // the stairs on the left wall: x -22..-16, bottom at z 12, 12 steps up toward -z (rise 1.25, run 2)
  const stairM = std("#8a5a3a", { roughness: 0.6 }), treadM = std("#a8784e", { roughness: 0.5 });
  for (let i = 0; i < 12; i++) { const z0 = 12 - 2 * i, h = 1.25 * (i + 1); box(H0, 6, h, 2, stairM, -19, h / 2, z0 - 1); box(H0, 6.1, 0.12, 2.1, treadM, -19, h + 0.06, z0 - 1); }
  for (let i = 0; i < 12; i += 2) { const z0 = 12 - 2 * i - 1; box(H0, 0.25, 4.0, 0.25, trimM, -15.9, 1.25 * (i + 1) + 2.0, z0); }
  const rail = box(H0, 0.3, 0.3, 26, std("#6b4a2e"), -15.9, 0, 0); rail.position.set(-15.9, 4.6 + 7.5, -1.0); rail.rotation.x = Math.atan2(15, 24);   // along the stair slope
  box(H0, 0.3, 4.6, 0.3, std("#6b4a2e"), -15.9, 2.3, 12.0);   // newel post
  // family photos on the stair wall + a rug in the hall
  for (const [z, y, c] of [[6, 8.5, "#d83a2e"], [1, 11, "#3fbf9f"], [-4, 13, "#ffd84a"]]) { const fr = PR.frame(c, 2.2, 2.8); fr.position.set(-21.9, y, z); fr.rotation.y = Math.PI / 2; H0.add(fr); }
  // the laundry basket (on its side at the stair foot) + spilled socks/shirt: placed per shot (H.actor)
  R.basket = new THREE.Group(); { const bm = std("#e9e2d2", { roughness: 0.8 }); box(R.basket, 2.4, 1.6, 0.15, bm, 0, 1.2, -0.8); box(R.basket, 2.4, 1.6, 0.15, bm, 0, 1.2, 0.8);
    box(R.basket, 0.15, 1.6, 1.75, bm, -1.15, 1.2, 0); box(R.basket, 2.4, 0.15, 1.75, bm, 0, 0.42, 0); }
  R.basket.rotation.z = Math.PI / 2; R.basketG = new THREE.Group(); R.basketG.add(R.basket); R.basket.position.set(1.2, 1.2, 0); R.basketG.userData.name = "basket"; R.basketG.visible = false; scene.add(R.basketG);
  R.clothes = new THREE.Group(); { const c1 = std("#3f6fa8"), c2 = std("#ffb0c8"), c3 = std("#f4f4f2"); box(R.clothes, 1.6, 0.12, 1.2, c1, 0, 0.06, 0); box(R.clothes, 0.5, 0.12, 1.1, c2, 2.0, 0.06, 1.0); box(R.clothes, 1.1, 0.12, 0.5, c3, -0.6, 0.06, 1.8); }
  R.clothes.userData.name = "clothes"; R.clothes.visible = false; scene.add(R.clothes);
  // birthday cake (Monday): origin = bottom centre; the "13" topper faces +z
  const topT = canvasTex(THREE, 256, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#ffd84a"; g.strokeStyle = "#6b4a10"; g.lineWidth = 10; g.font = `150px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.strokeText("13", w / 2, h / 2 + 6); g.fillText("13", w / 2, h / 2 + 6); });
  R.cake = new THREE.Group(); cyl(R.cake, 1.2, 1.2, 1.1, std("#f7efe4", { roughness: 0.6 }), 0, 0.55, 0, 28); cyl(R.cake, 1.22, 1.22, 0.18, std("#ff7aa0", { roughness: 0.5 }), 0, 1.0, 0, 28);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; sph(R.cake, 0.12, std(["#ff4a4a", "#ffd84a", "#3fbf9f"][i % 3]), Math.cos(a) * 0.9, 1.15, Math.sin(a) * 0.9); }
  { const tp = plane(R.cake, 1.3, 0.8, new THREE.MeshBasicMaterial({ map: topT, transparent: true, side: THREE.DoubleSide, toneMapped: false }), 0, 1.65, 0); tp.userData.nd = "skip"; R.topper = tp; }
  R.cake.userData.name = "cake"; R.cake.visible = false; scene.add(R.cake);
  H0.position.set(HS, 0, 0); world(H0); scene.add(H0); R.house = H0;
  R.houseLights = [light(0xffe2b0, 34, 30, HS, 11.5, -2), light(0xfff0d8, 24, 40, HS - 14, 9, -15), light(0xffd2a0, 16, 30, HS - 10, 10, 10)];

  // ---------- MOM'S BEDROOM (MB): floor x -13..13, z -14..14 ----------
  const room = new THREE.Group();
  const wood = canvasTex(THREE, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ["#8a6244", "#7f5a3e", "#946a4a", "#835e3f"][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, i * 64, 512, 3); g.fillRect((i * 173) % 512, i * 64, 3, 64); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(26 / 6, 28 / 6);
  box(room, 26.6, 0.5, 28.6, std("#ffffff", { map: wood }), 0, -0.25, 0).userData.ground = true;
  const rwall = std("#b9a7c4", { roughness: 0.9 });
  box(room, 26.6, 16, 0.6, rwall, 0, 8, -14.3); box(room, 0.6, 16, 28.6, rwall, -13.3, 8, 0); box(room, 0.6, 16, 28.6, rwall, 13.3, 8, 0); box(room, 26.6, 0.5, 28.6, std("#8f7fa0"), 0, 16.25, 0);
  box(room, 26.6, 16, 0.6, rwall, 0, 8, 14.3);
  const night = canvasTex(THREE, 256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1b2d5a"); gr.addColorStop(1, "#3a4a7a"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f4f0d8"; g.beginPath(); g.arc(w * 0.7, h * 0.3, 14, 0, 7); g.fill(); for (let i = 0; i < 18; i++) g.fillRect((i * 97) % w, (i * 53) % (h * 0.6), 2, 2); });
  R.bedWin = plane(room, 7.2, 5.6, new THREE.MeshBasicMaterial({ map: night, toneMapped: false }), -5, 9.5, -13.96); R.bedWin.userData.nd = "skip";
  for (const [w, h, x, y] of [[7.8, 0.35, -5, 12.4], [7.8, 0.35, -5, 6.6], [0.35, 6, -8.9, 9.5], [0.35, 6, -1.1, 9.5], [0.25, 5.6, -5, 9.5]]) box(room, w, h, 0.4, std("#e8e2d6"), x, y, -13.85);
  const put = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; room.add(g); return g; };
  R.bed = put(PR.bedS("#c86a8a"), 6, 0, -6.2); put(PR.nightstandS(), 0.8, 0, -11.6); put(PR.wardrobe(), -9.4, 0, -10.6);
  put(PR.frame("#ffd84a", 2.6, 3.4), 3.5, 10, -13.9); put(PR.frame("#3f6fa8", 2.2, 2.8), 9.5, 9.5, -13.9); put(PR.curtains("#6a4a7a", 8.6, 7.6), -5, 6.6, -13.3);
  put(PR.tableLamp(), 0.8, 2.6, -11.6);
  room.position.set(MB, 0, 0); world(room); scene.add(room); R.room = room; room.updateMatrixWorld(true); scene.attach(R.bed); R.bed.userData.kind = "bed";
  R.roomLights = [light(0xffb86a, 26, 26, MB + 0.8, 5.2, -11), light(0x8f9cff, 18, 40, MB - 5, 9, -10), light(0xffe2c0, 10, 30, MB + 2, 12, 6)];
  R.faceKey = light(0xffe8d0, 5, 9, 0, 0, 0);

  // ---------- UI panels: battery bars (6), speech bubbles (2), day tag, phone ----------
  R.bat = []; for (let i = 0; i < 6; i++) { const m = uiPanel(1, 0.4, 512, 205); A.W.ov["ep5bat" + i] = m; m.visible = false; R.bat.push(m); }
  R.bub = []; for (let i = 0; i < 2; i++) { const m = uiPanel(1, 0.42, 1024, 430); A.W.ov["ep5bub" + i] = m; m.visible = false; R.bub.push(m); }
  R.day = uiPanel(1, 0.26, 1024, 266); A.W.ov.ep5day = R.day; R.day.visible = false;
  R.ph = uiPanel(0.56, 1, 560, 1000); A.W.ov.ep5ph = R.ph; R.ph.visible = false;
  return R;
}

// ---------------- overlay painters ----------------
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function paintBat(m, pct, plus, blinkOn) {   // a phone-style battery: fill by %, green > 50, yellow > 20, red below; "+1%" in green when charging
  const key = `${pct.toFixed(1)}|${plus}|${blinkOn}`; if (m.userData.key === key) return; m.userData.key = key;
  const P = m.userData.P, g = P.g, w = 512, h = 205; g.clearRect(0, 0, w, h);
  const col = plus ? "#3fe07a" : pct > 50 ? "#3fd46a" : pct > 20 ? "#ffd84a" : "#ff3b30";
  g.fillStyle = "rgba(10,12,20,0.78)"; rr(g, 20, 34, 420, 138, 30); g.fill();
  g.lineWidth = 12; g.strokeStyle = plus ? "#3fe07a" : "#f4f4f2"; rr(g, 20, 34, 420, 138, 30); g.stroke();
  g.fillStyle = plus ? "#3fe07a" : "#f4f4f2"; rr(g, 446, 74, 34, 58, 10); g.fill();
  const fw = Math.max(pct > 0 ? 14 : 0, (392 * Math.min(100, pct)) / 100);
  if (blinkOn) { g.fillStyle = col; rr(g, 34, 48, fw, 110, 18); g.fill(); }
  const t = plus ? "+1%" : (pct < 1 && pct > 0 ? pct.toFixed(1) : Math.round(pct)) + "%";
  g.font = `112px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 20; g.strokeStyle = "#0d0a14"; g.strokeText(t, 230, 106); g.fillStyle = "#ffffff"; g.fillText(t, 230, 106);
  P.tex.needsUpdate = true;
}
function paintBub(m, text) {
  if (m.userData.key === text) return; m.userData.key = text;
  const P = m.userData.P, g = P.g, w = 1024, h = 430; g.clearRect(0, 0, w, h);
  g.fillStyle = "#ffffff"; g.strokeStyle = "#16141c"; g.lineWidth = 14; rr(g, 30, 30, 964, 300, 120); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(470, 322); g.lineTo(512, 410); g.lineTo(570, 322); g.closePath(); g.fill(); g.beginPath(); g.moveTo(470, 330); g.lineTo(512, 410); g.lineTo(570, 330); g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(476, 318, 88, 18);
  g.fillStyle = "#16141c"; g.font = `130px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, 182, 900);
  P.tex.needsUpdate = true;
}
function paintPhone(m) {
  if (m.userData.key) return; m.userData.key = 1;
  const P = m.userData.P, g = P.g, w = 560, h = 1000; g.clearRect(0, 0, w, h);
  g.fillStyle = "#17181f"; rr(g, 10, 10, w - 20, h - 20, 70); g.fill(); g.fillStyle = "#f4f5f8"; rr(g, 34, 34, w - 68, h - 68, 50); g.fill();
  g.fillStyle = "#2f6fd6"; rr(g, 34, 34, w - 68, 130, 50); g.fill(); g.fillRect(34, 110, w - 68, 54);
  g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MAIL", w / 2, 102);
  g.textAlign = "left"; g.fillStyle = "#6a7080"; g.font = `40px ${HEADF}`; g.fillText("TO:", 64, 230); g.fillStyle = "#16141c"; g.font = `52px ${HEADF}`; g.fillText("EVERYONE", 64, 290); g.fillText("IN TOWN", 64, 350);
  g.fillStyle = "#6a7080"; g.font = `40px ${HEADF}`; g.fillText("4,212 PEOPLE", 64, 410);
  g.fillStyle = "#16141c"; g.font = `46px ${HEADF}`; g.fillText("\"WHO TOOK MY", 64, 520); g.fillText("YOGURT?\"", 64, 576);
  g.fillStyle = "#e2453c"; rr(g, 64, 680, w - 128, 140, 40); g.fill(); g.fillStyle = "#ffffff"; g.font = `76px ${HEADF}`; g.textAlign = "center"; g.fillText("REPLY ALL", w / 2, 752);
  g.fillStyle = "#e2453c"; g.font = `40px ${HEADF}`; g.fillText("SENT ✓", w / 2, 880);
  P.tex.needsUpdate = true;
}
function paintDay(m, text) {
  if (m.userData.key === text) return; m.userData.key = text; const P = m.userData.P, g = P.g; g.clearRect(0, 0, 1024, 266);
  g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.font = `190px ${HEADF}`; g.lineWidth = 32; g.strokeStyle = "#0d0a14"; g.strokeText(text, 512, 133, 970); g.fillStyle = "#ffd84a"; g.fillText(text, 512, 133, 970); P.tex.needsUpdate = true;
}

// ------------------------------------------------------------------ the shots
// Voice frames (work/words.json): 0 rule | 72 you die at 0% | 112 mine never drops | 165 Mom almost dead at 1% | 223 nobody knows why
// | 269 stress drains it | 295 Mr. Doyle 30% parents' night | 372 the mayor 12% reply all | 454 Mr. Ruiz | 549 road trips nearly killed him
// | 594 Mom 1% for 12 years | 670 worst puns | 742 pancakes into faces | 800 falls down the stairs | 851 MONDAY 13 "no more puns" | 957 TUESDAY
// | 1022 WEDNESDAY | 1101 THURSDAY | 1177 FRIDAY didn't get up | 1224 the puns 1251 the faces 1278 the stairs | 1304 wasn't cringe | 1339 charging
// | 1376 make someone laugh, you charge | 1432 twelve years, her charger | 1492 "Watt's up?" | 1536 I laughed until I cried | 1585 her bar hit 100
// | 1631 mine never drops | 1674 hers does | 1699 unless I laugh (ends 1725) | END 1740
export function shot(fNew, A) {
  if (fNew >= END) return endEp(A);
  const f = OLD(fNew);
  const { CH, POSES, addPose, placeChar, ss, ramp, lerp, THREE, overlay, camera } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, X = H.X;
  for (const l of B.lights) l.intensity = 0;
  B.house.visible = false; for (const o of B.furn) o.visible = false; B.room.visible = false; B.bed.visible = false;
  for (const o of [B.plate, B.plateH, B.phone, B.sign, B.car, B.basketG, B.clothes, B.cake]) o.visible = false;
  const P = (x, y, z) => [HS + x, y, z], Q = (x, y, z) => [MB + x, y, z];
  const focus = (pt, b) => { const c = S.cam.pos; S.dof = [b ?? S.dof[0], Math.hypot(pt[0] - c[0], pt[1] - c[1], pt[2] - c[2])]; };
  const grade = (o) => { S.grade = { ...S.grade, ...o }; };
  const flashback = () => grade({ sat: 0.55, tint: [1.12, 1.0, 0.84], vig: 0.5 });

  // ---- overlays: batteries follow heads (screen panels) ----
  const bats = []; let bi = 0;
  const bat = (c, pct, o = {}) => { if (bi < B.bat.length) bats.push({ m: B.bat[bi++], c, pct, ...o }); };
  S.ov.push(() => {
    if (!bats.length) return; camera.updateMatrixWorld(); const th = 2 * Math.tan((camera.fov * Math.PI) / 360), v = new THREE.Vector3();
    for (const b of bats) {
      if (!b.c.root.visible) continue; b.c.root.updateMatrixWorld(true); b.c.headG.getWorldPosition(v); const off = b.off || [0, 2.35, 0]; v.x += off[0]; v.y += off[1]; v.z += off[2];
      const dist = v.distanceTo(camera.position); v.project(camera); if (v.z > 1 || Math.abs(v.x) > 1.3 || Math.abs(v.y) > 1.3) continue;
      const blinkOn = !(b.pct <= 1.5 && !b.plus && Math.floor(f / 9) % 2 === 1);
      paintBat(b.m, b.pct, !!b.plus, blinkOn);
      const hgt = Math.min(0.07, Math.max(0.034, 1.8 / (dist * th))) * (b.k || 1);
      const hh = hgt * (b.pop ? 1 + 0.25 * b.pop : 1); overlay(b.m, Math.max(-0.82, Math.min(0.72, v.x)), Math.min(0.8 - hh, v.y), hh);
    }
  });
  const bubble = (i, c, text, f0, dy = 0.2, dx = 0) => { const m = B.bub[i]; S.ov.push(() => { c.root.updateMatrixWorld(true); const v = c.headG.getWorldPosition(new THREE.Vector3()); v.project(camera);
    paintBub(m, text); const k = ss(ramp(f, f0, f0 + 6)); overlay(m, Math.max(-0.55, Math.min(0.55, v.x + dx)), Math.min(0.74, v.y + dy), 0.085 * (0.6 + 0.4 * k)); }); };
  const dayTag = (text, f0) => S.ov.push(() => { paintDay(B.day, text); const k = ss(ramp(f, f0, f0 + 6)); overlay(B.day, 0, 0.66, 0.11 * (0.85 + 0.15 * k)); });
  const faceKey = (c, I = 5, side = 1) => { c.root.updateMatrixWorld(true); const h = c.headG.getWorldPosition(new THREE.Vector3()), cp = S.cam.pos;
    let dx = cp[0] - h.x, dz = cp[2] - h.z; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
    B.faceKey.position.set(h.x + dx * 2.4 + dz * side * 1.4, h.y + 1.2, h.z + dz * 2.4 - dx * side * 1.4); B.faceKey.intensity = I; };

  // ---- places ----
  const HOUSE = (k = 1) => { B.house.visible = true; for (const o of B.furn) o.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [HS - 4, 0, -2]; S.shadowR = 26; H.frozen();
    B.houseLights.forEach((l) => { l.intensity = l.userData.on * k; }); };
  const ROOM = (k = 1, lamp = 1) => { B.room.visible = true; B.bed.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [MB + 3, 0, -4]; S.shadowR = 22; H.frozen();
    B.roomLights[0].intensity = 26 * lamp; B.roomLights[1].intensity = 18 * k; B.roomLights[2].intensity = 10 * k; };
  // ---- people ----
  const MOMSEAT = P(-6.6, 0.6, -2), HEXSEAT = P(-3.6, 0.6, -6.8);
  const TWO = (f0, f1, o = {}) => H.move(f0, f1, P(3.6, 7.6, 6.6), P(-4.6, 5.2, -3.5), 62, { push: 0.08, drift: 0.4, ...o });
  const momSit = (face, extra = {}, mouth = null) => placeChar(CH.mom, MOMSEAT, Math.PI / 2, addPose(POSES.sit(), extra), face, H.blink(4), mouth);
  const hexSit = (face, extra = {}) => placeChar(CH.hex, HEXSEAT, 0, addPose(POSES.sit(), extra), face, H.blink(2));
  const hexStand = (pos, ry, face, extra = {}, gy = 0) => { placeChar(CH.hex, pos, ry, addPose(POSES.idle(f), extra), face, H.blink(2)); H.feet(CH.hex, gy); };
  const plateAt = (x, z) => { H.actor(B.plate); B.plate.position.set(HS + x, 4.2, z); B.plate.rotation.set(0, 0, 0); };
  const momFloor = (face, extra = {}) => { placeChar(CH.mom, P(-13.8, -1.65, 14.8), Math.PI / 2, addPose(A.bedSit, extra), face, H.blink(4)); CH.mom.root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(CH.mom.root); CH.mom.root.position.y += 0.03 - bb.min.y; };
  const floorProps = () => { H.actor(B.basketG); B.basketG.position.set(HS - 13.0, 0, 10.4); B.basketG.rotation.set(0, 0.4, 0); H.actor(B.clothes); B.clothes.position.set(HS - 10.6, 0, 16.6); B.clothes.rotation.set(0, 0.3, 0); };
  const momBed = (face, mouth = null) => { placeChar(CH.mom, Q(6, 2.75, -5.9), 0, addPose(POSES.idle(0), { neckZ: 0.05 }), face, 0, mouth); CH.mom.root.rotation.x = -Math.PI / 2; H.duvet(Q(6, 3.25, -4.45)); };
  const momUp = (face, extra = {}, mouth = null) => placeChar(CH.mom, Q(6, 0.35, -9.6), 0, addPose(A.bedSit, extra), face, H.blink(4), mouth);
  const hexBed = (face, extra = {}, x = 11.6, z = -3.6, ry = -Math.PI / 2 - 0.35) => hexStand(Q(x, 0, z), ry, face, extra);
  const LAUGH = (k = 1) => ({ waistX: 0.08 * Math.sin(f * 0.9) * k, neckX: -0.12 * k, shLZ: -0.15 * k, shRZ: 0.15 * k });
  const plus = (f0, f1) => f >= f0 && f < f1;   // the +1% charge window

  // ---------------- 1: FRAME 0. Mom asleep at the breakfast table, 1% blinking red. Hex beside her with a pancake face. ----------------
  if (f < 112) {
    HOUSE(1); momSit("sleep", { neckX: 0.3 + 0.07 * Math.sin(f * 0.22), neckZ: 0.12, shLX: -0.2, shRX: -0.2, elL: -0.3, elR: -0.3 });
    H.move(0, 111, P(-0.6, 6.2, 3.6), P(-6.6, 4.8, -2.0), 46, { push: 0.08, drift: 0.3 });
    { const c = S.cam.pos, d = [-6.0, 0, -5.6], n = Math.hypot(d[0], d[2]), k = f * 0.016; S.cam.pos = [c[0] + d[0] / n * k, c[1], c[2] + d[2] / n * k]; } focus(P(-6.6, 5.6, -2), 3);
    bat(CH.mom, 1, { k: 1.6, off: [1.8, 1.0, -1.8] });
    if (f < 66) H.hook([["MY MOM IS", "#ffffff"], ["ALMOST DEAD", "#ff3b30"]]);
    H.mood("amber"); faceKey(CH.mom, 4, 1); return S;
  }
  // ---------------- 2: Mine never drops. (Hex, 100% green) ----------------
  if (f < 165) {
    HOUSE(1); momSit("sleep", { neckX: 0.32, neckZ: 0.12 });
    const cam = P(-2.8, 5.2, 7.6); hexStand(P(-10.8, 0, 1.8), faceTo(HS - 10.8, 1.8, cam[0], cam[2]), "grin", { shRX: -1.05, elR: -0.55 });
    H.hold(B.plateH, CH.hex, "hex", "R");
    H.move(112, 164, cam, P(-10.8, 4.5, 1.8), 44, { push: 0.1, drift: 0.3 });
    bat(CH.hex, 100, { k: 1.3 });
    H.mood("amber"); faceKey(CH.hex, 4, 1); return S;
  }
  // ---------------- 3: But Mom's almost dead at 1%. Nobody knows why. (close on her, the bar blinking) ----------------
  if (f < 269) {
    HOUSE(0.9); momSit("sleep", { neckX: 0.32, neckZ: 0.12, shLX: -0.2, shRX: -0.2, elL: -0.3, elR: -0.3 });
    H.move(165, 268, P(-0.8, 6.0, -5.6), P(-6.6, 5.4, -2.0), 44, { push: 0.14, drift: -0.3 });
    bat(CH.mom, 1, { k: 1.5 });
    H.mood("amber"); grade({ expo: 0.8 }); faceKey(CH.mom, 4.5, -1); return S;
  }
  // ---------------- 4: Stress drains it. Mr. Doyle lost 30% at parents' night. (Main St, night) ----------------
  if (f < 372) {
    H.night([X - 13.5, 0, -26]); S.center = [X - 13, 0, -24]; S.shadowR = 16;
    const cam = [X - 10.8, 5.4, -17.2]; placeChar(CH.doyle, [X - 13.5, 0.5, -26], faceTo(X - 13.5, -26, cam[0], cam[2]), addPose(POSES.idle(f * 0.6), { waistX: 0.14, neckX: 0.2, shLX: 0.1, shRX: 0.1 }), f < 310 ? "worried" : "sad", H.blink(4));
    H.feet(CH.doyle, 0.5);
    H.actor(B.sign); B.sign.position.set(X - 12.4, 0.5, -30.6); B.sign.rotation.set(0, faceTo(X - 12.4, -30.6, cam[0], cam[2]), 0);
    const pct = lerp(92, 62, ss(ramp(f, 300, 360)));
    H.move(269, 371, [X - 10.2, 5.6, -15.4], [X - 12.6, 4.0, -26], 50, { push: 0.05, drift: 0.4 });
    bat(CH.doyle, pct, { k: 1.2 });
    H.mood("night"); return S;
  }
  // ---------------- 5: The mayor lost 12% to one "reply all." (Main St by the pizza place, day) ----------------
  if (f < 454) {
    H.day([40, 60, 30], false); S.center = [X - 12, 0, -18]; S.shadowR = 16;
    const hit = ss(ramp(f, 418, 426));
    placeChar(CH.mayor, [X - 12.6, 0.5, -17.2], 2.87, addPose(POSES.idle(f), { shRX: -1.35, elR: -0.45, shRZ: 0.12, neckX: 0.28 - 0.25 * hit }), hit > 0.5 ? "horror" : "smug", H.blink(3));
    H.feet(CH.mayor, 0.5); H.hold(B.phone, CH.mayor, "mayor", "R"); B.phone.rotation.y = 2.87 + Math.PI;
    H.move(372, 453, [X - 11.0, 5.4, -27.8], [X - 11.6, 4.6, -17.2], 50, { push: 0.1, drift: 0.4 });
    bat(CH.mayor, lerp(54, 42, ss(ramp(f, 424, 444))), { k: 1.2 });
    S.ov.push(() => { paintPhone(B.ph); overlay(B.ph, -0.5 - 0.7 * (1 - ss(ramp(f, 380, 392))), 0.16, 0.36); });
    H.mood("day"); return S;
  }
  // ---------------- 6: Mr. Ruiz loses 1% every "are we there yet." Road trips nearly killed him. (north street, his car) ----------------
  if (f < 594) {
    H.day([40, 60, 30], false);
    // laid out from the camera: Ruiz at R0, the two kids to his left (screen), the car behind them side-on
    const R0 = [X - 3.0, -127], d = [0.874, -0.485], r = [-d[1], d[0]], at = (u, v) => [R0[0] + r[0] * u + d[0] * v, R0[1] + r[1] * u + d[1] * v];
    const cam = [R0[0] - d[0] * 12, 5.2, R0[1] - d[1] * 12];
    B.car.visible = true; const cp = at(-1.6, 6.2); B.car.position.set(cp[0], 0.01, cp[1]); B.car.rotation.set(0, Math.atan2(r[0], r[1]), 0); H.actor(B.car);
    S.center = [R0[0], 0, R0[1]]; S.shadowR = 18;
    const asks = [515, 531, 549, 565], n = asks.filter((q) => f >= q).length;
    placeChar(CH.ruiz, [R0[0], 0.01, R0[1]], faceTo(R0[0], R0[1], cam[0], cam[2]), addPose(POSES.idle(f * 0.5), { waistX: 0.1 + 0.05 * n, neckX: 0.15 + 0.04 * n }), n >= 3 ? "sad" : "worried", H.blink(3)); H.feet(CH.ruiz, 0.01);
    for (const [k, u, v, ph] of [["kidA", -2.9, -0.4, 0], ["kidB", -4.7, 1.0, 2]]) { const p = at(u, v); placeChar(CH[k], [p[0], 0.01, p[1]], faceTo(p[0], p[1], R0[0], R0[1]) - 0.6,
      addPose(POSES.idle(f * 1.4 + ph), { shLZ: -0.35, shRZ: 0.35, elL: -0.6, elR: -0.6, neckX: -0.25 }), "grin", H.blink(ph + 1), f >= 500 ? talk(f, ph) : null); CH[k].root.scale.setScalar(0.72); H.feet(CH[k], 0.01); }
    const lk = at(-1.9, 0.2);
    H.move(454, 593, cam, [lk[0], 3.4, lk[1]], 60, { push: 0.06, drift: -0.5 });
    bat(CH.ruiz, 8 - n, { k: 1.2, pop: n && f - asks[n - 1] < 6 ? 1 - (f - asks[n - 1]) / 6 : 0 });
    if (f >= 500) bubble(0, (n % 2 ? CH.kidB : CH.kidA), "ARE WE THERE YET?", f >= 515 ? asks[Math.max(0, n - 1)] : 500, 0.2);
    H.mood("day"); return S;
  }
  // ---------------- 7: Mom's been on 1% for 12 years. (at the stove, flipping pancakes, smiling anyway) ----------------
  if (f < 670) {
    HOUSE(1);
    const flip = Math.sin(Math.max(0, f - 620) * 0.25) > 0.6 ? 1 : 0;
    placeChar(CH.mom, P(12.4, 0, -14.4), faceTo(HS + 12.4, -14.4, HS + 5.6, -5.6) + 0.55, addPose(POSES.idle(f), { shRX: -0.9 - 0.35 * flip, elR: -0.6, shLX: -0.6, elL: -0.4, neckX: 0.15 }), "smile", H.blink(4)); H.feet(CH.mom, 0);
    H.move(594, 669, P(5.6, 5.8, -5.6), P(12.0, 5.0, -14.4), 46, { push: 0.1, drift: 0.5 });
    bat(CH.mom, 1, { k: 1.3 });
    S.ov.push(() => { paintDay(B.day, "12 YEARS"); overlay(B.day, 0, 0.66, 0.1 * (0.85 + 0.15 * ss(ramp(f, 632, 638)))); });
    if (f < 632) B.day.userData.key = null;
    H.mood("amber"); faceKey(CH.mom, 3.5, 1); return S;
  }
  // ---------------- 8: Worst puns in town. Every breakfast. (Mom tells one, Hex laughs: her bar ticks +1% — the rewatch clue) ----------------
  if (f < 742) {
    HOUSE(1); const lf = f >= 712;
    momSit("grin", { shRX: -1.0, elR: -0.8, shRZ: 0.2 }, f >= 676 && f < 708 ? talk(f) : null); hexSit(lf ? "laugh" : "suspicious", lf ? LAUGH() : {}); plateAt(-3.6, -3.9);
    TWO(670, 741);
    bat(CH.mom, plus(716, 734) ? 2 : 1, { plus: plus(716, 734), pop: plus(716, 722) ? 1 - (f - 716) / 6 : 0 }); bat(CH.hex, 100);
    bubble(0, CH.mom, "LETTUCE EAT!", 676, 0.22, 0.1);
    H.mood("amber"); return S;
  }
  // ---------------- 9: She turns my pancakes into faces. (insert from above) ----------------
  if (f < 800) {
    HOUSE(1); plateAt(-3.6, -3.9);
    H.move(742, 799, P(-3.6, 10.6, -0.6), P(-3.6, 4.4, -3.9), 40, { push: 0.14, drift: 0.2 });
    H.mood("amber"); return S;
  }
  // ---------------- 10: She falls down our stairs twice a week. (Ta-da.) ----------------
  if (f < 851) {
    HOUSE(1); floorProps();
    momFloor("grin", { shLZ: -1.9, shRZ: 1.9, elL: -0.3, elR: -0.3, neckX: -0.1 });
    H.move(800, 850, P(-1.6, 4.8, 8.8), P(-13.4, 3.0, 14.6), 54, { push: 0.1, drift: 0.4 });
    bat(CH.mom, 1, { k: 1.2 });
    H.mood("amber"); faceKey(CH.mom, 4, 1); return S;
  }
  // ---------------- 11: MONDAY. I turned 13. "No more puns, Mom." ----------------
  if (f < 957) {
    HOUSE(1); const up = ss(ramp(f, 906, 914));
    H.actor(B.cake); B.cake.position.set(HS - 2.4, 4.2, -0.6); B.cake.rotation.set(0, 0.5, 0);
    momSit(f < 920 ? "smile" : "sad", { shRX: -0.7, elR: -0.6 }); hexSit(f < 906 ? "smile" : "smug", { shRX: -1.45 * up, elR: -0.1 * up, shRZ: -0.1 * up });
    TWO(851, 956);
    bat(CH.mom, 1); bat(CH.hex, 100);
    dayTag("MONDAY", 851);
    H.mood("amber"); return S;
  }
  // ---------------- 12: TUESDAY, a pun. I didn't laugh. (0.8%) ----------------
  if (f < 1022) {
    HOUSE(0.9);
    momSit("grin", { shRX: -1.0, elR: -0.8, shRZ: 0.2 }, f >= 962 && f < 990 ? talk(f) : null); hexSit("suspicious", { neckX: 0.15 }); plateAt(-3.6, -3.9);
    TWO(957, 1021, { drift: -0.4 });
    bat(CH.mom, lerp(1, 0.8, ss(ramp(f, 996, 1010)))); bat(CH.hex, 100);
    bubble(0, CH.mom, "EGG-CELLENT DAY!", 962, 0.22, 0.1);
    dayTag("TUESDAY", 957);
    H.mood("amber"); grade({ sat: 0.95 }); return S;
  }
  // ---------------- 13: WEDNESDAY, a pancake face. I didn't look. (0.5%) ----------------
  if (f < 1101) {
    HOUSE(0.8);
    momSit("worried", { shRX: -1.15, elR: -0.3, shRZ: 0.15 }); hexSit("suspicious", { shRX: -1.4, elR: -0.5, neckX: 0.4 }); plateAt(-3.6, -3.9);
    H.hold(B.phone, CH.hex, "hex", "R"); B.phone.rotation.y = Math.PI;
    TWO(1022, 1100, { push: 0.12 });
    bat(CH.mom, lerp(0.8, 0.5, ss(ramp(f, 1070, 1086)))); bat(CH.hex, 100);
    dayTag("WEDNESDAY", 1022);
    H.mood("amber"); grade({ sat: 0.85, expo: 0.8 }); return S;
  }
  // ---------------- 14: THURSDAY, she fell. I kept scrolling. (0.2%) ----------------
  if (f < 1177) {
    HOUSE(0.75); floorProps();
    momFloor("sad", { neckX: 0.2, shLX: -0.4, elL: -0.8, shRX: -0.2 });
    const cam = P(0.5, 5.6, 4.0);
    hexStand(P(-9.6, 0, 7.4), faceTo(HS - 9.6, 7.4, cam[0], cam[2]) + 0.3, "suspicious", { shRX: -1.35, elR: -0.5, neckX: 0.42 });
    H.hold(B.phone, CH.hex, "hex", "R"); B.phone.rotation.y = faceTo(HS - 9.6, 7.4, cam[0], cam[2]) + 0.3 + Math.PI;
    H.move(1101, 1176, cam, P(-12.2, 4.0, 10.2), 60, { push: 0.08, drift: 0.3 });
    bat(CH.mom, lerp(0.5, 0.2, ss(ramp(f, 1140, 1160)))); bat(CH.hex, 100);
    dayTag("THURSDAY", 1101);
    H.mood("amber"); grade({ sat: 0.75, expo: 0.74 }); return S;
  }
  // ---------------- 15: FRIDAY, she didn't get up. (0.1%, blinking red) ----------------
  if (f < 1224) {
    ROOM(0.6, 0.5); momBed("sleep");
    H.move(1177, 1223, Q(2.0, 11.8, -1.8), Q(6.0, 3.2, -8.8), 44, { push: 0.12, drift: 0.3 });
    bat(CH.mom, 0.1, { k: 1.4, off: [0, 0, -2.6] });
    dayTag("FRIDAY", 1177);
    H.mood("night"); grade({ expo: 0.72 }); return S;
  }
  // ---------------- 16: The puns. The faces. The stairs. (flashbacks: each time I laughed, +1%) ----------------
  if (f < 1304) {
    HOUSE(1);
    if (f < 1251) {
      momSit("grin", { shRX: -1.0, elR: -0.8, shRZ: 0.2 }, talk(f)); hexSit("laugh", LAUGH()); plateAt(-3.6, -3.9);
      TWO(1224, 1250, { push: 0.14 });
      bat(CH.mom, 2, { plus: f >= 1234, k: 1.2 }); bubble(0, CH.mom, "LETTUCE EAT!", 1224, 0.22, 0.1);
    } else if (f < 1278) {
      hexSit("laugh", LAUGH()); plateAt(-3.6, -3.9);
      H.move(1251, 1277, P(-0.4, 7.6, 2.6), P(-3.6, 4.9, -5.6), 46, { push: 0.12 });
      bat(CH.hex, 100);
    } else {
      floorProps(); momFloor("grin", { shLZ: -1.9, shRZ: 1.9, elL: -0.3, elR: -0.3, neckX: -0.1 });
      H.move(1278, 1303, P(-1.6, 4.8, 8.8), P(-13.4, 3.0, 14.6), 54, { push: 0.14 });
      bat(CH.mom, 2, { plus: f >= 1286, k: 1.2 });
    }
    H.mood("amber"); flashback(); return S;
  }
  // ---------------- 17: She wasn't cringe. She was charging. (Hex realises) ----------------
  if (f < 1376) {
    ROOM(0.6, 0.5);
    const cam = Q(10.0, 5.0, 9.6); hexBed(f < 1339 ? "shock" : "teary", { neckX: 0.05 }, 10.4, 0.6, faceTo(MB + 10.4, 0.6, cam[0], cam[2]));
    H.move(1304, 1375, cam, Q(10.4, 4.6, 0.6), 44, { push: 0.12, drift: 0.3 });
    bat(CH.hex, 100);
    H.mood("night"); faceKey(CH.hex, 4.5, 1); return S;
  }
  // ---------------- 18: Make someone laugh, you charge. (the rule, shown plainly: his laugh -> her +1%) ----------------
  if (f < 1432) {
    HOUSE(1);
    momSit("smile", { shRX: -1.0, elR: -0.8, shRZ: 0.2 }); hexSit("laugh", LAUGH()); plateAt(-3.6, -3.9);
    TWO(1376, 1431, { push: 0.12 });
    const ch = f >= 1392;
    bat(CH.mom, ch ? 2 : 1, { plus: ch, k: 1.5, pop: f >= 1392 && f < 1400 ? 1 - (f - 1392) / 8 : 0 }); bat(CH.hex, 100);
    H.mood("amber"); flashback(); return S;
  }
  // ---------------- 19: Twelve years, I was her charger. (beside her bed, crying) ----------------
  if (f < 1492) {
    ROOM(0.6, 0.6);
    const cam = Q(10.0, 5.0, 9.6); hexBed("cry", { neckX: 0.18 }, 10.4, 0.6, faceTo(MB + 10.4, 0.6, cam[0], cam[2]) - 0.5);
    H.move(1432, 1491, cam, Q(10.0, 4.4, 0.4), 42, { push: 0.1, drift: -0.3 });
    H.mood("night"); faceKey(CH.hex, 4, 1); return S;
  }
  // ---------------- 20: She whispered, "Watt's up?" (one eye open) ----------------
  if (f < 1536) {
    ROOM(0.7, 0.7); momBed("wink", f >= 1497 && f < 1530 ? talk(f) : null);
    H.move(1492, 1535, Q(3.6, 11.4, -3.0), Q(6.0, 3.2, -8.8), 38, { push: 0.12, drift: 0.2 });
    bat(CH.mom, 0.1, { k: 1.3, off: [0, 0, -2.6] });
    H.mood("amber"); return S;
  }
  // ---------------- 21: I laughed until I cried. ----------------
  if (f < 1585) {
    ROOM(0.8, 0.8);
    const cam = Q(10.0, 5.0, 9.6); hexBed(f < 1562 ? "laugh" : "cry", LAUGH(f < 1562 ? 1 : 0.4), 10.4, 0.6, faceTo(MB + 10.4, 0.6, cam[0], cam[2]));
    H.move(1536, 1584, cam, Q(10.4, 4.6, 0.6), 42, { push: 0.12, drift: 0.3 });
    bat(CH.hex, 100);
    H.mood("amber"); faceKey(CH.hex, 4.5, 1); return S;
  }
  // ---------------- 22: Her bar hit 100. (she sits up) ----------------
  if (f < 1631) {
    ROOM(1, 1); momUp("grin", { neckX: -0.05 });
    H.move(1585, 1630, Q(3.2, 5.4, 2.6), Q(6.0, 4.9, -9.6), 46, { push: 0.1, drift: 0.4 });
    const pct = lerp(9, 100, ss(ramp(f, 1588, 1612)));
    bat(CH.mom, pct, { k: 1.6, pop: f >= 1612 && f < 1620 ? 1 - (f - 1612) / 8 : 0 });
    H.mood("amber"); grade({ expo: 0.92 }); faceKey(CH.mom, 4, 1); return S;
  }
  // ---------------- 23: Mine never drops. Hers does. Unless I laugh. (both on 100, her next pun, his laugh) — hard cut, loops ----------------
  ROOM(1, 1); momUp("grin", { shRX: -0.9, elR: -0.7 }, f >= 1640 && f < 1670 ? talk(f) : null);
  placeChar(CH.hex, Q(9.3, 0, -7.0), Math.PI / 2 - 1.0, addPose(POSES.sit(), f < 1699 ? { neckY: -0.4 } : { ...LAUGH(), neckY: -0.4 }), f < 1699 ? "smile" : "laugh", H.blink(2));
  H.move(1631, OEND, Q(7.4, 6.8, 6.4), Q(7.8, 4.8, -8.2), 50, { push: 0.08, drift: 0.4 });
  bat(CH.mom, 100); bat(CH.hex, 100);
  if (f >= 1640) bubble(0, CH.mom, "BATTER-Y UP!", 1640, 0.3, -0.3);
  H.mood("amber"); return S;
}
