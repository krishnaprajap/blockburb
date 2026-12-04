// Earth Update v1.03 "It Rained 300 Dads Today". Standalone format (owner, 3 Dec 2026): first person, end on the twist, end card 1 s.
// Voice 24.04 s (Patch + Kokoro dad line from 21.1 s). Word frames: work/words.json. END = 750.
import { begin, endEp, talk, HEADF, BODYF } from "/eplib.js";
import { canvasTex, rr } from "/ui.js";

const END = 750;
const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };   // fixed random per index (same every render)
const DADS = ["dad1", "dad2", "dad3", "dad4", "dad5", "patchdad"];
const XD = ["xd0", "xd1", "xd2", "xd3", "xd4", "xd5", "xd6", "xd7"];   // extra dads for the crowds (same looks, far away)
const P = { built: false };

// ---------------------------------------------------------------- episode-only props (built once, hidden every frame)
function build(A) {
  const { THREE, CH, scene, W, OUTFITS, makeChar } = A;
  for (const k of DADS) if (!CH[k]) { CH[k] = makeChar(OUTFITS[k]); scene.add(CH[k].root); }
  XD.forEach((k, i) => { if (!CH[k]) { CH[k] = makeChar(OUTFITS[DADS[i % 5]]); scene.add(CH[k].root); } });
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, ...o });
  const box = (g, w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === "string" ? M(c) : c); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  const cyl = (g, r0, r1, h, c, x, y, z, n = 16) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), typeof c === "string" ? M(c) : c); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  const all = [];
  const reg = (o) => { o.visible = false; all.push(o); return o; };
  // milk carton (in Patch's dad's right hand)
  const mt = canvasTex(256, 256), g0 = mt.g; g0.fillStyle = "#ffffff"; g0.fillRect(0, 0, 256, 256); g0.fillStyle = "#2f6fd6"; g0.fillRect(0, 150, 256, 70);
  g0.fillStyle = "#ffffff"; g0.font = `bold 64px ${HEADF}`; g0.textAlign = "center"; g0.textBaseline = "middle"; g0.fillText("MILK", 128, 186);
  g0.fillStyle = "#2f6fd6"; g0.beginPath(); g0.arc(128, 80, 38, 0, 7); g0.fill(); g0.fillStyle = "#ffffff"; g0.beginPath(); g0.arc(128, 80, 26, 0, 7); g0.fill(); mt.tex.needsUpdate = true;
  const milk = new THREE.Group(), side = M("#ffffff", { map: mt.tex, roughness: 0.4 });
  box(milk, 0.62, 1.05, 0.62, side, 0, 0, 0); const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.0, 0.44, 0.34, 4, 1), M("#f2f2f2")); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.01 + 1); roof.position.y = 0.69; milk.add(roof);
  box(milk, 0.66, 0.14, 0.14, "#2f6fd6", 0, 0.84, 0);
  P.milk = milk; milk.rotation.y = Math.PI; milk.position.set(0, -0.55, 0.12); CH.patchdad.R.wr.add(milk);
  // umbrellas (Patch's yellow one for the cereal, the Boss's black one)
  const umbrella = (col) => { const g = new THREE.Group();   // real size: canopy 1.4 m across, pole 1.05 m; origin = bottom of the handle
    const can = new THREE.Mesh(new THREE.ConeGeometry(2.2, 0.85, 8, 1, true), M(col, { side: THREE.DoubleSide, roughness: 0.6 })); can.position.y = 2.9; can.castShadow = true; g.add(can); g.userData.can = can;
    cyl(g, 0.06, 0.06, 2.75, "#2a2d36", 0, 1.925, 0, 8); cyl(g, 0.07, 0.07, 0.3, "#2a2d36", 0, 3.45, 0, 8);
    const hd = cyl(g, 0.1, 0.1, 0.55, "#7a4a2a", 0, 0.28, 0, 8); hd.userData.grip = true;
    return reg(g); };
  P.umbY = umbrella("#ffd84a"); P.umbB = umbrella("#1d1e24"); P.umbY.userData.name = "umbrellaY"; P.umbB.userData.name = "umbrellaB"; scene.add(P.umbY, P.umbB);
  // cereal rings (instanced) + socks
  const cer = new THREE.InstancedMesh(new THREE.TorusGeometry(0.14, 0.055, 6, 12), M("#ffffff", { roughness: 0.7 }), 260);
  const cc = ["#ffcf3a", "#ff7a2f", "#ff5c8a", "#7fd04a", "#9b7bff", "#ffef8a"].map((c) => new THREE.Color(c));
  for (let i = 0; i < 260; i++) cer.setColorAt(i, cc[i % 6]); cer.castShadow = true; cer.frustumCulled = false; P.cer = reg(cer); scene.add(cer);
  P.socks = []; const sc = [["#ffffff", "#e2453c"], ["#2f6fd6", "#ffffff"], ["#7fd04a", "#2a2d36"], ["#ff8a3d", "#ffffff"], ["#9b7bff", "#ffd84a"], ["#e8e2d4", "#2f6fd6"]];
  for (let i = 0; i < 40; i++) { const g = new THREE.Group(), [a, b] = sc[i % 6], ma = M(a, { roughness: 0.95 }), mb = M(b, { roughness: 0.95 });   // origin = heel; leg up +y, foot along +z
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.95, 14), ma); leg.position.y = 0.5; g.add(leg);
    for (const y of [0.78, 0.9]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.06, 14), mb); st.position.y = y; g.add(st); }
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 14), mb); cuff.position.y = 1.0; g.add(cuff);
    const heel = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 10), mb); g.add(heel);
    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.42, 6, 12), ma); foot.rotation.x = Math.PI / 2; foot.position.set(0, -0.02, 0.33); g.add(foot);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mb); toe.position.set(0, -0.02, 0.62); g.add(toe);
    g.scale.set(0.6, 1.5, 1.5); g.userData.name = "sock" + i; g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); P.socks.push(reg(g)); scene.add(g); }
  // grill + smoke + spatula
  const grill = new THREE.Group(); const bowl = new THREE.Mesh(new THREE.SphereGeometry(1.15, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M("#1d1e24", { roughness: 0.4, side: THREE.DoubleSide }));
  bowl.position.y = 3.1; bowl.castShadow = true; grill.add(bowl); cyl(grill, 1.12, 1.12, 0.06, "#6e737d", 0, 3.08, 0, 20);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; const l = cyl(grill, 0.07, 0.07, 2.4, "#2a2d36", Math.cos(a) * 0.7, 1.2, Math.sin(a) * 0.7, 6); l.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25); }
  for (const [x, z] of [[-0.45, -0.3], [0.4, -0.2], [0, 0.45]]) cyl(grill, 0.36, 0.36, 0.16, "#6b3a1e", x, 3.2, z, 14);
  P.smoke = []; for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), M("#e8e8ec", { transparent: true, opacity: 0.5, depthWrite: false })); grill.add(s); P.smoke.push(s); }
  grill.userData.name = "grill"; P.grill = reg(grill); scene.add(grill);
  const spat = new THREE.Group(); box(spat, 0.08, 1.4, 0.08, "#7a4a2a", 0, -0.5, 0); box(spat, 0.5, 0.05, 0.6, "#c9ccd2", 0, -1.25, 0.15); spat.position.set(0, -0.3, 0.15); P.spat = spat; spat.visible = false; CH.dad5.R.wr.add(spat);
  // ladder + wrench + sparks
  const lad = new THREE.Group(); for (const x of [-0.75, 0.75]) box(lad, 0.18, 11.6, 0.22, "#c9ccd2", x, 5.8, 0); for (let k = 0; k < 10; k++) box(lad, 1.5, 0.12, 0.16, "#aeb3bb", 0, 0.9 + k * 1.1, 0);
  lad.userData.name = "ladder"; P.ladder = reg(lad); scene.add(lad);
  const wr = new THREE.Group(); box(wr, 0.12, 0.9, 0.08, "#9aa1aa", 0, -0.45, 0); box(wr, 0.32, 0.22, 0.08, "#9aa1aa", 0, -0.95, 0); wr.position.set(0, -0.35, 0.1); P.wrench = wr; wr.visible = false; CH.dad4.R.wr.add(wr);
  P.sparks = []; for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 4), new THREE.MeshBasicMaterial({ color: "#ffe27a" })); P.sparks.push(reg(s)); scene.add(s); }
  // pink backpack (dad2 carries Ava's)
  const bp = new THREE.Group(); box(bp, 1.5, 1.8, 0.8, "#ff7aa8", 0, 0, 0); box(bp, 1.2, 0.7, 0.3, "#ff9cc0", 0, -0.35, 0.5); bp.position.set(0, 1.0, -1.05); P.bag = bp; bp.visible = false; CH.dad2.waist.add(bp);
  // chalk weather board (A-frame) outside the bakery
  const bt = canvasTex(512, 640), g1 = bt.g; g1.fillStyle = "#24382c"; g1.fillRect(0, 0, 512, 640); g1.strokeStyle = "#8a5a36"; g1.lineWidth = 26; g1.strokeRect(0, 0, 512, 640);
  g1.fillStyle = "#f4f1e6"; g1.textAlign = "center"; g1.textBaseline = "middle"; g1.font = `64px ${HEADF}`; g1.fillText("WEATHER", 256, 90);
  g1.font = `bold 54px ${BODYF}`; g1.textAlign = "left"; [["MON", "cereal", 230], ["TUE", "socks", 340]].forEach(([d, w, y]) => { g1.fillStyle = "#cfd8d0"; g1.fillText(d, 60, y); g1.fillStyle = "#f4f1e6"; g1.fillText(w, 210, y); });
  g1.fillStyle = "#ffd84a"; g1.font = `64px ${HEADF}`; g1.fillText("WED", 60, 470); g1.fillText("DADS", 210, 470); g1.strokeStyle = "#ffd84a"; g1.lineWidth = 6; g1.beginPath(); g1.ellipse(300, 470, 150, 62, -0.05, 0, 7); g1.stroke();
  bt.tex.needsUpdate = true;
  const board = new THREE.Group(); const face = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.75, 0.16), [M("#8a5a36"), M("#8a5a36"), M("#8a5a36"), M("#8a5a36"), M("#ffffff", { map: bt.tex, roughness: 0.9 }), M("#8a5a36")]);
  face.position.set(0, 2.05, 0.45); face.rotation.x = -0.22; face.castShadow = true; board.add(face); const back = box(board, 3.0, 3.75, 0.16, "#8a5a36", 0, 2.05, -0.45); back.rotation.x = 0.22;
  board.userData.name = "board"; P.board = reg(board); scene.add(board);
  // Patch's room: day sky over the night view (dads falling outside) + the roof hole + debris + dust
  const st = canvasTex(256, 192); P.skyT = st; const sky = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ map: st.tex, toneMapped: false }));
  sky.position.set(A.SHOW.RX - 7, 10, -13.9); P.sky = reg(sky); scene.add(sky);
  const ht = canvasTex(256, 256), g2 = ht.g; g2.clearRect(0, 0, 256, 256); g2.fillStyle = "#3a2a1e"; g2.beginPath();
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, r = 110 + ((i * 37) % 3) * 9 - (i % 2) * 14; g2.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g2.closePath(); g2.fill();
  g2.fillStyle = "#9fd3f2"; g2.beginPath(); for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, r = 92 + ((i * 53) % 4) * 8 - (i % 2) * 12; g2.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g2.closePath(); g2.fill(); ht.tex.needsUpdate = true;
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 6.5), new THREE.MeshBasicMaterial({ map: ht.tex, transparent: true, toneMapped: false })); hole.rotation.x = Math.PI / 2; hole.position.set(A.SHOW.RX + 9.5, 17.88, -6.2); P.hole = reg(hole); scene.add(hole);
  const fw = new THREE.Group(); box(fw, 34, 18, 1, "#efe2c8", 0, 9, 0); box(fw, 34, 4, 0.3, "#8a5a36", 0, 2, -0.6); box(fw, 4.6, 8.2, 0.3, "#8a5a36", 6, 4.1, -0.7);   // episode-only front wall (shot 17 looks toward +z)
  fw.position.set(A.SHOW.RX, 0, 14.6); P.fwall = reg(fw); scene.add(fw);
  P.debris = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(), w = 0.7 + (i % 4) * 0.35; box(g, i % 3 ? w : 2.6, 0.32, i % 3 ? w * 0.8 : 0.4, i % 3 ? "#efe2c8" : "#8a5a36", 0, 0, 0); P.debris.push(reg(g)); scene.add(g); }
  P.drops = []; for (let i = 0; i < 16; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), M("#9fdcf5", { roughness: 0.05, emissive: "#3a9fd0", emissiveIntensity: 0.3 })); P.drops.push(reg(d)); scene.add(d); }
  P.dust = []; for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), M("#e6dccb", { transparent: true, opacity: 0.55, depthWrite: false })); P.dust.push(reg(s)); scene.add(s); }
  // physics colliders (never shown): the parked car's body + cabin, Patch's bed
  const inv = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d)); m.position.set(x, y, z); m.updateMatrixWorld(true); return m; };
  const X = A.SHOW.SX, RX = A.SHOW.RX;
  P.carCol = [inv(6, 2.9, 11.5, X - 4, 1.45, 24), inv(5.2, 4.6, 6.2, X - 4, 2.3, 23.4)];
  P.bedCol = [inv(7.2, 2.0, 11.9, RX + 9.5, 1.0, -6.2)];
  // speech bubbles (screen space)
  P.bub = [0, 1].map(() => { const c = canvasTex(1024, 300); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.293), new THREE.MeshBasicMaterial({ map: c.tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
    m.renderOrder = 998; m.userData.P = c; W.ui.add(m); return reg(m); });
  P.all = all; P.built = true; 
}

