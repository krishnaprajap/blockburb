// Earth Update v1.03 "The Night Shift". Shot in the LOCKED town (x=-4000), Patch's room (x=-5000) + the Developer's office (x=-7000).
// Voice 25.1 s + end card = 840 frames @ 30 fps (0-839). Word timings: work/words.json.
// Patch's house = the north-west house lot at (X-30, z -112) (faces Main St, +x). Its upper windows: (X-25.4, 10, -105.4 / -112.6), door z -109.
// "Skipped night" = the town frozen: motion ON with a fixed time (birds, fountain, cars stop), lamps on, house windows dark.
import { uiPanel } from "/world.js";
import { paintPanel } from "/ui.js";

const END = 840, HEADF = "Anton, 'Inter', sans-serif", BODYF = "'Inter', 'DejaVu Sans', sans-serif";
const FROZEN = 11.59;   // the time everything stops at
let UI = null, WIN = null, DUVET = null, HAT0 = null;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

function makeUI(W) { UI = { hook: uiPanel(1, 0.36, 1024, 368) }; W.ov.v103hook = UI.hook; UI.hook.visible = false; }
function paintHook() {
  const m = UI.hook; if (m.userData.key) return; m.userData.key = 1;
  const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (const [t, y, c] of [["NEVER STAY", 110, "#ffffff"], ["AWAKE", 262, "#ffd84a"]]) {
    g.font = `150px ${HEADF}`; g.lineWidth = 26; g.strokeStyle = "#120c1a"; g.strokeText(t, 512, y, 980); g.fillStyle = c; g.fillText(t, 512, y, 980);
  }
  m.userData.P.tex.needsUpdate = true;
}
function paintPhone(W, t) { // the 1.03 pop-up: "Skip the night" + a big SKIP NIGHT button (Patch never taps it)
  const P = W.ov.phone.userData.P, g = P.g, w = 720, h = 1280; g.clearRect(0, 0, w, h);
  g.fillStyle = "#17181f"; rr(g, 20, 20, w - 40, h - 40, 90); g.fill();
  g.fillStyle = "#0d1020"; rr(g, 48, 48, w - 96, h - 96, 66); g.fill();
  g.fillStyle = "#17181f"; rr(g, w / 2 - 90, 62, 180, 36, 18); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(560, 48); g.lineTo(470, 260); g.lineTo(520, 330); g.lineTo(410, 520); g.moveTo(470, 260); g.lineTo(380, 290); g.stroke();
  g.textAlign = "left"; g.textBaseline = "middle"; const k = Math.min(1, t / 8);
  g.fillStyle = "#3b2f8f"; rr(g, 80, 300, w - 160, 560, 40); g.fill();
  g.fillStyle = "#d6ccff"; g.font = `600 36px ${BODYF}`; g.fillText("EARTH UPDATE", 116, 370, w - 230);
  g.fillStyle = "#ffffff"; g.font = `120px ${HEADF}`; g.fillText("v1.03", 112, 480, w - 230);
  g.globalAlpha = k; g.fillStyle = "rgba(255,255,255,0.14)"; rr(g, 110, 570, w - 220, 230, 28); g.fill();
  g.fillStyle = "#d6ccff"; g.font = `600 34px ${BODYF}`; g.fillText("New feature", 140, 620, w - 280);
  g.fillStyle = "#ffd84a"; g.font = `84px ${HEADF}`; g.fillText("Skip the night", 136, 720, w - 280); g.globalAlpha = 1;
  const pulse = 0.85 + 0.15 * Math.sin(t * 0.4);
  g.fillStyle = `rgba(63,191,95,${pulse})`; rr(g, 80, 900, w - 160, 120, 60); g.fill(); g.fillStyle = "#ffffff"; g.font = `52px ${HEADF}`; g.textAlign = "center"; g.fillText("🌙  SKIP NIGHT", w / 2, 962, w - 200);
  P.tex.needsUpdate = true;
}
function paintIssue(W) { const P = W.ov.issue.userData.P; paintPanel(P.g, 1024, 600, { phase: "issue", ver: "v1.03", label: "KNOWN ISSUE", body: "Someone has to stay awake." }); P.tex.needsUpdate = true; }
function paintCard(W, k) {
  const P = W.ov.card.userData.P, g = P.g; g.clearRect(0, 0, 1024, 512);
  g.globalAlpha = k; g.fillStyle = "rgba(8,10,22,0.78)"; rr(g, 40, 40, 944, 432, 70); g.fill();
  g.lineWidth = 10; g.strokeStyle = "#ffd84a"; rr(g, 40, 40, 944, 432, 70); g.stroke();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `96px ${HEADF}`; g.fillText("WOULD YOU SKIP", 512, 150, 880); g.fillStyle = "#ffd84a"; g.fillText("THE NIGHT?", 512, 275, 880);
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(512 - 46, 380); g.lineTo(512 + 46, 380); g.lineTo(512, 440); g.closePath(); g.fill();
  g.globalAlpha = 1; P.tex.needsUpdate = true;
}
function paintDev(W, stamp, ss) {
  const P = W.devScreen, g = P.g, w = 1024, h = 640; g.fillStyle = "#0e1424"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#1c2440"; g.fillRect(0, 0, w, 70); g.fillStyle = "#c78bff"; g.font = `40px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("EARTH · BUG TRACKER", 30, 36);
  g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.fillText("BUG #0103", 40, 140);
  g.font = `600 34px ${BODYF}`;
  [["Title", "Night needs a watcher"], ["Reported by", "Patch"], ["Watcher", "Grandpa's shadow"], ["Status", "—"]].forEach(([a, b], i) => { g.fillStyle = "#7f8db3"; g.fillText(a, 40, 230 + i * 62); g.fillStyle = "#ffffff"; g.fillText(b, 300, 230 + i * 62, 690); });
  if (stamp > 0) {
    g.save(); g.translate(730, 500); g.rotate(-0.18); const s = 1 + 0.6 * (1 - ss(stamp)); g.scale(s, s); g.globalAlpha = Math.min(1, stamp * 2);
    g.strokeStyle = "#3fbf5f"; g.lineWidth = 12; rr(g, -260, -86, 520, 172, 24); g.stroke(); g.fillStyle = "#3fbf5f"; g.textAlign = "center";
    g.font = `78px ${HEADF}`; g.fillText("FEATURE", 0, -28, 480); g.font = `46px ${HEADF}`; g.fillText("NOT A BUG", 0, 44, 480); g.restore();
  }
  P.tex.needsUpdate = true;
}

