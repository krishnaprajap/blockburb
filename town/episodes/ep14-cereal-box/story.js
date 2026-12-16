// TOWN Ep14 "In This Town, We Live in a Cereal Box" (16 Dec 2026). Voice = the owner's 3 takes (voice.wav, words.json frames).
// Rule 15: a bright frame 0 (golden flakes + warm cardboard), ONE character close (Hex), no hook-text box. Per-story models: toy-plastic cast in primary colours
// (the twist in plain sight: they ARE the prize), the box, the flake dunes, raisins and the giant hand are built from the kit (data + boxes, no photo-real model:
// Ep11's skinned hand clashed with the blocky cast, so this hand is blocky too). The giant hand / kid / dad are intended giants (allow.txt).
import { begin, endEp } from "/eplib.js";

const END = 1662;                                // the last word ends at 54.9 s: a hard cut 0.45 s later (it loops)
const PX = -25000, PZ = 0;                       // the cereal box interior on empty land
const DX = 600;                                  // the desk set (same room group, shifted +x)
const TAU = Math.PI * 2, HP = Math.PI / 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const HW = 130, HZB = -80, HZF = 120, HT = 330;  // the box: half width, back wall z, front wall z, height
const BASE = 0.5;                                // the toy base the town stands on (top y)
const GS = 21;                                   // the giants (kid, dad)
let B = null;

