// CLEAN 4: Line + One Accent. Hand-inked line art on cream paper; the only colour is one red thing.
// Niche: emotional / poetic / relationship + heartbreak stories, quiet "rule of the heart" stories.
export default async function (C) {
  const { W, H } = C, K = 2, INK = '#26211e', RED = '#c63b30', PAPER = '#f2ebdd', G = 1548; // G = ground line
  const q = C.rng(21);
  // Catmull-Rom through points, drawn as a tapered, slightly uneven ink line
  const spline = (pts, closed) => { const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]], o = [];
    for (let i = 1; i < P.length - 2; i++) { const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]], n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 2.5));
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (-a[j] + c[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t3))); } }
    o.push(closed ? o[0] : P[P.length - 2]); return o; };
  const ink = (x, pts, { w = 3.2, taper = 0.25, color = INK, closed = false, alpha = 1 } = {}) => { const o = spline(pts, closed), ph = q() * 9;
    x.save(); x.strokeStyle = color; x.globalAlpha = alpha; x.lineCap = 'round';
    for (let i = 1; i < o.length; i++) { const t = i / o.length, tp = closed ? 1 : Math.min(1, t / taper, (1 - t) / taper); x.lineWidth = w * (0.3 + 0.7 * Math.sqrt(Math.max(0, tp))) * (0.82 + 0.18 * Math.sin(ph + i * 0.09)); x.beginPath(); x.moveTo(...o[i - 1]); x.lineTo(...o[i]); x.stroke(); }
    x.restore(); return o; };
  const shape = (x, pts, fillStyle) => { const o = spline(pts, true); x.beginPath(); x.moveTo(...o[0]); o.forEach((p) => x.lineTo(...p)); x.closePath(); x.fillStyle = fillStyle; x.fill(); return o; };
  const tilt = (pts, a = 0.2, o = [318, 850]) => pts.map(([px, py]) => [o[0] + (px - o[0]) * Math.cos(a) - (py - o[1]) * Math.sin(a), o[1] + (px - o[0]) * Math.sin(a) + (py - o[1]) * Math.cos(a)]);
  // umbrella: canopy in a local frame (shaft = local +y), tilted away from her, over the empty seat
  const HAND = [470, 974], UA = 0.52, SL = 452, UT = [HAND[0] + SL * Math.sin(UA), HAND[1] - SL * Math.cos(UA)];
  const loc = (p) => [UT[0] + p[0] * Math.cos(UA) - p[1] * Math.sin(UA), UT[1] + p[0] * Math.sin(UA) + p[1] * Math.cos(UA)];
  const dome = [[-290, 120], [-272, 62], [-205, 12], [-105, -16], [0, -24], [105, -16], [205, 12], [272, 62], [290, 120]];
  const tipsL = [[290, 120], [205, 130], [0, 136], [-205, 130], [-290, 120]];
  const canopyPath = (x) => { const d = spline(dome.map(loc), false); x.beginPath(); x.moveTo(...d[0]); d.forEach((p) => x.lineTo(...p));
    for (let i = 1; i < tipsL.length; i++) { const a = tipsL[i - 1], b = tipsL[i], c = loc([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 24]); x.quadraticCurveTo(...c, ...loc(b)); } x.closePath(); };

  const page = C.cv(W * K, H * K, (x) => {
    x.scale(K, K);
    // paper
    x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
    x.globalAlpha = 0.5; x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(540, 960, { seed: 4, lo: 214, hi: 255, blur: 0.6 }), 0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(150,120,90,${0.04 + q() * 0.05})`; x.lineWidth = 0.8; const a = q() * W, b = q() * H; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + (q() - 0.5) * 30, b + (q() - 0.5) * 30, a + (q() - 0.5) * 50, b + (q() - 0.5) * 50); x.stroke(); }
    // far street lamp, light ink
    ink(x, [[92, G], [92, 1000], [92, 660]], { w: 3, color: '#958c84', taper: 0.04 }); ink(x, [[92, 662], [110, 632], [146, 626]], { w: 3, color: '#958c84' });
    ink(x, [[126, 626], [168, 626], [176, 650], [118, 650], [126, 626]], { w: 2.4, color: '#958c84', taper: 0.05 });
    // ground + puddles (the red echo in the puddle under the bench)
    ink(x, [[30, G], [400, G - 2], [700, G + 2], [1050, G - 1]], { w: 3, taper: 0.06 });
    for (let i = 0; i < 24; i++) { const a = 40 + q() * 1000, b = G + 30 + q() * 230; ink(x, [[a, b], [a + 30 + q() * 50, b + (q() - 0.5) * 3]], { w: 1.6, color: '#7d746c', alpha: 0.55 }); }
    x.save(); x.beginPath(); x.ellipse(735, G + 72, 230, 28, 0, 0, 7); x.clip();
    x.filter = 'blur(9px)'; x.fillStyle = 'rgba(198,59,48,0.32)'; x.beginPath(); x.ellipse(720, G + 74, 120, 16, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(198,59,48,0.22)'; x.beginPath(); x.ellipse(780, G + 80, 80, 10, 0, 0, 7); x.fill(); x.filter = 'none'; x.restore();
    ink(x, [[505, G + 72], [600, G + 46], [735, G + 43], [880, G + 48], [965, G + 72], [860, G + 98], [735, G + 101], [600, G + 96], [505, G + 72]], { w: 2, color: '#5b534d', taper: 0.05 });
    ink(x, [[150, G + 42], [240, G + 28], [340, G + 32], [400, G + 46], [310, G + 62], [200, G + 60], [150, G + 42]], { w: 1.8, color: '#5b534d', taper: 0.05 });
    [[270, G + 44, 26], [700, G + 72, 40], [800, G + 76, 24]].forEach(([a, b, r]) => { x.strokeStyle = 'rgba(60,55,50,0.5)'; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, b, r, r * 0.2, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(a, b, r * 0.5, r * 0.1, 0, 0, 7); x.stroke(); });
    // bench (front view): two back slats, seat, posts, legs
    const S0 = G - 230;
    [[S0 - 110, S0 - 82], [S0 - 64, S0 - 36]].forEach(([t, b]) => { shape(x, [[480, t], [990, t], [990, b], [480, b]], 'rgba(226,216,198,0.5)'); ink(x, [[480, t], [990, t]], { w: 2.8, taper: 0.02 }); ink(x, [[480, b], [990, b]], { w: 2.8, taper: 0.02 }); ink(x, [[480, t], [480, b]], { w: 2.4, taper: 0.1 }); ink(x, [[990, t], [990, b]], { w: 2.4, taper: 0.1 }); });
    shape(x, [[470, S0], [1000, S0], [1000, S0 + 30], [470, S0 + 30]], 'rgba(226,216,198,0.6)');
    ink(x, [[470, S0], [1000, S0]], { w: 3.2, taper: 0.02 }); ink(x, [[470, S0 + 30], [1000, S0 + 30]], { w: 3.2, taper: 0.02 }); ink(x, [[470, S0], [470, S0 + 30]], { w: 2.6, taper: 0.1 }); ink(x, [[1000, S0], [1000, S0 + 30]], { w: 2.6, taper: 0.1 });
    [[500, 1], [970, -1]].forEach(([a, s]) => { ink(x, [[a, S0 - 128], [a, S0]], { w: 3 }); ink(x, [[a, S0 + 30], [a - s * 6, S0 + 130], [a + s * 3, G - 2]], { w: 3.4 }); ink(x, [[a + s * 3, G - 2], [a - s * 20, G]], { w: 3 }); });
    // the girl in profile, facing the bench: black hair, black tights, light coat
    const hair = tilt([[332, 692], [300, 668], [262, 680], [238, 716], [228, 780], [226, 860], [220, 940], [228, 1000], [244, 1024], [252, 996], [262, 1018], [270, 980], [282, 1000], [286, 950], [292, 880], [300, 830], [304, 790], [316, 744], [328, 712]]);
    shape(x, hair, INK);
    [[[296, 684], [266, 720], [252, 820], [248, 960]], [[310, 690], [286, 740], [272, 840], [266, 980]], [[280, 680], [252, 730], [240, 860], [236, 990]]].forEach((s) => ink(x, tilt(s), { w: 1.4, color: '#efe6d6', alpha: 0.5 }));
    const prof = tilt([[332, 694], [345, 716], [349, 738], [346, 749], [357, 771], [366, 784], [356, 789], [354, 796], [358, 801], [352, 806], [355, 813], [348, 820], [350, 833], [338, 845], [318, 849]]);
    shape(x, [...prof, ...tilt([[300, 850], [298, 780], [316, 730]])], PAPER);
    ink(x, prof, { w: 3, taper: 0.12 });
    ink(x, tilt([[327, 760], [334, 764], [342, 764]]), { w: 2.6 }); [[330, 763], [335, 765], [340, 765]].forEach((p) => { const [a] = tilt([p]); ink(x, [a, [a[0] + 1, a[1] + 7]], { w: 1.3 }); });
    ink(x, tilt([[326, 744], [338, 740], [347, 741]]), { w: 1.8, taper: 0.4 });
    // legs (black tights) + ankle boots
    shape(x, [[318, 1326], [344, 1326], [346, 1420], [340, G - 30], [330, G - 30], [322, 1420]], INK);
    shape(x, [[276, 1326], [302, 1326], [304, 1420], [298, G - 30], [288, G - 30], [280, 1420]], INK);
    shape(x, [[328, G - 34], [346, G - 36], [350, G - 18], [384, G - 10], [386, G], [328, G], [326, G - 14]], INK);
    shape(x, [[286, G - 34], [302, G - 36], [304, G - 18], [334, G - 10], [336, G], [284, G], [284, G - 14]], '#3a3330');
    // coat: light wash + ink, belt, collar, pocket
    const coat = [[300, 902], [330, 898], [356, 926], [360, 1000], [350, 1062], [362, 1130], [372, 1240], [382, 1330], [300, 1338], [222, 1332], [228, 1250], [240, 1140], [254, 1064], [246, 1010], [256, 930], [282, 904]];
    shape(x, coat, '#e3d9c6');
    const nk = tilt([[318, 849]])[0];
    ink(x, [nk, [nk[0] - 2, 902]], { w: 2.6 }); ink(x, [[283, 868], [282, 905]], { w: 2.2 });
    ink(x, [[296, 904], [330, 898], [356, 926], [344, 962], [330, 944]], { w: 2.8 });
    ink(x, [[256, 930], [282, 904], [298, 904]], { w: 3 });
    ink(x, [[352, 946], [360, 1000], [350, 1062], [362, 1130], [372, 1240], [382, 1330]], { w: 3.2, taper: 0.06 });
    ink(x, [[256, 930], [246, 1010], [254, 1064], [240, 1140], [228, 1250], [222, 1332]], { w: 3.2, taper: 0.06 });
    ink(x, [[222, 1332], [262, 1340], [300, 1336], [342, 1340], [382, 1330]], { w: 3, taper: 0.1 });
    ink(x, [[254, 1058], [300, 1064], [349, 1060]], { w: 2.4 }); ink(x, [[254, 1074], [300, 1080], [351, 1076]], { w: 2.4 });
    ink(x, [[340, 1076], [334, 1116], [338, 1160]], { w: 2 }); ink(x, [[348, 1076], [354, 1118], [350, 1150]], { w: 2 });
    ink(x, [[300, 1100], [302, 1220], [298, 1334]], { w: 1.4, color: '#8a8078' }); ink(x, [[300, 1160], [336, 1158]], { w: 1.8 });
    // the arm, holding the umbrella out over the bench
    shape(x, [[300, 930], [340, 940], [400, 990], [462, 958], [470, 984], [402, 1030], [366, 1020], [316, 970]], '#e3d9c6');
    ink(x, [[300, 930], [340, 942], [400, 990], [458, 962]], { w: 3 }); ink(x, [[316, 972], [366, 1020], [402, 1030], [462, 994]], { w: 3 });
    ink(x, [[452, 958], [462, 996]], { w: 2.6 }); ink(x, [[340, 990], [376, 1006]], { w: 1.4, color: '#8a8078' });
    ink(x, [[460, 962], [474, 956], [486, 962], [484, 986], [470, 992], [462, 984]], { w: 2.6, taper: 0.1 });
    // drips from her hair
    [[232, 1042], [256, 1064], [244, 1104]].forEach(([a, b]) => { x.fillStyle = 'rgba(120,140,160,0.25)'; x.beginPath(); x.ellipse(a, b, 4, 6, 0, 0, 7); x.fill(); ink(x, [[a, b - 10], [a + 4, b + 2], [a, b + 6], [a - 4, b + 2], [a, b - 10]], { w: 1.2, taper: 0.05 }); });
    // umbrella: shaft + J handle, red watercolour canopy, ink outline + ribs
    const top = loc([0, -24]), ferrule = loc([0, -52]);
    ink(x, [[HAND[0], HAND[1] + 10], top], { w: 3.4, taper: 0.03 }); ink(x, [top, ferrule], { w: 3.4, taper: 0.25 });
    ink(x, [[HAND[0] + 1, HAND[1] + 14], [HAND[0] + 3, HAND[1] + 38], [HAND[0] - 10, HAND[1] + 50], [HAND[0] - 22, HAND[1] + 40]], { w: 3.2 });
    x.save(); canopyPath(x); x.fillStyle = RED; x.globalAlpha = 0.94; x.fill(); x.clip();
    x.globalAlpha = 1; x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(300, 260, { seed: 9, lo: 190, hi: 255, blur: 2 }), 330, 440, 620, 520);
    x.globalCompositeOperation = 'source-over'; const hl = x.createLinearGradient(...loc([0, -24]), ...loc([0, 136])); hl.addColorStop(0, 'rgba(255,235,220,0.3)'); hl.addColorStop(0.6, 'rgba(255,235,220,0)'); x.fillStyle = hl; x.fillRect(250, 380, 800, 620);
    x.strokeStyle = 'rgba(120,25,20,0.35)'; x.lineWidth = 16; canopyPath(x); x.stroke(); x.restore();
    ink(x, dome.map(loc), { w: 3.2, taper: 0.03 });
    for (let i = 1; i < tipsL.length; i++) { const a = tipsL[i - 1], b = tipsL[i]; ink(x, [loc(a), loc([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12]), loc(b)], { w: 2.6, taper: 0.1 }); }
    tipsL.forEach((t) => { ink(x, [loc([0, -24]), loc([t[0] * 0.6, t[1] * 0.25 - 14]), loc(t)], { w: 2, taper: 0.15 }); ink(x, [loc(t), loc([t[0] * 1.02, t[1] + 8])], { w: 2.4, taper: 0.3 }); });
    // rain: everywhere except the dry pocket under the umbrella (wind from the left)
    const rain = C.cv(W, H, (r) => { r.lineCap = 'round'; for (let i = 0; i < 900; i++) { const a = q() * W * 1.1 - 60, b = 400 + q() * 1220, L = 22 + q() * 40; r.strokeStyle = `rgba(70,72,80,${0.22 + q() * 0.24})`; r.lineWidth = 1.2 + q() * 1.1; r.beginPath(); r.moveTo(a, b); r.lineTo(a + L * 0.22, b + L); r.stroke(); }
      r.globalCompositeOperation = 'destination-out'; const L0 = loc([-290, 120]), R0 = loc([290, 120]), d = 1000; canopyPath(r); r.fill(); r.beginPath(); r.moveTo(...L0); r.lineTo(...loc([0, -24])); r.lineTo(...R0); r.lineTo(R0[0] + d * 0.22, R0[1] + d); r.lineTo(L0[0] + d * 0.22, L0[1] + d); r.closePath(); r.fill(); });
    x.drawImage(rain, 0, 0);
    [[300, 690], [262, 905], [480, S0], [520, S0 - 2], [180, G - 2], [420, G - 2], [1000, G - 2]].forEach(([a, b]) => { ink(x, [[a - 8, b - 2], [a - 4, b - 10]], { w: 1.4, color: '#5b534d' }); ink(x, [[a + 8, b - 2], [a + 4, b - 10]], { w: 1.4, color: '#5b534d' }); });
  });
  return { canvas: page, hook: ['SHE HOLDS AN UMBRELLA', 'FOR *NOBODY*'], clean: { y: 0.09, size: 92, color: '#26211e', accent: '#c63b30', shadow: 'rgba(242,235,221,0)' }, grain: 0.04, vignette: 0.12 };
}
