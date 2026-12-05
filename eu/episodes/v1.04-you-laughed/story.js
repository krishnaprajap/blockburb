// Earth Update v1.04 "You Laughed? You Lost." (You Laugh, You Lose · Part 1 of 3). Standalone, first person, no Developer, end on the twist, end card 1 s.
// Voice 48.81 s (Patch; a 0.4 s beat added after the hook at 4.6 s). Word frames: work/words.json. END = 1499 = 49.97 s (owner: about 50-59 s a part; the gate allows 1.3 s after the last word at 48.68 s): a 0.3 s hold, then the 1 s end card.
// 🔴 hq/MISTAKES.md: frame 0 = the strangest image + hook text; props never by eye (H.hold / H.actor + measured surface / H.feet); town = H.X;
//    real scale; faces out of the caption band + app UI; only intended contacts in allow.txt. Owner's notes (5 Dec): Grandpa and Ava NEVER laugh at Patch;
//    Patch shows no power in Part 1 (only the candle plant in shot 17, which nobody sees); the monster is a real monster, never the Boss.
import { begin, endEp, talk, HEADF, BODYF } from "/eplib.js";
import { canvasTex } from "/ui.js";

const END = 1499;
const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };   // fixed random per index (same every render)
const P = { built: false };
// new looks (episode only): the mailman, the baker, townsfolk for the crowds
const NEW = {
  mailman: { skin: "#e0b48c", shirt: { type: "polo", base: "#4a7cc4", collar: "#2c4f8a" }, pants: { base: "#2c3f66", shorts: true }, socks: "#f4f4f2", shoes: "#1c1c22",
    hair: { color: "#3a2a20", style: "short", top: 0.3 }, cap: { color: "#2c4f8a", logo: "#ffd84a" }, mustache: "#3a2a20" },
  baker: { skin: "#f0c8a8", shirt: { type: "tee", base: "#f7f5ef", stripe: "#f7f5ef" }, pants: { base: "#4b4f5c" }, shoes: "#2a2a30", hair: { color: "#a0623a", style: "short", top: 0.3 }, mustache: "#a0623a", belly: true },
  w1: { skin: "#f2cfb0", girl: true, shirt: { type: "cute", base: "#9b7bff", accent: "#ffd84a" }, pants: { base: "#2c3550" }, shoes: "#f4f4f2", hair: { color: "#c47a3a", style: "long" } },
  w2: { skin: "#8d5a3b", girl: true, shirt: { type: "cardigan", base: "#3fbf8f", inner: "#f4f4f2" }, pants: { base: "#5a4636" }, shoes: "#3a2a20", hair: { color: "#17141b", style: "long" }, glasses: true },
  w3: { skin: "#e8c09a", girl: true, shirt: { type: "hoodie", base: "#ff8a3d" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffd0dc", hair: { color: "#e8d27a", style: "long" } },
  w4: { skin: "#f0c8a8", girl: true, shirt: { type: "cardigan", base: "#c94f7a", inner: "#f4f1e6" }, pants: { base: "#6b6f78" }, shoes: "#5a3a24", hair: { color: "#d8d8de", style: "long" }, glasses: true },
  m1: { skin: "#c98d5e", shirt: { type: "hoodie", base: "#2f6fd6" }, pants: { base: "#2e3140" }, shoes: "#f4f4f2", hair: { color: "#1c1a22", style: "swoop" } },
  m2: { skin: "#f2c79a", shirt: { type: "jacket", base: "#3f8f5a", tee: "#f4f4f2" }, pants: { base: "#3d5fa8", denim: true }, shoes: "#4a3428", hair: { color: "#e0b04a", style: "sidepart" }, stubble: "#c09040" },
};
const XL = ["dad1", "w1", "dad3", "w2", "max", "dad2", "w3", "m1", "dad4", "w4", "dad5", "m2", "w2", "dad1"];   // extras x0..x13 (far from the camera)

// ---------------------------------------------------------------- episode-only looks + props (built once, hidden every frame)
function build(A) {
  const { THREE, CH, scene, OUTFITS, makeChar } = A; P.T = THREE;
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o });
  const GL = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ...o });
  const mesh = (g, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, typeof mat === "string" ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  const box = (g, w, h, d, c, x, y, z) => mesh(g, new THREE.BoxGeometry(w, h, d), c, x, y, z);
  const cyl = (g, r0, r1, h, c, x, y, z, n = 24) => mesh(g, new THREE.CylinderGeometry(r0, r1, h, n), c, x, y, z);
  const sph = (g, r, c, x, y, z, n = 16) => mesh(g, new THREE.SphereGeometry(r, n, Math.max(8, (n * 0.75) | 0)), c, x, y, z);
  const fx = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; m.userData.nd = "hide"; } }); return o; };   // effects: no shadow, no outline
  const all = []; const reg = (o, name) => { o.visible = false; if (name) o.userData.name = name; all.push(o); scene.add(o); return o; };
  const mk = (k, o) => { if (!CH[k]) { CH[k] = makeChar(o); scene.add(CH[k].root); } return CH[k]; };
  mk("mailman", NEW.mailman); mk("baker", NEW.baker); XL.forEach((o, i) => mk("x" + i, OUTFITS[o] || NEW[o]));
  const localBox = (grp, test = () => true) => { grp.updateMatrixWorld(true); const inv = grp.matrixWorld.clone().invert(), bb = new THREE.Box3(), m4 = new THREE.Matrix4();
    grp.traverse((o) => { if (!o.isMesh || !test(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); m4.multiplyMatrices(inv, o.matrixWorld); bb.union(o.geometry.boundingBox.clone().applyMatrix4(m4)); }); return bb; };

  // Patch's paper party hat (sits on his beanie)
  const ht = canvasTex(256, 256); { const g = ht.g; g.fillStyle = "#ff5c8a"; g.fillRect(0, 0, 256, 256); g.save(); g.translate(128, 128); g.rotate(-0.55);
    for (let i = -10; i < 10; i++) { g.fillStyle = i % 2 ? "#ffd84a" : "#4fb4e8"; g.fillRect(i * 36, -260, 14, 520); } g.restore();
    g.fillStyle = "#ffffff"; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc((i * 71) % 256, (i * 113) % 256, 7, 0, 7); g.fill(); } ht.tex.needsUpdate = true; }
  const hat = new THREE.Group(); const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.3, 28, 1, true), M("#ffffff", { map: ht.tex, side: THREE.DoubleSide, roughness: 0.75 })); cone.position.y = 0.65; cone.castShadow = true; hat.add(cone);
  const hr = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.055, 8, 28), M("#ffd84a")); hr.rotation.x = Math.PI / 2; hr.position.y = 0.03; hat.add(hr); sph(hat, 0.16, "#ffd84a", 0, 1.33, 0);
  const hb = localBox(CH.patch.headG); hat.position.set(0.1, hb.max.y - 0.12, -0.04); hat.rotation.set(-0.1, 0, -0.2); CH.patch.headG.add(hat); P.hat = hat; hat.visible = false;

  // the mailman's satchel + strap, the baker's apron + chef's hat (parts of their looks)
  { const mm = CH.mailman, tb = localBox(mm.waist, (o) => o.parent === mm.waist); const bag = new THREE.Group();
    box(bag, 1.25, 1.15, 0.5, "#7a4a2a", 0, 0, 0); box(bag, 1.32, 0.46, 0.56, "#5e3820", 0, 0.36, 0.01); box(bag, 0.3, 0.2, 0.06, "#d9b25a", 0, 0.22, 0.3);
    bag.position.set(-0.45, tb.min.y + 0.3, tb.min.z - 0.27); mm.waist.add(bag);
    const ax = 0.85, ay = tb.max.y - 0.2, bx = -0.75, by = tb.min.y + 0.45, L = Math.hypot(ax - bx, ay - by);
    const st = box(mm.waist, 0.17, L, 0.05, "#5e3820", (ax + bx) / 2, (ay + by) / 2, tb.max.z + 0.03); st.rotation.z = Math.atan2(ax - bx, ay - by); }
  { const bk = CH.baker, tb = localBox(bk.waist, (o) => o.parent === bk.waist), W0 = tb.max.x - tb.min.x, H0 = tb.max.y - tb.min.y, ap = M("#ffffff", { roughness: 0.85 });
    box(bk.waist, W0 * 0.74, H0 * 0.7, 0.06, ap, 0, tb.min.y + H0 * 0.35, tb.max.z + 0.035); box(bk.hip, 1.95, 1.2, 0.06, ap, 0, -0.62, 0.56);
    const hh = localBox(bk.headG); cyl(bk.headG, 0.6, 0.55, 0.8, "#fbfbf8", 0, hh.max.y + 0.28, 0); const top = sph(bk.headG, 0.72, "#fbfbf8", 0, hh.max.y + 0.78, 0); top.scale.set(1, 0.6, 1); }

  // party table (real scale: 1.8 x 1.0 m, 77 cm high; cloth on top only so feet stay visible) + balloons + gifts. Origin = floor centre.
  const tc = canvasTex(256, 256); { const g = tc.g; g.fillStyle = "#fffaf2"; g.fillRect(0, 0, 256, 256); const cs = ["#ff5c8a", "#ffd84a", "#4fb4e8", "#7fd04a", "#9b7bff"];
    for (let i = 0; i < 60; i++) { g.fillStyle = cs[i % 5]; g.save(); g.translate(rnd(i) * 256, rnd(i, 1) * 256); g.rotate(rnd(i, 2) * 6); g.fillRect(-6, -2.5, 12, 5); g.restore(); } tc.tex.needsUpdate = true; }
  const tbl = new THREE.Group(); P.TOPY = 2.39;
  for (const [x, z] of [[-2.5, -1.3], [2.5, -1.3], [-2.5, 1.3], [2.5, 1.3]]) cyl(tbl, 0.08, 0.08, 2.3, "#c9ccd2", x, 1.15, z, 10);
  box(tbl, 5.6, 0.1, 3.1, "#e8e2d4", 0, 2.3, 0); const cloth = box(tbl, 5.8, 0.04, 3.3, M("#ffffff", { map: tc.tex, roughness: 0.9 }), 0, 2.37, 0);
  for (const s of [-1, 1]) box(tbl, 5.8, 0.28, 0.03, M("#ffffff", { map: tc.tex, roughness: 0.9 }), 0, 2.24, s * 1.665);
  const gifts = [[0.82, "#3f8f5a", "#ffd84a", 2.05, 0.35], [0.6, "#e2453c", "#ffffff", 1.4, -0.85]]; /* east of the cake: the west end stays clear for the hand-hold */
  for (const [s, c, r, x, z] of gifts) { box(tbl, s, s, s, c, x, P.TOPY + s / 2, z); box(tbl, s + 0.02, s + 0.02, 0.12, r, x, P.TOPY + s / 2, z); box(tbl, 0.12, s + 0.02, s + 0.02, r, x, P.TOPY + s / 2, z); }
  const bcol = ["#ff5c8a", "#ffd84a", "#4fb4e8", "#7fd04a", "#9b7bff", "#ff8a3d"];
  [[0.9, -1.4]].forEach(([bx, bz], j) => { for (let i = 0; i < 3; i++) { const tx = bx + (i - 1) * 0.55, tz = bz - 0.2 * i, /* one bunch, east corner: no strings across the hand-hold */ ty = 7.6 + i * 0.55 + j * 0.3;
      const L = Math.hypot(tx - bx, ty - P.TOPY, tz - bz), s = cyl(tbl, 0.015, 0.015, L, "#f4f4f2", (bx + tx) / 2, (P.TOPY + ty) / 2, (bz + tz) / 2, 4);
      s.lookAt(new THREE.Vector3(tx, ty, tz)); s.rotateX(Math.PI / 2); const b = sph(tbl, 0.5, M(bcol[(i + j * 3) % 6], { roughness: 0.25, metalness: 0.05 }), tx, ty + 0.55, tz); b.scale.set(1, 1.17, 1);
      mesh(tbl, new THREE.ConeGeometry(0.1, 0.16, 8), bcol[(i + j * 3) % 6], tx, ty - 0.02, tz); } });
  P.table = reg(tbl, "table");

  // birthday cake with a 13 + 13 candles. Origin = plate bottom centre.
  const ck = new THREE.Group(); cyl(ck, 0.98, 0.98, 0.05, "#f4f4f2", 0, 0.025, 0, 32);
  cyl(ck, 0.74, 0.74, 0.52, "#ff9cc0", 0, 0.31, 0, 40); for (const y of [0.08, 0.56]) { const t = mesh(ck, new THREE.TorusGeometry(0.73, 0.055, 8, 40), "#fff4f8", 0, y, 0); t.rotation.x = Math.PI / 2; }
  cyl(ck, 0.5, 0.5, 0.44, "#fff4ea", 0, 0.79, 0, 40); { const t = mesh(ck, new THREE.TorusGeometry(0.49, 0.045, 8, 40), "#ff7aa8", 0, 1.0, 0); t.rotation.x = Math.PI / 2; }
  const nt = canvasTex(512, 128); { const g = nt.g; g.clearRect(0, 0, 512, 128); g.font = `112px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
    g.lineWidth = 16; g.strokeStyle = "#ffffff"; g.strokeText("13", 256, 66); g.fillStyle = "#e2453c"; g.fillText("13", 256, 66); nt.tex.needsUpdate = true; }
  mesh(ck, new THREE.CylinderGeometry(0.748, 0.748, 0.46, 32, 1, true, -0.7, 1.4), M("#ffffff", { map: nt.tex, transparent: true, roughness: 0.6 }), 0, 0.31, 0).castShadow = false;
  P.flames = []; P.wicks = []; const ccol = ["#ff6b8a", "#ffd84a", "#6bc7ff", "#7fd04a"];
  for (let i = 0; i < 13; i++) { const a = (i / 13) * Math.PI * 2 + 0.12, x = Math.cos(a) * 0.36, z = Math.sin(a) * 0.36; cyl(ck, 0.032, 0.032, 0.3, ccol[i % 4], x, 1.16, z, 8); cyl(ck, 0.008, 0.008, 0.06, "#2a2a30", x, 1.34, z, 4);
    const fl = new THREE.Group(); const o = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), GL("#ff9a3a", { opacity: 0.7 })); o.scale.set(1, 1.9, 1); fl.add(o);
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), GL("#fff2b8", { opacity: 1 })); c.scale.set(1, 1.7, 1); c.position.y = -0.02; fl.add(c); fl.position.set(x, 1.45, z); ck.add(fx(fl)); P.flames.push(fl); P.wicks.push([x, 1.38, z]); }
  P.cakeLight = new THREE.PointLight(0xffb060, 0, 9, 1.6); P.cakeLight.position.set(0, 1.8, 0.3); ck.add(P.cakeLight);
  P.cake = reg(ck, "cake");

  // clock dial overlays for the town hall tower (same design as the locked dial, lit at night) + the insert's second hand
  const cd = canvasTex(1024, 1024); { const g = cd.g, C = 512, R = 488; g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(C, C, R, 0, 7); g.fill(); g.lineWidth = 40; g.strokeStyle = "#2e333d"; g.stroke();
    g.fillStyle = "#2e333d"; for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r = 420; g.save(); g.translate(C + Math.sin(a) * r, C - Math.cos(a) * r); g.rotate(a); if (i % 5) g.fillRect(-4, -14, 8, 28); else g.fillRect(-16, -16, 32, 32); g.restore(); }
    const hand = (a, l, w) => { g.lineWidth = w; g.lineCap = "round"; g.strokeStyle = "#2e333d"; g.beginPath(); g.moveTo(C, C); g.lineTo(C + Math.sin(a) * l, C - Math.cos(a) * l); g.stroke(); };
    hand(((11 + 59 / 60) / 12) * Math.PI * 2, 250, 48); hand((59 / 60) * Math.PI * 2, 376, 28); g.beginPath(); g.arc(C, C, 40, 0, 7); g.fill(); cd.tex.needsUpdate = true; }
  const dialMat = M("#ffffff", { map: cd.tex, emissive: "#fff2d0", emissiveMap: cd.tex, emissiveIntensity: 0.6, roughness: 0.5 });
  P.dials = [[0, 2.08, 0], [3.08, -1, Math.PI / 2], [-3.08, -1, -Math.PI / 2]].map(([x, z, ry]) => { const d = new THREE.Mesh(new THREE.CircleGeometry(2.2, 64), dialMat); d.position.set(A.SHOW.SX + 42 + x, 20.5, -95 + z); d.rotation.y = ry; d.userData.nd = "hide"; return reg(d, "dial"); });
  const sh = new THREE.Group(); const sm = M("#d23a2e", { roughness: 0.4 }); box(sh, 0.07, 2.05, 0.03, sm, 0, 0.62, 0); box(sh, 0.16, 0.5, 0.03, sm, 0, -0.42, 0); mesh(sh, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 16), sm, 0, 0, 0).rotation.x = Math.PI / 2;
  sh.position.set(A.SHOW.SX + 42, 20.5, -95 + 2.13); P.second = reg(fx(sh), "secondHand");

  // fire (hands): additive flame layers; ice + spark variants. Placed in world space at a hand each frame.
  // outer layer = normal blending (reads as orange fire in daylight too), inner layers additive (bright core); drawn outer -> core
  const NB = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false, ...o });
  const fire = (c1, c2, c3) => { const g = new THREE.Group(), add = (m, ro) => { m.renderOrder = ro; g.add(m); return m; };
    const o = add(new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.2, 14, 1, true), NB(c3, { opacity: 0.82, side: THREE.DoubleSide })), 1); o.position.y = 0.5; add(new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), NB(c3, { opacity: 0.78 })), 1);
    const m = add(new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.85, 14, 1, true), GL(c2, { opacity: 0.75, side: THREE.DoubleSide })), 2); m.position.y = 0.36; add(new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 10), GL(c2, { opacity: 0.7 })), 2);
    const c = add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), GL(c1, { opacity: 0.95 })), 3); c.scale.set(1, 1.5, 1); c.position.y = 0.08; g.userData.tip = o; return reg(fx(g)); };
  P.fires = [0, 1, 2, 3, 4, 5].map(() => fire("#fff4c8", "#ffb347", "#ff6a1f")); P.ices = [0, 1].map(() => fire("#f0fdff", "#8fe8ff", "#3fa8ff")); P.zaps = [0, 1].map(() => fire("#ffffff", "#d9a8ff", "#8a4dff"));
  P.lights = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xffa040, 0, 16, 1.6); scene.add(l); return l; });
  // smoke puffs, water drops, letters, ripples, stars, levitation ring
  P.smoke = []; for (let i = 0; i < 44; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), M("#9aa0a8", { transparent: true, opacity: 0.5, depthWrite: false, roughness: 1 })); P.smoke.push(reg(fx(s))); }
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 8, 6), M("#e6f6ff", { roughness: 0.1, transparent: true, opacity: 0.78, depthWrite: false, emissive: "#9fd6f2", emissiveIntensity: 0.4 }), 520); drops.frustumCulled = false; P.drops = reg(fx(drops), "spray");
  const lt = canvasTex(128, 96); { const g = lt.g; g.fillStyle = "#fbfaf4"; g.fillRect(0, 0, 128, 96); g.strokeStyle = "#c9c2b0"; g.lineWidth = 3; g.beginPath(); g.moveTo(4, 6); g.lineTo(64, 52); g.lineTo(124, 6); g.stroke();
    g.fillStyle = "#e2453c"; g.fillRect(98, 60, 22, 26); g.fillStyle = "#2f6fd6"; g.fillRect(14, 70, 50, 5); g.fillRect(14, 80, 36, 5); lt.tex.needsUpdate = true; }
  const lw = M("#fbfaf4", { roughness: 0.8 }); P.letters = []; for (let i = 0; i < 10; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.44), [lw, lw, M("#ffffff", { map: lt.tex }), lw, lw, lw]); l.castShadow = true; P.letters.push(reg(l, "letter" + i)); }
  P.rings = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.12, 6, 48), M("#e8f6ff", { transparent: true, opacity: 0.6, depthWrite: false, emissive: "#a8dcf5", emissiveIntensity: 0.4 })); r.rotation.x = Math.PI / 2; P.rings.push(reg(fx(r))); }
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = i % 2 ? 0.13 : 0.32; i ? star.lineTo(Math.sin(a) * r, Math.cos(a) * r) : star.moveTo(0, r); }
  P.stars = [0, 1, 2].map(() => reg(fx(new THREE.Mesh(new THREE.ShapeGeometry(star), new THREE.MeshBasicMaterial({ color: "#ffe14a", side: THREE.DoubleSide })))));
  const lev = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.16, 8, 40), GL("#6fc8ff", { opacity: 0.8 })); lev.rotation.x = Math.PI / 2; P.lev = reg(fx(lev));
  // Sam's speed streak (fades out behind him) + speed lines
  const sk = canvasTex(256, 32); { const g = sk.g, gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, "rgba(255,226,110,0.0)"); gr.addColorStop(0.7, "rgba(255,226,110,0.45)"); gr.addColorStop(1, "rgba(255,240,180,0.8)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 32); sk.tex.needsUpdate = true; }
  const streak = new THREE.Group(); const smat = new THREE.MeshBasicMaterial({ map: sk.tex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  for (const [y, h] of [[1.2, 1.3], [2.9, 1.7], [4.6, 1.4]]) for (const rot of [0, 1]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(9, h), smat); pl.rotation.set(rot ? Math.PI / 2 : 0, -Math.PI / 2, 0); pl.position.set(0, y, -5); streak.add(pl); }
  for (let i = 0; i < 6; i++) { const ln = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 3.5 + rnd(i) * 3), GL("#ffffff", { opacity: 0.7 })); ln.position.set((rnd(i, 1) - 0.5) * 2.6, 0.8 + rnd(i, 2) * 4.6, -3.5 - rnd(i, 3) * 3); streak.add(ln); }
  P.streak = reg(fx(streak));

  // the lake monster (50 ft = 47 units; weeds, glowing eyes, huge mouth). Origin = body bottom centre, faces +z. Part 1 shows only its silhouette in the spray.
  const mo = new THREE.Group(), skin = M("#21423c", { roughness: 0.8 }), dk = M("#142a27", { roughness: 0.85 }), bel = M("#3e6c5b", { roughness: 0.8 }), wd = [M("#4f8a34", { roughness: 0.95 }), M("#6fa443", { roughness: 0.95 }), M("#3d7030", { roughness: 0.95 })];
  box(mo, 24, 30, 17, skin, 0, 15, 0); box(mo, 14, 18, 0.6, bel, 0, 14, 8.6); box(mo, 22, 12.5, 17, skin, 0, 35.6, 1.4); box(mo, 20, 1.2, 15, dk, 0, 42.2, 1.4);
  for (const s of [-1, 1]) { const b = box(mo, 7, 1.6, 2.4, dk, s * 5.6, 40.4, 10.0); b.rotation.z = s * -0.24; box(mo, 5.4, 4.4, 1.0, dk, s * 5.6, 37.6, 9.95); }
  P.eyes = [-1, 1].map((s) => { const e = sph(mo, 1.9, new THREE.MeshBasicMaterial({ color: "#d4ff3a" }), s * 5.6, 37.6, 10.25, 20); e.scale.set(1.12, 0.82, 0.5); box(mo, 0.55, 2.8, 0.3, "#0a0f08", s * 5.6, 37.6, 11.25); return e; });
  box(mo, 17, 2.4, 0.6, "#2a0a10", 0, 32.2, 10.0); const tooth = M("#e8e2c8", { roughness: 0.5 });
  for (let i = 0; i < 11; i++) { const x = -7.5 + i * 1.5; const t1 = mesh(mo, new THREE.ConeGeometry(0.42, 1.3, 6), tooth, x, 32.9, 10.35); t1.rotation.x = Math.PI; if (i % 2 === 0) mesh(mo, new THREE.ConeGeometry(0.38, 1.1, 6), tooth, x + 0.75, 31.4, 10.35); }
  P.arms = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 13.2, 25, 0); box(a, 6.5, 15, 6.5, skin, 0, 6.5, 0); box(a, 7.6, 4.6, 6.2, skin, 0, 15.5, 0);
    for (const x of [-2.4, 0, 2.4]) mesh(a, new THREE.ConeGeometry(0.85, 3.6, 6), tooth, x, 19.6, 1.2); a.rotation.z = s * -0.3; mo.add(a); return a; });
  for (let i = 0; i < 5; i++) { const c = mesh(mo, new THREE.ConeGeometry(1.5 - i * 0.12, 4.6 - i * 0.5, 5), dk, 0, 43.8, 6 - i * 3.6); c.rotation.x = -0.35; }
  for (let i = 0; i < 34; i++) { const L = 3 + rnd(i, 4) * 8.5, side = i % 3, x = side === 2 ? (rnd(i, 7) - 0.5) * 21 : (side ? 1 : -1) * (10.6 + rnd(i, 8) * 0.6), z = side === 2 ? 10.1 : 10 - rnd(i, 9) * 16;
    if (side === 2 && Math.abs(Math.abs(x) - 5.6) < 3.4) continue; const w = box(mo, 0.6 + rnd(i, 5) * 0.7, L, 0.3, wd[i % 3], x, 42 - L / 2 + (side === 2 ? 0 : -1.5), z + (side === 2 ? 0.2 : 0)); w.rotation.z = (rnd(i, 6) - 0.5) * 0.25; }
  for (let i = 0; i < 9; i++) sph(mo, 0.7 + rnd(i, 3) * 0.6, "#6f8a7a", (rnd(i) - 0.5) * 22, 26 + rnd(i, 1) * 6, 8.6 + rnd(i, 2) * 0.4, 8);
  mo.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } }); P.monster = reg(mo, "monster");
  // the moon (only in the lake shots): disc + halo, never fogged
  const hl = canvasTex(256, 256); { const g = hl.g, gr = g.createRadialGradient(128, 128, 40, 128, 128, 128); gr.addColorStop(0, "rgba(220,230,255,0.55)"); gr.addColorStop(1, "rgba(220,230,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); hl.tex.needsUpdate = true; }
  const moon = new THREE.Group(); moon.add(new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshBasicMaterial({ color: "#eef2ff", fog: false })));
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), new THREE.MeshBasicMaterial({ map: hl.tex, transparent: true, depthWrite: false, fog: false })); halo.position.z = -1; moon.add(halo); P.moon = reg(fx(moon));
  scene.traverse((o) => { if (!P.lakeWater && o.isMesh && o.material && o.material.color && o.material.color.getHex() === 0x3f9fd6 && Math.abs(o.scale.x - 40) < 0.01) P.lakeWater = o; });
  if (P.lakeWater) { const m = P.lakeWater.material; P.lakeW0 = [m.envMapIntensity, m.emissiveIntensity, m.color.getHex(), m.roughness]; console.log("LAKEWATER", m.type, m.metalness, m.emissive.getHexString(), m.transparent, m.opacity, P.lakeWater.uuid.slice(0, 6), JSON.stringify(P.lakeW0)); } else console.log("LAKE WATER NOT FOUND");
  P.all = all; P.built = true;
}

// ---------------------------------------------------------------- poses
const laughPose = (f, k, v) => { const s = Math.sin(f * 0.55 + k * 1.7), b = Math.sin(f * 1.1 + k);
  return [
    { shRX: -1.45, shRZ: 0.05, elR: -0.05, shLX: -0.35, shLZ: 0.3, elL: -1.5, waistX: 0.16 + 0.06 * s, neckX: -0.1 + 0.06 * b },
    { shLX: -1.45, shLZ: -0.05, elL: -0.05, shRX: -0.35, shRZ: -0.3, elR: -1.5, waistX: -0.1 + 0.05 * s, neckX: -0.26 + 0.06 * b },
    { shLX: -0.45, shRX: -0.45, shLZ: 0.32, shRZ: -0.32, elL: -1.45, elR: -1.45, waistX: 0.28 + 0.07 * s, neckX: -0.02 + 0.05 * b },
    { shRZ: 0.95 + 0.25 * s, shRX: -0.5, elR: -1.5, shLX: -0.35, shLZ: 0.3, elL: -1.45, waistX: 0.08, neckX: -0.22 + 0.05 * b },
  ][v % 4]; };
const panicPose = (f, k) => ({ shLZ: -2.55 - 0.2 * Math.sin(f * 0.7 + k), shRZ: 2.55 + 0.2 * Math.sin(f * 0.7 + k + 1), elL: -0.35, elR: -0.35, neckX: -0.15, waistX: -0.05 });
const flail = (f, k = 0) => ({ shLZ: -2.1 - 0.5 * Math.sin(f * 0.8 + k), shRZ: 2.1 + 0.5 * Math.sin(f * 0.8 + k + 1.3), elL: -0.4, elR: -0.4, hipLX: 0.5 * Math.sin(f * 0.6 + k), hipRX: -0.5 * Math.sin(f * 0.6 + k), knL: 0.7, knR: 0.7, neckX: -0.2 });
const palmsUp = (k = 1) => ({ shLX: -0.75 * k, shRX: -0.75 * k, shLZ: 0.12, shRZ: -0.12, elL: -0.85 * k, elR: -0.85 * k });

export function shot(f, A) {
  const S = shotInner(f, A);
  if (S && !S.physics && P.built && P.keep) { const keep = P.keep.map((o) => [o, o.position.clone(), o.quaternion.clone()]); S.ov.unshift(() => { for (const [o, p, q] of keep) { o.position.copy(p); o.quaternion.copy(q); } }); }
  return S;
}

function shotInner(f, A) {
  if (!P.built) build(A);
  const { THREE, CH, POSES, addPose, mixPose, placeChar, ss, ramp, lerp } = A;
  for (const o of P.all) o.visible = false;
  for (const l of P.lights) l.intensity = 0; P.cakeLight.intensity = 0; P.hat.visible = false;
  if (P.lakeWater) { const m = P.lakeWater.material; m.envMapIntensity = P.lakeW0[0]; m.emissiveIntensity = P.lakeW0[1]; m.color.setHex(P.lakeW0[2]); m.roughness = P.lakeW0[3]; }
  const lakeNight = () => { if (P.lakeWater) { const m = P.lakeWater.material; m.envMapIntensity = 0.08; m.emissiveIntensity = 0; m.color.setHex(0x0d2a47); m.roughness = 0.06; } }; /* rough water spreads the high sun into a white glare: keep it glassy */
  if (f >= 2000 && f < 2010) return lookCheck(f, A);
  if (f >= END) return endEp(A);
  const H = begin(f, A), S = H.S, X = H.X, RX = H.RX, FX = X - 55, FZ = -108;
  for (const c of Object.values(CH)) { c.root.rotation.order = "XYZ"; c.root.rotation.z = 0; c.root.scale.set(1, 1, 1); }
  const V = (x, y, z) => new THREE.Vector3(x, y, z), blk = H.blink;
  P.keep = null;
  // measured ground height (raycast down onto the visible town; cached). Never guess a surface.
  if (!P.gy) P.gy = new Map();
  const gY = (x, z) => { const key = Math.round(x * 10) + "," + Math.round(z * 10); if (P.gy.has(key)) return P.gy.get(key);
    const rc = new THREE.Raycaster(V(x, 9, z), V(0, -1, 0), 0, 20), vis = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
    if (!P.skip) { P.skip = new Set([...P.all, ...Object.values(CH).map((c) => c.root)]); }
    const mine = (o) => { for (let p = o; p; p = p.parent) if (P.skip.has(p)) return true; return false; };
    const h = rc.intersectObject(A.scene, true).find((i) => i.object.isMesh && vis(i.object) && !["hide", "skip"].includes(i.object.userData.nd) && !mine(i.object)); const y = h ? h.point.y : 0; P.gy.set(key, y); return y; };
  // stand a character with its feet exactly on the measured ground
  // stepping off a curb: no ankle may sink into the surface under IT (stand() measures the ground at the root only)
  const stepFix = (c) => { c.root.updateMatrixWorld(true); let need = 0; for (const L of [c.LL, c.RL]) { const b = new THREE.Box3().setFromObject(L.an); need = Math.max(need, gY((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2) - b.min.y); } c.root.position.y += need; };
  const stand = (c, x, z, ry, pose, face, bk = 0, mouth = null, lift = 0) => { const y = gY(x, z) + lift; placeChar(c, [x, y, z], ry, pose, face, blk(bk), mouth); H.feet(c, y); return c; };
  const hand = (c, side = "R", d = 0.32) => { c.root.updateMatrixWorld(true); return c[side].wr.localToWorld(V(0, -d, 0)); };
  let li = 0; const light = (pos, I = 40, col = 0xffa040, dist = 14) => { const l = P.lights[li++]; if (!l) return; l.position.copy(pos); l.intensity = I; l.color.setHex(col); l.distance = dist; };
  let fi = 0, ii = 0, zi = 0;
  const flame = (pos, k = 1, seed = 0, kind = "fire", I = 0) => { if (k <= 0.02) return; const o = kind === "ice" ? P.ices[ii++] : kind === "zap" ? P.zaps[zi++] : P.fires[fi++]; if (!o) return;
    o.visible = true; const s = k * (1 + 0.1 * Math.sin(f * 1.7 + seed)); o.position.copy(pos); o.scale.set(s, s * (1 + 0.18 * Math.sin(f * 2.3 + seed * 2)), s); o.rotation.set(0, f * 0.2 + seed, 0.1 * Math.sin(f * 1.1 + seed));
    o.userData.tip.rotation.z = 0.15 * Math.sin(f * 1.9 + seed); if (I) light(pos.clone().add(V(0, 0.4, 0)), I * k, kind === "ice" ? 0x7fd8ff : kind === "zap" ? 0xb07cff : 0xffa040); };
  let si = 0; const smoke = (pos, t, n = 4, seed = 0, rise = 3.2, size = 0.5, col = "#9aa0a8", op = 0.5) => { for (let j = 0; j < n; j++) { const s = P.smoke[si++]; if (!s) return; const k = t - j * 0.22; if (k < 0 || k > 1.6) continue;
      s.visible = true; s.material.color.set(col); s.position.set(pos.x + Math.sin(seed + j * 2.1) * 0.35 * k, pos.y + 0.3 + rise * k, pos.z + Math.cos(seed + j * 1.7) * 0.35 * k); s.scale.setScalar(size * (0.5 + k)); s.material.opacity = op * Math.max(0, 1 - k / 1.6); } };
  // water drops: one instance each, stretched along its velocity (reads as water, not balls)
  const UP = V(0, 1, 0), dq = new THREE.Quaternion(), dm = new THREE.Matrix4(), dsc = V(1, 1, 1);
  const drop = (i, p, v, s, stretch = 2.2) => { const sp = v.length(); dq.setFromUnitVectors(UP, sp > 1e-4 ? v.clone().divideScalar(sp) : UP); dm.compose(p, dq, dsc.set(s, s * stretch, s)); P.drops.setMatrixAt(i, dm); };
  const dropOff = (i) => { dm.makeTranslation(0, -60, 0); P.drops.setMatrixAt(i, dm); };
  const cakeAt = (pos, ry, lit) => { const c = P.cake; c.visible = true; c.position.set(...pos); c.rotation.set(0, ry, 0); H.actor(c);
    P.flames.forEach((fl, i) => { const k = typeof lit === "function" ? lit(i) : lit ? 1 : 0; fl.visible = k > 0.02; fl.scale.setScalar(Math.max(0.01, k) * (1 + 0.15 * Math.sin(f * 1.9 + i))); fl.rotation.z = 0.12 * Math.sin(f * 1.3 + i * 2); });
    const n = P.flames.reduce((a, fl) => a + (fl.visible ? 1 : 0), 0); P.cakeLight.intensity = n * 2.2; return c; };
  const hatOn = () => { P.hat.visible = true; };
  const dials = (on) => { if (on) for (const d of P.dials) d.visible = true; };
  const moonAt = (cam, look, d = 430, sx = 0, sy = 0) => { const m = P.moon; m.visible = true; const dir = V(look[0] - cam[0], look[1] - cam[1], look[2] - cam[2]).normalize();
    const right = V(-dir.z, 0, dir.x).normalize(), up = V(0, 1, 0); m.position.set(cam[0], cam[1], cam[2]).addScaledVector(dir, d).addScaledVector(right, sx * d * 0.3).addScaledVector(up, sy * d * 0.55); m.lookAt(V(...cam)); };

  // ============================================================ HOOK
  if (f < 50) { // 1 FRAME 0, a frozen moment in slow motion: night, under the clock tower (11:59). The mailman drops head-first out of the sky, Sam is
    //            mid-faceplant, the baker's fire hands fizzle to smoke; Patch in the middle in his party hat, mouth open; behind him Ava's hand still burns.
    //            Hook text YOU LAUGHED? / YOU LOST. Faces sit between the hook text (top) and the captions (0.645+); the clock tower above Patch.
    const c0 = [X + 13.5, 4.2, -55.5], look = [X + 41, 7.6, -92], u = f / 49;
    H.night([X + 22, 0, -70]); dials(true); S.center = [X + 24, 0, -72]; S.shadowR = 30;
    const fw = V(look[0] - c0[0], 0, look[2] - c0[2]).normalize(), rt = V(-fw.z, 0, fw.x), at = (d, sx) => [c0[0] + fw.x * d + rt.x * sx * 0.299 * d, c0[2] + fw.z * d + rt.z * sx * 0.299 * d];
    const toCam = (p) => Math.atan2(c0[0] - p[0], c0[2] - p[1]);
    const pp = at(14.5, 0); hatOn(); stand(CH.patch, pp[0], pp[1], toCam(pp) + 0.1, { shLX: -1.2, shRX: -1.2, shLZ: 0.12, shRZ: -0.12, elL: -1.9, elR: -1.9, waistX: -0.06, neckX: -0.05, neckY: 0.1 }, "shock", 0);
    const ap = at(19.5, 0.42); stand(CH.ava, ap[0], ap[1], toCam(ap) - 0.35, { shRX: -2.85, shRZ: 0.02, elR: -0.25, shLZ: -0.25, elL: -0.3, neckX: -0.2, neckY: 0.3 }, "worried", 0);
    flame(hand(CH.ava, "R", 0.55), 1.0, 1, "fire", 60);
    const bp = at(19.5, -0.6); stand(CH.baker, bp[0], bp[1], toCam(bp) + 0.45, addPose(palmsUp(1), { neckX: 0.22, neckY: -0.15 }), "shock", 0);
    const kf = 1 - ss(ramp(f, 2, 30)); for (const sd of ["L", "R"]) { const h = hand(CH.baker, sd, 0.3); flame(h, 0.8 * kf, sd === "L" ? 3 : 5, "fire", 30); smoke(h, (f + 6) / 40, 5, sd === "L" ? 1 : 4, 2.6, 0.42); }
    // Sam: his speed died mid-run; he tripped and flies face-first through the air, about to smash down (slow motion), above Ava's head
    // measured: his HEAD is put at a free spot (screen x 0.65, y 0.36: over the town hall steps, under the clock, clear of Patch, Ava and the hook text)
    const sp = at(26, 0.34); placeChar(CH.sam, [sp[0], 0, sp[1]], toCam(sp) - 0.8, { shLX: -2.7, shRX: -2.5, shLZ: -0.25, shRZ: 0.3, elL: -0.15, elR: -0.2, hipLX: 0.35, hipRX: 0.1, knL: 0.45, knR: 0.2, neckX: -0.6 }, "horror", 0);
    CH.sam.root.rotation.order = "YXZ"; CH.sam.root.rotation.x = 1.62 + 0.15 * u; CH.sam.root.updateMatrixWorld(true);
    { const hw = CH.sam.headG.getWorldPosition(V(0, 0, 0)); CH.sam.root.position.add(V(sp[0] - hw.x, 10.5 - 0.8 * u - hw.y, sp[1] - hw.z)); CH.sam.root.updateMatrixWorld(true); }
    // the mailman: upside down, falling (slow-motion gravity); still above the captions at the cut
    const mp = at(31, -0.45), t = f / 30, my = 13.2 - 2.0 * t - 2.2 * t * t;
    placeChar(CH.mailman, [mp[0], my + 2.6, mp[1]], toCam(mp) + Math.PI - 0.5, flail(f * 0.5, 2), "horror"); CH.mailman.root.rotation.order = "YXZ"; CH.mailman.root.rotation.x = Math.PI - 0.25; CH.mailman.root.rotation.z = 0.3 * Math.sin(f * 0.06);
    P.letters.slice(0, 5).forEach((l, i) => { l.visible = true; l.position.set(mp[0] + Math.sin(i * 2.3 + f * 0.03) * (1.6 + i * 0.3), my + 3.2 + i * 0.8 - 0.4 * t, mp[1] + Math.cos(i * 1.7) * 1.2); l.rotation.set(f * 0.07 + i, f * 0.05 + i * 2, f * 0.06); H.actor(l); });
    H.cam([c0[0] + 0.6 * u, c0[1], c0[2] - 1.6 * u], look, 56, [0.8, 16]);
    H.hook([["YOU LAUGHED?", "#ffffff"], ["YOU LOST.", "#ffd84a"]]);
    return S;
  }
  // the night Main St panic: everyone who laughed, powers gone, screaming in the street (dead hands smoking). Spots MEASURED per camera with a
  // projection check (every face + both feet visible, nobody behind Ava/Grandpa, under the captions or the app buttons; off the curb, lamps and
  // each other): PANIC_2 / PANIC_21 = the two high wides, the medium shots get the few spots their side strips allow.
  // shot 2 is the flash-forward, shot 21 the same night later: same people, each list measured for its own camera ([key, dx, z, ry?]; dx null = not in the shot)
  const PANIC_2 = [["x0", 2, -29], ["x1", null], ["x2", -10.5, -21.5], ["x3", -2, -38], ["x4", 6, -43], ["x5", -12, -45.5], ["x6", -11, -10], ["x7", -6.8, -44], ["x8", 1, -13], ["x9", -10, -6]];
  const PANIC_21 = [["x0", 0.5, -29], ["x1", -11, -33], ["x2", -12, -28], ["x3", -2, -38], ["x4", 6, -43], ["x5", -11, -44, 0.2], ["x6", -11, -10], ["x7", -6.8, -44], ["x8", 1, -13], ["x9", -10, -6]];
  const PANIC_22 = [], PANIC_23 = [];
  const PRY = [0.3, -0.5, 0.8, -0.2, 0.5, -0.9, 0.1, 0.6, -0.4, 0.2];
  const panic = (list, smokeOn = true) => list.forEach(([k, dx, z, ry], i) => { const c = CH[k]; if (dx == null) return;
    stand(c, X + dx, z, (ry ?? PRY[i % PRY.length]) + 0.15 * Math.sin(f * 0.05 + i), panicPose(f, i), i % 2 ? "horror" : "shock", i);
    if (smokeOn && i % 3 === 0) smoke(hand(c, "R", 0.3), ((f + i * 7) % 40) / 25, 2, i, 2.5, 0.38); });
  if (f < 82) { // 2 "All 300.": high wide of Main St at night, the whole street panicking, powers gone (smoke from their hands)
    H.night([X - 3, 0, -30]); S.center = [X - 3, 0, -32]; S.shadowR = 32; panic(PANIC_2);
    stand(CH.ava, X - 2.2, -16, 0.35, addPose(POSES.idle(f), { shRX: -0.95, shRZ: -0.15, elR: -1.1, neckX: 0.25 }), "worried", 2); flame(hand(CH.ava, "R", 0.5), 0.9, 2, "fire", 55);
    stand(CH.grandpa, X - 5.8, -17.2, 0.3, addPose(POSES.idle(f), { neckX: -0.3, neckY: -0.4 }), "suspicious", 4);
    H.cam([X + 6 - 0.03 * (f - 50), 17 - 0.04 * (f - 50), 16], [X - 4, 1.5, -26], 52, [0, 10]);
    return S;
  }
  if (f < 109) { // 3a "But what broke loose": the lake at night, two eyes glowing just above the water, rings spreading
    H.night([X - 96, 0, -140], 120); S.center = [X - 100, 0, -160]; S.shadowR = 40; const t = f - 82;
    const cam = [X - 89 - 0.03 * t, 2.4, -143 - 0.04 * t], look = [X - 100, 2.2, -175];   // on the shore east of the dock (dock out of frame)
    const mo = P.monster; mo.visible = true; mo.scale.setScalar(1); mo.position.set(X - 100, -37.3 + 0.25 * ss(ramp(t, 0, 26)), -178); mo.rotation.set(0, 0.08, 0);
    const open = ss(ramp(t, 4, 10)); P.eyes.forEach((e) => { e.scale.set(1.12, 0.82 * Math.max(0.08, open), 0.5); });
    P.rings.forEach((r, i) => { const k = ((t + i * 9) % 30) / 30; r.visible = true; r.position.set(X - 100, 0.2, -170.5); r.scale.set(5 + 9 * k, 5 + 9 * k, 1); r.material.opacity = 0.55 * (1 - k); });
    moonAt(cam, look, 430, -0.22, 0.62); S.rim = 1.4; S.rimFrom = [0, 25, -60]; lakeNight(); light(V(X - 100, 9, -170), 30, 0x7f9fe0, 16); /* on the eyes only: the near water stays dark */
    H.cam(cam, look, 48, [0, 10]);
    return S;
  }
  if (f < 151) { // 3b "before 12?": the town hall clock at night, 11:59, the full moon right behind the tower, pushing in
    H.night([X + 30, 0, -78], 150); dials(true); S.center = [X + 38, 0, -84]; S.shadowR = 30; const k = ss((f - 109) / 41);
    const cam = [lerp(X + 23, X + 26, k), lerp(6.0, 7.5, k), lerp(-64, -68, k)], look = [X + 41.5, 19.0, -93];
    moonAt(cam, look, 430, 0.16, 0.14);
    H.cam(cam, look, 44, [0, 10]);
    return S;
  }
  // ============================================================ DAY: everyone gets a power at 13
  if (f < 203) { // 4 "In my town, everyone gets": the mailman flies his route over Main St, Sam's speed streak down the road
    H.day([40, 60, 30], false); S.center = [X, 0, -10]; S.shadowR = 40; const t = (f - 151) / 30, u = (f - 151) / 51;
    const mx = X - 3.2 + 1.6 * u, mz = -38 + 30 * u, my = 13.5 - 3.0 * u + 0.25 * Math.sin(f * 0.2);   // he flies his route toward us, over the street
    placeChar(CH.mailman, [mx, my, mz], 0.06, { shRX: -2.95, shRZ: 0.05, elR: -0.05, shLX: 0.35, shLZ: -0.15, elL: -0.1, hipLX: 0.05, hipRX: -0.08, knL: 0.15, knR: 0.25, neckX: -1.0 }, "grin", blk(4));
    CH.mailman.root.rotation.order = "YXZ"; CH.mailman.root.rotation.x = 1.35; CH.mailman.root.position.y += 2.4;
    P.letters.slice(0, 4).forEach((l, i) => { l.visible = true; l.position.set(mx + Math.sin(i * 2.1 + f * 0.1) * 0.9, my + 1.2 + Math.cos(i * 1.3 + f * 0.13) * 0.6, mz - 5.5 - i * 1.6); l.rotation.set(f * 0.2 + i, f * 0.15 + i, 0.3 * i); H.actor(l); });
    const sz = -92 + 78 * u; stand(CH.sam, X - 1.0, sz, 0, addPose(POSES.walk(f * 0.9, 1.7), { waistX: 0.25, neckX: -0.15 }), "grin", 3);
    const st = P.streak; st.visible = true; st.position.copy(CH.sam.root.position); st.rotation.set(0, 0, 0);
    H.cam([X + 12.5, 4.4, 26], [X + 0.5, 8.0, -14], 54, [0, 10]);
    return S;
  }
  if (f < 250) { // 5 "a superpower at 13.": the baker's fire hands outside the bakery
    H.day([40, 60, 30], false); S.center = [X - 14, 0, -6]; S.shadowR = 18; const t = f - 203;
    stand(CH.baker, X - 15.4, -6.2, Math.PI / 2 - 0.25, addPose(palmsUp(1), { neckX: 0.18, waistX: -0.03 }), "grin", 5);
    for (const sd of ["L", "R"]) flame(hand(CH.baker, sd, 0.3), 1 + 0.08 * Math.sin(f * 0.5), sd === "L" ? 2 : 7, "fire", 0);
    H.cam([X - 4.6 - 0.02 * t, 5.4, -1.6], [X - 15.8, 5.4, -6.4], 50, [0.9, 14]);
    return S;
  }
  // ============================================================ THE PARTY (fountain plaza, sunset)
  // the table sits east of Patch (its west end at FX-1.1): the cake (CK) is in front of him, Grandpa's feet + the hand-hold stay clear of it
  const PP = [FX, FZ + 15.4], AV = [FX - 4.3, FZ + 15.6], GP = [FX - 2.6, FZ + 12.6], TB = [FX + 1.8, FZ + 17.9], CK = [FX, FZ + 17.9];
  const party = () => { H.sunset([FX, 0, FZ + 14]); S.center = [FX - 1, 0, FZ + 16]; S.shadowR = 22;
    const tb = P.table; tb.visible = true; tb.position.set(TB[0], gY(TB[0] - 2.5, TB[1] + 1.3), TB[1]); tb.rotation.set(0, 0, 0); H.actor(tb); return tb.position.y + P.TOPY; };
  if (f < 298) { // 6 "Last night was my birthday.": Patch, Ava + Grandpa at the cake (13 candles lit), the fountain behind
    const top = party(), t = f - 250; cakeAt([CK[0], top, CK[1]], 0, true); hatOn();
    stand(CH.patch, PP[0], PP[1], 0, addPose(POSES.idle(f), { neckX: 0.05 }), "smile", 2);
    stand(CH.ava, AV[0], AV[1], 0.3, POSES.idle(f + 20), "smile", 5); stand(CH.grandpa, GP[0], GP[1], 0.12, POSES.idle(f + 40), "smile", 8);
    H.cam([FX + 1.2, 6.4, FZ + 36.5 - 0.03 * t], [FX - 1.0, 4.0, FZ + 15], 54, [0.8, 20]);
    return S;
  }
  if (f < 352) { // 7 "I blew out the candles... nothing.": he blows, the candles go out, smoke. Nothing happens.
    const top = party(), t = f - 298, lean = ss(ramp(t, 2, 8)) * (1 - ss(ramp(t, 22, 30)));
    cakeAt([CK[0], top, CK[1]], 0, (i) => 1 - ss(ramp(t, 8 + i * 0.6, 11 + i * 0.6))); hatOn();
    for (let i = 0; i < 13; i += 2) { const w = P.wicks[i]; smoke(V(CK[0] + w[0], top + w[1], CK[1] + w[2]), (t - 12 - i * 0.6) / 30, 1, i, 2.0, 0.16); }
    const look = t > 30 ? ss(ramp(t, 30, 38)) : 0;
    stand(CH.patch, PP[0], PP[1], 0, addPose(addPose(POSES.idle(f), { waistX: 0.3 * lean, neckX: 0.18 * lean, shLX: 0.25 * lean, shRX: 0.25 * lean }), look ? { shLX: -0.6 * look, shRX: -0.6 * look, elL: -0.9 * look, elR: -0.9 * look, shLZ: 0.1 * look, shRZ: -0.1 * look, neckX: 0.32 * look } : {}),
      t < 22 ? "smile" : t < 36 ? "shock" : "worried", t < 22 ? 0 : 3, t >= 3 && t < 17 ? "O" : null);
    if (t >= 3 && t < 17) CH.patch.setFace("smile", 1, "O");   // eyes shut while he blows
    stand(CH.grandpa, GP[0], GP[1], 0.12, addPose(POSES.idle(f + 40), { neckX: 0.15 }), "smile", 8);
    H.cam([FX + 0.3, 5.4, FZ + 27.8], [FX, 3.9, FZ + 16.4], 50, [0.9, 12]);
    return S;
  }
  if (f < 412) { // 8 "No fire. No flying. Nothing.": he tries to shoot fire, then to fly. Nothing. Ava + Grandpa watch (never laughing).
    const top = party(), t = f - 352; cakeAt([CK[0], top, CK[1]], 0, false); hatOn();
    let pose, face = "angry", lift = 0;
    if (t < 20) { const k = ss(ramp(t, 2, 7)), j = 0.04 * Math.sin(f * 3.1); pose = { shLX: -2.55 * k + j, shRX: -2.55 * k - j, shLZ: -0.3 * k, shRZ: 0.3 * k, elL: -0.08, elR: -0.08, waistX: -0.06 * k, neckX: -0.25 * k, knL: 0.15 * k, knR: 0.15 * k }; }
    else if (t < 42) { const u = t - 20, crouch = u < 5 ? ss(u / 5) : u > 18 ? ss((u - 18) / 4) * (1 - ss((u - 20) / 2)) : 0, hop = u >= 5 && u <= 17 ? Math.sin(Math.PI * (u - 5) / 12) : 0;
      lift = 1.5 * hop; pose = { shRX: -2.95, shRZ: 0.05, elR: -0.05, shLX: 0.4, shLZ: -0.25, elL: -0.15, hipLX: -0.9 * crouch, hipRX: -0.9 * crouch, knL: 1.4 * crouch + 0.25 * hop, knR: 1.4 * crouch + 0.6 * hop, anL: -0.5 * crouch, anR: -0.5 * crouch, waistX: 0.25 * crouch, neckX: -0.35 * hop };
      face = hop > 0.2 ? "angry" : "worried"; }
    else { const k = ss(ramp(t, 42, 50)); pose = addPose(POSES.idle(f), { shLZ: 0.08 * k, shRZ: -0.08 * k, waistX: 0.12 * k, neckX: 0.32 * k }); face = "sad"; }
    stand(CH.patch, PP[0], PP[1], 0, pose, face, 1, null, lift);
    stand(CH.ava, AV[0], AV[1], 0.35, addPose(POSES.idle(f + 20), { neckY: 0.25 }), "worried", 5); stand(CH.grandpa, GP[0], GP[1], 0.12, addPose(POSES.idle(f + 40), { neckX: 0.05 }), "sad", 8);
    H.cam([FX - 3.1, 5.6, FZ + 32.0], [FX - 2.0, 4.6, FZ + 14.8], 54, [0.8, 17]);
    return S;
  }
  // the crowd (south of the table, all facing Patch). Spots MEASURED with a projection check for both crowd cameras: every face and both feet
  // visible (high camera, so the far rows stand above the near heads), nobody cut by the frame, under the captions or the app buttons,
  // off the cross street's curb (dz 32 / 40), 3+ apart. Shot 10 keeps 3 of shot 9's spots (the same people, the same places).
  const CROWD = [["sam", 0.2, 23.5, 2], ["x0", 4.6, 47, 1], ["x1", -6, 50.5, 2], ["x2", -0.5, 48.5, 0], ["x3", 8.5, 48.5, 1], ["x4", 2, 44.5, 2], ["x5", -2.5, 26, 0],
    ["x6", 3, 25.5, 0], ["x7", -2.5, 43, 2], ["x8", -8.5, 48, 2]];
  const CROWD10 = [["sam", 0.2, 23.5, 2], ["x0", 4.6, 47, 1]];
  const crowd = (list) => list.forEach(([k, dx, dz, v], i) => stand(CH[k], FX + dx, FZ + dz, Math.atan2(PP[0] - FX - dx, PP[1] - FZ - dz), laughPose(f, i, v), "laugh", i));
  if (f < 465) { // 9 "And the whole town laughed at me.": over Patch's head, the whole crowd laughing and pointing at him
    party(); crowd(CROWD); const t = f - 412;
    H.cam([FX + 0.2, 13 - 0.01 * t, FZ + 12 + 0.02 * t], [FX + 0.2, 0.8, FZ + 30], 56, [0, 10]);
    return S;
  }
  if (f < 517) { // 10 "All 300 of them.": Sam laughs loudest
    party(); crowd(CROWD10); const t = f - 465;
    H.cam([FX + 0.6, 5.6, FZ + 14.6 + 0.03 * t], [FX + 0.3, 4.6, FZ + 23.4], 50, [0.8, 9]);
    return S;
  }
  if (f < 565) { // 11 "Everyone except 2.": Patch, the hat drooping; Ava + Grandpa NOT laughing
    const top = party(), t = f - 517; cakeAt([CK[0], top, CK[1]], 0, false); hatOn();
    stand(CH.patch, PP[0], PP[1], 0, addPose(POSES.idle(f), { waistX: 0.1, neckX: 0.3, shLZ: 0.08, shRZ: -0.08 }), "sad", 1);
    stand(CH.ava, AV[0], AV[1], 0.4, addPose(POSES.idle(f + 20), { neckY: 0.3, neckX: 0.05 }), "worried", 5); stand(CH.grandpa, GP[0], GP[1], 0.15, addPose(POSES.idle(f + 40), {}), "sad", 8);
    H.cam([FX - 1.6, 8.0 - 0.02 * t, FZ + 33 - 0.04 * t], [FX - 1.9, 3.9, FZ + 14.6], 50, [0.8, 18]);
    return S;
  }
  if (f < 601) { // 12 "Grandpa... and Ava.": the two who didn't laugh, one each
    const top = party(); cakeAt([CK[0], top, CK[1]], 0, false); hatOn();
    if (f < 579) { stand(CH.grandpa, GP[0], GP[1], 0.15, addPose(POSES.idle(f + 40), { neckY: 0.2 }), "sad", 8); H.cam([GP[0] + 0.8, 5.6, GP[1] + 8.2], [GP[0], 5.0, GP[1]], 48, [0.9, 8]); }
    else { stand(CH.ava, AV[0], AV[1], 0.4, addPose(POSES.idle(f + 20), { neckY: 0.35 }), "worried", 5); H.cam([FX - 4.4, 5.3, FZ + 24.2], [FX - 3.7, 4.7, FZ + 15.6], 48, [0.9, 8.6]); }
    return S;
  }
  if (f < 649) { // 13 "Ava held my hand.": she steps in beside him and takes his hand (from the south-west, so the table never hides the hands)
    const top = party(), t = f - 601, k = ss(ramp(t, 2, 14)); cakeAt([CK[0], top, CK[1]], 0, false); hatOn();
    const HA = 0.22, HB = 0.3, pP = (kk, ff) => addPose(POSES.idle(ff), { shLZ: -HA * kk, shLX: -0.1 * kk, neckY: -0.4 * kk, neckX: 0.15 }), aP = (kk, ff) => addPose(POSES.idle(ff + 20), { shRZ: HB * kk, shRX: -0.12 * kk, elR: -0.1, neckY: 0.4 });
    if (P.HX === undefined) { // measured once at the full pose: where Ava must stand so her right hand meets Patch's left hand (never by eye)
      stand(CH.patch, PP[0], PP[1], -0.12, pP(1, 0), "sad", 1); stand(CH.ava, AV[0], AV[1], 0.45, aP(1, 0), "worried", 5);
      const hp = hand(CH.patch, "L", 0.3), ha = hand(CH.ava, "R", 0.3); P.HX = AV[0] + (hp.x - ha.x) + 0.1; P.HZ = AV[1] + (hp.z - ha.z);
      console.log("HANDHOLD patchL", hp.toArray().map((v) => v.toFixed(2)).join(","), "avaR", ha.toArray().map((v) => v.toFixed(2)).join(","), "avaAt", (P.HX - FX).toFixed(2), (P.HZ - FZ).toFixed(2)); }
    stand(CH.patch, PP[0], PP[1], -0.12 * k, pP(k, f), "sad", 1);
    stand(CH.ava, lerp(AV[0] - 0.4, P.HX, k), lerp(AV[1], P.HZ, k), 0.35 + 0.1 * k, aP(k, f), "worried", 5);
    // from the south: the joined hands (FX-2, y 2.1) are west of the table's end (FX-1.1), so nothing hides them; both whole in frame, hands above the captions
    H.cam([FX - 3.6, 6.8 - 0.01 * t, FZ + 29.5 - 0.02 * t], [FX - 1.9, 3.2, FZ + 15.6], 58, [0.8, 14]);
    return S;
  }
  if (f < 711) { // 14 "Grandpa just stared at the clock tower.": PLANT: he looks east, at the clock
    const top = party(), t = f - 649, k = ss(ramp(t, 4, 18)); cakeAt([CK[0], top, CK[1]], 0, false);
    // he turns from the party to the east, where the clock tower stands, and looks up at it; the camera waits on that side (eyeline into shot 15)
    stand(CH.grandpa, GP[0], GP[1], 0.15 + 1.2 * k, addPose(POSES.idle(f + 40), { neckX: -0.3 * k, neckY: 0.22 * k }), "suspicious", 8);
    H.cam([GP[0] + 8.6, 4.3, GP[1] + 3.4], [GP[0], 5.0, GP[1]], 46, [0.9, 9]);
    return S;
  }
  if (f < 800) { // 15 "It's been stuck at 11:59 for 60 years.": the clock tower at sunset, pushing in
    H.sunset([X + 30, 0, -70]); S.center = [X + 40, 0, -90]; S.shadowR = 30; const t = (f - 711) / 88, k = ss(t);
    H.cam([lerp(X + 13.5, X + 22, k), lerp(4.0, 7.5, k), lerp(-58, -68, k)], [X + 41.5, 19.5, -93], 46, [0, 10]);
    return S;
  }
  // ============================================================ THAT NIGHT
  if (f < 852) { // 16 "That night, one by one, everyone who": the street of houses, powers going out one by one
    H.night([X - 12, 0, -115]); S.center = [X - 13, 0, -116]; S.shadowR = 34; const t = f - 800;
    const E = [["x3", -13.0, -96, 0.15, "fire", 28], ["x7", -12.2, -108, 0.2, "lev", 36], ["x5", -10, -121, 0.2, "ice", 44], ["x9", -12.5, -133, 0.3, "zap", 50]];
    E.forEach(([k, dx, z, ry, kind, off], i) => { const c = CH[k], on = 1 - ss(ramp(t, off, off + 4)), after = t > off + 2;
      if (kind === "lev") { const drop = ss(ramp(t, off, off + 6)); stand(c, X + dx, z, ry, addPose(POSES.idle(f + i * 9), after ? { shLZ: -0.6, shRZ: 0.6, elL: -0.4, elR: -0.4 } : { shLZ: -0.4, shRZ: 0.4 }), after ? "shock" : "smile", i, null, 1.8 * (1 - drop));
        if (on > 0.05) { const l = P.lev; l.visible = true; l.position.set(X + dx, gY(X + dx, z) + 0.25, z); l.scale.setScalar(on); light(V(X + dx, 2, z), 30 * on, 0x6fc8ff); } }
      else { stand(c, X + dx, z, ry, addPose(palmsUp(1), after ? { neckX: 0.3 } : {}), after ? "shock" : "smile", i);
        for (const sd of ["L", "R"]) { const h = hand(c, sd, 0.3); flame(h, on, i * 3 + (sd === "L" ? 1 : 2), kind, sd === "R" ? 26 : 0); if (after) smoke(h, (t - off) / 22, 2, i, 2.6, 0.32); } } });
    H.cam([X - 7.4, 6.4, -76], [X - 22, 5.0, -150], 48, [0, 10]);
    return S;
  }
  if (f < 904) { // 17 "laughed... lost their power.": PLANT: in his room Patch sneezes, the birthday candles relight by themselves. He doesn't see.
    H.bedroom(); const t = f - 852;
    const ny = gY(RX + 4.3, -11.0); cakeAt([RX + 4.3, ny, -11.0], 0.5, (i) => ss(ramp(t, 17 + (i % 5) * 0.5, 19 + (i % 5) * 0.5)));
    light(V(RX + 5.0, ny + 3.0, -10.2), 40, 0xffc27a, 9);   // the nightstand lamp's warm light on the cake
    const pre = t < 14 ? ss(ramp(t, 4, 13)) : 0, hit = t >= 14 && t < 22 ? 1 - ss(ramp(t, 16, 22)) : 0;
    // sitting up in bed on the nightstand side (the bed is wide: x RX+5.9..13.1); his back to the cake, so he never sees it relight
    placeChar(CH.patch, [RX + 8.0, 0.35, -9.6], 0, addPose(A.bedSit, { neckX: -0.25 * pre + 0.45 * hit, waistX: -0.12 * pre + 0.3 * hit, shLX: -0.55 * pre, shRX: -0.55 * pre, elL: -0.9 * pre, elR: -0.9 * pre }),
      t < 13 ? "worried" : t < 24 ? "sleep" : "sad", 0, t >= 13 && t < 18 ? "O" : null);
    light(V(RX + 10.5, 8.5, -3.5), 26, 0xffd9a8, 16);
    H.cam([RX + 11.5, 6.2, 0.5], [RX + 6.2, 3.0, -10.4], 50, [0.9, 11]);
    return S;
  }
  if (f < 964) { // 18 "The mailman fell out of the sky.": he drops out of the night sky (the camera tilts down with him) into the fountain: SPLASH, letters everywhere
    H.night([FX, 0, FZ + 6]); S.center = [FX, 0, FZ + 3]; S.shadowR = 24; const t = f - 904, hit = 31;
    // lands sitting in the basin (floor 0.95: bedSit root = 0.95 - 1.65 = -0.7), legs along the ring, clear of the rim (r 5.4) and the column
    const MX = FX - 1.8, MZ = FZ + 3.0, MRY = 1.2, WY = 1.15; let my;
    if (t < hit) { const tt = t / 30; my = 15.3 - 15 * tt * tt;   // real gravity (g = 30 = the physics add-on's)
      placeChar(CH.mailman, [MX, my, MZ], MRY, addPose(flail(f, 1), { hipLX: -1.1, hipRX: -1.0, knL: 0.9, knR: 0.8 }), "horror"); }
    else { const u = t - hit, b = Math.exp(-u * 0.3) * Math.abs(Math.sin(u * 0.5)) * 0.3; my = -0.7 + b;
      placeChar(CH.mailman, [MX, my, MZ], MRY, addPose(A.bedSit, { shLZ: -0.5, shRZ: 0.5, elL: -0.3, elR: -0.3, neckX: 0.1, neckY: 0.3 }), u < 10 ? "shock" : "worried", blk(3)); }
    // the SPLASH bursts on the impact frame itself (no delay): most drops are already in the air when he hits the water
    P.drops.visible = true; for (let i = 0; i < 520; i++) { const u = (t - hit + 3) / 30 - rnd(i, 3) * 0.08;
      if (i >= 170 || u <= 0) { dropOff(i); continue; }
      const a = rnd(i) * Math.PI * 2, v = 2.5 + rnd(i, 1) * 5.5, up = 8 + rnd(i, 2) * 10, y = 1.3 + up * u - 15 * u * u;
      if (y < WY) { dropOff(i); continue; }
      drop(i, V(MX + Math.cos(a) * (1.1 + v * u), y, MZ + Math.sin(a) * (1.1 + v * u)), V(Math.cos(a) * v, up - 30 * u, Math.sin(a) * v), 0.6 + rnd(i, 4) * 0.8); }
    P.drops.instanceMatrix.needsUpdate = true;
    if (t >= hit) { smoke(V(MX, WY - 0.2, MZ), (t - hit) / 22, 6, 2, 2.4, 0.95, "#eaf6ff", 0.5);
      P.rings.slice(0, 2).forEach((r, i) => { const k = Math.min(1, (t - hit - i * 6) / 22); r.visible = k > 0; r.position.set(MX, WY + 0.03, MZ); r.scale.set(0.5 + 2.0 * k, 0.5 + 2.0 * k, 1); r.material.opacity = 0.6 * (1 - k); }); }
    P.letters.forEach((l, i) => { l.visible = true; H.actor(l);
      // falling: the letters trail ABOVE his head (paper falls slower than a mailman), never through him
      if (t < hit) { l.position.set(MX + Math.sin(i * 2.1 + f * 0.08) * 1.8, my + 6.2 + i * 0.32 + Math.cos(i * 1.3 + f * 0.05) * 0.4, MZ + Math.cos(i * 2.7) * 1.6); l.rotation.set(f * 0.15 + i, f * 0.1 + i * 2, f * 0.12 + i); return; }
      // burst up, then flutter down (paper: slow fall), away from the column, and land flat on the plaza OUTSIDE the rim (r 6.5+, measured)
      const a = 0.3 + i * 0.42, ca = Math.cos(a), sa = Math.sin(a), bm = (MX - FX) * ca + (MZ - FZ) * sa, dl = -bm + Math.sqrt(bm * bm - ((MX - FX) ** 2 + (MZ - FZ) ** 2) + 6.5 * 6.5) + 0.3 + rnd(i, 6) * 1.4;
      const up = 7 + rnd(i, 7) * 4, gl = gY(MX + ca * dl, MZ + sa * dl), ul = (up + Math.sqrt(up * up + 24 * Math.max(0, 2.2 - gl))) / 12, v = (dl - 0.8) / ul;
      const path = (uu) => [MX + ca * (0.8 + v * uu), 2.2 + up * uu - 6 * uu * uu, MZ + sa * (0.8 + v * uu)];
      const u = (t - hit) / 30;
      if (u < ul) { l.position.set(...path(u)); l.rotation.set(f * 0.15 + i, f * 0.1 + i * 2, f * 0.12 + i); }
      else { const p = path(ul); l.position.set(p[0], gY(p[0], p[2]) + 0.016, p[2]); l.rotation.set(0, i * 1.3, 0); } });
    H.cam([FX + 1.0, 6.4, FZ + 17], [MX + 0.6, Math.max(3.8, my + 3.2), MZ], 54, [0.8, 14]);
    return S;
  }
  if (f < 1021) { // 19 "Sam ran face-first into a wall.": his speed dies mid-run; SMACK into the town hall wall, then he topples back flat (physics add-on)
    H.night([X + 22, 0, -90]); dials(true); S.center = [X + 24, 0, -92]; S.shadowR = 26; const t = f - 964, hit = 30;
    const z = -95, wx = X + 28.3, gy = gY(wx - 2.5, z), xs = t < hit ? wx - (hit - t) * 0.55 : wx;
    if (P.samWall === undefined) { // measured once: the wall's face on his run line (a ray along +x at chest height), so no stride reaches through it
      if (!P.skip) gY(wx, z); const rc = new THREE.Raycaster(V(wx - 6, 3, z), V(1, 0, 0), 0, 20), mine = (o) => { for (let q = o; q; q = q.parent) if (P.skip.has(q)) return true; return false; };
      const h = rc.intersectObject(A.scene, true).find((i) => i.object.isMesh && i.object.visible && !mine(i.object)); P.samWall = h ? h.point.x : wx + 0.7; }
    if (t < hit) { const x = xs; stand(CH.sam, x, z, Math.PI / 2, addPose(POSES.walk(f * 0.85, 1.6), { waistX: 0.22, neckX: -0.12 }), t < 22 ? "grin" : "shock", 2); stepFix(CH.sam);
      { CH.sam.root.updateMatrixWorld(true); const over = new THREE.Box3().setFromObject(CH.sam.root).max.x - (P.samWall - 0.03); if (over > 0) { CH.sam.root.position.x -= over; CH.sam.root.updateMatrixWorld(true); } }
      if (t < 22) { const st = P.streak; st.visible = true; st.position.set(x, gY(x, z), z); st.rotation.set(0, Math.PI / 2, 0); st.scale.set(1, 1, 1 - ss(ramp(t, 16, 22)) * 0.9); } }
    else { const u = t - hit;   // squashed flat against the wall for 3 frames, then a stiff fall on his back (real physics), dizzy stars over his head
      stand(CH.sam, wx, z, Math.PI / 2, { shLZ: -0.35, shRZ: 0.35, elL: -0.3, elR: -0.3, neckX: -0.1 }, u < 4 ? "horror" : "worried", 2);
      if (u < 3) CH.sam.root.scale.set(1, 1, 0.86);
      else { S.physics = { id: "samwall", ground: gy, bodies: [{ obj: CH.sam.root, mass: 5, size: A.CHAR_BOX, vel: [-1.6, 0.6, 0], spin: [0, 0, 2.6], bounce: 0.04, friction: 0.9 }] }; S.pt = (u - 3) / 30; }
      if (u >= 14) S.ov.push(() => { const hp = CH.sam.headG.getWorldPosition(V(0, 0, 0)); P.stars.forEach((s2, i) => { s2.visible = true; const a = f * 0.35 + (i * Math.PI * 2) / 3;
        s2.position.set(hp.x + Math.cos(a) * 1.1, hp.y + 1.4 + 0.15 * Math.sin(a * 2), hp.z + Math.sin(a) * 1.1); s2.rotation.set(0, 0.4, 0); }); }); }
    const shk = t >= hit && t < hit + 6 ? 0.14 * Math.sin((t - hit) * 3.1) * (1 - (t - hit) / 6) : 0;   // the camera tracks him from the side, stops at the wall, shakes on the hit
    const back = t >= hit ? 2.6 * ss(ramp(t, hit + 4, hit + 20)) : 0;
    H.cam([xs - 1.6 - back, 4.4 + shk, -81], [xs + 0.6 - back, 3.6 + shk, -95], 50, [0.8, 14]);
    return S;
  }
  if (f < 1072) { // 20 "The baker's fire went out.": his fire hands sputter and die; smoke
    H.night([X - 14, 0, -6]); S.center = [X - 14, 0, -6]; S.shadowR = 18; const t = f - 1021, on = 1 - ss(ramp(t, 24, 34));
    stand(CH.baker, X - 15.4, -6.2, Math.PI / 2 - 0.25, addPose(palmsUp(1), { neckX: 0.25 }), t < 26 ? "smile" : t < 36 ? "shock" : "sad", 5);
    for (const sd of ["L", "R"]) { const h = hand(CH.baker, sd, 0.3); flame(h, on * (1 + (t > 18 ? 0.25 * Math.sin(f * 2.7) : 0)), sd === "L" ? 2 : 7, "fire", 34); if (t > 28) smoke(h, (t - 28) / 20, 3, sd === "L" ? 1 : 3, 3.0, 0.4); }
    H.cam([X - 4.8, 5.2, -1.3], [X - 15.6, 4.6, -6.4], 50, [0.9, 12]);
    return S;
  }
  if (f < 1156) { // 21 "The whole town screamed, 'Who stole our powers?!'": Main St panic; Ava + Grandpa calm in front
    H.night([X - 3, 0, -26]); S.center = [X - 3, 0, -28]; S.shadowR = 34; panic(PANIC_21); const t = f - 1072;
    stand(CH.ava, X - 2.2, -16, 0.35, addPose(POSES.idle(f), { shRX: -0.95, shRZ: -0.15, elR: -1.1, neckX: 0.2, neckY: -0.3 }), "worried", 2); flame(hand(CH.ava, "R", 0.5), 0.9, 2, "fire", 55);
    stand(CH.grandpa, X - 5.8, -17.2, 0.3, addPose(POSES.idle(f), { neckY: -0.3 }), "suspicious", 4);
    // a slow crane down over the screaming street: Ava + Grandpa still in the middle of it (her flame the only light that is a power)
    H.cam([X - 1, 15 - 0.025 * t, 6 - 0.035 * t], [X - 4, 1.6, -24], 56, [0, 10]);
    return S;
  }
  if (f < 1229) { // 22 "Only 2 people in town still had theirs.": Ava's flame still burns
    H.night([X - 3, 0, -18]); S.center = [X - 3, 0, -18]; S.shadowR = 20; panic(PANIC_22, false); const t = f - 1156;
    stand(CH.ava, X - 2.2, -16, 0.35, addPose(POSES.idle(f), { shRX: -1.05, shRZ: -0.15, elR: -1.15, neckX: 0.3, neckY: -0.1 }), "worried", 2); flame(hand(CH.ava, "R", 0.5), 1.0, 2, "fire", 70);
    H.cam([X + 1.4, 5.0, -7.4 - 0.015 * t], [X - 2.2, 4.4, -16], 50, [0.9, 9.5]);
    return S;
  }
  if (f < 1284) { // 23 "The only 2 who didn't laugh.": Ava + Grandpa, calm, her flame lighting both
    H.night([X - 3, 0, -18]); S.center = [X - 4, 0, -18]; S.shadowR = 20; panic(PANIC_23, false);
    stand(CH.ava, X - 2.2, -16, 0.35, addPose(POSES.idle(f), { shRX: -1.05, shRZ: -0.15, elR: -1.15, neckX: 0.15, neckY: -0.4 }), "worried", 2); flame(hand(CH.ava, "R", 0.5), 1.0, 2, "fire", 70);
    stand(CH.grandpa, X - 5.8, -17.2, 0.3, addPose(POSES.idle(f + 30), { neckY: 0.35 }), "suspicious", 4);
    H.cam([X + 1.95, 5.43, -1.69], [X - 3.53, 4.4, -16.77], 50, [0.9, 15]);   // pulled back + shifted: both whole, her flame inside the frame (clear of the app buttons)
    return S;
  }
  if (f < 1352) { // 24 "Then the clock tower... started ticking.": the dial, close; the second hand moves for the first time
    H.night([X + 40, 0, -82], 150); dials(true); S.center = [X + 42, 0, -90]; S.shadowR = 30; const t = f - 1284;
    const sh = P.second; sh.visible = true; const ticks = f < 1312 ? 0 : 1 + Math.floor((f - 1312) / 30), u = f < 1312 ? 99 : (f - 1312) % 30, over = u < 4 ? 0.05 * Math.sin(u * 1.6) * (1 - u / 4) : 0;
    sh.rotation.set(0, 0, -(ticks * Math.PI) / 30 - over);
    H.cam([X + 42, 19.9, -84.2 + 0.02 * t], [X + 42, 19.6, -92.9], 50, [0, 10]);
    return S;
  }
  if (f < 1406) { // 25 'Grandpa whispered, "Not again."': he hears the clock, then turns toward the lake
    H.night([X - 5, 0, -18]); S.center = [X - 6, 0, -17]; S.shadowR = 18; const t = f - 1352, k = ss(ramp(t, 14, 26));
    stand(CH.grandpa, X - 5.8, -17.2, Math.PI, addPose(POSES.idle(f + 30), { neckY: lerp(-0.55, 0.5, k), neckX: lerp(-0.35, -0.02, k) }), k < 0.5 ? "suspicious" : "worried", 4, f >= 1383 && f <= 1398 ? talk(f) : null);
    const g0 = [X - 5.8, -17.2], dir = [-0.52, -0.854]; H.cam([g0[0] + dir[0] * 10.6, 5.3, g0[1] + dir[1] * 10.6], [g0[0], 4.1, g0[1]], 50, [0.9, 10.6]);   // face above the captions
    return S;
  }
  // 26 "And something huge broke out of the lake.": the lake bulges, explodes; a giant silhouette with glowing eyes rises in the spray. End card in the last second
  //    (its eyes end at mid-frame, under the card). Camera on the shore east of the dock (dock out of frame).
  H.night([X - 96, 0, -140], 120); S.center = [X - 100, 0, -165]; S.shadowR = 50; const t = f - 1406, burst = 26;
  const cam = [X - 92, 3.0, -137], look = [X - 100, 15.5, -182];
  const mo = P.monster, up = ss(ramp(t, burst, burst + 40)); mo.visible = true; mo.scale.setScalar(1); mo.position.set(X - 100, lerp(-46, -23.6, up) + (t < burst ? 0.6 * ss(t / burst) : 0), -182); mo.rotation.set(0, 0.06, 0);
  const open = ss(ramp(t, burst + 10, burst + 16)); P.eyes.forEach((e) => e.scale.set(1.12, 0.82 * Math.max(0.06, open), 0.5));
  P.drops.visible = true; for (let i = 0; i < 520; i++) { const u = (t - burst) / 30 - rnd(i, 3) * 0.35;
    if (u > 0) { const a = Math.PI * (0.92 + 1.16 * rnd(i)), r0 = 6 + rnd(i, 1) * 10, vy = 18 + rnd(i, 2) * 34, vh = 2 + rnd(i, 4) * 9, y = 0.2 + vy * u - 15 * u * u;
      if (y < 0.15) { dropOff(i); continue; }
      drop(i, V(X - 100 + Math.cos(a) * (r0 + vh * u), y, -182 + Math.sin(a) * (r0 + vh * u) * 0.8), V(Math.cos(a) * vh, vy - 30 * u, Math.sin(a) * vh * 0.8), 0.7 + rnd(i, 5) * 1.6, 2.4); }
    else if (t > 6 && i < 60) { const a = rnd(i) * Math.PI * 2, r = 3 + rnd(i, 1) * 10, k = ((t + i * 3) % 12) / 12;   // the bulge: water boiling before the burst
      drop(i, V(X - 100 + Math.cos(a) * r, 0.2 + k * 1.2, -182 + Math.sin(a) * r * 0.8), V(0, 1, 0), 0.6 + rnd(i, 5), 1.4); }
    else dropOff(i); }
  P.drops.instanceMatrix.needsUpdate = true;
  P.rings.forEach((r, i) => { const k = ((t + i * 7) % 28) / 28; r.visible = t > 4; r.position.set(X - 100, 0.2, -178); r.scale.set(8 + 22 * k, 8 + 22 * k, 1); r.material.opacity = 0.6 * (1 - k); });
  moonAt(cam, look, 430, -0.3, 0.7); S.rim = 2.2; S.rimFrom = [0, 30, -80]; lakeNight(); light(V(X - 100, 22, -164), 60 * up, 0x7f9fe0, 26); /* on the monster, not the near water */
  H.cam([cam[0], cam[1] - 0.004 * t, cam[2] + 0.02 * t], look, 56, [0, 10]);
  if (f >= END - 30) H.card("PART 2", "WHAT IS IT?", END - 30);
  return S;
}

function lookCheck(f, A) { // 2000-2004: the new looks for the owner's OK (turnarounds)
  const { CH, POSES, addPose, placeChar } = A, SX = A.SX, S = { look: "day", ov: [], sunFrom: [-35, 50, 40], studio: true, hemiI: 0.22, dof: [0, 10] };
  for (const c of Object.values(CH)) c.root.visible = false;
  const v = f - 2000;
  if (v <= 1) { const ry = v ? Math.PI * 0.8 : 0.15; P.hat.visible = true;
    [["patch", "smile"], ["mailman", "grin"], ["baker", "smile"]].forEach(([k, e], i) => placeChar(CH[k], [SX + (i - 1) * 5.6, 0, -10], ry, POSES.idle(i * 9), e));
    S.cam = { pos: [SX, 5.0, 34], look: [SX, 3.7, -10], fov: 32 }; S.center = [SX, 0, -10]; S.shadowR = 30; return S; }
  if (v === 2) { const c = P.cake; c.visible = true; c.position.set(SX, 0, -10); c.rotation.set(0, 0, 0); P.flames.forEach((fl) => { fl.visible = true; fl.scale.setScalar(1); });
    S.cam = { pos: [SX, 2.6, -4.5], look: [SX, 0.9, -10], fov: 32 }; S.center = [SX, 0, -10]; S.shadowR = 8; return S; }
  // the monster as a 1:9 scale model next to Patch (real: 48 tall = 9 Patches; the studio is too small for it)
  const mo = P.monster; mo.visible = true; mo.scale.setScalar(0.11); mo.position.set(SX + 1.6, 0, -10); mo.rotation.set(0, v === 3 ? 0.3 : Math.PI * 0.8, 0); P.eyes.forEach((e) => e.scale.set(1.12, 0.82, 0.5));
  CH.patch.root.visible = true; placeChar(CH.patch, [SX - 2.6, 0, -10], v === 3 ? 0.3 : Math.PI * 0.8, POSES.idle(0), "shock");
  S.cam = { pos: [SX, 4.2, 22], look: [SX, 3.0, -10], fov: 32 }; S.center = [SX, 0, -10]; S.shadowR = 12; return S;
}
