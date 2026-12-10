// TEMPLATE episode story.js (copy to eu/episodes/<id>/story.js, then change only the shots).
// 🔴🔴 READ hq/MISTAKES.md FIRST. Each rule below is a mistake the owner already had to see once. Never again:
// 🔴 1 frame 0 = the strangest image, ALREADY happening (no establishing shot, no fade) + hook text at frame 0.
// 🔴 2 never place a prop by eye: held -> H.hold(prop, CH.x, "x") (prop origin = grip bottom, grip mesh userData.grip = true);
//      moving / falling / landed -> H.actor(prop) + the MEASURED surface height; feet on a surface -> H.feet(CH.x, surfaceY).
// 🔴 3 heights are measured (engine/STAGING.md): Main St road y 0.01 (x X-8..X+8), sidewalks y 0.5 (X-17..X-8, X+8..X+17). Curb = X-8.
// 🔴 4 town x = H.X (NEVER A.SX = the studio). Patch's room = H.RX. Check that every scene lookup found its object.
// 🔴 5 real scale (1 m = 3.1, Patch 5.3); extras far from the camera on open ground; every character's feet in view in wide shots;
//      nobody sits/lies unless the story says so; no face cut by the frame edge; nothing big right in front of the lens.
// 🔴 6 stills: bash ../../../engine/stills.sh "0,40,..." = stills (real captions burned in, app UI zones in red) + the GATE (every check).
//      Only GREEN goes to the owner (a hook blocks the rest). Copy allow.txt + checks.txt too: every owner note = one checks.txt line.
//      After the owner's OK: bash ../../../engine/approve.sh (the gate then lists every later change, before | after).
// 🔴 6b before the render command: bash ../../../engine/gate.sh render (EVERY frame; 1-frame events hide on odd frames). Must be GREEN.
// 🔴 6c faces out of the caption band (height 0.6-0.72) and the app UI (top 8%, right 11% below 0.4, bottom 20%).
//      Intended contacts/poses only (hand-holding, sitting on the bed used) go in allow.txt (one regex per line) + script.md notes.
// 🔴 7 end card 1 s max, no spoken update line, no CTA (GO VIRAL rules in CLAUDE.md).
// 🔴 8 STYLE 2 (6 Dec 2026, hq/STYLE-GUIDE.md): EVERY shot = H.move (the camera pushes in / drifts, auto background blur) + H.mood
//      (one motivated light + rim + grade + glow: night | mystery | fear | amber | sunset | day). Emotional beats in medium close-up,
//      wides only for place/scale. A face acts on every emotional line (cry / teary on sad beats). episode.json gets "style": 2
//      (the gate then flags a camera standing still > 1 s). 55-59 s, ONE story, no series (owner, 6 Dec 2026).
// Shared helpers: /eplib.js (hook text, end card, looks, windows, blanket, H.actor / H.hold / H.feet). Places + cameras: engine/STAGING.md.
import { begin, endEp } from "/eplib.js";

const END = 1740;   // voice length + the end card (1 s max), x 30 fps. Keep it UNDER 60 s (1800): the 6 songs are copyrighted (claimed Shorts over 1 min are blocked)

export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { CH, POSES, addPose, placeChar } = A;
  const H = begin(f, A), S = H.S, X = H.X, RX = H.RX;

  if (f < 60) { // 1: FRAME 0 = the strange thing already happening + hook text (+ a sound hit in the audio script). 2-SECOND TEST (10 Dec 2026): the strange thing big + a face
                //    reacting (eyes open), named in checks.txt:  star prop:<name> 0  +  star <who> 0  (hq/script-school/PROCESS.md)
    H.night([X - 20.6, 0, -111.2]); H.frozen();
    H.windows((w) => (H.houseIs(w, X - 30, -109) ? 4 : 0));   // only Patch's house lit
    placeChar(CH.shadow, [X - 20.6, 0, -111.2], -Math.PI / 2 + 0.22, addPose(POSES.idle(f), { neckX: -0.38 }), "smile");
    H.move(0, 59, [X - 14.2, 3.0, -105.4], [X - 22.6, 7.2, -111.8], 52, { push: 0.12 }); H.mood("night");
    H.hook([["NEVER STAY", "#ffffff"], ["AWAKE", "#ffd84a"]]);
    return S;
  }
  if (f < 140) { // 2: Patch sitting on his bed (bedSit: root y = mattress top 2.0 - 1.65)
    H.bedroom();
    placeChar(CH.patch, [RX + 9.5, 0.35, -9.6], 0, addPose(A.bedSit, { neckX: 0.3 }), "teary", H.blink(3));
    H.move(60, 139, [RX + 7.4, 4.3, -2.6], [RX + 9.5, 4.5, -9.6], 42); H.mood("amber");   // eye level: his face, not the top of his beanie
    return S;
  }
  // last shot + the end card in the last second
  H.day(); S.center = [X - 13, 0, -24]; S.shadowR = 16;
  placeChar(CH.patch, [X - 13.5, 0.5, -26], 0, POSES.idle(f), "smile", H.blink(3)); H.feet(CH.patch, 0.5);   // feet exactly on the sidewalk
  H.move(140, END, [X - 10.8, 5.4, -17.2], [X - 12.3, 4.1, -26], 50); H.mood("day");
  if (f >= END - 30) H.card("END QUESTION", "GOES HERE?", END - 30);
  return S;
}
