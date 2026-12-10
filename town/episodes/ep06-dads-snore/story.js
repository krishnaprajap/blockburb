// TOWN Ep06 "Dad's Snore" (script 10 Dec 2026, voice = the owner's ElevenLabs Adam via the Voice FX tab, fitted + hook gaps tightened = 56.99 s). END 1722 frames, hard cut (loops).
// Episode-only builds on empty land (nothing locked changes):
//   - HEX'S BEDROOM at x = HB (bed on the left, a low window on the right: the monster's hand + eyes outside, scratches + a crack on the glass)
//   - THE HALL at x = HL (front door + a window beside it on the right wall, Dad's armchair facing the door, the side table with 9 coffee cups,
//     a digital wall clock, the family photo, the stairs on the left wall)
//   - THE PARENTS' BEDROOM at x = PB (bed, window)
//   - the town exterior: a west-street house (lot z -136, its real chimney) with the SNORE SHIELD (a dome of glowing Zs) and the monster behind it
// 🔴 rules: hq/MISTAKES.md + the template's header (engine/template/story.js). Places/cameras: engine/STAGING.md.
import { begin, endEp, talk } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1722;   // voice 56.99 s (1710 frames); the last word ends at 1703; hard cut (loops)
const HEADF = "Anton, 'Inter', sans-serif";
const HB = -21000, HL = -23000, PB = -25000;   // Hex's room, the hall, the parents' room
let B = null;

const canvasTex = (THREE, w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, g }; return t; };
const faceTo = (x0, z0, x1, z1) => Math.atan2(x1 - x0, z1 - z0);

