
// ======================= 2800-3353: THE REVEAL, GRANDMA, THE 300 YEARS =======================
// 76 (2800-2822) "The tombstone said,": hero shot, Hex holds Steve up to the clean stone, the camera low and pushing in
SH.push([2800, 2823, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(1);
  const w = (() => { put("hex", -3.0, HY, -163.8, Math.PI - 0.1, idle({ ...PALM, shRZ: -0.95, shRX: -0.95, elR: -1.2, shLZ: -0.1, neckX: -0.1 }), "smile"); return steveOn("hex", 0.17); })(); steveBlink(10); steveLook(0, 0.9); B.steveBrows.visible = true;
  plume("spark", [0, 19.8, zf + 0.5], { n: 24, spread: 3.4, rise: 4.5, life: 30, size: 0.6 });
  path(2800, 2822, [3.6, 16.8, -151], [1.6, 18.0, -148.5], [-1.0, 19.4, -167], [-0.6, 19.8, -167], 58, 54, { blur: 0.3 }); }]);
// 77 (2823-2848) "Not dead.": macro push to the first line, a burst of light
SH.push([2823, 2849, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(1); const k = k01(2823, 2848);
  bits("spark", 2827, [-0.4, 21.2, zf + 0.4], { n: 40, up: 6, spread: 9, life: 24, size: 0.7, floor: 18 }); plume("spark", [0, 21.2, zf + 0.6], { n: 14, spread: 2.4, rise: 2.4, life: 22, size: 0.45 });
  cam(f, f + 1, [lerp(-0.8, 0.0, k), lerp(20.8, 21.2, k), zf + lerp(14.0, 11.6, sm(k))], [0, 21.2, zf], 36, { push: 0, drift: 0, blur: 0.3 }); }]);
// 78 (2849-2877) "Gone to work.": the camera slides down the stone to the last two lines
SH.push([2849, 2878, () => { set(0, -164, 40); const zf = zface(); B.lastDraw(1); const k = k01(2849, 2877);
  bits("spark", 2855, [0, 19.9, zf + 0.4], { n: 36, up: 5, spread: 8, life: 24, size: 0.6, floor: 17 }); bits("spark", 2866, [0, 18.6, zf + 0.4], { n: 36, up: 5, spread: 8, life: 24, size: 0.6, floor: 17 });
  cam(f, f + 1, [lerp(0.0, 0.8, k), lerp(21.2, 19.2, k), zf + lerp(11.6, 12.6, sm(k))], [0, lerp(21.2, 19.4, k), zf], 36, { push: 0, drift: 0, blur: 0.3 }); }]);
// 79 (2878-2919) "The whole town turned around.": the town at the foot of the hill spins round, one after another
const TOWN = ["dad", "mom", "mayor", "lopezJ", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12"];
SH.push([2878, 2920, () => { set(0, -124, 60); B.lastDraw(1); const t = f - 2878;
  const LAY = [[-4.3, -123], [0, -123], [4.3, -123], [2.15, -127.4], [-2.15, -127.4], [-4.3, -131.8], [0, -131.8], [-2.15, -136.2]];
  TOWN.slice(0, 8).forEach((k, i) => { const [x, z] = LAY[i], turn = sm(cl((t - 4 - hash(i, 3) * 20) / 6)), sd = i % 2 ? 1 : -1;
    put(k, x, 0, z, Math.PI + sd * Math.PI * turn, idle({ shRZ: 2.2 * (1 - turn) + 0.2 * turn, elR: -0.7 * (1 - turn), bob: 0.25 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 4 - hash(i, 3) * 20) / 6))), neckX: -0.1 * turn }), turn > 0.4 ? "shock" : "angry"); if (turn < 0.5) { const b = B.brushes[(i * 3) % 24]; hold(b, k); aim(b, [0, 1, 0.1], [1, 0, 0]); H.actor(b); } });
  path(2878, 2919, [-4, 5.6, -104], [4, 6.0, -110], [0, 4.6, -125], [0, 4.4, -125], 62, 56, { blur: 0.25 }); TOWN.slice(0, 8).forEach((k, i) => CULL.push([k, null])); cull(); }]);
// 80 (2920-2970) "Mrs. Bristle winked from her shop door.": what they see: a long lens down the valley to the little old lady in the door, winking
SH.push([2920, 2971, () => { set(16, -20, 60); const t = f - 2920;
  put("gran", 16, 0, -16.2, 0.0, idle({ shLZ: -2.3, shLX: -0.3, elL: -0.45 + 0.3 * Math.sin(f * 0.5), neckZ: -0.05 }), t > 28 ? "wink" : "smile"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0], [1, 0, 0]); H.actor(B.cookie);
  path(2920, 2970, [22.5, 16.4, 58], [21.5, 15.4, 58], [16, 4.1, -16.6], [16, 3.7, -16.6], 11, 6.4, { blur: 0.5 }); }]);
