
// ======================= 1753-2518: THE LAST GRAVEYARD, THE STAGE, THE TOWN BRUSHES AT ONCE, THE CHASE, THE HILL =======================
const hillY = (z) => cl((-136 - z) / 21) * 15.4;     // the ramp's height at world z
const STAGE = [36, 0, 28], MY = [35.6, 2.54, 29.6];  // stage origin, where the mayor stands on it
const lineup = (keys, x0, dx, z0, dz, ry, pose, face, extraFn) => keys.forEach((k, i) => { put(k, x0 + dx * i + (i % 2 ? dx * 0.3 : 0), 0, z0 + dz * (i % 3), ry, idle({ ...pose, ...(extraFn ? extraFn(i) : {}) }), typeof face === "function" ? face(i) : face); });
// 47 (1753-1804) "we reached the very last graveyard.": the green hill, the one stone on top, the whole town gathered at its foot
SH.push([1753, 1805, () => { set(0, -140, 80);
  const g = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12"]; g.forEach((k, i) => put(k, -15 + i * 2.7 + (i % 2) * 0.8, 0, -124 - (i % 3) * 3.6, Math.PI + (i % 4 - 1.5) * 0.08, idle({ bob: 0.02 * Math.sin(f * 0.1 + i) }), "smile"));
  put("hex", 0.5, 0, -118, Math.PI, idle({ shRZ: 0.1 }), "smile");
  path(1753, 1804, [-6, 3.0, -108], [8, 19, -122], [0, 9, -150], [0, 16.8, -168], 52, 48, { blur: 0.3 }); plume("spark", [0, 24.5, -168], { n: 10, spread: 1.6, rise: 2.6, life: 26, size: 0.5 }); g.forEach((k) => CULL.push([k, null])); cull(); }]);
// 48 (1805-1829) "The mayor said,": the mayor on his stage with the megaphone, the bell above
SH.push([1805, 1830, () => { set(36, 28, 40); const bw = 0.7 * spring(f - 1806, 0.45, 0.09); B.bellP.rotation.z = bw;
  const [cx, cz] = front2(MY[0], MY[2], -0.85, 10.4, -0.3);
  put("mayor", MY[0], MY[1], MY[2], 0.0, idle({ shRX: -1.45, shRZ: -0.9, elR: -1.5, shLZ: -0.4, ...glanceTo(MY[0], MY[2], 0.0, cx, cz, 0.9), ...react(1807, 1.0) }), "grin", { mouth: talk(f) }); hold(B.mega, "mayor"); aim(B.mega, [0, 1, 0.1], [1, 0, 0]); H.actor(B.mega);
  mcu(1805, 1829, MY[0], MY[2], -0.85, { d: 10.4, fov: 50, head: 7.2, y: 6.4, ly: 6.9, push: 0.2, lat: -0.3 }); }]);
// 49 (1830-1868) "Every toothbrush in town.": over his shoulder, the whole town cheering with brushes up
SH.push([1830, 1869, () => { set(38, 40, 60);
  put("mayor", MY[0], MY[1], MY[2], 0.0, idle({ shRX: -1.45, shRZ: -0.9, elR: -1.5, shLZ: -0.4 }), "grin"); hold(B.mega, "mayor"); aim(B.mega, [0, 1, 0.1], [1, 0, 0]); H.actor(B.mega);
  const ks = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12", "e13", "e14", "e15"];
  ks.forEach((k, i) => { const r = Math.floor(i / 5), x = 26.5 + (i % 5) * 4.3 + (r % 2) * 2.1, z = 39 + r * 5.6; put(k, x, 0, z, Math.PI + 0.1 * Math.sin(i), idle({ shRZ: 2.5, shRX: -0.1, elR: -0.5, shLZ: -0.3, bob: 0.07 * Math.abs(Math.sin(f * 0.3 + i)) }), "grin"); hold(B.brushes[(i * 5) % 24], k); aim(B.brushes[(i * 5) % 24], [0, 1, 0], [1, 0, 0.05]); H.actor(B.brushes[(i * 5) % 24]); });
  path(1830, 1868, [29.6, 6.4, 32], [33, 6.0, 34], [36, 5.4, 47], [36, 5.2, 45], 56, 52, { blur: 0.3 }); ks.forEach((k, i) => CULL.push([k, B.brushes[(i * 5) % 24]])); cull(); }]);