// TOWN-only cast (never EU's): Dad (new), Dad in pyjamas (new), Mom (ep05's look)
const OUT = {
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#5d6470", inner: "#c9552f" },
    pants: { base: "#3a3f4c" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
  dadpj: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "tee", base: "#8fa4d8", stripe: "#e8ecf2" },
    pants: { base: "#8fa4d8" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#d9893a", inner: "#f4efe4" },
    pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
};

function build(A) {
  const { THREE, scene, makeChar, CH, PR } = A;
  const X = A.SHOW.SX;
  const R = { lights: [] };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
  const box = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const cyl = (g, r0, r1, h, m, x, y, z, s = 20) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, s), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const sph = (g, r, m, x, y, z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const plane = (g, w, h, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
  const light = (col, I, dist, x, y, z) => { const l = new THREE.PointLight(col, 0, dist, 1.3); l.position.set(x, y, z); l.userData.on = I; scene.add(l); R.lights.push(l); return l; };
  const world = (g) => { g.traverse((o) => { if (o.isMesh && o.userData.nd === undefined) o.userData.nd = "world"; }); return g; };
  const skip = (o) => { o.userData.nd = "skip"; if (o.castShadow !== undefined) o.castShadow = false; o.traverse?.((c) => { c.userData.nd = "skip"; if (c.isMesh) c.castShadow = false; }); return o; };

  // ---------- cast ----------
  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }

  // ---------- Z letters (blocky, glowing) + the snore shield dome over the house on the west street (lot z -136, the house body at X-30, -133) ----------
  const mkZ = (col) => { const g = new THREE.Group(); const m = basic(col);
    const b = (w, h, x, y, r = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.4), m); o.position.set(x, y, 0); o.rotation.z = r; g.add(o); };
    b(2.1, 0.5, 0, 0.95); b(2.1, 0.5, 0, -0.95); b(2.75, 0.5, 0, 0, 0.72); g.visible = false; skip(g); scene.add(g); return g; };
  R.zs = []; for (let i = 0; i < 44; i++) R.zs.push(mkZ(i % 3 === 0 ? 0xbfe0ff : i % 3 === 1 ? 0x8fc4ff : 0xffe6a8));
  R.DC = [X - 30, 0, -133]; R.DR = 19;   // dome centre + radius
  R.domeZ = []; for (let i = 0; i < 30; i++) { const th = 0.28 + 1.1 * ((i * 0.618) % 1), a = i * 2.4; R.domeZ.push([R.DC[0] + R.DR * Math.sin(th) * Math.cos(a), R.DC[1] + R.DR * Math.cos(th), R.DC[2] + R.DR * Math.sin(th) * Math.sin(a), a]); }
  R.dome = new THREE.Mesh(new THREE.SphereGeometry(R.DR, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x6fa8ff, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  R.dome.position.set(...R.DC); skip(R.dome); R.dome.visible = false; scene.add(R.dome);

  // ---------- the monster outside the town house: a huge dark head + body behind the house, two glowing eyes (ep06 only; never named "monster": that name is the hand in Hex's window) ----------
  R.mface = new THREE.Group(); { const dk = std("#1a1230", { roughness: 0.95, emissive: "#2a1d55", emissiveIntensity: 0.9 });
    box(R.mface, 15, 14, 10, dk, 0, 30, 0); box(R.mface, 30, 26, 16, dk, 0, 13, -1); box(R.mface, 4, 7, 4, dk, -6, 39, 0).rotation.z = 0.3; box(R.mface, 4, 7, 4, dk, 6, 39, 0).rotation.z = -0.3;
    box(R.mface, 12, 3.6, 1, std("#050308"), 0, 26.4, 5.2);
    for (let i = 0; i < 7; i++) box(R.mface, 1.1, 1.8, 0.6, basic(0xeee8d8), -4.8 + i * 1.6, 27.2 + (i % 2) * -0.5, 5.6);
    R.eyes = [sph(R.mface, 1.5, basic(0xffcf3a), -3.4, 32, 5.2), sph(R.mface, 1.5, basic(0xffcf3a), 3.4, 32, 5.2)]; }
  skip(R.mface); R.mface.visible = false; scene.add(R.mface);

  // ---------- small props ----------
  const mug = (grip) => { const g = new THREE.Group(); const wm = std("#f4f1ea", { roughness: 0.35 });
    if (grip) { const gr = box(g, 0.34, 1.0, 0.34, wm, 0, 0.5, 0); gr.userData.grip = true; gr.castShadow = false; }
    cyl(g, 0.55, 0.5, 1.2, wm, 0, 0.6, 0, 18); cyl(g, 0.46, 0.46, 0.06, basic(0x3b2314), 0, 1.17, 0, 18); box(g, 0.14, 0.7, 0.4, wm, 0.62, 0.62, 0); return g; };
  R.mugH = mug(true); R.mugH.userData.name = "mug"; R.mugH.visible = false; scene.add(R.mugH);

  // ---------- THE HALL (HL): floor x -22..22, z -20..18, ceiling 16 ----------
  const H0 = new THREE.Group();
  const wood = canvasTex(THREE, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ["#8a6244", "#7f5a3e", "#946a4a", "#835e3f"][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, i * 64, 512, 3); g.fillRect((i * 173) % 512, i * 64, 3, 64); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(7, 6);
  box(H0, 44.6, 0.5, 38.6, std("#ffffff", { map: wood, roughness: 0.5 }), 0, -0.25, -1).userData.ground = true;
  const wallM = std("#d8c4a0", { roughness: 0.9 }), trimM = std("#f4efe4", { roughness: 0.6 }), dark = std("#2a2a30");
  box(H0, 44.6, 16, 0.6, wallM, 0, 8, -20.3); box(H0, 0.6, 16, 38.6, wallM, -22.3, 8, -1); box(H0, 44.6, 16, 0.6, wallM, 0, 8, 18.3); box(H0, 44.6, 0.5, 38.6, std("#f1eadb"), 0, 16.25, -1);
  // right wall (x 22.3) with a window opening z 6..14, y 3.5..10.5
  box(H0, 0.6, 16, 26.6, wallM, 22.3, 8, -7.0); box(H0, 0.6, 16, 4.6, wallM, 22.3, 8, 16.0); box(H0, 0.6, 3.5, 8, wallM, 22.3, 1.75, 10); box(H0, 0.6, 5.5, 8, wallM, 22.3, 13.25, 10);
  for (const [w, h, d, y, z] of [[0.4, 0.35, 8.8, 3.6, 10], [0.4, 0.35, 8.8, 10.4, 10], [0.4, 7.2, 0.35, 7, 6], [0.4, 7.2, 0.35, 7, 14], [0.4, 7.2, 0.25, 7, 10]]) box(H0, w, h, d, trimM, 22.0, y, z);
  R.hwGlass = plane(H0, 8, 7, new THREE.MeshBasicMaterial({ color: 0x9ab8ff, transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }), 22.1, 7, 10, -Math.PI / 2); skip(R.hwGlass);
  // the front door (right wall, z -1) + frame + knob + mat + a coat hook
  box(H0, 0.4, 7.4, 6.2, trimM, 21.75, 3.7, -1); box(H0, 0.35, 7.0, 5.4, std("#3f6fb5", { roughness: 0.5 }), 21.5, 3.5, -1); box(H0, 0.12, 5.6, 0.2, std("#2f5890"), 21.3, 3.6, -1);
  sph(H0, 0.28, std("#d9b25a", { metalness: 0.6, roughness: 0.3 }), 21.25, 3.4, 1.5); box(H0, 3.6, 0.1, 4.8, std("#5a3a2a"), 19.2, 0.05, -1);
  // armchair (faces +x, toward the door): seat top y 2.6; Dad sits at (13.5, -1)
  const clothM = std("#8a3a2c", { roughness: 0.9 }), clothD = std("#6e2c20", { roughness: 0.9 });
  { const g = new THREE.Group(); box(g, 5.6, 1.7, 5.6, clothD, 0, 0.85, 0); box(g, 4.6, 0.7, 4.6, clothM, 0.2, 2.25, 0); box(g, 1.1, 5.6, 5.6, clothM, -2.3, 3.1, 0); box(g, 4.6, 1.4, 0.9, clothD, 0.2, 2.7, -2.4); box(g, 4.6, 1.4, 0.9, clothD, 0.2, 2.7, 2.4);
    box(g, 0.5, 0.5, 0.5, std("#3a2a1c"), 2.3, 0.25, 2.4); box(g, 0.5, 0.5, 0.5, std("#3a2a1c"), 2.3, 0.25, -2.4);
    g.position.set(HL + 13.5, 0, -1); g.userData.kind = "chair"; world(g); scene.add(g); R.furn = [g]; }
  // side table with the 9 coffee cups (3 x 3), top y 3.4
  { const t = new THREE.Group(); box(t, 4.4, 0.3, 4.4, std("#6b4a2e"), 0, 3.25, 0); for (const [x, z] of [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]]) box(t, 0.35, 3.1, 0.35, std("#4f3722"), x, 1.55, z);
    t.position.set(14.0, 0, -7.6); H0.add(t); }
  R.cups = []; for (let i = 0; i < 9; i++) { const c = mug(false); c.position.set(14.0 + ((i % 3) - 1) * 1.2, 3.4, -7.6 + (Math.floor(i / 3) - 1) * 1.2); c.rotation.y = i * 0.9; c.userData.nd = "world"; c.traverse((o) => { if (o.isMesh) { o.userData.nd = "world"; o.receiveShadow = false; o.castShadow = false; } }); H0.add(c); R.cups.push(c); }
  // the family photo (Dad, Mom, Hex) above the table, on the right wall (faces -x)
  const photoT = canvasTex(THREE, 320, 240, (g, w, h) => { g.fillStyle = "#f2dfa8"; g.fillRect(0, 0, w, h); g.fillStyle = "#9fd0ff"; g.fillRect(0, 0, w, h * 0.62);
    g.fillStyle = "#5fae5a"; g.fillRect(0, h * 0.62, w, h);
    const fig = (x, hh, shirt, hair) => { g.fillStyle = "#e9c19c"; g.fillRect(x - 22, 70 - hh * 0.4, 44, 44); g.fillStyle = hair; g.fillRect(x - 24, 64 - hh * 0.4, 48, 18); g.fillStyle = "#111"; g.fillRect(x - 12, 88 - hh * 0.4, 6, 8); g.fillRect(x + 8, 88 - hh * 0.4, 6, 8); g.fillStyle = shirt; g.fillRect(x - 28, 116 - hh * 0.4, 56, 84 + hh * 0.2); };
    fig(95, 30, "#5d6470", "#2a2420"); fig(225, 20, "#d9893a", "#5a3420"); fig(160, -20, "#1c1c22", "#161420"); g.fillStyle = "#6b4a2e"; g.lineWidth = 0; });
  { const g = new THREE.Group(); box(g, 0.25, 3.4, 4.2, std("#4f3722"), 0, 0, 0); plane(g, 3.5, 2.7, new THREE.MeshBasicMaterial({ map: photoT, toneMapped: false }), -0.14, 0, 0, -Math.PI / 2).userData.nd = "skip"; g.position.set(21.7, 8.6, -7.6); H0.add(g); R.photo = g; }
  // the digital wall clock on the back wall: repainted per frame (R.clock)
  R.clockT = canvasTex(THREE, 512, 200, () => {}); R.clockKey = "";
  { const g = new THREE.Group(); box(g, 6.6, 2.7, 0.4, std("#1a1a20"), 0, 0, 0); plane(g, 6.0, 2.2, new THREE.MeshBasicMaterial({ map: R.clockT, toneMapped: false }), 0, 0, 0.22).userData.nd = "skip"; g.position.set(4, 11.2, -19.7); H0.add(g); R.clock = g; }
  // stairs on the left wall (x -22..-16, bottom at z 12, 12 steps up toward -z; rise 1.25, run 2) + rail + newel + frames
  const stairM = std("#8a5a3a", { roughness: 0.6 }), treadM = std("#a8784e", { roughness: 0.5 });
  for (let i = 0; i < 12; i++) { const z0 = 12 - 2 * i, h = 1.25 * (i + 1); box(H0, 6, h, 2, stairM, -19, h / 2, z0 - 1); box(H0, 6.1, 0.12, 2.1, treadM, -19, h + 0.06, z0 - 1); }
  for (let i = 0; i < 12; i += 2) { const z0 = 12 - 2 * i - 1; box(H0, 0.25, 4.0, 0.25, trimM, -15.9, 1.25 * (i + 1) + 2.0, z0); }
  const rail = box(H0, 0.3, 0.3, 26, std("#6b4a2e"), -15.9, 0, 0); rail.position.set(-15.9, 4.6 + 7.5, -1.0); rail.rotation.x = Math.atan2(15, 24);
  box(H0, 0.3, 4.6, 0.3, std("#6b4a2e"), -15.9, 2.3, 12.0);
  for (const [z, y, c] of [[6, 8.5, "#d83a2e"], [1, 11, "#3fbf9f"], [-4, 13, "#ffd84a"]]) { const fr = PR.frame(c, 2.2, 2.8); fr.position.set(-21.9, y, z); fr.rotation.y = Math.PI / 2; H0.add(fr); }
  // a floor lamp by the armchair (the warm key) + a shelf + a rug
  { const l = new THREE.Group(); cyl(l, 0.9, 1.0, 0.25, dark, 0, 0.12, 0, 16); cyl(l, 0.1, 0.1, 6.4, dark, 0, 3.4, 0, 8); cyl(l, 0.9, 1.5, 1.8, std("#ffe2b0", { emissive: "#ffcf80", emissiveIntensity: 0.6, roughness: 0.6 }), 0, 6.9, 0, 18).castShadow = false;
    l.position.set(20.0, 0, -17.5); H0.add(l); }
  { const rg = PR.rug ? PR.rug("#7a3a3a") : null; if (rg) { rg.position.set(12.0, 0.02, -1); H0.add(rg); } }
  H0.position.set(HL, 0, 0); world(H0); scene.add(H0); R.hall = H0;
  R.hallLights = [light(0xffd9a0, 30, 34, HL + 14, 8.5, -5), light(0xfff0d8, 16, 44, HL - 6, 11, -2), light(0xffd2a0, 12, 34, HL + 8, 10, 10)];
  // outside the hall's window: weather layers (transparent planes just outside the glass) + dark ground so the camera outside sees no void
  { const gr = box(scene, 60, 0.5, 60, std("#101a18"), HL + 52, -0.25, 0); gr.userData.ground = true; gr.userData.nd = "skip"; gr.castShadow = false; R.hallGround = gr; }
  { const skyG = canvasTex(THREE, 256, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1230"); gr.addColorStop(1, "#243a66"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect((i * 83) % w, (i * 41) % (h * 0.7), 1, 1); } });
    const p = plane(scene, 120, 60, new THREE.MeshBasicMaterial({ map: skyG, toneMapped: false }), HL + 70, 20, 0, -Math.PI / 2); skip(p); R.hallSky = p; }
  const wxLayer = (kind) => { const t = canvasTex(THREE, 512, 512, (g, w, h) => { g.clearRect(0, 0, w, h);
    for (let i = 0; i < (kind === "snow" ? 90 : kind === "rain" ? 110 : 26); i++) { const x = (i * 197) % w, y = (i * 311) % h;
      if (kind === "rain") { g.strokeStyle = "rgba(190,210,255,0.55)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 10, y + 44); g.stroke(); }
      else if (kind === "snow") { g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(x, y, 3 + (i % 3) * 1.5, 0, 7); g.fill(); }
      else { g.fillStyle = "rgba(255,240,140,0.95)"; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = "rgba(255,240,140,0.25)"; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); } } });
    const p = plane(scene, 12, 12, new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }), HL + 23.2, 7, 10, -Math.PI / 2); skip(p); p.visible = false; return p; };
  R.wx = { summer: wxLayer("summer"), rain: wxLayer("rain"), snow: wxLayer("snow") };

  // ---------- HEX'S BEDROOM (HB): floor x -13..13, z -14..14; the window on the right of the back wall (x 3..12, y 3.5..12) ----------
  const room = new THREE.Group();
  const wood2 = canvasTex(THREE, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ["#7a5234", "#6f4a2e", "#84593a", "#73502f"][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, i * 64, 512, 3); g.fillRect((i * 173) % 512, i * 64, 3, 64); } });
  wood2.wrapS = wood2.wrapT = THREE.RepeatWrapping; wood2.repeat.set(26 / 6, 28 / 6);
  box(room, 26.6, 0.5, 28.6, std("#ffffff", { map: wood2 }), 0, -0.25, 0).userData.ground = true;
  const rwall = std("#3a4766", { roughness: 0.9 });
  box(room, 0.6, 16, 28.6, rwall, -13.3, 8, 0); box(room, 0.6, 16, 28.6, rwall, 13.3, 8, 0); box(room, 26.6, 16, 0.6, rwall, 0, 8, 14.3); box(room, 26.6, 0.5, 28.6, std("#2c3550"), 0, 16.25, 0);
  box(room, 19.1, 16, 0.6, rwall, -3.75, 8, -14.3); box(room, 2.7, 16, 0.6, rwall, 11.95, 8, -14.3); box(room, 4.8, 2.0, 0.6, rwall, 8.2, 1.0, -14.3); box(room, 4.8, 6.4, 0.6, rwall, 8.2, 12.8, -14.3);
  for (const [w, h, d, x, y] of [[5.4, 0.35, 0.4, 8.2, 9.7], [5.4, 0.35, 0.4, 8.2, 1.95], [0.35, 7.8, 0.4, 5.75, 5.8], [0.35, 7.8, 0.4, 10.65, 5.8], [0.25, 7.4, 0.3, 8.2, 5.8]]) box(room, w, h, d, std("#e8e2d6"), x, y, -13.9);
  R.gpaint = canvasTex(THREE, 512, 480, () => {}); R.gkey = "";
  R.gscr = plane(room, 4.8, 7.6, new THREE.MeshBasicMaterial({ map: R.gpaint, transparent: true, depthWrite: false, toneMapped: false }), 8.2, 5.8, -14.05); skip(R.gscr);
  R.gglass = plane(room, 4.8, 7.6, new THREE.MeshBasicMaterial({ color: 0x9ab8ff, transparent: true, opacity: 0.06, depthWrite: false, toneMapped: false }), 8.2, 5.8, -14.1); skip(R.gglass);
  const skyT = canvasTex(THREE, 1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.55, "#3a5590"); gr.addColorStop(1, "#6a86b8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + (i % 5) * 0.12})`; g.fillRect((i * 193) % w, (i * 71) % (h * 0.5), 2, 2); }
    const rg = g.createRadialGradient(w * 0.5, h * 0.66, 10, w * 0.5, h * 0.66, 260); rg.addColorStop(0, "rgba(244,240,216,0.9)"); rg.addColorStop(1, "rgba(244,240,216,0)"); g.fillStyle = rg; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f6f2dc"; g.beginPath(); g.arc(w * 0.5, h * 0.66, 92, 0, 7); g.fill(); });
  { const wb = canvasTex(THREE, 256, 340, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#3f5a96"); gr.addColorStop(1, "#7f98c8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w / 2, h * 0.5, 20, w / 2, h * 0.5, 170); rg.addColorStop(0, "rgba(250,246,222,0.85)"); rg.addColorStop(0.5, "rgba(250,246,222,0.5)"); rg.addColorStop(1, "rgba(250,246,222,0)"); g.fillStyle = rg; g.fillRect(0, 0, w, h); });
    R.winBack = plane(room, 5.6, 8.0, new THREE.MeshBasicMaterial({ map: wb, toneMapped: false }), 8.2, 5.8, -19.0); skip(R.winBack); }
  R.sky = plane(room, 220, 110, new THREE.MeshBasicMaterial({ map: skyT, toneMapped: false }), 8.2, 26, -52); skip(R.sky);
  const put = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; room.add(g); return g; };
  R.hbed = put(PR.bedS("#2a5a8a"), 4.2, 0, -6.2); put(PR.nightstandS(), -0.6, 0, -11.6); put(PR.tableLamp(), -0.6, 2.6, -11.6); put(PR.wardrobe(), -11.4, 0, 3.5, Math.PI / 2); R.rug = put(PR.rug("#7a3a3a"), 3.4, 0, 3);
  put(PR.frame("#ffd84a", 2.6, 3.4), -7.5, 10, -13.9); put(PR.frame("#d83a2e", 2.2, 2.8), 2.2, 10.6, -13.9);
  room.position.set(HB, 0, 0); world(room); scene.add(room); R.room = room; room.updateMatrixWorld(true); scene.attach(R.hbed); R.hbed.userData.kind = "bed";
  R.roomLights = [light(0x7f9cff, 36, 44, HB + 3, 11, -9), light(0xffb86a, 5, 20, HB - 10, 5.2, -11), light(0x8fa8ff, 18, 50, HB - 4, 9, 6)];
  R.faceKey = light(0xdfe8ff, 5, 9, 0, 0, 0);
  // the monster's hand + eyes (group "monster"): outside the glass, claws touching it. Origin = (window centre x, 0, glass z - 1.4)
  R.monster = new THREE.Group(); { const dk = std("#120a1c", { roughness: 0.8, emissive: "#24143a", emissiveIntensity: 0.7 }), bone = std("#fff6dc", { roughness: 0.3, emissive: "#d8cfa8", emissiveIntensity: 0.8 });
    box(R.monster, 3.4, 1.8, 1.4, dk, 0, 5.4, -0.3);   // the palm, flat on the glass
    for (let i = 0; i < 4; i++) { const fg = new THREE.Group(), a = (i - 1.5) * 0.3; fg.position.set((i - 1.5) * 0.95, 4.6, 0.0); fg.rotation.z = a; fg.rotation.x = -0.2; box(fg, 0.7, 1.5, 0.8, dk, 0, -0.75, 0);
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.36, 2.2, 8), bone); c.position.set(0, -2.45, 0.05); c.rotation.x = Math.PI; fg.add(c); R.monster.add(fg); }
    R.mclaws = R.monster.children.filter((o) => o.isGroup);
    R.meyes = [sph(R.monster, 0.6, basic(0xff2a10), -1.15, 8.7, -1.6), sph(R.monster, 0.6, basic(0xff2a10), 1.15, 8.7, -1.6)];
    for (const e of R.meyes) { const gl = sph(R.monster, 1.15, new THREE.MeshBasicMaterial({ color: 0xff3a1a, transparent: true, opacity: 0.28, depthWrite: false }), e.position.x, 8.7, -1.7); gl.userData.nd = "skip"; const pu = box(R.monster, 0.22, 0.9, 0.2, basic(0x120508), e.position.x, 8.7, -2.2); } }
  { const dk = std("#120a1c", { roughness: 0.9, emissive: "#24143a", emissiveIntensity: 0.7 }), bone = std("#fff6dc", { roughness: 0.3, emissive: "#d8cfa8", emissiveIntensity: 0.8 }); R.mbody = new THREE.Group(); box(R.mbody, 4.4, 3.4, 1.2, dk, 0, 8.3, -2.4);
    for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.75, 6), bone); t.position.set(-1.6 + i * 0.8, 6.4, -1.7); t.rotation.x = Math.PI; R.mbody.add(t); }
    box(R.mbody, 2.6, 9.5, 3.0, dk, 0, 16.5, -3.2); skip(R.mbody); R.mbody.position.set(HB + 8.2, 0, -15.5); scene.add(R.mbody); }
  R.monster.userData.name = "monster"; skip(R.monster); R.monster.visible = false; R.monster.position.set(HB + 8.2, 0, -15.5); scene.add(R.monster);

  // ---------- THE PARENTS' BEDROOM (PB): floor x -13..13, z -14..14 ----------
  const pr = new THREE.Group();
  box(pr, 26.6, 0.5, 28.6, std("#ffffff", { map: wood }), 0, -0.25, 0).userData.ground = true;
  const pw = std("#b9a7c4", { roughness: 0.9 });
  box(pr, 26.6, 16, 0.6, pw, 0, 8, -14.3); box(pr, 0.6, 16, 28.6, pw, -13.3, 8, 0); box(pr, 0.6, 16, 28.6, pw, 13.3, 8, 0); box(pr, 26.6, 16, 0.6, pw, 0, 8, 14.3); box(pr, 26.6, 0.5, 28.6, std("#8f7fa0"), 0, 16.25, 0);
  const night = canvasTex(THREE, 256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1b2d5a"); gr.addColorStop(1, "#3a4a7a"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f4f0d8"; g.beginPath(); g.arc(w * 0.7, h * 0.3, 14, 0, 7); g.fill(); for (let i = 0; i < 18; i++) g.fillRect((i * 97) % w, (i * 53) % (h * 0.6), 2, 2); });
  plane(pr, 7.2, 5.6, new THREE.MeshBasicMaterial({ map: night, toneMapped: false }), -5, 9.5, -13.96).userData.nd = "skip";
  for (const [w, h, x, y] of [[7.8, 0.35, -5, 12.4], [7.8, 0.35, -5, 6.6], [0.35, 6, -8.9, 9.5], [0.35, 6, -1.1, 9.5], [0.25, 5.6, -5, 9.5]]) box(pr, w, h, 0.4, std("#e8e2d6"), x, y, -13.85);
  const put2 = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; pr.add(g); return g; };
  R.pbed = put2(PR.bedS("#c86a8a"), 6, 0, -6.2); put2(PR.nightstandS(), 0.8, 0, -11.6); put2(PR.wardrobe(), -9.4, 0, -10.6);
  put2(PR.frame("#ffd84a", 2.6, 3.4), 3.5, 10, -13.9); put2(PR.frame("#3f6fa8", 2.2, 2.8), 9.5, 9.5, -13.9); put2(PR.curtains("#6a4a7a", 8.6, 7.6), -5, 6.6, -13.3); put2(PR.tableLamp(), 0.8, 2.6, -11.6);
  pr.position.set(PB, 0, 0); world(pr); scene.add(pr); R.proom = pr; pr.updateMatrixWorld(true); scene.attach(R.pbed); R.pbed.userData.kind = "bed";
  R.pLights = [light(0xffb86a, 22, 26, PB + 0.8, 5.2, -11), light(0x8f9cff, 18, 40, PB - 5, 9, -10), light(0xffe2c0, 8, 30, PB + 2, 12, 6)];

  // ---------- UI panels ----------
  R.day = uiPanel(1, 0.26, 1024, 266); A.W.ov.ep6day = R.day; R.day.visible = false;
  return R;
}

