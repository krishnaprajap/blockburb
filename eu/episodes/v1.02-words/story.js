// Earth Update v1.02 "10,000 Words a Day". Shot in the LOCKED town (x=-4000) + the Developer's office (sets.js, x=-7000).
// Voice 25.7 s + end card = 846 frames @ 30 fps (0-845). Word timings: work/words.json.
// Places: fountain-plaza bench (park, i=0, faces the fountain), Main St west sidewalk (PIZZA / BAKERY), the lake dock.
// Word counters over heads = small screen-space UI tags (crisp, drawn after the post pass).
import { uiPanel } from "/world.js";
import { paintPanel } from "/ui.js";

const END = 846, HEADF = "Anton, 'Inter', sans-serif", BODYF = "'Inter', 'DejaVu Sans', sans-serif";
let UI = null;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const fmt = (n) => Math.max(0, Math.round(n)).toLocaleString("en-US");
const TALK = ["A", "E", "O", "M", "A", "F", "E", "O"];
const talk = (f, k = 0) => TALK[Math.floor((f + k) / 3) % TALK.length];

function makeUI(W) {
  const tag = () => uiPanel(1, 0.36, 512, 184);
  UI = { hook: uiPanel(1, 0.36, 1024, 368), tagP: tag(), tagG: tag(), tagA: tag(), tagB: tag(), tagS: tag(), last: {} };
  for (const k of ["hook", "tagP", "tagG", "tagA", "tagB", "tagS"]) { W.ov["v102" + k] = UI[k]; UI[k].visible = false; }
}
function paintTag(m, n, kind) { // kind: "" white, "red" empty, "gold" saved up
  const key = n + kind; if (m.userData.key === key) return; m.userData.key = key;
  const P = m.userData.P, g = P.g; g.clearRect(0, 0, 512, 184);
  const col = kind === "red" ? "#ff4a3d" : kind === "gold" ? "#ffd84a" : "#e8ecff";
  g.fillStyle = "rgba(10,12,24,0.84)"; rr(g, 16, 16, 480, 132, 66); g.fill();
  g.lineWidth = 9; g.strokeStyle = col; rr(g, 16, 16, 480, 132, 66); g.stroke();
  g.fillStyle = "rgba(10,12,24,0.84)"; g.beginPath(); g.moveTo(256 - 22, 146); g.lineTo(256 + 22, 146); g.lineTo(256, 176); g.closePath(); g.fill();
  g.fillStyle = col; g.font = `96px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(fmt(n), 256, 84, 440);
  P.tex.needsUpdate = true;
}
function paintHook(cover) { // cover = the thumbnail/cover still (f 1900): different words from the title, same promise
  const m = UI.hook, key = cover ? 2 : 1; if (m.userData.key === key) return; m.userData.key = key;
  const g = m.userData.P.g; g.clearRect(0, 0, 1024, 368); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (const [t, y, c] of cover ? [["WHY", 110, "#ffffff"], ["70,000?", 262, "#ffd84a"]] : [["GRANDPA STOPPED", 110, "#ffffff"], ["TALKING", 262, "#ffd84a"]]) {
    g.font = `150px ${HEADF}`; g.lineWidth = 26; g.strokeStyle = "#120c1a"; g.strokeText(t, 512, y, 980); g.fillStyle = c; g.fillText(t, 512, y, 980);
  }
  m.userData.P.tex.needsUpdate = true;
}
function paintPhone(W, mode, t) { // mode "update": the 1.02 pop-up, "notes": patch notes (known issue lights up at t > 40)
  const P = W.ov.phone.userData.P, g = P.g, w = 720, h = 1280; g.clearRect(0, 0, w, h);
  g.fillStyle = "#17181f"; rr(g, 20, 20, w - 40, h - 40, 90); g.fill();
  g.fillStyle = "#0d1020"; rr(g, 48, 48, w - 96, h - 96, 66); g.fill();
  g.fillStyle = "#17181f"; rr(g, w / 2 - 90, 62, 180, 36, 18); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(560, 48); g.lineTo(470, 260); g.lineTo(520, 330); g.lineTo(410, 520); g.moveTo(470, 260); g.lineTo(380, 290); g.stroke();
  g.textAlign = "left"; g.textBaseline = "middle";
  if (mode === "update") {
    const k = Math.min(1, t / 8);
    g.fillStyle = "#2f6fd6"; rr(g, 80, 300, w - 160, 560, 40); g.fill();
    g.fillStyle = "#cfe0ff"; g.font = `600 36px ${BODYF}`; g.fillText("EARTH UPDATE", 116, 370, w - 230);
    g.fillStyle = "#ffffff"; g.font = `120px ${HEADF}`; g.fillText("v1.02", 112, 480, w - 230);
    g.globalAlpha = k; g.fillStyle = "rgba(255,255,255,0.14)"; rr(g, 110, 570, w - 220, 230, 28); g.fill();
    g.fillStyle = "#cfe0ff"; g.font = `600 34px ${BODYF}`; g.fillText("Daily word limit", 140, 620, w - 280);
    g.fillStyle = "#ffd84a"; g.font = `110px ${HEADF}`; g.fillText("10,000", 136, 725, w - 280); g.globalAlpha = 1;
    g.fillStyle = "#3fbf5f"; rr(g, 80, 900, w - 160, 120, 60); g.fill(); g.fillStyle = "#ffffff"; g.font = `52px ${HEADF}`; g.textAlign = "center"; g.fillText("INSTALLED", w / 2, 962);
  } else {
    g.fillStyle = "#2f6fd6"; rr(g, 80, 140, w - 160, 150, 30); g.fill();
    g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.fillText("EARTH v1.02", 116, 196, w - 230);
    g.font = `600 34px ${BODYF}`; g.fillStyle = "#cfe0ff"; g.fillText("PATCH NOTES", 118, 252);
    const rows = [["✓", "10,000 words a day", "for everyone", "#3fbf5f"], ["✓", "Counter resets", "at midnight", "#3fbf5f"], ["⚠", "Known issue:", "unused words carry over", "#ff4a3d"]];
    rows.forEach((r, i) => {
      const k = Math.min(1, Math.max(0, (t - 3 - i * 8) / 6)); if (k <= 0) return; const y = 360 + i * 230;
      g.globalAlpha = k; const hot = i === 2 && t > 40;
      g.fillStyle = hot ? "rgba(255,74,61,0.18)" : "rgba(255,255,255,0.06)"; rr(g, 80, y, w - 160, 200, 28); g.fill();
      if (hot) { g.lineWidth = 6; g.strokeStyle = "#ff4a3d"; rr(g, 80, y, w - 160, 200, 28); g.stroke(); }
      g.fillStyle = r[3]; g.font = `bold 64px ${BODYF}`; g.fillText(r[0], 110, y + 100);
      g.fillStyle = "#ffffff"; g.font = `700 40px ${BODYF}`; g.fillText(r[1], 190, y + 72, w - 300); g.fillStyle = hot ? "#ffb4ad" : "#b9c2dc"; g.fillText(r[2], 190, y + 128, w - 300);
      g.globalAlpha = 1;
    });
  }
  P.tex.needsUpdate = true;
}
function paintIssue(W) { const P = W.ov.issue.userData.P; paintPanel(P.g, 1024, 600, { phase: "issue", ver: "v1.02", label: "KNOWN ISSUE", body: "Unused words carry over." }); P.tex.needsUpdate = true; }
function paintCard(W, k) {
  const P = W.ov.card.userData.P, g = P.g; g.clearRect(0, 0, 1024, 512);
  g.globalAlpha = k; g.fillStyle = "rgba(8,10,22,0.78)"; rr(g, 40, 40, 944, 432, 70); g.fill();
  g.lineWidth = 10; g.strokeStyle = "#ffd84a"; rr(g, 40, 40, 944, 432, 70); g.stroke();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `92px ${HEADF}`; g.fillText("WHO WOULD YOU SAVE", 512, 150, 880); g.fillStyle = "#ffd84a"; g.fillText("YOUR LAST WORDS FOR?", 512, 275, 880);
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(512 - 46, 380); g.lineTo(512 + 46, 380); g.lineTo(512, 440); g.closePath(); g.fill();
  g.globalAlpha = 1; P.tex.needsUpdate = true;
}
function paintDev(W, stamp, ss) {
  const P = W.devScreen, g = P.g, w = 1024, h = 640; g.fillStyle = "#0e1424"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#1c2440"; g.fillRect(0, 0, w, 70); g.fillStyle = "#c78bff"; g.font = `40px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("EARTH · BUG TRACKER", 30, 36);
  g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.fillText("BUG #0102", 40, 140);
  g.font = `600 34px ${BODYF}`;
  [["Title", "Unused words carry over"], ["Reported by", "Patch"], ["Affected", "Grandpa (70,000 saved)"], ["Priority", "—"]].forEach(([a, b], i) => { g.fillStyle = "#7f8db3"; g.fillText(a, 40, 230 + i * 62); g.fillStyle = "#ffffff"; g.fillText(b, 300, 230 + i * 62, 690); });
  if (stamp > 0) {
    g.save(); g.translate(760, 500); g.rotate(-0.18); const s = 1 + 0.6 * (1 - ss(stamp)); g.scale(s, s); g.globalAlpha = Math.min(1, stamp * 2);
    g.strokeStyle = "#3fbf5f"; g.lineWidth = 12; rr(g, -230, -80, 460, 160, 24); g.stroke(); g.fillStyle = "#3fbf5f"; g.font = `82px ${HEADF}`; g.textAlign = "center"; g.fillText("WON'T FIX ♥", 0, 6); g.restore();
  }
  P.tex.needsUpdate = true;
}

