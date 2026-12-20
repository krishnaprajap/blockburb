
// ======================= 3354-3869: THE CLUE REPLAYED, THE ROCK GUY, GRANDMA AT THE COUNTER, THE ROOM, THE SHOVELS =======================
// 91 (3354-3418) "She was waving one at me in the very first shot.": frame 0 again, a red circle round Mrs. Bristle's cookie, the camera pushes in on it
SH.push([3354, 3419, () => { frame0(); CULL.length = 0; const k = sm(k01(3354, 3418)), t = f - 3366;
  // after the cut to the macro, Mrs. Bristle stands a step right so the lens lane to her cookie is clear
  if (f >= 3384) { put("gran", -2.4, 0, 4.2, 0.0, idle({ shLZ: -2.75, shLX: -0.2, elL: -0.35 + 0.3 * Math.sin(f * 0.5), neckZ: -0.05 }), "wink"); hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0], [1, 0, 0]); H.actor(B.cookie); }
  B.cookie.updateMatrixWorld(true); const ck = B.cookie.localToWorld(new V3(0, 1.55, 0.2)); const cp = [ck.x - PX, ck.y, ck.z - PZ];
  B.ring.visible = t >= 0; B.ring.position.set(cp[0], cp[1], cp[2]); B.ring.scale.setScalar(t < 0 ? 0.01 : Math.max(0.01, 1.5 - 0.5 * outC(t / 8) + 0.06 * Math.sin(f * 0.5))); B.ring.updateWorldMatrix(true, false); H.actor(B.ring);
  // wide push-in (3354-3383), then a hard cut to a tight macro on the circled cookie
  const wk = sm(k01(3354, 3383)), mk = sm(k01(3384, 3418));
  const c = f < 3384 ? [lerp(-3.6, -2.6, wk), lerp(2.4, 3.0, wk), lerp(25.2, 21.5, wk)] : [cp[0] + 0.3, cp[1] + 0.9, cp[2] + lerp(6.6, 5.4, mk)];
  const lk = f < 3384 ? [lerp(-0.6, -1.7, wk), lerp(4.9, 5.6, wk), lerp(10, cp[2], wk)] : [cp[0] + 0.05, cp[1] + 0.55, cp[2]];
  cam(f, f + 1, c, lk, f < 3384 ? lerp(50, 38, wk) : lerp(26, 24, mk), { push: 0, drift: 0, blur: 0.25 }); B.ring.lookAt(c[0] + PX, c[1], c[2] + PZ); f0crowd(); cull(); }]);
// 92 (3419-3466) "The rock guy is still brushing.": the crane from the wide to the old man and his rock
SH.push([3419, 3467, () => { set(-35, 48, 60); const cx = -29.5, cz = 58.5; rockGuy(cx, cz); path(3419, 3466, [-12, 14, 82], [cx, 4.4, cz], [-35, 2.4, 46], [-32.8, 4.0, 46.0], 48, 38, { blur: 0.3 }); }]);
// 93 (3467-3511) "He says it's a nice rock.": his face, the rock gleaming
SH.push([3467, 3512, () => { set(-35, 48, 40); const cx = -29.5, cz = 58.5; rockGuy(cx, cz); bits("spark", 3480, [-36, 6.2, 46], { n: 30, up: 6, spread: 6, life: 30, size: 0.7, floor: 2 }); plume("spark", [-36, 5.4, 46.6], { n: 10, spread: 2.4, rise: 2.4, life: 26, size: 0.4 });
  cam(3467, 3511, [cx, 4.4, cz], [-31.6, 4.2, 46.0], 38, { push: 0.22, blur: 0.2 }); }]);
// 94 (3512-3557) "Mom asked Grandma for the recipe.": the shop counter, Mom begging, hands together
SH.push([3512, 3558, () => { set(OX + 400, OZ, 40); const [mx, , mz] = CN(-1.6, 0, 1.8);
  put("gran", ...CN(1.9, 0, -4.8), 0.0, idle({ shLZ: -0.2, shRZ: 0.2, ...react(3520, 0.4) }), "smile");
  put("mom", mx + 0.7, 0, mz, 0.7, idle({ shRX: -0.75, shRZ: -0.4, elR: -1.7, shLX: -0.75, shLZ: 0.4, elL: -1.7, neckX: 0.1, ...BZZ(0.2), ...react(3516, 0.6) }), "teary", { mouth: talk(f * 0.6) });
  cam(3512, 3557, CN(lerp(-1.3, -0.7, sm(k01(3512, 3557))), 4.8, 9.4), CN(-0.5, 4.3, -1.6), 54, { push: 0.1, blur: 0.25 }); }]);
