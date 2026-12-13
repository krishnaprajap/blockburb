// TOWN-TEST 3 "We Live Inside a Snow Globe" (owner, 12 Dec 2026). ONE world, ONE scale (build-plan.md): the owner's snow globe (snow_globe.glb x30, deer +
// snow disc + particles removed, glass clear) holds our town at real scale (Hex 5.3 tall); everything OUTSIDE is giant: Santa's living room, a round table,
// Santa himself (santa.glb x SK, leaning over the table, mittens on the glass). Inside shots = cameras inside the dome; outside shots = wide cameras ~300 away.
// A SHAKE = the ROOM group moves / rotates around the fixed globe (the camera lives in the globe's frame), the people fly on keyed arcs inside (never outside the glass).
// 🔴 rules: engine/template/story.js header + hq/MISTAKES.md. Frames: 30 fps; the song starts at track 1.48 s = video 0; beat 0.49636 s = 14.891 f; last hit f655.
import { begin, endEp } from "/eplib.js";
import { GLTFLoader } from "/GLTFLoader.js";

const LD = new GLTFLoader();

const [GLB, SAN, DEER] = await Promise.all(["snow_globe", "santa", "reindeer"].map((n) => LD.loadAsync(`/ep/${n}.glb`)));

const BEAT = (21.84 / 44) * 30;     // 14.891 frames per beat (the song's grid, measured from the track start = frame 0)
const HIT = 655.2, END = 670;       // the last hit (track 23.32 s), hard cut 0.5 s later (it loops)
const GX = -31000;                  // the globe's centre x (empty land)
const K = 30;                       // the glb's scale: glass radius 1.725 -> 51.7
const GR = 51.7, GY = 28.9;         // glass radius, glass centre height above the snow (snow top = y 0 = our town's ground)
const SK = 115;                     // Santa's scale (1.9 -> 200 tall)
const FLOOR = -54;                  // Santa's floor (the table top is at -24: the globe's foot bottom)
const TAU = Math.PI * 2, HP = Math.PI / 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const fr = (x) => x - Math.floor(x);
const mix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = (a[key] || 0) + ((b[key] || 0) - (a[key] || 0)) * k; return o; };
let B = null;

