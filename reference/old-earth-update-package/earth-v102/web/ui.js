// Diegetic UI: the Earth Update pop-up (sky panel + floating cards), phone feed, Developer monitor, clocks, window views, chips.
import * as THREE from "./three.module.js";
import { Pen, INK, bodyFront, BOSS } from "./cast.js";

const HEAD = "'Archivo Black', 'Fira Sans', sans-serif";
const BODY = "'Fira Sans', 'DejaVu Sans', sans-serif";
const MONO = "'DejaVu Sans Mono', monospace";

export function canvasTex(w, h) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return { cv, g: cv.getContext("2d"), tex: t, key: null };
}
export const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
function wrap(g, text, x, y, maxW, lh) {
  const words = text.split(" "); let line = "", yy = y;
  for (const w of words) { const t = line ? line + " " + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, yy); line = w; yy += lh; } else line = t; }
  g.fillText(line, x, yy);
}
function globe(g, cx, cy, r) {
  g.fillStyle = "#3f8fd8"; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  g.fillStyle = "#5fbf5f";
  for (const [dx, dy, a, b] of [[-0.3, -0.2, 0.35, 0.28], [0.25, 0.15, 0.3, 0.4], [-0.1, 0.45, 0.25, 0.15]]) { g.beginPath(); g.ellipse(cx + dx * r, cy + dy * r, a * r, b * r, 0.4, 0, 7); g.fill(); }
  g.lineWidth = r * 0.12; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
}
function warnTri(g, cx, cy, s, col = "#ffd84a") {
  g.beginPath(); g.moveTo(cx, cy - s); g.lineTo(cx + s * 1.05, cy + s * 0.8); g.lineTo(cx - s * 1.05, cy + s * 0.8); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = s * 0.16; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  g.fillStyle = INK; g.fillRect(cx - s * 0.1, cy - s * 0.45, s * 0.2, s * 0.7); g.beginPath(); g.arc(cx, cy + s * 0.5, s * 0.12, 0, 7); g.fill();
}

/** Earth Update pop-up on a W x H (≈ 1024 x 600) context.
 *  o.phase: install | done | new | fine | issue | rested ; o.pct 0..1 */
export function paintPanel(g, W, H, o) {
  g.clearRect(0, 0, W, H);
  const red = o.phase === "issue", head = red ? "#e2453c" : o.phase === "fine" ? "#f08a2c" : "#2f6fd6";
  g.fillStyle = "rgba(20,24,40,0.35)"; rr(g, 26, 34, W - 40, H - 48, 46); g.fill();
  g.fillStyle = "#fbfcff"; rr(g, 16, 16, W - 40, H - 48, 46); g.fill();
  g.save(); rr(g, 16, 16, W - 40, H - 48, 46); g.clip(); g.fillStyle = head; g.fillRect(16, 16, W - 40, 150); g.restore();
  g.lineWidth = 12; g.strokeStyle = INK; rr(g, 16, 16, W - 40, H - 48, 46); g.stroke();
  if (red) warnTri(g, 104, 92, 46); else globe(g, 108, 92, 46);
  g.fillStyle = "#ffffff"; g.textBaseline = "middle"; g.textAlign = "left";
  g.font = `62px ${HEAD}`; g.fillText(red ? "KNOWN ISSUE" : "EARTH UPDATE", 178, 96);
  g.font = `800 54px ${BODY}`; g.textAlign = "right"; g.fillText(o.ver || "v1.01", W - 70, 96);
  g.textAlign = "left";
  if (o.phase === "install" || o.phase === "done") {
    const done = o.phase === "done";
    g.fillStyle = "#222634"; g.font = `800 64px ${BODY}`; g.fillText(done ? "Installed" : "Installing…", 70, 250);
    rr(g, 70, 320, W - 160, 72, 36); g.fillStyle = "#e3e8f2"; g.fill();
    const p = done ? 1 : Math.max(0.05, o.pct || 0);
    rr(g, 70, 320, (W - 160) * p, 72, 36); g.fillStyle = done ? "#3fbf5f" : "#2f6fd6"; g.fill();
    g.lineWidth = 8; g.strokeStyle = INK; rr(g, 70, 320, W - 160, 72, 36); g.stroke();
    g.font = `800 58px ${BODY}`; g.textAlign = "right"; g.fillStyle = "#222634"; g.fillText(Math.round(p * 100) + "%", W - 90, 250);
    if (done) {
      g.fillStyle = "#3fbf5f"; g.beginPath(); g.arc(430, 250, 34, 0, 7); g.fill();
      g.strokeStyle = "#ffffff"; g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); g.moveTo(414, 251); g.lineTo(426, 264); g.lineTo(448, 236); g.stroke();
    }
    g.fillStyle = "#7a8090"; g.font = `600 40px ${BODY}`; g.textAlign = "left"; g.fillText("Do not turn off your planet.", 70, 470);
  } else {
    const label = o.label || { new: "WHAT'S NEW", fine: "FINE PRINT", issue: "STATUS: WON'T FIX", rested: "SLEEP REPORT" }[o.phase];
    const body = o.body || {
      new: "Phone time is now taken from your sleep.",
      fine: "Phone time doesn't count while you're asleep.",
      issue: "Sleep-scrolling has no undo button.",
      rested: "Slept 8h. Scrolled 8h. Fully rested.",
    }[o.phase];
    g.fillStyle = head; g.font = `48px ${HEAD}`; g.fillText(label, 70, 232);
    g.fillStyle = "#222634"; g.font = `800 64px ${BODY}`;
    wrap(g, body, 70, 330, W - 150, 80);
  }
}
export function drawPanel(P, phase, pct, extra = {}) { paintPanel(P.g, P.cv.width, P.cv.height, { phase, pct, ...extra }); P.tex.needsUpdate = true; }