// 81 (2971-3007) "Gets in the cracks, dear.": her face, close, the wink and the cookie
SH.push([2971, 3008, () => { set(16, -14, 40); put("gran", 16, 0, -19.2, 0.0, idle({ shLZ: -1.1, shLX: -0.5, elL: -1.9, neckZ: -0.06, ...react(2973, 0.6) }), f > 2990 ? "wink" : "smile", { mouth: f > 2990 ? null : talk(f) }); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0.1], [1, 0, 0]); H.actor(B.cookie);
  mcu(2971, 3007, 16, -19.2, 0.0, { d: 8.2, fov: 38, y: 3.8, lat: -0.3, push: 0.25 }); }]);
// 82 (3008-3022) "Mrs. Bristle was Grandma.": the portrait of young Grandma, the very first picture of the story ...
SH.push([3008, 3023, () => { set(-14, 14, 40); B.portrait.visible = true; B.portrait.position.set(-14, 0, 14); cam(3008, 3022, [-14, 4.6, 31], [-14, 4.7, 14], 42, { push: 0.2, blur: 0.25 }); plume("spark", [-14, 1.5, 15.5], { n: 22, spread: 3.2, rise: 6.5, life: 46, size: 0.8 }); }]);
// 83 (3023-3045): ... match-cut to Mrs. Bristle in the same frame, same wink, the cookie in her hand
SH.push([3023, 3046, () => { set(-14, 14, 40); put("gran", -14, 0, 14, 0.0, idle({ shLZ: -1.1, shLX: -0.5, elL: -1.9, neckZ: -0.05, ...react(3024, 0.7) }), "wink"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0.1], [1, 0, 0]); H.actor(B.cookie);
  plume("spark", [-14, 1.5, 15.5], { n: 22, spread: 3.2, rise: 6.5, life: 46, size: 0.8 }); cam(3023, 3045, [-14, 4.6, 31], [-14, 4.7, 14], 42, { push: 0.2, blur: 0.25 }); }]);
// 84 (3046-3087) "She's 340.": the cake with 340 candles, Mrs. Bristle beside it, shot from the shop yard
SH.push([3046, 3088, () => { set(32, -12, 40); B.cake.visible = true; B.cake.position.set(30, 0, -11); B.cake.rotation.y = Math.PI; const k = k01(3046, 3087);
  put("gran", 37.7, 0, -13.4, Math.PI, idle({ shLZ: -0.2, shRZ: 0.2, ...react(3050, 0.6), neckZ: 0.04 * Math.sin(f * 0.2) }), "smile");
  for (let i = 0; i < 3; i++) plume("smoke", [30 + (i - 1) * 1.1, 7.2 + i * 0.3, -11], { n: 6, spread: 0.5, rise: 1.6, life: 30, size: 0.4 });
  cam(f, f + 1, [lerp(33.0, 33.6, sm(k)), lerp(6.8, 5.8, sm(k)), lerp(-36, -33.4, sm(k))], [33.0, 5.0, -11], lerp(64, 62, k), { push: 0, drift: 0, blur: 0.3 }); }]);
// 85 (3088-3162) "She'd been selling us toothbrushes for 300 years.": the calendar flips through 300 years of ads
SH.push([3088, 3163, () => { set(29, -13, 40); B.calFlip.visible = true; const k = sm(k01(3090, 3150)), yr = 1726 + 300 * k;
  B.calDraw(Math.floor(yr), 0); B.calFlip.rotation.y = Math.PI + 0.1 * Math.sin(f * 0.12);
  for (const t0 of [3100, 3112, 3124, 3136, 3148]) bits("confetti", t0, [29, 8, -14.5], { n: 14, up: 6, spread: 6, life: 22, size: 0.8, floor: 0.2 });
  cam(f, f + 1, [lerp(29.8, 29.2, k), lerp(6.4, 6.2, k), lerp(-33, -26, sm(k01(3088, 3162)))], [29, 6.4, -13], lerp(44, 36, k01(3088, 3162)), { push: 0, drift: 0, blur: 0.25 }); }]);
// 86 (3163-3180) "Every grave was empty.": Hex lifts a tombstone with one finger
const hexLift = (f1) => { const f0 = f; f = f1; put("hex", 24, 0, 28, 0.0, idle({ shRZ: 2.55, shRX: -0.15, elR: -0.7, shLZ: -0.2 }), "shock"); const w = wristOf("hex", "R"); f = f0; return w; };
SH.push([3163, 3181, () => { set(24, 26, 40); const t = f - 3163, up = sm(k01(3163, 3172)); const w = hexLift(3180);
  put("hex", 24, 0, 28, 0.0, idle({ shRZ: 2.55 * up + 0.2 * (1 - up), shRX: -0.15 * up, elR: -0.7 * up, shLZ: -0.2, ...react(3164, 0.6) }), t > 6 ? "grin" : "shock", { mouth: talk(f) });
  const wr = wristOf("hex", "R"); B.hollow.visible = true; B.hollow.position.set(...P(wr[0], wr[1] + 0.9 + 0.12 * Math.sin(f * 0.6), wr[2])); B.hollow.rotation.set(0, 0, 0.03 * Math.sin(f * 0.5)); H.actor(B.hollow);
  cam(3163, 3180, [23.4, 4.8, 46], [24.4, 4.9, 27], 52, { push: 0.15, blur: 0.25 }); }]);
