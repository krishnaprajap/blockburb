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
    return plastic({ map: ctex(Math.max(16, Math.round(fw * res)), Math.max(16, Math.round(fh * res)), (g, W, H) => painter(g, W, H, face, i)) });
  });
}
const fill = (g, W, H, c) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
/** TOWN hero (6 Dec 2026): a grey graffiti piece in spray style: stroke letters (no fonts, so the PC renders the same), the outline + drop shadow
 *  around the whole piece, the fill, a shine. text = letters from GLY placed left to right; x, y = top-left (px), sz = letter size, lw = stroke width,
 *  rot / dy = per-letter tilt / bounce (fractions of sz), gap = letter spacing. Our own word (owner's reference had a brand name: never copy it). */
const GLY = {
  T: [["M", 0.06, 0.1], ["L", 0.94, 0.08], ["M", 0.5, 0.09], ["L", 0.52, 0.95]],
  O: [["M", 0.5, 0.06], ["C", 0.96, 0.06, 0.96, 0.94, 0.5, 0.94], ["C", 0.04, 0.94, 0.04, 0.06, 0.5, 0.06]],
  W: [["M", 0.04, 0.06], ["L", 0.26, 0.94], ["L", 0.5, 0.4], ["L", 0.74, 0.94], ["L", 0.96, 0.06]],
  N: [["M", 0.16, 0.95], ["L", 0.16, 0.06], ["L", 0.84, 0.94], ["L", 0.84, 0.05]],
  H: [["M", 0.18, 0.05], ["L", 0.18, 0.95], ["M", 0.82, 0.05], ["L", 0.82, 0.95], ["M", 0.18, 0.5], ["L", 0.82, 0.48]],
  E: [["M", 0.8, 0.06], ["L", 0.2, 0.06], ["L", 0.2, 0.94], ["L", 0.82, 0.94], ["M", 0.2, 0.5], ["L", 0.68, 0.5]],
  X: [["M", 0.12, 0.06], ["L", 0.88, 0.94], ["M", 0.88, 0.06], ["L", 0.12, 0.94]],
};
function graffiti(g, x, y, sz, lw, pc, text, rot = [0], dy = [0], gap = 0.8) {
  const draw = (k) => { g.beginPath(); for (const [c, ...p] of GLY[k]) { const q = p.map((v) => v * sz);
    if (c === "M") g.moveTo(q[0], q[1]); else if (c === "L") g.lineTo(q[0], q[1]); else g.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); } };
  const each = (fn) => [...text].forEach((k, i) => { g.save(); g.translate(x + i * sz * gap, y + dy[i % dy.length] * sz); g.rotate(rot[i % rot.length]); fn(k); g.restore(); });
  g.lineCap = "round"; g.lineJoin = "round";
  each((k) => { g.translate(lw * 0.22, lw * 0.28); g.strokeStyle = shade(pc, 0.38); g.lineWidth = lw * 1.55; draw(k); g.stroke(); });   // outline + drop shadow
  each((k) => { g.strokeStyle = pc; g.lineWidth = lw; draw(k); g.stroke(); });
  each((k) => { g.translate(-lw * 0.16, -lw * 0.16); g.strokeStyle = shade(pc, 1.32); g.lineWidth = lw * 0.24; draw(k); g.stroke(); });   // shine
}
const vgrad = (g, W, H, a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H); };

