
// ======================= 563-1296: DAD'S BZZZ, MOM'S OVEN, THE MONEY, LOPEZ'S WASHER, BRISTLE'S SHOP =======================
const elec = (key, hd = [0, 1, 0.1]) => { hold(B.electric, key); aim(B.electric, hd, [1, 0, 0.05]); H.actor(B.electric); };
const K = (x, y, z) => B.kit(x, y, z), BD = (x, y, z) => B.bed(x, y, z), CN = (x, y, z) => B.cnt(x, y, z);
// 16 (563-610) "My dad bought an electric toothbrush.": Dad proud, the new brush up beside his face, sparkles
SH.push([563, 611, () => { set(-4, 24, 40);
  put("dad", -4, 0, 24, 0.12, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, shLZ: -0.3, waistX: -0.04, ...react(566, 1.0) }), "grin"); elec("dad");
  mcu(563, 610, -4, 24, 0.12, { d: 11.4, fov: 42, ly: 5.2 }); plume("spark", [-2.6, 8.2, 25.4], { n: 12, spread: 1.4, rise: 2.5, life: 28, size: 0.5 });
  crowd(0, 5, { max: 10, gap: 0.2, avoid: [[-4, 24, 3.5]] }); cull(); }]);
// 17 (611-640) "We don't have electricity,": the cord's plug is stuck in the grass; Dad looks down, shrugs
SH.push([611, 641, () => { set(-4, 24, 40); const sh = sm(k01(624, 634));
  put("dad", -4, 0, 24, 0.45, idle({ shRX: -0.9, elR: -1.1, neckX: 0.32, shLZ: -0.1, ...mixP(SHRUG, sh), ...(sh > 0 ? { shRX: -0.9 + 0.35 * sh, elR: -1.1 } : {}), ...react(626, 0.9) }), f < 625 ? "worried" : "sad"); elec("dad", [0.25, 1, 0.5]);
  B.plug.visible = true; B.plug.position.set(...P(-2.4, 0.75, 26.4)); B.plug.rotation.set(0, 0, Math.PI); H.actor(B.plug); const w = wristOf("dad", "R"); cord([w[0], w[1] - 0.2, w[2]], [-2.4, 0.95, 26.4], 1.5);
  path(611, 640, [-1.0, 2.2, 34], [-1.0, 3.2, 33], [-3.0, 3.3, 26], [-3.9, 4.0, 24], 46, 42, { blur: 0.25 });
  crowd(0, 4, { max: 8, gap: 0.2, avoid: [[-4, 24, 3.5]] }); cull(); }]);
// 18 (641-669) "so he just goes,": Dad at his stone takes a big breath, brush up
SH.push([641, 670, () => { set(10, 4, 40); const k = k01(641, 668);
  put("dad", 10.4, 0, 6, 0.0, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, shLZ: -0.3, waistX: -0.14 * Math.sin(k * Math.PI), bob: 0.08 * k }), "grin"); elec("dad");
  mcu(641, 669, 10.4, 6, 0.0, { d: 11.4, fov: 42, ly: 4.8, push: 0.2 }); crowd(0, 3, { max: 8, gap: 0.2, avoid: [[10.4, 6, 3.5]], not: [[0, 1]] }); cull(); }]);
// 19 (670-693) "Bzzzz.": side view, the whole body trembles, dirt flies, handheld shake
SH.push([670, 694, () => { set(8, 0, 40); const p = stoneXZ(0, 1), shk = f < 686 ? 0.5 : 0.28;
  scrubAt("dad", 0, p[0], p[1], 0.3, { brush: B.electric, dx: -2.0, yaw: -0.6, amp: 0.35, extra: { ...glanceTo(8.4, 1.9, Math.PI - 0.6, 25, 2.4, 1.0), ...BZZ(2.4) }, face: "laugh" });
  const T = tipOf(B.electric); plume("dirt", [T[0], T[1], T[2] + 0.4], { n: 18, spread: 1.6, rise: 3.4, life: 12, size: 0.5, dz: 0.3 });
  cam(670, 693, [25.5, 4.5, 2.6], [8.0, 4.3, 0.4], 42, { push: 0.1, shake: shk, blur: 0.25 }); crowd(0, 4, { max: 8, gap: 0.3, not: [[0, 1]] }); cull(); }]);
