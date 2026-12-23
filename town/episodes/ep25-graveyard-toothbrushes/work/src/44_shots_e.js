
// ======================= 2519-2799: THE LAST GRAVE: "I brushed", Larry, Barry, Gary, the moss, Steve =======================
const HY = 15.5;                                              // the plateau top (world y)
let ZF = null; const zface = () => { if (ZF === null) { B.room.updateMatrixWorld(true); ZF = new THREE.Box3().setFromObject(B.lastStone).max.z - PZ; } return ZF; };   // the stone's front face (room-local z)
const edgeX = (p) => ((p * 222 - 15) / 192 - 0.5) * 3.4 * 1.5;   // stone-face x where the moss still starts (p = 0 all moss ... 1 all clean)
const HXZ = [-0.6, -161.2];                                   // Hex when he faces the lens on the hill
const hexMac = (face = "sad") => { put("hex", HXZ[0], HY, HXZ[1], 0.1, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, ...BZZ(0.4) }), face, { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush); return tipOf(B.hexbrush); };
const pinAt = (f1, i) => { const f0 = f; f = f1; hexMac(); B.hexbrush.updateMatrixWorld(true); const v = B.hexbrush.children[3 + i].localToWorld(new V3(0.2, 0, 0)); f = f0; return [v.x - PX, v.y, v.z - PZ]; };
// pin i pops off at frame t0 and flies (a plain ballistic arc with spin, gravity -14 so it hangs in the macro frame)
const pop = (i, t0, v) => { if (f < t0) return; const s = pinAt(t0, i), t = (f - t0) / 30, m = B.pinFx[i], kid = B.hexbrush.children[3 + i]; kid.scale.set(0.001, 0.001, 0.001);
  m.visible = true; m.position.set(...P(s[0] + v[0] * t, s[1] + v[1] * t - 7 * t * t, s[2] + v[2] * t)); m.rotation.set(2.5 * t, 3 * t, 4.2 * t + 0.3); H.actor(m);
  bits("spark", t0, s, { n: 10, up: 3, spread: 3, life: 12, size: 0.5, floor: s[1] - 1 }); bits("moss", t0 + 1, s, { n: 8, up: 2, spread: 1.6, life: 14, size: 0.35, floor: s[1] - 1 }); };
const gone = (i) => { B.hexbrush.children[3 + i].scale.set(0.001, 0.001, 0.001); };
// 66 (2519-2544) "I brushed.": Hex scrubs the last stone with everything he has, moss flying
SH.push([2519, 2545, () => { set(0, -164, 40); const zf = zface(), k = k01(2519, 2544), p = 0.1 * k, tx = edgeX(p) + 0.5 + 0.9 * Math.sin(f * 0.55); B.lastDraw(p);
  const ry = Math.PI - 0.9, px = tx - Math.sin(ry) * 2.6, pz = zf + 0.15 - Math.cos(ry) * 2.6, cx = 8.5, cz = -161.5;
  scrubTo("hex", B.hexbrush, tx, zf + 0.15, ry, f * 0.55, { y: HY, amp: 1.3, face: "angry", extra: { waistY: -0.25, ...glanceTo(px, pz, ry - 0.25, cx, cz, 0.95), ...BZZ(0.7) } });
  const T = tipOf(B.hexbrush); plume("moss", [T[0], T[1], zf + 0.4], { n: 18, spread: 1.4, rise: 3.2, life: 12, size: 0.55, dz: 0.5 }); plume("dirt", [T[0], T[1], zf + 0.4], { n: 10, spread: 1.0, rise: 2.4, life: 10, size: 0.35, dz: 0.4 });
  cam(2519, 2544, [cx, 18.6, cz], [-2.2, 19.5, -166.4], 52, { push: 0.2, shake: 0.3, blur: 0.3 }); }]);
// 67 (2545-2565) "Larry fell out.": macro, the yellow pin pops off the brush
SH.push([2545, 2566, () => { set(-1, -163, 40); const T = hexMac("worried"); pop(0, 2549, [2.4, 4.4, 1.6]);
  cam(2545, 2565, [T[0] - 0.1, T[1] - 0.05, T[2] + 5.0], [T[0] - 0.35, T[1] + 0.05, T[2]], 30, { push: 0.15, blur: 0.5, shake: 0.12 }); }]);
