
// ====================================================== module-level context: set at the start of every shot() call ======================================================
let f = 0, AA = null, H = null, S = null, CH = null, THREE = null, POSES = null, addPose = null, placeChar = null, V3 = null;
const SH = [];                                       // the shot table: [from, to (exclusive), fn]
const k01 = (a, b) => cl((f - a) / (b - a));
const P = (x, y, z) => [PX + x, y, PZ + z];
const grade = (e = 1.12) => { S.grade = { expo: e, sat: 0.92, vig: 0.12, tint: [1, 1, 1] }; };
// the camera: H.move(push-in / drift / rise, auto background blur) in room coordinates; shake = handheld; every shot moves (the gate flags a still camera > 1 s)
const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [PX + pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.1, drift: o.drift ?? 0, blur: o.blur, fovTo: o.fovTo, rise: o.rise }); H.mood(o.mood || "day"); if (!o.mood) grade(o.expo); else if (o.expo) S.grade = { ...S.grade, expo: o.expo }; if (o.fog) S.fog = o.fog; };
// a free path between two camera set-ups (crane / track / dolly); ease = the curve
const path = (a, b, p0, p1, l0, l1, fov0, fov1 = fov0, o = {}) => { const k = (o.ease ?? sm)(k01(a, b)); cam(f, f + 1, L3(p0, p1, k), L3(l0, l1, k), lerp(fov0, fov1, k), { push: 0, drift: 0, blur: o.blur, fog: o.fog, expo: o.expo, shake: o.shake, mood: o.mood }); };
// an orbit round a centre c: radius r0 -> r1, angle a0 -> a1 (0 = looking from +z), camera height h0 -> h1, looking at (c, ly)
const orbit = (a, b, c, r0, r1, a0, a1, h0, h1, ly, fov0, fov1 = fov0, o = {}) => { const k = (o.ease ?? sm)(k01(a, b)), r = lerp(r0, r1, k), an = lerp(a0, a1, k);
  cam(f, f + 1, [c[0] + Math.sin(an) * r, lerp(h0, h1, k), c[1] + Math.cos(an) * r], [c[0], ly, c[1]], lerp(fov0, fov1, k), { push: 0, drift: 0, blur: o.blur, expo: o.expo, shake: o.shake, mood: o.mood }); };
const set = (cx, cz, r, sun = [30, 80, 40]) => { S.look = "day"; S.sunFrom = sun; S.motion = false; S.center = [PX + cx, 0, PZ + cz]; S.shadowR = r; S.fog = [500, 2600]; };
const put = (key, x, y, z, ry, pose, face, o = {}) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, o.noBlink ? 0 : H.blink(key.length * 7 + 5), o.mouth || null); c.root.visible = true; if (o.scale) c.root.scale.setScalar(o.scale); if (o.feet !== false) H.feet(c, y); return c; };
const idle = (extra = {}) => addPose(POSES.idle(f), extra);
const walk = (ph, amt = 1, extra = {}) => addPose(POSES.walk(ph, amt), extra);
const run = (ph, extra = {}) => addPose(POSES.walk(ph, 1.45), { shLX: 0, shRX: 0, ...extra, waistX: 0.18 });
const hold = (prop, key, side = "R") => { H.hold(prop, CH[key], key, side); prop.visible = true; return prop; };
// orient a held prop: its +y along hd, its +x (the bristles) as near to bd as possible
const aim = (p, hd, bd) => { const y = new V3(...hd).normalize(), x = new V3(...bd); x.sub(y.clone().multiplyScalar(x.dot(y))).normalize(); const z = new V3().crossVectors(x, y); p.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); return p; };
const fwd = (ry) => [Math.sin(ry), 0, Math.cos(ry)];
const front2 = (x, z, ry, d, lat = 0) => [x + Math.sin(ry) * d + Math.cos(ry) * lat, z + Math.cos(ry) * d - Math.sin(ry) * lat];
// a camera in front of someone facing ry: d away, lat sideways, at height y, looking at (x, ly, z)
const camAt = (a, b, x, z, ry, d, lat, y, ly, fov, o = {}) => { const [cx, cz] = front2(x, z, ry, d, lat); cam(a, b, [cx, y, cz], [x, ly, z], fov, o); };
const headOf = (key) => { CH[key].root.updateMatrixWorld(true); const v = CH[key].headG.getWorldPosition(new V3()); return [v.x - PX, v.y, v.z - PZ]; };
const wristOf = (key, side = "R") => { CH[key].root.updateMatrixWorld(true); const v = CH[key][side].wr.getWorldPosition(new V3()); return [v.x - PX, v.y, v.z - PZ]; };

