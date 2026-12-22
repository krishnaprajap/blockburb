// DEMO 4 "The leap": Hex, one big jump, one bad crate. Full-body acting with /anim/rig.js.
// Story: too high? no problem -> winds up (with a wiggle) -> the leap -> lands, nearly goes over the edge -> saves it -> so proud -> creak -> gone.
import { begin } from "/eplib.js";
import { keys, follow } from "/anim/kit.js";
import { actor, perform, mixPose } from "/anim/rig.js";
import { stage, take, boing, elastic, smooth, rnd } from "/anim/toon.js";
import { film, path, shake, handheld, aim } from "/anim/cine.js";
export const END = 234; const SEC = END / 30, G = 0.01, TOP = 3.3, RY = Math.PI / 2 - 0.55, START = [-3.7, -28], PI = Math.PI;
const OFF = 1.98, LAND = 2.86, FAR = 5.6, CRACK = 5.72, FALL = 6.12, HIT = 6.36;
film({ blur: (f) => { const t = f / 30; return (t > OFF - 0.02 && t < OFF + 0.2) || (t > LAND - 0.12 && t < LAND) || (t > FALL && t < HIT) ? 7 : 1; }, impact: (f) => (f === Math.round(LAND * 30) ? { x: 0.52, y: 0.56, k: 0.55, clear: 0.34, n: 50 } : null) });
// where he is: along the way he faces + above the road. The top of the arc hangs a little longer than physics allows
const at = (t) => { if (t < OFF) return [0, 0]; if (t >= LAND) return [FAR, TOP]; const k = (t - OFF) / (LAND - OFF), h = 1 - Math.abs(2 * k - 1) ** 2.5; return [FAR * (0.5 * k + 0.5 * k * k * (3 - 2 * k)), TOP * smooth(k * 1.25) + 2.7 * h]; };
const P = perform([
  [0, { hy: 0, hz: 0, hrx: 0, hry: 0, cx: 0.04, cy: 0, cz: 0, nx: -0.05, ny: -0.35, nz: 0, Lx: 0, Rx: 0, Lz: -0.08, Rz: 0.08, Le: -0.15, Re: -0.15, st: 1, hd: 1 }],
  [0.2, { ny: -0.3, nx: -0.32, cx: -0.05 }], [0.95, { nx: -0.3, cx: -0.04 }],
  [1.1, { nx: 0.04, nz: 0.18, ny: -0.675, cx: 0, Lz: -0.1, Rz: 0.1 }], [1.3, { nz: 0.14, ny: -0.6075 }],                     // to us: watch this
  [1.42, { hy: 0.06, nx: -0.12, nz: 0, ny: -0.2, Lx: -0.7, Rx: -0.7, Le: -0.6, Re: -0.6, st: 1.05 }],                      // a small up before the down
  [1.66, { hy: -0.98, hz: -0.5, hrx: 0.5, cx: 0.42, nx: -0.78, Lx: 1.45, Rx: 1.45, Lz: -0.25, Rz: 0.25, Le: -0.3, Re: -0.3, st: 0.86, hd: 0.93 }], [OFF - 0.09, { hy: -1.02, hz: -0.52, st: 0.84 }],
  [OFF, { ny: -0.35, hy: 0.12, hz: 0.35, hrx: 0.16, cx: -0.12, nx: -0.12, Lx: -2.4, Rx: -2.4, Le: -0.1, Re: -0.1, st: 1.24, hd: 1.12 }],
  [OFF + 0.34, { hy: 0, hz: 0, hrx: 0.15, cx: 0.25, nx: -0.1, Lx: -2.7, Rx: -2.1, Lz: -0.7, Rz: 0.7, st: 1.05, hd: 1 }], [LAND - 0.1, { hrx: -0.05, cx: 0.4, nx: 0.12, Lx: -1.6, Rx: -1.5, Lz: -0.7, Rz: 0.7, st: 1.12 }],
  [LAND + 0.07, { hy: -1.0, hz: -0.1, hrx: 0.45, cx: 0.45, nx: -0.4, Lx: 0.5, Rx: 0.5, Lz: -0.8, Rz: 0.8, Le: -0.4, Re: -0.4, st: 0.72, hd: 0.84 }], [LAND + 0.2, { hy: -0.9, st: 0.8 }],
  [LAND + 0.5, { hy: -0.05, hz: 0.55, hrx: 0.32, cx: 0.32, nx: -0.05, st: 1.08, hd: 1.06 }], [LAND + 1.2, { hz: 0.62, hrx: 0.4, cx: 0.36, nx: 0.1 }], [LAND + 1.45, { hy: -0.35, hz: -0.25, hrx: -0.2, cx: -0.3, nx: 0.2, Lx: -0.7, Rx: -1.2, Lz: -1.2, Rz: 0.6, st: 0.95, hd: 1 }],
  [LAND + 1.72, { hy: -0.03, hz: 0, hrx: 0, cx: 0.05, nx: 0.12, Lx: -0.2, Rx: -0.2, Lz: -0.1, Rz: 0.1, Le: -0.2, Re: -0.2, st: 0.98 }],
  [4.78, { hy: -0.1, cx: 0.18, nx: 0.1, st: 0.92 }], [4.98, { hy: 0.02, hrx: -0.06, cx: -0.24, ny: -0.675, nx: -0.22, nz: 0.12, Lx: 0.75, Rx: 0.75, Lz: -0.62, Rz: 0.62, Le: -1.5, Re: -1.5, cy: -0.3, st: 1.07, hd: 1.03 }],   // hands on hips, chest out
  [CRACK, { ny: -0.675, Lx: 0.75, Rx: 0.75, Lz: -0.62, Rz: 0.62, Le: -1.5, Re: -1.5 }], [FALL - 0.02, { Lx: 0.4, Rx: 0.4, Lz: -0.7, Rz: 0.7, Le: -0.9, Re: -0.9 }], [CRACK + 0.12, { hy: -0.12, cx: 0.0, ny: -0.4, cy: 0, nx: 0.35, nz: 0, st: 0.97 }], [FALL, { nx: 0.45, ny: -0.45 }], [FALL + 0.07, { Lx: -0.2, Rx: -0.2, Lz: -2.75, Rz: 2.75, Le: -0.1, Re: -0.1, st: 1.22, hd: 1.12, nx: -0.1, cx: 0, hrx: 0 }], [HIT + 0.05, { Lz: -2.3, Rz: 2.3, st: 0.8, hd: 0.85, nx: 0.1 }], [HIT + 0.5, { Lx: 0, Rx: 0, Lz: -1.25, Rz: 1.25, Le: -0.35, Re: -0.35, cy: -0.35, st: 1, hd: 1, ny: -0.6075, nx: 0.02, nz: 0.16 }], [SEC, { nz: 0.2, ny: -0.6075 }],
], { seconds: SEC + 0.2, snap: 1.35 });
const FACE = [[0, "suspicious"], [0.3, "shock"], [0.98, "smug"], [1.5, "angry"], [OFF, "laugh"], [LAND, "worried"], [LAND + 0.3, "horror"], [LAND + 1.7, "worried"], [4.85, "smug"], [CRACK + 0.02, "suspicious"], [CRACK + 0.24, "worried"], [FALL, "horror"], [HIT + 0.42, "sad"]];
const camF = follow((t) => at(t)[0], { seconds: SEC, f: 1.1, z: 0.95, r: 0.5 }), camU = follow((t) => at(t)[1], { seconds: SEC, f: 1.3, z: 0.95, r: 0.3 });
let M = null;
export function shot(f, A) {
  const { THREE, CH, PR, scene, camera } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30, d = [Math.sin(RY), Math.cos(RY)]; const wp = (fw, y = 0, s = 0) => [X + START[0] + d[0] * fw + d[1] * s, G + y, START[1] + d[1] * fw - d[0] * s];
  if (!M) { M = { fx: stage(A), box: PR.crate(TOP) }; M.box.rotation.y = RY; scene.add(M.box); M.hole = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.03, 2.3), new THREE.MeshBasicMaterial({ color: "#2a1a10" })); M.hole.rotation.y = RY; M.hole.userData.nd = "skip"; scene.add(M.hole); }
  const fx = M.fx; fx.begin(); H.day([-24, 60, 40], false); camera.near = 1.2; const hex = actor(CH.hex), [fw, y] = at(t);
  // the crate takes the weight: squash on the landing, a creak, then it lets go
  const sag = -boing(t - LAND, 0.2, 3.4, 0.2) - 0.05 * smooth((t - CRACK) / 0.05) * (1 - smooth((t - FALL) / 0.05)) - boing(t - HIT, 0.1, 3.6, 0.22), creak = t > CRACK && t < FALL ? 0.012 * Math.sin(t * 95) : 0, [bx, , bz] = wp(FAR); M.box.position.set(bx, G, bz); M.box.scale.set(1.12 / Math.sqrt(1 + sag), 1 + sag, 1.12 / Math.sqrt(1 + sag)); M.box.rotation.z = creak; H.actor(M.box); M.hole.visible = t >= FALL; M.hole.position.set(bx, G + TOP * (1 + sag) + 0.02, bz);
  const p = P(t), tk = take(t - 0.24, { size: 0.55, hold: 0.42 }), wig = t > 1.6 && t < OFF - 0.06 ? 0.2 * Math.sin((t - 1.6) * 30) : 0; p.st *= tk.st; p.hd *= tk.hd; p.hx = wig; p.hrz = -wig * 0.6; p.cz = (p.cz || 0) + wig * 0.4;
  // feet: planted, pushing off the toes, tucked in the air, reaching for the lid, teetering on one toe
  let fL = { x: -0.5, z: 0.12 }, fR = { x: 0.5, z: -0.12 }; if (t > OFF - 0.1 && t < OFF) { const k = (t - OFF + 0.1) / 0.1; fL.p = fR.p = 0.95 * k; } if (t >= OFF && t < LAND) { const k = (t - OFF) / (LAND - OFF), tuck = Math.sin(PI * Math.min(1, k * 1.05)); fL = { x: -0.55, z: -0.7 * (1 - k) + 0.75 * k + 0.35 * tuck, y: 1.05 * tuck, p: 1.1 * (1 - k) - 0.3 * k }; fR = { x: 0.55, z: -0.9 * (1 - k) + 0.6 * k - 0.35 * tuck, y: 0.75 * tuck, p: 1.2 * (1 - k) - 0.3 * k }; }
  const te = t - LAND - 0.42, tee = smooth(te / 0.15) * (1 - smooth((te - 0.78) / 0.2)); if (tee > 0) { const s = Math.sin(te * 15); fL.p = 0.55 * tee; fR = { x: 0.6, z: -0.12 - 1.25 * tee, y: (0.95 + 0.2 * s) * tee, p: 0.7 * tee }; p.Lx = p.Lx * (1 - tee) + tee * (-1.6 + 1.5 * Math.sin(te * 21)); p.Rx = p.Rx * (1 - tee) + tee * (-1.6 + 1.5 * Math.sin(te * 21 + PI)); p.Lz -= 0.9 * tee; p.Rz += 0.9 * tee; p.Le *= 1 - 0.6 * tee; p.Re *= 1 - 0.6 * tee; p.hrx += 0.08 * s * tee; }
  const drop = t < FALL ? 0 : t < HIT ? 3.05 * ((t - FALL) / (HIT - FALL)) ** 1.6 : 3.05 - boing(t - HIT, 0.5, 2.2, 0.28) - 0.75 * elastic(t - HIT - 0.42, 0, 1, 2.2, 0.35), pos = wp(fw + 0.0, y + (t >= LAND ? sag * TOP : 0) - drop);
  const face = FACE.filter((q) => q[0] <= t).pop()[1], bl = [0.86, 1.3, CRACK + 0.2, HIT + 0.72, HIT + 0.95].some((b) => t >= b && t < b + 0.09) ? 1 : 0; hex.set({ x: pos[0], y: pos[1], z: pos[2], ry: RY, ...p, fL, fR, face, blink: bl, legMax: 1.3 });
  fx.dust(t - OFF, wp(-0.2), { size: 0.8, n: 10, life: 0.5 }); fx.ring(t - LAND, [bx, G + TOP + 0.02, bz], { size: 2.3, life: 0.3, op: 0.6 }); fx.dust(t - LAND, [bx, G + TOP, bz], { size: 0.75, n: 14, life: 0.55 }); fx.dust(t - LAND - 0.02, [bx, G, bz], { size: 1.3, n: 12, life: 0.6, seed: 4 }); if (tee > 0.2) fx.sweat(te, hex.head(), { every: 0.36, n: 4, size: 0.36 });
  fx.debris(t - FALL, [bx, G + TOP, bz], { n: 14, size: 0.34, speed: 9, color: "#c99a5a", life: 1.4 }); fx.dust(t - HIT, [bx, G + TOP, bz], { size: 1.0, n: 14, life: 0.7 }); fx.stars(t - HIT - 0.4, hex.head().map((v, i) => v + (i === 1 ? 0.95 : 0)), { r: 1.15, size: 0.4, n: 4 });
  // camera: low and close for the brag, back + under him for the leap, in tight for the wobble, dead still for the fall
  const [cx, , cz] = wp(camF(t)), cu = camU(t), c = path([[0, { pos: [2.3, 2.2, 12.5], look: [1.6, 3.7, 0], fov: 46 }], [1.3, { pos: [1.4, 2.4, 10.4], look: [1.1, 3.7, 0], fov: 46 }], [OFF, { pos: [2.6, 1.5, 11.2], look: [1.5, 3.4, 0], fov: 50, roll: -0.04 }], [OFF + 0.45, { pos: [1.2, -0.6, 12.6], look: [0.4, 2.5, 0], fov: 54, roll: -0.07 }], [LAND + 0.1, { pos: [1.4, 1.2, 12.2], look: [0.9, 2.0, 0], fov: 50 }], [LAND + 0.7, { pos: [2.9, 1.0, 10.8], look: [1.3, 2.6, 0], fov: 50, roll: 0.05 }], [LAND + 1.1, { pos: [2.6, 1.0, 10.2], look: [0.9, 2.6, 0], fov: 48, roll: 0.05 }], [4.9, { pos: [0.7, 0.9, 10.2], look: [0, 2.7, 0], fov: 46 }], [CRACK, { pos: [0.6, 1.1, 9.2], look: [0, 2.7, 0], fov: 46 }], [FALL, { pos: [0.6, 1.3, 9.6], look: [0, 2.7, 0], fov: 52 }], [HIT + 0.1, { pos: [0.6, 1.6, 9.4], look: [0, 1.2, 0], fov: 48 }], [SEC, { pos: [0.5, 2.0, 8.6], look: [0, 0.75, 0], fov: 44 }]])(t);
  aim(S, { pos: [cx + c.pos[0], Math.max(0.8, cu * 0.92 + c.pos[1]), cz + c.pos[2]], look: [cx + c.look[0], cu * 0.92 + c.look[1], cz], fov: c.fov, roll: c.roll }, camera, [handheld(t, 0.7), shake(t, [[LAND, 0.45], [HIT, 0.35], [CRACK, 0.08]])]); S.center = [cx, 0, cz]; S.shadowR = 14;
  H.mood("day"); S.grade = { expo: 1.08, sat: 1.14, vig: 0.2 }; S.ov.push(fx.end); return S;
}
void keys; void mixPose; void rnd;
export const info = { OFF, LAND };
export const things = () => [M.box];
