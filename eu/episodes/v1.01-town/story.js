// Earth Update v1.01 "Shadow Check", re-shot in the LOCKED town (x=-4000) and room (x=-5000).
// Same voice + frame timing as the original (840 frames @ 30 fps). Hallway (286-336) and the Developer (704-764) use the new
// indoor sets in engine/web/sets.js (x = -6000 / -7000).
// Night street: motion OFF (empty, silent town). Dusk flashback: motion ON (trees, smoke, passing cars on the far lane).
let PH0 = null, DUVET = null;
export function shot(f, A) {
  const { CH, W, SHOW, POSES, addPose, mixPose, placeChar, overlay, ss, ramp, lerp, hatOpacity, setCast, bedSit, edgeSit, paint } = A;
  if (!PH0) PH0 = { p: W.photo.position.clone(), r: W.photo.rotation.y };
  const X = SHOW.SX, RX = SHOW.RX, PX = X + 3;
  const lamps = (on, at, I = 170, n = 14) => {
    if (!on) { for (const l of SHOW.lamps) { l.visible = false; l.intensity = 0; } return; }
    const ls = SHOW.lamps.map((l) => [l, Math.hypot(l.position.x - at[0], l.position.z - at[2])]).sort((a, b) => a[1] - b[1]);
    ls.forEach(([l], k) => { l.visible = k < n; l.intensity = I; l.distance = 40; });
  };
  const sets = (hall, dev) => { for (const l of A.SETS.hall) l.intensity = hall ? l.userData.on : 0; for (const l of A.SETS.dev) l.intensity = dev ? l.userData.on : 0; };
  const room = (on) => { for (const l of SHOW.room) l.intensity = on ? ({ 55: 0, 22: 26, 10: 14 })[l.userData.on] ?? 0 : 0; };
  const COVER = f === 1900;
  if (f >= 840 && !COVER) { lamps(false); room(false); sets(false, false); W.photo.position.copy(PH0.p); W.photo.rotation.y = PH0.r; return null; }

  for (const c of Object.values(CH)) c.root.visible = false;
  for (const c of Object.values(CH)) c.root.rotation.x = 0;
  if (!DUVET) { const T = A.THREE, g = new T.Group(), m = (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.9 });
    const top = new T.Mesh(new T.BoxGeometry(5.6, 0.55, 8.4), m("#2f6fd6")); top.position.set(0.85, 0, 0); g.add(top);
    const fold = new T.Mesh(new T.BoxGeometry(5.7, 0.7, 1.2), m("#f4f4f2")); fold.position.set(0.85, 0.03, -4.0); g.add(fold);
    for (const s2 of [1]) { const side = new T.Mesh(new T.BoxGeometry(0.4, 1.3, 8.4), m("#2a63c4")); side.position.set(s2 * 3.6, -0.45, 0); g.add(side); }
    g.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.userData.nd = "world"; } });
    A.CH.patch.root.parent.add(g); DUVET = g; }
  DUVET.visible = false;
  for (const k of ["ava", "boss", "sam", "patch", "kid", "grandpa", "dev"]) setCast(CH[k], true);
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  CH.shadow.hat.visible = true; hatOpacity(1);
  W.photo.position.set(RX + 2.75, 2.58, -11.15); W.photo.rotation.y = 0.45;
  const S = { look: "night", sunFrom: [8, 70, -34], center: [PX, 0, -28], shadowR: 30, dof: [0, 10], ov: [] };
  const blink = (k) => ((f + k) % 97 < 4 ? 1 : 0);
  room(false); sets(false, false);
  const HX = A.SETS.HX, DX = A.SETS.DX;
  if (f >= 286 && f < 336) { // 6: it waited outside the bathroom (new hallway set)
    lamps(false); sets(true, false); S.look = "hall"; S.sunFrom = [10, 30, 40]; S.sunI = 0.15; S.center = [HX + 1, 0, -4]; S.shadowR = 16;
    placeChar(CH.patch, [HX - 0.6, 0, -7.4], 0, addPose(POSES.idle(f), { neckY: 0.62, shLZ: 0.02, shRZ: -0.02, waistY: 0.12 }), "horror");
    placeChar(CH.shadow, [HX + 4.0, 0, -2.6], -Math.PI / 2 + 0.35, POSES.idle(0), "smile"); CH.shadow.hat.visible = false;
    S.cam = { pos: [HX + 2.2, 5.4, 9.5 - (f - 286) * 0.03], look: [HX + 2.0, 4.0, -5], fov: 52 }; S.dof = [0.8, 15];
    return S;
  }
  if (f >= 704 && f < 764) { // 13: the Developer stamps the bug WON'T FIX and turns to us (new office set)
    lamps(false); sets(false, true); S.look = "dev"; S.sunFrom = [10, 30, 30]; S.sunI = 0.1; S.center = [DX, 0, -8]; S.shadowR = 16;
    const t = f - 704, back = ss(ramp(t, 36, 44)), turn = ss(ramp(t, 44, 56)), drop = ss(ramp(t, 32, 38));
    const typing = { shLX: -1.45, shRX: -1.45, elL: -0.15, elR: -0.15, shLZ: 0.05, shRZ: -0.05, wrL: 0.1 * Math.sin(t * 1.9), wrR: 0.1 * Math.sin(t * 2.3 + 1) };
    placeChar(CH.dev, [DX - 1.7, 0, lerp(-7.75, -5.9, back)], lerp(Math.PI, 0.45, turn), mixPose(addPose(POSES.idle(f), typing), POSES.idle(f), drop), turn > 0.5 ? "smug" : "smile", blink(5));
    paint.dev(ramp(t, 22, 30));
    A.SETS.leds.forEach((o, i) => { o.material.emissiveIntensity = (f + i * 7) % 23 < 3 ? 0.1 : 1.5; });
    S.cam = { pos: [DX + 3.2 - t * 0.015, 6.4 - t * 0.008, 6.5 - t * 0.03], look: [DX - 0.4, 4.7, -8.5], fov: 50 }; S.dof = [1.0, 13];
    return S;
  }

  // ---------------- night street (Main St, shop end, looking north to the intersection + clock tower)
  if (f < 258) {
    if (f < 52) { // 1: Patch walks down the empty street, long moon shadow in front of him
      const d = f * 0.2, z = -40.4 + d;
      placeChar(CH.patch, [PX, 0, z], 0, POSES.walk(d * 1.3), "smile");
      const cz = -15.9 + f * 0.02;
      S.cam = { pos: [PX + 3.4, 2.3, cz], look: [PX, 3.6, -36.4], fov: 50 }; S.dof = [2.2, cz - z];
    } else if (f < 150) { // 2: he stops, looks up: the Earth Update pop-up in the sky
      const k = ss(ramp(f, 52, 64)), up = ss(ramp(f, 56, 72));
      placeChar(CH.patch, [PX, 0, -30], 0, addPose(mixPose(POSES.walk(10.4 * 1.3), POSES.idle(f), k), { neckX: -0.5 * up }), f > 112 ? "shock" : "smile");
      W.skyPanel.visible = true; W.skyPanel.position.set(PX, 112, 273.6);
      W.skyPanel.scale.setScalar(Math.max(0.001, ss(ramp(f, 54, 64)) * 1.25));
      if (f < 96) paint.sky("install", ramp(f, 60, 94)); else paint.sky("new");
      S.cam = { pos: [PX + 0.25, 6.8, -38.9], look: [PX, 34 + 24 * up, 273.6], fov: 58 }; S.center = [PX, 0, -26.4];
    } else if (f < 220) { // 3: wide: midnight, every shadow in town switches off - except Patch's
      const gone = { ava: 176, boss: 183, sam: 190 };
      placeChar(CH.patch, [PX, 0, -30], 0, addPose(POSES.idle(f), { neckY: 0.25 * Math.sin(f * 0.05) }), f > 194 ? "shock" : "smile");
      placeChar(CH.ava, [X - 11, 0.5, -40], Math.PI / 2 - 0.6, addPose(mixPose(POSES.idle(f + 9), POSES.shock(), ss(ramp(f, gone.ava, gone.ava + 5))), { neckY: f > gone.ava ? 0.5 * Math.sin((f - gone.ava) * 0.15) : 0 }), f > gone.ava + 2 ? "shock" : "smile");
      placeChar(CH.boss, [X + 14, 0.5, -46], -Math.PI / 2 + 0.6, addPose(mixPose(POSES.idle(f + 30), POSES.shock(), ss(ramp(f, gone.boss, gone.boss + 5))), { neckY: f > gone.boss ? 0.5 * Math.sin((f - gone.boss) * 0.15) : 0 }), f > gone.boss + 2 ? "shock" : "smile");
      placeChar(CH.sam, [X + 13.5, 0.5, -18], -Math.PI / 2 + 0.5, addPose(mixPose(POSES.idle(f + 50), POSES.shock(), ss(ramp(f, gone.sam, gone.sam + 5))), { neckY: f > gone.sam ? 0.5 * Math.sin((f - gone.sam) * 0.15) : 0 }), f > gone.sam + 2 ? "shock" : "grin");
      for (const [k, g] of Object.entries(gone)) setCast(CH[k], f < g);
      const mid = f >= 168;
      S.ov.push(() => { paint.chip(mid ? "12:00 AM" : "11:59 PM", mid, mid && f < 176 && f % 4 < 2); overlay(W.ov.chip, 0, 0.62, 0.075); });
      const k = ss(ramp(f, 150, 220));
      S.cam = { pos: [PX + 4, 10.5 - 1.5 * k, 4 - 2 * k], look: [PX - 1, 3.2, -32], fov: 66 }; S.center = [PX, 0, -28.4]; S.shadowR = 32;
    } else { // 4: close: his shadow is still there. The nearest streetlamp flickers.
      const sh = ss(ramp(f, 228, 236));
      placeChar(CH.patch, [PX, 0, -30], 0, addPose(mixPose(POSES.idle(f), POSES.shock(), 0.6 * sh), { neckX: 0.42 }), f < 228 ? "smile" : "horror");
      S.cam = { pos: [PX + 3.6, 7.6 - (f - 220) * 0.015, -16.5], look: [PX, 2.2, -27.5], fov: 50 }; S.dof = [2.0, 14.0]; S.center = [PX, 0, -28.4]; S.shadowR = 16;
    }
    lamps(true, [PX, 0, -30]);
    if (f >= 238) { const flick = f % 7 < 2 || f % 11 === 0; for (const l of SHOW.lamps) if (Math.abs(l.position.x - (X + 9.5)) < 1 && Math.abs(l.position.z + 40) < 1) l.intensity = flick ? 12 : 170; }
    return S;
  }
  if (f < 286) { // 5: it followed him home (north houses)
    const t = f - 258, d = 10 + t * 0.34, z = -150 + t * 0.34, back = Math.sin(Math.PI * ramp(t, 6, 20));
    placeChar(CH.patch, [X + 2, 0, z], 0, addPose(POSES.walk(d * 1.3), { neckY: 0.75 * back }), "horror");
    placeChar(CH.shadow, [X + 1.6, 0, z - 8.5], 0, POSES.walk((d - 3) * 1.3), "smile"); CH.shadow.hat.visible = false;
    S.cam = { pos: [X + 7.2, 4.3, z + 13.5], look: [X + 2.4, 4.2, z - 6], fov: 50 }; S.dof = [1.8, 14.2]; S.center = [X + 2, 0, z - 3]; S.shadowR = 20;
    lamps(true, [X, 0, z]); return S;
  }

  // ---------------- flashback at dusk: Grandpa walks little Patch home (north sidewalk, motion on)
  if (f >= 555 && f < 638) {
    lamps(true, [X - 12, 0, -120], 60); S.look = "dusk"; S.sunFrom = [30, 24, -90]; S.motion = true; S.t = f / 30;
    const t = f - 555, d = t * 0.13, z = -128 + d;
    const gw = addPose(POSES.walk(d * 1.3, 0.8), {}), kw = addPose(POSES.walk(d * 1.3 + 1.6, 0.9), {});
    gw.shLX = 0; gw.shLZ = -0.2; gw.elL = -0.05; gw.waistY = 0; kw.shRX = 0; kw.shRZ = 1.06; kw.elR = 0; kw.waistY = 0;
    placeChar(CH.grandpa, [X - 10.5, 0.5, z], 0, gw, "smile", blink(11));
    placeChar(CH.kid, [X - 14.46, 0.5, z], 0, kw, "grin", blink(40));
    S.cam = { pos: [X - 12.0, 5.3, z + 19.5], look: [X - 12.6, 3.6, z - 2], fov: 46 }; S.dof = [1.6, 17]; S.center = [X - 12, 0, z]; S.shadowR = 20;
    return S;
  }

  // ---------------- Patch's bedroom (locked room). Bed: x RX+5.9..13.1, foot z -0.25, mattress top 2.0
  lamps(false); room(true);
  S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [RX + 6, 0, -5]; S.shadowR = 20;
  const PB = [RX + 9.5, 0.35, -9.6], SB = [RX + 6.1, 0.1, -2.4], SR = -Math.PI / 2;
  if (COVER) { // cover still: Patch awake in bed, horrified, phone glowing; the shadow in Grandpa's hat on the edge of his bed
    placeChar(CH.patch, PB, 0, addPose(bedSit, { shRX: -0.95, shRZ: -0.3, elR: -1.35, wrR: 0.15, neckX: 0.15, phone: true }), "horror");
    placeChar(CH.shadow, SB, SR - 0.35, addPose(edgeSit(), { neckY: -0.7 }), "smile"); hatOpacity(1);
    S.cam = { pos: [RX + 4.2, 8.6, 3.6], look: [RX + 8.6, 4.2, -8.0], fov: 50 }; S.dof = [0.8, 12];
    S.fill = 0.5; S.fillFrom = [-6, 6, 14]; S.rim = 1.6; S.rimFrom = [-12, 10, -20];
    return S;
  }
  if (f < 426) { // 7-8: it sits on the end of his bed. He checks the patch notes.
    const phone = f >= 381;
    placeChar(CH.patch, PB, 0, phone ? addPose(bedSit, { shRX: -0.95, shRZ: -0.3, elR: -1.35, wrR: 0.15, neckX: 0.3, phone: true }) : addPose(bedSit, { neckX: 0.1 }), phone ? "shock" : "horror", blink(3));
    placeChar(CH.shadow, SB, SR, edgeSit(), "smile"); CH.shadow.hat.visible = false;
    if (!phone) { const u = f - 336; S.cam = { pos: [RX - 3 + u * 0.03, 7 - u * 0.006, 6 - u * 0.04], look: [RX + 8, 3.6, -6], fov: 54 }; S.dof = [1.2, 16 - u * 0.04]; }
    else {
      const u = f - 381; S.cam = { pos: [RX + 5.2 + u * 0.015, 6.6 - u * 0.01, -5.0 - u * 0.02], look: [RX + 9.5, 4.6, -9.6], fov: 42 }; S.dof = [7, 6.0];
      S.ov.push(() => { paint.phone(f - 381); overlay(W.ov.phone, 0, 0.12 - 0.15 * (1 - ss(ramp(f, 381, 389))), 0.6); });
    }
  } else if (f < 498) { // 9: KNOWN ISSUE, over his shoulder at the thing on his bed
    placeChar(CH.patch, PB, 0, addPose(bedSit, { neckX: 0.05 }), "horror");
    placeChar(CH.shadow, SB, SR, edgeSit(), "smile"); CH.shadow.hat.visible = false;
    const k = ss(ramp(f, 428, 436));
    S.ov.push(() => { paint.issue(); overlay(W.ov.issue, 0, 0.5, 0.25 * Math.max(0.02, k)); });
    const u = f - 426;
    S.cam = { pos: [RX + 10.6 - u * 0.01, 7.6 - u * 0.012, -12.6], look: [RX + 6.4, 4.0, -2], fov: 52 - u * 0.06 }; S.dof = [1.5, 11];
  } else if (f < 530) { // 10: the reveal: Grandpa's hat on the shadow
    placeChar(CH.patch, PB, 0, bedSit, "shock");
    placeChar(CH.shadow, SB, SR, edgeSit(), "smile"); hatOpacity(ss(ramp(f, 500, 518)));
    const k = ss(ramp(f, 498, 530));
    S.cam = { pos: [RX - 2.6 + 1.4 * k, 5.3, -2.0], look: [RX + 6.0, 4.9, -2.4], fov: 38 - 6 * k }; S.dof = [2.5, 8.6 - 1.4 * k]; S.center = [RX + 6, 0, -3]; S.shadowR = 16;
    S.fill = 0.6; S.fillFrom = [-14, 6, 4]; S.rim = 1.4; S.rimFrom = [12, 10, -14];
  } else if (f < 555) { // 10b: the same hat in Grandpa's photo on the nightstand
    const k = ss(ramp(f, 530, 555));
    S.cam = { pos: [RX + 0.4 + 0.5 * k, 5.0 - 0.3 * k, -6.0 - 0.8 * k], look: [RX + 3.0, 3.3, -11.0], fov: 36 }; S.dof = [2.5, 5.6 - 0.9 * k]; S.center = [RX + 3, 0, -10]; S.shadowR = 10; S.fill = 0.8; S.fillFrom = [-6, 8, 18];
  } else { // 12-14: he sleeps. The shadow keeps watching. End card.
    const turnH = ss(ramp(f, 650, 680));
    placeChar(CH.patch, [RX + 9.5, 2.75, -5.9], 0, addPose(POSES.idle(0), { neckZ: 0.12 }), "sleep");
    CH.patch.root.rotation.x = -Math.PI / 2;
    DUVET.visible = true; DUVET.position.set(RX + 9.5, 3.3 + 0.04 * Math.sin(f * 0.12), -4.5);
    placeChar(CH.shadow, SB, SR, addPose(edgeSit(), { neckY: -0.85 * turnH, waistY: -0.25 * turnH }), "smile");
    const k = ss(ramp(f, 638, 840));
    S.cam = { pos: [RX + 2.2 - 1.0 * k, 9.6 + 0.6 * k, 5.5 + 1.2 * k], look: [RX + 8.6, 3.0, -6.5], fov: 50 }; S.dof = [1.0, 14];
    if (f >= 764) S.ov.push(() => { paint.card(ss(ramp(f, 768, 778))); overlay(W.ov.card, 0, 0.34, 0.2 * (0.8 + 0.2 * ss(ramp(f, 768, 778)))); });
  }
  return S;
}
