// ---------- analytic particles (no simulation: a particle's place is a function of the frame) ----------
const hash = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
// a burst from o at frame f0: n bits flung up/out, gravity g, life in frames
const bits = (kind, f0, o, opt = {}) => { const n = Math.min(opt.n ?? 14, 48), life = opt.life ?? 24, up = opt.up ?? 9, sp = opt.spread ?? 5, g = opt.g ?? 30, pool = B.fx[kind], t0 = (f - f0) / 30;
  for (let i = 0; i < n; i++) { const m = pool[i], tt = t0 - (opt.delay ?? 0) * hash(i, 5); if (tt < 0 || tt * 30 > life) continue;
    const a = hash(i, 1) * TAU, r = (0.3 + 0.7 * hash(i, 2)) * sp, vy = up * (0.4 + 0.6 * hash(i, 3)), dir = opt.dir ? 1 : 0;
    const x = o[0] + (opt.dir ? opt.dir[0] * r * 0.8 : Math.cos(a) * r) * tt + (hash(i, 9) - 0.5) * 0.4, z = o[2] + (opt.dir ? opt.dir[2] * r * 0.8 : Math.sin(a) * r) * tt + (hash(i, 8) - 0.5) * 0.4, y = Math.max((opt.floor ?? 0.1), o[1] + vy * tt - 0.5 * g * tt * tt);
    m.position.set(...P(x, y, z)); m.rotation.set(hash(i, 4) * 6 + tt * 6, hash(i, 6) * 6 + tt * 5, 0); m.scale.setScalar((opt.size ?? 1) * Math.max(0.05, 1 - Math.pow(tt * 30 / life, 3))); m.visible = true; } };
// a rising/falling column (fire, smoke, spray): bits loop over the frame
const plume = (kind, o, opt = {}) => { const n = Math.min(opt.n ?? 20, 48), pool = B.fx[kind], sp = opt.spread ?? 1, rise = opt.rise ?? 8, per = opt.life ?? 20;
  for (let i = 0; i < n; i++) { const m = pool[i], ph = ((f * (opt.rate ?? 1) + i * per / n) % per) / per, a = hash(i, 1) * TAU, r = hash(i, 2) * sp;
    m.position.set(...P(o[0] + Math.cos(a) * r * (0.4 + ph) + (opt.dx ?? 0) * ph * 8 + Math.sin(f * 0.3 + i) * 0.2, o[1] + rise * ph, o[2] + Math.sin(a) * r * (0.4 + ph) + (opt.dz ?? 0) * ph * 8)); m.rotation.set(i, f * 0.1 + i, 0);
    m.scale.setScalar((opt.size ?? 1) * (opt.shrink === false ? 1 : Math.sin(ph * Math.PI) + 0.1)); m.visible = true; } };
// bristles falling like snow over a box [x0..x1] x [z0..z1], from height h
const snow = (x0, x1, z0, z1, h, opt = {}) => { const pool = B.fx.bristle, n = Math.min(opt.n ?? 48, 48), speed = opt.speed ?? 3.2;
  for (let i = 0; i < n; i++) { const m = pool[i], t = f / 30 * speed + hash(i, 7) * h, y = h - (t % h);
    m.position.set(...P(x0 + (x1 - x0) * hash(i, 1) + Math.sin(f * 0.07 + i) * 0.7, y, z0 + (z1 - z0) * hash(i, 2))); m.rotation.set(f * 0.05 + i, f * 0.07, f * 0.03 + i); m.scale.set(1, 2.6, 1); m.visible = true; } };
