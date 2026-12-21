// clipcheck.mjs [epDir] : the no-render frame check (stills.sh and gate.sh run it in the episode folder).
// FRAMES="0-749:2" (default = every 2nd frame of episode.json) or "10,200,350". MIN=0.25 = smallest overlap reported in a wide shot (stricter when the camera is close).
// 🔴 Every checked frame is staged exactly like the render (window.stageFrame: shot + motion + physics + camera + UI). One line per problem: "f<frame> <who> <problem> (details)".
//   CLIPS  every character vs props, sets, walls and each other; every H.actor() prop vs everything; feet in the ground; hanging still in the air (3+ frames);
//          props in the ground (instances too). Hollow shapes = rings; thin walls, boards and upright signs count; floors don't (the feet check does floors).
//   LOOK   head/face cut by the frame edge, body cut at the side, face hidden, blob in front of the lens, scaled-up or giant-looking extras, feet hidden or
//          out of frame in wide shots, sitting / lying, faces + text under the Shorts/Reels buttons, panels over faces or in the caption band, void (outside
//          the set) visible, mirrored labels, hook text at frame 0 (3-6 words), end card longer than 1 s.
//   NOTES  the owner's notes as rules in checks.txt:  absent patchdad 0-60  # owner 3 Dec: no Patch's dad in frame 0   (also: present <who> <frames>, face <who> <frames>;
//          <who> = a character key or prop:<userData.name>; <frames> = a-b, a, or all;
//          notext "<regex>" <frames> = a text/joke the owner removed must never be drawn again; nosay "<regex>" is checked on the voice by hookcheck.py;
//          noexpr <who> <regex> <frames> = that character never shows a matching expression while in frame, e.g.  noexpr ava laugh|grin all  # owner: Ava never laughs)
//          star <who> <frames> [min height] = 🔴 the 2-SECOND TEST (owner, 10 Dec 2026: 90% stayed to watch; Ep05's battery never showed at frame 0): the frame's star
//          (the strange thing / the reacting face) is in frame, big (default 10% of the frame height for a face, 8% for a prop or UI panel), not under the hook text
//          or the app UI, eyes open; <who> = a character key or prop:<name> (a scene prop's userData.name, or a UI panel's W.ov key / userData.name). From TOWN ep06 (or episode.json "star0": true) frame 0 must name one.
// LOOK=0 = clips only. DETAIL=1 = which part.
import { createRequire } from "module"; import { execSync } from "child_process"; import http from "http"; import fs from "fs"; import path from "path";
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright");
const root = path.join(path.dirname(new URL(import.meta.url).pathname), "web"), ep = path.resolve(process.argv[2] || ".");
const MIME = { ".js": "text/javascript", ".ttf": "font/ttf", ".html": "text/html" };
const server = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const p = u.startsWith("/ep/") ? path.join(ep, u.slice(4)) : path.join(root, u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); r.end(d); }); });
await new Promise((r) => server.listen(0, r));
const rd = (f) => { try { return fs.readFileSync(path.join(ep, f), "utf8"); } catch { return null; } };
let NF = 0; try { NF = JSON.parse(rd("episode.json")).frames || 0; } catch { NF = 0; }
let STYLE = 1; try { STYLE = JSON.parse(rd("episode.json")).style || 1; } catch { STYLE = 1; }   // style 2 (6 Dec 2026, hq/STYLE-GUIDE.md): the camera never stands still
const frames = []; for (const part of (process.env.FRAMES || `0-${(NF || 840) - 1}:2`).split(",")) { const [rng, st] = part.split(":"); if (rng.includes("-")) { const [a, b] = rng.split("-").map(Number); for (let f = a; f <= b; f += Number(st || 1)) frames.push(f); } else frames.push(Number(rng)); }
const RULES = (rd("checks.txt") || "").split("\n").map((l) => { const i = l.indexOf("#"), body = (i < 0 ? l : l.slice(0, i)).trim(), note = i < 0 ? "" : l.slice(i + 1).trim();
  const q = body.match(/^(\w+)\s+"([^"]+)"\s*(.*)$/), t = q ? [q[1], q[2], ...q[3].split(/\s+/).filter(Boolean)] : body.split(/\s+/);
  if (t.length < 2 || !["absent", "present", "face", "notext", "noexpr", "star"].includes(t[0])) return null; const ex = t[0] === "noexpr" ? t.splice(2, 1)[0] : null; if (t[0] === "noexpr" && !ex) return null; const fr = t[2] || "all";
  const [a, b] = fr === "all" ? [0, 1e9] : fr.includes("-") ? fr.split("-").map(Number) : [Number(fr), Number(fr)]; return { kind: t[0], who: t[1], a, b, note, ex, min: t[0] === "star" ? Number(t[3]) || 0 : 0 }; }).filter(Boolean);
// 🔴 2-second test (owner, 10 Dec 2026): from TOWN ep06 (Ep01-05 came before it) or with episode.json "star0": true, frame 0 must name its star in checks.txt
let BRIGHT0 = false; try { BRIGHT0 = JSON.parse(rd("episode.json")).bright0 === true; } catch { /* no episode.json */ }   // 🔴 RULE 15 (13 Dec 2026): no hook-text box over the picture; frame0check.py measures the bright frame 0
const tmS = ep.match(/[/\\]town[/\\]episodes[/\\]ep(\d+)/); let STAR0 = !!(tmS && +tmS[1] >= 6); try { if (JSON.parse(rd("episode.json")).star0 === true) STAR0 = true; } catch { /* no episode.json */ }
const ts = (s) => { const [h, m, x] = s.trim().split(":"); return +h * 3600 + +m * 60 + +x; };
const ass = rd("work/captions.ass") || "", sty = (ass.split("\n").find((l) => l.startsWith("Style:")) || "").split(",");
const CAPS = { PRX: +(ass.match(/PlayResX:\s*(\d+)/) || [0, 1080])[1], PRY: +(ass.match(/PlayResY:\s*(\d+)/) || [0, 1920])[1], font: sty[1] || "Anton", size: +sty[2] || 0, ML: +sty[19] || 0, MR: +sty[20] || 0, MV: +sty[21] || 0,
  SP: +sty[13] || 0, OL: sty[16] === undefined ? 11 : +sty[16], SH: +sty[17] || 0,
  // libass sizes a font by OS/2 winAscent+winDescent (the browser uses hhea), so read the real metrics from the .ttf
  fm: (() => { const f = sty[1] || "Anton"; for (const c of [path.join(ep, "work/fonts", f + ".ttf"), path.join(root, f + ".ttf")]) { try { const b = fs.readFileSync(c), T = {};
    for (let i = 0; i < b.readUInt16BE(4); i++) { const o = 12 + 16 * i; T[b.toString("latin1", o, o + 4)] = b.readUInt32BE(o + 8); }
    const os = T["OS/2"]; return { upm: b.readUInt16BE(T.head + 18), A: b.readUInt16BE(os + 74), D: b.readUInt16BE(os + 76), cap: b.readUInt16BE(os) >= 2 ? b.readInt16BE(os + 88) : 0.7 * b.readUInt16BE(T.head + 18) }; } catch {} } return null; })(),
  ev: ass.split("\n").filter((l) => l.startsWith("Dialogue:")).map((l) => { const p = l.split(","); return { s: ts(p[1]), e: ts(p[2]), mv: +p[7] || 0, t: p.slice(9).join(",").replace(/\{[^}]*\}/g, "").replace(/\\N/g, " ").trim() }; }) };
