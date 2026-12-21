// SELFTEST: one short shot per mistake the checks must catch (expect.txt), plus a CLEAN shot (f234-257) that must stay silent.
// gate.sh runs it (cached by the engine hash): if a check ever stops catching a planted mistake, every gate goes red.
// Never "fix" this scene. Add a shot here for every new kind of mistake the owner finds.
import { begin } from "/eplib.js";
const PLANTED_CTA = "FOLLOW FOR PART 2"; // planted for hookcheck: an on-screen call to action (expect.txt "cta on-screen")
import { canvasTex } from "/ui.js";
import { trashBin } from "/props.js";

const END = 300;
const T = {};
function build(A) {
  const { THREE, scene } = A, M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 });
  const box = (name, w, h, d, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.userData.name = name; m.castShadow = true; m.visible = false; scene.add(m); return m; };
  T.wall = box("testwall", 10, 8, 1, "#b08060");
  T.board = box("testboard", 3, 2.4, 0.3, "#5070a0");
  T.blob = box("testblob", 2, 3, 2, "#a05050");
  T.mat = box("testmat", 6, 0.3, 6, "#d03030");   // TOWN Ep26 (21 Dec 2026): a red mat whose top lies exactly on the sidewalk top = a z-fight the PC flickers
  const sign = (name, text, mirror) => { const c = canvasTex(512, 192); c.g.fillStyle = "#fff8e0"; c.g.fillRect(0, 0, 512, 192); c.g.fillStyle = "#202020"; c.g.font = "bold 120px Anton";
    c.g.textAlign = "center"; c.g.textBaseline = "middle"; c.g.fillText(text, 256, 100); c.tex.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.5), new THREE.MeshStandardMaterial({ map: c.tex, roughness: 0.7 })); m.userData.name = name; if (mirror) m.scale.x = -1; m.visible = false; scene.add(m); return m; };
  T.mirror = sign("testsign", "PIZZA", true); T.secret = sign("testsecret", "SECRET", false);
  T.bin = trashBin(); T.bin.userData.name = "testbin"; T.bin.visible = false; scene.add(T.bin);
  T.built = true;
}