// ---------- animation library: every reaction anticipates then overshoots (spring), every scrub is a whole-body cycle ----------
const TIPL = (br) => new V3(...(br.userData.tip || [0.7, 2.05, 0]));   // the bristle tip in the brush frame (the electric one is longer)
const SCRUB_W = 0.95;                                // rad per frame: ~4.8 strokes a second
const scrubPose = (ph = 0, amp = 1) => { const t = f * SCRUB_W + ph, s = Math.sin(t), c = Math.cos(t);
  return idle({ shRX: -1.1 + 0.1 * s * amp, shRZ: 0.04 + 0.1 * c * amp, elR: -0.55 + 0.3 * c * amp, wrR: 0.15 * s * amp, shLX: -0.45, shLZ: 0.28, elL: -1.0, waistX: 0.2 + 0.03 * s * amp, waistY: 0.18 * s * amp, neckX: 0.14, bob: 0.03 * Math.abs(c) * amp, sway: 0.05 * s * amp }); };
const BZZ = (amp = 1) => ({ neckZ: 0.05 * amp * Math.sin(f * 2.9), neckY: 0.04 * amp * Math.sin(f * 3.7), shRZ: 0.05 * amp * Math.sin(f * 3.3), sway: 0.05 * amp * Math.sin(f * 3.1) });   // a 12 Hz tremor
const RUN = (ph, o = {}) => addPose(POSES.walk(ph, 1.45), { shLX: 0, shRX: 0, ...o, waistX: 0.3 + (o.waistX || 0), shLZ: -0.1, shRZ: 0.1, elL: -1.1, elR: -1.1, neckX: -0.1 });
const POPS = { shLZ: -0.75, shRZ: 0.75, shLX: -0.3, shRX: -0.3, elL: -0.7, elR: -0.7, waistX: -0.1, neckX: -0.12 };
const SHRUG = { shLZ: -0.55, shRZ: 0.55, shLX: -0.35, shRX: -0.35, elL: -1.5, elR: -1.5, neckX: -0.32 };
const ARMS = { shLX: -0.55, shRX: -0.55, shLZ: 0.62, shRZ: -0.62, elL: -1.95, elR: -1.95 };   // arms crossed
const PALM = { shRX: -1.05, shRZ: -0.28, elR: -1.25, neckX: 0.32 };
const KNEEL = (extra = {}) => addPose(POSES.idle(f), { hipLX: 0, hipRX: 0, knL: 1.5, knR: 1.5, anL: 0.2, anR: 0.2, waistX: 0.2, ...extra });   // knees on the grass: put() at y -1.0 with feet:false
// a reaction at frame f0: lean back (anticipation, 5 frames), then a spring overshoot forward
const react = (f0, amp = 1) => { const t = f - f0; if (t < 0) return {}; const a = t < 5 ? -0.12 * amp * Math.sin(t / 5 * Math.PI) : 0.1 * amp * spring(t - 5, 0.5, 0.14); return { waistX: a, neckX: a * 0.7, bob: 0.06 * amp * Math.max(0, spring(t, 0.7, 0.2)) }; };
// the crowd: one scrubber at a stone (the brush head is solved onto the stone face every frame, so the bristles always touch)
const scrubAt = (key, bi, sx, sz, ph = 0, o = {}) => { const ry = Math.PI + (o.yaw || 0), amp = o.amp ?? 1, br = o.brush || B.brushes[bi], faceZ = sz + 0.6; let cz = faceZ + 2.5;
  for (let i = 0; i < 2; i++) { put(key, sx + (o.dx || 0), 0, cz, ry, o.extra ? addPose(scrubPose(ph, amp), o.extra) : scrubPose(ph, amp), o.face || "grin", { scale: o.scale }); hold(br, key); const fw = fwd(ry); aim(br, [0.9, 0.35, fw[2] * 0.25], [fw[0], 0, fw[2]]);
    const tip = br.localToWorld(TIPL(br)); cz += faceZ + 0.04 - (tip.z - PZ); }
  return CH[key]; };
