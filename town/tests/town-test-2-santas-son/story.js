// TOWN-TEST 2 "Sorry About My Son" (owner's pick, 12 Dec 2026): a 17-foot monster grabs Dad to eat him; Santa crash-lands, pulls the
// monster down by the ear: it's his son. He never ate the dads; his own dad works every Christmas, so he borrows one to dance with.
// script.md = the beat sheet. Music = TEST 1's song from its DROP at frame 0 (bars 1-5), the breakdown (bars 6-9), drop 2 (bar 10), hard cut.
// Cast: Hex, Mom, Dad (TEST 1), the monster (the owner's monster.glb on the blocky rig, TEST 1's skin code), Santa (the owner's STL,
// santa_prep.py -> santa.bin: rigid parts on the rig's joints), 20 dads, reindeer.glb + sleigh.glb (CC BY 4.0, credits in post.md).
// 🔴 rules: engine/template/story.js header + hq/MISTAKES.md. Main St: road y 0.01 (X-8..X+8), sidewalks y 0.5, lamps X-9.5 z -26/4/34, X+9.5 z -40/-10/26.
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";

const DBGON = false;   // dev only: logs positions (turn off before the stills)
const GL = new GLTFLoader();
const [GLB, RIG, SKIN, SLEIGH, DEER, SJ, SBIN] = await Promise.all([GL.loadAsync("/ep/monster.glb"), fetch("/ep/monster_rig.json").then((r) => r.json()),
  fetch("/ep/monster_skin.bin").then((r) => r.arrayBuffer()).then((b) => new Uint8Array(b)), GL.loadAsync("/ep/sleigh.glb"), GL.loadAsync("/ep/reindeer.glb"),
  fetch("/ep/santa.json").then((r) => r.json()), fetch("/ep/santa.bin").then((r) => r.arrayBuffer())]);

// ---------- the beat grid (129 BPM, the drop at frame 0) ----------
const BEAT = 1800 / 129;                      // 13.953 frames
const BARF = 4 * BEAT;                        // 55.81 frames
const BAR = (i) => Math.ceil(i * BARF);       // first frame of bar i+1 (i = 0..10): 0 56 112 168 224 280 335 391 447 503 559
const HIT = 10 * BARF;                        // 558.1: drop 2's next downbeat = the last hit
export const END = Math.ceil(HIT) + 8;        // 567: hard cut 0.26 s after the hit (loops to the grab)
const HALF = (i) => Math.ceil(i * BARF + 2 * BEAT);   // the half bar (2 beats in)

let B = null;
const TAU = Math.PI * 2, HP = Math.PI / 2;
const fr = (x) => x - Math.floor(x), cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const cosb = (b) => 0.5 + 0.5 * Math.cos(TAU * b);
const pk = (b, d = 4.2, a = 0.2) => { const u = fr(b); return u > 1 - a ? sm((u - (1 - a)) / a) * 0.98 + 0.02 * Math.exp(-d * (1 - a)) : Math.exp(-d * u); };
const mix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = (a[key] || 0) + ((b[key] || 0) - (a[key] || 0)) * k; return o; };

// ---------- the cast ----------
const OUT = {
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#5d6470", inner: "#c9552f" }, pants: { base: "#3a3f4c" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#d9893a", inner: "#f4efe4" }, pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
  lanky: { anime: { style: "man", iris: "#f2f0df", brow: "#5c666d" }, skin: "#6c787f", shirt: { type: "tee", base: "#b3262d", stripe: "#1f6b3a" }, pants: { base: "#2b2d33" }, shoes: "#1f1f24", hair: { color: "#6c787f", style: "short" } },
  santa: { anime: { style: "old" }, skin: "#f1c49e", shirt: { type: "tee", base: "#c8252c", stripe: "#c8252c" }, pants: { base: "#c8252c" }, shoes: "#4e4e56", hair: { color: "#f4f1ea", style: "short" } },
};
// 20 dads from past years: winter clothes in the story's palette (reds, greens, creams, navy), every one in a Santa hat
const SKINS = ["#e2b48e", "#c98d5e", "#8d5a3b", "#f0c8a8", "#d6a27a", "#e9c19c", "#a8704a"];
const TOPS = [["cardigan", "#2f6b4a", "#f2ead8"], ["hoodie", "#8c2f2f"], ["jacket", "#2c3550", "#e8e2d4"], ["cardigan", "#b8863e", "#f4efe4"], ["hoodie", "#3d6b8a"],
  ["jacket", "#5a3a2a", "#d8d0c0"], ["cardigan", "#7a2430", "#efe6d6"], ["hoodie", "#4a5a3a"], ["jacket", "#9a3a2a", "#f0e8d8"], ["cardigan", "#3a4a6a", "#e8e0d0"]];
