// SHARED DANCE PACK (owner, 13 Dec 2026: "make the models twerk, the worm, the tornado breakdance, and other viral dance moves").
// Pure poses for the blocky characters (no new model code): DANCES[name](b) -> { pose, ... } where b = beats (float, 1 = one beat).
//   pose            joint angles (blocky.js J list: waistX/Y, neckX/Y/Z, shLX.., elL.., hipLX/Z.., knL.., anL.., bob, sway)
//   rx / ry / rz    root rotation on top of the character's facing (floor moves lie down / spin: order YXZ = tilt first, then turn on the vertical)
//   dx              slide sideways (local, world x of the placed character) in units
//   floor           true = the move lies/spins on the ground: it is grounded by the whole body's lowest point (H.feet only knows the ankles)
// Use: danceAt(env, c, name, b, [x, y, z], ry, face)  (env = { placeChar, THREE, H }) and the gate sees a normal pose.
// Moves: twerk, worm, windmill (the tornado breakdance), floss, moonwalk, robot, hopak (the Russian squat-kick), shuffle (running man),
//        takaDentro (a bouncy side-step: a STAND-IN until the owner sends the real clip), bounce.
const TAU = Math.PI * 2, HP = Math.PI / 2, sn = Math.sin, cs = Math.cos;
const fr = (x) => x - Math.floor(x);
const legs = (k) => ({ knL: k, knR: k, hipLX: -k / 2, hipRX: -k / 2, anL: -k / 2, anR: -k / 2 });