// 20 (694-736) "Mom wants that recipe most.": Mom rolls her sleeves, jaw set, the RECIPE stone behind her
SH.push([694, 737, () => { set(14, 22, 40); const s = Math.sin(f * 0.55);
  put("mom", 16.6, 0, 25.5, 0.05, idle({ shLX: -0.75, shRX: -0.75, shLZ: 0.3, shRZ: -0.3, elL: -1.95, elR: -1.95, wrL: 0.7 * s, wrR: -0.7 * s, neckX: 0.12, ...react(718, 1.3) }), f < 716 ? "angry" : "grin");
  orbit(694, 736, [16.6, 25.5], 9.5, 7.8, -0.35, 0.1, 2.5, 2.6, 3.9, 40, 37, { blur: 0.25 }); }]);
// 21 (737-784) "Everything she bakes catches fire.": the oven bursts into flames, cookies fly (physics), Mom grabs the extinguisher
SH.push([737, 785, () => { set(OX + 200, OZ, 40); const grab = f >= 762;
  put("mom", ...K(0.9, 0, 1.2), 1.0, idle({ ...(f < 745 ? { shRX: -0.3, shLX: -0.3, elL: -1.3, elR: -1.3 } : grab ? { shRX: -1.35, elR: -0.2, shLX: -0.8, elL: -0.5, waistX: 0.1 } : { ...POPS, ...react(745, 1.6) }) }), f < 745 ? "grin" : "shock");
  if (grab) { hold(B.extinguisher, "mom"); aim(B.extinguisher, [0.1, 0.8, 0.6], [0.4, 0, -0.9]); H.actor(B.extinguisher); }
  const [ox, oy, oz] = K(4.6, 2.9, -4.6); if (f >= 742) { plume("fire", [ox, oy, oz + 0.3], { n: 34, spread: 1.7, rise: 6.5, life: 18, size: 1.05 }); plume("smoke", [ox, oy + 5, oz], { n: 14, spread: 2, rise: 5, life: 34, size: 1.1 }); }
  if (grab) plume("spray", [ox - 2.6, 4.2, oz + 4.2], { n: 40, spread: 0.4, rise: 0, life: 10, dx: 0.38, dz: -0.18, size: 0.8, shrink: false });
  const bodies = B.cookies.map((c, i) => { c.visible = f >= 743; c.position.set(...P(...K(4.6 + (i - 4.5) * 0.28, 3.0, -4.3))); c.rotation.set(0, 0, 0); H.actor(c);
    return { obj: c, mass: 0.3, shape: "box", vel: [(hash(i, 3) - 0.35) * 9, 13 + 6 * hash(i, 4), 6 + 6 * hash(i, 5)], spin: [hash(i, 6) * 9, hash(i, 7) * 9, hash(i, 8) * 9], start: 0.2 + i * 0.012, bounce: 0.55, friction: 0.5 }; });
  phys("kit", 737, bodies);
  cam(737, 784, K(3.0, 4.7, 15.5), K(3.0, 3.9, -3), 52, { push: 0.1, shake: f > 745 ? 0.22 : 0, blur: 0.3 }); }]);
// 22 (785-827) "A toothbrush costs a week's pay,": the price board, Hex deadpan beside it
SH.push([785, 828, () => { set(9, 24, 40);
  put("hex", 13.0, 0, 31, 0.25, idle({ shRZ: 1.45, elR: -0.12, neckY: -0.22, ...react(790, 0.6) }), "smug", { mouth: talk(f) });
  cam(785, 827, [12.2, 4.4, 47], [12.2, 4.2, 24], 40, { push: 0.2, blur: 0.2 }); crowd(0, 3, { max: 6, gap: 0.3 }); cull(); }]);
// 23 (828-860) "so bristles are money.": a man holds one bristle up like a diamond, cross-eyed
SH.push([828, 861, () => { set(3, 25, 40);
  put("e5", 3, 0, 25, 0.3, idle({ shRX: -1.25, shRZ: -0.95, elR: -0.9, neckX: 0.18, ...react(832, 0.9) }), "laugh"); hold(B.bristle, "e5"); aim(B.bristle, [0, 1, 0.1], [1, 0, 0]); H.actor(B.bristle);
  const w = wristOf("e5", "R"); plume("spark", [w[0], w[1] + 1.4, w[2] + 0.4], { n: 14, spread: 1.0, rise: 2.4, life: 22, size: 0.45 });
  mcu(828, 860, 3, 25, 0.3, { d: 8.4, fov: 40, push: 0.2 }); }]);
