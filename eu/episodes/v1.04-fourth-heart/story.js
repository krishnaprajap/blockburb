// Earth Update v1.04 "The Fourth Heart". Locked town (x=-4000) Main St west sidewalk + the Developer's office (x=-7000).
// Voice 26.3 s + end card = 871 frames @ 30 fps. Word frames: work/words.json (printed by voice.py).
// Rules: everyone has 3 lives, the update shows them as hearts over every head. Saving someone gives them one of your lives.
// The Boss saved Patch + Sam as kids: he has 1, they have 4 (the 4th = faint gold, planted from frame 0 on Sam + Patch).
import { begin, endEp, talk } from "/eplib.js";
import { uiPanel } from "/world.js";
import { plastic, roundedBoxGeo, ctex } from "/blocky.js";

const END = 871;
const ST = { U: null, ball: null, truck: null };
const PIX = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];

function ui(W) {
  if (ST.U) return ST.U;
  const U = { hearts: [], fx: uiPanel(0.5625, 1, 540, 960) };
  for (let i = 0; i < 8; i++) { const m = uiPanel(1, 0.25, 640, 160); W.ov["v104h" + i] = m; m.visible = false; U.hearts.push(m); }
  W.ov.v104fx = U.fx; U.fx.visible = false; paintFx(U.fx);
  return (ST.U = U);
}
// a row of pixel hearts. r = red (own life), g = faint gold (a given life), G = gold lit up (tapped)
function paintHearts(m, list) {
  if (m.userData.key === list) return; m.userData.key = list;
  const P = m.userData.P, g = P.g; g.clearRect(0, 0, 640, 160);
  const p = 14, w = 7 * p, gap = 24, n = list.length, x0 = (640 - (n * w + (n - 1) * gap)) / 2, y0 = (160 - 6 * p) / 2;
  [...list].forEach((ch, i) => {
    const x = x0 + i * (w + gap), each = (fn) => PIX.forEach((row, r) => [...row].forEach((c, q) => { if (c === "X") fn(x + q * p, y0 + r * p); }));
    const faint = ch === "g";
    g.globalAlpha = faint ? 0.45 : 0.92; g.fillStyle = "#120c1a"; each((px, py) => g.fillRect(px - 5, py - 5, p + 10, p + 10));
    if (ch === "G") { g.shadowColor = "#ffd84a"; g.shadowBlur = 34; }
    g.globalAlpha = faint ? 0.55 : 1; g.fillStyle = ch === "r" ? "#ff3b4a" : "#ffd84a"; each((px, py) => g.fillRect(px, py, p, p)); g.shadowBlur = 0;
    g.fillStyle = ch === "r" ? "#b81f33" : "#d9a520"; g.fillRect(x + 4 * p, y0 + 3 * p, p, p); g.fillRect(x + 3 * p, y0 + 4 * p, p, p);   // shade
    g.fillStyle = "rgba(255,255,255,0.9)"; g.fillRect(x + p, y0 + p, p, p);                                                         // shine
  });
  g.globalAlpha = 1; P.tex.needsUpdate = true;
}
// flashback look: warm sepia wash + dark vignette + "YEARS AGO"
function paintFx(m) {
  const g = m.userData.P.g, w = 540, h = 960; g.clearRect(0, 0, w, h);
  g.fillStyle = "rgba(120,72,24,0.30)"; g.fillRect(0, 0, w, h);
  const v = g.createRadialGradient(w / 2, h * 0.48, h * 0.22, w / 2, h * 0.48, h * 0.62); v.addColorStop(0, "rgba(30,16,4,0)"); v.addColorStop(1, "rgba(30,16,4,0.72)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
  g.font = "44px Anton, 'Inter', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 9; g.strokeStyle = "#120c1a"; g.strokeText("YEARS AGO", w / 2, 92); g.fillStyle = "#ffe6b0"; g.fillText("YEARS AGO", w / 2, 92);
  m.userData.P.tex.needsUpdate = true;
}
// box truck (faces +z, origin on the ground): blue cab, white cargo box "FRESH BREAD", 6 wheels
function makeTruck(THREE) {
  const g = new THREE.Group(), M = (c, o = {}) => plastic({ color: c, ...o });
  const put = (geo, m, x, y, z, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(0, ry, rz); o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; g.add(o); return o; };
  const rb = (w, h, d, c, x, y, z, r = 0.2) => put(roundedBoxGeo(w, h, d, r), typeof c === "string" ? M(c, { roughness: 0.3 }) : c, x, y, z);
  const glass = M("#9fd3f2", { roughness: 0.08, envMapIntensity: 1.4 }), chrome = M("#d9dde3", { metalness: 0.7, roughness: 0.25 }), glow = (c) => M(c, { emissive: c, emissiveIntensity: 0.9 });
  const blue = "#2f6fd6";
  rb(5.8, 0.8, 19.0, "#2a2d36", 0, 1.8, 0.2, 0.2);                       // chassis
  rb(6.6, 7.0, 12.6, "#f4f1ea", 0, 6.0, -3.3, 0.35);                     // cargo box
  rb(6.66, 0.8, 12.66, blue, 0, 3.4, -3.3, 0.12); rb(6.7, 0.3, 12.7, "#c7ccd3", 0, 9.45, -3.3, 0.1);
  rb(6.2, 3.6, 5.0, blue, 0, 3.9, 6.3, 0.55); rb(5.9, 3.0, 4.2, blue, 0, 6.9, 5.8, 0.6);   // cab
  rb(5.4, 1.9, 0.25, glass, 0, 7.0, 7.85, 0.1);
  for (const s of [-1, 1]) { rb(0.25, 1.7, 2.6, glass, s * 2.92, 7.0, 5.8, 0.1); rb(0.4, 1.1, 0.5, "#2a2d36", s * 3.35, 6.8, 7.3, 0.12); rb(1.2, 0.75, 0.25, glow("#fff3c4"), s * 2.3, 4.3, 8.85, 0.15); }
  rb(6.5, 0.8, 0.7, "#c7ccd3", 0, 2.1, 9.0, 0.2); rb(3.2, 1.5, 0.2, "#2a2d36", 0, 4.0, 8.85, 0.1);   // bumper + grille
  for (const z of [6.4, -5.2, -8.4]) for (const s of [-1, 1]) {
    put(new THREE.CylinderGeometry(1.45, 1.45, 1.0, 24), M("#1d1e24"), s * 2.85, 1.45, z, 0, Math.PI / 2);
    put(new THREE.CylinderGeometry(0.8, 0.8, 1.05, 16), chrome, s * 2.85, 1.45, z, 0, Math.PI / 2);
  }
  const tex = ctex(512, 256, (c, w, h) => { c.fillStyle = "#f4f1ea"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.font = "bold 96px sans-serif";
    c.fillStyle = "#c9483f"; c.fillText("FRESH", w / 2, 108); c.fillStyle = "#2f6fd6"; c.fillText("BREAD", w / 2, 212); });
  for (const s of [-1, 1]) put(new THREE.PlaneGeometry(6.4, 3.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), s * 3.34, 6.4, -3.3, s * Math.PI / 2);
  g.userData.kind = "truck"; return g;
}

export function shot(f, A) {
  const { THREE, CH, W, POSES, addPose, placeChar, ss, ramp, lerp, camera, overlay } = A;
  for (const c of [CH.patch, CH.sam]) c.root.scale.setScalar(1);
  if (!ST.ball) { const sc = CH.patch.root.parent; ST.ball = A.PR.ball(); ST.truck = makeTruck(THREE); sc.add(ST.ball); sc.add(ST.truck); }
  ST.ball.visible = false; ST.truck.visible = false;
  if (f >= END) return endEp(A);
  const H = begin(f, A), S = H.S, X = H.X, U = ui(W);

  // hearts over heads (after placeChar): HL = [world pos, list, pop]
  const HL = [], v = new THREE.Vector3();
  const hearts = (c, list, pop = 1, up = 6.7) => HL.push([[c.root.position.x, c.root.position.y + up * c.root.scale.y, c.root.position.z], list, pop]);
  S.ov.push(() => {
    if (!HL.length) return; camera.updateMatrixWorld(); const th = 2 * Math.tan((camera.fov * Math.PI) / 360); let i = 0;
    for (const [p, list, pop] of HL) {
      if (i >= U.hearts.length || pop <= 0.01) continue; v.set(...p); const dist = v.distanceTo(camera.position); v.project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.2 || Math.abs(v.y) > 1.2) continue;
      const m = U.hearts[i++]; paintHearts(m, list); overlay(m, v.x, v.y, Math.min(0.075, Math.max(0.026, 1.7 / (dist * th))) * pop);
    }
  });
  const popIn = (f0) => ss(ramp(f, f0, f0 + 6)) * (1 + 0.25 * (1 - ss(ramp(f, f0 + 6, f0 + 14))));
  const glint = (k = 0) => ((f + k) % 24 < 12 ? "G" : "g");      // the given heart pulses
  const laughPose = (k) => ({ waistX: 0.1 + 0.05 * Math.sin((f + k) * 0.9), neckX: -0.18 + 0.05 * Math.sin((f + k) * 0.9), shLX: -0.35, shLZ: 0.3, elL: -1.3, bob: 0.04 * Math.abs(Math.sin((f + k) * 0.45)) });
  const tap = (k, left = false) => (left ? { shLZ: -2.75 * k, shLX: -0.35 * k, elL: -0.45 * k, neckX: -0.35 * k, neckZ: 0.08 * k }
    : { shRZ: 2.75 * k, shRX: -0.35 * k, elR: -0.45 * k, neckX: -0.35 * k, neckZ: -0.08 * k });   // one arm straight up to the hearts (street side)   // right arm up to the hearts
  // the pizza-shop spot (STAGING): Patch (X-14.9, -17.2), Sam (X-11.2, -17.2)
  const PZ = [X - 14.9, 0.5, -17.2], SZ = [X - 11.2, 0.5, -17.2], PC = [X - 12.6, 0.5, -17.2];   // PC: Patch alone, nearer the curb

  if (f < 122) { // 1: FRAME 0. The Boss walks down Main St with ONE heart. Behind him Patch + Sam turn to look (both have 4: the plant)
    H.day(); S.center = [X - 13, 0, -16]; S.shadowR = 18;
    const zB = -17 + f * 0.05;
    placeChar(CH.boss, [X - 12.0, 0.5, zB], 0, POSES.walk(f * 0.05 * 1.3), "smile", H.blink(40));
    placeChar(CH.sam, [X - 16.0, 0.5, -22.5], 0.55, addPose(POSES.idle(f), { neckY: 0.25 }), "smug", H.blink(9));
    placeChar(CH.patch, [X - 11.0, 0.5, -23.5], -0.5, addPose(POSES.idle(f + 30), { neckY: -0.2 }), "smile", H.blink(2));
    placeChar(CH.ava, [X - 13.6, 0.5, -31.0], 0.1, POSES.idle(f + 50), "smile", H.blink(6));
    hearts(CH.boss, "r"); hearts(CH.sam, "rrrg"); hearts(CH.patch, "rrrg"); hearts(CH.ava, "rrr");
    const k = ss(ramp(f, 60, 122));
    H.cam([X - 9.8, 4.6 + 0.3 * k, -2.0 - 2.0 * k], [X - 12.0, 5.2, -16], 50 - 3 * k, [0.8, 15]);
    H.hook([["NEVER LAUGH AT", "#ffffff"], ["1 HEART LEFT", "#ff4a3d"]]);
    return S;
  }
  if (f < 228) { // 2: "Earth update 1.04: you can see everyone's lives." Patch's phone, then hearts pop over every head
    H.day(); S.center = [X - 13, 0, -28]; S.shadowR = 18; const u = f - 122, popped = f >= 188;
    placeChar(CH.patch, [X - 13.5, 0.5, -26], 0, popped ? addPose(POSES.idle(f), { neckX: -0.38 * ss(ramp(f, 190, 198)) }) : addPose(POSES.idle(f), POSES.phone()), popped ? "shock" : "smile", H.blink(3));
    placeChar(CH.ava, [X - 14.2, 0.5, -42 + u * 0.08], 0, POSES.walk(u * 0.08 * 1.3), "smile", H.blink(7));
    if (popped) { hearts(CH.patch, f < 200 ? "rrrg" : "rrr" + glint(), popIn(188)); hearts(CH.ava, "rrr", popIn(194)); }
    H.cam([X - 10.6 + u * 0.004, 5.6, -15.0 + (popped ? 1.0 * ss(ramp(f, 188, 228)) : 0)], [X - 12.2, 4.4 + (popped ? 0.6 * ss(ramp(f, 188, 200)) : 0), -26], 50, [0.8, 13]);
    if (!popped) H.phone({ ver: "v1.04", label: "New feature", big: "See everyone's lives" }, 124, 0.5, -0.22, 0.44);
    return S;
  }
  if (f < 263) { // 3a: "Most people had three." Ava at the cafe, 3 hearts
    H.day(); S.center = [X - 14, 0, -31]; S.shadowR = 16; const u = f - 228;
    placeChar(CH.ava, [X - 14.4, 0.5, -31.5], 0.45, addPose(POSES.idle(f), { neckX: -0.2 }), "smile", H.blink(6));
    hearts(CH.ava, "rrr");
    H.cam([X - 9.8 - u * 0.02, 5.2, -18.5 - u * 0.04], [X - 13.6, 4.8, -31.5], 46, [0.8, 14]);
    return S;
  }
  if (f < 293) { // 3b: "Patch had four." Low, pushing in on his 4 hearts (the 4th faint gold)
    H.day(); S.center = [X - 13, 0, -26]; S.shadowR = 16; const u = f - 263;
    placeChar(CH.patch, [X - 13.5, 0.5, -26], 0.3, addPose(POSES.idle(f), { neckX: -0.4 }), "suspicious", H.blink(3));
    hearts(CH.patch, "rrr" + glint());
    H.cam([X - 11.2, 3.2, -16.4 - u * 0.05], [X - 13.4, 5.6, -26], 46 - u * 0.08, [0.8, 11]);
    return S;
  }
  if (f < 348) { // 4: "Then came the Boss. One heart." He walks toward us; push in on the single heart
    H.day(); const u = f - 293, zB = -24 + u * 0.12; S.center = [X - 12, 0, zB]; S.shadowR = 16;
    placeChar(CH.boss, [X - 12.4, 0.5, zB], 0, POSES.walk(u * 0.12 * 1.3), "smile", H.blink(4));
    hearts(CH.boss, "r");
    const k = ss(ramp(f, 320, 340));
    H.cam([X - 10.2, 3.2 + 0.4 * k, zB + 11 - 2 * k], [X - 12.5, 5.4 + 0.6 * k, zB], 46 - 4 * k, [0.8, 11]);
    return S;
  }
  if (f < 418) { // 5: "Sam laughed: what a waste. Patch laughed too." Sam points after the Boss (off screen) and laughs; Patch joins in
    H.day(); S.center = [X - 13, 0, -17]; S.shadowR = 16; const u = f - 348, pj = f >= 385;
    placeChar(CH.sam, SZ, u < 34 ? 1.0 : 0.3, addPose(POSES.idle(f), u < 34 ? addPose(POSES.point(), laughPose(0)) : laughPose(0)), "laugh", H.blink(9), f >= 352 && f < 383 ? talk(f) : null);
    placeChar(CH.patch, PZ, 0.5, pj ? addPose(POSES.idle(f), laughPose(7)) : POSES.idle(f), pj ? "laugh" : "smile", H.blink(2));
    hearts(CH.sam, "rrrg"); hearts(CH.patch, "rrrg");
    H.cam([X - 11.0 - u * 0.01, 5.8, -4.6 - u * 0.02], [X - 12.6, 4.7, -17.2], 50, [0.8, 13]);
    return S;
  }
  if (f < 482) { // 6: "Known issue: every heart shows who gave it." Patch on the right, his gold heart flickers
    H.day(); S.center = [X - 14, 0, -17]; S.shadowR = 16; const u = f - 418;
    placeChar(CH.patch, PC, 2.87, addPose(POSES.idle(f), { neckX: -0.3 * ss(ramp(f, 445, 455)) }), f < 445 ? "smile" : "worried", H.blink(3));
    hearts(CH.patch, "rrr" + glint(3));
    H.cam([X - 11.0, 5.4, -27.8 + u * 0.02], [X - 11.0, 4.8, -17.2], 50, [0.8, 12]);   // from the north (keeps the vending machine out)
    H.issue("v1.04", "Every heart shows who gave it.", 421);
    return S;
  }
  if (f < 557) { // 7: "Patch tapped his extra heart. From: the Boss." Arm up, tap, the gold heart lights, a tag pops
    H.day(); S.center = [X - 14, 0, -17]; S.shadowR = 16; const u = f - 482, up = ss(ramp(f, 486, 500)) * (1 - ss(ramp(f, 528, 540)));
    placeChar(CH.patch, PC, 2.95, addPose(POSES.idle(f), tap(up)), f < 525 ? "suspicious" : "shock", H.blink(3));
    hearts(CH.patch, f >= 503 ? "rrrG" : "rrrg");
    if (f >= 525) H.tag(CH.patch, "FROM: THE BOSS", "gold", 8.6);
    H.cam([X - 11.6, 4.4, -28.4 + u * 0.03], [X - 12.8, 5.9, -17.2], 50, [0.8, 12]);
    return S;
  }
  if (f < 607) { // 8: "Sam tapped his. Same name." Two-shot: Sam taps, the same tag, they look at each other
    H.day(); S.center = [X - 13, 0, -17]; S.shadowR = 16; const u = f - 557, up = ss(ramp(f, 559, 571)) * (1 - ss(ramp(f, 586, 596))), look = ss(ramp(f, 590, 600));
    placeChar(CH.sam, SZ, lerp(0.25, -0.6, look), addPose(POSES.idle(f), tap(up)), f < 580 ? "suspicious" : "shock", H.blink(9));
    placeChar(CH.patch, PZ, lerp(0.35, 0.9, look), POSES.idle(f), "shock", H.blink(2));
    hearts(CH.sam, f >= 574 ? "rrrG" : "rrrg"); hearts(CH.patch, "rrrG");
    H.tag(CH.patch, "FROM: THE BOSS", "gold", 8.6); if (f >= 580) H.tag(CH.sam, "FROM: THE BOSS", "gold", 8.6);
    H.cam([X - 11.4 + u * 0.01, 5.8, -4.8 - u * 0.02], [X - 13.05, 5.2, -17.2], 50, [0.8, 13]);
    return S;
  }
  const flash = () => { S.look = "sunset"; S.sunFrom = [60, 28, 40]; S.motion = false; S.ov.push(() => overlay(U.fx, 0, 0, 1.0)); };
  const kid = (c, pos, ry, pose, face, b) => { placeChar(c, pos, ry, pose, face, b); c.root.scale.setScalar(0.6); };
  // flashback street: the north street of houses (z about -127), clear road (Main St has a parked car at z 24)
  const FZ = -127;
  if (f < 684) { // 9a: "Years ago, two kids chased a ball into Main Street." The ball bounces off the curb toward us, two little kids run after it
    flash(); S.center = [X - 8, 0, FZ]; S.shadowR = 18; const t = f - 607, run = Math.max(0, t - 8) * 0.11;
    const ky = (x) => (x < X - 9.5 ? 0.5 : 0), pX = X - 13.6 + run, sX = X - 14.2 + run;
    kid(CH.patch, [pX, ky(pX), FZ - 2.1], Math.PI / 2, POSES.walk(run * 2.2, 1.25), "grin", H.blink(2));
    kid(CH.sam, [sX, ky(sX), FZ + 2.2], Math.PI / 2, POSES.walk(run * 2.2 + 1.4, 1.25), "grin", H.blink(9));
    ST.ball.visible = true; ST.ball.position.set(X - 10.4, 0.9, FZ); ST.ball.rotation.set(0, 0, 0);
    S.physics = { id: "v104ball", ground: 0, bodies: [{ obj: ST.ball, mass: 0.4, shape: "sphere", vel: [4.6, 3.2, 0.2], spin: [0, 0, -9], bounce: 0.55, friction: 0.3 }] }; S.pt = t / 30;
    H.cam([X - 0.5 - t * 0.02, 2.5, FZ + 0.4], [X - 12, 2.4, FZ], 50, [0.8, 15]);
    return S;
  }
  if (f < 704) { // 9b: "The Boss beat the truck." The kids frozen in the road, a truck coming, the Boss sprinting in
    flash(); S.center = [X - 6, 0, FZ - 6]; S.shadowR = 30; const t = f - 684;
    kid(CH.patch, [X - 6.2, 0, FZ - 1.5], Math.PI * 0.9, addPose(POSES.idle(f), POSES.shock()), "horror", 0);
    kid(CH.sam, [X - 6.8, 0, FZ + 1.6], Math.PI * 0.85, addPose(POSES.idle(f), POSES.shock()), "horror", 0);
    ST.ball.visible = true; ST.ball.position.set(X - 4.6, 0, FZ + 0.2);
    const bx = X - 12.0 + t * 0.26;
    placeChar(CH.boss, [bx, bx < X - 9.5 ? 0.5 : 0, FZ - 4], Math.PI / 2 + 0.2, addPose(POSES.walk(t * 0.55, 1.6), { waistX: 0.22 }), "shock", 0);
    ST.truck.visible = true; ST.truck.position.set(X - 4.6, 0, FZ - 46 + t * 1.2); ST.truck.rotation.set(0, 0, 0);
    H.cam([X - 4.2, 2.3, FZ + 9 - t * 0.04], [X - 6.0, 3.6, FZ - 18], 52, [0.8, 18]);
    return S;
  }
  if (f < 727) { // 9c: the Boss holds both kids on the sidewalk, the truck stopped right where they stood; two of his hearts float onto them
    flash(); S.center = [X - 11, 0, FZ - 2]; S.shadowR = 24; const t = f - 704, fly = ss(ramp(f, 708, 722));
    const B = [X - 13.0, 0.5, FZ + 0.5], BR = -0.93;
    placeChar(CH.boss, B, BR, addPose(POSES.idle(f), { shLZ: -0.42, shRZ: 0.42, elL: -0.35, elR: -0.35, neckX: 0.25 }), "worried", 0);
    kid(CH.patch, [X - 15.0, 0.5, FZ - 1.4], BR + 0.2, POSES.idle(f), "shock", 0);
    kid(CH.sam, [X - 11.8, 0.5, FZ + 3.0], BR - 0.2, POSES.idle(f + 9), "shock", 0);
    ST.truck.visible = true; ST.truck.position.set(X - 4.6, 0, FZ - 10);
    hearts(CH.boss, fly > 0 ? "r" : "rrr");
    if (fly > 0 && fly < 1) for (const c of [CH.patch, CH.sam]) {   // a heart in flight: from over the Boss to over the kid
      const a = [B[0], B[1] + 6.7, B[2]], b = [c.root.position.x, c.root.position.y + 6.7 * 0.6, c.root.position.z];
      HL.push([[lerp(a[0], b[0], fly), lerp(a[1], b[1], fly) + 1.6 * Math.sin(Math.PI * fly), lerp(a[2], b[2], fly)], fly < 0.6 ? "r" : "g", 1]);
    }
    if (fly >= 1) { hearts(CH.patch, "rrrg"); hearts(CH.sam, "rrrg"); } else { hearts(CH.patch, "rrr"); hearts(CH.sam, "rrr"); }
    H.cam([X - 23.6 + t * 0.03, 4.4, FZ + 9.0], [X - 12.4, 3.4, FZ + 0.2], 54, [0.8, 18]);   // from the lawn, the stopped truck behind them
    return S;
  }
  if (f < 790) return H.devShot(f - 739, { bug: "BUG #0104", rows: [["Title", "Every heart shows who gave it"], ["Reported by", "Patch, Sam"], ["Given by", "The Boss (2 hearts)"], ["Status", "—"]], stamp: ["WORKING", "AS INTENDED"] });

  // end card: sunset, the three of them walk down the middle of Main St together (no traffic), all hearts showing
  H.sunset(); S.motion = false; const t = f - 790, z = -34 + t * 0.14;
  placeChar(CH.patch, [X - 4.3, 0, z], 0, POSES.walk(t * 0.14 * 1.3), "smile", H.blink(2));
  placeChar(CH.boss, [X, 0, z + 0.4], 0, POSES.walk(t * 0.14 * 1.3 + 1.6), "grin", H.blink(4));
  placeChar(CH.sam, [X + 4.3, 0, z], 0, POSES.walk(t * 0.14 * 1.3 + 0.8), "smile", H.blink(9));
  hearts(CH.patch, "rrr" + glint()); hearts(CH.boss, "r"); hearts(CH.sam, "rrr" + glint(12));
  S.center = [X, 0, z]; S.shadowR = 24;
  const k = ss(ramp(f, 790, 870));
  H.cam([X + 0.4, 3.6 + 0.6 * k, z + 19 + 2 * k], [X, 6.4 + 0.3 * k, z - 4], 52, [0.9, 18]);   // people low in frame: hearts stay under the card
  H.card("WHO GAVE YOU", "AN EXTRA LIFE?", 792);
  return S;
}
