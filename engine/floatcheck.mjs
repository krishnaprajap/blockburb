// floatcheck.mjs: list every placed object whose bottom does not sit on the ground under it (floating or sunk)
import { createRequire } from "module"; import { execSync } from "child_process"; import http from "http"; import fs from "fs"; import path from "path";
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright"); const root = path.join(path.dirname(new URL(import.meta.url).pathname), "web");
const server = http.createServer((q, r) => { const p = path.join(root, q.url.split("?")[0]); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": p.endsWith(".js") ? "text/javascript" : p.endsWith(".ttf") ? "font/ttf" : "text/html" }); r.end(d); }); });
await new Promise((r) => server.listen(0, r));
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const pg = await b.newPage();
await pg.goto(`http://127.0.0.1:${server.address().port}/index.html`); await pg.waitForFunction("window.ready === true", null, { timeout: 180000 });
console.log(await pg.evaluate(() => window.floatCheck()));
await b.close(); server.close();