// marks every canvas that gets text: the words, where they are (for label + UI text checks), and whether they were drawn mirrored
const TEXT_SPY = () => { const P = CanvasRenderingContext2D.prototype, F = P.fillText, S = P.strokeText, C = P.clearRect, R = P.fillRect;
  const note = (g, t, x, y) => { const c = g.canvas; let m; try { m = g.measureText(t); } catch { return; } const T = g.getTransform(), w = m.width || 0;
    const l = x - (m.actualBoundingBoxLeft ?? 0), r = x + (m.actualBoundingBoxRight ?? w), u = y - (m.actualBoundingBoxAscent ?? 0), d = y + (m.actualBoundingBoxDescent ?? 0), B = c.__tb || (c.__tb = [1e9, 1e9, -1e9, -1e9]);
    for (const [px, py] of [[l, u], [r, u], [l, d], [r, d]]) { const X = T.a * px + T.c * py + T.e, Y = T.b * px + T.d * py + T.f; B[0] = Math.min(B[0], X); B[1] = Math.min(B[1], Y); B[2] = Math.max(B[2], X); B[3] = Math.max(B[3], Y); }
    const s = String(t).trim(); c.__tx = c.__tx || []; if (s && !c.__tx.includes(s)) c.__tx.push(s); c.__txt = c.__tx.join(" ").slice(0, 80); if (T.a * T.d - T.b * T.c < 0) c.__mir = true; };
  P.fillText = function (t, x, y, ...a) { note(this, t, x, y); return F.call(this, t, x, y, ...a); };
  P.strokeText = function (t, x, y, ...a) { note(this, t, x, y); return S.call(this, t, x, y, ...a); };
  const wipe = (g, x, y, w, h) => { const c = g.canvas; if (g.getTransform().isIdentity && x <= 0 && y <= 0 && x + w >= c.width && y + h >= c.height) { c.__tb = null; c.__tx = []; c.__txt = ""; c.__mir = false; } };
  P.clearRect = function (x, y, w, h) { wipe(this, x, y, w, h); return C.call(this, x, y, w, h); };
  P.fillRect = function (x, y, w, h) { wipe(this, x, y, w, h); return R.call(this, x, y, w, h); }; };
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const pg = await b.newPage();
await pg.addInitScript(TEXT_SPY);
pg.on("pageerror", (e) => console.log("PAGEERROR", e.message));
await pg.goto(`http://127.0.0.1:${server.address().port}/index.html`); await pg.waitForFunction("window.ready === true", null, { timeout: 180000 });

