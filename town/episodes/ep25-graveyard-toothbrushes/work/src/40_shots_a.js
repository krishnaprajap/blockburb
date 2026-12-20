
// ======================= 0-250: THE RULE, THE GOAL, THE ROCK GUY (a close face in every shot) =======================
// frame 0 (also replayed by shot 79 with a circle round Mrs. Bristle's cookie): Hex low + close, brush up beside his face, the town scrubbing behind the gate, the sign over his head, the shop with Mrs. Bristle waving a cookie
function frame0(ry = 0.05, raise = 1, gx = -3.8) {
  set(0, -30, 100);
  // Hex, a little left of centre, facing the lens, the brush up beside his head
  const c = put("hex", -1.4, 0, 10, ry, idle({ shRZ: 2.55 * raise, shRX: -0.15, elR: -0.7 * raise, shLZ: -0.2, waistX: -0.05 }), "shock", { mouth: f > 0 ? talk(f) : null });
  hold(B.hexbrush, "hex"); aim(B.hexbrush, [0, 1, 0], [1, 0, 0.05]); H.actor(B.hexbrush);
  // Mrs. Bristle on the path under the gate, waving a cookie at him (the payoff of the very last story beat)
  put("gran", gx, 0, 4.2, 0.0, idle({ shLZ: -2.75, shLX: -0.2, elL: -0.35 + 0.3 * Math.sin(f * 0.5), neckZ: -0.05 }), "wink");
  hold(B.cookie, "gran", "L"); aim(B.cookie, [0, 1, 0], [1, 0, 0]); H.actor(B.cookie);
}
const f0crowd = () => crowd(0, 7, { max: 24, gap: 0.12, avoid: [[-1.4, 10, 4.2], [-3.8, 4.2, 3.4]] });
SH.push([0, 36, () => { frame0(); cam(0, 35, [-3.8, 2.4, 25.2], [-1.85, 4.9, 10], 50, { push: 0.1, blur: 0.15 }); f0crowd(); cull(); }]);
SH.push([36, 78, () => { const k = sm(k01(36, 77)); frame0(0.05 - 0.9 * k, 1, lerp(-3.8, -3.0, Math.min(1, k * 4))); orbit(36, 77, [-1.4, 10], 15.5, 19.5, -0.14, -0.8, 2.4, 7.5, 4.6, 50, 54, { blur: 0.2 }); f0crowd(); cull(); }]);
// 3 (78-106) "We're looking for Grandma.": Mom + Dad scrubbing at neighbouring stones, the camera down the row, their faces turned to us
SH.push([78, 107, () => { set(7, 2, 40); const a = stoneXZ(0, 0), b = stoneXZ(0, 1); scrubAt("dad", 2, a[0], a[1], 0.3, { extra: GLANCE(-1), face: "smile" }); scrubAt("mom", 3, b[0], b[1], 1.9, { extra: GLANCE(-1), face: "smile" });
  cam(78, 106, [27, 4.3, 13], [6.4, 4.3, 1.1], 48, { push: 0.1, blur: 0.2 }); crowd(0, 5, { not: [[0, 0], [0, 1]], max: 8, gap: 0.3 }); cull(); }]);
// 4 (107-136) "She took her cookie recipe": Grandma's portrait, young, apron, cookie, wink; sparkles
SH.push([107, 137, () => { set(-14, 14, 40); B.portrait.visible = true; B.portrait.position.set(-14, 0, 14); cam(107, 136, [-14, 4.6, 31], [-14, 4.7, 14], 42, { push: 0.2, blur: 0.25 }); plume("spark", [-14, 1.5, 15.5], { n: 22, spread: 3.2, rise: 6.5, life: 46, size: 0.8 }); }]);
// 5 (137-154) "to the grave.": the RECIPE stone, Mom gasps beside it
SH.push([137, 155, () => { set(14, 16, 40); const m = put("mom", 11.2, 0, 18.4, Math.PI / 2 - 0.55, idle({ ...POPS, ...react(139, 1.4) }), "shock"); path(137, 154, [25.0, 3.8, 27], [20.5, 3.9, 23.0], [11.6, 3.9, 18.4], [11.2, 3.9, 18.4], 46, 42, { blur: 0.2 }); }]);
// 6 (155-175) "See that guy?": Hex points, low
SH.push([155, 176, () => { set(-18, 36, 40); put("hex", -18, 0, 36, 0.35, idle({ shRZ: 1.35, shRX: -0.5, elR: -0.05, neckY: -0.2, neckX: -0.05, ...react(157, 0.8) }), "smug", { mouth: talk(f) }); cam(155, 175, [-14.5, 2.7, 46], [-18.3, 5.0, 36], 42, { push: 0.14, blur: 0.2 }); }]);
// 7 (176-257) "He's been brushing the same tombstone since 1996.": the rock guy scrubbing, beard to the grass, the 1996 calendar beside him
const rockGuy = (cx, cz, extra = {}) => { B.rock.position.set(-36, 0, 46); B.cal.visible = true; B.cal.position.set(-27.4, 0, 43.5); B.cal.rotation.y = 0.45; B.beardTail.visible = true; B.beardTail.scale.y = 5;
  return scrubTo("beard", B.brushes[4], -33.6, 46, -Math.PI / 2, 2.2, { extra: { ...glanceTo(-31, 46, -Math.PI / 2, cx, cz, 0.85), ...extra }, face: "smile" }); };