// 50 (1869-1894) "Tonight.": low on the mayor, fist up, the bell clangs, the sky turns to sunset
SH.push([1869, 1895, () => { set(36, 28, 40); B.bellP.rotation.z = 0.8 * spring(f - 1869, 0.5, 0.09); const k = sm(k01(1869, 1878));
  const [cx, cz] = front2(MY[0], MY[2], -0.85, 9.6, -0.3);
  CH.mayor.waist.children.forEach((c) => { if (Math.abs(c.rotation.z - 0.62) < 1e-6) c.visible = false; });   // the sash would cross his mouth in this low close-up
  put("mayor", MY[0], MY[1], MY[2], 0.1, idle({ shLZ: -2.6 * k, shLX: 0, elL: -0.2, shRX: -1.45, shRZ: -0.9, elR: -1.5, ...glanceTo(MY[0], MY[2], 0.1, cx, cz, 0.9, 0.08), ...react(1870, 1.3) }), "angry", { mouth: talk(f) }); hold(B.mega, "mayor"); aim(B.mega, [0, 1, 0.1], [1, 0, 0]); H.actor(B.mega);
  mcu(1869, 1894, MY[0], MY[2], -0.85, { d: 9.6, fov: 48, head: 7.2, y: 7.3, ly: 7.9, push: 0.25, mood: "sunset", expo: 1.3, lat: -0.3 }); }]);
// 51 (1895-1938) "The whole town brushed at once.": a crane over the valley, everybody in sync
SH.push([1895, 1939, () => { set(0, -10, 80); path(1895, 1938, [-3, 2.8, 46], [-2, 9, 12], [0, 4.6, 12], [0, 4.2, -30], 56, 58, { blur: 0.2 });
  crowd(0, 11, { max: 40, gap: 0.04, sync: true }); cull(); }]);
// 52 (1939-1965) "Dad went bzzzz.": Dad and the electric brush, shaking again, the rows around him in sync
const dadBzz = (a, b, camf) => { const p = stoneXZ(0, 1);
  scrubAt("dad", 0, p[0], p[1], 0.3, { brush: B.electric, dx: -2.0, yaw: -0.6, amp: 0.35, extra: { ...glanceTo(8.4, 1.9, Math.PI - 0.6, 25, 2.4, 1.0), ...BZZ(2.6) }, face: "laugh" });
  const T = tipOf(B.electric); plume("dirt", [T[0], T[1], T[2] + 0.4], { n: 20, spread: 1.8, rise: 3.6, life: 12, size: 0.5, dz: 0.3 }); camf(); crowd(0, 5, { max: 10, gap: 0.2, not: [[0, 1]], sync: true }); cull(); };
SH.push([1939, 1966, () => { set(8, 0, 40); dadBzz(1939, 1965, () => cam(1939, 1965, [24, 3.8, 3.4], [8.0, 4.4, 0.4], 42, { push: 0.15, shake: 0.55, blur: 0.25 })); }]);
// 53 (1966-1998) "Mom went in circles.": the camera stands still in the middle, Mom runs round it, dizzy
SH.push([1966, 1999, () => { set(-6, 20, 60); const a = 2.0 - (f - 1966) * 0.08, R = 7.2, cx = -9, cz = 18.5, mx = cx + R * Math.cos(a), mz = cz + R * Math.sin(a), ry = Math.atan2(Math.sin(a), -Math.cos(a));
  put("mom", mx, 0, mz, ry, addPose(RUN((f - 1966) * 0.42, { ...glanceTo(mx, mz, ry, cx, cz, 1.0), neckZ: 0.1 * Math.sin(f * 0.4) }), { shLX: -0.1, shLZ: -1.7, elL: -0.3, shRX: 0.7, shRZ: 0.35, elR: -0.3 }), f > 1985 ? "worried" : "laugh"); hold(B.brushes[3], "mom", "L"); aim(B.brushes[3], [0.4 * Math.cos(ry), 1, -0.4 * Math.sin(ry)], [1, 0, 0]); H.actor(B.brushes[3]);
  cam(f, f + 1, [cx, 3.2, cz], [mx, 3.7, mz], 66, { push: 0, drift: 0, blur: 0.3 }); }]);
