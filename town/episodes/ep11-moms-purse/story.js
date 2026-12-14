// TOWN Ep11 "We Live in a Mom's Purse": HAND TEST (14 Dec 2026): the owner's rigged hand (Elena FF, CC BY-SA 4.0) as the kid's giant hand, in a purse set.
// 3 shots only (frame 0 hand arrives / the hand closes on the mints / Hex climbs the finger). Not gate-checked yet: a look test for the owner's yes/no.
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";

const HAND = await new GLTFLoader().loadAsync("/ep/models/rigged_hand.glb");
const DBG = await fetch("/ep/dbg.json").then((r) => (r.ok ? r.json() : null)).catch(() => null);   // look-dev only: {pos, look, fov} overrides every shot camera
const END = 180;
const PX = -21000, PZ = 0;                      // the purse interior on empty land
const TAU = Math.PI * 2, HP = Math.PI / 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const HS = 25;                                   // hand scale: 2.0 model units wrist-to-fingertip -> 50 (Hex 5.3): a finger ~3.8 wide
let B = null;

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {};
  const tag = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.userData.nd = m.userData.nd || "world"; } }); return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room;

  // ---- the bag: mint quilted walls, cream lining floor, a zipper sky ----
  const quilt = tex(256, 256, (g, w, h) => { g.fillStyle = "#8fe0c4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#5fc6a4"; g.lineWidth = 5; for (let i = -h; i < w + h; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); }
    g.fillStyle = "#bff3df"; for (let x = 32; x < w; x += 64) for (let y = 32; y < h; y += 64) { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); } }, [14, 6]);
  const lining = tex(256, 256, (g, w, h) => { g.fillStyle = "#f6e8d6"; g.fillRect(0, 0, w, h); g.fillStyle = "#efd3c0"; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 14, h); }, [12, 8]);
  const HW = 130, HD = 80, HT = 78;                // half width, half depth, height
  const floor = box(HW * 2, 1, HD * 2, new THREE.MeshStandardMaterial({ map: lining, roughness: 0.95 })); floor.position.set(0, -0.5, 0); floor.userData.ground = true; room.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ map: quilt, roughness: 0.85 });
  const back = box(HW * 2, HT, 2, wallM); back.position.set(0, HT / 2, -HD); room.add(back);
  const wl = box(2, HT, HD * 2, wallM); wl.position.set(-HW, HT / 2, 0); room.add(wl);
  const wr = box(2, HT, HD * 2, wallM); wr.position.set(HW, HT / 2, 0); room.add(wr);
    // the zipper sky: two mint flaps with gold teeth, a white-blue sky + the sun in the gap
  const OPEN = 26;                                 // half the zipper gap
  for (const s of [-1, 1]) {
    const fl = box(HW - OPEN, 2, HD * 2, std("#7ad6b8")); fl.position.set(s * (OPEN + (HW - OPEN) / 2), HT + 1, 0); room.add(fl);
    for (let z = -HD + 2; z < HD; z += 3) { const t = box(2.2, 1.3, 1.4, std("#f1c75a", { metalness: 0.7, roughness: 0.35 })); t.position.set(s * (OPEN - 0.8 + (Math.round(z / 3) % 2) * 1.2), HT + 1.9, z); room.add(t); }
  }
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(OPEN * 2 + 40, HD * 2 + 60), new THREE.MeshBasicMaterial({ color: 0xfff7e6 })); sky.rotation.x = HP; sky.position.set(0, HT + 30, 0); sky.userData.nd = "hide"; room.add(sky);
  const sun = new THREE.RectAreaLight ? null : null;                // (area light not needed: the engine's sun comes from sunFrom)

  // ---- the street (a strip of grey felt + a red dashed line) ----
  const road = box(HW * 1.9, 0.12, 22, std("#c9ced8", { roughness: 1 })); road.position.set(0, 0.06, 6); room.add(road);
  for (let x = -HW + 14; x < HW - 10; x += 12) { const d = box(6, 0.14, 0.9, std("#e0435b")); d.position.set(x, 0.1, 6); room.add(d); }

  // ---- lipstick towers (a gold case + a red bullet + lit windows) ----
  const gold = std("#f2c75c", { metalness: 0.75, roughness: 0.3 }), redM = std("#e0233f", { roughness: 0.45 }), winM = new THREE.MeshStandardMaterial({ color: "#ffe9a8", emissive: "#ffd66b", emissiveIntensity: 1.1 });
  const lipstick = (x, z, h, ry = 0, lean = 0) => { const g = new THREE.Group(); const cs = cyl(3.6, 3.6, h, gold, 28); cs.position.y = h / 2; g.add(cs);
    const bl = cyl(3.1, 3.1, 8, redM, 28); bl.position.y = h + 4; g.add(bl); const sl = cyl(3.1, 3.1, 1, redM, 28); sl.position.y = h + 8; sl.rotation.z = 0.5; sl.scale.set(1, 3.2, 1); g.add(sl);
    for (let y = 3; y < h - 1.5; y += 3.4) { const w = box(1.5, 1.7, 0.4, winM); w.position.set(0, y, 3.55); g.add(w); const w2 = box(1.5, 1.7, 0.4, winM); w2.position.set(0, y, -3.55); w2.rotation.y = Math.PI; g.add(w2); }
    const dr = box(1.9, 2.8, 0.5, std("#7a3b2a")); dr.position.set(0, 1.4, 3.6); g.add(dr);
    g.position.set(x, 0, z); g.rotation.set(0, ry, lean); return tag(g); };
  for (const [x, z, h] of [[-26, -9, 24], [-40, -10, 18], [-56, -9, 28], [-76, -11, 20], [-96, -10, 26], [26, -9, 20], [42, -10, 28], [60, -9, 17], [80, -11, 24], [100, -10, 19]]) room.add(lipstick(x, z, h, (Math.random() * 0.2) * 0));
  // ---- houses: matchboxes + pill bottles + a tissue-pack hotel + the receipts library + the gum ----
  const houseBox = (x, z, w, h, d, c, rc) => { const g = new THREE.Group(); const b = box(w, h, d, std(c)); b.position.y = h / 2; g.add(b); const r = box(w + 1, 1, d + 1, std(rc)); r.position.y = h + 0.5; g.add(r);
    for (const wx of [-w * 0.22, w * 0.22]) { const wn = box(1.5, 1.6, 0.3, winM); wn.position.set(wx, h * 0.62, d / 2 + 0.1); g.add(wn); } const dr = box(1.6, 2.6, 0.3, std("#6a3a22")); dr.position.set(0, 1.3, d / 2 + 0.1); g.add(dr);
    g.position.set(x, 0, z); return tag(g); };
  for (const [x, z, w, h, d, c, rc] of [[-16, -9, 8, 7, 7, "#f9e4a8", "#e0435b"], [-46, -20, 9, 8, 7, "#ffd0d6", "#2fb28a"], [16, -9, 8, 8, 7, "#c9f0e3", "#e0435b"], [-70, -24, 9, 7, 8, "#fff3c4", "#2fb28a"], [38, -22, 8, 9, 7, "#ffd9c2", "#e0435b"], [72, -22, 9, 7, 7, "#d6f2ff", "#e0435b"], [-88, -26, 8, 8, 7, "#f9e4a8", "#2fb28a"]]) room.add(houseBox(x, z, w, h, d, c, rc));
  const hotel = new THREE.Group(); const hb = box(15, 22, 8, std("#fdfdfb")); hb.position.y = 11; hotel.add(hb);
  const hs = tex(256, 64, (g, w, h) => { g.fillStyle = "#2f6fd6"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "bold 44px Anton, Impact, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("HOTEL", w / 2, h / 2 + 2); });
  const hsg = box(10, 2.5, 0.4, new THREE.MeshBasicMaterial({ map: hs })); hsg.position.set(0, 19.5, 4.2); hotel.add(hsg);
  for (let y = 3; y < 15; y += 4) for (const x of [-4.5, 0, 4.5]) { const w = box(2, 2, 0.3, winM); w.position.set(x, y, 4.1); hotel.add(w); }
  hotel.position.set(-58, 0, -40); hotel.rotation.y = 0.15; room.add(tag(hotel));
  const lib = new THREE.Group(); for (let i = 0; i < 26; i++) { const r = box(10, 0.8, 7, std(i % 2 ? "#ffffff" : "#f1efe6")); r.position.set((i % 3 - 1) * 0.35, 0.4 + i * 0.84, 0); r.rotation.y = (i % 5 - 2) * 0.04; lib.add(r); }
  const ls = tex(256, 64, (g, w, h) => { g.fillStyle = "#e0435b"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "bold 40px Anton, Impact, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("LIBRARY", w / 2, h / 2 + 2); });
  const lsg = box(9, 2.3, 0.4, new THREE.MeshBasicMaterial({ map: ls })); lsg.position.set(0, 24.5, 3.7); lib.add(lsg); lib.position.set(52, 0, -42); room.add(tag(lib));
  const gum = new THREE.Mesh(new THREE.SphereGeometry(9, 28, 20), std("#ff8fb8", { roughness: 0.35 })); gum.scale.set(1.25, 0.7, 1); gum.position.set(0, 5.5, -52); gum.castShadow = true; gum.userData.nd = "world"; room.add(gum);
  // ---- mints (white discs, a red + green pinwheel) ----
  const mintT = tex(128, 128, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? "#e0435b" : "#2fb28a"; g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, w * 0.46, i * TAU / 3, i * TAU / 3 + TAU / 6); g.fill(); } });
  const mintMats = [std("#fbfbf6", { roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: mintT, roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: mintT, roughness: 0.5 })];
  const mintG = new THREE.CylinderGeometry(1.8, 1.8, 0.7, 26);
  const pile = (x, z, n) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(mintG, mintMats); const a = i * 2.4, r = 0.4 + 5.2 * Math.sqrt(i / n); const lay = Math.floor(i / 9); m.position.set(Math.cos(a) * r * (1 - lay * 0.12), 0.5 + lay * 0.95, Math.sin(a) * r * (1 - lay * 0.12)); m.rotation.set((Math.sin(i * 3.1)) * 0.25, a, Math.cos(i * 1.7) * 0.25); m.castShadow = true; m.userData.nd = "skip"; g.add(m); }
    g.position.set(x, 0, z); return g; };
  W.pile = pile(12, 14, 46); room.add(W.pile); room.add(pile(-30, 15, 26)); room.add(pile(34, 16, 22)); room.add(pile(-6, 24, 14));
  // a key ring (the clue: it never takes keys)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(5, 0.55, 10, 36), gold); ring.rotation.x = HP; ring.position.set(-78, 0.6, 20); ring.castShadow = true; ring.userData.nd = "skip"; room.add(ring);
  for (let i = 0; i < 3; i++) { const k = box(1.6, 0.4, 7, gold); k.position.set(-78 + (i - 1) * 3, 0.5, 28.5); k.rotation.y = (i - 1) * 0.3; k.userData.nd = "skip"; room.add(k); }

  // ---- Hex, dressed for this world: mint-striped tee, jeans, white high-tops (face + hair stay) ----
  CH.hexp = makeChar({ skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "tee", base: "#ffffff", stripe: "#2fb28a" },
    pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } });
  CH.hexp.root.visible = false; scene.add(CH.hexp.root);

  // ---- the kid's hand: the owner's rigged model, the texture lightened to a fair skin tone, a dinosaur bandage on the index finger ----
  const hand = HAND.scene, rm = []; hand.traverse((o) => { if (o.name === "Light" || o.name === "Camera") rm.push(o); }); for (const o of rm) o.parent.remove(o);
  const mx = new THREE.AnimationMixer(hand); mx.clipAction(HAND.animations[0]).play(); const DUR = HAND.animations[0].duration;
  let skm = null; hand.traverse((o) => { if (o.isSkinnedMesh) skm = o; });
  const mat = skm.material, im = mat.map.image, cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const cg = cv.getContext("2d"); cg.drawImage(im, 0, 0);
  const id = cg.getImageData(0, 0, cv.width, cv.height), d = id.data; let sr = 0, sg = 0, sb = 0, n = 0; for (let i = 0; i < d.length; i += 4 * 13) { if (d[i] + d[i + 1] + d[i + 2] < 150 || d[i + 3] < 200) continue; sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; n++; }   // skin pixels only (the atlas has dark gaps)
  const mr = sr / n, mg = sg / n, mb = sb / n, T = [232, 182, 150];   // the texture's mean skin -> a fair kid skin (a gamma curve keeps the highlights)
  const gm = (m, t) => Math.log(t / 255) / Math.log(m / 255), gr = gm(mr, T[0]), gg = gm(mg, T[1]), gb = gm(mb, T[2]);
  for (let i = 0; i < d.length; i += 4) { d[i] = 255 * Math.pow(d[i] / 255, gr); d[i + 1] = 255 * Math.pow(d[i + 1] / 255, gg); d[i + 2] = 255 * Math.pow(d[i + 2] / 255, gb); }
  cg.putImageData(id, 0, 0); const nt = new THREE.CanvasTexture(cv); nt.flipY = false; nt.colorSpace = THREE.SRGBColorSpace; nt.anisotropy = 8; mat.map = nt; mat.roughness = 0.7; mat.metalness = 0; mat.color.setRGB(1, 1, 1); if (mat.emissive) mat.emissive.setRGB(0, 0, 0); mat.emissiveMap = null; mat.sheen = 0; mat.clearcoat = 0; mat.specularIntensity = 0.3; mat.needsUpdate = true; console.log("HANDDBG mat", mat.type, mat.metalnessMap && "mrmap", mat.normalMap && "normal", mat.envMapIntensity);
  skm.frustumCulled = false; skm.castShadow = true; skm.receiveShadow = true; skm.userData.nd = "world";
  const hg = new THREE.Group(); hg.add(hand); hg.scale.setScalar(HS); room.add(hg); W.hg = hg;
  // the bandage on index_02 (between its two joints)
  const b2 = hand.getObjectByName("index_02R_018"), b3 = hand.getObjectByName("index_03R_019"); b2.updateMatrixWorld(true);
  const bt = tex(256, 256, (g, w, h) => { g.fillStyle = "#c9f2dd"; g.fillRect(0, 0, w, h); g.fillStyle = "#f6b7c4"; g.fillRect(0, h * 0.34, w, h * 0.32);
    g.fillStyle = "#2f9c5e"; g.beginPath(); for (let k = 0; k < 4; k++) { const x = 30 + k * 62, y = 56; g.moveTo(x, y + 20); g.lineTo(x + 12, y - 8); g.lineTo(x + 24, y + 14); g.lineTo(x + 36, y - 12); g.lineTo(x + 46, y + 22); } g.fill();
    g.fillStyle = "#2f9c5e"; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(30 + k * 62 + 26, 200, 17, 0, TAU); g.fill(); g.fillRect(30 + k * 62 + 26, 196, 24, 9); g.fillRect(30 + k * 62 + 14, 210, 7, 14); } });
  const ws = new THREE.Vector3(); b2.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), ws);
  const seg = b3.position.clone(), L = seg.length(), band = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, L * 0.6, 20, 1, true), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.6, side: THREE.DoubleSide }));
  band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), seg.clone().normalize()); band.position.copy(seg).multiplyScalar(0.5); band.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z); b2.add(band); band.castShadow = true; W.band = band;
  // the sleeve (the kid's orange hoodie) starts right at the wrist; a white cuff
  const arm = new THREE.Group(); const sl = cyl(0.4, 0.34, 4.2, std("#ff9a3c", { roughness: 0.9 }), 28); sl.position.set(0.03, -1.95, 0.09); arm.add(sl);
  const cuff = cyl(0.34, 0.34, 0.22, std("#ffffff", { roughness: 0.9 }), 28); cuff.position.set(0.03, 0.0, 0.09); arm.add(cuff);
  tag(arm); hg.add(arm); W.arm = arm; arm.visible = true;   // (native frame: the wrist is at y 0.25, fingers +y: the arm goes -y)
  W.pose = (t) => { mx.setTime(t % DUR); hg.updateMatrixWorld(true); };
  return W;
}

