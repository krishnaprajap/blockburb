// eplib.js : SHARED episode toolkit. A new episode's story.js imports this and only writes its shots.
// Usage (see engine/template/story.js):
//   import { begin } from "/eplib.js";
//   export function shot(f, A) { if (f >= END) return endEp(A); const H = begin(f, A); const S = H.S; ... return S; }
// Everything here is the proven code from v1.02 / v1.03 (hook text, phone, issue card, end card, counter tags, dev office,
// lamps, room light, frozen time, per-house window glow, the blanket, the shadow's hat lift).
import { uiPanel } from "/world.js";
import { paintPanel } from "/ui.js";

export const HEADF = "Anton, 'Inter', sans-serif", BODYF = "'Inter', 'DejaVu Sans', sans-serif";
export const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const TALK = ["A", "E", "O", "M", "A", "F", "E", "O"];
export const talk = (f, k = 0) => TALK[Math.floor((f + k) / 3) % TALK.length];   // fake mouth shapes for a character talking off-voice
export const fmt = (n) => Math.max(0, Math.round(n)).toLocaleString("en-US");
const ST = { ui: null, win: null, duvet: null, hat0: null };

function ui(W) {
  if (ST.ui) return ST.ui;
  const tag = () => uiPanel(1, 0.36, 512, 184);
  ST.ui = { hook: uiPanel(1, 0.36, 1024, 368), tags: [tag(), tag(), tag(), tag(), tag(), tag()] };
  W.ov.ephook = ST.ui.hook; ST.ui.tags.forEach((m, i) => { W.ov["eptag" + i] = m; });
  for (const m of [ST.ui.hook, ...ST.ui.tags]) m.visible = false;
  return ST.ui;
}
function paintTag(m, n, kind) { // kind: "" white, "red" empty/bad, "gold" good
  const key = n + kind; if (m.userData.key === key) return; m.userData.key = key;
  const P = m.userData.P, g = P.g; g.clearRect(0, 0, 512, 184);
  const col = kind === "red" ? "#ff4a3d" : kind === "gold" ? "#ffd84a" : "#e8ecff";
  g.fillStyle = "rgba(10,12,24,0.84)"; rr(g, 16, 16, 480, 132, 66); g.fill();
  g.lineWidth = 9; g.strokeStyle = col; rr(g, 16, 16, 480, 132, 66); g.stroke();
  g.fillStyle = "rgba(10,12,24,0.84)"; g.beginPath(); g.moveTo(256 - 22, 146); g.lineTo(256 + 22, 146); g.lineTo(256, 176); g.closePath(); g.fill();
  g.fillStyle = col; g.font = `96px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(typeof n === "number" ? fmt(n) : n, 256, 84, 440);
  P.tex.needsUpdate = true;
}
function paintHook(m, lines) { // lines: [[text, colour], [text, colour]] (2 lines, 3-6 words in all)
  const key = JSON.stringify(lines); if (m.userData.key === key) return; m.userData.key = key;
  const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  lines.forEach(([t, c], i) => { const y = lines.length === 1 ? 184 : [110, 262][i];
    g.font = `150px ${HEADF}`; g.lineWidth = 26; g.strokeStyle = "#120c1a"; g.strokeText(t, 512, y, 980); g.fillStyle = c; g.fillText(t, 512, y, 980); });
  m.userData.P.tex.needsUpdate = true;
}
// phone pop-up: spec { ver: "v1.03", label: "New feature", big: "Skip the night", button: "SKIP NIGHT", card: "#3b2f8f" } ; t = frames since it appeared
function paintPhone(W, spec, t) {
  const P = W.ov.phone.userData.P, g = P.g, w = 720, h = 1280; g.clearRect(0, 0, w, h);
  g.fillStyle = "#17181f"; rr(g, 20, 20, w - 40, h - 40, 90); g.fill();
  g.fillStyle = "#0d1020"; rr(g, 48, 48, w - 96, h - 96, 66); g.fill();
  g.fillStyle = "#17181f"; rr(g, w / 2 - 90, 62, 180, 36, 18); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(560, 48); g.lineTo(470, 260); g.lineTo(520, 330); g.lineTo(410, 520); g.moveTo(470, 260); g.lineTo(380, 290); g.stroke();   // Patch's cracked screen
  g.textAlign = "left"; g.textBaseline = "middle"; const k = Math.min(1, t / 8);
  g.fillStyle = spec.card || "#2f6fd6"; rr(g, 80, 300, w - 160, 560, 40); g.fill();
  g.fillStyle = "#d6ccff"; g.font = `600 36px ${BODYF}`; g.fillText("EARTH UPDATE", 116, 370, w - 230);
  g.fillStyle = "#ffffff"; g.font = `120px ${HEADF}`; g.fillText(spec.ver, 112, 480, w - 230);
  g.globalAlpha = k; g.fillStyle = "rgba(255,255,255,0.14)"; rr(g, 110, 570, w - 220, 230, 28); g.fill();
  g.fillStyle = "#d6ccff"; g.font = `600 34px ${BODYF}`; g.fillText(spec.label || "New feature", 140, 620, w - 280);
  g.fillStyle = "#ffd84a"; g.font = `84px ${HEADF}`; g.fillText(spec.big, 136, 720, w - 280); g.globalAlpha = 1;
  if (spec.button) { const pulse = 0.85 + 0.15 * Math.sin(t * 0.4);
    g.fillStyle = `rgba(63,191,95,${pulse})`; rr(g, 80, 900, w - 160, 120, 60); g.fill(); g.fillStyle = "#ffffff"; g.font = `52px ${HEADF}`; g.textAlign = "center"; g.fillText(spec.button, w / 2, 962, w - 200); }
  P.tex.needsUpdate = true;
}
function paintCard(W, l1, l2, k) {
  const P = W.ov.card.userData.P, g = P.g; g.clearRect(0, 0, 1024, 512);
  g.globalAlpha = k; g.fillStyle = "rgba(8,10,22,0.78)"; rr(g, 40, 40, 944, 432, 70); g.fill();
  g.lineWidth = 10; g.strokeStyle = "#ffd84a"; rr(g, 40, 40, 944, 432, 70); g.stroke();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `96px ${HEADF}`; g.fillText(l1, 512, 150, 880); g.fillStyle = "#ffd84a"; g.fillText(l2, 512, 275, 880);
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(512 - 46, 380); g.lineTo(512 + 46, 380); g.lineTo(512, 440); g.closePath(); g.fill();
  g.globalAlpha = 1; P.tex.needsUpdate = true;
}
// dev office screen: spec { bug: "BUG #0103", rows: [[label, value] x4], stamp: ["FEATURE", "NOT A BUG"] } (second stamp line optional)
function paintDev(W, spec, stamp, ss) {
  const P = W.devScreen, g = P.g, w = 1024, h = 640; g.fillStyle = "#0e1424"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#1c2440"; g.fillRect(0, 0, w, 70); g.fillStyle = "#c78bff"; g.font = `40px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("EARTH · BUG TRACKER", 30, 36);
  g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.fillText(spec.bug, 40, 140);
  g.font = `600 34px ${BODYF}`;
  spec.rows.forEach(([a, b], i) => { g.fillStyle = "#7f8db3"; g.fillText(a, 40, 230 + i * 62); g.fillStyle = "#ffffff"; g.fillText(b, 300, 230 + i * 62, 690); });
  if (stamp > 0) {
    const [s1, s2] = spec.stamp; g.save(); g.translate(730, 500); g.rotate(-0.18); const s = 1 + 0.6 * (1 - ss(stamp)); g.scale(s, s); g.globalAlpha = Math.min(1, stamp * 2);
    g.strokeStyle = "#3fbf5f"; g.lineWidth = 12; rr(g, -260, -86, 520, 172, 24); g.stroke(); g.fillStyle = "#3fbf5f"; g.textAlign = "center";
    if (s2) { g.font = `78px ${HEADF}`; g.fillText(s1, 0, -28, 480); g.font = `46px ${HEADF}`; g.fillText(s2, 0, 44, 480); } else { g.font = `82px ${HEADF}`; g.fillText(s1, 0, 6, 480); }
    g.restore();
  }
  P.tex.needsUpdate = true;
}

