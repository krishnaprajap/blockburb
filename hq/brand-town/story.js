// Blockburb "In This Town" rebrand (20 Dec 2026): profile picture + banner plates. NOT an episode: Hex (the channel's face, Ep24's bright outfit) + a dad and a mom
// in the locked town's park, bright daylight, the BLOCKBURB water tower behind. Outfits = data copied from TOWN Ep24 (no new model code).
// Frames: 0 profile picture plate (Hex close), 3 the same shot empty (mask), 1 banner plate (Hex + dad + mom, wide strip cropped later by compose.py), 2 banner plate without people.
// Render (in this folder): SCALE=2 node ../../engine/render.mjs work/raw "0" ; SCALE=3 Q=1 node ../../engine/render.mjs work/raw3 "1,2" ; python3 compose.py
import { begin } from "/eplib.js";

const SKIN = ["#f0c8a8", "#e2b48e", "#c98d5e", "#8d5a3b", "#ecc19b"];
const OUT = {
  hex: { skin: "#e8b98f", plaster: true, anime: { iris: "#e8325f", cool: true }, hightops: true, shirt: { type: "zip", base: "#2f8fff", tee: "#ffffff", print: "#e0243f", chain: true, tag: "HEX" },
    pants: { base: "#3a5fb0", denim: true, stitch: "#e8edf6" }, shoes: "#fafaf6", hair: { color: "#141318", style: "messy" } },
  dad: { skin: "#e2b48e", shirt: { type: "polo", base: "#ff8f3a", collar: "#fff4d6" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#6b4a2e", stubble: "#2a2420",
    cap: { color: "#ffd23f" }, hair: { color: "#2a2420", style: "short" }, anime: { style: "man", iris: "#5a3a24", brow: "#2a2420" } },
  mom: { anime: { style: "girl", iris: "#6a4a2a", brow: "#4a2c18" }, girl: true, skin: "#ecc19b", shirt: { type: "cute", base: "#2fd67a", accent: "#c9ffe0" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#6a3a1c", style: "long" } },
  gran: { anime: { style: "girl", iris: "#5a7a9a", brow: "#d8d8de" }, girl: true, skin: "#f0c8a8", shirt: { type: "cardigan", base: "#b58cff", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#c0243f", hair: { color: "#f2f2f6", style: "bob" }, glasses: true },
  mayor: { anime: { style: "man", iris: "#4a6a8a", brow: "#f2f2f6" }, skin: "#f0c8a8", belly: true, shirt: { type: "suit", base: "#2a2f6a", tie: "#e0243f" }, pants: { base: "#2a2f6a" }, shoes: "#1c1c22",
    hair: { color: "#f2f2f6", style: "neat" }, mustache: "#f2f2f6", fedora: { color: "#1c1c22", band: "#e0243f" } },
  beard: { anime: { style: "man", iris: "#4a3420", brow: "#d8d8de" }, skin: "#ecc19b", shirt: { type: "tee", base: "#9fd8ff", stripe: "#ffffff" }, pants: { base: "#9fd8ff" }, shoes: "#8a5a3a", hair: { color: "#d8d8de", style: "long" }, mustache: "#d8d8de" },
  lopez: { anime: { style: "man", iris: "#4a3420", brow: "#1d1b21" }, skin: "#c98d5e", shirt: { type: "hoodie", base: "#5a6a3a" }, pants: { base: "#2a2a30" }, shoes: "#1c1c22", hair: { color: "#1d1b21", style: "neat" }, mustache: "#1d1b21" },
  neigh: { anime: { style: "man", iris: "#5a3420", brow: "#2a2228" }, skin: "#8d5a3b", shirt: { type: "hawaii", base: "#2fd6b0", flower: "#ffd84a", leaf: "#2f7a4a" }, pants: { base: "#f2e6a8", shorts: true }, shoes: "#3a2a20", hair: { color: "#2a2228", style: "curly" }, belly: true },
  vend: { anime: { style: "man", iris: "#3a6a9a", brow: "#7a3a1c" }, skin: "#f0c8a8", shirt: { type: "polo", base: "#ffffff", collar: "#e0243f" }, pants: { base: "#e0243f" }, shoes: "#ffffff", cap: { color: "#e0243f" }, hair: { color: "#7a3a1c", style: "short" } },
  e1: { anime: { style: "girl", iris: "#3a7a5a", brow: "#c9a040" }, girl: true, skin: SKIN[0], shirt: { type: "cute", base: "#ff6f9c", accent: "#ffd0dc" }, pants: { base: "#8fb0dc", denim: true }, shoes: "#ffffff", hair: { color: "#ffd23f", style: "long" } },
  e2: { anime: { style: "man", iris: "#5a3420", brow: "#1d1b21" }, skin: SKIN[3], shirt: { type: "tee", base: "#ffd23f", stripe: "#2f6fd6" }, pants: { base: "#2f6fd6" }, shoes: "#f4f4f2", hair: { color: "#1d1b21", style: "spiky" } },
  e3: { anime: { style: "man", iris: "#4a3420", brow: "#7a5a3a" }, skin: SKIN[1], shirt: { type: "bomber", base: "#a05ad8", tee: "#ffffff", rib: "#ffd23f" }, pants: { base: "#3a3a44" }, shoes: "#f4f4f2", hair: { color: "#7a5a3a", style: "fringe" } },
  e4: { anime: { style: "girl", iris: "#5a3a24", brow: "#2a2420" }, girl: true, skin: SKIN[2], shirt: { type: "cardigan", base: "#ff8f3a", inner: "#ffffff" }, pants: { base: "#6a6f8a" }, shoes: "#ffffff", hair: { color: "#2a2420", style: "curly" } },
  e5: { anime: { style: "man", iris: "#3a6a9a", brow: "#c96a2a" }, skin: SKIN[0], shirt: { type: "tee", base: "#2fd6b0", stripe: "#ffffff" }, pants: { base: "#c8b48a", shorts: true }, shoes: "#f4f4f2", hair: { color: "#c96a2a", style: "swoop" }, freckles: true },
  e6: { anime: { style: "girl", iris: "#3a6a9a", brow: "#1d1b21" }, girl: true, skin: SKIN[4], shirt: { type: "tee", base: "#3fc1ff", stripe: "#ffffff" }, pants: { base: "#ff6f9c" }, shoes: "#ffffff", hair: { color: "#1d1b21", style: "bob" } },
  e7: { anime: { style: "man", iris: "#5a3420", brow: "#9a9aa2" }, skin: SKIN[2], shirt: { type: "polo", base: "#7be07a", collar: "#ffffff" }, pants: { base: "#5a4a3a" }, shoes: "#3a2a20", hair: { color: "#9a9aa2", style: "short" }, belly: true, glasses: true },
  e8: { anime: { style: "girl", iris: "#6a4a2a", brow: "#7a3a1c" }, girl: true, skin: SKIN[1], shirt: { type: "cute", base: "#ffd23f", accent: "#ff8f3a" }, pants: { base: "#3a5fb0", denim: true }, shoes: "#ffffff", hair: { color: "#7a3a1c", style: "long" } },
};

let B = null;
export function shot(f, A) {
  const { CH, SHOW, POSES, placeChar, makeChar, scene } = A;
  if (!B) { B = {}; for (const k of ["hex", "dad", "mom", "e2", "e8"]) { B[k] = makeChar(OUT[k]); B[k].root.visible = false; scene.add(B[k].root); CH["b_" + k] = B[k]; } }
  const H = begin(f, A, "day"), S = H.S;
  for (const k of Object.keys(B)) B[k].root.visible = false;
  const X = H.X, CZ = SHOW.CZ;
  H.day([-30, 55, 70], false);
  const park = f < 10, PI = Math.PI;
  if (f === 0 || f === 3) {                          // profile picture plate (0) + the same shot without Hex (3), for the cut-out mask
    const z = CZ - 10.8, cx = X - 47;
    if (f === 0) placeChar(B.hex, [cx, 0.5, z], 0.12, POSES.idle(0), "grin");
    S.center = [cx, 0, z]; S.shadowR = 25;
    H.cam([cx + 0.3, 4.9, z + 8.2], [cx, 4.6, z], 40, [0, 8]);
  } else if (f === 1 || f === 2) {                   // banner, the park (plates 1 with people, 2 without)
    const z = CZ - 10.8, cx = X - 47;
    S.center = [cx, 0, z]; S.shadowR = 25;
    placeChar(B.hex, [cx - 2.9, 0.5, z + 0.5], -0.1, POSES.idle(0), "grin");
    if (f === 1) { placeChar(B.dad, [cx - 7.0, 0.5, z], -0.15, POSES.idle(0), "laugh"); placeChar(B.mom, [cx + 7.0, 0.5, z], 0.15, POSES.idle(0), "wink"); }
    H.cam([cx, 5.2, z + 30], [cx, 5.0, z], 60, [0, 29]);
  } else {                                           // banner, Main St west sidewalk looking west across the shops (plates 11 people, 12 empty)
    const zc = -23, cxm = X + 14;
    S.center = [X - 12, 0, zc]; S.shadowR = 25;
    // screen right = -z when looking -x; Hex nearest the lens, dad left (+z), mom right (-z). Parking meters stand at z -14 / -36, a lamp at z -26 (measured).
    placeChar(B.hex, [X - 10.6, 0.5, zc + 3.0], PI / 2 + 0.1, POSES.idle(0), "grin");
    if (f === 11) { placeChar(B.dad, [X - 13.5, 0.5, zc + 5.9], PI / 2 + 0.2, POSES.idle(0), "laugh"); placeChar(B.mom, [X - 13.5, 0.5, zc - 5.9], PI / 2 - 0.2, POSES.idle(0), "wink"); }
    H.cam([cxm, 5.2, zc], [X - 12, 5.3, zc], 60, [0, 24]);
  }
  H.mood("day");
  S.grade = { expo: 1.12, sat: 1.28, vig: 0.1, tint: [1, 1, 1] };
  return S;
}
