// TEMPLATE episode story.js (copy to eu/episodes/<id>/story.js, then change only the shots).
// Shared helpers live in /eplib.js (hook text, phone, issue card, end card, counter tags, dev office, lamps, looks, windows, blanket).
// Places + cameras that work: engine/STAGING.md. One `if (f < N)` block per shot, in story order. END = total frames.
import { begin, endEp } from "/eplib.js";

const END = 840;   // voice length + ~2.5 s end card, x 30 fps

export function shot(f, A) {
  if (f >= END) return endEp(A);
  const { CH, POSES, addPose, placeChar, ss, ramp } = A;
  const H = begin(f, A), S = H.S, X = H.X, RX = H.RX;

  if (f < 60) { // 1: FRAME 0 = the most intriguing image + hook text + (sound hit in the audio script)
    H.night([X - 20.6, 0, -111.2]); H.frozen();
    H.windows((w) => (H.houseIs(w, X - 30, -109) ? 4 : 0));   // only Patch's house lit
    placeChar(CH.shadow, [X - 20.6, 0, -111.2], -Math.PI / 2 + 0.22, addPose(POSES.idle(f), { neckX: -0.38 }), "smile");
    H.cam([X - 14.2, 3.0, -105.4 - 0.01 * f], [X - 22.6, 7.2, -111.8], 52, [0.8, 15]);
    H.hook([["NEVER STAY", "#ffffff"], ["AWAKE", "#ffd84a"]]);
    return S;
  }
  if (f < 140) { // 2: Patch on his bed with the update on his phone
    H.bedroom();
    placeChar(CH.patch, [RX + 9.5, 0.35, -9.6], 0, addPose(A.bedSit, { shRX: -0.95, shRZ: -0.3, elR: -1.35, wrR: 0.15, neckX: 0.3, phone: true }), "shock", H.blink(3));
    H.cam([RX + 7.5, 7.4, 2.0], [RX + 10.9, 4.3, -9.6], 50, [0.8, 12]);
    H.phone({ ver: "v1.0X", label: "New feature", big: "Feature name", button: "INSTALL" }, 60);
    return S;
  }
  if (f < 200) { // 3: a counter tag over a head + the known-issue card
    H.day(); S.center = [X - 13, 0, -24]; S.shadowR = 16;
    placeChar(CH.patch, [X - 13.5, 0.5, -26], 0, POSES.idle(f), "worried", H.blink(3));
    if (f < 170) H.tag(CH.patch, 0, "red");   // hide a tag while a card would cover it
    H.cam([X - 10.8, 5.4, -17.2], [X - 12.3, 4.1, -26], 50, [1.0, 9]);
    if (f >= 170) H.issue("v1.0X", "The known issue goes here.", 170);
    return S;
  }
  if (f < 250) return H.devShot(f - 200, { bug: "BUG #010X", rows: [["Title", "..."], ["Reported by", "Patch"], ["Affected", "..."], ["Status", "—"]], stamp: ["FEATURE", "NOT A BUG"] });
  // end card over the last shot
  H.night([X, 0, -132]); const t = f - 250, z = -142 + t * 0.16;
  placeChar(CH.patch, [X - 2.3, 0, z], 0, POSES.walk(t * 0.2), "smile", H.blink(3));
  H.cam([X + 0.4, 4.6, z + 13], [X - 0.2, 4.2, z - 6], 52, [0.9, 15]);
  H.card("END QUESTION", "GOES HERE?", 250);
  return S;
}