// TOWN-only cast (TEST 1's family; Hex = the locked CH.hex). Story clothes: Santa hats on everyone.
const OUT = {
  dad: { anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, skin: "#e2b48e", belly: true, stubble: "#2a2420", shirt: { type: "cardigan", base: "#b8302f", inner: "#f4efe4" }, pants: { base: "#3a3f4c" }, shoes: "#6b4a33", hair: { color: "#2a2420", style: "neat" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#e9c19c", shirt: { type: "cardigan", base: "#2f7d4a", inner: "#f4efe4" }, pants: { base: "#5a6f9a", denim: true }, shoes: "#f0e6d8", hair: { color: "#5a3420", style: "bob" } },
  ginger: { anime: { style: "girl", iris: "#3f7a5a", brow: "#8a3e1c" }, girl: true, freckles: true, skin: "#f1c9a5", shirt: { type: "hoodie", base: "#c8483a" }, pants: { base: "#3a3550", denim: true }, shoes: "#f4f4f2", hair: { color: "#b5562a", style: "long" } },
  nana: { anime: { style: "old", iris: "#6a5a4a", brow: "#d0d0d4" }, girl: true, skin: "#e3b08c", shirt: { type: "jacket", base: "#6a3d8f", tee: "#efe6d6" }, pants: { base: "#4a4f5c" }, shoes: "#3a2a20", hair: { color: "#d4d4d8", style: "bob" }, glasses: true },
};
const CAST = ["hex", "dad", "mom", "nana", "ginger"];

function build(A) {
  const { THREE, scene, makeChar, CH, PR } = A;
  const R = { lights: [], V3: THREE.Vector3 };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
  const world = (o) => { o.traverse((m) => { if (m.isMesh) { if (m.userData.nd === undefined) m.userData.nd = "world"; m.castShadow = m.userData.nd === "world"; m.receiveShadow = true; } }); return o; };
  const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const box = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  const cyl = (g, r0, r1, h, m, x, y, z, s = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, s), m); o.position.set(x, y, z); g.add(o); return o; };
  const sph = (g, r, m, x, y, z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m); o.position.set(x, y, z); g.add(o); return o; };
  const light = (col, I, dist, x, y, z, decay = 1.3) => { const l = new THREE.PointLight(col, I, dist, decay); l.position.set(x, y, z); l.userData.I = I; scene.add(l); R.lights.push(l); return l; };

  // ---------- cast ----------
  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }
  const red = std("#c41e2a", { roughness: 0.78 }), fur = std("#f3efe6", { roughness: 0.98 });
  const santaHat = (s = 1, tilt = 0) => { const g = new THREE.Group();   // TEST 1's hat
    cyl(g, 0.8, 0.82, 0.3, fur, 0, 0.49, 0, 30); cyl(g, 0.5, 0.75, 0.58, red, 0, 0.92, 0, 28);
    const c2 = cyl(g, 0.26, 0.5, 0.52, red, 0, 1.36, -0.1, 24); c2.rotation.x = -0.42; const c3 = cyl(g, 0.08, 0.26, 0.5, red, 0, 1.62, -0.42, 18); c3.rotation.x = -1.05; sph(g, 0.22, fur, 0, 1.66, -0.74);
    g.scale.setScalar(s); g.rotation.z = tilt; return world(g); };
  CAST.forEach((k, i) => CH[k].headG.add(santaHat(1, i % 2 ? 0.07 : -0.06)));

  // ---------- THE GLOBE (the owner's model): foot + glass; deer, snow disc and the 4000 particles removed ----------
  const gone = []; GLB.scene.traverse((o) => { if (/^particle|deer_group|SnowGround/.test(o.name)) gone.push(o); });
  for (const o of gone) o.parent && o.parent.remove(o);
  const gg = new THREE.Group(); gg.add(GLB.scene); gg.scale.setScalar(K); gg.position.set(GX + 0.042 * K, GY - 1.414 * K, -0.017 * K);   // glass centre -> (GX, GY, 0)
  GLB.scene.traverse((o) => { if (o.isMesh && /Glass/.test(o.name)) { R.glass = o; } });
  R.glass.material = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: "varying vec3 vN, vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",
    fragmentShader: `varying vec3 vN, vV; void main(){ vec3 n = normalize(vN), v = normalize(vV); float f = pow(1. - abs(dot(n, v)), 2.6);
      vec3 L = normalize((viewMatrix * vec4(0.45, 0.8, 0.55, 0.)).xyz); float sp = pow(max(dot(reflect(-L, n), v), 0.), 90.) * 1.6 + pow(max(dot(reflect(-normalize((viewMatrix * vec4(-0.7, 0.35, 0.5, 0.)).xyz), n), v), 0.), 160.);
      gl_FragColor = vec4(mix(vec3(0.82, 0.93, 1.), vec3(1.), f) + sp, 0.035 + 0.5 * f + sp * 0.5); }` });
  R.glass.userData.nd = "hide"; R.glass.userData.name = "globe"; R.glass.renderOrder = 5;
  world(gg); scene.add(gg); R.gg = gg;
  // the town's ground: snow all the way to the glass (the glass circle at y 0 has radius 42.9)
  const snowM = std("#bfc9de", { roughness: 0.95 });
  const ground = cyl(scene, 43.6, 43.6, 8, snowM, GX, -4, 0, 64); ground.userData.ground = true; ground.userData.nd = "world"; ground.receiveShadow = true;

  // ---------- THE TOWN inside (kit pieces; the houses are PR.house, the same as the real town's) ----------
  const town = new THREE.Group(); R.town = town; scene.add(town);
  const ring = [[10, "#f4e7d0", "#c9483f"], [55, "#cfe3f0", "#3f6fb5"], [100, "#f0d6c8", "#2f7d4a"], [145, "#f4e7d0", "#3f6fb5"], [190, "#e8dcc8", "#c9483f"], [235, "#cfe3f0", "#2f7d4a"], [280, "#f0d6c8", "#c9483f"], [325, "#f4e7d0", "#6a3d8f"]];
  for (const [a, wall, roof] of ring) { const h = PR.house(wall, roof), r = 31, an = (a * Math.PI) / 180, x = r * Math.sin(an), z = r * Math.cos(an);
    h.position.set(GX + x, 0, z); h.rotation.y = Math.atan2(-x, -z); town.add(h);
    h.traverse((m) => { if (m.isMesh && m.material.emissive && m.material.emissiveIntensity > 0.3 && m.material.emissive.getHex() === 0xffcf70) m.material = m.material.clone(), m.material.emissiveIntensity = 1.5; });
    const cap = box(town, 13.6, 0.9, 9.4, snowM, 0, 0, 0); cap.position.set(GX + x, 17.6, z); cap.rotation.y = h.rotation.y; cap.visible = false; }
  const lampAt = [[12, 0.5, -10], [-12, 0.5, 10], [14, 0.5, 14], [-15, 0.5, -12]];
  R.lamps = lampAt.map(([x, , z]) => { const l = PR.lampPost(); l.position.set(GX + x, 0, z); town.add(l); return l; });
  const tree = PR.pine(2.6, "#2f7d4a"); tree.position.set(GX - 22, 0, 8); town.add(tree); R.tree = tree;
  for (const [x, z, s] of [[-20, -16, 1.2], [20, 8, 1.0], [9, 27, 1.1]]) { const t = PR.pine(s * 1.4, "#3a8a52"); t.position.set(GX + x, 0, z); town.add(t); }
  const bench = PR.bench(); bench.position.set(GX + 17, 0, -14); bench.rotation.y = -2.2; town.add(bench);
  world(town);
  // snowbank where everybody lands + snow caps on the lamps' feet
  R.bank = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), snowM); R.bank.scale.set(7, 2.2, 5); R.bank.position.set(GX - 3, 0.2, -4); R.bank.userData.nd = "world"; R.bank.visible = false; scene.add(R.bank);

  // string lights: bulbs on sagging wires between the lamps and house eaves (a Points cloud: never a solid)
  const bulbs = [], col = [], hue = [[1, 0.35, 0.3], [1, 0.85, 0.35], [0.45, 0.85, 1], [0.6, 1, 0.5], [1, 0.55, 0.9]];
  const wire = (p, q, n, sag) => { for (let i = 0; i <= n; i++) { const t = i / n; bulbs.push(GX + p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t - sag * Math.sin(Math.PI * t), p[2] + (q[2] - p[2]) * t); col.push(...hue[i % 5]); } };
  const top = (i) => [lampAt[i][0], 12.8, lampAt[i][2]];
  wire(top(0), top(2), 14, 2.2); wire(top(2), top(1), 16, 2.4); wire(top(1), top(3), 14, 2.2); wire(top(3), top(0), 14, 2.4);
  for (const a of [10, 100, 190, 280]) { const an = (a * Math.PI) / 180, x = 25.5 * Math.sin(an), z = 25.5 * Math.cos(an); wire([x, 11.6, z], [x * 0.7 + 1, 12.8, z * 0.7], 8, 1.2); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(bulbs, 3)); bg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const dot = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,0.8)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  R.bulbs = new THREE.Points(bg, new THREE.PointsMaterial({ size: 1.1, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  R.bulbs.userData.nd = "skip"; R.bulbs.frustumCulled = false; scene.add(R.bulbs);
  // the big tree's lights too
  // lights inside: warm, near the houses + lamps, one cool moon-ish fill
  light(0xffc880, 70, 60, GX + 10, 15, -6); light(0xffc880, 70, 60, GX - 12, 15, 8); light(0xffd9a0, 60, 60, GX + 2, 22, 20); light(0xffb070, 60, 60, GX - 4, 22, -22);

  // snow inside the dome: 2200 flakes, fall + a swirl; R.snowAt(f, size, blast) re-computes them every frame
  const NS = 2200, spos = new Float32Array(NS * 3), seed = []; let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < NS; i++) { const a = rnd() * TAU, r = 43 * Math.sqrt(rnd()); seed.push([r * Math.cos(a), rnd() * 80, r * Math.sin(a), 1.2 + rnd() * 1.6, rnd() * TAU]); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(spos, 3));
  R.snowM = new THREE.PointsMaterial({ size: 0.28, map: dot, transparent: true, depthWrite: false, color: 0xf4f8ff, sizeAttenuation: true });
  R.snow = new THREE.Points(sg, R.snowM); R.snow.frustumCulled = false; R.snow.userData.nd = "skip"; scene.add(R.snow);
  R.snowAt = (f, cam, size = 0.28, blast = 0) => { const t = f / 30; R.snowM.size = size;
    for (let i = 0; i < NS; i++) { const [x0, y0, z0, v, ph] = seed[i];
      let y = ((y0 - v * t * (1 + blast)) % 80 + 80) % 80, x = x0 + 1.4 * Math.sin(0.6 * t + ph) + blast * 14 * Math.sin(3 * t + ph), z = z0 + 1.2 * Math.cos(0.5 * t + ph) + blast * 14 * Math.cos(2.6 * t + ph * 1.3);
      if (blast) y = Math.max(0.3, Math.min(75, y + blast * 12 * Math.sin(4 * t + ph)));
      const dx = x, dy = y - GY, dz = z; if (dx * dx + dy * dy + dz * dz > (GR - 2.5) ** 2) y = -200;   // never outside the glass
      if (cam && Math.hypot(GX + x - cam[0], y - cam[1], z - cam[2]) < 3) y = -200;
      spos[3 * i] = GX + x; spos[3 * i + 1] = y; spos[3 * i + 2] = z; }
    sg.attributes.position.needsUpdate = true; };

  // ---------- SANTA'S ROOM (ROOMG = rotates / moves around the globe centre for every shake) ----------
  const room = new THREE.Group(); room.position.set(GX, GY, 0); scene.add(room); R.room = room;   // children are placed relative to the glass centre
  const rel = (x, y, z) => [x, y - GY, z];
  const rb = (w, h, d, m, x, y, z, g = room) => { const o = box(g, w, h, d, m, ...rel(x, y, z)); return o; };
  const wood = canvasTex(512, 512, (g) => { for (let i = 0; i < 10; i++) { g.fillStyle = ["#7a5236", "#6f4a30", "#855a3c", "#76503a"][i % 4]; g.fillRect(0, i * 51.2, 512, 52); g.fillStyle = "rgba(0,0,0,0.28)"; g.fillRect(0, i * 51.2, 512, 3); g.fillRect((i * 173) % 512, i * 51.2, 3, 52); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(5, 5);
  const floor = rb(1100, 6, 1000, std("#ffffff", { map: wood, roughness: 0.6 }), 0, FLOOR - 3, -20); 
  const wall = std("#a8503c", { roughness: 0.92 }), trim = std("#e9dfcc", { roughness: 0.8 });
  rb(1100, 440, 8, wall, 0, FLOOR + 220, -470); rb(8, 440, 1000, wall, -550, FLOOR + 220, -20); rb(8, 440, 1000, wall, 550, FLOOR + 220, -20); rb(1100, 440, 8, wall, 0, FLOOR + 220, 480);
  const ceil = rb(1100, 8, 1000, std("#d8c4a0", { roughness: 0.9 }), 0, FLOOR + 440, -20); ceil.castShadow = false;
  for (const x of [-360, -120, 120, 360]) rb(24, 22, 1000, std("#5a3a26"), x, FLOOR + 428, -20);   // ceiling beams
  rb(1100, 14, 10, trim, 0, FLOOR + 7, -464);                                                         // skirting
  // the table: a round top + 4 legs + a red cloth runner, the globe's foot stands on it
  const tb = new THREE.Group(); room.add(tb); R.table = tb;
  const tw = std("#8a5a38", { roughness: 0.55 });
  const tabTop = cyl(tb, 104, 104, 10, tw, ...rel(0, -24 - 5, 0)); tabTop.castShadow = true;
  cyl(tb, 52, 52, 1.2, std("#b8302f", { roughness: 0.9 }), ...rel(0, -24 + 0.1, 0));
  for (const [x, z] of [[-70, -70], [70, -70], [-70, 70], [70, 70]]) cyl(tb, 8, 6, 30, tw, ...rel(x, FLOOR + 15, z), 14);
  // the fireplace (the warm key): stone, a dark opening, flames, a mantel with stockings
  const fp = new THREE.Group(); room.add(fp); R.fp = fp;
  const stone = std("#8a8478", { roughness: 0.95 });
  box(fp, 230, 200, 70, stone, ...rel(-260, FLOOR + 100, -435)); box(fp, 260, 16, 90, std("#5a3a26"), ...rel(-260, FLOOR + 204, -430));
  box(fp, 130, 110, 30, std("#120a08"), ...rel(-260, FLOOR + 62, -398));
  R.flames = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(14 - i * 1.2, 52 - i * 4, 7), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb030 : 0xff6a20, toneMapped: false })); m.position.set(...rel(-260 + (i - 2) * 22, FLOOR + 40 + (i % 2) * 6, -396)); m.userData.nd = "skip"; fp.add(m); R.flames.push(m); }
  for (const [x, c] of [[-310, "#c41e2a"], [-260, "#2f7d4a"], [-210, "#c41e2a"]]) { const st = box(fp, 20, 46, 8, std(c), ...rel(x, FLOOR + 178, -384)); box(fp, 22, 12, 9, std("#f3efe6"), ...rel(x, FLOOR + 202, -384)); st.rotation.z = 0.08; }
  R.fire = light(0xff8a30, 2600, 900, GX - 250, FLOOR + 50, -330);
  // the big tree on the right wall with fairy lights + gifts
  const xt = new THREE.Group(); room.add(xt);
  for (let i = 0; i < 5; i++) cyl(xt, 4 + 48 * (1 - i / 5), 70 * (1 - i / 5.6) + 24, 74, std("#1f6a3a", { roughness: 0.9 }), ...rel(300, FLOOR + 50 + i * 58, -400), 12).geometry = new THREE.ConeGeometry(104 - i * 17, 100, 12);
  sph(xt, 10, std("#ffd84a", { emissive: "#ffd84a", emissiveIntensity: 1.2 }), ...rel(300, FLOOR + 345, -400));
  const fl = []; for (let i = 0; i < 70; i++) { const a = i * 2.4, h = 40 + (i / 70) * 270, r = (1 - (h - 40) / 300) * 95 + 8; fl.push(300 + r * Math.cos(a), FLOOR + h, -400 + r * Math.sin(a)); }
  const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(fl.map((v, i) => (i % 3 === 1 ? v - GY : v), []), 3));
  const fc = []; for (let i = 0; i < 70; i++) fc.push(...hue[i % 5]); fg.setAttribute("color", new THREE.Float32BufferAttribute(fc, 3));
  const fairy = new THREE.Points(fg, new THREE.PointsMaterial({ size: 9, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); fairy.userData.nd = "skip"; fairy.frustumCulled = false; fairy.position.x -= 0; room.add(fairy);
  for (const [x, z, c, w] of [[200, -330, "#c41e2a", 40], [250, -300, "#2f7d4a", 32], [380, -330, "#ffd84a", 36]]) { box(xt, w, w * 0.8, w, std(c), ...rel(x, FLOOR + w * 0.4, z)); box(xt, w + 2, 5, 6, std("#f3efe6"), ...rel(x, FLOOR + w * 0.8 + 1, z)); }
  // the window behind Santa: a cold moonlit night (the rim light) + a shelf of other snow globes (plant 5: he does this to everyone)
  const night = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#14224a"); gr.addColorStop(1, "#3d5a8a"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#f4f0d8"; g.beginPath(); g.arc(w * 0.72, h * 0.28, 16, 0, 7); g.fill(); for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(255,255,255,0.85)"; g.fillRect((i * 97) % w, (i * 53) % h, 3, 3); } });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(190, 230), new THREE.MeshBasicMaterial({ map: night, toneMapped: false })); win.position.set(...rel(40, FLOOR + 250, -465)); win.userData.nd = "skip"; room.add(win);
  for (const [w, h, x, y] of [[200, 12, 40, FLOOR + 368], [200, 12, 40, FLOOR + 132], [12, 236, -57, FLOOR + 250], [12, 236, 137, FLOOR + 250], [8, 230, 40, FLOOR + 250]]) rb(w, h, 10, trim, x, y, -462);
  R.moon = light(0x9fb6ff, 1500, 700, GX + 40, FLOOR + 250, -380);
  rb(300, 12, 40, std("#5a3a26"), 150, FLOOR + 250, -440);   // the shelf (right of the window)
  for (let i = 0; i < 4; i++) { const gl = new THREE.Mesh(new THREE.SphereGeometry(16, 20, 14), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.35, roughness: 0.1 })); gl.userData.nd = "hide"; gl.position.set(...rel(70 + i * 62, FLOOR + 272, -440)); room.add(gl);
    cyl(room, 15, 18, 8, std("#8a2a2a"), ...rel(70 + i * 62, FLOOR + 258, -440)); cyl(room, 9, 9, 3, std(["#f6f9ff", "#cfe3f0"][i % 2]), ...rel(70 + i * 62, FLOOR + 262, -440)); }
  const rugM = new THREE.Mesh(new THREE.CylinderGeometry(170, 170, 1.2, 48), std("#9a2f2f", { roughness: 0.95 })); rugM.position.set(...rel(-120, FLOOR + 0.6, -150)); room.add(rugM); R.rug = rugM;
  // two reindeer on the rug by the fire (the owner's / TEST 2's reindeer.glb, CC BY 4.0: credit in the post pack)
  R.deer = [0, 1].map((i) => { const d = DEER.scene.clone(true), gp = new THREE.Group(); d.scale.setScalar(52); gp.add(d); gp.position.set(...rel(-190 + i * 110, FLOOR + 1, -190 + i * 30)); gp.rotation.y = 0.7 - i * 1.2; room.add(gp); return gp; });
  R.deerAnim = DEER.animations.find((a) => a.name === "idle");
  R.mixers = R.deer.map((gp) => { const m = new THREE.AnimationMixer(gp.children[0]); m.clipAction(R.deerAnim).play(); return m; });
  world(room);
  room.traverse((o) => { if (o.isMesh && o.userData.nd === "world" && !o.userData.ground && !(o.geometry.type === "BoxGeometry" && Math.max(o.geometry.parameters.width, o.geometry.parameters.depth) >= 1000)) { o.userData.nd = "hide"; o.userData.ndDraw = true; } });   // giant set dressing: drawn, never checked as solids
  R.window = win;

  // ---------- SANTA (the painted santa.glb, 6 posable nodes) ----------
  const sa = new THREE.Group(); sa.add(SAN.scene); SAN.scene.scale.setScalar(SK); scene.add(sa); R.santa = sa;
  R.sn = {}; SAN.scene.traverse((o) => { if (o.name) R.sn[o.name] = o; });
  SAN.scene.traverse((o) => { if (o.isMesh) { o.userData.nd = "hide"; o.userData.ndDraw = true; o.castShadow = true; o.receiveShadow = true; o.material = o.material.clone(); o.material.roughness = 0.8; } });
  R.sn.head.userData.name = "santa";
  R.sn.body.userData.name = "santabody";

  // ---------- PROPS: the round present (held by Hex + Dad), its tag TO: SANTA, Nana's cocoa, the mini snow globe (Santa's house) ----------
  const pr = new THREE.Group(); R.present = pr;   // origin = the ball's centre (radius 1.45); never placed by eye: the code puts it between the two fists
  const paper = canvasTex(128, 128, (g) => { g.fillStyle = "#d8262f"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#f8f4ea"; for (let i = 0; i < 8; i++) g.fillRect(i * 16 + 4, 0, 5, 128); g.fillStyle = "#1f8a4a"; for (let i = 0; i < 6; i++) g.fillRect(0, i * 22 + 8, 128, 4); });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1.45, 28, 18), std("#ffffff", { map: paper, roughness: 0.5 })); pr.add(ball);
  const rib = std("#ffd84a", { roughness: 0.4, metalness: 0.2 });
  for (const rot of [0, HP]) { const t = new THREE.Mesh(new THREE.TorusGeometry(1.47, 0.12, 8, 36), rib); t.rotation.y = rot; pr.add(t); }
  for (const s2 of [-1, 1]) { const lp = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), rib); lp.scale.set(1.5, 0.55, 0.9); lp.position.set(s2 * 0.55, 1.62, 0); lp.rotation.z = s2 * 0.5; pr.add(lp); }
  const tagTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#fffdf4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c41e2a"; g.lineWidth = 8; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = "#c41e2a"; g.font = "bold 58px Anton, Impact, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TO:", w / 2, 36); g.fillStyle = "#1f6a3a"; g.font = "bold 66px Anton, Impact, sans-serif"; g.fillText("SANTA", w / 2, 90); });
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: tagTex, side: THREE.DoubleSide, toneMapped: false })); tag.userData.name = "tag"; pr.add(tag); R.tag = tag;
  pr.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.nd = "world"; } }); tag.userData.nd = "skip"; pr.userData.name = "present"; scene.add(pr); pr.visible = false;
  // cocoa mug (Nana): origin = the grip's bottom, the grip along +y (H.hold)
  const mug = new THREE.Group(); { const gr = box(mug, 0.3, 0.7, 0.3, std("#f4efe4"), 0, 0.35, 0); gr.userData.grip = true; gr.castShadow = false; cyl(mug, 0.55, 0.5, 0.9, std("#f4efe4"), 0, 1.15, 0, 18); cyl(mug, 0.46, 0.46, 0.05, std("#5a3420"), 0, 1.58, 0, 18); const hd = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 6, 12), std("#f4efe4")); hd.position.set(0.58, 1.15, 0); mug.add(hd); }
  mug.traverse((o) => { if (o.isMesh) { o.userData.nd = "world"; o.castShadow = true; } }); mug.userData.name = "mug"; scene.add(mug); mug.visible = false; R.mug = mug;
  // the mini snow globe = what is inside the present: glass ball r 1.25 + a red base; inside: Santa's cabin, a tiny Santa + 2 tiny reindeer on snow
  const mg = new THREE.Group(); R.mini = mg;
  cyl(mg, 1.05, 1.2, 0.6, std("#8a2a2a", { roughness: 0.4 }), 0, 0.3, 0, 24); const msn = cyl(mg, 1.0, 1.0, 0.12, std("#f6f9ff"), 0, 0.64, 0, 24);
  const cab = new THREE.Group(); box(cab, 0.8, 0.5, 0.6, std("#a86a3a"), 0, 0.25, 0); const rf = box(cab, 1.0, 0.1, 0.8, std("#f6f9ff"), 0, 0.58, 0); rf.rotation.z = 0.0; box(cab, 0.12, 0.3, 0.12, std("#7a4a2a"), 0.22, 0.75, -0.1); box(cab, 0.2, 0.26, 0.04, std("#ffd070", { emissive: "#ffcf70", emissiveIntensity: 1.0 }), 0, 0.3, 0.31);
  const rfl = box(cab, 0.9, 0.06, 0.45, std("#c41e2a"), -0.0, 0.6, 0.18); rfl.rotation.x = 0.55; const rfr = box(cab, 0.9, 0.06, 0.45, std("#c41e2a"), 0, 0.6, -0.18); rfr.rotation.x = -0.55; cab.position.set(0.1, 0.7, -0.15); mg.add(cab);
  const tsa = new THREE.Group(); cyl(tsa, 0.0, 0.1, 0.3, std("#c41e2a"), 0, 0.15, 0, 10); sph(tsa, 0.06, std("#f1c9a5"), 0, 0.31, 0); tsa.position.set(-0.45, 0.7, 0.3); mg.add(tsa);
  for (const x of [-0.2, 0.15]) { const d = box(mg, 0.14, 0.12, 0.08, std("#8a5a38"), x, 0.78, 0.45); sph(mg, 0.04, std("#8a5a38"), x + 0.09, 0.86, 0.45); }
  const mgl = new THREE.Mesh(new THREE.SphereGeometry(1.25, 28, 18), new THREE.MeshStandardMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.2, roughness: 0.05, depthWrite: false })); mgl.position.y = 1.55; mgl.userData.nd = "skip"; mg.add(mgl);
  mg.traverse((o) => { if (o.isMesh && o.userData.nd !== "skip") { o.userData.nd = "world"; o.castShadow = true; } }); mg.userData.name = "mini"; scene.add(mg); mg.visible = false;
  // shreds of wrapping paper (physics-free: keyed arcs)
  R.shreds = []; for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xd8262f : 0xf8f4ea, side: THREE.DoubleSide })); m.userData.nd = "skip"; m.userData.name = "paper"; m.visible = false; scene.add(m); R.shreds.push(m); }
  return R;
}



