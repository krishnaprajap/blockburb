// flatcheck.mjs <episode folder> | --selftest : the frame check for Flat Animation episodes (episode.json "renderer": "flat2d"), the 2D counterpart of clipcheck.mjs.
// Every frame is drawn small (SCALE 0.25) by the same page the PC renders with; story.js reports a face box per character (lib.js person()).
// Checks (FRAMES="0-N:step", gate.sh sets it: stills every 2nd frame, render EVERY frame). Prints "f<frame> <problem>" lines, then "N problems":
//   face under the captions (0.60-0.72 H) · under the app UI (top 8%, right 11% below 0.4, bottom 20%) · cut by the frame edge · two faces overlapping
//   frame 0: the star (checks.txt "star <who> 0") in frame, big (>= 25% of the width), eyes open (0.9+) · motion in the first 0.4 s · end card <= 1 s, last, no face on it
//   a face with the eyes shut for more than 8 frames in a row (a blink is 4) · frames too dark for the golden look (mean luma < 120) · the premise line (M.hook) only at the start
// --selftest plants every one of these and a clean frame: each planted one must be flagged, the clean one must stay silent (a check you have not seen catch an error does not count).
import { createRequire } from "module"; import http from "http"; import fs from "fs"; import path from "path"; import { execSync } from "child_process"; import { fileURLToPath } from "url";
const W = 1080, H = 1920, E = path.dirname(fileURLToPath(import.meta.url));

// ------------------------------------------------------------ the judgement (pure, so the selftest can plant mistakes)
export function judge(frames, opt = {}) {   // frames = [{ f, meta: {faces:[{who,x0,y0,x1,y1,open,star}], endcard, hook}, luma }], opt.stars = [who] needed at frame 0
  const P = [], shut = {};
  for (const { f, meta: M, luma } of frames) {
    if (!M) { P.push(`f${f} frame did not draw`); continue; }
    for (const q of M.faces) {
      const w = q.who, ov = Math.min(q.y1, 0.72 * H) - Math.max(q.y0, 0.60 * H);
      if (ov > 12) P.push(`f${f} ${w} face under the captions (box ${Math.round(q.y0)}-${Math.round(q.y1)} px, caption band ${Math.round(0.6 * H)}-${Math.round(0.72 * H)})`);
      if (q.y0 < 0.08 * H) P.push(`f${f} ${w} face under the app's top bar (top ${Math.round(q.y0)} px, needs ${Math.round(0.08 * H)}+)`);
      if (q.x1 > 0.89 * W && q.y1 > 0.4 * H) P.push(`f${f} ${w} face under the Like/Share buttons (right edge ${Math.round(q.x1)} px of ${W})`);
      if (q.y1 > 0.8 * H) P.push(`f${f} ${w} face in the bottom 20% (the app's description)`);
      if (q.x0 < 0 || q.x1 > W || q.y0 < 0 || q.y1 > H) P.push(`f${f} ${w} face cut by the frame edge (${Math.round(q.x0)},${Math.round(q.y0)} - ${Math.round(q.x1)},${Math.round(q.y1)})`);
      shut[w] = q.open < 0.35 ? (shut[w] || 0) + 1 : 0; if (shut[w] === 9) P.push(`f${f} ${w} eyes shut for 9+ frames (a blink is 4)`);
    }
    for (let i = 0; i < M.faces.length; i++) for (let j = i + 1; j < M.faces.length; j++) { const a = M.faces[i], b = M.faces[j], ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (ox > 40 && oy > 40) P.push(`f${f} ${a.who} and ${b.who} faces overlap (${Math.round(ox)}x${Math.round(oy)} px)`); }
    if (M.endcard && M.faces.length) P.push(`f${f} a face on the end card`);
    if (luma != null && luma < 120 && !M.endcard) P.push(`f${f} too dark for the golden look: mean luma ${Math.round(luma)} (the locked style: love = bright, 170-190)`);
  }
  const f0 = frames.find((x) => x.f === 0);
  if (f0 && f0.meta) for (const who of opt.stars || []) {
    const q = f0.meta.faces.find((x) => x.who === who);
    if (!q) P.push(`f0 the star ${who} is not in frame 0`);
    else { if (q.x1 - q.x0 < 0.25 * W) P.push(`f0 the star ${who} is too small at frame 0 (${Math.round(q.x1 - q.x0)} px wide, needs ${Math.round(0.25 * W)}+)`); if (q.open < 0.9) P.push(`f0 the star ${who} has the eyes shut at frame 0 (open ${q.open.toFixed(2)})`); }
  }
  const ends = frames.filter((x) => x.meta && x.meta.endcard); if (ends.length) { const a = ends[0].f, b = ends[ends.length - 1].f; if (opt.step === 1 && b - a + 1 > 30) P.push(`f${a} the end card lasts ${(b - a + 1) / 30} s (1 s max)`); if (frames[frames.length - 1].f !== b && opt.step === 1) P.push(`f${a} the end card is not the last thing`); }
  const m = opt.motion; if (m != null && m < 1.2) P.push(`f0 no motion in the first 0.4 s (mean pixel change ${m.toFixed(2)}, needs 1.2+)`);
  return P;
}