const HAIRS = [["#2a2420", "neat"], ["#5a3a24", "short"], ["#9a9aa2", "short"], ["#1c1a22", "curly"], ["#7a5a3a", "neat"], ["#c9ccd2", "short"]];
const DADS = [];
for (let i = 0; i < 8; i++) {
  const t = TOPS[i % TOPS.length], h = HAIRS[(i * 7) % HAIRS.length];
  DADS.push({ anime: { style: "man", iris: ["#5a3a24", "#3a6a9a", "#4a6a5a"][i % 3], brow: h[0] }, skin: SKINS[(i * 3) % SKINS.length], belly: i % 3 !== 1,
    shirt: t[0] === "jacket" ? { type: "jacket", base: t[1], tee: t[2] } : t[0] === "cardigan" ? { type: "cardigan", base: t[1], inner: t[2] } : { type: "hoodie", base: t[1] },
    pants: { base: ["#3a3f4c", "#2c3550", "#4a4038", "#3a3a40"][i % 4], denim: i % 2 === 0 }, shoes: ["#3a2a20", "#1c1c22", "#6b4a33"][i % 3],
    hair: { color: h[0], style: h[1] }, glasses: i % 5 === 2, mustache: i % 4 === 1 ? h[0] : undefined, stubble: i % 4 === 3 ? h[0] : undefined });
}
const DK = DADS.map((_, i) => "d" + i);
const GROUND = 0.01;
const MH = 16.5, LS = 2.3;   // the monster: 16.5 tall, root scale 2.3 (allow.txt: lanky scaled up)
const SK = 3.26;             // Santa: STL units -> world (1.90 tall -> 6.2 with the hat; Dad is ~5.5)

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const R = {};
  const V3 = THREE.Vector3;
  const world = (o) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = "world"; m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  for (const k of ["dad", "mom", "lanky", "santa"]) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  DADS.forEach((o, i) => { CH[DK[i]] = makeChar(o); CH[DK[i]].root.visible = false; scene.add(CH[DK[i]].root); });

  // Santa hat (TEST 1): fur brim on the head, a red cone that flops back, a pom-pom
  const red = std("#c41e2a", { roughness: 0.78 }), fur = std("#f3efe6", { roughness: 0.98 });
  const santaHat = (s = 1, tilt = 0) => { const g = new THREE.Group();
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.82, 0.3, 30), fur); brim.position.y = 0.49; g.add(brim);
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 0.58, 28), red); c1.position.y = 0.92; g.add(c1);
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.5, 0.52, 24), red); c2.position.set(0, 1.36, -0.1); c2.rotation.x = -0.42; g.add(c2);
    const c3 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.5, 18), red); c3.position.set(0, 1.62, -0.42); c3.rotation.x = -1.05; g.add(c3);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), fur); pom.position.set(0, 1.66, -0.74); g.add(pom);
    g.scale.setScalar(s); g.rotation.z = tilt; return world(g); };
  CH.mom.headG.add(santaHat(1, 0.07));
  DK.forEach((k, i) => CH[k].headG.add(santaHat(1, i % 2 ? 0.08 : -0.06)));

  // ---------- the monster (TEST 1's build: the owner's model skinned on the CPU onto the blocky joints; the gate checks its proxy boxes) ----------
  const L = CH.lanky, k = MH / LS, zc = RIG.zc;
  const JN = { hip: L.hip, waist: L.waist, neck: L.neck, head: L.headG, "L.sh": L.L.sh, "L.el": L.L.el, "L.wr": L.L.wr, "R.sh": L.R.sh, "R.el": L.R.el, "R.wr": L.R.wr,
    "LL.hp": L.LL.hp, "LL.kn": L.LL.kn, "LL.an": L.LL.an, "RL.hp": L.RL.hp, "RL.kn": L.RL.kn, "RL.an": L.RL.an };
  const UP = { waist: "hip", neck: "waist", head: "neck", "L.sh": "waist", "L.el": "L.sh", "L.wr": "L.el", "R.sh": "waist", "R.el": "R.sh", "R.wr": "R.el",
    "LL.hp": "hip", "LL.kn": "LL.hp", "LL.an": "LL.kn", "RL.hp": "hip", "RL.kn": "RL.hp", "RL.an": "RL.kn" };
  const joints = new Set(Object.values(JN));
  for (const j of [L.root, ...joints]) for (const c of [...j.children]) if (!joints.has(c)) j.remove(c);
  const at = (n) => new V3(RIG.joints[n][0] * k, RIG.joints[n][1] * k, (RIG.joints[n][2] - zc) * k);
  for (const [n, o] of Object.entries(JN)) o.position.copy(UP[n] ? at(n).sub(at(UP[n])) : at(n));
  const HY = L.hip.position.y, HZ = L.hip.position.z, pose0 = L.pose;
  L.pose = (p) => { pose0(p); L.hip.position.y += HY - 2; L.hip.position.z = HZ; };
  L.setFace = () => {};
  const ghost = new THREE.MeshBasicMaterial({ visible: false });
  for (const q of RIG.proxies) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(q.s[0] * k, q.s[1] * k, q.s[2] * k), ghost), j = RIG.joints[q.bone];
    m.position.set((q.c[0] - j[0]) * k, (q.c[1] - j[1]) * k, (q.c[2] - j[2]) * k);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V3(...q.ax[0]), new V3(...q.ax[1]), new V3(...q.ax[2])));
    m.userData.nd = "skip"; m.userData.proxy = q.bone; JN[q.bone].add(m);
    if (q.bone === "head") R.headBox = { c: m.position.clone(), s: [q.s[0] * k, q.s[1] * k, q.s[2] * k] };
  }
  const HF = RIG.hat, hat = santaHat(HF.s, HF.rz); hat.children[0].scale.y = HF.cuffY; hat.children[0].position.y = HF.cuffAt;
  hat.position.set(HF.x, HF.y, HF.z); hat.rotation.x = HF.rx; L.headG.add(hat);
  // the tongue (the lick, bar 5): a pink capsule out of his mouth, grown along +z of the head
  const tongueM = std("#ff7f9e", { roughness: 0.3, emissive: "#ff5f86", emissiveIntensity: 0.15 });
  R.tongue = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 1, 6, 14), tongueM); R.tongue.rotation.x = HP; R.tongue.visible = false;
  R.tongue.userData.nd = "world"; L.headG.add(R.tongue);
  // his tears (bar 9): two wet drops at the bottom of his eyes + a drip running down
  const tearM = new THREE.MeshStandardMaterial({ color: "#bfe6ff", roughness: 0.05, metalness: 0, emissive: "#6ab8ff", emissiveIntensity: 0.25, transparent: true, opacity: 0.92 });
  R.tears = [0, 1, 2, 3].map(() => { const t = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), tearM); t.visible = false; t.userData.nd = "skip"; L.headG.add(t); return t; });
  L.root.scale.setScalar(LS); L.pose({}); L.root.updateMatrixWorld(true);
  let src = null; GLB.scene.traverse((o) => { if (o.isMesh) src = o; });
  const n = src.geometry.attributes.position.count, pa = src.geometry.attributes.position.array, na = src.geometry.attributes.normal.array;
  const P0 = new Float32Array(n * 3), N0 = new Float32Array(na), BI = SKIN.subarray(0, 4 * n), BW = SKIN.subarray(4 * n, 8 * n);
  for (let i = 0; i < n; i++) { P0[3 * i] = pa[3 * i] * k; P0[3 * i + 1] = pa[3 * i + 1] * k; P0[3 * i + 2] = (pa[3 * i + 2] - zc) * k; }
  const mg = new THREE.BufferGeometry(); mg.setIndex(src.geometry.index); mg.setAttribute("uv", src.geometry.attributes.uv);
  const gp = new THREE.BufferAttribute(new Float32Array(P0), 3), gn = new THREE.BufferAttribute(new Float32Array(N0), 3);
  gp.setUsage(THREE.DynamicDrawUsage); gn.setUsage(THREE.DynamicDrawUsage); mg.setAttribute("position", gp); mg.setAttribute("normal", gn);
  const skinM = src.material; skinM.metalness = 0; skinM.roughness = 1.45; skinM.color.setScalar(1.35);
  const gm = new THREE.Mesh(mg, skinM); gm.matrixAutoUpdate = false; gm.frustumCulled = false; gm.castShadow = gm.receiveShadow = true;
  gm.userData.nd = "hide"; gm.userData.ndDraw = true; gm.userData.name = "lanky"; scene.add(gm); R.gm = gm;
  const BL = RIG.bones.map((b) => JN[b]), rootInv = new THREE.Matrix4(), tmp = new THREE.Matrix4(), M = new Float32Array(12 * BL.length);
  const rest = BL.map((o) => new THREE.Matrix4().multiplyMatrices(rootInv.copy(L.root.matrixWorld).invert(), o.matrixWorld).invert());
  R.skin = () => {
    gm.visible = L.root.visible; if (!gm.visible) return;
    L.root.updateMatrixWorld(true); rootInv.copy(L.root.matrixWorld).invert();
    BL.forEach((o, j) => { const e = tmp.multiplyMatrices(rootInv, o.matrixWorld).multiply(rest[j]).elements; M.set([e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10], e[12], e[13], e[14]], 12 * j); });
    const pp = gp.array, nn = gn.array;
    for (let i = 0, i3 = 0, i4 = 0; i < n; i++, i3 += 3, i4 += 4) {
      const x = P0[i3], y = P0[i3 + 1], z = P0[i3 + 2], a = N0[i3], b = N0[i3 + 1], c = N0[i3 + 2];
      let X = 0, Y = 0, Z = 0, Aq = 0, Bq = 0, C = 0;
      for (let q = 0; q < 4; q++) { const wq = BW[i4 + q]; if (!wq) continue; const m = 12 * BI[i4 + q], w = wq / 255;
        X += w * (M[m] * x + M[m + 3] * y + M[m + 6] * z + M[m + 9]); Y += w * (M[m + 1] * x + M[m + 4] * y + M[m + 7] * z + M[m + 10]); Z += w * (M[m + 2] * x + M[m + 5] * y + M[m + 8] * z + M[m + 11]);
        Aq += w * (M[m] * a + M[m + 3] * b + M[m + 6] * c); Bq += w * (M[m + 1] * a + M[m + 4] * b + M[m + 7] * c); C += w * (M[m + 2] * a + M[m + 5] * b + M[m + 8] * c); }
      const l = Math.hypot(Aq, Bq, C) || 1; pp[i3] = X; pp[i3 + 1] = Y; pp[i3 + 2] = Z; nn[i3] = Aq / l; nn[i3 + 1] = Bq / l; nn[i3 + 2] = C / l; }
    gp.needsUpdate = gn.needsUpdate = true; gm.matrix.copy(L.root.matrixWorld); gm.matrixWorldNeedsUpdate = true; };
  // where his right hand grips (the palm), in the R.wr joint's frame
  R.grip = (side = "R") => L[side].wr.localToWorld(new V3(0, -0.95, 0.25));

  // ---------- Santa = the owner's STL (santa_prep.py): rigid parts hung on the rig's joints (no bending: the blocky look of the photo) ----------
  // STL axes -> rig: x -> x, z (up) -> y, -y (his front) -> +z.  Joints sit on the measured pivots.
  const S0 = CH.santa, sj = new Set([S0.hip, S0.waist, S0.neck, S0.headG, S0.L.sh, S0.L.el, S0.L.wr, S0.R.sh, S0.R.el, S0.R.wr, S0.LL.hp, S0.LL.kn, S0.LL.an, S0.RL.hp, S0.RL.kn, S0.RL.an]);
  for (const j of [S0.root, ...sj]) for (const c of [...j.children]) if (!sj.has(c)) j.remove(c);
  const PV = SJ.pivots, rig = (p) => new V3(p[0] * SK, (p[2] + 0.95) * SK, -p[1] * SK);
  const hipW = rig(PV.legL).setX(0), shL = rig(PV.armL), shR = rig(PV.armR), neckW = rig(PV.head), lgL = rig(PV.legL), lgR = rig(PV.legR);
  const SHY = hipW.y;
  S0.waist.position.set(0, 0, 0); S0.neck.position.copy(neckW).sub(hipW); S0.headG.position.set(0, 0, 0);
  S0.L.sh.position.copy(shL).sub(hipW); S0.R.sh.position.copy(shR).sub(hipW);
  const ARMD = 0.685 * SK, LEGD = 0.46 * SK;   // shoulder -> the mitten's middle; hip -> the sole
  for (const s of [S0.L, S0.R]) { s.el.position.set(0, -ARMD / 2, 0); s.wr.position.set(0, -ARMD / 2 + 0.3, 0); }
  S0.LL.hp.position.copy(lgL).sub(hipW); S0.RL.hp.position.copy(lgR).sub(hipW);
  for (const s of [S0.LL, S0.RL]) { s.kn.position.set(0, -LEGD / 2, 0); s.an.position.set(0, -LEGD / 2, 0); }
  const smat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0 });
  const part = (name) => { const P = SJ.parts[name], t = P.tris * 3;
    const ps = new Float32Array(SBIN, P.pos, t * 3), ns = new Float32Array(SBIN, P.nor, t * 3), cs = new Uint8Array(SBIN, P.col, t * 3);
    const pos = new Float32Array(t * 3), nor = new Float32Array(t * 3), col = new Float32Array(t * 3);
    for (let i = 0; i < t; i++) { pos[3 * i] = ps[3 * i] * SK; pos[3 * i + 1] = ps[3 * i + 2] * SK; pos[3 * i + 2] = -ps[3 * i + 1] * SK;
      nor[3 * i] = ns[3 * i]; nor[3 * i + 1] = ns[3 * i + 2]; nor[3 * i + 2] = -ns[3 * i + 1];
      for (let c = 0; c < 3; c++) col[3 * i + c] = Math.pow(cs[3 * i + c] / 255, 2.2); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, smat); m.castShadow = m.receiveShadow = true; m.userData.nd = "world"; return m; };
  S0.headG.add(part("head"));
  S0.waist.add(part("body"));
  const aL = part("armL"); aL.position.set(0, ARMD - 0.3, 0); S0.L.wr.add(aL);
  const aR = part("armR"); aR.position.set(0, ARMD - 0.3, 0); S0.R.wr.add(aR);
  const lL = part("legL"); lL.position.set(0, LEGD, 0); S0.LL.an.add(lL);
  const lR = part("legR"); lR.position.set(0, LEGD, 0); S0.RL.an.add(lR);
  // his eyes (the photo: friendly brown eyes with a white shine, under the white brows): a painted plate on the face
  const eyeTex = canvasTex(256, 64, (g, w, h) => { for (const cx of [w * 0.29, w * 0.71]) { g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(cx, h * 0.52, 21, 27, 0, 0, TAU); g.fill(); g.fillStyle = "#3a2216"; g.beginPath(); g.ellipse(cx, h * 0.56, 16, 22, 0, 0, TAU); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx + 6, h * 0.42, 6, 0, TAU); g.fill(); g.beginPath(); g.arc(cx - 5, h * 0.72, 2.6, 0, TAU); g.fill(); } });
  const eyes = new THREE.Mesh(new THREE.PlaneGeometry(0.52 * SK, 0.13 * SK), new THREE.MeshStandardMaterial({ map: eyeTex, transparent: true, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2 }));
  eyes.position.set(0, (0.478 - 0.31) * SK, 0.252 * SK); eyes.userData.nd = "skip"; S0.headG.add(eyes);
  const sp0 = S0.pose, NOBEND = ["elL", "elR", "wrL", "wrR", "knL", "knR", "anL", "anR"];
  S0.pose = (p) => { const q = { ...p }; for (const kk of NOBEND) delete q[kk]; sp0(q); S0.hip.position.y += SHY - 2; };
  S0.setFace = () => {};
  S0.root.traverse((m) => { if (m.isMesh && !m.userData.nd) m.userData.nd = "world"; });

  // ---------- the sleigh + reindeer (the owner's models): measured once, scaled to real size ----------
  const fit = (obj, along, len) => { const g = new THREE.Group(); g.add(obj); const b = new THREE.Box3().setFromObject(obj), s = b.getSize(new V3()), c = b.getCenter(new V3());
    const sc = len / s[along]; obj.scale.multiplyScalar(sc); obj.position.set(-c.x * sc, -b.min.y * sc, -c.z * sc); return { g, size: s.multiplyScalar(sc) }; };
  const sl = fit(SLEIGH.scene, "x", 11.5); R.sleigh = world(sl.g); R.sleighSize = sl.size; R.sleigh.visible = false; R.sleigh.userData.name = "sleigh"; scene.add(R.sleigh);
  R.deer = []; R.mixers = [];
  const deer = (len) => { const sc = DEER.scene.clone(true); sc.traverse((o) => { if (/hitbox/i.test(o.name)) o.visible = false; }); const hb = []; sc.traverse((o) => { if (/hitbox/i.test(o.name)) hb.push(o); }); hb.forEach((o) => o.parent.remove(o)); const d = fit(sc, "z", len); world(d.g); d.g.visible = false; scene.add(d.g);
    const mx = new THREE.AnimationMixer(sc), acts = {}; for (const a of DEER.animations) acts[a.name] = mx.clipAction(a); return { g: d.g, size: d.size, mx, acts }; };
  for (let i = 0; i < 2; i++) { R.deer.push(deer(5.4)); R.deer[i].g.userData.name = "deer" + i; } console.log("SIZES sleigh", R.sleighSize.toArray().map((v) => v.toFixed(2)).join(" "), "deer", R.deer[0].size.toArray().map((v) => v.toFixed(2)).join(" "));
  R.baby = deer(1.7); R.baby.g.userData.name = "baby";
  R.parked = (f, anim, H) => { R.sleigh.visible = true; R.sleigh.position.set(H.X + SLX, GROUND, SLZ); R.sleigh.rotation.set(0, SLRY, 0); H.actor(R.sleigh);
    R.deer.forEach((d, i) => { d.g.visible = true; d.g.position.set(H.X + SLX, GROUND, SLZ + 10.0 + 5.6 * i); d.g.rotation.set(0, Math.PI, 0); R.anim(d, anim, f / 30 + i * 0.3); H.actor(d.g); }); };
  const rcS = new THREE.Raycaster();   // the sleigh's floor under (x, z): measured, never by eye
  R.floorAt = (x, z) => { R.sleigh.updateMatrixWorld(true); rcS.set(new V3(x, R.sleigh.position.y + 3.2, z), new V3(0, -1, 0)); rcS.far = 6; const h = rcS.intersectObject(R.sleigh, true)[0]; return h ? h.point.y : R.sleigh.position.y; };
  R.anim = (d, name, t) => { for (const [nm, a] of Object.entries(d.acts)) { a.enabled = nm === name; if (nm === name) { a.play(); a.time = t % a.getClip().duration; } } d.mx.update(0); };

  // ---------- props ----------
  const snowM = std("#f6f8fc", { roughness: 0.95 });
  R.balls = [0, 1, 2].map(() => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), snowM); b.userData.nd = "world"; b.castShadow = true; b.visible = false; scene.add(b); return b; }); R.balls.forEach((b, i) => (b.userData.name = "ball" + i));
  // the present: a green box, red ribbon, a gold bow, the lid pops; the tag in big letters: SORRY ABOUT MY SON
  const P = new THREE.Group(), box = 1.5;
  const wrap = std("#1f7a46", { roughness: 0.55 }), rib = std("#d42a32", { roughness: 0.45 }), gold = std("#e8b83a", { roughness: 0.35, metalness: 0.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(box, box * 0.8, box), wrap); body.position.y = box * 0.4; P.add(body);
  for (const r of [[box + 0.02, box * 0.8 + 0.01, 0.26], [0.26, box * 0.8 + 0.01, box + 0.02]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(...r), rib); m.position.y = box * 0.4; P.add(m); }
  const lid = new THREE.Group(); const lb = new THREE.Mesh(new THREE.BoxGeometry(box + 0.14, 0.26, box + 0.14), wrap); lid.add(lb);
  for (const r of [[box + 0.16, 0.28, 0.27], [0.27, 0.28, box + 0.16]]) lid.add(new THREE.Mesh(new THREE.BoxGeometry(...r), rib));
  for (const s of [-1, 1]) { const bw = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 8, 18), gold); bw.position.set(0.2 * s, 0.32, 0); bw.rotation.set(0, HP, 0.5 * s); lid.add(bw); }
  lid.position.y = box * 0.8 + 0.13; P.add(lid); R.lid = lid; R.lidY = lid.position.y;
  const tagTex = canvasTex(512, 360, (g, w, h) => { g.fillStyle = "#fbf4e2"; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 26); g.fill(); g.strokeStyle = "#c8252c"; g.lineWidth = 10; g.stroke();
    g.fillStyle = "#c8252c"; g.textAlign = "center"; g.font = "900 96px Anton, Impact, sans-serif"; g.fillText("SORRY", w / 2, 128); g.fillText("ABOUT MY SON", w / 2, 236);
    g.font = "700 46px Anton, Impact, sans-serif"; g.fillStyle = "#1f7a46"; g.fillText("- SANTA", w / 2, 316); });
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.96), new THREE.MeshStandardMaterial({ map: tagTex, roughness: 0.8 })); tag.position.set(0, box * 0.42, box / 2 + 0.03); tag.userData.nd = "skip"; P.add(tag);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), ghostMat(THREE)); grip.userData.grip = true; grip.userData.nd = "skip"; P.add(grip);
  world(P); tag.userData.nd = "skip"; grip.userData.nd = "skip"; P.visible = false; P.userData.name = "present"; scene.add(P); R.present = P;

  // slime drips (after the lick) + falling snow: Points (never checked as solids)
  const pts = (N, size, color) => { const pos = new Float32Array(N * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const flake = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.45, "rgba(255,255,255,0.75)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: flake, transparent: true, depthWrite: false, color, sizeAttenuation: true })); p.frustumCulled = false; p.userData.nd = "skip"; scene.add(p); return { p, pos, geo }; };
  const NS = 2600, seed = []; let s = 12345; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < NS; i++) seed.push([rnd() * 56 - 28, rnd() * 30, rnd() * 90 - 70, 1.1 + rnd() * 1.1, rnd() * TAU]);
  const SN = pts(NS, 0.1, 0xf4f8ff);
  R.snowAt = (f, X, cam) => { const t = f / 30;
    for (let i = 0; i < NS; i++) { const [x0, y0, z0, v, ph] = seed[i];
      let x = X + x0 + 0.5 * Math.sin(0.7 * t + ph), y = ((y0 - v * t) % 30 + 30) % 30, z = z0 + 0.35 * Math.cos(0.55 * t + ph);
      if (cam && Math.hypot(x - cam[0], y - cam[1], z - cam[2]) < 3.2) y = -60;
      SN.pos[3 * i] = x; SN.pos[3 * i + 1] = y; SN.pos[3 * i + 2] = z; }
    SN.geo.attributes.position.needsUpdate = true; };
  const ND = 90, dseed = []; for (let i = 0; i < ND; i++) dseed.push([rnd() - 0.5, rnd(), rnd() - 0.5, rnd()]);
  R.drip = pts(ND, 0.22, 0xb8f0c8);
  R.dripAt = (f, c, f0) => { const on = f >= f0; R.drip.p.visible = on; if (!on) return; c.root.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(c.root), cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
    for (let i = 0; i < ND; i++) { const [dx, dy, dz, ph] = dseed[i], u = fr((f - f0) / 30 * 0.9 + ph);
      R.drip.pos[3 * i] = cx + dx * 1.6; R.drip.pos[3 * i + 1] = b.max.y - dy * (b.max.y - b.min.y) * 0.9 - 9 * u * u; R.drip.pos[3 * i + 2] = cz + dz * 1.2 + 0.3; }
    R.drip.geo.attributes.position.needsUpdate = true; };
  return R;
}
function ghostMat(THREE) { return new THREE.MeshBasicMaterial({ visible: false }); }

