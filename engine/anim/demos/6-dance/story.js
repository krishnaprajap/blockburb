// DEMO 6 "The talent show": a monster gives the dance of its life. Three judges. One bad idea.
// Story: concentration -> the dance grows -> the wind-up -> the leap -> the landing -> silence -> 10, 10, ... 1 -> it leans in -> the 1 becomes a 10 -> everybody dances.
// 120 beats a minute: everything lands on a beat (15 frames), so it reads as dancing with the sound off.
import { begin } from "/eplib.js";
import { ctex } from "/blocky.js";
import { keys, follow } from "/anim/kit.js";
import { actor, perform } from "/anim/rig.js";
import { stage, boing, elastic, smooth, ramp, rnd, hits, squash, take, chain, eyePop } from "/anim/toon.js";
import { film, path, shake, handheld, aim, lights } from "/anim/cine.js";
import { makeMonster, flesh } from "/anim/monster.js";

const BEAT = 0.5, G = 0.01, TAU = Math.PI * 2, PI = Math.PI, Z0 = -9, JZ = 9.2;   // the monster's spot, the judges' table
//          0 focus  1 pops  2 stomps  3 wave + spin  4 tail shake  5 leap  6 landing  7 silence  8 cards  9 the face falls  10 it leans in  11 finale
const CUTS = [0, 2, 4, 6, 8, 9.5, 11.4, 13.1, 14.2, 16.7, 18.2, 21.0], SEC = 24; export const END = SEC * 30;
const HIT = 11.52;                                   // the landing (inside the leap's world, seen in shot 6)
const CARD = [14.45, 14.95, 16.0], ZERO = 20.0;     // the scores go up; the 0 slides in
const F0 = Math.round(HIT * 30);
film({ blur: (f) => { const t = f / 30; return t > 7 && t < 7.75 ? 9 : t > 9.95 && t < 10.5 ? 8 : t >= 11.4 && t < HIT + 0.02 ? 16 : t > 21 && t < 21.4 ? 8 : (t > 14.62 && t < 14.8) || (t > 15.15 && t < 15.33) ? 12 : 1; },
  impact: (f) => (f === F0 ? { x: 0.5, y: 0.66, mode: "ink", clear: 0.27 } : f === F0 + 1 ? { x: 0.5, y: 0.66, k: 0.75, clear: 0.34 } : null) });

