// Sets: city street + sky pop-up (origin, street runs along x, camera looks -x), park lake (x=400),
// Max's bedroom (x=-400) + kitchen (x=-410), the Developer's desk in space (x=1000)
import * as THREE from "./three.module.js";
import * as P from "./paint.js";
import { canvasTex, facadeTex, drawPanel, drawMonitor, drawClock, drawWindow, drawFeed, paintCalendar } from "./ui.js";

export const GRAD = (() => {
  const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
})();
const cache = new Map();
export function toon(color, map = null) {
  const k = color + (map ? map.uuid : "");
  if (cache.has(k)) return cache.get(k);
  const m = new THREE.MeshToonMaterial({ color: new THREE.Color(color), map, gradientMap: GRAD }); cache.set(k, m); return m;
}
function uvScale(geo, su, sv) { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; }
export function tbox(w, h, d, mat, tile = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (tile) { const uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const j = f * 4 + i; uv.setXY(j, uv.getX(j) * dims[f][0] / tile, uv.getY(j) * dims[f][1] / tile); } }
  return mesh(g, mat);
}
export function mesh(g, mat) { const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m; }
const cyl = (rt, rb, h, mat, seg = 16) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
const sph = (r, mat, ws = 20, hs = 14) => mesh(new THREE.SphereGeometry(r, ws, hs), mat);
export const W = { scene: null };
const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; W.scene.add(o); return o; };
export const flagWave = () => {};

// card-style normal/depth material (masks the ink pass like a character card)
const ND_CARD_V = `varying vec2 vUv; varying float vZ; void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.); vZ = -mv.z; gl_Position = projectionMatrix*mv; }`;
const ND_CARD_F = `uniform sampler2D map; varying vec2 vUv; varying float vZ; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(0.,0.,0., vZ/1000.); }`;
const ndCard = (tex) => new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, vertexShader: ND_CARD_V, fragmentShader: ND_CARD_F, side: THREE.DoubleSide });

function tree(x, z, h = 5, seed = 0) {
  const t = cyl(0.18, 0.25, h * 0.55, toon("#7a5638"), 8); at(t, x, h * 0.27, z);
  const cols = ["#5f9a45", "#6aa84f", "#4f8a3c"];
  for (let i = 0; i < 3; i++) { const s = sph(h * (0.28 - i * 0.04), toon(cols[(i + seed) % 3]), 12, 10); at(s, x + (i - 1) * 0.5, h * (0.62 + i * 0.12), z + (i % 2) * 0.3); }
}
function lamp(x, z, side = 1) { const p = cyl(0.06, 0.08, 4.2, toon("#3a3f4a"), 8); at(p, x, 2.1, z); const h = tbox(0.3, 0.18, 0.6, toon("#3a3f4a")); at(h, x, 4.2, z + side * 0.3); }
function facadeRow(x0, x1, zFront, dir, seed0) {
  const fcols = ["#e8b7a0", "#c9d6e8", "#f0d9a0", "#b9d8c0", "#d9b9d8", "#e6c7a8", "#a9c4e0"];
  let x = x0, k = seed0;
  while (x < x1) {
    const w = 7 + (k * 3) % 6, h = 9 + ((k * 7) % 5) * 4;
    const f = facadeTex(fcols[k % fcols.length], k);
    const mat = new THREE.MeshToonMaterial({ map: f.clone(), gradientMap: GRAD }); mat.map.repeat.set(w / 4, h / 4); mat.map.needsUpdate = true;
    const b = tbox(w, h, 8, mat); at(b, x + w / 2, h / 2, zFront + dir * 4);
    const roof = tbox(w + 0.3, 0.4, 8.3, toon("#5a5f6b")); at(roof, x + w / 2, h + 0.2, zFront + dir * 4);
    const shop = tbox(w - 0.6, 2.6, 0.1, toon(["#3a4a62", "#5a3a3a", "#2f5f6a"][k % 3])); at(shop, x + w / 2, 1.5, zFront - dir * 0.05);
    const glass = tbox(w - 1.6, 1.8, 0.06, toon("#bfe0f5")); at(glass, x + w / 2, 1.5, zFront - dir * 0.11);
    if (k % 2 === 0 && !(dir === -1 && x + w / 2 > 36 && x + w / 2 < 52)) { const aw = tbox(w * 0.8, 0.12, 1.3, toon(["#e2453c", "#2f6fd6", "#3fbf5f", "#f0b429"][k % 4])); aw.rotation.x = -dir * 0.28; at(aw, x + w / 2, 3.15, zFront - dir * 0.65); }
    x += w + 0.25; k++;
  }
}