// ------------------------------------------------------------------ clothing painters
function flowers(g, W, H, S) { // hawaii shirt pattern (deterministic)
  for (let i = 0; i < 9; i++) { const x = W * ((i * 0.37 + 0.1) % 1), y = H * ((i * 0.61 + 0.15) % 1), r = W * 0.07;
    g.fillStyle = S.leaf || "#3f8a4b"; g.beginPath(); g.ellipse(x + r, y + r * 0.6, r * 0.9, r * 0.4, 0.6, 0, 7); g.fill();
    g.fillStyle = S.flower || "#ffd84a"; for (let k = 0; k < 5; k++) { const a = k * 1.2566; g.beginPath(); g.arc(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.42, 0, 7); g.fill(); }
    g.fillStyle = "#f4f4f2"; g.beginPath(); g.arc(x, y, r * 0.25, 0, 7); g.fill(); }
}
function upperTorsoPainter(o) {
  const S = o.shirt, base = S.base, dark = shade(base, 0.8), light = shade(base, 1.1);
  return (g, W, H, face) => {
    vgrad(g, W, H, light, base);
    if (face === "top" && S.type !== "bomber") return;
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
    } else if (S.type === "cardigan") {
      if (face === "front") {
        g.fillStyle = S.inner; g.beginPath(); g.moveTo(W * 0.3, 0); g.lineTo(W * 0.7, 0); g.lineTo(W * 0.5, H * 0.62); g.closePath(); g.fill();
        g.fillStyle = "#3a2f28"; g.beginPath(); g.moveTo(W * 0.46, 0); g.lineTo(W * 0.54, 0); g.lineTo(W * 0.5, H * 0.12); g.fill();
        g.strokeStyle = shade(base, 0.7); g.lineWidth = W * 0.03; g.beginPath(); g.moveTo(W * 0.28, 0); g.lineTo(W * 0.5, H * 0.66); g.lineTo(W * 0.5, H); g.stroke(); g.beginPath(); g.moveTo(W * 0.72, 0); g.lineTo(W * 0.5, H * 0.66); g.stroke();
        g.fillStyle = "#e8dcc0"; for (const y of [0.74, 0.86, 0.97]) { g.beginPath(); g.arc(W * 0.535, H * y, W * 0.022, 0, 7); g.fill(); }
        g.fillStyle = shade(base, 0.82); g.fillRect(W * 0.12, H * 0.72, W * 0.22, H * 0.2); g.fillRect(W * 0.66, H * 0.72, W * 0.22, H * 0.2);
      }
      g.fillStyle = "rgba(0,0,0,0.06)"; for (let x = 0; x < W; x += W / 30) g.fillRect(x, 0, W / 90, H);   // knit ribs
    } else if (S.type === "bomber") {
      const rib = (y, h) => { g.fillStyle = S.rib; g.fillRect(0, y, W, h); g.fillStyle = "rgba(255,255,255,0.07)"; for (let x = 0; x < W; x += W / 40) g.fillRect(x, y, W / 120, h); };
      if (face === "front") {
        g.fillStyle = S.tee; g.fillRect(W * 0.36, 0, W * 0.28, H);
        g.fillStyle = "#d9d9d4"; g.fillRect(W * 0.34, H * 0.1, W * 0.02, H); g.fillRect(W * 0.64, H * 0.1, W * 0.02, H);
        rib(0, H * 0.07);
        g.strokeStyle = shade(base, 0.62); g.lineWidth = W * 0.016; g.lineCap = "round";
        g.beginPath(); g.moveTo(W * 0.1, H * 0.6); g.lineTo(W * 0.18, H * 0.8); g.stroke(); g.beginPath(); g.moveTo(W * 0.9, H * 0.6); g.lineTo(W * 0.82, H * 0.8); g.stroke();
        g.fillStyle = shade(base, 0.8); rr(g, W * 0.72, H * 0.17, W * 0.12, H * 0.08, W * 0.015); g.fill();
        // lanyard straps
        g.strokeStyle = "#e0402f"; g.lineWidth = W * 0.035; g.lineCap = "butt";
        g.beginPath(); g.moveTo(W * 0.3, 0); g.lineTo(W * 0.47, H * 0.36); g.stroke(); g.beginPath(); g.moveTo(W * 0.7, 0); g.lineTo(W * 0.53, H * 0.36); g.stroke();
      } else if (face === "back") { rib(0, H * 0.07); g.fillStyle = shade(base, 0.85); g.fillRect(W * 0.1, H * 0.25, W * 0.8, H * 0.012); }
      else if (face === "side") rib(0, H * 0.07);
      else if (face === "top") { g.strokeStyle = "#e0402f"; g.lineWidth = H * 0.12; for (const x of [0.3, 0.7]) { g.beginPath(); g.moveTo(W * x, 0); g.lineTo(W * x, H); g.stroke(); } }
    } else if (S.type === "polo") { // dads (v1.03): collar, 3-button placket, optional chest stripe
      if (S.stripe) { g.fillStyle = S.stripe; g.fillRect(0, H * 0.36, W, H * 0.07); }
      if (face === "front") {
        g.fillStyle = dark; g.fillRect(W * 0.455, 0, W * 0.09, H * 0.32);
        g.fillStyle = "#f4f4f2"; for (const y of [0.08, 0.17, 0.26]) { g.beginPath(); g.arc(W * 0.5, H * y, W * 0.016, 0, 7); g.fill(); }
        g.fillStyle = S.collar || shade(base, 1.25);
        g.beginPath(); g.moveTo(W * 0.22, 0); g.lineTo(W * 0.46, 0); g.lineTo(W * 0.44, H * 0.13); g.lineTo(W * 0.3, H * 0.09); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(W * 0.78, 0); g.lineTo(W * 0.54, 0); g.lineTo(W * 0.56, H * 0.13); g.lineTo(W * 0.7, H * 0.09); g.closePath(); g.fill();
        g.strokeStyle = shade(base, 0.7); g.lineWidth = W * 0.008; g.stroke();
      } else if (face === "back") { g.fillStyle = S.collar || shade(base, 1.25); g.fillRect(W * 0.2, 0, W * 0.6, H * 0.06); }
    } else if (S.type === "hawaii") { // loud flower shirt, open collar
      flowers(g, W, H, S);
      if (face === "front") {
        g.fillStyle = o.skin; g.beginPath(); g.moveTo(W * 0.38, 0); g.lineTo(W * 0.62, 0); g.lineTo(W * 0.5, H * 0.2); g.closePath(); g.fill();
        g.fillStyle = shade(base, 1.15); g.beginPath(); g.moveTo(W * 0.24, 0); g.lineTo(W * 0.38, 0); g.lineTo(W * 0.5, H * 0.2); g.lineTo(W * 0.4, H * 0.16); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(W * 0.76, 0); g.lineTo(W * 0.62, 0); g.lineTo(W * 0.5, H * 0.2); g.lineTo(W * 0.6, H * 0.16); g.closePath(); g.fill();
        g.fillStyle = "#f4f4f2"; for (const y of [0.32, 0.52, 0.72, 0.92]) { g.beginPath(); g.arc(W * 0.5, H * y, W * 0.014, 0, 7); g.fill(); }
      }
    } else if (S.type === "jacket") { // worn work jacket over a tee (Patch's dad)
      g.fillStyle = "rgba(255,255,255,0.05)"; for (let i = 0; i < 160; i++) g.fillRect((i * 97) % W, (i * 61) % H, 3, 2);
      if (face === "front") {
        g.fillStyle = S.tee; g.fillRect(W * 0.38, 0, W * 0.24, H);
        g.fillStyle = shade(S.tee, 0.8); g.beginPath(); g.ellipse(W * 0.5, 0, W * 0.1, H * 0.07, 0, 0, Math.PI); g.fill();
        g.fillStyle = shade(base, 0.75); g.fillRect(W * 0.36, 0, W * 0.025, H); g.fillRect(W * 0.615, 0, W * 0.025, H);
        g.fillStyle = shade(base, 0.85); g.beginPath(); g.moveTo(W * 0.14, 0); g.lineTo(W * 0.38, 0); g.lineTo(W * 0.38, H * 0.2); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(W * 0.86, 0); g.lineTo(W * 0.62, 0); g.lineTo(W * 0.62, H * 0.2); g.closePath(); g.fill();
        g.fillStyle = shade(base, 0.82); rr(g, W * 0.12, H * 0.3, W * 0.18, H * 0.16, W * 0.02); g.fill(); rr(g, W * 0.7, H * 0.3, W * 0.18, H * 0.16, W * 0.02); g.fill();
      } else if (face === "back") { g.fillStyle = shade(base, 0.85); g.fillRect(W * 0.08, H * 0.28, W * 0.84, H * 0.012); }
    } else if (S.type === "zip") { // TOWN hero (6 Dec 2026): zip hoodie half open over a tee, silver chain + pendant, a distressed drip-crown print,
      // the hood painted on the back. S.tee, S.print (print colour), S.chain (true = silver chain + pendant)
      const pc = S.print || "#a3a5ad", zp = "#c9ccd4";
      if (face === "front") {
        g.fillStyle = shade(base, 1.35); g.beginPath(); g.moveTo(W * 0.3, 0); g.quadraticCurveTo(W * 0.5, H * 0.16, W * 0.7, 0); g.lineTo(W * 0.64, 0); g.quadraticCurveTo(W * 0.5, H * 0.1, W * 0.36, 0); g.closePath(); g.fill();   // hood collar
        g.fillStyle = S.tee; g.beginPath(); g.moveTo(W * 0.36, 0); g.lineTo(W * 0.64, 0); g.lineTo(W * 0.515, H * 0.44); g.lineTo(W * 0.485, H * 0.44); g.closePath(); g.fill();   // the tee in the V
        g.fillStyle = shade(S.tee, 0.82); g.beginPath(); g.ellipse(W * 0.5, 0, W * 0.09, H * 0.07, 0, 0, Math.PI); g.fill();
        g.fillStyle = "#1b1b22"; for (const [x, y, w2] of [[0.455, 0.17, 0.09], [0.47, 0.22, 0.06], [0.475, 0.27, 0.05]]) g.fillRect(W * x, H * y, W * w2, H * 0.025);   // tee print
        g.strokeStyle = shade(base, 1.7); g.lineWidth = W * 0.012; g.beginPath(); g.moveTo(W * 0.36, 0); g.lineTo(W * 0.485, H * 0.44); g.moveTo(W * 0.64, 0); g.lineTo(W * 0.515, H * 0.44); g.stroke();   // zip tapes
        if (S.chain) { g.strokeStyle = zp; g.lineWidth = W * 0.008; g.setLineDash([W * 0.012, W * 0.006]); g.beginPath(); g.moveTo(W * 0.41, 0); g.quadraticCurveTo(W * 0.5, H * 0.5, W * 0.59, 0); g.stroke(); g.setLineDash([]);
          g.fillStyle = zp; g.beginPath(); g.arc(W * 0.5, H * 0.29, W * 0.018, 0, 7); g.fill(); g.fillStyle = shade(S.tee, 0.85); g.beginPath(); g.arc(W * 0.5, H * 0.29, W * 0.008, 0, 7); g.fill();   // key pendant
          g.fillStyle = zp; g.fillRect(W * 0.495, H * 0.29, W * 0.01, H * 0.09); g.fillRect(W * 0.505, H * 0.34, W * 0.014, H * 0.014); g.fillRect(W * 0.505, H * 0.365, W * 0.01, H * 0.012); }
        const tag = S.tag || "TOWN", n = tag.length, sz = Math.min(W * 0.3, (W * 0.85) / (1 + 0.8 * (n - 1))), x0 = (W - sz * (1 + 0.8 * (n - 1))) / 2, y0 = H * 0.47;
        graffiti(g, x0, y0, sz, sz * 0.24, pc, tag, [-0.1, 0.07, -0.05, 0.09], [0, 0.07, -0.02, 0.05]);   // the print: his graffiti tag (S.tag) across the chest (the zip cuts it)
        g.fillStyle = pc; for (let i = 0; i < n; i++) { const x = x0 + i * 0.8 * sz + sz * (0.3 + 0.4 * ((i * 0.37 + 0.2) % 1)), y = y0 + sz * 0.88, l = sz * (0.18 + 0.12 * ((i * 0.53) % 1));   // drips
          g.fillRect(x - W * 0.008, y, W * 0.016, l); g.beginPath(); g.arc(x, y + l, W * 0.012, 0, 7); g.fill(); }
        g.fillStyle = base; for (let i = 0; i < 160; i++) g.fillRect(W * (0.04 + 0.92 * ((i * 0.618) % 1)), H * (0.42 + 0.56 * ((i * 0.377) % 1)), W * 0.007, H * 0.006);   // worn print
        g.strokeStyle = zp; g.lineWidth = W * 0.01; g.beginPath(); g.moveTo(W * 0.5, H * 0.44); g.lineTo(W * 0.5, H); g.stroke();   // zipper + pull
        g.fillStyle = zp; rr(g, W * 0.487, H * 0.43, W * 0.026, H * 0.08, W * 0.008); g.fill();
        g.strokeStyle = shade(base, 1.6); g.lineWidth = W * 0.01; g.beginPath(); g.moveTo(W * 0.12, H * 0.78); g.lineTo(W * 0.2, H * 0.98); g.moveTo(W * 0.88, H * 0.78); g.lineTo(W * 0.8, H * 0.98); g.stroke();   // pockets
      } else if (face === "back") { g.fillStyle = shade(base, 1.3); g.beginPath(); g.ellipse(W * 0.5, H * 0.02, W * 0.3, H * 0.4, 0, 0, Math.PI); g.fill();   // the hood lying on the back
        g.strokeStyle = shade(base, 0.7); g.lineWidth = W * 0.012; g.beginPath(); g.ellipse(W * 0.5, H * 0.02, W * 0.22, H * 0.26, 0, 0.15, Math.PI - 0.15); g.stroke();
        g.beginPath(); g.moveTo(W * 0.5, H * 0.28); g.lineTo(W * 0.5, H * 0.42); g.stroke(); }
      else if (face === "side") { g.fillStyle = shade(base, 1.2); g.fillRect(W * 0.48, 0, W * 0.04, H); }
    } else if (S.type === "layered") { // TOWN face (6 Dec 2026): open utility jacket over a hoodie, drawstrings, chest pockets
      const hz = S.tee, cord = S.cords || "#f4f4f2";
      if (face === "front") {
        g.fillStyle = hz; g.fillRect(W * 0.32, 0, W * 0.36, H);                                                                     // the hoodie between the open fronts
        g.fillStyle = shade(hz, 0.8); g.beginPath(); g.moveTo(W * 0.35, 0); g.quadraticCurveTo(W * 0.5, H * 0.22, W * 0.65, 0); g.closePath(); g.fill();   // hood neckline
        g.fillStyle = shade(hz, 0.91); rr(g, W * 0.36, H * 0.7, W * 0.28, H * 0.25, W * 0.03); g.fill();                              // pouch pocket
        g.strokeStyle = shade(hz, 0.72); g.lineWidth = W * 0.012; g.beginPath(); g.moveTo(W * 0.375, H * 0.72); g.lineTo(W * 0.405, H * 0.93); g.moveTo(W * 0.625, H * 0.72); g.lineTo(W * 0.595, H * 0.93); g.stroke();
        g.strokeStyle = cord; g.lineWidth = W * 0.02; g.lineCap = "round";                                                          // drawstrings + tips
        for (const [x, l] of [[0.445, 0.42], [0.555, 0.36]]) { g.beginPath(); g.moveTo(W * x, H * 0.12); g.lineTo(W * x, H * l); g.stroke(); g.fillStyle = shade(cord, 0.72); g.fillRect(W * (x - 0.013), H * l, W * 0.026, H * 0.055); }
        g.fillStyle = "rgba(0,0,0,0.22)"; g.fillRect(W * 0.32, 0, W * 0.03, H); g.fillRect(W * 0.65, 0, W * 0.03, H);                 // jacket edges shade the hoodie
        g.fillStyle = shade(base, 0.66); g.fillRect(W * 0.302, 0, W * 0.02, H); g.fillRect(W * 0.678, 0, W * 0.02, H);               // zip tapes
        g.fillStyle = shade(base, 0.86); g.beginPath(); g.moveTo(W * 0.08, 0); g.lineTo(W * 0.32, 0); g.lineTo(W * 0.32, H * 0.25); g.closePath(); g.fill();   // collar
        g.beginPath(); g.moveTo(W * 0.92, 0); g.lineTo(W * 0.68, 0); g.lineTo(W * 0.68, H * 0.25); g.closePath(); g.fill();
        for (const x of [0.09, 0.73]) { g.fillStyle = shade(base, 0.93); rr(g, W * x, H * 0.33, W * 0.17, H * 0.2, W * 0.015); g.fill();   // chest pockets, flaps, snaps
          g.fillStyle = shade(base, 0.78); rr(g, W * (x - 0.006), H * 0.31, W * 0.182, H * 0.075, W * 0.012); g.fill();
          g.fillStyle = S.snap || shade(base, 0.55); g.beginPath(); g.arc(W * (x + 0.085), H * 0.35, W * 0.013, 0, 7); g.fill(); }
        g.strokeStyle = shade(base, 0.74); g.lineWidth = W * 0.008; g.setLineDash([W * 0.02, W * 0.015]);                          // stitching
        for (const x of [0.27, 0.73]) { g.beginPath(); g.moveTo(W * x, H * 0.6); g.lineTo(W * x, H); g.stroke(); } g.setLineDash([]);
      } else if (face === "back") { g.fillStyle = shade(base, 0.84); g.fillRect(0, H * 0.3, W, H * 0.014); g.fillRect(W * 0.49, H * 0.3, W * 0.02, H * 0.7); }
      else if (face === "side") { g.fillStyle = shade(base, 0.86); g.fillRect(W * 0.48, 0, W * 0.04, H); }
    } else if (S.type === "cute") {
      if (face === "front") { g.fillStyle = dark; g.beginPath(); g.ellipse(W * 0.5, 0, W * 0.2, H * 0.15, 0, 0, Math.PI); g.fill();
        const heart = (cx, cy, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(cx, cy + r); g.bezierCurveTo(cx - r * 1.6, cy - r * 0.2, cx - r * 0.6, cy - r * 1.3, cx, cy - r * 0.4); g.bezierCurveTo(cx + r * 0.6, cy - r * 1.3, cx + r * 1.6, cy - r * 0.2, cx, cy + r); g.fill(); };
        heart(W * 0.5, H * 0.55, W * 0.09, "#ffffff"); heart(W * 0.5, H * 0.555, W * 0.065, S.accent);
        g.strokeStyle = "#d9b25a"; g.lineWidth = W * 0.008; g.beginPath(); g.moveTo(W * 0.34, 0); g.quadraticCurveTo(W * 0.5, H * 0.3, W * 0.66, 0); g.stroke(); heart(W * 0.5, H * 0.24, W * 0.022, "#e6c15a"); }
      g.fillStyle = dark; g.fillRect(0, H * 0.92, W, H * 0.08);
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
    else if (S.type === "cardigan") { g.fillStyle = shade(base, 0.85); g.fillRect(0, 0, W, H * 0.5); g.fillStyle = o.pants.base; g.fillRect(0, H * 0.5, W, H * 0.5); if (face === "front") { g.fillStyle = "#3a2a20"; g.fillRect(0, H * 0.5, W, H * 0.12); } }
    else if (S.type === "bomber") { g.fillStyle = S.rib; g.fillRect(0, 0, W, H * 0.5); g.fillStyle = "rgba(255,255,255,0.07)"; for (let x = 0; x < W; x += W / 40) g.fillRect(x, 0, W / 120, H * 0.5); g.fillStyle = o.pants.base; g.fillRect(0, H * 0.5, W, H * 0.5); if (face === "front") { g.fillStyle = S.tee; g.fillRect(W * 0.36, 0, W * 0.28, H * 0.5); } }
    else if (S.type === "jacket") { g.fillStyle = shade(base, 0.9); g.fillRect(0, 0, W, H * 0.5); g.fillStyle = o.pants.base; g.fillRect(0, H * 0.5, W, H * 0.5); if (face === "front") { g.fillStyle = S.tee; g.fillRect(W * 0.38, 0, W * 0.24, H * 0.5); } }
    else if (S.type === "zip") { g.fillStyle = shade(base, 1.15); g.fillRect(0, 0, W, H * 0.5); g.fillStyle = "rgba(255,255,255,0.05)"; for (let x = 0; x < W; x += W / 30) g.fillRect(x, 0, W / 90, H * 0.5);   // ribbed hem
      g.fillStyle = o.pants.base; g.fillRect(0, H * 0.5, W, H * 0.5); g.fillStyle = shade(o.pants.base, 0.72); g.fillRect(0, H * 0.5, W, H * 0.1);
      if (face === "front") { g.strokeStyle = "#c9ccd4"; g.lineWidth = W * 0.01; g.beginPath(); g.moveTo(W * 0.5, 0); g.lineTo(W * 0.5, H * 0.5); g.stroke(); } }
    else if (S.type === "layered") { g.fillStyle = shade(base, 0.92); g.fillRect(0, 0, W, H * 0.5); g.fillStyle = shade(base, 0.72); g.fillRect(0, H * 0.4, W, H * 0.1);
      g.fillStyle = o.pants.base; g.fillRect(0, H * 0.5, W, H * 0.5); g.fillStyle = shade(o.pants.base, 0.72); g.fillRect(0, H * 0.5, W, H * 0.1);
      if (face === "front") { g.fillStyle = shade(S.tee, 0.93); g.fillRect(W * 0.32, 0, W * 0.36, H * 0.42); g.fillStyle = shade(S.tee, 0.76); g.fillRect(W * 0.32, H * 0.33, W * 0.36, H * 0.09); } }
    else if (S.type === "hawaii") { flowers(g, W, H * 0.55, S); g.fillStyle = o.pants.base; g.fillRect(0, H * 0.55, W, H * 0.45); }
    else if (S.type === "suit") { g.fillStyle = shade(base, 0.85); g.fillRect(0, H * 0.4, W, H * 0.6); if (face === "front") { g.fillStyle = "#1c1c22"; g.fillRect(W * 0.46, H * 0.48, W * 0.08, H * 0.3); } }
    else { g.fillStyle = o.pants.base; g.fillRect(0, H * 0.55, W, H * 0.45); if (face === "front") { g.fillStyle = "#3a2a20"; g.fillRect(0, H * 0.55, W, H * 0.14); g.fillStyle = "#d9b25a"; g.fillRect(W * 0.45, H * 0.55, W * 0.1, H * 0.14); } }
  };
}
const sleevePainter = (o, which) => (g, W, H, face) => {
  const S = o.shirt, base = S.base, dark = shade(base, 0.78);
  const longSleeve = S.type !== "tee" && S.type !== "cute" && S.type !== "polo" && S.type !== "hawaii";
  const stripes = (h1) => { if (S.stripes && face === "side") { g.fillStyle = S.stripes; for (const x of [0.34, 0.56]) g.fillRect(W * x, 0, W * 0.1, h1); } };   // TOWN hero: track stripes
  if (which === "upper") { vgrad(g, W, H, shade(base, 1.06), base); if (S.type === "hawaii" && face !== "top") flowers(g, W, H, S); if (face !== "top" && !longSleeve) { g.fillStyle = dark; g.fillRect(0, H * 0.82, W, H * 0.18); } stripes(H); return; }
  if (which === "lower") { if (longSleeve) { fill(g, W, H, base); stripes(H * 0.74); if (face !== "top") { g.fillStyle = S.rib || dark; g.fillRect(0, H * 0.74, W, H * 0.26); if (S.rib) { g.fillStyle = "rgba(255,255,255,0.08)"; for (let x = 0; x < W; x += W / 14) g.fillRect(x, H * 0.74, W / 50, H * 0.26); } } } else fill(g, W, H, o.skin); return; }
  fill(g, W, H, o.skin); // hand
  if (o.gloves && face !== "bottom") { g.fillStyle = o.gloves; g.fillRect(0, 0, W, face === "top" ? H : H * 0.58); if (face !== "top") { g.fillStyle = shade(o.gloves, 1.9); g.fillRect(0, H * 0.1, W, H * 0.1); } }   // fingerless gloves + wrist strap
  if (face === "front" || face === "back") { g.fillStyle = "rgba(0,0,0,0.08)"; for (const x of [0.33, 0.5, 0.67]) g.fillRect(W * x, H * 0.55, W * 0.02, H * 0.45); }
};
const legPainter = (o, which, leg = 0) => (g, W, H, face, fi) => {
  const P = o.pants.base, dark = shade(P, 0.75);
  const hightop = () => { if (!o.hightops || which !== "lower" || face === "top" || face === "bottom") return; g.fillStyle = o.shoes; g.fillRect(0, H * 0.76, W, H * 0.24);   // TOWN hero: high-tops
    g.fillStyle = "#f4f4f2"; g.fillRect(0, H * 0.76, W, H * 0.04); if (face === "front") { g.strokeStyle = "#f4f4f2"; g.lineWidth = W * 0.03; for (const y of [0.85, 0.93]) { g.beginPath(); g.moveTo(W * 0.38, H * y); g.lineTo(W * 0.62, H * y); g.stroke(); } } };
  if (o.pants.shorts && which === "upper") { fill(g, W, H, P); g.fillStyle = dark; g.fillRect(0, H * 0.9, W, H * 0.1);   // cargo shorts to the knee
    if (face === "side") { g.fillStyle = shade(P, 0.88); rr(g, W * 0.18, H * 0.35, W * 0.64, H * 0.4, W * 0.05); g.fill(); g.fillStyle = dark; g.fillRect(W * 0.18, H * 0.35, W * 0.64, H * 0.08); }
    return; }
  if (o.pants.shorts && which === "lower") { fill(g, W, H, o.skin); if (o.socks && face !== "top" && face !== "bottom") { g.fillStyle = o.socks; g.fillRect(0, H * 0.55, W, H * 0.45); g.fillStyle = "rgba(0,0,0,0.08)"; for (let x = 0; x < W; x += W / 12) g.fillRect(x, H * 0.55, W / 40, H * 0.14); } return; }
  if (which === "foot" && o.sandals) { fill(g, W, H, o.socks || o.skin); if (face === "bottom") { fill(g, W, H, "#2c2c33"); return; }
    g.fillStyle = shade(o.sandals, 0.7); if (face !== "top") g.fillRect(0, H * 0.78, W, H * 0.22);
    g.fillStyle = o.sandals; if (face === "top") { g.fillRect(0, H * 0.25, W, H * 0.14); g.fillRect(0, H * 0.6, W, H * 0.14); } else if (face === "front") g.fillRect(0, H * 0.35, W, H * 0.2); else g.fillRect(W * 0.55, H * 0.3, W * 0.12, H * 0.5);
    return; }
  if (which !== "foot" && o.pants.denim) {
    fill(g, W, H, P); for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.07)"; g.fillRect((i * 97) % W, (i * 57) % H, 3, 2); }
    if (face === "side") { g.fillStyle = shade(P, 1.15); g.fillRect(W * 0.46, 0, W * 0.08, H); }
    if (face === "front" && which === "upper") { g.strokeStyle = o.pants.stitch || "#e0b04a"; g.lineWidth = W * 0.025; g.setLineDash([W * 0.05, W * 0.04]); g.beginPath(); g.moveTo(W * 0.1, H * 0.08); g.quadraticCurveTo(W * 0.35, H * 0.3, W * 0.35, 0); g.stroke(); g.setLineDash([]); }
    if (which === "lower" && face !== "top" && face !== "bottom") { g.fillStyle = shade(P, 1.25); g.fillRect(0, H * 0.74, W, H * 0.26); g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, H * 0.74, W, H * 0.03); }
    if (o.pants.ripped && face === "front" && which !== "foot") {   // TOWN hero: faded + ripped at the knees (frayed threads over a faded patch, each leg different)
      const y0 = which === "upper" ? H * 0.6 : 0, y1 = which === "upper" ? H : H * 0.38, cy = (y0 + y1) / 2, gr = g.createRadialGradient(W * 0.5, cy, 0, W * 0.5, cy, W * 0.55);
      gr.addColorStop(0, "rgba(205,205,215,0.24)"); gr.addColorStop(1, "rgba(205,205,215,0)"); g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0);
      let r = 5 + leg * 11 + (which === "upper" ? 3 : 0); const rn = () => (r = (r * 9301 + 49297) % 233280) / 233280;
      for (let k = 0; k < 5; k++) { const y = y0 + (y1 - y0) * (0.15 + 0.7 * rn()), x0 = W * (0.12 + 0.3 * rn()), x1 = x0 + W * (0.2 + 0.35 * rn());
        g.strokeStyle = `rgba(232,232,238,${(0.35 + 0.35 * rn()).toFixed(2)})`; g.lineWidth = H * (0.004 + 0.006 * rn());
        g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + H * 0.012 * (rn() - 0.5), x1, y + H * 0.01 * (rn() - 0.5)); g.stroke(); } }
    hightop(); return;
  }
  if (which !== "foot") {
    fill(g, W, H, P);
    if (o.pants.cargo && which === "upper" && face === "side") { g.fillStyle = shade(P, 0.9); rr(g, W * 0.16, H * 0.36, W * 0.68, H * 0.42, W * 0.06); g.fill(); g.fillStyle = shade(P, 0.78); rr(g, W * 0.14, H * 0.33, W * 0.72, H * 0.12, W * 0.04); g.fill(); }   // TOWN face
    if (o.pants.seams && (face === "front" || face === "back")) { g.strokeStyle = shade(P, 0.8); g.lineWidth = W * 0.025; for (const x of [0.2, 0.8]) { g.beginPath(); g.moveTo(W * x, 0); g.lineTo(W * x, H); g.stroke(); } }
    if (face === "front" && which === "upper" && !o.pants.seams) { g.strokeStyle = dark; g.lineWidth = W * 0.03; g.beginPath(); g.moveTo(W * 0.5, 0); g.lineTo(W * 0.5, H); g.stroke(); }
    if (which === "lower" && face !== "top" && face !== "bottom") { g.fillStyle = dark; g.fillRect(0, H * 0.84, W, H * 0.16); }
    if (o.pants.chain && which === "upper" && face === "side" && leg === 1 && fi === 0) {   // TOWN hero: wallet chain on one hip
      g.strokeStyle = "#c9ccd4"; g.lineWidth = W * 0.018; for (let k = 0; k <= 16; k++) { const t = k / 16, x = W * (0.1 + 0.8 * t), y = H * (0.1 + 0.55 * 4 * t * (1 - t));
        g.beginPath(); g.ellipse(x, y, W * 0.028, W * 0.017, Math.atan2(H * 0.55 * 4 * (1 - 2 * t), W * 0.8) + (k % 2 ? Math.PI / 2 : 0), 0, 7); g.stroke(); } }
    hightop(); return;
  }
  const sh = o.shoes; fill(g, W, H, sh);
  if (face === "bottom") { fill(g, W, H, "#2c2c33"); return; }
  if (face !== "top") { g.fillStyle = "#f4f4f2"; g.fillRect(0, H * 0.62, W, H * 0.38); g.fillStyle = "#2c2c33"; g.fillRect(0, H * 0.86, W, H * 0.14); }
  if (face === "top" || face === "front") { g.strokeStyle = sh === "#f4f4f2" ? "#c9c9c4" : "#f4f4f2"; g.lineWidth = Math.max(3, W * 0.04); for (const y of [0.3, 0.45]) { g.beginPath(); g.moveTo(W * 0.35, H * y); g.lineTo(W * 0.65, H * y); g.stroke(); } }
};