const OUT = {   // per-story looks (data): Hex keeps his face + hair; everybody is a shiny toy in primary colours
  hexc: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#ffcf2f", tee: "#ffffff", print: "#e0243f", chain: true, tag: "HEX" },
    pants: { base: "#2f6fd6", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#ecc19b", shirt: { type: "cute", base: "#ff6f9c", accent: "#ffd0dc" }, pants: { base: "#2f6fd6", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#8a9098" }, skin: "#f0c8a8", shirt: { type: "suit", base: "#e0243f", tie: "#ffd84a" }, pants: { base: "#e0243f" }, shoes: "#2a2024", hair: { color: "#b0b4bc", style: "neat" } },
  nana: { anime: { style: "girl", iris: "#5a7a9a", brow: "#9a9aa2" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#a05ad8", inner: "#ffffff" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#d8dce4", style: "neat" }, glasses: true },
  guy: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#d9a77c", shirt: { type: "polo", base: "#2fb28a", collar: "#d6fff0" }, pants: { base: "#ffcf2f" }, shoes: "#f4f4f2", hair: { color: "#2a2420", style: "short", top: 0.3 } },
  e1: { anime: { style: "boy", iris: "#3a6a9a", brow: "#7a5a3a" }, skin: "#f0c8a8", shirt: { type: "hoodie", base: "#e0243f" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "short" } },
  e2: { anime: { style: "girl", iris: "#3a7a5a", brow: "#2a2420" }, girl: true, skin: "#c98d5e", shirt: { type: "cute", base: "#2fb28a", accent: "#d6fff0" }, pants: { base: "#ffcf2f" }, shoes: "#ffd0dc", hair: { color: "#2a2420", style: "long" } },
  e3: { anime: { style: "man", iris: "#5a3420", brow: "#2a2228" }, skin: "#8d5a3b", shirt: { type: "tee", base: "#2f6fd6", stripe: "#ffd84a" }, pants: { base: "#e0243f" }, shoes: "#ffffff", hair: { color: "#17141b", style: "short" } },
  kid: { anime: { style: "boy", iris: "#c07a22", brow: "#4a2c18" }, skin: "#ecc19b", shirt: { type: "tee", base: "#8ec9ff", stripe: "#ffffff" }, pants: { base: "#8ec9ff" }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "messy" } },
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#7a2a4a", inner: "#e8ecf2" }, pants: { base: "#3a3f4c" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
};
const CAST = Object.keys(OUT);

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const V3 = THREE.Vector3, W = {};
  const tag = (o, name, cast = true) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = true; m.userData.nd = m.userData.nd || "world"; if (name) m.userData.name = name; } }); return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const decor = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "hide"; m.userData.ndDraw = true; } }); return o; };   // drawn, never checked
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room;
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  const txt = (g, s, x, y, size, col = "#fff", font = "Anton, Impact, sans-serif") => { g.font = `${size}px ${font}`; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

  // ---- flake texture + the golden floor ----
  const flakeT = (rep) => tex(512, 512, (g, w, h) => { g.fillStyle = "#f2b83a"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { const x = (i * 97.3) % w, y = (i * 53.9 + (i % 7) * 31) % h, s = 22 + (i * 13) % 26, a = ((i * 37) % 100) / 100 * TAU; g.save(); g.translate(x, y); g.rotate(a);
      g.fillStyle = ["#ffd35a", "#e8a41e", "#fbc94a", "#d9902a", "#ffe08a"][i % 5]; g.beginPath(); g.roundRect(-s / 2, -s / 2, s, s * 0.8, 5); g.fill(); g.strokeStyle = "rgba(150,90,10,0.45)"; g.lineWidth = 2; g.stroke(); g.restore(); } }, rep);
  const flakeM = new THREE.MeshStandardMaterial({ map: flakeT([10, 8]), roughness: 0.6 });
  const floor = box(HW * 2, 1, HZF - HZB, flakeM); floor.position.set(0, -0.5, (HZF + HZB) / 2); floor.userData.ground = true; room.add(floor);
  // dunes (decor): half spheres of flakes around the edges + one big mountain behind the town
  const dune = (x, z, r, hy, rot = 0) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 18, 0, TAU, 0, HP), new THREE.MeshStandardMaterial({ map: flakeT([6, 3]), roughness: 0.6 })); m.scale.y = hy / r; m.position.set(x, 0, z); m.rotation.y = rot; room.add(decor(m)); return m; };
  W.dunes = [dune(-84, -86, 46, 34), dune(66, -90, 50, 38, 1), dune(0, -112, 62, 56, 2), dune(-108, 10, 20, 16), dune(110, 18, 20, 18, 1.4), dune(-96, 98, 24, 12), dune(96, 104, 26, 14)];
  // ---- the cardboard walls (the open top = bright kitchen light) ----
  const card = tex(256, 256, (g, w, h) => { g.fillStyle = "#e8b56a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#d89c4a"; g.lineWidth = 6; for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = "rgba(255,230,170,0.35)"; for (let i = 0; i < 40; i++) g.fillRect((i * 71) % w, (i * 37) % h, 30, 3); }, [10, 8]);
  const wallM = new THREE.MeshStandardMaterial({ map: card, roughness: 0.9 });
  const wall = (w, h, d, x, y, z) => { const m = box(w, h, d, wallM); m.position.set(x, y, z); m.receiveShadow = true; m.userData.name = "boxwall"; room.add(m); return m; };
  wall(HW * 2 + 4, HT, 2, 0, HT / 2, HZB - 1); wall(2, HT, HZF - HZB + 4, -HW - 1, HT / 2, (HZF + HZB) / 2); wall(2, HT, HZF - HZB + 4, HW + 1, HT / 2, (HZF + HZB) / 2); wall(HW * 2 + 4, HT, 2, 0, HT / 2, HZF + 1);
  // the printed sky: giant letters, MIRRORED (printed on the outside, read from inside): they read EDISNI ESIRPRUS EERF left to right
  const sky = tex(1024, 512, (g, w, h) => { g.fillStyle = "#ffe9b0"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0243f"; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, w, i * TAU / 16, i * TAU / 16 + TAU / 32); g.fill(); }
    g.fillStyle = "#fff6d8"; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.47, h * 0.42, 0, 0, TAU); g.fill(); g.lineWidth = 14; g.strokeStyle = "#2f6fd6"; g.stroke();
    g.save(); g.translate(w, 0); g.scale(-1, 1); g.textAlign = "center"; g.textBaseline = "middle"; g.font = "170px Anton, Impact, sans-serif"; g.lineWidth = 16; g.strokeStyle = "#ffffff";
    g.fillStyle = "#e0243f"; g.strokeText("FREE", w / 2, 130); g.fillText("FREE", w / 2, 130); g.fillStyle = "#2f6fd6"; g.strokeText("SURPRISE", w / 2, 270); g.fillText("SURPRISE", w / 2, 270); g.fillStyle = "#e0243f"; g.strokeText("INSIDE", w / 2, 400); g.fillText("INSIDE", w / 2, 400); g.restore(); });
  const skyP = box(250, 125, 1, new THREE.MeshBasicMaterial({ map: sky })); skyP.position.set(0, 222, HZB + 1.2); skyP.userData.name = "skyprint"; skyP.userData.nd = "hide"; skyP.userData.ndDraw = true; room.add(skyP); W.skyP = skyP;
  const light = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshBasicMaterial({ color: 0xfff6dc })); light.rotation.x = HP; light.position.set(0, HT + 260, 20); light.userData.nd = "hide"; light.userData.ndDraw = true; room.add(light);
  for (const [x, z, ry, rz] of [[0, HZB - 4, 0, 0.5], [0, HZF + 4, Math.PI, 0.5], [-HW - 4, 20, -HP, 0.5], [HW + 4, 20, HP, 0.5]]) { const fl = box(x === 0 ? HW * 2 + 8 : HZF - HZB + 8, 2, 40, wallM); fl.position.set(x, HT + 8, z); fl.rotation.set(0, ry, 0); fl.rotation.x = (x === 0 ? (z < 0 ? -1 : 1) : 0) * 0.9; if (x !== 0) fl.rotation.set(0, 0, (x < 0 ? 1 : -1) * 0.9); room.add(decor(fl)); }
  // ---- the toy base the town stands on (a green plastic playset slab) + a street ----
  const town = new THREE.Group(); room.add(town); W.town = town;
  const slab = box(150, BASE, 68, std("#3fbf5f", { roughness: 0.35 })); slab.position.set(0, BASE / 2, 0); slab.userData.ground = true; town.add(slab);
  const rim = box(154, 0.9, 72, std("#2f6fd6", { roughness: 0.35 })); rim.position.set(0, BASE - 0.45, 0); rim.userData.nd = "skip"; town.add(rim);
  const road = box(140, 0.06, 15, std("#5a5f6e", { roughness: 0.8 })); road.position.set(0, BASE + 0.03, 16); road.userData.nd = "skip"; town.add(road);
  for (let x = -66; x < 68; x += 12) { const d = box(6, 0.08, 0.9, std("#ffd84a")); d.position.set(x, BASE + 0.07, 16); d.userData.nd = "skip"; town.add(d); }
  const winM = new THREE.MeshStandardMaterial({ color: "#fff2c0", emissive: "#ffd66b", emissiveIntensity: 0.9 });
  const houseBox = (x, z, w, h, d, c, rc, door = "#7a3a22") => { const g = new THREE.Group(); const b = box(w, h, d, std(c)); b.position.y = h / 2; g.add(b); const r = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, h * 0.5, 4), std(rc)); r.position.y = h + h * 0.25; r.rotation.y = Math.PI / 4; g.add(r);
    for (const wx of [-w * 0.24, w * 0.24]) { const wn = box(1.8, 1.8, 0.3, winM); wn.position.set(wx, h * 0.62, d / 2 + 0.1); wn.userData.nd = "skip"; g.add(wn); } const dr = box(1.9, 3.0, 0.3, std(door)); dr.position.set(0, 1.5, d / 2 + 0.1); dr.userData.nd = "skip"; g.add(dr);
    g.position.set(x, BASE, z); return tag(g, "house"); };
  W.hexHouse = houseBox(-6, -10, 11, 8.5, 9, "#ffcf2f", "#2f6fd6"); town.add(W.hexHouse);
  for (const [x, z, w, h, d, c, rc] of [[-52, -12, 10, 8, 8, "#ff6f9c", "#e0243f"], [34, -12, 10, 9, 8, "#8ec9ff", "#e0243f"], [58, -10, 9, 8, 8, "#fff3c4", "#2fb28a"], [-66, -10, 9, 8, 8, "#c9f0e3", "#a05ad8"], [14, -12, 9, 7, 8, "#ffd9c2", "#2f6fd6"]]) town.add(houseBox(x, z, w, h, d, c, rc));
  // Grandma lives under a raisin: her house wears a big raisin as its roof
  W.nanaHouse = new THREE.Group(); { const g = W.nanaHouse; const b = box(11, 7, 9, std("#ffe08a")); b.position.y = 3.5; g.add(b); const rz = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), std("#5a2a3a", { roughness: 0.9, flatShading: true })); rz.scale.set(10, 5.5, 8); rz.position.y = 9; g.add(rz);
    const dr = box(1.9, 3.0, 0.3, std("#7a3a22")); dr.position.set(0, 1.5, 4.6); dr.userData.nd = "skip"; g.add(dr); const sg = tex(128, 64, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); txt(c, "NANA", w / 2, h / 2 + 2, 40, "#a05ad8"); }); const sgb = box(4.2, 2, 0.3, new THREE.MeshBasicMaterial({ map: sg })); sgb.position.set(3.2, 4.6, 4.7); sgb.userData.nd = "skip"; g.add(sgb);
    g.position.set(-34, BASE, -10); tag(g, "nanahouse"); town.add(g); }
  for (const [x, z, r] of [[-72, 4, 3.2], [70, 8, 2.8], [26, -10, 2.6]]) { const rz = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), std("#5a2a3a", { roughness: 0.9, flatShading: true })); rz.scale.set(r * 1.3, r * 0.8, r); rz.position.set(x, BASE + r * 0.5, z); rz.userData.nd = "skip"; town.add(rz); }
  // the tower with the guy on top: a flake spire (a flat top 9 wide)
  const spire = cyl(6, 18, 28, new THREE.MeshStandardMaterial({ map: flakeT([3, 2]), roughness: 0.6 }), 28); spire.position.set(54, 14 + BASE, -28); spire.userData.ground = true; town.add(spire); W.spire = spire;
  // the last flake (a staircase of flat flakes Hex climbs) + the sign counters
  W.steps = [[-16, 1.6], [-23, 4.4], [-30, 7.2]].map(([z, top]) => { const s = box(8, top, 7, flakeM); s.position.set(24, BASE + top / 2, z); return s; });
  W.steps.forEach((s) => { s.userData.ground = true; town.add(s); });
  const bowl = (n) => tex(256, 256, (g, w, h) => { g.fillStyle = "#2f6fd6"; g.fillRect(0, 0, w, h); g.strokeStyle = "#fff"; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); txt(g, String(n), w / 2, 100, 150); txt(g, n === 1 ? "BOWL" : "BOWLS", w / 2, 190, 52); txt(g, "LEFT", w / 2, 232, 30, "#ffd84a"); });
  W.bowlT = { 7: bowl(7), 3: bowl(3), 1: bowl(1) };
  W.sign = new THREE.Group(); const sb = box(11, 11, 0.6, new THREE.MeshBasicMaterial({ map: W.bowlT[7] })); sb.position.y = 11; sb.userData.nd = "skip"; W.sign.add(sb); W.signB = sb; const sp = cyl(0.35, 0.35, 11, std("#6a6a74")); sp.position.y = 5.5; W.sign.add(sp);
  W.sign.position.set(-62, BASE, 4); town.add(tag(W.sign, "sign"));
  // ---- the mirror (held by Mom, then Hex): origin = bottom of the grip, grip along +y, the glass faces +z ----
  const mirT = tex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#dff4ff"); gr.addColorStop(1, "#9fd0ff"); g.fillStyle = gr; g.fillRect(0, 0, w, h); txt(g, "FREE", w / 2, 70, 78, "#e0243f"); txt(g, "SURPRISE", w / 2, 128, 60, "#2f6fd6"); txt(g, "INSIDE", w / 2, 188, 70, "#e0243f"); });
  const mirBlank = tex(64, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#f4fbff"); gr.addColorStop(1, "#bfe2ff"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  W.mirror = new THREE.Group(); { const g = W.mirror; const h = cyl(0.28, 0.28, 6.0, std("#ffcf2f", { metalness: 0.4 }), 12); h.position.y = 3.0; h.userData.grip = true; g.add(h);
    const rim2 = cyl(1.75, 1.75, 0.3, std("#ffcf2f", { metalness: 0.5, roughness: 0.3 }), 32); rim2.rotation.x = HP; rim2.position.y = 7.8; g.add(rim2);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(1.55, 32), new THREE.MeshBasicMaterial({ map: mirBlank })); gl.position.set(0, 7.8, 0.17); gl.userData.nd = "skip"; g.add(gl); W.mirGlass = gl; W.mirT = mirT; W.mirBlank = mirBlank; tag(g, "mirror"); g.visible = false; scene.add(g); }   // world space (H.hold puts the grip in the fist in world coordinates)
  // ---- steam-free particles: flakes pouring / flying ----
  const fgeo = new THREE.BoxGeometry(2.6, 0.7, 2.2); W.fl = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(fgeo, std(["#ffd35a", "#e8a41e", "#fbc94a"][i % 3], { roughness: 0.6 })); m.userData.nd = "hide"; m.userData.ndDraw = true; m.visible = false; room.add(m); W.fl.push(m); }
  W.mound = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, TAU, 0, HP), new THREE.MeshStandardMaterial({ map: flakeT([2, 1]), roughness: 0.6 })); W.mound.userData.nd = "hide"; W.mound.userData.ndDraw = true; W.mound.visible = false; room.add(W.mound);
  W.hole = new THREE.Mesh(new THREE.CircleGeometry(5, 24), new THREE.MeshBasicMaterial({ color: 0x3a2412 })); W.hole.userData.nd = "hide"; W.hole.userData.ndDraw = true; W.hole.visible = false; room.add(W.hole);

  // ---- THE HAND: a blocky giant hand (kid's skin, an orange hoodie sleeve, a dinosaur bandage). Fingers hang along -y, the palm faces +z. ----
  const skin = std("#ecc19b", { roughness: 0.5 }), nail = std("#fff0e4", { roughness: 0.3 }), orange = std("#8ec9ff", { roughness: 0.7 });
  const hand = new THREE.Group(); W.fing = [];
  const palm = box(22, 20, 7, skin); palm.position.y = -10; hand.add(palm);
  const sleeve = cyl(9.2, 9.2, 70, orange, 28); sleeve.position.y = 35; hand.add(sleeve); const cuff = cyl(9.6, 9.6, 3.2, std("#ffffff", { roughness: 0.8 }), 28); cuff.position.y = 1.4; hand.add(cuff);
  const mkFinger = (x, len, y0, wid = 4.7, tilt = 0) => { const p1 = new THREE.Group(); p1.position.set(x, y0, 0); p1.rotation.z = tilt; const s1 = box(wid, len * 0.55, wid * 0.95, skin); s1.position.y = -len * 0.275; p1.add(s1);
    const p2 = new THREE.Group(); p2.position.y = -len * 0.55; p1.add(p2); const s2 = box(wid * 0.92, len * 0.45, wid * 0.88, skin); s2.position.y = -len * 0.225; p2.add(s2); const nl = box(wid * 0.72, len * 0.16, 0.5, nail); nl.position.set(0, -len * 0.30, wid * 0.46); p2.add(nl);
    const tip = new THREE.Object3D(); tip.position.y = -len * 0.45; p2.add(tip); hand.add(p1); const F = { p1, p2, tip, base: tilt }; W.fing.push(F); return F; };
  W.idx = mkFinger(-7.5, 17, -20); W.mid = mkFinger(-2.5, 19, -20); W.rng = mkFinger(2.5, 17.5, -20); W.pnk = mkFinger(7.4, 14, -20, 4.2);
  { const p1 = new THREE.Group(); p1.position.set(11.4, -6, 0); p1.rotation.z = 0.9; const s1 = box(5.2, 9, 5, skin); s1.position.y = -4.5; p1.add(s1); const p2 = new THREE.Group(); p2.position.y = -9; p1.add(p2); const s2 = box(4.8, 7.5, 4.6, skin); s2.position.y = -3.7; p2.add(s2); const tip = new THREE.Object3D(); tip.position.y = -7.5; p2.add(tip); hand.add(p1); W.thumb = { p1, p2, tip, base: 0.9, thumb: true }; W.fing.push(W.thumb); }
  { const bd = box(5.2, 5, 5, std("#c9f2dd", { roughness: 0.6 })); bd.position.set(-7.5, -28.5, 0); hand.add(bd); const st = box(5.3, 1.6, 5.1, std("#f6b7c4")); st.position.set(-7.5, -28.5, 0); hand.add(st); }   // the dino bandage on the index finger
  hand.scale.setScalar(1); const hg = new THREE.Group(); hg.add(hand); tag(hg, "hand", false); hg.traverse((m) => { if (m.isMesh) { m.userData.nd = "hide"; m.userData.ndDraw = true; } }); hg.visible = false; room.add(hg); W.hg = hg; W.hand = hand;
  W.curl = (c, spread = 0) => { for (const F of W.fing) { const sgn = F.thumb ? 1 : -1; F.p1.rotation.x = sgn * c * (F.thumb ? 0.6 : 1.15); F.p2.rotation.x = sgn * c * (F.thumb ? 0.8 : 1.35); if (!F.thumb) F.p1.rotation.z = F.base + spread * ([-1, -0.3, 0.3, 1][W.fing.indexOf(F)] || 0); } };
  W.tipOf = (F) => F.tip.getWorldPosition(new V3());
  // ---- the desk (a second set, shifted +DX): wood top, a lamp, a notebook, pencils ----
  const desk = new THREE.Group(); desk.position.set(DX, 0, 0); room.add(desk); W.desk = desk;
  const wood = tex(256, 256, (g, w, h) => { g.fillStyle = "#e0a868"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c98c4c"; g.lineWidth = 3; for (let y = 0; y < h; y += 9) { g.beginPath(); g.moveTo(0, y + 4 * Math.sin(y)); g.lineTo(w, y + 4 * Math.cos(y)); g.stroke(); } }, [6, 4]);
  const dtop = box(560, 4, 300, new THREE.MeshStandardMaterial({ map: wood, roughness: 0.6 })); dtop.position.set(0, -2, -20); dtop.userData.ground = true; desk.add(dtop);
  const dwall = box(900, 500, 2, std("#bfe6ff", { roughness: 0.9 })); dwall.position.set(0, 240, -150); desk.add(dwall);
  const win = box(220, 180, 1, new THREE.MeshBasicMaterial({ color: 0xfffbe8 })); win.position.set(-80, 250, -148); win.userData.nd = "hide"; win.userData.ndDraw = true; desk.add(win);
  const lampB = cyl(14, 16, 4, std("#e0243f"), 24); lampB.position.set(150, 2, -90); desk.add(decor(lampB)); const lampA = cyl(1.6, 1.6, 90, std("#e0243f"), 12); lampA.position.set(150, 47, -90); lampA.rotation.z = 0.15; desk.add(decor(lampA)); const lampH = new THREE.Mesh(new THREE.ConeGeometry(22, 26, 24, 1, true), std("#ffd84a", { side: THREE.DoubleSide })); lampH.position.set(168, 96, -90); lampH.rotation.z = HP - 0.3; desk.add(decor(lampH));
  const nb = box(70, 3, 50, std("#2f6fd6")); nb.position.set(-120, 1.5, -40); nb.rotation.y = 0.2; desk.add(decor(nb));
  for (let i = 0; i < 4; i++) { const p = cyl(1.4, 1.4, 38, std(["#ffd84a", "#e0243f", "#2fb28a", "#a05ad8"][i], { roughness: 0.5 }), 8); p.rotation.set(HP, 0, 0.3 + i * 0.4); p.position.set(-80 + i * 6, 1.4, 20 + i * 5); desk.add(decor(p)); }
  W.putTown = (dx) => { town.position.set(dx, 0, 0); };
  room.traverse((o) => { if (o.isMesh && o.userData.nd === "skip") { o.userData.nd = "hide"; o.userData.ndDraw = true; } });
  return W;
}

export function shot(f, A) {
  if (f >= END) { if (B) B.room.visible = false; return endEp(A); }
  const { CH, placeChar, THREE, POSES, addPose } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, hg = B.hg, V3 = THREE.Vector3;
  H.lamps(false);
  B.room.visible = true;
  S.look = "day"; S.sunFrom = [14, 90, 30]; S.center = [PX, 0, 4]; S.shadowR = 90;
  for (const k of CAST) CH[k].root.visible = false;
  hg.visible = false; B.mirror.visible = false; B.mound.visible = false; B.hole.visible = false; for (const m of B.fl) m.visible = false;
  B.town.position.set(0, 0, 0); B.signB.material.map = B.bowlT[7]; B.mirGlass.material.map = B.mirBlank; B.nanaHouse.visible = true;
  const P = (x, y, z) => [PX + x, y, PZ + z], k01 = (a, b) => cl((f - a) / (b - a));
  const hex = CH.hexc;
  const put = (key, x, z, ry, pose, face, y = BASE) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, H.blink(key.length * 7 + 5)); c.root.visible = true; H.feet(c, y + 0.12); return c; };
  const idle = (extra = {}) => addPose(POSES.idle(f), extra);
  const walk = (ph) => POSES.walk(ph, 1);
  const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), pos[2]], look, fov, { push: o.push ?? 0.06, drift: o.drift ?? 0, fovTo: o.fovTo }); H.mood("day"); };
  // camera helper: stands `dist` from a subject (room-local x,z) at azimuth `az`, `h` high, looking at y `ly` (4.2: faces stay above the caption band), `shift` right
  const C = (f0, f1, sx, sz, az, dist, h, fov, shift = 0, o = {}) => { const s = Math.sin(az), c = Math.cos(az); cam(f0, f1, [PX + sx + s * dist, h, sz + c * dist], [PX + sx + c * shift, o.ly ?? 4.2, sz - s * shift], fov, o); };
  // the hand: the middle fingertip lands on `tip` (room coords); rot = [rx, ry, rz]; c = finger curl; the sleeve goes up and away
  const handAt = (tip, rot, c = 0.2, spread = 0.1) => { hg.visible = true; hg.rotation.order = "YXZ"; hg.rotation.set(rot[0], rot[1], rot[2]); hg.position.set(0, 0, 0); B.curl(c, spread); hg.updateMatrixWorld(true);
    const tp = B.tipOf(B.mid); hg.position.set(tip[0] - (tp.x - PX), tip[1] - tp.y, tip[2] - (tp.z - PZ)); hg.updateMatrixWorld(true); };
  const giant = (key, pos, face, ry = 0, th = 1.1) => { const c = CH[key]; placeChar(c, pos, 0, idle(), face, H.blink(key.length * 9)); c.root.scale.setScalar(GS); c.root.rotation.order = "XYZ"; c.root.rotation.set(th, ry, 0); c.root.visible = true; c.root.updateMatrixWorld(true); return c; };
  const fall = (n, x0, z0, spread, t0, dur, ytop, ybot) => { for (let i = 0; i < n; i++) { const m = B.fl[i], kk = cl((f - t0 - i * 1.3) / dur); if (kk <= 0 || kk >= 1) continue; m.visible = true;
    m.position.set(x0 + Math.sin(i * 12.9) * spread, lerp(ytop, ybot + 0.4 * (i % 4), kk * kk), z0 + Math.cos(i * 7.7) * spread * 0.6); m.rotation.set(f * 0.1 + i, i * 2.1 + f * 0.07, f * 0.05); } };

  // ===== 1 (0-84): FRAME 0: Hex big and centred, eyes wide; behind him golden flake dunes and a giant hand pushing down through them. "In this town, we live in a cereal box. It's almost empty." =====
  if (f < 85) { const k = k01(0, 84);
    put("hexc", 0, 8, 0.2 + 0.12 * k, idle({ neckX: -0.3 + 0.12 * k, shLZ: -0.5, shRZ: 0.5 }), f < 60 ? "shock" : "worried");
    handAt([lerp(9, 5, sm(k)), lerp(13, 6, sm(k)), -3], [0.3, -0.5, 0.15], 0.25 + 0.3 * sm(k));
    fall(14, 6, -26, 16, 10, 40, 40, 4);
    cam(0, 84, [PX - 2, 3.2, 19.5], [PX + 1.5, 8.2, 0], 62, { push: 0.06, shake: f > 14 ? 0.12 : 0 });
    return S; }
  // ===== 2 (85-130): "My house is at the very bottom.": Hex at his yellow house, pointing =====
  if (f < 131) {
    put("hexc", -3, 6, 0.0, idle({ shRZ: 2.3, shRX: -0.4 }), "smile");
    C(85, 130, -3, 6, -0.3, 16, 4.6, 54, 0, { push: 0.08, ly: 5.2 });
    return S; }
  // ===== 3 (131-251): "Every morning, the sky tips, and a mountain of flakes pours out. We call it breakfast.": a wide, the box tips, the flakes pour onto the town =====
  if (f < 252) { const k = k01(131, 251); const tip = sm(k01(150, 175)) * (1 - sm(k01(215, 245)));
    B.room.rotation.z = 0.05 * tip * Math.sin(f * 0.9);
    for (const [kk, x, z] of [["e1", -20, 4], ["e2", 12, 8], ["e3", 24, 6]]) put(kk, x - (f - 131) * 0.06, z, 0.4, idle({ shLZ: -0.9, shRZ: 0.9 }), "shock");
    put("hexc", -2, 26, 0.5, idle({ shRZ: 2.3, shRX: -0.3 }), f < 215 ? "worried" : "grin");
    B.mound.visible = true; B.mound.position.set(10, BASE, -30); const g = sm(k01(150, 235)); B.mound.scale.set(30 * g + 0.1, 24 * g + 0.1, 24 * g + 0.1);
    fall(60, 10, -30, 22, 150, 40, 190, 4);
    cam(131, 251, [PX - 6, 10, 84], [PX + 4, 18, 6], 56, { push: 0.05, shake: 0.45 * tip });
    B.room.rotation.z = 0;
    return S; }
  // ===== 4 (252-354): "See that guy on top? Best view in town. He's breakfast tomorrow.": the guy on the flake spire, Hex points up at him =====
  if (f < 355) { const k = k01(252, 354);
    put("guy", 54, -28, 0.0, idle({ shRZ: 2.5, elR: -0.3 + 0.3 * Math.sin(f * 0.5) }), f < 300 ? "grin" : "worried", BASE + 28);
    put("hexc", 52, 6, Math.PI - 0.5, addPose(POSES.point(), { neckX: -0.3, neckY: 0.2 }), "grin");
    if (f > 310) { fall(30, 54, -28, 8, 312, 40, 190, 32); }
    cam(252, 354, [PX + 62, 36, 30], [PX + 52, 20, -26], 60, { push: 0.05, drift: 1.2 });
    return S; }
  // ===== 5a (355-381): "My name is Hex.": the HEX print is his identity =====
  if (f < 382) {
    put("hexc", 0, 8, 0.15, idle({ shRZ: 0.1, shLZ: -0.1 }), "smile");
    cam(355, 381, [PX + 0.5, 3.4, 20], [PX, 4.6, 8], 50, { push: 0.1 });
    return S; }
  // ===== 5b (382-459): "Grandma lives under a raisin. Nobody eats the raisins.": Nana at her raisin-roof house =====
  if (f < 460) { const k = k01(382, 459);
    put("nana", -33.5, 0, 0.0, idle({ shRZ: 2.2, elR: -0.3 + 0.3 * Math.sin(f * 0.5) }), "smile");
    put("hexc", -25, 2, -0.5, idle({ shLZ: -0.4, shRZ: 0.4 }), k < 0.5 ? "smile" : "suspicious");
    C(382, 459, -29.2, 0, -0.15, 30, 5.4, 56, 0, { push: 0.05, ly: 6.4 });
    return S; }
  // ===== 6a (460-582): "Our sky has giant words on it, backwards: Edisni esirprus eerf.": a long look up at the printed sky =====
  if (f < 583) {
    cam(460, 582, [PX, 5, 46], [PX, 150, -80], 62, { push: 0.12, drift: 0 });
    return S; }
  // ===== 6b (583-653): "Nobody can read it. The mayor says it's a warning.": the mayor, big hands =====
  if (f < 654) {
    put("mayor", 4, 18, -0.15, idle({ shLZ: -0.8, shRZ: 0.8, shRX: -0.4, elL: -0.7, elR: -0.7 }), "worried");
    put("e1", -8, 17, 0.4, idle({ shLZ: -0.6, shRZ: 0.6 }), "shock"); put("e2", 16, 15, -0.5, idle({ shLZ: -0.6, shRZ: 0.6 }), "worried");
    C(583, 653, 4, 18, 0.0, 22, 5.2, 54, 0, { push: 0.06, ly: 5.3 });
    return S; }
  // ===== 7 (654-735): "Mom carries a little mirror everywhere. For emergencies.": Mom with her mirror =====
  if (f < 736) { const k = k01(654, 735);
    const mom = put("mom", 2, 18, -0.2, idle({ shRX: -0.5, shRZ: -0.2, elR: -1.0 }), "smile");
    const top = H.hold(B.mirror, mom, "mom", "R"); B.mirror.rotation.set(0, 0.2, 0); B.mirror.visible = true;
    put("hexc", 12, 16, -0.6, idle({ shLZ: -0.4, shRZ: 0.4 }), k < 0.5 ? "suspicious" : "smile");
    C(654, 735, 4, 18, -0.2, 18, 5.0, 54, 0, { push: 0.07, ly: 5.4 });
    return S; }
  // ===== 8 (736-838): "And every morning, a hand digs a little deeper, looking for something.": the hand digs the dunes behind the town =====
  if (f < 839) { const k = k01(736, 838), dig = Math.abs(Math.sin(k * Math.PI * 2.5));
    handAt([lerp(-30, 24, sm(k)), lerp(34, 2, dig), -34], [0.25, -0.4, 0.1], lerp(0.2, 0.9, dig));
    fall(24, lerp(-30, 24, sm(k)), -34, 10, 746, 36, 40, 6); fall(24, lerp(-30, 24, sm(k)), -34, 10, 800, 36, 40, 6);
    for (const [kk, x, z] of [["e1", -18, 10], ["e3", 20, 12]]) put(kk, x, z, 0.0, idle({ shLZ: -0.8, shRZ: 0.8 }), "worried");
    put("hexc", 2, 16, 0.2, idle({ shLZ: -0.6, shRZ: 0.6 }), "suspicious");
    cam(736, 838, [PX - 12, 12, 74], [PX + 2, 14, -16], 56, { push: 0.06, shake: 0.28 });
    return S; }
  // ===== 9 (839-917): "Seven bowls left. Then three. Then one.": the sign counts down =====
  if (f < 918) { const n = f < 856 ? 7 : f < 890 ? 3 : 1;
    B.signB.material.map = B.bowlT[n];
    put("hexc", -67, 12, 0.5, idle({ shRX: -1.2, shRZ: 0.4 }), n === 1 ? "horror" : "worried");
    put("mom", -54, 14, -0.4, idle({ shLZ: -0.7, shRZ: 0.7 }), "worried");
    C(839, 917, -62, 8, 0.3, 38, 7, 56, 0, { push: 0.04, ly: 9 });
    return S; }
  // ===== 10 (918-1024): "The mayor's plan: hide. The whole town dug into the last flakes.": one by one the town runs into a burrow in the mound and vanishes =====
  if (f < 1025) {
    B.mound.visible = true; B.mound.position.set(-34, BASE, -22); B.mound.scale.set(32, 24, 26); B.hole.visible = true; B.hole.position.set(-34, BASE + 4.7, 3.7);
    [["mayor", -22, 24, 922], ["e1", -46, 22, 944], ["e2", -26, 30, 962], ["guy", -48, 28, 978], ["mom", -24, 22, 990], ["e3", -42, 26, 1000]].forEach(([kk, x, z, t0], i) => { const t = sm(k01(t0, t0 + 38)); if (f < t0 - 6 || t >= 0.97) return; const xx = lerp(x, -34 + (i % 2 ? 2 : -2), t), zz = lerp(z, 8, t);
      put(kk, xx, zz, Math.atan2(-34 - x, 6 - z), f < t0 ? idle({ shRZ: 2.0 }) : walk(f * 0.5 + i * 2), "worried"); });
    put("hexc", -56, 14, 0.5, idle({ shRZ: 2.3, shRX: -0.4 }), "worried");
    C(918, 1024, -34, 8, 0.1, 58, 12, 60, 0, { push: 0.04, ly: 9 });
    return S; }
  // ===== 11 (1025-1125): "On the last morning, I borrowed Mom's mirror and held it up to the sky.": Hex lifts the mirror =====
  if (f < 1126) { const k = k01(1025, 1125), up = sm(k01(1060, 1100));
    put("hexc", 0, 12, 0.0, idle({ shRX: lerp(-0.4, -2.6, up), shRZ: lerp(-0.1, -0.2, up), elR: lerp(-1.2, -0.1, up), neckX: -0.5 * up }), up > 0.6 ? "smug" : "suspicious");
    B.mirror.visible = true; H.hold(B.mirror, hex, "hexc", "R"); B.mirror.rotation.set(0, 0, 0);
    C(1025, 1125, 0, 12, 0.0, 22, 6.5, 54, 0, { push: 0.07, ly: 7.2 });
    return S; }
  // ===== 12 (1126-1163): "Free surprise inside.": the mirror glass reads it the right way round; the camera pushes in until only the glass fills the frame =====
  if (f < 1164) {
    put("hexc", 0, 12, 0.0, idle({ shRX: -2.6, shRZ: -0.2, elR: -0.1, neckX: -0.5 }), "shock");
    B.mirror.visible = true; H.hold(B.mirror, hex, "hexc", "R"); B.mirror.rotation.set(0, 0, 0); B.mirGlass.material.map = B.mirT;
    cam(1126, 1163, [PX + 1.9, 13.2, 25], [PX + 1.9, 12.6, 12], 42, { push: 0.16 });
    return S; }
  // ===== 13a (1164-1247): "The hand wasn't looking for breakfast. It was looking for us.": the open hand sweeps over the town =====
  if (f < 1248) { const k = k01(1164, 1247);
    handAt([lerp(-40, 8, sm(k)), lerp(26, 8, sm(k)), 10], [0.35, -0.3, 0.05], lerp(0.1, 0.5, sm(k)), 0.4);
    [["e1", -26, 14], ["e2", -10, 20], ["e3", 14, 14], ["guy", 30, 20], ["mom", 2, 10], ["mayor", -38, 20]].forEach(([kk, x, z], i) => put(kk, x, z, 0.0, idle({ shLZ: -0.9, shRZ: 0.9, shRX: -0.3 }), i % 2 ? "horror" : "shock"));
    put("hexc", -34, 30, 0.2, idle({ shLZ: -0.6, shRZ: 0.6 }), "suspicious");
    cam(1164, 1247, [PX - 4, 14, 76], [PX + 2, 10, 6], 58, { push: 0.07, shake: 0.2 });
    return S; }
  // ===== 13b (1248-1279): "We're the surprise.": Hex looks at the camera; behind him the town, shiny plastic =====
  if (f < 1280) {
    put("hexc", 0, 12, 0.0, idle({ shLZ: -0.3, shRZ: 0.3 }), "shock");
    put("mom", -8, 5, 0.3, idle({ shLZ: -0.4, shRZ: 0.4 }), "shock"); put("mayor", 8, 5, -0.3, idle({ shLZ: -0.4, shRZ: 0.4 }), "shock");
    cam(1248, 1279, [PX + 0.5, 3.6, 21], [PX, 4.6, 8], 46, { push: 0.12 });
    return S; }
  // ===== 14 (1280-1343): "So I climbed the last flake and waved.": Hex hops up the staircase of flakes (between two houses), turns and waves =====
  if (f < 1344) { const t = k01(1282, 1318), wave = f >= 1320, Z0 = [-4, -16, -23, -30], Y0 = [0, 1.6, 4.4, 7.2], seg = Math.min(2, Math.floor(t * 3)), u = sm(t * 3 - seg);
    const z = wave ? -30 : lerp(Z0[seg], Z0[seg + 1], u), y = BASE + (wave ? 7.2 : lerp(Y0[seg], Y0[seg + 1], sm((u - 0.05) / 0.31)) + 1.6 * Math.sin(Math.PI * cl((u - 0.05) / 0.31)));
    put("hexc", 24, z, wave ? 0.0 : Math.PI, wave ? idle({ shRX: -2.6 + 0.4 * Math.sin(f * 0.5), shRZ: 0.4 }) : walk(f * 0.6), wave ? "laugh" : "grin", y);
    cam(1280, 1343, [PX + 24, 24, 26], [PX + 24, 9, -22], 54, { push: 0.05, drift: 0.8 });
    return S; }
  // ===== 15 (1344-1428): "The hand stopped, and lifted our whole town into the light.": the whole slab rises toward the bright opening =====
  if (f < 1429) { const k = sm(k01(1352, 1425)), lift = 240 * k;
    B.town.position.y = lift;
    handAt([0, lift - 7, 26], [-HP, 0.0, 0.0], 0.15, 0.2);
    [["e1", -22, 14], ["e2", -8, 18], ["e3", 18, 16], ["guy", 30, 20], ["mom", 4, 22], ["mayor", -34, 22], ["nana", -30, 26]].forEach(([kk, x, z], i) => put(kk, x, z, 0.0, idle({ shRX: -2.4 + 0.3 * Math.sin(f * 0.4 + i), shRZ: 0.3 }), "laugh", BASE + lift));
    put("hexc", 0, 30, 0.0, idle({ shRX: -2.6 + 0.4 * Math.sin(f * 0.5), shRZ: 0.4 }), "laugh", BASE + lift);
    B.room.visible = true; cam(1344, 1428, [PX + 4, 9 + lift, 86], [PX, 6 + lift, 8], 58, { push: 0.04 });
    return S; }
  // ===== 16a (1429-1516): "A kid looked at us for a long time. Then he yelled,": the kid's face fills the frame over the desk =====
  const dk = (x) => DX + x;
  B.town.position.set(DX, 0, 0);
  if (f < 1517) { const k = k01(1429, 1516);
    giant("kid", P(DX + 0, 0, -86), k < 0.78 ? "suspicious" : "shock", 0, 0.5 + 0.06 * Math.sin(f * 0.05));
    put("hexc", DX + 0, 20, 0.0, idle({ shRX: -2.6 + 0.4 * Math.sin(f * 0.5), shRZ: 0.4 }), "grin"); CH.hexc.root.position.x += 0;
    cam(1429, 1516, [PX + DX + 3, 14, 66], [PX + DX, 62, -30], 58, { push: 0.07 });
    return S; }
  // ===== 16b (1517-1563): "Dad! There's a town in my cereal!": the kid yells, shocked, with Hex and the town below =====
  if (f < 1564) {
    giant("kid", P(DX + 0, 0, -86), "laugh", 0, 0.5);
    put("hexc", DX + 0, 20, 0.0, idle({ shRX: -2.6 + 0.4 * Math.sin(f * 0.5), shRZ: 0.4 }), "laugh");
    cam(1517, 1563, [PX + DX + 2, 16, 66], [PX + DX, 64, -30], 60, { push: 0.07, shake: 0.2 });
    return S; }
  // ===== 17 (1564-1601): "Now we live on his desk.": the whole town on the desk, wide; the lamp, the notebook =====
  if (f < 1602) {
    [["e1", -22, 14], ["e2", -8, 18], ["e3", 18, 16], ["mom", 4, 22], ["mayor", -34, 22]].forEach(([kk, x, z], i) => put(kk, DX + x, z, 0.0, idle({ shRX: -0.2, shRZ: 0.3 }), "smile"));
    put("hexc", DX - 2, 26, 0.0, idle({ shRZ: 0.4 }), "smile");
    cam(1564, 1601, [PX + DX - 6, 36, 100], [PX + DX, 8, 10], 54, { push: 0.06 });
    return S; }
  // ===== 18 (1602-1661): "His dad says we're a choking hazard.": Dad leans in, deadpan; Hex shrugs; a hard cut =====
  giant("dad", P(DX + 0, 0, -86), "suspicious", 0, 0.5);
  put("hexc", DX + 0, 20, 0.0, idle({ shLZ: -0.6, shRZ: 0.6, elL: -0.6, elR: -0.6 }), "smug");
  cam(1602, 1661, [PX + DX + 2, 16, 66], [PX + DX, 64, -30], 58, { push: 0.07 });
  return S;
}
