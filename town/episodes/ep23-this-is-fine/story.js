// TOWN Ep23 "In This Town, Fire Only Burns You If You Panic" (17 Dec 2026). Voice = the owner's 3 takes; captions + frames from work/words.json.
// Rule 15: a bright frame 0 (a sunny mint kitchen, everything on fire in orange + yellow, no smoke, no black), ONE character close + centred (Dad, eyes open,
// a strained grin, his mug). Per-story looks: Dad in a yellow tee, Hex (face + hair) in a purple zip, Doyle in a pink robe, firefighters in yellow, nurses in teal.
// The fire = a sprite kit driven by ONE heat curve: bigger on Monday / tax / report card, shrinks on Tuesday, peaks at the panic, OUT at f1424-1433.
// Dad never burns until his sleeve (f1223). The clues: his coffee is always hot (a tiny flame in his palm, S14), the photo of Dad at 9 with a flame on his head.
import { begin, endEp } from "/eplib.js";

const END = 1734;                                  // the last word ("cold.") ends at 57.32 s = f1720: a hard cut 0.45 s later (it loops)
const PX = -27000, PZ = 0;                         // all three sets on empty land
const SX = 400, HX = -400, HZ = 200;               // street (x), hospital outside (x), hospital room (x HX, z HZ)
const KW = 24, KB = -14, KF = 16;                  // kitchen: half width, back wall z, front z
const HP = Math.PI / 2, TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
let B = null;

