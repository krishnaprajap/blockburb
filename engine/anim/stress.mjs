// stress.mjs <suite> : the hard tests of the animation layer, in the REAL render page (engine/web/index.html, the same browser flags as render.mjs).
//   frames <demo>   deterministic? every frame's exact numbers (sequential, reverse, random, repeated, a fresh page) + real drawn pixels in the same orders;
//                   no NaN, no pops (a jump that doesn't shrink when the time step shrinks), nothing under the ground, no gsap leftovers on the objects
//   gsap            overlapping tweens, jumps, tracks reading each other's frames, shared states, the clock, floating point, memory of thousands of tracks
//   memory <demo>   JS memory, WebGL objects and scene size over many passes of the same demo
//   perf            0 / 100 / 250 / 500 animated objects: animation, staging, full frame (run it alone: anything else running makes it slower)
// no suite (npm run stress) = all of them, ~5 min: 3 at a time, perf last and alone.
import { createRequire } from "module"; import http from "http"; import fs from "fs"; import path from "path"; import { execSync, spawn } from "child_process"; import { fileURLToPath } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), WEB = path.join(HERE, "../web"), [suite, arg] = process.argv.slice(2);
if (!suite) {
  const D = fs.readdirSync(path.join(HERE, "demos")).filter((d) => /^\d/.test(d)), jobs = [["gsap"], ...D.map((d) => ["frames", d]), ...D.map((d) => ["memory", d])]; let failed = 0;
  const run = (a) => new Promise((r) => { const c = spawn(process.execPath, [fileURLToPath(import.meta.url), ...a], { stdio: ["ignore", "pipe", "inherit"] }); let o = ""; c.stdout.on("data", (x) => (o += x)); c.on("close", (code) => { if (code) failed++; console.log(code || a[0] === "perf" ? o.trim() : o.trim().split("\n").pop()); r(); }); });
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await run(jobs.shift()); })); await run(["perf"]); console.log(failed ? `${failed} SUITES FAILED` : "STRESS TEST PASS"); process.exit(failed ? 1 : 0);
}
let require = createRequire(import.meta.url); try { require.resolve("playwright"); } catch { require = createRequire(execSync("npm root -g").toString().trim() + "/"); }
const { chromium } = require("playwright"); let bad = 0, EP = null;
const ok = (n, c, extra = "") => { console.log(`${c ? "ok  " : "FAIL"} ${arg ? arg + ": " : ""}${n}${extra !== "" ? "  [" + extra + "]" : ""}`); if (!c) bad++; };
const MIME = { ".ttf": "font/ttf", ".html": "text/html", ".js": "text/javascript" };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); if (u === "/blank") { r.writeHead(200, { "Content-Type": "text/html" }); r.end("<!doctype html>"); return; }
  const p = u.startsWith("/ep/") ? path.join(EP || "/none", u.slice(4)) : path.join(WEB, u); fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); r.end(d); }); });
