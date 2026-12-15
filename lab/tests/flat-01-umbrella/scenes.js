// FLAT-01 "The Umbrella": the sets (flat shapes, two tones, muted warm, NO outlines). Every function is pure in (frame, args).
import { P, rnd, mix, pg, sm, rr, fill, circ, ell, rim, seg, clamp } from '/lib.js';

export const SKY = {
  gold: ['#f8e9d4', '#f5ddc2', '#f2d0b0', '#eec4a2'],
  rainy: ['#f3e4d3', '#eed8c3', '#e8cdb8', '#e2c3ae'],
  grey: ['#e9e5df', '#e0dcd6', '#d8d4cf', '#cfcdcc'],
};
const SUN = { gold: ['#fde6bf', '#feeed2', '#fff7e8'], rainy: ['#fbe7c9', '#fdf0da', '#fff8ec'], grey: ['#efebe4', '#f5f2ec', '#faf8f4'] };
const BPAL = ['#e0c5b3', '#d3b7a6', '#c6b5a9', '#d9c2c6', '#bfc9ba', '#e4cdb6'];
const BPAL_G = ['#cfcac4', '#c4c0bc', '#d6d1cb', '#bdbcbc'];

export function sky(x, kind = 'gold', o = {}) {
  const c = SKY[kind], y = o.ys || [-700, 520, 800, 1040];
  y.forEach((y0, i) => { x.fillStyle = c[i]; x.fillRect(-900, y0, 2900, (y[i + 1] ?? 2100) - y0); });
  const sx = o.sx ?? 260, sy = o.sy ?? 1000;
  [[190, SUN[kind][0]], [128, SUN[kind][1]], [80, SUN[kind][2]]].forEach(([r, col]) => circ(x, sx, sy, r * (o.sun ?? 1), col));
}
export function buildings(x, o) {
  const { y0, x0 = -700, x1 = 1800, seed = 1, hmin = 280, hmax = 700, pal = BPAL, lit = 0.45, tone = 0 } = o;
  let bx = x0, i = 0;
  while (bx < x1) {
    const w = 150 + rnd(seed * 31 + i) * 150, h = hmin + rnd(seed * 17 + i * 3) * (hmax - hmin), col = mix(pal[(i + seed) % pal.length], '#f6e8d6', tone);
    rr(x, bx, y0 - h, w, h, [10, 10, 0, 0]); fill(x, col); x.fillStyle = mix(col, '#7a6a60', 0.16); x.fillRect(bx + w * 0.62, y0 - h + 14, w * 0.38, h - 14);
    rr(x, bx - 4, y0 - h - 12, w + 8, 22, 8); fill(x, mix(col, '#8c796b', 0.22));
    const cols = Math.max(1, Math.floor(w / 62)), rows = Math.max(1, Math.floor((h - 60) / 96));
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const on = rnd(seed * 101 + i * 13 + r * 7 + k) < lit; rr(x, bx + 18 + k * ((w - 36) / cols) + 6, y0 - h + 40 + r * 96, 32, 50, 8); fill(x, on ? '#fbe2b0' : mix(col, '#ffffff', 0.34)); }
    bx += w + 6 + rnd(seed + i) * 16; i++;
  }
}
// wet street: sidewalk + curb + road, warm reflections of the windows
export function ground(x, y0, o = {}) {
  const { kind = 'gold', gl = 0 } = o, g = kind === 'grey';
  x.fillStyle = g ? '#d7d2cb' : '#e8d9c6'; x.fillRect(-900, y0, 2900, 170); x.fillStyle = g ? '#c4beb7' : '#d2bfa9'; x.fillRect(-900, y0 + 170, 2900, 20);
  x.fillStyle = g ? '#bfb8b2' : '#c8b6aa'; x.fillRect(-900, y0 + 190, 2900, 2000);
  x.fillStyle = 'rgba(255,236,196,0.30)'; for (let k = 0; k < 8; k++) { const px = -600 + k * 300 + rnd(k) * 120; rr(x, px, y0 + 210, 70 + rnd(k + 9) * 70, 700, 30); x.fill(); }
  x.fillStyle = 'rgba(255,248,236,0.4)'; for (let k = 0; k < 7; k++) { rr(x, -700 + k * 330, y0 + 900 + (k % 2) * 60, 170, 14, 7); x.fill(); }
}
export function busSign(x, px, gy, f = 0) {
  rr(x, px - 8, gy - 520, 16, 540, 6); fill(x, '#98a5ab'); rr(x, px + 2, gy - 520, 6, 540, 3); fill(x, '#7e8c93');
  circ(x, px, gy - 560, 82, '#7e97a5'); circ(x, px, gy - 560, 70, '#f9f1e0');
  rr(x, px - 38, gy - 600, 76, 56, 12); fill(x, '#6f8fa3'); rr(x, px - 28, gy - 592, 56, 22, 5); fill(x, '#f9f1e0'); circ(x, px - 22, gy - 540, 8, '#3c4048'); circ(x, px + 22, gy - 540, 8, '#3c4048');
}
export function bus(x, px, gy, s = 1) {
  x.save(); x.translate(px, gy); x.scale(s, s);
  rr(x, 0, -330, 900, 290, [46, 46, 14, 14]); fill(x, '#78a5a3'); x.fillStyle = '#6a9795'; x.fillRect(0, -130, 900, 90); x.fillStyle = '#f0e5cd'; x.fillRect(0, -160, 900, 22);
  for (let k = 0; k < 6; k++) { rr(x, 40 + k * 134, -300, 112, 120, 14); fill(x, '#fbe3b2'); rr(x, 40 + k * 134, -300, 112, 40, [14, 14, 0, 0]); fill(x, 'rgba(255,255,255,0.4)'); }
  rr(x, -22, -300, 36, 220, 10); fill(x, '#fbe3b2'); ell(x, -70, -110, 120, 60, 'rgba(255,236,170,0.55)');
  for (const wx of [170, 700]) { circ(x, wx, -34, 56, '#3d424a'); circ(x, wx, -34, 26, '#c9ccd2'); }
  x.restore();
}
export function lamp(x, px, gy, f = 0, h = 520) {
  rr(x, px - 7, gy - h, 14, h, 5); fill(x, '#7f8b92'); ell(x, px, gy - h, 120, 120, 'rgba(255,230,170,0.25)'); circ(x, px, gy - h, 66, 'rgba(255,230,170,0.32)'); circ(x, px, gy - h, 26, '#fff0c4');
}
export function tree(x, px, gy, h, c1, c2, bare = 0) {
  rr(x, px - 18, gy - h * 0.6, 36, h * 0.6, 8); fill(x, '#8b6d5a');
  if (bare < 1) for (const [dx, dy, r] of [[0, -0.78, 0.34], [-0.26, -0.62, 0.26], [0.26, -0.64, 0.27], [-0.06, -0.96, 0.24]]) { circ(x, px + dx * h, gy + dy * h, r * h * (1 - bare), c1); circ(x, px + dx * h + 14, gy + dy * h + 10, r * h * 0.72 * (1 - bare), c2); }
  if (bare > 0.2) { x.strokeStyle = '#8b6d5a'; x.lineWidth = 12; x.lineCap = 'round'; for (const [a, b, c, d] of [[0, -0.5, -0.3, -0.9], [0, -0.55, 0.28, -0.95], [0, -0.7, 0.02, -1.1]]) { x.beginPath(); x.moveTo(px + a * h, gy + b * h); x.lineTo(px + c * h, gy + d * h); x.stroke(); } }
}
// a small full-body person seen from the front or back (wide shots): feet at (cx, fy)
export function walker(x, o) {
  const { cx, fy, h = 300, skin = '#f0c7a8', hair = '#a65b3b', coat = '#58708a', legs = '#4d5560', ph = 0, back = false, longHair = false, hairLen = 0, bob = 1 } = o;
  const u = h / 300, sw = Math.sin(ph) * 26 * u, by = fy - Math.abs(Math.sin(ph)) * 8 * u * bob;
  x.save(); x.lineCap = 'round';
  x.strokeStyle = legs; x.lineWidth = 26 * u; x.beginPath(); x.moveTo(cx - 14 * u, by - 100 * u); x.lineTo(cx - 14 * u + sw, fy - 6); x.moveTo(cx + 14 * u, by - 100 * u); x.lineTo(cx + 14 * u - sw, fy - 6); x.stroke();
  x.strokeStyle = '#3c3a40'; x.lineWidth = 30 * u; for (const s of [1, -1]) { x.beginPath(); x.moveTo(cx + s * 14 * u + s * -sw, fy - 4); x.lineTo(cx + s * 14 * u + s * -sw + 10 * u, fy - 4); x.stroke(); }
  rr(x, cx - 44 * u, by - 230 * u, 88 * u, 140 * u, 26 * u); fill(x, coat); x.fillStyle = mix(coat, '#000000', 0.12); x.fillRect(cx + 10 * u, by - 218 * u, 34 * u, 120 * u);
  circ(x, cx, by - 262 * u, 36 * u, skin);
  if (back) { circ(x, cx, by - 266 * u, 38 * u, hair); } else { sm(x, [[cx - 38 * u, by - 262 * u], [cx - 30 * u, by - 300 * u], [cx + 30 * u, by - 302 * u], [cx + 38 * u, by - 262 * u], [cx + 12 * u, by - 278 * u], [cx - 20 * u, by - 276 * u]]); fill(x, hair); }
  if (longHair) rr(x, cx - 38 * u, by - 276 * u, 76 * u, (hairLen || 80) * u, 22 * u), fill(x, hair);
  x.restore();
}
// the closed red umbrella (story prop): handle at (hx,hy), tip direction angle a, length L
export function closedUmbrella(x, hx, hy, a, L = 420) {
  x.save(); x.translate(hx, hy); x.rotate(a);
  x.strokeStyle = '#8d6248'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -60); x.stroke(); x.beginPath(); x.arc(-22, 0, 22, 0, Math.PI, false); x.stroke();
  const p = () => { x.beginPath(); x.moveTo(-14, -60); x.quadraticCurveTo(-44, -L * 0.45, -10, -L * 0.88); x.lineTo(0, -L); x.lineTo(10, -L * 0.88); x.quadraticCurveTo(44, -L * 0.45, 14, -60); x.closePath(); };
  rim(x, p, P.red, P.redRim, 7, 0); x.save(); p(); x.clip(); x.fillStyle = P.redSh; x.fillRect(4, -L, 60, L); x.strokeStyle = 'rgba(120,26,22,0.4)'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(k * 12, -62); x.quadraticCurveTo(k * 22, -L * 0.5, k * 4, -L * 0.95); x.stroke(); } x.restore();
  rr(x, -26, -L * 0.45, 52, 16, 8); fill(x, '#d6b46a'); x.restore();
}
export function houseRow(x, o) {
  const { y0, x0 = -700, x1 = 1900, seed = 1, s = 1, lit = 0.5 } = o; let bx = x0, i = 0;
  const WALL = ['#e6cdb7', '#d9bfa8', '#cdbfae', '#dcc5c0', '#c6cfbe'], ROOF = ['#b58478', '#a07a74', '#9a8a7e', '#b8998a'];
  while (bx < x1) {
    const w = (190 + rnd(seed * 13 + i) * 110) * s, h = (190 + rnd(seed * 29 + i) * 90) * s, col = WALL[(i + seed) % WALL.length], rf = ROOF[(i * 2 + seed) % ROOF.length];
    rr(x, bx, y0 - h, w, h, 4); fill(x, col); x.fillStyle = mix(col, '#7a6a60', 0.14); x.fillRect(bx + w * 0.64, y0 - h, w * 0.36, h);
    pg(x, [[bx - 14 * s, y0 - h], [bx + w / 2, y0 - h - 110 * s], [bx + w + 14 * s, y0 - h]]); fill(x, rf); pg(x, [[bx + w / 2, y0 - h - 110 * s], [bx + w + 14 * s, y0 - h], [bx + w * 0.5, y0 - h]]); fill(x, mix(rf, '#5a4a48', 0.22));
    if (i % 3 === 0) { rr(x, bx + w * 0.7, y0 - h - 130 * s, 26 * s, 70 * s, 3); fill(x, '#9a7d72'); }
    rr(x, bx + w * 0.14, y0 - h * 0.78, 44 * s, 56 * s, 8); fill(x, rnd(i + seed) < lit ? '#fbe2b0' : '#f0e6d8'); rr(x, bx + w * 0.5, y0 - h * 0.78, 44 * s, 56 * s, 8); fill(x, rnd(i + seed + 5) < lit ? '#fbe2b0' : '#f0e6d8');
    rr(x, bx + w * 0.34, y0 - h * 0.42, 50 * s, h * 0.42, [20 * s, 20 * s, 0, 0]); fill(x, '#a98672');
    bx += w + 20 * s + rnd(i * 3 + seed) * 24; i++;
  }
}
export function rainWindow(x, f, wx, wy, ww, wh, tone = 'warm', seed = 3) {
  rr(x, wx - 18, wy - 18, ww + 36, wh + 36, 14); fill(x, '#a98a72');
  x.save(); rr(x, wx, wy, ww, wh, 6); x.clip();
  const g = x.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, tone === 'warm' ? '#e7dccd' : '#d9dde0'); g.addColorStop(1, tone === 'warm' ? '#f3e1c8' : '#e8e9e8'); x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
  const t = f / 30; x.strokeStyle = 'rgba(255,255,255,0.75)'; x.lineWidth = 5; x.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const px = wx + rnd(i * 3 + seed) * ww, y = wy + ((rnd(i + seed) * wh + t * (110 + rnd(i * 5) * 80)) % wh); x.beginPath(); x.moveTo(px, y - 4); x.lineTo(px + 3, y + 36 + rnd(i) * 40); x.stroke(); }
  x.fillStyle = 'rgba(140,150,160,0.18)'; for (let i = 0; i < 20; i++) circ(x, wx + rnd(i * 7 + seed) * ww, wy + rnd(i * 9 + seed) * wh, 5 + rnd(i) * 7);
  x.restore();
  x.fillStyle = '#a98a72'; x.fillRect(wx + ww / 2 - 6, wy, 12, wh); x.fillRect(wx, wy + wh * 0.45, ww, 10);
}
// a small room (shot 10): world 2300 wide; window left, bed middle, the red umbrella on its hook right
export function room(x, f, drawUmbrella) {
  x.fillStyle = '#ecd7c0'; x.fillRect(-400, -300, 3200, 1900); x.fillStyle = '#e2cbb2'; for (let k = 0; k < 16; k++) x.fillRect(-400 + k * 210, -300, 20, 1650);
  x.fillStyle = '#b79a82'; x.fillRect(-400, 1330, 3200, 700); x.fillStyle = '#a58a74'; for (let k = 0; k < 14; k++) x.fillRect(-400 + k * 230, 1350, 8, 700); x.fillStyle = '#9c7f69'; x.fillRect(-400, 1310, 3200, 26);
  rainWindow(x, f, 180, 360, 380, 520, 'warm', 3);
  rr(x, 90, 330, 90, 590, 30); fill(x, '#d9b8a6'); rr(x, 558, 330, 90, 590, 30); fill(x, '#cfae9c');
  // the bed: headboard, mattress, a patchwork quilt, one pillow
  rr(x, 800, 880, 70, 470, 18); fill(x, '#9d7a5e'); rr(x, 1530, 1060, 60, 290, 14); fill(x, '#9d7a5e');
  rr(x, 840, 1110, 730, 190, 30); fill(x, '#f3ead9'); rr(x, 840, 1130, 730, 120, 30); fill(x, '#7fa9a5'); x.save(); rr(x, 840, 1130, 730, 120, 30); x.clip(); x.fillStyle = '#6b9692'; x.fillRect(1250, 1130, 400, 130); x.fillStyle = '#e7c9a8'; for (let k = 0; k < 4; k++) x.fillRect(900 + k * 180, 1150, 90, 70); x.restore();
  rr(x, 870, 1030, 250, 110, 50); fill(x, '#fbf4e8'); rr(x, 880, 1100, 240, 30, 15); fill(x, '#e8dccb');
  // nightstand + warm lamp
  rr(x, 1660, 1150, 200, 190, 12); fill(x, '#a98568'); rr(x, 1660, 1150, 200, 22, 10); fill(x, '#c19c7c'); rr(x, 1744, 1030, 24, 125, 8); fill(x, '#8d7a6a');
  pg(x, [[1690, 1034], [1822, 1034], [1796, 940], [1716, 940]]); fill(x, '#f2cf86'); ell(x, 1756, 980, 260, 200, 'rgba(255,224,160,0.22)'); ell(x, 1756, 980, 150, 120, 'rgba(255,224,160,0.28)');
  // framed photo + the hook
  rr(x, 1010, 560, 150, 190, 8); fill(x, '#a98568'); rr(x, 1024, 574, 122, 162, 4); fill(x, '#f2e4cf'); circ(x, 1085, 640, 26, '#e0b9a0'); rr(x, 1050, 670, 70, 56, 24); fill(x, '#b7a79a');
  rr(x, 2010, 470, 90, 30, 10); fill(x, '#8d6248'); circ(x, 2055, 500, 12, '#e3b75e');
  drawUmbrella && drawUmbrella();
  ell(x, 2060, 1360, 90, 14, '#a58a74'); ell(x, 2062, 1358, 60, 8, 'rgba(255,248,236,0.4)');
}
// the doctor's office: grey light, heartbreak (FLAT-ANIMATION.md: pure heartbreak = grey, near empty)
export function office(x, f, o = {}) {
  const { win = true, shelf = true } = o;
  x.fillStyle = '#e6e1d8'; x.fillRect(-500, -300, 2200, 2400); x.fillStyle = '#d6cfc3'; x.fillRect(-500, 1180, 2200, 900); x.fillStyle = '#c4bcb0'; x.fillRect(-500, 1170, 2200, 18);
  if (win) rainWindow(x, f, 70, 300, 360, 640, 'cool', 5);
  if (shelf) { rr(x, 760, 330, 330, 20, 6); fill(x, '#a98568'); rr(x, 760, 720, 330, 20, 6); fill(x, '#a98568'); for (let k = 0; k < 7; k++) { const cl = ['#9db3b0', '#c9b8a2', '#b4a0a0', '#a6b5a0'][k % 4]; rr(x, 776 + k * 42, 240 + (k % 3) * 8, 32, 90 - (k % 3) * 8, 4); fill(x, cl); rr(x, 776 + k * 42, 634 + (k % 2) * 8, 32, 86 - (k % 2) * 8, 4); fill(x, cl); }
    rr(x, 1010, 560, 76, 60, 8); fill(x, '#c8b9a8'); }
  rr(x, 520, 330, 190, 250, 6); fill(x, '#b0a496'); rr(x, 536, 346, 158, 218, 3); fill(x, '#eee8dd'); circ(x, 615, 440, 36, '#cbd2d0'); rr(x, 570, 480, 90, 70, 30); fill(x, '#b9c2bd');
}
