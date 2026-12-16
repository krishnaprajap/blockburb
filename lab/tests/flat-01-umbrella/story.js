// FLAT-01 "The Umbrella" PART 1: the shots (Flat Animation, lab/styles/FLAT-ANIMATION.md). Frames come from the voice (script.md shot plan).
// Pure in f: the camera, the rain, the faces are all functions of the frame number. Faces speak only on the quoted lines (mouth.json): Rose 1144-1194, Henry 1216-1249, the Doctor 1620-1647.
import { W, H, P, clamp, lerp, ease, easeOut, seg, rnd, mix, rr, fill, circ, ell, pg, sm, person, umbrella, arm, rain, dryUnder, puddleRings, premise, meta, CAST } from '/lib.js';
import * as S from './scenes.js';

const MOUTH = await (await fetch('/ep/work/mouth.json')).json();
const mouthAt = (f, a, b) => (f >= a && f <= b ? MOUTH[Math.min(f, MOUTH.length - 1)] || '' : '');
const blink = (f, k = 0) => { const p = (f + k * 41) % 96; return p < 6 ? [1, 0.55, 0.08, 0, 0.15, 0.7][p] : 1; };
const breathe = (f) => (Math.sin((f / 30) * Math.PI * 2 * 0.28) + 1) / 2;
const at = (x0, y0, s, lx, ly) => [x0 + lx * s, y0 + ly * s];

// Henry's arm + the umbrella he holds (drawn after the two people; the fist covers the pole)
function hold(x, hx, hy, s, o = {}) {
  const gx = hx - 235 * s, gy = hy + 125 * s, tilt = o.tilt ?? -0.1;
  umbrella(x, { x: gx, y: gy, len: o.len ?? 330, r: o.r ?? 470, h: o.h ?? 160, tilt });
  arm(x, [[hx - 200 * s, hy + 225 * s], [hx - 312 * s, hy + 362 * s], [gx, gy + 56 * s]], { w: 78 * s, col: '#58708a', sh: '#465b73', cuff: '#3d4f63', rimc: '#9db8ce', skin: CAST.henryY.skin, skinSh: CAST.henryY.sh });
  return { gx, gy, len: o.len ?? 330, r: o.r ?? 470, tilt };
}
const dryOf = (h) => dryUnder(h.gx, h.gy, h.len, h.r * 0.98, h.tilt);
const drips = (x, f, px, py, n = 2, seed = 1) => { for (let i = 0; i < n; i++) { const u = ((f + i * 17 + seed * 7) % 34) / 34, y = py + u * u * 150; x.fillStyle = 'rgba(190,225,245,0.9)'; x.beginPath(); x.ellipse(px + i * 9, y, 6, 6 + u * 9, 0, 0, 7); x.fill(); } };
const veil = (x, a = 0.28, c = '246,226,204') => { x.fillStyle = `rgba(${c},${a})`; x.fillRect(-900, -700, 3000, 3300); };

// street at golden hour in the rain (the base set of the first half)
function street(x, f, o = {}) {
  const k = o.kind || 'gold';
  S.sky(x, k === 'gold' ? 'gold' : 'rainy', { sx: o.sx ?? 230, sy: o.sy ?? 1010 });
  S.buildings(x, { y0: 1150, seed: o.seed ?? 4, hmin: 380, hmax: 760, tone: 0.18, lit: 0.55 });
  S.ground(x, 1150, { kind: k });
  if (o.lamp !== false) S.lamp(x, o.lampX ?? 900, 1190, f);
  veil(x, o.veil ?? 0.34);
}
// the rain layers: far (thin), near (thick + soft); dry = the covered ground
const rainBack = (x, f, dry, o = {}) => rain(x, f / 30, { n: 150, w: 3, alpha: 0.55, len: 80, speed: 2300, seed: 1, dry, ...o });
const rainFront = (x, f, dry, o = {}) => rain(x, f / 30, { n: 14, w: 8, alpha: 0.22, len: 260, speed: 3300, seed: 9, dry, ...o });

const ROSE_Y = 'roseY', HENRY_Y = 'henryY';
const rose = (x, f, st) => person(x, st.cast || ROSE_Y, { who: 'rose', open: blink(f, 1), breathe: breathe(f), tilt: 0.012 * Math.sin(f / 31), ...st });
const henry = (x, f, st) => person(x, st.cast || HENRY_Y, { who: 'henry', open: blink(f, 3), breathe: breathe(f + 20), tilt: 0.01 * Math.sin(f / 37 + 1), ...st });