// 54 (1999-2041) "They let Mr. Lopez out to help.": the bars rise, he steps out with a brush
SH.push([1999, 2042, () => { set(-24, 28, 50); const up = sm(k01(2004, 2018)), w = sm(k01(2014, 2041)); B.jailBars.position.y = 8.2 * up; const z = lerp(24.4, 35, w);
  put("lopezJ", -24.55, 0, z, 0.0, f < 2014 ? idle({ shRZ: 0.0, ...react(2006, 0.6) }) : walk((z - 24.4) / 0.805, 0.85, { shRZ: 1.0, elR: -1.5, neckY: 0.05 * Math.sin(f * 0.2) }), f < 2012 ? "worried" : "grin"); hold(B.brushes[0], "lopezJ"); aim(B.brushes[0], [0, 1, 0], [1, 0, 0.05]); H.actor(B.brushes[0]);
  path(1999, 2041, [-24, 3.2, 40], [-23, 3.8, 51], [-24.5, 4.4, 26], [-24.5, 4.4, 34], 40, 42, { blur: 0.25 }); }]);
// 55 (2042-2065) "For 3 days,": day 1, day 2, day 3: the bristle pile round Mom and Dad grows
const pile = (n, cx, cz, r) => { const pool = B.fx.bristle; for (let i = 0; i < n; i++) { const m = pool[100 + i]; m.position.set(...P(cx + (hash(i, 21) - 0.5) * 2 * r, 0.15, cz + (hash(i, 22) - 0.5) * 2 * r)); m.rotation.set(0, hash(i, 23) * 6, HP); m.scale.set(1, 2.6, 1); m.visible = true; } };
SH.push([2042, 2066, () => { const d = f < 2049 ? 0 : f < 2056 ? 1 : 2; set(7, 2, 40, [30 - 22 * d, 70 - 30 * d, 40]); const a = stoneXZ(0, 0), b = stoneXZ(0, 1);
  scrubAt("dad", 2, a[0], a[1], 0.3, { extra: GLANCE(-1), face: d ? "worried" : "smile" }); scrubAt("mom", 3, b[0], b[1], 1.9, { extra: GLANCE(-1), face: d ? "worried" : "smile" });
  pile([14, 50, 60][d], 7, 3, 6); for (const t0 of [2043, 2047, 2051, 2055, 2059, 2063]) bits("bristle", t0, [4, 4.6, 0.6], { n: 8, up: 7, spread: 3, life: 18, size: 1.0 });
  cam(2042, 2065, [24, 3.2, 12], [6.4, 3.4, 1.1], 46, { push: 0.1, blur: 0.2, shake: 0.12 }); }]);
// 56 (2066-2104) "bristles fell like snow.": bristles drift past the lens, kids and dogs catching them
SH.push([2066, 2105, () => { set(0, 12, 80); dogAt(0, 8.8, 11.5, -1.9, 0.6); dogAt(1, -9.4, 9.5, -0.8, 0.6);
  snow(-24, 22, 2, 30, 22, { n: 160, speed: 3.4, size: 2.2 });
  ["e17", "e18", "e19", "e20", "e21"].forEach((k, i) => { const x = -4.6 + i * 2.3, z = 12.5 + ((i + 1) % 2) * 2.4; put(k, x, 0, z, 0.5 - i * 0.25, idle({ shRZ: 2.2 + 0.2 * Math.sin(f * 0.4 + i), shLZ: -2.2, shRX: -0.2, neckX: -0.6, bob: 0.1 * Math.abs(Math.sin(f * 0.35 + i)) }), "laugh", { scale: 0.64 }); });
  path(2066, 2104, [-13, 3.0, 28], [-5, 3.6, 24], [-1, 4.2, 10], [2, 3.6, 8], 52, 48, { blur: 0.25 });
  ["e17", "e18", "e19", "e20", "e21"].forEach((k) => CULL.push([k, null])); crowd(0, 5, { max: 12, gap: 0.05, avoid: [[8.8, 11.5, 3], [-9.4, 9.5, 3], [-0.4, 13.7, 8]] }); cull(); }]);
