// TOWN-TEST 2 "We Live Inside a Snow Globe" (owner's pick, 12 Dec 2026; script.md). Hex: "In this town, we live inside a snow globe."
// A giant claw hand closes over the glass sky, lifts the globe, and the phonk drops: every shake lands on the beat. Santa, his sleigh and his
// reindeer go flying, presents rain down the chimneys, Dad dives head-first into one, the town slides into a snowbank... until the shaking
// IS the beat and everyone dances. Bar 8: the camera pulls out through the glass: TEST 1's monster, in big headphones, is the one shaking it.
// He peeks in, the whole town waves up at him ("AGAIN!" cut from the voice by the owner, 12 Dec 2026), he shakes it again (the last hit), hard cut (it loops to frame 0).
// THE WORLD (all episode-only, on empty land at x = -3000, nothing of the locked town is touched):
//   the globe = a snowy disc (radius RG) under a glass dome (radius R, centre y CY) on a wooden base with a brass BLOCKBURB plate; inside: a
//   little village (3 houses with chimneys, a lamp post, a tree, a snowbank, Nana's spot). Around it: a giant dark room (the ROOM group: a
//   table, walls, fairy lights, a warm desk lamp) where the monster stands. The globe never moves in the world: when he lifts or shakes it,
//   the ROOM moves the other way (translation only), so everything inside stays on level, measured ground and the gate checks it as usual.
// Models: santa.glb (the owner's Santa, painted from his photo), sleigh.glb (unleasharun, CC BY 4.0), reindeer.glb (3DartSam, CC BY 4.0),
//   monster.glb + rig + skin (TEST 1, the owner's model). Beat grid: the owner's track, 129.0 BPM; the drop (track 6.044 s) on frame DROP.
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";
import { danceAt } from "/dances.js";                 // the shared dance pack (13 Dec 2026): twerk, worm, windmill, floss, moonwalk, robot, hopak, shuffle

const LD = new GLTFLoader();
const [MON, RIG, SKIN, SANTA, SLEIGH, DEER] = await Promise.all([LD.loadAsync("/ep/monster.glb"), fetch("/ep/monster_rig.json").then((r) => r.json()),
  fetch("/ep/monster_skin.bin").then((r) => r.arrayBuffer()).then((b) => new Uint8Array(b)), LD.loadAsync("/ep/santa.glb"), LD.loadAsync("/ep/sleigh.glb"), LD.loadAsync("/ep/reindeer.glb")]);

const BEAT = 1800 / 129;                              // 13.953 frames per beat
const DROP = 57;                                      // the drop: the first shake (fit_voice.py places line 2 on it)
const BAR = (i) => Math.ceil(DROP + 4 * i * BEAT);    // first frame of bar i+1 (cuts land on downbeats)
const HIT = DROP + 32 * BEAT;                         // 503.5: bar 9's downbeat = the last hit: he shakes it again
const END = Math.ceil(HIT + BEAT);                    // 518
const GRAB = 42;                                      // 1.4 s: the cut outside, the claw closes on the glass
const AGAIN = 474;                                    // bar 8, beat 3: he peeks in (the cut "AGAIN!" landed here)

const GX = -3000, GZ = 0, R = 22, CY = 5, GROUND = 0.01, RG = Math.sqrt(R * R - CY * CY);   // the globe (ground disc radius RG = 21.4)
const P = (x, y, z) => [GX + x, y, GZ + z];
const MH = 150, KM = 16.5 / 2.3, LS = MH / KM;        // the monster: 150 tall (the globe = a big snow globe in his two claws); TEST 1's rig units
const TABLE = -10, FLOOR = -73;                      // room frame: the table top (the base's bottom), the floor

let B = null;
const TAU = Math.PI * 2, HP = Math.PI / 2;
const fr = (x) => x - Math.floor(x), cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k, lv = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const pk = (b, d = 4.2) => Math.exp(-d * fr(b));     // a hit on every beat, decaying