// 24 (861-878) "My cousin's rich.": the cousin in the top hat, monocle, smug
SH.push([861, 879, () => { set(-8, 26, 40);
  put("cousin", -6, 0, 12, 0.18, idle({ shLZ: -0.9, shLX: -0.4, elL: -1.4, shRZ: 0.35, ...react(863, 0.8) }), "smug");
  mcu(861, 878, -6, 12, 0.18, { d: 7.8, fov: 38, push: 0.2 }); }]);
// 25 (879-924) "He has a hairbrush.": the hairbrush on a velvet cushion, the crowd bows
SH.push([879, 925, () => { set(-6, 28, 40); const bow = sm(k01(892, 904));
  B.hairbrush.visible = true; B.hairbrush.position.set(...P(-6, 3.15, 30)); B.hairbrush.rotation.set(0, 0, 0); H.actor(B.hairbrush);
  put("cousin", -3.6, 0, 25.5, 0.3, idle({ shLZ: -1.0, shLX: -0.5, elL: -0.9, shRZ: 0.2, ...react(882, 0.8) }), "smug");
  const ring = [["e1", -10.1, 30.6, HP], ["e2", -9.8, 24.6, HP * 0.8]];
  for (const [k, x, z, ry] of ring) put(k, x, 0, z, ry, idle({ waistX: 0.75 * bow, neckX: 0.25 * bow, shLX: 0.3 * bow, shRX: 0.3 * bow }), bow > 0.5 ? "smile" : "shock");
  path(879, 924, [-6, 3.0, 54], [-6.2, 4.2, 48], [-6.4, 4.0, 28.5], [-6, 4.0, 28.5], 50, 46, { blur: 0.25 }); plume("spark", [-6, 6.0, 30], { n: 12, spread: 1.3, rise: 2, life: 24, size: 0.5 }); ring.forEach(([k]) => CULL.push([k, null])); cull();
  crowd(0, 4, { max: 8, gap: 0.25 }); cull(); }]);
// 26 (925-976) "Mr. Lopez cheated with a power washer.": Lopez blasts a stone clean, spray + dirt everywhere
SH.push([925, 977, () => { set(5, 4, 40);
  put("lopez", 4.4, 0, 3.4, Math.PI, idle({ shRX: -1.2, shLX: -0.9, elR: -0.3, elL: -0.5, waistX: 0.1, waistY: 0.1 * Math.sin(f * 0.4), ...BZZ(0.5), ...glanceTo(4.4, 3.4, Math.PI, -7, 9, 0.9), ...react(928, 1.0) }), "laugh"); hold(B.washer, "lopez"); aim(B.washer, [0, 1, 0], [-1, 0, 0]); H.actor(B.washer);
  const w = wristOf("lopez", "R"); plume("spray", [w[0], w[1] + 1.0, w[2] - 2.6], { n: 44, spread: 0.45, rise: 0, life: 9, dz: -0.3, size: 1.2, shrink: false }); plume("dirt", [4.2, 3, -0.8], { n: 16, spread: 2, rise: 3, life: 12, size: 0.5 });
  cam(925, 976, [-7.5, 3.6, 9.5], [5.0, 3.6, 1.2], 46, { push: 0.1, shake: 0.2, blur: 0.25 }); crowd(0, 4, { max: 10, gap: 0.2, avoid: [[4.4, 3.4, 3.5]] }); cull(); }]);
// 27 (977-1033) "He washed the names off 3 graveyards.": three stones, the names washed away one after another
SH.push([977, 1034, () => { set(20, 52, 50); const x = lerp(11, 29, sm(k01(982, 1030)));
  for (let i = 0; i < 3; i++) { B.names[i].visible = true; B.names[i].material.opacity = 1 - sm(k01(986 + i * 15, 1000 + i * 15)); }
  const cx = lerp(2, 24, k01(977, 1033)); put("lopez", x, 0, 58.6, Math.PI, idle({ shRX: -1.2, shLX: -0.9, elR: -0.3, elL: -0.5, waistX: 0.1, ...BZZ(0.4), ...glanceTo(x, 58.6, Math.PI, cx, 66, 1.0) }), "smug"); hold(B.washer, "lopez"); aim(B.washer, [0, 1, 0], [-1, 0, 0]); H.actor(B.washer);
  const w = wristOf("lopez", "R"); plume("spray", [w[0], w[1] + 1.0, w[2] - 2.6], { n: 44, spread: 0.45, rise: 0, life: 9, dz: -0.32, size: 1.2, shrink: false });
  path(977, 1033, [8, 4.6, 70], [26, 4.4, 70], [11.5, 3.6, 57], [29.5, 3.6, 57], 46, 46, { blur: 0.25 }); }]);
