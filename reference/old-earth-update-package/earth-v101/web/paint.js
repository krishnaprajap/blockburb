// Painted canvas textures: flat colour + darker seams + light speckle. All tiles are seamless-ish (wrap = repeat).
import * as THREE from "./three.module.js";

const cache = new Map();
export const rng = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const tint = (c, k) => { const [r, g, b] = hex(c); const f = (v) => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, "0"); return `#${f(r)}${f(g)}${f(b)}`; };

function tex(key, size, draw, rep = true) {
  if (cache.has(key)) return cache.get(key);
  const cv = document.createElement("canvas"); cv.width = cv.height = size;
  const g = cv.getContext("2d");
  draw(g, size);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  cache.set(key, t);
  return t;
}
function speckle(g, S, n, cols, r0, r1, R) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[Math.floor(R() * cols.length)];
    const r = r0 + R() * (r1 - r0), x = R() * S, y = R() * S;
    g.beginPath(); g.ellipse(x, y, r, r * (0.5 + R() * 0.6), R() * 3, 0, Math.PI * 2); g.fill();
  }
}

export const sand = () => tex("sand", 512, (g, S) => {
  const R = rng(7);
  g.fillStyle = "#e2c38e"; g.fillRect(0, 0, S, S);
  speckle(g, S, 900, ["#d6b47c", "#ead1a2", "#cfa96f", "#e8cc98"], 2, 9, R);
  g.strokeStyle = "rgba(170,130,80,0.25)"; g.lineWidth = 3;
  for (let i = 0; i < 26; i++) { const y = R() * S, x = R() * S; g.beginPath(); g.moveTo(x - 60, y); g.quadraticCurveTo(x, y - 8, x + 60, y + 2); g.stroke(); }
});
export const road = () => tex("road", 512, (g, S) => {
  const R = rng(3);
  g.fillStyle = "#c9a475"; g.fillRect(0, 0, S, S);
  speckle(g, S, 700, ["#b8925f", "#d8b688", "#a98557"], 2, 8, R);
  g.fillStyle = "rgba(120,88,56,0.35)";
  for (const x of [S * 0.3, S * 0.7]) g.fillRect(x - 14, 0, 28, S);
});
export const grass = () => tex("grass", 512, (g, S) => {
  const R = rng(11);
  g.fillStyle = "#8f9a52"; g.fillRect(0, 0, S, S);
  speckle(g, S, 260, ["#a8865a", "#9c7a50"], 14, 46, R);
  speckle(g, S, 1400, ["#7f8a45", "#a3ad62", "#76803f", "#b0b86e"], 2, 7, R);
});
export const dirt = () => tex("dirt", 512, (g, S) => {
  const R = rng(13);
  g.fillStyle = "#a88560"; g.fillRect(0, 0, S, S);
  speckle(g, S, 900, ["#97754f", "#b9966e", "#8a6a48", "#c2a07a"], 2, 10, R);
});
function planksDraw(base, seam, w, seed) {
  return (g, S) => {
    const R = rng(seed);
    const n = Math.round(S / w);
    for (let i = 0; i < n; i++) {
      g.fillStyle = tint(base, 0.9 + R() * 0.2); g.fillRect(0, i * w, S, w);
      g.strokeStyle = tint(base, 0.82); g.lineWidth = 2;
      for (let k = 0; k < 4; k++) { const y = i * w + 6 + R() * (w - 12); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(S * 0.3, y + 3, S * 0.6, y - 3, S, y); g.stroke(); }
      g.fillStyle = seam; g.fillRect(0, i * w, S, 4);
      const cut = R() * S; g.fillRect(cut, i * w, 4, w);
      g.fillStyle = tint(seam, 1.3);
      for (const x of [cut - 12, cut + 16]) { g.beginPath(); g.arc(x, i * w + w * 0.3, 3, 0, 7); g.arc(x, i * w + w * 0.7, 3, 0, 7); g.fill(); }
    }
  };
}
export const planks = () => tex("planks", 512, planksDraw("#9a7550", "#3e2a1e", 64, 5));
export const crateWood = () => tex("crate", 512, (g, S) => {
  planksDraw("#b88a55", "#4a3320", 128, 9)(g, S);
  g.strokeStyle = "#4a3320"; g.lineWidth = 18; g.strokeRect(9, 9, S - 18, S - 18);
  g.lineWidth = 14; g.beginPath(); g.moveTo(20, 20); g.lineTo(S - 20, S - 20); g.stroke();
  g.fillStyle = "#c79a62"; g.fillRect(18, 18, S - 36, 10); g.fillRect(18, S - 28, S - 36, 10);
}, false);
export const tentCanvas = () => tex("tent", 512, (g, S) => {
  const R = rng(17);
  g.fillStyle = "#b9a46c"; g.fillRect(0, 0, S, S);
  speckle(g, S, 500, ["#ad975f", "#c4b07a", "#a89058"], 2, 7, R);
  g.fillStyle = "rgba(90,74,40,0.55)";
  for (let x = 0; x < S; x += 128) g.fillRect(x, 0, 5, S);
});
export const olive = () => tex("olive", 256, (g, S) => {
  const R = rng(19);
  g.fillStyle = "#68703f"; g.fillRect(0, 0, S, S);
  speckle(g, S, 300, ["#5f6739", "#727a47", "#646c3c"], 2, 6, R);
  g.fillStyle = "rgba(40,44,24,0.6)"; g.fillRect(0, 0, S, 3); g.fillRect(0, 0, 3, S);
});
export const stone = () => tex("stone", 512, (g, S) => {
  const R = rng(23), rows = 8, h = S / rows;
  g.fillStyle = "#4f4740"; g.fillRect(0, 0, S, S);
  for (let r = 0; r < rows; r++) {
    let x = -R() * 60;
    while (x < S) {
      const w = 50 + R() * 70;
      g.fillStyle = tint("#d7c9ae", 0.88 + R() * 0.18);
      g.fillRect(x + 3, r * h + 3, w - 6, h - 6);
      x += w;
    }
  }
  speckle(g, S, 400, ["rgba(140,120,95,.35)", "rgba(255,250,235,.25)"], 2, 6, R);
});
export const rock = () => tex("rock", 512, (g, S) => {
  const R = rng(29);
  g.fillStyle = "#9a8a72"; g.fillRect(0, 0, S, S);
  speckle(g, S, 180, ["#887a63", "#ab9c84", "#7d705b"], 14, 40, R);
  speckle(g, S, 600, ["#8f8069", "#b3a48c"], 2, 6, R);
});
export const hull = () => tex("hull", 512, (g, S) => {
  const R = rng(31);
  g.fillStyle = "#4c5565"; g.fillRect(0, 0, S, S);
  speckle(g, S, 300, ["#465061", "#535c6d", "#424b5a"], 3, 12, R);
  g.fillStyle = "rgba(25,28,36,0.7)";
  for (let y = 0; y < S; y += 128) g.fillRect(0, y, S, 4);
  for (let x = 0; x < S; x += 256) g.fillRect(x, 0, 4, S);
  g.fillStyle = "rgba(25,28,36,0.6)";
  for (let y = 10; y < S; y += 128) for (let x = 8; x < S; x += 22) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); }
});
export const water = () => tex("water", 512, (g, S) => {
  const R = rng(37);
  g.fillStyle = "#1d3a66"; g.fillRect(0, 0, S, S);
  g.strokeStyle = "rgba(120,170,230,0.35)"; g.lineWidth = 4; g.lineCap = "round";
  for (let i = 0; i < 70; i++) { const x = R() * S, y = R() * S, w = 20 + R() * 50; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 6, x + w, y); g.stroke(); }
});
export const sandbag = () => tex("sandbag", 256, (g, S) => {
  const R = rng(41);
  g.fillStyle = "#b8a173"; g.fillRect(0, 0, S, S);
  speckle(g, S, 200, ["#a68f62", "#c8b182"], 2, 5, R);
});

