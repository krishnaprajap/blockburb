// Flat Animation drawing library (lab/styles/FLAT-ANIMATION.md, LOCKED look). Canvas 2D, 1080x1920, every function is PURE in (frame, args):
// no Math.random (use rnd), no state between frames. Rules: flat shapes, NO outlines (ink only for small details), two tones per material + a warm rim
// on the edge facing the light, muted warm world, ONE saturated red (P.red) = the story's love object, simple expressive faces.
export const W = 1080, H = 1920;
export const P = {
  ink: '#2a2d36', text: '#23313b', red: '#d8453a', redSh: '#b5342c', redRim: '#f08a6f', paper: '#fff4ea',
  sky: ['#f7e6d0', '#f4d9bd', '#f1ccab', '#edc09d'], glow: ['#fde6bf', '#feeed2', '#fff7e8'],
  blue: ['#c9d4d6', '#b7c5c9', '#a3b4ba'],
};
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
export const easeOut = (u) => 1 - (1 - clamp(u)) ** 3;
export const seg = (f, a, b) => clamp((f - a) / (b - a));       // 0..1 progress of f between a and b
export const rnd = (n) => { let t = Math.imul(n | 0, 2654435761) >>> 0; t ^= t >>> 15; t = Math.imul(t, 2246822519) >>> 0; t ^= t >>> 13; t = Math.imul(t, 3266489917) >>> 0; t ^= t >>> 16; return (t >>> 0) / 4294967296; };

// ---------------------------------------------------------------- what the gate measures (read by engine/flat/flatcheck.mjs)
let META = null;
export const begin = () => (META = { faces: [], stars: [], texts: [], endcard: false, hook: false });
export const meta = () => META;
export let K = 1; export const setK = (v) => { K = v; };
// bounding box of a local rect under the current transform, in 1080x1920 units (the ctx carries the output scale K)
const boxN = (x, r) => { const m = x.getTransform(), pts = [[r[0], r[1]], [r[0] + r[2], r[1]], [r[0], r[1] + r[3]], [r[0] + r[2], r[1] + r[3]]].map(([a, b]) => [(m.a * a + m.c * b + m.e) / K, (m.b * a + m.d * b + m.f) / K]);
  return [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))]; };

// ---------------------------------------------------------------- shape helpers
export const sm = (x, p) => { x.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const s = m(p[p.length - 1], p[0]); x.moveTo(...s);
  for (let i = 0; i < p.length; i++) { const n = p[(i + 1) % p.length], q = m(p[i], n); x.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]); } x.closePath(); };
export const pg = (x, p) => { x.beginPath(); x.moveTo(...p[0]); p.forEach((v) => x.lineTo(...v)); x.closePath(); };
export const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
export const fill = (x, c) => { x.fillStyle = c; x.fill(); };
export const circ = (x, cx, cy, r, c) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); if (c) fill(x, c); };
export const ell = (x, cx, cy, rx, ry, c, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); if (c) fill(x, c); };
// rim light: the shape in the rim colour, then the same shape shifted (dx,dy) in its base colour, clipped to the shape
export const rim = (x, path, base, rimc, dx = 9, dy = 2) => { path(); fill(x, rimc); x.save(); path(); x.clip(); x.translate(dx, dy); path(); fill(x, base); x.restore(); };
export const shade = (x, path, clipPoly, c) => { x.save(); path(); x.clip(); (Array.isArray(clipPoly) ? (() => sm(x, clipPoly)) : clipPoly)(); fill(x, c); x.restore(); };
const mix = (a, b, u) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
export { mix };

