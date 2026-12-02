// Cast + effect cards for "Earth Update v1.01 — Screen Time"
import { Pen, INK, SKINS, bodyFront, rrect, fxSplash, fxPuff, fxBurst, DEF_LIGHT } from "./toonbase.js";
export { Pen, INK, bodyFront, fxSplash, fxPuff, fxBurst, DEF_LIGHT };

export const MAX = { jacket: "#2f8f9d", pants: "#3b5b9a", boots: "#f4f1ea", hat: "hair", hair: "#3a2a20", skin: SKINS[1], buttons: "#2f8f9d" };
export const DEV = { jacket: "#5b4a8a", pants: "#2e3140", boots: "#f4f1ea", hat: "headphones", hair: "#1e1a22", skin: SKINS[0], buttons: "#5b4a8a" };
export const BOSS = { jacket: "#2c3550", pants: "#2c3550", boots: "#1d1b22", hat: "hair", hair: "#8a8f99", skin: SKINS[2], buttons: "#d9dde0", moustache: "#6a6f78", build: "stout" };
const COATS = ["#c25a7a", "#d9a441", "#5d7a3a", "#3f6fb5", "#b5653f", "#7b5ac9", "#2f5f6a", "#8c3b4a"];
const HAIR = ["#3a2a20", "#6b4a2e", "#1e1a22", "#b88a55", "#8a8f99"];
export const folk = (v) => {
  const o = { jacket: COATS[v % 8], pants: ["#3b3f52", "#3b5b9a", "#5a4636"][v % 3], boots: "#4a3426", skin: SKINS[v % 4], hat: "hair", hair: HAIR[v % 5],
    buttons: COATS[v % 8] };
  if (v % 3 === 1) o.dress = ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3];
  if (v % 5 === 2) o.moustache = "#3a2a20";
  return o;
};

/** sleep battery on a 300 x 160 canvas: level 0..1 */
export function fxBattery(p, level) {
  const col = level > 0.6 ? "#3fbf5f" : level > 0.3 ? "#f0b429" : "#e2453c";
  p.poly(rrect(20, 25, 250, 135, 18), "#ffffff", 9);
  p.poly(rrect(250, 58, 280, 102, 6), INK, 0);
  const w = Math.max(0.04, level) * 206;
  p.poly(rrect(32, 37, 32 + w, 123, 10), col, 0);
  // little "z" moon mark
  p.g.fillStyle = INK; p.g.font = "bold 54px Arial"; p.g.textAlign = "center"; p.g.textBaseline = "middle";
  p.g.fillText("z", 140, 80);
}
export function fxHeart(p, t) { // 300 x 300, pops in
  const s = t < 0.3 ? 0.3 + 2.6 * t : 1.08 - 0.08 * Math.min(1, (t - 0.3) * 4);
  const g = p.g; g.save(); g.translate(150, 160); g.scale(s, s); g.translate(-150, -160);
  g.beginPath(); g.moveTo(150, 250);
  g.bezierCurveTo(40, 170, 20, 90, 85, 70); g.bezierCurveTo(125, 58, 145, 85, 150, 105);
  g.bezierCurveTo(155, 85, 175, 58, 215, 70); g.bezierCurveTo(280, 90, 260, 170, 150, 250); g.closePath();
  g.fillStyle = "#ff3b5c"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.ellipse(100, 105, 16, 22, -0.5, 0, 7); g.fill();
  g.restore();
}
export function fxBulb(p, t) { // 300 x 400
  const glow = 0.5 + 0.5 * Math.sin(t * 12);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.stroke([[150 + Math.cos(a) * 95, 150 + Math.sin(a) * 95], [150 + Math.cos(a) * (120 + 15 * glow), 150 + Math.sin(a) * (120 + 15 * glow)]], 10, "#ffd84a"); }
  p.ell(150, 150, 72, 76, "#fff3a0", 10);
  p.poly(rrect(112, 220, 188, 290, 10), "#9aa1a8", 9);
  p.stroke([[118, 245], [182, 245]], 6); p.stroke([[118, 268], [182, 268]], 6);
  p.stroke([[130, 175], [150, 120], [170, 175]], 7, "#d9a441");
}
export function fxZ(p, t) {
  const s = 0.6 + 0.6 * t; p.g.globalAlpha = Math.min(1, 3 * (1 - t));
  const pts = [[150 - 60 * s, 150 - 60 * s], [150 + 60 * s, 150 - 60 * s], [150 - 60 * s, 150 + 60 * s], [150 + 60 * s, 150 + 60 * s]];
  p.g.lineCap = "round"; p.g.lineJoin = "round"; p.stroke(pts, 34 * s, INK); p.stroke(pts, 18 * s, "#ffffff"); p.g.globalAlpha = 1;
}
export function fxPhone(p, spin) { // 200 x 300 flying phone
  const g = p.g; g.save(); g.translate(100, 150); g.rotate(spin); g.translate(-100, -150);
  p.poly(rrect(55, 50, 145, 250, 18), "#22232b", 9); p.poly(rrect(66, 64, 134, 236, 10), "#6fc3ff", 0);
  g.restore();
}
export function fxCoffeeSteam(p, t) {
  for (let i = 0; i < 3; i++) { const x = 100 + i * 50, y0 = 250 - ((t * 200 + i * 60) % 200); p.g.globalAlpha = 0.6; p.stroke([[x, y0], [x + 15, y0 - 30], [x, y0 - 60]], 12, "#ffffff"); }
  p.g.globalAlpha = 1;
}