// 57 (2105-2154) "Mrs. Bristle sold out in an hour.": SOLD OUT over the door, coins flying
SH.push([2105, 2155, () => { set(16, -14, 50); const t = f - 2114; B.soldout.visible = t >= 0; B.soldout.scale.setScalar(t < 0 ? 0.01 : 1 + 0.3 * spring(t, 0.55, 0.13) - 0.3 * Math.max(0, 1 - t / 3)); H.actor(B.soldout);
  put("gran", 14.4, 0, -19.2, 0.0, idle({ shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6, shLX: -0.3, shRX: -0.3, ...react(2116, 1.0) }), "laugh"); for (const t0 of [2116, 2124, 2132, 2140, 2148]) bits("spark", t0, [14.4, 7.4, -18.8], { n: 14, up: 9, spread: 6, life: 24, size: 0.9, floor: 0.2 });
  path(2105, 2154, [23, 6.4, 2], [19.4, 5.9, -5.5], [15.2, 4.6, -21], [15.2, 4.4, -20.6], 52, 48, { blur: 0.25 }); }]);
// 58 (2155-2201) "We cleaned every grave but one,": dolly down the sparkling clean rows towards the hill
SH.push([2155, 2202, () => { set(0, -50, 100); const k = k01(2155, 2201);
  path(2155, 2201, [0, 2.8, 36], [0, 4.2, -88], [0, 3.8, -20], [0, 8.6, -150], 56, 54, { blur: 0.15, ease: (x) => x });
  for (let i = 0; i < 3; i++) plume("spark", [-8 + i * 8, 3, 8 - ((f * 2 + i * 40) % 90)], { n: 12, spread: 2, rise: 3, life: 22, size: 0.6 }); crowd(0, 11, { max: 24, gap: 0.2, amp: 0.7 }); cull(); }]);
// 59 (2202-2260) "and every toothbrush in town was bald.": a row of sad faces, the bald brushes slip out of their fingers (physics)
SH.push([2202, 2261, () => { set(0, 24, 50); const keys = ["e2", "e4"], xs = [-2.0, 1.7], f0 = f, rel = sm(k01(2234, 2246)); const starts = [];
  f = 2202; keys.forEach((k, i) => { put(k, xs[i], 0, 22 + (i % 2), 0.0, idle({ shRX: -1.3, shRZ: -0.55, elR: -1.1 }), "sad"); hold(B.bald[i], k); aim(B.bald[i], [0, 1, 0], [1, 0, 0.05]); starts.push([B.bald[i].position.clone(), B.bald[i].quaternion.clone()]); }); f = f0;
  keys.forEach((k, i) => { put(k, xs[i], 0, 22 + (i % 2), 0.0, idle({ shRX: -1.3 + 1.3 * rel, shRZ: -0.55 + 0.55 * rel, elR: -1.1 + 1.0 * rel, neckX: 0.25 * rel }), f > 2240 ? "cry" : "sad"); });
  const bodies = B.bald.slice(0, 2).map((g, i) => { g.visible = true; g.position.copy(starts[i][0]); g.quaternion.copy(starts[i][1]); H.actor(g); return { obj: g, mass: 0.2, shape: "box", vel: [(i - 2) * 0.6, 0.5, 1.2], spin: [2 + i, 1, 3 - i], bounce: 0.4, friction: 0.5, start: 1.1 + i * 0.05 }; });
  phys("bald", 2202, bodies); camAt(2202, 2260, -0.2, 23, 0.0, 22, 0, 4.4, 4.0, 40, { push: 0.2, blur: 0.2 }); }]);
