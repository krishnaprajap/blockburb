// DEMO 9 "Who took the duck?": the reuse check (22 Dec 2026). Other characters (Boss, Ava, Sam), another monster, another place (the indoor dev office),
// and not one line of the toolkit changed. One walk, one performance, one reaction: the cast table is the only thing that differs per character.
import { begin } from "/eplib.js";
import { actor, gait, perform, mixPose } from "/anim/rig.js";
import { stage, take, elastic, smooth } from "/anim/toon.js";
import { film, cut, path, handheld, aim, lights } from "/anim/cine.js";
import { makeMonster, flesh } from "/anim/monster.js";
const PI = Math.PI, STOP = 2.0, SEE = 2.55, CUT = 4.1, SEC = 7; export const END = SEC * 30; export const cuts = [2.35, CUT];
film({});
// ---- THE CAST: who, where they stop, how they walk, how big they react, when, with which faces
const CAST = [
  { who: "sam",  x: 0.6, z: 0.1,  walk: { stride: 4.4, bounce: 0.16, arms: 0.9, sway: 0.2 }, size: 0.9, late: 0.0,  face: ["laugh", "shock", "horror"] },
  { who: "ava",  x: 4.2, z: 3.1, walk: { stride: 3.6, bounce: 0.08, arms: 0.55, twist: 0.2 }, size: 0.6, late: 0.12, face: ["smug", "suspicious", "shock"] },
  { who: "boss", x: 4.6, z: -3.1,  walk: { stride: 3.9, bounce: 0.13, arms: 0.4, lean: -0.05, crouch: 0.12 }, size: 0.4, late: 0.3, face: ["smile", "angry", "angry"] },
].map((c) => ({ ...c, gait: gait(c.walk) }));
// ---- ONE performance for everybody: stops, looks up, leans back from it, then leans in to look properly
const ACT = perform([[0, { hy: 0, hz: 0, cx: 0, nx: 0, ny: 0, Lx: 0, Rx: 0, Lz: -0.08, Rz: 0.08, Le: -0.2, Re: -0.2 }], [SEE - STOP, { nx: -0.05 }], [SEE - STOP + 0.25, { hz: -0.25, cx: -0.18, nx: -0.12, Lx: -0.5, Rx: -0.5, Lz: -0.7, Rz: 0.7, Le: -1.2, Re: -1.2 }], [1.4, { hz: 0.3, hy: -0.12, cx: 0.28, nx: -0.12, Lx: 0.1, Rx: 0.1, Lz: -0.25, Rz: 0.25, Le: -0.4, Re: -0.4 }], [2.4, {}]], { seconds: 3 });
// ---- the thief: eats with its eyes on the duck, freezes, hides it behind its back, tries a smile
const THIEF = flesh((t) => { const hug = 1 - smooth((t - 0.75) / 0.3), hide = smooth((t - 0.75) / 0.3), look = smooth((t - 0.45) / 0.08), grin = smooth((t - 1.35) / 0.12), sway = Math.sin(t * 5) * (1 - look);
  return { hy: -0.15 - 0.1 * hide, hx: 0.1 * sway, hrz: 0.05 * sway, cx: 0.14 * hug, cy: 0.12 * hide, nx: 0.35 * (1 - look) - 0.05, ny: 0.1 * sway, nz: 0.14 * grin, st: 1 - 0.1 * (elastic(t - 0.45, 0, 1, 3, 0.3) - 1) * look, hR: [0.55 + 1.0 * hide + 1.5 * Math.sin(PI * hide), 2.3 - 0.5 * hide, 1.75 - 2.9 * hide], hL: [-0.55 - 1.15 * hide, 2.2 - 0.7 * hide, 1.7 - 0.9 * hide], cR: 0.55, cL: 0.4, fL: { x: -0.85, yaw: -0.2 }, fR: { x: 0.85, yaw: 0.2 },
    lid: 0.75 + 0.4 * look - 0.12 * grin, low: 0.3 * grin, brow: 0.2 + 0.6 * look, ang: -0.3 * grin, pupil: 0.75 - 0.4 * look, look: [0.35 * look, -0.7 * (1 - look) + 0.1], mouth: grin > 0.5 ? { wide: 0.95, smile: 1, open: 0.12, teeth: 1 } : { wide: 0.4, smile: 0.5 - 0.6 * look, open: 0 } }; }, 3.2);