// call when f >= END: puts back anything the episode changed in the shared town
export function endEp(A) { windowsAll(A, () => 1); return null; }
function windowsCollect(A) { // every house's window material, copied per house so one house can glow while the rest go dark
  if (ST.win) return ST.win;
  const { THREE, CH } = A; ST.win = []; const sc = CH.patch.root.parent; sc.updateMatrixWorld(true); const per = new Map(), v = new THREE.Vector3();
  sc.traverse((o) => { const m = o.material; if (!o.isMesh || !m || !m.emissive || m.emissive.getHexString() !== "ffcf70" || Math.abs(m.emissiveIntensity - 0.5) > 0.01) return;
    let h = o; while (h && h.userData.kind !== "house") h = h.parent; if (!h) return;
    if (!per.has(h)) { h.getWorldPosition(v); const c = m.clone(); per.set(h, c); ST.win.push({ m: c, x: v.x, z: v.z, i0: m.emissiveIntensity, c0: m.color.clone() }); }
    o.material = per.get(h); });
  return ST.win;
}
// fn({x, z}) -> glow multiplier (0 = dark window, 1 = normal, 4 = brightly lit). House body x/z = lot centre + the house offset (see STAGING.md).
function windowsAll(A, fn) { for (const w of windowsCollect(A)) { const k = fn(w); w.m.emissiveIntensity = w.i0 * k; w.m.color.copy(w.c0).multiplyScalar(k > 0.05 ? 1 : 0.18); } }

