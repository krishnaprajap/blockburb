// LAB-TEST 3 "212 Days of Rain", frame 0, drawn as REAL 2D line art (owner, 14 Dec 2026: "the test video had 3D-like figures, not 2D line art").
// Same technique as the concept still (line.js): hand-inked tapered splines on cream paper, one red thing (Eli's umbrella).
// Frame 0: "You break a heart, it rains on you. Day 212." She stands under her own little storm cloud on a sunny street; Eli holds the
// red umbrella over her and gets the runoff himself. Chalk tally on the wall: DAY 212.
export default async function (C) {
  const { W, H } = C, K = 2, INK = '#26211e', RED = '#c63b30', PAPER = '#f2ebdd', WASH = '#e3d9c6', G = 1560;
  const q = C.rng(212);
  const spline = (pts, closed) => { const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]], o = [];
    for (let i = 1; i < P.length - 2; i++) { const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]], n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 2.5));
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (-a[j] + c[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t3))); } }
    o.push(closed ? o[0] : P[P.length - 2]); return o; };
  const ink = (x, pts, { w = 3.2, taper = 0.25, color = INK, closed = false, alpha = 1 } = {}) => { const o = spline(pts, closed), ph = q() * 9;
    x.save(); x.strokeStyle = color; x.globalAlpha = alpha; x.lineCap = 'round';
    for (let i = 1; i < o.length; i++) { const t = i / o.length, tp = closed ? 1 : Math.min(1, t / taper, (1 - t) / taper); x.lineWidth = w * (0.3 + 0.7 * Math.sqrt(Math.max(0, tp))) * (0.82 + 0.18 * Math.sin(ph + i * 0.09)); x.beginPath(); x.moveTo(...o[i - 1]); x.lineTo(...o[i]); x.stroke(); }
    x.restore(); return o; };
  const shape = (x, pts, fillStyle) => { const o = spline(pts, true); x.beginPath(); x.moveTo(...o[0]); o.forEach((p) => x.lineTo(...p)); x.closePath(); x.fillStyle = fillStyle; x.fill(); return o; };
  const poly = (x, pts, fill) => { x.beginPath(); x.moveTo(...pts[0]); pts.forEach((p) => x.lineTo(...p)); x.closePath(); x.fillStyle = fill; x.fill(); };
  // the umbrella (local frame: shaft = +y), held in Eli's raised hand, over HER head
  const HAND = [478, 846], UA = -0.12, SL = 300, US = 0.84, UT = [HAND[0] + SL * Math.sin(UA), HAND[1] - SL * Math.cos(UA)];
  const loc = (p) => { const a = p[0] * US, b = p[1] * US; return [UT[0] + a * Math.cos(UA) - b * Math.sin(UA), UT[1] + a * Math.sin(UA) + b * Math.cos(UA)]; };
  const dome = [[-290, 120], [-272, 62], [-205, 12], [-105, -16], [0, -24], [105, -16], [205, 12], [272, 62], [290, 120]];
  const tipsL = [[290, 120], [205, 130], [0, 136], [-205, 130], [-290, 120]];
  const canopyPath = (x) => { const d = spline(dome.map(loc), false); x.beginPath(); x.moveTo(...d[0]); d.forEach((p) => x.lineTo(...p));
    for (let i = 1; i < tipsL.length; i++) { const a = tipsL[i - 1], b = tipsL[i], c = loc([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 24]); x.quadraticCurveTo(...c, ...loc(b)); } x.closePath(); };
  const eye = (x, cx, cy, s, gx, gy, o = {}) => {   // almond: a thick upper lid, a faint lower lid, a solid iris with one glint
    ink(x, [[cx - s, cy + 1], [cx - s * 0.4, cy - s * 0.55], [cx + s * 0.5, cy - s * 0.5], [cx + s, cy - 1]], { w: 3.4, taper: 0.3 });
    ink(x, [[cx - s * 0.7, cy + s * 0.42], [cx, cy + s * 0.55], [cx + s * 0.7, cy + s * 0.38]], { w: 1.3, color: '#6d645c', taper: 0.4 });
    x.save(); x.beginPath(); x.ellipse(cx, cy, s, s * 0.56, 0, 0, 7); x.clip();
    x.fillStyle = INK; x.beginPath(); x.ellipse(cx + gx * s * 0.35, cy + gy * s * 0.3, s * 0.42, s * 0.5, 0, 0, 7); x.fill();
    x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(cx + gx * s * 0.35 - s * 0.14, cy + gy * s * 0.3 - s * 0.16, s * 0.13, 0, 7); x.fill(); x.restore(); };
  const drop = (x, a, b, s = 1) => { x.fillStyle = 'rgba(120,140,160,0.25)'; x.beginPath(); x.ellipse(a, b, 4 * s, 6 * s, 0, 0, 7); x.fill();
    ink(x, [[a, b - 10 * s], [a + 4 * s, b + 2 * s], [a, b + 6 * s], [a - 4 * s, b + 2 * s], [a, b - 10 * s]], { w: 1.2, taper: 0.05, color: '#5b534d' }); };

  const page = C.cv(W * K, H * K, (x) => {
    x.scale(K, K);
    // ---- paper
    x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
    x.globalAlpha = 0.5; x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(540, 960, { seed: 4, lo: 214, hi: 255, blur: 0.6 }), 0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(150,120,90,${0.04 + q() * 0.05})`; x.lineWidth = 0.8; const a = q() * W, b = q() * H; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + (q() - 0.5) * 30, b + (q() - 0.5) * 30, a + (q() - 0.5) * 50, b + (q() - 0.5) * 50); x.stroke(); }
    // ---- a sunny street: a small ink sun (top right), the wall behind, a far lamp
    ink(x, [[958, 520], [1000, 506], [1032, 528], [1036, 566], [1006, 592], [966, 588], [944, 560], [958, 520]], { w: 2.4, color: '#958c84', taper: 0.04 });
    for (let i = 0; i < 9; i++) { const a = -2.3 + i * 0.42, r0 = 66, r1 = 92 + (i % 2) * 14; ink(x, [[990 + Math.cos(a) * r0, 549 + Math.sin(a) * r0], [990 + Math.cos(a) * r1, 549 + Math.sin(a) * r1]], { w: 2, color: '#a39a90' }); }
    const WT = 930;
    ink(x, [[0, WT], [400, WT - 2], [760, WT + 1], [1080, WT - 1]], { w: 2.6, color: '#7d746c', taper: 0.03 });
    ink(x, [[0, WT + 16], [540, WT + 15], [1080, WT + 17]], { w: 1.4, color: '#9a9188', taper: 0.03 });
    for (let r = 0; r < 12; r++) { const y = WT + 16 + r * 46; if (y > G - 10) break; ink(x, [[0, y], [1080, y + (q() - 0.5) * 3]], { w: 1, color: '#b9b0a6', alpha: 0.55, taper: 0.02 });
      for (let c = (r % 2) * 55; c < 1080; c += 110) if (q() < 0.55) ink(x, [[c, y], [c + (q() - 0.5) * 2, y + 46]], { w: 1, color: '#b9b0a6', alpha: 0.5, taper: 0.05 }); }
    ink(x, [[0, G], [380, G - 2], [720, G + 2], [1080, G - 1]], { w: 3, taper: 0.04 });
    ink(x, [[1000, G], [1000, 1060], [1000, 760]], { w: 3, color: '#958c84', taper: 0.04 }); ink(x, [[1000, 762], [982, 732], [946, 726]], { w: 3, color: '#958c84' });
    ink(x, [[966, 726], [924, 726], [916, 750], [974, 750], [966, 726]], { w: 2.4, color: '#958c84', taper: 0.05 });
    for (let i = 0; i < 22; i++) { const a = 30 + q() * 1020, b = G + 34 + q() * 230; ink(x, [[a, b], [a + 30 + q() * 50, b + (q() - 0.5) * 3]], { w: 1.6, color: '#7d746c', alpha: 0.5 }); }
    // ---- chalk tally on the wall: DAY 212
    x.save(); x.translate(70, 978); x.rotate(-0.03); x.fillStyle = '#3b3430'; x.font = '900 46px Anton, sans-serif'; x.fillText('DAY 212', 0, 0); x.restore();
    { let n = 0; for (let r = 0; r < 6 && n < 212; r++) for (let g = 0; g < 7 && n < 212; g++) { const gx = 70 + g * 30, gy = 1004 + r * 34;
      for (let k = 0; k < 4 && n < 212; k++, n++) ink(x, [[gx + k * 5, gy], [gx + k * 5 + 1, gy + 24]], { w: 1.5, color: '#4a423d', taper: 0.2 });
      if (n < 212) { ink(x, [[gx - 3, gy + 20], [gx + 22, gy + 3]], { w: 1.5, color: '#4a423d', taper: 0.2 }); n++; } } }
    // ---- long sun shadows (pale wash, falling right) + the puddle under her (rain only ever falls on her)
    x.fillStyle = 'rgba(160,145,125,0.16)'; poly(x, [[330, G], [470, G], [620, G + 70], [470, G + 70]], x.fillStyle); poly(x, [[690, G], [820, G], [980, G + 70], [840, G + 70]], x.fillStyle);
    ink(x, [[250, G + 46], [330, G + 30], [430, G + 28], [520, G + 40], [440, G + 60], [320, G + 62], [250, G + 46]], { w: 1.8, color: '#5b534d', taper: 0.05 });
    [[330, G + 44, 30], [440, G + 46, 22]].forEach(([a, b, r]) => { x.strokeStyle = 'rgba(60,55,50,0.45)'; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, b, r, r * 0.2, 0, 0, 7); x.stroke(); });

    // ================================================================ HER (left): long black hair, light trench coat, black tights
    const hairBack = [[330, 1052], [316, 960], [312, 860], [318, 772], [340, 726], [392, 704], [440, 716], [466, 760], [472, 860], [470, 960], [462, 1050], [446, 1034], [430, 1058], [412, 1030], [380, 1046], [356, 1030]];
    shape(x, hairBack, INK);
    // legs + ankle boots
    shape(x, [[358, 1330], [382, 1330], [384, 1430], [378, G - 30], [368, G - 30], [362, 1430]], INK);
    shape(x, [[404, 1330], [428, 1330], [430, 1430], [424, G - 30], [414, G - 30], [408, 1430]], INK);
    shape(x, [[364, G - 34], [382, G - 36], [384, G - 16], [404, G - 8], [404, G], [362, G], [360, G - 14]], '#3a3330');
    shape(x, [[410, G - 34], [428, G - 36], [430, G - 16], [454, G - 8], [454, G], [408, G], [406, G - 14]], INK);
    // coat
    const coat = [[392, 902], [436, 910], [472, 936], [484, 1010], [478, 1082], [490, 1200], [500, 1336], [392, 1346], [284, 1336], [294, 1200], [306, 1082], [300, 1010], [312, 936], [348, 910]];
    shape(x, coat, WASH);
    ink(x, [[312, 936], [300, 1010], [306, 1082], [294, 1200], [284, 1336]], { w: 3.2, taper: 0.06 }); ink(x, [[472, 936], [484, 1010], [478, 1082], [490, 1200], [500, 1336]], { w: 3.2, taper: 0.06 });
    ink(x, [[284, 1336], [340, 1344], [392, 1340], [446, 1346], [500, 1336]], { w: 3, taper: 0.1 });
    ink(x, [[312, 936], [348, 910], [378, 906]], { w: 3 }); ink(x, [[472, 936], [436, 910], [406, 906]], { w: 3 });
    ink(x, [[366, 912], [384, 960], [398, 1000]], { w: 2.6 }); ink(x, [[418, 912], [404, 958], [398, 1000]], { w: 2.6 });   // lapels
    ink(x, [[306, 1078], [392, 1086], [478, 1078]], { w: 2.4 }); ink(x, [[306, 1094], [392, 1102], [478, 1094]], { w: 2.4 });   // belt
    ink(x, [[398, 1000], [396, 1220], [394, 1340]], { w: 1.4, color: '#8a8078' });
    // arms hanging, hands
    ink(x, [[318, 944], [298, 1020], [290, 1180]], { w: 3 }); ink(x, [[330, 1000], [314, 1090], [312, 1180]], { w: 2.4 });
    ink(x, [[468, 944], [488, 1020], [496, 1180]], { w: 3 }); ink(x, [[456, 1000], [472, 1090], [474, 1180]], { w: 2.4 });
    ink(x, [[288, 1180], [314, 1180]], { w: 2.4 }); ink(x, [[474, 1180], [498, 1180]], { w: 2.4 });
    for (const [a, s] of [[300, 1], [486, -1]]) { shape(x, [[a - 10, 1184], [a + 12, 1184], [a + 12, 1214], [a, 1226], [a - 10, 1214]], PAPER); ink(x, [[a - 10, 1184], [a - 11, 1212], [a, 1226], [a + 12, 1214], [a + 12, 1184]], { w: 2.4, taper: 0.1 }); }
    // neck + face (3/4 to the right, looking UP at her cloud, deadpan)
    shape(x, [[376, 872], [410, 872], [412, 912], [374, 912]], PAPER); ink(x, [[378, 872], [376, 910]], { w: 2.4 }); ink(x, [[408, 872], [410, 908]], { w: 2.4 });
    const face = [[340, 772], [340, 826], [358, 862], [394, 884], [428, 866], [448, 826], [450, 772], [396, 776]];
    shape(x, face, PAPER);
    ink(x, [[340, 790], [342, 828], [360, 864], [394, 884], [428, 866], [448, 828], [450, 792]], { w: 3, taper: 0.1 });
    shape(x, [[336, 790], [334, 740], [360, 712], [396, 706], [440, 716], [458, 744], [456, 790], [440, 778], [420, 784], [400, 776], [380, 784], [358, 778]], INK);   // bangs
    [[352, 730, 350, 784], [376, 716, 372, 782], [402, 712, 402, 778], [428, 718, 432, 782]].forEach(([a, b, c, d]) => ink(x, [[a, b], [c, d]], { w: 1.2, color: '#efe6d6', alpha: 0.45 }));
    shape(x, [[318, 860], [336, 790], [344, 860], [340, 960], [330, 1052], [314, 980]], INK); shape(x, [[468, 860], [452, 790], [446, 860], [452, 960], [462, 1050], [472, 980]], INK);   // front locks over the shoulders
    eye(x, 370, 812, 15, 0.1, -0.85); eye(x, 422, 812, 14, 0.1, -0.85);
    ink(x, [[356, 794], [370, 790], [384, 793]], { w: 2, taper: 0.3 }); ink(x, [[410, 793], [424, 790], [436, 794]], { w: 2, taper: 0.3 });
    ink(x, [[402, 822], [406, 842], [398, 846]], { w: 1.8, taper: 0.3 });
    ink(x, [[386, 862], [396, 863], [406, 861]], { w: 2.2, taper: 0.3 });
    [[330, 1062], [352, 1070], [462, 1060], [292, 1340], [496, 1344], [440, 1346]].forEach(([a, b]) => drop(x, a, b + 12, 0.9));   // she's soaked: drips from the hair ends + the hem

    // ================================================================ ELI (right): short wet hair, light sweater, dark trousers, white sneakers
    shape(x, [[704, 1252], [738, 1252], [740, 1400], [734, G - 32], [718, G - 32], [710, 1400]], '#3a3330');
    shape(x, [[760, 1252], [794, 1252], [796, 1400], [790, G - 32], [774, G - 32], [766, 1400]], INK);
    for (const a of [700, 764]) { shape(x, [[a, G - 34], [a + 34, G - 36], [a + 38, G - 12], [a + 40, G], [a - 30, G], [a - 30, G - 12]], PAPER);
      ink(x, [[a, G - 34], [a - 30, G - 12], [a - 30, G], [a + 40, G], [a + 38, G - 14], [a + 34, G - 36]], { w: 2.6, taper: 0.05 }); ink(x, [[a - 28, G - 8], [a + 38, G - 8]], { w: 1.4 }); }
    const sweater = [[752, 880], [800, 890], [838, 918], [848, 1000], [844, 1120], [840, 1258], [752, 1268], [664, 1258], [662, 1120], [666, 1000], [676, 918], [706, 890]];
    shape(x, sweater, WASH);
    ink(x, [[838, 918], [848, 1000], [844, 1120], [840, 1258]], { w: 3.2, taper: 0.06 }); ink(x, [[676, 940], [666, 1000], [662, 1120], [664, 1258]], { w: 3.2, taper: 0.06 });
    ink(x, [[664, 1258], [752, 1268], [840, 1258]], { w: 3, taper: 0.1 }); ink(x, [[666, 1236], [752, 1246], [842, 1236]], { w: 1.6, color: '#8a8078' });
    ink(x, [[706, 890], [736, 902], [770, 902], [800, 890]], { w: 2.6 }); ink(x, [[800, 890], [838, 918]], { w: 3 });
    // his wet shoulder (the runoff from the umbrella lands here)
    x.fillStyle = 'rgba(95,105,115,0.22)'; x.beginPath(); x.ellipse(694, 918, 46, 26, -0.3, 0, 7); x.fill(); x.beginPath(); x.ellipse(684, 960, 18, 32, 0, 0, 7); x.fill();
    // the raised arm: from his near shoulder out to the umbrella over her
    shape(x, [[700, 896], [600, 862], [498, 826], [492, 862], [592, 904], [690, 962]], WASH);
    ink(x, [[704, 894], [600, 862], [498, 828]], { w: 3 }); ink(x, [[690, 962], [592, 904], [494, 864]], { w: 3 });
    ink(x, [[500, 826], [492, 866]], { w: 2.4 }); ink(x, [[620, 872], [604, 892]], { w: 1.4, color: '#8a8078' });
    x.fillStyle = 'rgba(95,105,115,0.2)'; x.beginPath(); x.ellipse(540, 846, 40, 14, -0.35, 0, 7); x.fill();
    // the other arm hangs
    ink(x, [[842, 930], [862, 1010], [866, 1176]], { w: 3 }); ink(x, [[830, 1000], [840, 1090], [842, 1176]], { w: 2.4 }); ink(x, [[842, 1176], [866, 1176]], { w: 2.4 });
    shape(x, [[842, 1180], [866, 1180], [866, 1210], [854, 1222], [842, 1210]], PAPER); ink(x, [[842, 1180], [841, 1210], [854, 1222], [866, 1210], [866, 1180]], { w: 2.4, taper: 0.1 });
    // neck + head (3/4 to the left, looking down at her, a soft smile)
    shape(x, [[734, 846], [768, 846], [770, 892], [732, 892]], PAPER); ink(x, [[736, 846], [734, 890]], { w: 2.4 }); ink(x, [[766, 846], [770, 888]], { w: 2.4 });
    shape(x, [[692, 756], [694, 812], [716, 846], [748, 860], [784, 846], [806, 806], [810, 756], [752, 744]], PAPER);
    ink(x, [[694, 770], [696, 814], [718, 848], [748, 860], [784, 846], [804, 810]], { w: 3, taper: 0.1 });
    ink(x, [[806, 780], [818, 786], [818, 808], [804, 812]], { w: 2.4, taper: 0.2 });   // ear
    shape(x, [[688, 778], [684, 732], [700, 700], [736, 684], [778, 686], [808, 704], [820, 740], [818, 790], [808, 782], [806, 752], [790, 738], [770, 748], [752, 734], [734, 750], [712, 740], [700, 760]], INK);   // wet hair, in clumps
    [[700, 770], [716, 752], [736, 762], [756, 748]].forEach(([a, b]) => shape(x, [[a - 6, b - 14], [a + 6, b - 14], [a + 1, b + 10]], INK));
    eye(x, 718, 790, 13, -0.6, 0.45); eye(x, 762, 792, 14, -0.6, 0.45);
    ink(x, [[704, 770], [718, 766], [732, 770]], { w: 2.2, taper: 0.3 }); ink(x, [[748, 771], [762, 767], [778, 771]], { w: 2.2, taper: 0.3 });
    ink(x, [[730, 800], [722, 822], [732, 826]], { w: 1.8, taper: 0.3 });
    ink(x, [[722, 840], [734, 846], [748, 840]], { w: 2.4, taper: 0.3 });
    [[708, 704], [782, 700], [814, 760], [676, 980], [662, 1040]].forEach(([a, b]) => drop(x, a, b, 1));

    // ================================================================ the umbrella (the only colour), the hand on the shaft
    const top = loc([0, -24]), ferrule = loc([0, -52]);
    ink(x, [[HAND[0], HAND[1] + 30], top], { w: 3.4, taper: 0.03 }); ink(x, [top, ferrule], { w: 3.4, taper: 0.25 });
    ink(x, [[HAND[0] + 3, HAND[1] + 34], [HAND[0] + 5, HAND[1] + 58], [HAND[0] - 8, HAND[1] + 70], [HAND[0] - 20, HAND[1] + 60]], { w: 3.2 });
    shape(x, [[HAND[0] - 14, HAND[1] - 14], [HAND[0] + 14, HAND[1] - 16], [HAND[0] + 18, HAND[1] + 12], [HAND[0] - 2, HAND[1] + 20], [HAND[0] - 16, HAND[1] + 8]], PAPER);
    ink(x, [[HAND[0] - 14, HAND[1] - 14], [HAND[0] + 14, HAND[1] - 16], [HAND[0] + 18, HAND[1] + 12], [HAND[0] - 2, HAND[1] + 20], [HAND[0] - 16, HAND[1] + 8], [HAND[0] - 14, HAND[1] - 14]], { w: 2.6, taper: 0.06 });
    x.save(); canopyPath(x); x.fillStyle = RED; x.globalAlpha = 0.94; x.fill(); x.clip();
    x.globalAlpha = 1; x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(300, 260, { seed: 9, lo: 190, hi: 255, blur: 2 }), 150, 420, 700, 360);
    x.globalCompositeOperation = 'source-over'; const hl = x.createLinearGradient(...loc([0, -24]), ...loc([0, 136])); hl.addColorStop(0, 'rgba(255,235,220,0.3)'); hl.addColorStop(0.6, 'rgba(255,235,220,0)'); x.fillStyle = hl; x.fillRect(100, 400, 800, 420);
    x.strokeStyle = 'rgba(120,25,20,0.35)'; x.lineWidth = 16; canopyPath(x); x.stroke(); x.restore();
    ink(x, dome.map(loc), { w: 3.2, taper: 0.03 });
    for (let i = 1; i < tipsL.length; i++) { const a = tipsL[i - 1], b = tipsL[i]; ink(x, [loc(a), loc([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12]), loc(b)], { w: 2.6, taper: 0.1 }); }
    tipsL.forEach((t) => { ink(x, [loc([0, -24]), loc([t[0] * 0.6, t[1] * 0.25 - 14]), loc(t)], { w: 2, taper: 0.15 }); ink(x, [loc(t), loc([t[0] * 1.02, t[1] + 8])], { w: 2.4, taper: 0.3 }); });

    // ================================================================ HER storm cloud (only hers) + its rain, which the umbrella catches
    const CX = 430, CY = 388, CS = 0.8;
    const puffs = [[-150, 30, 62], [-90, -14, 76], [-10, -40, 88], [80, -20, 78], [150, 22, 60], [60, 40, 66], [-60, 44, 64]].map(([a, b, r]) => [a * CS, b * CS, r * CS]);
    x.save(); x.strokeStyle = INK; x.lineWidth = 6.4; puffs.forEach(([a, b, r]) => { x.beginPath(); x.arc(CX + a, CY + b, r, 0, 7); x.stroke(); });
    x.fillStyle = '#ddd5c9'; puffs.forEach(([a, b, r]) => { x.beginPath(); x.arc(CX + a, CY + b, r, 0, 7); x.fill(); }); x.restore();
    x.save(); x.beginPath(); puffs.forEach(([a, b, r]) => { x.moveTo(CX + a + r - 4, CY + b); x.arc(CX + a, CY + b, r - 4, 0, 7); }); x.clip();
    for (let i = 0; i < 70; i++) { const a = CX - 160 + q() * 320, b = CY + 14 + q() * 50; ink(x, [[a, b], [a + 14, b - 10]], { w: 1.2, color: '#8a8078', alpha: 0.55 }); }   // hatching on its belly
    x.restore();
    const rain = C.cv(W, H, (r) => { r.lineCap = 'round'; for (let i = 0; i < 260; i++) { const a = CX - 160 + q() * 320, b = CY + 90 + q() * 300, L = 20 + q() * 34; r.strokeStyle = `rgba(70,72,80,${0.3 + q() * 0.3})`; r.lineWidth = 1.3 + q() * 1.1; r.beginPath(); r.moveTo(a, b); r.lineTo(a - 3, b + L); r.stroke(); }
      r.globalCompositeOperation = 'destination-out'; canopyPath(r); r.fill(); const L0 = loc([-290, 120]), R0 = loc([290, 120]); r.beginPath(); r.moveTo(...L0); r.lineTo(...loc([0, -24])); r.lineTo(...R0); r.lineTo(R0[0], H); r.lineTo(L0[0], H); r.closePath(); r.fill(); });
    x.drawImage(rain, 0, 0);
    // the runoff: a stream off the right tip onto Eli's shoulder, drips off the left tip beside her
    const RT = loc([290, 120]), LT = loc([-290, 120]);
    for (let i = 0; i < 6; i++) { const y0 = RT[1] + 14 + i * 34; ink(x, [[RT[0] + 2 + i * 0.5, y0], [RT[0] + 3 + i * 0.6, y0 + 20]], { w: 2, color: '#5b6470', alpha: 0.7 }); }
    for (let i = 0; i < 5; i++) { const y0 = LT[1] + 20 + i * 70; ink(x, [[LT[0] - 2, y0], [LT[0] - 3, y0 + 22]], { w: 1.8, color: '#5b6470', alpha: 0.6 }); }
    drop(x, RT[0] + 2, RT[1] + 8, 1.1); drop(x, LT[0] - 2, LT[1] + 8, 1);
  });
  return { canvas: page, hook: ['WHOSE *HEART*', 'DID I BREAK?'], clean: { y: 0.062, size: 80, color: '#26211e', accent: '#c63b30', shadow: 'rgba(242,235,221,0)' }, grain: 0.04, vignette: 0.1 };
}
