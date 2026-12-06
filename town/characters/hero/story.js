// TOWN face: the hero, character sheet (6 Dec 2026). NOT an episode (no episode.json). The main character of every TOWN video.
// Owner, 6 Dec 2026: "red is good but i want a anime character look". Red jacket + anime eyes, spiky hair with a red streak.
// Frames: 0 full body, 3 portrait, 10-14 turnaround, 30-31 in real TOWN shots (style 2: night, day), 40-44 head turnaround close-up, 50-61 faces.
// Render (in this folder): node ../../../engine/render.mjs work/sheet "0,3,10-14,30,31,40-44,50-61"   then: python3 compose.py
// Engine parts (engine/web/blocky.js, opt-in): o.anime (eyes), hair "spiky" (+ streak), shirt "layered" (+ stripes), pants.cargo + chain,
// gloves, hightops, plaster.
import { begin } from "/eplib.js";

export const HERO = { skin: "#e8b98f", plaster: true, anime: { iris: "#d48a1c" }, gloves: "#22222a", hightops: true,
  shirt: { type: "layered", base: "#b3302c", tee: "#1f1f25", rib: "#2a2a31", cords: "#f4f4f2", stripes: "#f4f4f2" },
  pants: { base: "#26262d", cargo: true, chain: true }, shoes: "#c8302c", hair: { color: "#1d1b24", style: "spiky", streak: "#c8302c" } };
export const FACES = ["smile", "grin", "laugh", "shock", "horror", "sad", "cry", "angry", "smug", "suspicious", "wink", "worried"];
let made = false;

export function shot(f, A) {
  const { CH, POSES, addPose, placeChar, makeChar, scene, SX } = A;
  if (!made) { const c = makeChar(HERO); c.root.visible = false; scene.add(c.root); CH.hero = c; made = true; }
  const H = begin(f, A, "day"), S = H.S, X = H.X, me = CH.hero;
  const studio = (cam, r = 14) => Object.assign(S, { studio: true, look: "day", center: [SX, 0, -10], shadowR: r, sunFrom: [-35, 50, 40], hemiI: 0.22, dof: [0, 10], cam });
  const body = { pos: [SX, 2.9, 2.2], look: [SX, 2.85, -10], fov: 34 }, head = { pos: [SX + 0.4, 4.95, -3.0], look: [SX, 4.85, -10], fov: 34 };
  if (f === 0) { placeChar(me, [SX, 0, -10], 0.42, POSES.idle(0), "grin"); return studio(body); }
  if (f === 3) { placeChar(me, [SX, 0, -10], 0.38, POSES.idle(0), "grin"); return studio({ pos: [SX + 0.8, 4.65, -4.6], look: [SX, 4.45, -10], fov: 34 }); }
  if (f >= 10 && f <= 14) { const ry = [0, 0.75, Math.PI / 2, Math.PI, -2.35][f - 10];
    placeChar(me, [SX, 0, -10], ry, f === 11 ? addPose(POSES.idle(0), POSES.wave(3)) : POSES.idle(0), f === 11 ? "grin" : "smile"); return studio(body); }
  if (f >= 40 && f <= 44) { placeChar(me, [SX, 0, -10], [0.15, 0.8, Math.PI / 2, Math.PI, -0.8][f - 40], POSES.idle(0), "smile"); return studio(head); }
  if (f >= 50 && f < 50 + FACES.length) { placeChar(me, [SX, 0, -10], 0.14, POSES.idle(0), FACES[f - 50]); return studio(head); }
  if (f === 30) {   // night street, medium close-up: one motivated light (street lamp) + rim, the camera mid push-in
    H.night([X - 13, 0, -26]); placeChar(me, [X - 13, 0.5, -26], 0.22, POSES.idle(f), "worried", 0); H.feet(me, 0.5);
    H.move(0, 60, [X - 11.0, 4.6, -19.0], [X - 13.0, 4.7, -26], 46); H.mood("night"); return S; }
  if (f === 31) {   // day, same corner: the everyday look (most TOWN shots)
    placeChar(me, [X - 13, 0.5, -26], 0.22, POSES.idle(f), "grin", 0); H.feet(me, 0.5);
    H.move(0, 60, [X - 11.0, 4.6, -19.0], [X - 13.0, 4.7, -26], 46); H.mood("day"); return S; }
  return null;
}
