// starter.mjs: runs the "copy it" story of GUIDE.md through the order test, so the guide can never show code that does not work.
import fs from "fs"; import path from "path"; import { spawnSync } from "child_process"; import { fileURLToPath } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), code = fs.readFileSync(path.join(HERE, "GUIDE.md"), "utf8").match(/<!-- starter -->\s*```js\n([\s\S]*?)```/)?.[1];
if (!code) { console.log("STARTER FAIL: no starter in GUIDE.md"); process.exit(1); }
const dir = path.join(HERE, "demos", ".starter"); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "story.js"), code);
const keep = process.argv.includes("--keep"), r = spawnSync("node", [path.join(HERE, "stress.mjs"), "frames", ".starter"], { stdio: "inherit" });
if (!keep) fs.rmSync(dir, { recursive: true, force: true }); console.log(r.status === 0 ? "STARTER PASS" : "STARTER FAIL"); process.exit(r.status ?? 1);