// ------------------------------------------------------------------ faces
// Face = eyes/brows from the EXPRESSION + a MOUTH shape (expression's own mouth, or a lip-sync viseme: A E O M F).
const EXPR = { // [eyes, browTilt, browY, defaultMouth]
  smile: ["dot", 0, 0.25, "smile"], grin: ["dot", -0.5, 0.25, "grin"], laugh: ["happy", -0.3, 0.22, "laugh"], sad: ["dot", 0.9, 0.27, "frown"],
  angry: ["angry", -1.1, 0.27, "snarl"], worried: ["dot", 0.8, 0.22, "wavy"], shock: ["big", 0.6, 0.18, "O"], horror: ["small", 0.9, 0.15, "teeth"],
  cry: ["dot", 1.0, 0.25, "frown"], teary: ["dot", 0.85, 0.24, "wavy"],   // style 2 (6 Dec 2026): tears on sad beats
  smug: ["half", 0, 0.3, "smirk"], wink: ["wink", -0.3, 0.25, "grin"], suspicious: ["squint", -0.6, 0.29, "flat"], sleep: ["closed", 0, 0.3, "o"],
};
export const EXPRESSIONS = Object.keys(EXPR), VISEMES = ["A", "E", "O", "M", "F"];
/** anime eyes + brows (TOWN hero, 6 Dec 2026; opt-in o.anime = { iris, lash }): big eyes, a coloured iris (dark top -> light bottom), pupil,
 *  2 highlights from one light, a thick upper lash line with a flick at the outer corner, sharp tapered brows. Every EXPR eye type has an
 *  anime version (happy arcs, shock = tiny irises in big whites, angry = slanted lids, sad = glossy + lids tilted, smug = half lids). */
