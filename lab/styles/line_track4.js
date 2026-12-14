// LINE ART: "Track Four" (owner's script, 14 Dec 2026), frame 0, real 2D ink line art (the line212.js technique).
// "Every year on June 3rd... an old man buys two tickets for the 6 PM train. And never gets on."
// Walter, close + centred on the platform, two RED tickets in his hands (the only colour); behind him the 6 PM train pulls away.
// The words live in the world (rule 15: no hook-text box): the board JUNE 3 / 6:00 PM / TRACK 4, the clock at 6:00.
export default async function (C) {
  const { W, H } = C, K = 2, INK = '#26211e', RED = '#c63b30', PAPER = '#f2ebdd', WASH = '#d6ccb9', FAR = '#958c84';
  const q = C.rng(1974);
  const spline = (pts, closed) => { const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]], o = [];
    for (let i = 1; i < P.length - 2; i++) { const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]], n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 2.5));
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (-a[j] + c[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t3))); } }
    o.push(closed ? o[0] : P[P.length - 2]); return o; };
  const ink = (x, pts, { w = 3.2, taper = 0.25, color = INK, closed = false, alpha = 1 } = {}) => { const o = spline(pts, closed), ph = q() * 9;
    x.save(); x.strokeStyle = color; x.globalAlpha = alpha; x.lineCap = 'round';
    for (let i = 1; i < o.length; i++) { const t = i / o.length, tp = closed ? 1 : Math.min(1, t / taper, (1 - t) / taper); x.lineWidth = w * (0.3 + 0.7 * Math.sqrt(Math.max(0, tp))) * (0.82 + 0.18 * Math.sin(ph + i * 0.09)); x.beginPath(); x.moveTo(...o[i - 1]); x.lineTo(...o[i]); x.stroke(); }
    x.restore(); return o; };
  const shape = (x, pts, fillStyle) => { const o = spline(pts, true); x.beginPath(); x.moveTo(...o[0]); o.forEach((p) => x.lineTo(...p)); x.closePath(); x.fillStyle = fillStyle; x.fill(); return o; };
  const seg = (x, pts, o = {}) => { for (let i = 1; i < pts.length; i++) ink(x, [pts[i - 1], pts[i]], { taper: 0.02, ...o }); };
  const poly = (x, pts, fill) => { x.beginPath(); x.moveTo(...pts[0]); pts.forEach((p) => x.lineTo(...p)); x.closePath(); x.fillStyle = fill; x.fill(); };
  const font = (x, t, px, cx, cy, col = INK, w = 900, fam = 'Anton, sans-serif') => { x.fillStyle = col; x.font = `${w} ${px}px ${fam}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, cx, cy); };
  const eye = (x, cx, cy, s, gx, gy, lid = 0) => {
    ink(x, [[cx - s, cy + 2], [cx - s * 0.4, cy - s * 0.5], [cx + s * 0.5, cy - s * 0.46], [cx + s, cy + 1]], { w: 3.2, taper: 0.3 });
    ink(x, [[cx - s * 0.7, cy + s * 0.42], [cx, cy + s * 0.52], [cx + s * 0.7, cy + s * 0.36]], { w: 1.3, color: '#6d645c', taper: 0.4 });
    x.save(); x.beginPath(); x.ellipse(cx, cy + 2, s, s * 0.5, 0, 0, 7); x.clip();
    x.fillStyle = INK; x.beginPath(); x.ellipse(cx + gx * s * 0.4, cy + 2 + gy * s * 0.3, s * 0.4, s * 0.46, 0, 0, 7); x.fill();
    x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(cx + gx * s * 0.4 - s * 0.13, cy - s * 0.12 + lid * s * 0.4, s * 0.12, 0, 7); x.fill();
    if (lid) { x.fillStyle = '#efe6d6'; x.fillRect(cx - s * 1.2, cy - s, s * 2.4, s * (0.52 + lid)); }
    x.restore(); if (lid) ink(x, [[cx - s * 0.95, cy + s * (lid - 0.2)], [cx, cy + s * (lid - 0.5)], [cx + s, cy + s * (lid - 0.25)]], { w: 3.4, taper: 0.3 }); };

  const page = C.cv(W * K, H * K, (x) => {
    x.scale(K, K);
    // ---- paper
    x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
    x.globalAlpha = 0.5; x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(540, 960, { seed: 4, lo: 214, hi: 255, blur: 0.6 }), 0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(150,120,90,${0.04 + q() * 0.05})`; x.lineWidth = 0.8; const a = q() * W, b = q() * H; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + (q() - 0.5) * 30, b + (q() - 0.5) * 30, a + (q() - 0.5) * 50, b + (q() - 0.5) * 50); x.stroke(); }

    // ---- the station, in light far ink, everything running to one vanishing point (left, behind him)
    const VP = [250, 990];
    const toVP = (p, t) => [p[0] + (VP[0] - p[0]) * t, p[1] + (VP[1] - p[1]) * t];
    ink(x, [[1080, 430], toVP([1080, 430], 0.44)], { w: 2.4, color: FAR, taper: 0.03 });   // canopy edge (far right)
    ink(x, [[1080, 1580], toVP([1080, 1580], 0.86)], { w: 2.2, color: FAR, taper: 0.03 });   // back of the platform
    for (const t of [0.22, 0.42]) seg(x, [toVP([1080, 430], t), toVP([1080, 1580], t)], { w: 2.4 - t * 1.6, color: FAR });   // canopy posts
    ink(x, [[330, 1920], toVP([330, 1920], 0.96)], { w: 2.8, color: FAR, taper: 0.03 });   // platform edge
    ink(x, [[-260, 1920], toVP([-260, 1920], 0.97)], { w: 2, color: FAR, taper: 0.03 }); ink(x, [[150, 1920], toVP([150, 1920], 0.97)], { w: 2, color: FAR, taper: 0.03 });   // rails
    for (let i = 0; i < 10; i++) { const t = 1 - Math.pow(0.76, i + 1); seg(x, [toVP([-330, 1920], t), toVP([220, 1920], t)], { w: 1.3, color: '#bdb4a9' }); }   // sleepers
    for (let i = 0; i < 18; i++) { const t = q() * 0.8, a = toVP([1080, 1650 + q() * 260], t); ink(x, [a, [a[0] + 24 + q() * 30, a[1] + (q() - 0.5) * 2]], { w: 1.4, color: '#a39a90', alpha: 0.5 }); }
    // the 6 PM train, pulling away down track four (rear carriage + speed lines)
    { const cx = 260, cy = 880, w = 180, h = 200;
      x.fillStyle = '#e6ddcc'; x.beginPath(); x.moveTo(cx - w / 2, cy + h / 2); x.lineTo(cx - w / 2, cy - h / 2 + 34); x.quadraticCurveTo(cx, cy - h / 2 - 16, cx + w / 2, cy - h / 2 + 34); x.lineTo(cx + w / 2, cy + h / 2); x.closePath(); x.fill();
      ink(x, [[cx - w / 2, cy + h / 2], [cx - w / 2, cy - h / 2 + 34], [cx - 40, cy - h / 2 - 2], [cx + 40, cy - h / 2 - 2], [cx + w / 2, cy - h / 2 + 34], [cx + w / 2, cy + h / 2]], { w: 2.6, color: '#6d645c', taper: 0.04 });
      ink(x, [[cx - w / 2, cy + h / 2], [cx + w / 2, cy + h / 2]], { w: 2.4, color: '#6d645c' });
      ink(x, [[cx - 30, cy - 50], [cx + 30, cy - 50], [cx + 30, cy + 70], [cx - 30, cy + 70], [cx - 30, cy - 50]], { w: 2, color: '#6d645c', taper: 0.05 });   // the rear door
      for (const s of [-1, 1]) ink(x, [[cx + s * 52, cy - 46], [cx + s * 80, cy - 46], [cx + s * 80, cy - 6], [cx + s * 52, cy - 6], [cx + s * 52, cy - 46]], { w: 1.8, color: '#6d645c', taper: 0.05 });
      for (const s of [-1, 1]) { x.fillStyle = '#6d645c'; x.beginPath(); x.arc(cx + s * 66, cy + 84, 8, 0, 7); x.fill(); }   // tail lamps (unlit ink)
      ink(x, [[cx - w / 2 + 10, cy + h / 2], [cx - w / 2 + 14, cy + h / 2 + 18]], { w: 2, color: '#6d645c' }); ink(x, [[cx + w / 2 - 10, cy + h / 2], [cx + w / 2 - 14, cy + h / 2 + 18]], { w: 2, color: '#6d645c' });
      for (let i = 0; i < 9; i++) { const y = cy - 80 + i * 22, a = cx + w / 2 + 16 + q() * 30; ink(x, [[a, y], [a + 70 + q() * 70, y + (y - VP[1]) * 0.12]], { w: 1.5, color: '#8a8078', alpha: 0.6 }); }   // speed lines: it is leaving
      for (let i = 0; i < 6; i++) { const y = cy - 70 + i * 28, a = cx - w / 2 - 16 - q() * 26; ink(x, [[a, y], [a - 50 - q() * 50, y + (y - VP[1]) * 0.1]], { w: 1.5, color: '#8a8078', alpha: 0.6 }); } }

    // ---- the departures board (hangs from the canopy) + the station clock at 6:00
    { const bx = 540, by = 300, bw = 600, bh = 176;
      seg(x, [[bx - 220, 0], [bx - 220, by - bh / 2]], { w: 2.2, color: '#6d645c' }); seg(x, [[bx + 220, 0], [bx + 220, by - bh / 2]], { w: 2.2, color: '#6d645c' });
      x.fillStyle = '#ece4d4'; x.fillRect(bx - bw / 2, by - bh / 2, bw, bh);
      seg(x, [[bx - bw / 2, by - bh / 2], [bx + bw / 2, by - bh / 2], [bx + bw / 2, by + bh / 2], [bx - bw / 2, by + bh / 2], [bx - bw / 2, by - bh / 2]], { w: 3.2 });
      ink(x, [[bx - bw / 2 + 12, by - 24], [bx + bw / 2 - 12, by - 24]], { w: 1.4, color: '#8a8078' });
      font(x, 'JUNE 3', 44, bx, by - 52, '#3b3430');
      font(x, '6:00 PM  ·  TRACK 4', 66, bx, by + 30); }
    { const cx = 900, cy = 560, r = 62;
      seg(x, [[cx, 0], [cx, cy - r]], { w: 2.2, color: '#6d645c' });
      x.fillStyle = '#f7f1e6'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      const P = []; for (let k = 0; k <= 40; k++) { const t = (k / 40) * Math.PI * 2; P.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } ink(x, P, { w: 3, taper: 0.02 });
      for (let k = 0; k < 12; k++) { const t = (k / 12) * Math.PI * 2; ink(x, [[cx + Math.cos(t) * r * 0.8, cy + Math.sin(t) * r * 0.8], [cx + Math.cos(t) * r * 0.9, cy + Math.sin(t) * r * 0.9]], { w: k % 3 ? 1.4 : 2.6 }); }
      ink(x, [[cx, cy], [cx, cy - r * 0.72]], { w: 2.6, taper: 0.2 }); ink(x, [[cx, cy], [cx, cy + r * 0.5]], { w: 3.6, taper: 0.2 }); x.fillStyle = INK; x.beginPath(); x.arc(cx, cy, 4, 0, 7); x.fill(); }

    // ================================================================ WALTER (close, centred, 3/4 to the left: watching the train go)
    // coat (old wool, a shade darker than the paper), down past the bottom of the frame
    const coat = [[590, 950], [664, 962], [744, 990], [790, 1060], [806, 1300], [816, 1960], [376, 1960], [384, 1300], [400, 1060], [440, 990], [516, 962]];
    poly(x, coat, WASH);
    for (let i = 0; i < 140; i++) { const a = 400 + q() * 390, b = 1010 + q() * 900; ink(x, [[a, b], [a + 8, b + 12]], { w: 1, color: '#8a8078', alpha: 0.35 }); }   // wool hatching
    ink(x, [[440, 990], [404, 1060], [390, 1300], [376, 1960]], { w: 3.4, taper: 0.04 }); ink(x, [[744, 990], [786, 1060], [800, 1300], [816, 1960]], { w: 3.4, taper: 0.04 });
    ink(x, [[440, 990], [516, 962], [560, 952]], { w: 3.2 }); ink(x, [[744, 990], [664, 962], [622, 952]], { w: 3.2 });
    // shirt + tie in the V of the lapels
    shape(x, [[560, 952], [622, 952], [600, 1060], [588, 1080]], '#f6f0e4');
    shape(x, [[582, 968], [600, 968], [606, 1050], [592, 1074], [578, 1050]], INK);
    ink(x, [[560, 952], [590, 990], [622, 952]], { w: 2.4 });
    ink(x, [[548, 954], [566, 1040], [588, 1100], [590, 1250]], { w: 3 }); ink(x, [[632, 954], [616, 1040], [594, 1100]], { w: 3 });   // lapels
    ink(x, [[548, 954], [520, 1000], [556, 1010]], { w: 2.4 }); ink(x, [[632, 954], [662, 1000], [626, 1012]], { w: 2.4 });
    for (const y of [1300, 1440, 1580]) { x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath(); x.arc(612, y, 9, 0, 7); x.stroke(); }   // buttons
    // sleeves coming in to his hands at the middle
    for (const sd of [1, -1]) { const X = (v) => 594 + (v - 594) * sd;
      poly(x, [[X(440), 990], [X(404), 1090], [X(408), 1200], [X(470), 1180], [X(522), 1150], [X(512), 1104], [X(458), 1128], [X(452), 1060]], WASH);
      ink(x, [[X(440), 990], [X(404), 1090], [X(408), 1198]], { w: 3.2 }); ink(x, [[X(408), 1198], [X(470), 1180], [X(522), 1152]], { w: 3.2 });
      ink(x, [[X(452), 1070], [X(458), 1128], [X(512), 1106]], { w: 2.4 }); ink(x, [[X(512), 1104], [X(522), 1152]], { w: 2.4 }); }
    // THE TWO TICKETS (the only red), fanned in his hands
    const ticket = (cx, cy, a) => { x.save(); x.translate(cx, cy); x.rotate(a);
      x.fillStyle = RED; x.globalAlpha = 0.95; x.fillRect(-82, -40, 164, 80); x.globalAlpha = 1;
      x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(80, 40, { seed: 11 + Math.round(cx), lo: 196, hi: 255, blur: 1 }), -82, -40, 164, 80); x.globalCompositeOperation = 'source-over';
      x.strokeStyle = 'rgba(120,25,20,0.4)'; x.lineWidth = 8; x.strokeRect(-82, -40, 164, 80);
      ink(x, [[-82, -40], [82, -40], [82, 40], [-82, 40], [-82, -40]], { w: 2.6, taper: 0.02 });
      for (let k = 0; k < 9; k++) { x.fillStyle = PAPER; x.beginPath(); x.arc(42, -34 + k * 8.5, 1.8, 0, 7); x.fill(); }   // perforation
      font(x, '6:00 PM', 26, -18, -12, '#2a1512'); font(x, 'TRACK 4', 18, -18, 16, '#2a1512', 700, "'Inter', sans-serif"); x.restore(); };
    ticket(568, 1070, -0.18); ticket(626, 1062, 0.12);
    // hands (old, knuckly) holding them
    for (const [hx, s] of [[530, 1], [660, -1]]) {
      shape(x, [[hx - 26 * s, 1112], [hx + 4 * s, 1090], [hx + 30 * s, 1096], [hx + 36 * s, 1124], [hx + 10 * s, 1146], [hx - 22 * s, 1142]], '#efe6d6');
      ink(x, [[hx - 26 * s, 1112], [hx + 4 * s, 1090], [hx + 30 * s, 1096], [hx + 36 * s, 1124], [hx + 10 * s, 1146], [hx - 22 * s, 1142], [hx - 26 * s, 1112]], { w: 2.6, taper: 0.06 });
      ink(x, [[hx + 6 * s, 1096], [hx + 22 * s, 1082], [hx + 34 * s, 1084]], { w: 2.4, taper: 0.2 });   // thumb on the tickets
      for (const k of [0, 1, 2]) ink(x, [[hx + (8 + k * 9) * s, 1128 + k * 2], [hx + (12 + k * 9) * s, 1138]], { w: 1.2, color: '#8a8078' }); }
    // neck + collar
    shape(x, [[556, 900], [634, 900], [640, 958], [552, 958]], '#efe6d6'); ink(x, [[562, 918], [558, 954]], { w: 2.4 }); ink(x, [[630, 910], [636, 952]], { w: 2.4 });
    ink(x, [[574, 932], [590, 940], [608, 934]], { w: 1.2, color: '#8a8078' });
    // head: face outline (3/4 left), white hair at the side, ear, flat cap
    const face = [[506, 712], [498, 760], [494, 800], [500, 842], [512, 880], [540, 914], [578, 930], [620, 922], [654, 894], [672, 850], [676, 790], [672, 730]];
    shape(x, face, '#efe6d6');
    ink(x, [[498, 760], [494, 800], [500, 842], [512, 880], [540, 914], [578, 930], [620, 922], [654, 894], [670, 856]], { w: 3.2, taper: 0.08 });
    shape(x, [[664, 760], [690, 764], [704, 800], [700, 850], [684, 872], [668, 860]], '#f7f2e8');   // white hair over the ear
    for (let i = 0; i < 7; i++) ink(x, [[668 + i * 4, 764 + i * 2], [676 + i * 4, 820 + i * 7]], { w: 1.2, color: '#8a8078' });
    ink(x, [[664, 760], [690, 764], [704, 800], [700, 850], [684, 872]], { w: 2.2, taper: 0.1, color: '#5b534d' });
    ink(x, [[668, 800], [690, 806], [694, 836], [672, 846]], { w: 2.4, taper: 0.2 });   // ear
    shape(x, [[470, 744], [488, 700], [520, 660], [584, 640], [652, 646], [700, 676], [712, 730], [700, 764], [600, 748], [520, 746]], '#8f8578');   // flat cap
    ink(x, [[470, 744], [488, 700], [520, 660], [584, 640], [652, 646], [700, 676], [712, 730], [700, 764]], { w: 3.2, taper: 0.06 });
    ink(x, [[448, 752], [520, 744], [600, 748], [700, 764]], { w: 3.4, taper: 0.08 });   // brim
    ink(x, [[448, 752], [470, 742]], { w: 3 }); ink(x, [[540, 664], [600, 700], [640, 744]], { w: 1.6, color: '#3b3430' });
    for (let i = 0; i < 40; i++) { const a = 500 + q() * 190, b = 660 + q() * 80; ink(x, [[a, b], [a + 7, b + 5]], { w: 1, color: '#3b3430', alpha: 0.35 }); }   // tweed
    // face: forehead lines, white brows, eyes looking left at the train, wrinkles, nose, white moustache, a small closed mouth
    ink(x, [[520, 768], [560, 764], [600, 768]], { w: 1.4, color: '#8a8078', taper: 0.3 });
    shape(x, [[510, 792], [532, 782], [556, 776], [558, 786], [532, 790]], '#f7f2e8'); ink(x, [[510, 794], [532, 784], [558, 776]], { w: 2.8, color: '#5b534d', taper: 0.25 });
    shape(x, [[584, 778], [608, 784], [636, 792], [638, 800], [608, 792]], '#f7f2e8'); ink(x, [[584, 778], [610, 786], [640, 796]], { w: 2.8, color: '#5b534d', taper: 0.25 });
    eye(x, 532, 808, 15, -0.8, 0.25, 0.42); eye(x, 606, 810, 16, -0.8, 0.25, 0.42);
    ink(x, [[518, 826], [534, 832], [550, 826]], { w: 1.2, color: '#8a8078', taper: 0.3 }); ink(x, [[592, 828], [608, 834], [626, 828]], { w: 1.2, color: '#8a8078', taper: 0.3 });   // under-eye bags
    ink(x, [[628, 798], [646, 792]], { w: 1.3, color: '#6d645c' }); ink(x, [[630, 808], [650, 808]], { w: 1.3, color: '#6d645c' }); ink(x, [[628, 818], [646, 824]], { w: 1.3, color: '#6d645c' });   // crow's feet
    ink(x, [[562, 806], [556, 834], [540, 858], [552, 866], [566, 862]], { w: 2.6, taper: 0.2 });   // nose
    ink(x, [[578, 860], [588, 880]], { w: 1.3, color: '#8a8078' }); ink(x, [[520, 864], [526, 892]], { w: 1.3, color: '#8a8078' });   // folds
    const mo = [[520, 890], [532, 874], [552, 866], [570, 872], [590, 866], [608, 876], [614, 892], [598, 888], [580, 884], [566, 886], [548, 884], [532, 890]];
    shape(x, mo, '#f7f2e8'); ink(x, [...mo, mo[0]], { w: 2.2, taper: 0.02, color: '#5b534d', closed: true });
    ink(x, [[548, 876], [536, 884]], { w: 1, color: '#a39a90' }); ink(x, [[592, 874], [604, 882]], { w: 1, color: '#a39a90' });
    ink(x, [[550, 902], [566, 903], [582, 900]], { w: 2.2, taper: 0.3 });
    ink(x, [[560, 918], [574, 920]], { w: 1.2, color: '#8a8078' });
  });
  return { canvas: page, hook: null, grain: 0.04, vignette: 0.1 };
}
