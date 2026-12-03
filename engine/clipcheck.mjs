// clipcheck.mjs [epDir] : no-render check that characters don't go through props, sets or each other.
// FRAMES="0-839:6" (default) or "10,200,350". MIN=0.25 = smallest penetration (units) reported. Run before every full render.
// Exact rotated-box check by default (LEGACY=1 = old world-aligned boxes, which flag turned heads / angled props by mistake).
import { createRequire } from "module"; import { execSync } from "child_process"; import http from "http"; import fs from "fs"; import path from "path";
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright");
const root = path.join(path.dirname(new URL(import.meta.url).pathname), "web"), ep = path.resolve(process.argv[2] || ".");
const MIME = { ".js": "text/javascript", ".ttf": "font/ttf", ".html": "text/html" };
const server = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const p = u.startsWith("/ep/") ? path.join(ep, u.slice(4)) : path.join(root, u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); r.end(d); }); });
await new Promise((r) => server.listen(0, r));
const frames = []; for (const part of (process.env.FRAMES || "0-839:6").split(",")) { const [rng, st] = part.split(":"); if (rng.includes("-")) { const [a, b] = rng.split("-").map(Number); for (let f = a; f <= b; f += Number(st || 1)) frames.push(f); } else frames.push(Number(rng)); }
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const pg = await b.newPage();
pg.on("pageerror", (e) => console.log("PAGEERROR", e.message));
await pg.goto(`http://127.0.0.1:${server.address().port}/index.html`); await pg.waitForFunction("window.ready === true", null, { timeout: 180000 });
// default = EXACT check with rotated boxes (no false alarms from turned heads or props at an angle). LEGACY=1 = the old world-aligned check.
const exact = ([fs, MIN, DETAIL]) => { const CH = window.CH, sc = CH.patch.root.parent, V = CH.patch.root.position.constructor, out = [];
  let own = new Set();
  const vis = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  // boxes per mesh in its own space; hollow shapes (lathe = fountain rim/bowls, open cone = umbrella canopy, tube = water arcs) become rings/segments of small boxes, not one solid box
  const parts = (g) => { const p = g.parameters || {}, X3 = () => [new V(1, 0, 0), new V(0, 1, 0), new V(0, 0, 1)]; let prof = null;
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
  const obbs = (root, skip) => { const a = []; root.updateMatrixWorld(true); root.traverse((o) => { if (!o.isMesh || !o.geometry || !vis(o) || (skip && skip(o))) return; const e = o.matrixWorld.elements;
    for (const L of parts(o.geometry)) { const c = L.c.clone().applyMatrix4(o.matrixWorld), ax = L.ax.map((v) => new V(e[0] * v.x + e[4] * v.y + e[8] * v.z, e[1] * v.x + e[5] * v.y + e[9] * v.z, e[2] * v.x + e[6] * v.y + e[10] * v.z)), s = ax.map((v) => v.length()); ax.forEach((v) => v.normalize());
      const h = L.h.map((v, i) => v * s[i] - 0.08); if (h.some((v) => v <= 0)) continue; a.push({ c, ax, h }); } }); return a; };
  const pen = (A, B) => { const L = [...A.ax, ...B.ax]; for (const a of A.ax) for (const b of B.ax) { const x = new V().crossVectors(a, b); if (x.lengthSq() > 1e-6) L.push(x.normalize()); }
    const d = new V().subVectors(B.c, A.c); let m = 1e9; for (const l of L) { const p = A.h.reduce((t, h, i) => t + h * Math.abs(A.ax[i].dot(l)), 0) + B.h.reduce((t, h, i) => t + h * Math.abs(B.ax[i].dot(l)), 0) - Math.abs(d.dot(l)); if (p <= 0) return 0; m = Math.min(m, p); } return m; };
  const big = (o) => o.userData.ground || o.userData.nd === "hide";
  window.CLIPDETAIL = DETAIL; for (const f of fs) { window.clipCheck([f], 1e9);   // runs the shot for frame f
    own = new Set(); for (const c of Object.values(CH)) c.root.traverse((o) => own.add(o));   // per frame: episodes may add characters in their first shot
    const chars = Object.entries(CH).filter(([, c]) => c.root.visible).map(([k, c]) => [k, c, obbs(c.root)]);
    for (const [k, c, ps] of chars) { const p0 = c.root.position; let worst = 0, what = "";
      for (const g of sc.children) { if (own.has(g) || !g.visible || big(g) || Math.hypot(g.position.x - p0.x, g.position.z - p0.z) > 30) continue;
        for (const B of obbs(g, (o) => big(o) || (g.userData.holder === k && o.userData.grip))) { if (B.h[0] > 15 || B.h[1] > 15 || B.h[2] > 15) continue; for (const A of ps) { const d = pen(A, B); if (d > worst) { worst = d; what = (g.userData.kind || "prop") + "@" + g.position.toArray().map((v) => v.toFixed(1)).join(",") + (window.CLIPDETAIL ? " part c=" + B.c.toArray().map((v) => v.toFixed(1)).join(",") + " h=" + B.h.map((v) => (v + 0.08).toFixed(2)).join(",") + " charpart c=" + A.c.toArray().map((v) => v.toFixed(1)).join(",") : ""); } } } }
      if (worst > MIN) out.push(`f${f} ${k} into ${what} depth ${worst.toFixed(2)}`); }
    for (let i = 0; i < chars.length; i++) for (let j = i + 1; j < chars.length; j++) { let w = 0, dt = ""; for (const A of chars[i][2]) for (const B of chars[j][2]) { const d = pen(A, B); if (d > w) { w = d; dt = DETAIL ? ` a=${A.c.toArray().map((v) => v.toFixed(1))} b=${B.c.toArray().map((v) => v.toFixed(1))}` : ""; } } if (w > MIN) out.push(`f${f} ${chars[i][0]} into ${chars[j][0]} depth ${w.toFixed(2)}${dt}`); }
    const acts = (window.EPACTORS || []).filter(vis), nm = (o) => o.userData.name || "prop";
    for (const a of acts) { const As = obbs(a), p0 = a.position; let worst = 0, what = "";
      for (const g of sc.children) { if (g === a || own.has(g) || acts.includes(g) || !g.visible || big(g) || Math.hypot(g.position.x - p0.x, g.position.z - p0.z) > 30) continue;
        for (const B of obbs(g, big)) { if (B.h[0] > 15 || B.h[1] > 15 || B.h[2] > 15) continue; for (const A of As) { const d = pen(A, B); if (d > worst) { worst = d; what = (g.userData.kind || "prop") + "@" + g.position.toArray().map((v) => v.toFixed(1)).join(","); } } } }
      for (const [k, , ps] of chars) for (const A of (a.userData.holder === k ? obbs(a, (o) => o.userData.grip) : As)) for (const B of ps) { const d = pen(A, B); if (d > worst) { worst = d; what = k; } }
      for (const b of acts) if (b !== a) for (const A of As) for (const B of obbs(b)) { const d = pen(A, B); if (d > worst) { worst = d; what = nm(b); } }
      if (worst > MIN) out.push(`f${f} ${nm(a)} into ${what} depth ${worst.toFixed(2)}`); }
  }
  return out.length + " clips (exact)\n" + out.join("\n"); };
const args = [frames, Number(process.env.MIN || 0.25), process.env.DETAIL === "1"];
console.log(await pg.evaluate(process.env.LEGACY === "1" ? ([fs, m]) => window.clipCheck(fs, m) : exact, args));
await b.close(); server.close();