function findCar(A) { // the parked car + the sock spots (the town is built by begin(), after build())
  const { THREE } = A, X = A.SHOW.SX; P.carDone = true;
  A.scene.traverse((o) => { if (o.userData.kind === "car" && Math.abs(o.position.x - (X - 4)) < 0.1 && Math.abs(o.position.z - 24) < 0.1) P.car = o; });
  if (P.car) { P.car.updateMatrixWorld(true); const rc = new THREE.Raycaster(), dn = new THREE.Vector3(0, -1, 0), V = (x, y, z) => new THREE.Vector3(x, y, z);
    const surf = (x, z) => { rc.set(V(x, 30, z), dn); const h = rc.intersectObject(P.car, true); return h.length ? h[0].point.y : (Math.abs(x - X) > 8 ? 0.5 : 0.01); };
    const areas = [[8, X - 4, 23.4, 1.7, 2.1], [5, X - 4, 28.1, 2.1, 0.9], [3, X - 4, 19.6, 2.1, 0.7], [20, null]];   // roof, hood, trunk, road
    const spots = []; let n = 0, tries = 0;
    for (const [cnt, ax, az, hx, hz] of areas) for (let k = 0; k < cnt; k++) { for (; tries < 9000; tries++) {
        let x, z; if (ax !== null) { x = ax + (rnd(tries, 11) * 2 - 1) * hx; z = az + (rnd(tries, 12) * 2 - 1) * hz; }
        else { x = X - 7.4 + rnd(tries, 11) * 14.8; z = 24 + (rnd(tries, 12) * 2 - 1) * 10; if (Math.abs(x - (X - 4)) < 4.6 && Math.abs(z - 24) < 7.4) continue; }
        if (spots.some((p) => Math.hypot(p.x - x, p.z - z) < 1.8)) continue;
        const yaw = rnd(tries, 13) * Math.PI * 2, pts = [[0, 0], [-0.5, 0], [-1.05, 0], [0, 0.35], [0, 0.78], [-0.5, 0.2], [0, -0.2]].map(([a, b]) => [x + 1.5 * (a * Math.cos(yaw) + b * Math.sin(yaw)), z + 1.5 * (-a * Math.sin(yaw) + b * Math.cos(yaw))]);
        const hs = pts.map(([px, pz]) => surf(px, pz)); if (Math.max(...hs) - Math.min(...hs) > 0.12) continue;   // the whole sock lies on one flat surface (no overhang, no slope)
        const y = Math.max(...hs) + 0.13; spots.push({ x, z, y, yaw }); tries++; break; } }
    P.sockSpots = spots; }
}

