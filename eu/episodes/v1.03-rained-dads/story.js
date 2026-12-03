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
  const umbrella = (col) => { const g = new THREE.Group();
    const can = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.1, 8, 1, true), M(col, { side: THREE.DoubleSide, roughness: 0.6 })); can.position.y = 4.0; can.castShadow = true; g.add(can); g.userData.can = can;
    cyl(g, 0.07, 0.07, 4.4, "#2a2d36", 0, 2.2, 0, 8); cyl(g, 0.08, 0.08, 0.5, "#2a2d36", 0, 4.6, 0, 8); cyl(g, 0.12, 0.12, 0.5, "#7a4a2a", 0, 0.1, 0, 8);
    return reg(g); };
  P.umbY = umbrella("#ffd84a"); P.umbB = umbrella("#1d1e24"); scene.add(P.umbY, P.umbB);
  // cereal rings (instanced) + socks
  const cer = new THREE.InstancedMesh(new THREE.TorusGeometry(0.2, 0.085, 6, 12), M("#ffffff", { roughness: 0.7 }), 220);
  const cc = ["#ffcf3a", "#ff7a2f", "#ff5c8a", "#7fd04a", "#9b7bff", "#ffef8a"].map((c) => new THREE.Color(c));
  for (let i = 0; i < 220; i++) cer.setColorAt(i, cc[i % 6]); cer.castShadow = true; cer.frustumCulled = false; P.cer = reg(cer); scene.add(cer);
  P.socks = []; const sc = [["#ffffff", "#e2453c"], ["#2f6fd6", "#ffffff"], ["#7fd04a", "#2a2d36"], ["#ff8a3d", "#ffffff"], ["#9b7bff", "#ffd84a"], ["#e8e2d4", "#2f6fd6"]];
  for (let i = 0; i < 46; i++) { const g = new THREE.Group(), [a, b] = sc[i % 6], ma = M(a, { roughness: 0.9 }), mb = M(b, { roughness: 0.9 });
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 1.7, 14), ma); leg.position.y = 0.85; g.add(leg);
    for (const y of [1.25, 1.5]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.365, 0.365, 0.12, 14), mb); st.position.y = y; g.add(st); }
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.07, 6, 14), mb); cuff.rotation.x = Math.PI / 2; cuff.position.y = 1.72; g.add(cuff);
    const heel = new THREE.Mesh(new THREE.SphereGeometry(0.37, 12, 10), mb); heel.position.set(0, 0, -0.02); g.add(heel);
    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.9, 6, 12), ma); foot.rotation.x = Math.PI / 2; foot.position.set(0, -0.05, 0.6); g.add(foot);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), mb); toe.scale.set(1, 0.95, 0.8); toe.position.set(0, -0.05, 1.12); g.add(toe);
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); P.socks.push(reg(g)); scene.add(g); }
  // grill + smoke + spatula
  const grill = new THREE.Group(); const bowl = new THREE.Mesh(new THREE.SphereGeometry(1.15, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M("#1d1e24", { roughness: 0.4, side: THREE.DoubleSide }));
  bowl.position.y = 3.1; bowl.castShadow = true; grill.add(bowl); cyl(grill, 1.12, 1.12, 0.06, "#6e737d", 0, 3.08, 0, 20);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; const l = cyl(grill, 0.07, 0.07, 2.4, "#2a2d36", Math.cos(a) * 0.7, 1.2, Math.sin(a) * 0.7, 6); l.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25); }
  for (const [x, z] of [[-0.45, -0.3], [0.4, -0.2], [0, 0.45]]) cyl(grill, 0.36, 0.36, 0.16, "#6b3a1e", x, 3.2, z, 14);
  P.smoke = []; for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), M("#e8e8ec", { transparent: true, opacity: 0.5, depthWrite: false })); grill.add(s); P.smoke.push(s); }
  P.grill = reg(grill); scene.add(grill);
  const spat = new THREE.Group(); box(spat, 0.08, 1.4, 0.08, "#7a4a2a", 0, -0.5, 0); box(spat, 0.5, 0.05, 0.6, "#c9ccd2", 0, -1.25, 0.15); spat.position.set(0, -0.3, 0.15); P.spat = spat; spat.visible = false; CH.dad5.R.wr.add(spat);
  // ladder + wrench + sparks
  const lad = new THREE.Group(); for (const x of [-0.75, 0.75]) box(lad, 0.18, 11.6, 0.22, "#c9ccd2", x, 5.8, 0); for (let k = 0; k < 10; k++) box(lad, 1.5, 0.12, 0.16, "#aeb3bb", 0, 0.9 + k * 1.1, 0);
  P.ladder = reg(lad); scene.add(lad);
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
  P.board = reg(board); scene.add(board);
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
  const X = A.SX, RX = A.SHOW.RX;
  P.carCol = [inv(6, 2.9, 11.5, X - 4, 1.45, 24), inv(5.2, 4.6, 6.2, X - 4, 2.3, 23.4)];
  P.bedCol = [inv(7.2, 2.0, 11.9, RX + 9.5, 1.0, -6.2)];
  scene.traverse((o) => { if (o.userData.kind === "car" && Math.abs(o.position.x - (X - 4)) < 0.1 && Math.abs(o.position.z - 24) < 0.1) P.car = o; });
  // speech bubbles (screen space)
  P.bub = [0, 1].map(() => { const c = canvasTex(1024, 300); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.293), new THREE.MeshBasicMaterial({ map: c.tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
    m.renderOrder = 998; m.userData.P = c; W.ui.add(m); return reg(m); });
  P.all = all; P.built = true;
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
  for (const c of Object.values(CH)) c.root.rotation.z = 0;
  const drop = (c, x, z, y0, f0, k = 0, ry = 0, spin = [0, 0]) => { const t = (f - f0) / 30, y = y0 - 6 * t - 15 * t * t;
    placeChar(c, [x, y, z], ry, flail(f, k), "shock"); c.root.rotation.x = spin[0] * t; c.root.rotation.z = spin[1] * t; return y; };
  const bubble = (i, c, text, up = 7.2, tail = 0) => { const m = P.bub[i]; paintBubble(m, text, tail);
    S.ov.push(() => { A.camera.updateMatrixWorld(); const v = new THREE.Vector3(c.root.position.x, c.root.position.y + up, c.root.position.z).project(A.camera); A.overlay(m, Math.max(-0.45, Math.min(0.45, v.x - tail * 0.12)), Math.min(0.5, v.y + 0.07), 0.075); }); };
  const blk = H.blink;

  if (f < 57) { // 1 FRAME 0: a dad head-first onto the parked car, Patch in front looking up, dads in the sky, Patch's dad (milk) high up = the plant
    H.day([30, 55, 60], false); S.center = [X - 2, 0, 24]; S.shadowR = 22;
    const hit = 5, d1 = CH.dad1, stuck = f >= hit, kick = Math.sin(f * 0.75);
    const yd = stuck ? 4.15 + 5.3 - 1.0 + 0.25 * Math.exp(-(f - hit) * 0.3) * Math.cos((f - hit) * 1.2) : 4.15 + 5.3 + 0.2 + 4.2 * (1 - f / hit) ** 1.6;
    placeChar(d1, [X - 4.3, yd, 23.4], 0.5, stuck ? { hipLX: 0.5 * kick, hipRX: -0.5 * kick, knL: 0.5 + 0.4 * kick, knR: 0.5 - 0.4 * kick, shLZ: -0.25, shRZ: 0.25 } : addPose(flail(f), { shLZ: -2.9, shRZ: 2.9, elL: -0.1, elR: -0.1 }), "shock"); d1.root.rotation.x = Math.PI - (stuck ? 0.08 : 0.25);
    if (P.car) { const k = Math.max(0, Math.min(1, (f - hit + 1) / 2)); P.car.scale.set(1, 1 - 0.08 * k + 0.03 * k * Math.sin(Math.max(0, f - hit) * 0.9) * Math.exp(-Math.max(0, f - hit) * 0.15), 1); }
    for (let i = 0; i < 0; i++) { const s = P.dust[i], kk = f - hit; if (kk >= 0 && kk < 18) { s.visible = true; const a = i * 1.05; s.position.set(X - 4.3 + Math.cos(a) * (0.8 + kk * 0.14), 4.6, 23.4 + Math.sin(a) * (0.8 + kk * 0.14)); s.scale.setScalar(0.45 + kk * 0.04); s.material.color.set("#d9d2c4"); s.material.opacity = 0.6 * (1 - kk / 18); } }
    placeChar(CH.patch, [X + 3.9, 0, 23.6], 0.76, { shLZ: -0.28, shRZ: 0.28, shLX: 0.1, shRX: 0.1, elL: -0.25, elR: -0.25, waistX: -0.08, neckX: -0.45, neckY: -0.45 }, "shock", 0);
    drop(CH.dad3, X - 17.4, 19.8, 23, 0, 1, -0.6, [1.2, 0.4]); drop(CH.dad4, X - 5.3, 15.7, 14, 2, 2, 0.4, [-0.8, 1]); drop(CH.dad5, X - 19.5, 13.8, 31, -2, 3, 1.1, [0.5, -0.9]);
    drop(CH.xd0, X - 18.3, 2.7, 36, 0, 4, 0, [1, 0.3]); drop(CH.xd1, X - 17.4, 23.5, 27, 4, 5, 2, [-0.6, 0.6]); drop(CH.xd2, X - 33.3, 16.7, 42, -4, 6, 0.8, [0.4, 1.1]);
    placeChar(CH.patchdad, [X - 8.4, 19.5 - 0.08 * f, 13.0], 0.9, { shRX: -3.0, shRZ: 0.25, elR: -0.1, shLZ: -1.6, elL: -0.4, hipLX: 0.3, hipRX: -0.4, knL: 0.5, knR: 0.8 }, "smile");
    H.cam([X + 11, 2.4, 31], [X - 3, 9.4, 22], 56, [0, 10]);
    H.hook([["IT RAINED", "#ffffff"], ["DADS", "#ffd84a"]]);
    return S;
  }
  if (f < 95) { // 2 a dad splashes head-first into the fountain, legs kicking
    H.day(); const FX = X - 55, FZ = -108; S.center = [FX, 0, FZ]; S.shadowR = 20; const t = f - 57;
    const y = t < 8 ? 14 - 1.5 * t : 2.9; placeChar(CH.dad2, [FX + 0.6, y, FZ + 2.3], 1.5, t < 8 ? { shLZ: -3.0, shRZ: 3.0, elL: 0, elR: 0, shLX: 0.1, shRX: 0.1, hipLX: 0.15, hipRX: -0.15 } : { hipLX: 0.45 * Math.sin(f * 0.7), hipRX: -0.45 * Math.sin(f * 0.7), knL: 0.6 + 0.4 * Math.sin(f * 0.7), knR: 0.6 - 0.4 * Math.sin(f * 0.7), shLZ: -0.4, shRZ: 0.4 }, "shock");
    CH.dad2.root.rotation.x = Math.PI;
    P.drops.forEach((d, i) => { const k = (t - 8) / 30 - rnd(i, 3) * 0.15; if (k > 0 && k < 0.9) { const a = rnd(i) * Math.PI * 2, v = 2.5 + rnd(i, 1) * 3.5, up = 9 + rnd(i, 2) * 7, yy = 1.6 + up * k - 15 * k * k;
      if (yy > 1.1) { d.visible = true; d.position.set(FX + 0.6 + Math.cos(a) * v * k, yy, FZ + 2.3 + Math.sin(a) * v * k); } } });
    drop(CH.dad3, FX - 9, FZ - 12, 26, 60, 1, 0.3, [0.6, 0.5]); drop(CH.xd3, FX + 8, FZ - 20, 34, 52, 2, -0.5, [-0.5, 0.8]);
    H.cam([FX + 0.8, 5.4, FZ + 17], [FX + 1.2, 3.6, FZ + 2], 50, [0.8, 14]);
    return S;
  }
  if (f < 129) { // 3 the Boss opens his umbrella; a dad lands in it and it flips into a bowl
    H.day(undefined, false); S.center = [X - 12, 0, 9.5]; S.shadowR = 20; const t = f - 95, hit = 12;
    placeChar(CH.boss, [X - 12.6, 0.5, 9.5], Math.PI / 2, addPose(POSES.idle(f), { shRX: -0.95, shRZ: -0.05, elR: -0.9, neckX: t < hit ? -0.35 : -0.2 }), t < hit ? "worried" : "shock", blk(5));
    const u = P.umbB; u.visible = true; u.position.set(X - 11.1, 1.5, 10.25); u.rotation.set(0, 0, 0);
    if (t >= hit) { const k = ss(ramp(t, hit, hit + 3)); u.userData.can.scale.y = 1 - 2 * k; }
    const sy = t < hit ? 16 - 0.6 * t - 0.045 * t * t : 4.15 + 1.5 * 0.4 + 0.15 * Math.sin((t - hit) * 0.7) * Math.exp(-(t - hit) * 0.2);
    placeChar(CH.dad4, [X - 11.1, sy, 10.25], 1.3, t < hit ? flail(f) : addPose(POSES.sit(), { shLZ: -1.9, shRZ: 1.9, elL: -0.3, elR: -0.3, neckX: 0.1 }), t < hit ? "shock" : "grin", blk(9));
    drop(CH.dad1, X - 20, -8, 30, 92, 1, 0.5, [0.4, 0.6]);
    H.cam([X + 1.8, 6.2, 6.0], [X - 12, 7.0, 10], 50, [0.9, 14]);
    return S;
  }
  if (f < 156) { // 4 the plant again: one dad falls toward Patch's house, holding something
    H.day(); S.center = [X - 28, 0, -110]; S.shadowR = 30; const t = (f - 129) / 30;
    placeChar(CH.patchdad, [X - 28.5, 38 - 9 * t - 10 * t * t, -110], 1.0, { shRX: -3.0, shRZ: 0.2, elR: -0.1, shLZ: -1.8, elL: -0.5, hipLX: 0.3, hipRX: -0.5, knL: 0.5, knR: 0.9, neckX: -0.3 }, "smile");
    drop(CH.dad2, X - 46, -126, 40, 120, 2, 0.3, [0.5, 0.4]); drop(CH.xd4, X - 14, -132, 44, 126, 3, -0.4, [-0.4, 0.7]);
    H.cam([X - 11, 2.6, -95], [X - 27, 22, -110], 56, [0, 10]);
    return S;
  }
  if (f < 234) { // 5 chalk weather board outside the bakery; Patch points at it
    H.day(); S.center = [X - 13.5, 0, -4]; S.shadowR = 18; const t = f - 156;
    const b = P.board; b.visible = true; b.position.set(X - 14.4, 0.5, -1.4); b.rotation.set(0, Math.PI / 2 - 0.3, 0);
    const pt = t > 20 && t < 66; placeChar(CH.patch, [X - 13.0, 0.5, -6.4], Math.PI / 2 - 0.35, addPose(POSES.idle(f), pt ? { shLX: -1.35, shLZ: -0.55, elL: -0.1, neckY: 0.35 } : {}), pt ? "smug" : "smile", blk(7));
    drop(CH.dad3, X - 5, -22, 30, 196, 1, 0.2, [0.6, 0.6]);
    H.cam([X + 2.0, 5.2, -4.4], [X - 13.6, 3.9, -3.9], 50, [0.9, 14]);
    return S;
  }
  if (f < 259) { // 6 MONDAY: cereal pours off Patch's umbrella
    H.day(); S.center = [X - 13.5, 0, -26]; S.shadowR = 16; const t = f - 234;
    placeChar(CH.patch, [X - 13.5, 0.5, -26], 0.15, addPose(POSES.idle(f), { shRX: -1.5, shRZ: -0.1, elR: -0.9, neckX: -0.25 }), "worried", blk(3));
    const u = P.umbY; u.visible = true; u.position.set(X - 12.55, 3.2, -24.7); u.rotation.set(0.05, 0, -0.05);
    const cer = P.cer, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), cx = X - 12.55, cz = -24.7;
    for (let i = 0; i < 220; i++) { let x, y, z; const r1 = rnd(i), r2 = rnd(i, 1), r3 = rnd(i, 2), sp = 0.7 + rnd(i, 3) * 0.6;
      if (i < 70) { const a = r1 * Math.PI * 2, r = 2.6 + r2 * 0.5, ph = ((f * 0.06 * sp + r3) % 1); x = cx + Math.cos(a) * (r + ph * 0.6); z = cz + Math.sin(a) * (r + ph * 0.6); y = 6.9 - ph * ph * 6.5; }   // spilling off the rim
      else if (i < 175) { const a = r1 * Math.PI * 2, r = 3.3 + Math.sqrt(r2) * 4.2; x = cx + Math.cos(a) * r; z = cz + Math.sin(a) * r; y = 24 - ((f * 0.5 * sp + r3 * 24) % 24); }   // falling everywhere
      else { const a = r1 * Math.PI * 2, r = 2.4 + Math.sqrt(r2) * 3.4; x = cx + Math.cos(a) * r; z = cz + Math.sin(a) * r; y = 0.58; }   // pile on the sidewalk
      if (y < 0.58) y = 0.58; const spin = i < 175 && y > 0.6 ? f * (0.1 + 0.2 * r2) : 0; e.set(r1 * 6 + spin, r2 * 6 + spin * 0.7, r3 * 6); q.setFromEuler(e); m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 1, 1)); cer.setMatrixAt(i, m4); }
    cer.instanceMatrix.needsUpdate = true; cer.visible = true;
    H.cam([X - 10.8, 5.0, -16.6], [X - 12.6, 4.6, -26], 50, [1.0, 10]);
    return S;
  }
  if (f < 294) { // 7 TUESDAY: socks piled on the parked car; Sam holds one up
    H.day(undefined, false); S.center = [X - 3, 0, 25]; S.shadowR = 20; const t = f - 259;
    P.socks.forEach((s, i) => { s.visible = true; const h = rnd(i, 5), h2 = rnd(i, 6), lie = i < 34;
      if (i < 12) s.position.set(X - 4 + (h - 0.5) * 3.8, 4.85, 23.4 + (h2 - 0.5) * 4.6);
      else if (i < 20) s.position.set(X - 4 + (h - 0.5) * 4.6, 3.15, 28.3 + (h2 - 0.5) * 1.6);
      else if (i < 34) { const sd = i % 2 ? 1 : -1, k = (i - 20) >> 1, zz = 24 + (k - 3) * 2.6 + (h2 - 0.5) * 0.6, nearSam = sd > 0 && Math.abs(zz - 26.4) < 2.6; s.position.set(X - 4 + sd * (4.6 + h * 3) + (nearSam ? 6 : 0), 0.36, zz); }
      else { let x = X - 4 + (h - 0.5) * 14, z = 24 + (rnd(i, 8) - 0.5) * 14; if (Math.abs(x - (X + 2.6)) < 1.8 && Math.abs(z - 26.4) < 1.8) x -= 3.6;
        const dx = Math.abs(x - (X - 4)), cab = dx < 2.5 && Math.abs(z - 23.4) < 3.0, body = dx < 2.9 && Math.abs(z - 24) < 5.7, floor = cab ? 4.85 : body ? 3.15 : 0.36;
        const y = 22 - ((f * (0.35 + 0.3 * rnd(i, 7)) + h2 * 22) % 22); s.position.set(x, Math.max(y, floor), z); s.userData.landed = y <= floor; }
      const flat = lie || s.userData.landed; s.rotation.set(flat ? Math.PI / 2 : f * (0.08 + 0.1 * h) + i, flat ? Math.PI / 2 + (h2 - 0.5) * 0.8 : h2 * 6.3, flat ? 0 : f * 0.07 * (1 + h)); });
    placeChar(CH.sam, [X + 2.6, 0, 26.4], 1.25, addPose(POSES.idle(f), { shLX: -1.45, shLZ: 0.25, elL: -0.05, neckY: -0.35 }), "worried", blk(4));
    H.cam([X + 9.5, 5.0, 35.5], [X - 2.0, 3.6, 24.6], 50, [0.9, 14]);
    return S;
  }
  if (f < 328) { // 8 "Today... dads.": a dad lands next to Patch, superhero style ("Hey champ!")
    H.day(); S.center = [X - 13, 0, -17.2]; S.shadowR = 16; const t = f - 294, land = 9;
    placeChar(CH.patch, [X - 14.9, 0.5, -17.2], Math.PI / 2 + 0.5, POSES.idle(f), t < land ? "smile" : "smug", blk(6));
    const k = ss(ramp(t, land + 6, land + 16));
    const yd = t < land ? 0.5 + 14 * (1 - t / land) ** 2 : 0.5 - 0.9 * (1 - k);
    placeChar(CH.dad1, [X - 11.0, yd, -17.2], -Math.PI / 2 - 0.5, t < land ? flail(f) : addPose({ hipLX: -1.2 * (1 - k), hipRX: -0.3 * (1 - k), knL: 1.6 * (1 - k), knR: 0.9 * (1 - k), anL: -0.4 * (1 - k), shLX: -0.5 * (1 - k), shRZ: 0.9 * (1 - k), waistX: 0.35 * (1 - k) }, k > 0.5 ? POSES.wave(f) : {}), t < land ? "shock" : "grin", blk(2));
    for (let i = 0; i < 0; i++) { const s = P.dust[i], kk = t - land; if (kk >= 0 && kk < 16) { s.visible = true; const a = i * 1.05; s.position.set(X - 11 + Math.cos(a) * (0.8 + kk * 0.12), 0.9, -17.2 + Math.sin(a) * (0.8 + kk * 0.12)); s.scale.setScalar(0.5 + kk * 0.04); s.material.color.set("#d9d2c4"); s.material.opacity = 0.6 * (1 - kk / 16); } }
    if (t > land + 4) bubble(0, CH.dad1, "Hey champ!", 7.0);
    H.cam([X - 13.0, 5.6, -29.8], [X - 13.0, 4.3, -17.2], 50, [0.9, 13]);
    return S;
  }
  if (f < 359) { // 9 "They landed everywhere.": the street full of dads getting up
    H.day(undefined, false); S.center = [X - 13, 0, -12]; S.shadowR = 26;
    placeChar(CH.dad2, [X - 12.0, 0.5, -3.5], 0.35, addPose(POSES.idle(f), POSES.wave(f)), "grin", blk(1));
    placeChar(CH.dad3, [X - 16.0, 1.1, -6.5], 0.2, { shLZ: -0.3, shRZ: 0.3, hipLX: 0.2 }, "shock"); CH.dad3.root.rotation.x = Math.PI / 2;
    placeChar(CH.dad5, [X - 11.8, -1.15, -13.5], -0.4, addPose(A.bedSit, { shRX: -2.6, shRZ: -0.4, elR: -1.4 }), "worried", blk(8));
    placeChar(CH.dad4, [X - 9.5, 3.7, -25.2], -0.2, { shLZ: -2.95, shRZ: 2.95, elL: 0, elR: 0, hipLX: 0.3 * Math.sin(f * 0.25), hipRX: -0.3 * Math.sin(f * 0.25), knL: 0.4, knR: 0.4 }, "grin", blk(4));
    placeChar(CH.xd5, [X - 14.5, 0.5, -19], 0.3, POSES.idle(f + 30), "smile", blk(11)); placeChar(CH.xd6, [X - 18.5, 0.5, -24], 0.4, addPose(POSES.idle(f), POSES.wave(f + 5)), "grin", blk(14));
    drop(CH.xd7, X - 15, -12, 24, 334, 2, 0.6, [0.7, 0.5]); drop(CH.dad1, X - 6, -30, 30, 330, 3, -0.4, [-0.6, 0.6]);
    H.cam([X - 10.2, 6.2, 9], [X - 14, 3.8, -10], 52, [0.8, 16]);
    return S;
  }
  if (f < 373) { // 10 "Grilling."
    H.day(); S.center = [X - 13, 0, -31]; S.shadowR = 14;
    const g = P.grill; g.visible = true; g.position.set(X - 11.6, 0.5, -31.2); g.rotation.set(0, 0, 0);
    P.smoke.forEach((s, i) => { const k = ((f * 0.04 + i / 7) % 1); s.position.set(0.3 * Math.sin(i * 2 + f * 0.05), 3.4 + k * 5, 0.2 * Math.cos(i * 3)); s.scale.setScalar(0.4 + k * 1.1); s.material.opacity = 0.45 * (1 - k); });
    P.spat.visible = true; const fl = Math.sin(f * 0.35);
    placeChar(CH.dad5, [X - 14.2, 0.5, -31.2], Math.PI / 2, addPose(POSES.idle(f), { shRX: -0.95 - 0.3 * fl, shRZ: -0.1, elR: -0.8, shLX: -0.5, elL: -1.2, shLZ: 0.2, neckX: 0.2 }), "grin", blk(2));
    H.cam([X - 5.0, 5.4, -24.0], [X - 12.8, 4.0, -31.2], 50, [0.9, 12]);
    return S;
  }
  if (f < 402) { // 11 "Fixing stuff.": a dad up a ladder fixing a lamp post nobody asked him to
    H.day(undefined, false); S.center = [X - 9.5, 0, 5]; S.shadowR = 16;
    const l = P.ladder; l.visible = true; l.position.set(X - 9.6, 0.5, 7.3); l.rotation.set(-0.27, 0, 0);
    P.wrench.visible = true; const w = Math.sin(f * 0.5);
    placeChar(CH.dad4, [X - 9.6, 5.45, 6.65], Math.PI, addPose({ shRX: -2.55 + 0.15 * w, shRZ: 0.15, elR: -0.5, shLX: -1.6, elL: -0.3, shLZ: 0.05, neckX: -0.45, hipLX: -0.25, knL: 0.5 }, {}), "smug", blk(5));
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
    placeChar(CH.ava, [X - 5.4, 0, z], 0, addPose(POSES.walk(ph), { shRZ: 0.55, shRX: -0.1, elR: -0.1 }), "laugh", blk(3));
    P.bag.visible = true; placeChar(CH.dad2, [X - 1.6, 0, z], 0, addPose(POSES.walk(ph + 0.4), { shLZ: -0.5, shLX: -0.1, elL: -0.1 }), "grin", blk(6));
    placeChar(CH.dad3, [X + 3.4, 0, z], 0, addPose(POSES.walk(ph + 1.1, 0.8), { shLX: -2.4, shRX: -2.4, shLZ: -0.25, shRZ: 0.25, elL: -0.6, elR: -0.6 }), "laugh", blk(9));
    placeChar(CH.sam, [X + 3.4, 3.05, z - 0.55], 0, { hipLX: -1.25, hipRX: -1.25, hipLZ: -0.62, hipRZ: 0.62, knL: 1.3, knR: 1.3, shLZ: -2.5, shRZ: 2.5, elL: -0.3, elR: -0.3 }, "laugh", blk(12));
    H.cam([X - 0.6, 6.0, z + 27], [X - 0.6, 5.6, z], 50, [0.9, 30]);
    return S;
  }
  if (f < 544) { // 14 "Except me. I don't have a dad.": Patch alone in his room under the window, dads falling outside
    H.bedroom(); S.look = "room"; const t = f - 493;
    P.sky.visible = true; daySky(f, 7);
    placeChar(CH.patch, [RX - 7, -1.62, -11.9], 0, addPose(A.bedSit, { neckX: 0.12, shLX: -0.9, shRX: -0.9, elL: -1.2, elR: -1.2 }), "sad", blk(5));
    S.sunFrom = [10, 40, 60]; H.cam([RX - 6.2, 4.4, -0.8], [RX - 7, 5.4, -12], 46, [1.0, 13]);
    return S;
  }
  if (f < 593) { // 15 "Then one fell through my roof.": crash through the ceiling onto the bed (physics debris + the dad)
    H.bedroom(); S.look = "room"; S.center = [RX + 5, 0, -5]; const t = f - 544, hit = 31; // impact f575
    P.sky.visible = true; daySky(f, 7);
    if (t >= 18) P.hole.visible = true;
    const pd = CH.patchdad; placeChar(pd, [RX + 9.6, 22.5, -3.6], 0.15, { shRX: -1.6, shRZ: 0.1, elR: -0.1, shLZ: -1.2, elL: -0.4, hipLX: 0.2, knL: 0.3 }, t < hit ? "shock" : "smile", 0); pd.root.rotation.x = -Math.PI / 2;
    { const tt = Math.max(0, f - 559) / 30, yy = 22.5 - 30 * tt - 15 * tt * tt; pd.root.position.y = yy > 2.6 ? yy : 2.6 + 0.6 * Math.abs(Math.sin((f - 575) * 0.35)) * Math.exp(-(f - 575) * 0.25); pd.root.position.z = -3.4; }
    const bodies = [];
    P.debris.forEach((d, i) => { d.visible = t >= 25; d.position.set(RX + 9.5 + Math.cos(i * 2.4) * (1 + (i % 3)), 17.3 + (i % 4) * 0.3, -6.2 + Math.sin(i * 2.4) * (1.2 + (i % 3))); d.rotation.set(i, i * 0.7, i * 1.3);
      bodies.push({ obj: d, mass: 0.4, vel: [Math.cos(i * 2.4) * 2, -8 - (i % 3) * 3, Math.sin(i * 2.4) * 2], spin: [i % 5, 2, (i % 3) - 1], start: 0.64 + (i % 4) * 0.03, bounce: 0.3, friction: 0.6 }); });
    S.physics = { id: "roofCrash", ground: 0, colliders: P.bedCol, bodies }; S.pt = t / 30;
    for (let i = 0; i < 0; i++) { const s = P.dust[i], k = t - hit + i * 0.4; if (k >= 0 && k < 40) { s.visible = true; const a = i * 0.7; s.position.set(RX + 9.5 + Math.cos(a) * (1.2 + k * 0.12), 3.2 + (i % 3) * 1.4 + k * 0.05, -6.2 + Math.sin(a) * (1.2 + k * 0.1)); s.scale.setScalar(0.8 + k * 0.06); s.material.color.set("#e6dccb"); s.material.opacity = 0.55 * (1 - k / 40); } }
    const jump = t >= hit ? Math.max(0, Math.sin(Math.min(Math.PI, (t - hit) * 0.35))) * 0.9 : 0;
    placeChar(CH.patch, [RX + 3.0, jump, -1.2], 0.55, t < hit - 4 ? addPose(POSES.idle(f), { neckX: -0.3, neckY: 0.3 }) : POSES.shock(), t < hit - 4 ? "worried" : "shock", blk(6));
    S.sunFrom = [10, 40, 60]; H.cam([RX - 3.2, 6.6, 9.5], [RX + 6.6, 8.6, -6], 54, [0, 10]);
    return S;
  }
  // the dad, resting on the bed after the crash (shots 16-17)
  const pdPose = (arm) => ({ shRX: -1.55 * arm - 0.1, shRZ: 0.05, elR: -0.15, shLZ: -0.25, elL: -0.3, neckX: 0.0 });
  H.bedroom(); S.look = "room"; S.center = [RX + 6, 0, -5]; S.sunFrom = [10, 40, 60]; P.hole.visible = true;
  P.debris.forEach((d, i) => { d.visible = true; d.position.set(RX + 9.5 + Math.cos(i * 2.4) * (2 + (i % 3) * 1.4), i % 2 ? 2.17 : 0.17, -6.2 + Math.sin(i * 2.4) * (2.2 + (i % 3) * 1.3)); d.rotation.set(0, i * 0.7, 0); });
  if (f < 633) { // 16 "He was holding milk.": close on the milk carton in his raised hand
    const pd = CH.patchdad; placeChar(pd, [RX + 9.5, 2.6, -3.4], 0, pdPose(1), "smile", blk(3)); pd.root.rotation.x = -Math.PI / 2;
    H.cam([RX + 12.0, 12.8, -2.0], [RX + 10.4, 4.6, -8.0], 42, [0.6, 9]);
    return S;
  }
  // 17 DAD: "Sorry I'm late, kiddo... The line was long." He sits up, holds out his hand; Patch stares, then smiles. End card in the last second.
  const t = f - 633, talking = f >= 633 && f <= 716 && !(f > 676 && f < 682);
  placeChar(CH.patchdad, [RX + 6.4, 0, -2.6], -Math.PI / 2 - 0.5, addPose(POSES.sit(), t > 52 ? { shRX: -1.25, shRZ: 0.2, elR: -0.2, neckX: 0.05 } : { shLX: -1.25, shLZ: -0.25, elL: -0.15, shRX: -0.3, elR: -0.4, neckX: 0.1 }), "smile", blk(5), talking ? talk(f) : null);
  if (t > 52) { P.milk.visible = false; } else { P.milk.visible = true; }
  const smile = f >= 704;
  placeChar(CH.patch, [RX + 1.9, 0, -2.6], Math.PI / 2 + 0.5, addPose(POSES.idle(f), smile ? {} : { neckX: 0.05 }), smile ? "smile" : t < 30 ? "shock" : "worried", blk(8));
  P.fwall.visible = true; H.cam([RX + 4.3, 6.2, -13.4], [RX + 4.2, 4.0, -2.6], 46, [0.9, 14]);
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