const AE = {   // anime eye presets (owner, 6 Dec 2026: the whole cast in Hex's style; o.anime.style). ew/eh = eye size; ui/uo/uc/lc = lids (fractions of eh:
  // upper inner, upper outer, upper arch, lower arch); flick + lower = lash flick, lower lash (alpha); lash = line width; ir/pu = iris/pupil size; hl = shine;
  // bw/bt/by = brow weight, tilt (+ = inner ends up), drop; crow = laugh lines. o.anime.cool (Hex) has its own path.
  girl: { ew: 0.06, eh: 0.1, ui: -0.55, uo: -0.74, uc: -1.32, lc: 1.08, flick: 1, lower: 1, lash: 0.034, ir: [0.8, 0.84], pu: [0.42, 0.48], hl: 1, bw: 1, bt: 0, by: 0 },
  boy: { ew: 0.062, eh: 0.1, ui: -0.6, uo: -0.66, uc: -1.3, lc: 1.04, flick: 0, lower: 0, lash: 0.036, ir: [0.8, 0.86], pu: [0.4, 0.46], hl: 1.1, bw: 1.25, bt: 0, by: 0 },
  man: { ew: 0.056, eh: 0.078, ui: -0.42, uo: -0.62, uc: -1.02, lc: 0.94, flick: 0, lower: 0.5, lash: 0.034, ir: [0.72, 0.92], pu: [0.36, 0.5], hl: 0.75, bw: 1.35, bt: -0.15, by: 0.02 },
  old: { ew: 0.05, eh: 0.064, ui: -0.32, uo: -0.5, uc: -0.82, lc: 0.9, flick: 0, lower: 0.5, lash: 0.03, ir: [0.72, 0.95], pu: [0.36, 0.5], hl: 0.7, bw: 1.4, bt: 0.1, by: 0.035, crow: 1 },
};
function animeEyes(g, w, h, E, expr, eyes, blink, A, ex, ey) {
  const ink = A.lash || "#16141c", iris = A.iris || "#c8861e", sad = /^(sad|cry|teary|worried)$/.test(expr), cool = !!A.cool;   // cool = the boy version (owner, 6 Dec 2026)
  const P = AE[A.style] || AE.girl, bt = A.bt != null ? A.bt : P.bt, kk = cool ? 1 : (P.lc - P.uc) / 2.4;   // kk: expression lid moves scale with the eye opening
  const ew0 = w * (cool ? 0.064 : P.ew), eh0 = h * (cool ? 0.084 : P.eh);
  ex.forEach((x, i) => {
    const s = i ? 1 : -1;   // +1 = the screen-right eye (outer corner at +x)
    g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = ink; g.fillStyle = ink;
    if (eyes === "closed" || (eyes === "wink" && i === 1)) {   // a soft lid arc + lash flick
      g.lineWidth = h * 0.032; g.beginPath(); g.moveTo(x - ew0, ey + h * 0.01); g.quadraticCurveTo(x, ey + h * 0.06, x + ew0, ey + h * 0.01); g.stroke();
      if (!cool && P.flick) { g.lineWidth = h * 0.022; g.beginPath(); g.moveTo(x + s * ew0 * 0.85, ey + h * 0.015); g.lineTo(x + s * ew0 * 1.3, ey - h * 0.015); g.stroke(); }
    } else if (eyes === "happy") {   // ^ ^
      g.lineWidth = h * 0.04; g.beginPath(); g.moveTo(x - ew0, ey + h * 0.045); g.quadraticCurveTo(x, ey - h * 0.08, x + ew0, ey + h * 0.045); g.stroke();
    } else {
      const big = eyes === "big" || eyes === "small", k = big ? 1.12 : 1, ew = ew0 * k, eh = eh0 * (big && cool ? 1.25 : k);
      let ui = -0.55, uo = -0.74, uc = -1.32, lc = 1.08;   // lid shape (fractions of eh): upper inner / outer corner, arch; lower arch
      if (cool && !big) { ui = -0.3; uo = -0.66; uc = -0.98; lc = 0.98; }   // cool: the inner corner lower, a flat heavy lid
      else if (!cool && !big) { ui = P.ui; uo = P.uo; uc = P.uc; lc = P.lc; }
      if (eyes === "half") { if (cool) { ui += 0.42; uo += 0.5; uc += 0.7; } else { ui += 0.72 * kk; uo += 0.72 * kk; uc += 1.05 * kk; } }
      else if (eyes === "squint") { if (cool) { ui += 0.4; uo += 0.42; uc += 0.6; lc = 0.66; } else { ui += 0.62 * kk; uo += 0.62 * kk; uc += 0.92 * kk; lc *= 0.574; } }
      else if (eyes === "angry") { if (cool) { ui += 0.32; uo -= 0.04; uc += 0.25; } else { ui += 0.58 * kk; uo += 0.02 * kk; uc += 0.5 * kk; } }
      else if (sad) { if (cool) { ui -= 0.36; uo += 0.26; uc -= 0.02; } else { ui -= 0.12 * kk; uo += 0.28 * kk; uc += 0.08 * kk; } }
      if (blink > 0.2 && blink <= 0.5 && eyes !== "half" && eyes !== "squint") { ui += 0.5 * kk; uo += 0.5 * kk; uc += 0.72 * kk; }
      const xi = x - s * ew, xo = x + s * ew, yi = ey + eh * ui, yo = ey + eh * uo, yc = ey + eh * uc;
      const shape = () => { g.beginPath(); g.moveTo(xi, yi); g.quadraticCurveTo(x, yc, xo, yo); g.bezierCurveTo(xo + s * ew * 0.08, ey + eh * 0.55, x + s * ew * 0.45, ey + eh * lc, x, ey + eh * lc);
        g.bezierCurveTo(x - s * ew * 0.55, ey + eh * lc, xi, ey + eh * 0.35, xi, yi); g.closePath(); };
      shape(); g.fillStyle = "#fff"; g.fill(); g.save(); shape(); g.clip();
      const is = eyes === "small" ? 0.36 : eyes === "big" ? 0.56 : 1, ix = x + s * ew * (cool ? 0.02 : 0.04), iy = ey + eh * 0.12, irx = ew * (cool ? 0.74 : P.ir[0]) * is, iry = eh * (cool ? 1.02 : P.ir[1]) * is;
      const gr = g.createLinearGradient(0, iy - iry, 0, iy + iry); gr.addColorStop(0, shade(iris, 0.32)); gr.addColorStop(0.45, iris); gr.addColorStop(1, shade(iris, 1.45));
      g.fillStyle = gr; g.beginPath(); g.ellipse(ix, iy, irx, iry, 0, 0, 7); g.fill(); g.lineWidth = h * 0.009; g.strokeStyle = shade(iris, 0.3); g.stroke();
      g.fillStyle = shade(iris, 0.18); g.beginPath(); g.ellipse(ix, iy + iry * (cool ? 0.1 : 0.06), irx * (cool ? 0.3 : P.pu[0]), iry * (cool ? 0.52 : P.pu[1]), 0, 0, 7); g.fill();
      if (!big) { g.fillStyle = "rgba(20,10,30,0.28)"; g.beginPath(); g.moveTo(xi, yi); g.quadraticCurveTo(x, yc, xo, yo); g.lineTo(xo, yo + eh * 0.3); g.quadraticCurveTo(x, yc + eh * 0.55, xi, yi + eh * 0.3); g.closePath(); g.fill(); }
      g.restore();
      const hl = cool ? 0.75 : P.hl; g.fillStyle = "#fff"; g.beginPath(); g.ellipse(ix - irx * 0.36, iy - iry * (cool ? 0.18 : 0.34), irx * (big ? 0.3 : 0.34) * hl, iry * (big ? 0.24 : 0.27) * hl, -0.3, 0, 7); g.fill();
      g.beginPath(); g.arc(ix + irx * 0.34, iy + iry * 0.42, irx * 0.15 * hl, 0, 7); g.fill();
      if (sad) { g.globalAlpha = 0.85; g.beginPath(); g.arc(ix + irx * 0.05, iy - iry * 0.05, irx * 0.11, 0, 7); g.fill(); g.globalAlpha = 1; }
      g.strokeStyle = ink; g.lineWidth = h * (cool ? 0.042 : P.lash); g.beginPath(); g.moveTo(xi, yi); g.quadraticCurveTo(x, yc, xo, yo); g.stroke();   // upper lash line + flick
      if (cool) { g.lineWidth = h * 0.03; g.beginPath(); g.moveTo(xo - s * ew * 0.1, yo); g.lineTo(xo + s * ew * 0.22, yo + eh * 0.2); g.stroke();   // cool: a short sharp tail down, no flick
        g.globalAlpha = 0.7; g.lineWidth = h * 0.008; g.beginPath(); g.moveTo(xo - s * ew * 0.05, yo + eh * 0.6); g.quadraticCurveTo(xo - s * ew * 0.1, ey + eh * 0.85, x + s * ew * 0.3, ey + eh * (lc - 0.03)); g.stroke(); g.globalAlpha = 1; }
      else { if (P.flick) { g.lineWidth = h * 0.024; g.beginPath(); g.moveTo(xo - s * ew * 0.15, yo + eh * 0.02); g.lineTo(xo + s * ew * 0.42, yo - eh * 0.24); g.stroke(); }
        if (P.lower) { g.globalAlpha = P.lower; g.lineWidth = h * 0.01; g.beginPath(); g.moveTo(xo + s * ew * 0.02, yo + eh * 0.5); g.quadraticCurveTo(xo, ey + eh * 0.8, x + s * ew * 0.35, ey + eh * (lc - 0.04)); g.stroke(); g.globalAlpha = 1; }   // lower lash, outer half
        if (P.crow) { g.globalAlpha = 0.45; g.lineWidth = h * 0.007; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(xo + s * ew * 0.3, yo + eh * 0.35); g.lineTo(xo + s * ew * 0.75, yo + eh * (0.35 + 0.35 * d)); g.stroke(); } g.globalAlpha = 1; } }   // laugh lines
    }
    // brows: tapered blades, thick at the inner end; tilt E[1] (+ = inner ends up), height E[2]; smug lifts one
    const t = (E[1] + (cool ? -0.35 : bt)) * (eyes === "angry" ? 1.25 : 1), by = h * E[2] + h * (cool ? 0.012 : P.by) - (eyes === "half" && i === 1 ? h * 0.035 : 0), bl = w * (cool ? 0.072 : 0.068), bx = x + s * w * 0.008, bw = cool ? 1.3 : P.bw;
    const yIn = by - t * h * 0.034 + (eyes === "angry" ? h * 0.02 : 0), yOut = by + t * h * 0.034, xIn = bx - s * bl, xOut = bx + s * bl;
    g.fillStyle = A.brow || ink; g.beginPath(); g.moveTo(xIn, yIn - h * 0.026 * bw); g.quadraticCurveTo(bx, (yIn + yOut) / 2 - h * (cool ? 0.04 : 0.05), xOut, yOut - h * 0.012 * bw);
    g.quadraticCurveTo(bx, (yIn + yOut) / 2 - h * 0.012 * (cool ? -0.4 : 1), xIn, yIn + h * 0.024 * bw); g.closePath(); g.fill();
  });
}
export function drawFace(g, w, h, expr, blink = 0, freckles = false, mouth = null, girl = false, anime = null) {
  g.clearRect(0, 0, w, h);
  const E = EXPR[expr] || EXPR.smile, ink = "#1b1b22", ey = h * 0.44, ex = anime ? [w * 0.36, w * 0.64] : [w * 0.37, w * 0.63];
  if (freckles) { const fy = anime ? 0.05 : 0; g.fillStyle = "rgba(150,80,50,0.55)"; for (const [x, y] of [[0.27, 0.56], [0.3, 0.6], [0.24, 0.6], [0.29, 0.53], [0.73, 0.56], [0.7, 0.6], [0.76, 0.6], [0.71, 0.53]]) { g.beginPath(); g.arc(w * x, h * (y + fy), w * 0.009, 0, 7); g.fill(); } }
  g.strokeStyle = ink; g.fillStyle = ink; g.lineCap = "round"; g.lineJoin = "round";
  const lid = (x, y) => { g.lineWidth = h * 0.035; g.beginPath(); g.moveTo(x - w * 0.045, y); g.quadraticCurveTo(x, y + h * 0.035, x + w * 0.045, y); g.stroke(); };
  const dot = (x, y, sx = 1, sy = 1) => { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y, w * 0.042 * sx, h * 0.1 * sy, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + w * 0.012, y - h * 0.035 * sy, w * 0.014, 0, 7); g.fill(); };
  const eyes = blink > 0.5 && E[0] !== "closed" ? "closed" : E[0];
  if (anime) animeEyes(g, w, h, E, expr, eyes, blink, anime, ex, ey);
  else ex.forEach((x, i) => {
    if (eyes === "closed" || (eyes === "wink" && i === 1)) lid(x, ey);
    else if (eyes === "happy") { g.lineWidth = h * 0.04; g.beginPath(); g.arc(x, ey + h * 0.03, w * 0.045, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (eyes === "big" || eyes === "small") { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x, ey, w * 0.06, h * 0.13, 0, 0, 7); g.fill(); g.lineWidth = h * 0.025; g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(x, ey + h * 0.01, w * (eyes === "big" ? 0.022 : 0.012), 0, 7); g.fill(); }
    else if (eyes === "half") { dot(x, ey + h * 0.02, 1, 0.7); g.lineWidth = h * 0.045; g.beginPath(); g.moveTo(x - w * 0.05, ey - h * 0.07); g.lineTo(x + w * 0.05, ey - h * 0.05); g.stroke(); }
    else if (eyes === "squint") { dot(x, ey + h * 0.02, 1, 0.45); }
    else if (eyes === "angry") { const side = i ? 1 : -1; dot(x, ey + h * 0.01, 1.05, 0.9);
      g.save(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.moveTo(x - w * 0.08, ey - h * 0.16); g.lineTo(x + w * 0.08, ey - h * 0.16);
      g.lineTo(x + w * 0.08, ey - h * (side < 0 ? 0.0 : 0.075)); g.lineTo(x - w * 0.08, ey - h * (side < 0 ? 0.075 : 0.0)); g.closePath(); g.fill(); g.restore();
      g.lineWidth = h * 0.055; g.beginPath(); g.moveTo(x - w * 0.06, ey - h * (side < 0 ? 0.085 : 0.005)); g.lineTo(x + w * 0.06, ey - h * (side < 0 ? 0.005 : 0.085)); g.stroke(); }
    else if (girl) { const sy = 1 - 0.6 * Math.min(blink, 0.5); g.fillStyle = "#2a1a14"; g.beginPath(); g.ellipse(x, ey, w * 0.05, h * 0.115 * sy, 0, 0, 7); g.fill();
      g.fillStyle = "#6b3a24"; g.beginPath(); g.ellipse(x, ey + h * 0.03 * sy, w * 0.032, h * 0.06 * sy, 0, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(x + w * 0.016, ey - h * 0.045 * sy, w * 0.016, 0, 7); g.fill(); g.beginPath(); g.arc(x - w * 0.016, ey + h * 0.04 * sy, w * 0.008, 0, 7); g.fill();
      const s2 = i ? 1 : -1; g.strokeStyle = ink; g.lineWidth = h * 0.024; g.beginPath(); g.moveTo(x - s2 * w * 0.03, ey - h * 0.1 * sy); g.quadraticCurveTo(x + s2 * w * 0.04, ey - h * 0.11 * sy, x + s2 * w * 0.075, ey - h * 0.13 * sy); g.stroke(); }
    else dot(x, ey, 1, 1 - 0.6 * Math.min(blink, 0.5));
    // brows
    if (eyes !== "half" && eyes !== "angry") { const side = i ? 1 : -1, by = h * E[2], t = E[1]; g.lineWidth = h * (girl ? 0.026 : 0.045); if (girl) { g.beginPath(); g.moveTo(x - w * 0.055, by + h * 0.012 - side * t * h * 0.02); g.quadraticCurveTo(x, by - h * 0.03, x + w * 0.055, by + h * 0.012 + side * t * h * 0.02); g.stroke(); return; } g.beginPath(); g.moveTo(x - w * 0.05, by + side * -t * h * 0.03); g.lineTo(x + w * 0.05, by - side * -t * h * 0.03); g.stroke(); }
  });
  if (girl && eyes !== "closed" && eyes !== "happy") ex.forEach((x, i) => { if (eyes === "wink" && i === 1) return; const s2 = i ? 1 : -1; g.strokeStyle = ink; g.lineWidth = h * 0.02; g.lineCap = "round";
    for (const [dx, dy, ex2, ey2] of [[0.06, -0.12, 0.085, -0.15], [0.045, -0.13, 0.062, -0.165]]) { g.beginPath(); g.moveTo(x + s2 * w * dx, ey + h * dy); g.lineTo(x + s2 * w * ex2, ey + h * ey2); g.stroke(); } });
  if (expr === "cry" || expr === "teary") { const cry = expr === "cry";   // wet eyes + tear streams down the cheeks (teary = welling only)
    ex.forEach((x) => { g.fillStyle = "rgba(150,210,255,0.55)"; g.beginPath(); g.ellipse(x, ey + h * 0.1, w * 0.05, h * 0.03, 0, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x - w * 0.014, ey + h * 0.02, w * 0.01, 0, 7); g.fill();
      if (cry) { const gr = g.createLinearGradient(0, ey + h * 0.1, 0, h * 0.86); gr.addColorStop(0, "rgba(120,195,255,0.85)"); gr.addColorStop(1, "rgba(120,195,255,0.15)");
        g.fillStyle = gr; g.beginPath(); g.moveTo(x - w * 0.018, ey + h * 0.1); g.quadraticCurveTo(x - w * 0.03, h * 0.7, x - w * 0.012, h * 0.86); g.lineTo(x + w * 0.012, h * 0.86);
        g.quadraticCurveTo(x + w * 0.0, h * 0.7, x + w * 0.018, ey + h * 0.1); g.closePath(); g.fill();
        g.fillStyle = "rgba(140,205,255,0.9)"; g.beginPath(); g.ellipse(x - w * 0.006, h * 0.8, w * 0.016, h * 0.03, 0, 0, 7); g.fill(); } }); }
  if ((girl || expr === "smile" || expr === "grin" || expr === "laugh" || expr === "wink") && !(anime && (anime.cool || /^(boy|man|old)$/.test(anime.style || "")))) { g.fillStyle = girl ? "rgba(255,110,140,0.34)" : "rgba(255,120,120,0.28)"; for (const x of [0.27, 0.73]) { g.beginPath(); g.ellipse(w * x, h * 0.62, w * 0.05, h * 0.04, 0, 0, 7); g.fill(); } }
  const m = mouth || E[3], mx = w * 0.5, my = h * 0.68; g.fillStyle = ink; g.strokeStyle = girl ? "#d4456a" : ink; g.lineWidth = h * (girl ? 0.05 : 0.045);
  const open = (rw, rh, teeth = true, tongue = true) => { g.fillStyle = "#3a1418"; g.beginPath(); g.ellipse(mx, my, w * rw, h * rh, 0, 0, 7); g.fill();
    if (tongue) { g.fillStyle = "#e86a7a"; g.beginPath(); g.ellipse(mx, my + h * rh * 0.45, w * rw * 0.6, h * rh * 0.4, 0, 0, Math.PI); g.fill(); }
    if (teeth) { g.fillStyle = "#fff"; g.fillRect(mx - w * rw * 0.7, my - h * rh * 0.92, w * rw * 1.4, h * rh * 0.32); } g.lineWidth = h * 0.025; g.strokeStyle = ink; g.beginPath(); g.ellipse(mx, my, w * rw, h * rh, 0, 0, 7); g.stroke(); };
  switch (m) {
    case "smile": g.beginPath(); g.moveTo(w * 0.42, h * 0.66); g.quadraticCurveTo(mx, h * 0.76, w * 0.58, h * 0.66); g.stroke(); if (girl) { g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = h * 0.012; g.beginPath(); g.moveTo(w * 0.47, h * 0.695); g.lineTo(w * 0.5, h * 0.703); g.stroke(); } break;
    case "grin": if (anime && anime.cool) { const Lx = w * 0.385, Ly = h * 0.648, Rx = w * 0.618, Ry = h * 0.63;
        const path = () => { g.beginPath(); g.moveTo(Lx, Ly); g.quadraticCurveTo(mx, h * 0.69, Rx, Ry); g.quadraticCurveTo(w * 0.53, h * 0.83, Lx, Ly); g.closePath(); };
        path(); g.fillStyle = "#3a1418"; g.fill(); g.save(); path(); g.clip();
        g.fillStyle = "#fbfbf8"; g.beginPath(); g.moveTo(Lx - w * 0.02, Ly - h * 0.02); g.quadraticCurveTo(mx, h * 0.67, Rx + w * 0.02, Ry - h * 0.02); g.lineTo(Rx + w * 0.02, Ry + h * 0.035);
        g.quadraticCurveTo(mx, h * 0.735, Lx - w * 0.02, Ly + h * 0.035); g.closePath(); g.fill();   // upper teeth
        for (const [cx, cy] of [[0.445, 0.712], [0.565, 0.706]]) { g.beginPath(); g.moveTo(w * (cx - 0.016), h * (cy - 0.006)); g.lineTo(w * cx, h * (cy + 0.03)); g.lineTo(w * (cx + 0.016), h * (cy - 0.006)); g.closePath(); g.fill(); }   // canines
        g.strokeStyle = "rgba(60,40,45,0.25)"; g.lineWidth = h * 0.006; for (const x of [0.47, 0.5, 0.53]) { g.beginPath(); g.moveTo(w * x, h * 0.66); g.lineTo(w * x, h * 0.715); g.stroke(); }
        g.restore(); g.strokeStyle = ink; g.lineWidth = h * 0.022; path(); g.stroke(); break; }
      g.beginPath(); g.moveTo(w * 0.38, h * 0.63); g.quadraticCurveTo(mx, h * 0.9, w * 0.62, h * 0.63); g.closePath(); g.fillStyle = "#3a1418"; g.fill(); g.fillStyle = "#fff"; g.fillRect(w * 0.4, h * 0.63, w * 0.2, h * 0.05); g.lineWidth = h * 0.025; g.stroke(); break;
    case "laugh": open(0.09, 0.1); break;
    case "frown": g.beginPath(); g.moveTo(w * 0.43, h * 0.73); g.quadraticCurveTo(mx, h * 0.64, w * 0.57, h * 0.73); g.stroke(); break;
    case "snarl": g.fillStyle = "#3a1418"; g.beginPath(); g.moveTo(w * 0.39, h * 0.74); g.quadraticCurveTo(mx, h * 0.62, w * 0.61, h * 0.74); g.quadraticCurveTo(mx, h * 0.7, w * 0.39, h * 0.74); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.moveTo(w * 0.42, h * 0.715); g.quadraticCurveTo(mx, h * 0.64, w * 0.58, h * 0.715); g.lineTo(w * 0.56, h * 0.7); g.quadraticCurveTo(mx, h * 0.665, w * 0.44, h * 0.7); g.fill();
      g.lineWidth = h * 0.03; g.strokeStyle = ink; g.beginPath(); g.moveTo(w * 0.39, h * 0.74); g.quadraticCurveTo(mx, h * 0.62, w * 0.61, h * 0.74); g.stroke(); break;
    case "flat": g.beginPath(); g.moveTo(w * 0.43, h * 0.7); g.lineTo(w * 0.57, h * 0.7); g.stroke(); break;
    case "wavy": g.lineWidth = h * 0.035; g.beginPath(); g.moveTo(w * 0.42, h * 0.7); g.quadraticCurveTo(w * 0.46, h * 0.66, mx, h * 0.7); g.quadraticCurveTo(w * 0.54, h * 0.74, w * 0.58, h * 0.7); g.stroke(); break;
    case "teeth": g.fillStyle = "#fff"; g.beginPath(); g.roundRect(w * 0.4, h * 0.64, w * 0.2, h * 0.12, h * 0.03); g.fill(); g.lineWidth = h * 0.025; g.stroke(); g.lineWidth = h * 0.015; for (const x of [0.45, 0.5, 0.55]) { g.beginPath(); g.moveTo(w * x, h * 0.64); g.lineTo(w * x, h * 0.76); g.stroke(); } break;
    case "smirk": g.beginPath(); g.moveTo(w * 0.42, h * 0.69); g.quadraticCurveTo(w * 0.53, h * 0.75, w * 0.62, h * 0.63); g.stroke(); break;
    case "o": g.beginPath(); g.ellipse(w * 0.53, h * 0.7, w * 0.022, h * 0.04, 0, 0, 7); g.fill(); break;
    case "O": open(0.045, 0.09, false, false); break;
    case "A": open(0.075, 0.1); break;
    case "E": open(0.08, 0.045, true, false); break;
    case "M": g.beginPath(); g.moveTo(w * 0.44, h * 0.7); g.quadraticCurveTo(mx, h * 0.715, w * 0.56, h * 0.7); g.stroke(); break;
    case "F": open(0.06, 0.035, true, false); g.fillStyle = "#e8a0a0"; g.fillRect(mx - w * 0.05, my + h * 0.005, w * 0.1, h * 0.02); break;
  }
}
/** natural blinks: a 4-frame blink every ~3-5 s, different rhythm per character (seed) */
export function blinkAt(f, seed = 0) { const p = 95 + (seed * 37) % 60, t = (f + seed * 13) % p; return t < 2 ? 1 : t < 4 ? 0.4 : 0; }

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
/** hair band hugging the head below the hat brim: flares outward and ends in rounded tufts (no spikes) */
function tuftBand(mat, R, yTop, len, a0, a1, tufts, flare) {
  const seg = tufts * 8, rows = 8, pos = [], idx = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) {
    const u = i / seg, a = a0 + (a1 - a0) * u, ph = (u * tufts) % 1;
    const tip = Math.pow(Math.sin(Math.PI * ph), 0.55);                     // rounded tuft profile
    const L = len * (0.55 + 0.45 * tip) * (0.85 + 0.15 * Math.sin(i * 0.37 + 1.3));
    const v = j / rows, y = yTop - L * v, r = R + flare * v * v + 0.015 * Math.sin(ph * 6.28);
    pos.push(Math.sin(a) * r, y, Math.cos(a) * r);
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const k = j * (seg + 1) + i; idx.push(k, k + seg + 1, k + 1, k + 1, k + seg + 1, k + seg + 2); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat.clone()); m.material.side = THREE.DoubleSide; m.castShadow = true; m.receiveShadow = true; return m;
}
/** sculpted hair shell hugging the head: flat-topped dome + sides down to bottom(a) (a = angle, 0 = front).
 *  thick(a, v) = distance from the head (v: 0 top .. 1 bottom edge); bump(a, y) adds texture (curls, strands). */
function hairShell(mat, bottom, thick, bump = () => 0) {
  const seg = 120, rows = 18, pos = [], idx = [], top = HEAD_H / 2;
  const headR = (y) => (y > 0.365 ? 0.4 + Math.sqrt(Math.max(0, 0.0676 - (y - 0.365) ** 2)) : HEAD_R);
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) {
    const a = -Math.PI + (2 * Math.PI * i) / seg, v = j / rows, yb = bottom(a);
    const u = Math.min(1, v * 1.25), y = v < 0.2 ? top : top - (top - yb) * ((v - 0.2) / 0.8);
    const r = v < 0.2 ? 0.4 * (v / 0.2) : headR(y);
    const t = thick(a, v) + bump(a, y);
    const dome = v < 0.2 ? t + 0.1 * (1 - (v / 0.2) ** 2) : 0;
    pos.push(Math.sin(a) * (r + (v < 0.2 ? t * (v / 0.2) : t)), y + dome, Math.cos(a) * (r + (v < 0.2 ? t * (v / 0.2) : t)));
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const k = j * (seg + 1) + i; idx.push(k, k + 1, k + seg + 1, k + 1, k + seg + 2, k + seg + 1); }
  const uv = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) uv.push(i / seg, 1 - j / rows);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat.clone()); m.material.side = THREE.DoubleSide; m.material.map = strandTex(); m.castShadow = m.receiveShadow = true; return m;
}
/** closest head-surface point + its normal, for a point near the head (rounded cylinder: flat top r < 0.4, corner radius 0.26, sides HEAD_R) */
function headProj(q) {
  const r = Math.hypot(q.x, q.z), sa = r > 1e-6 ? q.x / r : 0, ca = r > 1e-6 ? q.z / r : 1; let pr, py, nr, ny;
  if (q.y >= 0.365 && r <= 0.4) { pr = r; py = HEAD_H / 2; nr = 0; ny = 1; }
  else if (q.y >= 0.365) { const dr = r - 0.4, dy = q.y - 0.365, L = Math.hypot(dr, dy) || 1; nr = dr / L; ny = dy / L; pr = 0.4 + 0.26 * nr; py = 0.365 + 0.26 * ny; }
  else { pr = HEAD_R; py = q.y; nr = 1; ny = 0; }
  return [new THREE.Vector3(sa * pr, py, ca * pr), new THREE.Vector3(sa * nr, ny, ca * nr)];
}
/** head-surface point at (a, s): a = angle (0 = front, + = screen right), s = distance along the surface from the top centre (s < 0 = past it) */
function headAt(a, s) {
  if (s < 0) { a += Math.PI; s = -s; }
  const S0 = 0.4, S1 = 0.4 + 0.13 * Math.PI; let r, y;
  if (s <= S0) { r = s; y = HEAD_H / 2; } else if (s <= S1) { const th = Math.PI / 2 - (s - S0) / 0.26; r = 0.4 + 0.26 * Math.cos(th); y = 0.365 + 0.26 * Math.sin(th); } else { r = HEAD_R; y = 0.365 - (s - S1); }
  return new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r);
}
/** one chunky hair lock lying on the head: through the surface points pts = [[a, s], ...] (root first); w = half width, d = half depth,
 *  base = gap under it (the cap), flick = how far the tip lifts off. Lens section, tapered root, pointed tip, strands along it. */