export function shot(f, A) {
  const { THREE, CH, W, SHOW, POSES, addPose, mixPose, placeChar, overlay, ss, ramp, lerp, setCast, camera } = A;
  const COVER = f === 1900 || f === 1901, IGC = f === 1901;   // 1900 = YouTube cover, 1901 = Instagram cover (3:4 grid-safe: text lower)
  if (f >= END && !COVER) return null;
  if (!UI) makeUI(W);
  for (const c of Object.values(CH)) { c.root.visible = false; c.root.rotation.x = 0; }
  for (const k of ["ava", "boss", "sam", "patch", "grandpa", "dev"]) setCast(CH[k], true);
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  for (const l of SHOW.room) l.intensity = 0;
  const X = SHOW.SX, blink = (k) => ((f + k) % 97 > 92 ? 1 : 0);   // never blinking on frame 0
  const lamps = (on, at, I = 170, n = 14) => {
    if (!on) { for (const l of SHOW.lamps) { l.visible = false; l.intensity = 0; } return; }
    const ls = SHOW.lamps.map((l) => [l, Math.hypot(l.position.x - at[0], l.position.z - at[2])]).sort((a, b) => a[1] - b[1]);
    ls.forEach(([l], k) => { l.visible = k < n; l.intensity = I; l.distance = 40; });
  };
  const sets = (dev) => { for (const l of A.SETS.hall) l.intensity = 0; for (const l of A.SETS.dev) l.intensity = dev ? l.userData.on : 0; };
  sets(false);
  const S = { look: "day", center: [X, 0, -60], shadowR: 30, dof: [0, 10], ov: [] };
  // counter tag over a character's head (screen space)
  const tags = [];
  const tagOn = (m, c, n, kind = "", up = 7.3) => tags.push([m, c, n, kind, up]);
  S.ov.push(() => {
    camera.updateMatrixWorld(); const v = new THREE.Vector3(), th = 2 * Math.tan((camera.fov * Math.PI) / 360);
    for (const [m, c, n, kind, up] of tags) {
      v.set(c.root.position.x, c.root.position.y + up, c.root.position.z); const dist = v.distanceTo(camera.position); v.project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.2 || Math.abs(v.y) > 1.2) continue;
      paintTag(m, n, kind); overlay(m, v.x, v.y, Math.min(0.075, Math.max(0.03, 1.5 / (dist * th))));
    }
  });

  // ---------------- park bench at the fountain plaza (bench i=0 faces the fountain)
  const BR = -3 * Math.PI / 4, BC = Math.cos(BR), BS = Math.sin(BR), B = [X - 55 + 6.7175, 0.3, -108 + 6.7175];
  const bw = (lx, y, lz) => [B[0] + lx * BC + lz * BS, y, B[2] - lx * BS + lz * BC];   // bench local -> world (local +z = the way the sitters face)
  const sitY = B[1] + 1.665 - 2.0, PS = [-5.0, 1.2], PRY = BR + 0.75;   // Grandpa alone on the bench; Patch stands by its end
  const benchCam = (lx, y, lz, tlx, ty, tlz, fov) => ({ pos: bw(lx, y, lz), look: bw(tlx, ty, tlz), fov });
  const bench = (look, patchOn, gFace, pFace, pPose, pry = PRY) => {
    S.look = look; S.center = bw(-1.5, 0, 1); S.shadowR = 18;
    if (look === "night") { S.sunFrom = [8, 70, -34]; lamps(true, B, 170); } else { lamps(look === "sunset", B, 60); S.sunFrom = look === "sunset" ? [60, 28, 40] : [40, 60, 30]; }
    S.motion = look !== "night"; S.t = f / 30;
    placeChar(CH.grandpa, bw(0, sitY, 0.05), BR, addPose(POSES.sit(), { neckY: patchOn ? -0.35 : 0 }), gFace, blink(11));
    if (patchOn) placeChar(CH.patch, bw(PS[0], B[1], PS[1]), pry, pPose || addPose(POSES.idle(f), { neckY: -0.25 }), pFace, blink(3));
  };
  const camA = (u) => benchCam(7.0 - u * 0.012, 6.0, 9.0 - u * 0.012, -2.2, 4.3, 0.5, 54);   // frame 0 + its rewatch twin (f404)

  if (f < 88 || COVER) { // 1: FRAME 0 hook (COVER = the same image, settled camera, cover text). Day 7: Grandpa silent at 70,000, Patch empty and shocked. Quick push in.
    bench("sunset", true, "smile", "shock", addPose(POSES.shock(), { neckY: -0.45 }), BR + 0.35);
    tagOn(UI.tagG, CH.grandpa, 70000, "gold"); tagOn(UI.tagP, CH.patch, 0, "red");
    const fc = COVER ? 30 : f, k = ss(ramp(fc, 0, 14)); S.cam = camA(fc * 0.5 - 14 * (1 - k)); if (IGC) S.cam.look[1] += 1.2; S.dof = [0.9, 10];
    S.ov.push(() => { paintHook(COVER); const p = 1 + 0.12 * (1 - ss(ramp(fc, 0, 8))); overlay(UI.hook, 0, IGC ? 0.6 : 0.82, 0.12 * p * (COVER ? 1.4 : 1)); });
    return S;
  }
  if (f < 166) { // 1b: "Never waste your ten thousand words before midnight": from Patch's side, Grandpa smiling at him
    bench("sunset", true, "smile", "worried");
    tagOn(UI.tagG, CH.grandpa, 70000, "gold"); tagOn(UI.tagP, CH.patch, 0, "red");
    const u = f - 88; S.cam = benchCam(9.5 - u * 0.012, 5.4, 4.0 + u * 0.01, -2.4, 4.0, 0.6, 50); S.dof = [0.9, 11];
    return S;
  }

  // ---------------- Main St, west sidewalk (shops), morning, motion on
  if (f < 323) {
    lamps(false); S.look = "day"; S.motion = true; S.t = f / 30; S.sunFrom = [40, 60, 30];
    if (f < 221) { // 2: Earth update 1.02 on Patch's phone
      placeChar(CH.patch, [X - 13.5, 0.5, -26], 0, addPose(POSES.idle(f), POSES.phone()), "shock", blink(3));
      const u = f - 166;
      S.cam = { pos: [X - 10.8, 5.4, -17.2 - u * 0.03], look: [X - 12.3, 4.1, -26], fov: 50 }; S.dof = [1.0, 9]; S.center = [X - 13, 0, -24]; S.shadowR = 16;
      S.ov.push(() => { paintPhone(W, "update", f - 172); overlay(W.ov.phone, 0.42, -0.2 - 0.6 * (1 - ss(ramp(f, 168, 178))), 0.5); });
      return S;
    }
    // the street: Ava + the Boss chatting by the bakery, Sam + Patch outside PIZZA
    const t = f - 221, lunch = f >= 283;
    const pz = -17.2, pk = lunch ? ss(ramp(f, 283, 312)) : 0;
    const pN = lunch ? lerp(8200, 0, pk) : 10000 - t * 26, pShock = f > 312;
    placeChar(CH.patch, [X - 14.9, 0.5, pz], Math.PI / 2 - 0.5, pShock ? addPose(POSES.shock(), { neckX: 0.1 }) : addPose(POSES.idle(f), { shRX: -0.5 - 0.3 * Math.sin(f * 0.5), elR: -1.0 }), pShock ? "shock" : "grin", blink(3), talk(f));
    placeChar(CH.sam, [X - 11.2, 0.5, pz], -Math.PI / 2 + 0.5, POSES.idle(f + 40), lunch ? "laugh" : "smile", blink(30), lunch ? null : (t > 20 ? talk(f, 4) : null));
    tagOn(UI.tagP, CH.patch, pN, pN <= 0 ? "red" : ""); tagOn(UI.tagS, CH.sam, lunch ? 6100 : 10000 - Math.max(0, t - 20) * 18);
    if (!lunch) { // 3: everyone gets ten thousand words a day
      placeChar(CH.ava, [X - 14.8, 0.5, -5.5], Math.PI / 2, addPose(POSES.idle(f + 9), { shRX: -0.35 + 0.2 * Math.sin(f * 0.3), elR: -0.8 }), "grin", blink(17), talk(f, 1));
      placeChar(CH.boss, [X - 12.0, 0.5, -5.5], -Math.PI / 2, POSES.idle(f + 70), "smile", blink(50), t > 30 ? talk(f, 6) : null);
      tagOn(UI.tagA, CH.ava, 10000 - t * 31); tagOn(UI.tagB, CH.boss, 10000 - Math.max(0, t - 30) * 15);
      S.cam = { pos: [X - 10.2, 6.2, 9 - t * 0.04], look: [X - 14, 3.8, -10], fov: 50 }; S.dof = [0.8, 16]; S.center = [X - 13, 0, -10]; S.shadowR = 22;
    } else { // 4: Patch used his up by lunch (his counter spins to 0; his mouth keeps moving, no sound)
      const u = f - 283;
      S.cam = { pos: [X - 11.4, 5.8, -5.5 - u * 0.03], look: [X - 13.05, 4.7, -17.2], fov: 48 }; S.dof = [0.9, 11.6]; S.center = [X - 13, 0, -16]; S.shadowR = 16;
    }
    return S;
  }

  // ---------------- back at the bench
  if (f < 372) { // 5: But Grandpa... stopped talking (day 1, counter frozen at 10,000)
    bench("day", false, "smile");
    tagOn(UI.tagG, CH.grandpa, 10000);
    const u = f - 323; S.cam = benchCam(6.0 - u * 0.02, 5.0, 7.5 - u * 0.02, 0, 3.6, 0, 46); S.dof = [1.0, 9.5];
    return S;
  }
  if (f < 436) { // 6: One day (20,000). Two days (30,000, night). A whole week (70,000, sunset = the frame-0 image).
    const step = f < 388 ? 0 : f < 404 ? 1 : 2, u = f - [372, 388, 404][step];
    bench(["day", "night", "sunset"][step], true, "smile", "worried");
    tagOn(UI.tagG, CH.grandpa, [20000, 30000, 70000][step], step === 2 ? "gold" : ""); tagOn(UI.tagP, CH.patch, [3100, 1400, 0][step], step === 2 ? "red" : "");
    S.cam = step === 0 ? benchCam(8.0 - u * 0.03, 5.6, 6.5, -2.2, 4.0, 0.5, 54) : step === 1 ? benchCam(5.0 - u * 0.03, 5.8, 10.5, -2.2, 4.2, 0.5, 56) : camA(u * 0.6);
    S.dof = [0.9, 10];
    return S;
  }
  if (f < 540) { // 7-8: Patch checks the patch notes; KNOWN ISSUE: unused words carry over. He looks up at Grandpa.
    const up = f >= 500;
    bench("sunset", true, up ? "smug" : "smile", up ? "shock" : "worried", up ? addPose(POSES.idle(f), { neckY: 0.15 }) : addPose(POSES.idle(f), POSES.phone()), up ? BR + 1.35 : PRY);
    tagOn(UI.tagG, CH.grandpa, 70000, "gold"); if (!up) tagOn(UI.tagP, CH.patch, 0, "red");
    if (!up) {
      const u = f - 436; S.cam = benchCam(1.4 + u * 0.01, 5.6, 8.2, -4.2, 4.3, 1.4, 48); S.dof = [0.9, 9];
      S.ov.push(() => { paintPhone(W, "notes", u + 2); overlay(W.ov.phone, 0.42, -0.2 - 0.6 * (1 - ss(ramp(f, 436, 446))), 0.5); });
    } else { // over Patch's shoulder at Grandpa, issue card at the top
      const u = f - 500; S.cam = benchCam(4.0 - u * 0.01, 5.6, 10.5, -1.8, 4.0, 0.5, 50); S.dof = [0.9, 11];
      S.ov.push(() => { paintIssue(W); overlay(W.ov.issue, -0.38, 0.72, 0.18 * Math.max(0.02, ss(ramp(f, 500, 508)))); });
    }
    return S;
  }

  // ---------------- the dock at the lake (lake centre X-100, z -172; dock planks z -149..-142, top y 1.025; water end z -149.45)
  if (f < 720 || f >= 776) {
    const DY = 1.025 - 1.65, gPos = [X - 101.55, DY, -147.6], pPos = [X - 98.6, DY, -145.8];   // legs out along the dock (bedSit)
    const SIT = A.bedSit; let gFace = "smile", pFace = "smile", gPose = SIT, pPose = SIT, gN = 70000, gMouth = null;
    S.center = [X - 100, 0, -150]; S.shadowR = 16; S.motion = true; S.t = f / 30;
    if (f < 596) { // 9: On Sunday, Grandpa took Patch to the lake (sunset, wide from the water, town + water tower behind)
      S.look = "sunset"; S.sunFrom = [60, 28, 40]; lamps(false);
      const u = f - 540;
      S.cam = { pos: [X - 108.5 + u * 0.02, 4.3, -161 + u * 0.03], look: [X - 99.5, 3.0, -148.5], fov: 50 }; S.dof = [0.8, 15];
      gPose = addPose(SIT, { neckY: -0.35 }); pPose = addPose(SIT, { neckY: 0.35 });
    } else if (f < 660) { // 10: and talked until the sun came up (night -> dawn time-lapse, counter running down)
      const night = f < 624; S.look = night ? "night" : "dusk"; S.sunFrom = night ? [8, 70, -34] : [-10, 22, -90];
      lamps(night, [X - 100, 0, -149], 120);
      gN = lerp(70000, 9000, ramp(f, 596, 660)); gFace = "laugh"; gMouth = talk(f, 2);
      gPose = addPose(SIT, { neckY: -0.4, shRZ: 0.35 + 0.25 * Math.sin(f * 0.35), shRX: -0.6, elR: -0.9 });
      pFace = f < 640 ? "laugh" : "smile"; pPose = addPose(SIT, { neckY: 0.4 });
      const u = f - 596;
      S.cam = { pos: [X - 102.6 + u * 0.01, 4.4, -158.4], look: [X - 100, 3.2, -147.2], fov: 48 }; S.dof = [0.9, 11];
    } else { // 11 + end card: dawn, from behind them over the water; counter hits 0; Patch leans on Grandpa
      S.look = "dusk"; S.sunFrom = [-10, 22, -90]; lamps(false);
      gN = f < 700 ? lerp(9000, 0, ramp(f, 660, 700)) : 0; gMouth = f < 700 ? talk(f, 2) : null;
      const lean = ss(ramp(f, 690, 712));
      gPose = addPose(SIT, { neckY: -0.25 * (1 - lean) }); pPose = addPose(SIT, { neckZ: 0.28 * lean, neckY: 0.3 * (1 - lean), waistZ: 0.08 * lean });
      const k = ss(ramp(f, 660, 845));
      S.cam = { pos: [X - 101.4 + 1.6 * k, 5.0 + 0.6 * k, -135.5 + 1.5 * k], look: [X - 100, 2.6, -162], fov: 50 }; S.dof = [0.7, 12];
      if (f >= 776) S.ov.push(() => { paintCard(W, ss(ramp(f, 778, 788))); overlay(W.ov.card, 0, 0.34, 0.2 * (0.8 + 0.2 * ss(ramp(f, 778, 788)))); });
    }
    placeChar(CH.grandpa, gPos, Math.PI, gPose, gFace, blink(11), gMouth);   // facing -z: Grandpa's inner arm = right, Patch's = left
    placeChar(CH.patch, pPos, Math.PI, pPose, pFace, blink(3));
    if (f < 776) tagOn(UI.tagG, CH.grandpa, gN, gN <= 0 ? "red" : "gold");   // hidden under the end card (it covered the question)
    return S;
  }

  // ---------------- 12: the Developer marks it WON'T FIX (locked office set)
  lamps(false); sets(true); S.look = "dev"; S.sunFrom = [10, 30, 30]; S.sunI = 0.1;
  const DX = A.SETS.DX; S.center = [DX, 0, -8]; S.shadowR = 16;
  const t = f - 720, back = ss(ramp(t, 26, 34)), drop = ss(ramp(t, 34, 40)), turn = ss(ramp(t, 40, 52));
  const typing = { shLX: -1.45, shRX: -1.45, elL: -0.15, elR: -0.15, shLZ: 0.05, shRZ: -0.05, wrL: 0.1 * Math.sin(t * 1.9), wrR: 0.1 * Math.sin(t * 2.3 + 1) };
  placeChar(CH.dev, [DX - 1.7, 0, lerp(-7.75, -5.9, back)], lerp(Math.PI, 0.45, turn), mixPose(addPose(POSES.idle(f), typing), POSES.idle(f), drop), turn > 0.5 ? "smug" : "smile", blink(5));
  paintDev(W, ramp(t, 20, 28), ss);
  A.SETS.leds.forEach((o, i) => { o.material.emissiveIntensity = (f + i * 7) % 23 < 3 ? 0.1 : 1.5; });
  S.cam = { pos: [DX + 3.2 - t * 0.015, 6.4 - t * 0.008, 6.5 - t * 0.03], look: [DX - 0.4, 4.7, -8.5], fov: 50 }; S.dof = [1.0, 13];
  return S;
}
