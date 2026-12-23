
// everything a shot may switch on is switched off again at the top of every frame (frames render out of order)
const HIDE = ["crack", "hexbrush", "electric", "plug", "hairbrush", "cookie", "washer", "extinguisher", "mega", "shovel", "tea", "steve", "portrait", "bub1", "bub2", "cal", "webs", "tumble", "pea", "hollow", "calFlip", "soldout", "shovelSign", "cake", "ring"];
function hideProps() { for (const k of HIDE) if (B[k]) B[k].visible = false; for (const g of [B.brushes, B.bald, B.tags, B.cookies, B.cord, B.names, B.stack, B.shovels, B.pinFx, B.dogs, B.extra || [], ...Object.values(B.fx)]) g.forEach((o) => (o.visible = false)); }
function resetWorld() {
  hideProps(); CH.mayor.waist.children.forEach((c) => { if (Math.abs(c.rotation.z - 0.62) < 1e-6) c.visible = true; });
  B.steve.scale.set(1, 1, 1); B.steve.rotation.set(0, 0, 0); B.steveEyes.visible = true; B.steveShut.visible = false; B.steveBrows.visible = false; B.steveEyes.scale.set(1, 1, 1); B.steveEyes.position.set(0, 0.36, 0.22); B.steveMoss.visible = false;
  B.stevePup.forEach((q, i) => q.position.set(i ? 0.1 : -0.1, -0.01, 0.06));
  B.beardTail.visible = false; for (const c of B.clouds) { c.visible = true; c.position.copy(c.userData.base); }
  B.chairPivot.rotation.z = 0.05 * Math.sin(f * 0.11);
  B.hexbrush.children.slice(3).forEach((c, i) => { c.scale.set(1, 1, 1); c.position.set(0.48, 1.75 + i * 0.38, 0); c.rotation.set(0, 0, 0); }); B.bellP.rotation.z = 0; B.shovels.forEach((q) => q.scale.setScalar(1)); B.jailBars.position.y = 0; SQ = 1; B.calDraw(1726); B.lastDraw(0);
  if (B.reset) B.reset();
}
// physics.js puts the objects of the last physics shot back after a shot placed them: a shot without physics re-applies its own placements (v1.03's fix, MISTAKES E1)
function keepPhysics() { const L = B.physList || []; if (!L.length) return; const keep = L.map((o) => [o, o.position.clone(), o.quaternion.clone(), o.visible]); S.ov.unshift(() => { for (const [o, p, q, v] of keep) { o.position.copy(p); o.quaternion.copy(q); o.visible = v; } }); }
const steveAt = (x, y, z, ry = 0) => { B.steve.visible = true; B.steve.position.set(x - PX, y, z - PZ); B.steve.rotation.y = ry; H.actor(B.steve); };
const steveOn = (key, dy = 0.17) => { const c = CH[key]; c.root.updateMatrixWorld(true); const w = c.R.wr.localToWorld(new V3(0, -0.45, 0.05)); steveAt(w.x, w.y + dy, w.z, c.root.rotation.y); return w; };
const steveLook = (dx, dy) => { for (const p of B.stevePup) { p.position.x = Math.sign(p.position.x || 1) * 0.1 + dx * 0.035; p.position.y = -0.01 + dy * 0.035; } };
const steveBlink = (k) => { B.steveEyes.scale.y = ((f + k) % 70 > 66 ? 0.15 : 1) / SQ; };
let SQ = 1; const steveSq = (k) => { SQ = k; const w = 1 + 0.75 * (1 - k); B.steve.scale.set(w, k, w); B.steveEyes.scale.set(1 / w, 1 / k, 1 / w); B.steveEyes.position.y = lerp(0.36, 0.6 + 0.1 / k, 1 - k); };   // k = 1 round ... 0.08 flat as a coin (the eyes stay round)
const stackAt = (bx, by, bz, wob = 1, lean = 0) => { for (let i = 0; i < 40; i++) { const g = B.stack[i], sw = wob * i * 0.045 * Math.sin(f * 0.23 + i * 0.09) + lean * i * i * 0.004; g.visible = true; g.position.set(...P(bx + sw, by + 0.3 + i * 0.27, bz + wob * i * 0.02 * Math.sin(f * 0.17 + i))); g.rotation.set(0, (i % 2 ? 0.4 : -0.4) + 0.05 * wob * Math.sin(i + f * 0.1), 0); H.actor(g); } };
