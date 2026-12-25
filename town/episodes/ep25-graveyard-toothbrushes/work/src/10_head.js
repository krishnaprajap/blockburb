// TOWN Ep25 "In This Town, We Clean Graveyards With Toothbrushes" (20 Dec 2026). LONG format, goopie.yt style (the owner: "improve the animation, movement, physics and camera movement;
// don't pass until it matches goopie yt"). Source = work/src/*.js, joined by work/src/make.sh into story.js (never edit story.js by hand).
// Voice = the owner's 7 fish.audio takes (fit_voice.py + fix_words.py). The world (room-local on empty land at PX): a sunny valley of graveyards behind a gate, BRISTLE'S shop
// (the clue: Mrs. Bristle waves a cookie in frame 0), the church, the jail, the stage, the hill with THE LAST GRAVE, and interiors far away (Hex's room, Mom's kitchen).
// Frame 0 = frame0() below; shot 79 replays it with a circle round Mrs. Bristle's cookie.
import { begin, endEp, talk } from "/eplib.js";

const END = 3870;                                   // the last word "grave." ends at 128.30 s = f3849; a hard cut 0.7 s later (it loops onto frame 0)
const PX = -40000, PZ = 0;                          // the whole world on empty land
const OX = 600, OZ = 1500;                          // interiors (room-local), far from the valley: Hex's room (OX), Mom's kitchen (OX+200), the shop counter (OX+400)
const HP = Math.PI / 2, TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const outC = (x) => 1 - (1 - cl(x)) ** 3, inC = (x) => cl(x) ** 3;                 // ease out / ease in
const spring = (t, w = 0.55, d = 0.16) => (t < 0 ? 0 : Math.exp(-d * t) * Math.cos(w * t * 1.9));   // 1 -> overshoots -> settles (t in frames since the hit)
let B = null;