// ---------- dances (TEST 1's moves) ----------
const legs = (k) => ({ knL: k, knR: k, hipLX: -k / 2, hipRX: -k / 2, anL: -k / 2, anR: -k / 2 });
function pump(b) { const up = pk(b), d = cosb(b);
  return { ...legs(0.12 + 0.34 * d), shLX: -(0.95 + 1.6 * up), shRX: -(0.95 + 1.6 * up), shLZ: -0.3, shRZ: 0.3, elL: -(1.75 - 1.35 * up), elR: -(1.75 - 1.35 * up),
    waistY: 0.16 * Math.cos(Math.PI * b), neckX: 0.1 * d - 0.04, neckZ: 0.07 * Math.sin(Math.PI * b) }; }
function stepClap(q) { const side = Math.floor(q / 2) % 2 ? 1 : -1, c = 0.5 - 0.5 * Math.cos(Math.PI * q), o = 1 - c;
  return { sway: 0.3 * side * o, hipLZ: -0.2 * o, hipRZ: 0.2 * o, ...legs(0.14 + 0.16 * o), shLZ: -1.2 * o + 0.85 * c, shRZ: 1.2 * o - 0.85 * c, shLX: -0.15 - 1.4 * c, shRX: -0.15 - 1.4 * c, elL: -0.25, elR: -0.25,
    neckZ: -0.1 * side * o, waistY: 0.1 * side * o }; }