// 95 (3558-3603) "Grandma said, 'Buy a toothbrush.'": Grandma thumbs up over her shoulder at the brush wall, a wink
SH.push([3558, 3604, () => { set(OX + 400, OZ, 40); const [gx, , gz] = CN(0.4, 0, -4.8);
  put("gran", gx, 0, gz, 0.0, idle({ shRZ: 1.7 * sm(k01(3562, 3574)), shRX: -0.15, elR: -1.2 * sm(k01(3562, 3574)), shLZ: -0.2, ...react(3560, 0.7) }), f > 3590 ? "wink" : "smile");
  mcu(3558, 3603, gx, gz, 0.0, { d: 8.4, fov: 38, y: 3.8, lat: -0.5, push: 0.22 }); }]);
// 96 (3604-3623): Mom's face drops
SH.push([3604, 3624, () => { set(OX + 400, OZ, 40); const [mx, , mz] = CN(-1.6, 0, 1.6);
  put("mom", mx, 0, mz, 0.0, idle({ shRX: -0.2, shRZ: 0.1, shLX: -0.2, ...react(3606, 1.0) }), f < 3612 ? "shock" : "sad", { mouth: null });
  mcu(3604, 3623, mx, mz, 0.0, { d: 8.2, fov: 38, y: 3.4, push: 0.25 }); }]);
// 97 (3624-3663) "Gary's in a frame on my wall.": from Hex's face in bed to the gold frame on the wall
SH.push([3624, 3664, () => { set(OX, OZ, 40); put("hex", ...BD(-2.6, 3.0, -3.4), 0.0, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: -0.04, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, shRZ: 0.2, shLZ: -0.2, neckY: 0.5 * sm(k01(3626, 3640)), ...react(3626, 0.4) }), "smile", { mouth: talk(f) });
  bits("spark", 3640, BD(7.2, 7.4, -7.0), { n: 20, up: 4, spread: 5, life: 26, size: 0.5, floor: 4 });
  path(3624, 3663, BD(-6.5, 5.2, 8.5), BD(3.8, 6.6, 3.4), BD(-2.6, 5.0, -3.4), BD(7.2, 7.2, -7.4), 40, 36, { blur: 0.3, mood: "amber", ease: (k) => k < 0.2 ? 0 : k > 0.6 ? 1 : sm((k - 0.2) / 0.4) }); }]);
// 98 (3664-3693) "Steve's still a little mossy.": Steve, moss on his head, sulking on the bedside
const steveBed = (ry = 0, near = false) => { const p = near ? BD(-0.7, 4.32, -2.3) : BD(2.5, 3.6, -5.0); steveAt(PX + p[0], p[1], PZ + p[2], ry); };
SH.push([3664, 3694, () => { set(OX, OZ, 40); steveBed(-0.25); B.steveMoss.visible = true; B.steveBrows.visible = true; steveBlink(5); steveLook(-0.6, -0.3);
  const [sx, , sz] = BD(2.5, 3.6, -5.0); bits("moss", 3672, [sx, 5, sz + 0.3], { n: 6, up: 2, spread: 1.2, life: 22, size: 0.3, g: 6 });
  cam(3664, 3693, [sx - 0.4, 4.5, sz + 5.4], [sx, 4.0, sz], 32, { push: 0.25, blur: 0.4, mood: "amber" }); }]);
// 99 (3694-3728) "He's not talking to me.": Steve turned to the wall, Hex sad in the foreground
SH.push([3694, 3729, () => { set(OX, OZ, 40); steveBed(Math.PI, true); B.steveMoss.visible = true; steveLook(0, 0);
  put("hex", ...BD(-2.6, 3.0, -3.4), 0.5, idle({ hipLX: -1.5, hipRX: -1.5, knL: 0.1, knR: 0.1, waistX: 0.08, shLX: -0.25, shRX: -0.25, elL: -0.5, elR: -0.5, neckY: 0.35, neckX: 0.15, ...react(3696, 0.4) }), "sad", { mouth: talk(f) });
  cam(3694, 3728, BD(-1.5, 6.4, 10.0), BD(-1.5, 6.3, -3.4), 44, { push: 0.2, blur: 0.25, mood: "amber" }); }]);
