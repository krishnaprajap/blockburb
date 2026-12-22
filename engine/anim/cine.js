// /anim/cine.js (3D engine only): the camera department. Pure functions of time (any frame order).
//   film({ blur, impact, flash })   real motion blur (several moments inside one frame), impact frames, white / black flashes. Call it at the TOP of story.js
//   cut([...]) path(...) orbit(...) dollyZoom(...) shake(...) handheld(...) aim(...)   shots, moves, vertigo, footfalls, roll
//   lights(A)                       a spot with shadows, a light shaft, a practical lamp: light that changes at the important moment
import * as THREE from "/three.module.js";
import { keys } from "./kit.js";
import { rnd, smooth } from "./toon.js";
const lerp = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2;

// film({ blur: (f) => samples (1 = none, 4-8 for a whip pan or a fast hit), shutter, impact: (f) => null | { x, y, mode, k }, flash: (f) => null | [color, 0..1] })
// It wraps the engine's own renderFrame before the first frame exists, so render.mjs, the PC and the tests all get the same picture. Nothing in the engine changes.
export function film({ blur = () => 1, shutter = 0.5, impact = () => null, flash = () => null } = {}) {
  if (window.renderFrame) throw new Error("film(): call it at the top of story.js, before the first frame");
  let raw = null, cv = null, g = null, sum = null;
  const draw = (f, q) => {
    const n = Math.max(1, Math.round(blur(f))), hit = impact(f), fl = flash(f);
    if (n === 1 && !hit && !fl) return raw(f, q);
    const src = document.querySelector("canvas"), W = src.width, H = src.height; if (!cv || cv.width !== W) { cv = document.createElement("canvas"); cv.width = W; cv.height = H; g = cv.getContext("2d", { willReadFrequently: true }); sum = new Uint16Array(W * H * 4); }
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    if (n > 1) { sum.fill(0); let im; for (let i = 0; i < n; i++) { raw(f + (shutter * i) / n, 0.1); g.drawImage(src, 0, 0); im = g.getImageData(0, 0, W, H); const d = im.data; for (let k = 0; k < d.length; k++) sum[k] += d[k]; } const d = im.data; for (let k = 0; k < d.length; k++) d[k] = (sum[k] + (n >> 1)) / n; g.putImageData(im, 0, 0); }
    else { raw(f, 0.1); g.drawImage(src, 0, 0); }
    if (hit) paintImpact(g, W, H, f, hit); if (fl) { g.globalAlpha = Math.min(1, fl[1]); g.fillStyle = fl[0]; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    return cv.toDataURL("image/jpeg", q ?? 0.95);
  };
  Object.defineProperty(window, "renderFrame", { configurable: true, get: () => (raw ? draw : undefined), set: (fn) => { raw = fn; } });
}
// an impact frame: action lines tearing in from the edges to the hit point (x, y in 0..1 from the top left). mode "ink" = the picture as a 2-tone print, "lines" = lines only
function paintImpact(g, W, H, f, { x = 0.5, y = 0.5, mode = "lines", k = 1, a = "#141018", b = "#fff3d0", clear = 0.2, n = 90 }) {
  if (mode === "ink") { const im = g.getImageData(0, 0, W, H), d = im.data, A = new THREE.Color(a), B = new THREE.Color(b), c = (v) => Math.round(255 * new THREE.Color(v, v, v).convertLinearToSRGB().r), pa = [c(A.r), c(A.g), c(A.b)], pb = [c(B.r), c(B.g), c(B.b)];
    for (let i = 0; i < d.length; i += 4) { const l = (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255, s = smooth((l - 0.36) / 0.12); for (let q = 0; q < 3; q++) d[i + q] = lerp(d[i + q], lerp(pa[q], pb[q], s), k); } g.putImageData(im, 0, 0); }
  const R = Math.hypot(W, H), cx = x * W, cy = y * H; g.save(); g.translate(cx, cy);
  for (let i = 0; i < n; i++) { const r = (q) => rnd(Math.floor(f) * 7.7 + i * 3.1 + q), an = (i + r(1) * 0.8) / n * TAU, in0 = R * clear * (0.8 + 0.9 * r(2)), w = R * (0.004 + 0.013 * r(3)); g.fillStyle = i % 3 ? "rgba(255,255,255," + 0.9 * k + ")" : "rgba(20,16,24," + 0.8 * k + ")"; g.beginPath(); g.moveTo(Math.cos(an) * in0, Math.sin(an) * in0 * 1.25); g.lineTo(Math.cos(an) * R - Math.sin(an) * w, Math.sin(an) * R + Math.cos(an) * w); g.lineTo(Math.cos(an) * R + Math.sin(an) * w, Math.sin(an) * R - Math.cos(an) * w); g.fill(); }
  g.restore();
}

// cut([[from, fn], ...], t): the shot that is on at t. fn(u, t0) gets the seconds since its cut
export const cut = (list, t) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; return { i, u: t - list[i][0], from: list[i][0], to: list[i + 1]?.[0] ?? Infinity, fn: list[i][1] }; };
// path([[t, { px, py, pz, lx, ly, lz, fov, roll }], ...]) -> at(t) = { pos, look, fov, roll }: a crane / dolly move that eases through every mark
export function path(list) { const k = keys(list.map(([t, c]) => [t, { px: c.pos[0], py: c.pos[1], pz: c.pos[2], lx: c.look[0], ly: c.look[1], lz: c.look[2], fov: c.fov ?? 50, roll: c.roll ?? 0 }])); return (t) => { const v = k(t); return { pos: [v.px, v.py, v.pz], look: [v.lx, v.ly, v.lz], fov: v.fov, roll: v.roll }; }; }
export const orbit = (c, r, a, y, look = c) => ({ pos: [c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r], look });
// the vertigo shot: the subject keeps its size while the world behind it stretches. wide = its visible width at the subject
export const dollyZoom = (subject, dir, width, dist, asp = 9 / 16) => { const n = Math.hypot(...dir); return { pos: subject.map((v, i) => v + dir[i] / n * dist), look: subject, fov: 2 * Math.atan(width / asp / 2 / dist) * 180 / Math.PI }; };
// shake(t, [[time, strength], ...]) -> { x, y, roll }: every hit kicks down first, then rattles out. handheld(t, k) = a person holding it
export function shake(t, list, { f = 8.5, decay = 5.5 } = {}) { let x = 0, y = 0, r = 0; list.forEach(([h, k], i) => { const u = t - h; if (u <= 0 || u > 1.4) return; const e = k * Math.exp(-decay * u) * smooth(u / 0.02), s = i % 2 ? 1 : -1; y -= e * Math.cos(TAU * f * u * 0.9); x += s * e * 0.55 * Math.sin(TAU * f * u * 1.13 + i); r += s * e * 0.02 * Math.sin(TAU * f * u * 0.8 + 0.6); }); return { x, y, roll: r }; }
export const handheld = (t, k = 1) => ({ x: k * (0.05 * Math.sin(t * 2.3) + 0.03 * Math.sin(t * 5.1 + 1)), y: k * (0.045 * Math.sin(t * 2.9 + 2) + 0.025 * Math.sin(t * 6.3)), roll: k * 0.005 * Math.sin(t * 1.9 + 0.5) });
// aim(S, cam, ...moves): writes the camera into the shot, adds shakes in the camera's own axes, and rolls it (the engine's camera has no roll of its own)
export function aim(S, cam, camera, moves = [], dof = null) {
  const d = [0, 1, 2].map((i) => cam.look[i] - cam.pos[i]), n = Math.hypot(d[0], d[2]) || 1, right = [-d[2] / n, 0, d[0] / n]; let x = 0, y = 0, roll = cam.roll || 0; for (const m of moves) { x += m.x; y += m.y; roll += m.roll || 0; }
  const put = (v, k) => v.map((q, i) => q + right[i] * x * k + (i === 1 ? y * k : 0)); S.cam = { pos: put(cam.pos, 1), look: put(cam.look, 0.55), fov: cam.fov ?? 50 }; S.cam.pos[1] = Math.max(Math.min(cam.pos[1], 0.8), S.cam.pos[1]);   // a hard shake never digs the camera into the road
  const dist = Math.hypot(...d); S.dof = dof ?? [dist < 9 ? 6 : dist < 18 ? 3.5 : 1.4, dist];
  if (Math.abs(roll) > 1e-6) S.ov.unshift(() => { camera.rotateZ(roll); camera.updateMatrixWorld(); });
  return S;
}

// ---- light -------------------------------------------------------------------------------------------------------------------------------
// const L = lights(A, { spots: 2, points: 2 }) once; L.begin() every frame, then L.spot(0, {...}) / L.point(0, {...}) / L.shaft({...}). The light count never
// changes between frames (a new light would make the graphics card rebuild every material mid-video).
export function lights({ scene }, { spots = 1, points = 1, map = 1024 } = {}) {
  const sp = Array.from({ length: spots }, () => { const l = new THREE.SpotLight(0xffffff, 0, 80, 0.6, 0.5, 1.2); l.castShadow = true; l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.05; l.shadow.radius = 4; scene.add(l, l.target); return l; });
  const pt = Array.from({ length: points }, () => { const l = new THREE.PointLight(0xffffff, 0, 40, 1.4); scene.add(l); return l; }), shafts = []; let used = 0;
  return {
    begin() { for (const l of sp) { l.intensity = 0; l.position.set(0, 50, 0); l.target.position.set(0, 0, 0); l.target.updateMatrixWorld(); l.color.set("#ffffff"); } for (const l of pt) { l.intensity = 0; l.position.set(0, 50, 0); l.color.set("#ffffff"); } for (const s of shafts) s.visible = false; used = 0; },
    spot(i, { from, to, color = "#fff1d8", I = 400, angle = 0.5, soft = 0.5, dist = 90, decay = 1.2 }) { const l = sp[i]; l.position.set(...from); l.target.position.set(...to); l.target.updateMatrixWorld(); l.color.set(color); l.intensity = I; l.angle = angle; l.penumbra = soft; l.distance = dist; l.decay = decay; l.shadow.camera.near = 0.5; return l; },
    point(i, { at, color = "#ffd9a0", I = 40, dist = 30, decay = 1.4 }) { const l = pt[i]; l.position.set(...at); l.color.set(color); l.intensity = I; l.distance = dist; l.decay = decay; return l; },
    // a visible beam from a (radius r0) to b (radius r1): additive, fades towards the end and at its edges
    shaft({ a, b, r0 = 0.5, r1 = 3, color = "#ffe2a8", op = 0.25, box = null }) {
      let m = shafts[used++]; if (!m) { m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color() }, o: { value: 0 } }, vertexShader: "varying vec2 vU; varying vec3 vN, vP; void main(){ vU = uv; vec4 p = modelViewMatrix*vec4(position,1.); vP = p.xyz; vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*p; }", fragmentShader: "uniform vec3 c; uniform float o; varying vec2 vU; varying vec3 vN, vP; void main(){ float e = abs(dot(normalize(vN), normalize(vP))); gl_FragColor = vec4(c * o * pow(1. - vU.y, 1.4) * smoothstep(0., .75, e), 1.); }" })); m.userData.nd = "skip"; m.frustumCulled = false; scene.add(m); shafts.push(m); }
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = B.clone().sub(A), len = D.length(), key = [r0, r1, len].map((v) => v.toFixed(3)).join(); if (m.userData.key !== key) { m.geometry.dispose(); const q = new THREE.CylinderGeometry(r0, r1, len, 48, 1, true); q.translate(0, -len / 2, 0); const uv = q.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); m.geometry = q; m.userData.key = key; }
      m.position.copy(A); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), D.normalize()); m.visible = true; m.material.uniforms.c.value.set(color); m.material.uniforms.o.value = op; return m; },
  };
}