export function shot(f, A) {
  const { THREE, CH, W, SHOW, POSES, addPose, mixPose, placeChar, overlay, ss, ramp, lerp, setCast, hatOpacity } = A;
  const X = SHOW.SX, RX = SHOW.RX;
  // house windows (one glowing material per house): collect once, keep the town's default when the episode is not running
  if (!WIN) { WIN = []; const sc = CH.patch.root.parent; sc.updateMatrixWorld(true); const per = new Map(), v = new THREE.Vector3();
    sc.traverse((o) => { const m = o.material; if (!o.isMesh || !m || !m.emissive || m.emissive.getHexString() !== "ffcf70" || Math.abs(m.emissiveIntensity - 0.5) > 0.01) return;
      let h = o; while (h && h.userData.kind !== "house") h = h.parent; if (!h) return;   // house windows only (shared material: give each house its own copy)
      if (!per.has(h)) { h.getWorldPosition(v); const c = m.clone(); per.set(h, c); WIN.push({ m: c, x: v.x, z: v.z, i0: m.emissiveIntensity, c0: m.color.clone() }); }
      o.material = per.get(h); }); }
  const winAll = (fn) => { for (const w of WIN) { const k = fn(w); w.m.emissiveIntensity = w.i0 * k; w.m.color.copy(w.c0).multiplyScalar(k > 0.05 ? 1 : 0.18); } };
  const isPatch = (w) => Math.abs(w.x - (X - 30)) < 1.5 && Math.abs(w.z + 109) < 1.5;   // Patch's house body (lot X-30, -112)
  if (f >= END) { winAll(() => 1); return null; }
  if (!UI) makeUI(W);
  if (!DUVET) { // soft duvet over Patch (centred on him, drapes down both sides + the foot to the mattress, white sheet fold under his chin)
    const g = new THREE.Group(), m = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 });
    const box = (w, h, d, c, x, y, z, rz = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m(c)); o.position.set(x, y, z); o.rotation.z = rz; g.add(o); return o; };
    box(5.4, 0.5, 8.7, "#2f6fd6", 0, 0, -0.15);                                   // top, over the body
    for (const s2 of [-1, 1]) { box(0.9, 0.5, 8.7, "#2c68cc", s2 * 2.95, -0.18, -0.15, s2 * -0.5); box(0.35, 1.5, 8.7, "#2a63c4", s2 * 3.35, -0.85, -0.15); }   // rounded shoulders + side drapes
    box(6.0, 1.5, 0.35, "#2a63c4", 0, -0.85, 4.25); box(5.4, 0.45, 0.9, "#2c68cc", 0, -0.2, 3.9, 0);   // foot drape
    box(6.4, 0.42, 1.0, "#f4f4f2", 0, 0.02, -4.3);                               // sheet fold at the chest
    for (let i = 0; i < 5; i++) box(5.42, 0.04, 0.12, "#2559b8", 0, 0.25, -2.6 + i * 1.5);   // quilt stitching
    g.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; } });
    CH.patch.root.parent.add(g); DUVET = g; }
  DUVET.visible = false;
  for (const c of Object.values(CH)) { c.root.visible = false; c.root.rotation.x = 0; }
  for (const k of ["ava", "boss", "sam", "patch", "grandpa", "dev"]) setCast(CH[k], true);
  CH.shadow.hat.visible = true; hatOpacity(1); if (HAT0 !== null) { CH.shadow.hat.position.y = HAT0; CH.shadow.hat.rotation.z = 0; }
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  const blink = (k) => ((f + k) % 97 > 92 ? 1 : 0);   // never blinking on frame 0
  const lamps = (on, at, I = 170, n = 14) => {
    if (!on) { for (const l of SHOW.lamps) { l.visible = false; l.intensity = 0; } return; }
    const ls = SHOW.lamps.map((l) => [l, Math.hypot(l.position.x - at[0], l.position.z - at[2])]).sort((a, b) => a[1] - b[1]);
    ls.forEach(([l], k) => { l.visible = k < n; l.intensity = I; l.distance = 40; });
  };
  const room = (on) => { for (const l of SHOW.room) l.intensity = on ? ({ 55: 0, 22: 26, 10: 14 })[l.userData.on] ?? 0 : 0; };
  const sets = (dev) => { for (const l of A.SETS.hall) l.intensity = 0; for (const l of A.SETS.dev) l.intensity = dev ? l.userData.on : 0; };
  room(false); sets(false);
  const S = { look: "night", sunFrom: [8, 70, -34], center: [X - 18, 0, -112], shadowR: 24, dof: [0, 10], ov: [] };
  const frozen = () => { S.motion = true; S.t = FROZEN; };   // the skipped night: the whole world stops
  const night = (at, I = 170) => { S.look = "night"; S.sunFrom = [8, 70, -34]; lamps(true, at, I); };
  // town windows: lit before the skip, dark after; Patch's window stays lit
  winAll((w) => (isPatch(w) ? 4 : 0));

  // Patch's house lot (X-30, -112): front path z -109 from the door (x X-25.5) to the sidewalk (x X-19.5)
  const SH = [X - 20.6, 0, -111.2], SHRY = -Math.PI / 2 + 0.22;   // the shadow on the path, facing the house, looking up at the window
  const shadowAt = (pose, face = "smile") => placeChar(CH.shadow, SH, SHRY, pose, face);
  const lookUp = (f2) => addPose(POSES.idle(f2), { neckX: -0.38 });

  if (f < 51) { // 1: FRAME 0. The frozen night. A shadow in a fedora stands outside one lit window. "Never stay awake..."
    night(SH); frozen(); shadowAt(lookUp(f));
    const k = ss(ramp(f, 0, 14));
    S.cam = { pos: [X - 14.2 - 0.6 * k, 3.0, -105.4 - 0.4 * k - 0.01 * f], look: [X - 22.6, 7.2, -111.8], fov: 52 - 3 * k }; S.dof = [0.8, 15];
    S.ov.push(() => { paintHook(); const p = 1 + 0.12 * (1 - ss(ramp(f, 0, 8))); overlay(UI.hook, 0, 0.82, 0.12 * p); });
    return S;
  }
  if (f < 110) { // 2: "At 11:59..." the town hall clock (stopped at 11:59), low from the east sidewalk
    night([X + 30, 0, -80]); frozen(); const u = f - 51;
    S.cam = { pos: [X + 13.5, 4.0, -58 - u * 0.03], look: [X + 40, 19, -93], fov: 46 - u * 0.05 }; S.dof = [0, 10]; S.center = [X + 30, 0, -80]; S.shadowR = 40;
    return S;
  }
  // the shadow walking the north sidewalk (x X-12.8), checking the houses on its left (-x)
  const walkSide = (z, d, look, pause) => {
    const pose = pause ? addPose(POSES.idle(f), { neckY: 0.95 * look, neckX: -0.2 * look }) : addPose(POSES.walk(d * 1.3), { neckY: 0.75 * look });
    placeChar(CH.shadow, [X - 12.8, 0.5, z], 0, pose, "smile");
  };
  if (f < 164) { // 3: "...nobody is out there, but one shadow checks every window. Why?"
    night([X - 13, 0, -140]); frozen(); const t = f - 110, walkT = Math.min(t, 30), z = -152 + walkT * 0.3, pause = t >= 30;
    const look = pause ? ss(ramp(t, 30, 40)) : 0.35 * Math.sin(t * 0.12);
    walkSide(z, walkT * 0.3, look, pause);
    S.cam = { pos: [X - 10.4, 5.0, -128.5 - t * 0.02], look: [X - 14.0, 3.6, -148], fov: 50 }; S.dof = [0.9, 13]; S.center = [X - 13, 0, -146]; S.shadowR = 22;
    return S;
  }
  if (f < 245) { // 4: "Earth update 1.03: you can now skip the night." Patch on his bed with the phone (room light on)
    room(true); lamps(false); S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [RX + 6, 0, -5]; S.shadowR = 20;
    winAll(() => 1);
    placeChar(CH.patch, [RX + 9.5, 0.35, -9.6], 0, addPose(A.bedSit, { shRX: -0.95, shRZ: -0.3, elR: -1.35, wrR: 0.15, neckX: 0.3, phone: true }), f < 200 ? "shock" : "grin", blink(3));
    const u = f - 164; S.cam = { pos: [RX + 7.5 + u * 0.005, 7.4, 2.0 - u * 0.02], look: [RX + 10.9, 4.3, -9.6], fov: 50 }; S.dof = [0.8, 12];
    S.ov.push(() => { paintPhone(W, f - 170); overlay(W.ov.phone, 0.5, -0.22 - 0.6 * (1 - ss(ramp(f, 166, 176))), 0.44); });
    return S;
  }
  if (f < 278) { // 5: "The whole town skipped." North street: windows go dark one by one, far to near. Patch's stays lit.
    night([X - 13, 0, -120]); S.motion = false; const u = f - 245;
    winAll((w) => (isPatch(w) ? 4 : (u < 4 + Math.max(0, (w.z + 200) * 0.22) ? 1.6 : 0)));
    S.cam = { pos: [X - 7.4, 6.4, -76 - u * 0.03], look: [X - 22, 5.0, -150], fov: 48 }; S.dof = [0, 10]; S.center = [X - 20, 0, -125]; S.shadowR = 50;
    return S;
  }
  if (f < 317) { // 6: "Except Patch. Just once." Lying under the blanket, eyes wide open
    room(true); lamps(false); S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [RX + 9, 0, -6]; S.shadowR = 16;
    placeChar(CH.patch, [RX + 9.5, 2.75, -5.9], 0, addPose(POSES.idle(0), { neckZ: 0.05 }), f < 296 ? "shock" : "worried", 0);
    CH.patch.root.rotation.x = -Math.PI / 2;
    DUVET.visible = true; DUVET.position.set(RX + 9.5, 3.45, -4.85);
    const u = f - 278; S.cam = { pos: [RX + 3.4 + u * 0.01, 12.4 - u * 0.015, -3.6], look: [RX + 9.1, 3.2, -9.9], fov: 38 }; S.dof = [0.9, 12];
    return S;
  }
  if (f < 390) { // 7: "The streets were frozen. Lamps on. Nobody moving." Main St shops, then the fountain stopped mid-splash
    frozen();
    if (f < 352) { night([X - 13, 0, -10]); const u = f - 317;
      S.cam = { pos: [X - 10.2, 6.0, 9 - u * 0.03], look: [X - 14, 3.8, -10], fov: 52 }; S.center = [X - 12, 0, -10]; S.shadowR = 40; }
    else { const FX = X - 55, FZ = SHOW.CZ - 48; night([FX, 0, FZ]); const u = f - 352;
      S.cam = { pos: [FX + 0.2, 7.0, FZ + 30 - u * 0.04], look: [FX, 3.6, FZ - 4], fov: 50 }; S.center = [FX, 0, FZ]; S.shadowR = 30; }
    S.dof = [0, 10];
    return S;
  }
  if (f < 418) { // 8: "Then footsteps." Patch sits up in bed, frozen in fear, eyes to the window
    room(true); lamps(false); S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [RX + 6, 0, -5]; S.shadowR = 20;
    placeChar(CH.patch, [RX + 9.5, 0.35, -9.6], 0, addPose(A.bedSit, { neckY: -0.45, neckX: -0.1 }), "horror");
    const u = f - 390; S.cam = { pos: [RX + 5.2 + u * 0.015, 6.6, -2.0 - u * 0.03], look: [RX + 9.5, 4.6, -9.6], fov: 44 }; S.dof = [1.0, 7.5];
    return S;
  }
  if (f < 477) { // 9: "It walked every street, checking every window." Side-on along the houses, it stops at a window
    night([X - 13, 0, -170]); frozen(); const t = f - 418, walkT = Math.min(t, 34), z = -186 + walkT * 0.3, pause = t >= 34;
    walkSide(z, walkT * 0.3, pause ? ss(ramp(t, 34, 44)) : 0, pause);
    S.cam = { pos: [X - 2.5 + 0.0 * t, 4.6, -170 + t * 0.06], look: [X - 15, 4.0, -178], fov: 52 }; S.dof = [0.9, 14]; S.center = [X - 14, 0, -176]; S.shadowR = 24;
    return S;
  }
  if (f < 520) { // 10: "It stopped at Patch's house." The frame-0 image again (rewatch twin), closer
    night(SH); frozen(); shadowAt(lookUp(f)); const u = f - 477;
    S.cam = { pos: [X - 11.2 - u * 0.02, 4.4, -101.5 - u * 0.02], look: [X - 23.0, 6.8, -111.0], fov: 44 }; S.dof = [0.8, 13];
    return S;
  }
  if (f < 588) { // 11: "Known issue: someone has to stay awake for the skipped night." Behind the shadow, up at the lit window
    night(SH); frozen(); shadowAt(lookUp(f)); const u = f - 520;
    S.cam = { pos: [X - 13.2, 3.8, -113.5 + u * 0.01], look: [X - 25.4, 8.6, -110.0], fov: 50 }; S.dof = [0.8, 9];
    S.ov.push(() => { paintIssue(W); overlay(W.ov.issue, -0.38, 0.72, 0.18 * Math.max(0.02, ss(ramp(f, 520, 528)))); });
    return S;
  }
  if (f < 633) { // 12: "The shadow tipped Grandpa's hat." Patch at his front door, the shadow tips the fedora, Patch smiles
    night(SH); frozen(); const u = f - 588, tip = ss(ramp(u, 4, 14)) * (1 - ss(ramp(u, 28, 38)));
    placeChar(CH.shadow, [X - 20.2, 0, -109.0], -Math.PI / 2, addPose(POSES.idle(f), { shRX: -2.95 * tip, shRZ: -0.25 * tip, elR: -0.55 * tip, neckX: 0.22 * tip }), "smile");
    if (HAT0 === null) HAT0 = CH.shadow.hat.position.y; CH.shadow.hat.position.y = HAT0 + 1.3 * tip; CH.shadow.hat.rotation.z = 0.3 * tip;
    placeChar(CH.patch, [X - 24.6, 0, -109.0], Math.PI / 2, POSES.idle(f + 20), u < 16 ? "shock" : "smile", blink(3));
    S.cam = { pos: [X - 13.6 - u * 0.01, 3.4, -99.6 + u * 0.02], look: [X - 22.2, 5.4, -109.2], fov: 52 }; S.dof = [0.8, 12];
    return S;
  }
  if (f < 702 || f >= 752) { // 13 + end card: "Patch never skipped again. Now they walk together." Down the middle of the frozen road
    night([X, 0, -132]); S.motion = false; const t = f < 702 ? f - 633 : f - 752 + 69, d = t * 0.16, z = -142 + d;
    placeChar(CH.patch, [X - 2.3, 0, z], 0, POSES.walk(d * 1.3), "smile", blink(3));
    placeChar(CH.shadow, [X + 1.9, 0, z], 0, POSES.walk(d * 1.3 + 1.6), "smile");
    S.center = [X, 0, z]; S.shadowR = 24; S.dof = [0.9, 15];
    if (f < 702) { S.cam = { pos: [X + 0.4, 4.6, z + 14 - t * 0.02], look: [X - 0.2, 3.9, z - 2], fov: 50 }; }
    else { const k = ss(ramp(f, 752, 839)); S.cam = { pos: [X + 0.4, 4.6 + 2.2 * k, z + 12.6 + 5 * k], look: [X - 0.2, 4.2 + 0.6 * k, z - 6], fov: 52 };
      S.ov.push(() => { paintCard(W, ss(ramp(f, 754, 764))); overlay(W.ov.card, 0, 0.34, 0.2 * (0.8 + 0.2 * ss(ramp(f, 754, 764)))); }); }
    return S;
  }

  // ---------------- 14: the Developer marks it FEATURE, NOT A BUG (locked office set; same moves as v1.02)
  winAll(() => 1); lamps(false); sets(true); S.look = "dev"; S.sunFrom = [10, 30, 30]; S.sunI = 0.1;
  const DX = A.SETS.DX; S.center = [DX, 0, -8]; S.shadowR = 16;
  const t = f - 702, back = ss(ramp(t, 26, 34)), drop = ss(ramp(t, 34, 40)), turn = ss(ramp(t, 40, 50));
  const typing = { shLX: -1.45, shRX: -1.45, elL: -0.15, elR: -0.15, shLZ: 0.05, shRZ: -0.05, wrL: 0.1 * Math.sin(t * 1.9), wrR: 0.1 * Math.sin(t * 2.3 + 1) };
  placeChar(CH.dev, [DX - 1.7, 0, lerp(-7.75, -5.9, back)], lerp(Math.PI, 0.45, turn), mixPose(addPose(POSES.idle(f), typing), POSES.idle(f), drop), turn > 0.5 ? "smug" : "smile", blink(5));
  paintDev(W, ramp(t, 20, 28), ss);
  A.SETS.leds.forEach((o, i) => { o.material.emissiveIntensity = (f + i * 7) % 23 < 3 ? 0.1 : 1.5; });
  S.cam = { pos: [DX + 3.2 - t * 0.015, 6.4 - t * 0.008, 6.5 - t * 0.03], look: [DX - 0.4, 4.7, -8.5], fov: 50 }; S.dof = [1.0, 13];
  return S;
}
