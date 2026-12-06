// TOWN face: character sheet (6 Dec 2026). NOT an episode (no episode.json). The main character of every TOWN video.
// Frames: 0-2 the 3 looks (full body), 3-5 the 3 looks (portrait), 10-14 turnaround of PICK, 20-27 faces of PICK, 30-31 PICK in real TOWN shots (style 2: night, day),
// 40-44 head turnaround close-up (the hair from every side).
// Render (in this folder): node ../../../engine/render.mjs work/sheet "0-5,10-14,20-27,30,31,40-44"
// New engine parts (engine/web/blocky.js, opt-in): hair "curtains" (chunky locks), shirt "layered", pants.cargo, plaster.
import { begin } from "/eplib.js";

export const LOOKS = {
  A: { skin: "#d9a179", plaster: true, shirt: { type: "layered", base: "#2f6b50", tee: "#ecebe6", rib: "#e2e1dc", cords: "#e0b24a" },
       pants: { base: "#26262d", cargo: true }, shoes: "#f4f4f2", hair: { color: "#3a2417", style: "curtains" } },
  B: { skin: "#e8b98f", plaster: true, shirt: { type: "layered", base: "#a8322e", tee: "#cfd3d8", rib: "#c5c9ce", cords: "#f4f4f2" },
       pants: { base: "#2c3a58", denim: true }, shoes: "#22222a", hair: { color: "#16141a", style: "curtains" } },
  C: { skin: "#b97a52", plaster: true, shirt: { type: "layered", base: "#3f6fa0", tee: "#e3b23c", rib: "#d6a532", cords: "#f4f4f2" },
       pants: { base: "#3a3d45", cargo: true }, shoes: "#f4f4f2", hair: { color: "#5e2e1d", style: "curtains" } },
};
export const PICK = "A";
const FACES = ["smile", "grin", "laugh", "shock", "sad", "cry", "angry", "smug"];
let made = false;

export function shot(f, A) {
  const { CH, POSES, addPose, placeChar, makeChar, scene, SX } = A;
  if (!made) { for (const k of Object.keys(LOOKS)) { const c = makeChar(LOOKS[k]); c.root.visible = false; scene.add(c.root); CH["hero" + k] = c; } made = true; }
  const H = begin(f, A, "day"), S = H.S, X = H.X, me = CH["hero" + PICK];
  const studio = (cam, r = 14) => Object.assign(S, { studio: true, look: "day", center: [SX, 0, -10], shadowR: r, sunFrom: [-35, 50, 40], hemiI: 0.22, dof: [0, 10], cam });
  if (f <= 2) { placeChar(CH["hero" + "ABC"[f]], [SX, 0, -10], 0.42, POSES.idle(0), "smile"); return studio({ pos: [SX, 2.9, 2.2], look: [SX, 2.75, -10], fov: 34 }); }
  if (f <= 5) { placeChar(CH["hero" + "ABC"[f - 3]], [SX, 0, -10], 0.38, POSES.idle(0), "grin"); return studio({ pos: [SX + 0.8, 4.55, -4.8], look: [SX, 4.3, -10], fov: 34 }); }
  if (f >= 10 && f <= 14) { const ry = [0, 0.75, Math.PI / 2, Math.PI, -2.35][f - 10];
    placeChar(me, [SX, 0, -10], ry, f === 11 ? addPose(POSES.idle(0), POSES.wave(3)) : POSES.idle(0), f === 11 ? "grin" : "smile");
    return studio({ pos: [SX, 2.9, 2.2], look: [SX, 2.75, -10], fov: 34 }); }
  if (f >= 20 && f <= 27) { placeChar(me, [SX, 0, -10], 0.14, POSES.idle(0), FACES[f - 20]); return studio({ pos: [SX + 0.5, 4.85, -3.6], look: [SX, 4.8, -10], fov: 34 }); }
  if (f >= 40 && f <= 44) {   // head turnaround close-up (hair from every side)
    placeChar(me, [SX, 0, -10], [0.15, 0.8, Math.PI / 2, Math.PI, -0.8][f - 40], POSES.idle(0), "smile");
    return studio({ pos: [SX, 4.95, -3.6], look: [SX, 4.85, -10], fov: 34 }); }
  if (f === 30) {   // night street, medium close-up: one motivated light (street lamp) + rim, the camera mid push-in
    H.night([X - 13, 0, -26]); placeChar(me, [X - 13, 0.5, -26], 0.22, POSES.idle(f), "worried", 0); H.feet(me, 0.5);
    H.move(0, 60, [X - 11.0, 4.6, -19.0], [X - 13.0, 4.6, -26], 46); H.mood("night"); return S; }
  if (f === 31) {   // day, same corner: the everyday look (most TOWN shots)
    placeChar(me, [X - 13, 0.5, -26], 0.22, POSES.idle(f), "grin", 0); H.feet(me, 0.5);
    H.move(0, 60, [X - 11.0, 4.6, -19.0], [X - 13.0, 4.6, -26], 46); H.mood("day"); return S; }
  return null;
}