// ---------------------------------------------------------------- rain (deterministic streaks; "dry" = a function adding sub-paths that get NO rain: the space under the umbrella)
export function rain(x, t, o = {}) {
  const { n = 160, ang = -0.16, len = 70, speed = 2400, w = 3, alpha = 0.6, color = '#fffbf3', seed = 1, box: bx = [-100, -100, W + 100, H + 100], dry = null } = o;
  const bw = bx[2] - bx[0], bh = bx[3] - bx[1];
  x.save();
  if (dry) { x.beginPath(); x.rect(-3000, -3000, 8000, 8000); dry(x); x.clip('evenodd'); }
  x.strokeStyle = color; x.lineWidth = w; x.lineCap = 'round'; x.globalAlpha = alpha; x.beginPath();
  for (let i = 0; i < n; i++) {
    const v = speed * (0.85 + 0.3 * rnd(i * 7 + seed + 3)), off = rnd(i * 5 + seed + 1) * bh, y = bx[1] + ((off + t * v) % bh), l = len * (0.7 + 0.6 * rnd(i * 11 + seed));
    const px = bx[0] + rnd(i * 3 + seed) * bw + ang * (y - bx[1]) * 0.0 - ang * off * 0.0;
    x.moveTo(px, y); x.lineTo(px + ang * l, y + l);
  }
  x.stroke(); x.restore();
}
export const puddleRings = (x, t, cx, cy, w, h, n = 6, seed = 1, c = 'rgba(255,248,236,0.55)') => {
  x.save(); x.strokeStyle = c; x.lineWidth = 3;
  for (let i = 0; i < n; i++) { const u = (t * 1.6 + rnd(i + seed)) % 1, px = cx + (rnd(i * 3 + seed) - 0.5) * w, py = cy + (rnd(i * 5 + seed) - 0.5) * h; x.globalAlpha = (1 - u) * 0.8; x.beginPath(); x.ellipse(px, py, 8 + u * 26, 2.5 + u * 8, 0, 0, 7); x.stroke(); }
  x.restore();
};

// ---------------------------------------------------------------- the umbrella (THE one red)
// grip = the point the hand holds; the pole goes up from it; len = grip -> canopy base centre; r = canopy half-width; h = dome height; tilt rotates it round the grip
export function umbrella(x, o) {
  const { x: gx, y: gy, len = 360, r = 400, h = 190, tilt = 0, gores = 7, hook = true } = o;
  x.save(); x.translate(gx, gy); x.rotate(tilt);
  const base = -len;
  // pole + hook handle
  x.lineCap = 'round'; x.strokeStyle = '#7a5a46'; x.lineWidth = 12; x.beginPath(); x.moveTo(0, base); x.lineTo(0, 0); x.stroke();
  if (hook) { x.strokeStyle = '#8d6248'; x.lineWidth = 16; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 46); x.arc(-26, 46, 26, 0, Math.PI, false); x.stroke(); }
  // canopy: dome with a scalloped lower edge
  const dome = () => { x.beginPath(); x.moveTo(-r, base); x.bezierCurveTo(-r * 1.02, base - h * 1.28, r * 1.02, base - h * 1.28, r, base);
    for (let k = gores; k > 0; k--) { const x0 = -r + (2 * r * k) / gores, x1 = -r + (2 * r * (k - 1)) / gores; x.quadraticCurveTo((x0 + x1) / 2, base + 26, x1, base); } x.closePath(); };
  rim(x, dome, P.red, P.redRim, 12, 4);
  x.save(); dome(); x.clip();
  // shade on the side away from the light + seams of the gores
  sm(x, [[r * 0.25, base - h * 1.4], [r * 1.3, base - h * 1.4], [r * 1.3, base + 60], [r * 0.1, base + 60], [r * 0.55, base - h * 0.4]]); fill(x, P.redSh);
  x.strokeStyle = 'rgba(120,26,22,0.45)'; x.lineWidth = 4;
  for (let k = 1; k < gores; k++) { const px = -r + (2 * r * k) / gores; x.beginPath(); x.moveTo(0, base - h * 0.98); x.quadraticCurveTo(px * 0.7, base - h * 0.45, px, base + 8); x.stroke(); }
  x.restore();
  // ferrule on top
  x.fillStyle = '#e3b75e'; x.beginPath(); x.moveTo(-6, base - h * 0.97); x.lineTo(0, base - h * 0.97 - 30); x.lineTo(6, base - h * 0.97); x.fill();
  x.restore();
}
// the umbrella's covered ground: a function for rain()'s "dry" (an ellipse under the canopy, in the same transform as the umbrella)
export const dryUnder = (gx, gy, len, r, tilt = 0, drop = 2800) => (x) => { x.save(); x.translate(gx, gy); x.rotate(tilt); x.moveTo(-r, -len); x.lineTo(r, -len); x.lineTo(r * 0.9, drop); x.lineTo(-r * 0.9, drop); x.closePath(); x.restore(); };