// the hand's frame: fingers down (rotate z PI) or lying (rot z +90 = fingers to -x, palm down, thumb toward the camera)
export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { CH, placeChar, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, hg = B.hg;
  H.lamps(false);
  S.look = "day"; S.sunFrom = [14, 90, 30]; S.center = [PX, 0, 4]; S.shadowR = 70;
  const hex = CH.hexp;
  const place = (x, z, ry, pose, face) => { placeChar(hex, [PX + x, 0, PZ + z], ry, pose, face, H.blink(5)); H.feet(hex, 0.12); };
  B.arm.visible = true;
  const ang = (rz, ry, rx = 0) => { hg.rotation.order = "YXZ"; hg.rotation.set(rx, ry, rz); };
  if (DBG && DBG.band && f < 60) { ang(Math.PI - 0.3, DBG.ry || 0); hg.position.set(12, 62, -2); B.pose(0.35); hg.updateMatrixWorld(true); const bp = B.band.getWorldPosition(new THREE.Vector3()); console.log("HANDDBG band", bp.toArray().map((v) => v.toFixed(1))); place(0, 8, 0.25, A.POSES.idle(f), "shock"); H.move(0, 59, [bp.x + (DBG.dx || 0), bp.y + 2, bp.z + (DBG.dz || 14)], [bp.x, bp.y, bp.z], 50, { push: 0 }); H.mood("day"); return S; }

  if (f < 60) { // 1: FRAME 0: Hex big and centred, shocked, looking up; the giant hand digs in above him, the dinosaur bandage on its index finger
    place(0, 8, 0.25, A.addPose(A.POSES.idle(f), { neckX: -0.32, shLZ: -0.55, shRZ: 0.55 }), "shock");
    ang(Math.PI - 0.3, 1.5); hg.position.set(-9, 56 - 2 * sm(f / 59), -2); B.pose(0.35 + 0.2 * (f / 59));
    H.move(0, 59, ...[[PX - 2, 2.6, 22.5], [PX + 1.5, 4.8, 4], 60], { push: DBG ? 0 : 0.08 }); H.mood("day");
    return S;
  }
  const tipW = (t) => { B.pose(t); const o = hg.getObjectByName("middle_03R_end_056"); o.updateWorldMatrix(true, false); return o.getWorldPosition(new THREE.Vector3()); };
  if (f < 120) { // 2: the hand closes on the mints, the street shakes
    const k = (f - 60) / 59, TC = 1.35;
    ang(Math.PI, -1.5); hg.position.set(14, 60, 6); hg.updateMatrixWorld(true);
    const tc = tipW(TC); hg.position.y += 2.0 - tc.y; hg.position.x += 10 - (tc.x - PX); hg.position.z += 10 - (tc.z - PZ); hg.updateMatrixWorld(true);   // the closed fingertips land at (10, 2, 10)
    hg.position.y += 24 * (1 - sm(k * 1.5)); B.pose(0.45 + (TC - 0.45) * sm(k * 1.5)); hg.updateMatrixWorld(true);
    B.pile.position.set(10, 0, 5);
    place(-10, 38, 0.45, A.addPose(A.POSES.idle(f), { neckX: -0.1, shLZ: -0.5, shRZ: 0.5 }), "shock");
    const shake = 0.35 * Math.sin(f * 2.3) * (1 - k * 0.3);
    H.move(60, 119, ...(DBG && DBG.pos ? [DBG.pos, DBG.look, DBG.fov] : [[PX - 10 + shake, 7, 84], [PX + 7, 13, 6], 54]), { push: DBG ? 0 : 0.1 }); H.mood("day");
    return S;
  }
  // 3: the hand lies on the street (palm down, fingers left), Hex climbs the index finger toward the wrist and the sleeve
  { const k = (f - 120) / 59;
    ang(HP, 0); hg.position.set(4, 0, 12); B.pose(0.0); hg.updateMatrixWorld(true);
    const i2 = hg.getObjectByName("index_02R_018"); let p = i2.getWorldPosition(new THREE.Vector3());
    hg.position.y += 2.4 - p.y; hg.updateMatrixWorld(true); p = i2.getWorldPosition(new THREE.Vector3());
    const i1 = hg.getObjectByName("index_01R_017").getWorldPosition(new THREE.Vector3());
    const pos = new THREE.Vector3().lerpVectors(p, i1, k);   // up the finger toward the knuckle, the wrist, the sleeve
    place(pos.x - PX, pos.z - PZ, 0.25, A.addPose(A.POSES.idle(f), { shLX: -1.1 - 0.3 * Math.sin(f * 0.6), shRX: -1.9 + 0.3 * Math.sin(f * 0.6), shLZ: -0.2, shRZ: 0.2, neckX: -0.1 }), "grin");
    hex.root.position.y = pos.y + 1.9; hex.root.updateMatrixWorld(true);
    console.log("HANDDBG s3 hexpos", pos.toArray().map((v) => v.toFixed(1)), "idx2", p.toArray().map((v) => v.toFixed(1)));
    H.move(120, 179, ...(DBG && DBG.pos ? [DBG.pos, DBG.look, DBG.fov] : [[pos.x + 9, pos.y + 7, pos.z + 22], [pos.x - 1, pos.y + 3, pos.z], 46]), { push: DBG ? 0 : 0.1 }); H.mood("day");
    return S;
  }
}
