// TOWN Ep03 "My Twin Stopped" (first Hex TOWN episode, script approved 7 Dec 2026). Voice 58.0 s + 1 s tail = END 1770 frames.
// Shot in the LOCKED town (x = -4000) + episode-only builds made here (nothing locked changes):
//   - the UNDER-WORLD: puddles are stencil windows into a dark upside-down world under the street (twins hang there upside down).
//     Puddle mask writes stencil 1, a far-depth quad clears depth inside it, then the under-world draws only where stencil = 1.
//     Every under-world mesh has userData.nd = "hide" (skipped by the depth pass + clipcheck: it is behind the ground on purpose).
//   - Hex's bedroom at x = -9000 (TOWN-only room, not Patch's room), the thing from below, extras (Mr. Doyle, the mayor, walkers, a dog).
// 🔴 rules: hq/MISTAKES.md + the template's header (engine/template/story.js). Places/cameras: engine/STAGING.md.
import { begin, endEp } from "/eplib.js";
import { uiPanel } from "/world.js";

const END = 1770;
const HEADF = "Anton, 'Inter', sans-serif";
const BX = -9000;                              // Hex's bedroom set (floor y 0, centre z 0)
let B = null;                                  // everything built once

// ------------------------------------------------------------------ helpers
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function stencilEq(m) { m.stencilWrite = true; m.stencilRef = 1; m.stencilFunc = 514 /* EqualStencilFunc */; m.stencilFail = 7680; m.stencilZFail = 7680; m.stencilZPass = 7680; return m; }

function build(A) {
  const { THREE, scene, makeChar, OUTFITS, CH } = A;
  const R = { THREE, puddles: [], twins: {}, under: [] };
  const hideND = (o) => { o.traverse((m) => { m.userData.nd = "hide"; if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; } }); return o; };
  const underMat = (m, order = 1003) => { stencilEq(m); return m; };
  // ---- ground probe (measured surfaces, never by eye) ----
  const ray = new THREE.Raycaster();
  R.groundAt = (x, z) => {
    ray.set(new THREE.Vector3(x, 60, z), new THREE.Vector3(0, -1, 0)); ray.far = 120;
    const skip = new Set(); for (const c of Object.values(CH)) c.root.traverse((o) => skip.add(o));
    const hits = ray.intersectObjects(scene.children, true).filter((h) => h.object.visible !== false && !skip.has(h.object) && h.object.userData.nd !== "hide" && !h.object.userData.ep3 && h.object.isMesh);
    return hits.length ? hits[0].point.y : 0;
  };
  // ---- puddles: wet rim (normal), stencil mask (draws the dark water base + stencil 1), sheen on top (transparent, stencil 1) ----
  const blob = (r, seed, n = 48) => { const s = new THREE.Shape(); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, k = 1 + 0.13 * Math.sin(a * 3 + seed) + 0.07 * Math.sin(a * 5 + seed * 2.3) + 0.04 * Math.sin(a * 9 + seed);
    const x = Math.cos(a) * r * k, y = Math.sin(a) * r * k * 0.82; i ? s.lineTo(x, y) : s.moveTo(x, y); } return new THREE.ShapeGeometry(s, 4); };
  const sheenTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d");
    const gr = g.createRadialGradient(256, 256, 60, 256, 256, 256); gr.addColorStop(0, "rgba(150,180,255,0.0)"); gr.addColorStop(0.8, "rgba(150,180,255,0.04)"); gr.addColorStop(1, "rgba(190,210,255,0.16)");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(220,235,255,0.045)"; g.lineWidth = 2;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(256, 256, 70 + i * 32, 58 + i * 27, 0.2, 0, Math.PI * 2); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  R.addPuddle = (x, z, r, seed = 1, rot = 0) => {
    const y = R.groundAt(x, z), g = blob(r, seed), P = new THREE.Group(); P.position.set(x, y, z); P.rotation.y = rot; P.userData.ep3 = true;
    const rim = new THREE.Mesh(blob(r * 1.12, seed + 0.4), new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 0.25, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    rim.material.stencilWrite = true; rim.material.stencilRef = 1; rim.material.stencilFunc = 517 /* NotEqual: never over the window itself */; rim.material.stencilZPass = 7680;
    rim.rotation.x = -Math.PI / 2; rim.position.y = 0.012; rim.renderOrder = 1011;
    const mm = new THREE.MeshBasicMaterial({ color: 0x05070d, polygonOffset: true, polygonOffsetFactor: -4, depthWrite: false });
    mm.stencilWrite = true; mm.stencilRef = 1; mm.stencilFunc = 519 /* Always */; mm.stencilZPass = 7681 /* Replace */;
    const mask = new THREE.Mesh(g, mm); mask.rotation.x = -Math.PI / 2; mask.position.y = 0.02; mask.renderOrder = 1000;
    const sheen = new THREE.Mesh(g, stencilEq(new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })));
    sheen.rotation.x = -Math.PI / 2; sheen.position.y = 0.03; sheen.renderOrder = 1010;
    P.add(rim, mask); sheen.visible = false; P.add(sheen); for (const m of [rim, mask, sheen]) { m.userData.nd = "hide"; m.userData.ep3 = true; m.castShadow = false; m.receiveShadow = m === rim; }
    P.userData.surf = y; P.userData.sheen = sheen; P.visible = false; scene.add(P); R.puddles.push(P); return P;
  };
  // ---- depth reset inside the stencil (full-screen quad at the far plane) ----
  const dq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), stencilEq(new THREE.ShaderMaterial({ vertexShader: "void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); }",
    fragmentShader: "void main(){ gl_FragColor = vec4(0.0); }", depthFunc: 0 + 1 /* AlwaysDepth */, depthWrite: true, colorWrite: false })));
  dq.frustumCulled = false; dq.renderOrder = 1001; hideND(dq); scene.add(dq); R.under.push(dq); R.dq = dq;
  // ---- under-world sky: dark blue near the street, a deep red glow far below; floating dust ----
  const usky = new THREE.Mesh(new THREE.SphereGeometry(260, 32, 16), stencilEq(new THREE.ShaderMaterial({ side: THREE.BackSide, depthTest: false, depthWrite: false,
    uniforms: { t: { value: 0 }, red: { value: 1 }, lo: { value: 0.55 } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 vP; uniform float red; uniform float lo; void main(){ float d = clamp(-vP.y, 0., 1.); vec3 top = vec3(0.035,0.05,0.10); vec3 mid = vec3(0.03,0.025,0.06); vec3 deep = vec3(0.55,0.05,0.06)*red;" +
      " vec3 c = mix(top, mid, smoothstep(0.,0.5,d)); c = mix(c, deep, smoothstep(lo,1.,d)*0.9); gl_FragColor = vec4(c,1.); }" })));
  usky.renderOrder = 1002; hideND(usky); scene.add(usky); R.usky = usky; R.under.push(usky);
  const dustG = new THREE.BufferGeometry(), N = 900, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i * 3] = (rnd(i) - 0.5) * 70; pos[i * 3 + 1] = -1.5 - rnd(i + 7) * 30; pos[i * 3 + 2] = (rnd(i + 13) - 0.5) * 70; }
  dustG.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustG, stencilEq(new THREE.PointsMaterial({ color: 0xbfc8ff, size: 0.09, transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false })));
  dust.renderOrder = 1004; hideND(dust); scene.add(dust); R.dust = dust; R.under.push(dust);
  // upside-down houses hanging from the street's underside, far away (a few lit windows): the "town under ours"
  const hang = new THREE.Group(); hang.userData.ep3 = true;
  const wallM = underMat(new THREE.MeshStandardMaterial({ color: 0x1a1d2a, roughness: 0.9 })), winM = underMat(new THREE.MeshBasicMaterial({ color: 0xff6a4a, toneMapped: false }));
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + rnd(i) * 0.3, d = 34 + rnd(i + 3) * 26, w = 7 + rnd(i + 5) * 6, h = 8 + rnd(i + 9) * 10;
    const hb = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * 0.9), wallM); hb.position.set(Math.cos(a) * d, -h / 2 - 0.6, Math.sin(a) * d); hb.rotation.y = -a; hb.renderOrder = 1003; hang.add(hb);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(w * 0.78, 4, 4), wallM); roof.rotation.set(Math.PI, Math.PI / 4 - a, 0); roof.position.set(hb.position.x, -h - 2.6, hb.position.z); roof.renderOrder = 1003; hang.add(roof);
    for (let k = 0; k < 2; k++) if (rnd(i * 3 + k + 11) > 0.4) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.5), winM); const dd = d - w * 0.45 - 0.06;
      wn.position.set(Math.cos(a) * dd, -h * (0.35 + 0.3 * k), Math.sin(a) * dd); wn.lookAt(0, wn.position.y, 0); wn.translateX((k - 0.5) * w * 0.4); wn.renderOrder = 1003; hang.add(wn); }
  }
  hideND(hang); scene.add(hang); R.hang = hang; R.under.push(hang);
  const ug = new THREE.Mesh(new THREE.CircleGeometry(220, 48), new THREE.MeshStandardMaterial({ color: 0x15121c, roughness: 0.95 })); ug.rotation.x = Math.PI / 2;
  hideND(ug); ug.renderOrder = 1003; ug.visible = false; scene.add(ug); R.uground = ug;
  const ulight = new THREE.PointLight(0xff3a2a, 0, 60, 1.2); scene.add(ulight); R.ulight = ulight;
  const blight = new THREE.PointLight(0x6f86ff, 0, 40, 1.2); scene.add(blight); R.blight = blight;
  // ---- twins: an upside-down copy of a character (mirror across the puddle surface), stencil-only, darker ----
  R.makeTwin = (key, outfit) => {
    const fix = (mt) => { const c2 = mt.clone(); stencilEq(c2); if (c2.color) c2.color.multiplyScalar(0.62); return c2; };
    const c = makeChar(outfit); c.root.traverse((m) => { if (!m.isMesh) return; m.material = Array.isArray(m.material) ? m.material.map(fix) : fix(m.material); m.renderOrder = 1003; });
    hideND(c.root); c.root.visible = false; scene.add(c.root); R.twins[key] = c; return c;
  };
  R.makeTwin("hex", OUTFITS.hex);
  buildMore(A, R);
  return R;
}