// ---------------------------------------------------------------- people
// cast: each story dresses its own (lab/styles/FLAT-ANIMATION.md: every story gets its own cast)
export const CAST = {
  roseY: { skin: '#f4cdae', sh: '#e0a98a', rimc: '#fff0da', hair: ['#a65b3b', '#88432b', '#eba877'], brow: '#7b4631', iris: '#3a2b30', age: 0, style: 'longY', cloth: 'cardiY', lash: 1, blush: 1 },
  henryY: { skin: '#ebbd96', sh: '#d6a07b', rimc: '#fbe6c4', hair: ['#3e2f2b', '#2f2321', '#8a6a55'], brow: '#33261f', iris: '#2f2623', age: 0, style: 'shortY', cloth: 'coatY', blush: 0.6 },
  roseO: { skin: '#f0c7a8', sh: '#dca483', rimc: '#fff0da', hair: ['#e2dcd7', '#bfb7b4', '#fff7ee'], brow: '#a9a19c', iris: '#3a2b30', age: 1, style: 'bun', cloth: 'cardiO', lash: 1, blush: 1 },
  henryO: { skin: '#e8b992', sh: '#d19c78', rimc: '#fbe6c4', hair: ['#f1ede7', '#cfc8c0', '#ffffff'], brow: '#e9e4dd', iris: '#2f2623', age: 1, style: 'bald', cloth: 'coatO', blush: 0.7 },
  doc: { skin: '#b17b57', sh: '#966347', rimc: '#d9a27c', hair: ['#34302f', '#26221f', '#8b7868'], brow: '#2b2523', iris: '#2a2220', age: 0.55, style: 'doc', cloth: 'doc', glasses: 1, blush: 0 },
};
const MOUTH = { '': 'closed', M: 'closed', O: 'O', E: 'E', A: 'A', F: 'F' };

// st: { x, y (head centre), s (scale), yaw -1..1 (towards viewer's right), tilt (rad), lean (px), look:[-1..1,-1..1], open 0..1 (blink = 0), smile -1..1, happy 0..1 (eyes squint up),
//       brow -1..1 (inner ends up = ache/hope), browUp, mouth ('', M, O, E, A, F), laugh 0..1, tear 0..1 (wet eyes), drop 0..1 (a tear sliding), wet {side, amt}, breathe 0..1,
//       torso true/false, who, K (output scale), star }
export function person(x, cast, st = {}) {
  let c = typeof cast === 'string' ? CAST[cast] : cast;
  if (st.wetHair) c = { ...c, hair: c.hair.map((h) => mix(h, '#3a3038', 0.3)) };
  const s = st.s ?? 1, yaw = st.yaw ?? 0, open = st.open ?? 1, smile = st.smile ?? 0.2, brow = st.brow ?? 0, tear = st.tear ?? 0, happy = st.happy ?? 0, look = st.look || [0, 0];
  const fx = yaw * 36, br = (st.breathe || 0);
  x.save(); x.translate(st.x ?? 540, st.y ?? 700); x.scale(s * (st.flip ? -1 : 1), s);
  // body follows the head a little less than the head leans (tilt)
  x.save(); x.translate((st.lean || 0), 0);
  if (st.torso !== false) torso(x, c, st, br);
  x.restore();
  x.save(); x.translate(st.lean || 0, -br * 3); x.rotate(st.tilt || 0);
  // neck
  rr(x, -50 + fx * 0.3, 96, 100, 120, 20); fill(x, c.sh);
  hair(x, c, 'back');
  // ears
  for (const e of [-1, 1]) { ell(x, e * 138 + fx * 0.5, 14, 28, 40, e < 0 ? c.rimc : c.sh); ell(x, e * 138 + fx * 0.5 + 4, 16, 15, 24, e < 0 ? c.skin : '#c88f70'); }
  // face
  const J = 1 + 0.06 * (c.age || 0), face = [[0, -160], [122, -130], [142, -12], [124 * J, 88], [62 * J, 148], [-62 * J, 148], [-124 * J, 88], [-142, -12], [-122, -130]];
  const head = () => sm(x, face);
  rim(x, head, c.skin, c.rimc, 9, 2);
  shade(x, head, [[96, -170], [190, -170], [190, 180], [30, 180], [104, 96], [122, -6]], c.sh);
  // cheeks
  if (c.blush) for (const e of [-1, 1]) ell(x, e * 92 + fx, 72, 32, 17, `rgba(240,140,118,${0.3 * c.blush + 0.18 * (happy + Math.max(0, smile - 0.4))})`);
  if (c.age) wrinkles(x, c, fx, st);
  eyes(x, c, fx, open, look, tear, happy, brow, st);
  nose(x, c, fx);
  mouth(x, c, fx, st);
  hair(x, c, 'front', st);
  if (c.glasses) glasses(x, fx);
  x.restore();
  // what the gate measures: the face box (head without the neck), in 1080x1920 units
  const M = meta();
  if (M && st.who) { const b = boxN(x, [-150, -170, 300, 332]); M.faces.push({ who: st.who, x0: b[0], y0: b[1], x1: b[2], y1: b[3], open: open, star: !!st.star }); }
  x.restore();
}

