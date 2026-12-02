// Blocky sets (studs): a city street (origin, road runs along z, camera looks -z) and Max's bedroom (x = 1000).
import * as THREE from "./three.module.js";
import { plastic, ctex } from "./blocky.js";
import { paintPanel, drawWindow, canvasTex } from "./ui.js";

const HEAD = "'Archivo Black', 'Fira Sans', sans-serif";
export const W = { scene: null, ui: null };
function box(w, h, d, mat, x, y, z, o = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
  if (o.ry) m.rotation.y = o.ry; m.castShadow = o.cast ?? true; m.receiveShadow = true; m.userData.nd = "world"; W.scene.add(m); return m;
}
function cyl(rt, rb, h, mat, x, y, z, seg = 20, o = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; m.userData.nd = "world"; W.scene.add(m); return m;
}
function sph(r, mat, x, y, z, sy = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), mat); m.position.set(x, y, z); m.scale.y = sy; m.castShadow = true; m.receiveShadow = true; m.userData.nd = "world"; W.scene.add(m); return m; }
const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
const mcache = new Map();
const col = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mcache.has(k)) mcache.set(k, plastic({ color: c, ...o })); return mcache.get(k); };

// ------------------------------------------------------------------ textures
const studs = (base) => ctex(256, 256, (g, w) => {
  g.fillStyle = base; g.fillRect(0, 0, w, w);
  for (const [x, y] of [[64, 64], [192, 64], [64, 192], [192, 192]]) {
    g.fillStyle = "rgba(0,0,0,0.10)"; g.beginPath(); g.arc(x + 4, y + 5, 34, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,0.10)"; g.beginPath(); g.arc(x - 3, y - 3, 32, 0, 7); g.fill();
  }
});
const tiles = (base, line) => ctex(256, 256, (g, w) => { g.fillStyle = base; g.fillRect(0, 0, w, w); g.strokeStyle = line; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, w - 6); });
const planks = () => ctex(512, 512, (g, w) => {
  const cols = ["#b98552", "#c4915c", "#ad7a49", "#bf8a55"];
  for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % 4]; g.fillRect(0, i * 64, w, 64); g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(0, i * 64, w, 4); g.fillRect(((i * 173) % 400) + 40, i * 64, 4, 64); }
});
function facade(base, glass, cols, floors, shop) {
  return ctex(512, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const fh = h / floors, cw = w / cols;
    for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
      if (shop && f === floors - 1) continue;
      const x = c * cw + cw * 0.18, y = f * fh + fh * 0.2, ww = cw * 0.64, hh = fh * 0.55;
      g.fillStyle = "rgba(0,0,0,0.22)"; g.fillRect(x - 6, y - 6, ww + 12, hh + 14);
      g.fillStyle = (f * 7 + c * 3) % 5 === 0 ? "#ffe9a8" : glass; g.fillRect(x, y, ww, hh);
      g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x + ww * 0.1, y + hh * 0.1, ww * 0.12, hh * 0.75);
      g.fillStyle = "#f4f4f2"; g.fillRect(x - 6, y + hh, ww + 12, 8);
    }
    g.fillStyle = "rgba(0,0,0,0.12)"; for (let f = 1; f < floors; f++) g.fillRect(0, f * fh - 3, w, 6);
  });
}
function signTex(text, bg, fg = "#ffffff") {
  return ctex(1024, 256, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `150px ${HEAD}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, h / 2 + 8); g.lineWidth = 16; g.strokeStyle = "rgba(0,0,0,0.35)"; g.strokeRect(8, 8, w - 16, h - 16); });
}

function grandpaPhoto() {
  return ctex(300, 400, (g, w, h) => {
    g.fillStyle = "#e9dcc0"; g.fillRect(0, 0, w, h); g.fillStyle = "#c9b08a"; g.fillRect(14, 14, w - 28, h - 28);
    const ink = "#3a2a1c";
    g.fillStyle = "#8a6a4c"; g.fillRect(70, 250, 160, 150);                       // cardigan
    g.fillStyle = "#e8c8a2"; g.fillRect(95, 120, 110, 120);                       // head
    g.fillStyle = "#5a3f28"; g.fillRect(55, 105, 190, 16); g.fillRect(100, 55, 100, 55); g.fillStyle = "#2a2018"; g.fillRect(100, 92, 100, 13);   // fedora
    g.fillStyle = ink; g.fillRect(122, 162, 12, 18); g.fillRect(166, 162, 12, 18);
    g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); g.arc(128, 171, 17, 0, 7); g.stroke(); g.beginPath(); g.arc(172, 171, 17, 0, 7); g.stroke();
    g.fillStyle = "#d8d8d8"; g.fillRect(126, 196, 48, 9); g.strokeStyle = ink; g.beginPath(); g.arc(150, 205, 16, 0.2, Math.PI - 0.2); g.stroke();
    g.fillStyle = "#f2c79a"; g.fillRect(215, 300, 60, 70); g.fillStyle = "#c9962c"; g.fillRect(212, 285, 66, 22);   // little Patch in the corner
    g.fillStyle = "rgba(255,240,210,0.18)"; g.fillRect(0, 0, w, h);
  });
}

// ------------------------------------------------------------------ street pieces
function building(x, z, w, d, h, base, glass, shop, sideFacing) {
  const tex = facade(base, glass, Math.max(2, Math.round(w / 9)), Math.max(3, Math.round(h / 11)), !!shop);
  const fm = plastic({ map: tex }), side = col(base), roof = col("#5d6270");
  const mats = sideFacing > 0 ? [fm, side, roof, roof, side, side] : [side, fm, roof, roof, side, side];
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats); b.position.set(x, h / 2, z); b.castShadow = true; b.receiveShadow = true; b.userData.nd = "world"; W.scene.add(b);
  box(w + 0.6, 1.2, d + 0.6, col(base, { roughness: 0.6 }), x, h + 0.6, z);
  if (shop) {
    const fx = x + sideFacing * (w / 2 + 0.05);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.3, 8, d * 0.7), col("#a9d4f2", { roughness: 0.15, envMapIntensity: 1.2 })); win.position.set(fx, 4.6, z); win.userData.nd = "world"; W.scene.add(win);
    const aw = new THREE.Mesh(new THREE.BoxGeometry(5, 0.6, d * 0.8), col(shop.awning)); aw.position.set(fx + sideFacing * 2.4, 10, z); aw.rotation.z = sideFacing * 0.25; aw.castShadow = true; aw.userData.nd = "world"; W.scene.add(aw);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.7, d * 0.7 / 4), new THREE.MeshStandardMaterial({ map: signTex(shop.name, shop.color), roughness: 0.5, emissive: "#ffffff", emissiveIntensity: 0.15, emissiveMap: null }));
    sg.position.set(fx + sideFacing * 0.25, 12.6, z); sg.rotation.y = sideFacing * Math.PI / 2; sg.userData.nd = "world"; W.scene.add(sg);
  }
}
function tree(x, z, s = 1) {
  cyl(0.7 * s, 0.9 * s, 7 * s, col("#7a5234"), x, 3.5 * s, z, 12);
  const g = ["#4caf50", "#43a047", "#5cbf5c"];
  sph(3.4 * s, col(g[0]), x, 8.5 * s, z); sph(2.6 * s, col(g[1]), x + 1.8 * s, 7.6 * s, z + 0.8 * s); sph(2.4 * s, col(g[2]), x - 1.6 * s, 7.9 * s, z - 0.6 * s);
}
function lamp(x, z, side) {
  cyl(0.3, 0.38, 14, col("#3d4250", { roughness: 0.35 }), x, 7, z, 12);
  box(4, 0.5, 0.6, col("#3d4250", { roughness: 0.35 }), x + side * 2, 14, z);
  const head = box(1.4, 0.5, 1.2, plastic({ color: "#fff3c4", emissive: "#ffd98a", emissiveIntensity: 0.4 }), x + side * 3.6, 13.7, z, { cast: false });
  const L = new THREE.PointLight(0xffc979, 0, 46, 1.6); L.position.set(x + side * 3.6, 12.8, z); W.scene.add(L);
  (W.lamps ||= []).push({ L, head });
}
function car(x, z, c, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; W.scene.add(g);
  const add = (geo, mat, px, py, pz, rx = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.rotation.set(rx, 0, rz); m.castShadow = true; m.receiveShadow = true; m.userData.nd = "world"; g.add(m); return m; };
  add(new THREE.BoxGeometry(6, 2, 12), col(c, { roughness: 0.3 }), 0, 1.9, 0);
  add(new THREE.BoxGeometry(5.4, 2, 6.5), col(c, { roughness: 0.3 }), 0, 3.9, -0.6);
  add(new THREE.BoxGeometry(5.5, 1.5, 6.6), col("#a9d4f2", { roughness: 0.1, envMapIntensity: 1.3 }), 0, 4.0, -0.6);
  for (const [wx, wz] of [[2.9, 3.8], [-2.9, 3.8], [2.9, -3.8], [-2.9, -3.8]]) add(new THREE.CylinderGeometry(1.25, 1.25, 1, 20), col("#22232b", { roughness: 0.7 }), wx, 1.25, wz, 0, Math.PI / 2);
  for (const sx of [-1.8, 1.8]) add(new THREE.BoxGeometry(1.2, 0.6, 0.2), col("#fff3c4", { emissive: "#fff3c4", emissiveIntensity: 0.5 }), sx, 2.1, 6.0);
  return g;
}
function cloud(x, y, z, s) { const m = col("#ffffff", { roughness: 0.9, envMapIntensity: 0.3 }); for (const [dx, dy, r] of [[0, 0, 7], [7, -1, 5.5], [-7, -1.5, 5], [3, 3, 5]]) { const c = sph(r * s, m, x + dx * s, y + dy * s, z, 0.6); c.castShadow = false; c.userData.nd = "hide"; } }

// ------------------------------------------------------------------ UI planes (drawn on top after the post pass)
export function uiPanel(w, h, cw = 1024, chh = 600) {
  const P = canvasTex(cw, chh);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: P.tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  W.ui.add(m); m.userData.P = P; return m;
}

export function buildWorld(scene, uiScene) {
  W.scene = scene; W.ui = uiScene;
  // ---------------- street: road x -12..12 along z; sidewalks to |x| 22; buildings beyond
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), plastic({ map: rep(studs("#5fb75a"), 225, 225), roughness: 0.6 }));
  grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02; grass.receiveShadow = true; grass.userData.nd = "world"; scene.add(grass);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(24, 700), plastic({ map: rep(studs("#4a4e58"), 6, 175), roughness: 0.7 }));
  road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, -250); road.receiveShadow = true; road.userData.nd = "world"; scene.add(road);
  for (let z = 30; z > -560; z -= 14) box(0.8, 0.06, 6, col("#f4f1e4", { roughness: 0.6 }), 0, 0.04, z, { cast: false });
  for (let i = 0; i < 6; i++) box(2.2, 0.06, 7, col("#f4f1e4", { roughness: 0.6 }), -9 + i * 3.6, 0.04, -40, { cast: false });
  for (const s of [-1, 1]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(10, 0.5, 700), plastic({ map: rep(tiles("#cfd2d8", "#b3b7c0"), 2.5, 175), roughness: 0.7 }));
    sw.position.set(s * 17, 0.25, -250); sw.receiveShadow = true; sw.userData.nd = "world"; scene.add(sw);
    box(0.6, 0.6, 700, col("#9ea3ad"), s * 12.2, 0.3, -250, { cast: false });
  }
  const shops = { 0: { name: "PIZZA", color: "#e2453c", awning: "#e2453c" }, 2: { name: "CAFE", color: "#7b4a2e", awning: "#3fbf5f" }, 5: { name: "ARCADE", color: "#7b5ac9", awning: "#f0b429" } };
  const bcols = ["#e9b8a2", "#c9d8ea", "#f2dc9e", "#b8dcc2", "#dcbcdc", "#ecc6a6", "#a9c6e4", "#f4b6b6"];
  for (const s of [-1, 1]) {
    let z = 24, k = s > 0 ? 3 : 0;
    while (z > -420) {
      const d = 22 + (k * 7) % 14, h = 26 + ((k * 13) % 6) * 9, w = 26;
      building(s * (22 + w / 2), z - d / 2, w, d, h, bcols[k % bcols.length], "#9fd0f2", s > 0 ? shops[k] : shops[k + 1], -s);
      z -= d + 1; k++;
    }
  }
  for (let i = 0; i < 18; i++) { const w = 30 + (i * 7) % 20, h = 90 + (i * 37) % 80, x = -260 + i * 30; box(w, h, w, plastic({ map: facade(["#b9c7da", "#c9d3e2", "#a9bcd6"][i % 3], "#8fb8e0", 4, 10, false) }), x, h / 2, -520 - (i % 3) * 30, { cast: false }); }
  for (const z of [6, -26, -58, -90, -122]) { tree(-17.5, z, 0.95); if (z !== 6) tree(17.5, z - 16, 0.95); }
  for (const z of [-10, -74, -138]) { lamp(-13.2, z, 1); lamp(13.2, z - 32, -1); }
  car(-6, -22, "#e2453c"); car(6, -70, "#2f6fd6", Math.PI); car(-6, -110, "#f0b429"); car(6, -150, "#3fbf5f", Math.PI);
  for (const [x, y, z, s] of [[-80, 150, -380, 2.2], [60, 170, -420, 2.6], [150, 130, -300, 1.8], [-160, 120, -250, 1.6], [10, 200, -500, 3]]) cloud(x, y, z, s);
  // bench + hydrant on the right sidewalk
  box(6, 0.4, 2, col("#8a5a36"), 19.5, 2.0, -16); box(6, 1.6, 0.4, col("#8a5a36"), 19.5, 3.0, -16.9);
  for (const dx of [-2.5, 2.5]) box(0.4, 1.8, 1.8, col("#3d4250"), 19.5 + dx, 1.3, -16);
  cyl(0.6, 0.7, 2.2, col("#e2453c", { roughness: 0.3 }), 13.4, 1.6, -62, 16); sph(0.62, col("#e2453c", { roughness: 0.3 }), 13.4, 2.7, -62);

  // ---------------- bedroom (x = 1000): floor y 0, back wall z = -14, side walls x ±16
  const BX = 1000;
  const fl = new THREE.Mesh(new THREE.BoxGeometry(32, 0.5, 30), plastic({ map: rep(planks(), 3, 3), roughness: 0.55 })); fl.position.set(BX, -0.25, -1); fl.receiveShadow = true; fl.userData.nd = "world"; scene.add(fl);
  const wallM = plastic({ map: rep(studs("#a9c4e8"), 8, 4), roughness: 0.75 });
  box(32, 18, 1, wallM, BX, 9, -14.5, { cast: false }); box(1, 18, 30, wallM, BX - 16.5, 9, -1, { cast: false }); box(1, 18, 30, wallM, BX + 16.5, 9, -1, { cast: false });
  box(32, 0.8, 0.3, col("#ffffff"), BX, 0.4, -13.9, { cast: false });
  // window with a city view
  const view = canvasTex(512, 384); drawWindow(view, "night"); W.view = view;
  const vm = new THREE.Mesh(new THREE.PlaneGeometry(9, 6.5), new THREE.MeshBasicMaterial({ map: view.tex })); vm.position.set(BX - 8, 10, -13.95); vm.userData.nd = "world"; scene.add(vm);
  for (const [w, h, x, y] of [[10, 0.6, -8, 13.5], [10, 0.6, -8, 6.5], [0.6, 7.6, -13, 10], [0.6, 7.6, -3, 10], [0.4, 6.6, -8, 10]]) box(w, h, 0.6, col("#ffffff"), BX + x, y, -13.7, { cast: false });
  box(11, 0.5, 1.6, col("#ffffff"), BX - 8, 6.2, -13.2);
  // bed (low, head against the back wall, right side): mattress top y 2.0, blanket top y 3.3 over z -10.5..1.2
  box(9, 1.2, 15, col("#8a5a36"), BX + 7, 0.6, -6.5); box(9, 4.2, 1, col("#8a5a36"), BX + 7, 2.1, -13.6);
  box(8.4, 0.8, 14.2, col("#f4f4f2", { roughness: 0.8 }), BX + 7, 1.6, -6.6);
  box(8.8, 1.3, 11.7, col("#2f6fd6", { roughness: 0.85 }), BX + 7, 2.65, -4.65);
  box(8.9, 0.32, 2.2, col("#f4f4f2", { roughness: 0.85 }), BX + 7, 3.2, -9.6);
  box(5, 0.9, 2.4, col("#ffffff", { roughness: 0.85 }), BX + 7, 2.45, -12.2);
  // desk + monitor + chair (left)
  box(9, 0.6, 4.5, col("#e9e4da"), BX - 9, 5, -11.2); for (const dx of [-4, 4]) box(0.6, 4.7, 4, col("#9aa1a8"), BX - 9 + dx, 2.35, -11.2);
  box(5.4, 3.4, 0.4, col("#22232b", { roughness: 0.3 }), BX - 9, 8.1, -12.7); box(0.6, 1.4, 0.6, col("#22232b"), BX - 9, 6, -12.8);
  const scr = ctex(512, 320, (g, w, h) => { g.fillStyle = "#1b2140"; g.fillRect(0, 0, w, h); g.fillStyle = "#5fb75a"; g.fillRect(0, h * 0.7, w, h * 0.3); for (let i = 0; i < 5; i++) { g.fillStyle = ["#e2453c", "#2f6fd6", "#f0b429", "#7b5ac9", "#3fbf5f"][i]; g.fillRect(40 + i * 90, h * 0.7 - 40 - i * 12, 60, 40 + i * 12); } g.fillStyle = "#ffffff"; g.font = `40px ${HEAD}`; g.fillText("PLAY", 30, 60); });
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), new THREE.MeshBasicMaterial({ map: scr })); sm.position.set(BX - 9, 8.1, -12.48); sm.userData.nd = "world"; scene.add(sm);
  box(1.6, 0.3, 0.9, col("#e2453c"), BX - 6.5, 5.45, -10.6);
  box(3.6, 0.5, 3.6, col("#2c3550"), BX - 9, 3, -7.5); box(3.6, 4, 0.5, col("#2c3550"), BX - 9, 5, -5.9); cyl(0.3, 0.3, 2.6, col("#9aa1a8"), BX - 9, 1.5, -7.5, 10);
  // shelf + books, poster, rug, clock, lamp
  box(7, 0.4, 1.6, col("#8a5a36"), BX - 9, 13.2, -13.3);
  for (let i = 0; i < 9; i++) box(0.55, 1.6 + (i % 3) * 0.3, 1.2, col(["#e2453c", "#2f6fd6", "#f0b429", "#3fbf5f", "#7b5ac9"][i % 5]), BX - 12 + i * 0.7, 14.2 + (i % 3) * 0.15, -13.3);
  const poster = ctex(384, 512, (g, w, h) => { g.fillStyle = "#1e2a4a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd84a"; for (let i = 0; i < 40; i++) g.fillRect((i * 83) % w, (i * 57) % h, 5, 5); g.fillStyle = "#3f8fd8"; g.beginPath(); g.arc(w / 2, h * 0.42, 110, 0, 7); g.fill(); g.fillStyle = "#5fbf5f"; g.beginPath(); g.ellipse(w / 2 - 30, h * 0.38, 50, 40, 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(w / 2 + 45, h * 0.5, 40, 55, 0.2, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.font = `52px ${HEAD}`; g.textAlign = "center"; g.fillText("EARTH", w / 2, h * 0.82); g.font = `30px ${HEAD}`; g.fillText("v1.01", w / 2, h * 0.9); });
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 6), plastic({ map: poster })); pm.position.set(BX + 3, 11, -13.95); pm.userData.nd = "world"; scene.add(pm);
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.12, 40), col("#f08a2c", { roughness: 0.9 })); rug.position.set(BX - 1, 0.06, -2); rug.receiveShadow = true; rug.userData.nd = "world"; scene.add(rug);
  W.clock = canvasTex(400, 200);
  const cm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 0.4), [col("#22232b"), col("#22232b"), col("#22232b"), col("#22232b"), new THREE.MeshBasicMaterial({ map: W.clock.tex }), col("#22232b")]);
  cm.position.set(BX + 7, 10.2, -13.75); cm.userData.nd = "world"; scene.add(cm);
  { const g = W.clock.g; g.fillStyle = "#111"; g.fillRect(0, 0, 400, 200); g.fillStyle = "#ff4040"; g.font = "bold 150px 'DejaVu Sans Mono', monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("7:42", 200, 106); W.clock.tex.needsUpdate = true; }
  box(3, 2.6, 3, col("#8a5a36"), BX + 13.6, 1.3, -10.5);
  W.photo = new THREE.Group(); W.photo.position.set(BX + 13.2, 2.6, -9.6); W.photo.rotation.y = -0.45; scene.add(W.photo);
  { const fr = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.18), col("#d9b25a", { roughness: 0.35, metalness: 0.3 })); fr.position.y = 0.95; fr.castShadow = true; fr.userData.nd = "world"; W.photo.add(fr);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), new THREE.MeshStandardMaterial({ map: grandpaPhoto(), roughness: 0.6 })); pic.position.set(0, 0.95, 0.1); pic.userData.nd = "world"; W.photo.add(pic); } W.lampShade = cyl(0.9, 1.2, 1.8, plastic({ color: "#ffd27a", emissive: "#ffcf70", emissiveIntensity: 0.35 }), BX + 14.2, 3.5, -11.3, 16);
  W.roomLamp = new THREE.PointLight(0xffc27a, 0, 40, 1.5); W.roomLamp.position.set(BX + 14.2, 4.6, -10.6); scene.add(W.roomLamp);
  // ---------------- hallway + bathroom (x = 2000)
  const HX = 2000;
  const hf = new THREE.Mesh(new THREE.BoxGeometry(40, 0.5, 30), plastic({ map: rep(planks(), 4, 3), roughness: 0.55 })); hf.position.set(HX, -0.25, 0); hf.receiveShadow = true; hf.userData.nd = "world"; scene.add(hf);
  const hwM = plastic({ map: rep(studs("#d8c7a6"), 6, 3), roughness: 0.8 });
  box(18, 16, 1, hwM, HX - 11, 8, -6.5, { cast: false }); box(18, 16, 1, hwM, HX + 11, 8, -6.5, { cast: false }); box(4, 6.5, 1, hwM, HX, 12.75, -6.5, { cast: false });
  for (const [w, h, x, y] of [[0.5, 9.8, -2.1, 4.9], [0.5, 9.8, 2.1, 4.9], [4.7, 0.5, 0, 9.75]]) box(w, h, 1.3, col("#ffffff"), HX + x, y, -6.5);
  box(40, 0.8, 0.3, col("#ffffff"), HX, 0.4, -5.9, { cast: false });
  // bathroom inside: tiles, warm light
  const tile = plastic({ map: rep(tiles("#cfe7ee", "#a9cdd8"), 10, 6), roughness: 0.3 });
  box(12, 16, 0.5, tile, HX, 8, -16, { cast: false }); box(0.5, 16, 10, tile, HX - 6, 8, -11, { cast: false }); box(0.5, 16, 10, tile, HX + 6, 8, -11, { cast: false });
  box(3.4, 0.6, 2.4, col("#ffffff", { roughness: 0.2 }), HX - 3.5, 4.4, -14.6); box(2.4, 3.2, 0.2, col("#bcd8e8", { roughness: 0.05, metalness: 0.6 }), HX - 3.5, 8.6, -15.7);
  W.bathLight = new THREE.PointLight(0xfff1d0, 0, 30, 1.4); W.bathLight.position.set(HX, 12, -11); scene.add(W.bathLight);
  W.door = new THREE.Group(); W.door.position.set(HX + 1.9, 0, -6.5); scene.add(W.door);
  { const d = new THREE.Mesh(new THREE.BoxGeometry(3.8, 9.4, 0.3), col("#f4efe6", { roughness: 0.5 })); d.position.set(-1.9, 4.7, 0); d.castShadow = true; d.receiveShadow = true; d.userData.nd = "world"; W.door.add(d);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), col("#d9b25a", { metalness: 0.6, roughness: 0.3 })); k.position.set(-3.3, 4.6, 0.3); k.userData.nd = "world"; W.door.add(k); }
  const sconce = box(0.8, 1.2, 0.5, plastic({ color: "#fff3d6", emissive: "#ffd79a", emissiveIntensity: 0.6 }), HX - 8, 9.5, -5.8, { cast: false });
  W.hallLight = new THREE.PointLight(0xffcf8a, 0, 28, 1.5); W.hallLight.position.set(HX - 8, 9, -4); scene.add(W.hallLight);
  for (const [x, c] of [[-13, "#7b5ac9"], [9, "#3fbf5f"]]) { box(3, 4, 0.3, col("#2c2c33"), HX + x, 9, -5.9); box(2.4, 3.4, 0.1, col(c), HX + x, 9, -5.7, { cast: false }); }
  box(4, 0.08, 22, col("#a8423a", { roughness: 0.9 }), HX, 0.04, 2, { cast: false });

  // ---------------- Developer's room (x = 3000): dark, monitors, RGB strip
  const DX = 3000;
  const df = new THREE.Mesh(new THREE.BoxGeometry(34, 0.5, 30), col("#2a2d3a", { roughness: 0.7 })); df.position.set(DX, -0.25, -1); df.receiveShadow = true; df.userData.nd = "world"; scene.add(df);
  const dwM = plastic({ map: rep(studs("#30344a"), 8, 4), roughness: 0.8 });
  box(34, 18, 1, dwM, DX, 9, -14.5, { cast: false }); box(1, 18, 30, dwM, DX - 17, 9, -1, { cast: false }); box(1, 18, 30, dwM, DX + 17, 9, -1, { cast: false });
  box(34, 0.3, 0.3, plastic({ color: "#c45cff", emissive: "#c45cff", emissiveIntensity: 1.2 }), DX, 17.6, -13.9, { cast: false });
  box(14, 0.6, 5, col("#1f2129"), DX, 3.0, -10.5); for (const dx of [-6.4, 6.4]) box(0.7, 2.7, 4.4, col("#4a4e5c"), DX + dx, 1.35, -10.5);
  W.devScreen = canvasTex(1024, 640);
  const mon = (x, ry, main) => { const g2 = new THREE.Group(); g2.position.set(DX + x, 6.5, -12.2); g2.rotation.y = ry; scene.add(g2);
    const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.1, 0.35), col("#15161c", { roughness: 0.3 })); b.castShadow = true; b.userData.nd = "world"; g2.add(b);
    const scr = main ? W.devScreen : (() => { const P = canvasTex(512, 320); const g = P.g; g.fillStyle = "#0e1424"; g.fillRect(0, 0, 512, 320); for (let i = 0; i < 16; i++) { g.fillStyle = ["#7fd1ff", "#c78bff", "#9be38b", "#ffd27a"][i % 4]; g.fillRect(24 + (i % 3) * 20, 20 + i * 18, 80 + ((i * 97) % 300), 8); } P.tex.needsUpdate = true; return P; })();
    const sm2 = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 3.75), new THREE.MeshBasicMaterial({ map: scr.tex, toneMapped: false })); sm2.position.z = 0.19; sm2.userData.nd = "world"; g2.add(sm2);
    box(0.5, 1.2, 0.5, col("#15161c"), DX + x, 3.9, -12.3); };
  mon(-6.6, 0.35, false); mon(0, 0, true); mon(6.6, -0.35, false);
  W.devLight = new THREE.PointLight(0x9ab8ff, 0, 30, 1.3); W.devLight.position.set(DX, 10, -7); scene.add(W.devLight);
  W.devRgb = new THREE.PointLight(0xc45cff, 0, 40, 1.5); W.devRgb.position.set(DX, 16, -12); scene.add(W.devRgb);
  cyl(0.5, 0.45, 1.1, col("#e2453c"), DX + 5.0, 3.85, -10.2, 16);
  box(5, 0.25, 1.8, col("#22232b"), DX - 0.5, 3.42, -9.6);

  // ---------------- UI: sky pop-up (street) and in-room pop-up
  W.skyPanel = uiPanel(120, 70.3); W.skyPanel.position.set(0, 112, -300);
  W.roomPanel = uiPanel(9, 5.27); W.roomPanel.position.set(BX + 1.2, 12.2, -6);
  // screen-space overlays (positioned in front of the camera every frame)
  W.ov = { phone: uiPanel(1, 1.78, 720, 1280), chip: uiPanel(1, 0.3, 1024, 300), card: uiPanel(1, 0.5, 1024, 512), issue: uiPanel(1, 0.586, 1024, 600) };
  for (const m of Object.values(W.ov)) m.visible = false;
  return W;
}
export function drawSkyPanel(phase, pct) { const P = W.skyPanel.userData.P; paintPanel(P.g, 1024, 600, { phase, pct, ver: "v1.03", body: "Ghost someone and you turn into a ghost." }); P.tex.needsUpdate = true; }
export function drawRoomPanel() { const P = W.roomPanel.userData.P; paintPanel(P.g, 1024, 600, { phase: "new", ver: "v1.03", body: "Ghost someone and you turn into a ghost." }); P.tex.needsUpdate = true; }