// ------------------------------------------------------------------ episode cast, props and Hex's bedroom (built once)
const OUT = {   // TOWN-only extras (never EU's cast)
  doyle: { anime: { style: "old", iris: "#5a6a7a", brow: "#e8e8ea" }, skin: "#f0c8a8", belly: true, shirt: { type: "polo", base: "#6f7d3a", collar: "#e8e2c8" },
    pants: { base: "#c8b48a", shorts: true }, socks: "#f4f4f2", sandals: "#4a3426", shoes: "#4a3426", hair: { color: "#e8e8ea", style: "short", top: 0.3 } },
  mayor: { anime: { style: "man", iris: "#3a5a8a", brow: "#2a2228" }, skin: "#c98d5e", belly: true, shirt: { type: "suit", base: "#6a2a35", tie: "#e8c33a" },
    pants: { base: "#6a2a35" }, shoes: "#1c1c22", hair: { color: "#2a2228", style: "swoop" } },
  walkA: { anime: { style: "girl", iris: "#4a7a5a", brow: "#7a5424" }, girl: true, skin: "#e9c19c", shirt: { type: "jacket", base: "#3f6fa8", tee: "#f2f2ee" },
    pants: { base: "#2c2c34" }, shoes: "#f4f4f2", hair: { color: "#d9a441", style: "long" } },
  walkB: { anime: { style: "man", iris: "#5a3a24", brow: "#1c1a22" }, skin: "#8d5a3b", shirt: { type: "hoodie", base: "#4f8a4b" },
    pants: { base: "#3a3f4a", denim: true }, shoes: "#232328", hair: { color: "#1c1a22", style: "short" } },
};
function buildMore(A, R) {
  const { THREE, scene, makeChar, OUTFITS, CH, PR } = A;
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o });
  const box = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const toStencil = (g, order = 1003) => { g.traverse((m) => { if (!m.isMesh) return; const fx = (mt) => { const c = mt.clone(); stencilEq(c); return c; };
    m.material = Array.isArray(m.material) ? m.material.map(fx) : fx(m.material); m.renderOrder = order; m.userData.nd = "hide"; m.castShadow = m.receiveShadow = false; m.frustumCulled = false; }); return g; };
  // extras (in CH: begin() hides them, the gate checks them) + their twins
  for (const k of Object.keys(OUT)) { CH[k] = makeChar(OUT[k]); CH[k].root.visible = false; scene.add(CH[k].root); R.makeTwin(k, OUT[k]); }
  // the dog (an actor: rests on the measured ground) + its twin; jaw opens to bark
  const mkDog = () => { const g = new THREE.Group(), fur = std("#c98a4a"), dk = std("#5a3a24"), nose = std("#1c1a1e");
    box(g, 1.3, 1.1, 2.6, fur, 0, 1.45, 0); for (const [x, z] of [[-0.45, 0.9], [0.45, 0.9], [-0.45, -0.9], [0.45, -0.9]]) box(g, 0.38, 0.95, 0.38, fur, x, 0.475, z);
    const head = new THREE.Group(); head.position.set(0, 2.2, 1.45); g.add(head); box(head, 1.15, 1.0, 1.1, fur, 0, 0.1, 0); box(head, 0.7, 0.42, 0.6, fur, 0, -0.05, 0.8); box(head, 0.26, 0.2, 0.12, nose, 0, 0.12, 1.12);
    box(head, 0.28, 0.7, 0.22, dk, -0.62, 0.15, -0.1); box(head, 0.28, 0.7, 0.22, dk, 0.62, 0.15, -0.1);
    const jaw = new THREE.Group(); jaw.position.set(0, -0.28, 0.55); head.add(jaw); box(jaw, 0.62, 0.16, 0.62, dk, 0, -0.05, 0.25);
    for (const x of [-0.25, 0.25]) { const e = box(head, 0.16, 0.16, 0.05, nose, x, 0.32, 0.56); e.castShadow = false; }
    const tail = box(g, 0.2, 0.2, 0.9, fur, 0, 1.9, -1.6); tail.rotation.x = 0.7; g.userData.jaw = jaw; g.userData.head = head; g.userData.name = "dog"; return g; };
  R.dog = mkDog(); R.dog.visible = false; scene.add(R.dog); R.dogT = toStencil(mkDog()); R.dogT.visible = false; scene.add(R.dogT);
  // lawn mower (actor) + twin mower
  const mkMower = () => { const g = new THREE.Group(), red = std("#d83a2e", { roughness: 0.4 }), blk = std("#222428"), mtl = std("#9aa0a8", { metalness: 0.6, roughness: 0.3 });
    box(g, 2.2, 0.9, 2.6, red, 0, 0.75, 0); box(g, 1.1, 0.7, 1.1, blk, 0, 1.5, -0.2);
    for (const [x, z] of [[-1.15, 0.95], [1.15, 0.95], [-1.15, -0.95], [1.15, -0.95]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14), blk); w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); w.castShadow = true; g.add(w); }
    for (const x of [-0.85, 0.85]) { const b = box(g, 0.14, 3.3, 0.14, mtl, x, 2.2, -2.2); b.rotation.x = -0.62; }
    box(g, 1.84, 0.16, 0.16, blk, 0, 3.55, -3.15); g.userData.name = "mower"; return g; };
  R.mower = mkMower(); R.mower.visible = false; scene.add(R.mower); R.mowerT = toStencil(mkMower()); R.mowerT.visible = false; scene.add(R.mowerT);
  // hanging grass under the lawn (the "upside-down lawn")
  const lawnT = new THREE.Group(); const gm = std("#3f9a45");
  for (let i = 0; i < 90; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7 + rnd(i) * 0.6, 4), gm); c.rotation.x = Math.PI; c.position.set((rnd(i + 1) - 0.5) * 9, -0.35, (rnd(i + 2) - 0.5) * 9); lawnT.add(c); }
  R.lawnT = toStencil(lawnT); R.lawnT.visible = false; scene.add(R.lawnT);
  // podium + mic (set piece) + twin podium
  const mkPod = () => { const g = new THREE.Group(), wd = std("#6b4226"), gold = std("#e8c33a", { metalness: 0.5, roughness: 0.3 });
    box(g, 2.6, 3.4, 1.5, wd, 0, 1.7, 0); const top = box(g, 2.9, 0.22, 1.9, wd, 0, 3.5, 0.05); top.rotation.x = -0.18; box(g, 1.2, 0.9, 0.06, gold, 0, 2.2, 0.77);
    const st = box(g, 0.08, 1.2, 0.08, std("#2a2a2e"), 0.5, 4.1, 0.35); st.rotation.x = 0.35; box(g, 0.26, 0.36, 0.26, std("#1a1a1e"), 0.5, 4.75, 0.6); g.userData.name = "podium"; return g; };
  R.pod = mkPod(); R.pod.visible = false; scene.add(R.pod); R.podT = toStencil(mkPod()); R.podT.visible = false; scene.add(R.podT);
  // flyer on the lamp post
  R.flyer = (() => { const c = document.createElement("canvas"); c.width = 512; c.height = 704; const g = c.getContext("2d");
    g.fillStyle = "#f1ece0"; g.fillRect(0, 0, 512, 704); g.fillStyle = "#1a1a1e"; g.textAlign = "center"; g.font = `120px ${HEADF}`; g.fillText("TWIN", 256, 150); g.fillText("STOPPED?", 256, 280);
    g.fillStyle = "#c8202a"; g.font = `150px ${HEADF}`; g.fillText("5 DAYS", 256, 470); g.fillStyle = "#1a1a1e"; g.font = `70px ${HEADF}`; g.fillText("TOPS.", 256, 580);
    g.strokeStyle = "#1a1a1e"; g.lineWidth = 8; g.strokeRect(18, 18, 476, 668);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.4), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); m.userData.name = "flyer"; m.visible = false; scene.add(m); return m; })();
  // "NOT YOU": written on the underside of the water (stencil), revealed letter by letter
  R.note = (() => { const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const g = c.getContext("2d"); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 1.85), stencilEq(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })));
    m.rotation.x = -Math.PI / 2; m.renderOrder = 1006; m.userData.nd = "hide"; m.frustumCulled = false; m.visible = false; scene.add(m);
    m.userData.draw = (k) => { const key = Math.round(k * 40); if (m.userData.key === key) return; m.userData.key = key; g.clearRect(0, 0, 1024, 512);
      g.save(); g.beginPath(); g.rect(0, 0, 1024 * k, 512); g.clip(); g.textAlign = "center"; g.textBaseline = "middle"; g.font = `250px ${HEADF}`;
      g.shadowColor = "rgba(160,200,255,0.9)"; g.shadowBlur = 30; g.fillStyle = "rgba(225,238,255,0.92)"; g.fillText("NOT YOU", 512, 266); g.restore(); t.needsUpdate = true; };
    return m; })();
  // UI: day tags + the 3:12 chip
  R.ui = {}; for (const [k, w, h] of [["day", 1, 0.26], ["chip", 0.62, 0.2]]) { R.ui[k] = uiPanel(w, h, 1024, Math.round(1024 * h / w)); A.W.ov["ep3" + k] = R.ui[k]; R.ui[k].visible = false; }
  // ---- Hex's bedroom (x = BX): floor with a hole (the crack) in front of the bed, walls, bed, nightstand, lamp, wardrobe, posters ----
  const room = new THREE.Group(); room.userData.ep3room = true;
  const wood = (() => { const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d");
    for (let i = 0; i < 8; i++) { g.fillStyle = ["#7a5234", "#6f4a2e", "#84593a", "#73502f"][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, i * 64, 512, 3); g.fillRect((i * 173) % 512, i * 64, 3, 64); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const floorM = (w, d) => { const t = wood.clone(); t.needsUpdate = true; t.repeat.set(w / 6, d / 6); return std("#ffffff", { map: t, roughness: 0.7 }); };
  const HX0 = 1.2, HX1 = 7.6, HZ0 = 1.6, HZ1 = 6.2;   // the hole (room-local), floor top y 0, slab 0.5 thick
  const slab = (x0, x1, z0, z1) => { const o = box(room, x1 - x0, 0.5, z1 - z0, floorM(x1 - x0, z1 - z0), (x0 + x1) / 2, -0.25, (z0 + z1) / 2); o.userData.ground = true; return o; };
  slab(-13, 13, -14, HZ0); slab(-13, 13, HZ1, 14); slab(-13, HX0, HZ0, HZ1); slab(HX1, 13, HZ0, HZ1);
  R.patch = box(room, HX1 - HX0, 0.5, HZ1 - HZ0, floorM(HX1 - HX0, HZ1 - HZ0), (HX0 + HX1) / 2, -0.25, (HZ0 + HZ1) / 2); R.patch.userData.ground = true;
  const wallM = std("#3a4766", { roughness: 0.9 });
  box(room, 26, 16, 0.6, wallM, 0, 8, -14.3); box(room, 0.6, 16, 28.6, wallM, -13.3, 8, 0); box(room, 0.6, 16, 28.6, wallM, 13.3, 8, 0); box(room, 26, 0.5, 28.6, std("#2c3550"), 0, 16.25, 0);
  const winG = box(room, 7.2, 5.6, 0.1, new THREE.MeshBasicMaterial({ color: 0x1b2d5a }), -5, 9.5, -13.96); winG.castShadow = false;
  for (const [w, h, x, y] of [[7.8, 0.35, -5, 12.4], [7.8, 0.35, -5, 6.6], [0.35, 6, -8.9, 9.5], [0.35, 6, -1.1, 9.5], [0.25, 5.6, -5, 9.5]]) box(room, w, h, 0.4, std("#e8e2d6"), x, y, -13.85);
  const put = (g, x, y, z, ry = 0) => { g.position.set(x, y, z); g.rotation.y = ry; room.add(g); return g; };
  R.bed = put(PR.bedS("#5a2f6a"), 6, 0, -6.2); put(PR.nightstandS(), 0.8, 0, -11.6); put(PR.wardrobe(), -9.4, 0, -10.6); put(PR.rug("#3a5f8a"), -4.5, 0, 9.0);
  put(PR.frame("#d83a2e", 2.6, 3.4), 3.5, 10, -13.9); put(PR.frame("#3fbf9f", 2.2, 2.8), 9.5, 9.5, -13.9); put(PR.curtains("#2a2f4a", 8.6, 7.6), -5, 6.6, -13.3);
  const lampG = PR.tableLamp(); put(lampG, 0.8, 2.6, -11.6);
  // the digital clock on the nightstand: 3:12
  R.clock = (() => { const c = document.createElement("canvas"); c.width = 512; c.height = 256; const g = c.getContext("2d"); g.fillStyle = "#0b0b0e"; g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#ff3030"; g.font = `190px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff2020"; g.shadowBlur = 24; g.fillText("3:12", 256, 136);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const gg = new THREE.Group();
    box(gg, 1.9, 0.95, 0.7, std("#1a1a1e"), 0, 0.475, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.8), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); f.position.set(0, 0.48, 0.36); gg.add(f);
    return put(gg, 2.2, 2.62, -11.2, 0.35); })();
  // glowing handprints pressing up through the floor (Thursday)
  R.hands = (() => { const c = document.createElement("canvas"); c.width = 512; c.height = 256; const g = c.getContext("2d");
    const hand = (cx, cy, s, a) => { g.save(); g.translate(cx, cy); g.rotate(a); g.scale(s, s); g.beginPath(); g.ellipse(0, 20, 46, 52, 0, 0, Math.PI * 2); g.fill();
      for (const [x, l] of [[-38, 60], [-13, 78], [12, 80], [36, 66]]) { g.beginPath(); g.roundRect(x - 10, -90 + (80 - l), 20, l, 10); g.fill(); } g.beginPath(); g.ellipse(54, 30, 12, 34, -0.9, 0, Math.PI * 2); g.fill(); g.restore(); };
    g.shadowColor = "#9fd0ff"; g.shadowBlur = 26; g.fillStyle = "#e6f2ff"; hand(150, 140, 1.15, -0.25); g.save(); g.scale(-1, 1); g.restore();
    g.translate(512, 0); g.scale(-1, 1); hand(150, 140, 1.15, -0.25);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.3), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.9 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI; m.position.set(4.4, 0.03, 3.9); m.userData.nd = "skip"; room.add(m); return m; })();
  // the crack: a jagged stencil window in the hole + glowing red edge lines
  R.crack = (() => { const s = new THREE.Shape(), n = 26; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, r = (i % 2 ? 0.62 : 1) * (0.85 + 0.15 * rnd(i + 40));
      const x = Math.cos(a) * 3.1 * r, y = Math.sin(a) * 2.2 * r; i ? s.lineTo(x, y) : s.moveTo(x, y); }
    const mm = new THREE.MeshBasicMaterial({ color: 0x120306, depthWrite: false }); mm.stencilWrite = true; mm.stencilRef = 1; mm.stencilFunc = 519; mm.stencilZPass = 7681;
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), mm); m.rotation.x = -Math.PI / 2; m.position.set((HX0 + HX1) / 2, 0.01, (HZ0 + HZ1) / 2); m.renderOrder = 1000; m.userData.nd = "hide"; room.add(m); return m; })();
  R.crackGlow = (() => { const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d"); g.strokeStyle = "#ff4a2a"; g.shadowColor = "#ff2a10"; g.shadowBlur = 18; g.lineWidth = 7;
    for (let k = 0; k < 9; k++) { let x = 256, y = 256; g.beginPath(); g.moveTo(x, y); const a0 = k * 0.7 + rnd(k) * 0.5; for (let j = 0; j < 7; j++) { x += Math.cos(a0 + (rnd(k * 9 + j) - 0.5)) * 36; y += Math.sin(a0 + (rnd(k * 9 + j) - 0.5)) * 36; g.lineTo(x, y); } g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 13), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2; m.position.set((HX0 + HX1) / 2, 0.04, (HZ0 + HZ1) / 2); m.userData.nd = "skip"; room.add(m); return m; })();
  room.position.set(BX, 0, 0); room.traverse((o) => { if (o.isMesh && o.userData.nd === undefined) o.userData.nd = "world"; }); scene.add(room); R.room = room; room.updateMatrixWorld(true); scene.attach(R.bed); R.bed.userData.kind = "bed";
  R.roomLights = [new THREE.PointLight(0xffb86a, 0, 26, 1.4), new THREE.PointLight(0x6f8cff, 0, 40, 1.2), new THREE.PointLight(0xff3a1e, 0, 30, 1.1)];
  R.roomLights[0].position.set(BX + 0.8, 5.2, -11); R.roomLights[1].position.set(BX - 5, 9, -10); R.roomLights[2].position.set(BX + 4.4, -1.5, 3.9);
  for (const l of R.roomLights) scene.add(l);
  R.hole = { x: BX + (HX0 + HX1) / 2, z: (HZ0 + HZ1) / 2 };
  // ---- the thing from below: a huge dark hand + forearm (no face, red-lit edges); drawn after the under-world so it shows inside the crack ----
  R.thing = (() => { const g = new THREE.Group(), m = std("#140a0c", { roughness: 0.45, emissive: "#5a0808", emissiveIntensity: 1.0 });
    box(g, 2.6, 14, 2.4, m, 0, -7, 0); box(g, 3.6, 3.4, 1.1, m, 0, 1.7, 0);
    for (const [x, l, a] of [[-1.3, 3.0, -0.12], [-0.45, 3.6, -0.04], [0.45, 3.5, 0.04], [1.3, 2.8, 0.12]]) { const f = box(g, 0.72, l, 0.8, m, x, 3.4 + l / 2, 0); f.rotation.z = a; }
    const th = box(g, 0.8, 2.2, 0.8, m, -2.2, 1.7, 0); th.rotation.z = 0.9;
    g.traverse((o) => { if (o.isMesh) { o.renderOrder = 1005; o.userData.nd = "skip"; } }); g.visible = false; g.userData.name = "thing"; g.userData.kind = "thing"; scene.add(g); return g; })();
  // the twin that comes UP (normal rendering, after the under-world) + a stencil-free toggle for the direct under-world shots
  CH.twinup = makeChar(OUTFITS.hex); CH.twinup.root.traverse((m) => { if (!m.isMesh) return; const fx = (mt) => { const c = mt.clone(); if (c.color) c.color.multiplyScalar(0.55); return c; };
    m.material = Array.isArray(m.material) ? m.material.map(fx) : fx(m.material); m.renderOrder = 1005; }); CH.twinup.root.visible = false; scene.add(CH.twinup.root);
  R.stencilOn = (on) => { const set = (o) => o.traverse((m) => { if (!m.isMesh && !m.isPoints) return; for (const mt of [].concat(m.material)) mt.stencilWrite = on; });
    for (const u of [R.usky, R.dust, R.hang, R.lawnT, R.thing]) set(u); for (const t of Object.values(R.twins)) set(t.root); R.usky.renderOrder = on ? 1002 : -10; };
}