await new Promise((r) => srv.listen(0, r)); const URL0 = `http://127.0.0.1:${srv.address().port}`;
const browser = await chromium.launch({ args: [...(process.env.GPU === "1" ? ["--use-angle=" + (process.platform === "win32" ? "d3d11" : "default"), "--enable-gpu"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-gpu-sandbox"]), "--ignore-gpu-blocklist", "--enable-webgl", "--disable-dev-shm-usage", "--enable-precise-memory-info"] });
async function open(where, { scale = 0.2, init } = {}) {   // where = a demo folder, or null for an empty page
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } }); page.errs = []; page.on("pageerror", (e) => page.errs.push(e.message));
  if (init) await page.addInitScript(init); EP = where; await page.goto(where ? `${URL0}/index.html?scale=${scale}` : `${URL0}/blank`); if (!where) return page;
  await page.waitForFunction("window.ready === true", null, { timeout: 120000 }); const e = await page.evaluate(() => import("/ep/story.js").then(() => "", (x) => String(x))); if (e) page.errs.push(e); await page.evaluate(TOOLS); return page;
}
// in the page: the exact numbers of a staged frame, bit for bit (positions, sizes, colours, lights, moving geometry, camera)
const TOOLS = () => {
  const { scene, camera, THREE } = window.CHK, buf = new DataView(new ArrayBuffer(8)), T = window.T = {};
  T.digest = (f) => {
    window.stageFrame(f); scene.updateMatrixWorld(); camera.updateMatrixWorld(); let h = 2166136261, h2 = 5381, bad = 0; const n = (v) => { if (!Number.isFinite(v)) bad++; buf.setFloat64(0, v); const a = buf.getInt32(0), b = buf.getInt32(4); h = Math.imul(h ^ a, 16777619); h = Math.imul(h ^ b, 16777619); h2 = Math.imul(h2, 33) ^ a ^ (b << 7); };
    const col = (c) => { n(c.r); n(c.g); n(c.b); };
    for (const v of camera.matrixWorld.elements) n(v); for (const v of camera.projectionMatrix.elements) n(v);
    scene.traverseVisible((o) => { for (const v of o.matrixWorld.elements) n(v); if (o.isLight) { n(o.intensity); col(o.color); }
      if (o.isInstancedMesh) for (const v of o.instanceMatrix.array) n(v); if (o.morphTargetInfluences) for (const v of o.morphTargetInfluences) n(v);
      if (o.isMesh) { for (const m of [].concat(o.material)) { n(m.opacity); if (m.color) col(m.color); if (m.emissive) { col(m.emissive); n(m.emissiveIntensity); } } const g = o.geometry.attributes.position; if (g && g.version > 0) for (const v of g.array) n(v); } });
    return [(h >>> 0).toString(16) + (h2 >>> 0).toString(16), bad]; };
  T.pix = async (f) => { const b = await (await fetch(window.renderFrame(f, 1))).arrayBuffer(); return [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 24); };
  T.corners = (roots) => { const out = [], m4 = new THREE.Matrix4(), v = new THREE.Vector3(); let id = 0; for (const r of roots) r.updateWorldMatrix(true, true);
    for (const r of roots) r.traverse((o) => { id++; if (!o.isMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return; const g = o.geometry; if (!g.boundingBox || g.attributes.position.version > 0) g.computeBoundingBox(); const { min, max } = g.boundingBox;
      const put = (M, k) => { const a = []; for (let c = 0; c < 8; c++) { v.set(c & 1 ? max.x : min.x, c & 2 ? max.y : min.y, c & 4 ? max.z : min.z).applyMatrix4(M); a.push(v.x, v.y, v.z); } out.push([k, a]); };
      if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); put(m4.premultiply(o.matrixWorld), id * 10000 + i + 1); } else put(o.matrixWorld, id * 10000); }); return new Map(out); };
  T.lowest = (roots) => { const v = new THREE.Vector3(); let low = 1e9; for (const r of roots) { r.updateWorldMatrix(true, true); r.traverse((o) => { if (!o.isMesh || o.isInstancedMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return; const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) low = Math.min(low, v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).y); }); } return low; };
};
const shuffle = (a, s = 7) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) & 0x7fffffff; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const same = (a, b) => Object.keys(a).filter((k) => a[k] !== b[k]);