export const DANCES = {
  // TWERK: knees bent, leaning over, hands on the knees, the hips bounce twice a beat, side to side every beat
  twerk: (b) => { const s = sn(TAU * b * 2), w = sn(TAU * b);
    return { pose: { waistX: 0.5, neckX: -0.55, shLX: -0.2, shRX: -0.2, shLZ: -0.25, shRZ: 0.25, elL: -0.35, elR: -0.35,
      hipLX: -0.6 + 0.35 * s, hipRX: -0.6 - 0.35 * s, knL: 1.0 + 0.3 * s, knR: 1.0 - 0.3 * s, anL: -0.4, anR: -0.4,
      bob: -0.5 + 0.22 * Math.abs(s), sway: 0.35 * w, waistY: 0.25 * s, neckZ: 0.1 * w } }; },
  // THE WORM: face down, the wave runs from the chest to the knees (each joint a little later), the arms push
  worm: (b) => { const p = TAU * b, w = (d) => sn(p - d);
    return { floor: true, rx: HP + 0.12 * w(0), ry: HP, hipY: 0.9,
      pose: { waistX: -0.55 * w(0), neckX: 0.4 * w(0.5), hipLX: 0.5 * w(1.1), hipRX: 0.5 * w(1.1), knL: 0.6 + 0.6 * w(2.2), knR: 0.6 + 0.6 * w(2.2),
        anL: 0.3 * w(3.0), anR: 0.3 * w(3.0), shLX: 0.2, shRX: 0.2, shLZ: -0.5, shRZ: 0.5, elL: -1.4 - 0.5 * w(0), elR: -1.4 - 0.5 * w(0) } }; },
  // WINDMILL / THE TORNADO: on the back, the legs split up in a V, the whole body spins on the floor, the arms out for balance
  windmill: (b) => { const p = TAU * b;
    return { floor: true, rx: -HP - 0.28, ry: TAU * b * 0.75, hipY: 1.0,
      pose: { hipLX: -1.35, hipRX: -1.35, hipLZ: -0.75 - 0.15 * sn(p * 2), hipRZ: 0.75 + 0.15 * sn(p * 2), knL: 0.15, knR: 0.15,
        shLZ: -1.2, shRZ: 1.2, shLX: -0.4, shRX: -0.4, elL: -0.4, elR: -0.4, neckX: -0.4, waistX: -0.2 } }; },
  // FLOSS: the arms swing across the body one way while the hips swing the other, once a beat
  floss: (b) => { const s = sn(TAU * b);
    return { pose: { shLX: -0.55, shRX: -0.55, shLZ: -0.2 + 0.8 * s, shRZ: 0.2 + 0.8 * s, elL: -0.25, elR: -0.25, wrL: 0.3, wrR: 0.3,
      waistY: 0.28 * s, sway: -0.5 * s, neckY: -0.12 * s, ...legs(0.3 + 0.08 * Math.abs(s)), bob: -0.1 - 0.05 * Math.abs(s) } }; },
  // MOONWALK: the legs paddle, the body glides backwards with a tilt
  moonwalk: (b) => { const s = sn(TAU * b);
    return { dx: 1.8 * sn(Math.PI * b * 0.5),
      pose: { hipLX: 0.4 * s, hipRX: -0.4 * s, knL: 0.5 * Math.max(0, s) + 0.1, knR: 0.5 * Math.max(0, -s) + 0.1, anL: 0.4 * s, anR: -0.4 * s,
        shLX: -0.5 * s, shRX: 0.5 * s, shLZ: -0.4, shRZ: 0.4, elL: -0.5, elR: -0.5, waistX: -0.12, neckX: 0.1, bob: 0.05 * Math.abs(s) } }; },
  // ROBOT: stiff snaps on every half beat: the arms jump between angles, the head snaps
  robot: (b) => { const q = Math.floor(b * 2) % 4, A = [[-1.57, 0, -1.57, 0], [0, -1.57, 0, -1.57], [-1.57, -1.57, -0.4, 0.4], [-0.4, 0.4, -1.57, -1.57]][q];
    return { pose: { shLX: -0.0, shRX: -0.0, shLZ: -1.2 + 0.5 * (q % 2), shRZ: 1.2 - 0.5 * ((q + 1) % 2), elL: A[0] * 0.9, elR: A[1] * 0.9, wrL: A[2] * 0.3, wrR: A[3] * 0.3,
      neckY: [0.55, -0.55, 0.55, -0.55][q], waistY: [0.2, -0.2, 0.2, -0.2][q], ...legs(0.1) } }; },
  // HOPAK (the Russian squat-kick): low squat, arms crossed, one leg shoots out and the other squats, switching every half beat
  hopak: (b) => { const a = sn(TAU * b) > 0 ? 1 : -1, k = 0.5 + 0.5 * sn(TAU * b * 2);
    return { pose: { hipLX: a > 0 ? -1.55 : -1.35, hipRX: a > 0 ? -1.35 : -1.55, knL: a > 0 ? 0.05 : 2.2, knR: a > 0 ? 2.2 : 0.05, anL: a > 0 ? 0.5 : -0.9, anR: a > 0 ? -0.9 : 0.5,
      shLX: -0.8, shRX: -0.8, shLZ: 0.5, shRZ: -0.5, elL: -1.9, elR: -1.9, waistX: -0.2, neckX: 0.1, bob: -1.2 + 0.2 * k } }; },
  // SHUFFLE (the running man): one knee up at a time, the arms pump the opposite way
  shuffle: (b) => { const s = sn(TAU * b), u = Math.max(0, s), v = Math.max(0, -s);
    return { pose: { hipLX: -1.2 * u, hipRX: -1.2 * v, knL: 1.3 * u + 0.15, knR: 1.3 * v + 0.15, anL: -0.5 * u, anR: -0.5 * v,
      shLX: -0.9 * s, shRX: 0.9 * s, shLZ: -0.3, shRZ: 0.3, elL: -1.3, elR: -1.3, waistY: 0.18 * s, sway: -0.2 * s, bob: -0.08 + 0.1 * Math.abs(s) } }; },
  // TAKA LA DENTRO (STAND-IN until the owner sends the real clip): a bouncy side step, the fists drive down on the beat, the shoulders shake
  takaDentro: (b) => { const s = sn(TAU * b), d = Math.abs(sn(Math.PI * b * 2));
    return { dx: 1.2 * s,
      pose: { shLX: -0.6, shRX: -0.6, shLZ: -0.5 - 0.35 * sn(TAU * b * 2), shRZ: 0.5 + 0.35 * sn(TAU * b * 2 + Math.PI), elL: -1.1 + 0.7 * d, elR: -1.1 + 0.7 * d,
        hipLX: -0.3 * (s > 0 ? 1 : 0.2), hipRX: -0.3 * (s < 0 ? 1 : 0.2), knL: 0.55 + 0.25 * d, knR: 0.55 + 0.25 * d, waistY: 0.2 * s, neckZ: 0.12 * s, sway: 0.25 * s, bob: -0.25 * d } }; },
  // BOUNCE (a plain beat bounce, arms swinging): the safe filler
  bounce: (b) => { const d = Math.abs(sn(Math.PI * b)), s = sn(Math.PI * b);
    return { pose: { shLX: -0.5 * s, shRX: 0.5 * s, shLZ: -0.3, shRZ: 0.3, elL: -0.5, elR: -0.5, ...legs(0.15 + 0.2 * d), bob: -0.1 * d, waistY: 0.1 * s } }; },
};

// Place a character doing a dance. env = { placeChar, THREE, H }; pos = [x, groundY, z] (standing: the feet go on groundY via H.feet;
// floor moves: the lowest point of the whole body goes on groundY); ry = the facing; returns the character.
export function danceAt(env, c, name, b, pos, ry, face, k = 1) {
  const { placeChar, THREE, H } = env, d = DANCES[name](b), pose = k === 1 ? d.pose : Object.fromEntries(Object.entries(d.pose).map(([j, v]) => [j, v * k]));
  const x = pos[0] + (d.dx || 0) * k, z = pos[2];
  placeChar(c, [x, pos[1], z], ry, pose, face, 0);
  c.root.rotation.order = "YXZ"; c.root.rotation.set(d.rx || 0, ry + (d.ry || 0), d.rz || 0); c.root.visible = true;
  if (d.floor) {   // spin about the hips: put the hip (local 0,2,0) over the spot, then rest the body's lowest point on the floor
    const off = new THREE.Vector3(0, 2, 0).applyEuler(c.root.rotation);
    c.root.position.set(x - off.x, pos[1] + (d.hipY || 1) - off.y, z - off.z); c.root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(c.root); c.root.position.y += pos[1] - bb.min.y;
  } else { c.root.updateMatrixWorld(true); H.feet(c, pos[1]); }
  c.root.updateMatrixWorld(true); return c;
}