function hairLock(mat, pts, w, d, base = 0.03, flick = 0, shape = "lock") {   // pts may carry a lift: [a, s, lift] = height off the head there (spikes)
  const curve = new THREE.CatmullRomCurve3(pts.map(([a, s]) => headAt(a, s))), N = 44, M = 18, C = [], NN = [], pos = [], uv = [], idx = [];
  const hs = pts.map((p) => p[2] || 0), hc = hs.some((v) => v) ? new THREE.CatmullRomCurve3(hs.map((v, i) => new THREE.Vector3(v, i, 0)), false, "catmullrom") : null;
  const prof = shape === "wedge" ? (t) => Math.pow(1 - t, 0.9)                                              // a cone growing out of the hair
    : shape === "spike" ? (t) => (0.7 + 0.3 * sm01(0, 0.12, t)) * Math.pow(1 - t ** 1.7, 0.85)                 // wide blade, sharp tip
    : shape === "leaf" ? (t) => (0.45 + 0.55 * sm01(0, 0.35, t)) * Math.pow(1 - t ** 1.6, 0.9)                  // a fluffy clump: narrow root, wide body, sharp tip
    : (t) => (0.5 + 0.5 * sm01(0, 0.18, t)) * Math.pow(1 - t ** 2.4, 0.6) * (1 + 0.3 * t * (1 - t)), de = shape === "lock" ? 0.6 : shape === "wedge" ? 1 : 0.85;
  for (let i = 0; i <= N; i++) { const t = i / N, u = curve.getUtoTmapping(t), [P, n] = headProj(curve.getPoint(u)), lift = hc ? Math.max(0, hc.getPoint(u).x) : 0;
    C.push(P.addScaledVector(n, base + d * Math.pow(prof(t), de) + flick * t ** 3 + lift)); NN.push(n); }
  for (let i = 0; i <= N; i++) {
    const t = i / N, T = C[Math.min(N, i + 1)].clone().sub(C[Math.max(0, i - 1)]).normalize();
    const B = new THREE.Vector3().crossVectors(T, NN[i]).normalize(), U = new THREE.Vector3().crossVectors(B, T).normalize(), pw = w * prof(t), pd = d * Math.pow(prof(t), de);
    for (let j = 0; j < M; j++) { const th = (2 * Math.PI * j) / M, s = Math.sin(th);
      const v = C[i].clone().addScaledVector(B, pw * Math.cos(th)).addScaledVector(U, pd * Math.sign(s) * Math.pow(Math.abs(s), 0.8));
      pos.push(v.x, v.y, v.z); uv.push(j / M, 1 - t); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const k = i * M + j, k2 = i * M + ((j + 1) % M); idx.push(k, k + M, k2, k2, k + M, k2 + M); }
  const c0 = pos.length / 3; pos.push(C[0].x, C[0].y, C[0].z); uv.push(0.5, 1);
  for (let j = 0; j < M; j++) idx.push(c0, (j + 1) % M, j);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; return m;
}
/** the cast upgrade (owner, 6 Dec 2026): anime clumps on top of a hairShell(bottom, thick). Returns clump(th, s0, s1, curl, w, d, tipLift, rootSink):
 *  a leaf lock from s0 to s1 along azimuth th (curling by curl rad) that lies on the shell, its tip lifted off by tipLift. */
function shellClumps(g, mat, bottom, thick, dome = 0.1) {
  const lm = mat.clone(); lm.map = strandTex(); lm.side = THREE.DoubleSide; lm.roughness = Math.min(lm.roughness ?? 0.6, 0.55);
  const top = HEAD_H / 2, lift = (a, s) => { if (s < 0) { a += Math.PI; s = -s; } a = Math.atan2(Math.sin(a), Math.cos(a));
    if (s <= 0.4) { const v = s / 2; return thick(a, v) + dome * (1 - (s / 0.4) ** 2); }
    const y = headAt(a, s).y, yb = bottom(a), v = Math.min(1, 0.2 + 0.8 * (top - y) / Math.max(0.05, top - yb)); return thick(a, v); };
  return (th, s0, s1, curl, w, d, tl = 0, sk = 0.012) => g.add(hairLock(lm, [0, 0.3, 0.62, 1].map((q, i) => { const a = th + curl * q * q, s = s0 + (s1 - s0) * q;
    return [a, s, Math.max(0, lift(a, s) - sk + (i === 3 ? tl : 0))]; }), w, d, 0.0, 0, "leaf"));
}
let _strand = null;
function strandTex() { if (_strand) return _strand; _strand = ctex(512, 128, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = (i * 197) % w, v = 0.78 + ((i * 53) % 22) / 100; c.strokeStyle = `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`; c.lineWidth = 2 + (i % 3); c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 6, h / 2, x - 4, h); c.stroke(); } });
  _strand.colorSpace = THREE.NoColorSpace; return _strand; }
const sm01 = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