function duvet(A) { // soft duvet (centred on the sleeper, drapes down both sides + the foot, white sheet fold under the chin, quilt lines)
  if (ST.duvet) return ST.duvet;
  const { THREE, CH } = A; const g = new THREE.Group(), m = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 });
  const box = (w, h, d, c, x, y, z, rz = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m(c)); o.position.set(x, y, z); o.rotation.z = rz; g.add(o); return o; };
  box(5.4, 0.5, 8.7, "#2f6fd6", 0, 0, -0.15);
  for (const s2 of [-1, 1]) { box(0.9, 0.5, 8.7, "#2c68cc", s2 * 2.95, -0.18, -0.15, s2 * -0.5); box(0.35, 1.5, 8.7, "#2a63c4", s2 * 3.35, -0.85, -0.15); }
  box(6.0, 1.5, 0.35, "#2a63c4", 0, -0.85, 4.25); box(5.4, 0.45, 0.9, "#2c68cc", 0, -0.2, 3.9, 0);
  box(6.4, 0.42, 1.0, "#f4f4f2", 0, 0.02, -4.3);
  for (let i = 0; i < 5; i++) box(5.42, 0.04, 0.12, "#2559b8", 0, 0.25, -2.6 + i * 1.5);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; } });
  CH.patch.root.parent.add(g); g.visible = false; ST.duvet = g; return g;
}