// ============================================================ the timeline
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const BONK = [193.6, 223.4, 253.1, 282.9];   // beats 13, 15, 17, 19: the three "jingle bell"s + "rock" (the song starts at video 0)
// Santa + the room: the lift, the two shakes
const LIFT = (f) => 62 * sm((f - 62) / 16) * (1 - sm((f - 410) / 18));      // the table sinks away while Santa lifts the globe (f62-78), puts it down f410-428
const SH1 = (f) => sm((f - 86) / 3) * (1 - sm((f - 408) / 20));              // shake 1: starts ON "shakes" (f87-97), rides the song, settles f408-428
const SH2 = (f) => (f >= 549 && f < HIT ? sm((f - 549) / 4) : 0);            // shake 2: Hex + Dad shake the tiny globe: Santa's whole house shakes
function roomMotion(f) {
  const u = f / BEAT, a = SH1(f), b = SH2(f), big = a * (1 + 0.7 * (1 - sm((f - 120) / 40)) * 1) + b * 1.9;
  const dyr = big * (22 * Math.sin(TAU * u) + 8 * Math.sin(TAU * u * 2.3 + 1)) - LIFT(f), dyc = dyr > 20 ? 20 + (dyr - 20) * 0.25 : dyr;   // the floor never rises into the dome
  return { dx: big * (18 * Math.sin(TAU * u * 0.5 + 0.6) + 5 * Math.sin(TAU * u * 1.5)), dy: dyc, dz: big * 12 * Math.sin(TAU * u * 0.5),
    rx: big * 0.08 * Math.sin(TAU * u + 1), rz: big * 0.1 * Math.sin(TAU * u * 0.5 + 2) };
}
function santaHold(R, A, f, room) {
  const { THREE } = A, S = R.santa, sn = R.sn, V = THREE.Vector3, Q = THREE.Quaternion;
  const wind = sm((f - 66) / 14) * (1 - sm((f - 84) / 3));   // lifts + winds up: leans back, then snaps forward on the shake
  const shk = Math.max(SH1(f), SH2(f)), u = f / BEAT;
  const lean = 0.6 - 0.22 * wind + 0.05 * shk * Math.sin(TAU * u), zS = -165, follow = f >= 549 && f < HIT + 20;
  const close = f < 24 ? 62 - 15 * sm(f / 20) : 47;   // f0-20: the mittens close around the glass
  const base = new V(0, FLOOR - GY, zS), lq = new Q().setFromEuler(new THREE.Euler(lean, 0, 0));
  if (follow) { const rq = new Q().setFromEuler(room.rotation); S.position.copy(base).applyQuaternion(rq).add(room.position); S.quaternion.copy(rq).multiply(lq); }
  else { S.position.set(GX, FLOOR, zS); S.quaternion.copy(lq); }
  sn.head.rotation.set(-0.3 + 0.1 * Math.sin(u * TAU * 0.5) * shk + 0.18 * wind - (f < 24 ? 0.12 * sm(f / 20) : 0), 0, 0.06 * Math.sin(TAU * u) * shk);
  if (shk > 0) sn.head.rotation.z += 0.12 * Math.sin(TAU * u * 2) * shk;
  S.updateMatrixWorld(true);
  for (const [side, node] of [[-1, sn.armL], [1, sn.armR]]) {
    const T = new V(GX + side * close, GY - 7, -25), sh = node.getWorldPosition(new V());
    const dir = T.sub(sh).normalize(), pq = node.parent.getWorldQuaternion(new Q()).invert(); dir.applyQuaternion(pq);
    node.quaternion.setFromUnitVectors(new V(0, -1, 0), dir.normalize());
  }
  S.updateMatrixWorld(true);
}

