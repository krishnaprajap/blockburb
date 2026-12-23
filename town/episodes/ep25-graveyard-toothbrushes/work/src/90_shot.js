
export function shot(f_, A) {
  if (f_ >= END) { if (B) { B.room.visible = false; B.tops.forEach((g) => (g.visible = false)); hideProps(); } return endEp(A); }
  AA = A; f = f_; CH = A.CH; THREE = A.THREE; POSES = A.POSES; addPose = A.addPose; placeChar = A.placeChar; V3 = THREE.Vector3;
  if (!B) B = build(A);
  H = begin(f, A); S = H.S;
  H.lamps(false); B.room.visible = true; B.tops.forEach((g) => (g.visible = true));
  for (const k of CAST) { CH[k].root.visible = false; CH[k].root.scale.setScalar(1); CH[k].root.rotation.x = 0; }
  resetWorld();
  const e = SH.find(([a, b]) => f >= a && f < b);
  if (!e) throw new Error("no shot for frame " + f);
  e[2]();
  if (!S.physics) keepPhysics();
  return S;
}
