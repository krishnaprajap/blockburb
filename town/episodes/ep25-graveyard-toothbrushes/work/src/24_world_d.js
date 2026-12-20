
  // ======== SET PIECES FOR THE SECOND HALF: stage + bell, THE LAST GRAVE hill, cake, calendar flip, blueprint, hollow stone, signs, pea ========
  W.stage = (() => { const g = new THREE.Group(); const wd = std("#a05a2a", { roughness: 0.8 });
    const dk = box(18, 2.4, 9, wd); dk.position.y = 1.2; g.add(dk); const cp = box(17.4, 0.14, 8.2, std("#e0243f")); cp.position.set(0, 2.47, 0); g.add(cp);
    const pod = box(3.2, 3.2, 2.0, std("#7a4a1a")); pod.position.set(0, 4.1, -0.5); g.add(pod);
    const bn = plane(13, 2.8, signT([["TOWN BRUSH DAY", "#ffffff", 66]], "#2f8fff", "#ffd23f", 700, 150, 12)); bn.position.set(0, 7.6, -4.3); g.add(bn);
    for (const s of [-1, 1]) { const p = box(0.5, 9, 0.5, wd); p.position.set(s * 8.9, 4.5, -4.3); g.add(p); }
    const post = box(0.5, 9.4, 0.5, wd); post.position.set(3.6, 7.1, 1.6); g.add(post); const arm = box(3.4, 0.4, 0.4, wd); arm.position.set(2.5, 11.6, 1.6); g.add(arm);
    W.bellP = new THREE.Group(); W.bellP.position.set(1.4, 11.4, 1.6); const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.6, 2.2, 14, 1, true), std("#ffd23f", { metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide })); bl.position.y = -1.3; W.bellP.add(bl);
    const cl = sph(0.38, std("#6a4a1a"), 8); cl.position.y = -2.3; W.bellP.add(cl); g.add(W.bellP); return g; })(); add(W.stage, 36, 0, 28, "stage");

  // the last graveyard: a green hill with a ramp path and one stone on top (its front is a live canvas: moss clears left to right, then NOT DEAD. GONE TO WORK.)
  W.hill = (() => { const g = new THREE.Group(); const grass = std("#7be07a", { roughness: 1 });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(13, 34, 15.4, 32), grass); cone.position.y = 7.7; g.add(cone); const cap = cyl(13, 13, 0.2, std("#9bff7a", { roughness: 1 }), 32); cap.position.y = 15.4; g.add(cap);
    const rp = box(7, 0.5, 26.04, std("#f4e4b8", { roughness: 1 })); rp.position.set(0, 7.95, 23.7); rp.rotation.x = 0.6338; g.add(rp); return g; })(); deco(W.hill, 0, 0, -170);
  W.lastSign = board(10, 5.4, signT([["GRAVEYARD", "#ffd23f", 74], ["10,000 OF 10,000", "#ffffff", 50]], "#2f8fff", "#ffffff", 640, 340, 14), 8, 0, -132, 0, true, room, "lastsign");
  { const LW = 192, LH = 276, QS = 3, lc = document.createElement("canvas"); lc.width = LW * QS; lc.height = LH * QS; const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8; lt.repeat.set(1 / SW, 1 / SHT); lt.offset.set(0.5, 0);
    W.lastDraw = (p) => { const g = lc.getContext("2d"); g.setTransform(QS, 0, 0, QS, 0, 0); g.fillStyle = "#dfe3ea"; g.fillRect(0, 0, LW, LH); for (let i = 0; i < 120; i++) { g.fillStyle = "rgba(120,130,150,0.10)"; g.fillRect((i * 37) % LW, (i * 61) % LH, 6, 3); }
      txt(g, "NOT DEAD.", LW / 2, LH * 0.3, 31, "#5a6278"); txt(g, "GONE TO", LW / 2, LH * 0.47, 31, "#5a6278"); txt(g, "WORK.", LW / 2, LH * 0.63, 38, "#5a6278");
      for (let i = 0; i < 460; i++) { const x = (i * 53) % LW, y = LH * 0.14 + ((i * 97) % Math.round(LH * 0.62)), edge = p * (LW + 30) - 15 + 12 * Math.sin(y * 0.09); if (x < edge) continue; g.fillStyle = ["#4fae3a", "#6cc94a", "#3f9a30"][i % 3]; g.beginPath(); g.arc(x, y, 5 + (i % 4) * 2, 0, 7); g.fill(); }
      lt.needsUpdate = true; };
    W.lastDraw(0); const grp = new THREE.Group(); grp.add(new THREE.Mesh(stoneGeo, [new THREE.MeshStandardMaterial({ map: lt, roughness: 0.8 }), std("#cfd4de")])); grp.scale.setScalar(1.5); W.lastStone = add(grp, 0, 15.4, -168, "laststone"); }

  // the cake with 340 candles + a table, a "340" topper
  W.cake = (() => { const g = new THREE.Group(); const tb = box(10, 0.5, 10, std("#a05a2a")); tb.position.y = 2.6; g.add(tb); for (const [x, z] of [[-4.4, -4.4], [4.4, -4.4], [-4.4, 4.4], [4.4, 4.4]]) { const l = box(0.7, 2.6, 0.7, std("#8a4a1a")); l.position.set(x, 1.3, z); g.add(l); }
    const tiers = [[3.8, 1.5, "#fff0f5", 2.85], [2.8, 1.3, "#ffb3d1", 4.3], [1.8, 1.1, "#fff0f5", 5.5]]; for (const [r, h, c, y] of tiers) { const t = cyl(r, r, h, std(c, { roughness: 0.6 }), 32); t.position.y = y; g.add(t); }
    const cm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), std("#3fc1ff"), 340), fm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.2, 0.12), new THREE.MeshStandardMaterial({ color: "#ffd23f", emissive: "#ff9a1f", emissiveIntensity: 1.6 }), 340); const mx = new THREE.Matrix4();
    const tops = [[3.4, 3.6, 1.5, 3.6, 150], [2.5, 4.95, 0.85, 2.6, 110], [1.5, 6.05, 0.2, 1.6, 80]]; let n = 0; for (const [rr, y, r0, r1, cnt] of tops) for (let i = 0; i < cnt && n < 340; i++, n++) { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / cnt) * (r1 - r0) + r0 * 0.5, rad = Math.min(rr * 0.9, r); mx.makeTranslation(Math.cos(a) * rad, y + 0.25, Math.sin(a) * rad); cm.setMatrixAt(n, mx); mx.makeTranslation(Math.cos(a) * rad, y + 0.62, Math.sin(a) * rad); fm.setMatrixAt(n, mx); }
    for (; n < 340; n++) { mx.makeTranslation(0, 6.3, 0); cm.setMatrixAt(n, mx); fm.setMatrixAt(n, mx); } cm.instanceMatrix.needsUpdate = fm.instanceMatrix.needsUpdate = true; g.add(cm, fm);
    const top = plane(3.4, 1.6, signT([["340", "#e0243f", 120]], "#ffffff", "#e0243f", 256, 128, 10), { double: true }); top.position.set(0, 7.9, 0); g.add(top); const st = box(0.12, 1.4, 0.12, std("#8a4a1a")); st.position.set(0, 6.9, 0); g.add(st); return g; })(); add(W.cake, 24, 0, -9, "cake"); W.cake.visible = false;

  // the calendar that flips through 300 years of toothbrush ads (a live canvas)
  { const cw = 256, ch = 320, c = document.createElement("canvas"); c.width = cw; c.height = ch; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const ADS = [["BRISTLE'S", "BRUSH SALE"], ["FREE COOKIE", "WITH EVERY BRUSH"], ["NEW BRISTLES!", "BUY ONE"], ["BRISTLE'S", "SINCE FOREVER"], ["ASK ABOUT", "THE COOKIE"]], COL = ["#e0243f", "#2f8fff", "#2fa84a", "#b58cff", "#ff8f3a"];
    W.calDraw = (year, k = 0) => { const g = c.getContext("2d"), i = Math.floor(year / 7) % 5; g.fillStyle = "#ffffff"; g.fillRect(0, 0, cw, ch); g.fillStyle = COL[i]; g.fillRect(0, 0, cw, 96); txt(g, String(year), cw / 2, 50, 76, "#ffffff"); txt(g, ADS[i][0], cw / 2, 160, 36, "#2a2a30"); txt(g, ADS[i][1], cw / 2, 206, 32, COL[i]);
      g.fillStyle = "#2f8fff"; g.fillRect(cw / 2 - 52, 252, 104, 16); g.fillStyle = "#ffffff"; g.fillRect(cw / 2 + 30, 244, 30, 32); g.fillStyle = "#ffd23f"; for (let j = 0; j < 3; j++) g.fillRect(cw / 2 + 60, 246 + j * 11, 12, 7);
      if (k > 0) { g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(0, 0, cw, ch * 0.5 * k); } t.needsUpdate = true; }; W.calDraw(1726);
    const g = new THREE.Group(); const bk = box(5.4, 6.6, 0.3, std("#ffffff")); bk.position.y = 6; g.add(bk); const pl = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 6.1), new THREE.MeshBasicMaterial({ map: t })); pl.position.set(0, 6, 0.17); g.add(pl); const ps = box(0.4, 3.2, 0.4, std("#8a5a2a")); ps.position.y = 1.6; g.add(ps);
    W.calFlip = add(g, 29, 0, -13, "calflip"); W.calFlip.visible = false; }

  // the blueprint, the hollow (cardboard) tombstone, the signs for the sold-out shop and the new shovel shop, a pea, six shovels
  W.blueprint = board(14, 9, tex(640, 410, (g, w, h) => { g.fillStyle = "#1f4fb0"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 1; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = "#ffffff"; g.lineWidth = 3; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { g.strokeRect(36 + i * 56, 104 + j * 54, 34, 28); g.beginPath(); g.moveTo(36 + i * 56, 104 + j * 54 + 14); g.lineTo(w - 190, 270); g.globalAlpha = 0.25; g.stroke(); g.globalAlpha = 1; }
    g.strokeRect(w - 160, 190, 120, 110); g.beginPath(); g.moveTo(w - 160, 190); g.lineTo(w - 100, 140); g.lineTo(w - 40, 190); g.stroke(); txt(g, "SHOP", w - 100, 252, 36, "#ffd23f"); txt(g, "10,000 GRAVEYARDS", w * 0.42, 48, 46, "#ffffff"); txt(g, "= 1 SHOP", w * 0.42, 86, 36, "#ffd23f"); }), -56, 0, 40, 0.3, true, room, "blueprint");
  W.hollow = (() => { const t = stoneTexFor((g, w, h) => { txt(g, "RIP", w / 2, h * 0.6, 40, "#9aa2b4"); }); const g = new THREE.Group(); g.add(new THREE.Mesh(stoneGeo, [new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), std("#cfd4de")])); g.scale.setScalar(1.15); return g; })(); shadowed(W.hollow); W.hollow.visible = false; hide(W.hollow); scene.add(W.hollow);
  W.soldout = plane(6.4, 2.4, signT([["SOLD OUT", "#e0243f", 118]], "#ffffff", "#e0243f", 512, 192, 16)); W.soldout.position.set(16, 3.6, -20.6); W.soldout.visible = false; room.add(hide(W.soldout));
  W.shovelSign = plane(14.4, 3.6, signT([["BRISTLE'S SHOVELS", "#7a4a1a", 82], ["NEW!  OPENED THIS MORNING", "#e0243f", 54]], "#fff8e0", "#e0243f", 1024, 256, 20)); W.shovelSign.position.set(16, 9.0, -20.8); W.shovelSign.visible = false; room.add(hide(W.shovelSign));
  W.pea = sph(0.27, std("#6fd05a", { roughness: 0.4 }), 14); W.pea.position.y = 0.27; W.pea.visible = false; room.add(hide(W.pea));
  W.shovels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(() => held((g) => { const gr = box(0.3, 1.0, 0.26, std("#8a4a2a")); gr.position.y = 0.5; gr.userData.grip = true; g.add(gr); const sh = box(0.22, 3.0, 0.22, std("#a05a2a")); sh.position.y = 2.2; g.add(sh); const bl = box(1.3, 1.6, 0.14, std("#c0c4cc", { metalness: 0.6, roughness: 0.3 })); bl.position.set(0, 4.3, 0); g.add(bl); const gr2 = box(0.7, 0.2, 0.28, std("#8a4a2a")); gr2.position.y = 3.7; g.add(gr2); named(g, "shovel"); }));
  W.ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.1, 8, 40), new THREE.MeshBasicMaterial({ color: "#ff1f3a" })); W.ring.visible = false; room.add(hide(W.ring));
  W.pinFx = [["#ffd23f"], ["#ff6f9c"], ["#7be07a"]].map(([c]) => { const m = box(0.66, 0.2, 0.2, std(c, { roughness: 0.6 })); m.visible = false; m.castShadow = true; hide(m); scene.add(m); return m; });
  { const ic = plane(1.5, 1.5, tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); txt(g, "RECIPE", w / 2, h / 2, 30, "#ffffff", "Anton, Impact, sans-serif", "#b87a3a"); }), { alpha: true }); ic.position.set(0, 1.55, 0.42); W.cookie.add(ic); }
