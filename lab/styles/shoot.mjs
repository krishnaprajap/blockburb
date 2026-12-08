// node lab/styles/shoot.mjs clay paper ...   -> lab/styles/stills/<name>.jpg
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process'; import { fileURLToPath } from 'url';
let require = createRequire(import.meta.url);
try { require.resolve('playwright'); } catch { require = createRequire(execSync('npm root -g').toString().trim() + '/'); }
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const MIME = { '.ttf': 'font/ttf', '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); s.end(d); }); });
await new Promise((r) => srv.listen(0, r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-dev-shm-usage'] });
for (const s of process.argv.slice(2)) {
  const pg = await b.newPage({ viewport: { width: 540, height: 960 } });
  pg.on('console', (m) => { const t = m.text(); if (!/GPU stall|swiftshader|Automatic fallback/i.test(t)) console.log(`[${s}]`, t); });
  pg.on('pageerror', (e) => console.error(`[${s} ERROR]`, e.message));
  const t0 = Date.now();
  await pg.goto(`http://127.0.0.1:${srv.address().port}/lab/styles/index.html?s=${s}`);
  await pg.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const url = await pg.evaluate(() => window.shoot());
  fs.writeFileSync(path.join(here, 'stills', s + '.jpg'), Buffer.from(url.split(',')[1], 'base64'));
  console.log(s, 'done', ((Date.now() - t0) / 1000).toFixed(1) + ' s'); await pg.close();
}
await b.close(); srv.close();
