// Blocky 3D characters, R15-style (our own design): rounded-box parts with elbows, wrists, knees, ankles and a waist;
// rounded cylinder head with a curved face decal (expressions + blinks); smooth sculpted hair. Units: studs (~5.3 tall).
import * as THREE from "./three.module.js";

export const plastic = (o = {}) => new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0, envMapIntensity: 0.65, ...o });
export function ctex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

/** rounded box (smooth edges, per-face planar UVs; groups px nx py ny pz nz like BoxGeometry) */
export function roundedBoxGeo(w, h, d, r = 0.06, seg = 3) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const segs = seg * 2 + 1, geo = new THREE.BoxGeometry(1, 1, 1, segs, segs, segs);
  const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, half = 0.5 / segs;
  const bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r, v = new THREE.Vector3(), n = new THREE.Vector3();
  const per = (segs + 1) * (segs + 1);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); n.copy(v);
    n.x -= Math.sign(n.x) * half; n.y -= Math.sign(n.y) * half; n.z -= Math.sign(n.z) * half; n.normalize();
    const x = bx * Math.sign(v.x) + n.x * r, y = by * Math.sign(v.y) + n.y * r, z = bz * Math.sign(v.z) + n.z * r;
    pos.setXYZ(i, x, y, z); nor.setXYZ(i, n.x, n.y, n.z);
    const f = Math.floor(i / per);
    const U = [[0.5 - z / d, 0.5 + y / h], [0.5 + z / d, 0.5 + y / h], [0.5 + x / w, 0.5 - z / d], [0.5 + x / w, 0.5 + z / d], [0.5 + x / w, 0.5 + y / h], [0.5 - x / w, 0.5 + y / h]][f];
    uv.setXY(i, U[0], U[1]);
  }
  return geo;
}
function part(w, h, d, mats, r = 0.07) { const m = new THREE.Mesh(roundedBoxGeo(w, h, d, r), mats); m.castShadow = true; m.receiveShadow = true; return m; }
const SIDES = ["side", "side", "top", "bottom", "front", "back"];
/** six materials for a w x h x d part; painter(g, W, H, face) */
function mats6(w, h, d, painter, res = 220) {
  return SIDES.map((face, i) => {
    const [fw, fh] = i < 2 ? [d, h] : i < 4 ? [w, d] : [w, h];
    return plastic({ map: ctex(Math.max(16, Math.round(fw * res)), Math.max(16, Math.round(fh * res)), (g, W, H) => painter(g, W, H, face)) });
  });
}
const fill = (g, W, H, c) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
const vgrad = (g, W, H, a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H); };

