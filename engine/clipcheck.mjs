// clipcheck.mjs [epDir] : no-render check that characters don't go through props, sets or each other.
// FRAMES="0-839:6" (default) or "10,200,350". MIN=0.25 = smallest penetration (units) reported. Run before every full render.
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
console.log(await pg.evaluate(([fs, m]) => window.clipCheck(fs, m), [frames, Number(process.env.MIN || 0.25)]));
await b.close(); server.close();