// 28 (1034-1060) "He's in jail.": Lopez in stripes between the bars, a sad little wave
SH.push([1034, 1061, () => { set(-24, 25, 40);
  put("lopezJ", -24.55, 0, 24.4, 0.0, idle({ ...POSES.wave(f), neckZ: 0.1, shLZ: -0.1 }), "sad");
  mcu(1034, 1060, -24.55, 24.4, 0, { d: 10.6, fov: 40, push: 0.2 }); }]);
// 29 (1061-1125) "Every toothbrush in town comes from Mrs.": the queue at the shop, crane in
SH.push([1061, 1126, () => { set(22, -12, 60); const q = ["e9", "e10", "e11", "e12", "e13", "e14", "e15"];
  q.forEach((k, i) => put(k, 20.5 + i * 2.7, 0, -17.2 + 0.25 * (i % 2), -HP, idle({ bob: 0.04 * Math.abs(Math.sin(f * 0.2 + i)), shLX: -0.2, ...react(1064 + i * 4, 0.4) }), i % 3 ? "smile" : "grin"));
  path(1061, 1125, [48, 15, 12], [34, 11.5, 5], [30, 3.8, -17.4], [19, 5.6, -20], 46, 42, { blur: 0.3 }); q.forEach((k) => CULL.push([k, null])); cull(); }]);
// 30 (1126-1151) "Bristle's shop.": the sign, then up the giant toothbrush on the roof
SH.push([1126, 1152, () => { set(16, -22, 60);
  path(1126, 1151, [20.2, 4.0, 2], [17, 13, -6], [16, 7.6, -24], [15, 21, -25], 48, 54, { blur: 0.3 }); }]);
// 31 (1152-1186) "She never cleans graves.": Mrs. Bristle rocks in her chair with her tea
SH.push([1152, 1187, () => { set(22, -17, 40); const rk = 0.07 * Math.sin(f * 0.14);
  B.chairPivot.rotation.x = rk; put("gran", 22.5, 0, -18.6, 0.0, idle({ ...POSES.sit(), shRX: -0.95, elR: -1.5, shLX: -0.5, waistX: 0.0 }), "smile"); hold(B.tea, "gran"); aim(B.tea, [0, 1, 0], [1, 0, 0]); H.actor(B.tea); CH.gran.root.rotation.x = rk;
  mcu(1152, 1186, 22.5, -18.6, 0.0, { d: 10.4, fov: 40, y: 2.8, push: 0.18 }); }]);
// 32 (1187-1252) "She says her knees are 300 years old.": her knees, cobwebs, a crack, then the wink
SH.push([1187, 1253, () => { set(22, -17, 40); const rk = 0.04 * Math.sin(f * 0.14);
  B.chairPivot.rotation.x = rk; put("gran", 22.5, 0, -18.6, 0.0, idle({ ...POSES.sit(), shRX: -0.8, shLX: -0.8, elR: -0.6, elL: -0.6, ...(f > 1226 ? { shRX: -0.95, elR: -1.5 } : {}) }), f > 1226 ? "wink" : "worried"); CH.gran.root.rotation.x = rk;
  B.webs.visible = f < 1226; B.webs.position.set(22.0, 1.9, -16.2); B.webs.scale.setScalar(0.7); if (f > 1226) { hold(B.tea, "gran"); aim(B.tea, [0, 1, 0], [1, 0, 0]); H.actor(B.tea); }
  if (f < 1226) cam(1187, 1225, [24.6, 1.5, -9.8], [22.2, 2.0, -17.2], 40, { push: 0.1, blur: 0.3 }); else mcu(1226, 1252, 22.5, -18.6, 0.0, { d: 8.6, fov: 38, y: 2.8, push: 0.2 }); }]);
// 33 (1253-1296) "Every brush comes with a free cookie.": the counter, the cookie jar, a free cookie held out to the lens
SH.push([1253, 1297, () => { set(OX + 400, OZ, 40); const [gx, , gz] = CN(0.4, 0, -4.8);
  put("gran", ...CN(0.4, 0, -4.8), 0.0, idle({ shLZ: -0.2, shRX: -1.1, shRZ: -0.85, elR: -1.0, shLX: -0.2, ...react(1262, 1.0) }), f > 1280 ? "wink" : "smile"); hold(B.cookie, "gran"); aim(B.cookie, [0, 1, 0.1], [0, 0, 1]); H.actor(B.cookie);
  mcu(1253, 1296, gx, gz, 0.0, { d: 8.2, fov: 38, y: 3.6, lat: -0.4, push: 0.2, drift: 0.6 }); }]);