/** teleport poof on a 400 x 400 canvas; t 0..1 (cloud burst + sparkles) */
export function fxPoof(p, t) {
  const g = p.g, k = t < 0.22 ? t / 0.22 : 1, fade = t < 0.45 ? 1 : Math.max(0, 1 - (t - 0.45) / 0.55);
  const R = 60 + 75 * k, n = 8, blobs = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + 0.4; const r = (42 + 16 * (i % 3)) * (0.45 + 0.55 * k) * (0.35 + 0.65 * fade); blobs.push([200 + R * 0.72 * Math.cos(a), 205 + R * 0.6 * Math.sin(a), r]); }
  blobs.push([200, 205, (60 + 30 * k) * (0.3 + 0.7 * fade)]);
  g.globalAlpha = Math.min(1, fade * 1.4);
  for (const [x, y, r] of blobs) p.ell(x, y, r + 7, (r + 7) * 0.9, INK, 0);
  for (const [x, y, r] of blobs) p.ell(x, y, r, r * 0.9, "#f4f2ff", 0);
  for (const [x, y, r] of blobs) p.ell(x - r * 0.25, y - r * 0.3, r * 0.35, r * 0.22, "#ffffff", 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.2, d = R * 1.35 + 20 * t, s = 16 * (1 - t) + 6, cx = 200 + d * Math.cos(a), cy = 205 + d * 0.85 * Math.sin(a);
    p.poly([[cx, cy - s * 1.8], [cx + s * 0.5, cy - s * 0.5], [cx + s * 1.8, cy], [cx + s * 0.5, cy + s * 0.5], [cx, cy + s * 1.8], [cx - s * 0.5, cy + s * 0.5], [cx - s * 1.8, cy], [cx - s * 0.5, cy - s * 0.5]], "#ffd84a", 4);
  }
  g.globalAlpha = 1;
}
/** cobweb in a corner on a 300 x 300 canvas */
export function fxWeb(p) {
  const g = p.g; g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const a = (i / 5) * Math.PI / 2; g.beginPath(); g.moveTo(10, 10); g.lineTo(10 + 270 * Math.cos(a), 10 + 270 * Math.sin(a)); g.stroke(); }
  for (let r = 50; r <= 250; r += 50) { g.beginPath(); for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2, rr = r * (i % 2 ? 0.92 : 1); const x = 10 + rr * Math.cos(a), y = 10 + rr * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
}