const OUT = {
  dadf: { skin: "#e2b48e", shirt: { type: "tee", base: "#ffd23f", stripe: "#2f6fd6" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#6b4a2e", stubble: "#2a2420",
    hair: { color: "#2a2420", style: "neat" }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
  hexp: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#8a5cff", tee: "#ffffff", print: "#ffd23f", chain: true, tag: "HEX" },
    pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, belly: true, skin: "#ecc19b", shirt: { type: "cute", base: "#ff6f9c", accent: "#ffd0dc" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  momh: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#ecc19b", shirt: { type: "tee", base: "#bfe4ff", stripe: "#ffffff" }, pants: { base: "#bfe4ff" }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  gran: { anime: { style: "girl", iris: "#5a7a9a", brow: "#f0c8a8" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#b58cff", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#e8e8ee", style: "bob" }, glasses: true },
  doyle: { skin: "#8d5a3b", shirt: { type: "cardigan", base: "#ff8fb8", inner: "#ffffff" }, pants: { base: "#9fd8ff" }, shoes: "#8a5a3a", hair: { color: "#9a9aa2", style: "short" }, mustache: "#9a9aa2", belly: true, anime: { style: "man", iris: "#5a3420", brow: "#9a9aa2" } },
  ff1: { skin: "#d6a27a", shirt: { type: "bomber", base: "#ffcf2f", tee: "#2a2a30", rib: "#e0243f" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", gloves: "#2a2a30", cap: { color: "#e0243f" }, hair: { color: "#2a2420", style: "short" }, mustache: "#2a2420", anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
  ff2: { skin: "#f0c8a8", girl: true, shirt: { type: "bomber", base: "#ffcf2f", tee: "#2a2a30", rib: "#e0243f" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", gloves: "#2a2a30", cap: { color: "#e0243f" }, hair: { color: "#7a3a1c", style: "bob" }, anime: { style: "girl", iris: "#3a6a9a", brow: "#7a3a1c" } },
  pd: { skin: "#ecc19b", shirt: { type: "tee", base: "#3fc1ff", stripe: "#ffffff" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "short" }, anime: { style: "man", iris: "#3a6a9a", brow: "#7a5a3a" } },
  n1: { skin: "#8d5a3b", shirt: { type: "hawaii", base: "#2fd6b0", flower: "#ffd84a", leaf: "#2f7a4a" }, pants: { base: "#f2e6a8", shorts: true }, shoes: "#3a2a20", hair: { color: "#2a2228", style: "curly" }, belly: true, anime: { style: "man", iris: "#5a3420", brow: "#2a2228" } },
  n2: { skin: "#f0c8a8", girl: true, shirt: { type: "cute", base: "#7be07a", accent: "#2fb28a" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffd23f", style: "long" }, anime: { style: "girl", iris: "#3a7a5a", brow: "#c9a040" } },
  n3: { skin: "#c98d5e", shirt: { type: "polo", base: "#ff8f3a", collar: "#fff4d6" }, pants: { base: "#6a6f8a" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "neat" }, glasses: true, anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" } },
  nu1: { skin: "#ecc19b", girl: true, shirt: { type: "tee", base: "#3fcfb8", stripe: "#ffffff" }, pants: { base: "#3fcfb8" }, shoes: "#ffffff", hair: { color: "#2a2420", style: "long" }, anime: { style: "girl", iris: "#5a3a24", brow: "#2a2420" } },
  nu2: { skin: "#b8794f", shirt: { type: "tee", base: "#3fcfb8", stripe: "#ffffff" }, pants: { base: "#3fcfb8" }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "short" }, anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" } },
};
const CAST = Object.keys(OUT);

function build(A) {
  const { THREE, scene, makeChar, CH } = A;
  const W = {};
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
  const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const tag = (o, name, nd = "world") => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.userData.nd = m.userData.nd || nd; if (name) m.userData.name = name; } }); return o; };
  const txt = (g, s, x, y, size, col = "#fff", font = "Anton, Impact, sans-serif") => { g.font = `${size}px ${font}`; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
  const room = new THREE.Group(); room.position.set(PX, 0, PZ); scene.add(room); W.room = room;
  const add = (m, x, y, z, name) => { m.position.set(x, y, z); room.add(tag(m, name)); return m; };
  const deco = (m, x, y, z) => { m.position.set(x, y, z); m.traverse((o) => { o.userData.nd = "skip"; }); room.add(m); return m; };
  const plane = (w, h, map, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map })); m.rotation.y = ry; return deco(m, x, y, z); };
  for (const k of CAST) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); }

  // ---- ground: bright grass under everything ----
  const grass = tex(256, 256, (g, w, h) => { g.fillStyle = "#7fd05a"; g.fillRect(0, 0, w, h); g.fillStyle = "#6cc24a"; for (let i = 0; i < 200; i++) g.fillRect((i * 97) % w, (i * 53) % h, 6, 6); }, [160, 80]);
  const ground = box(2400, 1, 1200, new THREE.MeshStandardMaterial({ map: grass, roughness: 1 })); ground.position.set(0, -0.5, 0); ground.userData.ground = true; room.add(ground);
  const skyT = tex(256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#4fb4ff"); gr.addColorStop(1, "#bfe8ff"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#ffffff"; for (const [x, y, r] of [[60, 70, 22], [84, 62, 26], [108, 72, 20], [180, 120, 18], [200, 112, 22]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } });

  // ======== KITCHEN (x 0, z 0): open front, no ceiling ========
  const flT = tex(256, 256, (g, w, h) => { for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? "#ffffff" : "#9fd8ff"; g.fillRect(x * 64, y * 64, 64, 64); } }, [12, 7.5]);
  const kf = box(KW * 2, 0.1, KF - KB, new THREE.MeshStandardMaterial({ map: flT, roughness: 0.6 })); kf.position.set(0, 0, (KB + KF) / 2); kf.userData.ground = true; room.add(kf);
  const wallM = std("#bfeedd", { roughness: 0.9 });
  add(box(KW * 2 + 2, 20, 1, wallM), 0, 10, KB - 0.5, "wall");
  add(box(1, 20, KF - KB, wallM), -KW - 0.5, 10, (KB + KF) / 2, "wall");
  add(box(1, 20, KF - KB, wallM), KW + 0.5, 10, (KB + KF) / 2, "wall");
  deco(box(KW * 2, 0.5, 0.2, std("#ff8f9a")), 0, 11.2, KB + 0.05);
  // counter run along the back wall (x -16..7): stove at x -3 + its hood, window at x 2 between burning curtains, toaster at -8, kettle at 5.8, fridge at 10
  add(box(23, 2.7, 2.4, std("#5fb6ff", { roughness: 0.5 })), -4.5, 1.35, KB + 1.2, "counter");
  add(box(23.4, 0.2, 2.6, std("#ffffff", { roughness: 0.3 })), -4.5, 2.8, KB + 1.3, "counter");
  add(box(4.2, 2.74, 2.44, std("#f4f4f2", { roughness: 0.35 })), -3, 1.37, KB + 1.22, "stove");
  for (const [dx, dz] of [[-1, -0.5], [1, -0.5], [-1, 0.6], [1, 0.6]]) deco(cyl(0.6, 0.6, 0.08, std("#2a2a30")), -3 + dx, 2.94, KB + 1.3 + dz);
  deco(box(3, 1.4, 0.1, std("#3a3a44", { roughness: 0.2 })), -3, 1.4, KB + 2.46);
  add(box(4.6, 1.6, 2.0, std("#ffffff", { roughness: 0.4 })), -3, 8.2, KB + 1.0, "hood");
  add(box(10, 3.0, 1.4, std("#5fb6ff", { roughness: 0.5 })), -11, 7.4, KB + 0.7, "cabinet");
  // window + curtains
  deco(box(4.8, 4.8, 0.3, std("#ffffff")), 2, 6.0, KB + 0.15); plane(4.2, 4.2, skyT, 2, 6.0, KB + 0.32);
  deco(box(0.3, 4.2, 0.2, std("#ffffff")), 2, 6.0, KB + 0.4);
  for (const x of [-0.6, 4.6]) deco(box(1.4, 5.4, 0.25, std("#ff8fb8")), x, 5.8, KB + 0.4);
  deco(box(7.6, 0.25, 0.25, std("#c98d3a")), 2, 8.6, KB + 0.4);
  // wall clock above the window (it burns)
  const clockT = tex(128, 128, (g, w, h) => { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.fill(); g.strokeStyle = "#e0243f"; g.lineWidth = 8; g.stroke(); g.strokeStyle = "#2a2a30"; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(92, 74); g.stroke(); });
  const clk = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), new THREE.MeshBasicMaterial({ map: clockT })); deco(clk, 2, 10.2, KB + 0.12);
  // fridge (pink) with the calendar + the THIS IS FINE tally
  add(box(4.4, 6.4, 3, std("#ff6f9c", { roughness: 0.4 })), 10, 3.2, KB + 1.5, "fridge");
  deco(box(0.25, 2.4, 0.3, std("#ffffff")), 8.3, 4.4, KB + 3.1);
  const calT = tex(512, 512, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#2f6fd6"; g.fillRect(0, 0, w, 110); txt(g, "THIS WEEK", w / 2, 58, 76, "#ffffff");
    ["MON", "TUE", "WED", "THU", "FRI"].forEach((d, i) => { const y = 160 + i * 70; txt(g, d, 120, y, 54, "#2a2a30"); g.strokeStyle = "#cfd6e0"; g.lineWidth = 3; g.beginPath(); g.moveTo(30, y + 35); g.lineTo(w - 30, y + 35); g.stroke(); });
    txt(g, "BABY!", 330, 440, 72, "#e0243f"); g.strokeStyle = "#e0243f"; g.lineWidth = 9; g.beginPath(); g.ellipse(120, 440, 80, 38, 0, 0, TAU); g.stroke(); });
  W.cal = plane(2.8, 2.8, calT, 10, 4.6, KB + 3.02);
  const tallyT = tex(512, 320, (g, w, h) => { g.fillStyle = "#fff8e0"; g.fillRect(0, 0, w, h); txt(g, "THIS IS FINE", w / 2, 56, 70, "#e0243f"); g.strokeStyle = "#2a2a30"; g.lineWidth = 7;
    for (let i = 0; i < 40; i++) { const gx = 40 + (i % 20) * 22 + Math.floor((i % 20) / 5) * 8, gy = 120 + Math.floor(i / 20) * 90; if (i % 5 === 4) { g.beginPath(); g.moveTo(gx - 92, gy + 60); g.lineTo(gx + 4, gy + 6); g.stroke(); } else { g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx, gy + 66); g.stroke(); } } });
  W.tally = plane(3.0, 1.9, tallyT, 10, 1.75, KB + 3.02);
  // kettle (never used: the price tag is still on, unplugged) + toaster
  add(cyl(0.55, 0.65, 1.0, std("#ffffff", { roughness: 0.3 })), 5.8, 3.4, KB + 1.2, "kettle");
  deco(cyl(0.12, 0.12, 0.3, std("#2a2a30")), 5.8, 4.05, KB + 1.2);
  const tagT = tex(128, 96, (g, w, h) => { g.fillStyle = "#ffd23f"; g.fillRect(0, 0, w, h); txt(g, "NEW", w / 2, 30, 38, "#e0243f"); txt(g, "$9", w / 2, 70, 38, "#2a2a30"); });
  plane(0.7, 0.52, tagT, 5.8, 3.3, KB + 1.87);
  deco(box(0.5, 0.35, 0.3, std("#f4f4f2")), 6.7, 3.05, KB + 1.9); deco(box(0.08, 0.08, 1.2, std("#2a2a30")), 6.2, 2.95, KB + 1.6);
  add(box(1.5, 1.0, 0.95, std("#c9ccd2", { metalness: 0.5, roughness: 0.3 })), -8, 3.4, KB + 1.2, "toaster");
  // table + chairs + plate (left side of the kitchen)
  const wood = std("#e0a868", { roughness: 0.7 });
  add(box(7, 0.3, 4.5, wood), -11, 2.25, -1.5, "table");
  for (const [x, z] of [[-14.1, -3.4], [-7.9, -3.4], [-14.1, 0.4], [-7.9, 0.4]]) add(cyl(0.18, 0.18, 2.1, wood, 10), x, 1.05, z, "table");
  for (const x of [-13.2, -8.8]) { const ch = new THREE.Group(); const s = box(2, 0.25, 2, std("#e0435b")); s.position.y = 1.6; ch.add(s); const b = box(2, 2.4, 0.25, std("#e0435b")); b.position.set(0, 2.8, -0.9); ch.add(b);
    for (const [lx, lz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const l = cyl(0.12, 0.12, 1.5, std("#e0435b"), 8); l.position.set(lx, 0.75, lz); ch.add(l); } add(ch, x, 0, -5.1, "chair"); }
  deco(cyl(1.0, 0.8, 0.12, std("#ffffff")), -10.2, 2.47, -1.7);
  add(cyl(1.0, 0.85, 2.6, std("#7be07a")), -19, 1.3, -8, "bin");
  // the photos on the left wall (face +x): 1979 (Grandma's hair on fire, panicking) + DAD, AGE 9 (a smiling kid, a small flame on his head)
  const kidDraw = (g, w, h, hairC, flameBig, scream) => { g.fillStyle = "#f2e2c0"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.fillRect(14, 14, w - 28, h - 70);
    g.fillStyle = "#9fd8ff"; g.fillRect(22, 22, w - 44, h - 86); const cx = w / 2, cy = h * 0.52;
    g.fillStyle = "#ff6a1f"; g.beginPath(); g.moveTo(cx - 60 * flameBig, cy - 60); g.quadraticCurveTo(cx - 40 * flameBig, cy - 60 - 110 * flameBig, cx, cy - 60 - 170 * flameBig); g.quadraticCurveTo(cx + 40 * flameBig, cy - 60 - 110 * flameBig, cx + 60 * flameBig, cy - 60); g.fill();
    g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(cx - 34 * flameBig, cy - 60); g.quadraticCurveTo(cx, cy - 60 - 120 * flameBig, cx + 34 * flameBig, cy - 60); g.fill();
    g.fillStyle = "#f0c8a8"; g.fillRect(cx - 62, cy - 62, 124, 124); g.fillStyle = hairC; g.fillRect(cx - 66, cy - 70, 132, 26);
    g.fillStyle = "#2a2a30"; g.fillRect(cx - 34, cy - 18, 16, 22); g.fillRect(cx + 18, cy - 18, 16, 22);
    if (scream) { g.beginPath(); g.ellipse(cx, cy + 32, 18, 24, 0, 0, TAU); g.fill(); } else { g.lineWidth = 8; g.strokeStyle = "#2a2a30"; g.beginPath(); g.arc(cx, cy + 18, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
    g.fillStyle = "#ffd23f"; g.fillRect(cx - 70, cy + 62, 140, 60); };
  const p79 = tex(256, 320, (g, w, h) => { kidDraw(g, w, h, "#7a3a1c", 1.0, true); txt(g, "1979", w / 2, h - 30, 44, "#2a2a30"); });
  const p9 = tex(256, 320, (g, w, h) => { kidDraw(g, w, h, "#2a2420", 0.45, false); txt(g, "DAD, AGE 9", w / 2, h - 30, 38, "#2a2a30"); });
  for (const [z, t] of [[-5, p79], [1.5, p9]]) { deco(box(0.2, 4.0, 3.3, std("#c98d3a")), -KW + 0.1, 6.2, z); plane(2.9, 3.6, t, -KW + 0.22, 6.2, z, HP); }
  // held props (H.hold: the origin = bottom of the grip, grip along +y, grip mesh userData.grip)
  const held = (build) => { const g = new THREE.Group(); build(g); g.visible = false; g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } }); room.parent.add(g); return g; };
  W.mug = held((g) => { const b = cyl(0.3, 0.27, 0.62, std("#ffffff", { roughness: 0.3 })); b.position.y = 0.31; b.userData.grip = true; g.add(b);
    const band = cyl(0.31, 0.31, 0.16, std("#e0243f")); band.position.y = 0.36; band.userData.nd = "skip"; g.add(band);
    const top = cyl(0.25, 0.25, 0.02, std("#5a3420")); top.position.y = 0.6; top.userData.nd = "skip"; g.add(top); W.coffee = top; g.traverse((o) => { if (o.isMesh) o.userData.grip = true; }); });
  W.paper = held((g) => { const gr = box(0.25, 0.6, 0.25, std("#f4f2ee")); gr.position.y = 0.3; gr.userData.grip = true; g.add(gr);
    const pT = tex(256, 192, (c, w, h) => { c.fillStyle = "#f4f2ee"; c.fillRect(0, 0, w, h); txt(c, "DAILY", w / 2, 34, 40, "#2a2a30"); c.fillStyle = "#2a2a30"; c.fillRect(16, 60, w - 32, 4); txt(c, "STILL FINE", w / 2, 104, 50, "#e0243f"); c.fillStyle = "#b8bcc6"; for (let i = 0; i < 4; i++) c.fillRect(20, 140 + i * 12, w - 40, 6); });
    const sh = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.1, 0.04), [std("#f4f2ee"), std("#f4f2ee"), std("#f4f2ee"), std("#f4f2ee"), new THREE.MeshBasicMaterial({ map: pT }), std("#f4f2ee")]); sh.position.set(-1.35, -0.55, 0.25); g.add(sh); });
  W.stick = held((g) => { const gr = box(0.2, 0.8, 0.2, std("#8a5a2a")); gr.position.y = 0.4; gr.userData.grip = true; g.add(gr);
    const s = cyl(0.06, 0.06, 4.4, std("#c98d3a"), 8); s.position.y = 3.0; g.add(s); const mm = cyl(0.26, 0.26, 0.5, std("#fff8f0", { roughness: 0.9 })); mm.position.y = 5.3; g.add(mm); });
  W.stick2 = W.stick.clone(); W.stick2.visible = false; room.parent.add(W.stick2);
  const sheet = (draw) => held((g) => { const gr = box(0.22, 0.5, 0.2, std("#ffffff")); gr.position.y = 0.25; gr.userData.grip = true; g.add(gr);
    const t = tex(256, 320, draw); const sh = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.4, 0.04), [std("#ffffff"), std("#ffffff"), std("#ffffff"), std("#ffffff"), new THREE.MeshBasicMaterial({ map: t }), std("#ffffff")]); sh.position.set(0.85, 1.2, 0.25); g.add(sh); });
  W.tax = sheet((g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0243f"; g.fillRect(0, 0, w, 80); txt(g, "TAXES", w / 2, 44, 62); g.fillStyle = "#c9ccd2"; for (let i = 0; i < 7; i++) g.fillRect(24, 110 + i * 26, w - 48, 10); txt(g, "DUE TODAY", w / 2, 290, 40, "#e0243f"); });
  W.card = sheet((g, w, h) => { g.fillStyle = "#fff8e0"; g.fillRect(0, 0, w, h); txt(g, "REPORT", w / 2, 44, 50, "#2f6fd6"); txt(g, "CARD", w / 2, 92, 50, "#2f6fd6"); txt(g, "MATH", 80, 160, 34, "#2a2a30"); txt(g, "D-", 190, 160, 46, "#e0243f"); txt(g, "ART", 80, 222, 34, "#2a2a30"); txt(g, "F", 190, 222, 46, "#e0243f"); });
  W.bills = held((g) => { const gr = box(0.22, 0.5, 0.2, std("#ffffff")); gr.position.y = 0.25; gr.userData.grip = true; g.add(gr);
    const bT = tex(256, 128, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#e0243f"; c.fillRect(0, 0, w, 44); txt(c, "BILLS", w / 2, 24, 36); c.fillStyle = "#c9ccd2"; c.fillRect(20, 70, w - 40, 10); c.fillRect(20, 96, w - 80, 10); });
    for (let i = 0; i < 4; i++) { const e = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 1.1), [std("#ffffff"), std("#ffffff"), new THREE.MeshBasicMaterial({ map: bT }), std("#ffffff"), std("#ffffff"), std("#ffffff")]); e.position.set(0.55, 0.12 + i * 0.13, 0.55); e.rotation.y = (i - 1.5) * 0.12; g.add(e); } });
  // the baby: a pink bundle, the head + face toward +z (calm or crying face)
  const faceT = (cry) => tex(128, 128, (g, w, h) => { g.fillStyle = "#f6d2b6"; g.fillRect(0, 0, w, h); g.strokeStyle = "#3a2a2a"; g.lineWidth = 7;
    if (cry) { g.beginPath(); g.moveTo(30, 48); g.lineTo(50, 56); g.moveTo(98, 48); g.lineTo(78, 56); g.stroke(); g.fillStyle = "#7a2a3a"; g.beginPath(); g.ellipse(64, 92, 20, 18, 0, 0, TAU); g.fill(); g.fillStyle = "#7fd0ff"; g.fillRect(34, 60, 8, 26); g.fillRect(86, 60, 8, 26); }
    else { g.beginPath(); g.arc(40, 54, 10, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); g.beginPath(); g.arc(88, 54, 10, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); g.beginPath(); g.arc(64, 80, 14, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); g.fillStyle = "#ff9ab0"; g.beginPath(); g.arc(30, 78, 9, 0, TAU); g.arc(98, 78, 9, 0, TAU); g.fill(); } });
  W.babyCalm = faceT(false); W.babyCry = faceT(true);
  W.baby = held((g) => { const gr = box(0.3, 0.4, 0.3, std("#ffb0c8")); gr.position.y = 0.2; gr.userData.grip = true; g.add(gr);
    const body = box(1.1, 0.6, 0.66, std("#ffb0c8", { roughness: 0.9 })); body.position.set(-0.6, 0.32, 0.05); g.add(body);
    const hood = box(0.72, 0.72, 0.74, std("#ff8fb8", { roughness: 0.9 })); hood.position.set(-1.4, 0.42, 0.05); g.add(hood);
    const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshBasicMaterial({ map: W.babyCalm })); fm.position.set(-1.4, 0.42, 0.43); fm.userData.nd = "skip"; g.add(fm); W.babyFace = fm; g.traverse((o) => { if (o.isMesh) o.userData.grip = true; }); });

  // ======== STREET (x around SX): road, sidewalks, five houses with porches facing +z, a fire truck ========
  add(box(700, 0.02, 14, std("#6a6f7a", { roughness: 0.95 })), SX, 0, 0, "road").userData.ground = true;
  for (let i = 0; i < 30; i++) deco(box(5, 0.02, 0.5, new THREE.MeshBasicMaterial({ color: "#ffffff" })), SX - 330 + i * 24, 0.02, 0);
  for (const z of [-9.5, 9.5]) { const s = box(700, 0.3, 5, std("#ece4d2", { roughness: 0.95 })); s.position.set(SX, 0.15, z); s.userData.ground = true; s.userData.nd = "world"; room.add(s); }
  W.houses = [];
  const HOUSES = [[-72, "#ffd6e0", "#e0435b"], [-36, "#fff1a8", "#2fb28a"], [0, "#c9f0ff", "#e0435b"], [36, "#e6d6ff", "#ff8f3a"], [72, "#d6ffd8", "#6a3fd6"]];
  for (const [dx, wc, rc] of HOUSES) { const x = SX + dx, z = -44, w = 24, h = 15, d = 16, g = new THREE.Group();
    const b = box(w, h, d, std(wc, { roughness: 0.9 })); b.position.y = h / 2; g.add(b);
    const hd = d / 2 + 1, a = 0.55, L = hd / Math.cos(a);
    for (const s of [1, -1]) { const r = box(w + 2, 0.6, L + 0.4, std(rc, { roughness: 0.8 })); r.position.set(0, h + (hd / 2) * Math.tan(a), s * hd / 2); r.rotation.x = s * a; g.add(r); }
    const door = box(3.2, 5.6, 0.2, std("#ffffff")); door.position.set(0, 3.8, d / 2 + 0.1); door.userData.nd = "skip"; g.add(door);
    for (const wx of [-7, 7]) { const wn = box(3.6, 3.2, 0.2, std("#bfe8ff", { roughness: 0.15 })); wn.position.set(wx, 7.6, d / 2 + 0.1); wn.userData.nd = "skip"; g.add(wn); }
    const deck = box(14, 1.0, 5, std("#f4ead0")); deck.position.set(0, 0.5, d / 2 + 2.5); g.add(deck);
    for (const px of [-6.6, 6.6]) { const p = cyl(0.3, 0.3, 6.2, std("#ffffff"), 10); p.position.set(px, 4.1, d / 2 + 4.6); g.add(p); }
    const pr = box(14.6, 0.4, 5.6, std(rc)); pr.position.set(0, 7.4, d / 2 + 2.6); g.add(pr);
    const st = box(4, 0.5, 1.2, std("#e6dcc4")); st.position.set(0, 0.25, d / 2 + 5.6); g.add(st);
    for (const bx of [-10, 10]) { const bu = new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 9), std("#3fb55a")); bu.position.set(bx, 1.2, d / 2 + 4); bu.userData.nd = "skip"; g.add(bu); }
    g.position.set(x, 0, z); room.add(tag(g, "house")); W.houses.push(g); }
  W.porchY = 1.0; W.porchZ = -44 + 8 + 2.5;   // Doyle's deck (house dx 0): top y, centre z
  const tree = (x, z, s = 1) => { const g = new THREE.Group(); const t = cyl(1.2 * s, 1.5 * s, 9 * s, std("#8a5a2a")); t.position.y = 4.5 * s; g.add(t); const cr = new THREE.Mesh(new THREE.SphereGeometry(7 * s, 14, 10), std("#3fb55a")); cr.position.y = 13 * s; cr.userData.nd = "skip"; g.add(cr); g.position.set(x, 0, z); return tag(g, "tree"); };
  for (const [x, z, s] of [[SX - 54, -30, 1], [SX - 18, -28, 0.9], [SX + 18, -30, 1], [SX + 54, -28, 0.9], [SX - 90, -26, 1.1], [SX + 90, -30, 1.1], [SX - 20, 30, 1.2], [SX + 30, 34, 1.1]]) room.add(tree(x, z, s));
  // the burning hedge + the fire truck (the firefighters roast marshmallows at it)
  add(box(9, 2.4, 2.4, std("#3fb55a")), SX - 50, 1.2, -18, "hedge");
  const truck = new THREE.Group(); const tb = box(18, 5.4, 6.6, std("#e0243f", { roughness: 0.35 })); tb.position.set(-2, 3.9, 0); truck.add(tb);
  const cab = box(5.2, 6.4, 6.4, std("#e0243f", { roughness: 0.35 })); cab.position.set(9.2, 4.4, 0); truck.add(cab);
  const wsT = box(0.2, 2.4, 5.6, std("#bfe8ff", { roughness: 0.1 })); wsT.position.set(11.85, 5.8, 0); wsT.userData.nd = "skip"; truck.add(wsT);
  const lad = box(16, 0.5, 1.6, std("#e8ecf2", { metalness: 0.4 })); lad.position.set(-2, 6.9, 0); truck.add(lad);
  const fireT = tex(512, 128, (g, w, h) => { g.fillStyle = "#e0243f"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.fillRect(0, 96, w, 14); txt(g, "FIRE DEPT", w / 2, 50, 70, "#ffd23f"); });
  const tsg = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.5), new THREE.MeshBasicMaterial({ map: fireT })); tsg.position.set(-2, 4.1, 3.32); tsg.userData.nd = "skip"; truck.add(tsg);
  for (const [wx, wz] of [[-8, 3.4], [6, 3.4], [-8, -3.4], [6, -3.4]]) { const wh = cyl(1.6, 1.6, 1.0, std("#1a1a20")); wh.rotation.x = HP; wh.position.set(wx, 1.6, wz); truck.add(wh); }
  truck.position.set(SX - 40, 0, 2); room.add(tag(truck, "truck"));
  // mailboxes
  for (const dx of [-60, -24, 12, 48]) { const m = new THREE.Group(); const p = cyl(0.2, 0.2, 3.4, std("#ffffff"), 8); p.position.y = 1.7; m.add(p); const bx = box(1.2, 1.0, 1.8, std("#2f6fd6")); bx.position.y = 3.6; m.add(bx); m.position.set(SX + dx, 0, -15); room.add(tag(m, "mailbox")); }

  // ======== HOSPITAL outside (x around HX) ========
  add(box(80, 24, 24, std("#f4f7fb", { roughness: 0.8 })), HX, 12, -52, "hospital");
  deco(box(80.4, 1.6, 24.4, std("#3fcfb8")), HX, 8.4, -52);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 9; c++) deco(box(5, 3.6, 0.2, std("#8fd0ff", { roughness: 0.15 })), HX - 34 + c * 8.5, 13 + r * 6, -39.85);
  deco(box(12, 6.4, 0.2, std("#bfe8ff", { roughness: 0.1 })), HX, 3.2, -39.85);
  add(box(18, 0.6, 7, std("#3fcfb8")), HX, 7.4, -36.5, "canopy");
  for (const x of [-8.4, 8.4]) add(cyl(0.3, 0.3, 7.1, std("#ffffff"), 10), HX + x, 3.55, -33.4, "post");
  const hsT = tex(1024, 192, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0243f"; g.fillRect(40, 56, 80, 80); g.fillRect(20, 76, 120, 40); g.fillRect(60, 36, 40, 120); txt(g, "HOSPITAL", w / 2 + 60, h / 2 + 6, 150, "#2f6fd6"); });
  add(box(38, 7.1, 1.2, std("#ffffff")), HX, 27.6, -41, "sign"); plane(37, 6.9, hsT, HX, 27.6, -40.38);
  add(box(40, 0.2, 60, std("#e9e2d2", { roughness: 0.95 })), HX, -0.08, -6, "path").userData.ground = true;
  const amb = new THREE.Group(); const ab = box(15, 6.6, 6.4, std("#ffffff", { roughness: 0.4 })); ab.position.y = 4.4; amb.add(ab); const as = box(15.1, 1.0, 6.5, std("#e0243f")); as.position.y = 4.2; amb.add(as);
  for (const [wx, wz] of [[-5, 3.3], [5, 3.3], [-5, -3.3], [5, -3.3]]) { const wh = cyl(1.4, 1.4, 0.9, std("#1a1a20")); wh.rotation.x = HP; wh.position.set(wx, 1.4, wz); amb.add(wh); }
  amb.position.set(HX + 30, 0, -24); amb.rotation.y = 0.3; room.add(tag(amb, "ambulance"));

  // ======== HOSPITAL room (x HX, z HZ): bed along z, head at the back wall ========
  const hf = box(44, 0.1, 34, std("#f2f6fa", { roughness: 0.5 })); hf.position.set(HX, 0, HZ); hf.userData.ground = true; room.add(hf);
  const hw = std("#d8f4ff", { roughness: 0.9 });
  add(box(46, 20, 1, hw), HX, 10, HZ - 15.5, "wall"); add(box(1, 20, 34, hw), HX - 22.5, 10, HZ, "wall"); add(box(1, 20, 34, hw), HX + 22.5, 10, HZ, "wall");
  deco(box(44, 3.0, 0.2, std("#3fcfb8")), HX, 1.5, HZ - 14.95);
  deco(box(8, 5.6, 0.3, std("#ffffff")), HX + 7, 7.0, HZ - 14.9); plane(7.4, 5, skyT, HX + 7, 7.0, HZ - 14.72);
  const bed = new THREE.Group(); const bb = box(3.6, 1.8, 7, std("#e8ecf2", { roughness: 0.4 })); bb.position.y = 1.3; bed.add(bb);
  const mat = box(3.4, 0.4, 6.8, std("#ffffff")); mat.position.y = 2.4; bed.add(mat);
  const hb = box(3.8, 4.2, 0.4, std("#3fcfb8")); hb.position.set(0, 2.5, -3.7); bed.add(hb);
  for (const [wx, wz] of [[-1.5, -3], [1.5, -3], [-1.5, 3], [1.5, 3]]) { const l = cyl(0.15, 0.15, 0.6, std("#9aa0a8"), 8); l.position.set(wx, 0.3, wz); bed.add(l); }
  bed.position.set(HX - 4, 0, HZ - 10.9); room.add(tag(bed, "bed")); W.bedTop = 2.6;
  const pil = box(2.8, 0.8, 1.6, std("#ffffff", { roughness: 0.9 })); pil.rotation.x = -0.55; deco(pil, HX - 4, 3.2, HZ - 13.6);
  W.blanket = box(3.6, 0.7, 4.4, std("#ffb0c8", { roughness: 0.95 })); deco(W.blanket, HX - 4, 2.95, HZ - 9.4);
  const monT = tex(256, 192, (g, w, h) => { g.fillStyle = "#14202a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#5fff8a"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 110); for (let x = 0; x < w; x += 4) { const p = x % 96; g.lineTo(x, p > 40 && p < 48 ? 30 : p > 48 && p < 56 ? 160 : 110); } g.stroke(); txt(g, "72", 210, 40, 44, "#5fff8a"); });
  add(cyl(0.18, 0.18, 6.0, std("#c9ccd2"), 8), HX - 8.6, 3.0, HZ - 13, "pole"); add(box(2.6, 2.0, 0.5, std("#3a3a44")), HX - 8.6, 6.4, HZ - 13, "monitor"); plane(2.3, 1.7, monT, HX - 8.6, 6.4, HZ - 12.73);
  deco(box(0.2, 0.2, 12, std("#c9ccd2")), HX - 11.4, 11.2, HZ - 9);
  add(box(0.2, 9.4, 10, std("#9fd8ff", { roughness: 0.95 })), HX - 11.4, 6.3, HZ - 9, "curtain");
  const chair = new THREE.Group(); const cs = box(2.4, 0.3, 2.4, std("#ff8f3a")); cs.position.y = 1.7; chair.add(cs); const cb = box(2.4, 2.6, 0.3, std("#ff8f3a")); cb.position.set(0, 3.0, -1.05); chair.add(cb);
  for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = cyl(0.12, 0.12, 1.6, std("#9aa0a8"), 8); l.position.set(lx, 0.8, lz); chair.add(l); }
  chair.position.set(HX + 13, 0, HZ - 11); room.add(tag(chair, "chair"));
  add(cyl(0.8, 0.7, 2.0, std("#ffd23f")), HX - 8.5, 1.0, HZ - 5, "bin");
  const balT = tex(128, 128, (g, w, h) => { g.fillStyle = "#ff9ad5"; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.fill(); txt(g, "BABY", 64, 66, 34, "#ffffff"); });
  const bal = new THREE.Mesh(new THREE.SphereGeometry(1.3, 20, 14), new THREE.MeshStandardMaterial({ map: balT, roughness: 0.3 })); bal.rotation.y = -HP; deco(bal, HX + 13, 7.4, HZ - 11.6);
  deco(box(0.04, 3.6, 0.04, std("#ffffff")), HX + 13, 4.4, HZ - 11.6);

  // ======== the fire kit: flame sprites (canvas teardrops, saturated orange + yellow, never black) ========
  const flame = (lean) => tex(128, 256, (g, w, h) => { const blob = (sx, sy, col) => { g.save(); g.translate(w / 2, h - 4); g.scale(sx, sy); g.beginPath(); g.moveTo(lean, -h * 0.96);
    g.bezierCurveTo(w * 0.16 + lean * 0.5, -h * 0.62, w * 0.47, -h * 0.40, w * 0.44, -h * 0.20); g.bezierCurveTo(w * 0.41, -h * 0.02, w * 0.2, 0, 0, 0);
    g.bezierCurveTo(-w * 0.2, 0, -w * 0.41, -h * 0.02, -w * 0.44, -h * 0.20); g.bezierCurveTo(-w * 0.47, -h * 0.40, -w * 0.16 + lean * 0.5, -h * 0.62, lean, -h * 0.96); g.fillStyle = col; g.fill(); g.restore(); };
    blob(1, 1, "#ff4a1c"); blob(0.8, 0.8, "#ff8a1f"); blob(0.6, 0.6, "#ffc22f"); blob(0.36, 0.36, "#fff2a8"); });
  W.FM = [-12, 0, 12].map((l) => new THREE.SpriteMaterial({ map: flame(l), transparent: true, depthWrite: false }));
  W.fires = {};
  const mkFire = (name, x, y, z, s, n = 3) => { const g = new THREE.Group(); g.position.set(x, y, z); g.userData.s = s; g.userData.seed = Math.abs(x * 0.37 + z * 0.71); g.userData.nd = "skip";
    for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(W.FM[i % 3]); sp.center.set(0.5, 0.03); sp.userData.nd = "skip"; g.add(sp); } g.visible = false; room.add(g); W.fires[name] = g; };
  W.K = [];
  [[-3.9, 2.96, KB + 1.0, 2.8], [-2.1, 2.96, KB + 1.5, 2.4], [-0.6, 3.0, KB + 0.65, 3.2, 4], [4.6, 3.0, KB + 0.65, 3.2, 4], [2, 10.9, KB + 0.3, 1.6], [-3, 9.0, KB + 1.0, 2.6, 4],
   [-12, 8.95, KB + 0.7, 2.4], [-19, 2.62, -8, 2.2], [10, 6.42, KB + 1.5, 1.9], [-10.2, 2.55, -1.7, 1.4], [-8, 3.95, KB + 1.2, 1.3], [3.6, 0.06, -3.4, 1.7],
   [-0.6, 6.0, KB + 0.65, 2.6], [4.6, 6.0, KB + 0.65, 2.6], [0.6, 2.92, KB + 1.6, 1.6], [-7, 8.95, KB + 0.7, 2.0]].forEach(([x, y, z, s, n], i) => { mkFire("k" + i, x, y, z, s, n || 3); W.K.push("k" + i); });
  W.ST = []; HOUSES.forEach(([dx], i) => { const x = SX + dx, ry = 15 + 9 * Math.tan(0.55); mkFire("h" + i + "a", x - 6, ry - 1.2, -44, 4.6, 4); mkFire("h" + i + "b", x + 5, ry - 1.4, -44, 3.8); W.ST.push("h" + i + "a", "h" + i + "b");
    mkFire("b" + i, x + (i % 2 ? 10 : -10), 2.4, -44 + 12, 2.2); W.ST.push("b" + i); });
  mkFire("hedge1", SX - 53, 2.42, -18, 2.4); mkFire("hedge2", SX - 48, 2.42, -18, 2.6); mkFire("hedge3", SX - 46, 2.42, -18.3, 2.0); W.ST.push("hedge1", "hedge2", "hedge3");
  for (const [i, dx] of [[0, -60], [1, -24], [2, 12], [3, 48]]) { mkFire("m" + i, SX + dx, 4.12, -15, 1.3); W.ST.push("m" + i); }
  W.HS = []; [[-20.5, 24.1, -41.5, 7.0], [20.5, 24.1, -41.5, 7.5], [-15, 31.2, -41, 3.2], [14, 31.2, -41, 3.6], [-17, 11.3, -39.6, 3.0], [8.5, 17.3, -39.6, 2.8]].forEach(([dx, y, z, s], i) => { mkFire("hs" + i, HX + dx, y, z, s, 4); W.HS.push("hs" + i); });
  W.RM = []; [[-11.2, 1.6, HZ - 12, 3.4, 4], [-11.2, 1.6, HZ - 7, 3.0], [-8.6, 7.42, HZ - 13, 1.3], [13, 2.0, HZ - 10.4, 1.8], [-8.5, 2.02, HZ - 5, 1.6], [3.0, 9.8, HZ - 14.6, 1.8]].forEach(([dx, y, z, s, n], i) => { mkFire("r" + i, HX + dx, y, z, s, n || 3); W.RM.push("r" + i); });
  // flames on people (scene-level sprites at bone positions) + steam + the light burst
  W.cfl = []; for (let i = 0; i < 24; i++) { const sp = new THREE.Sprite(W.FM[i % 3]); sp.center.set(0.5, 0.05); sp.userData.nd = "skip"; sp.visible = false; room.add(sp); W.cfl.push(sp); }
  const puffT = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(255,255,255,0.85)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  W.steam = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, opacity: 0.5, depthWrite: false })); s.visible = false; s.userData.nd = "skip"; room.add(s); W.steam.push(s); }
  const burstT = tex(256, 256, (g, w, h) => { const r = g.createRadialGradient(128, 128, 6, 128, 128, 126); r.addColorStop(0, "rgba(255,255,240,1)"); r.addColorStop(0.4, "rgba(255,240,170,0.7)"); r.addColorStop(1, "rgba(255,220,120,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  W.burst = new THREE.Sprite(new THREE.SpriteMaterial({ map: burstT, transparent: true, depthWrite: false })); W.burst.visible = false; W.burst.userData.nd = "skip"; room.add(W.burst);
  room.traverse((o) => { if (o.isMesh && o.userData.nd === "skip") { o.userData.nd = "hide"; o.userData.ndDraw = true; } });   // decor is drawn, never checked
  return W;
}

export function shot(f, A) {
  if (f >= END) { if (B) { B.room.visible = false; for (const k of ["mug", "paper", "stick", "stick2", "tax", "card", "bills", "baby"]) B[k].visible = false; } return endEp(A); }
  const { CH, placeChar, POSES, addPose, THREE } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, V3 = THREE.Vector3;
  H.lamps(false); B.room.visible = true;
  for (const k of CAST) CH[k].root.visible = false;
  for (const k of ["mug", "paper", "stick", "stick2", "tax", "card", "bills", "baby"]) B[k].visible = false;
  B.baby.scale.set(1, 1, 1);
  for (const g of Object.values(B.fires)) g.visible = false;
  for (const s of [...B.cfl, ...B.steam, B.burst]) s.visible = false;
  B.babyFace.material.map = B.babyCalm;
  const k01 = (a, b) => cl((f - a) / (b - a));
  const P = (x, y, z) => [PX + x, y, PZ + z];
  // ---- ONE heat curve sizes every flame (kitchen + hospital): Monday / tax / report card up, Tuesday down, the panic peak, OUT at f1424-1433 ----
  const heat = (() => { if (f >= 1433) return 0; if (f >= 1424) return 2.3 * (1 - sm((f - 1424) / 9));
    if (f >= 1289) return 1.5 + 0.8 * sm(k01(1289, 1330)); if (f >= 1183) return 0.85 + 0.65 * sm(k01(1210, 1250)); if (f >= 1033) return 0.85;
    if (f >= 951) return lerp(0.95, 0.38, sm(k01(992, 1012))); if (f >= 906) return 0.95; if (f >= 766) return 1;
    if (f >= 666) return lerp(1, 2.1, sm(k01(670, 760))); return 1; })();
  const OFF = [[0, 0, 1], [0.36, 0.06, 0.72], [-0.34, 0.1, 0.66], [0.06, 0.16, 0.48]];
  const mat = (i, sd) => B.FM[(Math.floor(f / 3) + i + Math.floor(sd)) % 3];
  const burn = (name, k) => { const g = B.fires[name]; if (!g || k <= 0.02) return; g.visible = true; const s = g.userData.s * k, sd = g.userData.seed;
    g.children.forEach((sp, i) => { const o = OFF[i % 4], ph = sd + i * 1.9; sp.position.set(o[0] * s, 0, o[1] * s); sp.material = mat(i, sd);
      sp.scale.set(s * o[2] * 0.62 * (1 + 0.07 * Math.sin(f * 1.3 + ph)), s * o[2] * (1 + 0.14 * Math.sin(f * 0.9 + ph * 2) + 0.07 * Math.sin(f * 2.3 + ph)), 1); }); };
  const kitchen = (k = heat) => B.K.forEach((n) => burn(n, k));
  const street = (k = f < 1424 ? 1 : 0) => B.ST.forEach((n) => burn(n, k));
  const hosp = (k = f < 1424 ? 1 : 0) => B.HS.forEach((n) => burn(n, k));
  const roomF = (k = heat) => B.RM.forEach((n) => burn(n, k));
  let cfi = 0;
  const flameAt = (v, s, i) => { const sp = B.cfl[cfi++]; if (!sp || s <= 0.02) return; sp.visible = true; sp.position.set(v.x - PX, v.y, v.z - PZ); sp.material = mat(i, 0);
    sp.scale.set(s * 0.62 * (1 + 0.08 * Math.sin(f * 1.4 + i)), s * (1 + 0.15 * Math.sin(f * 0.95 + i * 2.1)), 1); };
  const BONE = { head: (c) => [c.headG, 0, 0.55, 0], shL: (c) => [c.L.sh, 0, 0.3, 0], shR: (c) => [c.R.sh, 0, 0.3, 0], elL: (c) => [c.L.el, 0, 0, 0], elR: (c) => [c.R.el, 0, 0, 0], wrL: (c) => [c.L.wr, 0, 0, 0], wrR: (c) => [c.R.wr, 0, 0, 0] };
  const onChar = (c, parts, s) => { c.root.updateMatrixWorld(true); parts.forEach((p, i) => { const [o, x, y, z] = BONE[p](c); const v = o.localToWorld(new V3(x, y, z)); flameAt(v, s * (p === "head" ? 1.3 : 1), i + p.length); }); };
  const steam = (k = 1) => { if (!B.mug.visible || k <= 0) return; const m = B.mug.position; B.steam.forEach((s, i) => { const q = ((f * 0.03 + i * 0.25) % 1); s.visible = true; s.position.set(m.x - PX + 0.15 * Math.sin(f * 0.1 + i * 2), m.y + 0.8 + q * 1.6, m.z - PZ); s.scale.setScalar((0.5 + q * 0.9) * k); s.material.opacity = 0.55 * (1 - q) * k; }); };
  const grade = () => { S.grade = { expo: 1.12, sat: 1.18, vig: 0.12, tint: [1, 1, 1] }; if (f >= 1424 && f < 1440) S.grade.expo += 0.5 * (1 - sm(k01(1426, 1440))); };
  const cam = (a, b, pos, look, fov, o = {}) => { const sh = o.shake || 0; H.move(a, b, [PX + pos[0] + sh * Math.sin(f * 2.3), pos[1] + sh * 0.6 * Math.sin(f * 3.1 + 1), PZ + pos[2]], [PX + look[0], look[1], PZ + look[2]], fov, { push: o.push ?? 0.06, drift: o.drift ?? 0, blur: o.blur, fovTo: o.fovTo }); H.mood("day"); grade(); };
  const set = (cx, cz, r) => { S.look = "day"; S.sunFrom = [14, 90, 30]; S.center = [PX + cx, 0, PZ + cz]; S.shadowR = r; };
  const put = (key, x, y, z, ry, pose, face, feet = true) => { const c = CH[key]; placeChar(c, P(x, y, z), ry, pose, face, H.blink(key.length * 7 + 5)); c.root.visible = true; if (feet) H.feet(c, y); return c; };
  const idle = (extra = {}) => addPose(POSES.idle(f), extra);
  const walk = (ph) => POSES.walk(ph, 1);
  const hold = (prop, key, side = "R", ry = 0) => { H.hold(B[prop], CH[key], key, side); B[prop].rotation.y = ry; B[prop].visible = true; };
  const MUG = { shRX: -0.7, shRZ: -0.2, elR: -1.6 }, SIP = { shRX: -0.95, shRZ: 0.4, elR: -2.35, neckX: 0.06 };
  const CRADLE = { shLX: -0.45, shRX: -0.45, elL: -0.95, elR: -0.95, shLZ: 0.22, shRZ: -0.22 };
  const KY = 0.05, HY = 0.05;   // kitchen + hospital room floor tops
  const dadK = (x, z, ry, pose, face) => put("dadf", x, KY, z, ry, idle(pose), face);

  // ===== KITCHEN =====
  // 1 (0-65) FRAME 0: Dad close + centred, a strained grin, his mug; the kitchen burns all round him. "In this town, fire only burns you if you panic."
  if (f < 66) { set(0, -4, 40); kitchen();
    dadK(1.0, -5.5, 0, MUG, "grin"); hold("mug", "dadf"); steam();
    cam(0, 65, [1.3, 5.6, 3.2], [1.0, 5.0, -5.5], 46, { push: 0.12, blur: 2 }); return S; }
  // 2 (66-121) "My dad hasn't panicked in forty years.": he sips, calm, the stove roaring beside him
  if (f < 122) { set(0, -6, 40); kitchen();
    dadK(-1.4, -9.2, 0.5, f > 84 && f < 110 ? SIP : MUG, "smile"); hold("mug", "dadf"); steam();
    cam(66, 121, [5.5, 4.6, 1.5], [-1.4, 4.4, -9.2], 46, { push: 0.1, drift: -1, blur: 2.5 }); return S; }
  // 3 (122-141) "On Friday,": the fridge calendar, FRI circled: BABY!
  if (f < 142) { set(9, -10, 30); kitchen();
    cam(122, 141, [10.3, 4.1, -3.5], [10, 3.9, KB + 3], 46, { push: 0.12 }); return S; }
  // 4 (142-168) "Mom has the baby.": Mom, very pregnant, beaming, hands on her belly
  if (f < 169) { set(0, -4, 40); kitchen();
    put("mom", 4, KY, 0, -0.25, idle({ shLX: -0.5, shRX: -0.5, elL: -0.9, elR: -0.9, shLZ: 0.25, shRZ: -0.25 }), "grin");
    cam(142, 168, [1.5, 4.2, 9.5], [4, 4.6, 0], 46, { push: 0.1, blur: 2.5 }); return S; }

  // ===== STREET =====
  const dY = B.porchY;
  // 5 (169-208) "Every dad panics at that.": a neighbour dad sprints down the sidewalk, hair on fire, screaming
  if (f < 209) { set(SX - 10, -10, 60); street(); const k = k01(169, 208), x = lerp(SX + 30, SX + 6, k);
    const c = put("pd", x, 0.3, -9.5, -HP + 0.25, addPose(walk(f * 0.9), { shLZ: -2.4, shRZ: 2.4, elL: -0.3, elR: -0.3 }), "horror"); onChar(c, ["head", "shL", "shR"], 1.6);
    cam(169, 208, [x - 6, 5.0, -1.5], [x, 5.0, -9.5], 48, { push: 0.04, shake: 0.15 }); return S; }
  // 6 (209-230) "See that guy?": Hex on the sidewalk points across at Doyle's porch
  if (f < 231) { set(SX - 4, -10, 60); street();
    put("hexp", SX - 6, 0.3, -9.2, -0.5, addPose(POSES.point(), { neckY: -0.3 }), "grin");
    cam(209, 230, [SX - 8.4, 5.4, 1.5], [SX - 6, 5.3, -9.2], 44, { push: 0.1, blur: 2 }); return S; }
  // 7 (231-310) "Mr. Doyle's been on fire since breakfast, reading the paper.": Doyle on his porch in a robe, on fire, calm, reading
  if (f < 311) { set(SX, -30, 50); street();
    const c = put("doyle", SX + 1.5, dY, B.porchZ - 0.6, 0, idle({ shRX: -1.25, shRZ: 0.1, elR: -0.7, neckX: 0.16 }), "smug"); hold("paper", "doyle");
    onChar(c, ["head", "shL", "shR", "elL"], 1.5);
    cam(231, 310, [SX + 3, 6.0, B.porchZ + 12], [SX + 1.5, 5.4, B.porchZ - 0.6], 48, { push: 0.14, blur: 2.5 }); return S; }
  // 8 (311-360) "Firefighters here just bring marshmallows.": two firefighters toast marshmallows on the burning hedge, the truck behind
  if (f < 361) { set(SX - 50, -14, 50); street();
    put("ff1", SX - 53.0, 0, -14.4, 0.35, idle({ shRX: -1.0, shRZ: 0.2, elR: -0.5 }), "smile"); hold("stick", "ff1", "R", 0); B.stick.rotation.set(-0.6, 0, -0.25);
    put("ff2", SX - 47.0, 0, -14.4, -0.35, idle({ shLX: -1.0, shLZ: -0.2, elL: -0.5 }), "grin"); H.hold(B.stick2, CH.ff2, "ff2", "L"); B.stick2.visible = true; B.stick2.rotation.set(-0.6, 0, 0.25);
    for (const [st, sd] of [[B.stick, 0], [B.stick2, 1]]) { st.updateMatrixWorld(true); flameAt(st.localToWorld(new V3(0, 5.5, 0)), 0.9, sd); }
    cam(311, 360, [SX - 50, 5.4, 2.5], [SX - 50, 4.9, -15], 54, { push: 0.08, blur: 1.5 }); return S; }

  // ===== KITCHEN: Grandma =====
  // 9 (361-420) "Grandma panicked once, in 1979.": push into the 1979 photo on the wall
  if (f < 421) { set(-14, -2, 40); kitchen();
    cam(361, 420, [-13, 6.2, -5.4], [-KW, 6.2, -5], 40, { push: 0.3 }); return S; }
  // 10 (421-465) "She still has no eyebrows.": Grandma close, smiling, no eyebrows at all
  if (f < 466) { set(-10, 0, 40); kitchen();
    put("gran", -12, KY, 4, 0.5, idle({ shLZ: -0.2, shRZ: 0.2 }), f < 446 ? "smile" : "smug");
    cam(421, 465, [-9.2, 5.6, 10.4], [-12, 5.5, 4], 42, { push: 0.16, blur: 2.5 }); return S; }

  // ===== STREET: everybody says it =====
  // 11 (466-500) "So nobody panics.": wide down the burning street, neighbours calm on the sidewalk
  if (f < 501) { set(SX, -20, 110); street();
    [["n1", SX - 4.2, -1.0, 0.25], ["n2", SX + 0.6, 0.6, -0.1], ["n3", SX + 5.0, -1.4, -0.25]].forEach(([k, x, z, ry], i) => { const c = put(k, x, 0.3, -9.5 + z, ry, idle({ shRZ: i === 1 ? 2.3 : 0.25, elR: i === 1 ? -0.3 : 0 }), "smile"); onChar(c, ["head", "shR"], 1.7); });
    cam(466, 500, [SX + 0.4, 6.4, 14], [SX + 0.4, 5.6, -20], 54, { push: 0.04, drift: 0.6 }); return S; }
  // 12 (501-550) "Everybody just says, 'This is fine.'": three neighbours in a row, all on fire, all smiling
  if (f < 551) { set(SX + 10, -10, 50); street();
    [["n1", SX + 6.6, -11.0, 0.25], ["n2", SX + 10, -8.2, 0.0], ["n3", SX + 13.4, -11.2, -0.25]].forEach(([k, x, z, ry], i) => { const c = put(k, x, 0.3, z, ry, idle({ shRX: -1.0, elR: -1.0, shLZ: -0.15 }), i === 1 ? "grin" : "smile"); onChar(c, ["head", "shL", "shR"], 1.5); });
    cam(501, 550, [SX + 10, 6.2, 6.5], [SX + 10, 5.5, -9.5], 58, { push: 0.06, blur: 1.5 }); return S; }

  // ===== KITCHEN: 40 times a day, the coffee, the bad days =====
  // 13 (551-600) "My dad says it forty times a day.": Dad by the fridge tally board, thumbs up
  if (f < 601) { set(6, -8, 40); kitchen();
    dadK(5.8, -8.4, 0.25, { shLX: -1.3, shLZ: -0.1, elL: -1.2, ...MUG }, "grin"); hold("mug", "dadf"); steam();
    cam(551, 600, [7.6, 4.4, 2.5], [7.0, 3.6, -9.5], 46, { push: 0.1, blur: 2 }); return S; }
  // 14 (601-636) "His coffee's always hot.": close on the mug, steaming, a tiny flame licking it from his palm (the clue)
  if (f < 637) { set(0, 0, 30); kitchen(0.9);
    const c = dadK(1.0, -5.5, 0, { shRX: -1.0, shRZ: -0.25, elR: -1.7 }, "smile"); hold("mug", "dadf"); steam(1.3); c.root.updateMatrixWorld(true);
    flameAt(B.mug.position.clone().add(new V3(0.3, 0.02, 0.3)), 0.6, 2);
    cam(601, 636, [1.5, 5.4, 1.2], [1.3, 5.0, -5.5], 42, { push: 0.12 }); return S; }
  // 15 (637-665) "He's never heated it.": the kettle, unplugged, the price tag still on
  if (f < 666) { set(3, -12, 30); kitchen();
    cam(637, 665, [4.4, 4.4, KB + 7.0], [5.9, 3.6, KB + 1.6], 40, { push: 0.2, drift: 0.6 }); return S; }
  // 16 (666-697) "The fires get bigger on Mondays,": wide kitchen, every flame swelling, Dad at the table, grinning hard
  if (f < 698) { set(0, -4, 40); kitchen();
    dadK(-3, -1, 0.3, MUG, "grin"); hold("mug", "dadf"); steam();
    cam(666, 697, [-2, 6.2, 15.5], [0, 5.2, -4], 50, { push: 0.06, drift: -1 }); return S; }
  // 17 (698-725) "tax day,": Dad holds up the TAXES letter, the flames around him bigger
  if (f < 726) { set(0, -4, 40); kitchen();
    dadK(0, 2, 0, { shRX: -1.25, shRZ: 0.25, elR: -0.9, shLZ: -0.2 }, "grin"); hold("tax", "dadf");
    cam(698, 725, [1.6, 5.6, 13.5], [1.4, 5.2, 2], 50, { push: 0.1, blur: 2 }); return S; }
  // 18 (726-765) "and report-card day.": Hex holds out his report card (D-, F), the whole kitchen roaring behind Dad
  if (f < 766) { set(0, -4, 40); kitchen();
    dadK(-4.4, -2.6, 0.3, MUG, "worried"); hold("mug", "dadf"); steam();
    put("hexp", 0.4, KY, 5.0, 0.25, idle({ shRX: -1.0, shRZ: 0.35, elR: -0.5 }), "worried"); hold("card", "hexp", "R", 0.25);
    cam(726, 765, [-0.8, 5.6, 18.5], [-0.8, 5.0, 2], 56, { push: 0.08, blur: 1.5 }); return S; }
  // 19 (766-800) "Grandma says, 'Your father's been on fire...'": Grandma close, leaning in, telling Hex
  if (f < 801) { set(-10, 0, 40); kitchen();
    put("gran", -11, KY, 4, 0.8, idle({ shRX: -0.6, elR: -0.8, neckZ: -0.08 }), "smug");
    put("hexp", -6.8, KY, 4.8, -1.2, idle({ shLZ: -0.2, shRZ: 0.2 }), "shock");
    cam(766, 800, [-8.9, 5.6, 18.5], [-8.9, 5.2, 4.4], 50, { push: 0.1, blur: 2 }); return S; }
  // 20 (801-833) "...since he was nine.": push into the photo of Dad at 9, a small flame on his head
  if (f < 834) { set(-14, 2, 40); kitchen();
    cam(801, 833, [-13, 6.2, 1.9], [-KW, 6.2, 1.5], 40, { push: 0.3 }); return S; }
  // 21 (834-905) "So I had four days to keep Dad calm.": Hex close by the fridge calendar, determined
  if (f < 906) { set(8, -8, 40); kitchen();
    put("hexp", 6.2, KY, -6.6, 0.35, idle({ shLZ: -0.2, shRX: -0.3, elR: -0.9 }), f < 860 ? "worried" : "angry");
    cam(834, 905, [4.4, 5.4, 4.2], [6.9, 5.3, -7.6], 44, { push: 0.06, blur: 2 }); return S; }
  // 22 (906-950) "Monday, we practiced breathing.": Hex + Dad, arms up, breathe in, breathe out
  if (f < 951) { set(0, -2, 40); kitchen(); const br = 0.5 + 0.5 * Math.sin((f - 906) * 0.14);
    dadK(-2.8, 1, 0.2, { shLZ: -0.6 - 1.2 * br, shRZ: 0.6 + 1.2 * br, elL: -0.2, elR: -0.2 }, "smile");
    put("hexp", 3.2, KY, 1.6, -0.2, idle({ shLZ: -0.6 - 1.2 * br, shRZ: 0.6 + 1.2 * br, elL: -0.2, elR: -0.2 }), "grin");
    cam(906, 950, [0.2, 5.8, 21], [0.2, 5.2, 1.3], 60, { push: 0.06 }); return S; }
  // 23 (951-988) "Tuesday, I hid the bills,": Hex sneaks the BILLS stack, Dad behind at the table
  if (f < 989) { set(-6, -6, 40); kitchen();
    put("hexp", -5.5, KY, -8.6, -0.35, idle({ shRX: -0.55, shRZ: 0.25, elR: -0.45, neckY: -0.4 }), "suspicious"); hold("bills", "hexp", "R", -0.35);
    cam(951, 988, [-1.8, 5.8, 3.0], [-5.5, 5.1, -8.6], 44, { push: 0.12, blur: 2 }); return S; }
  // 24 (989-1032) "and the kitchen fire shrank.": wide, every flame shrinks, Dad relaxes
  if (f < 1033) { set(0, -4, 40); kitchen();
    dadK(-1.6, -1, 0.3, MUG, f < 1004 ? "grin" : "smile"); hold("mug", "dadf"); steam();
    cam(989, 1032, [0.4, 6.4, 16], [-0.4, 5, -4], 50, { push: 0.06, drift: 0.4 }); return S; }

  // ===== HOSPITAL =====
  // 25 (1033-1063) "Friday, the hospital.": low wide on the hospital, its roof on fire, the sign blazing
  if (f < 1064) { set(HX, -40, 80); hosp();
    cam(1033, 1063, [HX - 4, 2.6, 30], [HX, 19, -40], 62, { push: 0.08, drift: 2 }); return S; }
  const roomSet = () => set(HX - 2, HZ - 8, 34);
  // 26 (1064-1112) "Even the hospital's on fire here.": inside, the curtain + monitor burning, a nurse calmly checking a chart
  if (f < 1113) { roomSet(); roomF();
    put("nu1", HX + 0.6, HY, HZ - 5.5, -0.4, idle({ shRX: -0.9, elR: -0.9, neckX: 0.15 }), "smile");
    put("momh", HX - 4, B.bedTop - 1.65, HZ - 12.2, 0, addPose(A.bedSit, { neckX: 0.05 }), "smile", false);
    cam(1064, 1112, [HX + 1.0, 6.2, HZ + 8], [HX - 1.6, 5.0, HZ - 8.5], 54, { push: 0.07, drift: 0 }); return S; }
  // 27 (1113-1182) "Dad held Mom's hand and said, 'This is fine.'": Dad beside the bed, holding her hand, grinning hard
  if (f < 1183) { roomSet(); roomF();
    put("momh", HX - 4, B.bedTop - 1.65, HZ - 12.2, 0, addPose(A.bedSit, { shRZ: 0.55, shRX: -0.5, elR: -0.3, neckY: 0.35 }), "smile", false);
    dadK(HX - 0.4, HZ - 10.6, -HP + 0.35, { shRX: -0.8, shRZ: 0.1, elR: -0.3 }, "grin");
    cam(1113, 1182, [HX - 10.5, 6.8, HZ + 2.5], [HX - 2.2, 5.0, HZ - 11.0], 52, { push: 0.06, blur: 2 }); return S; }
  // 28 (1183-1220) "Then the baby cried,": the nurse holds the crying baby, close
  if (f < 1221) { roomSet(); roomF(); B.babyFace.material.map = B.babyCry;
    put("nu1", HX + 4, HY, HZ - 4, -0.2, idle(CRADLE), "worried"); hold("baby", "nu1", "R", -0.2);
    cam(1183, 1220, [HX + 5, 4.4, HZ + 5.6], [HX + 3.6, 3.9, HZ - 4], 42, { push: 0.12, blur: 2 }); return S; }
  // 29 (1221-1248) "and Dad's sleeve went up.": WHOOSH, his sleeve catches; he stares at it
  if (f < 1249) { roomSet(); roomF();
    const c = dadK(HX + 0.8, HZ - 8.6, 0.25, { shRX: -1.1, shRZ: 0.2, elR: -0.6, neckY: -0.3, neckX: 0.2 }, f < 1229 ? "shock" : "horror");
    onChar(c, ["elR", "wrR"], 2.2 * sm(k01(1222, 1232)));
    cam(1221, 1248, [HX + 1.6, 5.6, HZ + 2.8], [HX + 1.1, 5.1, HZ - 8.6], 50, { push: 0.12, shake: 0.12 }); return S; }
  // 30 (1249-1288) "The nurses stopped saying it.": both nurses step back, worried
  if (f < 1289) { roomSet(); roomF(); const k = sm(k01(1252, 1280));
    put("nu1", HX + 6, HY, HZ - 3.5 + 1.4 * k, -0.25, idle({ shLZ: -0.5, shRZ: 0.5, shLX: -0.6, shRX: -0.6 }), "worried");
    put("nu2", HX + 9.6, HY, HZ - 4.5 + 1.4 * k, -0.45, idle({ shLZ: -0.4, shRZ: 0.4 }), "horror");
    cam(1249, 1288, [HX + 7.8, 5.8, HZ + 10], [HX + 7.8, 5.2, HZ - 4], 50, { push: 0.1, blur: 2 }); return S; }
  // 31 (1289-1358) "For the first time in forty years, Dad panicked.": Dad close, flames up both arms, shoulders, head; the room roars
  if (f < 1359) { roomSet(); roomF();
    const c = dadK(HX + 0.8, HZ - 8.6, 0.15, { shLZ: -1.0 - 0.3 * Math.sin(f * 0.5), shRZ: 1.0 + 0.3 * Math.sin(f * 0.5 + 1), elL: -0.6, elR: -0.6 }, f < 1333 ? "shock" : "horror");
    onChar(c, ["elR", "wrR", "elL", "wrL", "shL", "shR", "head"], 1.2 * heat);
    cam(1289, 1358, [HX + 1.8, 5.4, HZ + 2.4], [HX + 0.8, 5.1, HZ - 8.6], 50, { push: 0.1, shake: 0.18 }); return S; }
  // 32 (1359-1385) "So I took my sister": Hex carries the baby across to Dad
  if (f < 1386) { roomSet(); roomF(); const k = k01(1359, 1385), x = lerp(HX + 6.2, HX + 3.8, k);
    put("hexp", x, HY, HZ - 6.4, -HP + 0.2, addPose(walk(f * 0.5), CRADLE), "angry"); hold("baby", "hexp", "R", -HP + 0.2);
    const c = dadK(HX + 0.2, HZ - 8.6, 0.6, { shLZ: -1.2, shRZ: 1.2, elL: -0.6, elR: -0.6 }, "horror"); onChar(c, ["elR", "wrR", "elL", "wrL", "shL", "shR", "head"], 1.2 * heat);
    cam(1359, 1385, [HX + 2.8, 5.8, HZ + 9.5], [HX + 2.8, 5.0, HZ - 7.2], 52, { push: 0.08, shake: 0.1 }); return S; }
  // 33 (1386-1416) "and put her in his arms.": the baby in Dad's arms, he is still burning
  if (f < 1417) { roomSet(); roomF();
    const c = dadK(HX + 0.8, HZ - 8.6, 0, CRADLE, "shock"); hold("baby", "dadf", "R", 0); onChar(c, ["shL", "shR", "head"], 1.2 * heat * (1 - 0.7 * sm(k01(1388, 1400))));   // she is never near a flame
    put("hexp", HX + 5.4, HY, HZ - 7.4, -1.1, idle({ shLZ: -0.3, shRZ: 0.3 }), "worried");
    cam(1386, 1416, [HX + 1.4, 5.4, HZ + 2.4], [HX + 0.8, 4.9, HZ - 8.6], 48, { push: 0.1 }); return S; }
  // 34 (1417-1451) "And the fire went out.": the flames vanish in 0.3 s (f1424-1433), a burst of light, then quiet
  if (f < 1452) { roomSet(); roomF();
    const c = dadK(HX + 0.8, HZ - 8.6, 0, CRADLE, f < 1430 ? "shock" : "teary"); hold("baby", "dadf", "R", 0); onChar(c, ["shL", "shR", "head"], 0.36 * heat);
    if (f >= 1424 && f < 1438) { const q = k01(1424, 1438); B.burst.visible = true; c.root.updateMatrixWorld(true); const v = c.waist.localToWorld(new V3(0, 1.0, 1.0)); B.burst.position.set(v.x - PX, v.y, v.z - PZ); B.burst.scale.setScalar(4 + 18 * q); B.burst.material.opacity = 0.9 * (1 - q); }
    cam(1417, 1451, [HX + 1.4, 5.5, HZ + 3.2], [HX + 0.8, 5.0, HZ - 8.6], 48, { push: 0.08 }); return S; }
  // 35 (1452-1476) "Not smaller.": the street, every fire gone, the neighbours staring at their hands
  if (f < 1477) { set(SX, -20, 110);
    [["n1", SX - 4.2, -1.0, 0.25], ["n2", SX + 0.6, 0.6, -0.1], ["n3", SX + 5.0, -1.4, -0.25]].forEach(([k, x, z, ry]) => put(k, x, 0.3, -9.5 + z, ry, idle({ shLX: -1.0, shRX: -1.0, elL: -1.0, elR: -1.0, neckX: 0.3 }), "shock"));
    cam(1452, 1476, [SX + 0.4, 6.4, 14], [SX + 0.4, 5.6, -20], 54, { push: 0.05, drift: -0.6 }); return S; }
  // 36 (1477-1496) "Out.": Mr. Doyle, no fire, paper down, stunned
  if (f < 1497) { set(SX, -30, 50);
    put("doyle", SX + 1.5, B.porchY, B.porchZ - 0.6, 0, idle({ shRX: -0.5, elR: -0.4, neckX: -0.05 }), "shock"); hold("paper", "doyle");
    cam(1477, 1496, [SX + 2.4, 6.4, B.porchZ + 9.5], [SX + 1.5, 5.8, B.porchZ - 0.6], 46, { push: 0.15, blur: 2.5 }); return S; }
  // 37 (1497-1565) "The fire was never the weather. It was worry.": the room, calm and bright, Dad holding his daughter, Mom smiling, Hex beside them
  if (f < 1566) { roomSet();
    put("momh", HX - 4, B.bedTop - 1.65, HZ - 12.2, 0, addPose(A.bedSit, { neckY: 0.3 }), "smile", false);
    dadK(HX + 0.2, HZ - 8.6, -0.3, CRADLE, "teary"); hold("baby", "dadf", "R", -0.3);
    put("hexp", HX + 3.7, HY, HZ - 6.2, -0.6, idle({ shLZ: -0.2, shRZ: 0.2 }), "smile");
    cam(1497, 1565, [HX + 1.0, 5.8, HZ + 11.5], [HX + 0.5, 4.7, HZ - 9.0], 54, { push: 0.05, drift: 0.6 }); return S; }
  // 38 (1566-1650) "Dad wasn't calm for forty years. He was just saying it.": Dad close, teary, smiling down at her
  if (f < 1651) { roomSet();
    dadK(HX - 0.4, HZ - 8.6, 0, addPose(CRADLE, { neckX: 0.25 }), f < 1610 ? "teary" : "cry"); hold("baby", "dadf", "R", 0);
    cam(1566, 1650, [HX + 0.5, 5.3, HZ - 1.2], [HX - 0.4, 4.75, HZ - 8.6], 42, { push: 0.12, blur: 2 }); return S; }
  // 39 (1651-1734) "Now he says 'this is fine,' and his coffee's cold.": the kitchen, no fire anywhere; Dad, baby in one arm, sips, cold coffee, a real grin. Hard cut.
  { set(0, -4, 40);
    const sip = f > 1690 && f < 1712;
    dadK(1.0, -5.5, 0, { shRX: -0.45, shRZ: -0.22, elR: -0.95, shLX: -0.7 - 0.25 * (sip ? 1 : 0), shLZ: 0.2, elL: -1.6 - 0.3 * (sip ? 1 : 0) }, f < 1712 ? "smile" : "grin");
    hold("mug", "dadf", "L"); hold("baby", "dadf", "R", 0);
    cam(1651, 1734, [1.2, 5.0, 3.6], [0.9, 4.4, -5.5], 50, { push: 0.12, blur: 2 }); return S; }
}