const SKIN = ["#f0c8a8", "#e2b48e", "#c98d5e", "#8d5a3b", "#ecc19b"];
const GL = ["#ffe033", "#ff9ec4", "#7be0ff", "#9bff7a", "#ff9a3a"];                 // rubber glove colours
const OUT = {
  hex: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, gloves: "#ffe033",
    shirt: { type: "zip", base: "#ff8f3a", tee: "#ffffff", print: "#17317a", chain: true, tag: "HEX" }, pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  dad: { skin: "#e2b48e", gloves: "#ff9ec4", shirt: { type: "polo", base: "#2fb8c8", collar: "#ffffff" }, pants: { base: "#9a7a52" }, shoes: "#6b4a2e", stubble: "#2a2420",
    cap: { color: "#2a6fd6" }, hair: { color: "#2a2420", style: "short" }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" }, belly: true },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, gloves: "#7be0ff", skin: "#ecc19b", shirt: { type: "cute", base: "#ff6f9c", accent: "#ffd0dc" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  gran: { anime: { style: "girl", iris: "#5a7a9a", brow: "#d8d8de" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#b58cff", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#c0243f", hair: { color: "#f2f2f6", style: "bob" }, glasses: true },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#f2f2f6" }, skin: "#f0c8a8", belly: true, shirt: { type: "suit", base: "#2a2f6a", tie: "#e0243f" }, pants: { base: "#2a2f6a" }, shoes: "#1c1c22",
    hair: { color: "#f2f2f6", style: "neat" }, mustache: "#f2f2f6", fedora: { color: "#1c1c22", band: "#e0243f" } },
  beard: { anime: { style: "man", iris: "#4a3420", brow: "#d8d8de" }, skin: "#ecc19b", gloves: "#9bff7a", shirt: { type: "tee", base: "#7be07a", stripe: "#ffffff" }, pants: { base: "#5a4a3a" }, shoes: "#8a5a3a", hair: { color: "#d8d8de", style: "long" }, mustache: "#d8d8de" },
  lopez: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", gloves: "#ff9a3a", shirt: { type: "hoodie", base: "#5a6a3a" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  lopezJ: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", shirt: { type: "tee", base: "#ffffff", stripe: "#1c1c22" }, pants: { base: "#ffffff" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  cousin: { glasses: true, fedora: { color: "#1c1c22", band: "#ffd23f" }, anime: { style: "man", iris: "#3a6a9a", brow: "#7a3a1c" }, skin: "#f0c8a8", shirt: { type: "suit", base: "#1c1c22", tie: "#ffd23f" }, pants: { base: "#1c1c22" }, shoes: "#ffd23f", hair: { color: "#7a3a1c", style: "neat" }, mustache: "#7a3a1c" },
  e1: { anime: { style: "girl", iris: "#3a7a5a", brow: "#c9a040" }, girl: true, gloves: GL[0], skin: SKIN[0], shirt: { type: "cute", base: "#ffd23f", accent: "#ffffff" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffb02e", style: "long" } },
  e2: { anime: { style: "man", iris: "#5a3420", brow: "#1d1b21" }, gloves: GL[1], skin: SKIN[3], shirt: { type: "tee", base: "#ff5a7a", stripe: "#ffffff" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "spiky" } },
  e3: { anime: { style: "man", iris: "#4a3420", brow: "#7a5a3a" }, gloves: GL[2], skin: SKIN[1], shirt: { type: "bomber", base: "#a05ad8", tee: "#ffffff", rib: "#ffd23f" }, pants: { base: "#3a3a44" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "fringe" } },
  e4: { anime: { style: "girl", iris: "#5a3a24", brow: "#2a2420" }, girl: true, gloves: GL[3], skin: SKIN[2], shirt: { type: "cardigan", base: "#2fd6b0", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#2a2420", style: "curly" } },
  e5: { anime: { style: "man", iris: "#3a6a9a", brow: "#c96a2a" }, gloves: GL[4], skin: SKIN[0], shirt: { type: "tee", base: "#3fc1ff", stripe: "#ffffff" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#f4f4f2", hair: { color: "#c96a2a", style: "swoop" }, freckles: true },
  e6: { anime: { style: "girl", iris: "#3a6a9a", brow: "#1d1b21" }, girl: true, gloves: GL[0], skin: SKIN[4], shirt: { type: "tee", base: "#ff8f3a", stripe: "#ffffff" }, pants: { base: "#ff6f9c" }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "bob" } },
  e7: { anime: { style: "man", iris: "#5a3420", brow: "#9a9aa2" }, gloves: GL[2], skin: SKIN[2], shirt: { type: "polo", base: "#7be07a", collar: "#ffffff" }, pants: { base: "#5a4a3a" }, shoes: "#3a2a20", hair: { color: "#9a9aa2", style: "short" }, belly: true, glasses: true },
  e8: { anime: { style: "girl", iris: "#6a4a2a", brow: "#7a3a1c" }, girl: true, gloves: GL[1], skin: SKIN[1], shirt: { type: "cute", base: "#b58cff", accent: "#ffffff" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" } },
};
// 16 more extras (data only): every wide shot needs a real crowd, one rig = one body per frame
{ const SHC = ["#ff5a7a", "#3fc1ff", "#ffd23f", "#7be07a", "#b58cff", "#ff8f3a", "#2fd6b0", "#ff6f9c"], HC = ["#1d1b21", "#7a3a1c", "#c96a2a", "#ffb02e", "#2a2420", "#9a9aa2", "#7a5a3a"], PC = ["#3a5fb0", "#2a2a30", "#6a6f8a", "#c8b48a", "#8fb0dc", "#5a4a3a", "#ff6f9c", "#3a3a44"];
  for (let i = 9; i <= 24; i++) { const girl = i % 2 === 0, hc = HC[(i * 3) % 7], base = SHC[(i * 5) % 8], ty = ["tee", "cute", "polo", "bomber", "cardigan"][i % 5];
    const shirt = ty === "tee" ? { type: "tee", base, stripe: "#ffffff" } : ty === "cute" ? { type: "cute", base, accent: "#ffffff" } : ty === "polo" ? { type: "polo", base, collar: "#ffffff" } : ty === "bomber" ? { type: "bomber", base, tee: "#ffffff", rib: "#ffd23f" } : { type: "cardigan", base, inner: "#ffffff" };
    const hair = girl ? ["long", "bob", "curly"][i % 3] : ["short", "spiky", "fringe", "swoop", "neat"][i % 5];
    OUT["e" + i] = { anime: { style: girl ? "girl" : "man", iris: ["#3a7a5a", "#5a3420", "#3a6a9a", "#4a3420"][i % 4], brow: hc }, girl, gloves: GL[i % 5], skin: SKIN[(i * 2) % 5], shirt, pants: { base: PC[(i * 3) % 8], denim: i % 3 === 0 }, shoes: i % 2 ? "#ffffff" : "#3a2a20", hair: { color: hc, style: hair }, ...(i % 7 === 0 ? { glasses: true } : {}), ...(i % 6 === 0 ? { freckles: true } : {}) }; } }
const CAST = Object.keys(OUT);
const CROWD = Array.from({ length: 24 }, (_, i) => "e" + (i + 1));