// 60 (2261-2300) "Then the whole town looked at Larry,": every head turns to the lens, one after another
const arc = () => { const ks = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12", "e13", "e14", "e15", "e16"]; return ks; };
SH.push([2261, 2301, () => { set(0, -2, 60);
  arc().slice(0, 5).forEach((k, i) => { const r = i < 3 ? 0 : 1, x = r ? (i - 3) * 3.3 - 1.65 : (i - 1) * 3.3, z = r ? 5.4 : 9, side = i % 2 ? 1 : -1, t = sm(k01(2264 + i * 1.6, 2278 + i * 1.6)); put(k, x, 0, z, 0.0, idle({ neckY: side * 0.9 * (1 - t), neckX: 0.05 }), t > 0.5 ? "suspicious" : "smile"); });
  cam(2261, 2300, [0, 8.5, 25], [0, 4.4, 6], 56, { push: 0.05, blur: 0.25 }); arc().slice(0, 5).forEach((k) => CULL.push([k, null])); crowd(0, 3, { max: 10, gap: 0.2, avoid: [[0, 7, 5.5]] }); cull(); }]);
// 61 (2301-2334) "Barry and Gary.": dolly-zoom on Hex, sweating, the three pins trembling
SH.push([2301, 2335, () => { set(0, 6, 60);
  const ar = arc().slice(0, 10); ar.forEach((k, i) => { const r = Math.floor(i / 5), x = -8.6 + (i % 5) * 4.3 + r * 2.1, z = 5.5 - r * 3.6; put(k, x, 0, z, 0.0, idle({ neckX: 0.05 }), "suspicious"); });
  put("hex", 0, 0, 14, 0.0, idle({ shRX: -1.3, shRZ: -0.42, elR: -1.1, ...BZZ(1.6), neckX: 0.1 }), "horror", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush);
  bits("spray", 2301, [-0.8, 6.0, 15], { n: 6, up: 3, spread: 1.0, life: 20, size: 0.4, floor: 3 });
  const k = sm(k01(2301, 2334)), d = lerp(15, 6, k), fv = 2 * Math.atan(3.4 / d) * 180 / Math.PI;
  cam(f, f + 1, [0.2, 4.2, 14 + d], [0.2, 4.4, 14], fv, { push: 0, drift: 0, blur: 0.3 }); ar.forEach((k) => CULL.push([k, null])); cull(); }]);
// 62 (2335-2356) "I ran.": Hex bursts into a run, straight at the lens
SH.push([2335, 2357, () => { set(0, 22, 60); const k = k01(2335, 2356), z = 12 + 9 * k * k + 0.0, sp = 0.5 * Math.min(1, k * 3);
  put("hex", 0.4 * Math.sin(k * 3), 0, z, 0.0 + 0.1 * Math.sin(k * 5), RUN((z - 12) / 1.37, { shRZ: 0.2, ...react(2336, 1.2) }), "horror", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush);
  cam(2335, 2356, [1.8, 1.7, z + 9.5], [0, 3.8, z], 52, { push: 0.0, shake: 0.2, blur: 0.25 }); }]);
// 63 (2357-2394) "The whole town ran after me,": the mob charges, brushes up (a V behind Hex across the open plaza)
SH.push([2357, 2395, () => { set(0, 10, 80); const t = f - 2357, lz = 46 + 0.5 * t;
  put("hex", 0, 0, lz, 0.0, RUN((f - 2357) * 0.365, { ...BZZ(0.3) }), "horror", { mouth: talk(f) }); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush);
  const mob = [["dad", -4.0, -5.4], ["mom", 3.4, -5.8], ["e1", -3.0, -11.4], ["e2", 3.0, -12.2], ["e3", 0.0, -14.5], ["e4", -1.2, -18.0], ["e5", 3.0, -18.6]];
  mob.forEach(([k, dx, dz], i) => { put(k, dx, 0, lz + dz, 0.0, RUN((f - 2357) * 0.365 + i * 1.3, { shRZ: 2.2, shRX: -0.2, elR: -0.7, shLZ: -0.5 }), "angry"); hold(B.brushes[(i * 3) % 24], k); aim(B.brushes[(i * 3) % 24], [0, 1, 0.1], [1, 0, 0]); H.actor(B.brushes[(i * 3) % 24]); if (k[0] === "e") CULL.push([k, B.brushes[(i * 3) % 24]]); });
  cam(f, f + 1, [0.6, 9.6, lz + 10.0], [0, 2.6, lz - 3.2], 60, { push: 0, drift: 0, blur: 0.2, shake: 0.2 }); cull(); }]);