// ---------------------------------------------------------------- the dance (b = beats inside the shot, monster space, hands as points)
const swing = (b, k = 2.2) => Math.tanh(k * Math.sin(PI * b)) / Math.tanh(k), down = (b) => (0.5 + 0.5 * Math.cos(TAU * b)) ** 1.6;   // side to side with a snap; 1 on every beat
const foot = (x, z = 0, y = 0, p = 0, yaw = 0) => ({ x, z, y, p, yaw });
const D = {
  focus: (t) => { const b = t / BEAT, n = b < 3 ? down(b) * smooth(b * 4) : 0, wake = smooth((t - 1.5) / 0.1), rise = elastic(t - 1.5, 0, 1, 2.4, 0.34);
    return { hy: -0.12 * n + 0.1 * rise, nx: 0.3 * n + 0.16 * (1 - wake) - 0.1 * rise, nz: 0.07 * Math.sin(PI * b) * (1 - wake) + 0.13 * rise, ny: -0.12 * rise, cy: 0.05 * Math.sin(PI * b), hL: [-1.75, 1.35, 0.5], hR: [1.75, 1.35, 0.5], cL: 0.8, cR: 0.8, fL: foot(-0.85), fR: foot(0.85),
      lid: t < 1.5 ? 0.02 : 0.08 + 0.86 * smooth((t - 1.5) / 0.07), low: 0.25, brow: -0.25 + 0.75 * rise, ang: 0.4 - 0.25 * rise, winkR: 0.28 * rise, pupil: 0.5, look: [0, 0.05], mouth: { wide: 0.45 + 0.25 * rise, smile: -0.1 + 0.95 * rise, skew: 0.5 * rise, teeth: 1 }, st: 1 - 0.05 * n }; },
  pops: (t) => { const b = t / BEAT, s = swing(b), d = down(b), up = swing(b + 0.5, 1.6);
    return { hx: 0.44 * s, hy: -0.18 - 0.2 * d, hrz: -0.17 * s, hry: 0.2 * s, cz: 0.3 * s, cy: -0.34 * s, sz: 0.1 * s, cx: 0.06, ny: 0.3 * s, nz: -0.2 * s, nx: 0.08 * d, st: 1.04 - 0.1 * d,
      hL: [-1.75 + 0.5 * s, 2.15 + 0.75 * Math.max(0, s) - 0.25 * Math.max(0, -s), 1.15], hR: [1.75 + 0.5 * s, 2.15 + 0.75 * Math.max(0, -s) - 0.25 * Math.max(0, s), 1.15], cL: 1, cR: 1,
      fL: foot(-0.95, 0, 0, 0.5 * Math.max(0, s) ** 1.5, -0.25), fR: foot(0.95, 0, 0, 0.5 * Math.max(0, -s) ** 1.5, 0.25), lid: 0.72, low: 0.35, ang: 0.15, brow: 0.35 + 0.3 * up, look: [0.55 * s, 0.1], mouth: { wide: 0.75, smile: 0.95, open: 0.12 + 0.2 * d, teeth: 1 }, jaw: 0.15 + 0.15 * d }; },
  stomps: (t) => { const b = t / BEAT, i = Math.floor(b), u = b - i, s = i % 2 ? 1 : -1, land = 0.62, k = u < land ? smooth(u / land) : 1, x = -s * 0.95 + 2 * s * 0.95 * k, air = u < land ? Math.sin(PI * u / land) : 0, post = u >= land ? u - land : u + 1 - land, crush = 1.3 * Math.exp(-7 * post) * Math.sin(post * 13);   // leap to the side, land heavy
    const lead = (sd) => { const on = sd === s; return on ? foot(sd * 0.95, 0.1, 0, 0, sd * 0.3) : foot(sd * 0.95, 0.1, 0.55 * air, 0.55 * air, sd * 0.3); }; const raise = (sd) => (sd === s ? 1 : 0);
    const RL = raise(-1) * k + raise(1) * (1 - k), RR = 1 - RL, kk = 2 * k - 1;   // kk: -1 .. 1, so every beat starts in the pose the last one ended in
    return { x: x * 1.7, hx: 0.25 * s * kk, hy: 0.42 * air - 0.42 * Math.max(0, crush) - 0.1, hrz: -s * 0.14 * kk, cz: s * 0.24 * kk, cy: -s * 0.3 * kk, nz: s * 0.2 * kk, ny: -s * 0.25 * kk, st: 1 + 0.14 * air - 0.2 * Math.max(0, crush),
      hL: [-1.9 - 0.3 * RL, 1.3 + 3.6 * RL, 0.7], hR: [1.9 + 0.3 * RR, 1.3 + 3.6 * RR, 0.7], cL: 0.2, cR: 0.2, fL: lead(-1), fR: lead(1), lid: 1.02, low: 0.2, brow: 0.7, ang: 0.35, look: [-s * 0.4 * kk, 0.2], pupil: 0.5, mouth: { open: 0.55 + 0.3 * Math.max(0, crush), wide: 1, smile: 0.9 }, jaw: 0.6 }; },
  spin: (t) => { const b = t / BEAT, s = swing(b, 1.6), w = (i) => Math.sin(PI * b - i * 0.8), go = keys([[0, { r: 0 }], [0.9, { r: 0 }], [1.12, { r: -0.55 }], [1.72, { r: TAU + 0.35 }], [2.0, { r: TAU }]])(t).r, wind = smooth((t - 0.9) / 0.2) * (1 - smooth((t - 1.12) / 0.14)), fast = smooth((t - 1.14) / 0.12) * (1 - smooth((t - 1.6) / 0.2)), wv = 1 - smooth((t - 0.85) / 0.2);
    const hand = (sd) => { const i = sd < 0 ? 0 : 5; return [sd * (2.75 - 1.7 * wind - 0.2 * fast), 3.0 + (0.85 * w(i)) * wv - 1.0 * wind + 1.9 * fast, 0.45 + 0.9 * wind]; };
    return { ry: go, hx: 0.3 * w(2.4) * wv, hy: -0.16 - 0.34 * wind + 0.22 * fast - 0.1 * down(b) * wv, hrz: -0.16 * w(2.4) * wv, cz: 0.3 * w(2) * wv, sz: 0.12 * w(3) * wv, nz: 0.28 * w(2.6) * wv, ny: 0.3 * w(1) * wv - 0.4 * wind, st: 1 - 0.1 * wind + 0.13 * fast, hL: hand(-1), hR: hand(1), poleL: [-0.2, -1, -0.3], poleR: [0.2, -1, -0.3],
      fL: foot(-0.7 + 0.25 * fast, 0, 0.75 * fast, 0.7 * fast, 0), fR: foot(0.8 - 0.55 * fast, 0, 0, 0.75 * fast, 0), lid: 0.5 + 0.55 * fast, low: 0.55 * wv, brow: 0.5, ang: -0.25, look: [0.3 * w(1), 0], mouth: { wide: 0.8, smile: 1, open: 0.7 * fast }, jaw: 0.6 * fast }; },
  tail: (t) => { const b = t / BEAT, q = Math.sin(TAU * b * 2), turn = smooth((t - 1.05) / 0.2), dip = smooth((t - 1.1) / 0.3);   // its back to us, looking over its shoulder, tail going twice a beat
    return { ry: PI - 1.05 + 1.05 * turn, hx: 0.3 * q * (1 - 0.2 * dip), hy: -0.36 - 0.14 * Math.abs(q) - 0.2 * dip, hrz: -0.24 * q, hrx: 0.34, sx: -0.1, cx: -0.1, cz: 0.14 * q, cy: -0.42 * (1 - turn), ny: (-1.32 + 0.08 * q) * (1 - turn), nz: 0.12 * (1 - turn), nx: -0.1, hL: [-1.35, 1.0, 0.8], hR: [1.35, 1.0, 0.8], fL: foot(-1.0, 0, 0, 0, -0.35), fR: foot(1.0, 0, 0, 0, 0.35),
      lid: 0.62, low: 0.5, brow: 0.65, ang: -0.1, look: [-0.5, 0.05], mouth: { wide: 0.7, smile: 1, skew: 0.3 }, st: 1 - 0.06 * Math.abs(q) }; },
  finale: (t) => { const b = t / BEAT, s = swing(b, 1.8), d = down(b), hop = Math.abs(Math.sin(PI * b)), boom = elastic(t, 0.55, 1, 2.2, 0.3);
    return { x: 0.8 * s, y: 0.7 * hop * smooth(t * 3), ry: 0.35 * s, hx: 0.3 * s, hy: -0.12 - 0.24 * d, hrz: -0.2 * s, cz: 0.26 * s, cy: -0.2 * s, nz: -0.24 * s, nx: -0.12, st: boom * (1.05 - 0.13 * d), hL: [-0.85 + 0.3 * s, 1.72 + 0.35 * hop, 1.85], hR: [0.85 + 0.3 * s, 1.72 + 0.35 * hop, 1.85], cL: 0.7, cR: 0.7, poleL: [-1, -0.2, -0.3], poleR: [1, -0.2, -0.3],
      fL: foot(-0.9, 0, 0.35 * Math.max(0, s) * hop, 0.4 * Math.max(0, s), -0.25), fR: foot(0.9, 0, 0.35 * Math.max(0, -s) * hop, 0.4 * Math.max(0, -s), 0.25), lid: 0.98, low: 0.5, brow: 0.8, ang: -0.3, mouth: { open: 0.85, wide: 1, smile: 1 }, jaw: 0.75 }; },
};
// the leap: a deep wind-up, a real parabola with the top held a little (cartoon hang time), a full turn in the air
const AIR0 = 10.0, TOP = 10.62, lift = (t) => { if (t < AIR0) return 0; const up = TOP - AIR0; if (t < TOP) return 13 * (1 - (1 - (t - AIR0) / up) ** 2.4); const hang = 11.2; if (t < hang) return 13 + 0.25 * Math.sin((t - TOP) / (hang - TOP) * PI); return Math.max(0, 13 * (1 - ((t - hang) / (HIT - hang)) ** 2)); };
const LEAP = (t0) => { const t = t0 + CUTS[5], y = lift(t), wind = smooth((t - 9.5) / 0.32) * (1 - smooth((t - 9.93) / 0.07)), go = smooth((t - 9.93) / 0.08) * (1 - smooth((t - 10.3) / 0.35)), air = smooth((t - 10.25) / 0.25), wig = wind * Math.sin((t - 9.5) * 34) * 0.12;
  return { y, ry: TAU * smooth((t - 10.02) / 0.55), hx: wig, hrz: -wig, hy: -0.72 * wind + 0.1 * go, hrx: 0.3 * wind, sx: 0.16 * wind, cx: 0.16 * wind - 0.2 * air, nx: -0.35 * wind - 0.1 * air, st: 1 - 0.2 * wind + 0.3 * go, hd: 1 + 0.12 * go, hL: [-1.9 - 0.7 * air, 1.0 + 0.4 * wind + 3.8 * Math.max(go, air * 0.72), -1.1 * wind + 0.5 * air], hR: [1.9 + 0.7 * air, 1.0 + 0.4 * wind + 3.8 * Math.max(go, air * 0.72), -1.1 * wind + 0.5 * air],
    fL: foot(-0.95 - 0.55 * air, -0.35 * air, 0.55 * air, 0.9 * go + 0.3 * air, -0.3), fR: foot(0.95 + 0.55 * air, 0.35 * air, 0.55 * air, 0.9 * go + 0.3 * air, 0.3), lid: 1.05 - 0.15 * air, winkL: 0.95 * smooth((t - 10.8) / 0.08) * (1 - smooth((t - 11.08) / 0.08)), low: 0.35 * air, brow: 0.6 * air - 0.3 * wind, ang: 0.6 * wind - 0.15, mouth: { open: 0.5 * go, wide: 0.8, smile: 1 }, jaw: 0.4 * go, cL: 0.1, cR: 0.1 }; };
