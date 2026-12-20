
// ======================= 1297-1752: THE MAYOR, HEX'S WORST BRUSH, STEVE, THE NIGHT TALK =======================
const queue = (t0 = 0) => { ["e9", "e10", "e11", "e12", "e13", "e14", "e15"].forEach((k) => CULL.push([k, null])); ["e9", "e10", "e11", "e12", "e13", "e14", "e15"].forEach((k, i) => put(k, 20.5 + i * 2.7, 0, -17.2 + 0.25 * (i % 2), -HP, idle({ bob: 0.04 * Math.abs(Math.sin(f * 0.2 + i)), shLX: -0.2 }), i % 3 ? "smile" : "grin")); };
const M0 = [17.4, 0, -8.4];                          // where the mayor stops
// 34 (1297-1347) "Our mayor buys 40 toothbrushes a day.": out of the shop with a wobbling tower of 40 brushes
SH.push([1297, 1348, () => { set(18, -12, 60); const k = k01(1297, 1346), x = lerp(15.6, M0[0], sm(k)), z = lerp(-19.0, M0[2], sm(k)), wob = 0.5 + 1.2 * k;
  put("mayor", x, 0, z, 0.55, walk(Math.hypot(M0[0] - 15.6, M0[2] + 19.0) * sm(k) / 0.66, 0.7 * (1 - 0.6 * sm(k01(1334, 1346))), { shRZ: 0.9, shRX: -0.2, elR: -1.55, neckY: 0.1 * Math.sin(f * 0.2), sway: 0.05 * Math.sin(f * 0.23) }), "grin");
  const w = wristOf("mayor", "R"); stackAt(w[0] + 0.2, w[1] + 0.4, w[2], wob); queue();
  path(1297, 1347, [41, 14.5, 7], [33, 13.4, 3], [17.5, 7.4, -13.0], [17.8, 5.6, -11.0], 52, 50, { blur: 0.3 }); cull(); }]);
// 35 (1348-1367) "He doesn't brush.": he lets go, the tower topples (physics), a shrug
SH.push([1348, 1368, () => { set(18, -12, 60); const dn = sm(k01(1348, 1356)), f0 = f;
  f = 1348; put("mayor", M0[0], 0, M0[2], 0.55, idle({ shRZ: 0.9, shRX: -0.2, elR: -1.55 }), "smug"); const w0 = wristOf("mayor", "R"); f = f0;   // the tower's start pose never depends on the frame being rendered (physics replays from it)
  put("mayor", M0[0], 0, M0[2], 0.55, idle({ shRZ: 0.9 * (1 - dn) + dn * -0.55, shRX: -0.2 * (1 - dn) - 0.35 * dn, elR: -1.55 * (1 - dn) - 1.5 * dn, shLZ: -0.55 * dn, shLX: -0.35 * dn, elL: -1.5 * dn, neckX: -0.3 * dn }), "smug");
  const bodies = B.stack.map((g, i) => { g.visible = true; g.position.set(...P(w0[0] + 0.2, w0[1] + 0.7 + i * 0.27, w0[2])); g.rotation.set(0, i % 2 ? 0.4 : -0.4, 0); H.actor(g);
    return { obj: g, mass: 0.2, shape: "box", vel: [1.4 + (i / 40) * 4 * (0.5 + hash(i, 1)), 0, -1.2 - (i / 40) * 3 * hash(i, 2)], spin: [(hash(i, 3) - 0.5) * 7, (hash(i, 4) - 0.5) * 7, (hash(i, 5) - 0.5) * 9], bounce: 0.35, friction: 0.5, start: (i % 3) * 0.02 }; });
  phys("tower", 1348, bodies); queue();
  path(1348, 1367, [34, 7.6, 4], [29, 7.0, 0.5], [18.4, 5.8, -9.5], [18.4, 5.4, -9.8], 50, 48, { blur: 0.3, shake: 0.15 }); cull(); }]);
// 36 (1368-1408) "He just really likes the cookies.": cheeks full, cookie in hand, crumbs
SH.push([1368, 1409, () => { set(18, -12, 60); const ch = Math.sin(f * 0.7);
  put("mayor", M0[0], 0, M0[2], 0.55, idle({ shRX: -1.2, shRZ: -0.3, elR: -1.9, neckX: 0.1 + 0.06 * ch, waistX: 0.04 * ch, shLX: -0.7, shLZ: 0.1, elL: -1.5 }), "grin", { mouth: talk(f * 0.8) });
  hold(B.cookie, "mayor"); aim(B.cookie, [0, 1, 0.2], [0, 0, 1]); H.actor(B.cookie); const hd = headOf("mayor"); plume("crumb", [hd[0] + 0.8, hd[1] - 0.6, hd[2] + 0.9], { n: 18, spread: 1.4, rise: 2.2, life: 16, size: 0.4 });
  mcu(1368, 1408, M0[0], M0[2], 0.55, { d: 8.6, fov: 42, push: 0.25 }); }]);
