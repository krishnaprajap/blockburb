// TOWN Ep04 "Room 404" (script 7 Dec 2026). Voice 55.8 s (the owner's fish.audio rant voice) + 1 s tail = END 1702 frames.
// Shot on episode-only builds on empty land (nothing locked changes):
//   - the SCHOOL CORRIDOR at x = SX: lockers on the left wall (a doorway niche between them for the 404 door, a black room behind it),
//     rooms 401-403 on the right wall, the end wall (z -36) with the janitor's bricked patch + his tally of 11
//   - HEX'S BEDROOM at x = HB (TOWN-only room, not Patch's): its right-wall door opens onto THE DARK (the inside of 404): a closed black room,
//     a huge dark mass with red eyes + tendrils, and Hex's older brother holding it back with both arms
//   - the class register on a desk at x = SX + 60 (insert)
// 🔴 rules: hq/MISTAKES.md + the template's header (engine/template/story.js). Places/cameras: engine/STAGING.md.
import { begin, endEp } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1702;
const HEADF = "Anton, 'Inter', sans-serif";
const SX = -13000, HB = -15000, DX0 = SX + 60;   // corridor, bedroom (+ the dark behind it), register desk
const DZ = 3.6;                                 // the 404 niche in the lockers (corridor z)
let B = null;
const REACH = {};   // measured body offsets for the hand-to-knob reaches (computed once per shot key)

const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const canvasTex = (THREE, w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, g }; return t; };
const faceTo = (x0, z0, x1, z1) => Math.atan2(x1 - x0, z1 - z0);   // ry that faces from (x0,z0) toward (x1,z1)

// TOWN-only cast (never EU's): the janitor + three schoolkids (kidA/kidB = ep03's walkers)
const OUT = {
  janitor: { anime: { style: "old", iris: "#5a6a7a", brow: "#9a9aa0" }, skin: "#d9a57e", belly: true, shirt: { type: "polo", base: "#5d6b78", collar: "#4a5662" },
    pants: { base: "#4a5662" }, shoes: "#2a2a2e", hair: { color: "#9a9aa0", style: "short", top: 0.2 } },
  kidA: { anime: { style: "girl", iris: "#4a7a5a", brow: "#7a5424" }, girl: true, skin: "#e9c19c", shirt: { type: "jacket", base: "#3f6fa8", tee: "#f2f2ee" },
    pants: { base: "#2c2c34" }, shoes: "#f4f4f2", hair: { color: "#d9a441", style: "long" } },
  kidB: { anime: { style: "man", iris: "#5a3a24", brow: "#1c1a22" }, skin: "#8d5a3b", shirt: { type: "hoodie", base: "#4f8a4b" },
    pants: { base: "#3a3f4a", denim: true }, shoes: "#232328", hair: { color: "#1c1a22", style: "short" } },
  kidC: { anime: { style: "boy", iris: "#3a5a8a", brow: "#5a3a1a" }, skin: "#f0c8a8", shirt: { type: "hoodie", base: "#c8483a" },
    pants: { base: "#2f3340" }, shoes: "#f0c23a", hair: { color: "#6b3e1e", style: "swoop" } },
};