const check = ([fs, MIN, DETAIL, LOOK, NF, RULES, CAPS, FACES, STYLE, STAR0, BRIGHT0]) => {
  const { THREE, camera: cam, uiScene, W } = window.CHK, CH = window.CH, sc = window.CHK.scene, V = THREE.Vector3, B3 = THREE.Box3, out = [];
  // remember each character's expression (for the noexpr owner notes): wrap setFace once
  const wrapFaces = () => { let n = 0; for (const c of Object.values(CH)) if (c && c.setFace && !c.__exprWrap) { const sf = c.setFace; c.setFace = (e, ...r) => { c.__expr = e; return sf.call(c, e, ...r); }; c.__exprWrap = true; n++; } return n > 0; };
  wrapFaces();   // an episode's own cast (TOWN) is built on its first frame: the frame loop wraps it then and stages that frame again (10 Dec 2026: noexpr/star missed it)
  const vis = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const mat0 = (o) => (Array.isArray(o.material) ? o.material[0] : o.material) || {};
  const seeThru = (o) => { const m = mat0(o); return !!m.transparent && (m.opacity ?? 1) < 0.6; };
  // boxes per mesh in its own space; hollow shapes (lathe = fountain rim/bowls, open cone = umbrella canopy, tube = water arcs) become rings/segments of small boxes, not one solid box
  const parts0 = (g) => { const p = g.parameters || {}, X3 = () => [new V(1, 0, 0), new V(0, 1, 0), new V(0, 0, 1)]; let prof = null;
    if (g.type === "TubeGeometry" && p.path) { const pts = p.path.getPoints(Math.max(8, p.tubularSegments || 16)), out = [];
      for (let i = 0; i + 1 < pts.length; i++) { const d = new V().subVectors(pts[i + 1], pts[i]), len = d.length(); if (len < 1e-4) continue; d.normalize();
        const u = new V(Math.abs(d.y) < 0.9 ? 0 : 1, Math.abs(d.y) < 0.9 ? 1 : 0, 0).cross(d).normalize(), w = new V().crossVectors(d, u);
        out.push({ c: new V().addVectors(pts[i], pts[i + 1]).multiplyScalar(0.5), ax: [d, u, w], h: [len / 2 + p.radius * 0.5, Math.max(p.radius, 0.12), Math.max(p.radius, 0.12)] }); } return out; }
    if (g.type === "TorusGeometry") { const out = [], R = p.radius, r = p.tube, n = 24, arc = p.arc ?? Math.PI * 2; for (let k = 0; k < n; k++) { const th = (k + 0.5) * arc / n;
      out.push({ c: new V(R * Math.cos(th), R * Math.sin(th), 0), ax: [new V(-Math.sin(th), Math.cos(th), 0), new V(Math.cos(th), Math.sin(th), 0), new V(0, 0, 1)], h: [(R + r) * Math.tan(arc / n / 2), Math.max(r, 0.12), Math.max(r, 0.12)] }); } return out; }
    if (g.type === "LatheGeometry" && p.points) prof = p.points.map((q) => [q.x, q.y]);
    else if ((g.type === "ConeGeometry" || g.type === "CylinderGeometry") && p.openEnded) prof = [[g.type === "ConeGeometry" ? p.radius : p.radiusBottom, -p.height / 2], [g.type === "ConeGeometry" ? 0 : p.radiusTop, p.height / 2]];
    if (!prof) { if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox; return [{ c: bb.getCenter(new V()), ax: X3(), h: bb.getSize(new V()).multiplyScalar(0.5).toArray() }]; }
    const out = []; for (let i = 0; i + 1 < prof.length; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], n = Math.max(1, Math.ceil(Math.hypot(r1 - r0, y1 - y0) / 0.25));
      for (let j = 0; j < n; j++) { const ra = r0 + (r1 - r0) * j / n, rb = r0 + (r1 - r0) * (j + 1) / n, ya = y0 + (y1 - y0) * j / n, yb = y0 + (y1 - y0) * (j + 1) / n, rm = (ra + rb) / 2, rx = Math.max(ra, rb); if (rx < 0.05) continue;
        for (let k = 0; k < 16; k++) { const th = (k + 0.5) * Math.PI / 8; out.push({ c: new V(rm * Math.sin(th), (ya + yb) / 2, rm * Math.cos(th)), ax: [new V(Math.cos(th), 0, -Math.sin(th)), new V(0, 1, 0), new V(Math.sin(th), 0, Math.cos(th))], h: [rx * Math.tan(Math.PI / 16), Math.max(Math.abs(yb - ya) / 2, 0.12), Math.max(Math.abs(rb - ra) / 2, 0.12)] }); } } }
    return out; };
  const PC = new WeakMap(), parts = (g) => { if (!PC.has(g)) PC.set(g, parts0(g)); return PC.get(g); };
  // world boxes of a mesh: w = half sizes before the shrink. A plane (<0.04 thick) counts only when opaque and upright (a sign, a thin wall); flat ones are floors/decals.
  const boxesOf = (o, a) => { const e = o.matrixWorld.elements;
    for (const L of parts(o.geometry)) { const c = L.c.clone().applyMatrix4(o.matrixWorld), ax = L.ax.map((v) => new V(e[0] * v.x + e[4] * v.y + e[8] * v.z, e[1] * v.x + e[5] * v.y + e[9] * v.z, e[2] * v.x + e[6] * v.y + e[10] * v.z)), s = ax.map((v) => v.length());
      if (s.some((v) => v < 1e-6)) continue; ax.forEach((v) => v.normalize()); const w = L.h.map((v, i) => v * s[i]), thin = w.filter((v) => v < 0.02).length;
      if (thin > 1 || (thin === 1 && (seeThru(o) || Math.abs(ax[w.findIndex((v) => v < 0.02)].y) > 0.5))) continue;
      const r = [0, 1, 2].map((j) => w.reduce((t, h, i) => t + h * Math.abs(ax[i].getComponent(j)), 0));
      a.push({ c, ax, w, o, mn: [c.x - r[0], c.y - r[1], c.z - r[2]], mx: [c.x + r[0], c.y + r[1], c.z + r[2]] }); } return a; };
  const obbs = (root, skip) => { const a = []; root.updateMatrixWorld(true); root.traverse((o) => { if (o.isMesh && o.geometry && vis(o) && !(skip && skip(o))) boxesOf(o, a); }); return a; };
  const union = (bs) => { const u = { mn: [1e9, 1e9, 1e9], mx: [-1e9, -1e9, -1e9] }; for (const q of bs) for (let j = 0; j < 3; j++) { u.mn[j] = Math.min(u.mn[j], q.mn[j]); u.mx[j] = Math.max(u.mx[j], q.mx[j]); } return u; };
  const near = (A, B, m = 0) => A.mn[0] - m < B.mx[0] && A.mx[0] + m > B.mn[0] && A.mn[1] - m < B.mx[1] && A.mx[1] + m > B.mn[1] && A.mn[2] - m < B.mx[2] && A.mx[2] + m > B.mn[2];
  // overlap depth after shrinking both boxes by sh (bevel/rounding slack)
  const pen = (A, B, sh) => { const ha = A.w.map((v) => Math.max(v - sh, 0.02)), hb = B.w.map((v) => Math.max(v - sh, 0.02)), L = [...A.ax, ...B.ax];
    for (const a of A.ax) for (const q of B.ax) { const x = new V().crossVectors(a, q); if (x.lengthSq() > 1e-6) L.push(x.normalize()); }
    const d = new V().subVectors(B.c, A.c); let m = 1e9; for (const l of L) { const p = ha.reduce((t, h, i) => t + h * Math.abs(A.ax[i].dot(l)), 0) + hb.reduce((t, h, i) => t + h * Math.abs(B.ax[i].dot(l)), 0) - Math.abs(d.dot(l)); if (p <= 0) return 0; m = Math.min(m, p); } return m; };
  // 🔴 close-ups are stricter: overlap allowed + shrink scale with the camera distance
  const tol = (p) => { const d = cam.position.distanceTo(p); return { sh: Math.min(0.08, Math.max(0.03, 0.08 * d / 12)), min: Math.min(MIN, Math.max(0.05, MIN * d / 18)) }; };
  const topOf = (o) => { let g = o; while (g.parent && g.parent !== sc) g = g.parent; return g; };
  const tag = (g) => (g.userData.kind || "prop") + "@" + g.position.toArray().map((v) => v.toFixed(1)).join(",");
  const SCACHE = new WeakMap(), solidOf = (o) => { const e = o.matrixWorld.elements, k = SCACHE.get(o); if (k && k.e.every((v, i) => v === e[i])) return k.b; const t = boxesOf(o, []); SCACHE.set(o, { e: Array.from(e), b: t }); return t; };
  const boxM = (g, M) => { if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox, e = M.elements, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (let i = 0; i < 8; i++) { const x = i & 1 ? bb.max.x : bb.min.x, y = i & 2 ? bb.max.y : bb.min.y, z = i & 4 ? bb.max.z : bb.min.z; for (let j = 0; j < 3; j++) { const w = e[j] * x + e[4 + j] * y + e[8 + j] * z + e[12 + j]; mn[j] = Math.min(mn[j], w); mx[j] = Math.max(mx[j], w); } }
    return { mn, mx }; };
  // caption boxes as libass draws them (checked against burned frames to ~1%): line height = Fontsize = winAscent+winDescent,
  // bottom-centre at MarginV, smart wrap into balanced lines, outline + shadow around the letters
  const mc = document.createElement("canvas").getContext("2d"), maxW = CAPS.PRX - CAPS.ML - CAPS.MR, fm = CAPS.fm || { upm: 1, A: 0.8, D: 0.2, cap: 0.7 };
  const em = (CAPS.size * fm.upm) / (fm.A + fm.D), dsc = (fm.D * em) / fm.upm, cap = (fm.cap * em) / fm.upm, OL = CAPS.OL, SH = CAPS.SH; mc.font = `${em}px ${CAPS.font}`;
  const mw = (t) => mc.measureText(t).width + t.length * CAPS.SP;   // greedy line count like libass; a single long word can't wrap (it runs off the side)
  const capR = CAPS.ev.map((c) => { const wd = c.t.split(/\s+/).filter(Boolean), tw = mw(c.t); let n = 1, cur = "";
    for (const x of wd) { const t2 = cur ? cur + " " + x : x; if (cur && mw(t2) > maxW) { n++; cur = x; } else cur = t2; }
    const w = Math.max(tw / n, ...wd.map(mw)) + 2 * OL + SH, base = CAPS.PRY - (c.mv || CAPS.MV) - dsc;
    return { s: c.s, e: c.e, t: c.t, n, x0: 0.5 - w / 2 / CAPS.PRX, x1: 0.5 + w / 2 / CAPS.PRX, y0: (base - cap - OL - (n - 1) * CAPS.size) / CAPS.PRY, y1: (base + OL + SH) / CAPS.PRY }; });
  const lastY = {}, hov = {}, RUN = {}, IMGH = new Map(); let prevF = -1e9, hookSeen = null;
  const persist = (key, on, f, n) => { if (!on) { delete RUN[key]; return false; } const r = RUN[key]; if (r && r.last === prevF) r.last = f; else RUN[key] = { s: f, last: f }; return f - RUN[key].s >= n; };
  window.CLIPDETAIL = DETAIL; window.CLIPFACES = FACES;   // FACES=1: debug, print every face rect (placing cameras by numbers)
  const camLog = [];
  for (const f of fs) {
    let S = window.stageFrame(f); if (wrapFaces()) S = window.stageFrame(f); camLog.push([f, cam.position.clone(), cam.quaternion.clone(), cam.fov]); sc.updateMatrixWorld(true); uiScene.updateMatrixWorld(true); const ovName = new Map(Object.entries(W.ov || {}).map(([n, m]) => [m, n]));
    const own = new Set(), ownerOf = new Map(); for (const [k, c] of Object.entries(CH)) c.root.traverse((o) => { own.add(o); ownerOf.set(o, k); });
    const acts = (window.EPACTORS || []).filter(vis), actSet = new Set(); acts.forEach((a) => a.traverse((o) => actSet.add(o)));
    const nm = (o) => o.userData.name || "prop";
    const meshes = [], walk = (o) => { if (!o.visible || own.has(o) || actSet.has(o)) return; if (o.isMesh && o.geometry && o.userData.nd !== "hide") meshes.push(o); for (const q of o.children) walk(q); }; walk(sc);
    const ab = new Map(), box = (o) => { if (!ab.has(o)) ab.set(o, boxM(o.geometry, o.matrixWorld)); return ab.get(o); };
    const flat = (o) => { const r = box(o), dx = r.mx[0] - r.mn[0], dy = r.mx[1] - r.mn[1], dz = r.mx[2] - r.mn[2]; return dy < 0.35 * Math.min(dx, dz); };
    const solids = []; for (const o of meshes) { if (o.userData.ground && flat(o)) continue; const g = topOf(o); for (const q of solidOf(o)) { q.g = g; solids.push(q); } }
    // 🔴 CLIPS: characters vs everything (walls too), each other, then H.actor() props
    const chars = Object.entries(CH).filter(([, c]) => c.root.visible).map(([k, c]) => { const ps = obbs(c.root); return [k, c, ps, union(ps), tol(c.headG ? c.headG.getWorldPosition(new V()) : c.root.position)]; });
    for (const [k, , ps, bb, t] of chars) { let worst = 0, what = "";
      for (const q of solids) { if (!near(bb, q) || (q.g.userData.holder === k && q.o.userData.grip)) continue;
        for (const A of ps) { if (!near(A, q)) continue; const d = pen(A, q, t.sh); if (d > worst) { worst = d; what = tag(q.g) + (DETAIL ? " part c=" + q.c.toArray().map((v) => v.toFixed(1)).join(",") + " h=" + q.w.map((v) => v.toFixed(2)).join(",") + " charpart c=" + A.c.toArray().map((v) => v.toFixed(1)).join(",") : ""); } } }
      if (worst > t.min) out.push(`f${f} ${k} into ${what} depth ${worst.toFixed(2)}`); }
    for (let i = 0; i < chars.length; i++) for (let j = i + 1; j < chars.length; j++) { if (!near(chars[i][3], chars[j][3])) continue; const t = chars[i][4].min < chars[j][4].min ? chars[i][4] : chars[j][4]; let w = 0, dt = "";
      for (const A of chars[i][2]) for (const q of chars[j][2]) { if (!near(A, q)) continue; const d = pen(A, q, t.sh); if (d > w) { w = d; dt = DETAIL ? ` a=${A.c.toArray().map((v) => v.toFixed(1))} b=${q.c.toArray().map((v) => v.toFixed(1))}` : ""; } }
      if (w > t.min) out.push(`f${f} ${chars[i][0]} into ${chars[j][0]} depth ${w.toFixed(2)}${dt}`); }
    for (const a of acts) { const As = obbs(a), bb = union(As), t = tol(a.getWorldPosition(new V())); let worst = 0, what = "";
      for (const q of solids) { if (!near(bb, q)) continue; for (const A of As) { if (!near(A, q)) continue; const d = pen(A, q, t.sh); if (d > worst) { worst = d; what = tag(q.g) + (DETAIL ? ` part ${q.o.geometry.type} c=${q.c.toArray().map((v) => v.toFixed(1))} h=${q.w.map((v) => v.toFixed(2))}` : ""); } } }
      for (const [k, , ps] of chars) for (const A of (a.userData.holder === k ? obbs(a, (o) => o.userData.grip) : As)) for (const q of ps) { if (!near(A, q)) continue; const d = pen(A, q, t.sh); if (d > worst) { worst = d; what = k; } }
      for (const b2 of acts) if (b2 !== a) { const Bs = obbs(b2); for (const A of As) for (const q of Bs) { if (!near(A, q)) continue; const d = pen(A, q, t.sh); if (d > worst) { worst = d; what = nm(b2); } } }
      if (worst > t.min) out.push(`f${f} ${nm(a)} into ${what} depth ${worst.toFixed(2)}`); }
    // 🔴 feet: sunk into a floor / road / sidewalk, or hanging still in the air for 3+ frames ("floating")
    const supp = meshes.slice(); acts.forEach((a) => a.traverse((o) => { if (o.isMesh && o.geometry && vis(o)) supp.push(o); }));
    const nearM = supp.filter((o) => { const e = o.matrixWorld.elements; return o.userData.ground || chars.some(([, c]) => Math.hypot(e[12] - c.root.position.x, e[14] - c.root.position.z) < 40); });
    const gapOf = {};
    for (const [k, c] of chars) { if (!c.LL || !c.RL || !c.LL.an || !c.RL.an) continue; let sunk = 0, gap = 1e9, sp = null, gp = null, fy0 = 0;
      for (const an of [c.LL.an, c.RL.an]) { const fmn = [1e9, 1e9, 1e9], fmx = [-1e9, -1e9, -1e9]; an.traverse((o) => { if (!o.isMesh || !o.geometry) return; const r = box(o); for (let j = 0; j < 3; j++) { fmn[j] = Math.min(fmn[j], r.mn[j]); fmx[j] = Math.max(fmx[j], r.mx[j]); } });
        const fy = fmn[1]; let top = -1e9, tp = null;
        for (const o of nearM) { const r = box(o); if (r.mx[0] < fmn[0] + 0.05 || r.mn[0] > fmx[0] - 0.05 || r.mx[2] < fmn[2] + 0.05 || r.mn[2] > fmx[2] - 0.05 || r.mx[1] > fy + 1.0) continue;
          if (r.mx[1] > top) { top = r.mx[1]; tp = o; } if (o.userData.ground && r.mn[1] - 0.2 <= fy && r.mx[1] - fy > sunk) { sunk = r.mx[1] - fy; sp = o; } }
        if (fy - top < gap) { gap = fy - top; gp = tp; fy0 = fy; } }
      gapOf[k] = gap;
      const who = (o) => !o ? "" : ` [${o.geometry.type} ${o.parent && o.parent.userData.kind || ""} x ${(box(o).mn[0] + 4000).toFixed(1)}..${(box(o).mx[0] + 4000).toFixed(1)} z ${box(o).mn[2].toFixed(1)}..${box(o).mx[2].toFixed(1)} y ${box(o).mn[1].toFixed(2)}..${box(o).mx[1].toFixed(2)} ground=${!!o.userData.ground}]`;
      if (sunk > 0.15) out.push(`f${f} ${k} feet in the ground depth ${sunk.toFixed(2)}${DETAIL ? who(sp) : ""}`);
      const y0 = c.root.position.y, still = gap > 0.3 && gap < 1e8 && Math.abs(y0 - (lastY[k] ? lastY[k].y : 1e9)) < 0.004;
      hov[k] = still ? (hov[k] ?? lastY[k].f) : undefined;   // first frame of this still-in-the-air run; the top of a jump (1-2 frames) is not floating
      if (still && f - hov[k] >= 3) out.push(`f${f} ${k} hovering ${gap.toFixed(2)} above the surface${DETAIL ? " feet y " + fy0.toFixed(2) + who(gp) : ""}`); lastY[k] = { y: y0, f }; }
    // 🔴 props (H.actor) sunk into the road / sidewalk / floor; an InstancedMesh (cereal, rain...) is checked instance by instance
    const grounds = nearM.filter((o) => o.userData.ground).map(box), M4 = THREE.Matrix4;
    for (const a of acts) { let worst = 0; const test = (r) => { for (const g of grounds) { if (r.mx[0] < g.mn[0] + 0.02 || r.mn[0] > g.mx[0] - 0.02 || r.mx[2] < g.mn[2] + 0.02 || r.mn[2] > g.mx[2] - 0.02) continue; if (r.mn[1] < g.mx[1] - 0.06 && r.mx[1] > g.mn[1]) worst = Math.max(worst, g.mx[1] - r.mn[1]); } };
      a.updateMatrixWorld(true); a.traverse((o) => { if (!o.isMesh || !o.geometry || !vis(o)) return;
        if (o.isInstancedMesh) { const m = new M4(), w = new M4(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); w.multiplyMatrices(o.matrixWorld, m); const r = boxM(o.geometry, w); if (r.mx[1] > -10) test(r); } } else test(box(o)); });
      if (worst > 0.06) out.push(`f${f} ${nm(a)} in the ground depth ${worst.toFixed(2)}`); }
    // 🔴 LOOK: what the viewer actually sees in this frame
    if (LOOK) {
      const cp = cam.position.clone(), inv = cam.matrixWorldInverse, PV = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, inv), fr = new THREE.Frustum().setFromProjectionMatrix(PV);
      const scr = (p) => { if (p.clone().applyMatrix4(inv).z > -cam.near) return null; const n = p.clone().applyMatrix4(PV); return [(n.x + 1) / 2, (1 - n.y) / 2]; };
      const rect = (b) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0; for (let i = 0; i < 8; i++) { const s = scr(new V(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z)); if (!s) continue; n++; x0 = Math.min(x0, s[0]); y0 = Math.min(y0, s[1]); x1 = Math.max(x1, s[0]); y1 = Math.max(y1, s[1]); } return n ? { x0, y0, x1, y1, n } : null; };
      const area = (r) => Math.max(0, r.x1 - r.x0) * Math.max(0, r.y1 - r.y0), clip = (r, z = { x0: 0, y0: 0, x1: 1, y1: 1 }) => ({ x0: Math.max(r.x0, z.x0), y0: Math.max(r.y0, z.y0), x1: Math.min(r.x1, z.x1), y1: Math.min(r.y1, z.y1) });
      const inFr = (r) => (r && area(r) > 0 ? area(clip(r)) / area(r) : 0);
      // where the Shorts/Reels app draws its own UI (fractions of the 1080x1920 frame; the strictest of the published safe-zone guides)
      const ZONES = [["Shorts/Reels top bar", { x0: 0, y0: 0, x1: 1, y1: 0.08 }], ["Shorts/Reels title area", { x0: 0, y0: 0.8, x1: 0.89, y1: 1 }], ["Shorts/Reels buttons", { x0: 0.89, y0: 0.4, x1: 1, y1: 1 }]];
      const zoneAt = (x, y) => ZONES.find(([, z]) => x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1);
      const capsOn = capR.filter((c) => f / 30 >= c.s && f / 30 < c.e);
      const all = [], walk2 = (o) => { if (!o.visible) return; if (o.isMesh && o.geometry && o.userData.nd !== "hide" && !(o.isInstancedMesh && o.count > 50)) all.push(o); for (const q of o.children) walk2(q); }; walk2(sc);
      const sph = (o) => { const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); return g.boundingSphere.clone().applyMatrix4(o.matrixWorld); };
      const occl = all.filter((o) => !seeThru(o) && fr.intersectsSphere(sph(o)));
      const rc = new THREE.Raycaster(), hit = (to) => { const d = new V().subVectors(to, cp), L = d.length(); rc.set(cp, d.normalize()); rc.near = 0; rc.far = L + 0.5; return rc.intersectObjects(occl, false)[0] || null; };
      const inHead = (o, c) => { for (let q = o; q; q = q.parent) if (q === c.headG) return true; return false; };
      const who = (o) => { if (ownerOf.has(o)) return ownerOf.get(o); for (let q = o; q && q !== sc; q = q.parent) { if (actSet.has(q) && q.userData.name) return q.userData.name; if (q.userData.name) return q.userData.name; } const t = mat0(o).map?.image?.__txt; return t ? `"${t.slice(0, 14)}"` : tag(topOf(o)); };
      const info = {}, pose = {}, hidF = {};
      for (const [k, c] of Object.entries(CH)) { if (!c.root.visible || !c.headG) continue;
        const hm = c.headG.children.find((o) => o.isMesh) || c.headG, hB = new B3().setFromObject(hm), hc = hB.getCenter(new V()), fB = hB;
        const core = hB.clone(); for (const g of [c.hip, c.waist]) for (const m of g.children) if (m.isMesh && m.visible) core.union(new B3().setFromObject(m));
        const bB = new B3(); c.root.traverse((o) => { if (o.isMesh && o.geometry && vis(o) && !mat0(o).map?.image?.__txt) { const r = box(o); bB.union(new B3(new V(...r.mn), new V(...r.mx))); } }); const toC = new V().subVectors(cp, hc), dist = toC.length();
        info[k] = { c, hB, hc, rF: rect(fB), rC: rect(core), rB: rect(bB), bB, dist, facing: new V(0, 0, 1).transformDirection(c.headG.matrixWorld).dot(toC.normalize()) }; }
      for (const [k, I] of Object.entries(info)) { const { c, rF, rC, rB } = I, big = !!rF && (rF.y1 - rF.y0 > 0.03 || k === "patch"), air = (gapOf[k] ?? 0) > 1.0;   // air = falling/jumping: crossing the frame edge or each other is fine
        // head (face part) cut by the frame edge; body cut at the left/right edge
        const hf = inFr(rF); if (window.CLIPFACES && rF) out.push(`f${f} ${k} FACES face ${[rF.x0, rF.y0, rF.x1, rF.y1].map((v) => v.toFixed(2))} in ${hf.toFixed(2)} facing ${I.facing.toFixed(2)} big ${big}${rB ? " body " + [rB.x0, rB.y0, rB.x1, rB.y1].map((v) => v.toFixed(2)) : ""}`);
        if (persist("hc" + k, !!rF && rF.n === 8 && big && !air && hf > 0.02 && hf < 0.97, f, 4)) out.push(`f${f} ${k} head cut by the frame edge (${Math.round(hf * 100)}% in frame)`);
        if (rC && rC.n === 8) { const w = rC.x1 - rC.x0, os = Math.max(0, -rC.x0, rC.x1 - 1) / w; if (persist("bc" + k, !air && rC.y1 - rC.y0 > 0.12 && os > 0.2 && inFr(rC) > 0.15, f, 8)) out.push(`f${f} ${k} body cut at the side of the frame (${Math.round(os * 100)}% outside)`); }
        // face hidden behind something (3 of 5 rays to the face blocked)
        if (I.facing > 0.3 && big && !air && rF.n === 8 && hf > 0.97) { const R = (I.hB.max.x - I.hB.min.x + I.hB.max.z - I.hB.min.z) / 4, cr = new V().setFromMatrixColumn(cam.matrixWorld, 0), cu = new V().setFromMatrixColumn(cam.matrixWorld, 1);
          const fc = I.hc.clone().add(new V(0, -0.1 * (I.hB.max.y - I.hB.min.y), 0)), pts = [fc, fc.clone().addScaledVector(cr, 0.45 * R), fc.clone().addScaledVector(cr, -0.45 * R), fc.clone().addScaledVector(cu, 0.35 * R), fc.clone().addScaledVector(cu, -0.35 * R)];
          let n = 0, by = ""; for (const p of pts) { const h = hit(p); if (h && !inHead(h.object, c) && h.distance < cp.distanceTo(p) - 0.25 * R - 0.3) { n++; by = who(h.object); } }
          hidF[k] = n >= 3; if (persist("fh" + k, n >= 3, f, 4)) out.push(`f${f} ${k} face hidden behind ${by}`); }
        // scaled up = giant (nobody is bigger than real scale)
        const ws = new V().setFromMatrixScale(c.root.matrixWorld).y; if (ws > 1.15) out.push(`f${f} ${k} scaled up (x${ws.toFixed(2)}, giant)`);
        // sitting / lying (only when the story says so -> allow.txt)
        const up = new V(0, 1, 0).transformDirection(c.hip.matrixWorld), tilt = Math.acos(Math.min(1, Math.max(-1, up.y))) * 180 / Math.PI;
        const thigh = (L) => { const a = L.hp.getWorldPosition(new V()), d = L.kn.getWorldPosition(new V()).sub(a).normalize(); return Math.acos(Math.min(1, Math.max(-1, -d.y))) * 180 / Math.PI; };
        const hp = c.hip.getWorldPosition(new V()); rc.set(hp.clone().add(new V(0, 0.3, 0)), new V(0, -1, 0)); rc.near = 0; rc.far = 80;
        const dn = rc.intersectObjects(all, false).find((h) => ownerOf.get(h.object) !== k), resting = !!dn && I.bB.min.y - dn.point.y < 0.8;
        const ps = !resting ? null : tilt > 50 ? "lying" : c.LL && thigh(c.LL) > 55 && thigh(c.RL) > 55 ? "sitting" : null; pose[k] = ps;
        if (persist("ps" + k, !!ps, f, 2)) out.push(`f${f} ${k} ${ps}`);
        // wide shot: feet must be visible (not out of frame, not behind another character)
        if (rB && rB.n === 8 && rB.y1 - rB.y0 < 0.35 && inFr(rC) > 0.9 && !ps && c.LL && (gapOf[k] ?? 0) <= 1.0) {
          const res = [c.LL.an, c.RL.an].map((an) => { const p = new B3().setFromObject(an).getCenter(new V()), s = scr(p); if (!s || s[0] < 0 || s[0] > 1 || s[1] < 0 || s[1] > 1) return "out";
            const h = hit(p); if (!h || h.distance > cp.distanceTo(p) - 0.35) return "ok"; const o = ownerOf.get(h.object); return o === k ? "ok" : o ? "char:" + o : "prop:" + who(h.object); });
          const chr = res.find((r) => r.startsWith("char:")), oth = res.find((r) => r !== "ok" && r !== "out");
          const msg = res.every((r) => r === "out") ? "feet out of frame (wide shot)" : chr ? `feet hidden behind ${chr.slice(5)}` : res.every((r) => r !== "ok") && oth ? `feet hidden behind ${oth.slice(5)}` : null;
          if (persist("ft" + k, !!msg, f, 6)) out.push(`f${f} ${k} ${msg}`); }
        // faces under the app's buttons / title, or under the captions
        if (I.facing > 0.3 && big && rF.n === 8 && hf > 0.97) { const cx = (rF.x0 + rF.x1) / 2, cy = (rF.y0 + rF.y1) / 2, z = zoneAt(cx, cy);
          if (persist("fz" + k, !!z, f, 6)) out.push(`f${f} ${k} face under the ${z[0]}`);
          const cov = Math.max(0, ...capsOn.map((q) => area(clip(rF, q)) / area(rF)));
          if (persist("fcap" + k, cov > 0.15, f, 4)) out.push(`f${f} ${k} face under the captions (${Math.round(cov * 100)}% covered${DETAIL ? " face " + [rF.x0, rF.y0, rF.x1, rF.y1].map((v) => v.toFixed(2)) + " cap " + capsOn.map((q) => [q.x0, q.y0, q.x1, q.y1].map((v) => v.toFixed(2))).join(";") : ""})`); } }
      // mid-air extra near the camera that looks bigger than Patch = "giant"
      const P0 = info.patch; if (P0 && P0.rB && inFr(P0.rB) > 0.5) for (const [k, I] of Object.entries(info)) { if (k === "patch" || !I.rB) continue;
        if (persist("gl" + k, (gapOf[k] ?? 0) > 1.0 && I.dist < P0.dist && I.rB.y1 - I.rB.y0 > 1.3 * (P0.rB.y1 - P0.rB.y0) && inFr(I.rB) > 0.3, f, 4)) out.push(`f${f} ${k} giant look (mid-air, near the camera, bigger than Patch)`); }
      // blob in front of the lens: something small within 3 units of the camera covering >6% of the frame
      // UI panels + text: not under the app's UI, not over faces, panels out of the caption band
      const faces = Object.entries(info).filter(([k, I]) => I.facing > 0.3 && I.rF && I.rF.n === 8 && inFr(I.rF) > 0.5 && (I.rF.y1 - I.rF.y0 > 0.03 || k === "patch") && (gapOf[k] ?? 0) <= 1.0);
      const uiR = new Map(); let hookR = null;   // this frame's UI panels by name + the hook text (for the star rule)
      uiScene.traverse((m) => { if (!m.isMesh || !vis(m) || !m.geometry?.parameters?.width) return; const n = ovName.get(m) || m.userData.name || "panel", nice = n === "ephook" ? "hook text" : n.startsWith("eptag") ? "tag" : n;
        const { width: gw, height: gh } = m.geometry.parameters, cs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => scr(new V(sx * gw / 2, sy * gh / 2, 0).applyMatrix4(m.matrixWorld)));
        if (cs.some((s) => !s)) return; const R = { x0: Math.min(...cs.map((s) => s[0])), x1: Math.max(...cs.map((s) => s[0])), y0: Math.min(...cs.map((s) => s[1])), y1: Math.max(...cs.map((s) => s[1])) };
        if (area(R) < 1e-5) return; const cv = mat0(m).map?.image, tb = cv?.__tb;
        const T = tb && tb[2] > tb[0] ? { x0: R.x0 + (R.x1 - R.x0) * tb[0] / cv.width, x1: R.x0 + (R.x1 - R.x0) * tb[2] / cv.width, y0: R.y0 + (R.y1 - R.y0) * tb[1] / cv.height, y1: R.y0 + (R.y1 - R.y0) * tb[3] / cv.height } : null;
        uiR.set(n, T && area(T) > 0 ? T : R); if (n === "ephook") hookR = T && area(T) > 0 ? T : R;
        if (T && area(T) > 0) for (const [zn, z] of ZONES) if (persist("tz" + n + zn, area(clip(T, z)) / area(T) > 0.1, f, 2)) out.push(`f${f} ${nice}${n === "ephook" ? "" : " text"} under the ${zn}`);
        if (n !== "card") for (const [k, I] of faces) if (persist("pf" + n + k, area(clip(R, I.rF)) / Math.max(1e-6, area(I.rF)) > 0.25, f, 2)) out.push(`f${f} ${nice} covers ${k}'s face`);
        if (n !== "ephook" && persist("pb" + n, area(clip(R, { x0: 0, y0: 0.6, x1: 1, y1: 0.8 })) / area(R) > 0.15, f, 2)) out.push(`f${f} ${nice} in the caption band (keep panels out of 0.6-0.8)`);
        if (n === "ephook") hookSeen = hookSeen || (f === 0 ? (cv?.__txt || "?") : null); });
      // void: you can see outside the set (indoors: any ray that hits nothing; outdoors: a ray going down that hits no ground)
      const indoor = ["room", "hall", "dev"].includes(S.look) || !!S.studio || !!S.closedRoom, fogFar = sc.fog ? sc.fog.far : 3000, blobD = Math.min(2.5, ((S.dof && S.dof[1]) || 14) / 4), blobs = new Map(), zf = new Map(), sameImg = (a, b) => { if (a === b) return true; if (!a || !b || a.width !== b.width || a.height !== b.height) return false; const hs2 = (im) => { if (IMGH.has(im)) return IMGH.get(im); let hv = null; try { const c = im.getContext ? im : Object.assign(document.createElement("canvas"), { width: im.width, height: im.height }); if (!im.getContext) c.getContext("2d").drawImage(im, 0, 0); const dd = c.getContext("2d").getImageData(0, 0, im.width, im.height).data; hv = 0; for (let i = 0; i < dd.length; i += 7) hv = (hv * 31 + dd[i]) | 0; } catch (e) { hv = null; } IMGH.set(im, hv); return hv; }; const x = hs2(a); return x !== null && x === hs2(b); }, po = (o) => { const m = mat0(o); return m.polygonOffset ? `${m.polygonOffsetFactor || 0}/${m.polygonOffsetUnits || 0}` : "0"; }; let vc = 0;
      // the rays reach as far as the camera really sees (cam.far): 3000 = the engine default, so identical for every episode that keeps it (TOWN Ep26 sets 14000 for its far wides)
      for (let gy = 0; gy < 16; gy++) for (let gx = 0; gx < 9; gx++) { rc.setFromCamera(new THREE.Vector2(((gx + 0.5) / 9) * 2 - 1, 1 - ((gy + 0.5) / 16) * 2), cam); rc.near = 0; rc.far = cam.far || 3000; const d = rc.ray.direction;
        const hs = rc.intersectObjects(occl, false), h = hs[0];
        // (a different polygonOffset = the GPU's own fix for a surface lying on another: the decal always wins, no flicker)
        // z-fight (TOWN Ep26, 21 Dec 2026: the PC's graphics card flickered layered ground the cloud render drew clean): the first two surfaces a ray
        // meets belong to different meshes, face the same way and lie closer than ~4 steps of a 24-bit depth buffer at that distance
        if (h && hs[1] && hs[1].object !== h.object && h.face && hs[1].face && mat0(h.object).visible !== false && mat0(hs[1].object).visible !== false && po(h.object) === po(hs[1].object)) {
          const dz = hs[1].distance - h.distance, eps = 4 * h.distance * h.distance / ((cam.near || 0.2) * 16777216);
          if (dz < Math.max(eps, 1e-4)) { const n0 = h.face.normal.clone().transformDirection(h.object.matrixWorld), n1 = hs[1].face.normal.clone().transformDirection(hs[1].object.matrixWorld);
            const wa = who(h.object), wb = who(hs[1].object), ma = mat0(h.object), mb = mat0(hs[1].object);
            /* a flicker you can SEE: two different objects that look different (a model's own parts, e.g. a face on a head, and two pieces of the same
               colour + texture, e.g. two sidewalk strips crossing at a corner, flicker invisibly) */
            const look = ma === mb || (sameImg(ma.map && ma.map.image, mb.map && mb.map.image) && ma.color && mb.color && ma.color.equals(mb.color));
            if (Math.abs(n0.dot(n1)) > 0.9 && wa !== wb && !look) { const key = [wa, wb].sort().join(" / "); zf.set(key, (zf.get(key) || 0) + 1); } } }
        if (h && h.distance < blobD && !h.object.userData.ground && !flat(h.object)) { const key = who(h.object); blobs.set(key, (blobs.get(key) || 0) + 1); }
        if (indoor ? !h : d.y < -0.03 && cp.y / -d.y < fogFar * 0.85 && (!h || h.distance > cp.y / -d.y + 3)) vc++; }
      for (const [key, n] of blobs) if (persist("bl" + key, n >= 9, f, 3)) out.push(`f${f} ${key} blob in front of the lens (${Math.round(n / 1.44)}% of the frame)`);
      for (const [key, n] of zf) if (persist("zf" + key, n >= 2, f, 2)) out.push(`f${f} z-fight (flickers on the PC): ${key} (${Math.round(n / 1.44)}% of the frame)`);
      if (persist("void", vc > 0, f, 2)) out.push(`f${f} void visible (${Math.round(vc / 1.44)}% of the frame)`);
      // mirrored labels (text seen from behind, flipped by a negative scale, or drawn mirrored)
      for (const o of occl) { const mm = mat0(o), cv = mm.map?.image; if (!cv || !cv.__txt || ownerOf.has(o)) continue; const s = sph(o); if (s.radius > 30 || s.center.distanceTo(cp) > 60) continue;
        const r = rect(new B3().setFromObject(o)); if (!r || r.n < 8 || r.y1 - r.y0 < 0.012 || inFr(r) < 0.5) continue;
        const e = o.matrixWorld.elements, det = new THREE.Matrix3().setFromMatrix4(o.matrixWorld).determinant(), dot = new V(e[8], e[9], e[10]).dot(new V().subVectors(cp, s.center));
        const plane = o.geometry.type === "PlaneGeometry", side = mm.side ?? 0, seen = !plane || side === 2 || (side === 0 && dot > 0) || (side === 1 && dot < 0);
        const mir = ((plane ? (det < 0) !== (dot < 0) : det < 0) !== ((mm.map.repeat?.x ?? 1) < 0)) || !!cv.__mir; if (!seen || !mir) continue;
        const h = hit(s.center); if (h && h.object !== o && h.distance < s.center.distanceTo(cp) - 0.3) continue;
        if (persist("mr" + o.uuid, true, f, 1)) out.push(`f${f} "${cv.__txt.slice(0, 16)}" label mirrored`); }
      // 🔴 NOTES: the owner's notes as rules (checks.txt)
      for (const R of RULES) { if (f < R.a || f > R.b) continue;
        if (R.kind === "notext") { const re = new RegExp(R.who, "i"); let hit = null;
          for (const top of [sc, uiScene]) top.traverse((o) => { const im = (o.isMesh || o.isSprite) && o.material?.map?.image; if (!hit && im?.__tx?.length && vis(o)) hit = im.__tx.find((x) => re.test(x)) || null; });
          if (hit) out.push(`f${f} NOTE text "${hit.slice(0, 50)}" must not appear (owner note: ${R.note || "checks.txt"})`); continue; }
        if (R.kind === "noexpr") { const c = CH[R.who]; if (!c) { out.push(`f${f} ${R.who} NOTE rule names nothing in the scene (fix checks.txt)`); continue; }
          const r = vis(c.root) ? rect(new B3().setFromObject(c.root)) : null;
          if (r && area(clip(r)) > 0 && c.__expr && new RegExp("^(" + R.ex + ")$", "i").test(c.__expr)) out.push(`f${f} ${R.who} NOTE expression "${c.__expr}" must never show (owner note: ${R.note || "checks.txt"})`); continue; }
        if (R.kind === "star") {   // 🔴 2-second test (owner, 10 Dec 2026): the strange thing / the reacting face is big, open-eyed and uncovered
          const c = CH[R.who], nm = R.who.replace(/^prop:/, ""), mh = R.min || (c ? 0.1 : 0.08), why = ` (2-second test${R.note ? ": " + R.note : ""})`; let r = null, bad = null;
          if (c) { const I = info[R.who]; r = I && I.rF;
            if (!I || !vis(c.root) || !r || r.n !== 8 || inFr(r) < 0.97 || I.facing <= 0.3 || hidF[R.who]) bad = "face not clearly in frame"; else if (c.__expr === "sleep") bad = "eyes shut (sleep)"; }
          else { let named = uiR.has(nm); const rs = named ? [uiR.get(nm)] : [];
            sc.traverse((o) => { if (o.userData.name !== nm) return; named = true; if (!vis(o)) return; const q = rect(new B3().setFromObject(o)); if (q && area(clip(q)) > 0) rs.push(q); });
            if (!named) uiScene.traverse((m) => { if ((ovName.get(m) || m.userData.name) === nm) named = true; });
            if (!named) { out.push(`f${f} ${R.who} STAR names nothing in the scene (fix checks.txt)`); continue; }
            r = rs.length ? rs.reduce((u, q) => ({ x0: Math.min(u.x0, q.x0), y0: Math.min(u.y0, q.y0), x1: Math.max(u.x1, q.x1), y1: Math.max(u.y1, q.y1) })) : null;
            bad = !r ? "not in frame" : inFr(r) < 0.8 ? "cut by the frame edge" : null; }
          if (!bad) { const h = Math.min(r.y1, 1) - Math.max(r.y0, 0), z = ZONES.find(([, q]) => area(clip(r, q)) / area(r) > 0.25);
            bad = h < mh ? `too small (${Math.round(h * 100)}% of the frame height, needs ${Math.round(mh * 100)}%)` : hookR && area(clip(r, hookR)) / area(r) > 0.1 ? "under the hook text" : z ? `under the ${z[0]}` : null; }
          if (bad) out.push(`f${f} ${R.who} STAR ${bad}${why}`); continue; }
        const objs = R.who.startsWith("prop:") ? (() => { const r = []; sc.traverse((o) => { if (o.userData.name === R.who.slice(5)) r.push(o); }); return r; })() : CH[R.who] ? [CH[R.who].root] : null;
        if (!objs || !objs.length) { out.push(`f${f} ${R.who} NOTE rule names nothing in the scene (fix checks.txt)`); continue; }
        const seen = objs.some((o) => { if (!vis(o)) return false; const r = rect(new B3().setFromObject(o)); return !!r && area(clip(r)) > 0; }), I = info[R.who];
        const faceOk = !!I && I.facing > 0.3 && I.rF && I.rF.n === 8 && inFr(I.rF) > 0.97 && !hidF[R.who], why = ` (owner note: ${R.note || "checks.txt"})`;
        if (R.kind === "absent" && seen) out.push(`f${f} ${R.who} NOTE must not be in frame${why}`);
        if (R.kind === "present" && !seen) out.push(`f${f} ${R.who} NOTE must be in frame${why}`);
        if (R.kind === "face" && !faceOk) out.push(`f${f} ${R.who} NOTE face must be visible${why}`); } }
    prevF = f; }
  // 🔴 frame 0 hook text (3-6 words) + end card 1 s max
  if (LOOK && fs.includes(0)) { const wds = (hookSeen || "").split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
    if (BRIGHT0) { if (hookSeen) out.push(`f0 hook-text box over the picture ("${hookSeen}"): rule 15 (13 Dec 2026) has none; the burned-in line-1 caption carries the words`); }
    else if (!hookSeen) out.push("f0 hook text missing at frame 0"); else if (wds < 3 || wds > 6) out.push(`f0 hook text has ${wds} words (3-6: "${hookSeen}")`); }
  if (LOOK && fs.includes(0) && STAR0 && !RULES.some((R) => R.kind === "star" && R.a === 0)) out.push("f0 no star at frame 0: checks.txt needs  star <who> 0  for the strange thing + the reacting face (2-second test, owner 10 Dec 2026)");
  // 🔴 motion in the first 0.4 s (camera, characters, H.actor props) + captions clear of the Like/Share buttons, max 2 lines
  if (LOOK && fs.includes(0)) { const sig = (f) => { window.stageFrame(f); sc.updateMatrixWorld(true); const v = new THREE.Vector3(), m = new Map([["cam", cam.position.clone()], ["camq", cam.quaternion.clone()]]);
      for (const [k, c] of Object.entries(CH)) if (vis(c.root)) for (const [j, o] of Object.entries({ r: c.root, h: c.headG, l: c.L?.wr, rr: c.R?.wr, ll: c.LL?.an, rl: c.RL?.an })) if (o) m.set(k + j, o.getWorldPosition(v).clone());
      (window.EPACTORS || []).forEach((a, i) => { if (vis(a)) m.set("a" + i, a.getWorldPosition(v).clone()); }); return m; };
    const a = sig(0), b = sig(12); let mv = 0; for (const [k, p] of a) { const q = b.get(k); if (!q) { mv = 1; continue; } mv = Math.max(mv, k === "camq" ? p.angleTo(q) * 20 : p.distanceTo(q)); }
    for (const k of b.keys()) if (!a.has(k)) mv = 1;
    if (mv < 0.05) out.push("f0 nothing moves in the first 0.4 s (camera, characters and props all still): frame 0 needs motion"); }
  if (LOOK) for (const c of capR) { if (c.x1 > 0.89) out.push(`f${Math.round(c.s * 30)} captions "${c.t}" run under the Like/Share buttons (to x ${c.x1.toFixed(2)}, max 0.89): shorter phrase`);
    if (c.n > 2) out.push(`f${Math.round(c.s * 30)} captions "${c.t}" wrap to ${c.n} lines (max 2)`); }
  if (LOOK && NF > 0 && W.ov.card) { let first = -1; for (let f = Math.max(0, NF - 60); f < NF; f++) { window.stageFrame(f); if (vis(W.ov.card)) { first = f; break; } }
    if (first >= 0 && (NF - first) / 30 > 1.04) out.push(`f${first} end card shows ${((NF - first) / 30).toFixed(2)} s (max 1 s)`); }
  // 🔴 style 2: the camera keeps moving (push-in / drift on every shot). A still camera for more than 1 s = flagged.
  if (LOOK && STYLE >= 2) { let s0 = null;
    const flush = (fe) => { if (s0 !== null && fe - s0 > 30) out.push(`f${s0} camera stands still for ${((fe - s0) / 30).toFixed(1)} s (style 2: every shot pushes in or drifts, H.move)`); };
    for (let i = 1; i < camLog.length; i++) { const [f, p, q, fov] = camLog[i], [, p0, q0, fov0] = camLog[i - 1];
      const still = p.distanceTo(p0) < 0.004 * (f - camLog[i - 1][0]) && q.angleTo(q0) < 0.0004 && Math.abs(fov - fov0) < 0.01;
      if (still) { if (s0 === null) s0 = camLog[i - 1][0]; } else { flush(camLog[i - 1][0]); s0 = null; } }
    flush(camLog.length ? camLog[camLog.length - 1][0] : 0); }
  return out.length + " problems\n" + out.join("\n"); };
const args = [frames, Number(process.env.MIN || 0.25), process.env.DETAIL === "1", process.env.LOOK !== "0", NF, RULES, CAPS, process.env.FACES === "1", STYLE, STAR0, BRIGHT0];
await pg.evaluate(async (font) => { if (!document.fonts.check(`20px ${font}`)) { try { const ff = new FontFace(font, `url(/${font}.ttf)`); await ff.load(); document.fonts.add(ff); } catch (e) { console.log(e); } } }, CAPS.font);
console.log(await pg.evaluate(check, args));
await b.close(); server.close();