function hairGroup(o) {
  const g = new THREE.Group(), st = o.hair.style;
  const mat = plastic({ color: o.hair.color, roughness: 0.32, envMapIntensity: 0.9 });
  const add = (geo, x, y, z, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(...s); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  const blob = (rx, ry, rz) => { const s = new THREE.SphereGeometry(1, 28, 18); s.scale(rx, ry, rz); return s; };
  const R = HEAD_R + 0.07, top = HEAD_H / 2 + 0.07;
  if (st === "neat") { // neat side part (Boss, Developer): hairline above the brows, swept volume on one side
    const fr = (a) => sm01(0.45, 1.0, Math.abs(a));
    g.add(hairShell(mat, (a) => 0.42 - 0.4 * fr(a) - 0.18 * sm01(2.2, 3.1, Math.abs(a)), (a, v) => 0.05 + 0.07 * (1 - v) + (a < 0 ? 0.03 : 0)));
    if (!o.anime) { const q = add(new THREE.SphereGeometry(1, 28, 16), -0.12, 0.62, 0.22, -0.35, 0.2, 0.25); q.scale.set(0.46, 0.16, 0.36); return g; }
    const bot = (a) => 0.42 - 0.4 * fr(a) - 0.18 * sm01(2.2, 3.1, Math.abs(a)), C = shellClumps(g, mat, bot, (a, v) => 0.05 + 0.07 * (1 - v) + (a < 0 ? 0.03 : 0));
    for (let i = 0; i < 12; i++) { const th = Math.PI - 1.9 + (3.8 * i) / 11; C(th, 0.05, 0.75 + 0.35 * sm01(1.0, 2.6, Math.abs(Math.atan2(Math.sin(th), Math.cos(th)))), 0.12 * Math.sin(i * 1.7), 0.17, 0.035, 0.01); }   // combed back
    for (const [th, s1, cu] of [[-0.75, 0.62, 0.55], [-0.4, 0.66, 0.6], [-0.05, 0.7, 0.62], [0.3, 0.72, 0.55], [0.62, 0.74, 0.4], [0.95, 0.86, 0.3]])   // the swept fringe: off the part, across + up
      C(th - 0.35, 0.08, s1, cu, 0.16, 0.04, 0.05);
    return g;
  }
  if (st === "long") { // long flowing hair (Ava): centre part, frames the face, falls past the shoulders; white headband + star clips
    const side = (a) => sm01(0.5, 0.95, Math.abs(a));
    const bottom = (a) => 0.47 * (1 - side(a)) + (-1.45 + 0.05 * Math.sin(a * 9) - 0.12 * sm01(2.4, 3.1, Math.abs(a))) * side(a);
    const thick = (a, v) => 0.04 + 0.025 * (1 - v) + side(a) * (0.03 + 0.16 * v * v);
    g.add(hairShell(mat, bottom, thick));
    if (o.anime) { const C = shellClumps(g, mat, bottom, thick, 0.03);   // the cast upgrade: bangs, long locks, a pointed hem
      for (let i = 0; i < 7; i++) { const th = -0.56 + (1.12 * i) / 6; C(th, 0.18, 0.9 + 0.03 * Math.sin(i * 2.3) - 0.04 * (Math.abs(th) < 0.1 ? 1 : 0), 0.1 * Math.sign(th) + 0.04 * Math.sin(i * 1.3), 0.11, 0.035, 0.02); }
      for (const sg of [-1, 1]) for (let i = 0; i < 6; i++) { const th = sg * (0.62 + (1.15 * i) / 5); C(th, 0.3, 2.55 + 0.12 * Math.sin(i * 1.9), sg * 0.08 * Math.sin(i * 2.1), 0.16, 0.04, 0.03); }
      for (let i = 0; i < 8; i++) { const th = Math.PI - 1.25 + (2.5 * i) / 7; C(th, 0.15, 2.6 + 0.12 * Math.sin(i * 2.7), 0.06 * Math.sin(i * 1.3), 0.18, 0.045, 0.03); } }
    const band = new THREE.Mesh(new THREE.TorusGeometry(HEAD_R + 0.12, 0.055, 8, 40, Math.PI), plastic({ color: "#f4f4f2", roughness: 0.35 })); band.position.set(0, 0.3, 0.16); band.rotation.set(-0.25, 0, 0); band.scale.set(1.0, 0.72, 1);
    if (o.anime) { const P = []; for (let i = 0; i <= 40; i++) { const u = (i / 40) * 2 - 1, s = Math.abs(u) * 1.08, [p, n] = headProj(headAt(Math.sign(u || 1) * Math.PI / 2, s));
        P.push(p.addScaledVector(n, 0.165 - 0.1 * sm01(0.45, 0.98, s)).add(new THREE.Vector3(0, 0, 0.1))); }
      band.geometry.dispose(); band.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 80, 0.05, 10, false); band.position.set(0, 0, 0); band.rotation.set(0, 0, 0); band.scale.set(1, 1, 1); } g.add(band);
    for (const [x, y, z, r] of [[0.5, 0.5, 0.4, 0.9], [-0.48, 0.42, 0.44, -0.6]]) { const st2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), plastic({ color: "#e8eaee", metalness: 0.6, roughness: 0.25 })); st2.position.set(x, y, z); st2.scale.set(1, 1.4, 0.45); st2.rotation.set(0, r, 0.6);
      if (o.anime) { const [p, n] = headProj(new THREE.Vector3(x, y, z)); st2.position.copy(p.addScaledVector(n, 0.15));   // lies flat on the hair
        st2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.6)); } g.add(st2); }
    return g;
  }
  if (st === "bob2") { // soft bob (Ava): side-swept bangs, ends curl under at the jaw, wavy edge, star clip
    const side = (a) => sm01(0.55, 1.05, Math.abs(a));
    const bottom = (a) => (0.36 - 0.07 * sm01(-0.6, 0.6, a)) * (1 - side(a)) + (-0.6 + 0.03 * Math.sin(a * 11)) * side(a);
    const thick = (a, v) => 0.035 + 0.03 * (1 - v) + side(a) * (0.1 * Math.sin(Math.PI * Math.min(1, v * 1.02)) * v + 0.04 + 0.06 * v * v);
    g.add(hairShell(mat, bottom, thick));
    const clip = add(new THREE.OctahedronGeometry(0.11, 0), 0.5, 0.44, 0.42); clip.material = plastic({ color: "#ffd84a", roughness: 0.3 }); clip.scale.set(1, 1, 0.5); clip.rotation.y = 0.9;
    return g;
  }
  if (st === "curls") { // short tight curls (Sam): dark base + coils packed over the whole cap
    const fr = (a) => sm01(0.45, 1.0, Math.abs(a)), bottom = (a) => 0.42 - 0.35 * fr(a) - 0.12 * sm01(2.2, 3.1, Math.abs(a));
    g.add(hairShell(mat, bottom, (a, v) => 0.035 + 0.03 * (1 - v)));
    const coil = new THREE.IcosahedronGeometry(0.085, 1), cm = mat.clone(); cm.map = strandTex(); cm.roughness = 0.8; cm.envMapIntensity = 0.25;
    const T = HEAD_H / 2, surf = (a, s) => { // point + outward normal on the rounded head, s: 0 top centre .. 1 hairline
      const yb = bottom(a) + 0.05;
      if (s < 0.35) { const r = 0.4 * s / 0.35; return [Math.sin(a) * r, T, Math.cos(a) * r, 0, 1, 0]; }
      if (s < 0.55) { const t = (s - 0.35) / 0.2 * Math.PI / 2, r = 0.4 + 0.26 * Math.sin(t), y = 0.365 + 0.26 * Math.cos(t); return [Math.sin(a) * r, y, Math.cos(a) * r, Math.sin(a) * Math.sin(t), Math.cos(t), Math.cos(a) * Math.sin(t)]; }
      const y = 0.365 - (0.365 - yb) * (s - 0.55) / 0.45; return [Math.sin(a) * HEAD_R, y, Math.cos(a) * HEAD_R, Math.sin(a), 0, Math.cos(a)]; };
    for (let i = 0; i < 420; i++) { const a = -Math.PI + ((i * 2.39996) % (Math.PI * 2)), s = Math.sqrt((i + 0.5) / 420);
      const [x, y, z, nx, ny, nz] = surf(a, s); const m = new THREE.Mesh(coil, cm); m.position.set(x + nx * 0.06, y + ny * 0.06, z + nz * 0.06); m.rotation.set(i, i * 1.7, 0);
      m.scale.setScalar(0.85 + ((i * 7) % 5) * 0.07); m.castShadow = true; g.add(m); }
    return g;
  }
  if (st === "short") { // v3: short boy's cut under the beanie, longer at the sideburns and nape
    const seg = 96, rows = 6, a0 = Math.PI * 0.4, a1 = Math.PI * 1.6, pos = [], idx = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) {
      const u = i / seg, a = a0 + (a1 - a0) * u;
      const side = Math.exp(-Math.pow((Math.abs(Math.sin(a)) - 0.97) / 0.12, 2)) * (Math.cos(a) > -0.2 ? 1 : 0.3);
      const L = 0.16 + 0.13 * side + 0.08 * Math.max(0, -Math.cos(a));
      const yT = o.hair.top ?? 0.2, v = j / rows, y = yT - (L + yT - 0.2) * v, r = R - 0.035 + 0.025 * Math.sin(Math.PI * v) - 0.02 * v * v;
      pos.push(Math.sin(a) * r, y, Math.cos(a) * r);
    }
    for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const k = j * (seg + 1) + i; idx.push(k, k + seg + 1, k + 1, k + 1, k + seg + 1, k + seg + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const band = new THREE.Mesh(geo, mat.clone()); band.material.side = THREE.DoubleSide; band.castShadow = band.receiveShadow = true; g.add(band);
    if (o.hair.tufts) {   // the cast upgrade (owner, 6 Dec 2026): a jagged anime fringe out from under the beanie, sidelocks to the cheeks, flat over the band at the back
      const lm = mat.clone(); lm.map = strandTex(); lm.side = THREE.DoubleSide; lm.roughness = 0.5;
      const T = [[0.02, 1.17, -0.08, 0.055, 0.005]];   // [angle, tip s, curl, half-width, tip lift]; eyes sit at |a| 0.15-0.38, their tops at y 0.13 (s 1.04)
      for (const sg of [-1, 1]) T.push([sg * 0.17, 1.045, sg * 0.02, 0.06, 0], [sg * 0.3, 1.04, -sg * 0.02, 0.065, 0], [sg * 0.45, 1.15, -sg * 0.06, 0.07, 0.005],
        [sg * 0.6, 1.25, -sg * 0.09, 0.075, 0.01], [sg * 0.76, 1.36, -sg * 0.1, 0.08, 0.012], [sg * 0.93, 1.4, -sg * 0.06, 0.085, 0.015],
        [sg * 1.12, 1.33, sg * 0.04, 0.09, 0.02], [sg * 1.34, 1.36, sg * 0.06, 0.095, 0.025], [sg * 1.58, 1.31, sg * 0.08, 0.095, 0.03], [sg * 1.82, 1.34, sg * 0.06, 0.1, 0.03],
        [sg * 2.08, 1.28, sg * 0.05, 0.1, 0.03], [sg * 2.36, 1.31, sg * 0.04, 0.1, 0.03], [sg * 2.64, 1.27, sg * 0.03, 0.1, 0.03], [sg * 2.92, 1.3, sg * 0.02, 0.1, 0.03]);
      T.push([Math.PI, 1.27, 0.03, 0.1, 0.03]);
      const old = o.hair.tufts === "sides";   // Grandpa: only the wispy sides + back under the hat brim, rooted higher, shorter
      for (const [th, s1, curl, w, tl] of T) { const band = Math.abs(th) > 1.05; if (old && !band) continue;
        const s0 = old ? 0.8 : 0.975, L = band ? [0.02, 0.05, 0.055, 0.055 + tl] : [0, 0.008, 0.01, 0.01 + tl];
        g.add(hairLock(lm, [0, 0.3, 0.62, 1].map((q, i) => [th + (old ? 1.6 : 1) * curl * q * q, s0 + ((old ? s1 - 0.08 : s1) - s0) * q, L[i]]), old ? w * 0.8 : w, old ? 0.022 : 0.028, 0.01, 0, "leaf")); } }
    return g;
  }
  if (st === "fringe") { // one sculpted shell: swept locks across the forehead, sideburns, short nape; top tucked under the beanie
    const seg = 240, rows = 12, pos = [], idx = [], sm = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) {
      const u = i / seg, a = -Math.PI + 2 * Math.PI * u, c = Math.cos(a);
      const front = sm(0.5, 0.86, c);
      const n = front > 0.5 ? 9 : 7, ph = ((u * 26) % 1);
      const tooth = Math.pow(ph < 0.72 ? ph / 0.72 : (1 - ph) / 0.28, 1.6);   // skewed tooth = locks swept to one side
      const yBase = -0.04 + 0.4 * front, depth = 0.07 + 0.05 * (1 - front);
      const yTip = yBase - depth * tooth, yTop = 0.62;
      const v = j / rows, y = yTop + (yTip - yTop) * v;
      const headR = y > 0.365 ? HEAD_R - 0.26 + Math.sqrt(Math.max(0, 0.26 * 0.26 - (y - 0.365) * (y - 0.365))) : HEAD_R;
      const r = headR + 0.012 + 0.045 * (1 - v * v) * (0.7 + 0.3 * front);
      pos.push(Math.sin(a) * r, y, Math.cos(a) * r);
    }
    for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const k = j * (seg + 1) + i; idx.push(k, k + seg + 1, k + 1, k + 1, k + seg + 1, k + seg + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const shell = new THREE.Mesh(geo, mat.clone()); shell.material.side = THREE.DoubleSide; shell.castShadow = shell.receiveShadow = true; g.add(shell);
    return g;
  }
  if (st === "curtains") { // TOWN face (6 Dec 2026): big chunky locks (the reels' "big hair mesh") from the top centre: middle-part curtains that
    // sweep out to the temples (brows clear for every expression: lock tips over |a| < 0.4 stay above y 0.4), full top, sideburns, flicked nape.
    // o.hair.part = the part's angle (+ = screen right). A thin cap under the locks hides the scalp.
    const p = o.hair.part ?? 0.12, hm = mat.clone(); hm.roughness = 0.55; hm.envMapIntensity = 0.55;   // soft sheen, not plastic
    const lm = hm.clone(); lm.map = strandTex(); lm.side = THREE.DoubleSide;
    const capB = (a) => { const A = Math.abs(a), f = 0.56 - 0.3 * sm01(0.15, 0.95, Math.abs(a - p)), s = sm01(0.85, 1.1, A);   // cap edge hidden under the locks
      return (1 - s) * f + s * (0.3 - 0.1 * sm01(1.8, 2.6, A)); };
    g.add(hairShell(hm, capB, () => 0.035));
    const L = (pts, w, d, flick = 0) => g.add(hairLock(lm, pts, w, d, 0.03, flick));
    // curtains: [meridian, tip angle, tip s] (s 0.76 = y 0.41, 0.9 = y 0.27, 1.05 = y 0.12)
    for (const [m, ta, ts] of [[p - 0.1, p - 0.3, 0.76], [p - 0.36, p - 0.64, 0.89], [p - 0.68, p - 0.98, 1.05],
                               [p + 0.1, p + 0.27, 0.76], [p + 0.36, p + 0.56, 0.9], [p + 0.66, p + 0.86, 1.07]])
      L([[m + Math.PI, 0.08], [m, 0.2], [m, 0.5], [(m + ta) / 2, 0.68], [ta, ts]], 0.14, 0.11);
    for (const sg of [-1, 1]) {   // sides: sideburns, tips swept forward
      L([[sg * 1.1, 0.05], [sg * 1.1, 0.5], [sg * 1.06, 0.86], [sg * 0.98, 1.12]], 0.17, 0.09);
      L([[sg * 1.5, 0.05], [sg * 1.5, 0.5], [sg * 1.46, 0.9], [sg * 1.36, 1.18]], 0.18, 0.09);
      L([[sg * 1.82, 0.05], [sg * 1.82, 0.5], [sg * 1.8, 0.9], [sg * 1.72, 1.2]], 0.19, 0.09); }
    for (const [i, m] of [Math.PI - 1.1, Math.PI - 0.55, Math.PI, Math.PI + 0.55, Math.PI + 1.1].entries())   // back, upper layer
      L([[m, 0.02], [m, 0.4], [m, 0.8], [m + (i % 2 ? 0.06 : -0.06), 1.16]], 0.23, 0.1, 0.03);
    for (const [i, m] of [Math.PI - 0.85, Math.PI - 0.28, Math.PI + 0.28, Math.PI + 0.85].entries())   // nape layer under it, tips flick out
      L([[m, 0.62], [m, 0.95], [m + (i % 2 ? 0.08 : -0.08), 1.36]], 0.19, 0.08, 0.07);
    return g;
  }
  if (st === "messy") { // TOWN hero (owner's reference avatars, 6 Dec 2026): a big fluffy messy mop: a rounded volume covered in wide, flat, curved
    // clumps swirling out of the crown, a layered fringe of pointed clumps down to the eyes (irises stay clear), sides flicked out over the ears, the nape
    // flicked out. Seeded: every render is the same. o.hair.mix = optional second colour (~1 clump in 3).
    const hm = mat.clone(); hm.roughness = 0.5; hm.envMapIntensity = 0.55;
    const lm = hm.clone(); lm.map = strandTex(); lm.side = THREE.DoubleSide;
    let km = lm; if (o.hair.mix) { km = lm.clone(); km.color = new THREE.Color(o.hair.mix); }
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, J = (k) => (rnd() - 0.5) * 2 * k, mk = () => (o.hair.mix && rnd() < 0.34 ? km : lm);
    const nrm = (a, s) => { if (s < 0) { a += Math.PI; s = -s; } a = ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return [Math.abs(a), s]; };
    const HV = (a0, s0) => { const [A, s] = nrm(a0, s0), f1 = sm01(0.5, 1.15, A), f2 = sm01(1.9, 2.6, A);   // the volume: how far the hair surface stands off the head
      const fr = 0.03 + 0.23 * (1 - sm01(0.4, 1.05, s)), sd = 0.05 + 0.21 * (1 - sm01(0.55, 1.25, s)), bk = 0.05 + 0.21 * (1 - sm01(0.7, 1.5, s));
      return (1 - f1) * fr + f1 * ((1 - f2) * sd + f2 * bk) + (s < 0.42 ? 0.09 * (1 - (s / 0.42) ** 2) : 0); };
    const sBot = (A) => 0.775 + 0.225 * sm01(0.5, 0.95, A) + 0.17 * sm01(0.95, 1.35, A) + 0.28 * sm01(1.9, 2.5, A);   // the hairline
    { const seg = 96, rows = 26, pos = [], uv = [], idx = [];   // the volume under the clumps (meets the head at the hairline: no band)
      for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) { const a = -Math.PI + (2 * Math.PI * i) / seg, sb = sBot(Math.abs(a)), s = sb * (j / rows), [P, n] = headProj(headAt(a, s));
        P.addScaledVector(n, Math.max(0.004, (HV(a, s) - 0.035) * sm01(sb, sb - 0.22, s))); pos.push(P.x, P.y, P.z); uv.push(i / seg, 1 - j / rows); }
      for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const k = j * (seg + 1) + i; idx.push(k, k + 1, k + seg + 1, k + 1, k + seg + 2, k + seg + 1); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, lm); m.castShadow = m.receiveShadow = true; g.add(m); }
    // one clump: azimuth th, from s0 to s1 (surface distance from the top centre), curling by `curl` rad, the tip lifted off by tl, sunk by sk
    const clump = (th, s0, s1, curl, w, d, tl = 0, sk = 0, k = lm) => g.add(hairLock(k, [0, 0.3, 0.62, 1].map((q, i) => { const a = th + curl * q * q, s = s0 + (s1 - s0) * q;
      return [a, s, Math.max(0, HV(a, s) - 0.03 - sk + (i === 3 ? tl : 0) + (i === 0 ? -0.02 : 0))]; }), w, d, 0.03, 0, "leaf"));
    for (let i = 0; i < 8; i++) { const th = -0.8 + (1.6 * i) / 7 + J(0.03), A = Math.abs(th);   // fringe, back layer (fills the gaps)
      clump(th, 0.1 + 0.06 * rnd(), (A < 0.12 ? 1.02 : A < 0.5 ? 0.97 : A < 0.75 ? 1.06 : 1.14) + 0.03 * rnd(), Math.sign(th) * 0.1 + J(0.08), 0.15, 0.04, 0, 0.03, mk()); }
    for (let i = 0; i < 9; i++) { const th = -0.92 + (1.84 * i) / 8 + J(0.03), A = Math.abs(th);   // fringe, front layer: pointed clumps curling out, to the eyes
      const s1 = A < 0.1 ? 1.1 : A < 0.35 ? 1.0 : A < 0.55 ? 1.04 : A < 0.8 ? 1.12 : 1.2;
      clump(th, 0.12 + 0.08 * rnd(), s1 + J(0.035), Math.sign(th) * (0.1 + 0.3 * A) + J(0.1), 0.13 + 0.02 * rnd(), 0.045, 0.02 + 0.03 * rnd(), 0, mk()); }
    for (const sg of [-1, 1]) for (let i = 0; i < 4; i++) { const th = sg * (1.05 + (0.8 * i) / 3);   // under the side flicks (over the ears)
      clump(th, 0.75, 1.18 + 0.06 * rnd(), J(0.1), 0.16, 0.04, 0.02, 0.02, mk()); }
    for (let i = 0; i < 9; i++) { const th = Math.PI - 1.2 + (2.4 * i) / 8 + J(0.05);   // under the back flicks (the nape)
      clump(th, 0.9, 1.45 + 0.1 * rnd(), J(0.15), 0.16, 0.045, 0.02, 0.02, mk()); }
    for (const sg of [-1, 1]) for (let i = 0; i < 7; i++) { const th = sg * (0.95 + (1.0 * i) / 6 + J(0.05));   // sides: over the ears, flicked out
      clump(th, 0.25 + 0.1 * rnd(), 1.2 + 0.15 * rnd(), sg * (-0.2 + (0.5 * i) / 6) + J(0.1), 0.15, 0.05, 0.18 + 0.14 * rnd(), 0, mk()); }
    for (let i = 0; i < 12; i++) { const th = Math.PI - 1.15 + (2.3 * i) / 11 + J(0.05);   // back, down to the nape, flicked out
      clump(th, 0.15 + 0.1 * rnd(), 1.48 + 0.14 * rnd(), J(0.3), 0.17, 0.055, 0.18 + 0.15 * rnd(), 0, mk()); }
    for (let i = 0; i < 18; i++) { const th = (2 * Math.PI * i) / 18 + J(0.1);   // the top: a swirl out of the crown, tips up + out
      clump(th, 0.02 + 0.06 * rnd(), 0.6 + 0.3 * rnd(), 0.5 + J(0.25), 0.17, 0.06, 0.12 + 0.18 * rnd(), 0, mk()); }
    for (let i = 0; i < 14; i++) { let th = J(Math.PI); if (Math.abs(th) < 0.5) th += Math.sign(th || 1) * 0.5;   // the messy outer layer
      const s0 = 0.2 + 0.35 * rnd(); clump(th, s0, s0 + 0.35 + 0.25 * rnd(), J(0.7), 0.11, 0.04, 0.15 + 0.2 * rnd(), 0, mk()); }
    return g;
  }
  if (st === "spiky") { // TOWN hero, anime (6 Dec 2026): a full mass of wide blade locks with sharp tips: chunky bangs (one between the eyes; brows
    // clear: tips over |a| < 0.45 stay above y 0.37), volume on top, spikes up + back from the crown, an ahoge, sides + nape flicked out.
    // o.hair.streak = the colour of one bang (the streak). Waypoints [a, s, lift] (lift = height off the head).
    const hm = mat.clone(); hm.roughness = 0.45; hm.envMapIntensity = 0.6;
    const lm = hm.clone(); lm.map = strandTex(); lm.side = THREE.DoubleSide;
    let km = lm; if (o.hair.streak) { km = lm.clone(); km.color = new THREE.Color(o.hair.streak); }
    const capB = (a) => { const A = Math.abs(a), f = 0.56 - 0.3 * sm01(0.15, 0.95, A), s = sm01(0.85, 1.1, A); return (1 - s) * f + s * (0.34 - 0.1 * sm01(1.8, 2.6, A)); };
    g.add(hairShell(hm, capB, () => 0.04));
    const L = (pts, w, d, m = lm, flick = 0) => g.add(hairLock(m, pts, w, d, 0.03, flick, "spike"));
    for (const [m, ta, ts, w, k] of [[0.0, 0.03, 1.0, 0.17, 0], [-0.3, -0.4, 0.82, 0.22, 1], [0.3, 0.42, 0.81, 0.22, 0], [-0.62, -0.8, 1.02, 0.23, 0],
                                     [0.62, 0.82, 1.04, 0.23, 0], [-0.93, -1.02, 1.16, 0.21, 0], [0.93, 1.03, 1.16, 0.21, 0]])   // flat bangs, volume over the top
      L([[m + Math.PI, 0.12, 0.08], [m, 0.16, 0.2], [m, 0.5, 0.1], [(m + ta) / 2, 0.7, 0.02], [ta, ts, 0.0]], w, 0.065, k ? km : lm);
    for (const [m, s0, s1, up, w] of [[Math.PI - 0.42, 0.1, 0.45, 0.68, 0.34], [Math.PI + 0.28, 0.08, 0.46, 0.76, 0.36], [Math.PI - 1.2, 0.22, 0.47, 0.45, 0.3],
        [Math.PI + 1.1, 0.22, 0.46, 0.43, 0.3], [Math.PI, 0.32, 0.66, 0.4, 0.34], [-0.75, 0.16, 0.3, 0.38, 0.27], [0.7, 0.16, 0.3, 0.36, 0.27]])
      g.add(hairLock(lm, [[m, s0, 0.06], [m, s1, up]], w, 0.15, 0.03, 0, "wedge"));   // crown: big cone spikes up, back + out (the anime silhouette)
    L([[0.5 + Math.PI, 0.05, 0.1], [0.45, 0.12, 0.24], [0.38, 0.26, 0.4]], 0.12, 0.05);   // ahoge
    for (const sg of [-1, 1]) { L([[sg * 1.2, 0.05], [sg * 1.18, 0.5], [sg * 1.12, 0.86, 0.03], [sg * 1.03, 1.16, 0.07]], 0.2, 0.09);   // sides
      L([[sg * 1.58, 0.05], [sg * 1.58, 0.5], [sg * 1.62, 0.88, 0.07], [sg * 1.72, 1.1, 0.22]], 0.21, 0.09);
      L([[sg * 1.95, 0.05], [sg * 1.95, 0.5], [sg * 1.98, 0.88, 0.06], [sg * 2.05, 1.12, 0.2]], 0.22, 0.09); }
    for (const [i, m] of [Math.PI - 0.95, Math.PI - 0.48, Math.PI, Math.PI + 0.48, Math.PI + 0.95].entries())   // back, flicked out
      L([[m, 0.02, 0.1], [m, 0.42, 0.12], [m, 0.82, 0.05], [m + (i % 2 ? 0.07 : -0.07), 1.14, 0.2]], 0.29, 0.08);
    for (const [i, m] of [Math.PI - 0.72, Math.PI - 0.24, Math.PI + 0.24, Math.PI + 0.72].entries())   // nape
      L([[m, 0.62], [m, 0.96, 0.03], [m + (i % 2 ? 0.08 : -0.08), 1.32, 0.15]], 0.21, 0.08);
    return g;
  }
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

