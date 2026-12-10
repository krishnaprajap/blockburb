// TOWN-TEST 1 "Jingle Bell Phonk" (owner, 11 Dec 2026): Hex says ONE line, the phonk drops, the whole street dances on the beat in
// Santa hats, and a giant skinny grinning thing in a too-small Santa hat dances behind them. "Even him." -> the camera finds him.
// The music never stops until the last hit: everyone freezes, he does one more move, hard cut (it loops to frame 0).
// 🔴 rules: engine/template/story.js header + hq/MISTAKES.md. Places: engine/STAGING.md (Main St road y 0.01, curb X+-8; lamps X-9.5 z -26/4/34,
//    X+9.5 z -40/-10/26; string lights y 8.6-9.9 over the curbs). Beat grid: the owner's track, 129.0 BPM, measured (script.md).
import { begin, endEp } from "/eplib.js";

const BEAT = 1800 / 129;            // 13.953 frames per beat
const DROP = 67;                    // the drop (track 6.044 s, its first kick) right after "phonk." (the voice ends it at 2.21 s)
const HIT = DROP + 32 * BEAT;       // 513.5: bar 9's downbeat, the last hit: everyone freezes
const END = Math.ceil(HIT + BEAT);  // 528: the monster dances one more beat alone, hard cut
const BAR = (i) => Math.ceil(DROP + 4 * i * BEAT);   // first frame of bar i (cuts land on downbeats)
const CREAK = 36;                   // ~1.2 s: the monster's head creaks round to the camera (SFX in audio_v001.py)
const EVEN = 81;                    // "Even him." (2.70 s = the beat after the drop)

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
const FORM = { hex: [0, -4.5], dad: [5.8, -6.5], mom: [-5.6, -9.8], nana: [4.2, -10.9], ginger: [-4.0, -12.2], lanky: [4.2, -26.0] };
const HUMANS = ["hex", "mom", "dad", "ginger", "nana"];
const GROUND = 0.01;
const LK = 1.8, AK = 1.85, TK = 1.2, LS = 2.3;   // the monster: legs, arms, torso stretch; overall scale (allow.txt: lanky scaled up)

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

  // ---------- the monster (new TOWN character "lanky"): ~3x Hex, stick-thin, arms to the knees, ugly Christmas sweater, tiny Santa hat ----------
  const L = CH.lanky, skin = std("#6c787f", { roughness: 0.55 });
  const sweater = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#a8202b"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < w; x += 8) { g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(x, y, 4, 4); }   // knit
    const band = (y0, c1, c2) => { g.fillStyle = c1; g.fillRect(0, y0, w, 30); g.fillStyle = c2; for (let x = 0; x < w; x += 20) { g.beginPath(); g.moveTo(x, y0 + 26); g.lineTo(x + 10, y0 + 4); g.lineTo(x + 20, y0 + 26); g.fill(); } };
    band(16, "#1f6b3a", "#f3efe6"); band(206, "#1f6b3a", "#f3efe6");
    g.fillStyle = "#1f6b3a"; g.beginPath(); g.moveTo(128, 64); g.lineTo(176, 178); g.lineTo(80, 178); g.fill();   // a lumpy tree
    g.fillStyle = "#ffd84a"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -HP + i * Math.PI / 5, r = i % 2 ? 6 : 15; g.lineTo(128 + r * Math.cos(a), 62 + r * Math.sin(a)); } g.fill();
    for (const [x, y, c] of [[112, 120, "#ffd84a"], [140, 140, "#f3efe6"], [118, 160, "#4ab0ff"], [150, 165, "#ffd84a"], [128, 100, "#f3efe6"]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
    g.fillStyle = "#f3efe6"; for (const [x, y] of [[30, 80], [220, 70], [40, 160], [210, 150], [70, 120], [190, 112]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  });
  const knit = std("#ffffff", { map: sweater, roughness: 0.95 });
  const upper = L.waist.children.find((m) => m.isMesh), lower = L.hip.children.find((m) => m.isMesh);
  upper.material = knit; upper.scale.set(0.74, TK, 0.72); upper.position.y = 0.79 * TK; lower.scale.x = 0.7;
  L.neck.position.y = 1.6 * TK;
  for (const [side, Arm] of [[-1, L.L], [1, L.R]]) {
    Arm.sh.position.set(side * 1.16, 1.35 * TK, 0);
    const up = Arm.sh.children.find((m) => m.isMesh), lo = Arm.el.children.find((m) => m.isMesh), hd = Arm.wr.children.find((m) => m.isMesh);
    up.material = knit; up.scale.set(0.56, AK * 0.62, 0.56); up.position.y = -0.36 * AK * 0.62 + 0.02;   // sleeves far too short: they end mid upper arm
    const bare = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.8 * AK * 0.5, 0.42), skin); bare.position.y = -0.8 * AK * 0.72; Arm.sh.add(bare);
    Arm.el.position.y = -0.8 * AK; lo.material = skin; lo.scale.set(0.44, AK, 0.44); lo.position.y = -0.32 * AK; Arm.wr.position.y = -0.7 * AK;
    hd.material = skin; hd.scale.set(0.6, 0.85, 0.5);
    for (let i = 0; i < 4; i++) { const fi = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.95, 0.11), skin); fi.position.set((i - 1.5) * 0.13, -0.78, 0.03); fi.rotation.x = 0.1 + 0.04 * i; Arm.wr.add(fi); }
    const th = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.55, 0.11), skin); th.position.set(-side * 0.3, -0.5, 0.12); th.rotation.z = -side * 0.35; Arm.wr.add(th);
  }
  for (const [side, Leg] of [[-1, L.LL], [1, L.RL]]) {
    Leg.hp.position.x = side * 0.4;
    const up = Leg.hp.children.find((m) => m.isMesh), lo = Leg.kn.children.find((m) => m.isMesh), ft = Leg.an.children.find((m) => m.isMesh);
    up.scale.set(0.6, LK, 0.6); up.position.y = -0.5 * LK; Leg.kn.position.y = -0.95 * LK;
    lo.scale.set(0.52, LK, 0.52); lo.position.y = -0.38 * LK; Leg.an.position.y = -0.78 * LK; ft.scale.set(0.62, 1, 1.2);
  }
  const extra = (LK - 1) * (0.95 + 0.78), pose0 = L.pose;
  L.pose = (p) => { pose0(p); L.hip.position.y += extra; };               // longer legs: the hip sits higher (H.feet puts the soles on the road)
  for (const o of L.headG.children) if (o.isGroup) o.visible = false;     // bald
  L.headG.add(santa(0.58, 0.32)); L.headG.children[L.headG.children.length - 1].position.set(0.16, 0.4, -0.04);   // brim bottom on the crown   // way too small, perched
  L.root.scale.setScalar(LS);
  // his face: deep black sockets, void-black eyes with one pinprick of light, a thin grin far too wide whose corners curl up to the
  // eyes, rows of thin pointed teeth. Never blinks. (The head is a little too tall.)
  L.headG.scale.y = 1.15;
  const fm = L.headG.children.find((o) => o.isMesh && o.material && o.material.map && o.material.map.image && o.material.map.image.width === 512);
  const fc = fm.material.map.image, fg = fc.getContext("2d");
  const drawMonster = (look = 0) => {
    fg.clearRect(0, 0, 512, 460);
    for (const [x, y, s, tilt, side] of [[168, 166, 1.0, 0.14, -1], [344, 174, 0.92, -0.2, 1]]) {
      const g = fg.createRadialGradient(x, y + 6, 8, x, y + 6, 112 * s); g.addColorStop(0, "rgba(6,6,10,0.96)"); g.addColorStop(0.5, "rgba(16,18,24,0.72)"); g.addColorStop(1, "rgba(16,18,24,0)");
      fg.fillStyle = g; fg.fillRect(x - 120, y - 114, 240, 240);
      fg.save(); fg.translate(x, y); fg.rotate(tilt);
      fg.fillStyle = "#4a0b12"; fg.beginPath(); fg.ellipse(0, 0, 54 * s, 41 * s, 0, 0, TAU); fg.fill();          // a raw red rim
      fg.fillStyle = "#040406"; fg.beginPath(); fg.ellipse(0, 0, 49 * s, 36 * s, 0, 0, TAU); fg.fill();          // void-black eye
      fg.fillStyle = "#f6f3e4"; fg.beginPath(); fg.arc(3 * look - side * 5, 3, 6.5 * s, 0, TAU); fg.fill();     // one pinprick of light, staring
      fg.fillStyle = "rgba(246,243,228,0.55)"; fg.beginPath(); fg.arc(3 * look - side * 5 - 15, -13, 3 * s, 0, TAU); fg.fill();
      fg.restore();
      fg.strokeStyle = "rgba(10,10,16,0.5)"; fg.lineWidth = 3;                                                        // tear tracks down the cheeks
      for (const dx of [-14, 6, 22]) { fg.beginPath(); fg.moveTo(x + dx * s, y + 40 * s); fg.quadraticCurveTo(x + dx * s + 3, y + 60, x + dx * s - 2, y + 64 + Math.abs(dx)); fg.stroke(); }
    }
    const t = (x) => (x - 256) / 218, yu = (x) => 296 - 90 * t(x) ** 2, yl = (x) => 364 - 150 * t(x) ** 2;   // the grin: a crescent, corners at the eyes
    fg.fillStyle = "#150409"; fg.beginPath(); fg.moveTo(38, yu(38));
    for (let x = 38; x <= 474; x += 4) fg.lineTo(x, yu(x));
    for (let x = 474; x >= 38; x -= 4) fg.lineTo(x, yl(x));
    fg.closePath(); fg.fill(); fg.strokeStyle = "rgba(8,8,12,0.7)"; fg.lineWidth = 3; fg.stroke();
    fg.fillStyle = "#e9e3cc";
    for (let i = 0, x = 50; x < 464; i++, x += 13.5) { const h = (yl(x) - yu(x)) * (0.5 + 0.08 * ((i * 7) % 3)); fg.beginPath(); fg.moveTo(x - 5, yu(x) - 1); fg.lineTo(x + 5, yu(x + 5) - 1); fg.lineTo(x + 0.5, yu(x) + h); fg.fill(); }
    for (let i = 0, x = 57; x < 458; i++, x += 13.5) { const h = (yl(x) - yu(x)) * (0.42 + 0.08 * ((i * 5) % 3)); fg.beginPath(); fg.moveTo(x - 5, yl(x) + 1); fg.lineTo(x + 5, yl(x + 5) + 1); fg.lineTo(x + 0.5, yl(x) - h); fg.fill(); }
    fg.strokeStyle = "rgba(14,14,20,0.55)"; fg.lineWidth = 4;                                                          // cheek creases pulled up by the grin
    for (const sd of [-1, 1]) { fg.beginPath(); fg.moveTo(256 + sd * 226, yu(256 + sd * 218) + 10); fg.quadraticCurveTo(256 + sd * 244, 196, 256 + sd * 236, 150); fg.stroke(); }
    fm.material.map.needsUpdate = true; };
  let mf = null; L.setFace = (expr, blink = 0, mouth = null, look = 0) => { const k = "m" + look; if (k !== mf) { drawMonster(look); mf = k; } };
  L.setFace("grin");
  world(L.root); fm.userData.nd = "skip";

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
function pump(b, big) {   // move 1 (bars 1-2): bounce + fist pump on every beat (the monster: arms straight up in a V)
  const up = pk(b), d = cosb(b);
  const arms = big ? { shLZ: -(2.15 + 0.5 * up), shRZ: 2.15 + 0.5 * up, shLX: -0.25, shRX: -0.25, elL: -(0.9 - 0.75 * up), elR: -(0.9 - 0.75 * up), wrL: -0.3 * up, wrR: -0.3 * up }
    : { shLX: -(0.95 + 1.6 * up), shRX: -(0.95 + 1.6 * up), shLZ: -0.3, shRZ: 0.3, elL: -(1.75 - 1.35 * up), elR: -(1.75 - 1.35 * up) };
  return { ...legs(0.12 + 0.34 * d), ...arms, waistY: 0.16 * Math.cos(Math.PI * b), neckX: 0.1 * d - 0.04, neckZ: 0.07 * Math.sin(Math.PI * b) };
}
function stepClap(q, big) {   // move 2 (bars 3-4): step out on 1 + 3, clap in front on 2 + 4, the side flips every 2 beats
  const side = Math.floor(q / 2) % 2 ? 1 : -1, c = 0.5 - 0.5 * Math.cos(Math.PI * q), o = 1 - c;
  if (big) return { sway: 0.06 * side * o, hipLZ: -0.12 * o, hipRZ: 0.12 * o, ...legs(0.12 + 0.14 * o),   // the monster: arms up in a V, the clap far above his head
    shLZ: -(2.2 + 0.62 * c), shRZ: 2.2 + 0.62 * c, shLX: -0.15 * c, shRX: -0.15 * c, elL: -0.3 * o, elR: -0.3 * o, wrL: -0.25 * o, wrR: -0.25 * o,
    neckZ: -0.08 * side * o, waistY: 0.06 * side * o };
  return { sway: 0.3 * side * o, hipLZ: -0.2 * o, hipRZ: 0.2 * o, ...legs(0.14 + 0.16 * o),
    shLZ: -1.2 * o + 0.85 * c, shRZ: 1.2 * o - 0.85 * c, shLX: -0.15 - 1.4 * c, shRX: -0.15 - 1.4 * c, elL: -0.25, elR: -0.25,
    neckZ: -0.1 * side * o, waistY: 0.1 * side * o };
}
function wave(q, big) {   // move 3 (bars 5-6): arms out, a wave rolls from the left hand to the right one every 2 beats (the monster: huge, bends wrong)
  const w = Math.PI * q, ph = (i) => Math.sin(w - i * 0.9), a = big ? 1.3 : 1;   // the monster's arms ride high: the hands stay over the street
  return { shLX: -HP, shRX: -HP, shLZ: -HP, shRZ: HP, shLY: 0.3 * a * ph(2) + (big ? 0.7 : 0), shRY: -0.3 * a * ph(3) - (big ? 0.7 : 0),
    elL: -0.55 * a * ph(1), elR: -0.55 * a * ph(4), wrL: -0.6 * a * ph(0), wrR: -0.6 * a * ph(5),
    sway: 0.16 * Math.sin(w - 2.25), neckZ: 0.1 * Math.sin(w - 2.25), ...legs(0.1 + 0.18 * cosb(q)) };
}
const ROBOT = [
  { elL: -HP, elR: -HP, neckY: 0.5, waistY: 0.22, sway: 0.1 },
  { shLZ: -HP, elL: -HP, elR: -HP, neckY: 0, waistY: 0, sway: 0 },
  { elL: -HP, elR: -HP, neckY: -0.5, waistY: -0.22, sway: -0.1 },
  { shRZ: HP, elL: -HP, elR: -HP, neckY: 0, waistY: 0, sway: 0 },
];
const ROBOT_BIG = [...ROBOT.slice(0, 3), { shLZ: -2.45, shLX: -0.15, elL: -1.1, elR: -HP, neckY: 0.25, neckZ: 0.2, waistY: 0, sway: 0 }];   // his 4th pose: the left hand up (the right one stays over the street, off the lamp wires)
function robot(q, big) {   // move 4 (bars 7-8): a new stiff pose on every beat, snapped in 0.16 beats, then held
  const T = big ? ROBOT_BIG : ROBOT, i = Math.floor(q), k = sm(fr(q) / 0.16), a = T[((i - 1) % 4 + 4) % 4], b = T[i % 4];
  return { ...mix(a, b, k), ...legs(0.06) };
}
function dance(b, big) {
  if (b < 8) return pump(b, big);
  if (b < 16) return stepClap(b - 8, big);
  if (b < 24) return wave(b - 16, big);
  return robot(b - 24, big);
}