// 100 (3729-3760) "And this morning,": the new sign over the shop
const shovelKeys = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10"];
const shopQueue = (n, aim0 = 0) => shovelKeys.slice(0, n).forEach((k, i) => { const x = [12.6, 19.4, 10.2, 21.8, 8.0, 24.2, 5.8, 26.4, 3.6, 28.6][i], z = -13.4 - (i % 3) * 1.9; put(k, x, 0, z, Math.PI + 0.08 * Math.sin(i * 3), idle({ shRZ: 2.2, shRX: -0.2, elR: -0.7, shLZ: -0.3, bob: 0.06 * Math.abs(Math.sin(f * 0.3 + i)) }), "grin"); const sh = B.shovels[i % 6]; sh.scale.setScalar(0.62); hold(sh, k); aim(sh, [0, 1, 0], [1, 0, 0.05]); H.actor(sh); if (k[0] === "e") CULL.push([k, sh]); });
SH.push([3729, 3761, () => { set(16, -16, 50); const t = f - 3733; B.shovelSign.visible = t >= 0; B.shovelSign.scale.setScalar(t < 0 ? 0.01 : 1 + 0.2 * spring(t, 0.55, 0.13) - 0.2 * Math.max(0, 1 - t / 3)); H.actor(B.shovelSign);
  put("gran", 16, 0, -19.2, 0.0, idle({ shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6, shLX: -0.3, shRX: -0.3, ...react(3736, 1.0) }), "laugh");
  shopQueue(6); bits("confetti", 3735, [16, 11, -19], { n: 40, up: 8, spread: 9, life: 30, size: 0.9, floor: 0.2 });
  path(3729, 3760, [16.4, 21.0, 4.0], [16.4, 15.0, -4.0], [16, 6.6, -19], [16, 6.0, -19.2], 54, 50, { blur: 0.25 }); cull(); }]);
// 101 (3761-3792) "Grandma opened a shovel shop.": Grandma with a shovel in the door, the town queuing with theirs
SH.push([3761, 3793, () => { set(16, -16, 50); B.shovelSign.visible = true; B.shovelSign.position.set(16, 9.0, -20.8); H.actor(B.shovelSign);
  put("gran", 16, 0, -16.4, 0.0, idle({ shRZ: 2.5, shRX: -0.15, elR: -0.6, shLZ: -0.2, ...react(3764, 0.6) }), f > 3780 ? "wink" : "smile"); B.shovels[5].scale.setScalar(0.62); hold(B.shovels[5], "gran"); aim(B.shovels[5], [0, 1, 0], [1, 0, 0.05]); H.actor(B.shovels[5]);
  shopQueue(5);
  path(3761, 3792, [16.4, 17.0, -1.0], [16.4, 11.6, -6.4], [16, 6.4, -17.4], [16, 4.2, -16.8], 52, 46, { blur: 0.25 }); cull(); }]);
// 102 (3793-3826) "She says Grandpa took his pizza recipe": Hex, a shovel over his shoulder, a deadpan look
SH.push([3793, 3827, () => { set(-2, 12, 40); put("hex", -2, 0, 12, 0.12, idle({ shRZ: 1.2 + 1.35 * sm(k01(3793, 3803)), shRX: -0.15, elR: -0.7, shLZ: -0.12, ...react(3795, 0.6) }), f > 3812 ? "smug" : "suspicious", { mouth: talk(f) });
  B.shovels[5].scale.setScalar(0.62); hold(B.shovels[5], "hex"); aim(B.shovels[5], [0, 1, 0], [1, 0, 0.05]); H.actor(B.shovels[5]);
  cam(3793, 3826, [-0.4, 2.6, 24.0], [-1.1, 5.0, 12], 46, { push: 0.2, blur: 0.2 }); }]);
// 103 (3827-3869) "to the grave.": the whole town marches into the endless graveyards with shovels, the camera cranes up and away; hard cut
SH.push([3827, 3870, () => { set(0, -6, 100); const k = k01(3827, 3869);
  const rowA = ["dad", "mom", "mayor", "lopezJ"], rowB = ["e1", "e2", "e3"], rowC = ["e4", "e5", "e6", "e7"];
  const place = (keys, xs, z0, base) => keys.forEach((key, i) => { const z = z0 - 0.14 * (f - 3827);
    put(key, xs[i], 0, z, Math.PI, walk(0.174 * (f - 3827) + base + i, 0.85, { shRZ: 0.3, shRX: -0.3, elR: -1.5, shLZ: -0.1 }), "grin"); const sh = B.shovels[(base + i) % 14]; sh.scale.setScalar(0.62); hold(sh, key); aim(sh, [0, 1, -0.5], [1, 0, 0.05]); H.actor(sh); if (key[0] === "e") CULL.push([key, sh]); });
  place(rowA, [-8.4, -4.2, 0, 4.2], 18, 0); place(rowB, [-6.3, -2.1, 2.1], 13.2, 4); place(rowC, [-8.4, -4.2, 0, 4.2], 8.4, 7);
  path(3827, 3869, [-2.4, 8.5, 50], [-2.4, 15, 40], [-2.1, 4.6, -6], [-2.1, 4.6, -60], 56, 60, { blur: 0.2 }); cull(); }]);
