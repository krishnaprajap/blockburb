// verify.mjs [epDir]: load the engine headless (NO rendering) and print a digest of shots + the float check.
// Used to prove a refactor changed nothing: run before and after, the output must be identical.
import { createRequire } from "module"; import { execSync } from "child_process"; import http from "http"; import fs from "fs"; import path from "path";
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright");
const root = path.join(path.dirname(new URL(import.meta.url).pathname), "web"), ep = path.resolve(process.argv[2] || ".");
const MIME = { ".js": "text/javascript", ".ttf": "font/ttf", ".html": "text/html" };
const server = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const p = u.startsWith("/ep/") ? path.join(ep, u.slice(4)) : path.join(root, u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); r.end(d); }); });
await new Promise((r) => server.listen(0, r));
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const pg = await b.newPage();
let errs = 0; pg.on("pageerror", (e) => { errs++; console.log("PAGEERROR", e.message); });
await pg.goto(`http://127.0.0.1:${server.address().port}/index.html`); await pg.waitForFunction("window.ready === true", null, { timeout: 180000 });
const frames = (process.env.FRAMES || "20,150,200,270,310,360,400,460,515,600,670,730,800,950,955,961,970,992,1000,1200,1509,1621,1715").split(",").map(Number);
console.log(JSON.stringify(await pg.evaluate((fs) => window.shotDigest(fs), frames)));
console.log((await pg.evaluate(() => window.floatCheck())).split("\n")[0]);
console.log("pageerrors", errs);
await b.close(); server.close();