function beanieGroup(o) {
  const g = new THREE.Group(), R = HEAD_R + 0.05, top = HEAD_H / 2 + 0.17;
  const ribs = (base, n, dark) => ctex(512, 128, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { c.fillStyle = dark; c.fillRect((i / n) * w, 0, w / n * 0.35, h); } });
  const domeT = ribs(o.beanie, 48, shade(o.beanie, 0.82)); domeT.wrapS = THREE.RepeatWrapping;
  const dome = new THREE.Mesh(profileGeo(R, top * 2, 0.42, 0.25, top), plastic({ map: domeT, roughness: 0.75, envMapIntensity: 0.4 }));
  dome.castShadow = dome.receiveShadow = true; g.add(dome);
  const cuffT = ribs(shade(o.beanie, 0.95), 64, shade(o.beanie, 0.72));
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.36, 48, 1, false), plastic({ map: cuffT, roughness: 0.8, envMapIntensity: 0.4 }));
  cuff.position.y = 0.34; cuff.castShadow = cuff.receiveShadow = true; g.add(cuff);
  const badge = ctex(256, 256, (c, w) => {
    c.fillStyle = "#e2453c"; rr(c, 8, 8, w - 16, w - 16, 44); c.fill();
    c.setLineDash([16, 12]); c.strokeStyle = "#ffffff"; c.lineWidth = 9; rr(c, 30, 30, w - 60, w - 60, 30); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#ffffff"; c.beginPath(); c.moveTo(w / 2, 62); c.lineTo(w - 62, w - 70); c.lineTo(62, w - 70); c.closePath(); c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#ffffff"; c.stroke(); c.fill();
    c.fillStyle = "#e2453c"; c.fillRect(w / 2 - 9, 108, 18, 50); c.beginPath(); c.arc(w / 2, 175, 10, 0, 7); c.fill();
  });
  const b = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), plastic({ map: badge, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }));
  b.position.set(0, 0.36, R + 0.04); b.userData.nd = "skip"; g.add(b);
  return g;
}