// ---------- poses (joint angles as TEST 1's rig: X = forward/back, Z = out/in; arm inward = shLZ +, shRZ -) ----------
function poseOf(A, n, f) {
  const { POSES, addPose } = A, w = Math.sin(f * 0.9), w2 = Math.sin(f * 1.3 + 1), id = POSES.idle(f);
  switch (n) {
    case "look": return addPose(id, { neckX: -0.42 });
    case "hug": return addPose(id, { shLX: -1.05, shRX: -1.05, shLZ: 0.55, shRZ: -0.55, elL: -1.0, elR: -1.0, neckX: 0.12 });
    case "hold": return { shLX: -1.1, shRX: -1.1, shLZ: 0.62, shRZ: -0.62, elL: -0.75, elR: -0.75, hipLX: -0.5, knL: 0.7, hipRX: -0.25, knR: 0.4, neckX: 0.1 };   // arms round the ball, knees tucked
    case "flail": return { shLX: -2.5 + 0.5 * w, shRX: -2.3 - 0.5 * w, shLZ: -0.6, shRZ: 0.6, elL: -0.3 - 0.3 * w2, elR: -0.3 + 0.3 * w2, hipLX: -0.7 + 0.3 * w, knL: 0.9, hipRX: 0.1 - 0.3 * w2, knR: 0.35, neckX: -0.2 };
    case "spread": return { shLX: -0.35, shRX: -0.35, shLZ: -1.85, shRZ: 1.85, elL: -0.2, elR: -0.2, hipLZ: -0.55, hipRZ: 0.55, neckX: 0.05, knL: 0.15, knR: 0.15 };
    case "flag": return { shRX: -3.05, elR: -0.1, shLX: 0.5, shLZ: -0.6, hipLX: 0.2, hipRX: 0.35, knL: 0.2, knR: 0.1, neckX: -0.1 };
    case "float": return { shLZ: -0.55, shRZ: 0.55, shLX: -0.25, shRX: -1.15, elR: -1.25, elL: -0.2, hipLX: -0.15, hipRX: 0.1, knL: 0.2, knR: 0.1, neckX: 0.05, sway: 0.05 * w };
    case "sit": return { hipLX: -1.45, hipRX: -1.45, knL: 1.45, knR: 1.45, hipLZ: -0.2, hipRZ: 0.2, shLX: -0.4, shRX: -0.4, shLZ: -0.5, shRZ: 0.5, elL: -0.4, elR: -0.4, neckX: 0.05 };
    case "unwrap": return { hipLX: -1.45, hipRX: -1.45, knL: 1.45, knR: 1.45, hipLZ: -0.25, hipRZ: 0.25, shLX: -1.15, shRX: -1.15, shLZ: 0.45, shRZ: -0.45, elL: -0.75, elR: -0.75, neckX: 0.25 };
    case "cheer": return { hipLX: -1.45, hipRX: -1.45, knL: 1.45, knR: 1.45, hipLZ: -0.2, hipRZ: 0.2, shLX: -2.7 + 0.3 * w, shRX: -2.7 - 0.3 * w, shLZ: -0.4, shRZ: 0.4, elL: -0.3, elR: -0.3 };
    case "pump": return { shLX: -1.4 + 0.7 * w, shRX: -1.4 - 0.7 * w, shLZ: 0.5, shRZ: -0.5, elL: -1.0, elR: -1.0, knL: 0.2 + 0.2 * w2, knR: 0.2 - 0.2 * w2, hipLX: -0.1, hipRX: -0.1 };
    case "five": return { shRX: -2.75, shRZ: -0.2, elR: -0.15, shLX: -2.2, shLZ: -0.9, elL: -0.4, hipLX: -0.5, knL: 0.8, hipRX: -0.2, knR: 0.4, neckX: -0.1 };
    default: return id;
  }
}
let AA = null;
const mixP = (a, b, k) => mix(a, b, k);
const Qz = (a) => new AA.THREE.Quaternion().setFromAxisAngle(new AA.THREE.Vector3(0, 0, 1), a), Qy = (a) => new AA.THREE.Quaternion().setFromAxisAngle(new AA.THREE.Vector3(0, 1, 0), a), Qx = (a) => new AA.THREE.Quaternion().setFromAxisAngle(new AA.THREE.Vector3(1, 0, 0), a);
const eul = (A, e) => new A.THREE.Quaternion().setFromEuler(new A.THREE.Euler(e[0], e[1], e[2], "YXZ"));

