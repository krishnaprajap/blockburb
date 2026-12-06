// Town detail review (6 Dec 2026, owner: "upgrade everything"): the same town cameras before/after the detail pass (engine/web/detail.js).
// NOT an episode. Render (in this folder): node ../../engine/render.mjs work/after "1-14"   then: python3 compose.py
import { begin } from "/eplib.js";
const CAMS = [null,
  [[-10.2, 6.2, 9], [-14, 3.8, -10], 52],          // 1 shop street (west sidewalk), the "street wide" camera
  [[-11.0, 5.2, -21.5], [-15.5, 3.4, -33], 52],    // 2 the cafe front
  [[3, 7.5, 42], [-5, 4.5, 0], 55],                // 3 Main St from the south, both sidewalks
  [[-10.2, 6.0, 9], [-14, 3.8, -10], 52, "night"], // 4 shop street at night
  [[9.2, 5.5, 32], [16, 3.5, -10], 52],            // 5 east sidewalk: flowers, arcade, supermarket
  [[-7.4, 6.4, -76], [-22, 5.0, -150], 48],        // 6 the house street (west)
  [[-44, 3.2, -96.5], [-48, 1.0, -107], 50],       // 7 the fountain plaza: pigeons
  [[-82, 4.0, -141], [-95, 0.5, -156], 55],        // 8 the lake: reeds, ducks
  [[14, 9, -36], [-6, 3, -62], 55],                // 9 the crossroads
  [[25, 30, 45], [-10, 0, -10], 50],               // 10 the shop street from above
  [[-10.5, 5.5, -124.5], [-21.5, 2.0, -131.5], 48], // 11 the house street close: bins, flowers, the gnome
  [[-12.0, 5.0, 8.5], [-16.4, 4.0, 2.6], 46],      // 12 the notice board
  [[-108, 4.5, -150], [-121, 0.3, -160], 52],      // 13 the lake west: lily pads
  [[-28, 5.2, -47.5], [-40, 5.0, -50.5], 46],      // 14 the school sign
];
export function shot(f, A) {
  const c = CAMS[f]; if (!c) return null;
  const H = begin(f, A, "day"), S = H.S, X = H.X;
  H.move(f, f + 1, [X + c[0][0], c[0][1], c[0][2]], [X + c[1][0], c[1][1], c[1][2]], c[2], { push: 0, drift: 0, blur: 0 });
  if (c[3] === "night") { H.night([X - 12, 0, 0]); H.mood("night"); }
  return S;
}
