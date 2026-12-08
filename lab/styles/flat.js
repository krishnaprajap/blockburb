// CLEAN 3: Flat 2D vector. Limited muted palette, cel shading, one motivated light (the phone), subtle grain.
// Niche: "what if" / science / body / survival stories (I stopped sleeping, I ate only X, 1000 days in...).
export default async function (C) {
  const { W, H } = C, K = 2;
  await document.fonts.load('800 60px "Inter Display"'); await document.fonts.load('700 40px Inter');
  // smooth closed shape through points (quadratic through midpoints)
  const sm = (x, p) => { x.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(p[p.length - 1], p[0]); x.moveTo(...s); for (let i = 0; i < p.length; i++) { const n = p[(i + 1) % p.length], q = m(p[i], n); x.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]); } x.closePath(); };
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const fill = (x, c) => { x.fillStyle = c; x.fill(); };
  const hx = 522, hy = 792; // head centre
  const NIGHT = { wall: '#232c42', wall2: '#1b2234', skin: '#a3857e', skinSh: '#87696b', hair: '#221d2b', shirt: '#5d6176', shirtSh: '#4a4c60', blanket: '#3d5467', blanketSh: '#2f4255', blanketHi: '#4b6377', sheet: '#5a6a82', pillow: '#4f5b74', pillowSh: '#434e66', head: '#2c2839', headSh: '#241f30', white: '#cfd4de', bags: '#5b4b69', lip: '#7d5f63', stand: '#2f2b40', standTop: '#3b3650' };
  const LIT = { ...NIGHT, skin: '#f1c2a2', skinSh: '#d79c83', hair: '#46332e', shirt: '#c8a36c', shirtSh: '#a9844f', blanket: '#6d8b96', blanketSh: '#56717d', blanketHi: '#85a3aa', sheet: '#d8dbe0', pillow: '#c4c9d3', pillowSh: '#a9afbb', head: '#5a4a50', headSh: '#4a3d44', white: '#fdf6ec', bags: '#9c7389', lip: '#b77367' };
  function scene(x, P) {
    // wall + moonlight patch from the window
    let g = x.createLinearGradient(0, 0, 0, 1700); g.addColorStop(0, '#1d2538'); g.addColorStop(1, P.wall); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(150,175,225,0.10)'; x.beginPath(); x.moveTo(660, 410); x.lineTo(1000, 410); x.lineTo(700, 1400); x.lineTo(280, 1400); x.closePath(); x.fill();
    // window: night sky, moon, city
    rr(x, 652, 392, 360, 430, 18); fill(x, '#3a445e');
    x.save(); rr(x, 672, 412, 320, 390, 10); x.clip();
    g = x.createLinearGradient(0, 412, 0, 802); g.addColorStop(0, '#2b3756'); g.addColorStop(1, '#4b5c80'); x.fillStyle = g; x.fillRect(672, 412, 320, 390);
    g = x.createRadialGradient(900, 500, 10, 900, 500, 120); g.addColorStop(0, 'rgba(250,240,205,0.35)'); g.addColorStop(1, 'rgba(250,240,205,0)'); x.fillStyle = g; x.fillRect(672, 412, 320, 390);
    x.fillStyle = '#efe5c6'; x.beginPath(); x.arc(900, 500, 38, 0, 7); x.fill();
    const q = C.rng(3); x.fillStyle = 'rgba(255,250,230,0.7)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(680 + q() * 300, 420 + q() * 180, 1.5 + q() * 1.5, 0, 7); x.fill(); }
    [[672, 690, 70, 140], [738, 640, 60, 190], [796, 700, 84, 130], [878, 660, 58, 170], [934, 715, 70, 120]].forEach(([a, b, w, h]) => { x.fillStyle = '#1c2438'; x.fillRect(a, b, w, h); for (let i = 0; i < 8; i++) if (q() < 0.4) { x.fillStyle = 'rgba(236,200,138,0.85)'; x.fillRect(a + 10 + (i % 3) * 18, b + 16 + Math.floor(i / 3) * 26, 9, 12); } });
    x.restore();
    x.fillStyle = '#3a445e'; x.fillRect(828, 412, 10, 390); x.fillRect(672, 600, 320, 10);
    rr(x, 640, 812, 384, 22, 8); fill(x, '#424d69');
    // wall calendar: DAY 11 of 30
    x.save(); x.translate(232, 600); x.rotate(-0.03);
    rr(x, -150, -170, 300, 350, 12); fill(x, 'rgba(0,0,0,0.25)'); rr(x, -156, -178, 300, 350, 12); fill(x, '#c7cdd9');
    x.save(); rr(x, -156, -178, 300, 350, 12); x.clip(); x.fillStyle = '#b9675a'; x.fillRect(-156, -178, 300, 104); x.restore();
    x.fillStyle = '#5e6a82'; x.beginPath(); x.arc(-6, -192, 9, 0, 7); x.fill();
    x.fillStyle = '#f6efe2'; x.font = '800 66px "Inter Display"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DAY 11', -6, -124);
    for (let d = 0; d < 30; d++) { const c = d % 6, r = Math.floor(d / 6), cx = -128 + c * 45, cy = -38 + r * 42;
      x.fillStyle = '#4a5368'; x.font = '700 19px Inter'; x.fillText(String(d + 1), cx, cy);
      if (d < 10) { x.strokeStyle = '#c4574a'; x.lineWidth = 4.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 13, cy - 13); x.lineTo(cx + 13, cy + 13); x.moveTo(cx + 13, cy - 13); x.lineTo(cx - 13, cy + 13); x.stroke(); }
      if (d === 10) { x.strokeStyle = '#c4574a'; x.lineWidth = 4; x.beginPath(); x.ellipse(cx, cy, 20, 17, 0, 0, 7); x.stroke(); } }
    x.restore();
    // headboard + pillows
    rr(x, 168, 905, 704, 440, [70, 70, 0, 0]); fill(x, P.head); rr(x, 168, 905, 704, 440, [70, 70, 0, 0]); x.save(); x.clip(); x.fillStyle = P.headSh; x.fillRect(168, 905, 60, 440); x.restore();
    sm(x, [[205, 1000], [480, 985], [500, 1090], [478, 1190], [210, 1200], [190, 1100]]); fill(x, P.pillow);
    sm(x, [[560, 985], [835, 1000], [850, 1100], [830, 1200], [562, 1190], [540, 1090]]); fill(x, P.pillow);
    sm(x, [[205, 1150], [478, 1150], [478, 1190], [210, 1200]]); fill(x, P.pillowSh); sm(x, [[562, 1150], [830, 1150], [830, 1200], [562, 1190]]); fill(x, P.pillowSh);
    // nightstands: clock (left), coffee mugs (right)
    for (const [a, top] of [[24, 1170], [880, 1170]]) { rr(x, a, top, 176, 400, 10); fill(x, P.stand); rr(x, a - 6, top - 16, 188, 26, 8); fill(x, P.standTop); rr(x, a + 22, top + 60, 132, 120, 8); fill(x, 'rgba(255,255,255,0.05)'); x.fillStyle = '#4a4561'; x.beginPath(); x.arc(a + 88, top + 120, 7, 0, 7); x.fill(); }
    rr(x, 40, 1066, 144, 92, 18); fill(x, '#2a2738'); rr(x, 54, 1080, 116, 64, 10); fill(x, '#1a1722');
    x.save(); x.shadowColor = 'rgba(255,128,100,0.9)'; x.shadowBlur = 16; x.fillStyle = '#ff9a7c'; x.font = '800 46px "Inter Display"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('3:47', 112, 1114); x.restore();
    [[895, 1094, '#7d93a2'], [958, 1100, '#a88673'], [1012, 1098, '#8b977a'], [925, 1030, '#9c88a8'], [985, 1036, '#7d93a2']].forEach(([a, b, c]) => { rr(x, a, b, 50, 58, [6, 6, 12, 12]); fill(x, c); x.strokeStyle = c; x.lineWidth = 8; x.beginPath(); x.arc(a + 50, b + 26, 12, -1.3, 1.3); x.stroke(); x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(a + 34, b, 16, 58); });
    // the guy: torso, arms, head
    sm(x, [[392, 930], [520, 905], [652, 930], [668, 1060], [650, 1250], [400, 1250], [376, 1060]]); fill(x, P.shirt);
    sm(x, [[392, 930], [430, 925], [420, 1060], [430, 1250], [400, 1250], [376, 1060]]); fill(x, P.shirtSh);
    x.fillStyle = P.skinSh; x.fillRect(hx - 28, 868, 56, 52);
    x.lineCap = 'round'; x.lineJoin = 'round';
    for (const s of [-1, 1]) { x.strokeStyle = P.skin; x.lineWidth = 46; x.beginPath(); x.moveTo(hx + s * 124, 990); x.lineTo(hx + s * 146, 1112); x.lineTo(hx + s * 64, 1080); x.stroke();
      x.strokeStyle = P.skinSh; x.lineWidth = 12; x.beginPath(); x.moveTo(hx + s * 150, 1080); x.lineTo(hx + s * 160, 1112); x.stroke();
      x.strokeStyle = P.shirt; x.lineWidth = 66; x.beginPath(); x.moveTo(hx + s * 116, 952); x.lineTo(hx + s * 130, 1018); x.stroke(); }
    // phone (back to us) held in both hands
    rr(x, hx - 40, 1000, 80, 136, 16); fill(x, '#1d2028'); rr(x, hx - 30, 1012, 26, 34, 8); fill(x, '#2d313c');
    for (const s of [-1, 1]) { sm(x, [[hx + s * 34, 1050], [hx + s * 70, 1046], [hx + s * 76, 1092], [hx + s * 44, 1104]]); fill(x, P.skin); }
    // head
    for (const s of [-1, 1]) { x.beginPath(); x.ellipse(hx + s * 100, hy + 14, 20, 28, 0, 0, 7); fill(x, P.skinSh); }
    sm(x, [[hx, hy - 118], [hx + 86, hy - 96], [hx + 104, hy - 10], [hx + 90, hy + 70], [hx + 40, hy + 108], [hx - 40, hy + 108], [hx - 90, hy + 70], [hx - 104, hy - 10], [hx - 86, hy - 96]]); fill(x, P.skin);
    sm(x, [[hx - 104, hy - 10], [hx - 80, hy - 10], [hx - 66, hy + 70], [hx - 30, hy + 106], [hx - 40, hy + 108], [hx - 90, hy + 70]]); fill(x, P.skinSh);
    // messy hair (tufts)
    const tufts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (1.04 + i / 16 * 0.92), rr2 = i % 2 ? 128 : 104 + (i % 4) * 6; tufts.push([hx + Math.cos(a) * rr2 * 1.02, hy - 26 + Math.sin(a) * rr2]); }
    tufts.push([hx + 100, hy - 20], [hx + 70, hy - 56], [hx + 20, hy - 64], [hx - 30, hy - 58], [hx - 78, hy - 52], [hx - 102, hy - 18]);
    sm(x, tufts); fill(x, P.hair);
    // face: huge tired eyes, tiny pupils, bags, raised brows, flat mouth
    for (const s of [-1, 1]) { const ex = hx + s * 42, ey = hy + 6;
      x.strokeStyle = P.bags; x.lineWidth = 7; x.beginPath(); x.arc(ex, ey + 6, 40, 0.35 * Math.PI, 0.65 * Math.PI); x.stroke(); x.lineWidth = 5; x.beginPath(); x.arc(ex, ey + 4, 48, 0.38 * Math.PI, 0.62 * Math.PI); x.stroke();
      x.beginPath(); x.ellipse(ex, ey, 29, 33, 0, 0, 7); fill(x, P.white);
      x.strokeStyle = 'rgba(214,96,86,0.55)'; x.lineWidth = 2.2; [[-26, 6, -12, 4], [-24, -10, -12, -4], [26, 10, 13, 5]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(ex + a * s, ey + b); x.lineTo(ex + c * s, ey + d); x.stroke(); });
      x.fillStyle = '#1b1820'; x.beginPath(); x.arc(ex + s * 3, ey + 14, 6.5, 0, 7); x.fill();
      x.strokeStyle = P.hair; x.lineWidth = 9; x.beginPath(); x.arc(ex, ey - 4, 44, 1.22 * Math.PI, 1.72 * Math.PI); x.stroke(); }
    x.strokeStyle = P.skinSh; x.lineWidth = 7; x.beginPath(); x.moveTo(hx + 4, hy + 30); x.quadraticCurveTo(hx + 16, hy + 46, hx + 2, hy + 52); x.stroke();
    x.strokeStyle = P.lip; x.lineWidth = 7; x.beginPath(); x.moveTo(hx - 22, hy + 78); x.bezierCurveTo(hx - 8, hy + 72, hx + 8, hy + 84, hx + 22, hy + 76); x.stroke();
    // blanket over the legs (knees up), folded sheet edge
    sm(x, [[150, 1262], [400, 1225], [470, 1190], [560, 1196], [660, 1236], [900, 1262], [960, 1560], [970, 1760], [70, 1760], [80, 1560]]); fill(x, P.blanket);
    sm(x, [[150, 1262], [400, 1225], [470, 1190], [560, 1196], [660, 1236], [900, 1262], [905, 1300], [660, 1284], [560, 1250], [470, 1246], [400, 1276], [150, 1300]]); fill(x, P.sheet);
    sm(x, [[80, 1400], [210, 1330], [250, 1560], [180, 1760], [70, 1760]]); fill(x, P.blanketSh);
    sm(x, [[840, 1330], [900, 1300], [965, 1560], [970, 1760], [880, 1760]]); fill(x, P.blanketSh);
    x.strokeStyle = P.blanketSh; x.lineCap = 'round'; x.lineWidth = 10; [[[330, 1330], [300, 1480], [340, 1640]], [[700, 1330], [740, 1470], [700, 1630]], [[520, 1420], [500, 1540], [530, 1660]]].forEach(([a, b, c]) => { x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(...b, ...c); x.stroke(); });
    x.strokeStyle = P.blanketHi; x.lineWidth = 8; [[[350, 1340], [322, 1480], [362, 1630]], [[720, 1340], [760, 1470], [722, 1620]]].forEach(([a, b, c]) => { x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(...b, ...c); x.stroke(); });
    x.fillStyle = '#1a1f2e'; x.fillRect(0, 1780, W, H - 1780);
    rr(x, 40, 1660, 1000, 150, [40, 40, 10, 10]); fill(x, P.head); rr(x, 40, 1660, 1000, 26, [40, 40, 0, 0]); fill(x, 'rgba(255,255,255,0.06)');
  }
  const night = C.cv(W * K, H * K, (x) => { x.scale(K, K); scene(x, NIGHT); });
  const lit = C.cv(W * K, H * K, (x) => { x.scale(K, K); scene(x, LIT);
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in';
    const g = x.createRadialGradient(hx * K, 1060 * K, 20 * K, hx * K, 1010 * K, 430 * K); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W * K, H * K); });
  const out = C.cv(W * K, H * K, (x) => { x.drawImage(night, 0, 0); x.drawImage(lit, 0, 0);
    x.save(); x.scale(K, K); x.globalCompositeOperation = 'screen'; let cg = x.createLinearGradient(0, 1000, 0, 800); cg.addColorStop(0, 'rgba(255,236,200,0.16)'); cg.addColorStop(1, 'rgba(255,236,200,0)'); x.fillStyle = cg; x.beginPath(); x.moveTo(hx - 36, 1004); x.lineTo(hx + 36, 1004); x.lineTo(hx + 120, 780); x.lineTo(hx - 120, 780); x.closePath(); x.fill(); x.restore();
    x.globalCompositeOperation = 'screen'; const g = x.createRadialGradient(hx * K, 990 * K, 10, hx * K, 990 * K, 260 * K); g.addColorStop(0, 'rgba(255,236,205,0.22)'); g.addColorStop(1, 'rgba(255,236,205,0)'); x.fillStyle = g; x.fillRect(0, 0, W * K, H * K);
    const c = x.createRadialGradient(112 * K, 1112 * K, 10, 112 * K, 1112 * K, 160 * K); c.addColorStop(0, 'rgba(255,120,95,0.22)'); c.addColorStop(1, 'rgba(255,120,95,0)'); x.fillStyle = c; x.fillRect(0, 0, W * K, H * K); });
  return { canvas: out, hook: ['I STOPPED SLEEPING', 'FOR *30 DAYS*'], clean: { y: 0.085, size: 100, color: '#f4efe6', accent: '#ff9a7c', shadow: 'rgba(8,10,20,0.6)' }, grain: 0.05, vignette: 0.35 };
}