function wave(q) { const w = Math.PI * q, ph = (i) => Math.sin(w - i * 0.9);
  return { shLX: -HP, shRX: -HP, shLZ: -HP, shRZ: HP, shLY: 0.3 * ph(2), shRY: -0.3 * ph(3), elL: -0.55 * ph(1), elR: -0.55 * ph(4), wrL: -0.6 * ph(0), wrR: -0.6 * ph(5),
    sway: 0.16 * Math.sin(w - 2.25), neckZ: 0.1 * Math.sin(w - 2.25), ...legs(0.1 + 0.18 * cosb(q)) }; }
function mPendulum(b) { const sw = Math.cos(Math.PI * b), up = pk(b), d = cosb(b);
  return { ...legs(0.08 + 0.2 * d), waistX: 0.05 * up, waistY: 0.07 * sw, shLX: -0.42 * sw, shRX: 0.42 * sw, shLZ: 0.04, shRZ: -0.04,
    elL: -0.2 - 0.3 * Math.max(0, sw), elR: -0.2 - 0.3 * Math.max(0, -sw), wrL: -0.15, wrR: -0.15, neckX: 0.32 * up - 0.12, neckZ: 0.16 * sw, neckY: 0.08 * sw }; }
// Santa's moves: straight blocky limbs (no elbows/knees), so the arms swing + pump from the shoulders and the legs kick from the hips
function sPump(b) { const up = pk(b), sw = Math.cos(Math.PI * b);
  return { shLX: -(0.4 + 2.2 * up), shRX: -(0.4 + 2.2 * up), shLZ: -0.25, shRZ: 0.25, hipLX: -0.35 * Math.max(0, sw), hipRX: -0.35 * Math.max(0, -sw), waistY: 0.18 * sw, neckZ: 0.1 * sw, bob: 0.12 * up }; }
function sPendulum(b) { const sw = Math.cos(Math.PI * b), up = pk(b);
  return { shLX: -0.7 * sw, shRX: 0.7 * sw, shLZ: -0.1, shRZ: 0.1, hipLX: 0.3 * sw, hipRX: -0.3 * sw, waistY: 0.12 * sw, neckX: 0.18 * up - 0.06, neckZ: 0.14 * sw }; }