// ------------------------------------------------------------------ UI painters
const big = (g, rows, w, h) => { g.clearRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (const [t, y, c, sz] of rows) { g.font = `${sz}px ${HEADF}`; g.lineWidth = sz * 0.17; g.strokeStyle = "#0d0a14"; g.strokeText(t, w / 2, y, w * 0.95); g.fillStyle = c; g.fillText(t, w / 2, y, w * 0.95); } };
function dayTag(A, H, f, f0, text) { const m = B.ui.day, P = m.userData.P;
  if (m.userData.key !== text) { m.userData.key = text; big(P.g, [[text, 133, "#ffd84a", 190]], 1024, 266); P.tex.needsUpdate = true; }
  const k = A.ss(A.ramp(f, f0, f0 + 6)); H.S.ov.push(() => A.overlay(m, 0, 0.66, 0.11 * (0.85 + 0.15 * k))); }
function chip(A, H, f, f0, text) { const m = B.ui.chip, P = m.userData.P;
  if (m.userData.key !== text) { m.userData.key = text; const g = P.g; g.clearRect(0, 0, 1024, 330); g.fillStyle = "rgba(12,6,10,0.82)"; g.beginPath(); g.roundRect(40, 40, 944, 250, 60); g.fill();
    g.strokeStyle = "#ff3a3a"; g.lineWidth = 10; g.stroke(); g.fillStyle = "#ff4040"; g.font = `200px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff1a1a"; g.shadowBlur = 30; g.fillText(text, 512, 172); g.shadowBlur = 0; P.tex.needsUpdate = true; }
  const k = A.ss(A.ramp(f, f0, f0 + 6)); H.S.ov.push(() => A.overlay(m, 0, 0.66 + 0.03 * (1 - k), 0.075)); }

// ------------------------------------------------------------------ the shots
// Voice frames (work/words.json): 0 rule | 97 "But mine stopped at 3:12" | 156 "I'm not dead. Why?" | 202 under the street | 281 Mr. Doyle | 396 mayor | 453 his twin
// | 525 dogs | 560 twins bark back | 605 only stop when you die | 674 5 days | 722 MONDAY | 805 TUESDAY | 911 NOT YOU | 946 WEDNESDAY | 1026 THURSDAY | 1144 FRIDAY 3:12
// | 1192 floor cracked | 1233 something huge | 1276 my twin came up | 1360 the staring | 1387 NOT YOU | 1424 the hands | 1469 holding that thing back | 1523 5 days | 1552 alone
// | 1577 puddles empty | 1622 last line | 1730 "wouldn't." ends 1741 | END 1770
export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { THREE, CH, POSES, addPose, placeChar, ss, ramp, lerp } = A;
  if (!B) B = build(A);
  const H = begin(f, A), S = H.S, X = H.X;
  // reset the episode builds every frame (a shot turns on only what it uses)
  for (const p of B.puddles) p.visible = false;
  for (const t of Object.values(B.twins)) { t.root.visible = false; t.root.scale.y = 1; t.root.rotation.x = 0; t.root.rotation.z = 0; }
  B.thing.scale.set(1, 1, 1); B.usky.material.uniforms.lo.value = 0.55; B.usky.scale.y = 1; B.hang.scale.y = 1; B.uground.rotation.x = Math.PI / 2; B.uground.userData.nd = "hide";
  for (const u of B.under) u.visible = false;
  for (const o of [B.dog, B.dogT, B.mower, B.mowerT, B.lawnT, B.pod, B.podT, B.flyer, B.note, B.thing]) o.visible = false;
  B.room.visible = false; B.bed.visible = false; for (const l of B.roomLights) l.intensity = 0; B.stencilOn(true); B.thing.traverse((o) => { if (o.isMesh) { o.renderOrder = 1005; o.userData.nd = "skip"; o.material.emissiveIntensity = 1.0; } });
  B.ulight.intensity = 0; B.blight.intensity = 0; B.uground.visible = false; A.camera.up.set(0, 1, 0);
  const dark = (e) => { S.grade = { ...S.grade, expo: e, vig: 0.5 }; };   // night here is lamp-lit and too bright: pull it down (reference reels sit at 64-92 / 255)
  const under = (cx, cy, cz, red = 1) => { for (const u of B.under) u.visible = true; for (const u of [B.usky, B.dust, B.hang]) u.position.set(cx, cy, cz);
    B.usky.material.uniforms.red.value = red; B.dust.rotation.y = f * 0.0025; B.ulight.position.set(cx, cy - 14, cz); B.ulight.intensity = 60 * red; };
  // twin = mirror of a standing character across a surface at height sy (scale y -1 = a true reflection)
  const twin = (key, pos, ry, pose, face, sy, blink = 0, mouth = null) => { const c = B.twins[key]; placeChar(c, [pos[0], 2 * sy - pos[1], pos[2]], ry, pose, face, blink, mouth); c.root.scale.y = -1; return c; };
  const mirror = (o, src, sy) => { o.visible = true; o.position.set(src.position.x, 2 * sy - src.position.y, src.position.z); o.rotation.copy(src.rotation); o.scale.set(1, -1, 1); };
  const mouthAt = (k) => ["A", "O", "E", "", "M", "O", "A", ""][Math.floor(k / 3) % 8];
  // puddles (measured surfaces)
  if (!B.pA) { B.pA = B.addPuddle(X - 13.0, -152.0, 3.3, 1.3, 0.25); B.pB = B.addPuddle(X - 12.6, -164.0, 2.4, 2.1, 0.9); B.pC = B.addPuddle(X - 11.4, -174.5, 2.1, 3.7, 2.0);
    B.pL = B.addPuddle(X - 19.4, -189.6, 1.95, 4.4, 0.6); B.pM = B.addPuddle(X - 12.4, -133.4, 2.2, 5.2, 1.2); B.pD = B.addPuddle(X - 12.4, -118.0, 2.2, 6.1, 0.4); }
  const sA = B.pA.userData.surf;

  if (f < 96) { // 1: FRAME 0 = his reflection is NOT copying him: Hex stands still and looks down, the twin under the puddle reaches up at him
    H.night([X - 13, 0, -152], 55); H.frozen();
    B.pA.visible = true; under(X - 13.0, sA, -156.8, 0.8);
    const jolt = ss(ramp(f, 0, 10));
    placeChar(CH.hex, [X - 13.0, sA, -156.8 - 0.35 * jolt], 0, addPose(POSES.idle(f), { neckX: 0.42, waistX: -0.1 * jolt, shLX: -0.55 * jolt, shRX: -0.55 * jolt, elL: -0.9 * jolt, elR: -0.9 * jolt }), "shock", H.blink(3)); H.feet(CH.hex, sA);
    const reach = 0.85 + 0.15 * Math.sin(f * 0.12);
    twin("hex", [X - 13.0, sA, -156.8], 0, addPose(POSES.idle(0), { neckX: 0.5, shRX: -1.5 * reach, shRZ: 0.12, elR: -0.1, shLZ: -0.12 }), "grin", sA);
    H.move(0, 95, [X - 13.0, 10.0, -137.0], [X - 13.0, 1.5, -155.5], 48, { push: 0.03, drift: 0.5 }); H.mood("night"); dark(0.52);
    H.hook([["MY TWIN STOPPED", "#ffffff"], ["COPYING ME", "#ff4a4a"]]);
    return S;
  }
  if (f < 202) { // 2: MCU Hex, red glow from the puddle on his face; "3:12" chip
    H.night([X - 13, 0, -152], 55); H.frozen();
    B.pA.visible = true; under(X - 13.0, sA, -156.8, 0.8); B.ulight.position.set(X - 13, sA - 3, -153); B.ulight.intensity = 55;
    const face = f < 156 ? "worried" : f < 183 ? "horror" : "shock";
    placeChar(CH.hex, [X - 13.0, sA, -156.8], 0, addPose(POSES.idle(f), { neckX: f < 156 ? 0.3 : 0.05, shLX: f >= 156 ? -0.5 : 0, elL: f >= 156 ? -1.6 : -0.12, shLZ: f >= 156 ? 0.35 : -0.05 }), face, H.blink(3)); H.feet(CH.hex, sA);
    twin("hex", [X - 13.0, sA, -156.8], 0, addPose(POSES.idle(0), { neckX: 0.5, shRX: -1.1, shRZ: 0.12, elR: -0.15 }), "smile", sA);
    H.move(96, 201, [X - 12.2, 5.0, -149.4], [X - 13.0, 4.6, -156.8], 40, { push: 0.12, drift: 0.5 }); H.mood("night"); dark(0.6);
    if (f >= 100 && f < 156) chip(A, H, f, 100, "3:12 AM");
    return S;
  }
  if (f < 281) { // 3: they live under the street: two people walk past puddles, their twins walk upside down underneath (copying)
    H.night([X - 12, 0, -165], 70); H.frozen();
    for (const p of [B.pB, B.pC]) p.visible = true; under(X - 12, sA, -168, 0.65);
    const t = f - 202;
    const wA = [X - 12.5, 0, -169 + t * 0.08], wB = [X - 10.6, 0, -180 + t * 0.08];
    for (const [k, w, ph] of [["walkA", wA, 0], ["walkB", wB, 1.7]]) { w[1] = B.groundAt(w[0], w[2]); const pose = POSES.walk(f * 0.085 + ph);
      placeChar(CH[k], w, 0, pose, "smile", H.blink(ph * 9)); H.feet(CH[k], w[1]); const y = CH[k].root.position.y; twin(k, [w[0], y, w[2]], 0, pose, "smile", w[1]); }
    H.move(202, 280, [X - 11.4, 12.0, -150.5], [X - 12.4, 2.8, -167.0], 46, { push: -0.06, drift: -0.6 }); H.mood("night"); dark(0.62);
    return S;
  }
  if (f < 396) { // 4: Mr. Doyle mows his lawn; in the puddle his twin mows an upside-down lawn (day)
    H.day([40, 60, 30], false);
    const sL = B.pL.userData.surf; B.pL.visible = true; under(X - 19.4, sL, -189.6, 0.25);
    const t = f - 281, z = -184.2 - t * 0.02, d = [X - 21.2, sL, z];
    const pose = addPose(POSES.walk(f * 0.06, 0.45), { shLX: -1.05, shRX: -1.05, elL: -0.25, elR: -0.25, shLZ: 0.05, shRZ: -0.05 });
    placeChar(CH.doyle, d, Math.PI, pose, "smile", H.blink(5)); H.feet(CH.doyle, sL);
    const dy = CH.doyle.root.position.y; B.mower.position.set(X - 21.2, sL, z - 3.95); B.mower.rotation.set(0, Math.PI, 0); H.actor(B.mower);
    twin("doyle", [d[0], dy, d[2]], Math.PI, pose, "smile", sL); mirror(B.mowerT, B.mower, sL);
    B.lawnT.visible = true; B.lawnT.position.set(X - 19.4, sL, -189.6); B.lawnT.scale.set(1, 1, 1);
    H.move(281, 395, [X - 14.2, 8.4, -197.5], [X - 20.4, 2.6, -188.0], 50, { push: 0.04, drift: -0.6 }); H.mood("day");
    return S;
  }
  if (f < 525) { // 5: the mayor's two-hour speech; under the puddle his twin mouths every word (day)
    H.day([40, 60, 30], false);
    const sM = B.pM.userData.surf; B.pM.visible = true; under(X - 12.4, sM, -133.2, 0.25);
    B.pod.position.set(X - 14.9, sM, -133.2); B.pod.rotation.set(0, Math.PI / 2, 0); B.pod.visible = true;
    const mp = [X - 17.4, sM, -133.2], mouth = mouthAt(f), gest = Math.sin(f * 0.09);
    const pose = addPose(POSES.idle(f), { shRX: -0.65 - 0.2 * gest, elR: -0.9, shLX: -0.3, elL: -0.4, neckY: 0.12 * Math.sin(f * 0.05) });
    placeChar(CH.mayor, mp, Math.PI / 2, pose, "smile", H.blink(2), mouth); H.feet(CH.mayor, sM);
    twin("mayor", [mp[0], CH.mayor.root.position.y, mp[2]], Math.PI / 2, addPose(pose, { neckX: 0.35 }), f < 453 ? "smile" : "suspicious", sM, 0, mouth);
    if (f < 453) H.move(396, 452, [X - 2.6, 5.0, -127.2], [X - 15.4, 4.4, -133.4], 46, { push: 0.1, drift: 0.6 });
    else H.move(453, 524, [X - 7.4, 9.2, -133.2], [X - 13.0, 0.0, -133.3], 44, { push: 0.14, drift: 0.4 });
    H.mood("day");
    return S;
  }
  if (f < 605) { // 6: a dog barks at a puddle; its twin barks back (day)
    H.day([40, 60, 30], false);
    const sD = B.pD.userData.surf; B.pD.visible = true; under(X - 12.4, sD, -118, 0.25);
    const dy = B.groundAt(X - 12.4, -121.6); B.dog.position.set(X - 12.4, dy, -121.6); B.dog.rotation.set(0, 0, 0); H.actor(B.dog);
    const bark = (k) => (Math.sin(k * 0.6) > 0.2 ? 0.55 : 0.05);
    B.dog.userData.jaw.rotation.x = bark(f); B.dog.userData.head.rotation.x = -0.25 - 0.1 * bark(f);
    mirror(B.dogT, B.dog, sD); B.dogT.position.z = -121.6 + 0.0; B.dogT.userData.jaw.rotation.x = bark(f - 5); B.dogT.userData.head.rotation.x = -0.25 - 0.1 * bark(f - 5);
    H.move(525, 604, [X - 9.6, 13.0, -103.4], [X - 12.4, -0.6, -118.4], 50, { push: 0.08, drift: 0.6 }); H.mood("day");
    return S;
  }
  if (f < 722) { // 7: the flyer on the lamp post, then Hex reads it
    H.night([X - 12, 0, -150], 60); H.frozen();
    B.flyer.visible = true; B.flyer.position.set(X - 9.86, 4.7, -148); B.flyer.rotation.set(0, -Math.PI / 2, 0);
    if (f < 662) { H.move(605, 661, [X - 14.4, 4.9, -147.2], [X - 9.9, 4.7, -148.0], 40, { push: 0.16, drift: 0.4 }); H.mood("night"); dark(0.66); return S; }
    placeChar(CH.hex, [X - 13.2, sA, -149.0], Math.PI / 2 - 0.25, addPose(POSES.idle(f), { neckY: -0.1 }), f < 690 ? "horror" : "teary", H.blink(4)); H.feet(CH.hex, sA);
    H.move(662, 721, [X - 6.6, 5.0, -151.2], [X - 13.2, 4.5, -149.0], 44, { push: 0.05, drift: 0.2 }); H.mood("night"); dark(0.6);
    return S;
  }
  if (f < 805) { // 8: MONDAY. From Hex's window: the twin under the puddle stares up at the house all night
    H.night([X - 13, 0, -152], 55); H.frozen(); H.windows((w) => (H.houseIs(w, X - 30, -157) ? 3 : 0.3));
    B.pA.visible = true; under(X - 13, sA, -152, 0.8);
    twin("hex", [X - 9.4, sA, -152.4], -Math.PI / 2, addPose(POSES.idle(0), { neckX: 0.62 }), "suspicious", sA);
    H.move(722, 804, [X - 24.4, 11.0, -153.8], [X - 13.6, 0.0, -152.4], 36, { push: 0.1, drift: 0.4 }); H.mood("mystery"); dark(0.6);
    dayTag(A, H, f, 722, "MONDAY");
    return S;
  }
  if (f < 946) { // 9: TUESDAY. Hex looks down (from the puddle's view), then top-down: NOT YOU written from below
    H.night([X - 13, 0, -152], 55); H.frozen();
    B.pA.visible = true; under(X - 13, sA, -156.8, 0.8);
    if (f < 878) {
      placeChar(CH.hex, [X - 13.0, sA, -156.0], 0, addPose(POSES.idle(f), { neckX: 0.45, waistX: 0.1 }), "worried", H.blink(2)); H.feet(CH.hex, sA);
      H.move(805, 877, [X - 11.8, 2.2, -150.6], [X - 13.2, 4.8, -156.0], 50, { push: 0.1, drift: 0.5 }); H.mood("night"); dark(0.62);
    } else {
      B.note.visible = true; B.note.position.set(X - 13.0, sA - 0.35, -151.6); B.note.userData.draw(ss(ramp(f, 880, 916)));
      twin("hex", [X - 13.0, sA, -155.0], 0, addPose(POSES.idle(0), { neckX: 0.6, shRX: -1.9, elR: -0.2 }), "sad", sA);
      H.move(878, 945, [X - 13.0, 11.5, -149.6], [X - 13.0, 0, -151.4], 48, { push: 0.1, drift: 0.3 }); H.mood("night"); dark(0.62);
    }
    dayTag(A, H, f, 805, "TUESDAY");
    return S;
  }
  if (f < 1026) { // 10: WEDNESDAY. Every light on the street flickers; Hex small at his front door
    const on = rnd(Math.floor(f / 3)) > 0.45;
    H.night([X - 13, 0, -152], on ? 90 : 4); H.frozen(); H.windows((w) => (on ? 1 : 0.15));
    placeChar(CH.hex, [X - 23.6, 0, -157.0], Math.PI / 2, addPose(POSES.idle(f), { neckY: 0.3 }), "worried", H.blink(2)); H.feet(CH.hex, B.groundAt(X - 23.6, -157));
    H.move(946, 1025, [X - 4.4, 3.4, -147.0], [X - 20.6, 4.2, -157.4], 46, { push: 0.08, drift: 0.4 }); H.mood("fear"); dark(on ? 0.62 : 0.5);
    dayTag(A, H, f, 946, "WEDNESDAY");
    return S;
  }
  const RM = (amber = 1, moon = 1, red = 0) => { B.room.visible = true; B.bed.visible = true; S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [BX + 2, 0, -2]; S.shadowR = 20; H.frozen();
    B.roomLights[0].intensity = 26 * amber; B.roomLights[1].intensity = 30 * moon; B.roomLights[2].intensity = red; };
  const hexBed = (face, extra = {}) => { placeChar(CH.hex, [BX + 6, 0.35, -9.6], 0, addPose(A.bedSit, { neckX: 0.25, ...extra }), face, H.blink(4)); };
  if (f < 1144) { // 11: THURSDAY. Two glowing hands press up through his bedroom floor
    RM(0.6, 1); B.patch.visible = true; B.crack.visible = false; B.crackGlow.visible = false; B.hands.visible = true;
    B.hands.material.opacity = 0.55 + 0.4 * (0.5 + 0.5 * Math.sin(f * 0.18));
    hexBed(f < 1080 ? "worried" : "horror", { neckX: 0.15 });
    if (f < 1099) H.move(1026, 1098, [BX + 5.2, 6.4, 3.0], [BX + 6.0, 3.6, -9.3], 44, { push: 0.1, drift: 0.5 });
    else H.move(1099, 1143, [BX + 4.4, 8.4, 10.8], [BX + 4.4, 0, 3.9], 44, { push: 0.14, drift: 0.3 });
    H.mood("mystery"); dark(0.7);
    dayTag(A, H, f, 1026, "THURSDAY");
    return S;
  }
  if (f < 1360) { // 12-13: FRIDAY 3:12. The floor cracks, something huge comes up, the twin comes up after it and drags it back down
    const crack = ss(ramp(f, 1194, 1214)), close = ss(ramp(f, 1336, 1356)), open = crack * (1 - close);
    RM(f < 1194 ? 0.35 : 0.15, 0.8, 140 * open);
    B.hands.visible = false; B.patch.visible = open < 0.5; B.crack.visible = open > 0.02; B.crackGlow.visible = open > 0.02;
    B.crack.scale.setScalar(Math.max(0.02, open)); B.crackGlow.material.opacity = open; B.crackGlow.scale.setScalar(0.6 + 0.4 * open);
    if (open > 0.02) { under(B.hole.x, 0, B.hole.z, 1.0); B.ulight.intensity = 0; }
    if (f < 1192) { // the clock
      dayTag(A, H, f, 1144, "FRIDAY");
      H.move(1144, 1191, [BX - 1.6, 4.8, -6.8], [BX + 2.2, 3.1, -11.2], 32, { push: 0.18, drift: -0.2 }); H.mood("mystery"); dark(0.7);
      return S;
    }
    const shake = f < 1226 ? 0.12 * Math.sin(f * 2.1) * (1 - ss(ramp(f, 1214, 1226))) : 0;
    const up = ss(ramp(f, 1228, 1258)) * (1 - ss(ramp(f, 1318, 1352)));
    B.thing.visible = up > 0.01; B.thing.scale.set(1, 1.3, 1); B.thing.position.set(B.hole.x - 1.2, -18.4 + 18.6 * up, B.hole.z + 0.2); B.thing.rotation.set(0.1 * up, 0.4, -0.06);
    hexBed(f < 1226 ? "horror" : "shock", f < 1226 ? { neckX: 0.4 } : { neckX: 0.05, shLZ: -0.6, shRZ: 0.6, elL: -0.9, elR: -0.9, waistX: -0.15 });
    if (f >= 1276) { // the twin rises behind it, grabs the wrist, pulls it down
      const rise = ss(ramp(f, 1276, 1300)), sink = ss(ramp(f, 1318, 1352)), ty = -7 + 7.3 * rise - 9 * sink;
      placeChar(CH.twinup, [B.hole.x + 1.9, ty, B.hole.z + 0.3], -0.35, addPose(POSES.idle(0), { shRZ: 1.5, shRX: -0.6, elR: -0.3, shLX: -1.7, shLZ: 0.5, elL: -0.6, neckY: -0.25 }), "angry", 0);
    }
    if (f < 1226) H.move(1192, 1225, [BX + 4.4 + shake, 8.4, 10.8], [BX + 4.4, 0, 3.9], 46, { push: 0.08, drift: 0.3 });
    else if (f < 1276) H.move(1226, 1275, [BX + 10.0, 1.4, 13.0], [BX + 4.8, 3.5, 3.9], 58, { push: 0.05, drift: -0.6 });
    else H.move(1276, 1359, [BX + 10.5, 3.6, 11.0], [BX + 5.0, 4.0, 3.9], 56, { push: 0.06, drift: 0.4 });
    H.mood("fear"); dark(0.72); S.grade.tint = [1.12, 0.92, 0.9];
    return S;
  }
  if (f < 1469) { // 14a: payoff flashbacks: the staring, NOT YOU, the hands
    const fb = () => { S.grade = { ...S.grade, sat: 0.7, tint: [1.08, 0.96, 0.92] }; };
    if (f < 1424) {
      H.night([X - 13, 0, -152], 55); H.frozen(); B.pA.visible = true;
      if (f < 1387) { under(X - 13, sA, -152, 0.8); twin("hex", [X - 9.4, sA, -152.4], -Math.PI / 2, addPose(POSES.idle(0), { neckX: 0.62 }), "suspicious", sA);
        H.move(1360, 1386, [X - 24.4, 11.0, -153.8], [X - 13.6, 0.0, -152.4], 36, { push: 0.16, drift: 0.3 }); }
      else { under(X - 13, sA, -156.8, 0.8); B.note.visible = true; B.note.position.set(X - 13.0, sA - 0.35, -151.6); B.note.userData.draw(1);
        twin("hex", [X - 13.0, sA, -155.0], 0, addPose(POSES.idle(0), { neckX: 0.6, shRX: -1.9, elR: -0.2 }), "sad", sA);
        H.move(1387, 1423, [X - 13.0, 11.5, -149.6], [X - 13.0, 0, -151.4], 48, { push: 0.12, drift: 0.3 }); }
      H.mood("night"); dark(0.6); fb(); return S;
    }
    RM(0.4, 1); B.patch.visible = true; B.crack.visible = false; B.crackGlow.visible = false; B.hands.visible = true; B.hands.material.opacity = 0.95;
    H.move(1424, 1468, [BX + 4.4, 6.2, 9.2], [BX + 4.4, 0, 3.9], 40, { push: 0.16, drift: 0.3 }); H.mood("mystery"); dark(0.7); fb();
    return S;
  }
  if (f < 1577) { // 14b: the under-world seen directly (its own set on empty land, x = -11000, built upright: ground y 0, red sky up top):
    // the twin held the thing back from below for five days, alone. Same twin + thing + upside-down houses as under the puddles.
    const UX = -11000; S.look = "night"; S.sunFrom = [8, 70, -34]; S.center = [UX, 0, 0]; S.shadowR = 30; H.frozen();
    B.stencilOn(false); under(UX, 0, 0, 1.0); B.dq.visible = false;
    B.usky.scale.y = -1; B.usky.material.uniforms.lo.value = 0.02; B.hang.position.set(UX, 0, 0); B.hang.scale.y = -1; B.dust.position.set(UX, 0, 0);
    B.uground.visible = true; B.uground.position.set(UX, 0, 0); B.uground.rotation.x = -Math.PI / 2; B.uground.userData.nd = "world"; B.uground.userData.ground = true;
    B.ulight.position.set(UX + 5, 16, 9); B.ulight.intensity = 70; B.blight.position.set(UX + 8, 4, 12); B.blight.intensity = 28;
    const tired = f >= 1523, tw = CH.twinup, up = tired ? 2.85 : 3.0;
    placeChar(tw, [UX, 0, 0], 0.4, addPose(POSES.idle(f * 0.5), { shLZ: -up, shRZ: up, elL: -0.15, elR: -0.15, neckX: tired ? 0.3 : -0.35 }), tired ? "sad" : "angry", tired ? H.blink(1) : 0);
    H.feet(tw, 0); tw.root.updateMatrixWorld(true);
    const fL = tw.L.wr.localToWorld(new THREE.Vector3(0, -0.3, 0)), fR = tw.R.wr.localToWorld(new THREE.Vector3(0, -0.3, 0));
    // thing: fingers point down (rotation.x = PI), finger row along the twin's shoulders (rotation.y = -ry under the flip); outer finger tip = 6.4 * 1.3 below its origin
    B.thing.visible = true; B.thing.scale.set(1, 1.3, 1); B.thing.rotation.set(Math.PI, -0.4, 0);
    // 1.2 behind the twin (its long middle fingers pass behind the head, the outer ones sit on the fists); dark against the red sky
    B.thing.position.set((fL.x + fR.x) / 2 - 1.2 * Math.sin(0.4), Math.max(fL.y, fR.y) + 0.3 + 6.4 * 1.3, (fL.z + fR.z) / 2 - 1.2 * Math.cos(0.4));
    B.thing.traverse((o) => { if (o.isMesh) { o.renderOrder = 0; o.userData.nd = undefined; o.material.emissiveIntensity = 0.4; } });
    if (f < 1523) H.move(1469, 1522, [UX + 7.6, 1.44, 16.1], [UX, 4.44, 0], 54, { push: 0.1, drift: 0.8 });
    else if (f < 1552) H.move(1523, 1551, [UX + 5.1, 4.6, 12.0], [UX, 3.95, 0], 40, { push: 0.1, drift: 0.4 });
    else H.move(1552, 1576, [UX + 25.6, 2.44, 36.1], [UX, 1.0, 0], 50, { push: 0.1, drift: 1.0 });
    H.mood("fear"); dark(0.75); S.grade.tint = [1.1, 0.9, 1.0];
    return S;
  }
  // 15-16: dawn. The puddle is empty now. Last line on Hex's face.
  H.dawn(); H.frozen(); B.pA.visible = true; under(X - 13, sA, -156.8, 0.0); B.blight.position.set(X - 13, sA - 10, -156); B.blight.intensity = 30;
  if (f < 1622) {
    placeChar(CH.hex, [X - 13.0, sA, -156.0], 0, addPose(POSES.idle(f), { neckX: 0.45, waistX: 0.08 }), "teary", H.blink(2)); H.feet(CH.hex, sA);
    H.move(1577, 1621, [X - 13.0, 10.6, -141.0], [X - 13.0, 2.0, -154.6], 46, { push: 0.1, drift: 0.4 }); H.mood("sunset"); dark(0.75);
    return S;
  }
  placeChar(CH.hex, [X - 13.0, sA, -156.0], 0, addPose(POSES.idle(f), { neckX: 0.2 }), "cry", H.blink(2)); H.feet(CH.hex, sA);
  H.move(1622, END, [X - 12.2, 5.2, -148.6], [X - 13.0, 4.6, -156.0], 40, { push: 0.14, drift: 0.5 }); H.mood("sunset"); dark(0.78);
  return S;
}
