// skin_cover.mjs [step] : run in this folder after ANY change to the monster's moves, rig or proxies (monster_skin.py).
// The gate checks his invisible proxy boxes, not the model; this proves the boxes really hold the model: for every `step`-th frame
// (default 3) it poses him like the render does and measures how far any vertex of the skinned model sits outside every box.
// PASS = no vertex more than 0.1 outside in any frame. Also runs a planted case (the model shifted 1.0 sideways) that MUST read out,
// so the test can't go blind.
import { createRequire } from "module"; import { execSync } from "child_process"; import http from "http"; import fs from "fs"; import path from "path";
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright");
const ep = process.cwd(), root = path.join(path.dirname(new URL(import.meta.url).pathname), "../../../engine/web");
const NF = JSON.parse(fs.readFileSync("episode.json", "utf8")).frames, step = Number(process.argv[2] || 3);
const MIME = { ".js": "text/javascript", ".ttf": "font/ttf", ".html": "text/html", ".json": "application/json" };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const p = u.startsWith("/ep/") ? path.join(ep, u.slice(4)) : path.join(root, u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); r.end(d); }); });
await new Promise((r) => srv.listen(0, r));
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const pg = await b.newPage();
pg.on("pageerror", (e) => console.log("PAGEERROR", e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await pg.waitForFunction("window.ready === true", null, { timeout: 180000 });
const probe = (f, shift) => pg.evaluate(([f, shift]) => {
  window.stageFrame(f); const { THREE, scene } = window.CHK, L = window.CH.lanky; scene.updateMatrixWorld(true);
  if (!L || !L.root.visible) return null;
  let gm = null; scene.traverse((o) => { if (o.userData && o.userData.ndDraw) gm = o; });
  const px = []; L.root.traverse((o) => { if (o.isMesh && o.userData.proxy) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); px.push([new THREE.Matrix4().copy(o.matrixWorld).invert(), o.geometry.boundingBox, o.userData.proxy]); } });
  const S = new THREE.Vector3().setFromMatrixScale(L.root.matrixWorld).x, pos = gm.geometry.attributes.position.array, M = gm.matrixWorld, v = new THREE.Vector3(), q = new THREE.Vector3();
  let worst = 0, wb = "";
  for (let i = 0; i < pos.length / 3; i++) {
    v.set(pos[3 * i], pos[3 * i + 1], pos[3 * i + 2]).applyMatrix4(M); v.x += shift;
    let best = Infinity, bb = "";
    for (const [inv, bx, name] of px) { q.copy(v).applyMatrix4(inv);
      const d = Math.hypot(Math.max(bx.min.x - q.x, 0, q.x - bx.max.x), Math.max(bx.min.y - q.y, 0, q.y - bx.max.y), Math.max(bx.min.z - q.z, 0, q.z - bx.max.z)) * S;
      if (d < best) { best = d; bb = name; } if (best === 0) break; }
    if (best > worst) { worst = best; wb = bb; } }
  return { worst, wb };
}, [f, shift]);
const planted = await probe(Math.round(NF / 2), 1.0);
let bad = 0, worst = 0, at = "";
for (let f = 0; f < NF; f += step) { const r = await probe(f, 0); if (!r) continue; if (r.worst > worst) { worst = r.worst; at = `f${f} ${r.wb}`; } if (r.worst > 0.1) { bad++; console.log(`f${f} a vertex ${r.worst.toFixed(2)} outside the boxes (near ${r.wb})`); } }
await b.close(); srv.close();
const blind = !planted || planted.worst < 0.5;
console.log(`skin_cover: frames 0-${NF - 1} every ${step}: worst ${worst.toFixed(3)} (${at || "-"}); planted shift reads ${planted ? planted.worst.toFixed(2) : "n/a"}`);
console.log(bad || blind ? `FAIL${blind ? " (the planted case did not read out: the test is blind)" : ""}` : "PASS");
process.exit(bad || blind ? 1 : 0);