// ---------- where everybody is (town coordinates relative to the globe's centre; flights stay inside the dome, houses stand at r >= 25) ----------
// a segment = [from frame, fn(f) -> { p: [x,y,z], e: [rx,ry,rz] (YXZ), pose, face }]; the first 6 frames of a segment blend from the previous one
const orb = (f, c, a, w, ph, sp = [1, 1, 1]) => { const t = f / 30; return [c[0] + a[0] * Math.sin(w[0] * t + ph[0]), c[1] + a[1] * Math.sin(w[1] * t + ph[1]), c[2] + a[2] * Math.cos(w[2] * t + ph[2])]; };
const ground = [-4, 0, -3.6];   // the snowbank

// Dad's three bonks: his face flies into the glass on the beat (u = the direction from the glass centre to the bonk), squishes, bounces back
const BU = [[0.30, 0.06, 0.95], [-0.42, 0.18, 0.89], [0.08, 0.34, 0.94], [-0.2, 0.1, 0.97]].map((u) => { const n = Math.hypot(...u); return u.map((v) => v / n); });
const bumpAt = (f, b) => Math.exp(-(((f - b) / (f < b ? 6 : 4.5)) ** 2));
function bonkIdx(f) { let i = 0; for (let j = 0; j < BONK.length; j++) if (f >= (j ? (BONK[j - 1] + BONK[j]) / 2 : 0)) i = j; return i; }
function bonk(f) {
  const i = bonkIdx(f), u = BU[i], k = bumpAt(f, BONK[i]), r = 33 + 16.2 * k;   // the head centre stays 2.5 inside the glass at the hit (r 49.2)
  const T = [r * u[0], GY + r * u[1], r * u[2]];
  return { p: [T[0], T[1] - 4.6, T[2]], e: [0.12 * (1 - k), Math.atan2(u[0], u[2]), 0], pose: "spread", face: k > 0.6 ? "horror" : "shock", squish: k, bi: i };
}