// ---------- the line-up (debug frame 9000: models at real size, never in the video) ----------
function lineup(f, A, H) {
  const { CH, placeChar } = A, S = H.S, X = H.X;
  H.night([X, 0, -10]); S.center = [X, 0, -10]; S.shadowR = 26;
  const P = (k, x, z, ry = 0, p = {}) => { CH[k].root.visible = true; placeChar(CH[k], [X + x, GROUND, z], ry, p, "smile", 0); H.feet(CH[k], GROUND); };
  P("hex", -6, -8); P("dad", -2, -8); P("santa", 2, -8, 0, f === 9001 ? sPump(0) : {}); P("lanky", 8, -16); B.skin(); P("d0", -10, -8);
  B.sleigh.visible = true; B.sleigh.position.set(X - 3, GROUND, -26); B.sleigh.rotation.y = f === 9002 ? HP : 0;
  B.deer.forEach((d, i) => { d.g.visible = true; d.g.position.set(X + 4 + 6 * i, GROUND, -26); B.anim(d, "idle", 0); });
  B.baby.g.visible = true; B.baby.g.position.set(X - 7, GROUND, -4); B.anim(B.baby, "idle", 0);
  B.present.visible = true; B.present.position.set(X - 4, GROUND, -4);
  if (f === 9006) { B.sleigh.position.set(X, GROUND, -26); B.sleigh.rotation.set(0, SLRY, 0); B.sleigh.updateMatrixWorld(true); const rc = new A.THREE.Raycaster(), out = [];
    for (let dz = -6; dz <= 6; dz += 1) { const row = []; for (const dx of [-2, -1, 0, 1, 2]) { rc.set(new A.THREE.Vector3(X + dx, 9, -26 + dz), new A.THREE.Vector3(0, -1, 0)); const hs = rc.intersectObject(B.sleigh, true).map((h) => h.point.y.toFixed(1)); row.push(hs.slice(0, 3).join("/") || "-"); } out.push(`dz ${dz}: ${row.join("  ")}`); }
    console.log("SLEIGHPROFILE\n" + out.join("\n")); B.deer.forEach((d) => (d.g.visible = false)); B.baby.g.visible = false; B.present.visible = false; for (const k in CH) CH[k].root.visible = false; B.gm.visible = false; H.move(f, f + 1, [X + 16, 5, -26], [X, 3, -26], 40, { push: 0, blur: 0 }); H.mood("night"); return S; }
  if (f === 9004) H.move(f, f + 1, [X + 4, 6, -12], [X + 4, 2.5, -26], 40, { push: 0, blur: 0 });
  else if (f === 9005) H.move(f, f + 1, [X + 4.1, 30, -25.9], [X + 4, 0, -26], 40, { push: 0, blur: 0 });
  else if (f === 9003) H.move(f, f + 1, [X + 2.0, 5.0, 4], [X + 2, 4.2, -8], 36, { push: 0, blur: 0 });
  else H.move(f, f + 1, [X - 1, 9, 26], [X - 1, 5, -12], 54, { push: 0, blur: 0 });
  H.mood("night"); B.snowAt(f, X, S.cam && S.cam.pos);
  return S;
}


// ---------- the story: positions (x from Main St's centre X, z), everyone on the road (y 0.01) ----------
const MX = -1.5, MZ = -22;       // the monster at the grab (his right hand reaches to x ~ +2)
const MX2 = 1, MZ2 = -28;        // after he dances off north (bars 3-10)
const SLX = -4.4, SLZ = -54;     // the sleigh lands here, along the road, its front to +z (south, toward the monster); the reindeer ahead of it on the road
const SLRY = -HP;                // the model's front (driver's seat) is +x: ry -90 deg turns it to +z (measured, side view f9006)
const LICKY = -0.5, TONGUEZ = 0.9;   // the lick: Dad held out at his right side, his head half-turned to him, the tongue goes out sideways
const DROPF = HALF(5) - 4;       // he drops Dad (Santa has his ear): f303
const LIDF = HALF(6) + 2;        // the lid pops: f365
const MARCH = [[-6, 0], [0, 0], [6, 0], [-2.6, 1], [2.6, 1], [-6, 2], [0, 2], [6, 2]];   // 8: [x, row] staggered so every face + pair of feet shows
const PARTY = [[-4.6, -43], [4.6, -43]];   // 10: one column in the middle, two at the sides, rows 7 apart (every face + pair of feet shows from the high camera); the other dads are off
const CHARS = ["hex", "mom", "dad", "lanky", "santa", ...DK];

function heldDad(A, mode, ry, pose, face) {   // Dad hangs from the monster's right hand: by the collar (upright) or by the ankle (upside down)
  const { CH, placeChar, THREE } = A, D = CH.dad, g = B.grip("R");
  placeChar(D, [0, 0, 0], ry, pose, face, 0);
  D.root.rotation.set(0, ry, mode === "ankle" ? Math.PI : 0);
  const off = mode === "ankle" ? new THREE.Vector3(0.5, 0.3, 0) : new THREE.Vector3(0, 3.7, -1.05);
  off.applyEuler(D.root.rotation); D.root.position.set(g.x - off.x, g.y - off.y, g.z - off.z); D.root.visible = true;
}
function feetOn(A, c, gy = GROUND) { const { THREE } = A; c.root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c.LL.an).union(new THREE.Box3().setFromObject(c.RL.an)); c.root.position.y += gy - b.min.y; }
// reach: nudge the given pose keys until hand() is at target (coordinate descent; each step re-places the character, feet on the ground)
function reach(A, c, at, ry, p, face, keys, hand, target, iters = 45) {
  const q = { ...p }, d = () => { A.placeChar(c, at, ry, q, face, 0); feetOn(A, c); c.root.updateMatrixWorld(true); return hand().distanceTo(target); };
  let best = d(), st = 0.3;
  for (let it = 0; it < iters && best > 0.04 && st > 0.004; it++) { let moved = false;
    for (const k of keys) for (const sg of [1, -1]) { const o = q[k] || 0; q[k] = o + sg * st; const e = d(); if (e < best - 1e-4) { best = e; moved = true; } else q[k] = o; }
    if (!moved) st *= 0.5; }
  d(); return q;
}
const arc = (p0, p1, h, t) => [lerp(p0[0], p1[0], t), lerp(p0[1], p1[1], t) + 4 * h * t * (1 - t), lerp(p0[2], p1[2], t)];
const SQUAT = { hipLX: -1.0, hipRX: -1.0, knL: 2.0, knR: 2.0, anL: -1.0, anR: -1.0, waistX: 0.72, neckX: 0.12, neckZ: 0.12, shLX: -1.0, shRX: -1.0, elL: -0.4, elR: -0.4 };

