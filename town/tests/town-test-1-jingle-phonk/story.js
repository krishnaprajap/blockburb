// TOWN-TEST 1 "Jingle Bell Phonk" (owner, 11 Dec 2026): Hex says ONE line, the phonk drops, the whole street dances on the beat in
// Santa hats, and a giant, hunched, stick-thin thing in a Santa hat dances behind them. "Even him." -> the camera finds him.
// The monster = the owner's own model (monster.glb, made in Tripo), skinned onto the blocky rig by monster_skin.py (see build()).
// The music never stops until the last hit: everyone freezes, he does one more move, hard cut (it loops to frame 0).
// 🔴 rules: engine/template/story.js header + hq/MISTAKES.md. Places: engine/STAGING.md (Main St road y 0.01, curb X+-8; lamps X-9.5 z -26/4/34,
//    X+9.5 z -40/-10/26; string lights y 8.6-9.9 over the curbs). Beat grid: the owner's track, 129.0 BPM, measured (script.md).
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";

// the owner's monster: the model, its rig (joints + the proxy boxes the gate checks) and its skin weights (monster_skin.py writes both)
const [GLB, RIG, SKIN] = await Promise.all([new GLTFLoader().loadAsync("/ep/monster.glb"), fetch("/ep/monster_rig.json").then((r) => r.json()),
  fetch("/ep/monster_skin.bin").then((r) => r.arrayBuffer()).then((b) => new Uint8Array(b))]);

const BEAT = 1800 / 129;            // 13.953 frames per beat
const DROP = 62;                    // the drop (track 6.044 s, its first kick) right after "phonk." (take 2 ends it at 2.05 s)
const HIT = DROP + 32 * BEAT;       // 508.5: bar 9's downbeat, the last hit: everyone freezes
const END = Math.ceil(HIT + BEAT);  // 523: the monster dances one more beat alone, hard cut
const BAR = (i) => Math.ceil(DROP + 4 * i * BEAT);   // first frame of bar i (cuts land on downbeats)
const CREAK = 32;                   // ~1.07 s: the monster's head creaks round to the camera (SFX in audio_v001.py)
const EVEN = 76;                    // "Even him." (2.53 s = the beat after the drop)

let B = null;
const TAU = Math.PI * 2, HP = Math.PI / 2;
const fr = (x) => x - Math.floor(x), cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const cosb = (b) => 0.5 + 0.5 * Math.cos(TAU * b);                       // 1 on every beat
const pk = (b, d = 4.2, a = 0.2) => { const u = fr(b); return u > 1 - a ? sm((u - (1 - a)) / a) * 0.98 + 0.02 * Math.exp(-d * (1 - a)) : Math.exp(-d * u); };   // a hit ON the beat
const mix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = (a[key] || 0) + ((b[key] || 0) - (a[key] || 0)) * k; return o; };