// Hex + Dad curl round the present, facing each other with the ball between their fists (f96-181); tilting like a tumbling football
const pairC = (f) => orb(f, [1, 15, -3], [5, 6, 5], [2.0, 1.7, 1.8], [0, 1, 0]);
const pairQ = (f) => { const t = f - 96; return Qz(0.5 * Math.sin(0.07 * t)).multiply(Qx(0.25 * Math.sin(0.05 * t))); };
function pairOf(f, side) { const C = pairC(f), q = pairQ(f), v = new AA.THREE.Vector3(side * 4.8, -2.95, 0).applyQuaternion(q);
  return { p: [C[0] + v.x, C[1] + v.y, C[2] + v.z], q: q.clone().multiply(Qy(side * -HP)), pose: "hold", face: side < 0 ? "horror" : "shock" }; }
const TRK = {
  hex: [[0, () => ({ p: [0, 0, -3], e: [0, 0.3, 0], pose: "look", face: "shock" })],
        [96, (f) => pairOf(f, -1)],
        [182, (f) => ({ p: orb(f, [-4, 17, 2], [6, 5, 2.5], [1.9, 1.6, 1.7], [1, 2, 0]), e: [0.4 * Math.sin(f * 0.06), 0.3, 0.6 * Math.sin(f * 0.07)], pose: "hold", face: "horror" })],
        [300, (f) => ({ p: orb(f, [-4, 17, 2], [6, 5, 2.5], [1.5, 1.2, 1.7], [1, 0, 2]), e: [0.5 * Math.sin(f * 0.08), 0.3, 0.7 * Math.sin(f * 0.06)], pose: "flail", face: "laugh" })],
        [426, (f) => { const k = sm((f - 426) / 40); return { p: [lerp(-4, ground[0], k), lerp(16, 0, k * k), lerp(2, ground[2], k)], e: [0.4 * (1 - k), 0.3, 0.3 * (1 - k)], pose: k > 0.97 ? "sit" : "flail", face: "shock" }; }],
        [481, (f) => ({ p: [ground[0], 0, ground[2]], e: [0, 0.35 + 0.2 * Math.min(1, (f - 481) / 20), 0], pose: f < 549 ? "unwrap" : "pump", face: "grin" })],
        [633, (f) => { const t = clamp(f, 633, HIT) - 633; return { p: [-3.5 + 0.1 * t, 14 + 0.18 * t, -4], e: [Math.PI * 0.95 + 0.02 * t, Math.PI + 0.4, 0.2], pose: "five", face: "laugh" }; }]],
  dad: [[0, () => ({ p: [8, 0, -6], e: [0, -0.9, 0], pose: "hug", face: "smug" })],
        [96, (f) => pairOf(f, 1)],
        [182, (f) => ({ p: orb(f, [0, 20, -2], [9, 9, 8], [2.2, 1.9, 1.7], [0, 2, 1]), e: [0, 0.2, 0.5 * Math.sin(f * 0.1)], pose: "flail", face: "shock" })],
        [182, (f) => bonk(f)],
        [300, (f) => ({ p: orb(f, [5, 15, -7], [6, 4, 2.5], [1.3, 1.5, 1.2], [3, 1, 0]), e: [0.4 * Math.sin(f * 0.07), 0.5, 0.5 * Math.sin(f * 0.05)], pose: "flail", face: "laugh" })],
        [426, (f) => { const k = sm((f - 426) / 40); return { p: [lerp(5, 2.4, k), lerp(14, 0, k * k), lerp(-9, -6.8, k)], e: [0.4 * (1 - k), 0.8, 0.3 * (1 - k)], pose: k > 0.97 ? "sit" : "flail", face: "shock" }; }],
        [481, () => ({ p: [2.4, 0, -6.8], e: [0, -0.6, 0], pose: "unwrap", face: "grin" })],
        [633, (f) => { const t = clamp(f, 633, HIT) - 633; return { p: [3.5 + 0.1 * t, 14 + 0.2 * t, -4], e: [Math.PI * 0.95 - 0.02 * t, Math.PI - 0.4, -0.2], pose: "five", face: "laugh" }; }]],
  mom: [[0, () => ({ p: [13, 0, -16], e: [0, -0.3, 0], pose: "look", face: "worried" })],
        [96, (f) => ({ p: orb(f, [11, 20, -14], [6, 4, 2.5], [1.9, 2.1, 1.6], [1, 2, 0]), e: [0.5 * Math.sin(f * 0.1), 0.5, 0.8 * Math.sin(f * 0.09)], pose: "flail", face: "horror" })],
        [300, (f) => { const a = (f - 300) * 0.34, c = [12, 9, -10]; return { p: [c[0] + 3.3 * Math.cos(a), c[1] + 0.4 * Math.sin(a * 0.5), c[2] + 3.3 * Math.sin(a)], e: [0, -a + 0.0, 1.45], pose: "flag", face: "laugh" }; }],
        [353, (f) => ({ p: orb(f, [-5, 24, -15], [6, 3, 2], [1.4, 1.6, 1.3], [2, 3, 1]), e: [0.3, 0.2, 0.3 * Math.sin(f * 0.09)], pose: "flail", face: "grin" })],
        [426, (f) => { const k = sm((f - 426) / 40); return { p: [lerp(-5, -9.8, k), lerp(14, 0, k * k), lerp(-11, -5.5, k)], e: [0.3 * (1 - k), 0.2, 0.3 * (1 - k)], pose: k > 0.97 ? "sit" : "flail", face: "laugh" }; }],
        [481, () => ({ p: [-9.8, 0, -5.5], e: [0, 0.6, 0], pose: "cheer", face: "laugh" })],
        [633, (f) => { const t = clamp(f, 633, HIT) - 633; return { p: [-9 + 0.06 * t, 12 + 0.15 * t, -10], e: [0.3, 0.2, 0.5], pose: "flail", face: "laugh" }; }]],
  nana: [[0, () => ({ p: [-13, 0, -7], e: [0, 0.2, 0], pose: "stand", face: "smile" })],
         [96, (f) => ({ p: orb(f, [-7, 17, -9], [8, 7, 6], [1.6, 1.8, 1.5], [3, 1, 2]), e: [0.2 * Math.sin(f * 0.1), 0.4, 0.4 * Math.sin(f * 0.07)], pose: "float", face: "smile" })],
         [353, (f) => { const k = (f - 353) / 52; return { p: [lerp(-17, 15, k), 10 + 2 * Math.sin(k * 6), -5.5], e: [Math.PI, Math.PI, 0.1 * Math.sin(k * 8)], pose: "float", face: "smile" }; }],
         [405, (f) => ({ p: orb(f, [8, 12, -4], [4, 3, 2], [1.2, 1.4, 1.1], [0, 1, 2]), e: [Math.PI * (1 - sm((f - 405) / 20)), Math.PI * (1 - sm((f - 405) / 20)), 0], pose: "float", face: "smile" })],
         [426, (f) => { const k = sm((f - 426) / 40); return { p: [lerp(8, 4.4, k), lerp(15, 0, k * k), lerp(-4, 2.5, k)], e: [0.2 * (1 - k), -0.5, 0], pose: k > 0.97 ? "sit" : "float", face: "smile" }; }],
         [481, () => ({ p: [4.4, 0, 2.5], e: [0, -0.6, 0], pose: "sit", face: "smile" })],
         [633, (f) => { const t = clamp(f, 633, HIT) - 633; return { p: [15 - 0.05 * t, 13 + 0.1 * t, -11], e: [Math.PI, Math.PI + 0.3, 0.1], pose: "float", face: "smile" }; }]],
  ginger: [[0, () => ({ p: [-8, 0, 1], e: [0, 0.4, 0], pose: "look", face: "worried" })],
           [96, (f) => ({ p: orb(f, [8, 11, 9], [4, 4, 2.5], [2.0, 1.7, 1.9], [0, 2, 1]), e: [0.4 * Math.sin(f * 0.05), 0.4, 0.8 * Math.sin(f * 0.09)], pose: "flail", face: "laugh" })],
           [426, (f) => { const k = sm((f - 426) / 40); return { p: [lerp(8, -9.5, k), lerp(14, 0, k * k), lerp(9, 3, k)], e: [0.3 * (1 - k), 0.6, 0], pose: k > 0.97 ? "sit" : "flail", face: "laugh" }; }],
           [481, () => ({ p: [-9.5, 0, 3], e: [0, 0.7, 0], pose: "cheer", face: "laugh" })],
           [633, (f) => { const t = clamp(f, 633, HIT) - 633; return { p: [-12 + 0.05 * t, 11 + 0.12 * t, 3], e: [0.2, 0.5, -0.4], pose: "flail", face: "laugh" }; }]],
};