export function buildWorld(scene) {
  W.scene = scene;
  // ---------------- city street (origin) ----------------
  // near sidewalk z -4..2 (top 0.16), road z 2..14, far sidewalk z 14..17, facades front at z -4.2 and z 17.2
  const road = mesh(new THREE.PlaneGeometry(420, 12), toon("#70757f"));
  road.rotation.x = -Math.PI / 2; road.position.set(-60, 0.0, 8); road.castShadow = false; scene.add(road);
  for (let i = -50; i <= 12; i++) { const d = tbox(2.2, 0.02, 0.22, toon("#f2efe6")); d.castShadow = false; at(d, i * 5, 0.012, 8); }
  const walk = tbox(420, 0.16, 6, toon("#c9c6bd")); at(walk, -60, 0.08, -1);
  for (let i = -130; i <= 40; i++) { const s = tbox(0.05, 0.02, 6, toon("#a9a69d")); s.castShadow = false; at(s, i * 2, 0.165, -1); }
  const kerb = tbox(420, 0.2, 0.25, toon("#9a978e")); at(kerb, -60, 0.1, 2.0);
  const walk2 = tbox(420, 0.16, 3.2, toon("#c9c6bd")); at(walk2, -60, 0.08, 15.6);
  facadeRow(-160, 60, -4.2, -1, 0);
  facadeRow(-160, 60, 17.2, 1, 3);
  for (let i = 0; i < 24; i++) { // skyline at the end of the street
    const w = 12 + (i * 5) % 14, h = 40 + ((i * 13) % 7) * 11, zz = -70 + i * 7, xx = -205 - (i % 4) * 18;
    const f = facadeTex(["#9fb3cc", "#b8c4d6", "#8ea7c4"][i % 3], i);
    const mat = new THREE.MeshToonMaterial({ map: f.clone(), gradientMap: GRAD }); mat.map.repeat.set(w / 5, h / 5); mat.map.needsUpdate = true;
    const t = tbox(w, h, w, mat); t.castShadow = false; at(t, xx, h / 2, zz);
  }
  for (const tx of [-40, -22, -4]) tree(tx, 1.15, 4.6, Math.abs(tx) & 3);
  for (const lx of [-31, -13, 5]) lamp(lx, 1.6, 1);
  for (const lx of [-50, -26, -2]) lamp(lx, 14.6, -1);
  { // bus stop for the tired crowd (x 24..29, near sidewalk)
    const roofB = tbox(5, 0.12, 1.7, toon("#3a3f4a")); at(roofB, 26.5, 2.65, -2.6);
    for (const px of [24.2, 28.8]) { const p = cyl(0.05, 0.05, 2.6, toon("#3a3f4a"), 6); at(p, px, 1.4, -3.3); }
    const bench = tbox(3.2, 0.1, 0.55, toon("#8a5a36")); at(bench, 26.5, 0.6, -3.0);
    const skirt = tbox(3.1, 0.46, 0.46, toon("#3a3f4a")); at(skirt, 26.5, 0.33, -3.0);
    const back = tbox(4.6, 2.0, 0.05, toon("#cfe6f5")); at(back, 26.5, 1.45, -3.4);
    const sign = tbox(0.7, 0.7, 0.06, toon("#2f6fd6")); at(sign, 23.6, 2.6, -3.3);
    const sp = cyl(0.04, 0.04, 2.6, toon("#3a3f4a"), 6); at(sp, 23.6, 1.3, -3.36);
  }
  // the update pop-up in the sky, at the end of the street, facing +x
  W.panel = canvasTex(1024, 600);
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(88, 51.6), new THREE.MeshBasicMaterial({ map: W.panel.tex, transparent: true, fog: false, depthWrite: false }));
  pm.position.set(-175, 64, 6.5); pm.rotation.y = Math.PI / 2; pm.userData.nd = "card"; pm.userData.ndMat = ndCard(W.panel.tex);
  pm.material.depthTest = false; pm.userData.ndMat.depthTest = false; pm.userData.ndMat.depthWrite = false; pm.renderOrder = 20; scene.add(pm); W.panelMesh = pm;
  drawPanel(W.panel, "install", 0.05);

  // ---------------- park lake (x = 400): pond centre (400, -18), shore at z ≈ -6 ----------------
  const px = 400;
  const grass = mesh(new THREE.PlaneGeometry(300, 300), toon("#86c860"));
  grass.rotation.x = -Math.PI / 2; grass.position.set(px, 0.005, 0); grass.castShadow = false; scene.add(grass);
  const wt = P.water(); W.waterTex = wt;
  const pond = mesh(uvScale(new THREE.CircleGeometry(12, 56), 3, 3), toon("#5aaee8"));
  pond.rotation.x = -Math.PI / 2; pond.scale.set(2.2, 1, 1); pond.position.set(px, 0.04, -18); pond.castShadow = false; scene.add(pond);
  for (let i = 0; i < 56; i++) { const a = (i / 56) * Math.PI * 2; const r = sph(0.42 + (i % 3) * 0.12, toon(["#a59a8a", "#8f8475", "#b8ad9c"][i % 3]), 8, 6); r.scale.y = 0.5; at(r, px + Math.cos(a) * 12 * 2.2, 0.1, -18 + Math.sin(a) * 12); }
  for (const [tx, tz, h] of [[-30, -6, 6], [30, -8, 6.5], [-14, -36, 7], [6, -38, 7.5], [20, -35, 6.5], [-30, -30, 6], [34, -26, 6], [-6, -40, 6]]) tree(px + tx, tz, h, Math.abs(tx) & 3);
  const bench2 = tbox(2.4, 0.1, 0.5, toon("#6b4a2e")); at(bench2, px + 7, 0.55, -3);
  for (let i = 0; i < 16; i++) { const w = 14, h = 26 + (i * 11) % 30; const f = facadeTex(["#b8c8dc", "#c9d4e2"][i % 2], i); const mat = new THREE.MeshToonMaterial({ map: f.clone(), gradientMap: GRAD }); mat.map.repeat.set(w / 5, h / 5); mat.map.needsUpdate = true; const t = tbox(w, h, w, mat); t.castShadow = false; at(t, px - 120 + i * 16, h / 2, -170); }

  // ---------------- apartment: bedroom x=-400, kitchen x=-410 ----------------
  function room(cx, wallCol) {
    const fl = tbox(5.2, 0.1, 5.2, toon("#ffffff", P.planks()), 1.2); at(fl, cx, -0.05, -0.1);
    const parts = [[tbox(5.2, 3.2, 0.12, toon(wallCol)), cx, 1.6, -2.7], [tbox(0.12, 3.2, 5.2, toon(wallCol)), cx - 2.6, 1.6, -0.1],
      [tbox(0.12, 3.2, 5.2, toon(wallCol)), cx + 2.6, 1.6, -0.1], [tbox(5.2, 0.1, 5.2, toon("#f4f1ea")), cx, 3.25, -0.1]];
    for (const [m, x, y, z] of parts) { m.castShadow = false; at(m, x, y, z); }
    const base = tbox(5.2, 0.14, 0.04, toon("#ffffff")); base.castShadow = false; at(base, cx, 0.07, -2.63);
  }
  room(-400, "#9fb8d9");
  room(-410, "#f2d9a8");
  W.winBed = canvasTex(512, 384); W.winKit = canvasTex(512, 384);
  for (const [wx, P2] of [[-400.75, W.winBed], [-408.7, W.winKit]]) {
    const frame = tbox(1.7, 1.4, 0.08, toon("#ffffff")); frame.castShadow = false; at(frame, wx, 1.9, -2.62);
    const view = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshBasicMaterial({ map: P2.tex })); view.position.set(wx, 1.9, -2.57); view.userData.nd = "world"; scene.add(view);
    const bar = tbox(0.06, 1.2, 0.03, toon("#ffffff")); bar.castShadow = false; at(bar, wx, 1.9, -2.55);
    const bar2 = tbox(1.5, 0.06, 0.03, toon("#ffffff")); bar2.castShadow = false; at(bar2, wx, 1.9, -2.55);
    const sill = tbox(1.8, 0.06, 0.18, toon("#ffffff")); at(sill, wx, 1.18, -2.55);
  }
  drawWindow(W.winBed, "evening"); drawWindow(W.winKit, "day");
  // single bed centred x=-399, head against the back wall
  const bx = -399;
  const bf = tbox(1.5, 0.35, 2.2, toon("#8a6a4a")); at(bf, bx, 0.22, -1.5);
  const head = tbox(1.5, 1.0, 0.12, toon("#8a6a4a")); at(head, bx, 0.75, -2.55);
  const matt = tbox(1.42, 0.22, 2.1, toon("#f4f1ea")); at(matt, bx, 0.5, -1.5);
  W.blanket = tbox(1.46, 0.2, 1.3, toon("#e2a33c")); at(W.blanket, bx, 0.68, -0.98);
  const fold = tbox(1.47, 0.08, 0.16, toon("#f4f1ea")); at(fold, bx, 0.79, -1.58);
  const pil = tbox(0.9, 0.18, 0.4, toon("#ffffff")); at(pil, bx, 0.7, -2.25);
  const ns = tbox(0.5, 0.56, 0.45, toon("#8a6a4a")); at(ns, -397.75, 0.28, -2.3);
  const lampB = cyl(0.12, 0.16, 0.24, toon("#ffd27a"), 12); at(lampB, -397.75, 0.7, -2.3);
  // wall clock over the bed
  W.clock = canvasTex(400, 200);
  const clk = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.31, 0.06), [toon("#2b2d36"), toon("#2b2d36"), toon("#2b2d36"), toon("#2b2d36"), new THREE.MeshBasicMaterial({ map: W.clock.tex }), toon("#2b2d36")]);
  clk.castShadow = false; at(clk, bx, 2.28, -2.6); drawClock(W.clock, "11:00");
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.95), toon("#ffffff", (() => { const c = canvasTex(256, 352); const g = c.g; g.fillStyle = "#1e2a4a"; g.fillRect(0, 0, 256, 352); g.fillStyle = "#ffd84a"; for (let i = 0; i < 30; i++) g.fillRect((i * 83) % 256, (i * 57) % 352, 3, 3); g.fillStyle = "#e2453c"; g.beginPath(); g.moveTo(128, 60); g.lineTo(170, 230); g.lineTo(86, 230); g.fill(); g.fillStyle = "#f4f1ea"; g.fillRect(100, 140, 56, 120); g.fillStyle = "#ffb347"; g.beginPath(); g.moveTo(100, 260); g.lineTo(128, 320); g.lineTo(156, 260); g.fill(); c.tex.needsUpdate = true; return c.tex; })()));
  poster.position.set(-397.65, 1.85, -2.63); scene.add(poster);
  W.phoneGlow = new THREE.PointLight("#7fc4ff", 0, 2.2, 1.6); W.phoneGlow.position.set(bx, 1.35, -1.15); scene.add(W.phoneGlow);
  W.bedLamp = new THREE.PointLight("#ffc27a", 0, 6, 1.3); W.bedLamp.position.set(-397.9, 1.3, -1.6); scene.add(W.bedLamp);
  // kitchen
  const tbl = tbox(1.6, 0.08, 0.9, toon("#c79a62")); at(tbl, -410, 0.78, -0.75);
  for (const sx of [-0.7, 0.7]) for (const sz of [-0.35, 0.35]) { const l = tbox(0.06, 0.78, 0.06, toon("#8a6a4a")); at(l, -410 + sx, 0.39, -0.75 + sz); }
  const bowl = cyl(0.14, 0.09, 0.08, toon("#f4f6fa"), 16); at(bowl, -409.55, 0.86, -0.55);
  const toast = tbox(0.16, 0.03, 0.14, toon("#d9a441")); at(toast, -410.5, 0.835, -0.5);
  const fridge = tbox(0.8, 1.9, 0.7, toon("#e9ecf2")); at(fridge, -411.9, 0.95, -2.25);
  const ctr = tbox(1.6, 0.9, 0.6, toon("#c9a47a")); at(ctr, -408.4, 0.45, -2.3);
  const kl = new THREE.PointLight("#ffe2b0", 0, 7, 1.3); kl.position.set(-410, 2.6, 0.4); scene.add(kl); W.kitLamp = kl;
  // the phone (insert close-up, lives in the bedroom)
  W.feed = canvasTex(600, 1300); drawFeed(W.feed, 0, []);
  const ph = new THREE.Group();
  const body = mesh(new THREE.BoxGeometry(0.078, 0.162, 0.009), toon("#22232b")); ph.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.0702, 0.152), new THREE.MeshBasicMaterial({ map: W.feed.tex, fog: false })); scr.position.z = 0.0047; scr.userData.nd = "world"; ph.add(scr);
  ph.position.set(bx, 1.3, -1.0); ph.visible = false; scene.add(ph); W.phone = ph;

  // ---------------- the Developer, in space (x = 1000) ----------------
  const sx = 1000;
  const plat = cyl(3.0, 2.0, 0.5, toon("#8a7f9a"), 28); at(plat, sx, -0.25, -0.6);
  const rockU = sph(2.1, toon("#6e6380"), 12, 8); rockU.scale.set(1.3, 0.8, 1.2); at(rockU, sx, -1.2, -0.6);
  const desk = tbox(2.0, 0.08, 0.8, toon("#e9ecf2")); at(desk, sx + 0.35, 0.78, -1.3);
  for (const dx of [-0.9, 0.9]) { const l = tbox(0.06, 0.78, 0.7, toon("#9aa1a8")); at(l, sx + 0.35 + dx, 0.39, -1.3); }
  W.mon = canvasTex(800, 500); drawMonitor(W.mon, false, 0);
  const monB = tbox(1.1, 0.72, 0.06, toon("#22232b")); at(monB, sx + 0.45, 1.42, -1.55);
  const monS = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.638), new THREE.MeshBasicMaterial({ map: W.mon.tex, fog: false })); monS.position.set(sx + 0.45, 1.42, -1.515); monS.userData.nd = "world"; scene.add(monS);
  const stand = tbox(0.08, 0.3, 0.08, toon("#22232b")); at(stand, sx + 0.45, 0.95, -1.56);
  const kb = tbox(0.7, 0.04, 0.22, toon("#3a3d47")); at(kb, sx + 0.45, 0.84, -1.05);
  W.undoKey = tbox(0.14, 0.05, 0.11, toon("#e2453c")); at(W.undoKey, sx + 0.95, 0.85, -1.05);
  const mug = cyl(0.06, 0.06, 0.12, toon("#2f6fd6"), 12); at(mug, sx + 1.1, 0.88, -1.4);
  const earthTex = canvasTex(1024, 512); { const g = earthTex.g; g.fillStyle = "#2f7fd0"; g.fillRect(0, 0, 1024, 512); g.fillStyle = "#5fbf5f"; for (const [x2, y2, a, b] of [[200, 180, 140, 110], [260, 330, 70, 120], [520, 160, 160, 90], [560, 300, 90, 120], [800, 200, 150, 110], [880, 380, 70, 50]]) { g.beginPath(); g.ellipse(x2, y2, a, b, 0.3, 0, 7); g.fill(); } g.fillStyle = "#f4f6fa"; g.fillRect(0, 0, 1024, 30); g.fillRect(0, 482, 1024, 30); earthTex.tex.needsUpdate = true; }
  W.earth = sph(4.2, new THREE.MeshToonMaterial({ map: earthTex.tex, gradientMap: GRAD }), 40, 28); W.earth.castShadow = false; at(W.earth, sx + 2.6, 5.2, -18);
  for (let i = 0; i < 7; i++) { const a = sph(0.25 + (i % 3) * 0.18, toon("#8a7f9a"), 8, 6); a.castShadow = false; at(a, sx - 7 + i * 2.6, 1.2 + (i % 3) * 2.2, -7 - (i % 2) * 5); }

  // ---------------- v1.02: office entrance on the near street (x = 44) ----------------
  { const ox = 44;
    const wallO = tbox(9, 6, 0.3, toon("#d9dee6")); wallO.castShadow = false; at(wallO, ox, 3.0, -4.05);
    const door = tbox(1.9, 2.5, 0.12, toon("#2b3a55")); at(door, ox, 1.41, -3.86);
    const dglass = tbox(1.5, 2.0, 0.04, toon("#a9d4f2")); dglass.castShadow = false; at(dglass, ox, 1.45, -3.79);
    const dbar = tbox(0.05, 2.0, 0.05, toon("#2b3a55")); at(dbar, ox, 1.45, -3.76);
    const canopy = tbox(3.2, 0.14, 1.2, toon("#2f6fd6")); at(canopy, ox, 3.0, -3.4);
    const sign = canvasTex(1024, 256); { const g = sign.g; g.fillStyle = "#2f6fd6"; g.fillRect(0, 0, 1024, 256); g.fillStyle = "#ffffff"; g.font = "170px 'Archivo Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("OFFICE", 512, 136); g.lineWidth = 18; g.strokeStyle = "#241726"; g.strokeRect(9, 9, 1006, 238); sign.tex.needsUpdate = true; }
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({ map: sign.tex })); sm.position.set(ox, 4.0, -3.88); scene.add(sm);
    W.clock2 = canvasTex(400, 200);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 0.08), [toon("#2b2d36"), toon("#2b2d36"), toon("#2b2d36"), toon("#2b2d36"), new THREE.MeshBasicMaterial({ map: W.clock2.tex }), toon("#2b2d36")]);
    c2.castShadow = false; at(c2, ox + 1.55, 2.62, -3.86); drawClock(W.clock2, "8:59");
    for (const px2 of [ox - 2.6, ox + 2.6]) { const pot = cyl(0.3, 0.24, 0.5, toon("#b5653f"), 12); at(pot, px2, 0.41, -3.4); const bush = sph(0.45, toon("#5f9a45"), 12, 10); at(bush, px2, 0.95, -3.4); }
  }
  // ---------------- v1.02: traffic jam on the road (two lanes) ----------------
  W.cars = [];
  const carCols = ["#e2453c", "#2f6fd6", "#f0b429", "#3fbf5f", "#f4f1ea", "#7b5ac9", "#2c3550", "#f08a2c"];
  function car(x, z, col) {
    const g = new THREE.Group();
    const body = tbox(4.0, 0.75, 1.8, toon(col)); body.position.set(0, 0.68, 0); g.add(body);
    const cab = tbox(2.1, 0.62, 1.62, toon(col)); cab.position.set(-0.25, 1.35, 0); g.add(cab);
    const win = tbox(2.14, 0.4, 1.66, toon("#bfe0f5")); win.position.set(-0.25, 1.38, 0); win.castShadow = false; g.add(win);
    for (const [wx, wz] of [[1.3, 0.86], [1.3, -0.86], [-1.3, 0.86], [-1.3, -0.86]]) { const wh = cyl(0.34, 0.34, 0.22, toon("#22232b"), 14); wh.rotation.x = Math.PI / 2; wh.position.set(wx, 0.34, wz); g.add(wh); }
    const hl = tbox(0.05, 0.16, 0.4, toon("#fff3b0")); hl.position.set(-2.0, 0.78, 0.55); g.add(hl); const hl2 = hl.clone(); hl2.position.z = -0.55; g.add(hl2);
    g.position.set(x, 0, z); scene.add(g); W.cars.push(g); return g;
  }
  let ci = 0;
  for (const x of [-3, -9.5, -16, -22.5, -29, -35.5, -42]) car(x, 5.0, carCols[ci++ % 8]);
  for (const x of [-6, -12.5, -19, -25.5, -32, -38.5, -45]) car(x, 10.6, carCols[ci++ % 8]);

  // ---------------- v1.02: Max's office (x = -420) ----------------
  {
  room(-420, "#dfe7ef");
  W.winOff = canvasTex(512, 384);
  { const wx = -421.4;
    const frame = tbox(1.7, 1.4, 0.08, toon("#ffffff")); frame.castShadow = false; at(frame, wx, 1.9, -2.62);
    const view = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshBasicMaterial({ map: W.winOff.tex })); view.position.set(wx, 1.9, -2.57); view.userData.nd = "world"; scene.add(view);
    const bar = tbox(0.06, 1.2, 0.03, toon("#ffffff")); bar.castShadow = false; at(bar, wx, 1.9, -2.55);
    drawWindow(W.winOff, "day"); }
  const desk = tbox(1.7, 0.06, 0.8, toon("#ece6dc")); at(desk, -419.7, 0.76, -2.15);
  for (const dx of [-0.8, 0.8]) { const l = tbox(0.05, 0.76, 0.72, toon("#9aa1a8")); at(l, -419.7 + dx, 0.38, -2.15); }
  const mon = tbox(0.8, 0.5, 0.05, toon("#22232b")); at(mon, -419.6, 1.18, -2.4);
  const monS = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.44), new THREE.MeshBasicMaterial({ map: (() => { const c = canvasTex(512, 300); const g = c.g; g.fillStyle = "#eef3fa"; g.fillRect(0, 0, 512, 300); g.fillStyle = "#2f6fd6"; g.fillRect(0, 0, 512, 46); g.fillStyle = "#c9d6e8"; for (let i = 0; i < 6; i++) g.fillRect(24, 70 + i * 36, 300 - (i * 37) % 120, 18); g.fillStyle = "#3fbf5f"; for (let i = 0; i < 5; i++) g.fillRect(360 + i * 26, 250 - (30 + i * 28), 18, 30 + i * 28); c.tex.needsUpdate = true; return c.tex; })() }));
  monS.position.set(-419.6, 1.18, -2.37); monS.userData.nd = "world"; scene.add(monS);
  const stand = tbox(0.06, 0.2, 0.06, toon("#22232b")); at(stand, -419.6, 0.88, -2.42);
  const kb = tbox(0.5, 0.03, 0.16, toon("#3a3d47")); at(kb, -419.6, 0.8, -2.0);
  const mugO = cyl(0.05, 0.05, 0.11, toon("#e2453c"), 12); at(mugO, -419.05, 0.84, -2.0);
  // office chair, turned so its back faces Max (who arrives from the left)
  const seat = tbox(0.52, 0.08, 0.52, toon("#2c3550")); at(seat, -419.95, 0.5, -1.45);
  const backr = tbox(0.07, 0.62, 0.5, toon("#2c3550")); at(backr, -420.22, 0.86, -1.45);
  const pole = cyl(0.04, 0.04, 0.4, toon("#9aa1a8"), 8); at(pole, -419.95, 0.26, -1.45);
  const base = cyl(0.3, 0.3, 0.05, toon("#3a3d47"), 10); at(base, -419.95, 0.05, -1.45);
  const shelf = tbox(1.1, 0.05, 0.3, toon("#c79a62")); at(shelf, -421.6, 1.6, -2.5);
  for (let i = 0; i < 6; i++) { const b = tbox(0.1, 0.32, 0.24, toon(["#e2453c", "#2f6fd6", "#f0b429", "#3fbf5f"][i % 4])); at(b, -421.95 + i * 0.13, 1.79, -2.5); }
  const potO = cyl(0.18, 0.14, 0.34, toon("#b5653f"), 12); at(potO, -417.95, 0.17, -2.3);
  for (let i = 0; i < 4; i++) { const lf = sph(0.22, toon(["#5f9a45", "#6aa84f"][i % 2]), 10, 8); at(lf, -417.95 + (i % 2 ? 0.12 : -0.12), 0.55 + i * 0.14, -2.3 + (i > 1 ? 0.08 : -0.06)); }
  const cal = canvasTex(360, 420); paintCalendar(cal.g, 360, 420, "FRIDAY"); cal.tex.needsUpdate = true;
  const calM = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.72), new THREE.MeshBasicMaterial({ map: cal.tex })); calM.position.set(-419.65, 2.15, -2.63); scene.add(calM);
  }
  return W;
}