const LAND = (t0) => { const t = t0 + CUTS[6], y = t < HIT ? lift(t) : 0, u = t - HIT, flat = u > 0 ? Math.exp(-5.2 * u) * Math.cos(u * 15) : 0, up = smooth((u - 0.42) / 0.3), ta = elastic(u - 0.5, 0, 1, 2.3, 0.33), sh = u > 0.9 ? 0.02 * Math.sin(u * 9) : 0;   // crash flat, ring, then ta-daaa
  return { y, hy: -0.75 * (1 - up) * smooth((u + 0.05) / 0.06) - 0.12 * ta + 0.1 * up, hz: 0, hrx: 0.3 * (1 - up), cx: 0.25 * (1 - up) - 0.2 * ta, nx: 0.25 * (1 - up) - 0.18 * ta, nz: 0.16 * ta, cz: 0.12 * ta, hx: 0.22 * ta + sh, st: u < 0 ? 1.3 : 1 - 0.34 * flat, hd: 1 - 0.16 * flat, hL: [-1.9 - 0.5 * ta, 1.0 + 3.7 * ta, 1.0 - 0.6 * ta], hR: [1.9 + 0.75 * ta, 1.0 + 2.2 * ta, 1.0 - 0.7 * ta], fL: foot(-1.35, 0.15, 0, 0, -0.4), fR: foot(1.35, -0.1, 0, 0, 0.4),
    lid: 0.2 + 0.85 * up, low: 0.3 * ta, brow: 0.9 * ta - 0.5 * (1 - up), ang: 0.6 * (1 - up) - 0.1, mouth: { open: 0.78 * ta, wide: 1, smile: 1 }, jaw: 0.65 * ta, bs: 1 - 0.1 * flat }; };
const HOLD = (t) => { const p = LAND(1.62), slide = smooth((t - 0.32) / 0.12), br = Math.sin(t * 11);   // the pose is held, only the breath and the eyes move
  return { ...p, hy: p.hy + 0.03 * br, st: 1 + 0.02 * br, look: [-0.95 * slide + 1.5 * smooth((t - 0.72) / 0.1), 0], pupil: 0.55 - 0.25 * slide, mouth: { open: 0.62 - 0.12 * slide, wide: 1, smile: 1, wob: 0.35 * slide }, lid: 1.05, brow: 0.9 + 0.1 * br, nx: -0.1 }; };
