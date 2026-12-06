// Cast sheet (6 Dec 2026, owner: "upgrade everything"): every character's face, hair and body, to review the anime upgrade (before/after).
// NOT an episode. Frames: 1-7 head 3/4, 8-14 head front (MAIN order), 20-27 Patch's faces, 30-37 Ava's faces, 60-66 full body,
// 70-75 extras full body, 80-85 extras head.   Render (in this folder): node ../../engine/render.mjs work/after "1-14,20-27,30-37,60-66,70-75,80-85"
// then: python3 compose.py
import { begin } from "/eplib.js";
import { OUTFITS } from "/blocky.js";
export const MAIN = ["hex", "patch", "ava", "sam", "dev", "boss", "grandpa"];
export const EXTRAS = ["dad1", "dad2", "dad3", "dad4", "dad5", "patchdad"];
export const FACES = ["smile", "grin", "laugh", "shock", "sad", "angry", "smug", "worried"];

export function shot(f, A) {
  const { CH, POSES, placeChar, makeChar, scene, SX } = A;
  for (const k of EXTRAS) if (!CH[k]) { const c = makeChar(OUTFITS[k]); c.root.visible = false; scene.add(c.root); CH[k] = c; }
  const H = begin(f, A, "day"), S = H.S;
  const studio = (cam) => Object.assign(S, { studio: true, look: "day", center: [SX, 0, -10], shadowR: 14, sunFrom: [-35, 50, 40], hemiI: 0.22, dof: [0, 10], cam });
  const body = { pos: [SX, 3.1, 3.0], look: [SX, 3.0, -10], fov: 34 }, head = { pos: [SX + 0.4, 5.0, -2.4], look: [SX, 4.95, -10], fov: 34 };
  const at = (k, ry, face, cam) => { placeChar(CH[k], [SX, 0, -10], ry, POSES.idle(0), face); return studio(cam); };
  if (f >= 1 && f <= 7) return at(MAIN[f - 1], 0.45, "smile", head);
  if (f >= 8 && f <= 14) return at(MAIN[f - 8], 0.1, "grin", head);
  if (f >= 20 && f <= 27) return at("patch", 0.12, FACES[f - 20], head);
  if (f >= 30 && f <= 37) return at("ava", 0.12, FACES[f - 30], head);
  if (f >= 60 && f <= 66) return at(MAIN[f - 60], 0.3, "grin", body);
  if (f >= 70 && f <= 75) return at(EXTRAS[f - 70], 0.3, "smile", body);
  if (f >= 80 && f <= 85) return at(EXTRAS[f - 80], 0.3, "smile", head);
  return null;
}