/** sky dome gradient, sun handled in the shader */
export const cloudTex = (seed) => tex("cloud" + seed, 512, (g, S) => {
  const R = rng(seed + 1);
  g.clearRect(0, 0, S, S);
  const blobs = [];
  for (let i = 0; i < 7; i++) blobs.push([S * (0.2 + 0.6 * R()), S * (0.45 + 0.15 * R()), S * (0.12 + 0.1 * R())]);
  g.fillStyle = "#ffffff";
  for (const [x, y, r] of blobs) { g.beginPath(); g.ellipse(x, y, r, r * 0.75, 0, 0, 7); g.fill(); }
  g.beginPath(); g.ellipse(S / 2, S * 0.58, S * 0.38, S * 0.08, 0, 0, 7); g.fill();
  g.globalCompositeOperation = "source-atop";
  const gr = g.createLinearGradient(0, S * 0.3, 0, S * 0.68);
  gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(150,165,200,0.45)");
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
}, false);

/** "NO PETS" sign face: cream board, red lettering, a crossed-out paw */
export const signTex = () => tex("sign", 1024, (g, S) => {
  g.fillStyle = "#f3e7c6"; g.fillRect(0, 0, S, S * 0.6);
  g.strokeStyle = "#241726"; g.lineWidth = 26; g.strokeRect(13, 13, S - 26, S * 0.6 - 26);
  g.fillStyle = "#c4262b";
  g.font = "900 190px Arial Black, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("NO PETS", S / 2, S * 0.19);
  // paw
  const cx = S / 2, cy = S * 0.42;
  g.fillStyle = "#4a3426";
  g.beginPath(); g.ellipse(cx, cy + 12, 58, 46, 0, 0, 7); g.fill();
  for (const [dx, dy] of [[-62, -40], [-22, -66], [22, -66], [62, -40]]) { g.beginPath(); g.ellipse(cx + dx, cy + dy, 20, 25, 0, 0, 7); g.fill(); }
  g.strokeStyle = "#c4262b"; g.lineWidth = 22; g.lineCap = "round";
  g.beginPath(); g.arc(cx, cy - 10, 100, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(cx - 70, cy + 60); g.lineTo(cx + 70, cy - 80); g.stroke();
}, false);