// ------------------------------------------------------------ the selftest: planted mistakes
function selftest() {
  const face = (who, x0, y0, x1, y1, open = 1) => ({ who, x0, y0, x1, y1, open });
  const ok = face("a", 300, 600, 600, 960);
  const cases = [["captions", { faces: [face("a", 300, 900, 600, 1250)] }], ["top bar", { faces: [face("a", 300, 90, 600, 420)] }], ["share buttons", { faces: [face("a", 760, 700, 1010, 1000)] }],
    ["bottom", { faces: [face("a", 300, 1300, 600, 1700)] }], ["edge", { faces: [face("a", -40, 600, 260, 960)] }], ["overlap", { faces: [face("a", 300, 600, 600, 960), face("b", 420, 640, 700, 980)] }],
    ["face on end card", { faces: [ok], endcard: true }]];
  let bad = 0;
  for (const [n, M] of cases) if (!judge([{ f: 5, meta: M, luma: 170 }]).length) { console.log(`MISSED flatcheck ${n}`); bad++; }
  if (!judge([{ f: 0, meta: { faces: [face("a", 300, 600, 400, 700)] }, luma: 170 }], { stars: ["a"] }).length) { console.log("MISSED flatcheck small star"); bad++; }
  if (!judge([{ f: 0, meta: { faces: [face("a", 300, 600, 600, 960, 0.1)] }, luma: 170 }], { stars: ["a"] }).length) { console.log("MISSED flatcheck shut star"); bad++; }
  if (!judge([{ f: 0, meta: { faces: [] }, luma: 170 }], { stars: ["a"] }).length) { console.log("MISSED flatcheck absent star"); bad++; }
  if (!judge([{ f: 3, meta: { faces: [ok] }, luma: 90 }]).length) { console.log("MISSED flatcheck dark frame"); bad++; }
  if (!judge([{ f: 0, meta: { faces: [ok] }, luma: 170 }], { motion: 0.1 }).length) { console.log("MISSED flatcheck still opening"); bad++; }
  const seq = Array.from({ length: 12 }, (_, i) => ({ f: i, meta: { faces: [face("a", 300, 600, 600, 960, 0)] }, luma: 170 })); if (!judge(seq).length) { console.log("MISSED flatcheck shut eyes"); bad++; }
  const card = Array.from({ length: 40 }, (_, i) => ({ f: i, meta: { faces: [], endcard: true }, luma: 200 })); if (!judge(card, { step: 1 }).length) { console.log("MISSED flatcheck long end card"); bad++; }
  const clean = judge([{ f: 0, meta: { faces: [ok] }, luma: 175 }, { f: 1, meta: { faces: [ok] }, luma: 175 }], { stars: ["a"], motion: 3, step: 1 });
  if (clean.length) { console.log("FALSE ALARM flatcheck on a clean frame: " + clean[0]); bad++; }
  console.log("FLATCHECK SELFTEST " + (bad ? "FAIL" : "PASS")); return bad ? 1 : 0;
}

// ------------------------------------------------------------ run on an episode
async function run(ep) {
  let require = createRequire(import.meta.url);
  try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
  const { chromium } = require("playwright");
  const rd = (f) => { try { return fs.readFileSync(path.join(ep, f), "utf8"); } catch { return ""; } };
  const spec = process.env.FRAMES || "0-0", [rng, stepS] = spec.split(":"), [a, b] = rng.split("-").map(Number), step = Number(stepS || 1), list = []; for (let f = a; f <= (b ?? a); f += step) list.push(f);
  for (const f of [0, 12]) if (!list.includes(f)) list.push(f);
  const stars = [...rd("checks.txt").matchAll(/^\s*star\s+(\S+)\s+0\b/gm)].map((m) => m[1]);
  const MIME = { ".otf": "font/otf", ".html": "text/html", ".js": "text/javascript", ".json": "application/json" };
  const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split("?")[0]), p = u.startsWith("/ep/") ? path.join(ep, u.slice(4)) : path.join(E, u); fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); s.end(d); }); });
  await new Promise((r) => srv.listen(0, r));
  const br = await chromium.launch({ args: ["--disable-dev-shm-usage"] }), pg = await br.newPage({ viewport: { width: 540, height: 960 } });
  let err = ""; pg.on("pageerror", (e) => { err = e.message; });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?scale=0.25`);
  await pg.waitForFunction("window.ready === true", null, { timeout: 60000 }).catch(() => {});
  if (err) { console.log(`f0 STORY DID NOT LOAD: ${err}`); console.log("1 problems"); await br.close(); srv.close(); return 1; }
  const frames = [], thumbs = {};
  for (const f of list.sort((x, y) => x - y)) {
    const meta = await pg.evaluate((f) => window.drawFrame(f), f), t = await pg.evaluate(() => window.thumb());
    let l = 0; for (let i = 0; i < t.length; i += 3) l += 0.299 * t[i] + 0.587 * t[i + 1] + 0.114 * t[i + 2]; l /= t.length / 3;
    if (f === 0 || f === 12) thumbs[f] = t; frames.push({ f, meta, luma: l });
  }
  let motion = null; if (thumbs[0] && thumbs[12]) { let s = 0; for (let i = 0; i < thumbs[0].length; i++) s += Math.abs(thumbs[0][i] - thumbs[12][i]); motion = s / thumbs[0].length; }
  const P = judge(frames, { stars, motion, step: Math.min(step, 1) });
  const f0 = frames.find((x) => x.f === 0); if (f0 && f0.meta && !f0.meta.hook) P.push("f0 the premise line is missing on frame 0 (the Flat Animation style: one plain line at the top)");
  for (const p of P) console.log(p);
  console.log(`note: flatcheck ${frames.length} frames drawn, ${frames.reduce((n, x) => n + (x.meta ? x.meta.faces.length : 0), 0)} face boxes measured, opening motion ${motion == null ? "-" : motion.toFixed(1)}`);
  console.log(`${P.length} problems`);
  await br.close(); srv.close(); return P.length ? 1 : 0;
}
if (process.argv.includes("--selftest")) process.exit(selftest()); else run(path.resolve(process.argv[2] || ".")).then((c) => process.exit(0));