// 87 (3181-3198): it is hollow, it floats off his finger and tumbles (physics)
SH.push([3181, 3199, () => { set(24, 26, 40); const w = hexLift(3180);
  put("hex", 24, 0, 28, 0.0, idle({ shRZ: 2.55, shRX: -0.15, elR: -0.7, shLZ: -0.2, ...react(3181, 0.5) }), "shock", { mouth: talk(f) });
  B.hollow.visible = true; B.hollow.position.set(...P(w[0], w[1] + 0.9, w[2])); B.hollow.rotation.set(0, 0, 0); H.actor(B.hollow);
  phys("hollow", 3181, [{ obj: B.hollow, mass: 0.15, shape: "box", vel: [3.4, 7, 1.6], spin: [2.2, 1.4, 4.2], bounce: 0.5, friction: 0.5 }]);
  cam(3181, 3198, [23.4, 4.8, 46], [25.4, 5.0, 27], 52, { push: 0.1, blur: 0.25 }); }]);
// 88 (3199-3246) "She built them to sell toothbrushes.": the blueprint: 10,000 graveyards = one shop
SH.push([3199, 3247, () => { set(-56, 40, 40); const k = k01(3199, 3246);
  put("hex", -50.8, 0, 47, -0.9, idle({ shRX: -1.3, shRZ: 0.8, elR: -0.4, neckY: 0.0, ...react(3201, 0.7) }), f > 3225 ? "worried" : "suspicious", { mouth: talk(f) });
  cam(f, f + 1, [lerp(-42, -49, sm(k)), lerp(5.4, 6.2, k), lerp(70, 62, sm(k))], [-54.8, 5.6, 40], lerp(50, 44, k), { push: 0, drift: 0, blur: 0.25 }); }]);
// 89 (3247-3309) "And the free cookie with every brush was the recipe.": the cookie close, the icing says RECIPE
SH.push([3247, 3310, () => { set(OX + 400, OZ, 40); const [gx, , gz] = CN(0.4, 0, -4.8), k = k01(3247, 3309);
  put("gran", ...CN(0.4, 0, -4.8), 0.0, idle({ shLZ: -2.3, shLX: -0.3, elL: -0.45 + 0.1 * Math.sin(f * 0.5), neckZ: -0.05, ...react(3250, 0.8) }), f > 3290 ? "wink" : "smile"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0.1], [1, 0, 0]); H.actor(B.cookie);
  const T = (() => { B.cookie.updateMatrixWorld(true); const v = B.cookie.localToWorld(new V3(0, 1.55, 0.3)); return [v.x - PX, v.y, v.z - PZ]; })();
  cam(f, f + 1, [T[0] + 0.1, T[1] + 0.45, T[2] + lerp(5.2, 3.6, sm(k))], [T[0], T[1] + 0.4, T[2]], lerp(30, 28, k), { push: 0, drift: 0, blur: 0.4 }); }]);
// 90 (3310-3353) "We'd been eating it every day.": the whole town, a cookie each, munching, crumbs everywhere
const munch = (keys, x0, dx, z, ry) => keys.forEach((k, i) => { const x = x0 + dx * i, zz = z + (i % 2) * 2.0, ph = f * 0.9 + i * 1.7, ck = B.cookies[i % 10], ryy = ry + 0.25 * Math.sin(i * 2.3);
  put(k, x, 0, zz, ryy, idle({ shRX: -1.55, shRZ: -0.3, elR: -2.0 + 0.25 * Math.sin(ph), shLZ: -0.15, neckX: 0.06 * Math.sin(ph) }), i % 3 ? "grin" : "smile", { mouth: talk(f * 0.6 + 40 + i * 13) });
  const w = wristOf(k, "R"), h = headOf(k); ck.visible = true; ck.position.set(...P(w[0], w[1] + 0.2, w[2])); ck.rotation.set(HP * 0.8, ryy, 0); H.actor(ck);
  if (i % 2 === 0) plume("crumb", [h[0], h[1] - 0.8, h[2]], { n: 3, spread: 0.5, rise: 1.4, life: 12, size: 0.3 }); });
SH.push([3310, 3354, () => { set(32, -16, 40);
  const who = ["dad", "mom", "mayor", "lopezJ", "e1"]; munch(who, 25.4, 2.6, -15.4, Math.PI);
  path(3310, 3353, [30, 5.8, -41], [32, 5.6, -40], [31, 4.4, -15], [31, 4.4, -15], 58, 56, { blur: 0.25 }); who.forEach((k) => CULL.push([k, null])); cull(); }]);
