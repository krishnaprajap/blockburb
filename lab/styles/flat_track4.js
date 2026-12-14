// FLAT 2D VECTOR: "Track Four" (owner's script, 14 Dec 2026), frame 0. Flat shapes, two-tone cel shading, NO outlines, a limited sunset palette.
// "Every year on June 3rd... an old man buys two tickets for the 6 PM train. And never gets on."
// Walter close + centred, two red tickets (the one saturated red), the 6 PM train pulling away behind him, the board + the clock carry the words.
export default async function (C) {
  const { W, H } = C, K = 2;
  await document.fonts.load('800 60px "Inter Display"'); await document.fonts.load('700 40px Inter');
  const sm = (x, p) => { x.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(p[p.length - 1], p[0]); x.moveTo(...s); for (let i = 0; i < p.length; i++) { const n = p[(i + 1) % p.length], q = m(p[i], n); x.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]); } x.closePath(); };
  const pg = (x, p) => { x.beginPath(); x.moveTo(...p[0]); p.forEach((v) => x.lineTo(...v)); x.closePath(); };
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const fill = (x, c) => { x.fillStyle = c; x.fill(); };
  const P = { sky0: '#f6b08a', sky1: '#f3c9a0', sky2: '#e9d6bd', far: '#c99a8e', far2: '#b98a84', canopy: '#2f4b55', canopySh: '#26404a', post: '#35535e', plat: '#d9c3a8', platSh: '#c4ab90', edge: '#f2d27a', rail: '#7d6a66', bed: '#a58f86',
    train: '#5f8a8b', trainSh: '#4c7273', trainWin: '#f7d8a8', coat: '#8a6a4a', coatSh: '#6f5339', coatHi: '#a07e5a', cap: '#5a5552', capSh: '#4a4542', skin: '#efc19e', skinSh: '#d9a27f', white: '#f6efe6', whiteSh: '#ddd3c8', tie: '#2f3a45', shirt: '#eae3d6',
    red: '#d8453a', redSh: '#b5342c', ink: '#2a2a33', board: '#2f4b55', boardTx: '#fbeedd', shadow: 'rgba(70,40,40,0.18)' };
  const page = C.cv(W * K, H * K, (x) => {
    x.scale(K, K); x.lineCap = 'round'; x.lineJoin = 'round';
    // ---- sky: flat sunset bands + a low sun behind the far end of the station
    [[0, P.sky0], [520, P.sky1], [820, P.sky2]].forEach(([y, c], i, a) => { x.fillStyle = c; x.fillRect(0, y, W, (a[i + 1] ? a[i + 1][0] : H) - y); });
    x.fillStyle = '#fbe3b6'; x.beginPath(); x.arc(220, 880, 120, 0, 7); x.fill(); x.fillStyle = '#fff0cf'; x.beginPath(); x.arc(220, 880, 80, 0, 7); x.fill();
    // far city, flat
    [[0, 820, 120, 160], [110, 780, 90, 200], [190, 840, 140, 140], [320, 800, 100, 180], [700, 790, 120, 190], [810, 830, 150, 150], [950, 770, 130, 210]].forEach(([a, b, w, h], i) => { x.fillStyle = i % 2 ? P.far : P.far2; x.fillRect(a, b, w, h); });
    // ---- platform floor (right) + track bed (left), one vanishing point at the sun
    const VP = [220, 980];
    x.fillStyle = P.bed; pg(x, [[-400, H], [420, H], VP]); x.fill();
    x.fillStyle = P.plat; pg(x, [[420, H], [W, H], [W, 990], VP]); x.fill();
    x.fillStyle = P.platSh; pg(x, [[420, H], [W, H], [W, 1700], [VP[0] + 40, 980]]); x.globalAlpha = 0.35; x.fill(); x.globalAlpha = 1;
    x.fillStyle = P.edge; pg(x, [[420, H], [470, H], [VP[0] + 4, 980], [VP[0], 980]]); x.fill();   // the yellow safety line
    x.strokeStyle = P.rail; x.lineWidth = 10; for (const a of [-210, 210]) { x.beginPath(); x.moveTo(a, H); x.lineTo(...VP); x.stroke(); }
    // ---- canopy (top, deep teal) with posts running back
    x.fillStyle = P.canopy; pg(x, [[0, 0], [W, 0], [W, 430], [VP[0] + 30, 760], [0, 640]]); x.fill();
    x.fillStyle = P.canopySh; pg(x, [[0, 560], [W, 360], [W, 430], [VP[0] + 30, 760], [0, 640]]); x.fill();
    for (const t of [0, 0.32, 0.55, 0.7]) { const xa = W + (VP[0] - W) * t, yt = 430 + (760 - 430) * t, yb = 1000 + (980 - 1000) * t + (1 - t) * 700; x.fillStyle = P.post; x.fillRect(xa - 26 * (1 - t) - 8, yt, 52 * (1 - t) + 16, yb - yt); }
    // ---- the 6 PM train, leaving (rear view), lit windows
    { const cx = 300, cy = 860, w = 210, h = 230;
      rr(x, cx - w / 2, cy - h / 2, w, h, [60, 60, 10, 10]); fill(x, P.train); rr(x, cx + 20, cy - h / 2, w / 2 - 20, h, [0, 60, 10, 0]); fill(x, P.trainSh);
      rr(x, cx - 34, cy - 60, 68, 120, 12); fill(x, P.trainSh); rr(x, cx - 24, cy - 50, 48, 50, 8); fill(x, P.trainWin);
      for (const s of [-1, 1]) { rr(x, cx + s * 72 - 20, cy - 52, 40, 44, 8); fill(x, P.trainWin); x.fillStyle = '#ffd56b'; x.beginPath(); x.arc(cx + s * 70, cy + 86, 11, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 5; i++) rr(x, cx + w / 2 + 20 + i * 8, cy - 90 + i * 40, 90 - i * 10, 8, 4), x.fill(); }
    // ---- the departures board + the clock (6:00)
    rr(x, 230, 236, 620, 190, 16); fill(x, '#c9b48f'); rr(x, 230, 230, 620, 180, 16); fill(x, '#f6e7c8');
    x.fillStyle = '#486b76'; x.fillRect(400, 0, 14, 230); x.fillRect(666, 0, 14, 230);
    x.fillStyle = '#2f4b55'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 40px Inter'; x.fillText('JUNE 3', 540, 280);
    x.font = '800 62px "Inter Display"'; x.fillText('6:00 PM · TRACK 4', 540, 356);
    x.fillStyle = '#486b76'; x.fillRect(893, 430, 14, 80); x.fillStyle = '#ece3d4'; x.beginPath(); x.arc(900, 560, 66, 0, 7); x.fill(); x.fillStyle = '#d4c7b4'; x.beginPath(); x.arc(908, 566, 58, 0, 7); x.fill(); x.fillStyle = '#f6efe4'; x.beginPath(); x.arc(900, 560, 56, 0, 7); x.fill();
    x.strokeStyle = P.ink; x.lineWidth = 7; x.beginPath(); x.moveTo(900, 560); x.lineTo(900, 518); x.stroke(); x.lineWidth = 9; x.beginPath(); x.moveTo(900, 560); x.lineTo(900, 592); x.stroke();
    // ---- Walter's long sunset shadow on the platform
    x.fillStyle = P.shadow; pg(x, [[420, 1960], [800, 1960], [1080, 1700], [1080, 1560]]); x.fill();
    // ================================================================ WALTER
    const hx = 568, hy = 820;
    // coat body (lit right, shade left)
    pg(x, [[468, 980], [568, 958], [670, 980], [730, 1010], [752, 1060], [768, 1300], [784, 1960], [356, 1960], [372, 1300], [384, 1060], [404, 1010]]); fill(x, P.coat);
    pg(x, [[468, 980], [520, 970], [470, 1300], [452, 1960], [356, 1960], [372, 1300], [384, 1060], [404, 1010]]); fill(x, P.coatSh);
    pg(x, [[568, 1000], [616, 1000], [596, 1960], [574, 1960]]); fill(x, P.coatSh);   // front edge
    // shirt + tie V
    pg(x, [[530, 962], [606, 962], [570, 1080]]); fill(x, P.shirt); pg(x, [[560, 975], [578, 975], [584, 1060], [569, 1078], [556, 1060]]); fill(x, P.tie);
    pg(x, [[520, 958], [568, 1080], [548, 1090], [500, 990]]); fill(x, P.coatHi); pg(x, [[616, 958], [568, 1080], [590, 1090], [640, 990]]); fill(x, P.coatHi);   // lapels
    for (const y of [1280, 1430, 1580]) { x.fillStyle = P.coatSh; x.beginPath(); x.arc(600, y, 11, 0, 7); x.fill(); }
    // arms bent, forearms in to the hands at the chest
    for (const s of [-1, 1]) { const X = (v) => hx + s * v;
      sm(x, [[X(-120 * -1 * 0 + 150), 1000], [X(196), 1080], [X(196), 1200], [X(160), 1226], [X(56), 1150], [X(70), 1110], [X(140), 1140], [X(140), 1030]]); fill(x, s < 0 ? P.coatSh : P.coat);
      sm(x, [[X(150), 1150], [X(160), 1226], [X(56), 1150], [X(70), 1118]]); fill(x, s < 0 ? '#5f4630' : P.coatSh); }
    // the two red tickets
    const ticket = (cx, cy, a) => { x.save(); x.translate(cx, cy); x.rotate(a); rr(x, -86, -42, 172, 84, 8); fill(x, P.red); rr(x, -86, 14, 172, 28, [0, 0, 8, 8]); fill(x, P.redSh);
      x.fillStyle = '#ffe9dc'; for (let k = 0; k < 8; k++) { x.beginPath(); x.arc(44, -34 + k * 10, 2.4, 0, 7); x.fill(); }
      x.fillStyle = '#fff4ea'; x.font = '800 30px "Inter Display"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('6 PM', -20, -12); x.font = '700 16px Inter'; x.fillText('TRACK 4', -20, 20); x.restore(); };
    ticket(536, 1092, -0.2); ticket(600, 1084, 0.14);
    for (const [a, s] of [[500, 1], [636, -1]]) { sm(x, [[a - 30 * s, 1120], [a + 10 * s, 1096], [a + 40 * s, 1110], [a + 36 * s, 1150], [a, 1166], [a - 30 * s, 1150]]); fill(x, P.skin); sm(x, [[a - 30 * s, 1140], [a + 36 * s, 1140], [a, 1166]]); fill(x, P.skinSh); rr(x, a + 6 * s - 10, 1084, 20, 30, 10); fill(x, P.skin); }
    // neck + head
    x.fillStyle = P.skinSh; x.fillRect(hx - 34, 900, 68, 70);
    for (const s of [-1, 1]) { x.beginPath(); x.ellipse(hx + s * 104, hy + 8, 22, 30, 0, 0, 7); fill(x, s < 0 ? P.skinSh : P.skin); }
    sm(x, [[hx, hy - 112], [hx + 88, hy - 92], [hx + 104, hy - 6], [hx + 92, hy + 66], [hx + 44, hy + 108], [hx - 44, hy + 108], [hx - 92, hy + 66], [hx - 104, hy - 6], [hx - 88, hy - 92]]); fill(x, P.skin);
    sm(x, [[hx - 104, hy - 6], [hx - 82, hy - 6], [hx - 70, hy + 70], [hx - 34, hy + 106], [hx - 44, hy + 108], [hx - 92, hy + 66]]); fill(x, P.skinSh);
    // white side hair
    for (const s of [-1, 1]) { sm(x, [[hx + s * 96, hy - 50], [hx + s * 112, hy - 20], [hx + s * 110, hy + 30], [hx + s * 94, hy + 10]]); fill(x, s < 0 ? P.whiteSh : P.white); }
    // flat cap
    sm(x, [[hx - 112, hy - 52], [hx - 100, hy - 120], [hx - 30, hy - 150], [hx + 60, hy - 146], [hx + 118, hy - 104], [hx + 120, hy - 48]]); fill(x, P.cap);
    sm(x, [[hx - 112, hy - 52], [hx - 100, hy - 120], [hx - 40, hy - 146], [hx - 60, hy - 60]]); fill(x, P.capSh);
    rr(x, hx - 140, hy - 60, 250, 28, 14); fill(x, P.capSh);
    // round glasses, wistful eyes looking left (heavy lids), white bushy brows
    for (const s of [-1, 1]) { const ex = hx + s * 44 - 6, ey = hy + 4;
      x.fillStyle = P.white; x.beginPath(); x.ellipse(ex, ey, 22, 16, 0, 0, 7); x.fill();
      x.fillStyle = P.ink; x.beginPath(); x.arc(ex - 6, ey + 5, 11, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ex - 10, ey + 1, 3.5, 0, 7); x.fill();
      x.fillStyle = P.skin; x.beginPath(); x.moveTo(ex - 26, ey - 9 + (s < 0 ? 0 : -3)); x.quadraticCurveTo(ex, ey - 9, ex + 26, ey - 9 + (s > 0 ? 0 : -3)); x.lineTo(ex + 26, ey - 22); x.lineTo(ex - 26, ey - 22); x.closePath(); x.fill();   // soft lid (tired, not cross)
      x.strokeStyle = P.skinSh; x.lineWidth = 3.5; x.beginPath(); x.moveTo(ex - 24, ey - 8 + (s < 0 ? 0 : -3)); x.quadraticCurveTo(ex, ey - 8, ex + 24, ey - 8 + (s > 0 ? 0 : -3)); x.stroke();
      x.strokeStyle = P.ink; x.lineWidth = 5; x.beginPath(); x.arc(ex, ey + 2, 36, 0, 7); x.stroke();
      const inn = (v) => (s < 0 ? v : -v); sm(x, [[ex - 34, ey - 36 + inn(8)], [ex, ey - 48], [ex + 34, ey - 36 - inn(8)], [ex + 30, ey - 28 - inn(8)], [ex - 30, ey - 28 + inn(8)]]); fill(x, P.white); }
    x.strokeStyle = P.ink; x.lineWidth = 5; x.beginPath(); x.moveTo(hx - 14, hy + 4); x.quadraticCurveTo(hx - 6, hy - 6, hx + 2, hy + 4); x.stroke();
    // nose, moustache, small mouth
    sm(x, [[hx - 6, hy + 4], [hx + 8, hy + 46], [hx - 14, hy + 58], [hx - 26, hy + 48]]); fill(x, P.skinSh);
    sm(x, [[hx - 56, hy + 80], [hx - 30, hy + 58], [hx, hy + 62], [hx + 32, hy + 58], [hx + 56, hy + 80], [hx + 20, hy + 78], [hx, hy + 74], [hx - 20, hy + 78]]); fill(x, P.white);
    sm(x, [[hx - 56, hy + 80], [hx - 20, hy + 78], [hx, hy + 74], [hx - 30, hy + 70]]); fill(x, P.whiteSh);
    x.strokeStyle = '#a86a5a'; x.lineWidth = 5; x.beginPath(); x.moveTo(hx - 16, hy + 90); x.quadraticCurveTo(hx, hy + 98, hx + 16, hy + 90); x.stroke();
  });
  return { canvas: page, hook: null, grain: 0.035, vignette: 0.12 };
}