const FALL = (t) => { const s1 = smooth((t - 0.12) / 0.4), s2 = smooth((t - 0.75) / 0.25), q = Math.sin(t * 40) * s1 * (1 - s2);   // hope -> heartbreak -> an idea
  return { hy: -0.02 - 0.16 * s1 + 0.12 * s2, nx: -0.08 + 0.2 * s1 + 0.12 * s2, nz: 0.14 - 0.24 * s1 + 0.1 * s2, cx: 0.1 * s1, hL: [-2.2 + 0.4 * s1, 4.4 - 3.1 * s1, 0.6], hR: [2.4 - 0.6 * s1, 3.1 - 1.8 * s1, 0.6], fL: foot(-1.0), fR: foot(1.0), lid: 1.0 - 0.18 * s1 - 0.18 * s2, low: 0.1 + 0.3 * s2, brow: 0.9 - 0.4 * s1 - 0.8 * s2, ang: -0.1 - 0.8 * s1 + 1.75 * s2, look: [0, -0.15 * s1], pupil: 0.5 + 0.35 * s1 - 0.62 * s2, mouth: { wide: 0.9 - 0.3 * s1, smile: 0.9 - 1.75 * s1 + 0.55 * s2, open: 0.45 * (1 - s1), wob: 1.1 * s1 * (1 - s2) + 0.1 * q }, jaw: 0.3 * (1 - s1) }; };
const LEAN = (t) => { const k = keys([[0, { a: 0 }], [0.55, { a: 1 }], [2.9, { a: 1.06 }]])(t).a, sn = t > 0.7 ? 0.5 + 0.5 * Math.sin((t - 0.7) * 7.5) : 0, ok = smooth((t - 2.25) / 0.16), jo = elastic(t - 2.25, 0, 1, 2.6, 0.3);   // looms over the table, breathes on Dad, sees the 10
  return { hz: 0.35 * k, hy: -0.4 * k + 0.12 * jo, hrx: 0.32 * k - 0.1 * jo, sx: 0.3 * k - 0.05 * jo, cx: 0.34 * k - 0.1 * jo, nx: -0.72 * k + 0.02 * sn - 0.14 * jo, st: 1 + 0.02 * sn, bs: 1 + 0.03 * sn, hL: [-1.75, 1.92, 2.75], hR: [1.75, 1.92, 2.75], poleL: [-1, 0.3, -0.4], poleR: [1, 0.3, -0.4], cL: 0.15, cR: 0.15, fL: foot(-0.95), fR: foot(0.95), lid: 0.66 + 0.4 * ok, low: 0.35 - 0.2 * ok, brow: -0.6 + 1.5 * jo, ang: 0.95 - 1.2 * ok, look: [0, -0.25 + 0.1 * ok], pupil: 0.16 + 0.6 * ok, mouth: { wide: 0.7 + 0.3 * ok, smile: -0.7 + 1.7 * jo, open: 0.55 * ok, teeth: 1 }, jaw: 0.35 * ok }; };
const wag = (t, i) => 0.55 * Math.sin(TAU * t / BEAT * 2 - i * 0.7) * (0.6 + 0.25 * i);
const ACT = [D.focus, D.pops, D.stomps, D.spin, D.tail, LEAP, LAND, HOLD, HOLD, FALL, LEAN, D.finale];