// 68 (2566-2576) "Then Barry.": the other side, the pink pin pops
SH.push([2566, 2577, () => { set(-1, -163, 40); const T = hexMac("worried"); gone(0); pop(1, 2569, [-2.4, 4.6, 1.8]);
  cam(2566, 2576, [T[0] - 1.3, T[1] + 0.25, T[2] + 4.6], [T[0] - 0.3, T[1] + 0.2, T[2]], 30, { push: 0.1, blur: 0.5, shake: 0.12 }); }]);
// 69 (2577-2604) "Gary held on.": the last pin trembles, a slow push-in, the music has stopped
SH.push([2577, 2605, () => { set(-1, -163, 40); const T = hexMac("worried"); gone(0); gone(1); const g = B.hexbrush.children[5], tr = 0.05 * Math.sin(f * 3.1) * (1 + 0.4 * Math.sin(f * 0.3)); g.rotation.z = tr; g.position.y = 1.75 + 0.76 + 0.02 * Math.sin(f * 4.3);
  const t = f - 2583, tg = B.tags[2]; tg.visible = t >= 0; tg.scale.setScalar(t < 0 ? 0.01 : Math.max(0.01, 0.62 * (1 - 0.3 * (1 - spring(t, 0.6, 0.15))))); const gp = g.localToWorld(new V3(0.2, 0, 0)); tg.position.set(gp.x + 1.25, gp.y, gp.z + 0.4); H.actor(tg);
  const k = k01(2577, 2604); cam(f, f + 1, [T[0] - 0.35 - 0.1 * k, T[1] + 0.5, T[2] + lerp(4.8, 2.9, sm(k))], [T[0] - 0.38, T[1] + 0.46, T[2]], lerp(32, 28, k), { push: 0, drift: 0, blur: 0.5, shake: 0.06 }); }]);
// 70 (2605-2613): Hex's relief, the brush at his chest
SH.push([2605, 2614, () => { set(-1, -163, 40); put("hex", HXZ[0], HY, HXZ[1], 0.1, idle({ shRX: -1.2, shRZ: -0.5, elR: -1.5, neckX: 0.15, ...react(2606, 0.5) }), "teary", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush); gone(0); gone(1);
  mcu(2605, 2613, HXZ[0], HXZ[1], 0.1, { d: 8.6, fov: 40, head: HY + 4.6, y: HY + 2.4, push: 0.2 }); }]);
// 71 (2614-2640) "But moss was still stuck": Hex turns from the stone, a worried look at the lens, the moss still on the letters
SH.push([2614, 2641, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(0.2); const cx = 3.2, cz = -153.5, hx = -1.6, hz = -163.6, ry = 0.35;
  put("hex", hx, HY, hz, ry, idle({ shRX: -0.35, elR: -0.9, waistX: 0.1, ...glanceTo(hx, hz, ry, cx, cz, 0.95, 0.0), ...react(2616, 0.5) }), "worried", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush); gone(0); gone(1);
  bits("moss", 2618, [1.4, 20.6, zf + 0.3], { n: 6, up: 1, spread: 0.8, life: 20, size: 0.4, g: 8 });
  cam(2614, 2640, [cx, 19.0, cz], [-0.6, 19.5, -164.4], 46, { push: 0.25, blur: 0.3, shake: 0.08 }); }]);
// 72 (2641-2667): the macro: the clean left edge, and the letters still buried in moss
SH.push([2641, 2668, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(0.22); const k = k01(2641, 2667);
  bits("moss", 2645, [-1.2, 20.8, zf + 0.3], { n: 5, up: 1, spread: 0.5, life: 20, size: 0.3, g: 6 });
  cam(f, f + 1, [-2.0 + 1.0 * k, 19.9, zf + lerp(5.0, 4.0, sm(k))], [-1.9 + 1.0 * k, 19.9, zf], 34, { push: 0, drift: 0, blur: 0.35 }); }]);
// palm shots: Steve on Hex's palm, up on the hill
const palmHill = (face, ry = 0.1, pose = {}) => { put("hex", HXZ[0], HY, HXZ[1], ry, idle({ ...PALM, shRZ: -0.95, shRX: -0.95, elR: -1.2, shLZ: -0.1, neckX: 0.2, ...pose }), face, { mouth: talk(f) }); return steveOn("hex", 0.17); };
// 73 (2668-2687) "Steve looked at me.": Steve turns his big eyes up at the lens
SH.push([2668, 2688, () => { set(-1, -163, 40); const w = palmHill("worried"); steveBlink(11); const k = sm(k01(2668, 2680)); steveLook(0.0, 0.5 * k); B.steveBrows.visible = true;
  cam(2668, 2687, [w.x - PX + 0.1, w.y + 0.55, w.z - PZ + 3.8], [w.x - PX + 0.05, w.y + 0.45, w.z - PZ], 30, { push: 0.25, blur: 0.5 }); }]);