// ------------------------------------------------------------------ clothing painters
function upperTorsoPainter(o) {
  const S = o.shirt, base = S.base, dark = shade(base, 0.8), light = shade(base, 1.1);
  return (g, W, H, face) => {
    vgrad(g, W, H, light, base);
    if (face === "top") return;
    if (S.type === "suit" && face === "front") {
      g.fillStyle = "#f4f4f2"; g.beginPath(); g.moveTo(W * 0.3, 0); g.lineTo(W * 0.7, 0); g.lineTo(W * 0.5, H * 0.72); g.fill();
      g.fillStyle = S.tie; g.beginPath(); g.moveTo(W * 0.45, H * 0.05); g.lineTo(W * 0.55, H * 0.05); g.lineTo(W * 0.57, H * 0.55); g.lineTo(W * 0.5, H * 0.66); g.lineTo(W * 0.43, H * 0.55); g.fill();
      g.strokeStyle = dark; g.lineWidth = W * 0.025; g.beginPath(); g.moveTo(W * 0.28, 0); g.lineTo(W * 0.5, H * 0.76); g.lineTo(W * 0.72, 0); g.stroke();
      g.fillStyle = "#1c1c22"; g.beginPath(); g.arc(W * 0.5, H * 0.88, W * 0.022, 0, 7); g.fill();
      g.fillStyle = dark; g.fillRect(W * 0.1, H * 0.8, W * 0.2, H * 0.035); g.fillRect(W * 0.7, H * 0.8, W * 0.2, H * 0.035);
    } else if (S.type === "hoodie") {
      if (face === "front") {
        g.fillStyle = dark; g.beginPath(); g.moveTo(W * 0.18, 0); g.quadraticCurveTo(W * 0.5, H * 0.42, W * 0.82, 0); g.lineTo(W * 0.7, 0); g.quadraticCurveTo(W * 0.5, H * 0.26, W * 0.3, 0); g.fill();
        g.strokeStyle = "#f4f4f2"; g.lineWidth = W * 0.024; g.lineCap = "round";
        for (const x of [0.43, 0.57]) { g.beginPath(); g.moveTo(W * x, H * 0.2); g.lineTo(W * x, H * 0.5); g.stroke(); g.beginPath(); g.arc(W * x, H * 0.52, W * 0.018, 0, 7); g.fillStyle = "#e4e4e0"; g.fill(); }
        g.fillStyle = dark; rr(g, W * 0.2, H * 0.68, W * 0.6, H * 0.4, W * 0.07); g.fill();
        g.strokeStyle = shade(base, 0.66); g.lineWidth = W * 0.014; rr(g, W * 0.2, H * 0.68, W * 0.6, H * 0.4, W * 0.07); g.stroke();
      } else if (face === "back") { g.fillStyle = dark; g.beginPath(); g.moveTo(W * 0.16, 0); g.quadraticCurveTo(W * 0.5, H * 0.65, W * 0.84, 0); g.fill(); }
    } else if (face === "front") { // tee
      g.fillStyle = dark; g.beginPath(); g.ellipse(W * 0.5, 0, W * 0.2, H * 0.16, 0, 0, Math.PI); g.fill();
      g.fillStyle = S.stripe; g.fillRect(0, H * 0.5, W, H * 0.12);
      g.fillStyle = shade(S.stripe, 0.85); g.fillRect(0, H * 0.62, W, H * 0.03);
    }
  };
}
function lowerTorsoPainter(o) {
  const S = o.shirt, base = S.type === "suit" ? S.base : S.base;
  return (g, W, H, face) => {
    fill(g, W, H, base);
    if (S.type === "hoodie") { g.fillStyle = shade(base, 0.72); g.fillRect(0, H * 0.45, W, H * 0.55); g.fillStyle = "rgba(0,0,0,0.12)"; for (let x = 0; x < W; x += W / 18) g.fillRect(x, H * 0.45, W / 60, H * 0.55); }
    else if (S.type === "suit") { g.fillStyle = shade(base, 0.85); g.fillRect(0, H * 0.4, W, H * 0.6); if (face === "front") { g.fillStyle = "#1c1c22"; g.fillRect(W * 0.46, H * 0.48, W * 0.08, H * 0.3); } }
    else { g.fillStyle = o.pants.base; g.fillRect(0, H * 0.55, W, H * 0.45); if (face === "front") { g.fillStyle = "#3a2a20"; g.fillRect(0, H * 0.55, W, H * 0.14); g.fillStyle = "#d9b25a"; g.fillRect(W * 0.45, H * 0.55, W * 0.1, H * 0.14); } }
  };
}
const sleevePainter = (o, which) => (g, W, H, face) => {
  const S = o.shirt, base = S.base, dark = shade(base, 0.78);
  const longSleeve = S.type !== "tee";
  if (which === "upper") { vgrad(g, W, H, shade(base, 1.06), base); if (face !== "top" && !longSleeve) { g.fillStyle = dark; g.fillRect(0, H * 0.82, W, H * 0.18); } return; }
  if (which === "lower") { if (longSleeve) { fill(g, W, H, base); if (face !== "top") { g.fillStyle = dark; g.fillRect(0, H * 0.78, W, H * 0.22); } } else fill(g, W, H, o.skin); return; }
  fill(g, W, H, o.skin); // hand
  if (face === "front" || face === "back") { g.fillStyle = "rgba(0,0,0,0.08)"; for (const x of [0.33, 0.5, 0.67]) g.fillRect(W * x, H * 0.55, W * 0.02, H * 0.45); }
};
const legPainter = (o, which) => (g, W, H, face) => {
  const P = o.pants.base, dark = shade(P, 0.75);
  if (which !== "foot") {
    fill(g, W, H, P);
    if (face === "front" && which === "upper") { g.strokeStyle = dark; g.lineWidth = W * 0.03; g.beginPath(); g.moveTo(W * 0.5, 0); g.lineTo(W * 0.5, H); g.stroke(); }
    if (which === "lower" && face !== "top" && face !== "bottom") { g.fillStyle = dark; g.fillRect(0, H * 0.84, W, H * 0.16); }
    return;
  }
  const sh = o.shoes; fill(g, W, H, sh);
  if (face === "bottom") { fill(g, W, H, "#2c2c33"); return; }
  if (face !== "top") { g.fillStyle = "#f4f4f2"; g.fillRect(0, H * 0.62, W, H * 0.38); g.fillStyle = "#2c2c33"; g.fillRect(0, H * 0.86, W, H * 0.14); }
  if (face === "top" || face === "front") { g.strokeStyle = sh === "#f4f4f2" ? "#c9c9c4" : "#f4f4f2"; g.lineWidth = Math.max(3, W * 0.04); for (const y of [0.3, 0.45]) { g.beginPath(); g.moveTo(W * 0.35, H * y); g.lineTo(W * 0.65, H * y); g.stroke(); } }
};