function paintBubble(m, text, tail) {
  const c = m.userData.P, g = c.g, key = text + tail; if (c.key === key) return; c.key = key;
  g.clearRect(0, 0, 1024, 300); g.font = `800 92px ${BODYF}`; const w = Math.min(980, g.measureText(text).width + 110), x = 512 - w / 2;
  g.fillStyle = "rgba(0,0,0,0.25)"; rr(g, x + 6, 26, w, 190, 60); g.fill();
  g.fillStyle = "#ffffff"; rr(g, x, 18, w, 190, 60); g.fill(); g.beginPath(); const tx = 512 + tail * w * 0.3; g.moveTo(tx - 34, 200); g.lineTo(tx + tail * 40, 285); g.lineTo(tx + 34, 200); g.fill();
  g.fillStyle = "#1b1b22"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 512, 116); c.tex.needsUpdate = true;
}
function daySky(f, n) { // the room window: blue day sky with little dads falling
  const c = P.skyT, g = c.g; const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, "#5fa8e8"); gr.addColorStop(1, "#bfe2f8"); g.fillStyle = gr; g.fillRect(0, 0, 256, 192);
  g.fillStyle = "#d8dfe8"; for (let i = 0; i < 7; i++) g.fillRect(i * 38, 150 - ((i * 29) % 40), 32, 60);
  for (let i = 0; i < n; i++) { const x = (i * 71 + 23) % 240 + 8, y = ((f * (2.2 + (i % 3) * 0.6) + i * 57) % 230) - 30; g.save(); g.translate(x, y); g.rotate(f * 0.06 + i);
    g.fillStyle = ["#e2453c", "#2f6fd6", "#3fbf5f", "#ff8a3d", "#9b7bff"][i % 5]; g.fillRect(-5, -6, 10, 10); g.fillStyle = "#f0c8a8"; g.fillRect(-4, -14, 8, 8); g.fillStyle = "#3a4a6a"; g.fillRect(-5, 4, 4, 8); g.fillRect(1, 4, 4, 8); g.restore(); }
  c.tex.needsUpdate = true;
}

const flail = (f, k = 0) => ({ shLZ: -2.1 - 0.5 * Math.sin(f * 0.8 + k), shRZ: 2.1 + 0.5 * Math.sin(f * 0.8 + k + 1.3), elL: -0.4, elR: -0.4, hipLX: 0.5 * Math.sin(f * 0.6 + k), hipRX: -0.5 * Math.sin(f * 0.6 + k), knL: 0.7, knR: 0.7, neckX: -0.2 });