// 74 (2688-2715) "I looked at Steve.": Hex's face, close, eyes down on the little tomato
SH.push([2688, 2716, () => { set(-1, -163, 40); const w = palmHill("suspicious", 0.1, { neckX: 0.5 }); steveBlink(30); steveLook(0, 0.4);
  mcu(2688, 2715, HXZ[0], HXZ[1], 0.1, { d: 7.6, fov: 38, head: HY + 4.5, y: HY + 3.3, push: 0.3, blur: 0.3 }); }]);
// 75 (2716-2739) "Steve nodded.": macro, a firm double nod, brows set
SH.push([2716, 2740, () => { set(-1, -163, 40); const w = palmHill("grin"); steveBlink(50); steveLook(0, -0.2); B.steveBrows.visible = true; const t = f - 2722; B.steve.rotation.x = t < 0 ? 0 : 0.5 * Math.max(0, Math.sin(t / 4 * Math.PI)) * (t < 8 ? 1 : 0) + 0.5 * Math.max(0, Math.sin((t - 8) / 4 * Math.PI)) * (t >= 8 && t < 16 ? 1 : 0);
  cam(2716, 2739, [w.x - PX + 0.1, w.y + 0.5, w.z - PZ + 3.6], [w.x - PX + 0.05, w.y + 0.42, w.z - PZ], 30, { push: 0.2, blur: 0.5 }); }]);
// 76-78 (2740-2799) "He's flat, so he slid right into the cracks.": a flat coin on the stone, wiping the moss away as he goes
const steveCoin = (k) => { const w = 1 + 0.5 * (1 - k); B.steve.scale.set(w, w, k); B.steveEyes.position.set(0, 0.3, 0.34); B.stevePup.forEach((q, i) => q.position.z = 0.08); };
const slideP = (ff) => 0.22 + 0.78 * sm(k01(2744, 2797));
const slideAt = () => { const zf = zface(), p = slideP(f), x = edgeX(p) + 0.2, k = k01(2740, 2764), y = 19.9 + 1.5 * Math.sin((f - 2740) * 0.3) * sm(k01(2744, 2752)) - 0.4 * (1 - sm(k)), sq = f < 2748 ? Math.max(0.1, 1 - 0.9 * outC((f - 2740) / 8)) : 0.1;
  B.lastDraw(p); steveAt(PX + x, y - 0.45, PZ + zf + 0.12 + 0.04 * (sq - 0.1) * 4, -0.55); steveCoin(sq); B.steveBrows.visible = true; steveBlink(20); steveLook(1, 0);
  plume("moss", [x + 0.5, y, zf + 0.45], { n: 18, spread: 1.0, rise: 2.6, life: 14, size: 0.55, dz: 0.6 }); if (f > 2748) plume("spark", [x + 0.3, y, zf + 0.5], { n: 8, spread: 0.8, rise: 1.8, life: 10, size: 0.3, dz: 0.5 }); return [x, y, zf]; };
SH.push([2740, 2765, () => { set(0, -164, 40); const [x, y, zf] = slideAt(); cam(f, f + 1, [x - 0.4, y + 0.2, zf + 5.0], [x + 0.2, y, zf], 32, { push: 0, drift: 0, blur: 0.45 }); }]);
SH.push([2765, 2783, () => { set(0, -164, 40); const [x, y, zf] = slideAt(); cam(f, f + 1, [x + 0.8, y + 0.3, zf + 3.6], [x + 0.1, y, zf], 30, { push: 0, drift: 0, blur: 0.5, shake: 0.1 }); }]);
SH.push([2783, 2800, () => { set(0, -164, 40); const [x, y, zf] = slideAt(); const k = k01(2783, 2799); cam(f, f + 1, [lerp(x - 2.6, 0.4, k), lerp(y + 0.4, 20.2, k), zf + lerp(6.0, 12.0, sm(k))], [lerp(x + 0.5, 0.2, k), lerp(y, 20, k), zf], 38, { push: 0, drift: 0, blur: 0.3 }); }]);
