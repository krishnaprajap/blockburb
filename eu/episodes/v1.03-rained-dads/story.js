// Earth Update v1.03 "It Rained 300 Dads Today". Standalone format (owner, 3 Dec 2026). Shots come after the dad looks are approved.
// Voice 24.04 s (Patch + Kokoro dad line from 21.1 s). Word timings: work/words.json.
import { begin } from "/eplib.js";

const DADS = ["dad1", "dad2", "dad3", "dad4", "dad5", "patchdad"];
function cast(A) { for (const k of DADS) if (!A.CH[k]) { A.CH[k] = A.makeChar(A.OUTFITS[k]); A.scene.add(A.CH[k].root); } }

export function shot(f, A) {
  cast(A);
  const { CH, POSES, addPose, placeChar } = A;
  const H = begin(f, A), S = H.S, SX = A.SX;
  if (f >= 2000 && f < 2005) { // LOOK CHECK: 2000/2001 front (dads 1-3 / dads 4-5 + Patch's dad + Patch), 2002/2003 back 3/4, 2004 close-up Patch's dad + Patch
    const v = f - 2000, grp = v % 2 === 0 && v < 4 ? [["dad1", "grin"], ["dad2", "smile"], ["dad3", "laugh"]] : [["dad4", "smug"], ["dad5", "grin"], ["patchdad", "smile"]];
    const close = v === 4, back = v === 2 || v === 3, n = grp.length;
    if (close) { placeChar(CH.patchdad, [SX + 2.2, 0, -10], -0.35, POSES.idle(0), "smile"); placeChar(CH.patch, [SX - 2.2, 0, -10], 0.35, POSES.idle(5), "shock");
      S.cam = { pos: [SX, 5.4, 8], look: [SX, 4.6, -10], fov: 30 }; S.studio = true; S.center = [SX, 0, -10]; S.shadowR = 20; S.sunFrom = [-35, 50, 40]; S.hemiI = 0.22; S.dof = [0, 10]; return S; }
    grp.forEach(([k, e], i) => placeChar(CH[k], [SX + (i - (n - 1) / 2) * 5.6, 0, -10], back ? Math.PI * 0.8 : 0.1 - 0.06 * i, k === "dad1" ? addPose(POSES.idle(0), POSES.wave(3)) : POSES.idle(i * 9), e));
    S.cam = close ? { pos: [SX + 6.5, 6.0, 4], look: [SX + 5.6, 5.2, -10], fov: 30 } : { pos: [SX, 5.0, n === 3 ? 34 : 42], look: [SX, 3.7, -10], fov: 32 };
    S.studio = true; S.center = [SX, 0, -10]; S.shadowR = 30; S.sunFrom = [-35, 50, 40]; S.hemiI = 0.22; S.dof = [0, 10];
    return S;
  }
  return S;
}
