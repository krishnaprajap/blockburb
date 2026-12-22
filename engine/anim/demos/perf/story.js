// The load test of engine/anim/stress.mjs perf: PERF.n objects over Main St, every one with 5 GSAP tweens (3 overlap at any moment) + a Motion spring. PERF.mode "meshes" | "instanced".
import { begin } from "/eplib.js";
import { roundedBoxGeo, plastic } from "/blocky.js";
import { track, springAt } from "/anim/index.js";
export const END = 100; const { n: N, mode } = window.PERF || { n: 250, mode: "meshes" }, C = Math.ceil(Math.sqrt(N)) || 1;
const st = track(Array.from({ length: N }, () => ({ x: 0, y: 0, s: 1, rx: 0, ry: 0 })), (tl, all) => all.forEach((o, i) => { const s = (i % 50) * 0.02; tl.to(o, { y: 3 + i % 5, duration: 0.8, ease: "power2.out" }, s).to(o, { y: 0, duration: 0.8, ease: "bounce.out" }, s + 0.8).to(o, { rx: 6.28, duration: 1.6, ease: "sine.inOut" }, s).to(o, { ry: 3.14, duration: 2 }, s).to(o, { x: 0.4, duration: 1.2, ease: "elastic.out(1,0.4)" }, s + 0.3); }));
const values = (t) => { const a = st(t); for (let i = 0; i < N; i++) a[i].s = 0.6 + 0.4 * springAt(t - (i % 50) * 0.02, 0, 1, { stiffness: 200, damping: 8 }); return a; };
export const cost = (t) => { const a = performance.now(); values(t); return performance.now() - a; };
let M = null;
export function shot(f, A) {
  const { THREE, scene } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30; H.day([26, 60, 34], false); S.motion = false; A.camera.near = 1.2;
  if (!M) { const g = roundedBoxGeo(0.5, 0.5, 0.5, 0.06), m = plastic({ color: "#3f83e0", roughness: 0.4 }); if (mode === "instanced") { M = [new THREE.InstancedMesh(g, m, Math.max(N, 1))]; M[0].count = N; M[0].frustumCulled = false; } else M = Array.from({ length: N }, () => new THREE.Mesh(g, m)); for (const o of M) { o.castShadow = o.receiveShadow = true; scene.add(o); } }
  const D = new THREE.Object3D(); values(t).forEach((v, i) => { const o = mode === "instanced" ? D : M[i]; o.position.set(X + (i % C - C / 2) * 0.6 + v.x, 0.4 + v.y, -30 - Math.floor(i / C) * 0.6); o.rotation.set(v.rx, v.ry, 0); o.scale.setScalar(v.s); if (o === D) { D.updateMatrix(); M[0].setMatrixAt(i, D.matrix); } }); if (mode === "instanced") M[0].instanceMatrix.needsUpdate = true;
  S.cam = { pos: [X, 7, -14], look: [X, 3, -34], fov: 50 }; S.center = [X, 0, -33]; S.shadowR = 16; return S;
}
