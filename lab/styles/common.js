// LAB style tests: shared helpers (three r160 core only, no addons). Final frame 1080x1920, rendered at SS x then downscaled.
import * as THREE from '/engine/web/three.module.js';
export { THREE };
export const W = 1080, H = 1920, SS = 2;
export const rng = (seed = 1) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

export function renderer({ exposure = 1, shadows = true, tone = THREE.ACESFilmicToneMapping } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(W * SS, H * SS, false);
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = tone; r.toneMappingExposure = exposure;
  r.shadowMap.enabled = shadows; r.shadowMap.type = THREE.PCFSoftShadowMap;
  return r;
}
export function camera(fov, pos, look) {
  const c = new THREE.PerspectiveCamera(fov, W / H, 0.1, 500); c.position.set(...pos); c.lookAt(new THREE.Vector3(...look)); return c;
}
export function cv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function tex(canvas, { srgb = true, rep } = {}) {
  const t = new THREE.CanvasTexture(canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t;
}
// grey noise canvas (for bump / grain)
export function noise(w, h, { seed = 7, scale = 1, blur = 0, lo = 0, hi = 255 } = {}) {
  return cv(w, h, (x) => {
    const r = rng(seed), d = x.createImageData(w, h);
    for (let i = 0; i < w * h; i++) { const v = lo + (hi - lo) * r(); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0);
    if (blur) { x.filter = `blur(${blur}px)`; x.drawImage(x.canvas, 0, 0); x.filter = 'none'; }
  });
}
// HDR-ish env map from glowing boxes (for glossy / glass materials)
export function env(r, list, bg = 0x05060a) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg);
  for (const b of list) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...b.size), new THREE.MeshBasicMaterial({ color: new THREE.Color(b.color).multiplyScalar(b.i ?? 1), side: THREE.DoubleSide }));
    m.position.set(...b.pos); s.add(m);
  }
  const pm = new THREE.PMREMGenerator(r); const t = pm.fromScene(s, 0.04).texture; pm.dispose(); return t;
}
// a painted, pre-blurred backdrop on a plane (fake depth of field)
export function backplate(scene, w, h, pos, draw, { blur = 14, px = 1024 } = {}) {
  const c = cv(px, Math.round(px * h / w), (x, cw, ch) => { draw(x, cw, ch); if (blur) { const t = cv(cw, ch, (y) => { y.filter = `blur(${blur}px)`; y.drawImage(x.canvas, 0, 0); }); x.clearRect(0, 0, cw, ch); x.drawImage(t, 0, 0); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(c), toneMapped: false, fog: false }));
  m.position.set(...pos); scene.add(m); return m;
}
// anime eye on a 2D canvas (centre cx,cy, size s)
export function eye(x, cx, cy, s, o = {}) {
  const { iris = '#4a2c1e', irisLo = '#c7864a', lx = 0, ly = 0, flip = false, open = 1, tear = false, lash = '#1a0f12', sad = 0, white = '#fffdf8' } = o;
  const w = s, h = s * 1.18;
  x.save(); x.translate(cx, cy); if (flip) x.scale(-1, 1);
  x.beginPath(); x.ellipse(0, 0, w * 0.6, h * 0.6 * open, 0, 0, Math.PI * 2); x.fillStyle = white; x.fill();
  x.save(); x.clip();
  const ix = lx * w * 0.22, iy = ly * h * 0.16 + h * 0.06;
  const g = x.createLinearGradient(0, iy - h * 0.5, 0, iy + h * 0.5); g.addColorStop(0, '#120806'); g.addColorStop(0.45, iris); g.addColorStop(1, irisLo);
  x.fillStyle = g; x.beginPath(); x.ellipse(ix, iy, w * 0.45, h * 0.55, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(8,4,4,0.92)'; x.beginPath(); x.ellipse(ix, iy - h * 0.04, w * 0.2, h * 0.28, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(70,30,50,0.28)'; x.beginPath(); x.ellipse(0, -h * 0.52, w * 0.75, h * 0.32, 0, 0, Math.PI * 2); x.fill();
  if (tear) { x.fillStyle = 'rgba(170,220,255,0.55)'; x.beginPath(); x.ellipse(0, h * 0.5 * open, w * 0.62, h * 0.16, 0, 0, Math.PI * 2); x.fill(); }
  x.restore();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ix - w * 0.17, iy - h * 0.2, w * 0.15, h * 0.17, -0.3, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(ix + w * 0.17, iy + h * 0.2, w * 0.07, h * 0.07, 0, 0, Math.PI * 2); x.fill();
  if (tear) { x.beginPath(); x.ellipse(ix + w * 0.05, iy + h * 0.33, w * 0.2, h * 0.05, 0, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,0.85)'; x.fill(); }
  x.strokeStyle = lash; x.lineCap = 'round'; x.lineWidth = s * 0.15;
  x.beginPath(); x.ellipse(0, 0, w * 0.63, h * 0.63 * open, 0, Math.PI * (1.04 + sad * 0.05), Math.PI * 1.97); x.stroke();
  x.lineWidth = s * 0.09; x.beginPath(); x.moveTo(w * 0.55, -h * 0.28 * open); x.quadraticCurveTo(w * 0.78, -h * 0.4, w * 0.86, -h * 0.5); x.stroke();
  x.lineWidth = s * 0.04; x.beginPath(); x.ellipse(0, 0, w * 0.62, h * 0.62 * open, 0, Math.PI * 0.25, Math.PI * 0.72); x.stroke();
  x.restore();
}
export function tearDrop(x, cx, cy, s) {
  x.save(); x.translate(cx, cy);
  const g = x.createLinearGradient(0, -s, 0, s); g.addColorStop(0, 'rgba(160,215,255,0.0)'); g.addColorStop(0.4, 'rgba(160,215,255,0.75)'); g.addColorStop(1, 'rgba(225,245,255,0.95)');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, -s * 1.6); x.quadraticCurveTo(s * 0.5, 0, s * 0.42, s * 0.5); x.arc(0, s * 0.5, s * 0.42, 0, Math.PI); x.quadraticCurveTo(-s * 0.5, 0, 0, -s * 1.6); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.95)'; x.beginPath(); x.ellipse(-s * 0.14, s * 0.4, s * 0.1, s * 0.16, 0, 0, Math.PI * 2); x.fill();
  x.restore();
}
// final composite: 3D canvas (downscaled) + grain + vignette + hook text. Returns a JPEG data URL.
export async function finish(o) {
  await document.fonts.load('120px Anton'); await document.fonts.ready;
  const out = cv(W, H, () => {}); const x = out.getContext('2d');
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  if (o.canvas) x.drawImage(o.canvas, 0, 0, W, H);
  if (o.post2d) o.post2d(x);
  if (o.vignette ?? 0.45) { const g = x.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.5, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${o.vignette ?? 0.45})`); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  if (o.grain) { x.save(); x.globalAlpha = o.grain; x.globalCompositeOperation = 'overlay'; x.drawImage(noise(W, H, { seed: 3, lo: 40, hi: 215 }), 0, 0); x.restore(); }
  if (o.hook) hook(x, o.hook, o.hookY ?? 0.115, o.hookSize ?? 112);
  return out.toDataURL('image/jpeg', 0.93);
}
// hook text: lines, *word* = yellow
export function hook(x, lines, y0, size) {
  x.save(); x.font = `${size}px Anton`; x.textBaseline = 'top'; x.lineJoin = 'round';
  lines.forEach((ln, i) => {
    const parts = ln.split(/(\*[^*]+\*)/).filter(Boolean).map((t) => ({ t: t.replace(/\*/g, ''), y: t.startsWith('*') }));
    const tw = parts.reduce((a, p) => a + x.measureText(p.t).width, 0); let cx = (W - tw) / 2; const cy = H * y0 + i * size * 1.06;
    for (const p of parts) {
      x.lineWidth = size * 0.16; x.strokeStyle = '#000'; x.shadowColor = 'rgba(0,0,0,0.5)'; x.shadowBlur = 18; x.shadowOffsetY = 6; x.strokeText(p.t, cx, cy);
      x.shadowColor = 'transparent'; x.fillStyle = p.y ? '#ffd23a' : '#fff'; x.fillText(p.t, cx, cy); cx += x.measureText(p.t).width;
    }
  });
  x.restore();
}
