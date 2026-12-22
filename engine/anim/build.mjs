// build.mjs: copies the npm libraries' browser files + index.js into engine/web/anim (3D) and engine/flat/anim (Flat Animation).
// The render server only serves those two folders and the PC never runs npm here, so the copies are committed.
// After changing a version or index.js:  cd engine/anim && npm ci && npm run build && npm test
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const A = path.dirname(fileURLToPath(import.meta.url)), E = path.join(A, ".."), N = path.join(A, "node_modules");
const GSAP = ["index.js", "gsap-core.js", "CSSPlugin.js", "CustomEase.js", "CustomBounce.js", "CustomWiggle.js", "EasePack.js", "MotionPathPlugin.js", "utils/paths.js", "utils/matrix.js"];
const files = [...GSAP.map((f) => [path.join(N, "gsap", f), "gsap/" + f]), [path.join(N, "motion/dist/motion.js"), "motion.js"], [path.join(A, "index.js"), "index.js"], [path.join(A, "kit.js"), "kit.js"], ...["bake.js", "rig.js", "toon.js", "cine.js", "monster.js", "cloth.js"].map((f) => [path.join(A, f), f, "web"])];

// three stays the engine's own r160 (a newer one changes the light and colour of every locked look): the npm copy must be the same file
const lf = (f) => fs.readFileSync(f, "utf8").replace(/\r/g, "");
if (lf(path.join(N, "three/build/three.module.js")) !== lf(path.join(E, "web/three.module.js"))) { console.error("three: npm copy differs from engine/web/three.module.js"); process.exit(1); }

for (const out of ["web/anim", "flat/anim"]) for (const [src, rel, only] of files) { if (only && !out.startsWith(only)) continue;
  const to = path.join(E, out, rel); fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, fs.readFileSync(src, "utf8").replace(/\n?\/\/# sourceMappingURL=.*\s*$/, "\n"));   // no .map files are served
}
console.log(`anim: ${files.length} files -> web/anim + flat/anim`);
