#!/usr/bin/env node
// gate-hook.mjs pre|stop : Claude Code hooks (.claude/settings.json). 🔴 Makes the gate impossible to skip:
//   pre  (PreToolUse SendUserFile): stills / sheets / clips from an episode folder go to the owner only when that episode's gate.ok
//        is GREEN for the CURRENT version (engine/gate.sh stills, or stills.sh which runs it).
//   stop (Stop): a reply that gives the owner the render command for an episode (render.cmd / render.ps1 <episode>) needs the RENDER
//        gate GREEN (every frame, nothing changed since the owner's OK) for the current version: engine/gate.sh render.
// Blocked = exit 2 + the reason (Claude sees it and must fix + re-run the gate). The final video (out/) and files outside episodes pass.
import fs from "fs"; import path from "path"; import os from "os"; import { spawnSync } from "child_process"; import { fileURLToPath } from "url";
const E = path.dirname(path.dirname(fileURLToPath(import.meta.url))), mode = process.argv[2];
let inp = {}; try { inp = JSON.parse(fs.readFileSync(0, "utf8") || "{}"); } catch { inp = {}; }
const cwd = inp.cwd || process.cwd();
const epOf = (p) => { let d = path.dirname(path.resolve(cwd, p)); for (let i = 0; i < 6 && d !== path.dirname(d); i++, d = path.dirname(d)) if (fs.existsSync(path.join(d, "story.js")) && fs.existsSync(path.join(d, "episode.json"))) return d; return null; };
const verdict = (ep, need) => {
  let g = null; try { g = JSON.parse(fs.readFileSync(path.join(ep, "gate.ok"), "utf8")); } catch { g = null; }
  const name = path.relative(path.dirname(E), ep).replace(/\\/g, "/"), cmd = `cd ${name} && bash ../../../engine/gate.sh ${need}`;
  if (!g) return `🔴 GATE NOT RUN for ${name}: run \`${cmd}\` and fix every problem first.`;
  const h = spawnSync("node", [path.join(E, "gatehash.mjs"), ep], { encoding: "utf8" }).stdout.trim();
  if (g.hash !== h) return `🔴 ${name} CHANGED after the last gate run (gate ${g.hash}, now ${h}): run \`${cmd}\` again.`;
  if (!g.green) return `🔴 GATE RED for ${name}: fix every line in work/gate.txt, then \`${cmd}\`.`;
  if (need === "render" && g.mode !== "render") return `🔴 ${name} passed only the stills gate: the render command needs \`${cmd}\` (EVERY frame, nothing changed since the owner's OK).`;
  return null;
};
let why = null;
if (mode === "pre") {
  const files = [].concat(inp.tool_input?.files || inp.tool_input?.file_path || []);
  for (const f of files) {
    if (!/\.(jpe?g|png|gif|webp|mp4|mov|webm)$/i.test(f) || /[\\/]out[\\/]/.test(f)) continue;
    const ep = epOf(f); if (!ep) continue;
    why = verdict(ep, "stills"); if (why) break;
  }
} else if (mode === "stop") {
  let txt = inp.last_assistant_message || "";
  if (!txt && inp.transcript_path) { try {
    const L = fs.readFileSync(inp.transcript_path, "utf8").trim().split("\n");
    for (let i = L.length - 1; i >= 0; i--) { let j; try { j = JSON.parse(L[i]); } catch { continue; }
      const c = j.message?.content;
      if (j.type === "user") { if (Array.isArray(c) && c.length && c.every((b) => b.type === "tool_result")) continue; break; }
      if (j.type === "assistant" && Array.isArray(c)) for (let k = c.length - 1; k >= 0; k--) if (c[k].type === "text") txt = c[k].text + "\n" + txt; }
  } catch { txt = ""; } }
  const seen = new Set();
  for (const m of txt.matchAll(/render\.(?:cmd|ps1)\S*\s+(?:-\w+\s+)*["']?((?:eu|town|lab|game)[\\/](?:episodes|tests)[\\/][\w.\-]+)/gi)) {
    const ep = path.join(path.dirname(E), m[1].replace(/\\/g, "/")); if (seen.has(ep) || !fs.existsSync(ep)) continue; seen.add(ep);
    why = verdict(ep, "render"); if (why) break;
  }
  // loop guard: after 3 blocks in a row let the turn end (the reason is still printed)
  const cnt = path.join(os.tmpdir(), `gatehook-${inp.session_id || "x"}.txt`); let n = 0; try { n = Number(fs.readFileSync(cnt, "utf8")) || 0; } catch { n = 0; }
  if (why && n >= 3) { fs.writeFileSync(cnt, "0"); process.stderr.write(why + " (not blocking again)\n"); process.exit(0); }
  fs.writeFileSync(cnt, why ? String(n + 1) : "0");
}
if (why) { process.stderr.write(why + "\n"); process.exit(2); }
process.exit(0);