// ------------------------------------------------------------------------------------------------ the shots
export const shots = [
  // 1 · frame 0: the whole premise in one picture
  { name: 'rose-under-the-red', from: 0, to: 107,
    cam: (u) => ({ cx: lerp(540, 520, u), cy: lerp(960, 940, u), z: lerp(1.0, 1.07, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { sx: 220 });
      const R = [470, 900, 1.0], Hn = [800, 880, 0.62];
      const grip = { gx: Hn[0] - 235 * Hn[2], gy: Hn[1] + 125 * Hn[2], len: 300, r: 480, tilt: -0.1 };
      rainBack(x, f, dryUnder(grip.gx, grip.gy, grip.len, grip.r, grip.tilt));
      henry(x, f, { x: Hn[0], y: Hn[1], s: Hn[2], yaw: -0.45, look: [-0.7, 0.4], smile: 0.3, brow: 0.2, wet: { side: 1, amt: 1 }, cast: HENRY_Y });
      rose(x, f, { x: R[0], y: R[1], s: R[2], yaw: 0.12, look: [0.5, -0.2], smile: 0.42, brow: 0.6, tear: 0.6, happy: 0, star: true });
      hold(x, Hn[0], Hn[1], Hn[2], { tilt: grip.tilt, len: grip.len, r: grip.r, h: 150 });
      drips(x, f, Hn[0] + 128, Hn[1] + 210, 2, 1);
      rainFront(x, f, dryUnder(grip.gx, grip.gy, grip.len, grip.r, grip.tilt));
    } },
  // 2 · the bus stop, no umbrella
  { name: 'bus-stop-alone', from: 107, to: 225,
    cam: (u) => ({ cx: lerp(560, 540, u), cy: lerp(990, 940, u), z: lerp(1.0, 1.12, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { kind: 'rainy', sx: 760, sy: 1020, veil: 0.42, lampX: 220 });
      S.busSign(x, 880, 1190, f);
      rainBack(x, f, null, { n: 190, alpha: 0.62 });
      const jx = Math.sin(f * 1.7) * 2.2;
      rose(x, f, { x: 520 + jx, y: 910, s: 1.03, yaw: 0.0, look: [0.1, -0.6], smile: -0.25, brow: 0.7, tear: 0.5, wetHair: true });
      // the schoolbag held over her head with both hands
      const bx = 520 + jx, by = 640;
      arm(x, [[bx - 190, 1130], [bx - 250, 900], [bx - 150, by + 60]], { w: 78, col: '#8f9d6e', sh: '#76855a', cuff: '#6b7a4e', rimc: '#cfe0a8', skin: CAST.roseY.skin, skinSh: CAST.roseY.sh });
      arm(x, [[bx + 190, 1130], [bx + 250, 900], [bx + 150, by + 60]], { w: 78, col: '#8f9d6e', sh: '#76855a', cuff: '#6b7a4e', rimc: '#cfe0a8', skin: CAST.roseY.skin, skinSh: CAST.roseY.sh });
      rr(x, bx - 170, by - 80, 340, 190, 40); fill(x, '#a57d5d'); rr(x, bx - 170, by - 80, 340, 90, [40, 40, 10, 10]); fill(x, '#8d6a4f'); rr(x, bx - 30, by - 10, 60, 50, 12); fill(x, '#e3b75e');
      rr(x, bx - 170, by - 80, 22, 190, 11); fill(x, 'rgba(255,225,190,0.3)');
      drips(x, f, bx - 120, by + 108, 2, 3); drips(x, f, bx + 100, by + 108, 2, 5);
      rainFront(x, f, null);
    } },
  // 3 · he walks in, the umbrella covers her, the rain stops on her
  { name: 'he-holds-it-over-her', from: 225, to: 328,
    cam: (u) => ({ cx: lerp(520, 560, u), cy: 950, z: lerp(1.0, 1.06, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { kind: 'rainy', sx: 760, sy: 1020, veil: 0.42, lampX: 200 });
      S.busSign(x, 940, 1190, f);
      const e = easeOut(seg(u, 0.0, 0.62)), hx = lerp(835, 770, e), hs = lerp(0.64, 0.82, e), hy = lerp(850, 880, e), bob = Math.sin(f * 0.5) * 7 * (1 - e), k = hs / 0.82;
      const tl = lerp(-0.04, -0.2, e), gx = hx - 235 * hs, gy = hy + 125 * hs + bob, dry = dryUnder(gx, gy, 330 * k, 470 * k, tl);
      rainBack(x, f, dry, { n: 190, alpha: 0.6 });
      const wonder = seg(u, 0.45, 0.8);
      rose(x, f, { x: 400, y: 905, s: 0.95, yaw: lerp(0.1, 0.3, e), look: [lerp(-0.2, 0.6, e), lerp(0, -0.4, wonder)], smile: lerp(-0.2, 0.5, wonder), brow: 0.7, tear: lerp(0.3, 0.8, wonder), wetHair: u < 0.7, happy: 0.1 * wonder });
      henry(x, f, { x: hx, y: hy + bob, s: hs, yaw: -0.3, look: [-0.2, 0.1], smile: 0.05, brow: 0.35, wet: { side: 1, amt: seg(u, 0.5, 1) } });
      const h = hold(x, hx, hy + bob, hs, { tilt: tl, len: 330 * k, r: 470 * k, h: 160 * k });
      rainFront(x, f, dryOf(h));
    } },
  // 4 · he didn't say a word
  { name: 'henry-silent', from: 328, to: 385,
    cam: (u) => ({ cx: lerp(560, 540, u), cy: lerp(940, 920, u), z: lerp(1.04, 1.1, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { kind: 'rainy', sx: 200, sy: 1010, veil: 0.4, lampX: 900, seed: 6 });
      const hx = 600, hy = 900, hs = 1.05, g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 340, r: 480, tilt: -0.16 };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 190, alpha: 0.6 });
      henry(x, f, { x: hx, y: hy, s: hs, yaw: -0.18, look: [lerp(-0.4, -0.5, u), 0.05], smile: 0.12, brow: 0.45, wet: { side: 1, amt: 0.6 } });
      hold(x, hx, hy, hs, { tilt: -0.16, len: 340, r: 480 });
      drips(x, f, hx + 150, hy - 150, 2, 2);
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 5 · the bus comes: from her face down to his soaked shoulder
  { name: 'bus-and-the-wet-shoulder', from: 385, to: 506,
    cam: (u) => { const e = ease(seg(u, 0.25, 0.9)); return { cx: lerp(540, 640, e), cy: lerp(950, 1010, e), z: lerp(1.0, 1.15, e) }; },
    draw(x, u, f) {
      street(x, f, { kind: 'rainy', sx: 800, sy: 1020, veil: 0.4, lampX: 1000 });
      const bx = lerp(1500, 170, easeOut(seg(u, 0.0, 0.5)));
      S.bus(x, bx - 450, 1190, 1.0);
      const hx = 740, hy = 900, hs = 0.85, rx = 360, g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 330, r: 470, tilt: -0.22 };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 190, alpha: 0.6 });
      rose(x, f, { x: rx, y: 910, s: 0.88, yaw: 0.3, look: [lerp(-0.7, 0.8, seg(u, 0.3, 0.6)), lerp(0, 0.7, seg(u, 0.4, 0.7))], smile: 0.3, brow: 0.7, tear: 0.7, happy: 0 });
      henry(x, f, { x: hx, y: hy, s: hs, yaw: -0.3, look: [-0.3, 0.1], smile: 0.1, brow: 0.3, wet: { side: 1, amt: 1 } });
      hold(x, hx, hy, hs, { tilt: -0.22, len: 330, r: 470 });
      drips(x, f, hx + 130, hy + 200, 3, 4);
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 6 · he tilted the whole umbrella toward me
  { name: 'tilted-toward-her', from: 506, to: 595,
    cam: (u) => ({ cx: lerp(560, 520, u), cy: lerp(940, 950, u), z: lerp(1.04, 1.1, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { kind: 'rainy', sx: 240, sy: 1020, veil: 0.4, lampX: 960, seed: 8 });
      const tilt = lerp(-0.12, -0.42, easeOut(seg(u, 0.0, 0.45))), hx = 770, hy = 890, hs = 0.85;
      const g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 330, r: 470, tilt };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 200, alpha: 0.62 });
      rose(x, f, { x: 380, y: 905, s: 0.92, yaw: 0.42, look: [0.8, -0.1], smile: 0.35, brow: 0.9, tear: 1, drop: seg(u, 0.4, 1) * 0.9, dropSide: 1, happy: 0 });
      henry(x, f, { x: hx, y: hy, s: hs, yaw: -0.2, look: [-0.5, 0.1], smile: 0.18, brow: 0.2, wet: { side: 1, amt: 1 } });
      hold(x, hx, hy, hs, { tilt, len: 330, r: 470 });
      drips(x, f, hx + 130, hy + 200, 3, 6);
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 7 · our little town in the rain
  { name: 'little-town', from: 595, to: 698,
    cam: (u) => ({ cx: lerp(380, 720, ease(u)), cy: 940, z: lerp(1.0, 1.06, u) }),
    draw(x, u, f) {
      S.sky(x, 'rainy', { sx: 860, sy: 1060, sun: 1.2 });
      ell(x, 200, 1130, 760, 150, '#e6cdb9'); ell(x, 1100, 1140, 800, 130, '#dcc3b1');
      // church with a clock
      rr(x, 480, 600, 120, 540, 4); fill(x, '#d8c4b4'); pg(x, [[470, 600], [540, 380], [610, 600]]); fill(x, '#a98a82'); circ(x, 540, 700, 44, '#f8f0e0'); x.strokeStyle = P.ink; x.lineWidth = 5; x.beginPath(); x.moveTo(540, 700); x.lineTo(540, 672); x.moveTo(540, 700); x.lineTo(560, 706); x.stroke();
      S.houseRow(x, { y0: 1180, seed: 3, s: 1.0, lit: 0.6 });
      S.ground(x, 1180, { kind: 'rainy' });
      for (const lx of [120, 520, 920, 1320]) S.lamp(x, lx, 1230, f, 360);
      veil(x, 0.16);
      rain(x, f / 30, { n: 220, w: 3, alpha: 0.5, len: 80, speed: 2300, seed: 1 });
      // the tiny pair under one red umbrella, walking along the road
      const px = lerp(1240, 120, ease(u)), fy = 1420;
      S.walker(x, { cx: px - 34, fy, h: 190, skin: CAST.henryY.skin, hair: '#3e2f2b', coat: '#58708a', legs: '#4d5560', ph: f * 0.35 });
      S.walker(x, { cx: px + 34, fy, h: 168, skin: CAST.roseY.skin, hair: '#a65b3b', coat: '#8f9d6e', legs: '#6b6a64', ph: f * 0.35 + 1.5, longHair: true, hairLen: 90 });
      umbrella(x, { x: px, y: fy - 214, len: 110, r: 118, h: 56, tilt: 0.1, hook: false });
      puddleRings(x, f / 30, 540, 1500, 1400, 300, 9, 2);
      rain(x, f / 30, { n: 14, w: 8, alpha: 0.2, len: 260, speed: 3300, seed: 9 });
    } },
  // 8 · and somehow Henry was always there: the same Henry, three places in a row
  { name: 'always-there', from: 698, to: 798,
    cam: (u) => ({ cx: lerp(540, 520, u), cy: lerp(950, 930, u), z: lerp(1.0, 1.12, u) }),
    draw(x, u, f) {
      const beat = Math.min(2, Math.floor(u * 3));
      if (beat === 0) { street(x, f, { kind: 'rainy', sx: 220, sy: 1010, veil: 0.36, lampX: 120, seed: 4 }); S.busSign(x, 940, 1190, f); }
      if (beat === 1) { // the school gate: brick wall, iron bars
        S.sky(x, 'rainy', { sx: 880, sy: 1000 }); S.buildings(x, { y0: 1100, seed: 11, hmin: 330, hmax: 560, tone: 0.25 }); S.ground(x, 1150, { kind: 'rainy' });
        x.fillStyle = '#c9a894'; x.fillRect(-500, 760, 2200, 400); x.fillStyle = '#b8947f'; for (let k = 0; k < 14; k++) x.fillRect(-500 + k * 160, 760, 6, 400); for (let k = 0; k < 6; k++) x.fillRect(-500, 790 + k * 64, 2200, 5);
        x.fillStyle = '#6f7d86'; for (let k = 0; k < 26; k++) { x.fillRect(-300 + k * 62, 560, 12, 380); circ(x, -294 + k * 62, 556, 11, '#6f7d86'); } x.fillRect(-500, 600, 2200, 12); x.fillRect(-500, 900, 2200, 12); veil(x, 0.36);
      }
      if (beat === 2) { // her front door: porch light, a number
        S.sky(x, 'rainy', { sx: 200, sy: 1000 }); x.fillStyle = '#d9c0ae'; x.fillRect(-500, 0, 2200, 1200); x.fillStyle = '#c9ad99'; for (let k = 0; k < 20; k++) x.fillRect(-500, k * 70, 2200, 5);
        rr(x, 660, 360, 340, 800, [150, 150, 0, 0]); fill(x, '#8aa39c'); rr(x, 690, 400, 280, 760, [130, 130, 0, 0]); fill(x, '#97b0a9'); circ(x, 930, 800, 16, '#e3b75e');
        circ(x, 830, 480, 42, '#f4e3c3'); x.fillStyle = P.ink; x.font = '800 54px Inter'; x.textAlign = 'center'; x.fillText('7', 830, 500);
        ell(x, 140, 520, 170, 170, 'rgba(255,224,160,0.28)'); circ(x, 140, 520, 34, '#fff0c4'); rr(x, 128, 540, 24, 80, 6); fill(x, '#7f8b92');
        x.fillStyle = '#c8b6aa'; x.fillRect(-500, 1160, 2200, 900); veil(x, 0.3);
      }
      const hx = 560, hy = 900, hs = 1.0, g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 330, r: 480, tilt: -0.05 };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 190, alpha: 0.58 });
      henry(x, f, { x: hx, y: hy, s: hs, yaw: 0, look: [0, 0.05], smile: 0.72, happy: 0.08, brow: 0.15, wet: { side: 1, amt: 0.5 } });
      hold(x, hx, hy, hs, { tilt: -0.05, len: 330, r: 480 });
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 9 · we got married with nothing
  { name: 'married-with-nothing', from: 798, to: 841,
    cam: (u) => ({ cx: 540, cy: 940, z: lerp(1.0, 1.06, u) }),
    draw(x, u, f) {
      S.sky(x, 'gold', { sx: 880, sy: 880 }); x.fillStyle = '#ecdcc8'; x.fillRect(-500, 520, 2200, 700);
      for (const px of [60, 330, 750, 1020]) { rr(x, px - 46, 360, 92, 880, 10); fill(x, '#f3e8d6'); x.fillStyle = '#ddcdb8'; x.fillRect(px + 14, 360, 32, 880); rr(x, px - 66, 330, 132, 44, 8); fill(x, '#e5d6c0'); }
      x.fillStyle = '#e2d3be'; for (let k = 0; k < 5; k++) x.fillRect(-500, 1180 + k * 70, 2200, 52 - k * 4); x.fillStyle = '#cfbea8'; x.fillRect(-500, 1232, 2200, 8);
      veil(x, 0.12);
      rain(x, f / 30, { n: 80, w: 3, alpha: 0.28, len: 70, speed: 2100, seed: 2 });
      rose(x, f, { x: 380, y: 870, s: 0.8, yaw: 0.3, look: [0.5, 0], smile: 1, happy: 0.7, brow: 0.3, tear: 0.4 });
      henry(x, f, { x: 700, y: 860, s: 0.8, yaw: -0.3, look: [-0.5, 0], smile: 1, happy: 0.7, brow: 0.2 });
      // three small flowers in her hand, the closed red umbrella in his
      x.save(); x.strokeStyle = '#7a9a6a'; x.lineWidth = 9; x.lineCap = 'round'; for (const [dx, dy] of [[-26, -60], [0, -84], [28, -58]]) { x.beginPath(); x.moveTo(470, 1130); x.lineTo(470 + dx, 1130 + dy); x.stroke(); circ(x, 470 + dx, 1130 + dy - 8, 17, '#fffaf0'); circ(x, 470 + dx, 1130 + dy - 8, 7, '#e8c36a'); } x.restore();
      ell(x, 470, 1146, 40, 30, CAST.roseY.skin);
      S.closedUmbrella(x, 900, 1120, Math.PI + 0.22, 430); ell(x, 900, 1118, 36, 28, CAST.henryY.skin);
      for (let i = 0; i < 16; i++) { const t = (f * 1.0 + i * 13) % 70, px = 140 + rnd(i) * 800 + Math.sin(t / 9 + i) * 30, py = 300 + t * 12; circ(x, px, py, 7, rnd(i + 3) < 0.5 ? '#fffaf0' : '#f6dfd3'); }
    } },
  // 10 · one small room, one bed, one umbrella: a pan across the room
  { name: 'room-bed-umbrella', from: 841, to: 968,
    cam: (u, f) => { const a = ease(seg(f, 876, 912)), b = ease(seg(f, 912, 962)); const d = seg(f, 841, 880); return { cx: lerp(lerp(lerp(440, 520, d), 1180, a), 1990, b), cy: lerp(1060, 800, b), z: lerp(lerp(1.0, 1.03, d), 1.3, b) }; },
    draw(x, u, f) {
      S.room(x, f, () => S.closedUmbrella(x, 2055, 1005, Math.PI, 520));
      // drops off the tip into a small puddle
      for (let i = 0; i < 2; i++) { const k = ((f + i * 19) % 38) / 38, y = 1000 + k * k * 340; x.fillStyle = 'rgba(190,225,245,0.9)'; x.beginPath(); x.ellipse(2052 - 4, y, 6, 6 + k * 9, 0, 0, 7); x.fill(); }
      veil(x, 0.06, '255,236,200');
    } },
  // 11 · every time it rained, he held it over me
  { name: 'walking-under-it', from: 968, to: 1050,
    cam: (u) => ({ cx: 540, cy: 950, z: lerp(1.0, 1.08, u) }),
    draw(x, u, f) {
      const sh = -f * 5;
      S.sky(x, 'gold', { sx: 880, sy: 1010 }); x.save(); x.translate(sh * 0.5, 0); S.buildings(x, { y0: 1150, seed: 9, hmin: 380, hmax: 760, tone: 0.2, lit: 0.55, x0: -1400, x1: 3000 }); x.restore();
      x.save(); x.translate(sh, 0); S.ground(x, 1150, { kind: 'gold' }); for (let i = 0; i < 6; i++) S.lamp(x, 200 + i * 640, 1190, f, 520); x.restore(); veil(x, 0.32);
      const bob = Math.sin(f * 0.46) * 9, sway = Math.sin(f * 0.23) * 0.012, hx = 720, hy = 880 + bob, hs = 0.84, tilt = -0.24;
      const g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 330, r: 480, tilt };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 190, alpha: 0.58 });
      rose(x, f, { x: 400, y: 905 + bob * 0.8, s: 0.9, yaw: 0.2, look: [0.5, 0], smile: 0.6, happy: 0.15, brow: 0.3, tilt: 0.03 + sway });
      henry(x, f, { x: hx, y: hy, s: hs, yaw: -0.2, look: [-0.5, 0.05], smile: 0.4, brow: 0.2, wet: { side: 1, amt: 1 }, tilt: sway });
      hold(x, hx, hy, hs, { tilt, len: 330, r: 480 });
      drips(x, f, hx + 130, hy + 200, 3, 7);
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 12 · and every time his shoulder got wet
  { name: 'the-wet-shoulder', from: 1050, to: 1144,
    cam: (u) => { const e = ease(u); return { cx: lerp(560, 660, e), cy: lerp(930, 1010, e), z: lerp(1.04, 1.24, e) }; },
    draw(x, u, f) {
      street(x, f, { kind: 'gold', sx: 220, sy: 1010, veil: 0.34, lampX: 960, seed: 12 });
      const hx = 560, hy = 860, hs = 1.08, tilt = -0.3, g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 350, r: 480, tilt };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 200, alpha: 0.6 });
      const turn = seg(u, 0.55, 0.95);
      henry(x, f, { x: hx, y: hy, s: hs, yaw: lerp(-0.1, -0.5, turn), look: [lerp(0.2, -0.8, turn), lerp(0.5, 0, turn)], smile: lerp(0.15, 0.55, turn), brow: 0.2, wet: { side: 1, amt: lerp(0.5, 1, ease(seg(u, 0, 0.6))) } });
      hold(x, hx, hy, hs, { tilt, len: 350, r: 480 });
      drips(x, f, hx + 140, hy + 215, 3, 9);
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 13 · "Henry, you're getting soaked."
  { name: 'rose-laughs', from: 1144, to: 1216,
    cam: (u) => ({ cx: lerp(540, 520, u), cy: lerp(940, 930, u), z: lerp(1.0, 1.08, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { kind: 'gold', sx: 860, sy: 1010, veil: 0.34, lampX: 150, seed: 14 });
      const g = { gx: 1090, gy: 2100, len: 1500, r: 520, tilt: -0.1, hook: false };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
      const talk = f <= 1194, L = talk ? 0.35 : 0.55 + 0.45 * Math.sin(f * 0.8);
      rose(x, f, { x: 520, y: 880, s: 1.12, yaw: -0.1, look: [0.5, 0], smile: 0.95, happy: 0.7, brow: 0.35, tear: 0.35, laugh: talk ? 0 : L, mouth: talk ? mouthAt(f, 1144, 1194) : 'A', tilt: 0.03 * Math.sin(f * 0.5) });
      umbrella(x, { x: g.gx, y: g.gy, len: g.len, r: g.r, h: 150, tilt: g.tilt, hook: false });
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 14 · "I don't mind."
  { name: 'henry-does-not-mind', from: 1216, to: 1270,
    cam: (u) => ({ cx: lerp(560, 540, u), cy: lerp(950, 935, u), z: lerp(1.0, 1.07, ease(u)) }),
    draw(x, u, f) {
      street(x, f, { kind: 'gold', sx: 220, sy: 1010, veil: 0.34, lampX: 930, seed: 15 });
      const hx = 560, hy = 880, hs = 1.12, tilt = -0.34, g = { gx: hx - 235 * hs, gy: hy + 125 * hs, len: 350, r: 480, tilt };
      rainBack(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt), { n: 200, alpha: 0.6 });
      henry(x, f, { x: hx, y: hy, s: hs, yaw: -0.12, look: [-0.5, 0.05], smile: 0.8, happy: 0.35, brow: 0.1, mouth: mouthAt(f, 1216, 1249), wet: { side: 1, amt: 1 } });
      hold(x, hx, hy, hs, { tilt, len: 350, r: 480 });
      drips(x, f, hx + 150, hy + 235, 3, 11);
      rainFront(x, f, dryUnder(g.gx, g.gy, g.len, g.r, g.tilt));
    } },
  // 15 · fifty years went by just like that: they walk away, the seasons change, they grey
  { name: 'fifty-years', from: 1270, to: 1366,
    cam: (u) => ({ cx: 540, cy: lerp(1090, 960, ease(u)), z: lerp(1.25, 1.0, ease(u)) }),
    draw(x, u, f) {
      const ss = u * 4, season = Math.min(3, Math.floor(ss)), sc = [['#eab7bd', '#dc9fa8'], ['#93b07f', '#7d9c6c'], ['#d8a05c', '#c48846'], ['#eee7df', '#e0d8ce']][season];
      S.sky(x, season === 3 ? 'grey' : 'gold', { sx: 540, sy: 900, sun: 0.9 });
      ell(x, 540, 930, 900, 120, '#e6d0bf');
      // the road to the vanishing point, trees along it
      const VPx = 540, VPy = 900;
      pg(x, [[VPx - 40, VPy], [VPx + 40, VPy], [W + 600, 2100], [-600, 2100]]); fill(x, season === 3 ? '#c5c2be' : '#c8b6aa');
      pg(x, [[VPx - 40, VPy], [-400, VPy], [-900, 2100], [-600, 2100]]); fill(x, season === 3 ? '#e4e2de' : '#e6d6c2'); pg(x, [[VPx + 40, VPy], [W + 400, VPy], [W + 900, 2100], [W + 600, 2100]]); fill(x, season === 3 ? '#e4e2de' : '#e6d6c2');
      for (let k = 0; k < 6; k++) { const d = 1 - k / 6.5, ty = VPy + (2100 - VPy) * d * d * d * 0.9, sz = 90 + 520 * d * d; for (const sd of [-1, 1]) S.tree(x, VPx + sd * (90 + 700 * d * d * d + 260 * d), VPy + (ty - VPy), sz * 1.0, sc[0], sc[1], season === 3 ? 0.75 : 0); }
      veil(x, 0.16);
      rain(x, f / 30, { n: 190, w: 3, alpha: 0.5, len: 80, speed: 2300, seed: 1 });
      // the pair, from behind, walking away under the red umbrella
      const wp = seg(u, 0, 1), cy = lerp(1560, 1230, wp), hh = lerp(640, 400, wp);
      const age = ease(seg(u, 0.18, 0.78)), hairH = mix('#3e2f2b', '#f1ede7', age), hairR = mix('#a65b3b', '#e2dcd7', age);
      S.walker(x, { cx: 540 - hh * 0.12, fy: cy, h: hh, skin: CAST.henryY.skin, hair: hairH, coat: mix('#58708a', '#7f9488', age), legs: '#4d5560', ph: f * 0.33, back: true });
      S.walker(x, { cx: 540 + hh * 0.13, fy: cy, h: hh * 0.9, skin: CAST.roseY.skin, hair: hairR, coat: mix('#8f9d6e', '#d1a64e', age), legs: '#6b6a64', ph: f * 0.33 + 1.4, back: true, longHair: true, hairLen: 90 });
      umbrella(x, { x: 540 - hh * 0.04, y: cy - hh * 0.72, len: hh * 0.38, r: hh * 0.52, h: hh * 0.24, tilt: 0.1, hook: false });
      puddleRings(x, f / 30, 540, 1700, 1000, 400, 9, 3);
    } },
  // 16 · one rainy morning, a doctor's office
  { name: 'doctors-office', from: 1366, to: 1475,
    cam: (u) => ({ cx: lerp(560, 540, u), cy: lerp(920, 900, u), z: lerp(1.0, 1.13, ease(u)) }),
    draw(x, u, f) {
      S.office(x, f, { shelf: true });
      veil(x, 0.1, '240,238,232');
      const pr = 0.012 * Math.sin(f / 29);
      for (const [cx0, cw] of [[90, 500], [500, 520]]) { rr(x, cx0, 950, cw, 1000, 46); fill(x, '#b99d82'); rr(x, cx0, 950, cw, 44, 22); fill(x, '#d0b79c'); }
      rose(x, f, { cast: 'roseO', x: 330, y: 840, s: 0.8, yaw: 0.2, look: [0.3, 0], smile: 0.05, brow: 0.7, tear: 0.4 });
      henry(x, f, { cast: 'henryO', x: 750, y: 840, s: 0.8, yaw: -0.2, look: [-0.3, 0], smile: 0.3, brow: 0.3 });
      // the joined hands (his over hers) low between them, the red umbrella against his chair
      ell(x, 540, 1150, 74, 44, CAST.roseO.sh); ell(x, 528, 1136, 66, 38, CAST.roseO.skin); ell(x, 566, 1128, 54, 32, CAST.henryO.skin); ell(x, 580, 1140, 40, 18, CAST.henryO.sh);
      S.closedUmbrella(x, 972, 962, Math.PI + 0.06, 600);
      rain(x, f / 30, { n: 0 });
    } },
  // 17-20 · the doctor
  ...[['doctor-looks-at-henry', 1475, 1526], ['doctor-looks-at-rose', 1526, 1562], ['doctor-breathes', 1562, 1620], ['doctor-sorry', 1620, 1656]].map(([name, a, b]) => ({
    name, from: a, to: b,
    cam: (u, f) => (f < 1526 ? { cx: lerp(520, 540, u), cy: 930, z: lerp(0.98, 1.06, u) } : f < 1562 ? { cx: lerp(590, 570, u), cy: 925, z: lerp(1.12, 1.18, u) } : f < 1620 ? { cx: 540, cy: lerp(980, 960, u), z: lerp(0.94, 0.99, u) } : { cx: lerp(540, 550, u), cy: lerp(930, 900, u), z: lerp(1.14, 1.26, ease(u)) }),
    draw(x, u, f) {
      S.office(x, f, { shelf: false }); veil(x, 0.1, '240,238,232');
      const toH = 1 - seg(f, 1520, 1534) * 1, toR = seg(f, 1526, 1540), br = seg(f, 1562, 1596) * (1 - seg(f, 1596, 1622));
      const lookX = lerp(0.85, -0.85, seg(f, 1528, 1540)) * (f < 1560 ? 1 : 0) + (f >= 1560 ? lerp(-0.85, 0, seg(f, 1560, 1578)) : 0);
      const yaw = f < 1560 ? lerp(0.25, -0.25, seg(f, 1528, 1542)) : lerp(-0.25, 0, seg(f, 1560, 1578));
      const sorry = f >= 1620;
      person(x, 'doc', { who: 'doctor', x: 540, y: 850 - br * 8, s: 1.13, yaw, look: [lookX, f >= 1596 ? lerp(0, 0.6, seg(f, 1600, 1630)) : 0], smile: sorry ? -0.5 : -0.2, brow: sorry ? 1 : 0.5, open: blink(f, 5) * (br > 0 ? 1 - 0.45 * br : 1) * (sorry ? 0.8 : 1), tear: sorry ? 0.8 : 0.2, mouth: mouthAt(f, 1620, 1647), breathe: br * 1.6, tilt: 0.01 * Math.sin(f / 33) + (sorry ? 0.03 : 0), laugh: 0 });
    } })),
];

export const frames = 1684;
const END = 1656;
function endCard(x, f) {
  const a = Math.min(1, (f - END) / 3);
  x.save(); x.globalAlpha = a; x.fillStyle = '#fbf0e0'; x.fillRect(0, 0, W, H); x.fillStyle = '#f6e3cb'; x.fillRect(0, 1180, W, 740);
  x.fillStyle = P.text; x.font = '900 190px "Inter Display", Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; try { x.letterSpacing = '-5px'; } catch (e) {}
  x.fillText('PART 2', W / 2, 860);
  // a drawn pointing hand (no emoji font needed on any PC): fist, index finger out to the right, thumb on top, ink cuff
  const hx = 400 + Math.sin((f - END) * 0.5) * 10, hy = 1090; x.translate(hx, hy); x.scale(1.5, 1.5);
  rr(x, -150, -76, 64, 160, 14); fill(x, '#3d4f63'); rr(x, -96, -84, 190, 168, 52); fill(x, '#f4cdae'); rr(x, 10, -44, 240, 56, 28); fill(x, '#f4cdae'); rr(x, -30, 18, 140, 34, 17); fill(x, '#e0a98a'); rr(x, -30, 52, 120, 30, 15); fill(x, '#e0a98a');
  rr(x, -50, -110, 110, 50, 25); fill(x, '#f4cdae'); rr(x, 10, 6, 200, 12, 6); fill(x, 'rgba(224,169,138,0.6)');
  x.restore();
  const M = meta(); if (M) M.endcard = true;
}
export default {
  frames, shots,
  draw(x, f) {
    const sh = shots.find((s) => f >= s.from && f < s.to) || shots[shots.length - 1], u = (f - sh.from) / (sh.to - sh.from);
    if (f >= END) { endCard(x, f); return; }
    const c = sh.cam(u, f);
    x.save(); x.translate(W / 2, H / 2); x.rotate(c.r || 0); x.scale(c.z, c.z); x.translate(-c.cx, -c.cy);
    sh.draw(x, u, f);
    x.restore();
    if (f < 107) premise(x, ['He held the', '*umbrella* over me', 'for 50 years.'], { alpha: 1 - seg(f, 94, 106) });
  },
};
