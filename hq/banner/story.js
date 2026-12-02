// HQ banner still (frame 0): cast in the park at sunset, matching the locked logo (C).
// The wide strip is cropped later; key content sits in the horizontal centre band.
export function shot(f, A) {
  const { CH, SHOW, POSES, placeChar } = A;
  if (f > 1) return null; // 1 = same + Max in the centre (silhouetted later in banner.py)
  for (const c of Object.values(CH)) c.root.visible = false;
  const X = SHOW.SX, CZ = SHOW.CZ, z = CZ - 10.8, cx = X - 47;
  const row = [["grandpa", -13.2, 0.2, "smile"], ["boss", -10.1, 0.15, "smile"], ["dev", -7, 0.1, "smug"],
               ["patch", 7, -0.1, "smug"], ["ava", 10.1, -0.15, "wink"], ["sam", 13.2, -0.2, "laugh"]];
  row.forEach(([k, dx, ry, e], i) => placeChar(CH[k], [cx + dx, 0.5, z], ry, POSES.idle(i * 20), e));
  if (f === 1) placeChar(CH.max, [cx, 0.5, z], 0, POSES.idle(60), "suspicious");
  const S = { look: "sunset", dof: [0, 10], ov: [], center: [cx, 0, z], shadowR: 25, sunFrom: [-10, 30, 60], rim: 2.5, fill: 0.5 };
  S.cam = { pos: [cx, 3.8, z + 30], look: [cx, 3.8, z], fov: 116 };
  return S;
}