if (suite === "frames") {
  const dir = path.join(HERE, "demos", arg), page = await open(dir), N = await page.evaluate(async () => (await import("/ep/story.js")).END), all = Array.from({ length: N }, (_, f) => f);
  const nums = (p, list) => p.evaluate((l) => { const o = {}, q = { bad: 0, flip: 0 }; for (const f of l) { const [h, b] = window.T.digest(f); if (o[f] && o[f] !== h) q.flip++; o[f] = h; q.bad += b; } return [o, q]; }, list);
  const [seq, q0] = await nums(page, all), [rev] = await nums(page, [...all].reverse()), [rnd] = await nums(page, shuffle(all)), [rep, qr] = await nums(page, shuffle(all, 3).slice(0, 60).flatMap((f) => [f, f, f]));
  const p2 = await open(dir), [fresh] = await nums(p2, shuffle(all, 99));
  ok(`exact numbers of all ${N} frames: reverse = sequential`, !same(seq, rev).length, same(seq, rev).length + " differ"); ok("random = sequential", !same(seq, rnd).length, same(seq, rnd).length + " differ");
  ok("the same frame 3 times in a row", !qr.flip && Object.keys(rep).every((k) => rep[k] === seq[k])); ok("a fresh page starting anywhere = sequential", !same(seq, fresh).length, same(seq, fresh).length + " differ");
  ok("no NaN / Infinity", q0.bad === 0, q0.bad); ok("it really moves", new Set(Object.values(seq)).size > N * 0.9, new Set(Object.values(seq)).size + "/" + N + " different frames");
  const some = all.filter((f) => f % Math.ceil(N / 14) === 0), pix = (p, l) => p.evaluate(async (l) => { const o = {}; let flip = 0; for (const f of l) { const h = await window.T.pix(f); if (o[f] && o[f] !== h) flip++; o[f] = h; } return [o, flip]; }, l);
  const [a] = await pix(page, some), [b] = await pix(page, [...some].reverse()), [c] = await pix(page, shuffle(some)), [d, fl] = await pix(page, some.slice(3, 6).flatMap((f) => [f, f, f])), [e] = await pix(p2, shuffle(some, 5));
  ok(`drawn pixels of ${some.length} frames: reverse`, !same(a, b).length, same(a, b).join(",")); ok("drawn pixels: random", !same(a, c).length, same(a, c).join(",")); ok("drawn pixels: repeated", !fl && Object.keys(d).every((k) => d[k] === a[k])); ok("drawn pixels: fresh page", !same(a, e).length, same(a, e).join(","));
  const M = await page.evaluate(async (N) => {
    const { things, cuts = [] } = await import("/ep/story.js"), cutAt = (a, b) => cuts.some((c) => c * 30 > a - 1e-6 && c * 30 <= b + 1e-6), T = window.T, cam = window.CHK.camera, at = (f) => { window.stageFrame(f); const m = T.corners(things()); m.set("camera", [...cam.position.toArray(), ...cam.matrixWorld.elements.slice(0, 11), cam.fov / 50]); return m; };
    const gap = (A, B, k) => { const a = A.get(k), b = B.get(k); if (!a || !b) return 0; let d = 0; if (k !== "camera" && k % 10000 && b.length === 24) { for (let i = 0; i < 24; i += 3) { let n = 1e9; for (let j = 0; j < 24; j += 3) n = Math.min(n, Math.hypot(a[i] - b[j], a[i + 1] - b[j + 1], a[i + 2] - b[j + 2])); d = Math.max(d, n); } return d; }   // a cube turned 90 degrees is the same cube
      for (let i = 0; i < a.length; i++) d = Math.max(d, Math.abs(a[i] - b[i])); return d; };
    const cand = []; let P = at(0), low = 1e9, lowF = 0; const step = 0.25;
    for (let f = step; f <= N - 1; f += step) { const Q = at(f); if (!cutAt(f - step, f)) for (const k of Q.keys())   /* a planned cut (export const cuts) may jump, nothing else */ { const d = gap(P, Q, k); if (d > 0.03) cand.push([d, f - step, k]); } P = Q; if (f % 1 === 0) { const y = T.lowest(things()); if (y < low) { low = y; lowF = f; } } }
    // a pop = the jump is still there when the time step is 1/1000 of a frame. Biggest steps of every object, bisected
    const best = new Map(); for (const c of cand.sort((x, y) => y[0] - x[0])) { const l = best.get(c[2]) || []; if (l.length < 2) { l.push(c); best.set(c[2], l); } } const pops = []; const t0 = performance.now(); let tried = 0;
    for (const [d, f0, k] of [...best.values()].flat().sort((x, y) => y[0] - x[0])) { if (performance.now() - t0 > 25000) break; tried++; let a = f0, b = f0 + step, A = at(a), B = at(b); for (let n = 0; n < 9; n++) { const m = (a + b) / 2, C = at(m); if (gap(A, C, k) > gap(C, B, k)) { b = m; B = C; } else { a = m; A = C; } } const j = gap(A, B, k); if (j > 0.03) pops.push(`${k} f${a.toFixed(2)} jumps ${j.toFixed(2)}`); }
    let stale = 0; for (const f of [N - 1, 3, N >> 1]) { window.renderFrame(f); for (const r of things()) r.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || !(o.geometry.attributes.position.version > 0)) return; const s = o.geometry.boundingSphere, c = o.geometry.clone(); c.computeBoundingSphere(); if (s && s.center.distanceTo(c.boundingSphere.center) > 1e-6) stale++; }); }
    let left = 0; for (const r of things()) r.traverse((o) => { for (const x of [o, o.position, o.rotation, o.scale, ...[].concat(o.material || [])]) if (x._gsap || x._gsTransform) left++; });
    return { pops: pops.length, list: pops.slice(0, 6), tried, low, lowF, left, stale };
  }, N);
  ok("no pops between frames", !M.pops, `${M.tried} fastest moves checked, ${M.pops} pops ${M.list.join("; ")}`); ok("nothing sinks into the road", M.low > -0.05, `lowest point ${M.low.toFixed(3)} at f${M.lowF}, road 0.01`);
  ok("shapes that change keep their bounds up to date (three sorts see-through layers by them)", M.stale === 0, M.stale); ok("no gsap leftovers on the objects", M.left === 0, M.left); ok("no page errors", !page.errs.length && !p2.errs.length, page.errs.concat(p2.errs).join(" | "));
}