// flyers keep clear of the street furniture (lamps, pines, bench) and of the houses ring (r >= 25): push out sideways, never through
const OBST = [[12, -10, 2.4, 14], [-12, 10, 2.4, 14], [14, 14, 2.4, 14], [-15, -12, 2.4, 14], [-22, 8, 7.5, 20], [-20, -16, 6, 15], [20, 8, 5.5, 14], [9, 27, 5.5, 15], [17, -14, 4.5, 8]];
function avoid(k, st, f) {
  if (st.p[1] < 0.3 || (k === "mom" && f >= 296 && f < 356) || (st.bi !== undefined)) return;
  const p = st.p;
  for (const [cx, cz, r, h] of OBST) { if (p[1] > h + 5) continue; const dx = p[0] - cx, dz = p[2] - cz, d = Math.hypot(dx, dz) || 0.01, m = r + 4.2; if (d < m) { p[0] = cx + (dx / d) * m; p[2] = cz + (dz / d) * m; } }
  if (p[1] < 21) { const d = Math.hypot(p[0], p[2]); if (d > 21) { p[0] *= 21 / d; p[2] *= 21 / d; } }
  const d3 = Math.hypot(p[0], p[1] - GY, p[2]); if (d3 > GR - 8) { const q = (GR - 8) / d3; p[0] *= q; p[1] = GY + (p[1] - GY) * q; p[2] *= q; }
}
const fin = (st) => { if (!st.q) st.q = eul(AA, st.e); return st; };
function stateAt(A, k, f) {
  const L = TRK[k]; let i = 0; for (let j = 0; j < L.length; j++) if (f >= L[j][0]) i = j;
  const cur = fin(L[i][1](f)); let st = cur;
  if (i > 0 && f < L[i][0] + 6) { const pv = fin(L[i - 1][1](f)), t = sm((f - L[i][0]) / 6); st = { p: pv.p.map((v, q) => lerp(v, cur.p[q], t)), q: pv.q.clone().slerp(cur.q, t), pose: cur.pose, face: cur.face, pp: pv.pose, pt: t, squish: cur.squish }; }
  return st;
}