// 37 (1409-1425) "And me?": Hex, deadpan
SH.push([1409, 1426, () => { set(-2, 16, 40);
  put("hex", -2, 0, 16, 0.1, idle({ ...react(1410, 0.5) }), "sad", { mouth: talk(f) }); mcu(1409, 1425, -2, 16, 0.1, { d: 7.4, fov: 38, push: 0.18 }); }]);
// 38 (1426-1473) "I've got the worst toothbrush in town.": Hex's 3 pins in front of a row of huge full brushes
SH.push([1426, 1474, () => { set(-2, 16, 40); const up = { shRZ: 2.3, shRX: -0.15, elR: -0.8 };
  put("hex", -3, 0, 22, 0.1, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, ...react(1428, 0.6) }), "sad", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush);
  [["e1", -6.0], ["e4", 0.0]].forEach(([k, x], i) => { put(k, x, 0, 13.5 + (i % 2) * 1.5, 0.1 - x * 0.02, idle({ ...up, shLZ: -0.2, ...react(1432 + i * 3, 0.7) }), "grin"); hold(B.brushes[i * 3 + 1], k); aim(B.brushes[i * 3 + 1], [0, 1, 0], [1, 0, 0.05]); H.actor(B.brushes[i * 3 + 1]); });
  mcu(1426, 1473, -3, 22, 0.1, { d: 11.5, fov: 48, ly: 4.7, push: 0.2 }); CULL.push(["e1", B.brushes[1]], ["e4", B.brushes[4]]); cull(); }]);
// 39 (1474-1502) "3 bristles.": macro, the three pins pop up one by one
const ARMOUT = { shRZ: 1.0, shRX: -0.5, elR: -1.25 };   // the palm held out to his side: for the macros, so his head stays out of the frame
const hexMacro = () => { put("hex", -3, 0, 22, 0.1, idle({ shRZ: 2.55, shRX: -0.15, elR: -0.7, waistX: -0.05 }), "sad", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush); return tipOf(B.hexbrush); };
SH.push([1474, 1503, () => { set(-2, 20, 40); const T = hexMacro();
  [0, 1, 2].forEach((i) => { const t = f - (1476 + i * 8), s = t < 0 ? 0.001 : 1 + 0.5 * spring(t, 0.7, 0.2) * 1.0; B.hexbrush.children[3 + i].scale.set(Math.max(0.001, Math.min(1.3, s * Math.min(1, t / 3 + 0.2))), Math.max(0.001, Math.min(1.3, s)), 1); });
  cam(1474, 1502, [T[0] - 0.15, T[1] - 0.2, T[2] + 5.4], [T[0] - 0.2, T[1] - 0.45, T[2]], 24, { push: 0.1, blur: 0.5 }); }]);
// 40 (1503-1537) "Larry, Barry and Gary.": the three name tags, dolly-zoom
SH.push([1503, 1538, () => { set(-2, 20, 40); const T = hexMacro(); const pins = [0, 1, 2].map((i) => { const v = B.hexbrush.children[3 + i].localToWorld(new V3(0.2, 0, 0)); return [v.x - PX, v.y, v.z - PZ]; });
  [1503, 1514, 1522].forEach((t0, i) => { const t = f - t0, tg = B.tags[i]; tg.visible = t >= 0; const sc = t < 0 ? 0.01 : Math.max(0.01, 1 - 0.3 * (1 - spring(t, 0.6, 0.15)) - 0.5 * Math.max(0, 1 - t / 4)); tg.scale.setScalar(sc * 0.62); tg.position.set(pins[i][0] + 1.9 + PX - PX, pins[i][1], pins[i][2] + 0.4); tg.position.x = pins[i][0] + 1.85 + 0; tg.position.set(PX + pins[i][0] + 1.25, pins[i][1], PZ + pins[i][2] + 0.4); H.actor(tg); });
  const k = sm(k01(1503, 1537)), d = lerp(12, 5.0, k), fv = 2 * Math.atan(2.5 / d) * 180 / Math.PI;
  cam(f, f + 1, [T[0] + 0.7, T[1] - 0.2, T[2] + d], [T[0] + 0.7, T[1] - 0.2, T[2]], fv, { push: 0, drift: 0, blur: 0.5 }); }]);
// 41 (1538-1574) "And my best friend is Steve.": Hex smiles, palm up, Steve round with huge eyes
const palmHex = (x, z, face, arm = { shRZ: -0.95, shRX: -0.95, elR: -1.2 }) => { put("hex", x, 0, z, 0.1, idle({ ...PALM, ...arm, shLZ: -0.1, neckX: 0.2, ...react(1540, 0.6) }), face, { mouth: talk(f) }); return steveOn("hex", 0.17); };
SH.push([1538, 1575, () => { set(-2, 18, 40); const w = palmHex(-2, 18, "smile"); steveBlink(11); steveLook(0.4 * Math.sin(f * 0.1), 0.3);
  mcu(1538, 1574, -2, 18, 0.1, { d: 7.6, fov: 40, ly: 3.6, push: 0.2 }); }]);