/** phone message bubble (W x H ≈ 760 x 230): typed text with cursor, then sent (blue + "Delivered") */
export function paintChat(g, W, H, o) {
  g.clearRect(0, 0, W, H);
  const sent = !!o.sent, x0 = 16, y0 = 16, w = W - 40, h = H - 70;
  g.fillStyle = "rgba(20,24,40,0.3)"; rr(g, x0 + 10, y0 + 12, w, h, 50); g.fill();
  g.fillStyle = sent ? "#2f7bf0" : "#ffffff"; rr(g, x0, y0, w, h, 50); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; rr(g, x0, y0, w, h, 50); g.stroke();
  g.font = `800 76px ${BODY}`; g.textBaseline = "middle"; g.textAlign = "left";
  g.fillStyle = sent ? "#ffffff" : "#222634";
  const tx = x0 + 50, ty = y0 + h / 2 + 4; g.fillText(o.text, tx, ty);
  if (!sent && Math.floor((o.t || 0) * 3) % 2 === 0) { const cw = g.measureText(o.text).width; g.fillStyle = "#2f7bf0"; g.fillRect(tx + cw + 8, ty - 38, 8, 76); }
  if (sent) { g.fillStyle = "#ffffff"; g.font = `700 34px ${BODY}`; g.textAlign = "right"; g.fillStyle = "#222634"; g.fillText("Delivered", W - 30, H - 22); }
}
/** yellow sticky note (W x H ≈ 420 x 400) */
export function paintSticky(g, W, H, lines) {
  g.clearRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H / 2); g.rotate(-0.06); g.translate(-W / 2, -H / 2);
  g.fillStyle = "rgba(20,24,40,0.25)"; g.fillRect(30, 34, W - 50, H - 50);
  g.fillStyle = "#ffe066"; g.fillRect(20, 20, W - 50, H - 50);
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(20, 20, W - 50, H - 50);
  g.fillStyle = "#f2cf3a"; g.fillRect(20, 20, W - 50, 46);
  g.fillStyle = "#222634"; g.font = `bold 66px 'Comic Relief', ${BODY}`; g.textAlign = "center"; g.textBaseline = "middle";
  lines.forEach((l, i) => g.fillText(l, W / 2 - 5, H / 2 + 20 + (i - (lines.length - 1) / 2) * 80));
  g.restore();
}
/** wall calendar page */
export function paintCalendar(g, W, H, day) {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#e2453c"; g.fillRect(0, 0, W, H * 0.28);
  g.fillStyle = "#ffffff"; g.font = `${Math.round(H * 0.14)}px ${HEAD}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TODAY", W / 2, H * 0.14);
  g.fillStyle = "#222634"; g.font = `${Math.round(H * 0.17)}px ${HEAD}`; g.fillText(day, W / 2, H * 0.6);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, W - 10, H - 10);
}

/** chat-style notification card (W x H ≈ 900 x 260): name + text (typing dots when text is null) */
export function paintNotif(g, W, H, o) {
  g.clearRect(0, 0, W, H);
  g.fillStyle = "rgba(20,24,40,0.35)"; rr(g, 22, 26, W - 32, H - 36, 50); g.fill();
  g.fillStyle = "#ffffff"; rr(g, 12, 12, W - 32, H - 36, 50); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; rr(g, 12, 12, W - 32, H - 36, 50); g.stroke();
  // boss avatar
  g.save(); g.beginPath(); g.arc(120, H / 2 - 6, 72, 0, 7); g.clip(); g.fillStyle = "#c9d6e8"; g.fillRect(40, 30, 170, 170);
  g.translate(48, 12); g.scale(0.26, 0.26); bodyFront(new Pen(g), BOSS, { mode: "stand", expr: "stern", seed: 7, facing: 0 }); g.restore();
  g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.arc(120, H / 2 - 6, 72, 0, 7); g.stroke();
  g.fillStyle = "#222634"; g.textAlign = "left"; g.textBaseline = "middle"; g.font = `58px ${HEAD}`; g.fillText("BOSS", 222, 78);
  g.fillStyle = "#7a8090"; g.font = `600 36px ${BODY}`; g.textAlign = "right"; g.fillText("now", W - 60, 78); g.textAlign = "left";
  if (o.text) { g.fillStyle = "#222634"; g.font = `800 58px ${BODY}`; g.fillText(o.text, 222, 160); }
  else for (let i = 0; i < 3; i++) { const up = Math.sin(o.t * 9 - i * 1.1) > 0.3 ? -10 : 0; g.fillStyle = "#7a8090"; g.beginPath(); g.arc(250 + i * 50, 160 + up, 15, 0, 7); g.fill(); }
}

/** small rounded chip with a tick (W x H ≈ 560 x 170) */
export function paintChip(g, W, H, text, col, tick = true) {
  g.clearRect(0, 0, W, H);
  g.fillStyle = col; rr(g, 12, 12, W - 24, H - 24, (H - 24) / 2); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; rr(g, 12, 12, W - 24, H - 24, (H - 24) / 2); g.stroke();
  g.font = `60px ${HEAD}`; g.textBaseline = "middle";
  const tw = g.measureText(text).width, x0 = W / 2 - (tw + (tick ? 70 : 0)) / 2;
  g.fillStyle = "#ffffff"; g.textAlign = "left"; g.fillText(text, x0, H / 2 + 3);
  if (tick) { g.strokeStyle = "#ffffff"; g.lineWidth = 13; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); const tx = x0 + tw + 22; g.moveTo(tx, H / 2 + 2); g.lineTo(tx + 14, H / 2 + 16); g.lineTo(tx + 44, H / 2 - 18); g.stroke(); }
}

export function drawMonitor(P, alert, t, o = {}) {
  const g = P.g, W = P.cv.width, H = P.cv.height;
  g.fillStyle = "#151824"; g.fillRect(0, 0, W, H);
  g.font = `bold 30px ${MONO}`; g.textAlign = "left"; g.textBaseline = "top";
  const lines = o.lines || ["$ deploy earth --v 1.01", "> feature: screen_time", "> sleep -= phone_minutes", "> status: OK", "> users: 8,100,000,000"];
  lines.forEach((l, i) => { g.fillStyle = i === (o.hi ?? 3) ? (o.hiCol || "#3fbf5f") : "#8fd0ff"; g.fillText(l, 30, 30 + i * 44); });
  if (alert) {
    const on = Math.floor(t * 4) % 2 === 0;
    g.fillStyle = on ? "#e2453c" : "#b8282e"; g.fillRect(0, 250, W, 250);
    warnTri(g, 120, 375, 60);
    g.fillStyle = "#ffffff"; g.font = `60px ${HEAD}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("KNOWN ISSUE", 210, 340);
    g.font = `800 40px ${BODY}`; g.fillText(o.sub || "users affected: 1", 212, 420);
  }
  P.tex.needsUpdate = true;
}
export function drawClock(P, text, col = "#ff4040") {
  const g = P.g, W = P.cv.width, H = P.cv.height;
  g.fillStyle = "#16171c"; g.fillRect(0, 0, W, H);
  g.fillStyle = col; g.font = `bold 150px ${MONO}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, W / 2, H / 2 + 6);
  P.tex.needsUpdate = true;
}
/** city through a window: mode day | dawn | evening | night */
export function drawWindow(P, mode) {
  const g = P.g, W = P.cv.width, H = P.cv.height;
  const sky = { day: ["#8fc1ef", "#d9ecfb"], dawn: ["#7f8fd0", "#ffc59a"], evening: ["#e27a5d", "#ffd59a"], night: ["#0d1638", "#233a74"] }[mode];
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (mode === "night") { g.fillStyle = "#fff6c8"; g.beginPath(); g.arc(W * 0.78, H * 0.2, 28, 0, 7); g.fill(); }
  if (mode === "day" || mode === "dawn") { g.fillStyle = mode === "day" ? "#fff4c0" : "#ffe08a"; g.beginPath(); g.arc(W * 0.25, H * (mode === "day" ? 0.22 : 0.6), 34, 0, 7); g.fill(); }
  let x = 0, k = 1;
  const bcol = { night: "#1a2240", evening: "#7a5070", dawn: "#6a6a98", day: "#7f93ad" }[mode];
  while (x < W) {
    const w = 60 + ((k * 37) % 50), h = H * (0.35 + ((k * 53) % 40) / 100);
    g.fillStyle = bcol; g.fillRect(x, H - h, w - 6, h);
    for (let yy = H - h + 14; yy < H - 10; yy += 26) for (let xx = x + 10; xx < x + w - 20; xx += 20) {
      if (((xx * 7 + yy * 13 + k) % 5) < (mode === "night" ? 2 : 1)) { g.fillStyle = mode === "night" ? "#ffd27a" : "#cfe6ff"; g.fillRect(xx, yy, 10, 14); }
    }
    x += w; k++;
  }
  P.tex.needsUpdate = true;
}
/** facade with a window grid (+ shop band on the ground floor) */
export function facadeTex(base, seed) {
  const P = canvasTex(256, 256), g = P.g;
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const x = 18 + c * 60, y = 18 + r * 60;
    g.fillStyle = "#3a3f52"; g.fillRect(x - 4, y - 4, 44, 48);
    g.fillStyle = ((r * 4 + c + seed) % 5 === 0) ? "#ffe39a" : "#a9cbe8"; g.fillRect(x, y, 36, 40);
    g.fillStyle = "rgba(255,255,255,.45)"; g.fillRect(x + 4, y + 4, 8, 30);
  }
  P.tex.wrapS = P.tex.wrapT = THREE.RepeatWrapping; P.tex.needsUpdate = true;
  return P.tex;
}

// ---------------- the phone feed ----------------
export const POSTS = [
  { date: "Last week", bg: ["#bfe3ff", "#f7e3a6"], expr: "grin", pose: { r: "up" }, prop: "beach" },
  { date: "2025", bg: ["#ffd6e8", "#ffe9a8"], expr: "laugh", pose: null, prop: "cake" },
  { date: "2023", bg: ["#d8e2ee", "#b7c4d4"], expr: "smile", pose: { r: "point" }, prop: "office" },
  { date: "2021", bg: ["#c9f0c9", "#9ed3f7"], expr: "relief_open", pose: { l: "up", r: "up" }, prop: "gym" },
  { date: "2019", bg: ["#ffe0c2", "#ffc89a"], expr: "smile_closed", pose: null, prop: "selfie" },
  { date: "2017", bg: ["#e6dcff", "#bfe3ff"], expr: "grin", pose: { l: "up" }, prop: "cake" },
  { date: "2016", bg: ["#d8f2ff", "#f2e6c9"], expr: "laugh", pose: null, prop: "beach" },
  { date: "2014", bg: ["#bfe8ff", "#9fd48a"], expr: "grin", pose: { r: "up" }, prop: "picnic" },
];
const photoCache = new Map();
function photo(i) {
  if (photoCache.has(i)) return photoCache.get(i);
  const P = POSTS[i], cv = document.createElement("canvas"); cv.width = 520; cv.height = 420;
  const g = cv.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 420); gr.addColorStop(0, P.bg[0]); gr.addColorStop(1, P.bg[1]); g.fillStyle = gr; g.fillRect(0, 0, 520, 420);
  if (P.prop === "beach") { g.fillStyle = "#f2d08a"; g.fillRect(0, 300, 520, 120); g.fillStyle = "#e2453c"; g.beginPath(); g.moveTo(400, 120); g.lineTo(500, 190); g.lineTo(300, 190); g.fill(); g.fillStyle = "#6b4a2e"; g.fillRect(398, 185, 6, 140); }
  if (P.prop === "cake") { g.fillStyle = "#f4f1e8"; g.fillRect(360, 250, 120, 80); g.fillStyle = "#ff7aa8"; g.fillRect(360, 250, 120, 22); g.fillStyle = "#ffd84a"; for (const x of [385, 420, 455]) g.fillRect(x, 220, 8, 30); }
  if (P.prop === "office") { g.fillStyle = "#8a6a4a"; g.fillRect(0, 300, 520, 120); g.fillStyle = "#2b2d36"; g.fillRect(360, 200, 120, 80); g.fillStyle = "#8fd0ff"; g.fillRect(368, 208, 104, 64); }
  if (P.prop === "gym") { g.fillStyle = "#555b66"; g.fillRect(340, 230, 160, 14); g.fillStyle = "#2b2d36"; g.fillRect(330, 205, 26, 64); g.fillRect(484, 205, 26, 64); }
  if (P.prop === "selfie") { g.fillStyle = "#e9a0b8"; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(360 + (k % 3) * 55, 120 + Math.floor(k / 3) * 70, 22, 0, 7); g.fill(); } }
  if (P.prop === "picnic") { g.fillStyle = "#7fbf5f"; g.fillRect(0, 300, 520, 120); g.fillStyle = "#e2453c"; g.fillRect(320, 320, 180, 60); g.fillStyle = "#ffffff"; for (let x = 320; x < 500; x += 30) g.fillRect(x, 320, 15, 60); g.fillStyle = "#b88a55"; g.fillRect(360, 280, 70, 50); }
  g.save(); g.translate(20, -14); g.scale(0.45, 0.45);
  bodyFront(new Pen(g), i === 7 ? { ...BOSS, hair: "#4a3828", moustache: "#4a3828" } : BOSS, { mode: "stand", expr: P.expr, seed: 7, pose: P.pose, facing: 0 });
  g.restore();
  if (i === 7) { g.fillStyle = "rgba(255,226,160,.28)"; g.fillRect(0, 0, 520, 420); }
  photoCache.set(i, cv); return cv;
}
function heart(g, x, y, s, filled) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(-30, 0, -26, -24, -10, -22); g.bezierCurveTo(-3, -21, 0, -15, 0, -11);
  g.bezierCurveTo(0, -15, 3, -21, 10, -22); g.bezierCurveTo(26, -24, 30, 0, 0, 22); g.closePath();
  if (filled) { g.fillStyle = "#ff3b5c"; g.fill(); }
  g.lineWidth = 3.5; g.strokeStyle = filled ? "#c0183a" : "#222634"; g.stroke(); g.restore();
}
/** scroll: post index (float) at the top; pops[i] = frames since that post's heart popped (<0 = not yet); stamp 0..1 */
export function drawFeed(P, scroll, pops, stamp = 0) {
  const g = P.g, W = P.cv.width, H = P.cv.height;
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H);
  const postH = 640, top = 150;
  for (let i = 0; i < POSTS.length; i++) {
    const y = top + (i - scroll) * postH;
    if (y > H || y + postH < 0) continue;
    g.save(); g.beginPath(); g.arc(70, y + 52, 36, 0, 7); g.clip(); g.fillStyle = "#c9d6e8"; g.fillRect(30, y + 10, 80, 80); g.drawImage(photo(i), 150, 30, 150, 150, 34, y + 16, 72, 72); g.restore();
    g.fillStyle = "#222634"; g.font = `800 40px ${BODY}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("Boss", 124, y + 36);
    g.fillStyle = "#7a8090"; g.font = `600 34px ${BODY}`; g.fillText(POSTS[i].date, 124, y + 76);
    g.drawImage(photo(i), 40, y + 112, 520, 420);
    const d = pops[i] ?? -1, on = d >= 0, s = !on ? 1 : d < 4 ? 1 + 0.45 * d : d < 9 ? 2.8 - 0.36 * (d - 4) : 1;
    heart(g, 84, y + 585, 1.5 * s, on);
    if (on) { g.fillStyle = "#222634"; g.font = `800 34px ${BODY}`; g.fillText("Liked by Max", 140, y + 588); }
  }
  if (stamp > 0) {
    const s = stamp < 0.3 ? 2.2 - 4 * stamp : 1;
    g.save(); g.translate(W / 2, 470); g.rotate(-0.18); g.scale(s, s); g.globalAlpha = Math.min(1, stamp * 4);
    g.lineWidth = 12; g.strokeStyle = "#e2453c"; rr(g, -230, -85, 460, 170, 24); g.stroke();
    g.fillStyle = "#e2453c"; g.font = `120px ${HEAD}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("2014", 0, 6);
    g.restore();
  }
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, 130);
  g.fillStyle = "#222634"; g.font = `800 32px ${BODY}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("3:12", 40, 36);
  g.textAlign = "right"; g.fillText("100%", W - 40, 36);
  g.textAlign = "left"; g.font = `48px ${HEAD}`; g.fillText("Feed", 40, 96);
  g.fillStyle = "#e3e8f2"; g.fillRect(0, 128, W, 3);
  P.tex.needsUpdate = true;
}
