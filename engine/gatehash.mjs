// gatehash.mjs <episode folder> [--engine]: ONE hash of everything that decides what the owner sees for this episode
// (the episode's story, voice data, rules + the shared renderer and the checks). gate.sh stores it in <episode>/gate.ok;
// the hooks (.claude/settings.json) and render.ps1 refuse stills / the render command when it no longer matches.
// --engine = only the engine part (the selftest cache key). Text files are hashed without \r so Windows checkouts match.
import fs from "fs"; import path from "path"; import crypto from "crypto"; import { fileURLToPath } from "url";
const E = path.dirname(fileURLToPath(import.meta.url)), ep = path.resolve(process.argv[2] || "."), engineOnly = process.argv.includes("--engine");
const ls = (d, re) => { try { return fs.readdirSync(d).filter((f) => re.test(f)).sort().map((f) => path.join(d, f)); } catch { return []; } };
const files = [
  ...ls(path.join(E, "web"), /\.(js|html|ttf)$/), ...["clipcheck.mjs", "hookcheck.py", "videocheck.py", "gate.sh", "finish.sh", "captions.py", "audiocheck.py", "mix.py", "finish_audio.py", "dsp.py", "voicefit.py", "music.py"].map((f) => path.join(E, f)),
  ...(engineOnly ? ls(path.join(E, "selftest"), /\.(js|txt|sh|json)$/).concat(ls(path.join(E, "selftest/work"), /./))
    : ["story.js", "episode.json", "allow.txt", "checks.txt", "voice.wav", "work/words.json", "work/mouth.json", "work/captions.ass", "work/voicefit.json"].map((f) => path.join(ep, f)).concat(ls(ep, /^audio_v.*\.py$/))),
];
// Flat Animation episodes (episode.json "renderer": "flat2d"): the 2D renderer + its check + the episode's own scene files are part of what the owner sees
let flat = false; try { flat = JSON.parse(fs.readFileSync(path.join(ep, "episode.json"), "utf8")).renderer === "flat2d"; } catch {}
if (flat && !engineOnly) files.push(...ls(path.join(E, "flat"), /\.(js|mjs|html)$/), ...ls(path.join(E, "flat", "fonts"), /\.otf$/), ...ls(ep, /\.js$/).filter((f) => !/story\.js$/.test(f)));
// GSAP + Motion (engine/anim): only for an episode whose own scripts import /anim/, so the others keep their hash
const anim = path.join(E, flat ? "flat" : "web", "anim");
if (!engineOnly && ls(ep, /\.js$/).some((f) => fs.readFileSync(f, "utf8").includes("/anim/"))) files.push(...ls(anim, /\.js$/), ...ls(path.join(anim, "gsap"), /\.js$/), ...ls(path.join(anim, "gsap/utils"), /\.js$/));
const h = crypto.createHash("sha256");
for (const f of files) {
  let b; try { b = fs.readFileSync(f); } catch { b = Buffer.from("-missing-"); }
  if (!/\.(wav|ttf)$/.test(f)) b = Buffer.from(b.toString("utf8").replace(/\r/g, ""));
  h.update(path.relative(engineOnly || !f.startsWith(ep) ? E : ep, f).replace(/\\/g, "/") + "\0"); h.update(b); h.update("\0");
}
console.log(h.digest("hex").slice(0, 16));
