// LAB style tests: shared helpers (three r160 core only, no addons). Final frame 1080x1920, rendered at SS x then downscaled.
import * as THREE from '/engine/web/three.module.js';
export { THREE };
export const W = 1080, H = 1920, SS = 2;
export const rng = (seed = 1) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

export function renderer({ exposure = 1, shadows = true, tone = THREE.ACESFilmicToneMapping, alpha = false } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha });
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
  await document.fonts.load('120px Anton'); await document.fonts.load('900 120px "Inter Display"'); await document.fonts.ready;
  const out = cv(W, H, () => {}); const x = out.getContext('2d');
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  if (o.canvas) x.drawImage(o.canvas, 0, 0, W, H);
  if (o.post2d) o.post2d(x);
  if (o.vignette ?? 0.45) { const g = x.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.5, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${o.vignette ?? 0.45})`); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  if (o.grain) { x.save(); x.globalAlpha = o.grain; x.globalCompositeOperation = 'overlay'; x.drawImage(noise(W, H, { seed: 3, lo: 40, hi: 215 }), 0, 0); x.restore(); }
  if (o.hook) (o.clean ? hookClean(x, o.hook, o.clean) : hook(x, o.hook, o.hookY ?? 0.115, o.hookSize ?? 112));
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

// clean hook text (Inter Display Black, no heavy stroke, soft shadow). opts: { y, size, color, accent, shadow }
export function hookClean(x, lines, o = {}) {
  let size = o.size ?? 104; const y0 = o.y ?? 0.11;
  x.save(); x.font = `900 ${size}px "Inter Display", Inter, sans-serif`; try { x.letterSpacing = `${-size * 0.025}px`; } catch (e) {}
  const widest = Math.max(...lines.map((l) => x.measureText(l.replace(/\*/g, '')).width)); if (widest > W * 0.9) { size = Math.floor(size * W * 0.9 / widest); x.font = `900 ${size}px "Inter Display", Inter, sans-serif`; } x.textBaseline = 'top'; try { x.letterSpacing = `${-size * 0.025}px`; } catch (e) {}
  lines.forEach((ln, i) => {
    const parts = ln.split(/(\*[^*]+\*)/).filter(Boolean).map((t) => ({ t: t.replace(/\*/g, ''), y: t.startsWith('*') }));
    const tw = parts.reduce((a, p) => a + x.measureText(p.t).width, 0); let cx = (W - tw) / 2; const cy = H * y0 + i * size * 1.08;
    for (const p of parts) { x.shadowColor = o.shadow ?? 'rgba(0,0,0,0.28)'; x.shadowBlur = size * 0.22; x.shadowOffsetY = size * 0.05; x.fillStyle = p.y ? (o.accent ?? '#ff7a59') : (o.color ?? '#ffffff'); x.fillText(p.t, cx, cy); cx += x.measureText(p.t).width; }
  });
  x.restore();
}
// fake tilt-shift: blur the top and bottom of the frame, sharp band in the middle
export function tiltShift(x, { a = 0.32, b = 0.7, blur = 10 } = {}) {
  const src = cv(W, H, (y) => { y.drawImage(x.canvas, 0, 0); }), bl = cv(W, H, (y) => { y.filter = `blur(${blur}px)`; y.drawImage(src, 0, 0); });
  const m = cv(W, H, (y) => { const g = y.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(a, 'rgba(0,0,0,0)'); g.addColorStop(b, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); y.fillStyle = g; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'source-in'; y.drawImage(bl, 0, 0); });
  x.drawImage(m, 0, 0);
}
// capsule as a lathe (even UVs along the profile)
export function caps(r, len, n = 64, seg = 48) { const L = Math.PI * r + len, pts = [];
  for (let i = 0; i <= n; i++) { const d = (i / n) * L; let px, py;
    if (d < Math.PI * r / 2) { const a = d / r; px = Math.sin(a) * r; py = -len / 2 - Math.cos(a) * r; } else if (d < Math.PI * r / 2 + len) { px = r; py = -len / 2 + (d - Math.PI * r / 2); } else { const a = (d - Math.PI * r / 2 - len) / r; px = Math.cos(a) * r; py = len / 2 + Math.sin(a) * r; }
    pts.push(new THREE.Vector2(Math.max(px, 1e-4), py)); }
  return new THREE.LatheGeometry(pts, seg); }

// rounded box with smooth normals; q = share of the grid lines spent on the rounded band
export function rbox(w, h, d, r, s = 8, q = 0.4) {
  const g = new THREE.BoxGeometry(w, h, d, s * 2, s * 2, s * 2), p = g.attributes.position, n = g.attributes.normal;
  const map = (t, a) => { const k = (1 - q) * a, at = Math.abs(t); return Math.sign(t) * (at <= k ? at * (a - r) / k : a - r + (at - k) / (a - k) * r); };
  const v = new THREE.Vector3(), c = new THREE.Vector3(), hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.set(map(p.getX(i), w / 2), map(p.getY(i), h / 2), map(p.getZ(i), d / 2));
    c.set(Math.max(-hw, Math.min(hw, v.x)), Math.max(-hh, Math.min(hh, v.y)), Math.max(-hd, Math.min(hd, v.z)));
    v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
  }
  return g;
}
// lathe from [radius, y] pairs, bottom to top
export const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y)), seg);

// tapered capsule from point a (radius ra) to point b (radius rb)
export function between(a, b, ra, rb, mat, seg = 24) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(), g = new THREE.Group();
  g.position.copy(A).add(B).multiplyScalar(0.5); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  for (const [geo, y] of [[new THREE.CylinderGeometry(rb, ra, L, seg, 1, true), 0], [new THREE.SphereGeometry(ra, seg, 16), -L / 2], [new THREE.SphereGeometry(rb, seg, 16), L / 2]]) { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); }
  return g;
}
// copy a WebGL canvas to a 2D canvas, optionally blurred
export function grab(src, blur = 0) { return cv(src.width, src.height, (x) => { x.drawImage(src, 0, 0); if (blur) { x.filter = `blur(${blur}px)`; x.drawImage(src, 0, 0); } }); }
