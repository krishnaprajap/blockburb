// STYLE: SHADOW THEATRE. A backlit paper screen; puppets are translucent coloured leather with lace cut-outs and rods.
// Black silhouettes are shadows. Here a girl's own shadow walks off with a suitcase.
export default async function (C) {
  const { rng } = C; const K = 2, w = C.W * K, h = C.H * K;
  const cvs = C.cv(w, h, (x) => {
    x.scale(K, K); const W = C.W, H = C.H;
    // backlit screen: hot spot upper middle, warm falloff, fabric seams + fibres
    const g = x.createRadialGradient(W * 0.52, H * 0.36, 40, W * 0.5, H * 0.45, H * 0.62); g.addColorStop(0, '#fff3cf'); g.addColorStop(0.25, '#ffc96a'); g.addColorStop(0.6, '#e07a2a'); g.addColorStop(1, '#5a1e0c');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.globalAlpha = 0.16; x.globalCompositeOperation = 'multiply'; x.drawImage(C.noise(W, H, { seed: 5, blur: 0.6, lo: 120, hi: 255 }), 0, 0);
    for (let i = 1; i < 4; i++) { x.fillStyle = 'rgba(120,60,20,0.35)'; x.fillRect((W * i) / 4, 0, 2, H); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    const r = rng(4);
    // far set (soft, further from the screen = blurrier): rooftops + a street lamp + a crescent cut-out
    x.save(); x.filter = 'blur(5px)'; x.fillStyle = 'rgba(40,14,6,0.55)';
    x.beginPath(); x.moveTo(0, H * 0.72); for (const [a, b] of [[0, 0.6], [0.08, 0.6], [0.08, 0.55], [0.14, 0.5], [0.2, 0.55], [0.2, 0.62], [0.58, 0.62], [0.58, 0.57], [0.64, 0.52], [0.7, 0.57], [0.7, 0.64], [0.86, 0.64], [0.86, 0.58], [0.93, 0.54], [1, 0.58], [1, 0.72]]) x.lineTo(W * a, H * b); x.fill(); x.restore();
    // ground strip (sharp, on the screen)
    x.fillStyle = '#140804'; x.beginPath(); x.moveTo(0, H * 0.76); for (let u = 0; u <= 1.001; u += 0.05) x.lineTo(W * u, H * (0.755 + 0.006 * Math.sin(u * 17))); x.lineTo(W, H); x.lineTo(0, H); x.fill();
    // the house behind the girl (left), door open, lace window glowing
    x.fillStyle = '#140804'; x.beginPath(); x.moveTo(W * 0.0, H * 0.76); x.lineTo(W * 0.0, H * 0.5); x.lineTo(W * 0.1, H * 0.44); x.lineTo(W * 0.2, H * 0.5); x.lineTo(W * 0.2, H * 0.76); x.fill();
    x.fillStyle = '#ffe2a0'; x.fillRect(W * 0.12, H * 0.62, W * 0.055, H * 0.14);
    x.fillStyle = '#140804'; x.beginPath(); x.moveTo(W * 0.12, H * 0.62); x.lineTo(W * 0.15, H * 0.615); x.lineTo(W * 0.15, H * 0.765); x.lineTo(W * 0.12, H * 0.76); x.fill();
    for (const [cx, cy] of [[0.065, 0.56], [0.065, 0.6]]) { x.fillStyle = '#ffe9b0'; x.beginPath(); x.arc(W * cx, H * cy, W * 0.018, 0, 7); x.fill(); }
    // puppet helpers
    const P = (pts) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };
    const girl = (ox, oy, s, mode, pose) => {
      x.save(); x.translate(ox, oy); x.scale(s, s);
      const ink = '#120604', fillC = (c, lw = 6) => { if (mode === 'shadow') { x.fillStyle = ink; x.fill(); } else { x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = c; x.fill(); x.restore(); x.lineWidth = lw; x.strokeStyle = ink; x.stroke(); } };
      const seg = (ax, ay, bx, by, w0, w1, c) => { const d = Math.atan2(by - ay, bx - ax), n = d + Math.PI / 2; x.beginPath(); x.moveTo(ax + Math.cos(n) * w0 / 2, ay + Math.sin(n) * w0 / 2); x.lineTo(bx + Math.cos(n) * w1 / 2, by + Math.sin(n) * w1 / 2);
        x.arc(bx, by, w1 / 2, n, n + Math.PI); x.lineTo(ax - Math.cos(n) * w0 / 2, ay - Math.sin(n) * w0 / 2); x.arc(ax, ay, w0 / 2, n + Math.PI, n + 2 * Math.PI); x.closePath(); fillC(c, 5); };
      const rivet = (rx, ry) => { if (mode === 'shadow') return; x.fillStyle = '#d8a040'; x.beginPath(); x.arc(rx, ry, 6, 0, 7); x.fill(); x.lineWidth = 2; x.strokeStyle = ink; x.stroke(); };
      // legs: stocking pieces + pointed shoes
      for (const [hx, fx] of pose.legs) { seg(hx, 360, fx, 548, 34, 24, '#4a2050'); x.beginPath(); x.moveTo(fx - 18, 540); x.quadraticCurveTo(fx + 10, 532, fx + 52, 556); x.lineTo(fx + 46, 568); x.lineTo(fx - 18, 568); x.closePath(); fillC('#c0283a', 5); rivet(hx, 372); }
      // dress: flared, scalloped hem, lace cut-outs
      x.beginPath(); x.moveTo(-58, 168); x.lineTo(58, 168); x.quadraticCurveTo(80, 280, 128, 396); for (let k = 128; k >= -128; k -= 32) x.quadraticCurveTo(k - 16, 418, k - 32, 396); x.quadraticCurveTo(-80, 280, -58, 168); x.closePath(); fillC('#1d9c94');
      if (mode !== 'shadow') { for (const [lx, ly, lr] of [[0, 240, 15], [-52, 320, 12], [52, 320, 12], [0, 330, 19], [-26, 280, 8], [26, 280, 8], [-88, 380, 8], [-30, 384, 8], [30, 384, 8], [88, 380, 8]]) { x.fillStyle = '#fff2c4'; x.beginPath(); for (let p = 0; p < 6; p++) { const aa = p * Math.PI / 3; x.ellipse(lx + Math.cos(aa) * lr * 0.55, ly + Math.sin(aa) * lr * 0.55, lr * 0.5, lr * 0.28, aa, 0, 7); } x.fill(); x.beginPath(); x.arc(lx, ly, lr * 0.3, 0, 7); x.fill(); } }
      // scarf
      x.beginPath(); x.moveTo(-52, 146); x.lineTo(58, 146); x.lineTo(64, 184); x.lineTo(-58, 184); x.closePath(); fillC('#c0283a'); x.beginPath(); x.moveTo(-50, 160); x.lineTo(-76, 166); x.lineTo(-112, 236); x.lineTo(-88, 246); x.closePath(); fillC('#c0283a');
      // arms: upper + fore pieces, rivets, hands
      for (const a of pose.arms) { seg(a[0][0], a[0][1], a[1][0], a[1][1], 32, 26, '#1d9c94'); seg(a[1][0], a[1][1], a[2][0], a[2][1], 26, 20, '#f0b080'); x.beginPath(); x.arc(a[2][0], a[2][1], 17, 0, 7); fillC('#f0b080', 5); rivet(a[0][0], a[0][1]); rivet(a[1][0], a[1][1]); }
      // head in profile (facing +x)
      x.beginPath(); for (const [p, q, i] of [[-60, 60], [-66, 0], [-50, -52], [-10, -76], [32, -72], [60, -48], [72, -18], [74, 2], [84, 22], [100, 44], [84, 52], [86, 62], [78, 68], [84, 78], [72, 88], [68, 100], [40, 112], [0, 114], [-36, 100]].map((v, i) => [...v, i])) i ? x.lineTo(p, q) : x.moveTo(p, q); x.closePath(); fillC('#f0b080');
      if (mode !== 'shadow') { x.fillStyle = '#fff4d0'; x.beginPath(); x.moveTo(30, 22); x.quadraticCurveTo(50, 4, 68, 20); x.quadraticCurveTo(50, 34, 30, 22); x.fill(); x.lineWidth = 4; x.strokeStyle = ink; x.stroke();
        x.fillStyle = '#1a0a20'; x.beginPath(); x.arc(54, 20, 8, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(51, 17, 2.6, 0, 7); x.fill();
        x.lineWidth = 5; x.strokeStyle = ink; x.beginPath(); x.moveTo(26, 20); x.quadraticCurveTo(48, 0, 72, 16); x.stroke(); for (const [l1, l2] of [[30, 10], [38, 4]]) { x.beginPath(); x.moveTo(l1, l2 + 4); x.lineTo(l1 - 8, l2 - 6); x.stroke(); }
        x.beginPath(); x.moveTo(30, -10); x.quadraticCurveTo(52, -24, 70, -10); x.stroke(); x.fillStyle = 'rgba(200,50,60,0.45)'; x.beginPath(); x.arc(24, 58, 14, 0, 7); x.fill(); }
      // hair: bob + bangs + bun with a cut-out
      x.beginPath(); for (const [p, q, i] of [[-72, 100], [-86, 20], [-66, -56], [-4, -92], [56, -74], [80, -34], [58, -36], [44, -22], [30, -40], [12, -24], [-8, -34], [-24, 20], [-38, 76], [-34, 108]].map((v, i) => [...v, i])) i ? x.lineTo(p, q) : x.moveTo(p, q); x.closePath(); fillC('#3a1a40');
      x.beginPath(); x.arc(-40, -100, 34, 0, 7); fillC('#3a1a40'); if (mode !== 'shadow') { x.fillStyle = '#fff2c4'; x.beginPath(); x.arc(-40, -100, 10, 0, 7); x.fill(); }
      if (pose.case) { const [cx, cy] = pose.case; x.fillStyle = ink; x.beginPath(); x.roundRect(cx - 62, cy, 124, 96, 10); x.fill(); x.lineWidth = 10; x.strokeStyle = ink; x.beginPath(); x.arc(cx, cy, 18, Math.PI, 0); x.stroke(); x.fillRect(cx - 62, cy + 30, 124, 6); }
      x.restore();
      for (const [rx, ry] of pose.rods || []) { x.strokeStyle = 'rgba(18,6,4,0.85)'; x.lineWidth = 3; x.beginPath(); x.moveTo(ox + rx * s, oy + ry * s); x.lineTo(ox + rx * s + 30, H + 20); x.stroke(); }
    };
    // her shadow: walking away right, suitcase in hand, blurred (it is further from the screen) and a little bigger
    x.save(); x.filter = 'blur(2.5px)';
    girl(W * 0.64, H * 0.755 - 568 * 1.12, 1.12, 'shadow', { legs: [[-22, 60], [22, -62]], arms: [[[-44, 186], [-92, 262], [-120, 322]], [[44, 186], [104, 262], [168, 316]]], case: [178, 336] });
    x.restore();
    // the girl: coloured puppet, reaching after it, facing right
    girl(W * 0.29, H * 0.755 - 568 * 1.05, 1.05, 'color', { legs: [[-24, -18], [24, 34]], arms: [[[-44, 186], [-78, 270], [-66, 350]], [[46, 182], [130, 166], [214, 150]]], rods: [[214, 150], [-66, 350], [0, 110]] });
    // theatre frame: carved top valance + side curtains + bottom ledge
    x.fillStyle = '#1a0a05';
    x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, H * 0.055); for (let u = 1; u >= -0.001; u -= 0.0625) { x.quadraticCurveTo(W * (u + 0.031), H * 0.085, W * u, H * 0.055); } x.lineTo(0, 0); x.fill();
    for (const side of [0, 1]) { x.beginPath(); const sx = side ? W : 0, d = side ? -1 : 1; x.moveTo(sx, 0); x.lineTo(sx + d * W * 0.09, 0); x.bezierCurveTo(sx + d * W * 0.05, H * 0.3, sx + d * W * 0.085, H * 0.6, sx + d * W * 0.035, H); x.lineTo(sx, H); x.fill(); }
    x.fillRect(0, H * 0.9, W, H * 0.1);
  });
  return { canvas: cvs, hook: ['MY SHADOW PACKED', 'A *SUITCASE*'], hookY: 0.11, grain: 0.06, vignette: 0.55 };
}