function build(A) {
  const { THREE, scene, makeChar, OUTFITS, CH, PR } = A;
  const R = { lights: [] };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const box = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const plane = (g, w, h, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
  const light = (col, I, dist, x, y, z) => { const l = new THREE.PointLight(col, 0, dist, 1.3); l.position.set(x, y, z); l.userData.on = I; scene.add(l); R.lights.push(l); return l; };
  const world = (g) => { g.traverse((o) => { if (o.isMesh && o.userData.nd === undefined) o.userData.nd = "world"; }); return g; };
  const blackM = std("#050407", { roughness: 1 });

  // ---------- cast ----------
  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  CH.bro = makeChar({ ...OUTFITS.hex, plaster: false }); CH.bro.root.visible = false; scene.add(CH.bro.root);   // Hex's older brother: his hair, his hoodie

  // ---------- a door (local: front = +z; frame inside x +-1.775, panel 3.0 x 6.7; opens BACKWARD (+angle) on a hinge at its back-left edge) ----------
  const plateTex = canvasTex(THREE, 512, 256, (g, w, h) => { g.fillStyle = "#c9a24a"; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 30); g.fill();
    g.strokeStyle = "#6b5220"; g.lineWidth = 10; g.stroke(); g.fillStyle = "#1a140c"; g.font = `190px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("404", w / 2, h / 2 + 8); });
  const doorTex = canvasTex(THREE, 256, 512, (g, w, h) => { g.fillStyle = "#3b4642"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(0,0,0,0.45)"; g.lineWidth = 6;
    g.strokeRect(30, 30, w - 60, h * 0.42); g.strokeRect(30, h * 0.5, w - 60, h * 0.45); g.strokeStyle = "rgba(255,255,255,0.08)"; g.lineWidth = 2;
    for (let i = 0; i < 40; i++) { g.beginPath(); const x = rnd(i) * w, y = rnd(i + 5) * h; g.moveTo(x, y); g.lineTo(x + (rnd(i + 9) - 0.5) * 40, y + rnd(i + 3) * 30); g.stroke(); } });
  const glowT = canvasTex(THREE, 256, 256, (gg, w, h) => { const gr = gg.createRadialGradient(w / 2, 0, 4, w / 2, 0, w * 0.7); gr.addColorStop(0, "rgba(255,226,200,0.9)"); gr.addColorStop(1, "rgba(255,226,200,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, w, h); });
  const mkDoor = (name, panelCol = null) => {
    const g = new THREE.Group(), frameM = std("#2a1d16", { roughness: 0.6 });
    box(g, 0.25, 7.0, 0.55, frameM, -1.65, 3.5, 0); box(g, 0.25, 7.0, 0.55, frameM, 1.65, 3.5, 0); box(g, 3.55, 0.25, 0.55, frameM, 0, 6.875, 0);
    const piv = new THREE.Group(); piv.position.set(-1.5, 0, -0.1); g.add(piv);
    const inner = new THREE.Group(); inner.position.z = 0.1; piv.add(inner);
    const panel = box(inner, 3.0, 6.7, 0.2, panelCol ? std(panelCol) : std("#ffffff", { map: doorTex, roughness: 0.8 }), 1.5, 3.37, 0);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), std("#c9a24a", { metalness: 0.7, roughness: 0.3 })); knob.position.set(2.65, 3.2, 0.24); knob.castShadow = true; inner.add(knob); knob.userData.name = name + " knob";
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7), new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.35, metalness: 0.3 })); plate.position.set(1.5, 5.5, 0.11); inner.add(plate);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.06), new THREE.MeshBasicMaterial({ color: 0xffe2c8, toneMapped: false })); strip.position.set(0, 0.03, 0.105); strip.userData.nd = "skip"; g.add(strip);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.0), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    glow.rotation.x = -Math.PI / 2; glow.position.set(0, 0.02, 1.5); glow.userData.nd = "skip"; g.add(glow);
    const l = new THREE.PointLight(0xffd2b0, 0, 14, 1.4); l.position.set(0, 0.6, 1.2); g.add(l);
    g.userData = { piv, inner, panel, plate, strip, glow, light: l, name, knob };
    g.visible = false; scene.add(g); return world(g);
  };
  R.door = mkDoor("door404");                // the 404 door that moves (school niche, end wall, Hex's bedroom wall)
  R.bdoor = mkDoor("bedroom door", "#6a4a34"); // Hex's own bedroom door (right wall); its 404 plate only from Friday

  // ---------- SCHOOL CORRIDOR (SX): x -8..8, z -36..30, ceiling 12 ----------
  const S0 = new THREE.Group();
  const tiles = canvasTex(THREE, 256, 256, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#cfc9bb" : "#8f8a80"; g.fillRect(i * 64, j * 64, 64, 64); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(4, 16);
  box(S0, 16.6, 0.5, 66.6, std("#ffffff", { map: tiles, roughness: 0.35 }), 0, -0.25, -3).userData.ground = true;
  const wallM = std("#b9c4b4", { roughness: 0.9 }), lowM = std("#6f8a7a", { roughness: 0.8 });
  // left wall with the 404 doorway (z DZ +-1.8, 7 tall); right wall; end wall; back wall
  box(S0, 0.6, 12, 38.1, wallM, -8.3, 6, -17.25); box(S0, 0.6, 12, 24.9, wallM, -8.3, 6, 17.85); box(S0, 0.6, 5, 3.6, wallM, -8.3, 9.5, DZ);
  box(S0, 0.6, 12, 66.6, wallM, 8.3, 6, -3); box(S0, 16.6, 12, 0.6, wallM, 0, 6, -36.3); box(S0, 16.6, 12, 0.6, wallM, 0, 6, 30.3);
  box(S0, 0.2, 3.2, 66, lowM, 7.95, 1.6, -3); box(S0, 16.2, 3.2, 0.2, lowM, 0, 1.6, -35.95);
  box(S0, 16.6, 0.5, 66.6, std("#d8d6cc"), 0, 12.25, -3);
  for (let z = 22; z > -34; z -= 9) { const p = box(S0, 2.2, 0.12, 4.4, new THREE.MeshStandardMaterial({ color: "#f4f8ff", emissive: "#dfe8ff", emissiveIntensity: 0.55 }), 0, 11.95, z); p.castShadow = false; }
  // the black room behind the 404 doorway (seen only when the door opens: 6 years ago)
  const VR = new THREE.Group();
  box(VR, 12.6, 0.5, 8.6, blackM, -14.6, -0.25, DZ); box(VR, 12.6, 0.5, 8.6, blackM, -14.6, 8.25, DZ); box(VR, 0.6, 8.5, 8.6, blackM, -21.2, 4.0, DZ);
  box(VR, 12.6, 8.5, 0.6, blackM, -14.6, 4.0, DZ - 4.6); box(VR, 12.6, 8.5, 0.6, blackM, -14.6, 4.0, DZ + 4.6);
  const eyeM = new THREE.MeshBasicMaterial({ color: 0xff2a2a, toneMapped: false });
  for (const [ex, ey, ez] of [[-20.6, 4.6, DZ], [-20.6, 6.2, DZ - 2.6], [-20.6, 3.0, DZ + 2.8]]) for (const dz of [-0.32, 0.32]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), eyeM); e.position.set(ex, ey, ez + dz); e.scale.set(0.5, 0.6, 1); VR.add(e); }
  S0.add(VR); R.voidRoom = VR;
  // lockers on the left wall (fronts at x -6.6) with the gap z 1.2..6.0 for the 404 door; R.filler fills the gap when the door has gone
  const sideM = {}, lockT = (n, col) => canvasTex(THREE, 128, 512, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = "rgba(0,0,0,0.45)"; for (let i = 0; i < 6; i++) g.fillRect(28, 40 + i * 14, w - 56, 6); g.fillStyle = "#e8e2d0"; g.fillRect(40, 150, 48, 22); g.fillStyle = "#222"; g.font = "18px sans-serif"; g.textAlign = "center"; g.fillText(String(n), 64, 167);
    g.fillStyle = "#c9c9c9"; g.fillRect(96, 230, 10, 50); });
  const locker = (g, zc, n) => { const col = ["#2f6f8f", "#2a6585", "#327594"][n % 3], s = sideM[col] || (sideM[col] = std(col, { roughness: 0.5, metalness: 0.2 }));
    const o = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 1.56), [std("#ffffff", { map: lockT(n, col), roughness: 0.5, metalness: 0.2 }), s, s, s, s, s]); o.position.set(-7.3, 3.8, zc); o.castShadow = o.receiveShadow = true; g.add(o); };
  R.filler = new THREE.Group(); S0.add(R.filler);
  let n = 101; for (let zc = 26.0; zc > -35.0; zc -= 1.6, n++) locker(zc > 1.19 && zc < 6.01 ? R.filler : S0, zc, n);
  box(S0, 1.6, 0.5, 62.4, std("#244f66"), -7.3, 7.85, -4.4);   // locker top trim (over the niche too)
  // room doors 401-403 on the right wall (fronts face -x) with number plates + dark glass
  const roomPlate = (t) => canvasTex(THREE, 256, 128, (g, w, h) => { g.fillStyle = "#f1ece0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#333"; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = "#1a1a1e"; g.font = `90px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, w / 2, h / 2 + 4); });
  for (const [z, t] of [[18, "401"], [2, "402"], [-14, "403"]]) {
    box(S0, 0.5, 7.2, 0.45, std("#2a1d16"), 7.85, 3.6, z - 1.75); box(S0, 0.5, 7.2, 0.45, std("#2a1d16"), 7.85, 3.6, z + 1.75); box(S0, 0.5, 0.45, 3.9, std("#2a1d16"), 7.85, 7.0, z);
    box(S0, 0.2, 6.75, 3.0, std("#8a5a3a"), 7.9, 3.4, z); box(S0, 0.05, 1.8, 1.2, new THREE.MeshStandardMaterial({ color: "#0e1420", roughness: 0.1, metalness: 0.5 }), 7.78, 4.8, z + 0.6);
    plane(S0, 1.3, 0.65, new THREE.MeshStandardMaterial({ map: roomPlate(t), roughness: 0.5 }), 7.74, 7.75, z, -Math.PI / 2);
  }
  // notice boards (right wall)
  for (const z of [10, -6, -24]) { box(S0, 0.15, 3.2, 5.0, std("#8a6a44"), 8.0, 5.4, z); for (let i = 0; i < 5; i++) { const p = plane(S0, 0.9, 1.1, std(["#f4f0e0", "#ffe08a", "#bfe3ff", "#ffc0c8", "#d8f0c0"][i]), 7.9, 5.0 + (i % 2) * 1.0, z - 1.8 + i * 0.9, -Math.PI / 2); p.rotation.z = (rnd(i + z) - 0.5) * 0.2; } }
  // the end wall: the bricked-up doorway (the janitor's) + his chalk tally of 11
  const brickT = canvasTex(THREE, 256, 512, (g, w, h) => { g.fillStyle = "#8a8378"; g.fillRect(0, 0, w, h); for (let r = 0; r < 20; r++) for (let c = -1; c < 4; c++) { g.fillStyle = ["#9a4a3a", "#8a3f32", "#a85848"][(r * 7 + c + 7) % 3]; g.fillRect(c * 80 + (r % 2) * 40 + 3, r * 26 + 3, 74, 20); } });
  R.bricks = plane(S0, 3.4, 7.0, std("#ffffff", { map: brickT, roughness: 0.95 }), -2.0, 3.5, -35.8);
  const tallyT = canvasTex(THREE, 512, 256, (g) => { g.strokeStyle = "#f4f4f0"; g.lineWidth = 12; g.lineCap = "round";
    const grp = (x0, k, slash) => { for (let i = 0; i < k; i++) { g.beginPath(); g.moveTo(x0 + i * 26, 60); g.lineTo(x0 + i * 26, 190); g.stroke(); } if (slash) { g.beginPath(); g.moveTo(x0 - 14, 170); g.lineTo(x0 + 92, 80); g.stroke(); } };
    grp(30, 4, true); grp(170, 4, true); grp(310, 1, false); g.fillStyle = "#f4f4f0"; g.font = `110px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("11", 370, 128); });
  R.tally = plane(S0, 3.0, 1.5, new THREE.MeshBasicMaterial({ map: tallyT, transparent: true, toneMapped: false }), -2.0, 7.9, -35.84); R.tally.userData.nd = "skip";
  S0.position.set(SX, 0, 0); world(S0); scene.add(S0); R.school = S0;
  R.schoolLights = [light(0xdfe8ff, 26, 28, SX, 10.5, 18), light(0xdfe8ff, 26, 28, SX, 10.5, 0), light(0xdfe8ff, 26, 28, SX, 10.5, -18), light(0xdfe8ff, 20, 26, SX, 10.5, -32)];
  R.voidLight = light(0xff2a1e, 40, 12, SX - 11, 3.6, DZ);

  // ---------- the register (insert): 7 names with no name, each stamped NOT FOUND (one of them right under HEX) ----------
  const reg = new THREE.Group();
  box(reg, 60, 0.5, 60, std("#3a2c22"), 0, -0.25, 0).userData.ground = true;
  box(reg, 8, 0.4, 6, std("#7b5a3e", { roughness: 0.6 }), 0, 4.0, 0);
  const regC = canvasTex(THREE, 768, 1024, () => {}), regG = regC.userData.g;
  R.paintReg = (k) => { const key = Math.round(k * 7 * 4); if (R.regKey === key) return; R.regKey = key; const g = regG, w = 768, h = 1024;
    g.fillStyle = "#f3efe4"; g.fillRect(0, 0, w, h); g.fillStyle = "#1a1a1e"; g.font = `64px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillText("CLASS 4B  REGISTER", 40, 80);
    g.strokeStyle = "#9ab0d0"; g.lineWidth = 2; for (let i = 0; i < 15; i++) { g.beginPath(); g.moveTo(30, 130 + i * 60); g.lineTo(w - 30, 130 + i * 60); g.stroke(); }
    const names = ["ADAMS", "_", "BAKER", "_", "CRUZ", "_", "_", "DIAZ", "HEX", "_", "KIM", "_", "LOPEZ", "_"]; let s = 0;
    names.forEach((nm, i) => { const y = 170 + i * 60; g.font = `40px ${HEADF}`; g.fillStyle = "#1a1a1e";
      if (nm === "_") { g.strokeStyle = "rgba(30,30,40,0.25)"; g.lineWidth = 3; g.beginPath(); g.moveTo(60, y - 10); g.lineTo(330, y - 10); g.stroke(); s++;
        const a = Math.max(0, Math.min(1, k * 7 - (s - 1))); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(530, y - 18); g.rotate(-0.08); g.scale(1 + 0.4 * (1 - a), 1 + 0.4 * (1 - a));
          g.strokeStyle = "#c81e28"; g.lineWidth = 5; g.strokeRect(-150, -26, 300, 52); g.fillStyle = "#c81e28"; g.font = `44px ${HEADF}`; g.textAlign = "center"; g.fillText("NOT FOUND", 0, 16); g.restore(); g.textAlign = "left"; } }
      else { g.fillText(nm, 60, y); g.fillStyle = "#2a6a3a"; g.fillText("✓", 560, y); } });
    regC.needsUpdate = true; };
  R.paintReg(0);
  const paper = plane(reg, 3.3, 4.4, new THREE.MeshStandardMaterial({ map: regC, roughness: 0.9 }), 0, 4.21, 0); paper.rotation.x = -Math.PI / 2; paper.rotation.z = 0.04;
  const pen = box(reg, 0.12, 0.12, 2.2, std("#1a3a8a"), 2.3, 4.26, 0.9); pen.rotation.y = 0.5;
  reg.position.set(DX0, 0, 0); world(reg); scene.add(reg); R.reg = reg;
  R.regLight = light(0xffe2b0, 16, 20, DX0 - 2, 10, 3);
  R.faceKey = light(0xd2dcff, 5, 8, 0, 0, 0);   // soft key on a face from the camera side (night shots), placed per shot by faceKey()

  // ---------- HEX'S BEDROOM (HB) ----------
  const room = new THREE.Group();
  const wood = canvasTex(THREE, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ["#7a5234", "#6f4a2e", "#84593a", "#73502f"][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, i * 64, 512, 3); g.fillRect((i * 173) % 512, i * 64, 3, 64); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(26 / 6, 28 / 6);
  box(room, 26.6, 0.5, 28.6, std("#ffffff", { map: wood }), 0, -0.25, 0).userData.ground = true;
  const rwall = std("#3a4766", { roughness: 0.9 });
  box(room, 26, 16, 0.6, rwall, 0, 8, -14.3); box(room, 0.6, 16, 28.6, rwall, -13.3, 8, 0); box(room, 26, 0.5, 28.6, std("#2c3550"), 0, 16.25, 0);
  box(room, 0.6, 16, 16.5, rwall, 13.3, 8, -6.05); box(room, 0.6, 16, 8.5, rwall, 13.3, 8, 10.05); box(room, 0.6, 9, 3.6, rwall, 13.3, 11.5, 4);   // right wall + its doorway (z 2.2..5.8, 7 tall)
  const winG = box(room, 7.2, 5.6, 0.1, new THREE.MeshBasicMaterial({ color: 0x1b2d5a }), -5, 9.5, -13.96); winG.castShadow = false;
  for (const [w, h, x, y] of [[7.8, 0.35, -5, 12.4], [7.8, 0.35, -5, 6.6], [0.35, 6, -8.9, 9.5], [0.35, 6, -1.1, 9.5], [0.25, 5.6, -5, 9.5]]) box(room, w, h, 0.4, std("#e8e2d6"), x, y, -13.85);
  const put = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; room.add(g); return g; };
  R.bed = put(PR.bedS("#5a2f6a"), 6, 0, -6.2); put(PR.nightstandS(), 0.8, 0, -11.6); put(PR.wardrobe(), -9.4, 0, -10.6); R.rug = put(PR.rug("#3a5f8a"), -4.5, 0, 9.0);
  put(PR.frame("#d83a2e", 2.6, 3.4), 3.5, 10, -13.9); put(PR.frame("#3fbf9f", 2.2, 2.8), 9.5, 9.5, -13.9); put(PR.curtains("#2a2f4a", 8.6, 7.6), -5, 6.6, -13.3);
  put(PR.tableLamp(), 0.8, 2.6, -11.6);
  room.position.set(HB, 0, 0); world(room); scene.add(room); R.room = room; room.updateMatrixWorld(true); scene.attach(R.bed); R.bed.userData.kind = "bed";
  R.rugBox = new THREE.Box3().setFromObject(R.rug);
  R.roomLights = [light(0xffb86a, 26, 26, HB + 0.8, 5.2, -11), light(0x6f8cff, 30, 40, HB - 5, 9, -10)];
  // the note that slides out under the 404 door: DON'T OPEN IT (handwriting, almost Hex's). Real size: about 35 x 26 cm.
  const noteT = canvasTex(THREE, 512, 384, (g, w, h) => { g.fillStyle = "#f4efe2"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b9c8e0"; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
    g.fillStyle = "#1c1c2a"; g.font = `italic 104px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.save(); g.translate(w / 2, h / 2); g.rotate(-0.05); g.fillText("DON'T", 0, -62); g.fillText("OPEN IT", 0, 70); g.restore(); });
  R.note = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), new THREE.MeshStandardMaterial({ map: noteT, roughness: 0.9 })); R.note.userData.name = "note"; R.note.visible = false; scene.add(R.note);
  const blankT = canvasTex(THREE, 256, 192, (g, w, h) => { g.fillStyle = "#ece6d8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c8d2e0"; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } });
  R.noteH = new THREE.Group(); R.noteH.userData.name = "note";   // held: origin = bottom of the grip strip (in the fist), the written part above the fist
  const grip = box(R.noteH, 1.0, 0.95, 0.02, std("#f1ecdf", { roughness: 0.9 }), 0, 0.475, 0); grip.userData.grip = true; grip.castShadow = false;
  plane(R.noteH, 1.0, 0.75, new THREE.MeshStandardMaterial({ map: noteT, roughness: 0.9 }), 0, 0.95 + 0.375, 0.012);
  plane(R.noteH, 1.0, 0.75, new THREE.MeshStandardMaterial({ map: blankT, roughness: 0.9 }), 0, 0.95 + 0.375, -0.012, Math.PI);
  R.noteH.visible = false; scene.add(R.noteH);

  // ---------- THE DARK behind the bedroom's right wall (x 13.6..60, z -14.3..14.3, 16 tall, closed: no void) ----------
  const dark = new THREE.Group();
  box(dark, 46.7, 0.5, 28.6, std("#07070a", { roughness: 1 }), 36.65, -0.25, 0).userData.ground = true;
  const glowWallM = std("#0b0204", { roughness: 1, emissive: "#4a0608", emissiveIntensity: 0.6 });
  box(dark, 46.7, 0.5, 28.6, glowWallM, 36.65, 16.25, 0); box(dark, 0.6, 16, 28.6, glowWallM, 60.3, 8, 0); box(dark, 46.7, 16, 0.6, glowWallM, 36.65, 8, -14.6); box(dark, 46.7, 16, 0.6, glowWallM, 36.65, 8, 14.6);
  const massM = std("#030204", { roughness: 1, emissive: "#170204", emissiveIntensity: 0.5 });
  R.blobs = [];
  for (let i = 0; i < 64; i++) { const r = 2.0 + rnd(i) * 3.0, s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), massM);
    s.position.set(30 + rnd(i + 1) * 16, 1 + rnd(i + 2) * 13, -11 + rnd(i + 3) * 22); s.userData.p0 = s.position.clone(); dark.add(s); R.blobs.push(s); }
  R.tendrils = [];
  for (let i = 0; i < 8; i++) { const t = new THREE.Group(), side = i % 2 ? 1 : -1, len = 6 + rnd(i + 20) * 3;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.5, len, 8), massM); seg.rotation.z = Math.PI / 2; seg.position.x = -len / 2; t.add(seg);
    t.position.set(27, 2 + rnd(i + 30) * 8, 4 + side * (4.8 + rnd(i + 40) * 2.5)); t.userData.side = side; dark.add(t); R.tendrils.push(t); }
  for (let i = 0; i < 7; i++) { const y = 5 + rnd(i + 50) * 8, z = -6 + rnd(i + 60) * 20, x = 25.0 - rnd(i + 70) * 0.4;
    for (const dz of [-0.4, 0.4]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), eyeM); e.position.set(x, y, z + dz); e.scale.set(0.5, 0.55, 1); dark.add(e); } }
  const dust = new THREE.BufferGeometry(), N = 500, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i * 3] = 14 + rnd(i) * 30; pos[i * 3 + 1] = rnd(i + 7) * 15; pos[i * 3 + 2] = -13 + rnd(i + 13) * 26; }
  dust.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  R.dust = new THREE.Points(dust, new THREE.PointsMaterial({ color: 0xffb0a0, size: 0.07, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })); R.dust.userData.nd = "skip"; dark.add(R.dust);
  dark.position.set(HB, 0, 0); world(dark); scene.add(dark); R.dark = dark;
  R.darkLights = [light(0xff2a1e, 70, 40, HB + 31, 7, 4), light(0xffd2b0, 14, 14, HB + 19, 6, 4)];

  // ---------- UI: day tags + the chip ----------
  R.ui = {}; for (const [k, w, h] of [["day", 1, 0.26], ["chip", 0.62, 0.2]]) { R.ui[k] = uiPanel(w, h, 1024, Math.round(1024 * h / w)); A.W.ov["ep4" + k] = R.ui[k]; R.ui[k].visible = false; }
  return R;
}

const big = (g, rows, w, h) => { g.clearRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (const [t, y, c, sz] of rows) { g.font = `${sz}px ${HEADF}`; g.lineWidth = sz * 0.17; g.strokeStyle = "#0d0a14"; g.strokeText(t, w / 2, y, w * 0.95); g.fillStyle = c; g.fillText(t, w / 2, y, w * 0.95); } };
function dayTag(A, H, f, f0, text) { const m = B.ui.day, P = m.userData.P;
  if (m.userData.key !== text) { m.userData.key = text; big(P.g, [[text, 133, "#ffd84a", 190]], 1024, 266); P.tex.needsUpdate = true; }
  const k = A.ss(A.ramp(f, f0, f0 + 6)); H.S.ov.push(() => A.overlay(m, 0, 0.66, 0.11 * (0.85 + 0.15 * k))); }
function chip(A, H, f, f0, text) { const m = B.ui.chip, P = m.userData.P;
  if (m.userData.key !== text) { m.userData.key = text; const g = P.g; g.clearRect(0, 0, 1024, 330); g.fillStyle = "rgba(12,6,10,0.82)"; g.beginPath(); g.roundRect(40, 40, 944, 250, 60); g.fill();
    g.strokeStyle = "#ff3a3a"; g.lineWidth = 10; g.stroke(); g.fillStyle = "#ff4040"; g.font = `180px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff1a1a"; g.shadowBlur = 30; g.fillText(text, 512, 172); g.shadowBlur = 0; P.tex.needsUpdate = true; }
  const k = A.ss(A.ramp(f, f0, f0 + 6)); H.S.ov.push(() => A.overlay(m, 0, 0.66 + 0.03 * (1 - k), 0.075)); }

// ------------------------------------------------------------------ the shots
// Voice frames (work/words.json): 0 rule | 55 never open it | 76 nobody comes back, but it knocked for me | 142 janitor 11 times | 194 it just moves
// | 232 7 names NOT FOUND | 295 nobody remembers them | 341 kids hold their breath past 403 | 419 5 days | 476 Friday you open it
// | 529 MONDAY followed me home | 597 TUESDAY 3 knocks | 632 every hour | 653 all night | 694 WEDNESDAY note | 761 almost my handwriting
// | 816 THURSDAY knocking stopped | 868 someone was crying | 926 FRIDAY bedroom door 404 | 994 my hand opened it | 1062 inside, a boy...
// | 1151 my hair | 1175 my hoodie | 1196 "close it, little brother" | 1252 the knocks | 1274 the note | 1293 the crying | 1310 he was warning me
// | 1350 6 years ago | 1407 he opened it first | 1440 nobody remembered him | 1471 not even me | 1496 now I do | 1540 I closed it
// | 1584 in my town, 404 eats you | 1643 it ate my brother instead (ends 1673) | END 1702
export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { CH, POSES, addPose, placeChar, ss, ramp, lerp, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S;
  // reset the episode builds every frame (a shot turns on only what it uses)
  for (const l of B.lights) l.intensity = 0;
  B.school.visible = false; B.reg.visible = false; B.room.visible = false; B.bed.visible = false; B.dark.visible = false; B.note.visible = false; B.noteH.visible = false;
  for (const d of [B.door, B.bdoor]) { const u = d.userData; d.visible = false; u.piv.rotation.y = 0; u.inner.position.z = 0.1; u.plate.visible = true; u.light.intensity = 0; u.strip.visible = true; u.glow.visible = true; u.glow.material.opacity = 1; }
  B.filler.visible = false;
  for (const c of Object.values(CH)) c.root.scale.setScalar(1);
  const dark = (e) => { S.grade = { ...S.grade, expo: e, vig: 0.5 }; };
  const knock = (f0) => { const t = f - f0; return t >= 0 && t < 6 ? Math.sin((t / 6) * Math.PI) : 0; };
  const knocks = (list) => list.reduce((a, k) => Math.max(a, knock(k)), 0);
  const P = (x, y, z) => [SX + x, y, z], Q = (x, y, z) => [HB + x, y, z];
  // focus on the subject (H.move focuses on the look point); blur strength b
  const focus = (pt, b) => { const c = S.cam.pos; S.dof = [b ?? S.dof[0], Math.hypot(pt[0] - c[0], pt[1] - c[1], pt[2] - c[2])]; };

  // places
  const SCHOOL = (lit = 1, cz = 0) => { B.school.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [SX, 0, cz]; S.shadowR = 26; H.frozen();
    B.schoolLights.forEach((l, i) => { const flick = i === 1 && (f % 47 < 3 || f % 113 < 2) ? 0.3 : 1; l.intensity = l.userData.on * lit * flick; }); };
  const doorAt = (d, where, lightK = 1) => { d.visible = true;
    if (where === "locker") { d.position.set(SX - 7.725, 0, DZ); d.rotation.y = Math.PI / 2; }
    else if (where === "end") { d.position.set(SX + 3.0, 0, -35.55); d.rotation.y = 0; }
    else if (where === "bedroom") { d.position.set(HB - 12.725, 0, -1.0); d.rotation.y = Math.PI / 2; }
    else if (where === "real") { d.position.set(HB + 13.3, 0, 4); d.rotation.y = -Math.PI / 2; }
    const u = d.userData; u.light.intensity = 9 * lightK; u.glow.material.opacity = Math.min(1, lightK); u.strip.visible = u.glow.visible = lightK > 0.05; };
  const jolt = (d, k) => { d.userData.inner.position.z = 0.1 + 0.1 * k; };
  const openTo = (d, a) => { d.userData.piv.rotation.y = a; if (a > 0.05) d.userData.strip.visible = d.userData.glow.visible = false; };
  const ROOM = (amber = 1, moon = 1) => { B.room.visible = true; B.bed.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [HB + 2, 0, -2]; S.shadowR = 22; H.frozen();
    B.roomLights[0].intensity = 26 * amber; B.roomLights[1].intensity = 30 * moon; doorAt(B.bdoor, "real", 0); B.bdoor.userData.plate.visible = f >= 926; };
  const DARK = (k = 1) => { B.dark.visible = true; B.darkLights[0].intensity = 70 * k; B.darkLights[1].intensity = 14 * k;
    B.dust.rotation.y = f * 0.002; B.blobs.forEach((b, i) => { b.scale.setScalar(1 + 0.06 * Math.sin(f * 0.05 + i)); b.position.x = b.userData.p0.x - 0.4 * Math.sin(f * 0.03 + i * 0.7); });
    B.tendrils.forEach((t, i) => { t.rotation.y = 0.15 * Math.sin(f * 0.04 + i) * t.userData.side; t.rotation.z = 0.08 * Math.sin(f * 0.05 + i * 2); }); };
  const gyRoom = (x, z) => { const b = B.rugBox; return x > b.min.x && x < b.max.x && z > b.min.z && z < b.max.z ? b.max.y : 0; };
  const hexAt = (pos, ry, extra, face, blink = 2, gy = 0) => { placeChar(CH.hex, pos, ry, addPose(POSES.idle(f), extra), face, H.blink(blink)); H.feet(CH.hex, gy); };
  const BRO = (extra = {}, face = "angry", mouth = null) => { const arms = { shLZ: -1.2, shRZ: 1.2, shLX: 0.3, shRX: 0.3, elL: -0.3, elR: -0.3, waistX: 0.06 };
    placeChar(CH.bro, Q(22.5, 0, 4), -Math.PI / 2, addPose(POSES.idle(f * 0.5), { ...arms, ...extra }), face, H.blink(5), mouth); CH.bro.root.scale.setScalar(1.08); H.feet(CH.bro, 0); };
  const mouthAt = (k) => ["A", "O", "E", "M", "A", "E", "O", "M"][Math.floor(k / 3) % 8];
  // 🔴 (the rig: arm R at local +x = the viewer's right when he faces the camera, L at local -x)
  // 🔴 a hand that reaches a knob is MEASURED: the full-reach pose is placed once, the body shifted so the fist stops d short of the knob (no contact)
  const knobW = (d) => { const u = d.userData, a = u.piv.rotation.y, z = u.inner.position.z; u.piv.rotation.y = 0; u.inner.position.z = 0.1; d.updateMatrixWorld(true);   // measured with the door shut + at rest
    const p = u.knob.getWorldPosition(new THREE.Vector3()); u.piv.rotation.y = a; u.inner.position.z = z; d.updateMatrixWorld(true); return p; };
  // soft key on a character's face from the camera side (side +1 = camera right, opposite the rim): call after H.move
  const faceKey = (c, I = 5, side = 1, col = 0xd2dcff) => { c.root.updateMatrixWorld(true); const h = c.headG.getWorldPosition(new THREE.Vector3()), cp = S.cam.pos;
    let dx = cp[0] - h.x, dz = cp[2] - h.z; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
    B.faceKey.position.set(h.x + dx * 2.4 + dz * side * 1.4, h.y + 1.2, h.z + dz * 2.4 - dx * side * 1.4); B.faceKey.color.set(col); B.faceKey.intensity = I; };
  const reachOff = (key, c, side, placeFull, t, d = 0.36) => { if (!REACH[key]) { placeFull(); c.root.updateMatrixWorld(true);
      const w = c[side].wr.localToWorld(new THREE.Vector3(0, -0.3, 0)), sh = c[side].sh.getWorldPosition(new THREE.Vector3());
      let ux = w.x - sh.x, uz = w.z - sh.z; const n = Math.hypot(ux, uz) || 1; ux /= n; uz /= n; REACH[key] = [t.x - ux * d - w.x, t.z - uz * d - w.z]; }
    return REACH[key]; };

  // ---------------- 1: FRAME 0. The 404 door squeezed between the lockers, knocking. Hex in front of it. ----------------
  if (f < 142) {
    SCHOOL(f < 55 ? 0.9 : 0.7, 6); const kn = knocks([0, 8, 105, 111, 117]); doorAt(B.door, "locker", 1 + 0.8 * kn); jolt(B.door, kn);
    if (f < 55) {
      hexAt(P(-2.5, 0, 7.9), faceTo(-2.5, 7.9, 2.2, 15.5), { neckY: 0.3, shLZ: -0.3, shRZ: 0.3, elL: -0.5, elR: -0.5, waistX: -0.05 }, "horror", 3);
      H.move(0, 54, P(2.2, 4.9, 15.5), P(-4.8, 3.6, 5.0), 50, { push: 0.06, drift: 0.2 }); focus(P(-2.5, 4.66, 7.9), 2.5);
      H.hook([["DOOR 404", "#ff4a4a"], ["KNOCKED FOR ME", "#ffffff"]]);
    } else if (f < 100) { // insert: the plate + the light under the door
      H.move(55, 99, P(1.4, 3.4, 11.0), P(-7.6, 3.0, DZ), 50, { push: 0.1, drift: -0.3 });
    } else { // close on Hex (from the door's side): it knocks again
      const up = ss(ramp(f, 105, 109));
      hexAt(P(-2.5, 0, 7.9), faceTo(-2.5, 7.9, -7.7, DZ), { neckX: -0.05, shLZ: -0.5 * up, shRZ: 0.5 * up, elL: -0.8 * up, elR: -0.8 * up }, f < 105 ? "worried" : "shock", 3);
      H.move(100, 141, P(-6.2, 4.9, 3.4), P(-2.5, 4.25, 7.9), 52, { push: 0.06, drift: 0.3 });
    }
    H.mood("fear"); dark(0.72); return S;
  }
  // ---------------- 2: the janitor bricked it up 11 times. It just moves. ----------------
  if (f < 231) {
    SCHOOL(0.8, -28);
    if (f < 194) {
      placeChar(CH.janitor, P(-2.0, 0, -32.4), Math.PI, addPose(POSES.idle(f), { shLX: -1.15, shRX: -1.15, elL: -0.4, elR: -0.4, neckX: 0.1 }), "angry", H.blink(4)); H.feet(CH.janitor, 0);
      H.move(142, 193, P(4.6, 6.2, -24.0), P(-1.6, 4.0, -34.0), 50, { push: 0.1, drift: 0.5 });
    } else {
      doorAt(B.door, "end", ss(ramp(f, 196, 204)));
      const turn = ss(ramp(f, 198, 210));
      placeChar(CH.janitor, P(0.0, 0, -29.6), lerp(Math.PI, faceTo(0.0, -29.6, 3.0, -35.5), turn), addPose(POSES.idle(f), { shLZ: -0.4 * turn, shRZ: 0.4 * turn, elL: -0.7 * turn, elR: -0.7 * turn }),
        turn > 0.4 ? "shock" : "angry", H.blink(4)); H.feet(CH.janitor, 0);
      H.move(194, 230, P(-0.4, 5.2, -20.0), P(2.0, 3.6, -35.0), 58, { push: 0.06, drift: 0.6 });
    }
    H.mood("fear"); dark(0.74); return S;
  }
  // ---------------- 3: the register: 7 names say NOT FOUND ----------------
  if (f < 336) {
    B.reg.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [DX0, 0, 0]; S.shadowR = 14; H.frozen(); B.regLight.intensity = 16;
    B.paintReg(ss(ramp(f, 236, 286)));
    H.move(231, 335, [DX0, 11.8, 1.6], [DX0, 4.2, 0.1], 46, { push: 0.12, drift: 0.2 });
    H.mood("mystery"); dark(0.85); S.bloomT = 0.92; return S;
  }
  // ---------------- 4: kids hold their breath past room 403 (tracking with them, 403 sliding past behind) ----------------
  if (f < 416) {
    const d = (f - 336) * 0.07, zB = -16.7 + d; SCHOOL(0.85, zB);
    for (const [k, x, dz, ph, ny] of [["kidA", 3.7, 1.75, 0, -0.85], ["kidB", 5.2, 0, 1.7, -0.55], ["kidC", 3.7, -1.95, 3.1, -0.8]])
      { placeChar(CH[k], P(x, 0, zB + dz), 0, addPose(POSES.walk(d * 1.3 + ph, 0.5), { neckY: ny, shLX: -0.1, shRX: -0.1 }), "worried", H.blink(k === "kidB" ? 3 : 6), "M"); H.feet(CH[k], 0); }
    H.move(336, 415, P(-6.1, 4.5, zB), P(4.0, 3.9, zB - 0.1), 64, { push: 0.03, drift: 0.2, blur: 2.5 });
    H.mood("fear"); dark(0.74); return S;
  }
  // ---------------- 5: 5 days. Friday, you open it. ----------------
  if (f < 524) {
    SCHOOL(0.6, 4); doorAt(B.door, "locker", 1.2);
    if (f < 476) {
      hexAt(P(-4.97, 0, 4.08), faceTo(-4.97, 4.08, 0.8, 11.0), { neckY: 0.35, shLZ: -0.2, shRZ: 0.2 }, "worried", 3);
      H.move(416, 475, P(0.8, 4.9, 11.0), P(-5.6, 4.0, 4.0), 46, { push: 0.1, drift: 0.4 }); chip(A, H, f, 424, "5 DAYS");
    } else { // his hand creeps toward the knob (stops short: no contact)
      const reach = ss(ramp(f, 480, 520)), pose = (k) => ({ shLX: -1.26 * k, elL: -0.05 * k, neckX: 0.08 });
      const o = reachOff("5b", CH.hex, "L", () => hexAt(P(-5.0, 0, 3.6), -Math.PI / 2, pose(1), "horror", 3), knobW(B.door));
      hexAt(P(-5.0 + o[0], 0, 3.6 + o[1]), -Math.PI / 2, pose(reach), "horror", 3);
      H.move(476, 523, P(-4.0, 3.4, -1.4), P(-7.4, 3.3, 2.5), 44, { push: 0.1, drift: -0.2 });
    }
    H.mood("fear"); dark(0.7); return S;
  }
  // ---------------- 6-9: Hex's bedroom, Monday to Thursday (the 404 door stands in his left wall) ----------------
  if (f < 925) {
    ROOM(f < 597 ? 0.8 : 0.35, 1); doorAt(B.door, "bedroom", f >= 816 ? 0.45 : 1);
    if (f < 597) { // MONDAY: it followed me home
      hexAt(Q(-2.5, 0, 6.5), faceTo(-2.5, 6.5, 2.6, 13.0), { neckY: 0.4, shLZ: -0.45, shRZ: 0.45, elL: -0.7, elR: -0.7 }, "shock", 3, gyRoom(HB - 2.5, 6.5));
      H.move(524, 596, Q(2.6, 5.0, 13.0), Q(-8.4, 3.8, 1.0), 50, { push: 0.08, drift: 0.5 });
      dayTag(A, H, f, 529, "MONDAY"); H.mood("mystery"); dark(0.72); return S;
    }
    if (f < 694) { // TUESDAY: three knocks. Every hour. All night. (the clock chip takes the tag's place)
      const kn = knocks([597, 604, 611, 633, 640, 647, 655, 662, 669]); jolt(B.door, kn); B.door.userData.light.intensity += 10 * kn;
      if (f < 632) { H.move(597, 631, Q(-1.6, 4.0, -5.6), Q(-12.6, 3.2, -1.0), 50, { push: 0.1, drift: 0.3 }); dayTag(A, H, f, 597, "TUESDAY"); }
      else { placeChar(CH.hex, Q(6, 0.35, -9.6), 0, addPose(A.bedSit, { neckX: 0.05, neckY: 0.45 }), "horror", H.blink(4));
        H.move(632, 693, Q(8.2, 6.4, 0.6), Q(5.6, 4.4, -9.6), 46, { push: 0.08, drift: 0.5 }); faceKey(CH.hex, 4.5, 1);
        chip(A, H, f, 632, ["1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM"][Math.min(3, Math.floor((f - 632) / 15))]); }
      H.mood("night"); dark(0.68); return S;
    }
    if (f < 816) { // WEDNESDAY: a note slid out: DON'T OPEN IT. Almost my handwriting.
      if (f < 761) { const slide = ss(ramp(f, 700, 744)); H.actor(B.note); B.note.position.set(HB + lerp(-12.15, -10.6, slide), 0.012, -1.0); B.note.rotation.set(-Math.PI / 2, 0, 0.53 - 0.25 * (1 - slide));
        H.move(694, 760, Q(-9.6, 7.2, 1.8), Q(-11.4, 0.0, -1.0), 46, { push: 0.1, drift: 0.3 }); }
      else { const cam = Q(-2.2, 5.0, 7.2);
        hexAt(Q(-7.6, 0, 1.4), 0.5, { shRX: -1.1, elR: -0.3, neckX: 0.2, neckY: 0.45 }, "suspicious", 3);
        H.hold(B.noteH, CH.hex, "hex", "R"); B.noteH.rotation.y = faceTo(B.noteH.position.x, B.noteH.position.z, cam[0], cam[2]);
        H.move(761, 815, cam, Q(-6.2, 3.9, 2.2), 56, { push: 0.08, drift: 0.4 }); faceKey(CH.hex, 4.5, -0.7); }
      dayTag(A, H, f, 694, "WEDNESDAY"); H.mood("night"); dark(0.7); return S;
    }
    // THURSDAY: the knocking stopped. Someone was crying. (his ear toward the door)
    hexAt(Q(-10.5, 0, -0.6), faceTo(-10.5, -0.6, -8.6, 5.6), { neckY: -0.25, neckZ: 0.18, neckX: 0.05 }, f < 868 ? "worried" : "teary", 4);
    H.move(816, 924, Q(-8.6, 5.0, 5.6), Q(-11.0, 4.3, -0.6), 44, { push: 0.1, drift: 0.4 }); faceKey(CH.hex, 3.5, 1);
    dayTag(A, H, f, 816, "THURSDAY"); H.mood("night"); dark(0.66); return S;
  }
  // ---------------- 10: FRIDAY. My bedroom door said 404. My hand opened it. ----------------
  if (f < 1062) {
    ROOM(0.3, 1); doorAt(B.bdoor, "real", 1.3); const open = ss(ramp(f, 1004, 1036)); openTo(B.bdoor, 1.5 * open);
    if (open > 0.02) DARK(open);
    if (open > 0.75) BRO({}, "angry");
    if (f < 994) { hexAt(Q(10.4, 0, 4.4), Math.PI / 2, { neckX: 0.05 }, "worried", 3); H.move(925, 993, Q(1.8, 5.4, 11.6), Q(12.8, 4.2, 3.8), 46, { push: 0.1, drift: 0.5 }); dayTag(A, H, f, 926, "FRIDAY"); }
    else { // beside the doorway, his left hand comes in to the knob (camera on the doorway axis, low)
      const reach = ss(ramp(f, 994, 1004)), pose = (k) => ({ shRX: -1.26 * k, elR: -0.05 * k, neckX: 0.05 });
      const o = reachOff("10b", CH.hex, "R", () => hexAt(Q(11.4, 0, 6.9), Math.PI / 2, pose(1), "horror", 3), knobW(B.bdoor));
      hexAt(Q(11.4 + o[0], 0, 6.9 + o[1]), Math.PI / 2, pose(reach), "horror", 3);
      H.move(994, 1061, Q(4.8, 3.8, 4.2), Q(22.5, 4.0, 4.0), 46, { push: 0.12, drift: -0.3 });
    }
    H.mood("fear"); dark(0.7); return S;
  }
  // ---------------- 11-13: inside, a boy held back the dark with both arms. My hair. My hoodie. "Close it, little brother." ----------------
  if (f < 1246) {
    ROOM(0.25, 0.6); doorAt(B.bdoor, "real", 0); openTo(B.bdoor, 1.5); DARK(1);
    const talk = f >= 1196 && f < 1222;
    BRO({}, f < 1150 ? "angry" : "teary", talk ? mouthAt(f - 1196) : null);
    if (f < 1150) H.move(1062, 1149, Q(9.5, 4.6, 4.0), Q(22.5, 4.0, 4.0), 58, { push: 0.08, drift: 0.3 });
    else if (f < 1196) H.move(1150, 1195, Q(15.6, 5.0, 4.6), Q(22.5, 3.8, 4.0), 46, { push: 0.1, drift: 0.3 });
    else H.move(1196, 1245, Q(16.2, 5.2, 5.4), Q(22.5, 4.6, 4.0), 42, { push: 0.1, drift: -0.3 });
    H.mood("fear"); dark(0.7); S.grade.tint = [1.1, 0.92, 0.95]; return S;
  }
  // ---------------- 14: the knocks. The note. The crying. He was warning me. ----------------
  if (f < 1340) {
    const fb = () => { S.grade = { ...S.grade, sat: 0.65, tint: [1.08, 0.96, 0.92] }; };
    if (f < 1272) { ROOM(0.35, 1); doorAt(B.door, "bedroom", 1.4); jolt(B.door, knocks([1252, 1258, 1264])); H.move(1246, 1271, Q(-1.6, 4.0, -5.6), Q(-12.6, 3.2, -1.0), 50, { push: 0.14 }); H.mood("night"); dark(0.68); fb(); return S; }
    if (f < 1291) { ROOM(0.35, 1); doorAt(B.door, "bedroom", 1); H.actor(B.note); B.note.position.set(HB - 10.6, 0.012, -1.0); B.note.rotation.set(-Math.PI / 2, 0, 0.53);
      H.move(1272, 1290, Q(-9.0, 6.4, 1.6), Q(-10.6, 0.0, -1.0), 44, { push: 0.12 }); H.mood("night"); dark(0.7); fb(); return S; }
    ROOM(0.25, 0.6); doorAt(B.bdoor, "real", 0); openTo(B.bdoor, 1.5); DARK(1);
    BRO({ neckX: 0.12 }, f < 1310 ? "cry" : "teary");
    H.move(1291, 1339, Q(16.4, 5.4, 4.6), Q(22.5, 4.6, 4.0), 40, { push: 0.1, drift: 0.3 });
    H.mood("fear"); dark(0.7); return S;
  }
  // ---------------- 15: 6 years ago, it came for me. He opened it first. (memory, amber) ----------------
  if (f < 1436) {
    SCHOOL(0.9, 4); const amber = () => { H.mood("amber"); dark(0.8); S.grade = { ...S.grade, sat: 0.6, tint: [1.15, 1.0, 0.82] }; };
    if (f < 1396) { // the door's point of view: it knocks for little Hex; his big brother beside him
      const kn = knocks([1346, 1352, 1358, 1380, 1386, 1392]); doorAt(B.door, "locker", 1 + 0.6 * kn); jolt(B.door, kn);
      placeChar(CH.hex, P(-2.17, 0, 7.37), faceTo(-2.17, 7.37, -6.6, 3.0), addPose(POSES.idle(f), { shLZ: -0.4, shRZ: 0.4, elL: -0.6, elR: -0.6 }), "shock", H.blink(3)); CH.hex.root.scale.setScalar(0.72); H.feet(CH.hex, 0);
      const look = ss(ramp(f, 1374, 1384));
      placeChar(CH.bro, P(0.11, 0, 7.42), faceTo(0.11, 7.42, -6.6, 3.0), addPose(POSES.idle(f), { neckY: 0.5 * (1 - look) }), look < 0.5 ? "smile" : "angry", H.blink(5)); CH.bro.root.scale.setScalar(0.9); H.feet(CH.bro, 0);
      H.move(1340, 1395, P(-6.6, 3.4, 3.0), P(-1.2, 3.4, 7.4), 56, { push: 0.06, drift: 0.3 });
      amber(); return S;
    }
    // from inside the dark room (its -z side): he opens it first. Shown once the swinging door has passed him (never hidden behind it).
    doorAt(B.door, "locker", 0.6); const open = ss(ramp(f, 1400, 1412)); B.voidLight.intensity = 40 * (0.3 + 0.7 * open);
    const pose = { shLX: -1.46, elL: -0.05 }, broAt = (x, z) => { placeChar(CH.bro, P(x, 0, z), -Math.PI / 2, addPose(POSES.idle(1406), pose), "angry", H.blink(5)); CH.bro.root.scale.setScalar(0.9); H.feet(CH.bro, 0); };
    const o = reachOff("15b", CH.bro, "L", () => broAt(-5.3, 3.6), knobW(B.door)); openTo(B.door, 1.35 * open);
    if (open > 0.65) broAt(-5.3 + o[0], 3.6 + o[1]); else CH.bro.root.visible = false;
    H.move(1396, 1435, P(-14.0, 4.0, 0.8), P(-5.5, 3.6, 3.8), 50, { push: 0.1, drift: 0.2 });
    amber(); return S;
  }
  // ---------------- 16: Nobody remembered him. Not even me. Now I do. (from the dark, looking back at Hex in the doorway) ----------------
  if (f < 1531) {
    ROOM(0.25, 0.6); doorAt(B.bdoor, "real", 0); openTo(B.bdoor, 1.5); DARK(0.8);
    hexAt(Q(10.4, 0, 3.8), Math.PI / 2, { neckX: 0.06 }, f < 1471 ? "teary" : "cry", 2);
    H.move(1436, 1530, Q(17.2, 5.0, 4.4), Q(10.4, 4.3, 3.8), 40, { push: 0.12, drift: 0.4 });
    H.mood("fear"); dark(0.72); return S;
  }
  // ---------------- 17: I closed it. (the doorway axis again: the door swings shut over him, Hex's hand ends at the knob) ----------------
  if (f < 1584) {
    ROOM(0.3, 0.8); doorAt(B.bdoor, "real", 0); const shut = ss(ramp(f, 1538, 1560)); DARK(1 - 0.9 * shut);
    const pose = { shRX: -1.26, elR: -0.05 }, o = reachOff("17", CH.hex, "R", () => hexAt(Q(11.4, 0, 6.9), Math.PI / 2, pose, "cry", 2), knobW(B.bdoor));
    openTo(B.bdoor, 1.5 * (1 - shut));
    if (shut < 0.25) BRO({ neckX: 0.12 }, "teary");   // hidden behind the swinging door after that
    hexAt(Q(11.4 + o[0], 0, 6.9 + o[1]), Math.PI / 2, pose, "cry", 2);
    H.move(1531, 1583, Q(4.8, 3.8, 4.2), Q(22.5, 4.4, 4.0), 36, { push: 0.1, drift: 0.2 });
    H.mood("fear"); dark(0.7); return S;
  }
  // ---------------- 18: back at school: the door is gone, lockers where it stood. Last line = the first line. ----------------
  SCHOOL(0.85, 6); B.filler.visible = true;
  hexAt(P(-2.5, 0, 7.9), faceTo(-2.5, 7.9, 2.2, 15.5), { neckY: 0.3, neckX: 0.08 }, f < 1643 ? "teary" : "cry", 2);
  H.move(1584, END, P(2.2, 4.9, 15.5), P(-4.8, 3.6, 5.0), 50, { push: 0.1, drift: 0.2 }); focus(P(-2.5, 4.66, 7.9), 2.5);
  H.mood("fear"); dark(0.76); S.grade.tint = [1.0, 0.98, 1.06];
  return S;
}