export function shot(f, A) {
  const S = shotInner(f, A);
  if (S && !S.physics && P.built) { // physics.js puts back the objects of the last physics shot after this shot placed them: re-apply ours
    const keep = [A.CH.dad1.root, A.CH.patchdad.root, ...P.debris].map((o) => [o, o.position.clone(), o.quaternion.clone()]);
    S.ov.unshift(() => { for (const [o, p, q] of keep) { o.position.copy(p); o.quaternion.copy(q); } });
  }
  return S;
}
function shotInner(f, A) {
  if (!P.built) build(A);
  for (const o of P.all) o.visible = false; P.spat.visible = false; P.wrench.visible = false; P.bag.visible = false; P.milk.visible = true;
  if (P.car) P.car.scale.set(1, 1, 1);
  P.umbY.userData.can.scale.y = 1; P.umbB.userData.can.scale.y = 1;
  if (f >= 2000 && f < 2005) return lookCheck(f, A);
  if (f >= END) return endEp(A);
  const { CH, POSES, addPose, placeChar, ss, ramp, lerp, THREE } = A;
  const H = begin(f, A), S = H.S, X = H.X, RX = H.RX;
  if (!P.carDone) findCar(A);
  for (const c of Object.values(CH)) c.root.rotation.z = 0;
  const hold = (u, c, holder) => { c.root.updateMatrixWorld(true); const h = c.R.wr.localToWorld(new THREE.Vector3(0, -0.3, 0)); u.visible = true; u.position.set(h.x, h.y - 0.3, h.z); u.rotation.set(0, 0, 0); u.userData.holder = holder; return h.y - 0.3; };
  const feet = (c, gy) => { c.root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c.LL.an).union(new THREE.Box3().setFromObject(c.RL.an)); c.root.position.y += gy - b.min.y; };
  const drop = (c, x, z, y0, f0, k = 0, ry = 0, spin = [0, 0]) => { const t = (f - f0) / 30, y = y0 - 13 * t;   // steady falling speed (they never get near a roof or the ground in their shot)
    placeChar(c, [x, y, z], ry, flail(f, k), "shock"); c.root.rotation.x = spin[0] * t; c.root.rotation.z = spin[1] * t; return y; };
  const bubble = (i, c, text, up = 7.2, tail = 0) => { const m = P.bub[i]; paintBubble(m, text, tail);
    S.ov.push(() => { A.camera.updateMatrixWorld(); const v = new THREE.Vector3(c.root.position.x, c.root.position.y + up, c.root.position.z).project(A.camera); A.overlay(m, Math.max(-0.45, Math.min(0.45, v.x - tail * 0.12)), Math.min(0.5, v.y + 0.07), 0.075); }); };
  const blk = H.blink; const ACT = []; window.EPACTORS = ACT;   // episode props the clip check tests too

  if (f < 57) { // 1 FRAME 0: a dad belly-flops onto the parked car's roof (dent), Patch in front looking up, more dads high over the street
    H.day([30, 55, 60], false); S.center = [X - 2, 0, 24]; S.shadowR = 24;
    const hit = 5, d1 = CH.dad1, k = Math.max(0, Math.min(1, (f - hit + 1) / 2)), sq = 1 - 0.05 * k + 0.02 * k * Math.sin(Math.max(0, f - hit) * 0.9) * Math.exp(-Math.max(0, f - hit) * 0.15);
    if (P.car) P.car.scale.set(1, sq, 1);
    const roof = 4.6 * sq, rest = roof + 0.85, yd = f < hit ? rest + 5 * (1 - f / hit) ** 1.5 : rest + 0.35 * Math.abs(Math.sin((f - hit) * 0.45)) * Math.exp(-(f - hit) * 0.25);
    placeChar(d1, [X - 4, yd, 20.9], 0, f < hit ? addPose(flail(f), { shLZ: -1.3, shRZ: 1.3, hipLZ: -0.35, hipRZ: 0.35, knL: 0.2, knR: 0.2 }) : { shLZ: -1.15, shRZ: 1.15, elL: -0.2, elR: -0.2, hipLZ: -0.3, hipRZ: 0.3, neckX: -0.6 }, f < hit ? "shock" : "horror");
    d1.root.rotation.x = Math.PI / 2;   // face down, head toward the camera (+z), lying along the roof
    placeChar(CH.patch, [X + 2.2, 0, 28.6], -0.25, { shLZ: -0.28, shRZ: 0.28, shLX: 0.1, shRX: 0.1, elL: -0.25, elR: -0.25, waistX: -0.08, neckX: -0.45 }, "shock", 0);
    [["dad3", -3.5, -6, 34, 0.7], ["dad4", 2.8, -20, 41, -0.5], ["dad5", -1, 2, 34, 1.4], ["xd0", 5.5, -34, 50, 0.2], ["xd1", -6, -28, 44, 2.1], ["xd2", 1.5, -40, 54, 0.9], ["xd3", -3, 8, 30, -1.0]]
      .forEach(([k2, dx, z, y0, ry], i) => drop(CH[k2], X + dx, z, y0, 0, i, ry, [0.6 + 0.2 * i, 0.4 - 0.1 * i]));
    H.cam([X + 4.5, 2.6, 41], [X - 2.5, 6.8, 22], 60, [0, 10]);   // 4 Dec: faces above the captions (were under them)
    H.hook([["IT RAINED", "#ffffff"], ["DADS", "#ffd84a"]]);
    return S;
  }
  if (f < 95) { // 2 a dad cannonballs into the fountain and ends up sitting in the water (well inside the wall, clear of the column)
    H.day(); const FX = X - 55, FZ = -108; S.center = [FX, 0, FZ]; S.shadowR = 20; const t = f - 57, land = 8;
    const hx = FX, hz = FZ + 3.95, ry = 0, y = t < land ? 0.98 + 14 * (1 - t / land) ** 1.4 : 0.98;
    placeChar(CH.dad2, [hx, y, hz], ry, t < land ? { shLZ: -2.9, shRZ: 2.9, elL: -0.1, elR: -0.1, hipLX: -0.15, hipRX: 0.12, knL: 0.35, knR: 0.1 }
      : addPose(POSES.idle(f), { shLZ: -2.3 - 0.2 * Math.sin(f * 0.5), shRZ: 2.3 + 0.2 * Math.sin(f * 0.5), elL: -0.5, elR: -0.5, neckX: -0.05 }), t < land ? "shock" : "laugh", blk(4));
    if (t >= land) feet(CH.dad2, 0.98);   // feet on the basin floor, ankles in the water
    P.drops.forEach((d, i) => { const k = (t - land) / 30 - rnd(i, 3) * 0.15; if (k > 0 && k < 0.9) { const a = rnd(i) * Math.PI * 2, v = 1.5 + rnd(i, 1) * 2.0, up = 5 + rnd(i, 2) * 4, yy = 1.3 + up * k - 15 * k * k;
      const px = hx + Math.cos(a) * (1.25 + v * k), pz = hz + Math.sin(a) * (1.25 + v * k), rr = Math.hypot(px - FX, pz - FZ); if ((yy > 1.2 && rr < 4.5) || yy > 1.7) { d.visible = true; d.position.set(px, yy, pz); } } });
    H.cam([FX + 0.6, 4.8, FZ + 16.5], [FX + 0.1, 3.7, FZ + 3.2], 50, [0.8, 14]);
    return S;
  }
  if (f < 129) { // 3 the Boss's umbrella: a dad lands on it, the canopy squashes, BOING, he bounces off
    H.day(undefined, false); S.center = [X - 12, 0, 9.5]; S.shadowR = 20; const t = f - 95, hit = 12;
    placeChar(CH.boss, [X - 12.6, 0.5, 9.5], Math.PI / 2, addPose(POSES.idle(f), { shRX: -0.55, shRZ: 0.22, elR: -1.35, neckX: t < hit ? -0.4 : -0.3 }), t < hit + 2 ? "worried" : "shock", blk(5));
    const u = P.umbB, uy = hold(u, CH.boss, "boss"), q = t >= hit ? Math.exp(-(t - hit) * 0.35) : 0; u.userData.can.scale.y = 1 - 0.45 * q; ACT.push(u);
    const apex = uy + 2.9 + 0.425 * (1 - 0.45 * q), tb = (t - hit) / 30;
    const seat = t < hit ? apex + 0.1 + 12 * (1 - t / hit) ** 1.4 : apex + 0.1 + 15 * tb - 15 * tb * tb;
    placeChar(CH.dad4, [u.position.x - (t < hit ? 0 : 4 * tb), seat - 1.65, u.position.z - (t < hit ? 0 : 9 * tb)], 1.3, addPose(A.bedSit, { shLZ: -1.9, shRZ: 1.9, elL: -0.3, elR: -0.3, neckX: 0.1 }), t < hit ? "shock" : "grin", blk(9));
    if (t >= hit) CH.dad4.root.rotation.x = -2.5 * tb;
    H.cam([X + 1.8, 6.2, 6.0], [X - 12, 5.8, 10], 54, [0.9, 14]);   // 4 Dec: the Boss's face above the captions
    return S;
  }
  if (f < 156) { // 4 the plant again: one dad falls toward Patch's house, holding something
    H.day(); S.center = [X - 28, 0, -110]; S.shadowR = 30; const t = (f - 129) / 30;
    placeChar(CH.patchdad, [X - 28.5, 46 - 9 * t - 10 * t * t, -110], 1.0, { shRX: -3.0, shRZ: 0.2, elR: -0.1, shLZ: -1.8, elL: -0.5, hipLX: 0.3, hipRX: -0.5, knL: 0.5, knR: 0.9, neckX: -0.3 }, "smile");
    H.cam([X - 11, 2.6, -95], [X - 27, 22, -110], 56, [0, 10]);
    return S;
  }
  if (f < 234) { // 5 chalk weather board outside the bakery; Patch points at it
    H.day(); S.center = [X - 13.5, 0, -4]; S.shadowR = 18; const t = f - 156;
    const b = P.board; b.visible = true; b.position.set(X - 12.2, 0.5, -1.4); b.rotation.set(0, Math.PI / 2 - 0.3, 0); ACT.push(b);
    const pt = t > 20 && t < 66; placeChar(CH.patch, [X - 13.0, 0.5, -6.4], Math.PI / 2 - 0.35, addPose(POSES.idle(f), pt ? { shLX: -1.35, shLZ: -0.55, elL: -0.1, neckY: 0.35 } : {}), pt ? "smug" : "smile", blk(7));
    drop(CH.dad3, X - 4, -22, 40, 196, 1, 0.2, [0.6, 0.6]);
    H.cam([X + 2.0, 5.2, -4.4], [X - 13.6, 2.85, -3.5], 60, [0.9, 14]);   // 4 Dec: wider + a bit down: the board's WED DADS line above the captions
    return S;
  }
  if (f < 259) { // 6 MONDAY: cereal pours off Patch's umbrella and piles up on the street
    H.day(); S.center = [X - 13.5, 0, -26]; S.shadowR = 16; const t = (f - 234) / 30;
    placeChar(CH.patch, [X - 13.5, 0.5, -26], 0.15, addPose(POSES.idle(f), { shRX: -0.55, shRZ: 0.22, elR: -1.35, neckX: -0.25 }), "worried", blk(3));
    const u = P.umbY, uy = hold(u, CH.patch, "patch"); ACT.push(u);
    const cx = u.position.x, cz = u.position.z, rimY = uy + 2.9 - 0.425, px = X - 13.5, pz = -26;
    const gy = (x) => (x > X - 8 ? 0.01 : 0.5) + 0.056, ok = (x, z) => x > X - 17.4 && Math.abs(x - (X - 8)) > 0.3 && Math.hypot(x - px, z - pz) > 2.0 && Math.hypot(x - (X - 9.5), z + 26) > 1.0 && Math.hypot(x - cx, z - cz) > 2.35;
    const cer = P.cer, m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < 260; i++) { const r1 = rnd(i), r2 = rnd(i, 1), r3 = rnd(i, 2); let x, y, z, flat;
      if (i < 70) { const a = r1 * Math.PI * 2, dt = t - (r3 * 1.0 - 0.15), at = (rr) => [cx + Math.cos(a) * rr, cz + Math.sin(a) * rr], [lx, lz] = at(3.2);
        const bad = [2.3, 2.75, 3.2].some((rr) => { const [qx, qz] = at(rr); return Math.hypot(qx - px, qz - pz) < 2.0; }) || Math.abs(lx - (X - 8)) < 0.3 || Math.hypot(lx - (X - 9.5), lz + 26) < 1.0;
        if (dt < 0 || bad) { x = 0; y = -50; z = 0; flat = true; }   // not yet: hidden under the world
        else { const r = 2.3 + 0.9 * Math.min(dt, 0.6); x = cx + Math.cos(a) * r; z = cz + Math.sin(a) * r; y = rimY - 15 * dt * dt; flat = false; if (y <= gy(x) + 0.22) { y = gy(x); flat = true; } } }   // spilling off the rim
      else if (i < 220) { let a = r1 * Math.PI * 2, r = 2.6 + Math.sqrt(r2) * 5.2; x = cx + Math.cos(a) * r; z = cz + Math.sin(a) * r;
        if (!ok(x, z)) { x = 0; y = -50; z = 0; flat = true; } else { const dt = t - (r3 * 1.4 - 0.6); y = 22 - 16 * dt; flat = false; if (y <= gy(x) + 0.22) { y = gy(x); flat = true; } } }   // falling everywhere
      else { const a = r1 * Math.PI * 2, r = 1.6 + Math.sqrt(r2) * 3.6; x = px + Math.cos(a) * r; z = pz + Math.sin(a) * r; if (!ok(x, z)) { x = 0; z = 0; y = -50; } else y = gy(x); flat = true; }   // already on the ground
      if (flat) e.set(Math.PI / 2, 0, r1 * 6.28); else e.set(r1 * 6 + f * 0.2, r2 * 6 + f * 0.13, r3 * 6);
      qq.setFromEuler(e); m4.compose(new THREE.Vector3(x, y, z), qq, one); cer.setMatrixAt(i, m4); }
    cer.instanceMatrix.needsUpdate = true; cer.userData.name = "cereal"; ACT.push(cer); cer.visible = true;
    H.cam([X - 10.8, 5.0, -16.6], [X - 12.6, 4.6, -26], 50, [1.0, 10]);
    return S;
  }
  if (f < 294) { // 7 TUESDAY: socks drop onto the parked car and the road, Sam looks at them
    H.day(undefined, false); S.center = [X - 3, 0, 25]; S.shadowR = 20; const t = (f - 259) / 30;
    P.socks.forEach((s, i) => { const sp = P.sockSpots[i]; if (!sp) return; const dt = t - (i < 20 ? -2 : (rnd(i, 9) * 1.1 - 0.1)), y = sp.y + Math.max(0, 18 - 11 * dt);
      s.visible = true; s.position.set(sp.x, y, sp.z); const air = y > sp.y + 2.6;
      if (air) s.rotation.set(f * 0.11 + i, f * 0.07 + i, f * 0.09 + i * 2); else s.rotation.set(0, sp.yaw, Math.PI / 2);
      ACT.push(s); });
    H.cam([X + 2.6, 9.0, 31.5], [X - 3.6, 3.4, 23.4], 46, [0.9, 14]);
    return S;
  }
  if (f < 328) { // 8 "Today... dads.": a dad lands next to Patch, superhero style ("Hey champ!")
    H.day(); S.center = [X - 13, 0, -17.2]; S.shadowR = 16; const t = f - 294, land = 9;
    placeChar(CH.patch, [X - 14.9, 0.5, -17.2], Math.PI / 2 + 0.5, POSES.idle(f), t < land ? "smile" : "smug", blk(6));
    const k = ss(ramp(t, land + 6, land + 16));
    const yd = t < land ? 0.5 + 14 * (1 - t / land) ** 2 : 0.5 - 0.9 * (1 - k);
    placeChar(CH.dad1, [X - 11.0, yd, -17.2], -Math.PI / 2 - 0.5, t < land ? flail(f) : addPose({ hipLX: -1.1 * (1 - k), hipRX: -1.1 * (1 - k), knL: 1.7 * (1 - k), knR: 1.7 * (1 - k), anL: -0.6 * (1 - k), anR: -0.6 * (1 - k), shLX: -0.5 * (1 - k), shRZ: 0.9 * (1 - k), waistX: 0.45 * (1 - k) }, k > 0.5 ? POSES.wave(f) : {}), t < land ? "shock" : "grin", blk(2));
    if (t >= land) feet(CH.dad1, 0.5);
    for (let i = 0; i < 0; i++) { const s = P.dust[i], kk = t - land; if (kk >= 0 && kk < 16) { s.visible = true; const a = i * 1.05; s.position.set(X - 11 + Math.cos(a) * (0.8 + kk * 0.12), 0.9, -17.2 + Math.sin(a) * (0.8 + kk * 0.12)); s.scale.setScalar(0.5 + kk * 0.04); s.material.color.set("#d9d2c4"); s.material.opacity = 0.6 * (1 - kk / 16); } }
    if (t > land + 4) bubble(0, CH.dad1, "Hey champ!", 7.0);
    H.cam([X - 13.0, 5.6, -29.8], [X - 13.0, 4.3, -17.2], 50, [0.9, 13]);
    return S;
  }
  if (f < 359) { // 9 "They landed everywhere.": high wide shot, dads standing all over the sidewalk and road, looking up where they came from
    H.day(undefined, false); S.center = [X - 10, 0, -15]; S.shadowR = 28;
    placeChar(CH.dad2, [X - 11.54, 0.5, -4.64], 0.2, addPose(POSES.idle(f), addPose(POSES.wave(f), { neckX: -0.3 })), "grin", blk(1));
    placeChar(CH.dad3, [X - 6.51, 0, -7.25], -0.25, addPose(POSES.idle(f), { shLX: -0.4, shRX: -0.4, shLZ: 0.35, shRZ: -0.35, elL: -1.3 - 0.3 * Math.sin(f * 0.6), elR: -1.3 - 0.3 * Math.sin(f * 0.6 + 2), neckX: 0.25 }), "worried", blk(3));   // dusting off
    placeChar(CH.dad5, [X - 11.86, 0.5, -11.65], 0.35, addPose(POSES.idle(f + 9), { shRX: -2.6, shRZ: -0.4, elR: -1.4, neckX: -0.45 }), "worried", blk(8));   // scratching his head, looking up
    placeChar(CH.dad4, [X - 6.6, 0, -15.22], -0.1, addPose(POSES.idle(f), { shLZ: -2.6, shRZ: 2.6, elL: -0.4, elR: -0.4, waistX: -0.12, neckX: -0.3 }), "laugh", blk(4));   // stretching
    placeChar(CH.xd5, [X - 14.52, 0.5, -21.41], 0.3, addPose(POSES.idle(f + 30), { neckX: -0.35 }), "smile", blk(11));
    H.cam([X - 8, 17, 4], [X - 10, 0, -13], 50, [0.8, 22]);
    return S;
  }
  if (f < 373) { // 10 "Grilling."
    H.day(); S.center = [X - 13, 0, -31]; S.shadowR = 14;
    const g = P.grill; g.visible = true; g.position.set(X - 11.6, 0.5, -31.2); g.rotation.set(0, 0, 0); ACT.push(g);
    P.smoke.forEach((s, i) => { const k = ((f * 0.04 + i / 7) % 1); s.position.set(0.3 * Math.sin(i * 2 + f * 0.05), 3.4 + k * 5, 0.2 * Math.cos(i * 3)); s.scale.setScalar(0.4 + k * 1.1); s.material.opacity = 0.45 * (1 - k); });
    P.spat.visible = true; const fl = Math.sin(f * 0.35);
    placeChar(CH.dad5, [X - 14.2, 0.5, -31.2], Math.PI / 2, addPose(POSES.idle(f), { shRX: -0.95 - 0.3 * fl, shRZ: -0.1, elR: -0.8, shLX: -0.5, elL: -1.2, shLZ: 0.2, neckX: 0.2 }), "grin", blk(2));
    H.cam([X - 5.0, 5.4, -24.0], [X - 12.8, 4.0, -31.2], 50, [0.9, 12]);
    return S;
  }
  if (f < 402) { // 11 "Fixing stuff.": a dad up a ladder fixing a lamp post nobody asked him to
    H.day(undefined, false); S.center = [X - 9.5, 0, 5]; S.shadowR = 16;
    const l = P.ladder; l.visible = true; l.position.set(X - 9.6, 0.5, 7.3); l.rotation.set(-0.27, 0, 0); ACT.push(l);
    P.wrench.visible = true; const w = Math.sin(f * 0.5);
    placeChar(CH.dad4, [X - 9.6, 4.75, 6.65], Math.PI, addPose({ shRX: -2.55 + 0.15 * w, shRZ: 0.15, elR: -0.5, shLX: -1.6, elL: -0.3, shLZ: 0.05, neckX: -0.45, hipLX: -0.25, knL: 0.5 }, {}), "smug", blk(5));
    P.sparks.forEach((s, i) => { const k = ((f * 0.07 + i * 0.1) % 1); if (Math.sin(f * 0.5 + i) > -0.2) { s.visible = true; s.position.set(X - 9.5 + Math.cos(i * 2.1) * (0.4 + k * 1.6), 11.8 - k * 3 + 1.2 * Math.sin(k * 3), 4.6 + Math.sin(i * 2.1) * (0.4 + k * 1.2)); } });
    placeChar(CH.sam, [X - 13.8, 0.5, 11.5], 2.6, addPose(POSES.idle(f), { neckX: -0.35 }), "worried", blk(9));
    H.cam([X + 1.5, 6.0, 12.0], [X - 9.8, 7.8, 6.0], 50, [0.9, 14]);
    return S;
  }
  if (f < 442) { // 12 "Telling the worst jokes.": Ava "Can you put my shoes on?" Dad "I don't think they'll fit me."
    H.day(); S.center = [X - 13, 0, -17.2]; S.shadowR = 16; const t = f - 402, groan = t > 28;
    placeChar(CH.ava, [X - 14.9, 0.5, -17.2], Math.PI / 2 - 0.5, groan ? addPose(POSES.idle(f), POSES.facepalm()) : POSES.idle(f), groan ? "angry" : "smile", blk(4));
    placeChar(CH.dad2, [X - 11.2, 0.5, -17.2], -Math.PI / 2 + 0.5, addPose(POSES.idle(f), t > 16 ? { shRZ: 1.2, elR: -1.4, shRX: -0.4 } : {}), t > 16 ? "laugh" : "smile", blk(7));
    if (t < 17) bubble(0, CH.ava, "Put my shoes on?", 6.6, -1); else bubble(1, CH.dad2, "They won't fit me.", 7.2, 1);
    H.cam([X - 11.4, 5.8, -5.5], [X - 13.05, 4.7, -17.2], 50, [0.9, 13]);
    return S;
  }
  if (f < 493) { // 13 "Every kid in town grabbed one.": Ava + dad with her backpack, Sam on a dad's shoulders
    H.day(undefined, false); const z = -146 + (f - 442) * 0.28; S.center = [X, 0, z]; S.shadowR = 22; const ph = (f - 442) * 0.2;
    placeChar(CH.ava, [X - 6.25, 0, z], 0, addPose(POSES.walk(ph), { shRZ: 0.55, shRX: -0.1, elR: -0.1 }), "laugh", blk(3));
    P.bag.visible = true; placeChar(CH.dad2, [X - 1.6, 0, z], 0, addPose(POSES.walk(ph + 0.4), { shLZ: -0.5, shLX: -0.1, elL: -0.1 }), "grin", blk(6));
    placeChar(CH.dad3, [X + 3.4, 0, z], 0, addPose(POSES.walk(ph + 1.1, 0.8), { shLX: -2.4, shRX: -2.4, shLZ: -0.25, shRZ: 0.25, elL: -0.6, elR: -0.6 }), "laugh", blk(9));
    placeChar(CH.sam, [X + 3.4, 3.4, z - 0.8], 0, { hipLX: -1.25, hipRX: -1.25, hipLZ: -0.62, hipRZ: 0.62, knL: 1.3, knR: 1.3, shLZ: -2.5, shRZ: 2.5, elL: -0.3, elR: -0.3 }, "laugh", blk(12));
    H.cam([X - 0.6, 6.0, z + 27], [X - 0.6, 5.6, z], 50, [0.9, 30]);
    return S;
  }
  if (f < 544) { // 14 "Except me. I don't have a dad.": Patch alone in his room under the window, dads falling outside
    H.bedroom(); S.look = "room"; const t = f - 493;
    P.sky.visible = true; daySky(f, 7);
    placeChar(CH.patch, [RX - 7, -1.62, -11.9], 0, addPose(A.bedSit, { hipLX: -0.08, hipRX: -0.08, neckX: 0.12, shLX: -0.9, shRX: -0.9, elL: -1.2, elR: -1.2 }), "sad", blk(5));
    S.sunFrom = [10, 40, 60]; H.cam([RX - 6.2, 2.0, -0.8], [RX - 7, 3.85, -12], 56, [1.0, 13]);   // 4 Dec: low, face above the captions
    return S;
  }
  if (f < 593) { // 15 "Then one fell through my roof.": crash through the ceiling onto the bed (physics debris + the dad)
    H.bedroom(); S.look = "room"; S.center = [RX + 5, 0, -5]; const t = f - 544, hit = 31; // impact f575
    P.sky.visible = true; daySky(f, 7);
    if (t >= 18) P.hole.visible = true;
    const pd = CH.patchdad; placeChar(pd, [RX + 9.6, 22.5, -3.6], 0.15, { shRX: -1.6, shRZ: 0.1, elR: -0.1, shLZ: -1.2, elL: -0.4, hipLX: 0.2, knL: 0.3 }, t < hit ? "shock" : "smile", 0); pd.root.rotation.x = -Math.PI / 2;
    { const tt = Math.max(0, f - 559) / 30, yy = 22.5 - 30 * tt - 15 * tt * tt; pd.root.position.y = yy > 2.85 ? yy : 2.85 + 0.6 * Math.abs(Math.sin((f - 575) * 0.35)) * Math.exp(-(f - 575) * 0.25); pd.root.position.z = -3.4; pd.root.visible = f >= 559; }
    const bodies = [];
    P.debris.forEach((d, i) => { d.visible = t >= 25; d.position.set(RX + 9.5 + Math.cos(i * 2.4) * (1 + (i % 3)), 17.3 + (i % 4) * 0.3, -6.2 + Math.sin(i * 2.4) * (1.2 + (i % 3))); d.rotation.set(i, i * 0.7, i * 1.3);
      bodies.push({ obj: d, mass: 0.4, vel: [Math.cos(i * 2.4) * 2, -8 - (i % 3) * 3, Math.sin(i * 2.4) * 2], spin: [i % 5, 2, (i % 3) - 1], start: 0.64 + (i % 4) * 0.03, bounce: 0.3, friction: 0.6 }); });
    S.physics = { id: "roofCrash", ground: 0, colliders: P.bedCol, bodies }; S.pt = t / 30;
    for (let i = 0; i < 0; i++) { const s = P.dust[i], k = t - hit + i * 0.4; if (k >= 0 && k < 40) { s.visible = true; const a = i * 0.7; s.position.set(RX + 9.5 + Math.cos(a) * (1.2 + k * 0.12), 3.2 + (i % 3) * 1.4 + k * 0.05, -6.2 + Math.sin(a) * (1.2 + k * 0.1)); s.scale.setScalar(0.8 + k * 0.06); s.material.color.set("#e6dccb"); s.material.opacity = 0.55 * (1 - k / 40); } }
    const jump = t >= hit ? Math.max(0, Math.sin(Math.min(Math.PI, (t - hit) * 0.35))) * 0.9 : 0;
    placeChar(CH.patch, [RX + 3.0, jump, -1.2], 0.55, t < hit - 4 ? addPose(POSES.idle(f), { neckX: -0.3, neckY: 0.3 }) : POSES.shock(), t < hit - 4 ? "worried" : "shock", blk(6));
    S.sunFrom = [10, 40, 60]; H.cam([RX - 3.2, 2.4, 9.5], [RX + 6.6, 7.2, -6], 58, [0, 10]);   // 4 Dec: low, face + hole above the captions
    return S;
  }
  // the dad, resting on the bed after the crash (shots 16-17)
  const pdPose = (arm) => ({ shRX: -1.55 * arm - 0.1, shRZ: 0.05, elR: -0.15, shLZ: -0.25, elL: -0.3, neckX: 0.0 });
  H.bedroom(); S.look = "room"; S.center = [RX + 6, 0, -5]; S.sunFrom = [10, 40, 60]; P.hole.visible = true;
  P.debris.forEach((d, i) => { d.visible = true; d.position.set(RX + 9.5 + Math.cos(i * 2.4) * (2 + (i % 3) * 1.4), i % 2 ? 2.17 : 0.17, -6.2 + Math.sin(i * 2.4) * (2.2 + (i % 3) * 1.3)); d.rotation.set(0, i * 0.7, 0); });
  if (f < 633) { // 16 "He was holding milk.": close on the milk carton in his raised hand
    const pd = CH.patchdad; placeChar(pd, [RX + 9.5, 2.85, -3.4], 0, pdPose(1), "smile", blk(3)); pd.root.rotation.x = -Math.PI / 2;
    H.cam([RX + 12.0, 12.8, -2.0], [RX + 10.4, 4.6, -7.2], 42, [0.6, 9]);   // 4 Dec: face above the captions
    return S;
  }
  // 17 DAD: "Sorry I'm late, kiddo... The line was long." He sits up, holds out his hand; Patch stares, then smiles. End card in the last second.
  const t = f - 633, talking = f >= 633 && f <= 716 && !(f > 676 && f < 682);
  placeChar(CH.patchdad, [RX + 6.4, 0, -2.6], -Math.PI / 2 - 0.5, addPose(POSES.sit(), t > 52 ? { shRX: -1.25, shRZ: 0.2, elR: -0.2, neckX: 0.05 } : { shLX: -1.25, shLZ: -0.25, elL: -0.15, shRX: -0.3, elR: -0.4, neckX: 0.1 }), "smile", blk(5), talking ? talk(f) : null);
  if (t > 52) { P.milk.visible = false; } else { P.milk.visible = true; }
  const smile = f >= 704;
  placeChar(CH.patch, [RX + 2.6, 0, -2.6], Math.PI / 2 + 0.75, addPose(POSES.idle(f), smile ? {} : { neckX: 0.05 }), smile ? "smile" : t < 30 ? "shock" : "worried", blk(8));
  P.fwall.visible = true; H.cam([RX + 4.9, 8.2, -14.0], [RX + 4.6, 3.9, -2.6], 54, [0.9, 14]);
  if (f >= END - 30) H.card("WHAT RAINS", "TOMORROW?", END - 30);
  return S;
}