let M = null;
export function shot(f, A) {
  const { THREE, scene, CH, camera } = A, H = begin(f, A), S = H.S, DX = A.SETS.DX, t = f / 30;
  if (!M) { M = { fx: stage(A), L: lights(A, { spots: 1, points: 1 }), mon: makeMonster(A, { fur: "#35c98a", dark: "#14785a", belly: "#f6ffd8", stripe: "#0d5a4a", horn: "#ff8fc0", iris: "#a04be0", brows: "#0b3d33", horns: 0.6, tusk: 0.6, ground: 0 }), duck: new THREE.Group() };
    const y = new THREE.MeshStandardMaterial({ color: "#f0c23a", roughness: 0.35 }), o = new THREE.MeshStandardMaterial({ color: "#ff8a3d", roughness: 0.4 }), e = new THREE.MeshStandardMaterial({ color: "#14141c", roughness: 0.2 }), part = (r, m, p, s = [1, 1, 1]) => { const q = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), m); q.position.set(...p); q.scale.set(...s); q.castShadow = true; q.userData.nd = "world"; M.duck.add(q); };
    part(0.62, y, [0, 0, 0], [1, 0.82, 1.15]); part(0.42, y, [0, 0.72, 0.32]); part(0.2, o, [0, 0.66, 0.74], [1.2, 0.4, 1]); for (const s of [-1, 1]) part(0.07, e, [s * 0.18, 0.82, 0.66]); scene.add(M.duck); }
  const fx = M.fx; fx.begin(); M.L.begin(); H.sets(true); S.look = "dev"; S.sunFrom = [10, 30, 30]; S.sunI = 0.35; S.motion = false; S.shadowR = 18; M.mon.root.visible = M.duck.visible = false; for (const c of CAST) CH[c.who].root.visible = false;
  if (t < CUT) for (const c of CAST) {   // the same three lines for all of them
    const d = c.walk.stride * 3.2 * Math.max(0, 1 - t / STOP) ** 2, go = smooth((t - STOP + 0.45) / 0.45), w = c.gait(-d), step = (n, x, t0) => { const k = smooth((t - t0) / 0.24), a = w[n]; return { x: a.x + (x - a.x) * k, y: a.y * (1 - k) + 0.22 * Math.sin(PI * k), z: a.z * (1 - k), p: a.p * (1 - k) + 0.3 * Math.sin(PI * k) }; }, tk = take(t - SEE - c.late, { size: c.size, hold: 0.5 }), p = { ...mixPose(w, ACT(Math.max(0, t - STOP - c.late * 0.6)), go), fL: step("fL", -0.5, STOP - 0.42), fR: step("fR", 0.5, STOP - 0.2) };   // one foot closes, then the other
    const face = c.face[t < SEE + c.late ? 0 : t < SEE + c.late + 0.17 ? 1 : 2]; actor(CH[c.who]).set({ x: DX + c.x + d, y: tk.up * 0.4, z: c.z, ry: -PI / 2, ...p, st: tk.st, hd: tk.hd, face, blink: H.blink(c.who.length * 13) });
    if (c.size > 0.8) fx.sweat(t - SEE - 0.3, actor(CH[c.who]).head(), { every: 0.6, n: 3, size: 0.36, ry: PI / 2 }); }
  else { const u = t - CUT, g = M.mon.set({ ...THIEF(u), x: DX - 9.5, y: 0, z: -6.2, ry: 0.35, s: 1.15 }); M.duck.visible = true; M.duck.position.set(...g.at("fiR", [-0.12, -0.3, 0.12])); M.duck.rotation.set(0.1, 0.35, 0.12 * Math.sin(u * 5) * (1 - smooth((u - 0.45) / 0.1))); H.actor(M.duck); }
  if (t < CUT) M.L.spot(0, { from: [DX - 9, 10.5, 5], to: [DX + 3, 2.5, 0], color: "#ffe2b8", I: 105, angle: 0.75, soft: 0.8 }); else M.L.spot(0, { from: [DX - 3, 10.5, 5], to: [DX - 9.5, 3, -6], color: "#ffe2b8", I: 62, angle: 0.55, soft: 0.8 });
  const c = cut([[0, path([[0, { pos: [-13.6, 1.6, 2.2], look: [4, 4.2, 0], fov: 56 }], [2.35, { pos: [-12.4, 2.4, 0.9], look: [4, 3.9, 0], fov: 54 }]])], [2.35, path([[0, { pos: [-11.4, 3.4, -0.6], look: [3, 4.0, 0], fov: 58 }], [1.75, { pos: [-10.4, 3.6, -0.2], look: [3, 4.1, 0], fov: 60, roll: 0.02 }]])], [CUT, path([[0, { pos: [-5.4, 2.6, 3.6], look: [-9.5, 3.3, -6], fov: 46 }], [1.2, { pos: [-5.9, 2.9, 2.6], look: [-9.5, 3.4, -6], fov: 44 }], [2.9, { pos: [-6.6, 3.4, 0.6], look: [-9.5, 3.7, -6], fov: 42 }]])]], t), k = c.fn(c.u);
  aim(S, { ...k, pos: [DX + k.pos[0], k.pos[1], k.pos[2]], look: [DX + k.look[0], k.look[1], k.look[2]] }, camera, [handheld(t, 0.6)]); S.center = [DX + (t < CUT ? 0 : -8), 0, 0]; H.mood("amber"); S.bloomT = 0.95; S.grade = { expo: 1.35, sat: 1.12, vig: 0.2 }; S.ov.push(fx.end); return S;
}
export const things = () => [M.mon.root, M.duck];