// ------------------------------------------------------------------ faces
export function drawFace(g, w, h, expr, blink = 0) {
  g.clearRect(0, 0, w, h);
  const ink = "#1b1b22", ey = h * 0.44, ex = [w * 0.37, w * 0.63];
  const eye = (x, y, sx = 1, sy = 1) => {
    if (blink > 0.5) { g.strokeStyle = ink; g.lineWidth = h * 0.035; g.lineCap = "round"; g.beginPath(); g.moveTo(x - w * 0.04, y); g.quadraticCurveTo(x, y + h * 0.03, x + w * 0.04, y); g.stroke(); return; }
    g.fillStyle = ink; g.beginPath(); g.ellipse(x, y, w * 0.042 * sx, h * 0.1 * sy * (1 - 0.6 * blink), 0, 0, 7); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + w * 0.012, y - h * 0.04 * sy, w * 0.014, 0, 7); g.fill();
  };
  const brow = (x, y, tilt, side) => { g.strokeStyle = ink; g.lineWidth = h * 0.045; g.lineCap = "round"; g.beginPath(); g.moveTo(x - w * 0.05, y + side * tilt * h * 0.03); g.lineTo(x + w * 0.05, y - side * tilt * h * 0.03); g.stroke(); };
  const blush = () => { g.fillStyle = "rgba(255,120,120,0.28)"; for (const x of [0.27, 0.73]) { g.beginPath(); g.ellipse(w * x, h * 0.6, w * 0.05, h * 0.04, 0, 0, 7); g.fill(); } };
  const bigEyes = (pr) => { for (const x of ex) { if (blink > 0.5) { eye(x, ey); continue; } g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(x, ey, w * 0.058, h * 0.125, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = h * 0.025; g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(x, ey + h * 0.01, w * pr, 0, 7); g.fill(); } };
  switch (expr) {
    case "grin":
      eye(ex[0], ey); eye(ex[1], ey); brow(ex[0], h * 0.25, -0.5, -1); brow(ex[1], h * 0.25, -0.5, 1);
      g.fillStyle = ink; g.beginPath(); g.moveTo(w * 0.38, h * 0.62); g.quadraticCurveTo(w * 0.5, h * 0.92, w * 0.62, h * 0.62); g.closePath(); g.fill();
      g.fillStyle = "#ffffff"; g.fillRect(w * 0.4, h * 0.62, w * 0.2, h * 0.05); blush(); break;
    case "shock":
      bigEyes(0.018); brow(ex[0], h * 0.18, 0.6, -1); brow(ex[1], h * 0.18, 0.6, 1);
      g.fillStyle = ink; g.beginPath(); g.ellipse(w * 0.5, h * 0.72, w * 0.045, h * 0.09, 0, 0, 7); g.fill(); break;
    case "horror":
      bigEyes(0.011); brow(ex[0], h * 0.15, 0.9, -1); brow(ex[1], h * 0.15, 0.9, 1);
      g.fillStyle = "#ffffff"; rr(g, w * 0.4, h * 0.64, w * 0.2, h * 0.12, h * 0.03); g.fill(); g.strokeStyle = ink; g.lineWidth = h * 0.025; g.stroke();
      g.lineWidth = h * 0.015; for (const x of [0.45, 0.5, 0.55]) { g.beginPath(); g.moveTo(w * x, h * 0.64); g.lineTo(w * x, h * 0.76); g.stroke(); } break;
    case "smug":
      for (const x of ex) eye(x, ey + h * 0.02, 1, 0.7);
      g.strokeStyle = ink; g.lineWidth = h * 0.045; g.lineCap = "round"; for (const x of ex) { g.beginPath(); g.moveTo(x - w * 0.05, ey - h * 0.08); g.lineTo(x + w * 0.05, ey - h * 0.06); g.stroke(); }
      g.beginPath(); g.moveTo(w * 0.42, h * 0.68); g.quadraticCurveTo(w * 0.53, h * 0.74, w * 0.62, h * 0.62); g.stroke(); break;
    case "sleep":
      g.strokeStyle = ink; g.lineWidth = h * 0.04; g.lineCap = "round"; for (const x of ex) { g.beginPath(); g.arc(x, ey - h * 0.02, w * 0.04, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
      g.fillStyle = ink; g.beginPath(); g.ellipse(w * 0.53, h * 0.7, w * 0.022, h * 0.04, 0, 0, 7); g.fill(); break;
    default:
      eye(ex[0], ey); eye(ex[1], ey); brow(ex[0], h * 0.25, 0, -1); brow(ex[1], h * 0.25, 0, 1);
      g.strokeStyle = ink; g.lineWidth = h * 0.05; g.lineCap = "round"; g.beginPath(); g.moveTo(w * 0.42, h * 0.66); g.quadraticCurveTo(w * 0.5, h * 0.76, w * 0.58, h * 0.66); g.stroke(); blush();
  }
}

// ------------------------------------------------------------------ head + hair
export const HEAD_R = 0.66, HEAD_H = 1.25;
function profileGeo(R, H, r, y0, y1, seg = 44) {
  const pts = [];
  if (y0 <= -H / 2) { pts.push(new THREE.Vector2(0.001, -H / 2)); for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); pts.push(new THREE.Vector2(R - r + r * Math.cos(a), -H / 2 + r + r * Math.sin(a))); } }
  else pts.push(new THREE.Vector2(R, y0));
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * (Math.PI / 2); pts.push(new THREE.Vector2(R - r + r * Math.cos(a), H / 2 - r + r * Math.sin(a))); }
  pts.push(new THREE.Vector2(0.001, H / 2));
  return new THREE.LatheGeometry(pts, seg);
}
function hairGroup(o) {
  const g = new THREE.Group(), st = o.hair.style;
  const mat = plastic({ color: o.hair.color, roughness: 0.32, envMapIntensity: 0.9 });
  const add = (geo, x, y, z, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(...s); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  const blob = (rx, ry, rz) => { const s = new THREE.SphereGeometry(1, 28, 18); s.scale(rx, ry, rz); return s; };
  const R = HEAD_R + 0.07, top = HEAD_H / 2 + 0.07;
  // cap hugs the head from just above the brows; a back panel covers the nape
  add(profileGeo(R, (top) * 2, 0.32, 0.3, top), 0, 0, 0);
  const backH = st === "bob" ? 1.0 : 0.75;
  add(new THREE.CylinderGeometry(R, R * 0.97, backH, 40, 1, false, Math.PI * 0.62, Math.PI * 0.76), 0, 0.3 - backH / 2, 0);
  if (st === "swoop") { // chunky side-swept fringe + top volume
    for (let i = 0; i < 5; i++) { const a = -0.75 + i * 0.36; add(blob(0.34, 0.19, 0.22), Math.sin(a) * (R - 0.02), 0.44 + 0.03 * Math.sin(i * 1.7), Math.cos(a) * (R - 0.04), -0.45, a, -0.55); }
    add(blob(0.5, 0.26, 0.45), 0.05, 0.66, 0.12, 0.2, 0, -0.25); add(blob(0.42, 0.22, 0.4), -0.25, 0.62, -0.2, 0, 0, 0.3);
    for (const s of [-1, 1]) add(blob(0.13, 0.3, 0.22), s * (R - 0.02), 0.1, 0.28);
  } else if (st === "bob") { // rounded curtains to the jaw + bangs
    for (const s of [-1, 1]) add(blob(0.24, 0.62, 0.52), s * (R - 0.02), -0.12, -0.02, 0, 0, s * 0.05);
    add(blob(0.7, 0.62, 0.3), 0, -0.1, -0.5);
    for (let i = 0; i < 4; i++) { const a = -0.6 + i * 0.4; add(blob(0.24, 0.17, 0.16), Math.sin(a) * (R - 0.02), 0.4, Math.cos(a) * (R - 0.03), -0.3, a, 0); }
    add(blob(0.56, 0.22, 0.5), 0, 0.66, 0);
  } else if (st === "sidepart") { // neat swept side part
    add(blob(0.62, 0.2, 0.42), 0.12, 0.58, 0.2, -0.25, 0, -0.18); add(blob(0.3, 0.16, 0.24), -0.42, 0.5, 0.34, -0.3, -0.5, 0.3);
    for (const s of [-1, 1]) add(blob(0.12, 0.24, 0.24), s * (R - 0.02), 0.12, 0.22);
  } else if (st === "curly") { // tight curls over the dome
    const b = blob(0.17, 0.17, 0.17); let k = 0;
    for (let ring = 0; ring < 4; ring++) {
      const el = 0.25 + ring * 0.36, n = Math.round(14 - ring * 3);
      for (let i = 0; i < n; i++) { const az = (i / n) * Math.PI * 2 + ring * 0.4; if (ring === 0 && Math.cos(az) > 0.55) continue; const rr2 = R * Math.cos(el) + 0.02, y = 0.28 + (top - 0.28) * Math.sin(el); add(b, Math.sin(az) * rr2, y, Math.cos(az) * rr2); k++; }
    }
    add(b, 0, top + 0.02, 0);
  }
  return g;
}

// ------------------------------------------------------------------ character
/** pose: flat object of joint angles (radians). Missing keys = 0. */
const J = ["waistX", "waistY", "neckX", "neckY", "neckZ", "shLX", "shLY", "shLZ", "shRX", "shRY", "shRZ", "elL", "elR", "wrL", "wrR", "hipLX", "hipLZ", "hipRX", "hipRZ", "knL", "knR", "anL", "anR", "bob", "sway"];
export function mixPose(a, b, t) { const o = {}; for (const k of J) o[k] = (a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * t; o.phone = t < 0.5 ? a.phone : b.phone; return o; }
export function addPose(a, b, k = 1) { const o = { ...a }; for (const key of J) o[key] = (a[key] || 0) + (b[key] || 0) * k; return o; }

export function makeChar(o) {
  const root = new THREE.Group(), hip = new THREE.Group(); hip.position.y = 2; root.add(hip);
  const lower = part(2, 0.46, 1, mats6(2, 0.46, 1, lowerTorsoPainter(o)), 0.08); lower.position.y = 0.2; hip.add(lower);
  const waist = new THREE.Group(); waist.position.y = 0.4; hip.add(waist);
  const upper = part(2, 1.62, 1, mats6(2, 1.62, 1, upperTorsoPainter(o)), 0.1); upper.position.y = 0.79; waist.add(upper);
  const neck = new THREE.Group(); neck.position.y = 1.6; waist.add(neck);
  const headG = new THREE.Group(); headG.position.y = HEAD_H / 2 + 0.03; neck.add(headG);
  const head = new THREE.Mesh(profileGeo(HEAD_R, HEAD_H, 0.26, -HEAD_H / 2, HEAD_H / 2), plastic({ color: o.skin, roughness: 0.45 })); head.castShadow = head.receiveShadow = true; headG.add(head);
  const fc = document.createElement("canvas"); fc.width = 512; fc.height = 460; const fg = fc.getContext("2d");
  const ftex = new THREE.CanvasTexture(fc); ftex.colorSpace = THREE.SRGBColorSpace; ftex.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.CylinderGeometry(HEAD_R + 0.006, HEAD_R + 0.006, HEAD_H * 0.8, 24, 1, true, -0.95, 1.9),
    plastic({ map: ftex, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }));
  face.userData.nd = "skip"; headG.add(face);
  headG.add(hairGroup(o));
  // arms: shoulder -> elbow -> wrist
  const arm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * 1.5, 1.35, 0); waist.add(sh);
    const up = part(1, 1.15, 1, mats6(1, 1.15, 1, sleevePainter(o, "upper")), 0.1); up.position.y = -0.35; sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.8; sh.add(el);
    const lo = part(0.96, 0.78, 0.96, mats6(0.96, 0.78, 0.96, sleevePainter(o, "lower")), 0.1); lo.position.y = -0.32; el.add(lo);
    const wr = new THREE.Group(); wr.position.y = -0.7; el.add(wr);
    const hd = part(0.92, 0.44, 0.92, mats6(0.92, 0.44, 0.92, sleevePainter(o, "hand")), 0.14); hd.position.y = -0.17; wr.add(hd);
    return { sh, el, wr };
  };
  const leg = (side) => {
    const hp = new THREE.Group(); hp.position.set(side * 0.5, 0, 0); hip.add(hp);
    const up = part(1, 1.12, 1, mats6(1, 1.12, 1, legPainter(o, "upper")), 0.08); up.position.y = -0.5; hp.add(up);
    const kn = new THREE.Group(); kn.position.y = -0.95; hp.add(kn);
    const lo = part(0.97, 0.88, 0.97, mats6(0.97, 0.88, 0.97, legPainter(o, "lower")), 0.08); lo.position.y = -0.38; kn.add(lo);
    const an = new THREE.Group(); an.position.y = -0.78; kn.add(an);
    const ft = part(1.0, 0.3, 1.18, mats6(1.0, 0.3, 1.18, legPainter(o, "foot")), 0.12); ft.position.set(0, -0.12, 0.08); an.add(ft);
    return { hp, kn, an };
  };
  const L = arm(-1), R = arm(1), LL = leg(-1), RL = leg(1);
  // phone in the right hand
  const phone = new THREE.Group();
  const pb = new THREE.Mesh(roundedBoxGeo(0.56, 0.95, 0.1, 0.05), plastic({ color: "#22232b", roughness: 0.25 })); phone.add(pb);
  const ps = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.82), new THREE.MeshBasicMaterial({ color: "#8fd0ff" })); ps.position.z = 0.056; phone.add(ps);
  phone.position.set(0, -0.32, 0.42); phone.rotation.set(-1.2, Math.PI, 0); phone.visible = false; R.wr.add(phone);
  let lastFace = null;
  const C = { root, hip, waist, neck, headG, L, R, LL, RL, phone, phoneScreen: ps,
    setFace(expr, blink = 0) { const k = expr + (blink > 0.5 ? "b" : blink > 0.2 ? "h" : ""); if (k !== lastFace) { drawFace(fg, 512, 460, expr, blink); ftex.needsUpdate = true; lastFace = k; } },
    pose(p = {}) {
      const v = (k) => p[k] || 0;
      hip.position.set(v("sway"), 2 + v("bob"), 0);
      waist.rotation.set(v("waistX"), v("waistY"), 0);
      neck.rotation.set(v("neckX"), v("neckY"), v("neckZ"));
      L.sh.rotation.set(v("shLX"), v("shLY"), v("shLZ")); R.sh.rotation.set(v("shRX"), v("shRY"), v("shRZ"));
      L.el.rotation.x = v("elL"); R.el.rotation.x = v("elR"); L.wr.rotation.x = v("wrL"); R.wr.rotation.x = v("wrR");
      LL.hp.rotation.set(v("hipLX"), 0, v("hipLZ")); RL.hp.rotation.set(v("hipRX"), 0, v("hipRZ"));
      LL.kn.rotation.x = v("knL"); RL.kn.rotation.x = v("knR"); LL.an.rotation.x = v("anL"); RL.an.rotation.x = v("anR");
      phone.visible = !!p.phone;
    },
  };
  C.setFace(o.face || "smile"); C.pose({});
  root.traverse((m) => { if (m.isMesh && !m.userData.nd) m.userData.nd = "world"; });
  return C;
}