export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { CH, POSES, addPose, placeChar } = A, THREE = A.THREE;
  AA = A; if (!B) B = build(A);
  const H = begin(f, A), S = H.S, X = GX, V = THREE.Vector3;
  for (const k of Object.keys(CH)) CH[k].root.visible = false;
  S.look = "dusk"; S.sunFrom = [60, 130, 90]; S.sunI = 0.9; S.hemiI = 0.55; S.fog = [4000, 6000]; S.motion = false; S.closedRoom = true; S.center = [X, 20, -40]; S.shadowR = 140;
  H.lamps(false, [X, 0, 0]);
  const rm = roomMotion(f); B.room.position.set(X + rm.dx, GY + rm.dy, rm.dz); B.room.rotation.set(rm.rx, 0, rm.rz); B.room.updateMatrixWorld(true);
  santaHold(B, A, f, B.room);
  // reindeer + tree get thrown around in shake 2 (Santa's house shakes)
  { const b = SH2(f), t = Math.max(0, f - 549) / 30; B.deer.forEach((d, i) => { d.position.y = (-54 - 28.9 + 1) + b * Math.max(0, 70 * Math.sin(Math.min(t, 3) * 3.4 + i * 1.5)); d.rotation.x = b * (3.2 * Math.min(t, 3) * (i ? -1 : 1)); d.rotation.z = b * 0.4 * Math.sin(t * 5 + i); }); B.mixers.forEach((m) => { m.setTime(f / 30); }); }

  // ---- the people ----
  const ft = Math.min(f, HIT), people = {};
  for (const k of CAST) {
    const st = stateAt(A, k, ft); avoid(k, st, f); if (st.p[1] > 1) st.p[1] += 0.35 * Math.sin(f * 0.6 + CAST.indexOf(k)); let pz = poseOf(A, st.pose, f); if (st.pp) pz = mixP(poseOf(A, st.pp, f), pz, st.pt);
    placeChar(CH[k], [X + st.p[0], st.p[1], st.p[2]], 0, pz, st.face, H.blink(CAST.indexOf(k) * 11 + 5));
    CH[k].root.quaternion.copy(st.q); CH[k].root.visible = true; CH[k].headG.scale.set(1 + 0.2 * (st.squish || 0), 1 + 0.1 * (st.squish || 0), 1 - 0.5 * (st.squish || 0)); people[k] = st;
    if (st.p[1] < 0.05 && Math.abs(st.q.x) < 0.01 && Math.abs(st.q.z) < 0.01) H.feet(CH[k], 0);
  }
  // the round present: in Dad's arms (f0-96), then between Hex's and Dad's fists, until they rip it open (f496); then the mini globe (Santa's house) from f500
  const pr = B.present, wr = (c, s2) => c[s2].wr.getWorldPosition(new V()), hx = wr(CH.hex, "R"), hl = wr(CH.hex, "L"), dl = wr(CH.dad, "L"), dr = wr(CH.dad, "R");
  const quad = hx.clone().add(hl).add(dl).add(dr).multiplyScalar(0.25), camP = () => (S.cam ? new V(...S.cam.pos) : new V(0, 0, 200));
  if (f < 496) { H.actor(pr); { const pc = pairC(f), hug = dl.clone().add(dr).multiplyScalar(0.5).add(new V(0, 0.2, 1.15).applyQuaternion(CH.dad.root.quaternion)); pr.userData.hug = hug; pr.userData.pw = new V(X + pc[0], pc[1], pc[2]); }
  if (f >= 96 && f < 102) pr.position.copy(pr.userData.hug).lerp(pr.userData.pw, sm((f - 96) / 6)); else pr.position.copy(f < 96 ? dl.clone().add(dr).multiplyScalar(0.5).add(new V(0, 0.2, 1.15).applyQuaternion(CH.dad.root.quaternion)) : (f < 182 || f >= 426 ? quad : hx.clone().add(hl).multiplyScalar(0.5).add(new V(0, 0.3, 1.45).applyQuaternion(CH.hex.root.quaternion)))); pr.position.y = Math.max(pr.position.y, 3.1); pr.rotation.set(0, 0, 0); B.tag.position.set(0, -1.95, 0.2); B.tag.visible = f >= 108; }
  else pr.visible = false;
  const mini = B.mini; mini.visible = false;
  if (f >= 496 && f < 549) { H.actor(mini); const k = sm((f - 496) / 8), c0 = f < 525 ? quad : hx.clone().add(hl).multiplyScalar(0.5); mini.scale.setScalar(0.15 + 0.6 * k); mini.position.copy(c0).add(new V(0, -1.3 * k, 0).add(new V(0, 0, 1.0 * k).applyQuaternion(CH.hex.root.quaternion))); mini.rotation.set(0, 0.5 * Math.sin((f - 496) * 0.1), 0); }
  B.shreds.forEach((m, i) => { const t = (f - 496) / 30; m.visible = t > 0 && t < 1.2; if (!m.visible) return; const a = i * 2.4, v = [Math.cos(a) * (3 + i % 3), 4 + (i % 4) * 1.2, Math.sin(a) * (3 + i % 2)];
    { const dn = new V(v[0], 0, v[2]).normalize().multiplyScalar(1.9); m.position.set(quad.x + dn.x + v[0] * t, Math.max(0.1, quad.y + v[1] * t - 9 * t * t), quad.z + dn.z + v[2] * t); } m.rotation.set(t * (3 + i), t * (2 + i * 0.5), t * 4); });
  B.snowAt(f, null, 0.28, 1.3 * Math.max(SH1(f), SH2(f)));

  // ---- cameras (one block per shot; X-relative P(); the outside ones are in the globe's frame) ----
  const P = (x, y, z) => [X + x, y, z], at = (k) => people[k].p, mid2 = (a, b2) => [(a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2, (a[2] + b2[2]) / 2];
  const cc = [X, GY, 0], bi = bonkIdx(f), bu = BU[bi], bh = at("dad");
  if (f < 30) H.move(0, 29, [X, 250, 255], [X, 36, -45], 52, { push: 0.12, drift: 0.5 });                                  // A the owner's shot: Santa + the globe, the mittens close
  else if (f < 60) { const h = at("hex"); H.move(30, 59, P(h[0], 1.6, h[2] + 9.5), P(h[0], 15.4, h[2] - 30), 66, { push: 0.05, drift: 0.15 }); }                                // B Hex looks up, Santa's giant face behind
  else if (f < 86) H.move(60, 85, [X + 70, 225, 235], [X, 22, -30], 50, { push: 0.08, drift: -0.6 });                            // C Santa lifts the globe
  else if (f < 108) H.move(86, 107, [X - 60, 200, 180], [X, 20, -10], 52, { push: 0.1, drift: 0.8 });                              // D SHAKE 1 on "shakes"
  else if (f < 140) { const m = mid2(at("hex"), at("dad")); H.move(108, 139, P(7, 4, 16), P(m[0], m[1] + 1, m[2]), 56, { push: 0.06, drift: 0.6 }); }   // E the street lurches
  else if (f < 182) { const m = mid2(at("hex"), at("dad")); H.move(140, 181, P(m[0] + 3, m[1] + 1, m[2] + 28), P(m[0], m[1] + 0.3, m[2]), 46, { push: 0.04, drift: 0.4 }); }   // F Hex + Dad + the tag
  else if (f < 269) { const T = [cc[0] + 49 * bu[0], cc[1] + 49 * bu[1], 49 * bu[2]]; H.move(BONK[bi] - 14, BONK[bi] + 15, [X + 64 * bu[0] + 3, GY + 64 * bu[1] + 1, 64 * bu[2]], [T[0], T[1] + 1, T[2]], 38, { push: 0.1, drift: 0.5 }); }   // G the bonks, from outside
  else if (f < 299) H.move(269, 298, [X, 70, 280], [X, 30, -30], 54, { push: 0.06, drift: 0.8 });                                // H the flurry, wide
  else if (f < 353) H.move(299, 352, P(11, 9.5, 5), P(12, 9.3, -10), 44, { push: 0.04, drift: 0.3 });                                // I Mom swings round the lamp post
  else if (f < 406) { const n = at("nana"); H.move(353, 405, P(n[0] - 2, n[1] - 5, 13), P(n[0], n[1] - 4.5, n[2]), 46, { push: 0.02, drift: 0.3 }); }   // J Nana floats past upside down
  else if (f < 426) H.move(406, 425, [X - 80, 40, 230], [X, 25, -30], 52, { push: 0.06, drift: 0.8 });                          // K Santa puts the globe down
  else if (f < 481) H.move(426, 480, P(-3, 6, 30), P(-3, 4, -3), 68, { push: 0.02, drift: 0.1 });                                // L landing in the snowbank
  else if (f < 525) { const m = mid2(at("hex"), at("dad")); H.move(481, 524, P(m[0] + 1, 4.5, m[2] + 22), P(m[0], 3.6, m[2]), 46, { push: 0.02, drift: 0.1 }); }                            // M unwrapping
  else if (f < 549) H.move(525, 548, P(-1.5, 4.2, 9), P(-3, 4, -4), 36, { push: 0.04, drift: 0.3 });                             // N Hex's grin, both hands on the tiny globe
  else if (f < 591) H.move(549, 590, [X, 140, 330], [X, 30, -60], 56, { push: 0.1, drift: 0.8 });                                 // O Santa's whole house shakes
  else if (f < 633) H.move(591, 632, [X + 40, 125, 210], [X, 62, -90], 50, { push: 0.08, drift: -0.8 });                          // P Santa bounces, clutching our globe
  else { const m = mid2(at("hex"), at("dad")); H.move(633, END, P(0, m[1] + 1, 17), P(m[0], m[1] - 3.5, m[2]), 46, { push: 0.05, drift: 0.5 }); }   // Q our town flies again: the high five
  if (pr.visible) { pr.updateMatrixWorld(true); B.tag.lookAt(new V(...S.cam.pos)); }
  H.mood("amber");
  { const cp = new V(...S.cam.pos), inside = Math.hypot(cp.x - X, cp.y - GY, cp.z) < GR; if (inside) { S.grade = Object.assign({}, S.grade, { expo: ((S.grade && S.grade.expo) || 1) * 0.72, sat: ((S.grade && S.grade.sat) || 1) * 1.25 }); } }
  if (f < 28) H.hook([["SANTA SHAKES", "#ffffff"], ["OUR TOWN", "#ff3b30"]]);
  return S;
}