const OUT = {
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#5d6470", inner: "#c9552f" }, pants: { base: "#c8322b" }, shoes: "#f4f4f2", hair: { color: "#2a2420", style: "neat" } },   // red pyjama bottoms + white socks: his legs read out of the chimney
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#d9893a", inner: "#f4efe4" }, pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
  ginger: { anime: { style: "girl", iris: "#3f7a5a", brow: "#8a3e1c" }, girl: true, freckles: true, skin: "#f1c9a5", shirt: { type: "hoodie", base: "#2f8f6f" }, pants: { base: "#3a3550", denim: true }, shoes: "#f4f4f2", hair: { color: "#b5562a", style: "long" } },
  nana: { anime: { style: "old", iris: "#6a5a4a", brow: "#d0d0d4" }, girl: true, skin: "#e3b08c", shirt: { type: "jacket", base: "#6a3d8f", tee: "#efe6d6" }, pants: { base: "#4a4f5c" }, shoes: "#3a2a20", hair: { color: "#d4d4d8", style: "bob" }, glasses: true },
  lanky: { anime: { style: "man", iris: "#f2f0df", brow: "#5c666d" }, skin: "#6c787f", shirt: { type: "tee", base: "#b3262d", stripe: "#1f6b3a" }, pants: { base: "#2b2d33" }, shoes: "#1f1f24", hair: { color: "#6c787f", style: "short" } },
};
const HUMANS = ["hex", "mom", "dad", "ginger", "nana"];

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {};
  const tagW = (o, kind) => { o.traverse((m) => { if (m.isMesh) { m.userData.nd = m.userData.nd || "world"; m.castShadow = true; m.receiveShadow = true; } }); if (kind) o.userData.kind = kind; return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
  const glow = (c, i = 2.2) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4 });
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  // Santa hats on the family (TEST 1's)
  const red = std("#c41e2a", { roughness: 0.78 }), fur = std("#f3efe6", { roughness: 0.98 });
  const santaHat = (s = 1, tilt = 0) => { const g = new THREE.Group();
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.82, 0.3, 30), fur); brim.position.y = 0.49; g.add(brim);
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 0.58, 28), red); c1.position.y = 0.92; g.add(c1);
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.5, 0.52, 24), red); c2.position.set(0, 1.36, -0.1); c2.rotation.x = -0.42; g.add(c2);
    const c3 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.5, 18), red); c3.position.set(0, 1.62, -0.42); c3.rotation.x = -1.05; g.add(c3);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), fur); pom.position.set(0, 1.66, -0.74); g.add(pom);
    g.scale.setScalar(s); g.rotation.z = tilt; return tagW(g); };
  for (const k of HUMANS) CH[k].headG.add(santaHat(1, k === "hex" ? -0.08 : (HUMANS.indexOf(k) % 2 ? 0.07 : -0.05)));

  // ---------------- the globe ----------------
  const snowM = std("#eef3fb", { roughness: 1 }), snowM2 = std("#e3ebf7", { roughness: 1 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(RG, RG, 1, 96), snowM); disc.position.set(GX, GROUND - 0.5, GZ); disc.userData.ground = true; tagW(disc, "snow"); disc.castShadow = false; scene.add(disc);
  const glassG = new THREE.SphereGeometry(R, 128, 72, 0, TAU, 0, Math.acos(-CY / R));
  const glass = new THREE.Mesh(glassG, new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, envMapIntensity: 1.6 }));
  glass.position.set(GX, CY, GZ); glass.userData.nd = "hide"; glass.renderOrder = 5; scene.add(glass);   // see-through: never a solid for the gate (faces press on it)
  const fres = new THREE.Mesh(glassG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(0.75, 0.85, 1.0) }, a: { value: 0.5 } },
    vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position,1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: "uniform vec3 c; uniform float a; varying vec3 vN; varying vec3 vV; void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, normalize(vV))), 3.0); float g1 = exp(-pow((dot(n, normalize(vec3(-0.55, 0.62, 0.56))) - 0.80) / 0.035, 2.)) * smoothstep(0.2, 0.6, n.y); float g2 = exp(-pow((dot(n, normalize(vec3(0.7, 0.45, 0.55))) - 0.86) / 0.02, 2.)) * smoothstep(0.1, 0.5, n.y); float g3 = exp(-pow((dot(n, normalize(vec3(0.25, 0.72, -0.64))) - 0.86) / 0.025, 2.)) * smoothstep(0.2, 0.6, n.y); gl_FragColor = vec4(c * (f * a + 0.3 * g1 + 0.22 * g2 + 0.26 * g3), 1.); }" }));
  fres.position.copy(glass.position); fres.scale.setScalar(1.002); fres.userData.nd = "hide"; fres.renderOrder = 6; scene.add(fres); W.glass = [glass, fres];
  const ring = new THREE.Mesh(new THREE.TorusGeometry(RG - 0.6, 1.3, 10, 96), snowM2); ring.rotation.x = HP; ring.scale.z = 0.55; ring.position.set(GX, GROUND, GZ); ring.userData.nd = "skip"; scene.add(ring);   // snow piled at the glass (paint: nobody stands there)
  // the wooden base + gold trims + the brass plate (front = +z, read from outside: never mirrored)
  const wood = std("#5b3520", { roughness: 0.55 }), gold = std("#d9a93a", { roughness: 0.3, metalness: 0.85 });
  const base = new THREE.Group(); base.position.set(GX, 0, GZ);
  const bw = new THREE.Mesh(new THREE.CylinderGeometry(RG + 0.9, RG + 3.4, 9.4, 96), wood); bw.position.y = -0.5 - 4.7; base.add(bw);
  const lip = new THREE.Mesh(new THREE.CylinderGeometry(RG + 0.6, RG + 0.9, 0.5, 96), gold); lip.position.y = -0.25; base.add(lip);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(RG + 3.6, RG + 3.6, 0.6, 96), gold); foot.position.y = TABLE + 0.3; base.add(foot);
  const plateT = canvasTex(1024, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f6d77a"); gr.addColorStop(0.5, "#d6a640"); gr.addColorStop(1, "#a97a22"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#7a5414"; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = "#4a300c"; g.font = "bold 150px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BLOCKBURB", w / 2, h / 2 + 6); });
  const sl = Math.atan(2.5 / 9.4), rp = RG + 2.15;
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(13, 3.25), new THREE.MeshStandardMaterial({ map: plateT, roughness: 0.35, metalness: 0.6 }));
  plate.position.set(0, -5.2, rp + 0.08); plate.rotation.x = -sl; base.add(plate);
  tagW(base, "base"); scene.add(base);

  // ---------------- the village inside (local x, z; front = +z) ----------------
  const winM = glow("#ffc46b", 1.6), doorM = std("#6a3a22"), trimM = std("#f2efe8");
  const house = (x, z, ry, wall, chimX, kind) => {
    const g = new THREE.Group(); g.position.set(GX + x, 0, GZ + z); g.rotation.y = ry;
    const bd = box(8, 7, 6.6, std(wall)); bd.position.y = 3.5 + GROUND; g.add(bd);
    const sh = new THREE.Shape(); sh.moveTo(-4.0, 0); sh.lineTo(4.0, 0); sh.lineTo(0, 4.3); sh.closePath();
    const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 9, bevelEnabled: false }), snowM); rf.rotation.y = HP; rf.position.set(-4.5, 7 + GROUND, 0); g.add(rf);   // a snowy gable roof, ridge along x
    const eave = box(9.2, 0.45, 8.2, trimM); eave.position.y = 7.05 + GROUND; g.add(eave);
    for (const wx of [-2.3, 2.3]) { const w = box(1.5, 1.7, 0.2, winM); w.position.set(wx, 4.3, 3.35); g.add(w); const sill = box(1.9, 0.25, 0.45, trimM); sill.position.set(wx, 3.35, 3.4); g.add(sill); }
    const d = box(1.7, 3.1, 0.2, doorM); d.position.set(0, 1.56, 3.35); g.add(d);
    const wr = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.17, 8, 20), std("#2f7a3a")); wr.position.set(0, 2.5, 3.5); g.add(wr);
    // the chimney: hollow (4 walls) so a present (and Dad) can go down it; on the front roof slope, its top at y 12.9
    const ch = new THREE.Group(); ch.position.set(chimX, 0, 1.0); const brick = std("#a2452f", { roughness: 0.9 });
    const CW = 3.4, CD = 2.8, T = 0.38, y0 = 7.6, y1 = 12.9;
    for (const [px, pz, w, dd] of [[0, CD / 2 - T / 2, CW, T], [0, -CD / 2 + T / 2, CW, T], [CW / 2 - T / 2, 0, T, CD], [-CW / 2 + T / 2, 0, T, CD]]) { const m = box(w, y1 - y0, dd, brick); m.position.set(px, (y0 + y1) / 2, pz); ch.add(m); }
    for (const [px, pz, w, dd] of [[0, CD / 2, CW + 0.4, 0.5], [0, -CD / 2, CW + 0.4, 0.5], [CW / 2, 0, 0.5, CD + 0.4], [-CW / 2, 0, 0.5, CD + 0.4]]) { const m = box(w, 0.4, dd, snowM); m.position.set(px, y1 + 0.2, pz); ch.add(m); }   // a snowy rim (open: things go down it)
    const hole = box(CW - 2 * T, 0.05, CD - 2 * T, std("#140c08")); hole.position.y = y1 + 0.43; hole.userData.nd = "skip"; ch.add(hole);   // the dark opening (paint)
    g.add(ch); g.userData.chim = ch; g.userData.top = y1 + 0.4;
    tagW(g, kind); scene.add(g); return g;
  };
  W.houses = [house(-11.5, -10.5, 0.55, "#7fb6d9", 1.6, "houseA"), house(0, -14.2, 0, "#f2c86b", 1.9, "houseB"), house(11.5, -10.5, -0.55, "#e58a8a", -1.6, "houseC")];
  // lamp post (Hex grabs it in the shake)
  const lamp = new THREE.Group(); lamp.position.set(...P(-7.5, 0, 2.5));
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 9.2, 16), std("#1f2630", { metalness: 0.6, roughness: 0.4 })); pole.position.y = 4.6; lamp.add(pole);
  const lbase = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.75, 0.8, 16), pole.material); lbase.position.y = 0.4; lamp.add(lbase);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.45, 1.3, 6), glow("#ffd89a", 2.6)); head.position.y = 9.8; lamp.add(head);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.8, 6), std("#1f2630")); hat.position.y = 10.85; lamp.add(hat);
  const lampL = new THREE.PointLight(0xffc27a, 120, 38, 2); lampL.position.y = 9.4; lamp.add(lampL);
  tagW(lamp, "lamp"); scene.add(lamp); W.lamp = lamp;
  // the Christmas tree (front right)
  const tree = new THREE.Group(); tree.position.set(...P(14.5, 0, 6.5)); const tg = std("#1f6b3a", { roughness: 0.85 });
  [[3.4, 3.6, 2.2], [2.7, 3.2, 4.6], [1.9, 2.8, 6.8], [1.1, 2.2, 8.7]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), tg); c.position.y = y; tree.add(c); });
  const trunk = box(0.8, 1.2, 0.8, std("#5a3a22")); trunk.position.y = 0.6; tree.add(trunk);
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.6), glow("#ffd34a", 3)); star.position.y = 10.4; tree.add(star);
  const bulbC = ["#ff4a4a", "#ffd34a", "#4ab8ff", "#ff7af0", "#7aff8a"];
  for (let i = 0; i < 26; i++) { const t = i / 26, y = 1.4 + t * 8.0, r = 3.3 * (1 - t) + 0.4, a = i * 2.4; const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), glow(bulbC[i % 5], 2.4)); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); tree.add(b); }
  tagW(tree, "tree"); scene.add(tree);
  // the snowbank (front left, bar 5): a lumpy pile
  const bank = new THREE.Group(); bank.position.set(...P(-12.5, 0, 10.5));
  [[0, 0, 0, 4.2], [3.2, 0, 1.2, 3.2], [-3.0, 0, 0.6, 2.0], [1.0, 1.4, -0.6, 3.0], [-1.4, 1.2, 1.6, 2.6]].forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14, 0, TAU, 0, HP * 1.1), snowM2); s.position.set(x, y - 0.6, z); s.scale.y = 1.35; bank.add(s); });
  tagW(bank, "snowbank"); bank.visible = false; scene.add(bank); W.bank = bank;

  // snow inside the globe (Points; never a solid), kept inside the glass
  const NS = 1400, pos = new Float32Array(NS * 3), seed = []; let s = 777; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < NS; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * (RG - 1.0); seed.push([Math.cos(a) * r, rnd() * 26, Math.sin(a) * r, 0.5 + rnd() * 0.8, rnd() * TAU]); }
  const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const flake = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.45, "rgba(255,255,255,0.75)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  W.snow = new THREE.Points(sgeo, new THREE.PointsMaterial({ size: 0.22, map: flake, transparent: true, depthWrite: false, color: 0xf4f8ff, sizeAttenuation: true }));
  W.snow.frustumCulled = false; W.snow.userData.nd = "skip"; scene.add(W.snow);
  W.snowAt = (f, storm, cam) => {   // storm 0..1: the flakes blast up and swirl (the shake)
    const t = f / 30;
    for (let i = 0; i < NS; i++) { const [x0, y0, z0, v, ph] = seed[i];
      let y = ((y0 - v * t) % 26 + 26) % 26, x = x0 + 0.5 * Math.sin(0.6 * t + ph), z = z0 + 0.4 * Math.cos(0.5 * t + ph);
      if (storm > 0) { const a = ph + 3.0 * t; x += storm * 6 * Math.cos(a); z += storm * 6 * Math.sin(a); y += storm * 6 * Math.sin(2.1 * t + ph); }
      const dx = x, dy = y - CY, dz = z, d = Math.hypot(dx, dy, dz), lim = R - 0.8;
      if (d > lim) { x *= lim / d; y = CY + dy * lim / d; z *= lim / d; } if (y < 0.2) y = 0.2;
      let X = GX + x, Z = GZ + z; if (cam && Math.hypot(X - cam[0], y - cam[1], Z - cam[2]) < 2.6) y = -60;
      pos[3 * i] = X; pos[3 * i + 1] = y; pos[3 * i + 2] = Z; }
    sgeo.attributes.position.needsUpdate = true; };

  // ---------------- Santa (the owner's model, painted), the sleigh, 4 reindeer ----------------
  W.santa = tagW(SANTA.scene, "santa"); W.santa.userData.name = "santa"; W.santa.scale.setScalar(6.2 / 1.9); W.santa.visible = false; scene.add(W.santa);
  W.sj = {}; W.santa.traverse((o) => { if (["body", "head", "armL", "armR", "legL", "legR"].includes(o.name)) W.sj[o.name] = o; });
  W.sleigh = tagW(SLEIGH.scene, "sleigh"); W.sleigh.userData.name = "sleigh"; W.sleigh.scale.setScalar(10 / 947); W.sleigh.visible = false; scene.add(W.sleigh);
  W.deer = []; for (let i = 0; i < 4; i++) { const d = DEER.scene.clone(true); d.traverse((o) => { if (/hitbox/i.test(o.name)) o.visible = false; });
    tagW(d, "reindeer" + i); d.userData.name = "reindeer"; d.scale.setScalar(2.7); d.visible = false; scene.add(d);
    const mx = new THREE.AnimationMixer(d), acts = {}; for (const c of DEER.animations) acts[c.name] = mx.clipAction(c);
    W.deer.push({ o: d, mx, acts }); }
  W.deerAnim = (i, name, t) => { const D = W.deer[i]; for (const [n, a] of Object.entries(D.acts)) { a.enabled = n === name; if (n === name) { a.play(); a.time = t % a.getClip().duration; a.weight = 1; } }
    D.mx.update(0); D.o.updateMatrixWorld(true); };

  // ---------------- the room (moves with the globe the other way: translation only) ----------------
  const ROOM = new THREE.Group(); ROOM.userData.kind = "room"; scene.add(ROOM); W.room = ROOM;
  const tableM = std("#20130b", { roughness: 0.7 }), wallM = std("#1a1626", { roughness: 0.95 }), floorM = std("#221a18", { roughness: 0.9 });
  const tab = box(520, 8, 330, tableM); tab.position.set(0, TABLE - 4, -40); ROOM.add(tab); tab.userData.ground = true;
  const flr = box(2600, 4, 2600, floorM); flr.position.set(0, FLOOR - 2, 0); flr.userData.ground = true; ROOM.add(flr);
  for (const [x, z, w, d] of [[0, -900, 2600, 10], [0, 1300, 2600, 10], [-1300, 200, 10, 2600], [1300, 200, 10, 2600]]) { const m = box(w, 1400, d, wallM); m.position.set(x, FLOOR + 700, z); ROOM.add(m); }
  const ceil = box(2600, 10, 2600, wallM); ceil.position.set(0, FLOOR + 1400, 200); ROOM.add(ceil);
  // fairy lights: drooping strings on the back wall (warm, they turn to bokeh behind the glass)
  const fairy = glow("#ffcf8a", 3.2), fairy2 = glow("#ff9a5a", 3.0);
  for (let s2 = 0; s2 < 4; s2++) for (let i = 0; i <= 26; i++) { const u = i / 26, x = -700 + 1400 * u, y = FLOOR + 380 + 90 * s2 - 70 * Math.sin(Math.PI * fr(u * 3)) ;
    const b = new THREE.Mesh(new THREE.SphereGeometry(5, 10, 8), (i + s2) % 3 ? fairy : fairy2); b.position.set(x, y, -890 + 2); ROOM.add(b); }
  // the desk lamp (the warm key on him and the glass) left of the globe
  const dl = new THREE.Group(); dl.position.set(-150, TABLE, -60);
  const dlb = new THREE.Mesh(new THREE.CylinderGeometry(18, 22, 5, 24), std("#2a2a30", { metalness: 0.6 })); dlb.position.y = 2.5; dl.add(dlb);
  const dla = box(4, 120, 4, dlb.material); dla.position.set(0, 62, 0); dl.add(dla);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(26, 30, 24, 1, true), std("#c98a2a", { side: THREE.DoubleSide, emissive: "#ffb35a", emissiveIntensity: 0.6 })); shade.position.set(14, 122, 10); shade.rotation.z = -0.7; dl.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(7, 12, 10), glow("#fff1c8", 4)); bulb.position.set(20, 114, 12); dl.add(bulb);
  ROOM.add(dl);
  tagW(ROOM); ROOM.userData.kind = "room";
  W.key = new THREE.PointLight(0xffb870, 5200, 0, 1.4); W.key.position.set(-120, TABLE + 110, -30); ROOM.add(W.key);   // the lamp's warm light (on him + the glass)
  W.keyIn = new THREE.PointLight(0xffc890, 700, 90, 1.6); W.keyIn.position.set(-40, 45, -10); ROOM.add(W.keyIn);     // the same lamp, felt inside the globe

  // ---------------- the monster "lanky" (TEST 1's build; his root in the ROOM) ----------------
  const L = CH.lanky, k = KM, zc = RIG.zc, V3 = THREE.Vector3; ROOM.add(L.root);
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
    m.userData.nd = "skip"; m.userData.proxy = q.bone; if (q.bone === "head") W.headBox = m; if (q.bone === "R.wr") { m.userData.name = "claw"; W.clawR = m; } if (q.bone === "L.wr") { m.userData.name = "claw"; W.clawL = m; } JN[q.bone].add(m);
  }
  const HF = RIG.hat, mhat = santaHat(HF.s, HF.rz); mhat.children[0].scale.y = HF.cuffY; mhat.children[0].position.y = HF.cuffAt;
  mhat.position.set(HF.x, HF.y, HF.z); mhat.rotation.x = HF.rx; L.headG.add(mhat);
  // his big headphones (DJ): two cups on the sides of his box head + a band over the hat's cuff
  const hpM = std("#15161b", { roughness: 0.35, metalness: 0.3 }), hpA = glow("#3ef0ff", 2.2), hp = new THREE.Group(); W.ringM = hpA;
  for (const sx of [-1, 1]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 24), hpM); cup.rotation.z = HP; cup.position.set(sx * 0.6, 0, 0); hp.add(cup);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 8, 24), hpA); ring.rotation.y = HP; ring.position.set(sx * 0.74, 0, 0); hp.add(ring); }
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.07, 10, 32, Math.PI), hpM); band.position.set(0, 0.02, 0); hp.add(band);
  hp.position.set(-0.0, -0.08, 0.36); hp.rotation.x = 0.25; L.headG.add(tagW(hp)); W.phones = hp;
  L.root.scale.setScalar(LS); L.pose({}); L.root.updateMatrixWorld(true);
  let src = null; MON.scene.traverse((o) => { if (o.isMesh) src = o; });
  const n = src.geometry.attributes.position.count, pa = src.geometry.attributes.position.array, na = src.geometry.attributes.normal.array;
  const P0 = new Float32Array(n * 3), N0 = new Float32Array(na), BI = SKIN.subarray(0, 4 * n), BW = SKIN.subarray(4 * n, 8 * n);
  for (let i = 0; i < n; i++) { P0[3 * i] = pa[3 * i] * k; P0[3 * i + 1] = pa[3 * i + 1] * k; P0[3 * i + 2] = (pa[3 * i + 2] - zc) * k; }
  const mg = new THREE.BufferGeometry(); mg.setIndex(src.geometry.index); mg.setAttribute("uv", src.geometry.attributes.uv);
  const gp = new THREE.BufferAttribute(new Float32Array(P0), 3), gn = new THREE.BufferAttribute(new Float32Array(N0), 3);
  gp.setUsage(THREE.DynamicDrawUsage); gn.setUsage(THREE.DynamicDrawUsage); mg.setAttribute("position", gp); mg.setAttribute("normal", gn);
  const skinM = src.material; skinM.metalness = 0; skinM.roughness = 1.2; skinM.color.setScalar(1.35);
  const gm = new THREE.Mesh(mg, skinM); gm.matrixAutoUpdate = false; gm.frustumCulled = false; gm.castShadow = gm.receiveShadow = true;
  gm.userData.nd = "hide"; gm.userData.ndDraw = true; gm.userData.name = "lanky"; scene.add(gm); W.gm = gm;
  const BL = RIG.bones.map((b) => JN[b]), rootInv = new THREE.Matrix4(), tmp = new THREE.Matrix4(), M = new Float32Array(12 * BL.length);
  const rest = BL.map((o) => new THREE.Matrix4().multiplyMatrices(rootInv.copy(L.root.matrixWorld).invert(), o.matrixWorld).invert());
  W.skin = () => {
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
  W.V3 = V3;
  // presents (kit): a box + a ribbon cross + a bow; origin at the bottom centre
  const present = (c, rb, s) => { const g = new THREE.Group(), m = std(c, { roughness: 0.5 }), r = std(rb, { roughness: 0.4, metalness: 0.3 });
    const b = box(s, s * 0.85, s, m); b.position.y = s * 0.425; g.add(b);
    const r1 = box(s * 1.02, s * 0.87, s * 0.18, r); r1.position.y = s * 0.425; g.add(r1); const r2 = box(s * 0.18, s * 0.87, s * 1.02, r); r2.position.y = s * 0.425; g.add(r2);
    for (const sx of [-1, 1]) { const bow = new THREE.Mesh(new THREE.TorusGeometry(s * 0.17, s * 0.06, 6, 12), r); bow.position.set(sx * s * 0.16, s * 0.93, 0); bow.rotation.y = HP * 0.3 * sx; g.add(bow); }
    tagW(g, "present"); g.userData.name = "present"; g.traverse((m) => { if (m.isMesh) m.userData.grip = true; }); g.visible = false; scene.add(g); return g; };
  W.gifts = [present("#d8282e", "#f2c21b", 1.7), present("#2f8f4f", "#e84a4a", 1.5), present("#3a6fd8", "#f4f4f4", 1.6), present("#f2c21b", "#c41e2a", 1.4)];
  // Nana's cocoa (held: origin = the grip bottom, the mug body is the grip)
  const mug = new THREE.Group(), mm = std("#e8e2d6", { roughness: 0.4 }), body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.85, 18), mm); body.position.y = 0.425; body.userData.grip = true; mug.add(body);
  const coco = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.05, 18), std("#6b3a20")); coco.position.y = 0.8; mug.add(coco);
  const mallow = box(0.22, 0.16, 0.22, std("#fff8f0")); mallow.position.set(0.08, 0.86, -0.05); mug.add(mallow);
  const hdl = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 14), mm); hdl.position.set(0.48, 0.45, 0); mug.add(hdl);
  tagW(mug, "cocoa"); mug.userData.name = "cocoa"; mug.visible = false; scene.add(mug); W.mug = mug;
  W.rip = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.0, 40), new THREE.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    r.userData.nd = "skip"; r.visible = false; scene.add(r); W.rip.push(r); }   // the glass rings where a reindeer bonks it (paint, never a solid)
  W.faceL = new THREE.PointLight(0xfff0dc, 0, 26, 1.8); scene.add(W.faceL);   // a soft fill on the shot's star (the tree/lamp glow), placed per shot
  W.townGlow = new THREE.PointLight(0xffd6a0, 0, 60, 1.6); scene.add(W.townGlow);   // the end: the town's warm glow lights his face through the glass
  return W;
}