if (suite === "gsap") {
  const page = await open(null), cdp = await page.context().newCDPSession(page), heap = async () => { for (let i = 0; i < 3; i++) await cdp.send("HeapProfiler.collectGarbage"); return (await cdp.send("Runtime.getHeapUsage")).usedSize / 1048576; };
  const R = await page.evaluate(async () => {
    const { gsap, track, springAt } = await import("/anim/index.js"), { keys, follow, flight } = await import("/anim/kit.js"), r = {}, N = 240, t = (f) => f / 60, J = JSON.stringify; window.A = { gsap, track, springAt };
    const over = () => track({ x: 0, y: 0, k: 1 }, (tl, s) => { tl.to(s, { x: 10, duration: 1 }, 0).to(s, { x: -5, duration: 1.2, ease: "back.out(3)" }, 0.4).to(s, { x: 3, duration: 0.5 }, 0.9).fromTo(s, { y: 5 }, { y: 0, duration: 1, ease: "elastic.out(1,0.3)" }, 0.2).to(s, { y: 8, duration: 2 }, 0.7).to(s, { k: 2, duration: 0.2, yoyo: true, repeat: 7 }, 0.3).set(s, { x: 1 }, 3).to(s, { x: "+=4", duration: 0.5 }, 3.1); });
    const A = over(), fwd = []; for (let f = 0; f < N; f++) fwd[f] = J(A(t(f))); const B = over(); let back = 0, jump = 0, fresh = 0; for (let f = N - 1; f >= 0; f--) if (J(B(t(f))) !== fwd[f]) back++;
    let s = 5; for (let i = 0; i < 600; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const f = s % N; if (J(A(t(f))) !== fwd[f]) jump++; } for (let f = 0; f < N; f += 7) if (J(over()(t(f))) !== fwd[f]) fresh++; Object.assign(r, { back, jump, fresh });
    // 200 tracks from ONE shared state object, read interleaved in a scrambled order, against each one alone
    const shared = { x: 0, y: 1, z: 2 }, mk = (i) => track(shared, (tl, q) => tl.to(q, { x: i, duration: 0.5 + i % 7 / 10, ease: "back.out(2)" }).to(q, { y: -i, duration: 0.4 }, 0.1 * (i % 5)).to(q, { x: 0, duration: 0.3 }, 0.4)), many = Array.from({ length: 200 }, (_, i) => mk(i)); let cross = 0;
    for (let k = 0; k < 4000; k++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const i = s % 200, f = (s >> 9) % 100; if (k % 10) many[i](t(f)); else if (J(many[i](t(f))) !== J(mk(i)(t(f)))) cross++; } r.cross = cross; r.shared = J(shared) === '{"x":0,"y":1,"z":2}' && !shared._gsap; r.keys = Object.keys(many[3](0.2)).join();
    // somebody else's gsap running on the real clock, with other defaults, changes nothing
    const other = { q: 0 }; gsap.to(other, { q: 1, duration: 5, repeat: -1 }); const before = J(A(1.234)); gsap.globalTimeline.timeScale(3); await new Promise((q) => setTimeout(q, 400)); r.clock = J(A(1.234)) === before && other.q !== 0; gsap.globalTimeline.timeScale(1); gsap.killTweensOf(other); await new Promise((q) => setTimeout(q, 100)); r.after = J(A(1.234)) === before;
    r.root0 = gsap.globalTimeline.getChildren().length;
    // floating point: f/30, f*(1/30) and a summed clock are different doubles for the same frame: the result may only differ by rounding
    let e1 = 0, e2 = 0, acc = 0; const C = over(); for (let f = 0; f < 3600; f++) { const a = C(f / 1200), b = C(f * (1 / 1200)), c = C(acc); acc += 1 / 1200; if (f % 1200 === 0 || f / 1200 === 3) continue; for (const k in a) { e1 = Math.max(e1, Math.abs(a[k] - b[k])); if (Math.abs(f / 1200 - 3) > 1e-6) e2 = Math.max(e2, Math.abs(a[k] - c[k])); } } r.e1 = e1; r.e2 = e2;
    r.edge = [-5, -0, 0, 1e-9, 1e9, Infinity].every((q) => Object.values(A(q)).every(Number.isFinite)) && J(A(-5)) === J(A(0)) && J(A(1e9)) === J(A(A.duration));
    const F = follow((q) => (q > 1 ? 5 : 0), { seconds: 40, f: 2, z: 0.3 }), K = keys([[0, { a: 0 }], [1, { a: 3 }], [2, { a: 3 }], [3, { a: -1 }]]), P = flight([[0, 5, 0], [5, 8, 3], [9, 3, -4], [2, 6, -9]], {}); let kb = 0; const kv = []; for (let f = 0; f < 1200; f++) kv[f] = J([F(f / 30), K(f / 300), P(f / 300).p]); for (let f = 1199; f >= 0; f--) if (J([F(f / 30), K(f / 300), P(f / 300).p]) !== kv[f] || /null/.test(kv[f])) kb++; r.kit = kb; r.settle = Math.abs(F(40) - 5);
    r.spring = Math.abs(springAt(1e4, 0, 1) - 1); r.spr = (() => { const x = []; for (let f = 0; f < 90; f++) x[f] = springAt(f / 30, 0, 1); for (let f = 89; f >= 0; f--) if (springAt(f / 30, 0, 1) !== x[f]) return false; return true; })(); return r;
  });
  ok("overlapping tweens on one property: backwards = forwards (240 frames)", !R.back, R.back + " differ"); ok("600 random jumps = playing", !R.jump, R.jump + " differ"); ok("a new track asked straight for one frame", !R.fresh, R.fresh + " differ");
  ok("200 tracks from one shared state, read scrambled: none changes another", !R.cross, R.cross + " differ"); ok("the shared state stays untouched, no gsap internals in the results", R.shared && R.keys === "x,y,z", R.keys); ok("another gsap animation on the real clock changes nothing", R.clock && R.after); ok("gsap keeps no timelines of ours", R.root0 === 0, R.root0);
  ok("f/30 vs f*(1/30)", R.e1 < 1e-9, R.e1.toExponential(1)); ok("a summed clock (3600 steps)", R.e2 < 1e-8, R.e2.toExponential(1)); ok("before the start, after the end, infinity", R.edge); ok("keys / follow / flight: backwards = forwards, no NaN", !R.kit, R.kit); ok("springs end exactly where they should", R.spring < 1e-6 && R.settle < 1e-6 && R.spr, [R.spring, R.settle].map((v) => v.toExponential(1)).join(" "));
  const churn = (n) => page.evaluate((n) => { const { track, springAt, gsap } = window.A; for (let i = 0; i < n; i++) { const a = track({ x: 0, y: i }, (tl, s) => tl.to(s, { x: 5, duration: 1 }).to(s, { y: 0, duration: 1, ease: "bounce.out" }, 0.2)); a(0.5); springAt(0.3, i, i + 1); } return gsap.globalTimeline.getChildren().length; }, n);
  await churn(4000); const h1 = await heap(); await churn(4000); const h2 = await heap(); const left = await churn(8000), h3 = await heap();
  ok("20,000 throwaway tracks + springs leave no memory behind".replace("20,000", "16,000"), h3 - h1 < 1.5, `${h1.toFixed(1)} -> ${h2.toFixed(1)} -> ${h3.toFixed(1)} MB, ${left} timelines kept`); ok("no page errors", !page.errs.length, page.errs.join(" | "));
}