function lookCheck(f, A) { // 2000-2004: the dad looks the owner approved (kept for reference)
  const { CH, POSES, addPose, placeChar } = A, S = { look: "day", ov: [], sunFrom: [-35, 50, 40] }, SX = A.SX;
  for (const c of Object.values(CH)) c.root.visible = false;
  const v = f - 2000, grp = v % 2 === 0 && v < 4 ? [["dad1", "grin"], ["dad2", "smile"], ["dad3", "laugh"]] : [["dad4", "smug"], ["dad5", "grin"], ["patchdad", "smile"]];
  const close = v === 4, back = v === 2 || v === 3, n = grp.length;
  if (close) { placeChar(CH.patchdad, [SX + 2.2, 0, -10], -0.35, POSES.idle(0), "smile"); placeChar(CH.patch, [SX - 2.2, 0, -10], 0.35, POSES.idle(5), "shock");
    S.cam = { pos: [SX, 5.4, 8], look: [SX, 4.6, -10], fov: 30 }; S.studio = true; S.center = [SX, 0, -10]; S.shadowR = 20; S.hemiI = 0.22; S.dof = [0, 10]; return S; }
  grp.forEach(([k, e], i) => placeChar(CH[k], [SX + (i - (n - 1) / 2) * 5.6, 0, -10], back ? Math.PI * 0.8 : 0.1 - 0.06 * i, k === "dad1" ? addPose(POSES.idle(0), POSES.wave(3)) : POSES.idle(i * 9), e));
  S.cam = { pos: [SX, 5.0, n === 3 ? 34 : 42], look: [SX, 3.7, -10], fov: 32 }; S.studio = true; S.center = [SX, 0, -10]; S.shadowR = 30; S.hemiI = 0.22; S.dof = [0, 10];
  return S;
}
