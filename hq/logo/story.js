// HQ logo stills (frames 0-2). Uses the locked Patch + town; nothing locked is changed.
const SX = -2000; // photo studio
export function shot(f, A) {
  const { CH, SHOW, POSES, placeChar, addPose } = A;
  if (f >= 10 && f <= 12) { // split logo plates: 10 Patch, 11 Max (silhouetted later), 12 empty background
    for (const c of Object.values(CH)) c.root.visible = false;
    const X = SHOW.SX, CZ = SHOW.CZ;
    const S = { look: "sunset", dof: [0, 10], ov: [], center: [X - 47, 0, CZ - 12], shadowR: 25, sunFrom: [-10, 30, 60], rim: 2.5, fill: 0.5 };
    if (f < 12) placeChar(f === 10 ? CH.patch : CH.max, [X - 47, 0.5, CZ - 10.8], 0, POSES.idle(0), f === 10 ? "smug" : "suspicious");
    S.cam = { pos: [X - 47, 5.0, CZ - 3.8], look: [X - 47, 4.8, CZ - 10.8], fov: 36 }; return S;
  }
  if (f > 8) return null;
  for (const c of Object.values(CH)) c.root.visible = false;
  const X = SHOW.SX, CZ = SHOW.CZ;
  if (f === 0) { // A: studio head-on grin
    const S = { look: "day", studio: true, dof: [0, 10], ov: [], center: [SX, 0, -10], shadowR: 14, sunFrom: [-35, 50, 40], hemiI: 0.22 };
    placeChar(CH.patch, [SX, 0, -10], 0.12, POSES.idle(0), "grin");
    S.cam = { pos: [SX, 4.9, -3.2], look: [SX, 4.5, -10], fov: 34 }; return S;
  }
  if (f === 1) { // B: town day, wink
    const S = { look: "day", dof: [0, 10], ov: [], center: [X - 47, 0, CZ - 12], shadowR: 25, sunFrom: [-60, 48, 45] };
    placeChar(CH.patch, [X - 47, 0.5, CZ - 10.8], 0.15, POSES.idle(0), "wink");
    S.cam = { pos: [X - 46.6, 5.3, CZ - 3.6], look: [X - 47, 4.8, CZ - 10.8], fov: 36 }; return S;
  }
  if (f >= 3) { // D-I: more takes on C (sunset/dusk/night, smug family)
    const v = f - 3;
    const o = [
      ["sunset", "smug", -0.2, [-10, 30, 60], null, 36],        // D: C with front light (beanie stays mustard)
      ["sunset", "suspicious", 0.25, [-10, 30, 60], null, 36],  // E: suspicious, turned the other way
      ["sunset", "wink", -0.2, [-10, 30, 60], null, 32],        // F: wink, tighter
      ["dusk", "smug", -0.2, [-20, 25, 60], null, 36],          // G: dusk, warm haze
      ["night", "smug", -0.2, [-20, 40, 50], null, 36],         // H: night, street lamps
      ["sunset", "smug", -0.2, [-10, 30, 60], 5.6, 44],         // I: wider, more sky + lamp
    ][v];
    const S = { look: o[0], dof: [0, 10], ov: [], center: [X - 47, 0, CZ - 12], shadowR: 25, sunFrom: o[3], rim: 2.5, fill: 0.5 };
    placeChar(CH.patch, [X - 47, 0.5, CZ - 10.8], o[2], POSES.idle(0), o[1]);
    S.cam = { pos: [X - 46.2, o[4] || 5.0, CZ - 3.8], look: [X - 47, 4.8, CZ - 10.8], fov: o[5] }; return S;
  }
  // C: town sunset, smug
  const S = { look: "sunset", dof: [0, 10], ov: [], center: [X - 47, 0, CZ - 12], shadowR: 25, sunFrom: [-60, 20, 45] };
  placeChar(CH.patch, [X - 47, 0.5, CZ - 10.8], -0.2, POSES.idle(0), "smug");
  S.cam = { pos: [X - 46.2, 5.0, CZ - 3.8], look: [X - 47, 4.8, CZ - 10.8], fov: 36 }; return S;
}