// ---------------------------------------------------------------- the cast
const OUT = {
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#3f8f5a", inner: "#ffd84a" }, pants: { base: "#3a3f4c" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#e0567a", inner: "#f4efe4" }, pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
};
let M = null; const FL = [];
function build(A) {
  const { THREE, scene, PR, makeChar, CH } = A, R = { fx: stage(A), L: lights(A, { spots: 1, points: 1 }) }; const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  R.mon = makeMonster(A, { ground: G }); for (const k in OUT) { CH["t" + k] = makeChar(OUT[k]); scene.add(CH["t" + k].root); }
  const wood = (g) => { g.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.userData.nd = "world"; } }); return g; };
  // the judges' table: cloth with a star, three name plates
  const t = new THREE.Group(), cloth = ctex(1024, 256, (g, w, h) => { g.fillStyle = "#d62f4a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd84a"; g.fillRect(0, h - 26, w, 12); g.font = "150px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("JUDGES", w / 2, h / 2 - 4); });
  const front = new THREE.Mesh(new THREE.BoxGeometry(12.6, 2.5, 0.12), [std("#b8243c"), std("#b8243c"), std("#b8243c"), std("#b8243c"), std("#b8243c"), std("#ffffff", { map: cloth })]); front.position.set(0, 1.25, -1.2); const top = new THREE.Mesh(new THREE.BoxGeometry(13, 0.24, 2.6), std("#e23a56")); top.position.y = 2.6; t.add(front, top); for (const x of [-6.2, 6.2]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.5, 2.4), std("#b8243c")); s.position.set(x, 1.25, 0); t.add(s); } R.table = wood(t); scene.add(t);
  const card = (txt, col) => { const g = new THREE.Group(), tx = ctex(256, 300, (c, w, h) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, w, h); c.lineWidth = 20; c.strokeStyle = col; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = col; c.font = (txt.length > 1 ? 190 : 230) + "px Anton"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, h / 2 + 10); }); const p = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.2, 0.08), [std("#f4efe2"), std("#f4efe2"), std("#f4efe2"), std("#f4efe2"), std("#ffffff", { map: tx }), std("#f4efe2")]); p.position.y = 1.75; const s = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.3, 10), std("#b98a55")); s.position.y = 0.3; g.add(p, s); scene.add(wood(g)); return g; };
  R.cards = [card("10", "#1f9d55"), card("10", "#1f9d55"), card("1", "#d62f4a"), card("0", "#d62f4a")];
  // the banner over the street + two flag strings
  const bt = ctex(1024, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, "#7b3ff2"); q.addColorStop(1, "#e0369a"); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = "#ffe14a"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); g.font = "148px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 16; g.strokeStyle = "#3a1070"; g.strokeText("TALENT SHOW", w / 2, h / 2 + 6); g.fillStyle = "#fff"; g.fillText("TALENT SHOW", w / 2, h / 2 + 6); });
  R.banner = new THREE.Mesh(new THREE.PlaneGeometry(17, 4.25, 24, 4), std("#ffffff", { map: bt, side: THREE.DoubleSide })); R.banner.castShadow = true; R.banner.userData.nd = "world"; scene.add(R.banner); R.ban0 = new Float32Array(R.banner.geometry.attributes.position.array);
  // street things that hop when it lands
  R.bits = [[PR.hydrant(), -6.6, -5.5, 0.4], [PR.trashBin(), 6.4, -6, 0], [PR.crate(1.7), -6.4, -13.5, 0.4], [PR.crate(1.4), -5.0, -15.2, -0.3], [PR.car("#3fb6e8"), 5.6, -18, 0.16], [PR.ball(0.8), 5.4, -10.5, 0]].map(([o, x, z, ry], i) => { o.rotation.y = ry; scene.add(o); return { o, x, z, ry, i }; });
  const cg = new THREE.PlaneGeometry(0.24, 0.36); R.conf = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 }), 420); R.conf.frustumCulled = false; R.conf.userData.nd = "skip"; const c = new THREE.Color(), pal = ["#ff4d6d", "#ffd84a", "#3fd0c9", "#7b5cff", "#ff8a3d", "#ffffff"]; for (let i = 0; i < 420; i++) R.conf.setColorAt(i, c.set(pal[i % 6])); scene.add(R.conf);
  return R;
}
// every hit the street feels: [time, strength]
const STOMP = [0, 1, 2, 3].map((i) => [CUTS[2] + (i + 0.62) * BEAT, 0.5]), HITS = [...STOMP, [HIT, 1.6], ...[1, 2, 3, 4, 5].map((i) => [CUTS[11] + i * BEAT, 0.5])];
const hop = (t, k, dly = 0) => HITS.reduce((y, [h, s]) => { const u = t - h - dly, v = 7.5 * Math.sqrt(s) * k, T = 2 * v / 32; return y + (u > 0 && u < T ? v * u - 16 * u * u : u >= T && u < T * 1.35 ? 0.35 * v * (u - T) * (1 - (u - T) / (T * 0.35)) : 0); }, 0);
// judges: bored -> amazed -> the scores
const JX = { tmom: 4.55, grandpa: 0, tdad: -4.55 };   // they face -z, so Mom is on the left of the picture
const judge = (up, extra = []) => perform([[0, { Rx: -0.35, Rz: 0.1, Re: -1.0, Lx: -0.5, Lz: 0.25, Le: -1.1, cx: 0.06, nx: 0.05, nz: 0, st: 1, cz: 0 }], [up - 0.22, { Rx: -0.2, Re: -1.5, cx: 0.16, nx: 0.14, st: 0.95 }], [up, { Rx: -1.55, Rz: 0.5, Re: -1.1, cx: -0.1, nx: -0.1, st: 1.07 }], [up + 0.35, { Rx: -1.3, Rz: 0.5, Re: -1.25, cx: -0.02, nx: 0, st: 1 }], ...extra, [9, { nz: 0 }]], { seconds: 10, snap: 1.25 });
const JP = { tmom: judge(CARD[0] - 14.2 + 1), grandpa: judge(CARD[1] - 14.2 + 1), tdad: judge(CARD[2] - 14.2 + 1, [[4.2, { nz: 0.08 }]]), tdad2: ((j) => (t) => { const p = j(t), q = { ...p }; for (const [a, b] of [["Rx", "Lx"], ["Re", "Le"]]) { q[a] = p[b]; q[b] = p[a]; } q.Rz = -p.Lz; q.Lz = -p.Rz; return q; })(judge(CARD[2] - 14.2 + 1, [[4.2, { nz: 0.08 }]])) };   // seen by the monster the 1 has to stand LEFT of the 0