// begin(f, A): reset everything for this frame and return the helpers H. H.S is the shot to fill in and return.
export function begin(f, A, look = "day") {
  const { THREE, CH, W, SHOW, POSES, addPose, mixPose, placeChar, overlay, ss, ramp, lerp, setCast, hatOpacity, camera } = A;
  const U = ui(W); duvet(A).visible = false;
  for (const c of Object.values(CH)) { c.root.visible = false; c.root.rotation.x = 0; }
  for (const k of ["ava", "boss", "sam", "patch", "grandpa", "dev"]) setCast(CH[k], true);
  CH.shadow.hat.visible = true; hatOpacity(1); if (ST.hat0 === null) ST.hat0 = CH.shadow.hat.position.y; CH.shadow.hat.position.y = ST.hat0; CH.shadow.hat.rotation.z = 0;
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  windowsAll(A, () => 1);
  const X = SHOW.SX, RX = SHOW.RX;
  const S = { look, sunFrom: look === "night" ? [8, 70, -34] : [40, 60, 30], center: [X, 0, -60], shadowR: 30, dof: [0, 10], ov: [] };
  const H = { S, X, RX, DX: A.SETS.DX, HX: A.SETS.HX };
  H.blink = (k) => ((f + k) % 97 > 92 ? 1 : 0);   // natural blinks, never on frame 0
  // 🔴 NEVER place props by eye (hq/MISTAKES.md). Every prop that moves, falls, lands or is held: H.actor(obj) so clipcheck checks it.
  window.EPACTORS = [];
  H.actor = (o) => { o.visible = true; if (!window.EPACTORS.includes(o)) window.EPACTORS.push(o); return o; };
  // 🔴 held prop: its origin = bottom of the grip, grip along +y, grip mesh has userData.grip = true. Puts the grip IN the fist. Returns the grip bottom y.
  H.hold = (u, c, key, side = "R") => { c.root.updateMatrixWorld(true); const h = c[side].wr.localToWorld(new THREE.Vector3(0, -0.3, 0)); u.position.set(h.x, h.y - 0.3, h.z); u.rotation.set(0, 0, 0); u.userData.holder = key; H.actor(u); return h.y - 0.3; };
  // 🔴 feet exactly on a surface (after placeChar): landings, steps, curbs, basins
  H.feet = (c, gy) => { c.root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c.LL.an).union(new THREE.Box3().setFromObject(c.RL.an)); c.root.position.y += gy - b.min.y; };
  H.lamps = (on, at, I = 170, n = 14) => {
    if (!on) { for (const l of SHOW.lamps) { l.visible = false; l.intensity = 0; } return; }
    const ls = SHOW.lamps.map((l) => [l, Math.hypot(l.position.x - at[0], l.position.z - at[2])]).sort((a, b) => a[1] - b[1]);
    ls.forEach(([l], k) => { l.visible = k < n; l.intensity = I; l.distance = 40; });
  };
  H.room = (on) => { for (const l of SHOW.room) l.intensity = on ? ({ 55: 0, 22: 26, 10: 14 })[l.userData.on] ?? 0 : 0; };
  H.sets = (dev, hall = false) => { for (const l of A.SETS.hall) l.intensity = hall ? l.userData.on : 0; for (const l of A.SETS.dev) l.intensity = dev ? l.userData.on : 0; };
  H.lamps(false); H.room(false); H.sets(false);
  // looks
  H.day = (sunFrom = [40, 60, 30], motion = true) => { S.look = "day"; S.sunFrom = sunFrom; S.motion = motion; S.t = f / 30; };
  H.sunset = (at) => { S.look = "sunset"; S.sunFrom = [60, 28, 40]; S.motion = true; S.t = f / 30; if (at) H.lamps(true, at, 60); };
  H.night = (at, I = 170) => { S.look = "night"; S.sunFrom = [8, 70, -34]; H.lamps(true, at, I); };   // sun kept high: no long body shadows
  H.dawn = () => { S.look = "dusk"; S.sunFrom = [-10, 22, -90]; };
  H.bedroom = () => { H.room(true); S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [RX + 6, 0, -5]; S.shadowR = 20; };
  H.frozen = (t = 11.59) => { S.motion = true; S.t = t; };   // the world stops: birds, fountain, cars, trees all hold still
  H.cam = (pos, look, fov = 50, dof = [0.9, 12]) => { S.cam = { pos, look, fov }; S.dof = dof; };
  // ── STYLE 2 (6 Dec 2026, hq/STYLE-GUIDE.md: learned from 8 viral reels). New episodes use H.move + H.mood on EVERY shot. ──
  // H.move(f0, f1, pos, look, fov, o): the camera never stands still. Over the shot (frames f0..f1) it pushes in (o.push, part of the way to
  // the look point, default 0.08), drifts sideways (o.drift, units, default 0.8, + = to screen right) and rises (o.rise). o.fovTo zooms.
  // Background blur is automatic (focus on the look point): close shots blur more. o.blur overrides the strength (0 = none).
  const rimAt = () => { if (!S.__mood || !S.cam) return; const [px, , pz] = S.cam.pos, [lx, , lz] = S.cam.look, dx = lx - px, dz = lz - pz, n = Math.hypot(dx, dz) || 1;
    S.center = S.center || [lx, 0, lz]; S.rimFrom = [dx / n * 30 + (dz / n) * 8 - (S.center[0] - lx), 24, dz / n * 30 - (dx / n) * 8 - (S.center[2] - lz)]; };
  H.move = (f0, f1, pos, look, fov = 50, o = {}) => { const k = ss(ramp(f, f0, Math.max(f0 + 1, f1))), d = [look[0] - pos[0], look[1] - pos[1], look[2] - pos[2]];
    const n = Math.hypot(d[0], d[2]) || 1, side = [-d[2] / n, 0, d[0] / n], push = o.push ?? 0.08, drift = o.drift ?? 0.8, rise = o.rise ?? 0, m = k - 0.5;
    const P = [0, 1, 2].map((i) => pos[i] + d[i] * push * k + side[i] * drift * m + (i === 1 ? rise * m : 0)), L = look.map((v, i) => v + side[i] * drift * m * 0.35);
    const dist = Math.hypot(L[0] - P[0], L[1] - P[1], L[2] - P[2]), F = fov + ((o.fovTo ?? fov) - fov) * k;
    S.cam = { pos: P, look: L, fov: F }; S.dof = [o.blur ?? (dist < 14 ? 7 : dist < 26 ? 4 : 1.5), dist]; rimAt(); };
  // H.mood(name): ONE motivated light + a rim (back light) that follows the camera + a colour grade + glow on lights. Call it with the shot's look.
  //   night (blue, lamps/moon glow) | mystery (purple night) | amber (warm memory / indoor lamp) | sunset (sad ending) | fear (dark, cold) | day (bright, still separated)
  const MOODS = {
    day:     { rim: 1.1, fill: 0.2, grade: { expo: 0.96, sat: 1.04, vig: 0.26 }, bloom: 0.25, bloomT: 0.85 },
    night:   { look: "night", rim: 1.8, fill: 0.3, grade: { expo: 0.78, sat: 1.05, vig: 0.42 }, bloom: 0.75, bloomT: 0.7 },
    mystery: { look: "night", rim: 1.7, fill: 0.25, grade: { expo: 0.74, sat: 1.0, vig: 0.45, tint: [1.02, 0.9, 1.12] }, bloom: 0.8, bloomT: 0.6 },
    fear:    { look: "night", rim: 1.4, fill: 0.12, grade: { expo: 0.64, sat: 0.82, vig: 0.5, tint: [0.92, 0.98, 1.08] }, bloom: 0.55, bloomT: 0.62 },
    amber:   { rim: 1.3, fill: 0.32, grade: { expo: 0.84, sat: 1.06, vig: 0.4, tint: [1.08, 0.98, 0.84] }, bloom: 0.6, bloomT: 0.66 },
    sunset:  { look: "sunset", rim: 2.2, fill: 0.25, grade: { expo: 0.92, sat: 1.06, vig: 0.34 }, bloom: 0.7, bloomT: 0.68 },
  };
  H.mood = (name) => { const M = MOODS[name]; if (!M) throw new Error("H.mood: unknown mood " + name);
    if (M.look) S.look = M.look; S.rim = M.rim; S.fill = M.fill; S.fillFrom = [0, 10, 0]; S.grade = M.grade; S.bloom = M.bloom; S.bloomT = M.bloomT; S.__mood = name; rimAt();
    if (S.cam) { const [px, py, pz] = S.cam.pos, c = S.center || [0, 0, 0]; S.fillFrom = [px - c[0], py + 4, pz - c[2]]; } };
  // overlays
  H.hook = (lines, pop = true) => S.ov.push(() => { paintHook(U.hook, lines); const p = pop ? 1 + 0.12 * (1 - ss(ramp(f, 0, 8))) : 1; overlay(U.hook, 0, 0.70, 0.12 * p); });   // cy 0.70: text below the Shorts/Reels top bar (top 8%; was 0.82, moved 4 Dec 2026)
  H.phone = (spec, f0, cx = 0.46, cy = -0.22, h = 0.46) => S.ov.push(() => { paintPhone(W, spec, f - f0 - 6); overlay(W.ov.phone, cx, cy - 0.6 * (1 - ss(ramp(f, f0 + 2, f0 + 12))), h); });
  H.issue = (ver, body, f0) => S.ov.push(() => { const P = W.ov.issue.userData.P; paintPanel(P.g, 1024, 600, { phase: "issue", ver, label: "KNOWN ISSUE", body }); P.tex.needsUpdate = true;
    overlay(W.ov.issue, -0.38, 0.72, 0.18 * Math.max(0.02, ss(ramp(f, f0, f0 + 8)))); });
  H.card = (l1, l2, f0) => S.ov.push(() => { const k = ss(ramp(f, f0 + 2, f0 + 12)); paintCard(W, l1, l2, k); overlay(W.ov.card, 0, 0.34, 0.2 * (0.8 + 0.2 * k)); });
  const tags = []; let ti = 0;
  H.tag = (c, n, kind = "", up = 7.3) => { if (ti < U.tags.length) tags.push([U.tags[ti++], c, n, kind, up]); };   // counter/label over a head
  S.ov.push(() => {
    if (!tags.length) return; camera.updateMatrixWorld(); const v = new THREE.Vector3(), th = 2 * Math.tan((camera.fov * Math.PI) / 360);
    for (const [m, c, n, kind, up] of tags) {
      v.set(c.root.position.x, c.root.position.y + up, c.root.position.z); const dist = v.distanceTo(camera.position); v.project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.2 || Math.abs(v.y) > 1.2) continue;
      paintTag(m, n, kind); overlay(m, v.x, v.y, Math.min(0.075, Math.max(0.03, 1.5 / (dist * th))));
    }
  });
  // town + props
  H.windows = (fn) => windowsAll(A, fn);
  H.houseIs = (w, x, z) => Math.abs(w.x - x) < 1.5 && Math.abs(w.z - z) < 1.5;
  H.duvet = (pos) => { const d = duvet(A); d.visible = true; d.position.set(...pos); };
  H.hatLift = (k) => { CH.shadow.hat.position.y = ST.hat0 + 1.3 * k; CH.shadow.hat.rotation.z = 0.3 * k; };   // with arm up: shRX -2.95k, shRZ -0.25k, elR -0.55k
  H.lieInBed = (c, face, pos = [RX + 9.5, 2.75, -5.9]) => { placeChar(c, pos, 0, addPose(POSES.idle(0), { neckZ: 0.05 }), face, 0); c.root.rotation.x = -Math.PI / 2; };
  // the Developer marks the bug (locked office set). t = frames since the shot started (needs ~50 frames). spec: see paintDev.
  H.devShot = (t, spec) => {
    H.sets(true); S.look = "dev"; S.sunFrom = [10, 30, 30]; S.sunI = 0.1; const DX = A.SETS.DX; S.center = [DX, 0, -8]; S.shadowR = 16; S.motion = false;
    const back = ss(ramp(t, 26, 34)), drop = ss(ramp(t, 34, 40)), turn = ss(ramp(t, 40, 50));   // step back FIRST, then drop the arms, then turn
    const typing = { shLX: -1.45, shRX: -1.45, elL: -0.15, elR: -0.15, shLZ: 0.05, shRZ: -0.05, wrL: 0.1 * Math.sin(t * 1.9), wrR: 0.1 * Math.sin(t * 2.3 + 1) };
    placeChar(CH.dev, [DX - 1.7, 0, lerp(-7.75, -5.9, back)], lerp(Math.PI, 0.45, turn), mixPose(addPose(POSES.idle(f), typing), POSES.idle(f), drop), turn > 0.5 ? "smug" : "smile", H.blink(5));
    paintDev(W, spec, ramp(t, 20, 28), ss);
    A.SETS.leds.forEach((o, i) => { o.material.emissiveIntensity = (f + i * 7) % 23 < 3 ? 0.1 : 1.5; });
    S.cam = { pos: [DX + 3.2 - t * 0.015, 6.4 - t * 0.008, 6.5 - t * 0.03], look: [DX - 0.4, 4.7, -8.5], fov: 50 }; S.dof = [1.0, 13];
    return S;
  };
  return H;
}