if (suite === "memory") {
  const page = await open(path.join(HERE, "demos", arg), { scale: 0.1, init: () => { const c = window.GLC = {}; for (const P of [WebGL2RenderingContext.prototype]) for (const k of ["Buffer", "Texture", "Program", "Framebuffer", "Renderbuffer", "VertexArray", "Shader"]) for (const [w, d] of [["create", 1], ["delete", -1]]) { const o = P[w + k]; P[w + k] = function (...a) { if (w === "create" || a[0]) c[k] = (c[k] || 0) + d; return o.apply(this, a); }; } } });
  const cdp = await page.context().newCDPSession(page), heap = async () => { for (let i = 0; i < 3; i++) await cdp.send("HeapProfiler.collectGarbage"); return (await cdp.send("Runtime.getHeapUsage")).usedSize / 1048576; };
  const pass = () => page.evaluate(async () => { const { END } = await import("/ep/story.js"); for (let f = 0; f < END; f += 2) window.stageFrame(f); for (let f = 0; f < END; f += Math.ceil(END / 12)) window.renderFrame(f); let n = 0; window.CHK.scene.traverse(() => n++); return { gl: Object.values(window.GLC).reduce((a, b) => a + b, 0), n, act: (window.EPACTORS || []).length }; });
  await pass(); const a = await pass(), H = [await heap()]; let b; const T0 = Date.now(); for (let i = 0; i < 4 && (i < 3 || Date.now() - T0 < 40000); i++) { b = await pass(); H.push(await heap()); }
  ok("JS memory stays flat over " + (H.length - 1) + " more passes", H.at(-1) - H[0] < 1.5 && H.at(-1) - H[1] < 1, H.map((v) => v.toFixed(2)).join(" -> ") + " MB"); ok("WebGL objects stay the same", a.gl === b.gl, `${a.gl} -> ${b.gl}`); ok("scene objects + actors stay the same", a.n === b.n && a.act === b.act, `${a.n} -> ${b.n}, ${a.act} -> ${b.act}`); ok("no page errors", !page.errs.length, page.errs.join(" | "));
}