export function shot(f, A) {
  const { THREE, CH, camera } = A, H = begin(f, A), S = H.S, X = H.X, t = f / 30; if (!M) { M = build(A); ACT.forEach((a, i) => { const d = (CUTS[i + 1] ?? SEC) - CUTS[i]; FL.push(flesh(a, d + 0.1, i === 4 ? { wag } : i === 7 || i === 8 || i === 10 ? { hands: 1.4 } : {})); }); }
  let i = 0; while (i < CUTS.length - 1 && t >= CUTS[i + 1] - 1e-9) i++; const u = t - CUTS[i], fx = M.fx, L = M.L; fx.begin(); L.begin(); camera.near = 1.2; H.day([-34, 46, 40], false);
  // ---- the monster
  const lean = i === 10, p = FL[i](Math.max(0, u)), z = i === 10 ? 3.1 : i === 11 ? -4 : Z0, face = i === 9 || lean ? 0 : 0; M.mon.set({ ...p, s: 2, x: X + (lean ? JX.tdad : 0) + (p.x || 0), y: G + (p.y || 0), z: z + (p.z || 0), ry: face + (p.ry || 0) }); if (i === 8 || (i === 10 && u >= 1.15 && u < 2.2)) M.mon.root.visible = false;
  // ---- the street reacts
  const ht = hop(t, 0.5); M.table.position.set(X, G + (i >= 10 ? 0.02 * Math.sin(u * 40) * smooth(u * 4) * (1 - smooth((u - 0.6) * 4)) : 0) + ht, JZ); M.table.rotation.set(0, 0, 0); H.actor(M.table); M.table.visible = i === 8 || i === 10;
  for (const { o, x, z: oz, ry, i: q } of M.bits) { const y = hop(t, 0.55 + 0.35 * rnd(q), 0.03 + 0.02 * q); o.position.set(X + x, G + y, oz); o.rotation.set(0.12 * y * (rnd(q + 3) - 0.5), ry, 0.16 * y * (q % 2 ? 1 : -1)); H.actor(o); }
  { const a = M.banner.geometry.attributes.position, b0 = M.ban0, kick = HITS.reduce((s, [h, k]) => s + boing(t - h, 0.5 * k, 1.9, 0.12), 0); for (let k = 0; k < a.count; k++) { const bx = b0[k * 3], by = b0[k * 3 + 1], w = 1 - (bx / 8.5) ** 2; a.setXYZ(k, bx, by - 1.1 * w + 0.6 * kick * w, (0.35 * Math.sin(bx * 0.7 - t * 3.1) + 0.9 * kick) * (0.5 - by / 6)); } a.needsUpdate = true; M.banner.geometry.computeVertexNormals(); M.banner.geometry.computeBoundingSphere(); M.banner.position.set(X, 15.6, -22); }
  // ---- judges
  const seen = i === 8 || i === 10; for (const k in JX) { const a = actor(CH[k]); if (!(seen || (i === 11 && k !== "tdad"))) { CH[k].root.visible = false; continue; }
    const fin = i === 11, b = u / BEAT, jt = i === 10 ? 4.4 : i === 8 ? u + 1 : 0, q = fin ? { cz: 0.2 * swing(b + (k === "tmom" ? 0 : 1)), hx: 0.3 * swing(b), Lz: -2.4 + 0.3 * swing(b), Rz: 2.4 + 0.3 * swing(b), Le: -0.4, Re: -0.4, hy: -0.12 * down(b), nz: 0.15 * swing(b) } : { ...JP[k === "tdad" && i === 10 ? "tdad2" : k](jt) };
    const scared = i === 10 && k === "tdad", tk = scared ? take(u - 0.3, { size: 0.55, hold: 0.7 }) : null; let faceN = fin ? "laugh" : k === "tdad" ? (i === 8 ? (t < CARD[2] - 0.15 ? "suspicious" : "smug") : "horror") : i === 8 ? (t < (k === "tmom" ? CARD[0] : CARD[1]) - 0.1 ? "shock" : "laugh") : "horror";
    if (scared) { const push = smooth((u - 0.25) / 0.35), sl = smooth((u - 1.4) / 0.45); q.cx = -0.2 * push; q.nx = -0.26 * push; q.hz = -0.35 * push; q.st = tk.st; q.hd = 1 + (tk.hd - 1) * 0.6; q.cz = 0.012 * Math.sin(u * 60) * push; q.Rx = -0.5 - 0.85 * sl; q.Re = -1.1 - 0.12 * sl; q.Rz = -0.25 + 0.6 * sl;  faceN = u < 0.3 ? "smug" : u < 1.7 ? "horror" : "worried"; }
    if (i === 10 && k !== "tdad") { const g = smooth((u - 0.3) / 0.3); q.hx = (k === "grandpa" ? 1 : 0.6) * 0.9 * g * -1; q.cz = -0.14 * g; q.ny = (k === "grandpa" ? -0.7 : -0.8) * g * -1; }
    const desk = scared && u >= 1.15, sl0 = smooth((u - 1.38) / 0.5); if (desk) { const X0 = X + JX.tdad; q.handL = [X0 + 1.95, 3.5, JZ + 0.62]; q.handR = [X0 - 1.95 - 2.6 * (1 - sl0), 3.5, JZ + 0.62]; }
    a.set({ x: X + JX[k] + (fin ? (k === "tmom" ? 2.6 : -6.6) : 0), y: G + ht * 0.8 + (fin ? 0.35 * Math.abs(Math.sin(PI * b)) : 0), z: fin ? -10.5 : JZ + 2.2, ry: fin ? 0 : PI, ...q, face: faceN, blink: H.blink(k.length * 9) }); }
  // ---- the cards: in the fist, facing the monster
  M.cards.forEach((c, k) => { const who = ["tmom", "grandpa", "tdad", "tdad"][k], zero = k === 3, on = (i === 8 && !zero) || (i === 10 && u < 2.2 && (zero ? u > 1.15 : k === 2)); c.visible = on; if (!on) return; const a = actor(CH[who]), h = a.hand(k === 2 && i === 10 ? "L" : "R"), at = zero ? ZERO - 0.35 : CARD[k], g = elastic(t - at + 0.05, 0, 1, 2.6, 0.26);
    c.position.set(h[0], h[1] - 0.1, h[2] - 0.35); c.rotation.set(0, PI, (zero ? -0.05 : 0.05) + 0.5 * (1 - g)); c.scale.setScalar(i === 10 ? 0.86 : 1); c.children[1].visible = true;
    if (i === 10 && u >= 1.15) { const s0 = smooth((u - 1.38) / 0.5), j = elastic(u - 1.88, 0, 1, 3, 0.25); c.position.set(X + JX.tdad + (zero ? -0.86 - 2.6 * (1 - s0) : 0.86), 2.72 + G - 0.65 * 0.86, JZ + 0.3); c.rotation.set(-0.06, PI, zero ? 0.05 * (1 - j) * s0 : 0); c.children[1].visible = false; c.visible = true; }   // he slides the 0 over
    H.actor(c); });
  // ---- finale: Dad is the dance partner (a rag doll: every joint is late)
  if (i === 11) { const a = actor(CH.tdad), m = M.mon.at("chest", [0, 0.02, 1.95]), b = u / BEAT, s = swing(b, 1.8), l1 = swing(b - 0.22, 1.5), l2 = swing(b - 0.4, 1.3), hp = Math.abs(Math.sin(PI * (b - 0.2)));
    a.set({ x: m[0], y: m[1] - 5.3 + 0.25 * hp, z: m[2], ry: 0.35 * s, roll: 0.2 * l1, cz: -0.22 * l2, nz: -0.45 * l2, nx: 0.12 + 0.2 * hp, Lz: -1.1 - 0.9 * hp + 0.5 * l2, Rz: 1.1 + 0.9 * hp + 0.5 * l2, Le: -0.4 - 0.5 * hp, Re: -0.4 - 0.5 * hp, Lx: -0.3, Rx: -0.3, fL: { free: true, hz: 0.45 * l2 - 0.12, hx: -0.25 - 0.3 * hp, k: 0.35 + 0.5 * hp }, fR: { free: true, hz: 0.45 * l2 + 0.12, hx: -0.15 - 0.3 * hp, k: 0.35 + 0.4 * hp }, st: elastic(u, 0.8, 1.04, 2.4, 0.3), face: u < 1.05 ? "horror" : "grin" });
    if (u < 1.1) fx.sweat(u, a.head(), { every: 0.5, n: 6, size: 0.55 }); }
  // ---- confetti: after the landing and in the finale
  { const t0 = i >= 6 && i <= 7 ? HIT + 0.62 : i === 11 ? CUTS[11] + 0.05 : 1e9, w = t - t0, cc = M.conf; cc.visible = w > 0; if (cc.visible) { const o = new THREE.Object3D(); for (let k = 0; k < 420; k++) { const r = (q) => rnd(k * 3.3 + q), sd = k % 2 ? 1 : -1, T = Math.max(0, w - r(1) * 0.25), v = 1 - Math.exp(-2.3 * T); o.position.set(X + sd * (8.5 - v * (3 + 8 * r(2))) + 0.5 * Math.sin(T * 3 + k), G + 2 + v * (9 + 11 * r(3)) - 2.4 * T * T * 0.55 - 0.6 * T, z + (r(4) - 0.4) * 11); if (o.position.y < 0.05) o.position.y = 0.05; o.rotation.set(T * (4 + 6 * r(5)) + k, T * 3 * r(6) + k, k); o.scale.setScalar(T > 0 ? 1 : 0); o.updateMatrix(); cc.setMatrixAt(k, o.matrix); } cc.instanceMatrix.needsUpdate = true; } }
  // ---- dust, cracks, sweat
  if (i === 2) STOMP.forEach(([h], k) => { const s = k % 2 ? 1 : -1; fx.dust(t - h, [X + s * 3.2, G, Z0 + 0.6], { size: 1.1, n: 10, seed: k, life: 0.55 }); fx.ring(t - h, [X + s * 3.2, G, Z0 + 0.4], { size: 5, life: 0.3, op: 0.6 }); });
  if (i === 5) { fx.dust(t - AIR0, [X, G, Z0], { size: 1.7, n: 16, life: 0.6 }); } if (i === 6 || i === 7) { fx.crack(t - HIT, [X, G, Z0 + 0.4], { size: 15, op: 0.85 }); fx.dust(t - HIT, [X, G, Z0 + 0.3], { size: 2.5, n: 22, life: 0.95, up: 1.5 }); fx.ring(t - HIT, [X, G, Z0], { size: 17, life: 0.42 }); fx.debris(t - HIT, [X, G, Z0 + 0.5], { n: 20, size: 0.42, speed: 12, from: 3.4 }); }
  if (i === 10 && u >= 1.15 && u < 2.2) fx.sweat(u - 0.35, actor(CH.tdad).head().map((v, q) => v + (q === 1 ? 0.5 : 0)), { every: 0.7, n: 2, size: 0.42 });
  // ---- camera
  const c0 = (a) => path(a)(u), hh = handheld(t, 0.7), fx1 = 0.55 * ((p.x || 0) + 2 * (p.hx || 0));
  const V = [
    () => c0([[0, { pos: [X - 1.4, 3.4, 3.0], look: [X, 8.0, Z0], fov: 33 }], [1.42, { pos: [X - 0.8, 3.6, 0.9], look: [X, 8.2, Z0], fov: 33 }], [1.62, { pos: [X - 0.5, 4.6, 1.6], look: [X, 7.9, Z0], fov: 38, roll: 0.03 }], [2, { pos: [X - 0.45, 4.7, 1.3], look: [X, 7.9, Z0], fov: 38, roll: 0.035 }]]),
    () => c0([[0, { pos: [X - 8.5, 3.0, 10.5], look: [X, 5.2, Z0], fov: 51 }], [2, { pos: [X + 5.5, 2.4, 9], look: [X, 5.3, Z0], fov: 53 }]]),
    () => c0([[0, { pos: [X + 1.5, 1.1, 10.5], look: [X, 6.4, Z0], fov: 66, roll: -0.03 }], [2, { pos: [X - 1.0, 1.4, 8.5], look: [X, 6.6, Z0], fov: 68, roll: 0.03 }]]),
    () => c0([[0, { pos: [X + 9, 8.5, 8], look: [X, 5.3, Z0], fov: 52 }], [1, { pos: [X + 3, 5.2, 9.5], look: [X, 5.4, Z0], fov: 54 }], [2, { pos: [X - 7.5, 2.6, 7.5], look: [X, 5.7, Z0], fov: 56 }]]),
    () => c0([[0, { pos: [X - 2.5, 3.0, 10.5], look: [X, 5.0, Z0], fov: 46 }], [1.5, { pos: [X - 0.6, 3.4, 7], look: [X, 5.1, Z0], fov: 46 }]]),
    () => { const y = follow((q) => lift(q + CUTS[5]), { seconds: 2, f: 2.6, z: 0.8, r: 0.1 }); M.cy ??= y; const cy = M.cy(u), a = smooth((u - 0.5) / 0.5); return { pos: [X + 1.5 - 1.5 * a, 1.6 + cy * 1.0, 10.5 - 3.0 * a], look: [X, 4.4 + cy * 1.02 + 0.9 * a, Z0], fov: 50 + 12 * a, roll: 0.05 * a }; },
    () => c0([[0, { pos: [X, 2.0, 12], look: [X, 5.0, Z0], fov: 50 }], [0.5, { pos: [X, 1.8, 11.4], look: [X, 4.6, Z0], fov: 50 }], [1.7, { pos: [X + 1.0, 2.8, 8.8], look: [X, 6.0, Z0], fov: 60 }]]),
    () => c0([[0, { pos: [X + 0.6, 6.2, 3.4], look: [X - 0.3, 7.7, Z0], fov: 41 }], [1.1, { pos: [X + 0.5, 6.4, 2.4], look: [X - 0.3, 7.8, Z0], fov: 40 }]]),
    () => { const g = keys([[0, { x: JX.tmom }], [0.42, { x: JX.tmom }], [0.6, { x: 0 }], [0.95, { x: 0 }], [1.13, { x: JX.tdad }], [2.5, { x: JX.tdad }]])(u).x, z2 = smooth((u - 1.85) / 0.12); return { pos: [X + g * 0.9 + 0.3, 5.0, 0.4 + 1.3 * z2 + 0.25 * u], look: [X + g + -0.95, 5.45, JZ + 2], fov: 50 + 3 * z2 }; },
    () => c0([[0, { pos: [X + 0.3, 6.6, 1.6], look: [X + 0.1, 7.7, Z0], fov: 38 }], [1.5, { pos: [X + 0.1, 5.4, -0.6], look: [X, 7.9, Z0], fov: 37 }]]),
    () => { const D0 = X + JX.tdad; if (u < 1.15) { const k = smooth(u / 0.9); return { pos: [D0 - 3.1 + 0.2 * k, 5.4 - 0.3 * k, 18.2 - 0.9 * k], look: [D0 + 0.3, 7.0, 5], fov: 54 }; }   // over Dad's shoulder: how big it is
      if (u < 2.2) return { pos: [D0 + 0.2, 6.3 - 0.3 * (u - 1.15), 5.4 + 0.5 * (u - 1.15)], look: [D0, 4.85, JZ + 2], fov: 66 };   // what it sees: Dad, a 1, and an idea
      const k = smooth((u - 2.2) / 0.5); return { pos: [D0 + 1.5, 6.1, 15.9 - 0.8 * k], look: [D0 + 0.1, 8.0, 5], fov: 50 }; },
    () => c0([[0, { pos: [X, 5.4, 6], look: [X, 5.4, -4], fov: 54 }], [0.4, { pos: [X + 0.5, 3.4, 11.5], look: [X + fx1, 5.6, -4], fov: 57 }], [3, { pos: [X - 3.5, 3.0, 11], look: [X + fx1, 5.8, -4], fov: 55, roll: -0.03 }]]),
  ];
  aim(S, V[i](), camera, [hh, shake(t, HITS.map(([h, k]) => [h, k * (h === HIT ? 0.75 : 0.42)]))]);
  S.center = [X, 0, i === 8 || i === 10 ? 6 : z]; S.shadowR = i === 5 ? 26 : 22; H.mood("day"); S.grade = { expo: 1.06, sat: 1.12, vig: 0.24 };
  if (i === 0) { const dk = 1 - smooth((t - 1.48) / 0.1); S.sunI = 3.0 - 2.1 * dk; S.hemiI = 0.35 - 0.2 * dk; S.grade = { expo: 1.06 - 0.22 * dk, sat: 1.12, vig: 0.24 + 0.4 * dk }; L.spot(0, { from: [X - 7, 24, 6], to: [X, 6, Z0], I: 330 * dk, angle: 0.3, color: "#fff0cf" }); }   // the lights go down for the focus, up when it is ready
  if (i === 9) { const dk = smooth((t - CUTS[9] - 0.72) / 0.3); S.sunI = 3 - 1.7 * dk; S.grade = { expo: 1.06 - 0.24 * dk, sat: 1.12 - 0.3 * dk, vig: 0.24 + 0.35 * dk }; } if (lean) { const dk = 1 - smooth((u - 2.25) / 0.2); S.sunI = 3 - 1.5 * dk; S.grade = { expo: 1.06 - 0.16 * dk, sat: 1.12 - 0.15 * dk, vig: 0.24 + 0.3 * dk }; }
  S.ov.push(fx.end); return S;
}
export const things = () => [M.mon.root, M.table, ...M.bits.map((b) => b.o)]; export const cuts = [...CUTS, CUTS[10] + 1.15, CUTS[10] + 2.2, HIT];   // HIT: stretched in the air, flat on the next frame, under the ink frame
