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
const exact = ([fs, MIN]) => { const CH = window.CH, sc = CH.patch.root.parent, V = CH.patch.root.position.constructor, out = [];
  const own = new Set(); for (const c of Object.values(CH)) c.root.traverse((o) => own.add(o));
  const vis = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const obbs = (root, skip) => { const a = []; root.updateMatrixWorld(true); root.traverse((o) => { if (!o.isMesh || !o.geometry || !vis(o) || (skip && skip(o))) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox, c = bb.getCenter(new V()).applyMatrix4(o.matrixWorld), e = o.matrixWorld.elements;
    const ax = [0, 1, 2].map((i) => new V(e[i * 4], e[i * 4 + 1], e[i * 4 + 2])), s = ax.map((v) => v.length()); ax.forEach((v) => v.normalize());
    const h = bb.getSize(new V()).multiplyScalar(0.5).toArray().map((v, i) => v * s[i] - 0.08); if (h.some((v) => v <= 0)) return; a.push({ c, ax, h }); }); return a; };
  const pen = (A, B) => { const L = [...A.ax, ...B.ax]; for (const a of A.ax) for (const b of B.ax) { const x = new V().crossVectors(a, b); if (x.lengthSq() > 1e-6) L.push(x.normalize()); }
    const d = new V().subVectors(B.c, A.c); let m = 1e9; for (const l of L) { const p = A.h.reduce((t, h, i) => t + h * Math.abs(A.ax[i].dot(l)), 0) + B.h.reduce((t, h, i) => t + h * Math.abs(B.ax[i].dot(l)), 0) - Math.abs(d.dot(l)); if (p <= 0) return 0; m = Math.min(m, p); } return m; };
  const big = (o) => o.userData.ground || o.userData.nd === "hide";
  for (const f of fs) { window.clipCheck([f], 1e9);   // runs the shot for frame f
    const chars = Object.entries(CH).filter(([, c]) => c.root.visible).map(([k, c]) => [k, c, obbs(c.root)]);
    for (const [k, c, ps] of chars) { const p0 = c.root.position; let worst = 0, what = "";
      for (const g of sc.children) { if (own.has(g) || !g.visible || big(g) || Math.hypot(g.position.x - p0.x, g.position.z - p0.z) > 30) continue;
        for (const B of obbs(g, big)) { if (B.h[0] > 15 || B.h[1] > 15 || B.h[2] > 15) continue; for (const A of ps) { const d = pen(A, B); if (d > worst) { worst = d; what = (g.userData.kind || "prop") + "@" + g.position.toArray().map((v) => v.toFixed(1)).join(","); } } } }
      if (worst > MIN) out.push(`f${f} ${k} into ${what} depth ${worst.toFixed(2)}`); }
    for (let i = 0; i < chars.length; i++) for (let j = i + 1; j < chars.length; j++) { let w = 0; for (const A of chars[i][2]) for (const B of chars[j][2]) w = Math.max(w, pen(A, B)); if (w > MIN) out.push(`f${f} ${chars[i][0]} into ${chars[j][0]} depth ${w.toFixed(2)}`); } }
  return out.length + " clips (exact)\n" + out.join("\n"); };
const args = [frames, Number(process.env.MIN || 0.25)];
console.log(await pg.evaluate(process.env.LEGACY === "1" ? ([fs, m]) => window.clipCheck(fs, m) : exact, args));
await b.close(); server.close();