// ---------------- the monster's moves (room frame): both claws hang beside the globe, pointing down, and hold it like a ball ----------------
// solved numerically (scratch coordinate search over shRX/shRZ/elR/wrR/waistX/neckX + his root): GRIP puts the claw centres at x +-31.6,
// y 24.9, z 1.7 (the glass's upper sides; the fingertips 1 above the snow, so they never touch the wooden base), his face 26 above, 45 behind them
const GRIP = { shRX: -1.2, shLX: -1.2, shRZ: -0.081, shLZ: 0.081, elR: -0.855, elL: -0.855, wrR: 0.942, wrL: 0.942, waistX: 0.28, neckX: -0.123 };
const RT = [0, FLOOR, -108.6];   // his root in the room frame
const arms = (dx, dz = 0, o = {}) => ({ ...GRIP, shRX: GRIP.shRX + dx, shLX: GRIP.shLX + dx, shRZ: GRIP.shRZ + dz, shLZ: GRIP.shLZ + dz, ...o });   // dx < 0 = up; dz = both arms sideways
const PEEK = 470;   // he has it at his eye
const F0 = arms(-0.15);   // frame 0: his claws up over the glass, coming down on it
const mixP = (a, c, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(c)])) o[key] = lerp(a[key] || 0, c[key] || 0, k); return o; };
// the shake: he holds it low and leans back (the globe 12 above the table), so his face is ~70 above the snow: out of every inside shot
// until the reveal; j = a jolt up (the globe 5 higher), dz = a sway
const SHAKE = (j = 0, dz = 0) => arms(0.5 - 0.1 * j, dz, { waistX: -0.25, neckX: -0.3 });
const PEEKA = arms(-0.6, 0, { elR: GRIP.elR + 0.8, elL: GRIP.elL + 0.8, waistX: 0.3, neckX: -0.3 });   // the end: up at his eye (solved: face 18 above, 50 behind its centre)
function mPose(f) {
  const b = (f - DROP) / BEAT;
  if (f < GRAB) return mixP(F0, GRIP, sm(f / (GRAB - 2)));                                                          // frame 0: he peers down into it, the claws close around the glass
  if (f < DROP) return mixP(GRIP, SHAKE(), sm((f - GRAB) / (DROP - GRAB)));                                          // the lift
  if (f < BAR(5)) return SHAKE(pk(b, 5), 0.05 * Math.sin(Math.PI * b));                                            // bars 1-5: a jolt up on every beat
  if (f < BAR(6)) return SHAKE(0, 0.16 * Math.sin(Math.PI * (b - 0.25)));                                           // bar 6: left, right, left, right
  if (f < BAR(7)) return SHAKE(0.6 * pk(b), 0.06 * Math.sin(Math.PI * b));                                          // bar 7: he dances with it
  if (f < HIT) { const k = sm((f - BAR(7)) / (PEEK - BAR(7))); return { ...mixP(SHAKE(), PEEKA, k), neckZ: 0.1 * Math.sin(Math.PI * b) }; }   // he lifts it up to his eye, nodding on the beat
  const j = Math.exp(-(f - HIT) / 3);                                                                                // the last hit: he shakes it again
  return { ...PEEKA, shRX: PEEKA.shRX - 0.35 * j, shLX: PEEKA.shLX - 0.35 * j, neckX: PEEKA.neckX + 0.2 * j };
}
// ---------------- the town's moves ----------------
const legs = (k) => ({ knL: k, knR: k, hipLX: -k / 2, hipRX: -k / 2, anL: -k / 2, anR: -k / 2 });
const SHOCK = { shLZ: -1.15, shRZ: 1.15, elL: -0.7, elR: -0.7, neckX: -0.3 };
const FLY = (t) => ({ shLZ: -1.5 - 0.5 * Math.sin(t), shRZ: 1.5 + 0.5 * Math.sin(t + 1.3), elL: -0.6, elR: -0.6, hipLZ: -0.4, hipRZ: 0.4, knL: 0.6 + 0.5 * Math.sin(1.3 * t), knR: 0.6 + 0.5 * Math.sin(1.3 * t + 2) });
const REACH = (t = 0) => ({ shLX: -3.0, shRX: -3.0, shLZ: -0.12, shRZ: 0.12, elL: -0.05, elR: -0.05, hipLZ: -0.25 + 0.15 * Math.sin(t), hipRZ: 0.25 + 0.15 * Math.sin(t + 1), knL: 0.25, knR: 0.25 });
const WAVE = (t) => ({ shLX: -0.3, shLZ: -2.55 - 0.3 * Math.sin(t), elL: -0.35, shRX: -0.3, shRZ: 2.55 + 0.3 * Math.sin(t + 2), elR: -0.35, neckX: -0.4 });
function pump(b) { const up = pk(b), d = 0.5 + 0.5 * Math.cos(TAU * b);
  return { ...legs(0.12 + 0.34 * d), shLX: -(0.95 + 1.6 * up), shRX: -(0.95 + 1.6 * up), shLZ: -0.3, shRZ: 0.3, elL: -(1.75 - 1.35 * up), elR: -(1.75 - 1.35 * up), waistY: 0.16 * Math.cos(Math.PI * b), neckX: 0.1 * d - 0.04 }; }
