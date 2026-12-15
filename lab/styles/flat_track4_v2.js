// FLAT 2D VECTOR v2: "Track Four" frame 0 with the 5 style fixes (hq/research-2026-12-15-vector-love-niche.md, 15 Dec 2026):
// 1 the premise in one plain line on frame 0 (the script's own first line), 2 ONE emotion readable at thumbnail size (hope + wet eyes),
// 3 chest-up framing: a big face, no coat column, the leaving train over his shoulder, 4 a muted world + ONE red = the love object
// (the tickets and the words that name them), 5 bright warm golden-hour light = a love story (the dark grey look is for pure heartbreak).
// Flat shapes, two-tone shading, NO outlines (only the glasses), a warm rim from the low sun behind the train.
export default async function (C) {
  const { W, H } = C, K = 2;
  await document.fonts.load('800 60px "Inter Display"'); await document.fonts.load('700 40px Inter'); await document.fonts.load('900 100px "Inter Display"');
  const sm = (x, p) => { x.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(p[p.length - 1], p[0]); x.moveTo(...s); for (let i = 0; i < p.length; i++) { const n = p[(i + 1) % p.length], q = m(p[i], n); x.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]); } x.closePath(); };
  const pg = (x, p) => { x.beginPath(); x.moveTo(...p[0]); p.forEach((v) => x.lineTo(...v)); x.closePath(); };
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const fill = (x, c) => { x.fillStyle = c; x.fill(); };
  const P = { sky: ['#fcf1dc', '#fbe8ca', '#f9dbb6', '#f6cca2'], sun: ['#fde2b6', '#feedcd', '#fff7e6'], city: ['#ecc8ae', '#e4bba1'],
    bed: '#cfb7a3', rail: '#a08b7f', plat: '#efe1ca', platFace: '#c8b29b', edge: '#f8eedb', roof: '#9fb5b1', roofSh: '#8ea6a2',
    train: '#87a19e', trainSh: '#728d8a', trainWin: '#fde6bd', tail: '#f1c98c',
    coat: '#a4835f', coatSh: '#87694d', coatHi: '#bb9a72', cuff: '#7d6047', rim: '#fde3b8', shirt: '#f1e9dc', tie: '#3d4c59',
    skin: '#f1c6a3', skinSh: '#dfa886', skinRim: '#fff0d8', blush: 'rgba(240,150,125,0.32)', white: '#f8f2ea', whiteSh: '#e1d8cd', cap: '#6d645d', capSh: '#5b534d', vest: '#93a08b', vestSh: '#7f8c77',
    ink: '#2a2d36', red: '#d8453a', redSh: '#b5342c', paper: '#fff4ea' };
  const HZ = 800, VP = [230, 800], S = 1.22;
  const page = C.cv(W * K, H * K, (x) => {
    x.scale(K, K); x.lineCap = 'round'; x.lineJoin = 'round';
    // ---- golden-hour sky in flat bands, the low sun on the horizon behind the leaving train (open sky = room for the line of words)
    [[0, P.sky[0]], [380, P.sky[1]], [560, P.sky[2]], [700, P.sky[3]]].forEach(([y, c], i, a) => { x.fillStyle = c; x.fillRect(0, y, W, (a[i + 1] ? a[i + 1][0] : HZ) - y); });
    [[170, P.sun[0]], [118, P.sun[1]], [74, P.sun[2]]].forEach(([r, c]) => { x.fillStyle = c; x.beginPath(); x.arc(VP[0], VP[1], r, 0, 7); x.fill(); });
    [[0, 80, 90], [80, 112, 70], [140, 64, 96], [336, 88, 80], [404, 58, 90], [752, 98, 100], [846, 68, 90], [928, 120, 82], [1004, 80, 80]].forEach(([a, h, w], i) => { x.fillStyle = P.city[i % 2]; x.fillRect(a, HZ - h, w, h); });
    // ---- ground: track bed, the platform (right), every line to one vanishing point at the sun
    x.fillStyle = P.bed; x.fillRect(0, HZ, W, H - HZ);
    x.fillStyle = P.plat; pg(x, [[430, H], [W, H], [W, HZ], VP]); x.fill();
    x.fillStyle = P.platFace; pg(x, [[400, H], [430, H], VP]); x.fill();
    x.fillStyle = P.edge; pg(x, [[430, H], [490, H], [VP[0] + 3, HZ], VP]); x.fill();
    x.strokeStyle = P.rail; x.lineWidth = 9; for (const a of [-480, 260]) { x.beginPath(); x.moveTo(a, H); x.lineTo(...VP); x.stroke(); }
    // ---- the 6 PM train pulling away: rear view, backlit by the sun
    { const cx = 200, base = 900, w = 132, h = 150, top = base - h;
      rr(x, cx - w / 2, top, w, h, [46, 46, 7, 7]); fill(x, P.train); rr(x, cx + 12, top, w / 2 - 12, h, [0, 46, 7, 0]); fill(x, P.trainSh);
      rr(x, cx - 24, top + 42, 48, 92, 8); fill(x, P.trainSh); rr(x, cx - 17, top + 50, 34, 36, 6); fill(x, P.trainWin);
      for (const s of [-1, 1]) { rr(x, cx + s * 44 - 14, top + 50, 28, 31, 6); fill(x, P.trainWin); x.fillStyle = P.tail; x.beginPath(); x.arc(cx + s * 45, base - 21, 6.5, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(255,240,210,0.55)'; rr(x, cx - w / 2 - 3, top + 5, 8, h - 16, 4); x.fill();
    }
    // ================================================================ WALTER, chest-up, centred (drawn at 1.22x around his face)
    const hx = 548, hy = 770;
    x.save(); x.translate(hx, hy); x.scale(S, S); x.translate(-hx, -hy);
    x.fillStyle = P.skinSh; x.fillRect(hx - 48, hy + 110, 96, 100);   // neck
    // open coat: shoulders, straight sides; lit from the left (the sun), shade right, a warm rim on the left edge
    const coat = () => { x.beginPath(); x.moveTo(hx - 64, hy + 172); x.lineTo(hx - 170, hy + 214); x.quadraticCurveTo(hx - 236, hy + 240, hx - 240, hy + 320); x.lineTo(hx - 262, hy + 1200);
      x.lineTo(hx + 262, hy + 1200); x.lineTo(hx + 240, hy + 320); x.quadraticCurveTo(hx + 236, hy + 240, hx + 170, hy + 214); x.lineTo(hx + 64, hy + 172); x.closePath(); };
    coat(); fill(x, P.rim); x.save(); coat(); x.clip(); x.translate(10, 3); coat(); fill(x, P.coat); x.restore();
    x.save(); coat(); x.clip(); pg(x, [[hx + 150, hy + 200], [hx + 340, hy + 200], [hx + 360, hy + 1200], [hx + 190, hy + 1200], [hx + 176, hy + 330]]); fill(x, P.coatSh); x.restore();
    // knitted vest (muted sage) in the opening, shirt + tie in its V
    pg(x, [[hx - 72, hy + 174], [hx, hy + 340], [hx + 72, hy + 174], [hx + 124, hy + 1200], [hx - 124, hy + 1200]]); fill(x, P.vest);
    pg(x, [[hx + 20, hy + 300], [hx + 72, hy + 174], [hx + 124, hy + 1200], [hx + 60, hy + 1200]]); fill(x, P.vestSh);
    pg(x, [[hx - 58, hy + 168], [hx + 58, hy + 168], [hx, hy + 340]]); fill(x, P.shirt);
    pg(x, [[hx - 13, hy + 184], [hx + 13, hy + 184], [hx + 19, hy + 290], [hx, hy + 326], [hx - 19, hy + 290]]); fill(x, P.tie);
    for (const y of [470, 560, 650]) { x.fillStyle = P.vestSh; x.beginPath(); x.arc(hx, hy + y, 9, 0, 7); x.fill(); }
    pg(x, [[hx - 70, hy + 168], [hx - 158, hy + 212], [hx - 118, hy + 450]]); fill(x, P.coatHi);    // lapels
    pg(x, [[hx + 70, hy + 168], [hx + 158, hy + 212], [hx + 118, hy + 450]]); fill(x, P.coatSh);
    // ---- head: rim-lit left edge, two-tone shade on the right
    for (const s of [-1, 1]) { x.beginPath(); x.ellipse(hx + s * 150, hy + 14, 30, 44, 0, 0, 7); fill(x, s < 0 ? P.skinRim : P.skinSh); x.beginPath(); x.ellipse(hx + s * 150 + 4, hy + 16, 16, 26, 0, 0, 7); fill(x, s < 0 ? P.skin : '#cf9677'); }
    const head = [[hx, hy - 162], [hx + 128, hy - 133], [hx + 151, hy - 9], [hx + 133, hy + 96], [hx + 64, hy + 157], [hx - 64, hy + 157], [hx - 133, hy + 96], [hx - 151, hy - 9], [hx - 128, hy - 133]];
    sm(x, head); fill(x, P.skinRim);
    x.save(); sm(x, head); x.clip(); x.translate(9, 2); sm(x, head); fill(x, P.skin); x.restore();
    x.save(); sm(x, head); x.clip(); sm(x, [[hx + 96, hy - 170], [hx + 190, hy - 170], [hx + 190, hy + 180], [hx + 30, hy + 180], [hx + 104, hy + 96], [hx + 122, hy - 6]]); fill(x, P.skinSh); x.restore();
    for (const s of [-1, 1]) { sm(x, [[hx + s * 138, hy - 72], [hx + s * 162, hy - 28], [hx + s * 160, hy + 44], [hx + s * 136, hy + 16]]); fill(x, s < 0 ? P.white : P.whiteSh); }   // white side hair
    // flat cap (rim light on its left)
    const cap = [[hx - 162, hy - 76], [hx - 146, hy - 172], [hx - 44, hy - 216], [hx + 86, hy - 210], [hx + 170, hy - 150], [hx + 172, hy - 70]];
    sm(x, cap); fill(x, '#9a8f86'); x.save(); sm(x, cap); x.clip(); x.translate(10, 2); sm(x, cap); fill(x, P.cap); x.restore();
    x.save(); sm(x, cap); x.clip(); sm(x, [[hx + 40, hy - 230], [hx + 200, hy - 230], [hx + 200, hy - 60], [hx + 70, hy - 70]]); fill(x, P.capSh); x.restore();
    rr(x, hx - 196, hy - 88, 356, 40, 20); fill(x, P.capSh); rr(x, hx - 196, hy - 88, 120, 14, 7); x.fillStyle = 'rgba(255,230,190,0.35)'; x.fill();
    // ---- the face: hope with wet eyes, looking at the train (left)
    for (const s of [-1, 1]) { x.fillStyle = P.blush; x.beginPath(); x.ellipse(hx + s * 94, hy + 70, 32, 17, 0, 0, 7); x.fill(); }
    for (const s of [-1, 1]) {
      const ex = hx + s * 66 - 4, ey = hy + 12, o = s < 0 ? -1 : 1;
      x.save(); x.beginPath(); x.ellipse(ex, ey, 31, 27, 0, 0, 7); x.fillStyle = P.white; x.fill(); x.clip();
      x.fillStyle = P.ink; x.beginPath(); x.arc(ex - 10, ey + 2, 18, 0, 7); x.fill();
      x.strokeStyle = 'rgba(160,210,240,0.9)'; x.lineWidth = 6; x.beginPath(); x.ellipse(ex, ey, 29, 25, 0, Math.PI * 0.12, Math.PI * 0.88); x.stroke();   // the water line
      // upper lid: soft, the OUTER corner droops a little (sad), never heavy (hope, not tired)
      x.fillStyle = P.skin; x.beginPath(); x.moveTo(ex - 36, ey - 12 + (o < 0 ? 7 : 0)); x.quadraticCurveTo(ex, ey - 24, ex + 36, ey - 12 + (o > 0 ? 7 : 0)); x.lineTo(ex + 36, ey - 40); x.lineTo(ex - 36, ey - 40); x.closePath(); x.fill();
      x.restore();
      x.fillStyle = '#fff'; x.beginPath(); x.arc(ex - 16, ey - 5, 6.5, 0, 7); x.fill(); x.beginPath(); x.arc(ex - 3, ey + 9, 3.2, 0, 7); x.fill();
      x.strokeStyle = P.skinSh; x.lineWidth = 4; x.beginPath(); x.moveTo(ex - 33, ey - 11 + (o < 0 ? 7 : 0)); x.quadraticCurveTo(ex, ey - 23, ex + 33, ey - 11 + (o > 0 ? 7 : 0)); x.stroke();
      x.lineWidth = 3; x.beginPath(); x.moveTo(ex + o * 44, ey + 6); x.lineTo(ex + o * 54, ey + 2); x.moveTo(ex + o * 44, ey + 14); x.lineTo(ex + o * 53, ey + 16); x.stroke();   // laugh lines
      x.strokeStyle = P.ink; x.lineWidth = 6; x.beginPath(); x.arc(ex, ey + 2, 50, 0, 7); x.stroke();   // glasses
      x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 5; x.beginPath(); x.arc(ex, ey + 2, 40, Math.PI * 1.08, Math.PI * 1.32); x.stroke();
      const inn = ex - o * 42, out = ex + o * 46;   // brows: white, bushy, INNER ends raised (hope / ache)
      sm(x, [[out, ey - 50], [ex, ey - 64], [inn, ey - 80], [inn + o * 6, ey - 66], [ex, ey - 52], [out - o * 4, ey - 40]]); fill(x, s < 0 ? P.white : P.whiteSh);
    }
    x.strokeStyle = P.ink; x.lineWidth = 6; x.beginPath(); x.moveTo(hx - 20, hy + 10); x.quadraticCurveTo(hx - 4, hy - 4, hx + 12, hy + 10); x.stroke();   // bridge
    C.tearDrop(x, hx - 88, hy + 84, 13);
    sm(x, [[hx - 4, hy + 10], [hx + 20, hy + 68], [hx - 10, hy + 86], [hx - 30, hy + 72]]); fill(x, P.skinSh);   // nose
    sm(x, [[hx - 82, hy + 118], [hx - 44, hy + 86], [hx, hy + 92], [hx + 46, hy + 86], [hx + 82, hy + 118], [hx + 30, hy + 115], [hx, hy + 108], [hx - 30, hy + 115]]); fill(x, P.white);
    sm(x, [[hx + 82, hy + 118], [hx + 30, hy + 115], [hx, hy + 108], [hx + 44, hy + 102]]); fill(x, P.whiteSh);
    x.strokeStyle = '#a9665a'; x.lineWidth = 6; x.beginPath(); x.moveTo(hx - 26, hy + 128); x.quadraticCurveTo(hx, hy + 142, hx + 26, hy + 128); x.stroke();   // small bittersweet smile
    // ---- arms (shoulder -> elbow -> wrist, coat sleeves): both hands bring the two tickets up against his heart
    const arm = (pts, lit) => { x.lineCap = 'round'; x.lineJoin = 'round';
      const path = (dx, dy) => { x.beginPath(); x.moveTo(pts[0][0] + dx, pts[0][1] + dy); pts.slice(1).forEach((q) => x.lineTo(q[0] + dx, q[1] + dy)); };
      if (lit) { x.strokeStyle = P.rim; x.lineWidth = 104; path(-6, 0); x.stroke(); }
      x.strokeStyle = P.coatSh; x.lineWidth = 104; path(0, 0); x.stroke();
      x.strokeStyle = lit ? P.coat : '#94765a'; x.lineWidth = 86; path(-5, -6); x.stroke();
      const e = pts[pts.length - 2], w = pts[pts.length - 1], c = [e[0] + (w[0] - e[0]) * 0.82, e[1] + (w[1] - e[1]) * 0.82];
      x.strokeStyle = P.cuff; x.lineWidth = 102; x.beginPath(); x.moveTo(...c); x.lineTo(...w); x.stroke(); };
    arm([[hx + 206, hy + 262], [hx + 246, hy + 482], [hx + 284, hy + 336]], false);   // his left arm (viewer's right), behind the tickets
    arm([[hx - 206, hy + 262], [hx - 214, hy + 488], [hx + 36, hy + 344]], true);     // his right arm crosses his chest
    // the two red tickets (the ONE red in the frame): palm behind, ticket, thumb on the edge (never over the words)
    const ticket = (cx, cy, a, side) => { x.save(); x.translate(cx, cy); x.rotate(a);
      x.fillStyle = P.skin; x.beginPath(); x.ellipse(side * 60, 52, 46, 34, 0, 0, 7); x.fill(); x.fillStyle = P.skinSh; x.beginPath(); x.ellipse(side * 60 + 4, 62, 40, 18, 0, 0, Math.PI); x.fill();
      rr(x, -96, -46, 192, 92, 9); fill(x, P.red); rr(x, -96, 14, 192, 32, [0, 0, 9, 9]); fill(x, P.redSh);
      x.fillStyle = '#ffe3d6'; for (let k = 0; k < 9; k++) { x.beginPath(); x.arc(50, -38 + k * 9.6, 2.4, 0, 7); x.fill(); }
      x.fillStyle = P.paper; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 14px Inter'; x.fillText('JUNE 3', -22, -30);
      x.font = '800 34px "Inter Display"'; x.fillText('6 PM', -22, -4); x.font = '700 16px Inter'; x.fillText('TRACK 4', -22, 30);
      x.save(); x.translate(side * 84, 26); x.rotate(-side * 0.35); rr(x, -13, -26, 26, 50, 13); fill(x, P.skin); x.fillStyle = P.skinSh; rr(x, side < 0 ? 3 : -11, -18, 8, 38, 4); x.fill(); x.restore();
      x.restore(); };
    ticket(hx + 86, hy + 252, -0.26, -1); ticket(hx + 230, hy + 228, 0.14, 1);
    x.restore();
  });
  return { canvas: page, hook: ['Every June 3,', 'he buys *two tickets.*', 'He never gets on.'], clean: { y: 0.088, size: 88, color: '#23313b', accent: P.red, shadow: 'rgba(0,0,0,0)' }, grain: 0.03, vignette: 0.06 };
}
