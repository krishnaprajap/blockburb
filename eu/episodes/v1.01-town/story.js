// Earth Update v1.01 "Shadow Check", re-shot in the LOCKED town (x=-4000) and room (x=-5000).
// Same voice + frame timing as the original (840 frames @ 30 fps). The hallway (286-336) and the Developer (704-764)
// fall through to the built-in shots (there is no hallway or dev office in the locked town).
// Night street: motion OFF (empty, silent town). Dusk flashback: motion ON (trees, smoke, passing cars on the far lane).
let PH0 = null;
export function shot(f, A) {
  const { CH, W, SHOW, POSES, addPose, mixPose, placeChar, overlay, ss, ramp, lerp, hatOpacity, setCast, bedSit, edgeSit, paint } = A;
  if (!PH0) PH0 = { p: W.photo.position.clone(), r: W.photo.rotation.y };
  const X = SHOW.SX, RX = SHOW.RX, PX = X + 3;
  const lamps = (on, at, I = 170, n = 14) => {
    if (!on) { for (const l of SHOW.lamps) { l.visible = false; l.intensity = 0; } return; }
    const ls = SHOW.lamps.map((l) => [l, Math.hypot(l.position.x - at[0], l.position.z - at[2])]).sort((a, b) => a[1] - b[1]);
    ls.forEach(([l], k) => { l.visible = k < n; l.intensity = I; l.distance = 40; });
  };
  const room = (on) => { for (const l of SHOW.room) l.intensity = on ? ({ 55: 0, 22: 26, 10: 14 })[l.userData.on] ?? 0 : 0; };
  // the hallway + developer shots stay built-in
  if ((f >= 286 && f < 336) || (f >= 704 && f < 764) || f >= 840) { lamps(false); room(false); W.photo.position.copy(PH0.p); W.photo.rotation.y = PH0.r; return null; }

  for (const c of Object.values(CH)) c.root.visible = false;
  for (const k of ["ava", "boss", "sam", "patch", "kid", "grandpa", "dev"]) setCast(CH[k], true);
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  CH.shadow.hat.visible = true; hatOpacity(1);
  W.photo.position.set(RX + 2.75, 2.58, -11.15); W.photo.rotation.y = 0.45;
  const S = { look: "night", sunFrom: [18, 42, -90], center: [PX, 0, -28], shadowR: 30, dof: [0, 10], ov: [] };
  const blink = (k) => ((f + k) % 97 < 4 ? 1 : 0);
  room(false);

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
      placeChar(CH.ava, [X - 13, 0.5, -20], Math.PI / 2 - 0.3, addPose(POSES.idle(f + 9), { neckX: f > gone.ava ? 0.4 : 0 }), f > gone.ava + 2 ? "shock" : "smile");
      placeChar(CH.boss, [X + 13, 0.5, -36], -Math.PI / 2 + 0.3, addPose(POSES.idle(f + 30), { neckX: f > gone.boss ? 0.4 : 0 }), f > gone.boss + 2 ? "shock" : "smile");
      placeChar(CH.sam, [X + 13.5, 0.5, -18], -Math.PI / 2 + 0.5, addPose(POSES.idle(f + 50), { neckX: f > gone.sam ? 0.4 : 0 }), f > gone.sam + 2 ? "shock" : "grin");
      for (const [k, g] of Object.entries(gone)) setCast(CH[k], f < g);
      const mid = f >= 168;
      S.ov.push(() => { paint.chip(mid ? "12:00 AM" : "11:59 PM", mid, mid && f < 176 && f % 4 < 2); overlay(W.ov.chip, 0, 0.62, 0.075); });
      const k = ss(ramp(f, 150, 220));
      S.cam = { pos: [PX + 5, 25 - 2 * k, 1.6 - 2 * k], look: [PX, 0, -30.4], fov: 74 }; S.center = [PX, 0, -28.4]; S.shadowR = 32;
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
  const PB = [RX + 9.5, 0.35, -9.6], SB = [RX + 6.4, 0.1, -2.4], SR = -Math.PI / 2;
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
    placeChar(CH.patch, PB, 0, addPose(bedSit, { shLX: 0.15, shRX: 0.15, elL: -0.9, elR: -0.9, neckX: 0.3, neckZ: 0.22 }), "sleep");
    placeChar(CH.shadow, SB, SR, addPose(edgeSit(), { neckY: -0.85 * turnH, waistY: -0.25 * turnH }), "smile");
    const k = ss(ramp(f, 638, 840));
    S.cam = { pos: [RX - 2.5 - 1.5 * k, 7.4 + 0.8 * k, 7 + 1.5 * k], look: [RX + 8, 3.8, -5], fov: 52 }; S.dof = [1.0, 16];
    if (f >= 764) S.ov.push(() => { paint.card(ss(ramp(f, 768, 778))); overlay(W.ov.card, 0, 0.34, 0.2 * (0.8 + 0.2 * ss(ramp(f, 768, 778)))); });
  }
  return S;
}