// 64 (2395-2444) "and Dad went bzzzz the whole way.": a tracking shot ahead of the runners, Dad buzzing in front
SH.push([2395, 2445, () => { set(0, -40, 100); const t = f - 2395, lz = -20 - 0.62 * t;
  put("dad", 0.15, 0, lz, Math.PI, addPose(RUN((f - 2395) * 0.45 + 1, { ...BZZ(0.9), ...glanceTo(0, lz, Math.PI, 0.2, lz - 18, 0.9) }), { shRX: -0.35, shRZ: 0.3, elR: -0.4 }), "laugh"); elec("dad", [0.4, 1, -0.2]);
  [["e1", -0.55, 6.2], ["e2", 0.55, 12.4], ["e3", -0.55, 18.6]].forEach(([k, dx, dz], i) => { CULL.push([k, B.brushes[(i * 5 + 3) % 24]]); put(k, dx, 0, lz + dz, Math.PI, RUN((f - 2395) * 0.45 + i * 1.7, { shRZ: 2.1, elR: -0.7, ...glanceTo(dx, lz + dz, Math.PI, 0.2, lz - 18, 0.8) }), "angry"); hold(B.brushes[(i * 5 + 3) % 24], k); aim(B.brushes[(i * 5 + 3) % 24], [0, 1, 0.1], [1, 0, 0]); H.actor(B.brushes[(i * 5 + 3) % 24]); });
  cam(f, f + 1, [0.0, 5.4, lz - 11.5], [0.0, 3.6, lz + 3.5], 54, { push: 0, drift: 0, blur: 0.25, shake: 0.35 }); cull(); }]);
// 65 (2445-2518) "Up the hill, to the very last grave.": Hex climbs the ramp, the camera cranes up with him, the town stops at the foot
SH.push([2445, 2519, () => { set(0, -150, 80); const k = sm(k01(2450, 2502)), z = lerp(-132, -166.4, k), y = hillY(z) + 0.28, pant = k01(2502, 2518) > 0 ? 1 : 0;
  put("hex", 0, y, z, Math.PI, k < 1 ? RUN(k * 30.1, { shLZ: -0.1 }) : idle({ waistX: 0.18 + 0.04 * Math.sin(f * 0.5), neckX: 0.2, bob: 0.03 * Math.sin(f * 0.5), shRX: -0.4, elR: -0.9 }), k < 1 ? "horror" : "worried"); hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0.1], [1, 0, 0]); H.actor(B.hexbrush);
  ["dad", "mom", "mayor", "lopezJ", "e1", "e2", "e3", "e4"].forEach((key, i) => { const x = -9 + i * 2.6, zz = -124 - (i % 3) * 2.6; put(key, x, 0, zz, Math.PI, idle({ shRZ: 2.2, elR: -0.7, bob: 0.04 * Math.abs(Math.sin(f * 0.3 + i)) }), "angry"); hold(B.brushes[(i * 3) % 24], key); aim(B.brushes[(i * 3) % 24], [0, 1, 0.1], [1, 0, 0]); H.actor(B.brushes[(i * 3) % 24]); });
  path(2445, 2518, [17, 5.4, -132], [5, 21.0, -153], [0, 4.6, -139], [0, 17.4, -168], 52, 48, { blur: 0.25 }); }]);
