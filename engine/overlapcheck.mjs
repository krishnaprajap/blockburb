// overlapcheck.mjs : no-render audit of the locked town + sets. Lists every pair of placed objects whose solid parts go into each other
// (exact rotated boxes, mesh level). MIN=0.3 = smallest penetration reported. Run after any change to showcase.js / sets.js / props.js.
// Usage: node engine/overlapcheck.mjs      (prints "N overlaps" + one line per pair: kinds, positions relative to the town, depth)
import { createRequire } from "module"; import { execSync } from "child_process"; import http from "http"; import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright");
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "web");
const server = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split("?")[0]));
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": { ".js": "text/javascript", ".html": "text/html", ".ttf": "font/ttf" }[path.extname(p)] || "application/octet-stream" }); r.end(d); }); });
await new Promise((r) => server.listen(0, r));
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const pg = await b.newPage();
pg.on("pageerror", (e) => console.log("PAGEERROR", e.message));
await pg.goto(`http://127.0.0.1:${server.address().port}/index.html`); await pg.waitForFunction("window.ready === true", null, { timeout: 180000 });
console.log(await pg.evaluate((MIN) => {
  const CH = window.CH, sc = CH.patch.root.parent, V = CH.patch.root.position.constructor, own = new Set(); for (const c of Object.values(CH)) c.root.traverse((o) => own.add(o));
  sc.updateMatrixWorld(true);
  const solid = (o) => o.isMesh && o.geometry && !o.userData.ground && o.userData.nd !== "hide" && !(o.material && o.material.transparent);
  const parts = (g) => { const a = []; g.traverse((o) => { if (!solid(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox, e = o.matrixWorld.elements;
    const ax = [0, 1, 2].map((i) => new V(e[i * 4], e[i * 4 + 1], e[i * 4 + 2])), s = ax.map((v) => v.length()); ax.forEach((v) => v.normalize());
    const h = bb.getSize(new V()).multiplyScalar(0.5).toArray().map((v, i) => v * s[i]); if (h[0] < 0.02 || h[1] < 0.02 || h[2] < 0.02 || Math.max(...h) > 40) return;
    a.push({ c: bb.getCenter(new V()).applyMatrix4(o.matrixWorld), ax, h }); }); return a; };
  const pen = (A, B) => { const L = [...A.ax, ...B.ax]; for (const a of A.ax) for (const b of B.ax) { const x = new V().crossVectors(a, b); if (x.lengthSq() > 1e-6) L.push(x.normalize()); }
    const d = new V().subVectors(B.c, A.c); let m = 1e9; for (const l of L) { const p = A.h.reduce((t, h, i) => t + h * Math.abs(A.ax[i].dot(l)), 0) + B.h.reduce((t, h, i) => t + h * Math.abs(B.ax[i].dot(l)), 0) - Math.abs(d.dot(l)); if (p <= 0) return 0; m = Math.min(m, p); } return m; };
  const G = sc.children.filter((g) => !own.has(g) && g.visible && (g.isGroup || g.isMesh) && !g.userData.ground).map((g) => {
    const ps = parts(g); if (!ps.length) return null; const mn = new V(1e9, 1e9, 1e9), mx = new V(-1e9, -1e9, -1e9);
    for (const p of ps) { const r = new V(p.h.reduce((t, h, i) => t + h * Math.abs(p.ax[i].x), 0), p.h.reduce((t, h, i) => t + h * Math.abs(p.ax[i].y), 0), p.h.reduce((t, h, i) => t + h * Math.abs(p.ax[i].z), 0)); mn.min(p.c.clone().sub(r)); mx.max(p.c.clone().add(r)); }
    return { g, ps, mn, mx }; }).filter(Boolean);
  const X = -4000, out = [], where = (g) => { const p = g.position; const zone = p.x > -4600 && p.x < -3400 ? "town" : p.x > -5600 && p.x < -4400 ? "room" : p.x > -6600 && p.x < -5400 ? "hall" : "office"; const ox = { town: -4000, room: -5000, hall: -6000, office: -7000 }[zone]; const bb = new (CH.patch.root.position.constructor)(); return zone + "(" + (p.x - ox).toFixed(1) + ", " + p.z.toFixed(1) + ")" + (g.userData.kind ? "" : "[" + sz(g) + "]"); };
  const sz = (g) => { const e = G.find((q) => q.g === g); return e ? [e.mx.x - e.mn.x, e.mx.y - e.mn.y, e.mx.z - e.mn.z].map((v) => v.toFixed(0)).join("x") : ""; };
  for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) { const A = G[i], B = G[j];
    if (A.mn.x > B.mx.x || B.mn.x > A.mx.x || A.mn.y > B.mx.y || B.mn.y > A.mx.y || A.mn.z > B.mx.z || B.mn.z > A.mx.z) continue;
    let w = 0; for (const a of A.ps) for (const b of B.ps) { const d = pen(a, b); if (d > w) w = d; }
    if (w > MIN) out.push(`${A.g.userData.kind || "prop"} @${where(A.g)} <> ${B.g.userData.kind || "prop"} @${where(B.g)} depth ${w.toFixed(2)}`); }
  return out.length + " overlaps\n" + out.join("\n");
}, Number(process.env.MIN || 0.3)));
await b.close(); server.close();