function eyes(x, c, fx, open, look, tear, happy, brow, st) {
  const young = c.age < 0.5;
  for (const sd of [-1, 1]) {
    const ex = sd * 64 + fx - sd * 2, ey = 8, rx = young ? 36 : 33, ry = young ? 35 : 31, o = sd;
    const lid = clamp(1 - open, 0, 1);
    x.save(); x.beginPath(); x.ellipse(ex, ey, rx, ry, 0, 0, 7); x.fillStyle = '#fbf6ee'; x.fill(); x.clip();
    // iris + pupil: big, dark, 2 highlights
    const lx = ex + look[0] * 11, ly = ey + 3 + look[1] * 9;
    circ(x, lx, ly, young ? 25 : 23, c.iris);
    x.strokeStyle = `rgba(150,205,238,${0.35 + 0.6 * tear})`; x.lineWidth = 6 + 4 * tear; x.beginPath(); x.ellipse(ex, ey, rx - 2, ry - 2, 0, Math.PI * 0.1, Math.PI * 0.9); x.stroke();   // the water line
    if (tear > 0.2) { x.fillStyle = `rgba(190,228,250,${0.55 * tear})`; x.beginPath(); x.ellipse(ex, ey + ry * 0.62, rx, ry * 0.4, 0, 0, 7); x.fill(); }
    circ(x, lx - 9, ly - 9, 8.5, '#fff'); circ(x, lx + 7, ly + 10, 4, '#fff');
    // upper lid (skin): closes with `lid`; the outer corner droops a little (the sad one) with brow>0
    const top = ey - ry - 6 + lid * (ry * 2 + 8) * 0.96, droop = 6 + 5 * clamp(brow);
    x.fillStyle = c.skin; x.beginPath(); x.moveTo(ex - rx - 8, top + (o < 0 ? droop : 0)); x.quadraticCurveTo(ex, top - 12 + lid * 14, ex + rx + 8, top + (o > 0 ? droop : 0)); x.lineTo(ex + rx + 8, ey - 70); x.lineTo(ex - rx - 8, ey - 70); x.closePath(); x.fill();
    // happy: the lower lid pushes up into a smile (^ ^)
    if (happy > 0) { x.fillStyle = c.skin; x.beginPath(); x.ellipse(ex, ey + ry * 1.25 - happy * ry * 1.1, rx + 12, ry * 1.2, 0, 0, 7); x.fill(); x.strokeStyle = c.sh; x.lineWidth = 4; x.beginPath(); x.ellipse(ex, ey + ry * 1.25 - happy * ry * 1.1, rx + 6, ry * 1.2, 0, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
    x.restore();
    // lid line + lashes (young) / lid crease
    x.strokeStyle = c.lash ? '#4a2f2c' : c.sh; x.lineWidth = c.lash ? 5 : 4; x.beginPath();
    x.moveTo(ex - rx - 2, top + 6 + (o < 0 ? droop : 0)); x.quadraticCurveTo(ex, top - 8 + lid * 12, ex + rx + 2, top + 6 + (o > 0 ? droop : 0)); x.stroke();
    if (c.lash && !st.noLash) { x.lineWidth = 4; x.beginPath(); x.moveTo(ex + o * (rx + 1), top + 8); x.lineTo(ex + o * (rx + 11), top - 2); x.stroke(); }
    // brows: inner ends up = ache / hope
    const inn = ex - o * 36, out = ex + o * 42, by = ey - 56 - (st.browUp || 0) * 14, th = c.age > 0.5 && c.brow.length ? 15 : 12;
    const lift = brow * 15;
    sm(x, [[out, by + 8 + lift * -0.3], [ex, by - 8 - lift * 0.3], [inn, by - 8 - lift], [inn + o * 4, by + th - lift], [ex, by + th - 10], [out - o * 4, by + th + 4]]); fill(x, c.brow);
    // a tear sliding down the cheek
    if (st.drop && sd === (st.dropSide ?? -1)) { const u = st.drop; C.tearDrop(x, ex - sd * 6, ey + 40 + u * 60, 12 * clamp(u * 3, 0, 1)); }
  }
}
const C = { tearDrop(x, cx, cy, s) { if (s <= 0.5) return; x.save(); x.translate(cx, cy); x.fillStyle = 'rgba(176,222,250,0.85)'; x.beginPath(); x.moveTo(0, -s * 1.6); x.quadraticCurveTo(s * 0.55, 0, s * 0.45, s * 0.5); x.arc(0, s * 0.5, s * 0.45, 0, Math.PI); x.quadraticCurveTo(-s * 0.55, 0, 0, -s * 1.6); x.fill(); x.fillStyle = 'rgba(255,255,255,0.9)'; x.beginPath(); x.ellipse(-s * 0.15, s * 0.4, s * 0.1, s * 0.16, 0, 0, 7); x.fill(); x.restore(); } };
export const tearDrop = C.tearDrop;

function nose(x, c, fx) { sm(x, [[fx - 4, 20], [fx + 20, 70], [fx - 8, 86], [fx - 28, 72]]); fill(x, c.sh); x.strokeStyle = c.sh; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(fx - 12, 22); x.quadraticCurveTo(fx - 4, 14, fx + 6, 22); x.stroke(); }

function mouth(x, c, fx, st) {
  const sm_ = st.smile ?? 0.2, my = 112, L = st.laugh || 0, v = MOUTH[st.mouth ?? ''] || 'closed';
  const dark = '#7a3535', tongue = '#d9806f';
  x.save(); x.translate(fx, my); x.lineCap = 'round'; x.lineJoin = 'round';
  const curl = sm_ * 15;
  if (v === 'closed' && !L) { x.strokeStyle = '#a9665a'; x.lineWidth = 6; x.beginPath(); x.moveTo(-28 - sm_ * 4, -curl * 0.3); x.quadraticCurveTo(0, 12 + curl, 28 + sm_ * 4, -curl * 0.3); x.stroke(); }
  else {
    // open mouth shapes: flat dark inside, tongue, a strip of teeth on top when smiling
    let w = 30, h = 14;
    if (v === 'A') { w = 28; h = 28; } else if (v === 'O') { w = 15; h = 20; } else if (v === 'E') { w = 34; h = 11; } else if (v === 'F') { w = 26; h = 8; }
    if (L) { w = 36 + L * 8; h = 22 + L * 22; }
    x.beginPath();
    if (sm_ > 0.45 || L) { x.moveTo(-w, -4); x.quadraticCurveTo(0, 4, w, -4); x.quadraticCurveTo(w * 0.8, h + 8, 0, h + 10); x.quadraticCurveTo(-w * 0.8, h + 8, -w, -4); }
    else x.ellipse(0, h * 0.4, w, h, 0, 0, 7);
    x.closePath(); fill(x, dark);
    x.save(); x.clip(); ell(x, 0, h + 12, w * 0.7, h * 0.5, tongue);
    if (sm_ > 0.35 || v === 'F' || L) { x.fillStyle = '#fbf3ea'; x.fillRect(-w, -8, w * 2, 12 + (v === 'F' ? 4 : 0)); }
    x.restore();
  }
  x.restore();
}

function wrinkles(x, c, fx, st) {
  x.save(); x.strokeStyle = c.sh; x.lineWidth = 4; x.lineCap = 'round'; x.globalAlpha = 0.75 * (c.age > 0.9 ? 1 : 0.6);
  for (const y of [-96, -80]) { x.beginPath(); x.moveTo(-60 + fx * 0.5, y); x.quadraticCurveTo(fx * 0.5, y - 12, 60 + fx * 0.5, y); x.stroke(); }
  for (const sd of [-1, 1]) {
    const ex = sd * 64 + fx;
    for (const dy of [-8, 6, 20]) { x.beginPath(); x.moveTo(ex + sd * 50, 8 + dy * 0.7); x.lineTo(ex + sd * 66, 8 + dy * 1.3); x.stroke(); }
    x.beginPath(); x.moveTo(ex - sd * 18, 52); x.quadraticCurveTo(ex, 62, ex + sd * 18, 52); x.stroke();            // eye bag
    x.beginPath(); x.moveTo(fx + sd * 34, 74); x.quadraticCurveTo(fx + sd * 56, 104, fx + sd * 44, 134); x.stroke();   // smile line
  }
  x.restore();
}

function glasses(x, fx) {
  x.strokeStyle = P.ink; x.lineWidth = 6; x.lineJoin = 'round';
  for (const sd of [-1, 1]) { x.beginPath(); x.roundRect(fx + sd * 64 - 44 + (sd < 0 ? 0 : 0) - 0, -32, 88, 76, 26); x.stroke(); }
  x.beginPath(); x.moveTo(fx - 22, 0); x.quadraticCurveTo(fx, -10, fx + 22, 0); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 5; x.beginPath(); x.moveTo(fx - 92, -16); x.lineTo(fx - 70, -22); x.stroke();
}

function hair(x, c, layer, st = {}) {
  const [base, sh, rm] = c.hair, S = c.style;
  const piece = (pts, b = base, r = rm, dx = 10) => { const p = () => sm(x, pts); rim(x, p, b, r, dx, 2); shade(x, p, [[60, -230], [260, -230], [260, 260], [100, 260], [70, 0]], sh); };
  if (layer === 'back') {
    if (S === 'longY') piece([[0, -188], [136, -160], [176, -40], [196, 120], [214, 262], [118, 290], [104, 170], [-104, 170], [-118, 290], [-214, 262], [-196, 120], [-176, -40], [-136, -160]]);
    if (S === 'shortY') piece([[-136, -148], [0, -184], [136, -148], [150, -26], [134, 10], [120, -64], [-120, -64], [-134, 10], [-150, -26]]);
    if (S === 'bun') { piece([[0, -178], [134, -148], [152, -36], [132, 8], [-132, 8], [-152, -36], [-134, -148]]); const p = () => { x.beginPath(); x.arc(0, -196, 66, 0, 7); }; rim(x, p, base, rm, 8, 2); }
    if (S === 'bald') { for (const e of [-1, 1]) piece([[e * 142, -58], [e * 120, -112], [e * 98, -66], [e * 112, 44], [e * 146, 34]], base, rm, 6); }
    if (S === 'doc') piece([[-138, -110], [-116, -164], [0, -186], [116, -164], [138, -110], [140, -30], [122, -50], [-122, -50], [-140, -30]]);
  } else {
    if (S === 'longY') piece([[-134, -104], [-104, -170], [10, -194], [118, -166], [142, -96], [126, -38], [76, -98], [4, -112], [-60, -84], [-122, -28]]);
    if (S === 'shortY') piece([[-134, -104], [-72, -184], [40, -196], [132, -134], [140, -56], [98, -100], [44, -80], [-6, -110], [-58, -78], [-112, -64]]);
    if (S === 'bun') piece([[-130, -92], [-82, -166], [20, -180], [112, -150], [134, -88], [98, -122], [32, -116], [-30, -98], [-90, -76]]);
    if (S === 'bald') piece([[-98, -120], [-44, -152], [60, -150], [106, -110], [70, -128], [-2, -128], [-52, -112]], base, rm, 6);
    if (S === 'doc') piece([[-136, -98], [-118, -160], [0, -178], [118, -160], [136, -98], [120, -88], [100, -128], [0, -144], [-100, -128], [-120, -88]]);
  }
}

// bust: shoulders + clothes. Light from the left: rim on the left edge, shade on the right
function torso(x, c, st, br) {
  const k = c.cloth, wet = st.wet;
  const body = () => { x.beginPath(); x.moveTo(-60, 168 - br * 3); x.lineTo(-170, 208); x.quadraticCurveTo(-246, 236, -252, 330); x.lineTo(-272, 2800); x.lineTo(272, 2800); x.lineTo(252, 330); x.quadraticCurveTo(246, 236, 170, 208); x.lineTo(60, 168 - br * 3); x.closePath(); };
  const col = { cardiY: ['#8f9d6e', '#76855a', '#cfe0a8'], coatY: ['#58708a', '#465b73', '#9db8ce'], cardiO: ['#d1a64e', '#b68d3a', '#f6d68c'], coatO: ['#7f9488', '#68796f', '#c1d4c8'], doc: ['#f5f1ea', '#ddd6cb', '#ffffff'] }[k];
  rim(x, body, col[0], col[2], 10, 3);
  shade(x, body, [[150, 190], [340, 190], [360, 2800], [190, 2800], [176, 330]], col[1]);
  const inner = { cardiY: '#f3ead9', coatY: '#d8c8a6', cardiO: '#f7efe2', coatO: '#e9dfca', doc: '#74aaa6' }[k];
  // inner layer in the V of the opening
  pg(x, [[-66, 170], [0, k === 'doc' ? 330 : 300], [66, 170], [104, 2800], [-104, 2800]]); fill(x, inner);
  if (k === 'doc') { pg(x, [[20, 290], [66, 170], [104, 2800], [60, 2800]]); fill(x, '#5e918d'); }
  // collars / lapels
  const lap = { cardiY: '#fbf3e4', coatY: '#7e97ad', cardiO: '#fbf6ee', coatO: '#f3ecdd', doc: '#ffffff' }[k];
  pg(x, [[-66, 166], [-150, 206], [-100, 420]]); fill(x, k === 'coatY' ? '#9db6c9' : lap); pg(x, [[66, 166], [150, 206], [100, 420]]); fill(x, mix(lap, '#9a8f84', 0.22));
  if (k === 'cardiY') {   // buttons + a schoolbag strap across the chest
    for (const y of [470, 580, 690]) circ(x, 0, y, 9, '#6b7a4e');
    x.save(); body(); x.clip(); x.strokeStyle = '#8a6a50'; x.lineWidth = 34; x.beginPath(); x.moveTo(-240, 250); x.lineTo(150, 760); x.stroke(); x.strokeStyle = 'rgba(255,230,190,0.35)'; x.lineWidth = 8; x.beginPath(); x.moveTo(-236, 232); x.lineTo(160, 742); x.stroke(); x.restore();
  }
  if (k === 'coatY') {   // hood bunched at the neck, zipper, the wet shoulder
    ell(x, 0, 196, 150, 46, '#6b87a1'); ell(x, 8, 204, 142, 38, '#58708a');
    x.fillStyle = '#d9c9a8'; x.fillRect(-4, 240, 8, 2600);
    if (wet && wet.amt > 0) { const sd = wet.side, a = wet.amt; x.save(); body(); x.clip();
      sm(x, [[sd * 120, 214], [sd * 250, 236], [sd * 262, 330 + 230 * a], [sd * 214, 300 + 360 * a], [sd * 170, 300], [sd * 140, 260]]); fill(x, mix('#58708a', '#2f4156', 0.9));
      x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 5; x.beginPath(); x.moveTo(sd * 150, 232); x.quadraticCurveTo(sd * 232, 250, sd * 246, 320); x.stroke();
      x.restore(); }
  }
  if (k === 'cardiO') { for (let i = 0; i < 11; i++) { const a = Math.PI * (0.12 + 0.76 * i / 10); circ(x, Math.cos(a) * 62, 168 + Math.sin(a) * 52, 8, '#fffaf0'); } for (const y of [470, 580, 690]) circ(x, 0, y, 9, '#a07d30'); }
  if (k === 'coatO') { x.fillStyle = '#4e5d6b'; pg(x, [[-12, 190], [12, 190], [18, 300], [0, 330], [-18, 300]]); x.fill(); for (const y of [470, 580, 690]) circ(x, 0, y, 9, '#586a5f'); }
  if (k === 'doc') {   // stethoscope
    x.strokeStyle = '#3c4048'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(-70, 180); x.quadraticCurveTo(-110, 400, -10, 470); x.quadraticCurveTo(70, 400, 70, 180); x.stroke(); circ(x, -10, 478, 22, '#c9ccd2'); circ(x, -10, 478, 11, '#9ea2aa');
  }
}

// an arm (sleeve) + a fist: pts = [shoulder, elbow, wrist], in the person's transform or screen coordinates
export function arm(x, pts, o = {}) {
  const { w = 96, col = '#58708a', sh = '#465b73', cuff = '#3d4f63', rimc = '#9db8ce', skin = '#ebbd96', skinSh = '#d6a07b', hand = true, grip = 0 } = o;
  const path = (dx, dy) => { x.beginPath(); x.moveTo(pts[0][0] + dx, pts[0][1] + dy); pts.slice(1).forEach((q) => x.lineTo(q[0] + dx, q[1] + dy)); };
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  x.strokeStyle = rimc; x.lineWidth = w; path(-5, 0); x.stroke();
  x.strokeStyle = sh; x.lineWidth = w; path(0, 0); x.stroke();
  x.strokeStyle = col; x.lineWidth = w - 16; path(-5, -5); x.stroke();
  const e = pts[pts.length - 2], wr = pts[pts.length - 1], c0 = [e[0] + (wr[0] - e[0]) * 0.8, e[1] + (wr[1] - e[1]) * 0.8];
  x.strokeStyle = cuff; x.lineWidth = w - 4; x.beginPath(); x.moveTo(...c0); x.lineTo(...wr); x.stroke();
  if (hand) { const ang = Math.atan2(wr[1] - e[1], wr[0] - e[0]); x.save(); x.translate(wr[0] + Math.cos(ang) * 8, wr[1] + Math.sin(ang) * 8); x.rotate(ang);
    ell(x, 22, 0, 42, 34, skin); ell(x, 24, 8, 36, 20, skinSh); rr(x, 4, -46, 30, 40, 14); fill(x, skin);   // fist + thumb
    x.restore(); }
  x.restore();
}

// ---------------------------------------------------------------- text + finish
export function premise(x, lines, o = {}) {
  const { y = 0.088, size = 88, alpha = 1 } = o;
  x.save(); x.globalAlpha = alpha; x.textBaseline = 'top'; x.font = `900 ${size}px "Inter Display", Inter, sans-serif`; try { x.letterSpacing = `${-size * 0.025}px`; } catch (e) {}
  lines.forEach((ln, i) => {
    const parts = ln.split(/(\*[^*]+\*)/).filter(Boolean).map((t) => ({ t: t.replace(/\*/g, ''), r: t.startsWith('*') }));
    const tw = parts.reduce((a, p) => a + x.measureText(p.t).width, 0); let cx = (W - tw) / 2; const cy = H * y + i * size * 1.08;
    for (const p of parts) { x.fillStyle = p.r ? P.red : P.text; x.fillText(p.t, cx, cy); cx += x.measureText(p.t).width; }
  });
  x.restore();
  const M = meta(); if (M) { M.hook = true; M.texts.push({ y0: H * y, y1: H * y + lines.length * size * 1.08, words: lines.join(' ').replace(/\*/g, '').split(/\s+/).length }); }
}

let GR = null, TMP = null;
export const SAT = 1.38;   // rule 15 (bright + colourful first seconds; the gate measures frames 0-59: the muted palette measured 54, needs 70+): the lift holds to frame 59 and eases back to the locked palette by frame 106
const satAt = (f) => 1 + (SAT - 1) * (1 - Math.min(1, Math.max(0, (f - 59) / 47)));
export function finish(x, f) {
  if (!TMP || TMP.width !== x.canvas.width) { TMP = document.createElement('canvas'); TMP.width = x.canvas.width; TMP.height = x.canvas.height; }
  const t = TMP.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.clearRect(0, 0, TMP.width, TMP.height); t.drawImage(x.canvas, 0, 0);
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.filter = `saturate(${satAt(f)})`; x.drawImage(TMP, 0, 0); x.restore();
  if (!GR) { GR = document.createElement('canvas'); GR.width = GR.height = 256; const g = GR.getContext('2d'), d = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 90 + rnd(i + 11) * 90; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); }
  x.save();
  const v = x.createRadialGradient(W / 2, H * 0.46, H * 0.3, W / 2, H * 0.5, H * 0.78); v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(60,30,10,0.06)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
  x.globalAlpha = 0.03; x.globalCompositeOperation = 'overlay'; x.fillStyle = x.createPattern(GR, 'repeat'); x.save(); x.translate((f * 37) % 256, (f * 91) % 256); x.fillRect(-256, -256, W + 512, H + 512); x.restore();
  x.restore();
}