SH.push([176, 258, () => { set(-35, 48, 40); const cx = -22.5, cz = 57.5; rockGuy(cx, cz); cam(176, 257, [cx, 4.4, cz], [-32.2, 4.0, 46.0], 38, { push: 0.16, blur: 0.2 }); }]);
// 8 (258-282) "It's a rock.": pull back + crane: the whole thing is one boulder with a sign
SH.push([258, 283, () => { set(-35, 48, 60); const cx = -22.5, cz = 57.5; rockGuy(cx, cz); path(258, 282, [cx, 4.4, cz], [-12, 14, 82], [-32.2, 4.0, 46.0], [-35, 2.4, 46], 38, 48, { blur: 0.3 }); }]);
// 9 (283-307) "My name is Hex,": MCU to camera, low, the gate behind
SH.push([283, 308, () => { set(-2, 12, 40); put("hex", -2, 0, 12, 0.12, idle({ shRZ: 0.12, shLZ: -0.12, ...react(285, 0.7) }), "smile", { mouth: talk(f) }); cam(283, 307, [-1.4, 2.4, 20.5], [-2, 3.9, 12], 40, { push: 0.15, blur: 0.2 }); }]);
// 10 (308-372) "and there are 10 thousand graveyards in our town.": crane up behind Hex over the endless rows
SH.push([308, 373, () => { set(0, -30, 100); put("hex", 0, 0, 12, Math.PI, idle({ shRZ: 0.1, shLZ: -0.1, ...react(310, 0.5) }), "smile"); path(308, 372, [0.5, 3.6, 25], [0, 36, 44], [0, 4.2, 10], [0, 2.5, -38], 48, 60, { ease: (k) => 1 - Math.pow(1 - k, 2.2) }); crowd(0, 11, { max: 24, gap: 0.1, avoid: [[0, 12, 3]] }); cull(); }]);
// 11 (373-423) "Nobody's ever been to a funeral.": the empty church, the tumbleweed
SH.push([373, 424, () => { set(-50, -2, 60); const k = k01(373, 423); B.tumble.visible = true; B.tumble.position.set(lerp(-26, -60, k), 1.2 + 0.9 * Math.abs(Math.sin(f * 0.35)), lerp(15.5, 9.5, k)); B.tumble.rotation.set(f * 0.2, f * 0.1, f * 0.25);
  path(373, 423, [-37, 3.4, 20], [-44, 2.8, 11], [-49.6, 4.2, -1.6], [-50.4, 4.6, -1.6], 46, 44, { blur: 0.3 }); }]);
// 12 (424-491) "Grandma's last words were, Use a toothbrush.": the portrait again from a low angle; the speech bubble pops
SH.push([424, 492, () => { set(-14, 14, 40); B.portrait.visible = true; B.portrait.position.set(-14, 0, 14); const t = f - 464, s = t < 0 ? 0.001 : 1 + 0.35 * spring(t, 0.5, 0.2) - 0.35 * Math.max(0, 1 - t / 3) * 0 ; B.bub1.visible = t >= 0; B.bub1.position.set(-12.7, 9.2, 14.5); B.bub1.scale.setScalar(Math.max(0.01, t < 0 ? 0.01 : 0.78 * (1 - 0.3 * spring(t, 0.55, 0.16))));
  cam(424, 491, [-10.4, 2.9, 31], [-13.4, 5.4, 14], 44, { push: 0.15, blur: 0.25 }); plume("spark", [-14, 1.5, 15.5], { n: 14, spread: 3.2, rise: 6.5, life: 60, size: 0.7 }); }]);
// 13 (492-525) "It gets in the cracks.": macro, bristles in the stone, dirt pops out
SH.push([492, 526, () => { set(-4, 1, 30); const p = stoneXZ(0, -1); const c = scrubAt("e2", 6, p[0], p[1], 0.4, { amp: 1.15 }); const T = tipOf(B.brushes[6]); B.crack.visible = true; B.crack.position.set(T[0] + 0.1, T[1] - 0.1, p[1] + 0.64);
  for (const f0 of [496, 504, 512, 520]) bits("dirt", f0, [T[0], T[1], T[2] + 0.3], { n: 8, up: 4, spread: 2.2, life: 16, size: 0.45, floor: 0.3 }); cam(492, 525, [T[0] + 3.7, T[1] + 0.7, T[2] + 2.2], T, 34, { push: 0.08, blur: 0.4 }); }]);
// 14 (526-562) "So everybody brushes.": wide crane over the whole town, kids and dogs too
SH.push([526, 563, () => { set(0, -10, 80);
  dogAt(0, 3.5, 12, -1.9, 1); dogAt(1, -5, 9.5, -0.8, 1); dogAt(2, 6.5, 6.5, 2.2, 0.5); dogAt(3, -9, 14.5, 0.3, 1);
  path(526, 562, [-8, 7.5, 34], [6, 17, 26], [0, 2.2, -6], [0, 2.5, -14], 52, 56, { blur: 0.2 }); crowd(0, 6, { max: 26, kids: ["e17", "e18", "e19", "e20", "e21"], gap: 0.05, avoid: [[3.5, 12, 3], [-5, 9.5, 3], [6.5, 6.5, 3], [-9, 14.5, 3]] }); cull(); }]);