// the cast (TOWN only: Hex + Mom (Ep05) + Dad (Ep06) + two townspeople + the monster)
const OUT = {
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#5d6470", inner: "#c9552f" }, pants: { base: "#3a3f4c" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#d9893a", inner: "#f4efe4" }, pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
  ginger: { anime: { style: "girl", iris: "#3f7a5a", brow: "#8a3e1c" }, girl: true, freckles: true, skin: "#f1c9a5", shirt: { type: "hoodie", base: "#2f8f6f" }, pants: { base: "#3a3550", denim: true }, shoes: "#f4f4f2", hair: { color: "#b5562a", style: "long" } },
  nana: { anime: { style: "old", iris: "#6a5a4a", brow: "#d0d0d4" }, girl: true, skin: "#e3b08c", shirt: { type: "jacket", base: "#6a3d8f", tee: "#efe6d6" }, pants: { base: "#4a4f5c" }, shoes: "#3a2a20", hair: { color: "#d4d4d8", style: "bob" }, glasses: true },
  lanky: { anime: { style: "man", iris: "#f2f0df", brow: "#5c666d" }, skin: "#6c787f", shirt: { type: "tee", base: "#b3262d", stripe: "#1f6b3a" }, pants: { base: "#2b2d33" }, shoes: "#1f1f24", hair: { color: "#6c787f", style: "short" } },
};
// where everyone dances (x from Main St's centre X, z), all facing +z (the camera side), on the road (y 0.01).
// A staggered crew, solved so that from the wides (camera y 9.5-11, x ~0, z 19-24) and the overhead every face and both feet of
// everyone show between the people in front (scratch search over the 4 wide cameras); neighbours >= 1.3 apart in z where arms out
// (reach 3.6) overlap in x; everyone 2+ inside the curbs and clear of the meters/lamps. 5 dancers + him: a 6th never fit the street.
const FORM = { hex: [0, -4.5], dad: [5.8, -6.5], mom: [-5.6, -9.8], nana: [4.2, -10.9], ginger: [-4.0, -12.2], lanky: [2.6, -26.0] };   // him: x 2.6 keeps both hands over the road (5.2 out at rest; meters at X+-8.9)
const HUMANS = ["hex", "mom", "dad", "ginger", "nana"];
const GROUND = 0.01;
const MH = 16.5, LS = 2.3;   // the monster: 16.5 tall (~3x Hex); the root scale (allow.txt: lanky scaled up)

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const R = {};
  const world = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "world"; m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }

  // Santa hat: white fur brim on the head, a red cone that flops back, a pom-pom (sits ON the hair: brim from y 0.34, above the brows)
  const red = std("#c41e2a", { roughness: 0.78 }), fur = std("#f3efe6", { roughness: 0.98 });
  const santa = (s = 1, tilt = 0) => { const g = new THREE.Group();
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.82, 0.3, 30), fur); brim.position.y = 0.49; g.add(brim);
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 0.58, 28), red); c1.position.y = 0.92; g.add(c1);
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.5, 0.52, 24), red); c2.position.set(0, 1.36, -0.1); c2.rotation.x = -0.42; g.add(c2);
    const c3 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.5, 18), red); c3.position.set(0, 1.62, -0.42); c3.rotation.x = -1.05; g.add(c3);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), fur); pom.position.set(0, 1.66, -0.74); g.add(pom);
    g.scale.setScalar(s); g.rotation.z = tilt; return world(g); };
  for (const k of HUMANS) CH[k].headG.add(santa(1, k === "hex" ? -0.08 : (HUMANS.indexOf(k) % 2 ? 0.07 : -0.05)));

  // ---------- the monster "lanky" = the owner's model: hunched, stick-thin, arms to his shins, a box head on a long neck ----------
  // His blocky body is stripped to the bare joints, moved onto the model's own joints; the model is skinned to them on the CPU every
  // frame (R.skin). The gate checks his invisible proxy boxes (one per bone, around every vertex it moves); the model itself is
  // drawn, never checked (nd "hide" + ndDraw: the depth pass still sees it for the blur and the shading).
  const L = CH.lanky, k = MH / LS, zc = RIG.zc, V3 = THREE.Vector3;
  const JN = { hip: L.hip, waist: L.waist, neck: L.neck, head: L.headG, "L.sh": L.L.sh, "L.el": L.L.el, "L.wr": L.L.wr, "R.sh": L.R.sh, "R.el": L.R.el, "R.wr": L.R.wr,
    "LL.hp": L.LL.hp, "LL.kn": L.LL.kn, "LL.an": L.LL.an, "RL.hp": L.RL.hp, "RL.kn": L.RL.kn, "RL.an": L.RL.an };
  const UP = { waist: "hip", neck: "waist", head: "neck", "L.sh": "waist", "L.el": "L.sh", "L.wr": "L.el", "R.sh": "waist", "R.el": "R.sh", "R.wr": "R.el",
    "LL.hp": "hip", "LL.kn": "LL.hp", "LL.an": "LL.kn", "RL.hp": "hip", "RL.kn": "RL.hp", "RL.an": "RL.kn" };
  const joints = new Set(Object.values(JN));
  for (const j of [L.root, ...joints]) for (const c of [...j.children]) if (!joints.has(c)) j.remove(c);   // no blocky parts left
  const at = (n) => new V3(RIG.joints[n][0] * k, RIG.joints[n][1] * k, (RIG.joints[n][2] - zc) * k);       // GLB units -> the rig's
  for (const [n, o] of Object.entries(JN)) o.position.copy(UP[n] ? at(n).sub(at(UP[n])) : at(n));
  const HY = L.hip.position.y, HZ = L.hip.position.z, pose0 = L.pose;
  L.pose = (p) => { pose0(p); L.hip.position.y += HY - 2; L.hip.position.z = HZ; };   // his hip sits at the model's (H.feet grounds his soles)
  L.setFace = () => {};   // his face is the model's own: it never changes
  const ghost = new THREE.MeshBasicMaterial({ visible: false });
  for (const q of RIG.proxies) {   // the head's box goes first: the gate reads the face from the head joint's first mesh
    const m = new THREE.Mesh(new THREE.BoxGeometry(q.s[0] * k, q.s[1] * k, q.s[2] * k), ghost), j = RIG.joints[q.bone];
    m.position.set((q.c[0] - j[0]) * k, (q.c[1] - j[1]) * k, (q.c[2] - j[2]) * k);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V3(...q.ax[0]), new V3(...q.ax[1]), new V3(...q.ax[2])));
    m.userData.nd = "skip"; m.userData.proxy = q.bone; JN[q.bone].add(m);
  }
  // his hat, fitted to the measured crown by monster_skin.py (RIG.hat: a taller fur cuff that grips the dome all round)
  const HF = RIG.hat, hat = santa(HF.s, HF.rz); hat.children[0].scale.y = HF.cuffY; hat.children[0].position.y = HF.cuffAt;
  hat.position.set(HF.x, HF.y, HF.z); hat.rotation.x = HF.rx; L.headG.add(hat);
  L.root.scale.setScalar(LS); L.pose({}); L.root.updateMatrixWorld(true);
  // the model: rest positions in the rig's units; bone matrices relative to the root, against the rest pose
  let src = null; GLB.scene.traverse((o) => { if (o.isMesh) src = o; });
  const n = src.geometry.attributes.position.count, pa = src.geometry.attributes.position.array, na = src.geometry.attributes.normal.array;
  const P0 = new Float32Array(n * 3), N0 = new Float32Array(na), BI = SKIN.subarray(0, 4 * n), BW = SKIN.subarray(4 * n, 8 * n);
  for (let i = 0; i < n; i++) { P0[3 * i] = pa[3 * i] * k; P0[3 * i + 1] = pa[3 * i + 1] * k; P0[3 * i + 2] = (pa[3 * i + 2] - zc) * k; }
  const mg = new THREE.BufferGeometry(); mg.setIndex(src.geometry.index); mg.setAttribute("uv", src.geometry.attributes.uv);
  const gp = new THREE.BufferAttribute(new Float32Array(P0), 3), gn = new THREE.BufferAttribute(new Float32Array(N0), 3);
  gp.setUsage(THREE.DynamicDrawUsage); gn.setUsage(THREE.DynamicDrawUsage); mg.setAttribute("position", gp); mg.setAttribute("normal", gn);
  const skinM = src.material; skinM.metalness = 0; skinM.roughness = 1.45; skinM.color.setScalar(1.35);   // matte charcoal (the texture is part metal + glossy: bronze under the warm street lights)
  const gm = new THREE.Mesh(mg, skinM); gm.matrixAutoUpdate = false; gm.frustumCulled = false; gm.castShadow = gm.receiveShadow = true;
  gm.userData.nd = "hide"; gm.userData.ndDraw = true; gm.userData.name = "lanky"; scene.add(gm); R.gm = gm;
  const BL = RIG.bones.map((b) => JN[b]), rootInv = new THREE.Matrix4(), tmp = new THREE.Matrix4(), M = new Float32Array(12 * BL.length);
  const rest = BL.map((o) => new THREE.Matrix4().multiplyMatrices(rootInv.copy(L.root.matrixWorld).invert(), o.matrixWorld).invert());
  R.skin = () => {   // call after he is posed + grounded
    gm.visible = L.root.visible; if (!gm.visible) return;
    L.root.updateMatrixWorld(true); rootInv.copy(L.root.matrixWorld).invert();
    BL.forEach((o, j) => { const e = tmp.multiplyMatrices(rootInv, o.matrixWorld).multiply(rest[j]).elements; M.set([e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10], e[12], e[13], e[14]], 12 * j); });
    const pp = gp.array, nn = gn.array;
    for (let i = 0, i3 = 0, i4 = 0; i < n; i++, i3 += 3, i4 += 4) {
      const x = P0[i3], y = P0[i3 + 1], z = P0[i3 + 2], a = N0[i3], b = N0[i3 + 1], c = N0[i3 + 2];
      let X = 0, Y = 0, Z = 0, A = 0, Bq = 0, C = 0;
      for (let q = 0; q < 4; q++) { const wq = BW[i4 + q]; if (!wq) continue; const m = 12 * BI[i4 + q], w = wq / 255;
        X += w * (M[m] * x + M[m + 3] * y + M[m + 6] * z + M[m + 9]); Y += w * (M[m + 1] * x + M[m + 4] * y + M[m + 7] * z + M[m + 10]); Z += w * (M[m + 2] * x + M[m + 5] * y + M[m + 8] * z + M[m + 11]);
        A += w * (M[m] * a + M[m + 3] * b + M[m + 6] * c); Bq += w * (M[m + 1] * a + M[m + 4] * b + M[m + 7] * c); C += w * (M[m + 2] * a + M[m + 5] * b + M[m + 8] * c); }
      const l = Math.hypot(A, Bq, C) || 1; pp[i3] = X; pp[i3 + 1] = Y; pp[i3 + 2] = Z; nn[i3] = A / l; nn[i3 + 1] = Bq / l; nn[i3 + 2] = C / l; }
    gp.needsUpdate = gn.needsUpdate = true; gm.matrix.copy(L.root.matrixWorld); gm.matrixWorldNeedsUpdate = true; };

  // falling snow (episode only, not a prop: Points are never checked as solids); flakes near the lens are parked away (no blobs)
  const NS = 2600, pos = new Float32Array(NS * 3), seed = [];
  let s = 12345; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < NS; i++) seed.push([rnd() * 56 - 28, rnd() * 30, rnd() * 80 - 58, 1.1 + rnd() * 1.1, rnd() * TAU]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const flake = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.45, "rgba(255,255,255,0.75)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  R.snow = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.1, map: flake, transparent: true, depthWrite: false, color: 0xf4f8ff, sizeAttenuation: true }));
  R.snow.frustumCulled = false; R.snow.userData.nd = "skip"; scene.add(R.snow);
  R.snowAt = (f, X, cam) => {
    const t = f / 30;
    for (let i = 0; i < NS; i++) { const [x0, y0, z0, v, ph] = seed[i];
      let x = X + x0 + 0.5 * Math.sin(0.7 * t + ph), y = ((y0 - v * t) % 30 + 30) % 30, z = z0 + 0.35 * Math.cos(0.55 * t + ph);
      if (cam && Math.hypot(x - cam[0], y - cam[1], z - cam[2]) < 3.2) y = -60;
      pos[3 * i] = x; pos[3 * i + 1] = y; pos[3 * i + 2] = z; }
    geo.attributes.position.needsUpdate = true; };
  return R;
}