// ---- the crowd is chosen BY THE CAMERA: only people who fit whole in the frame (no half people), then unseen feet get culled ----
let PC = null, PCf = -1, RAYC = null;
const camObj = () => { if (PC && PCf === f) return PC; const c = S.cam; PC = new THREE.PerspectiveCamera(c.fov, 9 / 16, 0.5, 6000); PC.position.set(c.pos[0], c.pos[1], c.pos[2]); PC.lookAt(new V3(...c.look)); PC.updateMatrixWorld(true); PCf = f; return PC; };
const bbox = (pc, x, y, z, hx = 1.25, hz = 0.8, hh = 6.8) => { let mnx = 9, mxx = -9, mny = 9, mxy = -9, bad = false;
  for (const dx of [-hx, hx]) for (const dz of [-hz, hz]) for (const dy of [0, hh]) { const v = new V3(x + dx, y + dy, z + dz); if (v.clone().applyMatrix4(pc.matrixWorldInverse).z > -0.5) { bad = true; continue; } v.project(pc); mnx = Math.min(mnx, v.x); mxx = Math.max(mxx, v.x); mny = Math.min(mny, v.y); mxy = Math.max(mxy, v.y); }
  return { mnx, mxx, mny, mxy, bad, inside: !bad && mnx >= -0.995 && mxx <= 0.995 && mny >= -1.0 && mxy <= 0.985, outside: mxx < -1.05 || mnx > 1.05 || mxy < -1.05 || mny > 1.05 }; };
const CULL = [];
const cull = () => { const c = S.cam; if (!c) return; RAYC = RAYC || new THREE.Raycaster(); const pc = camObj(); const occ = ["tomb", "shop", "arch", "board", "cushion", "jail", "kitchen"].map((k) => B.K(k)).filter(Boolean);
  for (const [key, br] of CULL.splice(0)) { const ch = CH[key]; if (!ch.root.visible) continue; const p = ch.root.position; const bb = bbox(pc, p.x, p.y, p.z); let hid = !bb.inside && !bb.outside;
    if (bb.inside) { const chars = [...CAST.filter((k) => k !== key && CH[k].root.visible).map((k) => CH[k].root), ...B.dogs.filter((d) => d.visible)]; let nProp = 0;
      for (const an of [ch.LL.an, ch.RL.an]) { const fp = an.getWorldPosition(new V3()), d = fp.clone().sub(pc.position), dist = d.length(); RAYC.set(pc.position, d.normalize()); RAYC.near = 0; RAYC.far = dist - 0.35;
        if (RAYC.intersectObjects(chars, true).length) { hid = true; break; } if (RAYC.intersectObjects(occ, true).length) nProp++; }
      if (nProp >= 2) hid = true;
      if (!hid) { const hp = new V3(p.x, p.y + 4.7 * (ch.root.scale.y || 1), p.z), d = hp.clone().sub(pc.position), dist = d.length(); RAYC.set(pc.position, d.normalize()); RAYC.near = 0; RAYC.far = dist - 0.6;   // the face must be seen too
        if (RAYC.intersectObjects(chars, true).length || RAYC.intersectObjects(occ, true).length) hid = true; } }
    if (hid) { ch.root.visible = false; if (br) br.visible = false; } } };