// ---------------- overlay painters + canvases ----------------
function paintDay(m, text, col = "#ffd84a") {
  const key = text + col; if (m.userData.key === key) return; m.userData.key = key; const P = m.userData.P, g = P.g; g.clearRect(0, 0, 1024, 266);
  g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.font = `190px ${HEADF}`; g.lineWidth = 32; g.strokeStyle = "#0d0a14"; g.strokeText(text, 512, 133, 970); g.fillStyle = col; g.fillText(text, 512, 133, 970); P.tex.needsUpdate = true;
}
function paintClock(R, text) {
  if (R.clockKey === text) return; R.clockKey = text; const g = R.clockT.userData.g, w = 512, h = 200; g.fillStyle = "#16060a"; g.fillRect(0, 0, w, h);
  g.font = `170px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff3b30"; g.shadowBlur = 24; g.fillStyle = "#ff4a3d"; g.fillText(text, w / 2, h / 2 + 8); g.shadowBlur = 0; R.clockT.needsUpdate = true;
}
function paintGlass(R, scratches, crack) {
  const key = scratches + "|" + crack; if (R.gkey === key) return; R.gkey = key; const g = R.gpaint.userData.g, w = 512, h = 480; g.clearRect(0, 0, w, h);
  g.lineCap = "round"; g.strokeStyle = "rgba(235,242,255,0.8)"; g.lineWidth = 3;
  for (let s = 0; s < Math.min(scratches, 6); s++) for (let k = 0; k < 4; k++) { const x = 70 + ((s * 83) % 240) + k * 26, y0 = 60 + ((s * 37) % 120); g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 8 + ((s * 13) % 17), y0 + 190 + ((s * 41) % 90)); g.stroke(); }
  if (crack) { g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 5; const pts = [[300, 40, 262, 140, 300, 220], [262, 140, 200, 175], [300, 220, 350, 290, 330, 400], [350, 290, 440, 320], [262, 140, 250, 60]];
    for (const p of pts) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); } g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,0.7)";
    for (const p of [[200, 175, 150, 150], [330, 400, 300, 470], [440, 320, 480, 300], [250, 60, 220, 20]]) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.stroke(); } }
  R.gpaint.needsUpdate = true;
}

// ------------------------------------------------------------------ the shots
// Voice frames (work/words.json): 0 rule | 76 Dad's never stopped | 102 until 2:14 (112) | 144 but why | 175 something scratched my window | 247 I ran to Dad's chair
// | 301 he snores there | 343 for all 3 of us | 370 eyes shut | 397 9 empty coffee cups | ~437 Silent | 459 normally one creak | 546 "Go to bed, bud" | 574 this time nothing
// | 612 2:31 | 644 Mom snores like a kitten | 682 the monster laughed | 725 3:02 | 747 I snored like a goose | 786 the glass cracked | 825 3:15 | 852 Dad's breathing
// | 866 not one snore | 915 Dad doesn't snore | 948 he never did | 975 he sat by that door | 1042 snoring on purpose | 1080 9 coffees a day | 1120 13 years | 1151 so we could sleep
// | 1187 at 2:14 he wasn't dying | 1249 finally sleeping | 1294 4,748 nights | 1396 I know it by heart | 1427 I snored it till sunrise | 1472 the monster left | 1507 tonight Dad's in bed
// | 1545 I'm in the chair | 1572 at 2:14 one creak | 1647 my snore stopped | 1681 "Go to bed, bud." (ends ~1703) | END 1722
export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { CH, POSES, addPose, placeChar, ss, ramp, lerp, THREE, overlay, camera } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, X = H.X;
  for (const l of B.lights) l.intensity = 0;
  for (const o of [...B.furn, B.hall, B.room, B.proom, B.hbed, B.pbed, B.monster, B.mface, B.mbody, B.dome, B.mugH, B.hallGround, B.hallSky, ...B.zs, ...Object.values(B.wx)]) o.visible = false;
  CH.hex.root.scale.setScalar(1);
  const hl = (x, y, z) => [HL + x, y, z], hb = (x, y, z) => [HB + x, y, z], pb = (x, y, z) => [PB + x, y, z];
  const grade = (o) => { S.grade = { ...S.grade, ...o }; };
  const flashback = () => grade({ sat: 0.55, tint: [1.12, 1.0, 0.84], vig: 0.5 });
  const dayTag = (text, f0, col) => S.ov.push(() => { paintDay(B.day, text, col); const k = ss(ramp(f, f0, f0 + 6)); overlay(B.day, 0, 0.66, 0.11 * (0.85 + 0.15 * k)); });
  const faceKey = (c, I = 5, side = 1) => { c.root.updateMatrixWorld(true); const h = c.headG.getWorldPosition(new THREE.Vector3()), cp = S.cam.pos;
    let dx = cp[0] - h.x, dz = cp[2] - h.z; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
    B.faceKey.position.set(h.x + dx * 2.4 + dz * side * 1.4, h.y + 1.2, h.z + dz * 2.4 - dx * side * 1.4); B.faceKey.intensity = I; };

  // ---- places ----
  const HALL = (k = 1, o = {}) => { B.hall.visible = true; for (const o2 of B.furn) o2.visible = true; B.hallGround.visible = true; B.hallSky.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [HL + 6, 0, -2]; S.shadowR = 24; H.frozen();
    B.hallLights.forEach((l, i) => { l.intensity = l.userData.on * k * (i === 0 ? (o.lamp ?? 1) : 1); });
    const n = o.cups ?? 9; B.cups.forEach((c, i) => { c.visible = i < n; }); paintClock(B, o.clock || "2:14"); B.clock.visible = !o.noclock; };
  const ROOM = (k = 1) => { B.room.visible = true; B.hbed.visible = true; B.monster.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [HB + 2, 0, -6]; S.shadowR = 22; H.frozen();
    B.roomLights[0].intensity = 36 * k; B.roomLights[1].intensity = 5; B.roomLights[2].intensity = 18 * k; };
  const PROOM = (k = 1, lamp = 1) => { B.proom.visible = true; B.pbed.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [PB + 3, 0, -4]; S.shadowR = 22; H.frozen();
    B.pLights[0].intensity = 22 * lamp; B.pLights[1].intensity = 18 * k; B.pLights[2].intensity = 8 * k; };
  // monster hand: claws drag down the glass (cycle 26 frames); scratches grow with time
  const monster = (f0, o = {}) => { const t = Math.max(0, f - f0), drag = (t % 26) / 26; B.monster.visible = true;
    B.mclaws.forEach((fg, i) => { fg.position.y = 4.6 - 0.7 * Math.sin(drag * Math.PI) - 0.1 * i * Math.sin(t * 0.3); });
    B.monster.position.y = o.dy ?? 0; B.mbody.position.y = o.dy ?? 0; B.monster.position.x = HB + 8.2 + 0.1 * Math.sin(t * 0.9);
    B.meyes.forEach((e) => { e.scale.set(1, 0.65 + 0.35 * Math.abs(Math.sin(t * 0.07)), 1); }); B.mbody.visible = true;
    paintGlass(B, Math.min(6, Math.floor(t / 10) + (o.base ?? 0)), !!o.crack); };
  const noMonster = () => { paintGlass(B, 0, false); };
  // ---- people ----
  const CHAIR = hl(13.5, 0.6, -1);
  const dadSit = (face, extra = {}, mouth = null, who = "dad") => placeChar(CH[who], CHAIR, Math.PI / 2, addPose(POSES.sit(), extra), face, face === "sleep" ? 0 : H.blink(4), mouth);
  const hexSitChair = (face, extra = {}) => placeChar(CH.hex, hl(13.5, 0.6, -1), Math.PI / 2, addPose(POSES.sit(), extra), face, face === "sleep" ? 0 : H.blink(2));
  const hexStand = (pos, ry, face, extra = {}, gy = 0, pose = null) => { placeChar(CH.hex, pos, ry, addPose(pose || POSES.idle(f), extra), face, H.blink(2)); H.feet(CH.hex, gy); };
  const hexBed = (face, extra = {}) => placeChar(CH.hex, hb(4.2, 0.35, -9.6), 0, addPose(A.bedSit, extra), face, H.blink(3));
  const momBed = (face) => { placeChar(CH.mom, pb(6, 2.75, -5.9), 0, addPose(POSES.idle(0), { neckZ: 0.05 }), face, 0); CH.mom.root.rotation.x = -Math.PI / 2; H.duvet(pb(6, 3.25, -4.45)); };
  const dadBed = (face) => { placeChar(CH.dadpj, pb(6, 2.75, -5.9), 0, addPose(POSES.idle(0), { neckZ: 0.05 }), face, 0); CH.dadpj.root.rotation.x = -Math.PI / 2; H.duvet(pb(6, 3.25, -4.45)); };
  const snoreZs = (src, f0, cam, n = 7, spd = 0.036) => { for (let k = 0; k < n; k++) { const t = (((f - f0) * spd + k / n) % 1 + 1) % 1, z = B.zs[k], p = [src[0] + 0.9 * Math.sin(t * 7 + k * 2), src[1] + t * 8.5, src[2] + 2.8 + t * 7.0 - 0.6 * Math.sin(k)];
      z.position.set(...p); z.rotation.y = Math.atan2(cam[0] - p[0], cam[2] - p[2]); z.scale.setScalar(0.3 + 0.5 * t); z.visible = f >= f0 && t < 0.97; } };
  const dome = (pop = null) => { B.dome.visible = true; B.domeZ.forEach((d, i) => { const z = B.zs[i], vis = pop === null || f < pop + i * 2.2; z.visible = vis; if (!vis) return; z.position.set(d[0], d[1], d[2]); z.rotation.y = Math.atan2(d[0] - B.DC[0], d[2] - B.DC[2]); z.scale.setScalar(1.3 + 0.15 * Math.sin(f * 0.2 + i)); }); };
  const OUTSIDE = (night = true) => { if (night) { H.night([X - 13.5, 0, -128]); H.windows((w) => (H.houseIs(w, X - 30, -133) ? 4 : 0)); } S.center = [X - 22, 0, -130]; S.shadowR = 40; };

  // ---------------- 1: FRAME 0, 2:14 AM. Hex bolt upright, the monster's claws on the window, the glass scratching. ----------------
  if (f < 76) {
    ROOM(1); hexBed("horror", { neckY: -0.35, neckX: 0.02, shLX: -0.9, shRX: -0.9, elL: -1.2, elR: -1.2, shLZ: 0.12, shRZ: -0.12 });
    monster(-14); H.move(0, 75, hb(5.6, 8.0, 4.4), hb(6.0, 5.6, -9.6), 50, { push: 0.06, drift: 0.5, blur: 1.2 }); faceKey(CH.hex, 5, 1);
    if (f < 60) H.hook([["DAD STOPPED", "#ffffff"], ["SNORING", "#ff3b30"]]);
    H.mood("fear"); return S;
  }
  // ---------------- 2: Dad's never stopped. (the hall, Dad asleep in his armchair, Zs rising) ----------------
  if (f < 102) {
    HALL(1); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const cam = hl(21.0, 5.6, 12.0); H.move(76, 101, cam, hl(13.5, 5.2, -1), 42, { push: 0.1, drift: 0.4 }); snoreZs(hl(13.1, 6.8, -0.8), 76, cam);
    H.mood("amber"); faceKey(CH.dad, 4, 1); return S;
  }
  // ---------------- 3: Until 2:14. (the clock flips) ----------------
  if (f < 124) {
    HALL(0.8, { clock: f < 112 ? "2:13" : "2:14" }); H.move(102, 123, hl(7.0, 8.8, -9.0), hl(4.0, 11.0, -19.7), 48, { push: 0.14, drift: 0.3 });
    H.mood("amber"); return S;
  }
  // ---------------- 4: the shield pops, one Z at a time (silence) ----------------
  if (f < 144) {
    OUTSIDE(); dome(124); H.move(124, 143, [X + 16, 4.0, -110], [X - 30, 13.0, -133], 62, { push: 0.06, drift: 0.6 });
    H.mood("night"); return S;
  }
  // ---------------- 5: But why? (Hex, worried, in bed) ----------------
  if (f < 175) {
    ROOM(0.9); hexBed("worried", { neckY: -0.25, neckX: 0.05 }); noMonster();
    H.move(144, 174, hb(3.4, 5.6, -2.8), hb(4.2, 5.2, -9.6), 42, { push: 0.1, drift: 0.2 }); faceKey(CH.hex, 5, 1);
    H.mood("fear"); return S;
  }
  // ---------------- 6: Before I got up, something scratched my window. (claws; Hex jumps out of bed) ----------------
  if (f < 247) {
    ROOM(1); monster(160, { base: 2 });
    const u = ss(ramp(f, 212, 232)), up = f >= 212;
    if (!up) hexBed("horror", { neckY: -0.35, neckX: 0.02, shLX: -0.9, shRX: -0.9, elL: -1.2, elR: -1.2, shLZ: 0.12, shRZ: -0.12 });
    else { hexStand(hb(lerp(4.2, 0.6, u), 0, lerp(-9.6, -3.6, u)), lerp(0, -0.5, u), "shock", { neckY: -0.3 }, 0); CH.hex.root.position.y += 3.0 * Math.sin(Math.PI * u) * (u < 1 ? 1 : 0); }
    H.move(175, 246, hb(7.6, 6.4, 8.0), hb(6.0, 4.6, -9.6), 50, { push: 0.1, drift: 0.5 }); faceKey(CH.hex, 4, 1);
    H.mood("fear"); return S;
  }
  // ---------------- 7: I ran to Dad's chair by the front door. (Hex runs along the hall into the frame; the chair at the right) ----------------
  if (f < 301) {
    HALL(1); const u = ss(ramp(f, 247, 296)), x = lerp(1, 8.0, u), z = lerp(6.5, 3.2, u);
    dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    hexStand(hl(x, 0, z), faceTo(x, z, 13.5, 1.5), "worried", { neckX: 0.1 }, 0, POSES.walk(f * 0.45, 1.1));
    H.move(247, 300, hl(-8, 5.6, 15), hl(10.5, 4.4, 1), 60, { push: 0.04, drift: -0.5 });
    H.mood("amber"); return S;
  }
  // ---------------- 8: He snores there every night. ----------------
  if (f < 343) {
    HALL(1); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const cam = hl(21.0, 5.6, 12.0); H.move(301, 342, cam, hl(13.5, 5.2, -1), 42, { push: 0.1, drift: -0.5 }); snoreZs(hl(13.1, 6.8, -0.8), 301, cam, 7);
    H.mood("amber"); faceKey(CH.dad, 4, -1); return S;
  }
  // ---------------- 9: For all three of us. (the family photo above the cups) ----------------
  if (f < 370) {
    HALL(1); H.move(343, 369, hl(9.5, 6.4, -0.4), hl(21.7, 8.4, -7.6), 42, { push: 0.1, drift: 0.3 });
    H.mood("amber"); return S;
  }
  // ---------------- 10: Eyes shut. ----------------
  if (f < 397) {
    HALL(1); dadSit("sleep", { neckX: 0.34, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    H.move(370, 396, hl(21.0, 5.6, 10.0), hl(13.5, 5.4, -1), 36, { push: 0.14, drift: 0.2 }); faceKey(CH.dad, 4, 1);
    H.mood("amber"); return S;
  }
  // ---------------- 11: 9 empty coffee cups. Silent. ----------------
  if (f < 459) {
    const n = Math.min(9, Math.floor(ss(ramp(f, 397, 428)) * 9.99)); HALL(1, { cups: Math.max(n, 1) });
    H.move(397, 458, hl(2.5, 8.4, 8.0), hl(14.0, 3.2, -7.6), 42, { push: 0.1, drift: -0.4 });
    H.mood("amber"); return S;
  }
  // ---------------- 12: (memory) Normally, one creak on the stairs... (little Hex sneaking down) ----------------
  if (f < 483) {
    HALL(1, { lamp: 0.7 }); const u = ss(ramp(f, 459, 481)), step = 6 - Math.round(u * 2); const z0 = 12 - 2 * step - 1, top = 1.25 * (step + 1);
    CH.hex.root.scale.setScalar(0.72); placeChar(CH.hex, [HL - 19, top, z0], 0, addPose(POSES.walk(f * 0.2, 0.5), { neckX: 0.1 }), "worried", H.blink(2)); H.feet(CH.hex, top + 0.12);
    H.move(459, 482, hl(-4.0, 9.4, 10.0), hl(-19, 7.6, 1.2), 52, { push: 0.1, drift: 0.4 });
    H.mood("amber"); flashback(); return S;
  }
  // ---------------- 13: ...and his snore stops. "Go to bed, bud." (Dad, eyes shut; the Zs stop) ----------------
  if (f < 574) {
    HALL(1, { lamp: 0.8 }); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 }, f >= 546 && f < 572 ? talk(f) : null);
    const cam = hl(21.0, 5.6, 12.0); H.move(483, 573, cam, hl(13.5, 5.2, -1), 42, { push: 0.1, drift: -0.5 }); if (f < 487) snoreZs(hl(13.1, 6.8, -0.8), 459, cam, 5);
    H.mood("amber"); flashback(); faceKey(CH.dad, 4, -1); return S;
  }
  // ---------------- 14: This time, nothing. (Hex beside Dad, hands up, horror) ----------------
  if (f < 612) {
    HALL(0.8, { lamp: 0.7 }); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const cam = hl(21.8, 5.0, 12.5); hexStand(hl(10.8, 0, 3.4), faceTo(10.8, 3.4, 21.8, 12.5) - 0.2, "horror", { shLZ: -0.75, shRZ: 0.75, shLX: -0.3, shRX: -0.3, elL: -0.7, elR: -0.7, neckX: -0.05 }, 0);
    H.move(574, 611, cam, hl(12.2, 3.6, 1.6), 54, { push: 0.1, drift: 0.4 });
    H.mood("fear"); faceKey(CH.hex, 4, 1); return S;
  }
  // ---------------- 15: 2:31. Mom snores like a kitten. (Mom in bed, one tiny z) ----------------
  if (f < 682) {
    PROOM(0.8, 0.7); momBed("sleep");
    H.move(612, 681, pb(2.0, 11.8, -1.8), pb(6.0, 3.2, -8.8), 40, { push: 0.1, drift: 0.3 });
    if (f >= 650) { const t = ((f - 650) * 0.03) % 1, z = B.zs[0]; z.position.set(PB + 6.3, 4.4 + t * 3.0, -5.6); z.rotation.y = 0; z.scale.setScalar(0.34 + 0.4 * t); z.visible = t < 0.95; }
    dayTag("2:31 AM", 612, "#ffffff"); H.mood("night"); return S;
  }
  // ---------------- 16: The monster laughed. ----------------
  if (f < 725) {
    OUTSIDE(); dome(null); B.mface.visible = true; const sh = Math.sin(f * 1.7) * 0.5, sq = 0.3 + 0.12 * Math.sin(f * 1.7 + 1);
    B.mface.position.set(X - 64 + sh, 0, -134); B.mface.rotation.y = Math.PI / 2; B.eyes.forEach((e) => e.scale.set(1, sq, 1));
    H.move(682, 724, [X + 8, 3.4, -120], [X - 44, 22, -134], 62, { push: 0.06, drift: 0.5 });
    H.mood("night"); return S;
  }
  // ---------------- 17: 3:02. I snored like a goose. The glass cracked. ----------------
  if (f < 825) {
    ROOM(1); const crack = f >= 790; monster(725, { base: 10, crack });
    const honk = f >= 747 && f < 785 ? Math.abs(Math.sin(f * 0.8)) : 0;
    if (!crack) hexBed(honk > 0.3 ? "shock" : "worried", { neckY: -0.35, neckX: -0.05 - 0.25 * honk, shLX: -0.6, shRX: -0.6, elL: -1.0, elR: -1.0, shLZ: 0.12, shRZ: -0.12 }); else hexBed("shock", { neckY: -0.35, neckX: 0.05, shLX: -0.9, shRX: -0.9, elL: -1.2, elR: -1.2, shLZ: 0.12, shRZ: -0.12 });
    H.move(725, 824, hb(5.6, 6.0, 4.8), hb(5.6, 4.3, -9.6), 50, { push: 0.08, drift: 0.5 }); faceKey(CH.hex, 5, 1);
    dayTag("3:02 AM", 725, "#ffffff"); H.mood("fear"); return S;
  }
  // ---------------- 18: 3:15. (the clock; the music stops) ----------------
  if (f < 852) {
    HALL(0.7, { clock: "3:15", lamp: 0.6 }); H.move(825, 851, hl(7.0, 8.8, -9.0), hl(4.0, 11.0, -19.7), 46, { push: 0.1, drift: -0.3 });
    H.mood("fear"); return S;
  }
  // ---------------- 19: Dad's breathing. Not one snore. (Hex on the floor beside the chair, ear toward Dad; his chest rises) ----------------
  if (f < 915) {
    HALL(0.7, { clock: "3:15", lamp: 0.6 }); const br = Math.sin(f * 0.1); dadSit("sleep", { neckX: 0.32, waistX: 0.02 * br, shLX: 0.1 + 0.04 * br, shRX: 0.1 + 0.04 * br, elL: -0.45, elR: -0.45 });
    placeChar(CH.hex, hl(11.0, -1.65, 3.2), Math.PI / 2 + 0.7, addPose(A.bedSit, { neckX: 0.1, neckY: -0.45 }), "worried", H.blink(2)); CH.hex.root.updateMatrixWorld(true);
    { const bb = new THREE.Box3().setFromObject(CH.hex.root); CH.hex.root.position.y += 0.03 - bb.min.y; }
    H.move(852, 914, hl(21.8, 5.0, 13.0), hl(12.2, 2.6, 1.6), 54, { push: 0.1, drift: -0.4 });
    dayTag("3:15 AM", 825, "#ffffff"); H.mood("fear"); faceKey(CH.hex, 3, 1); return S;
  }
  // ---------------- 20: Dad doesn't snore. He never did. (Hex realises: shock -> teary) ----------------
  if (f < 975) {
    HALL(1, { lamp: 0.9 }); dadSit("sleep", { neckX: 0.32, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const cam = hl(21.8, 4.8, 6.2); hexStand(hl(11.6, 0, 3.8), faceTo(11.6, 3.8, 21.8, 6.2), f < 948 ? "shock" : "teary", { neckX: 0.05 }, 0);
    H.move(915, 974, cam, hl(11.8, 4.4, 3.8), 40, { push: 0.12, drift: 0.3 });
    H.mood("amber"); faceKey(CH.hex, 4.5, 1); return S;
  }
  // ---------------- 21: He sat by that door, awake, snoring on purpose. (other nights through the window: summer, rain, snow; Dad's eyes OPEN) ----------------
  if (f < 1080) {
    const w = f < 1008 ? "summer" : f < 1042 ? "rain" : "snow"; HALL(1, { lamp: 0.9 }); B.wx[w].visible = true;
    dadSit("smug", { neckX: 0.05, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45, waistX: 0 }); const cam = [HL + 27, 5.4, 15.5];
    H.move(975, 1079, cam, hl(13.5, 4.4, -1), 38, { push: 0.1, drift: 0.5 }); if (f >= 1042) snoreZs(hl(13.1, 6.8, -0.8), 1042, cam, 6);
    S.grade = {}; H.mood("fear"); grade(w === "summer" ? { tint: [1.0, 1.02, 0.86] } : w === "rain" ? { tint: [0.9, 0.98, 1.12] } : { tint: [0.95, 1.0, 1.12], expo: 0.9 }); return S;
  }
  // ---------------- 22: 9 coffees a day. 13 years. (dawn; Dad awake in the chair; the cups on the table pile up) ----------------
  if (f < 1151) {
    HALL(1, { noclock: f >= 1120, cups: Math.min(9, 1 + Math.floor(ramp(f, 1080, 1120) * 8.99)) }); dadSit("smug", { neckX: 0.05, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    H.move(1080, 1150, hl(21.0, 5.6, 12.0), hl(13.5, 4.6, 0.4), 42, { push: 0.1, drift: 0.4 });
    dayTag("13 YEARS", 1120, "#ffd84a"); H.mood("amber"); grade({ tint: [1.1, 0.98, 0.84], expo: 0.95 }); return S;
  }
  // ---------------- 23: So we could sleep. (Hex teary, medium close-up) ----------------
  if (f < 1187) {
    HALL(1); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const cam = hl(21.8, 4.8, 6.2); hexStand(hl(11.6, 0, 3.8), faceTo(11.6, 3.8, 21.8, 6.2), "teary", { neckX: 0.05 }, 0);
    H.move(1151, 1186, cam, hl(11.8, 4.4, 3.8), 38, { push: 0.12, drift: 0.2 });
    H.mood("amber"); faceKey(CH.hex, 4.5, 1); return S;
  }
  // ---------------- 24: At 2:14, he wasn't dying. He was finally sleeping. (Dad's head tips; a tiny smile) ----------------
  if (f < 1294) {
    const u = ss(ramp(f, 1200, 1236)); HALL(1, { noclock: true, lamp: 0.9 });
    dadSit(u > 0.5 ? "sleep" : "smug", { neckX: lerp(0.0, 0.34, u), neckZ: 0.12 * u, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    H.move(1187, 1293, hl(21.0, 5.6, 10.0), hl(13.5, 5.3, -1), 36, { push: 0.1, drift: 0.2 }); faceKey(CH.dad, 4, 1);
    dayTag("2:14 AM", 1187, "#ffffff"); H.mood("amber"); return S;
  }
  // ---------------- 25: I've heard that snore 4,748 nights. (Hex sits on the floor against the chair) ----------------
  if (f < 1396) {
    HALL(1, { noclock: f >= 1309 }); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    placeChar(CH.hex, hl(11.0, -1.65, 3.2), Math.PI / 2 + 0.7, addPose(A.bedSit, { neckX: 0.15, neckY: -0.3 }), f < 1362 ? "teary" : "smile", H.blink(1)); CH.hex.root.updateMatrixWorld(true);
    { const bb = new THREE.Box3().setFromObject(CH.hex.root); CH.hex.root.position.y += 0.03 - bb.min.y; }
    H.move(1294, 1395, hl(21.8, 5.0, 13.0), hl(12.2, 2.6, 1.6), 54, { push: 0.1, drift: 0.4 }); faceKey(CH.hex, 3.5, 1);
    dayTag("4,748 NIGHTS", 1309, "#ffd84a"); H.mood("amber"); return S;
  }
  // ---------------- 26: I know it by heart. I snored it till sunrise. (Hex snores; the shield is rebuilt) ----------------
  if (f < 1472) {
    if (f < 1427) { HALL(1); dadSit("sleep", { neckX: 0.3, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
      placeChar(CH.hex, hl(11.0, -1.65, 3.2), Math.PI / 2 + 0.7, addPose(A.bedSit, { neckX: 0.25, neckY: -0.3 }), "smile", H.blink(1)); CH.hex.root.updateMatrixWorld(true);
      { const bb = new THREE.Box3().setFromObject(CH.hex.root); CH.hex.root.position.y += 0.03 - bb.min.y; }
      H.move(1396, 1426, hl(21.8, 5.0, 13.0), hl(12.2, 2.6, 1.6), 54, { push: 0.1, drift: 0.3 }); H.mood("amber"); return S; }
    OUTSIDE(); const k = ramp(f, 1427, 1470); B.dome.visible = true; B.domeZ.forEach((d, i) => { const z = B.zs[i], on = k * 30 > i; z.visible = on; if (!on) return; z.position.set(d[0], d[1], d[2]); z.rotation.y = Math.atan2(d[0] - B.DC[0], d[2] - B.DC[2]); z.scale.setScalar(1.3 * ss(ramp(k * 30 - i, 0, 1.5))); });
    H.move(1427, 1471, [X + 16, 4.0, -110], [X - 30, 13.0, -133], 62, { push: 0.06, drift: -0.6 }); H.mood("night"); return S;
  }
  // ---------------- 27: The monster left. (sunrise; the head backs away over the roofs) ----------------
  if (f < 1507) {
    H.windows((w) => (H.houseIs(w, X - 30, -133) ? 4 : 0)); H.dawn(); S.center = [X - 22, 0, -130]; S.shadowR = 40; dome(null);
    const u = ss(ramp(f, 1472, 1506)); B.mface.visible = true; B.mface.position.set(X - 64 - 44 * u, -30 * u, -134); B.mface.rotation.y = Math.PI / 2; B.eyes.forEach((e) => e.scale.set(1, 0.55, 1));
    H.move(1472, 1506, [X + 8, 3.4, -120], [X - 44, 22, -134], 62, { push: 0.06, drift: 0.5 }); H.mood("sunset"); return S;
  }
  // ---------------- 28: Tonight, Dad's in bed. ----------------
  if (f < 1545) {
    PROOM(1, 1); dadBed("smile"); H.move(1507, 1544, pb(2.0, 11.8, -1.8), pb(6.0, 3.2, -8.8), 40, { push: 0.1, drift: 0.3 });
    H.mood("amber"); return S;
  }
  // ---------------- 29: I'm in the chair. (Hex on watch: one mug, eyes shut, snoring on purpose) ----------------
  if (f < 1572) {
    HALL(1, { cups: 1 }); hexSitChair("sleep", { neckX: 0.25, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const cam = hl(21.0, 5.6, 12.0); H.move(1545, 1571, cam, hl(13.5, 4.9, -1), 42, { push: 0.1, drift: -0.4 }); snoreZs(hl(13.1, 6.6, -0.8), 1545, cam, 5);
    H.mood("amber"); faceKey(CH.hex, 4, -1); return S;
  }
  // ---------------- 30: At 2:14, one creak on the stairs. (the clock flips; Dad in pyjamas on the stairs) ----------------
  if (f < 1647) {
    HALL(0.8, { cups: 1, clock: f < 1580 ? "2:13" : "2:14", lamp: 0.8 }); hexSitChair("sleep", { neckX: 0.25, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
    const u = ss(ramp(f, 1600, 1640)), step = 7 - Math.round(u * 3), z0 = 12 - 2 * step - 1, top = 1.25 * (step + 1);
    placeChar(CH.dadpj, [HL - 19, top, z0], 0, addPose(POSES.walk(f * 0.12, 0.35), { neckX: 0.1 }), "worried", H.blink(3)); H.feet(CH.dadpj, top + 0.12);
    H.move(1572, 1646, hl(4.0, 10.0, 14.0), hl(-17, 7.0, 0), 56, { push: 0.1, drift: 0.8 });
    H.mood("fear"); grade({ expo: 0.9 }); return S;
  }
  // ---------------- 31: My snore stopped. "Go to bed, bud." (Dad beside the chair, Hex asleep in it) ----------------
  HALL(1, { cups: 1, lamp: 1 }); hexSitChair("sleep", { neckX: 0.2, shLX: 0.1, shRX: 0.1, elL: -0.45, elR: -0.45 });
  placeChar(CH.dadpj, hl(15.8, 0, -4.2), faceTo(15.8, -4.2, 13.5, -1), addPose(POSES.idle(f), { neckX: 0.12, shLX: 0.1, shRX: -0.35, elR: -0.4 }), f < 1681 ? "worried" : "teary", H.blink(5), f >= 1681 && f < 1703 ? talk(f) : null); H.feet(CH.dadpj, 0);
  { const cam = hl(21.8, 5.4, 13.0); H.move(1647, END, cam, hl(14.4, 3.6, -1.8), 54, { push: 0.1, drift: -0.4 }); faceKey(CH.hex, 4, -1); }
  H.mood("amber"); return S;
}