// ---------- the dance (b = beats since the drop) ----------
const FREEZE = { shLZ: -2.35, shLX: -0.25, elL: -0.15, shRZ: -0.3, shRX: -0.7, elR: -1.3, waistY: 0.18, waistX: 0.04, neckZ: -0.1, neckY: 0.08,
  hipLZ: -0.1, hipLX: -0.22, knL: 0.4, anL: -0.18, knR: 0.12, hipRX: -0.04, anR: -0.08, sway: -0.12 };
const legs = (k) => ({ knL: k, knR: k, hipLX: -k / 2, hipRX: -k / 2, anL: -k / 2, anR: -k / 2 });   // knee dip, feet flat
function pump(b) {   // move 1 (bars 1-2): bounce + fist pump on every beat
  const up = pk(b), d = cosb(b);
  return { ...legs(0.12 + 0.34 * d), shLX: -(0.95 + 1.6 * up), shRX: -(0.95 + 1.6 * up), shLZ: -0.3, shRZ: 0.3, elL: -(1.75 - 1.35 * up), elR: -(1.75 - 1.35 * up),
    waistY: 0.16 * Math.cos(Math.PI * b), neckX: 0.1 * d - 0.04, neckZ: 0.07 * Math.sin(Math.PI * b) };
}
function stepClap(q) {   // move 2 (bars 3-4): step out on 1 + 3, clap in front on 2 + 4, the side flips every 2 beats
  const side = Math.floor(q / 2) % 2 ? 1 : -1, c = 0.5 - 0.5 * Math.cos(Math.PI * q), o = 1 - c;
  return { sway: 0.3 * side * o, hipLZ: -0.2 * o, hipRZ: 0.2 * o, ...legs(0.14 + 0.16 * o),
    shLZ: -1.2 * o + 0.85 * c, shRZ: 1.2 * o - 0.85 * c, shLX: -0.15 - 1.4 * c, shRX: -0.15 - 1.4 * c, elL: -0.25, elR: -0.25,
    neckZ: -0.1 * side * o, waistY: 0.1 * side * o };
}
function wave(q) {   // move 3 (bars 5-6): arms out, a wave rolls from the left hand to the right one every 2 beats
  const w = Math.PI * q, ph = (i) => Math.sin(w - i * 0.9);
  return { shLX: -HP, shRX: -HP, shLZ: -HP, shRZ: HP, shLY: 0.3 * ph(2), shRY: -0.3 * ph(3), elL: -0.55 * ph(1), elR: -0.55 * ph(4), wrL: -0.6 * ph(0), wrR: -0.6 * ph(5),
    sway: 0.16 * Math.sin(w - 2.25), neckZ: 0.1 * Math.sin(w - 2.25), ...legs(0.1 + 0.18 * cosb(q)) };
}
const ROBOT = [
  { elL: -HP, elR: -HP, neckY: 0.5, waistY: 0.22, sway: 0.1 },
  { shLZ: -HP, elL: -HP, elR: -HP, neckY: 0, waistY: 0, sway: 0 },
  { elL: -HP, elR: -HP, neckY: -0.5, waistY: -0.22, sway: -0.1 },
  { shRZ: HP, elL: -HP, elR: -HP, neckY: 0, waistY: 0, sway: 0 },
];
function robot(q) {   // move 4 (bars 7-8): a new stiff pose on every beat, snapped in 0.16 beats, then held
  const i = Math.floor(q), k = sm(fr(q) / 0.16), a = ROBOT[((i - 1) % 4 + 4) % 4], b = ROBOT[i % 4];
  return { ...mix(a, b, k), ...legs(0.06) };
}
function dance(b) {
  if (b < 8) return pump(b);
  if (b < 16) return stepClap(b - 8);
  if (b < 24) return wave(b - 16);
  return robot(b - 24);
}
// ---------- his dance: the same four moves, his way (arms 14 long from shoulders at 15, the head out front on its neck) ----------
// (neckX > 0 drops his head: the neck is horizontal; L = his arm on the -x side)
function mPendulum(b) {   // bars 1-2: the hunched bob, the arms swing like pendulums (an end on every beat), the head pecks on the beat
  const sw = Math.cos(Math.PI * b), up = pk(b), d = cosb(b);
  return { ...legs(0.08 + 0.2 * d), waistX: 0.05 * up, waistY: 0.07 * sw, shLX: -0.42 * sw, shRX: 0.42 * sw, shLZ: 0.04, shRZ: -0.04,
    elL: -0.2 - 0.3 * Math.max(0, sw), elR: -0.2 - 0.3 * Math.max(0, -sw), wrL: -0.15, wrR: -0.15, neckX: 0.32 * up - 0.12, neckZ: 0.16 * sw, neckY: 0.08 * sw };
}
function mClap(q) {   // bars 3-4: a slow side step on 1 + 3, the long arms swing in and clap low in front on 2 + 4
  const side = Math.floor(q / 2) % 2 ? 1 : -1, c = 0.5 - 0.5 * Math.cos(Math.PI * q), o = 1 - c;
  return { sway: 0.15 * side * o, hipLZ: -0.1 * o, hipRZ: 0.1 * o, ...legs(0.1 + 0.14 * o),   // the step stays small: his right hand hangs 0.7 inside the meters
    shLX: -0.8 * c + 0.15 * o, shRX: -0.8 * c + 0.15 * o, shLZ: 0.3 * c, shRZ: -0.3 * c, elL: -0.7 * c - 0.1, elR: -0.7 * c - 0.1,
    wrL: -0.3 * c, wrR: -0.3 * c, neckX: 0.3 * c - 0.05, neckZ: -0.2 * side * o, waistY: 0.06 * side * o };
}
function mWave(q) {   // bars 5-6: the arms reach out over the crowd (high: above the hats and the string lights), a wave rolls through elbows + wrists
  const w = Math.PI * q, ph = (i) => Math.sin(w - i * 0.9);
  return { shLX: -1.4 + 0.12 * ph(0), shRX: -1.4 + 0.12 * ph(3), shLZ: -0.1, shRZ: 0.1, elL: -0.3 - 0.35 * ph(1), elR: -0.3 - 0.35 * ph(4),
    wrL: -0.5 * ph(2), wrR: -0.5 * ph(5), sway: 0.12 * Math.sin(w - 2.25), neckZ: 0.22 * Math.sin(w - 2.25), neckX: 0.1, ...legs(0.08 + 0.16 * cosb(q)) };
}
const MROBOT = [   // bars 7-8: a stiff new pose on every beat
  { shLX: -0.3, shRX: -0.3, elL: -1.3, elR: -1.3, neckY: 0.55, waistY: 0.12, sway: 0.08 },
  { shLX: -1.7, shLZ: 0.1, elL: -0.25, shRX: -0.3, elR: -1.3, neckZ: 0.3 },
  { shLX: -0.3, shRX: -0.3, elL: -1.3, elR: -1.3, neckY: -0.55, waistY: -0.12, sway: -0.08 },
  { shRX: -1.7, shRZ: -0.1, elR: -0.25, shLX: -0.3, elL: -1.3, neckZ: -0.3 },
];
function mRobot(q) { const i = Math.floor(q), k = sm(fr(q) / 0.16), a = MROBOT[((i - 1) % 4 + 4) % 4], b = MROBOT[i % 4]; return { ...mix(a, b, k), ...legs(0.06), neckX: 0.05 }; }
function monster(b) { if (b < 8) return mPendulum(b); if (b < 16) return mClap(b - 8); if (b < 24) return mWave(b - 16); return mRobot(b - 24); }
const MFREEZE = { shLX: -0.2, shRX: -0.1, elL: -0.35, elR: -0.25, wrL: -0.2, wrR: -0.2, ...{ knL: 0.12, knR: 0.12, hipLX: -0.06, hipRX: -0.06, anL: -0.06, anR: -0.06 } };
const MEXTRA = { ...MROBOT[1], neckZ: 0.6, neckY: -0.3, neckX: 0.15 };   // after the last hit: his one more move (the arm snaps up, the head cocks)