// ------------------------------------------------------------------ animation library (Roblox-style)
export const POSES = {
  idle: (t) => ({ waistX: 0.015 * Math.sin(t * 0.09), shLZ: -0.05 - 0.02 * Math.sin(t * 0.09), shRZ: 0.05 + 0.02 * Math.sin(t * 0.09), elL: -0.12, elR: -0.12, neckY: 0.06 * Math.sin(t * 0.031), bob: 0.012 * Math.sin(t * 0.09) }),
  walk: (ph, amt = 1) => {
    const s = Math.sin(ph), c = Math.cos(ph);
    const hipL = -0.62 * s, hipR = 0.62 * s, knL = 0.12 + 0.8 * Math.max(0, -c), knR = 0.12 + 0.8 * Math.max(0, c);
    return { hipLX: hipL * amt, hipRX: hipR * amt, knL: knL * amt, knR: knR * amt, anL: -(hipL + knL) * 0.7 * amt, anR: -(hipR + knR) * 0.7 * amt,
      shLX: 0.55 * s * amt, shRX: -0.55 * s * amt, shLZ: -0.06, shRZ: 0.06, elL: (-0.25 - 0.3 * Math.max(0, -s)) * amt, elR: (-0.25 - 0.3 * Math.max(0, s)) * amt,
      waistY: 0.09 * s * amt, neckY: -0.06 * s * amt, bob: (-0.09 * Math.abs(s) + 0.03) * amt, sway: 0.04 * s * amt };
  },
  sit: () => ({ hipLX: -1.55, hipRX: -1.55, knL: 1.5, knR: 1.5, anL: 0.05, anR: 0.05, shLX: -0.45, shRX: -0.45, elL: -0.55, elR: -0.55, shLZ: -0.05, shRZ: 0.05 }),
  phone: () => ({ shRX: -0.55, shRZ: -0.32, elR: -1.55, wrR: 0.15, neckX: 0.28, phone: true }),
  wave: (t) => ({ shRZ: 2.55, shRX: -0.2, elR: -0.35 - 0.35 * Math.sin(t * 0.55), neckZ: -0.06 }),
  shock: () => ({ shLZ: -0.75, shRZ: 0.75, shLX: -0.3, shRX: -0.3, elL: -0.7, elR: -0.7, waistX: -0.1, neckX: -0.12 }),
  cheer: (t) => ({ shLZ: -2.7, shRZ: 2.7, elL: -0.2, elR: -0.2, bob: 0.05 * Math.abs(Math.sin(t * 0.3)) }),
  point: () => ({ shRX: -1.5, shRZ: 0.1, elR: 0, neckY: 0.15 }),
  facepalm: () => ({ shLX: -1.0, shLZ: 0.42, elL: -2.0, wrL: 0.2, neckX: 0.25, neckY: 0.08 }),
};

export const OUTFITS = {
  max: { skin: "#f2c79a", shirt: { type: "hoodie", base: "#2fa3b5" }, pants: { base: "#3d5fa8" }, shoes: "#f4f4f2", hair: { color: "#5a3a24", style: "swoop" } },
  ava: { skin: "#c98d5e", shirt: { type: "tee", base: "#f08a2c", stripe: "#ffe066" }, pants: { base: "#2d3142" }, shoes: "#e2453c", hair: { color: "#231d26", style: "bob" } },
  boss: { skin: "#f0c8a8", shirt: { type: "suit", base: "#2c3550", tie: "#c62f35" }, pants: { base: "#2c3550" }, shoes: "#1c1c22", hair: { color: "#a2a8b0", style: "sidepart" } },
  sam: { skin: "#8d5a3b", shirt: { type: "hoodie", base: "#f0c23a" }, pants: { base: "#5a4636" }, shoes: "#2f6fd6", hair: { color: "#17141b", style: "curly" } },
};