export function shot(f, A) {
  if (!B) B = build(A);
  if (f >= 9000) { for (const k of CHARS) A.CH[k].root.visible = false; return lineup(f, A, begin(f, A)); }
  if (f >= END) { B.gm.visible = false; return endEp(A); }
  const { CH, placeChar, THREE, POSES } = A;
  const H = begin(f, A), S = H.S, X = H.X, V = (x, y, z) => new THREE.Vector3(X + x, y, z);
  for (const k of CHARS) CH[k].root.visible = false;
  B.sleigh.visible = false; B.deer.forEach((d) => (d.g.visible = false)); B.baby.g.visible = false; B.present.visible = false;
  B.balls.forEach((bl) => (bl.visible = false)); B.tongue.visible = false; B.tears.forEach((t) => (t.visible = false)); B.drip.p.visible = false;
  const LICKED = BAR(4) + 26;
  CH.dad.headG.children[2].scale.set(1, f >= LICKED ? 1.75 : 1, 1);   // after the lick his hair stands straight up (and stays up)
  const b = f / BEAT;   // beats since the drop (frame 0)
  const put = (k, x, z, ry, p, face, blink = 0) => { const c = CH[k]; c.root.visible = true; c.root.rotation.set(0, 0, 0); placeChar(c, [X + x, GROUND, z], ry, p, face, blink); H.feet(c, GROUND); return c; };
  const L = CH.lanky, gR = () => B.grip("R"), gL = () => B.grip("L");
  const monster = (x, z, ry, p, targets = {}) => {   // pose him, then reach each hand that has a target
    L.root.visible = true; L.root.rotation.set(0, 0, 0); let q = { ...p };
    if (targets.R) q = reach(A, L, [X + x, GROUND, z], ry, q, null, ["shRX", "shRZ", "elR"], gR, targets.R);
    if (targets.L) q = reach(A, L, [X + x, GROUND, z], ry, q, null, ["shLX", "shLZ", "elL"], gL, targets.L);
    if (!targets.R && !targets.L) { placeChar(L, [X + x, GROUND, z], ry, q, null, 0); H.feet(L, GROUND); }
    B.skin(); };
  H.night([X, 0, -20]); S.center = [X, 0, -22]; S.shadowR = 30;

  if (f < BAR(1)) {
    // ---- 1 FRAME 0: the grab ON the kick. His hand lifts Dad by the hoodie; Hex in front, eyes huge, reaching up.
    const k = sm(f / 20), sw = Math.cos(Math.PI * b);
    monster(MX, MZ, 0, { ...legs(0.08 + 0.2 * cosb(b)), shRX: -0.6, elR: -0.4, wrR: 1.1, shLX: -0.42 * sw, shLZ: 0.04, elL: -0.3, neckX: 0.18, neckY: -0.15 },
      { R: V(1.6, lerp(8.0, 10.6, k) + 0.25 * Math.sin(b * Math.PI) + (f > 28 && f < 40 ? 0.08 * Math.sin(Math.PI * (f - 28) / 12) : 0), -13.6) });
    heldDad(A, "collar", 0.45, { hipLX: -0.7 * Math.sin(b * TAU), hipRX: 0.7 * Math.sin(b * TAU), knL: 0.6, knR: 0.6, shLZ: -1.2, shRZ: 1.2, shLX: -0.7, shRX: -0.7, elL: -0.7, elR: -0.7, neckX: -0.15 }, "horror");
    H.move(0, BAR(1) - 1, [X + 8.5, 6.5, 1.5], [X - 0.2, 10.8, -15.5], 54, { push: 0.08, drift: 0.25, rise: 0.15 });
    H.hook([["HE EATS", "#ffffff"], ["ONE DAD A YEAR", "#ff3b30"]]);
  } else if (f < BAR(2)) {
    // ---- 2 he dances off up the street with Dad upside down by the ankle; Dad copies his moves upside down. Hex + Mom chase behind.
    const t = (f - BAR(1)) / (BAR(2) - BAR(1)), z = lerp(MZ, MZ2, t), x = lerp(MX, MX2, t);
    monster(x, z, Math.PI, { ...mPendulum(b), ...legs(0.1 + 0.25 * cosb(b)), shRX: -0.9, shRZ: -0.25, elR: -0.3 });
    heldDad(A, "ankle", Math.PI, pump(b), "laugh");
    const M2 = BAR(1) + 28;   // 2a the monster + Dad dancing off (front); 2b Hex's face as he chases ("he picked mine")
    if (f < M2) H.move(BAR(1), M2 - 1, [X + 3.0, 6.5, -50], [X - 0.5, 10.5, -26], 54, { push: 0.1, drift: -0.4 });
    else { put("hex", -0.5, lerp(-8, -13, t), Math.PI, POSES_run(b), "angry"); put("mom", -4.6, lerp(-6, -11, t), Math.PI, POSES_run(b + 0.5), "worried");
      H.move(M2, BAR(2) - 1, [X + 0.8, 5.6, -19.5], [X - 0.6, 4.4, -11], 44, { push: 0.08, drift: 0.3 }); }
  } else if (f < BAR(3)) {
    // ---- 3 Hex throws snowballs; the monster catches them in his free hand and juggles them on the beat without looking
    const jug = V(2.6, 12.5 + 0.4 * Math.sin(b * TAU), -21.5);
    monster(MX2, MZ2, 0, { ...legs(0.08 + 0.2 * cosb(b)), shRX: -0.7, shRZ: 0.1, elR: -0.3, shLX: -1.2, elL: -0.6, neckX: -0.05, neckY: 0.3, waistY: 0.1 }, { R: V(-4.4, 10.6, -22.5), L: jug });
    heldDad(A, "ankle", 0, pump(b), "shock");
    const hx = put("hex", -0.6, -12.5, Math.PI + 0.2, throwPose(f - BAR(2)), "angry"); if (f >= HALF(2)) hx.root.visible = false;   // 3b: on the juggling put("mom", -5.2, -10.5, Math.PI - 0.15, { ...POSES_idle(f), shLZ: -0.7, shRZ: 0.7, shLX: -0.4, shRX: -0.4 }, "worried");
    const lg = gL().toArray(); lg[1] += 0.5;
    B.balls.forEach((bl, i) => {   // ball i leaves Hex's hand at t0, lands in the monster's hand 12 frames later, then juggles on the beat
      const t0 = BAR(2) + 3 + 9 * i, tl = t0 + 12; if (f < t0) return; bl.visible = true; H.actor(bl);
      const hand = hx.R.wr.localToWorld(new THREE.Vector3(0, -0.5, 0)).toArray();
      if (f < tl) bl.position.set(...arc(hand, lg, 4, (f - t0) / 12));
      else { const u = fr((f - tl) / BEAT + i / 3); bl.position.set(lg[0] + 1.7 * Math.sin(TAU * u), lg[1] + 6.0 * u * (1 - u) * 4 / 4, lg[2] + 0.4); }
    });
    if (f < HALF(2)) H.move(BAR(2), HALF(2) - 1, [X - 8.5, 5.4, -17.0], [X - 0.8, 4.0, -12.2], 44, { push: 0.08, drift: 0.4 });
    else { CH.mom.root.visible = false; H.move(HALF(2), BAR(3) - 1, [X - 0.75, 8.5, -4.0], [X - 0.75, 11.0, -22.5], 58, { push: 0.08, drift: -0.4 }); }
  } else if (f < BAR(5)) {
    // ---- 4 he lifts Dad up to his open mouth (Mom covers her eyes, Hex grabs his head) ... 5 SLURP: he licks Dad like a lollipop
    const lift = sm((f - BAR(3)) / 26), src = V(-4.4, 10.6, -22.5), dst = V(-5.0, 18.0, -22.0);
    monster(MX2, MZ2, 0, { ...legs(0.08 + 0.15 * cosb(b)), shRX: -1.6, shRZ: 0.1, elR: -0.8, shLX: -0.3, elL: -0.4, neckX: -0.1, neckY: LICKY * lift, neckX: 0.15, waistX: -0.04 }, { L: V(-3.4, 9.5, -25.0), R: src.lerp(dst, lift).add(V(-X, 0, 0).set(0.12 * Math.sin(f * 0.45), 0.15 * Math.sin(f * 0.6) + 0.1 * Math.sin(f * 1.1), 0)) });
    heldDad(A, "ankle", 0.15, { shLZ: -1.0, shRZ: 1.0, shLX: -0.5, shRX: -0.5, elL: -0.6, elR: -0.6, hipLX: -0.3 * Math.sin(b * TAU), hipRX: 0.3 * Math.sin(b * TAU) }, f >= LICKED ? "shock" : "horror");
    if (f >= BAR(4)) {   // the lick: the tongue grows out of his mouth and sweeps up Dad's whole body
      const u = (f - BAR(4)) / (BAR(5) - BAR(4)), hb = B.headBox, out = u < 0.12 ? sm(u / 0.12) : u > 0.72 ? 1 - sm((u - 0.72) / 0.2) : 1;
      B.tongue.visible = out > 0.02; const len = 0.12 + 1.0 * out, ang = HP + lerp(0.7, -0.5, sm((u - 0.08) / 0.55)), tz = TONGUEZ;   // out of his mouth and sideways to Dad
      B.tongue.scale.set(1.7, len, 0.45); B.tongue.rotation.set(ang, 0, tz);
      const td = new THREE.Vector3(0, 1, 0).applyEuler(B.tongue.rotation).multiplyScalar(1.34 * len * 0.5);
      B.tongue.position.set(hb.c.x + td.x, hb.c.y - 0.3 * hb.s[1] + td.y, hb.c.z + 0.42 * hb.s[2] + td.z);
      B.dripAt(f, CH.dad, LICKED);
    }
    if (f < BAR(4)) {
      if (f < HALF(3)) H.move(BAR(3), HALF(3) - 1, [X - 4.5, 6.0, -3], [X - 1.2, 11.5, -20.5], 50, { push: 0.06, rise: 0.5 });
      else { put("mom", -3.4, -12.5, Math.PI - 0.25, { shLX: -1.95, shLZ: 0.48, elL: -1.75, shRX: -1.95, shRZ: -0.48, elR: -1.75, neckX: 0.15 }, "horror");
        put("hex", 0.2, -11.5, Math.PI + 0.2, { shLX: -2.7, shLZ: 0.5, elL: -1.4, shRX: -2.7, shRZ: -0.5, elR: -1.4, neckX: -0.3 }, "horror");
        H.move(HALF(3), BAR(4) - 1, [X - 1.6, 5.2, -24.0], [X - 1.6, 4.6, -11.8], 58, { push: 0.04, drift: 0.3 }); }
    } else H.move(BAR(4), BAR(5) - 1, [X - 0.5, 11.0, -4.0], [X - 1.8, 14.6, -22.0], 60, { push: 0.06, drift: 0.3 });
  } else if (f < BAR(9)) {
    // ---- 6-9: Santa. The sleigh crash-lands, Santa pulls the monster down by the ear, gives Hex a present, the dads step out, the hand.
    if (f < HALF(5)) {   // 6a the sleigh comes down out of the sky and skids to a stop behind him; he freezes, Dad still at his mouth
      const u = (f - BAR(5)) / (HALF(5) - BAR(5)), land = sm(u / 0.7), skid = sm((u - 0.62) / 0.38);
      const sz = lerp(SLZ - 40, SLZ - 3, land) + 3 * skid, sy = 30 * (1 - land) + GROUND + (u > 0.62 && u < 0.8 ? 0.6 * Math.sin((u - 0.62) / 0.18 * Math.PI) : 0);
      B.sleigh.visible = true; B.sleigh.position.set(X + SLX, sy, sz); B.sleigh.rotation.set(0, SLRY, 0.05 * Math.sin(u * 20) * (1 - land)); H.actor(B.sleigh);
      B.deer.forEach((d, i) => { d.g.visible = true; d.g.position.set(X + SLX, sy + (u < 0.66 ? 2.4 * (1 - land) : 0), sz + 10.0 + 5.6 * i); d.g.rotation.set(0, Math.PI, 0); B.anim(d, u < 0.8 ? "running" : "idle", f / 30); H.actor(d.g); });
      const sa = put("santa", SLX, 0, 0.5, { shRX: -2.9, shRZ: 0.2 }, "smile"); sa.root.position.set(X + SLX, 0, sz + 3.6); feetOn(A, sa, B.floorAt(X + SLX, sz + 3.6));   // he stands in the front footwell, waving
      monster(MX2, MZ2, 0, { ...legs(0.1), shRX: -1.6, shRZ: 0.1, elR: -0.8, shLX: -0.3, shLZ: 0.2, elL: -0.4, neckX: -0.25, neckY: -0.5 }, { R: V(-5.0 + 0.12 * Math.sin(f * 0.45), 18.0 + 0.15 * Math.sin(f * 0.6) + 0.1 * Math.sin(f * 1.1), -22.0) });
      heldDad(A, "ankle", 0.15, { shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6 }, "shock");
      put("hex", 1.2, -11.5, Math.PI + 0.3, POSES.shock(), "shock"); put("mom", -3.0, -12.5, Math.PI - 0.1, POSES.shock(), "shock");
      H.move(BAR(5), HALF(5) - 1, [X - 1.0, 6.0, 3.0], [X - 0.5, 10.0, -35], 58, { push: 0.04, drift: -0.3 });
      H.night([X, 0, -36]);
    } else if (f < BAR(6)) {   // 6b Santa has him by the ear: the 17-foot son pulled down to his dad's height, pouting; he drops Dad
      const u = sm((f - HALF(5)) / 4);
      monster(MX2, MZ2, 0, mix({ ...legs(0.1), shRX: -1.6, shRZ: 0.1, elR: -0.8, shLX: -0.3, elL: -0.4 }, { ...SQUAT, neckY: -0.45, neckZ: -0.1 }, u), { R: V(-5.0, 18.0, -22.0).lerp(V(3.6, 3.2, -23.0), u), L: V(-2.6, 2.8, -24.5) });
      const hb = B.headBox, ear = L.headG.localToWorld(new THREE.Vector3(hb.c.x - hb.s[0] / 2 - 0.12, hb.c.y - 0.15 * hb.s[1], hb.c.z));
      const sa = CH.santa; sa.root.visible = true; sa.root.rotation.set(0, 0, 0);
      reach(A, sa, [ear.x - 2.0, GROUND, ear.z + 0.6], HP - 0.3, { shRX: -2.6, shRZ: 0.1, neckX: -0.1 }, "angry", ["shRX", "shRZ", "shRY"], () => sa.R.wr.localToWorld(new THREE.Vector3(0, -0.3, 0)), ear);
      if (f < DROPF) heldDad(A, "ankle", 0.15, { shLZ: -1.0, shRZ: 1.0, elL: -0.6, elR: -0.6 }, "shock");
      else { const v = cl((f - DROPF) / 8), D = put("dad", 1.0, -18.5, -0.2, v < 1 ? { shLZ: -1.2, shRZ: 1.2, knL: 0.4, knR: 0.4 } : { ...POSES.shock(), knL: 0.25, knR: 0.25, hipLX: -0.12, hipRX: -0.12, anL: -0.12, anR: -0.12 }, "shock");
        if (v < 1) D.root.position.y += 7 * (1 - v) * (1 - v); }
      H.move(HALF(5), BAR(6) - 1, [X - 3.0, 9.0, -4.0], [X - 1.4, 5.5, -22], 56, { push: 0.05, drift: 0.3 });
    } else {
      // the monster stays down at his dad's height (bars 7-9); the sleigh + reindeer rest where they landed
      const sb = (f - BAR(6)) / BEAT;
      B.parked(f, "idle", H);
      if (f < BAR(7)) {   // 7 the present. a: Santa holds it out, the tag to Hex (and us, over Hex's shoulder). b: the lid pops, a baby reindeer jumps onto Hex's head
        monster(MX2, MZ2, 0, { ...SQUAT, neckY: 0.3 + 0.05 * Math.sin(sb), neckZ: 0.2 }, { R: V(3.6, 3.2, -23.0), L: V(-2.6, 2.8, -24.5) });
        const sa = put("santa", 4.8, -17.2, 0.1, { shRX: -0.15 }, "smile");
        const hx = put("hex", 1.0, -12.2, Math.PI + 0.3, f < HALF(6) ? { shRX: -0.6, shLX: -0.6, elL: -0.4, elR: -0.4, neckX: 0.15 } : { shRX: -1.25, shLX: -1.25, shLZ: 0.35, shRZ: -0.35, elL: -0.3, elR: -0.3, neckX: -0.3 }, f < LIDF ? "shock" : "laugh");
        B.present.visible = true; H.actor(B.present);
        if (f < HALF(6)) { hx.root.visible = false;   // 7a Hex's POV: Santa holds the present out to us in both hands (hands reach its sides, measured)
          const C = V(4.8, 2.6, -15.4), hL = () => sa.L.wr.localToWorld(new THREE.Vector3(0, -0.3, 0)), hR = () => sa.R.wr.localToWorld(new THREE.Vector3(0, -0.3, 0));
          let q = reach(A, sa, [X + 4.8, GROUND, -17.2], 0.1, { shLX: -1.2, shRX: -1.2, neckX: 0.1 }, "smile", ["shLX", "shLZ", "elL"], hL, C.clone().add(new THREE.Vector3(0.82, 0, 0)));
          q = reach(A, sa, [X + 4.8, GROUND, -17.2], 0.1, q, "smile", ["shRX", "shRZ", "elR"], hR, C.clone().add(new THREE.Vector3(-0.82, 0, 0)));
          B.present.position.set(C.x, C.y - 0.6, C.z); B.present.rotation.set(0, 0.1, 0); H.actor(B.present); }
        else { sa.root.visible = false; H.hold(B.present, hx, "present"); B.present.rotation.y = 0.3; }
        const lu = cl((f - LIDF) / 8); B.lid.position.y = B.lidY + 5 * lu - 3 * lu * lu; B.lid.rotation.z = 1.2 * lu;
        if (f >= LIDF + 2) {   // the baby reindeer: jumps up out of the box, lands on Hex's head (on his hair)
          const bb = B.baby, hd = hx.headG.getWorldPosition(new THREE.Vector3()), top = new THREE.Box3().setFromObject(hx.headG).max.y - 0.15, p0 = B.present.position.clone().add(new THREE.Vector3(0, 1.0, 0));
          const t = cl((f - LIDF - 2) / 12); bb.g.visible = true; bb.g.position.set(...arc(p0.toArray(), [hd.x, top, hd.z], 2.4, t)); bb.g.rotation.set(0, 0.3, 0);
          B.anim(bb, t < 1 ? "jump" : "idle2", (f - LIDF) / 30); H.actor(bb.g);
        }
        if (f < HALF(6)) H.move(BAR(6), HALF(6) - 1, [X + 3.4, 5.6, -3.5], [X + 3.4, 4.9, -17.0], 56, { push: 0.06, drift: 0.2 });
        else H.move(HALF(6), BAR(7) - 1, [X + 3.8, 6.4, -18.0], [X + 1.0, 5.8, -12.2], 46, { push: 0.05, drift: -0.2 });
      } else if (f < BAR(8)) {   // 8 out of the dark at the top of the street: 20 dads in Santa hats, alive, waving. "He never ate them."
        const t = f - BAR(7);
        DK.forEach((k, i) => { const [x, r] = MARCH[i], z = -68 - 7.0 * r + 0.08 * t, x1 = x;
          put(k, x1, z, 0, { ...POSES.walk(0.24 * t + i, 0.6), ...(r === 0 && i !== 1 ? POSES.wave(t + i * 3) : {}) }, ["smile", "laugh", "grin"][i % 3], H.blink(5 * i)); });
        H.move(BAR(7), BAR(8) - 1, [X, 27, -40], [X, 3.5, -73], 56, { push: 0.03, drift: 0 });
        H.night([X, 0, -62]);
      } else {   // 9 his big wet eyes look at his dad; Santa takes his huge hand. "He just missed his dad."
        monster(MX2, MZ2, 0, { ...SQUAT, neckY: -0.3, neckZ: -0.15, neckX: 0.1 }, { R: V(3.7, 3.3, -17.4), L: V(-2.6, 2.8, -24.5) });
        const hb = B.headBox; B.tears.forEach((tr, i) => { tr.visible = true; const sd = i % 2 ? 1 : -1, run = i > 1 ? fr((f - BAR(8)) / 40) : 0;
          tr.position.set(hb.c.x + sd * 0.27 * hb.s[0], hb.c.y + 0.12 * hb.s[1] - run * 0.35 * hb.s[1], hb.c.z + hb.s[2] / 2 + 0.03); tr.scale.setScalar(i > 1 ? 0.7 : 1.0); });
        const sa = CH.santa; sa.root.visible = true; sa.root.rotation.set(0, 0, 0); const tg = gR();
        reach(A, sa, [tg.x + 2.6, GROUND, tg.z - 0.4], -0.35, { shLX: -0.5, shLZ: -0.2, neckX: -0.35, neckY: 0.5 }, "smile", ["shLX", "shLZ", "shLY"], () => sa.L.wr.localToWorld(new THREE.Vector3(0, -0.3, 0)), tg.clone().add(new THREE.Vector3(1.3, 0.1, 0)));
        H.move(BAR(8), BAR(9) - 1, [X + 2.8, 5.8, 3.5], [X + 2.6, 5.4, -20.0], 54, { push: 0.03, drift: -0.3 });
      }
    }
  } else {
    // ---- 10 DROP 2: everyone dances: Santa does his son's exact move, the 20 dads, Mom, Dad (hair still up), Hex with the baby reindeer on his head
    const c0 = b - 40;
    monster(4.0, -70, 0, mPendulum(b));
    put("santa", 0, -36, 0.1, sPendulum(b), "smile");
    const hx = put("hex", 0, -22, 0, pump(b), "laugh", H.blink(3)); put("mom", -4.6, -29, 0.1, pump(b + 0.02), "laugh", H.blink(11)); put("dad", 4.6, -29, -0.1, pump(b + 0.04), "laugh", H.blink(19));
    DK.forEach((k, i) => { if (!PARTY[i]) return; const [x, z] = PARTY[i]; put(k, x, z, 0, [pump, stepClap][i % 2](c0 + 0.01 * i), ["laugh", "grin", "smile"][i % 3], H.blink(7 * i)); });
    const bb = B.baby; bb.g.visible = true; const hd = hx.headG.getWorldPosition(new THREE.Vector3()); bb.g.position.set(hd.x, new THREE.Box3().setFromObject(hx.headG).max.y - 0.15, hd.z); bb.g.rotation.set(0, 0, 0); B.anim(bb, "jump", f / 30); H.actor(bb.g);
    B.parked(f, "idle", H);   // the sleigh stays parked; its two reindeer fly loops in the sky over the party
    B.deer.forEach((d, i) => { const ph = (f - BAR(9)) / 30 * 2.2 + i * Math.PI; d.g.position.set(X + (i ? 11 : -9) + 1.5 * Math.sin(ph), 14 + 1.5 * Math.sin(2 * ph), -60 + 2 * Math.cos(ph)); d.g.rotation.set(0.15 * Math.sin(2 * ph), Math.PI + 0.4 * Math.sin(ph), 0); B.anim(d, "running", f / 30 + i * 0.3); });
    H.move(BAR(9), END - 1, [X, 22, -4], [X, 5, -36], 56, { push: 0.04, drift: 0 });
  }
  if (DBGON) { const v = (o) => o ? o.toArray().map((q, i) => (q - (i === 0 ? X : 0)).toFixed(1)).join(",") : "-", vis = (k) => CH[k].root.visible;
    console.log(`DBG f${f} gripR ${vis("lanky") ? v(gR()) : "-"} gripL ${vis("lanky") ? v(gL()) : "-"} head ${vis("lanky") ? v(L.headG.getWorldPosition(new THREE.Vector3())) : "-"} dad ${vis("dad") ? v(CH.dad.headG.getWorldPosition(new THREE.Vector3())) : "-"} hex ${vis("hex") ? v(CH.hex.headG.getWorldPosition(new THREE.Vector3())) : "-"} santa ${vis("santa") ? v(CH.santa.headG.getWorldPosition(new THREE.Vector3())) : "-"}`); }
  H.mood("night");
  B.snowAt(f, X, S.cam && S.cam.pos);
  return S;
}
const POSES_run = (b) => { const ph = b * Math.PI; const s = Math.sin(ph), c = Math.cos(ph);
  return { hipLX: -0.9 * s, hipRX: 0.9 * s, knL: 0.2 + 1.0 * Math.max(0, -c), knR: 0.2 + 1.0 * Math.max(0, c), anL: -0.3, anR: -0.3, shLX: 0.9 * s, shRX: -0.9 * s, elL: -1.2, elR: -1.2, waistX: 0.15, bob: 0.1 * Math.abs(s) }; };
const POSES_idle = (f) => ({ shLZ: -0.05, shRZ: 0.05, elL: -0.12, elR: -0.12, neckY: 0.06 * Math.sin(f * 0.031) });
function throwPose(t) {   // three overarm throws, one every 9 frames
  const u = fr(t / 9), wind = u < 0.55 ? sm(u / 0.55) : 1 - sm((u - 0.55) / 0.2);
  return { shRX: lerp(-0.6, -3.0, wind) + (u > 0.55 ? lerp(0, 2.0, sm((u - 0.55) / 0.25)) : 0), shRZ: 0.2, elR: -0.6 * wind, shLX: -0.8, shLZ: -0.2, waistY: lerp(-0.25, 0.3, sm((u - 0.5) / 0.3)), ...legs(0.15) };
}
