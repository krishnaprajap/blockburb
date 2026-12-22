// test.mjs: /anim/index.js in the real render browser, for both engines: it loads, and every value is the same in any frame order. (npm test, ~3 s)
import { createRequire } from "module"; import http from "http"; import fs from "fs"; import path from "path"; import { execSync } from "child_process"; import { fileURLToPath } from "url";
const E = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let require = createRequire(path.join(E, "render.mjs")); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright"), browser = await chromium.launch(); let bad = 0;
const ok = (n, c, extra = "") => { console.log(`${c ? "ok  " : "FAIL"} ${n} ${c ? "" : extra}`); if (!c) bad++; };
for (const eng of ["web", "flat"]) {
  const srv = http.createServer((q, r) => {
    if (q.url === "/") { r.writeHead(200, { "Content-Type": "text/html" }); r.end("<!doctype html>"); return; }
    fs.readFile(path.join(E, eng, q.url), (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": "text/javascript" }); r.end(d); });
  });
  await new Promise((r) => srv.listen(0, r));
  const page = await browser.newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(e.message)); page.on("console", (m) => { if (/error|warning/.test(m.type())) errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${srv.address().port}/`);
  const R = await page.evaluate(async () => {
    const { gsap, track, springAt, Motion, CustomEase } = await import("/anim/index.js");
    CustomEase.create("t", "M0,0 C0.2,0 0.1,1 1,1");
    const make = () => track({ x: 0, y: 20, s: 1, px: 0, py: 0 }, (tl, s) => tl
      .to(s, { y: 0, duration: 0.6, ease: "bounce.out" }).to(s, { s: 0.8, duration: 0.1, yoyo: true, repeat: 3 })
      .to(s, { y: 5, x: 3, duration: 0.5, ease: "t" }).to(s, { x: "+=2", duration: 0.4, ease: "elastic.out(1,0.4)" })
      .to(s, { motionPath: { path: [{ px: 0, py: 0 }, { px: 4, py: 6 }, { px: 8, py: 0 }] }, duration: 0.5 }, 0));
    const N = 90, val = (tr, f) => JSON.stringify([tr(f / 30), springAt(f / 30, 0, 1)]);
    const a = make(), b = make(), fwd = [], back = []; for (let f = 0; f < N; f++) fwd[f] = val(a, f); for (let f = N - 1; f >= 0; f--) back[f] = val(b, f);
    await new Promise((r) => setTimeout(r, 300));   // the clock must change nothing
    const jump = [89, 3, 40, 0, 17, 60].every((f) => val(a, f) === fwd[f] && val(make(), f) === fwd[f]);
    return { gsap: gsap.version, spring: typeof Motion.spring, same: fwd.every((v, i) => v === back[i]), jump, moves: new Set(fwd).size, start: JSON.parse(fwd[0]), end: JSON.parse(fwd[N - 1]) };
  });
  ok(`${eng}: gsap ${R.gsap} + motion load`, R.spring === "function");
  ok(`${eng}: backwards = forwards`, R.same); ok(`${eng}: jumping to a frame = playing to it`, R.jump);
  ok(`${eng}: it moves`, R.moves > 50, R.moves);
  ok(`${eng}: start + end values`, R.start[0].y === 20 && R.start[1] === 0 && R.end[0].y === 5 && Math.abs(R.end[0].x - 5) < 0.01 && Math.abs(R.end[0].px - 8) < 0.01 && Math.abs(R.end[1] - 1) < 0.01, JSON.stringify([R.start, R.end]));
  ok(`${eng}: no errors in the page`, !errs.length, errs.join(" | "));
  srv.close();
}
await browser.close(); console.log(bad ? `${bad} FAILED` : "ANIM TEST PASS"); process.exit(bad ? 1 : 0);