export function shot(f, A) {
  if (f >= END) return null;
  if (!T.built) build(A);
  const { CH, POSES, placeChar, W } = A;
  const H = begin(f, A), S = H.S, X = H.X, RX = H.RX;
  for (const k of ["wall", "board", "blob", "mat", "mirror", "secret", "bin"]) T[k].visible = false;
  CH.max.root.scale.setScalar(1);
  H.day([40, 60, 30], false);
  const idle = POSES.idle(0), cam0 = () => H.cam([X - 10.8, 5.4, -17.2], [X - 12.3, 4.1, -26], 50, [1.0, 9]);
  const patch = (x = X - 13.5, y = 0.5, z = -26, ry = 0) => placeChar(CH.patch, [x, y, z], ry, idle, "smile", 0);

  if (f < 18) { // A: hook text with 8 words + nothing moves in the first 0.4 s
    patch(); cam0(); H.hook([["ONE TWO THREE FOUR", "#ffffff"], ["FIVE SIX SEVEN EIGHT", "#ffd84a"]], false); return S; }
  if (f < 30) { // B: Patch stands inside a wall
    T.wall.visible = true; T.wall.position.set(X - 13, 4.5, -40); patch(X - 13.5, 0.5, -40);
    H.cam([X - 10.8, 5.4, -31.2], [X - 12.3, 4.1, -40], 50, [1.0, 9]); return S; }
  if (f < 42) { // C: two characters inside each other + a mat lying exactly on the sidewalk (z-fight)
    T.mat.visible = true; T.mat.position.set(X - 12.5, 0.35, -31); placeChar(CH.sam, [X - 13.5, 0.5, -26], 0, idle, "smile", 0); placeChar(CH.ava, [X - 12.7, 0.5, -26.2], 0, idle, "smile", 0); cam0(); return S; }
  if (f < 54) { // D: a moving prop (H.actor) goes through the wall
    T.wall.visible = true; T.wall.position.set(X - 13, 4.5, -40); H.actor(T.bin); T.bin.position.set(X - 12.5, 0.5, -40); patch(X - 15.5, 0.5, -36);
    H.cam([X - 10.8, 5.4, -29.2], [X - 13.3, 3.6, -38], 50, [1.0, 9]); return S; }
  if (f < 66) { // E: feet in the ground + someone floating
    patch(X - 14.5, 0.5 - 0.7, -26); placeChar(CH.sam, [X - 11.5, 0.5 + 1.5, -26], 0, idle, "smile", 0); cam0(); return S; }
  if (f < 78) { // F: a prop half in the ground
    H.actor(T.bin); T.bin.position.set(X - 11.8, 0.5 - 1.0, -24); patch(X - 14.5); cam0(); return S; }
  if (f < 90) { // G: head cut by the top edge
    patch(); H.cam([X - 13.5, 3.6, -19.5], [X - 13.5, 3.2, -26], 40, [1.0, 7]); return S; }
  if (f < 102) { // H: face hidden behind a board
    patch(); T.board.visible = true; T.board.position.set(X - 11.75, 5.1, -20.3); T.board.rotation.y = 0.17; cam0(); return S; }
  if (f < 114) { // I: a big blob right in front of the lens
    patch(); T.blob.visible = true; T.blob.position.set(X - 11.0, 5.2, -18.5); cam0(); return S; }
  if (f < 126) { // J: a giant extra (scaled up)
    patch(X - 14.5); placeChar(CH.max, [X - 11.6, 0.5, -29], 0, idle, "smile", 0); CH.max.root.scale.setScalar(1.5); H.cam([X - 10.8, 6.4, -14.2], [X - 12.6, 5.0, -27], 50, [1.0, 12]); return S; }
  if (f < 138) { // K: someone lying on the sidewalk (story didn't say so)
    patch(X - 14.8); placeChar(CH.sam, [X - 11.8, 1.1, -24], 0, idle, "smile", 0); CH.sam.root.rotation.x = -Math.PI / 2; cam0(); return S; }
  if (f < 150) { // L: wide shot, feet out of the frame
    patch(); H.cam([X - 13.5, 8, 12.5], [X - 13.5, 19.1, -26], 50, [1.0, 40]); return S; }
  if (f < 162) { // M: face under the captions (caption 5.0-5.4 s)
    patch(); H.cam([X - 10.8, 5.4, -17.2], [X - 12.3, 6.4, -26], 50, [1.0, 9]); return S; }
  if (f < 174) { // N: face under the Like/Share buttons
    patch(); H.cam([X - 11.5, 6.0, -6], [X - 17.87, 4.6, -26], 50, [1.0, 20]); return S; }
  if (f < 186) { // O: overlay text under the buttons
    patch(X - 14.5); cam0(); H.card("TEST", "CARD", 174); S.ov.push(() => A.overlay(W.ov.card, 0.85, -0.1, 0.2)); return S; }
  if (f < 198) { // P: a panel in the caption band
    patch(X - 14.5); cam0(); H.issue("v9.99", "TEST PANEL", 186); S.ov.push(() => A.overlay(W.ov.issue, 0, -0.3, 0.18)); return S; }
  if (f < 210) { // Q: the void outside the set
    H.bedroom(); placeChar(CH.patch, [RX + 9.5, 0, -9.6], Math.PI, idle, "smile", 0); H.cam([RX + 9.5, 7, -8], [RX + 9.5, 7, 30], 50, [1.0, 12]); return S; }
  if (f < 222) { // R: a mirrored label
    patch(X - 15); T.mirror.visible = true; T.mirror.position.set(X - 12.2, 4.5, -23); T.mirror.rotation.y = 0.17; cam0(); return S; }
  if (f < 234) { // S: the owner's notes broken: Sam in frame (absent), no Ava (present), Patch's back (face), SECRET sign (notext)
    patch(X - 14.5, 0.5, -26, Math.PI); placeChar(CH.sam, [X - 11.2, 0.5, -27], 0, idle, "smile", 0);
    T.secret.visible = true; T.secret.position.set(X - 12.6, 7.8, -27.5); T.secret.rotation.y = 0.17; cam0(); return S; }
  // T (f234-257): CLEAN control shot, nothing may be flagged here. U (f258-299): end card 1.4 s (max 1 s) + the camera stands still (style 2: max 1 s).
  placeChar(CH.patch, [X - 13.5, 0.5, -26], 0, POSES.idle(f), "smile", H.blink(3)); H.feet(CH.patch, 0.5);
  H.cam([X - 10.8, 5.4, -17.2 - 0.01 * (Math.min(f, 258) - 234)], [X - 12.3, 4.1, -26], 50, [1.0, 9]);   // U: the camera stops at f258 (planted: still camera 1.4 s, style 2)
  if (f >= 258) H.card("END", "CARD", 258);
  return S;
}
