// usage: node render.mjs <outDir> "<frames>"   frames: "0-1255" | "5,40,100" | "0-100:4"
// env: RESUME=1 skip existing, SCALE=2 renders at 2x (2160x3840), Q jpeg quality
import { createRequire } from "module";
import { fileURLToPath } from "url";
import http from "http";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
// Playwright: local node_modules first, else the global install (cloud sessions have it preinstalled)
let require = createRequire(import.meta.url);
try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright");

const outDir = process.argv[2] || "frames";
const spec = process.argv[3] || "0";
// episode.json "renderer": "flat2d" = the Flat Animation canvas renderer (engine/flat/, same renderFrame contract); default = the 3D engine (engine/web/)
let flat = false; try { flat = JSON.parse(fs.readFileSync("episode.json", "utf8")).renderer === "flat2d"; } catch {}
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), flat ? "flat" : "web");
fs.mkdirSync(outDir, { recursive: true });

const frames = [];
for (const part of spec.split(",")) {
  const [rng, step] = part.split(":");
  if (rng.includes("-")) { const [a, b] = rng.split("-").map(Number); for (let f = a; f <= b; f += Number(step || 1)) frames.push(f); }
  else frames.push(Number(rng));
}
const MIME = { ".ttf": "font/ttf", ".otf": "font/otf", ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  const p = u.startsWith("/ep/") ? path.join(process.cwd(), u.slice(4)) : path.join(root, u);   // /ep/ = the episode folder you run from
  fs.readFile(p, (e, d) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); res.end(d);
  });
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;
const browser = await chromium.launch({
  headless: true,
  // GPU=1: use the real graphics card (owner's PC). Default = CPU software rendering (cloud machine has no GPU).
  args: process.env.GPU === "1"
    ? ["--use-angle=" + (process.platform === "win32" ? "d3d11" : "default"), "--enable-gpu", "--ignore-gpu-blocklist", "--enable-webgl", "--disable-dev-shm-usage"]
    : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-gpu-sandbox", "--enable-webgl", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
page.on("console", (m) => { const t = m.text(); if (!/GPU stall|swiftshader/i.test(t)) console.log("[page]", t); });
page.on("pageerror", (e) => { console.error("[pageerror]", e.message); process.exitCode = 2; });
await page.goto(`http://127.0.0.1:${port}/index.html${process.env.SCALE ? "?scale=" + process.env.SCALE : ""}`);
await page.waitForFunction("window.ready === true", null, { timeout: 180000 });
// main.js quietly draws the old v1.01 story when an episode's story.js fails to load (a typo, a missing file),
// and every later check would pass on those wrong frames: stop here instead (hq/MISTAKES.md E5)
if (fs.existsSync("story.js")) {
  const bad = await page.evaluate(() => import("/ep/story.js").then(() => "", (e) => String((e && e.stack) || e)));
  if (bad) { console.error("STORY DID NOT LOAD (the frames would show the old v1.01 story): " + bad); await browser.close(); server.close(); process.exit(2); }
}
const q = Number(process.env.Q || 0.95);
let done = 0; const t0 = Date.now();
for (const f of frames) {
  const file = path.join(outDir, `f${String(f).padStart(4, "0")}.jpg`);
  if (process.env.RESUME && fs.existsSync(file) && fs.statSync(file).size > 1000) { done++; continue; }
  const url = await page.evaluate(([f, q]) => window.renderFrame(f, q), [f, q]);
  fs.writeFileSync(file, Buffer.from(url.split(",")[1], "base64"));
  done++;
  if (done % 10 === 0 || frames.length < 40) {
    const el = (Date.now() - t0) / 1000;
    console.log(`frame ${f}  ${done}/${frames.length}  ${(el / done).toFixed(2)} s/f  elapsed ${el.toFixed(0)} s`);
  }
}
await browser.close();
server.close();
console.log("DONE", done);