export function shot(f, A) {
  if (f >= END) return endEp(A);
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
    if (b < 0) p = FREEZE;
    else if (f >= HIT && !big) p = mix(dance(Math.min(b, 31.999), false), FREEZE, sm((f - HIT) / 2.5));
    else p = dance(b + (big ? 0 : 0.012 * i), big);   // tiny human offsets read as a crowd, the monster is perfectly on the beat
    if (big) {
      p = { ...p, waistX: (p.waistX || 0) + 0.12, neckX: (p.neckX || 0) - 0.06 };   // a slight hunch
      if (b < 0) { const turn = sm((f - CREAK) / 16); p = { ...p, neckY: 0.42 * (1 - turn) - 0.08 * turn, neckZ: 0.26 + 0.06 * turn, neckX: 0.02 + 0.26 * turn }; }
      if (f >= HIT) { const q = sm((b - 32.5) / 0.16); p = { ...mix(ROBOT_BIG[0], ROBOT_BIG[3], q), ...legs(0.06), waistX: 0.12, neckX: 0.25, neckZ: 0.3 * q, neckY: -0.25 * q }; }   // he keeps going
    }
    const face = big ? "grin" : b < 0 || f >= HIT ? "grin" : ["grin", "laugh", "grin", "smile"][(Math.floor(b / 2) + i) % 4];
    placeChar(CH[k], [X + x, GROUND, z], 0, p, face, b < 0 || f >= HIT || big ? 0 : H.blink(7 * i + 3));
    H.feet(CH[k], GROUND);
  };
  HUMANS.forEach(each); each("lanky", 9);

  // ---------- shots (cuts on the downbeats; style 2: every shot moves) ----------
  if (f < DROP) {            // 1 FRAME 0: everyone frozen mid-dance in Santa hats, Hex low in front (big grin), the monster towering behind him
    H.move(0, DROP - 1, [X + 0.6, 1.2, 7.0], [X + 0.81, 7.0, -12], 38, { push: 0.03, drift: -0.2, rise: 0.25 });   // a long lens from low down: his legs run the whole frame
    H.hook([["NOBODY", "#ffffff"], ["INVITED HIM", "#ff3b30"]]);
  } else if (f < EVEN) {     // 2 the drop: the whole street bursts into move 1 (the wide, a fast push)
    H.move(DROP, EVEN - 1, [X + 0.2, 11.0, 19], [X + 0.8, 4.6, -10], 56, { push: 0.1, drift: 0.4 });
  } else if (f < BAR(1)) {   // 3 "Even him.": the crane rises to the monster's face, his arms pumping in a V
    H.move(EVEN, BAR(1) - 1, [X + 4.4, 8.6, -13.2], [X + 4.1, 13.6, -25.6], 54, { push: 0.12, rise: 2.4, drift: 0.5 });
    H.mood("fear");   // the reveal: dark and cold on him (the dance shots are "night")
  } else if (f < BAR(1) + 2 * BEAT) {   // 4a Mom (a longer lens from the front)
    H.move(BAR(1), Math.ceil(BAR(1) + 2 * BEAT) - 1, [X - 4.0, 4.6, 3.0], [X - 5.2, 5.0, -9.8], 34, { push: 0.08, drift: -0.4 });
  } else if (f < BAR(2)) {   // 4b Dad, the monster dancing over his shoulder
    H.move(Math.ceil(BAR(1) + 2 * BEAT), BAR(2) - 1, [X + 3.0, 4.2, 1.8], [X + 5.2, 6.0, -7.5], 56, { push: 0.06, drift: 0.3 });
  } else if (f < BAR(3)) {   // 5 move 2 straight down from above: a ring of Santa hats, his head the biggest, the snow falling past the lens
    H.move(BAR(2), BAR(3) - 1, [X + 0.5, 44, -9.0], [X + 0.5, 0, -18.5], 52, { push: 0.05, drift: 0.8 });
  } else if (f < BAR(4)) {   // 6 the monster alone, full body, low: the side step + clap with arms far too long
    H.move(BAR(3), BAR(4) - 1, [X + 3.2, 3.0, -12.5], [X + 4.2, 9.2, -26], 62, { push: 0.08, drift: 0.8 });
  } else if (f < BAR(5)) {   // 7 move 3, the monster's moment: the low wide, his arms wave over the whole street
    H.move(BAR(4), BAR(5) - 1, [X + 1.0, 9.5, 24], [X + 2.2, 9.8, -16], 58, { push: 0.08, drift: 0.8 });
  } else if (f < BAR(6)) {   // 8 Hex close, the monster waving behind him (the camera slides right: he stays clear of Hex's hat)
    H.move(BAR(5), BAR(6) - 1, [X + 1.4, 3.4, 3.4], [X + 0.1, 7.6, -12], 54, { push: 0.06, drift: 0.5 });
  } else if (f < BAR(7)) {   // 9 move 4, the robot: Mom + the two neighbours behind her, in sync
    H.move(BAR(6), BAR(7) - 1, [X - 3.0, 4.6, 3.0], [X - 5.6, 5.4, -12], 50, { push: 0.08, drift: -0.5 });
  } else {                   // 10 the last wide: the robot, the last hit (everyone freezes), he keeps going. Hard cut -> frame 0
    H.move(BAR(7), END - 1, [X - 0.6, 11.0, 20], [X + 1.0, 5.4, -10], 56, { push: 0.07, drift: -0.6 });
  }
  if (!(f >= EVEN && f < BAR(1))) H.mood("night");
  B.snowAt(f, X, S.cam && S.cam.pos);
  return S;
}