// 42 (1575-1621) "He's a tomato the size of a pea.": macro, Steve and a pea side by side on the palm
SH.push([1575, 1622, () => { set(-2, 18, 40); const w = palmHex(-2, 18, "smile", ARMOUT); steveBlink(25); steveLook(0.9 + 0.3 * Math.sin(f * 0.15), 0);
  B.pea.visible = true; B.pea.position.set(w.x - PX + 0.85, w.y + 0.17 + 0.27, w.z - PZ - 0.02); H.actor(B.pea);
  cam(1575, 1621, [w.x - PX + 0.4, w.y + 0.9, w.z - PZ + 4.6], [w.x - PX + 0.35, w.y + 0.55, w.z - PZ], 30, { push: 0.3, blur: 0.5 }); }]);
// 43 (1622-1648) "He's flat.": Steve squashed flat as a coin
SH.push([1622, 1649, () => { set(-2, 18, 40); const w = palmHex(-2, 18, "smile", ARMOUT); const t = f - 1624; steveSq(t < 0 ? 1 : Math.max(0.08, 1 - 0.92 * outC(t / 5) + 0.12 * Math.max(0, spring(t - 5, 0.8, 0.2)) * (t > 5 ? 1 : 0))); steveBlink(40); steveLook(0, 0.2);
  cam(1622, 1648, [w.x - PX + 0.1, w.y + 0.45, w.z - PZ + 4.0], [w.x - PX + 0.05, w.y + 0.35, w.z - PZ], 30, { push: 0.25, blur: 0.5 }); }]);
// 44 (1649-1672) "Long story.": flash of what happened: Hex sits down hard, SPLAT
SH.push([1649, 1673, () => { set(-14, 8, 40); const t = f - 1658, yy = t < 0 ? lerp(9, 1.45, Math.pow(k01(1649, 1658), 2)) : 1.45;
  put("hex", -14, yy, 8, HP, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.15, knR: 0.15, shLX: -0.9, shRX: -0.9, shLZ: -0.5, shRZ: 0.5, waistX: t < 0 ? 0.1 : -0.08 * spring(t, 0.8, 0.15), neckX: -0.1 }), t < 0 ? "shock" : "horror", { feet: false });
  B.steve.visible = true; B.steve.position.set(-14 + 0.6, 0.0, 8.2); steveSq(t < 0 ? 1 : 0.1); H.actor(B.steve); if (t >= 0) bits("confetti", 1658, [-13.4, 0.8, 8.2], { n: 30, up: 9, spread: 6, life: 24, size: 0.9, floor: 0.2 });
  cam(1649, 1672, [-8.5, 3.6, 22], [-13.6, 3.6, 8], 46, { push: 0.15, blur: 0.25, expo: 1.12 + 0.7 * Math.max(0, 1 - Math.abs(f - 1658) / 4) }); }]);
// 45 (1673-1707) "Every night I tell them all,": Hex in bed, the amber lamp, the three pins in the cup
const bedSet = () => { set(OX, OZ, 40); put("hex", ...BD(-2.6, 3.0, -3.4), 0.0, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: -0.04, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, shRZ: 0.2, shLZ: -0.2, ...react(1675, 0.4) }), "smile", { mouth: talk(f) });
  const c = BD(1.4, 3.7, -5.6); B.hexbrush.visible = true; B.hexbrush.position.set(...P(...c)); B.hexbrush.rotation.set(0, 0, 0); H.actor(B.hexbrush); steveAt(PX + BD(2.5, 3.6, -5.0)[0], 3.6, PZ + BD(2.5, 3.6, -5.0)[2], -0.3); steveLook(-0.3, 0.1); steveBlink(15); };
SH.push([1673, 1708, () => { bedSet(); const [bx, , bz] = BD(-2.6, 0, -3.4); cam(1673, 1707, BD(-0.9, 6.0, 11.0), BD(-0.7, 5.5, -4.5), 46, { push: 0.07, blur: 0.25, mood: "amber" }); }]);
// 46 (1708-1752) "Hold on, guys." / "Last week,": a whisper to the cup, Steve listening, the lamp glowing
SH.push([1708, 1753, () => { bedSet(); put("hex", ...BD(-2.6, 3.0, -3.4), 0.5, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: 0.06, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, neckY: 0.5 * sm(k01(1708, 1720)), neckX: 0.1 }), f < 1730 ? "smile" : "worried", { mouth: talk(f) });
  cam(1708, 1752, BD(-1.0, 6.0, 11.5), BD(-0.9, 5.4, -4.5), 46, { push: 0.1, blur: 0.25, mood: "amber" }); }]);
