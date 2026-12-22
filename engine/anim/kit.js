// /anim/kit.js: the motion tools behind production-looking animation. No library, no clock: every function returns at(t) (t = seconds) with the
// whole motion worked out up front, so any frame can be drawn in any order. Make each ONCE at the top of story.js (or the first time the shot runs).
//   keys     smooth keyframes for poses / any numbers, each joint can run late (overlapping action)
//   follow   anything that trails something else: hair, arms, suspension, a camera (overshoot, lag, anticipation)
//   flight   a body on a 3D curve: slows uphill, speeds up downhill, banks into turns, upside down over the top of a loop
//   ride     the same banking for any moving point
//   legIK    keeps a foot planted while the hips move
const DT = 1 / 240;
const lerp = (a, b, k) => a + (b - a) * k;
function baked(n, wide, fill) {   // n samples at 240/s, read back with interpolation, held at both ends
  const D = new Float64Array(n * wide); fill(D);
  return (t, c = 0) => { const x = Math.min(Math.max(t / DT, 0), n - 1), i = Math.min(Math.floor(x), n - 2); return lerp(D[i * wide + c], D[(i + 1) * wide + c], x - i); };
}

// keys([[0, { shLX: 0 }], [0.4, { shLX: 1.2 }], ...], { late: { elL: 0.06 } }): a smooth curve through every key that never passes a key's value
// by itself (overshoot = a key you wrote, or follow). A name left out of a key simply passes through. late = that name runs so many seconds behind.
export function keys(list, { late = {} } = {}) {
  const names = [...new Set(list.flatMap(([, v]) => Object.keys(v)))], C = {};
  for (const n of names) {
    const P = list.filter(([, v]) => n in v).map(([t, v]) => [t + (late[n] || 0), v[n]]), m = P.map(() => 0);
    const d = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0]));
    for (let i = 1; i < P.length - 1; i++) if (d[i - 1] * d[i] > 0) m[i] = 2 / (1 / d[i - 1] + 1 / d[i]);   // flat at peaks, never faster than its neighbours
    C[n] = { P, m };
  }
  const one = ({ P, m }, t) => {
    if (t <= P[0][0]) return P[0][1]; const e = P.length - 1; if (t >= P[e][0]) return P[e][1];
    let i = 0; while (t > P[i + 1][0]) i++;
    const h = P[i + 1][0] - P[i][0], u = (t - P[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * P[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * P[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
  return (t) => { const o = {}; for (const n of names) o[n] = one(C[n], t); return o; };
}

// follow((t) => target, { seconds, f, z, r }): f = speed (Hz), z = damping (below 1 it overshoots, 1 = none), r = first reaction
// (0 = eases in, 1 = reacts at once, above 1 = overshoots, below 0 = goes the other way first).
export function follow(signal, { seconds, f = 2, z = 0.5, r = 0 }) {
  const w = 2 * Math.PI * f, k1 = z / (Math.PI * f), k2 = 1 / (w * w), k3 = (r * z) / w;
  return baked(Math.ceil(seconds / DT) + 2, 1, (D) => {
    let x = signal(0), y = x, v = 0; D[0] = y;
    for (let i = 1; i < D.length; i++) { const nx = signal(i * DT), dx = (nx - x) / DT; x = nx; v += (DT * (x + k3 * dx - y - k1 * v)) / k2; y += DT * v; D[i] = y; }
  });
}

// flight([[x, y, z], ...], { speed, gravity, lift, slowest }) -> at(t) = { p, dir, up, done }. speed = at the first point; gravity slows it uphill.
// up = the way the lift points (gravity + the turn), so banking and loops come out right by themselves. lift: lower = banks harder.
export function flight(points, { speed = 16, gravity = 12, lift = 14, slowest = speed * 0.45 } = {}) {
  const n = points.length, P = (i) => points[Math.min(Math.max(i, 0), n - 1)], sub = (a, b) => a.map((v, i) => v - b[i]), len = (a) => Math.hypot(...a);
  const S = [], per = 160;   // the curve: centripetal Catmull-Rom (no cusps or loops of its own)
  for (let i = 0; i < n - 1; i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2), kt = (u, v) => Math.sqrt(len(sub(u, v))) || 1e-6;
    const t1 = kt(b, a), t2 = t1 + kt(c, b), t3 = t2 + kt(d, c), mix = (u, v, x, y, t) => u.map((w, j) => (w * (y - t) + v[j] * (t - x)) / (y - x));
    for (let k = i ? 1 : 0; k <= per; k++) { const t = lerp(t1, t2, k / per), A1 = mix(a, b, 0, t1, t), A2 = mix(b, c, t1, t2, t), A3 = mix(c, d, t2, t3, t); S.push(mix(mix(A1, A2, 0, t2, t), mix(A2, A3, t1, t3, t), t1, t2, t)); }
  }
  const L = [0]; for (let i = 1; i < S.length; i++) L.push(L[i - 1] + len(sub(S[i], S[i - 1])));
  let j = 0; const where = (s) => { while (j < S.length - 2 && L[j + 1] < s) j++; const k = Math.min(1, (s - L[j]) / (L[j + 1] - L[j] || 1)); return S[j].map((v, i) => lerp(v, S[j + 1][i], k)); };
  const pos = [where(0)], total = L[L.length - 1]; let s = 0;
  while (s < total && pos.length < 240 * 60) { const y = pos[pos.length - 1][1]; s += DT * Math.sqrt(Math.max(slowest ** 2, speed ** 2 - 2 * gravity * (y - points[0][1]))); pos.push(where(Math.min(s, total))); }
  return ridden(pos, lift);
}
// ride((t) => [x, y, z], { seconds, from, lift }): the same banking for ANY moving point (a wingman, a bee, a kite): at(t) = { p, dir, up, done }
export function ride(point, { seconds, from = 0, lift = 14 }) {
  const f = ridden(Array.from({ length: Math.ceil((seconds - from) / DT) + 2 }, (_, i) => point(from + i * DT)), lift), at = (t) => f(t - from); at.duration = seconds; return at;
}
function ridden(pos, lift) {
  const len = (a) => Math.hypot(...a), sub = (a, b) => a.map((v, i) => v - b[i]), unit = (a) => { const l = len(a) || 1; return a.map((v) => v / l); };
  const N = pos.length, w = 14, at = (i) => pos[Math.min(Math.max(i, 0), N - 1)];
  const D = new Float64Array(N * 9); let up = [0, 1, 0];
  for (let i = 0; i < N; i++) {
    const c = Math.min(Math.max(i, w), N - 1 - w), dir = unit(sub(at(c + w), at(c - w))), acc = at(c + w).map((v, a) => (v - 2 * at(c)[a] + at(c - w)[a]) / (w * DT) ** 2);
    acc[1] += lift; const along = acc.reduce((q, v, a) => q + v * dir[a], 0), want = unit(acc.map((v, a) => v - along * dir[a]));
    const m = i ? 0.06 : 1; up = unit(up.map((v, a) => lerp(v, want[a], m))); const q = up.reduce((x, v, a) => x + v * dir[a], 0); up = unit(up.map((v, a) => v - q * dir[a]));
    D.set([...pos[i], ...dir, ...up], i * 9);
  }
  const f = (t) => { const x = Math.min(Math.max(t / DT, 0), N - 1), i = Math.min(Math.floor(x), N - 2), k = x - i, g = (o) => [0, 1, 2].map((a) => lerp(D[i * 9 + o + a], D[(i + 1) * 9 + o + a], k)); return { p: g(0), dir: unit(g(3)), up: unit(g(6)), done: x >= N - 1 }; };
  f.duration = (N - 1) * DT; return f;
}

// legIK(forward, down): hip + knee angles (blocky rig: thigh 0.95, shin 0.78) that put the ankle that far in front of / below the hip.
export function legIK(forward, down, A = 0.95, B = 0.78) {
  const d = Math.min(Math.max(Math.hypot(forward, down), Math.abs(A - B) + 1e-3), A + B - 1e-3), c = (v) => Math.min(1, Math.max(-1, v));
  return { hip: -Math.atan2(forward, down) - Math.acos(c((A * A + d * d - B * B) / (2 * A * d))), knee: Math.PI - Math.acos(c((A * A + B * B - d * d) / (2 * A * B))) };
}