export function shot(f, A) {
  if (f >= END) { if (B) B.gm.visible = false; return endEp(A); }
  const { CH, placeChar } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, X = H.X;
  H.night([X, 0, -10]);
  S.center = [X + 1, 0, -11]; S.shadowR = 26;
  const b = (f - DROP) / BEAT;   // beats since the drop (< 0 = frozen, before the music)
  // close shots keep only who they frame (a cheat: the others stand just outside the frame there, their edges would be cut or hidden):
  // the two close-ups of Hex = Hex + the monster, Mom's = Mom alone, Dad's = Dad + the monster
  const OFF = f < DROP || (f >= BAR(5) && f < BAR(6)) ? ["mom", "dad", "ginger", "nana"] : f >= BAR(1) && f < BAR(2) ? (f < BAR(1) + 2 * BEAT ? ["ginger"] : ["nana"]) : [];

  // everyone, every frame: frozen in the paused-emote pose before the drop, dancing on the beat after it, frozen again on the last hit
  const each = (k, i) => {
    const [x, z] = FORM[k], big = k === "lanky";
    if (OFF.includes(k)) { CH[k].root.visible = false; return; }
    CH[k].root.visible = true;
    let p;
    if (big) {   // he never freezes with them: the head creaks round to the camera before the drop, he dances on, one more move after the hit
      if (b < 0) { const turn = sm((f - CREAK) / 16); p = { ...MFREEZE, neckY: 0.3 - 0.12 * turn, neckZ: 0.06 + 0.42 * turn, neckX: 0.04 + 0.1 * turn }; }   // frame 0: looking at us, right of the hook text; the creak = his head cocks
      else if (f >= HIT) p = { ...mix(monster(Math.min(b, 32.4)), MEXTRA, sm((b - 32.5) / 0.16)), ...legs(0.06) };
      else p = monster(b);
    } else if (b < 0) p = FREEZE;
    else if (f >= HIT) p = mix(dance(Math.min(b, 31.999)), FREEZE, sm((f - HIT) / 2.5));
    else p = dance(b + 0.012 * i);   // tiny offsets read as a crowd; he is perfectly on the beat
    const face = big ? "grin" : b < 0 || f >= HIT ? "grin" : ["grin", "laugh", "grin", "smile"][(Math.floor(b / 2) + i) % 4];
    placeChar(CH[k], [X + x, GROUND, z], 0, p, face, b < 0 || f >= HIT || big ? 0 : H.blink(7 * i + 3));
    H.feet(CH[k], GROUND);
  };
  HUMANS.forEach(each); each("lanky", 9); B.skin();

  // ---------- shots (cuts on the downbeats; style 2: every shot moves) ----------
  if (f < DROP) {            // 1 FRAME 0: everyone frozen mid-dance in Santa hats, Hex low in front (big grin), the monster towering behind him
    H.move(0, DROP - 1, [X + 1.8, 1.2, 7.0], [X + 0.04, 7.0, -12], 38, { push: 0.03, drift: -0.2, rise: 0.25 });   // a long lens from low down: his legs run the whole frame, his face right of the hook text
    H.hook([["NOBODY", "#ffffff"], ["INVITED HIM", "#ff3b30"]]);
  } else if (f < EVEN) {     // 2 the drop: the whole street bursts into move 1 (the wide, a fast push)
    H.move(DROP, EVEN - 1, [X + 0.2, 11.0, 19], [X + 0.8, 4.6, -10], 56, { push: 0.1, drift: 0.4 });
  } else if (f < BAR(1)) {   // 3 "Even him.": the crane rises to his face (the box head out on its neck, 15 up), the arms swinging below
    H.move(EVEN, BAR(1) - 1, [X + 2.0, 9.0, -2.5], [X + 2.4, 14.6, -19.6], 30, { push: 0.1, rise: 0.6, drift: 0.3 });   // a long lens over the crowd: his face big, his shoulders still in frame
    H.mood("fear");   // the reveal: dark and cold on him (the dance shots are "night")
  } else if (f < BAR(1) + 2 * BEAT) {   // 4a Mom (a longer lens from the front)
    H.move(BAR(1), Math.ceil(BAR(1) + 2 * BEAT) - 1, [X - 4.0, 4.6, 3.0], [X - 5.2, 5.0, -9.8], 34, { push: 0.08, drift: -0.4 });
  } else if (f < BAR(2)) {   // 4b Dad, the monster dancing over his shoulder
    H.move(Math.ceil(BAR(1) + 2 * BEAT), BAR(2) - 1, [X + 6.2, 4.2, 1.8], [X + 5.0, 6.0, -7.5], 56, { push: 0.06, drift: 0.3 });   // from just right of Dad: he towers over Dad's left shoulder
  } else if (f < BAR(3)) {   // 5 move 2 straight down from above: a ring of Santa hats, his head the biggest, the snow falling past the lens
    H.move(BAR(2), BAR(3) - 1, [X + 0.5, 44, -9.0], [X + 0.5, 0, -18.5], 52, { push: 0.05, drift: 0.8 });
  } else if (f < BAR(4)) {   // 6 the monster alone, full body, low from the west sidewalk (3/4: the hunch, the neck, the clap with arms far too long)
    H.move(BAR(3), BAR(4) - 1, [X - 16.0, 2.0, -18.5], [X + 2.0, 8.6, -20.4], 72, { push: 0.06, drift: 0.5 });   // between the meters at z -14 / -36 and the lamp at -26
  } else if (f < BAR(5)) {   // 7 move 3, the monster's moment: the low wide, his arms wave over the whole street
    H.move(BAR(4), BAR(5) - 1, [X + 1.0, 9.5, 24], [X + 2.2, 9.8, -16], 58, { push: 0.08, drift: 0.8 });
  } else if (f < BAR(6)) {   // 8 Hex close, the monster waving behind him (the camera slides right: he stays clear of Hex's hat)
    H.move(BAR(5), BAR(6) - 1, [X + 1.4, 3.4, 3.4], [X + 0.1, 7.6, -12], 54, { push: 0.06, drift: 0.5 });
  } else if (f < BAR(7)) {   // 9 move 4, the robot: Mom + the two neighbours behind her, in sync
    H.move(BAR(6), BAR(7) - 1, [X - 2.0, 3.4, 3.0], [X - 5.8, 4.3, -12], 50, { push: 0.08, drift: -0.5 });   // his head stays out past the top-right corner (only his raised claw comes in)
  } else {                   // 10 the last wide: the robot, the last hit (everyone freezes), he keeps going. Hard cut -> frame 0
    H.move(BAR(7), END - 1, [X - 0.6, 11.0, 20], [X + 1.0, 5.4, -10], 56, { push: 0.07, drift: -0.6 });
  }
  if (!(f >= EVEN && f < BAR(1))) H.mood("night");
  B.snowAt(f, X, S.cam && S.cam.pos);
  return S;
}