// the crowd: scrubbers on the stones r0..r1 that fit whole in the current frame (call AFTER the camera), nearest first; named chars placed before are never doubled
const crowd = (r0, r1, o = {}) => { if (!S.cam) return 0; const pc = camObj(), keys = o.keys || CROWD, avoid = [...(o.avoid || []), [6.9, -6.5, 2.7], [-6.9, -6.5, 2.7]], spots = [];
  for (const s of B.stoneAt) { if (s.r < r0 || s.r > r1) continue; if ((o.not || []).some(([nr, nc]) => nr === s.r && nc === s.c)) continue; const ex = s.x, ez = s.z + 3.1;
    if (avoid.some(([ax, az, ar]) => Math.hypot(ex - ax, ez - az) < ar)) continue; if (o.xmin !== undefined && (ex < o.xmin || ex > o.xmax)) continue;
    if (hash(s.r * 13 + s.c + 77, 3) < (o.gap ?? 0.15)) continue; const bb = bbox(pc, PX + ex, 0, PZ + ez); if (!bb.inside) continue; spots.push([Math.hypot(PX + ex - pc.position.x, PZ + ez - pc.position.z), s]); }
  spots.sort((a, b) => a[0] - b[0]); let n = 0;
  for (const [, s] of spots) { if (n >= (o.max ?? 99)) break; const key = keys[(s.r * 7 + s.c * 5 + 90) % keys.length]; if (CH[key].root.visible) continue; const bi = (s.r * 5 + s.c * 3 + 100) % 24, br = B.brushes[bi], kid = (o.kids || []).includes(key);
    scrubAt(key, bi, s.x, s.z, o.sync ? 0 : s.r * 1.3 + s.c * 0.7, { yaw: ((s.r + s.c + 20) % 5 - 2) * 0.07, scale: kid ? 0.64 : undefined, amp: o.amp }); if (kid) br.scale.setScalar(0.64); CULL.push([key, br]); n++; }
  return n; };
// head turn toward a camera at (cx, cz) for a char at (px, pz) facing ry (neckY + = toward the char's right = + ry)
const glanceTo = (px, pz, ry, cx, cz, mag = 1.0, up = 0.08) => { let rel = Math.atan2(cx - px, cz - pz) - ry; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); return { neckY: Math.max(-1.15, Math.min(1.15, rel * mag)), neckX: up }; };
// a scrubber at an arbitrary target point: the char stands facing ry, moved along its own forward axis until the bristle tip lands on (tx, tz)
const scrubTo = (key, br, tx, tz, ry, ph = 0, o = {}) => { const fw = fwd(ry), amp = o.amp ?? 1; let px = tx - fw[0] * 2.6, pz = tz - fw[2] * 2.6;
  for (let i = 0; i < 3; i++) { put(key, px, o.y || 0, pz, ry, o.extra ? addPose(scrubPose(ph, amp), o.extra) : scrubPose(ph, amp), o.face || "grin", { scale: o.scale, feet: o.feet }); hold(br, key); aim(br, [0.9 * -fw[2] + 0.25 * fw[0], 0.35, 0.9 * fw[0] + 0.25 * fw[2]], [fw[0], 0, fw[2]]);
    const tip = br.localToWorld(TIPL(br)); px += tx - (tip.x - PX); pz += tz - (tip.z - PZ); }
  return CH[key]; };
const tipOf = (br) => { const t = br.localToWorld(TIPL(br)); return [t.x - PX, t.y, t.z - PZ]; };
// a dog (faces +x at ry 0) with its tail wagging and a toothbrush in its mouth
const dogAt = (i, x, z, ry, trot = 0) => { const d = B.dogs[i]; d.visible = true; d.position.set(...P(x, 0, z)); d.rotation.y = ry; d.userData.tail.rotation.y = 0.55 * Math.sin(f * 0.9 + i); d.userData.head.rotation.z = 0.08 * Math.sin(f * 0.7 + i);
  d.userData.legs.forEach((l, j) => { l.rotation.z = trot * 0.7 * Math.sin(f * 0.8 + (j % 2 ? 0 : Math.PI) + (j > 1 ? Math.PI / 2 : 0)); }); H.actor(d); return d; };
const GLANCE = (s = 1, up = 0.1) => ({ neckY: 1.0 * s, neckX: up, waistY: 0 });   // head turned to the lens while the body works (s = -1 when the camera is on +x of a char facing -z, +1 on -x)
const stoneXZ = (r, c) => { const s = B.stoneAt.find((q) => q.r === r && q.c === c); return s ? [s.x, s.z] : null; };
// every shot table entry is found by frame; shots return nothing (they set S)