function wavy(q) { const w = Math.PI * q, ph = (i) => Math.sin(w - i * 0.9);
  return { shLX: -HP, shRX: -HP, shLZ: -HP, shRZ: HP, shLY: 0.3 * ph(2), shRY: -0.3 * ph(3), elL: -0.55 * ph(1), elR: -0.55 * ph(4), wrL: -0.6 * ph(0), wrR: -0.6 * ph(5), sway: 0.16 * Math.sin(w - 2.25), neckZ: 0.1 * Math.sin(w - 2.25), ...legs(0.1 + 0.18 * (0.5 + 0.5 * Math.cos(TAU * q))) }; }
const SIP = (b) => { const s = sm(0.5 + 0.5 * Math.sin(Math.PI * b / 2)); return { shRX: -0.55 - 1.0 * s, shRZ: -0.15 - 0.2 * s, elR: -1.35 - 0.6 * s, shLZ: -0.08, elL: -0.15, neckX: -0.05 * s }; };   // Nana: cocoa up to her lips every 2 beats, calm

export function shot(f, A) {
  if (f >= END) { if (B) B.gm.visible = false; return endEp(A); }
  const { CH, placeChar, camera, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, V = B.V3;
  camera.up.set(0, 1, 0);
  H.lamps(false);
  S.look = "room"; S.sunFrom = [8, 70, -34]; S.center = P(0, 0, 0); S.shadowR = 34; S.fog = [700, 2600];
  const b = (f - DROP) / BEAT;
  for (const k of HUMANS) CH[k].root.visible = false;
  for (const o of [B.santa, B.sleigh, B.mug, ...B.gifts, ...B.deer.map((d) => d.o), ...B.rip]) o.visible = false;
  B.bank.visible = f >= BAR(4); B.faceL.intensity = 0; B.townGlow.intensity = 0;

  // ---- the monster in the room; the globe follows his claws once he has it (the ROOM moves the other way). yaw = he turns the globe
  // in his claws (the room turns around the globe's axis), so his body is always straight behind the shot's aim: never cut at a frame side
  const L = CH.lanky; let headW = null;
  const mid = () => { const a = B.room.worldToLocal(B.clawR.getWorldPosition(new V())), c = B.room.worldToLocal(B.clawL.getWorldPosition(new V())); return a.add(c).multiplyScalar(0.5); };
  const monster = (yaw) => {
    B.room.position.set(GX, 0, GZ); B.room.rotation.set(0, 0, 0); B.room.updateMatrixWorld(true);
    if (B.grip0 === undefined) { placeChar(L, RT, 0, GRIP, "grin", 0); L.root.updateMatrixWorld(true); B.grip0 = mid(); }
    placeChar(L, RT, 0, mPose(f), "grin", 0); L.root.updateMatrixWorld(true);
    const w0 = mid(), G = f < GRAB ? new V() : new V(w0.x - B.grip0.x, w0.y - B.grip0.y, w0.z - B.grip0.z); G.applyAxisAngle(new V(0, 1, 0), yaw);
    B.room.rotation.set(0, yaw, 0); B.room.position.set(GX - G.x, -G.y, GZ - G.z); B.room.updateMatrixWorld(true); L.root.updateMatrixWorld(true); B.skin();
    headW = L.headG.getWorldPosition(new V());
    const lit = f >= BAR(7) ? sm((f - BAR(7)) / 10) : 0;   // the reveal: the desk lamp warms him up, his headphones light up
    B.key.intensity = 5200 * lit; B.ringM.emissiveIntensity = 0.15 + 2.2 * lit; B.keyIn.intensity = 300 + 400 * lit;
    return headW; };
  const yawOf = (pos, look) => {   // where the aim's ray meets the circle he stands on (radius = his root's distance from the globe's axis)
    const px = pos[0] - GX, pz = pos[2] - GZ; let dx = look[0] - pos[0], dz = look[2] - pos[2]; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
    const Rr = -RT[2], bb = px * dx + pz * dz, t = -bb + Math.sqrt(Math.max(0, bb * bb - (px * px + pz * pz - Rr * Rr)));
    return Math.atan2(-(px + t * dx), -(pz + t * dz)); };

  // ---- helpers ----
  const put = (k, pos, ry, pose, face, rz = 0, rx = 0) => { const c = CH[k]; placeChar(c, pos, ry, pose, face, 0); c.root.rotation.order = "XYZ"; c.root.rotation.set(rx, ry, rz); c.root.visible = true; c.root.updateMatrixWorld(true); return c; };
  const dnc = (k, name, x, z, ry, b, face) => danceAt({ placeChar, THREE, H }, CH[k], name, b, P(x, GROUND, z), ry, face);
  const stand = (k, x, z, ry, pose, face) => { const c = put(k, P(x, GROUND, z), ry, pose, face); H.feet(c, GROUND); return c; };
  const wp = (o, off) => o.localToWorld(off ? new V(...off) : new V());
  const hands = (c) => wp(c.L.wr, [0, -0.3, 0]).add(wp(c.R.wr, [0, -0.3, 0])).multiplyScalar(0.5);
  const ankles = (c) => wp(c.LL.an).add(wp(c.RL.an)).multiplyScalar(0.5);
  const moveBy = (c, from, to) => { c.root.position.x += to.x - from.x; c.root.position.y += to.y - from.y; c.root.position.z += to.z - from.z; c.root.updateMatrixWorld(true); };
  const ground = (o, gy = GROUND) => { o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o); o.position.y += gy - bb.min.y; o.updateMatrixWorld(true); };
  const santa = (pos, ry, p = {}, rz = 0, rx = 0) => { const o = B.santa, j = B.sj; o.visible = true; o.position.set(...pos); o.rotation.set(rx, ry, rz);
    j.head.rotation.set(p.hx || 0, p.hy || 0, p.hz || 0); j.armL.rotation.set(p.lx || 0, 0, p.lz || 0); j.armR.rotation.set(p.rx || 0, 0, p.rz || 0);
    j.legL.rotation.set(p.llx || 0, 0, p.llz || 0); j.legR.rotation.set(p.rlx || 0, 0, p.rlz || 0); H.actor(o); o.updateMatrixWorld(true); return o; };
  const SDANCE = (q) => ({ lz: -2.3 - 0.4 * Math.sin(Math.PI * q), rz: 2.3 + 0.4 * Math.sin(Math.PI * q + Math.PI), hz: 0.15 * Math.sin(Math.PI * q), llx: -0.3 * Math.max(0, Math.sin(Math.PI * q)), rlx: -0.3 * Math.max(0, -Math.sin(Math.PI * q)) });
  const deer = (i, pos, ry, anim, t, rx = 0, rz = 0) => { const D = B.deer[i], o = D.o; o.visible = true; o.rotation.order = "YXZ"; o.position.set(...pos); o.rotation.set(rx, ry, rz); o.scale.setScalar(2.7); B.deerAnim(i, anim, t); H.actor(o); return o; };
  const gift = (i, pos, ry = 0, rz = 0) => { const g = B.gifts[i]; g.visible = true; g.position.set(...pos); g.rotation.set(0, ry, rz); g.userData.holder = undefined; H.actor(g); g.updateMatrixWorld(true); return g; };
  const nana = (x = 8.5, z = 9.5, ry = -0.35) => { const c = stand("nana", x, z, ry, SIP(b), "smile"); H.hold(B.mug, c, "nana", "R"); B.mug.rotation.y = ry; return c; };
  const roll = (a) => { const c = S.cam; if (!c || !a) return; const d = new V(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]).normalize(); camera.up.set(0, 1, 0).applyAxisAngle(d, a); };
  const shake = (amp) => { if (!S.cam || amp <= 0) return; if (!S.cam0) S.cam0 = { pos: [...S.cam.pos], look: [...S.cam.look] }; const j = amp * pk(b, 5), t = f * 1.9; S.cam.pos = S.cam.pos.map((v, i) => v + j * Math.sin(t + i * 2.1)); S.cam.look = S.cam.look.map((v, i) => v + 0.5 * j * Math.sin(1.3 * t + i)); };
  const fill = (at, I = 60) => { B.faceL.position.set(...at); B.faceL.intensity = I; };
  const DADIN = 197;   // Dad lands head-first in house B's chimney (beat 3 of bar 3)
  const dadInChimney = (kick) => { const top = B.houses[1].userData.top, cx = 1.9, cz = -14.2 + 1.0;
    const q = kick ? Math.sin(Math.PI * b) : 0;
    const c = put("dad", P(cx, top + 2.45, cz), 0, { shLX: -3.0, shRX: -3.0, shLZ: -0.1, shRZ: 0.1, hipLX: -0.45 * q - 0.1, hipRX: 0.45 * q - 0.1, knL: 0.2 + 0.3 * Math.max(0, q), knR: 0.2 + 0.3 * Math.max(0, -q) }, "shock", Math.PI);
    return c; };

  // =============================== SHOTS ===============================
  if (f < GRAB) {          // 1 FRAME 0: inside, Hex looking up in shock, the claws closing over the glass sky
    stand("hex", -1.0, 13.3, 0.3, { ...SHOCK, neckX: -0.5 }, "shock");
    H.move(0, GRAB - 1, P(1.5, 2.0, 20.0), P(-8.8, 29.7, -40), 76, { push: 0.015, drift: -0.14, rise: 0, blur: 1.6 });
    fill(P(1.0, 5, 18), 40);
    H.hook([["WE LIVE IN", "#ffffff"], ["A SNOW GLOBE", "#ff3b30"]]);
    H.mood("night"); S.look = "room";
  } else if (f < DROP) {   // 2 outside: the claws close on the glass and lift it (no face: he's above the frame)
    stand("hex", 1.5, 12.0, 0.15, { ...SHOCK, neckX: -0.45 }, "shock"); stand("mom", -5, 8, 0.2, SHOCK, "shock"); stand("ginger", 6, 7, -0.2, SHOCK, "shock"); nana(2, 8, -0.2);
    H.move(GRAB, DROP - 1, P(70, 12, 100), P(0, 24, 0), 46, { push: 0.05, drift: 1.0 });
    H.mood("amber"); S.look = "room";
  } else if (f < BAR(1)) { // 3 THE SHAKE (bar 1): the family flaps like a flag off the lamp post; the girl tumbles past; Nana sips
    const grip = new V(...P(-7.5, 7.6, 2.5)); let at = grip;
    [["hex", "shock"], ["mom", "horror"]].forEach(([k, face], i) => {
      const rz = HP + 0.3 + 0.32 * Math.sin(Math.PI * b - 0.9 * i);
      const c = put(k, P(0, 10, 2.5), 0, REACH(f * 0.5 + i), face, rz);
      moveBy(c, hands(c), at); at = ankles(c); });
    const u = (f - DROP) / (BAR(1) - DROP); put("ginger", P(5 - 10 * u, 4 + 10 * Math.sin(Math.PI * u), 9 - 3 * u), -0.2, FLY(f * 0.4), "laugh", -TAU * 1.1 * u);
    put("dad", P(-5 + 11 * u, 19 - 3 * Math.sin(Math.PI * u), -2), 0.3, FLY(f * 0.5 + 2), "shock", TAU * 0.8 * u + 1);
    nana(10, 11, -0.3);
    H.move(DROP, BAR(1) - 1, P(-1.5, 9.5, 24), P(-2.5, 7.0, 2), 60, { push: 0.06, drift: 0.8 }); shake(0.9); roll(0.05 * Math.sin(Math.PI * b));
    H.mood("night"); S.look = "room";
  } else if (f < BAR(2)) { // 4 bar 2 "Even Santa goes flying": Santa tumbles past, big; his sleigh flies the other way; one reindeer pinballs round the dome: BONK on every beat
    const u = (f - BAR(1)) / (BAR(2) - BAR(1)), C0 = new V(...P(0, CY, 0));
    B.sleigh.visible = true; B.sleigh.position.set(...P(15 - 30 * u, 14.5 + Math.sin(Math.PI * u), 0)); B.sleigh.rotation.set(0.2, 0.4, 0.25 * Math.sin(TAU * 2 * u)); H.actor(B.sleigh);
    santa(P(-1.0 + 6 * u, 8 + 4 * Math.sin(Math.PI * u), 6.5), 0.1, { lz: -2.3, rz: 2.3, llx: -0.5, rlx: 0.3, hx: -0.2 }, TAU * 0.3 * u - 0.45);
    const pts = [215, 325, 250, 290].map((a) => { const r = a * Math.PI / 180; return new V(...P(11 * Math.cos(r), 18.5, 11 * Math.sin(r))); }).concat([new V(...P(13, 17, 9))]);
    const k = Math.min(3, Math.floor((f - BAR(1)) / BEAT)), bf = BAR(1) + k * BEAT, t = Math.min(1, (f - bf) / BEAT), v = pts[k + 1].clone().sub(pts[k]).normalize();
    const p = pts[k].clone().lerp(pts[k + 1], sm(t)), o = deer(0, [p.x, p.y, p.z], 0, "running", f / 30);
    o.lookAt(p.clone().sub(v)); o.rotateZ(0.3 * Math.sin(f * 0.3));
    const sq = f - bf < 4 ? 0.72 : 1; o.scale.set(2.7 * (2 - sq) * 0.5 + 1.35, 2.7 * (2 - sq) * 0.5 + 1.35, 2.7 * sq);   // squash on the hit
    const rp = B.rip[k]; if (f - bf < 10) { const tt = (f - bf) / 10, q = C0.clone().addScaledVector(pts[k].clone().sub(C0).normalize(), R - 0.05); rp.visible = true; rp.position.copy(q); rp.lookAt(C0); rp.scale.setScalar(1 + 5 * tt); rp.material.opacity = 0.9 * (1 - tt); }
    H.move(BAR(1), BAR(2) - 1, P(2, 2.0, 15), P(0, 19, -3), 72, { push: 0.04, drift: -0.8, blur: 1.5 }); shake(0.5);
    H.mood("night"); S.look = "room";
  } else if (f < 190) {    // 5a bar 3: a present drops down a chimney (beat 1), the girl catches one (beat 2)
    const g0 = B.houses[0], top0 = g0.userData.top, ch0 = g0.userData.chim.getWorldPosition(new V());
    if (f < BAR(2) + 6) { const t = (f - (BAR(2) - 10)) / 10; gift(0, [ch0.x, top0 + 14 * (1 - sm(Math.min(1, t))) - (t > 1 ? (t - 1) * 6 : 0), ch0.z], f * 0.2); if (B.gifts[0].position.y < top0 - 0.4) B.gifts[0].visible = false; }
    const c = stand("ginger", -4.5, 8.5, 0.25, f < BAR(2) + BEAT ? { shLX: -1.1, shRX: -1.1, shLZ: 0.25, shRZ: -0.25, elL: -0.35, elR: -0.35, neckX: -0.5 } : { shLX: -0.45, shRX: -0.45, shLZ: 0.2, shRZ: -0.2, elL: -0.5, elR: -0.5, neckX: 0.05 }, f < BAR(2) + BEAT ? "shock" : "laugh");
    const hp = hands(c), cf = BAR(2) + BEAT;
    if (f >= cf - 2) { const g = gift(1, [hp.x, hp.y + lerp(0.15, -0.8, sm((f - (cf - 2)) / 6)), hp.z + 0.35], 0.25); g.userData.holder = "ginger"; }   // lands on her hands, she pulls it in
    else { const t = sm((f - (cf - 14)) / 12); gift(1, [hp.x, hp.y + 0.15 + 16 * (1 - t), hp.z + 0.35], 0.25 + 3 * (1 - t)); }
    stand("hex", 1.5, 6, -0.25, SHOCK, "shock"); nana();
    H.move(BAR(2), 189, P(-1.5, 5.2, 18.5), P(-6.0, 7.5, -4), 52, { push: 0.06, drift: 0.7 }); shake(0.4);
    fill(P(-3, 6, 14), 35); H.mood("night"); S.look = "room";
  } else if (f < BAR(3)) { // 5b Dad lands head-first in house B's chimney (beat 3), his legs kick (beat 4)
    if (f < DADIN) { const t = (f - 190) / (DADIN - 190), top = B.houses[1].userData.top; put("dad", P(1.9 + 3 * (1 - t), top + 2.45 + 16 * (1 - t * t), -13.2), 0, { shLX: -3.0, shRX: -3.0, shLZ: -0.1, shRZ: 0.1 }, "shock", Math.PI - 0.5 * (1 - t)); }
    else dadInChimney(f >= DADIN + BEAT * 0.7);
    H.move(190, BAR(3) - 1, P(6.5, 10.0, 2.0), P(1.9, 14.0, -13.2), 40, { push: 0.08, drift: -0.6 }); shake(0.3); fill(P(5, 17, -7), 80);
    H.mood("night"); S.look = "room";
  } else if (f < BAR(4)) { // 6 bar 4: the globe tips: everyone slides into a pile against the front glass, faces squished (seen from outside)
    const u = sm((f - BAR(3)) / (2 * BEAT));
    const spot = (phi, r) => [Math.cos(phi) * r, Math.sin(phi) * r];
    [["mom", 1.35, "shock"], ["hex", 1.55, "horror"], ["ginger", 1.75, "horror"]].forEach(([k, phi, face], i) => {
      const [x1, z1] = spot(phi, 18.8), x = x1, z = lerp(6, z1, u), lean = 0.25 * sm((f - BAR(3) - 2 * BEAT) / 4);
      const c = put(k, P(x, GROUND, z), HP - phi, u < 1 ? { shLX: -1.4, shRX: -1.4, elL: -0.4, elR: -0.4, sway: -0.3, ...legs(0.3) } : { shLX: -1.75, shRX: -1.75, elL: -0.2, elR: -0.2 }, face, 0, lean); H.feet(c, GROUND);
      if (u >= 1) c.headG.scale.set(1.12, 1, 0.82); });
    const [sx, sz] = [0.5, lerp(2, 13, u)]; santa(P(sx, GROUND, sz), HP - 1.42, { lz: -2.6, rz: 2.6, hx: 0.1 }); ground(B.santa);
    const d = deer(0, P(lerp(-11.5, -12.0, u), 0, lerp(6, 12, u)), 0.8, "running", f / 30, 0, Math.PI); ground(d);
    gift(2, P(...(() => { const [x, z] = spot(0.95, lerp(14, 18.4, u)); return [x, GROUND, z]; })()), 0.4);
    gift(3, P(...(() => { const [x, z] = spot(2.1, lerp(14, 18.4, u)); return [x, GROUND, z]; })()), -0.3);
    dadInChimney(true); nana(17, 0, -0.9);
    H.move(BAR(3), BAR(4) - 1, P(0.4, 5.6, 36), P(0.4, 4.6, 18), 58, { push: 0.03, drift: 0.3 }); roll(-0.06 * sm((f - BAR(3)) / 8));
    H.mood("night"); S.look = "room";
  } else if (f < BAR(5)) { // 7 bar 5: it tips back: everyone slides into the snowbank; Santa pops out on top, beard full of snow
    const u = sm((f - BAR(4)) / BEAT), inB = f >= BAR(4) + BEAT, pop = sm((f - (BAR(4) + 2 * BEAT)) / 5);
    if (!inB) { [["mom", 1.0, 8.4, -15.0, 9.5], ["hex", 4.9, 11.9, -12.0, 13.0], ["ginger", 7.5, 10.5, -8.6, 11.6]].forEach(([k, x0, z0, x1, z1], i) => stand(k, lerp(x0, x1, u), lerp(z0, z1, u), -HP + 0.3, { shLX: -1.4, shRX: -1.4, shLZ: -0.2, shRZ: 0.2, elL: -0.4, elR: -0.4, sway: 0.3 }, "shock")); }
    else {   // stuck: Hex upside down, legs up; Mom and the girl, heads and shoulders out
      const q = Math.sin(Math.PI * b);
      put("mom", P(-15.0, 6.5, 9.5), 0.3 + Math.PI, { hipLX: -0.3 * q, hipRX: 0.3 * q, shLX: -3, shRX: -3 }, "shock", Math.PI);
      stand("hex", -12.0, 13.0, 0.2, legs(0.3), "laugh");
      stand("ginger", -8.6, 11.6, -0.3, legs(0.3), "laugh"); }
    if (pop > 0) santa(P(-10.9, GROUND + 4.6 * pop, 8.1), 0.25, { lz: -2.5, rz: 2.5, hz: 0.12 * Math.sin(f * 0.6) * pop });
    dadInChimney(true); nana(17, 0, -0.9);
    H.move(BAR(4), BAR(5) - 1, P(-3.5, 5.6, 28), P(-12.0, 4.5, 10), 46, { push: 0.08, drift: -0.6 }); shake(0.4);
    fill(P(-9, 7, 19), 45); H.mood("night"); S.look = "room";
  } else if (f < BAR(6)) { // 8 bar 6: the shaking goes left-right ON the beat: everyone slides in sync; Santa clocks it, starts dancing
    const sx = 0.7 * Math.sin(Math.PI * (b - 0.25)), lean = -0.25 * Math.cos(Math.PI * (b - 0.25)), dq = sm((f - (BAR(5) + 2 * BEAT)) / 6);
    [["mom", -5.2, 4.5, 0.2 + Math.PI, "twerk"], ["hex", -2.0, 6.0, 0.08, "floss"], ["ginger", 2.8, 6.0, -0.12, "shuffle"]].forEach(([k, x, z, ry, d]) => dnc(k, d, x + sx, z, ry, b, "grin"));   // each starts their own move
    santa(P(4.4 + sx, GROUND, 1.2), 0, dq > 0 ? SDANCE(b) : { lz: -0.9, rz: 0.9 }, lean * 0.5); ground(B.santa);
    [[-14.0, -1.0], [10.5, -1.5]].forEach(([x, z], i) => ground(deer(i, P(x + sx, 0, z), Math.PI + (i ? -0.4 : 0.4), "idle", f / 30 + i, 0, lean * 0.4)));
    dadInChimney(true); nana(17, 0, -0.9);
    H.move(BAR(5), BAR(6) - 1, P(-0.8, 6.0, 30), P(-0.8, 5.0, 2), 56, { push: 0.07, drift: 0.5 }); roll(0.06 * Math.sin(Math.PI * (b - 0.25)));
    H.mood("night"); S.look = "room";
  } else if (f < BAR(7)) { // 9 bar 7: EVERYONE dances: the family, Santa, the reindeer up on their back legs, Dad's legs in the chimney; Nana sips
    dnc("mom", "worm", -6.2, 7.5, 0.0, b, "laugh"); dnc("hex", "windmill", 1.6, 9.0, 0.1, b, "grin"); dnc("ginger", "robot", 6.0, 3.5, -0.12, b, "laugh");   // the tornado breakdance in the middle
    santa(P(3.4, GROUND, -3.0), 0, SDANCE(b), 0.08 * Math.sin(Math.PI * b)); ground(B.santa);
    [[-14.0, -1.0], [10.5, -1.5], [-8.5, -2.0], [8.0, -2.5]].forEach(([x, z], i) => ground(deer(i, P(x, 0, z), Math.PI + (x < 0 ? 0.35 : -0.35), "walk", f / 30 + i * 0.25, 1.05 + 0.08 * pk(b), 0.12 * Math.sin(Math.PI * b + i))));
    dadInChimney(true); nana(17, 0, -0.9);
    H.move(BAR(6), BAR(7) - 1, P(-0.3, 4.2, 33), P(-0.3, 5.0, 0), 62, { push: 0.1, drift: -0.6 });
    H.mood("night"); S.look = "room";
  } else if (f < AGAIN) {  // 10a bar 8: THE REVEAL: the camera pulls out through the glass: the monster, in headphones, the globe in his claws
    [["mom", -6.6, 4.5, 0.2], ["hex", -2.4, 6.0, 0.08], ["ginger", 3.8, 6.0, -0.12]].forEach(([k, x, z, ry], i) => stand(k, x, z, ry, pump(b + 0.1 * i), "laugh"));   // Mom 0.6 further out: their pumping hands met at f461
    santa(P(0.8, GROUND, 3.6), 0, SDANCE(b)); ground(B.santa);
    [[-14.0, -1.0], [10.5, -1.5]].forEach(([x, z], i) => ground(deer(i, P(x, 0, z), Math.PI + (x < 0 ? 0.35 : -0.35), "walk", f / 30 + i * 0.25, 1.05)));
    dadInChimney(true); nana();
    const p0 = P(30, 25, 175), p1 = P(16, 30, 128), lk0 = P(0, 26, -20);
    monster(yawOf(p0, lk0)); const lk = new V(...P(0, 14, 0)).lerp(headW, 0.45).toArray();
    H.move(BAR(7), AGAIN - 1, p0, lk, 50, { push: 0, drift: 0 }); const k = sm((f - BAR(7)) / (AGAIN - 1 - BAR(7)));
    S.cam = { pos: p0.map((v, i) => lerp(v, p1[i], k)), look: lk, fov: lerp(50, 46, k) };
    H.mood("amber"); S.look = "room";
  } else {                 // 10b bar 8 beat 3: over his shoulder, he peeks in; the whole town waves up at him. 11: the last hit, he shakes it again
    monster(yawOf(P(0, 1.5, 20.6), P(-1, 30, -30))); const C0 = new V(...P(0, 8, 0));
    const face = (x, z) => Math.atan2(headW.x - (GX + x), headW.z - (GZ + z));
    const kf = Math.min(1, Math.max(0, (f - HIT) / 15)), fly = f >= HIT ? Math.sin(Math.PI * kf) : 0;
    [["mom", -4.0, 1.0], ["hex", -0.6, 3.5], ["ginger", 3.2, 1.5]].forEach(([k, x, z], i) => { const c = put(k, P(x + [-1.5, -4, 3][i] * kf, GROUND + [5, 2.5, 6.5][i] * fly, z), face(x, z), fly > 0 ? { ...WAVE(f * 0.5 + i), ...legs(0.5) } : WAVE(f * 0.45 + i * 1.3), "laugh", 0.3 * fly * (i - 1)); if (!fly) H.feet(c, GROUND); });
    const so = santa(P(5.0, GROUND, -4.0), face(5.0, -4.0), { lz: -2.5 - 0.3 * Math.sin(f * 0.45), rz: 2.5 + 0.3 * Math.sin(f * 0.45 + 2) }); if (!fly) ground(so); else so.position.y += 10 * fly;
    nana(-12.0, -3.0, face(-12.0, -3.0));
    dadInChimney(true);
    const lk = new V(...P(0, 6, 8)).lerp(headW, 0.3);
    H.move(AGAIN, END - 1, P(0, 1.5, 20.6), lk.toArray(), 62, { push: 0.05, drift: 0.5, blur: 1.6 }); if (f >= HIT) shake(1.2);
    fill(P(0, 6, 17), 40); H.mood("night"); S.look = "room";
    B.townGlow.position.copy(headW).lerp(C0, 0.45); B.townGlow.intensity = 900;
  }
  if (!headW) { const c = S.cam0 || S.cam, y = yawOf(c.pos, c.look); monster(f < GRAB ? y - 0.1 : f >= DROP ? y + Math.PI : y); }
  if (f < GRAB) { B.townGlow.position.copy(headW).lerp(new V(...P(0, 8, 0)), 0.45); B.townGlow.intensity = 260; }   // frame 0: the town's glow on his face
  B.snowAt(f, f >= DROP && f < BAR(6) ? 0.5 * pk(b, 2) + 0.25 : f >= HIT ? 0.8 : 0, S.cam && S.cam.pos);
  return S;
}