if (suite === "perf") {
  const SCALE = Number(process.env.SCALE || 0.5); console.log(`frame ${1080 * SCALE}x${1920 * SCALE}, ${process.env.GPU === "1" ? "graphics card" : "CPU drawing (this machine has no graphics card)"}`); console.log("objects  mode        animation  staging  full frame   vs 0");
  for (const mode of ["meshes", "instanced"]) { let base = 0;
    for (const n of [0, 100, 250, 500]) { const page = await open(path.join(HERE, "demos/perf"), { scale: SCALE, init: `window.PERF = { n: ${n}, mode: "${mode}" }` });
      const R = await page.evaluate(async () => { const { cost } = await import("/ep/story.js"), med = (a) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)], fs = [5, 71, 22, 48, 90, 35, 60]; for (const f of [1, 40, 80]) window.renderFrame(f); const an = [], st = [], fu = [];
        for (let k = 0; k < 40; k++) an.push(cost((k * 37 % 100) / 30)); for (const f of fs) { let t = performance.now(); window.stageFrame(f); st.push(performance.now() - t); t = performance.now(); window.renderFrame(f + 1); fu.push(performance.now() - t); } const h = window.T.digest(33)[0]; window.T.digest(90); return { an: med(an), st: med(st), fu: med(fu), det: window.T.digest(33)[0] === h }; });
      if (!n) base = R.fu; console.log(`${String(n).padStart(7)}  ${mode.padEnd(10)} ${R.an.toFixed(2).padStart(7)} ms ${R.st.toFixed(1).padStart(6)} ms ${R.fu.toFixed(0).padStart(7)} ms   +${(100 * (R.fu / base - 1)).toFixed(0)}%`);
      ok(`${n} ${mode}: animation under 5 ms a frame, same numbers after a jump`, R.an < 5 && R.det && !page.errs.length, page.errs.join(" | ")); await page.close(); } }
}
await browser.close(); srv.close(); console.log(bad ? `${bad} FAILED` : `${suite} ${arg || ""} PASS`); process.exit(bad ? 1 : 0);