function capGroup(o) { // baseball cap (dads): dome + curved brim + button + front patch; o.cap.back = worn backwards
  const g = new THREE.Group(), C = o.cap, R = HEAD_R + 0.06, top = HEAD_H / 2 + 0.12, m = plastic({ color: C.color, roughness: 0.7, envMapIntensity: 0.4 });
  const dome = new THREE.Mesh(profileGeo(R, top * 2, 0.36, 0.28, top), m); dome.castShadow = dome.receiveShadow = true; g.add(dome);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.6, R + 0.6, 0.07, 40, 1, false, -Math.PI * 0.22, Math.PI * 0.44), plastic({ color: shade(C.color, 0.85), roughness: 0.7 }));
  brim.position.set(0, 0.44, 0.05); brim.rotation.x = 0.12; brim.scale.set(0.9, 1.6, 1); brim.castShadow = true; g.add(brim);
  const btn = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), m); btn.position.y = top + 0.02; g.add(btn);
  if (C.logo) { const lg = new THREE.Mesh(roundedBoxGeo(0.34, 0.26, 0.05, 0.04), plastic({ color: C.logo, roughness: 0.6 }));   // small front patch
    lg.position.set(0, 0.66, R - 0.02); lg.rotation.x = -0.28; g.add(lg); }
  if (C.back) g.rotation.y = Math.PI;
  g.userData.hat = true; return g;
}
function fedoraGroup(o) {
  const g = new THREE.Group(), felt = plastic({ color: o.fedora.color, roughness: 0.75, envMapIntensity: 0.4 }), band = plastic({ color: o.fedora.band, roughness: 0.6 });
  const mk = (geo, m, y, sx = 1, sz = 1) => { const x = new THREE.Mesh(geo, m); x.position.y = y; x.scale.set(sx, 1, sz); x.castShadow = x.receiveShadow = true; g.add(x); return x; };
  mk(new THREE.CylinderGeometry(HEAD_R + 0.42, HEAD_R + 0.46, 0.07, 48), felt, 0.47, 1, 0.92);                  // brim
  mk(new THREE.CylinderGeometry(HEAD_R - 0.02, HEAD_R + 0.07, 0.6, 40), felt, 0.78, 1, 0.92);                    // crown
  mk(new THREE.CylinderGeometry(HEAD_R + 0.08, HEAD_R + 0.08, 0.15, 40), band, 0.58, 1, 0.92);                   // band
  const dent = mk(new THREE.SphereGeometry(HEAD_R - 0.02, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), felt, 1.06, 1, 0.92); dent.scale.y = 0.22;
  g.userData.hat = true; return g;
}
function headphonesGroup(o) {
  const g = new THREE.Group(), m = plastic({ color: o.headphones, roughness: 0.35 }), pad = plastic({ color: "#22232b", roughness: 0.6 });
  const arc = new THREE.Mesh(new THREE.TorusGeometry(HEAD_R + 0.12, 0.08, 10, 40, Math.PI), m); arc.position.y = 0.12; arc.castShadow = true; g.add(arc);
  for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 24), m); c.rotation.z = Math.PI / 2; c.position.set(s * (HEAD_R + 0.12), 0.05, 0); c.castShadow = true; g.add(c);
    const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 24), pad); p2.rotation.z = Math.PI / 2; p2.position.set(s * (HEAD_R + 0.02), 0.05, 0); g.add(p2); }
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
  if (o.belly) { lower.scale.z = 1.3; upper.scale.z = 1.14; }   // dad belly
  const neck = new THREE.Group(); neck.position.y = 1.6; waist.add(neck);
  const headG = new THREE.Group(); headG.position.y = HEAD_H / 2 + 0.03; neck.add(headG);
  const head = new THREE.Mesh(profileGeo(HEAD_R, HEAD_H, 0.26, -HEAD_H / 2, HEAD_H / 2), plastic({ color: o.skin, roughness: 0.45 })); head.castShadow = head.receiveShadow = true; headG.add(head);
  const fc = document.createElement("canvas"); fc.width = 512; fc.height = 460; const fg = fc.getContext("2d");
  const ftex = new THREE.CanvasTexture(fc); ftex.colorSpace = THREE.SRGBColorSpace; ftex.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.CylinderGeometry(HEAD_R + 0.006, HEAD_R + 0.006, HEAD_H * 0.8, 24, 1, true, -0.95, 1.9),
    plastic({ map: ftex, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }));
  face.userData.nd = "skip"; headG.add(face);
  headG.add(hairGroup(o));
  if (o.beanie) headG.add(beanieGroup(o));
  let hat = null; if (o.fedora) { hat = fedoraGroup(o); headG.add(hat); }
  if (o.cap) { hat = capGroup(o); headG.add(hat); }
  if (o.headphones) headG.add(headphonesGroup(o));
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
    const up = part(1, 1.12, 1, mats6(1, 1.12, 1, legPainter(o, "upper", side)), 0.08); up.position.y = -0.5; hp.add(up);
    const kn = new THREE.Group(); kn.position.y = -0.95; hp.add(kn);
    const lo = part(0.97, 0.88, 0.97, mats6(0.97, 0.88, 0.97, legPainter(o, "lower", side)), 0.08); lo.position.y = -0.38; if (o.pants.baggy) lo.scale.set(1.12, 1, 1.12); kn.add(lo);
    const an = new THREE.Group(); an.position.y = -0.78; kn.add(an);
    const ft = part(1.0, 0.3, 1.18, mats6(1.0, 0.3, 1.18, legPainter(o, "foot")), 0.12); ft.position.set(0, -0.12, 0.08); an.add(ft);
    return { hp, kn, an };
  };
  const L = arm(-1), R = arm(1), LL = leg(-1), RL = leg(1);
  if (o.skirt) { const sk = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.42, 1.15, 32, 1, true), plastic({ color: o.skirt, roughness: 0.6, side: THREE.DoubleSide }));
    sk.scale.set(1.0, 1, 0.62); sk.position.y = -0.2; sk.castShadow = true; hip.add(sk);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.05, 6, 40), plastic({ color: shade(o.skirt, 0.75) })); hem.rotation.x = Math.PI / 2; hem.scale.set(1, 0.62, 1); hem.position.y = -0.775; hip.add(hem); }
  // phone in the right hand
  const phone = new THREE.Group();
  const pb = new THREE.Mesh(roundedBoxGeo(0.56, 0.95, 0.1, 0.05), plastic({ color: "#22232b", roughness: 0.25 })); phone.add(pb);
  const ps = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.82), new THREE.MeshBasicMaterial({ color: "#8fd0ff" })); ps.position.z = 0.056; phone.add(ps);
  phone.position.set(0, -0.32, 0.42); phone.rotation.set(-1.2, Math.PI, 0); phone.visible = false; R.wr.add(phone);
  if (o.lanyard) {
    const lp = new THREE.Group();
    const body = new THREE.Mesh(roundedBoxGeo(0.4, 0.66, 0.08, 0.04), plastic({ color: "#22232b", roughness: 0.25 })); lp.add(body);
    const scr = ctex(128, 220, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#8fd0ff"); gr.addColorStop(1, "#2f6fd6"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(w * 0.75, 0); c.lineTo(w * 0.5, h * 0.3); c.lineTo(w * 0.62, h * 0.45); c.lineTo(w * 0.3, h * 0.8); c.moveTo(w * 0.5, h * 0.3); c.lineTo(w * 0.2, h * 0.35); c.stroke(); });
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.57), new THREE.MeshBasicMaterial({ map: scr })); sm.position.z = 0.042; sm.userData.nd = "skip"; lp.add(sm);
    lp.position.set(0, 0.72, 0.55); lp.rotation.x = -0.05; waist.add(lp);
    lp.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  }
  let lastFace = null;
  const C = { hat, root, hip, waist, neck, headG, L, R, LL, RL, phone, phoneScreen: ps,
    setFace(expr, blink = 0, mouth = null) { const k = expr + (blink > 0.5 ? "b" : blink > 0.2 ? "h" : "") + (mouth || ""); if (k !== lastFace) { drawFace(fg, 512, 460, expr, blink, !!o.freckles, mouth, !!o.girl, o.anime || null);
        if (o.stubble) { fg.fillStyle = o.stubble; fg.globalAlpha = 0.2; for (let i = 0; i < 260; i++) { const x = 512 * (0.3 + 0.4 * ((i * 0.618) % 1)), y = 460 * (0.6 + 0.24 * ((i * 0.377) % 1)); if (Math.abs(x - 256) < 56 && Math.abs(y - 460 * 0.69) < 26) continue; fg.fillRect(x, y, 5, 5); } fg.globalAlpha = 1; }
        if (o.mustache) { fg.fillStyle = o.mustache; fg.beginPath(); fg.ellipse(512 * 0.44, 460 * 0.6, 46, 18, -0.25, 0, 7); fg.ellipse(512 * 0.56, 460 * 0.6, 46, 18, 0.25, 0, 7); fg.fill(); }
        if (o.glasses) { const gx = o.anime ? [0.36, 0.64] : [0.37, 0.63]; fg.strokeStyle = "#3a2f28"; fg.lineWidth = 9; for (const x of gx) { fg.beginPath(); fg.arc(512 * x, 460 * 0.44, 52, 0, 7); fg.stroke(); } fg.beginPath(); fg.moveTo(512 * gx[0] + 52, 460 * 0.42); fg.lineTo(512 * gx[1] - 52, 460 * 0.42); fg.stroke(); }
        if (o.plaster) { fg.save(); fg.translate(512 * 0.72, 460 * 0.585); fg.rotate(-0.4); fg.fillStyle = o.plaster === true ? "#f0dcc0" : o.plaster; fg.beginPath(); fg.roundRect(-42, -14, 84, 28, 13); fg.fill();   // TOWN face: plaster
          fg.fillStyle = "rgba(255,255,255,0.4)"; fg.fillRect(-14, -11, 28, 22); fg.fillStyle = "rgba(120,80,50,0.35)"; for (const [x, y] of [[-31, -5], [-25, 5], [25, -5], [31, 5]]) { fg.beginPath(); fg.arc(x, y, 2.4, 0, 7); fg.fill(); } fg.restore(); }
        ftex.needsUpdate = true; lastFace = k; } },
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

/** a faceless shadow person: same rig, every surface pitch dark (keeps poses), no shadow of its own */
export function makeShadow(o) {
  const C = makeChar(o), dark = new THREE.MeshBasicMaterial({ color: 0x020205 });
  const hatMat = new THREE.MeshStandardMaterial({ color: o.fedora ? o.fedora.color : "#333", roughness: 0.8, emissive: "#1a0f06", emissiveIntensity: 0.25 });
  C.root.traverse((m) => { if (!m.isMesh) return; if (m.userData.nd === "skip") { m.visible = false; return; } m.castShadow = false; m.material = dark; });
  if (C.hat) C.hat.traverse((m) => { if (m.isMesh) m.material = hatMat; });
  C.setFace = () => {}; C.hatMat = hatMat; return C;
}

export const OUTFITS = {
  grandpa: { anime: { style: "old", iris: "#7a6250", brow: "#c9ccd2" }, skin: "#e8c09a", shirt: { type: "cardigan", base: "#7d6b4c", inner: "#efe7d6" }, pants: { base: "#4b4f5c" }, shoes: "#5a3a24",
    hair: { color: "#c9ccd2", style: "short", top: 0.48, tufts: "sides" }, fedora: { color: "#6b4a2e", band: "#2a2018" }, mustache: "#c9ccd2", glasses: true },
  dev: { anime: { style: "man", iris: "#6650a8", brow: "#1c1a22" }, skin: "#d9a77c", shirt: { type: "hoodie", base: "#6a4fb0" }, pants: { base: "#2e3140" }, shoes: "#f4f4f2", hair: { color: "#1c1a22", style: "neat" }, headphones: "#e2453c" },
  patch: { anime: { style: "boy", iris: "#c07a22", brow: "#1d1b21" }, skin: "#eccaa4", freckles: true, shirt: { type: "bomber", base: "#ea7a38", tee: "#1c1c20", rib: "#2a2a30" }, pants: { base: "#3c3c44", seams: true }, shoes: "#f4f4f2",
    hair: { color: "#1d1b21", style: "short", tufts: true }, beanie: "#c9962c", lanyard: true },
  max: { skin: "#f2c79a", shirt: { type: "hoodie", base: "#2fa3b5" }, pants: { base: "#3d5fa8" }, shoes: "#f4f4f2", hair: { color: "#5a3a24", style: "swoop" } },
  ava: { anime: { style: "girl", iris: "#8a5a32", brow: "#5a3420" }, skin: "#c98d5e", girl: true, shirt: { type: "cute", base: "#ffb0c8", accent: "#ff5c8a" }, pants: { base: "#8fb0dc", denim: true, baggy: true }, shoes: "#ffd0dc", hair: { color: "#5a3420", style: "long" } },
  boss: { anime: { style: "man", iris: "#4a6a8a", brow: "#8a9098", bt: -0.45 }, skin: "#f0c8a8", shirt: { type: "suit", base: "#2c3550", tie: "#c62f35" }, pants: { base: "#2c3550" }, shoes: "#1c1c22", hair: { color: "#a2a8b0", style: "neat" }, mustache: "#a2a8b0" },
  hex: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true,   // LOCKED 6 Dec 2026 (owner): Hex, the TOWN face, also in EU
    shirt: { type: "zip", base: "#1a1a1f", tee: "#f2f2ee", print: "#a3a5ad", chain: true, tag: "HEX" },
    pants: { base: "#1e1e24", denim: true, ripped: true, stitch: "#3a3a42" }, shoes: "#232328", hair: { color: "#141318", style: "messy" } },
  sam: { anime: { style: "boy", iris: "#6a3c1e", brow: "#17141b" }, skin: "#8d5a3b", shirt: { type: "hoodie", base: "#f0c23a" }, pants: { base: "#5a4636" }, shoes: "#2f6fd6", hair: { color: "#17141b", style: "curls" } },
  // v1.03 "It Rained 300 Dads Today": generic dads + Patch's dad (pending the owner's OK)
  dad1: { anime: { style: "man", iris: "#5a3a24", brow: "#5a3a24" }, skin: "#e9c19c", shirt: { type: "polo", base: "#2f4f7a", collar: "#e8ecf2" }, pants: { base: "#c8b48a", shorts: true }, socks: "#f4f4f2", sandals: "#6b4a2e", shoes: "#6b4a2e",
    hair: { color: "#5a3a24", style: "short", top: 0.3 }, cap: { color: "#c8372d", logo: "#f4f4f2" }, mustache: "#5a3a24", belly: true },
  dad2: { anime: { style: "man", iris: "#4a6a5a", brow: "#7a7a82" }, skin: "#d6a27a", shirt: { type: "polo", base: "#4f8a4b", collar: "#3c6e3a" }, pants: { base: "#6b6f78", shorts: true }, socks: "#f4f4f2", shoes: "#f4f4f2",
    hair: { color: "#9a9aa2", style: "short", top: 0.3 }, glasses: true, stubble: "#7a7a82", belly: true },
  dad3: { anime: { style: "man", iris: "#5a3420", brow: "#2a2228" }, skin: "#8d5a3b", shirt: { type: "hawaii", base: "#e86a3a", flower: "#ffd84a", leaf: "#2f7a4a" }, pants: { base: "#d9c79c", shorts: true }, sandals: "#3a2a20", shoes: "#3a2a20",
    hair: { color: "#2a2228", style: "curly" }, mustache: "#1c1a22", belly: true },
  dad4: { anime: { style: "man", iris: "#3a6a9a", brow: "#7a5a3a" }, skin: "#f0c8a8", shirt: { type: "polo", base: "#8fc3e8", collar: "#f4f4f2" }, pants: { base: "#b49a6e" }, shoes: "#5a3a24", hair: { color: "#7a5a3a", style: "neat" }, stubble: "#7a5a3a" },
  dad5: { anime: { style: "man", iris: "#5a3a24", brow: "#1c1a22" }, skin: "#c98d5e", shirt: { type: "tee", base: "#9aa0a8", stripe: "#2f6fd6" }, pants: { base: "#2c3550", shorts: true }, socks: "#f4f4f2", shoes: "#f4f4f2",
    hair: { color: "#1c1a22", style: "short" }, cap: { color: "#2f6fd6", back: true }, mustache: "#1c1a22", belly: true },
  patchdad: { anime: { style: "man", iris: "#c07a22", brow: "#1d1b21" }, skin: "#eccaa4", freckles: true, shirt: { type: "jacket", base: "#6b4a33", tee: "#8a8f98" }, pants: { base: "#2f3f5c", denim: true }, shoes: "#4a3428",
    hair: { color: "#1d1b21", style: "short" }, cap: { color: "#b8963e", logo: "#e2453c" }, stubble: "#1d1b21" },
};
