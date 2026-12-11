# monster_skin.py: skins the owner's monster.glb (Tripo, 11 Dec 2026: one mesh, no skeleton) onto the blocky rig that story.js
# builds for "lanky". Run in this folder: python3 monster_skin.py -> monster_rig.json (joints, the invisible proxy boxes the gate checks)
# + monster_skin.bin (per vertex: 4 bone ids, then 4 weights 0-255). Units: the GLB's own (height 1.0, face toward +z).
# Weights = geodesic: the distance ALONG the surface from each bone's core, so a finger never follows the shin next to it;
# soft only at the joints (SIGMA). Proxies = one box per bone around every vertex it moves (weight >= 0.25), padded.
import json, struct, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree

SIGMA, PAD = 0.012, 0.006
b = open("monster.glb", "rb").read()
jl = struct.unpack("<I", b[12:16])[0]; J = json.loads(b[20:20 + jl]); o = 20 + jl; BIN = b[o + 8:o + 8 + struct.unpack("<I", b[o:o + 4])[0]]
def acc(i, dt, n):
    a = J["accessors"][i]; v = J["bufferViews"][a["bufferView"]]; assert v.get("byteStride") in (None, n * 4)
    return np.frombuffer(BIN, dt, a["count"] * n, v.get("byteOffset", 0) + a.get("byteOffset", 0)).reshape(a["count"], n)
pr = J["meshes"][0]["primitives"][0]
P = acc(pr["attributes"]["POSITION"], np.float32, 3).astype(np.float64); T = acc(pr["indices"], np.uint32, 1).reshape(-1, 3)
assert "matrix" not in J["nodes"][0] and "rotation" not in J["nodes"][0] and "scale" not in J["nodes"][0]

# joints (measured on the mesh: leg/arm centre lines, the knee seam, the neck tube's root at z .01, the head box). "L" = the -x side (blocky.js arm(-1))
J0 = {"hip": (0, .62, -.18), "waist": (0, .70, -.20), "neck": (-.015, .935, .01), "head": (-.03, .935, .15),
      "L.sh": (-.135, .89, -.09), "L.el": (-.19, .60, -.086), "L.wr": (-.255, .33, -.085),
      "LL.hp": (-.06, .62, -.18), "LL.kn": (-.085, .33, -.178), "LL.an": (-.112, .04, -.18)}
for k in list(J0):
    if k[0] == "L": J0[("R" + k[1:]) if k[1] == "." else ("RL" + k[2:])] = (-J0[k][0], J0[k][1], J0[k][2])
BONES = ["hip", "waist", "neck", "head", "L.sh", "L.el", "L.wr", "R.sh", "R.el", "R.wr", "LL.hp", "LL.kn", "LL.an", "RL.hp", "RL.kn", "RL.an"]
CHILD = {"L.sh": "L.el", "L.el": "L.wr", "LL.hp": "LL.kn", "LL.kn": "LL.an"}
mx = lambda p, s: (s * p[0], p[1], p[2])
SEG, RAD, TR = {}, {}, {}
SEG["hip"] = [((-.07, .64, -.19), (.07, .64, -.19))]; RAD["hip"] = .10
SEG["waist"] = [((0, .71, -.2), (0, .90, -.17)), ((-.12, .91, -.15), (.12, .91, -.15)), ((-.12, .92, -.10), (.12, .92, -.10)), ((-.10, .93, -.03), (.10, .93, -.03))]; RAD["waist"] = .12
SEG["neck"] = [((-.02, .935, .03), (-.025, .935, .13))]; RAD["neck"] = .045; TR["neck"] = (.1, .9)   # the tube only (z .02-.14); the hump front is the torso's
SEG["head"] = [((-.03, .93, .17), (-.03, .93, .25))]; RAD["head"] = .09
for s, A, Lg in ((-1, "L", "LL"), (1, "R", "RL")):
    for a, c, r in (("sh", "el", .05), ("el", "wr", .05)): SEG[f"{A}.{a}"] = [(J0[f"{A}.{a}"], J0[f"{A}.{c}"])]; RAD[f"{A}.{a}"] = r; TR[f"{A}.{a}"] = (.15, .85)
    SEG[f"{A}.wr"] = [(J0[f"{A}.wr"], mx((.27, .10, -.08), s))]; RAD[f"{A}.wr"] = .12; TR[f"{A}.wr"] = (.15, 9)
    for a, c, r in (("hp", "kn", .06), ("kn", "an", .05)): SEG[f"{Lg}.{a}"] = [(J0[f"{Lg}.{a}"], J0[f"{Lg}.{c}"])]; RAD[f"{Lg}.{a}"] = r; TR[f"{Lg}.{a}"] = (.15, .85)
    SEG[f"{Lg}.an"] = [(mx((.112, .03, -.20), s), mx((.112, .03, -.08), s))]; RAD[f"{Lg}.an"] = .06

# weld the UV seams (the surface graph must be connected across them)
key = np.round(P / 1e-5).astype(np.int64); _, wid, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel()
W = P[wid]; n = len(W)
e = np.concatenate([inv[T[:, [0, 1]]], inv[T[:, [1, 2]]], inv[T[:, [2, 0]]]]); e = e[e[:, 0] != e[:, 1]]
G = coo_matrix((np.linalg.norm(W[e[:, 0]] - W[e[:, 1]], axis=1), (e[:, 0], e[:, 1])), shape=(n, n)).tocsr()

def segd(Q, a, c):
    a, c = np.array(a), np.array(c); d = c - a; t = np.clip((Q - a) @ d / (d @ d), -1e9, 1e9); tc = np.clip(t, 0, 1)
    return np.linalg.norm(Q - (a + tc[:, None] * d), axis=1), t
D = np.zeros((n, len(BONES))); TT = np.zeros((n, len(BONES)))
for j, k in enumerate(BONES):
    ds = [segd(W, *s) for s in SEG[k]]; D[:, j] = np.min([x[0] for x in ds], axis=0); TT[:, j] = ds[0][1]
srt = np.sort(D, axis=1); near = np.argmin(D, axis=1)
GD = np.full((n, len(BONES)), np.inf); seeds = {}
for j, k in enumerate(BONES):
    t0, t1 = TR.get(k, (-9, 9))
    s = np.where((near == j) & (srt[:, 1] - srt[:, 0] >= .015) & (D[:, j] < RAD[k]) & (TT[:, j] >= t0) & (TT[:, j] <= t1))[0]
    seeds[k] = len(s); assert len(s) > 20, (k, len(s))
    GD[:, j] = dijkstra(G, directed=False, indices=s, min_only=True)
reach = np.isfinite(GD).any(axis=1)
if not reach.all():   # loose shells with no core in them (eyes, teeth): copy the nearest reached vertex
    _, nn = cKDTree(W[reach]).query(W[~reach]); GD[~reach] = GD[reach][nn]
g = GD - GD.min(axis=1, keepdims=True); w = np.where(g < 5 * SIGMA, np.exp(-g / SIGMA), 0)
top = np.argsort(-w, axis=1)[:, :4]; tw = np.take_along_axis(w, top, axis=1); tw /= tw.sum(axis=1, keepdims=True)
q = np.floor(tw * 255).astype(np.int32); q[:, 0] += 255 - q.sum(axis=1)
idx = top[inv].astype(np.uint8); wq = q[inv].astype(np.uint8)
open("monster_skin.bin", "wb").write(idx.tobytes() + wq.tobytes())

# proxies: per bone, every vertex it moves with weight >= 0.25. Limbs: a box along the bone; the rest: axis-aligned. Feet: no pad under the sole.
full = np.zeros((len(P), len(BONES))); np.put_along_axis(full, idx.astype(np.int64), wq / 255.0, axis=1)
prox = []
for j, k in enumerate(BONES):
    V = P[full[:, j] >= .25]
    if k.split(".")[-1] in ("sh", "el", "hp", "kn", "wr"):
        a = np.array(J0[k]); c = np.array(J0[CHILD[k]]) if k in CHILD else np.array(SEG[k][0][1])
        y = (c - a) / np.linalg.norm(c - a); x = np.cross(y, (0, 0, 1)); x /= np.linalg.norm(x); z = np.cross(x, y)
    else: x, y, z = np.eye(3)
    R = np.stack([x, y, z], 1); L = V @ R; lo, hi = L.min(0) - PAD, L.max(0) + PAD
    if k.endswith(".an"): lo[1] += PAD
    prox.append({"bone": k, "c": (R @ ((lo + hi) / 2)).round(5).tolist(), "ax": R.T.round(6).tolist(), "s": (hi - lo).round(5).tolist(), "n": int(len(V))})
# his Santa hat (story.js santa(): a fur cuff ring + cone), fitted to the MEASURED crown, never by eye: the crown is a dome
# (1.0 at the back-left, 0.94 at the face edge), so the hat sits on its peak with a taller cuff (local y 0.16-0.64, scale.y 1.6)
# whose bottom ring is under the head surface all round and whose top ring clears it everywhere (no gap, not sunk out of sight).
HD = P[(P[:, 2] > 0.145) & (P[:, 1] > 0.84)]; H0 = np.array(J0["head"]); kk = 16.5 / 2.3
def crown(x, z, r=0.006):
    m = (np.abs(HD[:, 0] - x) < r) & (np.abs(HD[:, 2] - z) < r); return HD[m, 1].max() if m.any() else None
def ring(s, c, gy, rx, rz, y_loc, rad, n=48):
    cx, sx, cz, sz = np.cos(rx), np.sin(rx), np.cos(rz), np.sin(rz); Rm = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]) @ np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    th = np.linspace(0, 2 * np.pi, n, endpoint=False); pts = np.stack([rad * np.cos(th), np.full_like(th, y_loc), rad * np.sin(th)], 1) * s
    return (pts @ Rm.T + np.array([(c[0] - H0[0]) * kk, gy, (c[1] - H0[2]) * kk])) / kk + H0
hats = []
for hs in (0.40, 0.44, 0.48, 0.52):
    for c in ((-0.04, 0.19), (-0.035, 0.195), (-0.03, 0.2), (-0.035, 0.205)):
        for rx in (0.0, 0.1, 0.2, 0.3):
            for rz in (-0.1, 0.0, 0.1):
                for gy in np.arange(0.5, -0.2, -0.005):
                    gb = [p[1] - crown(p[0], p[2]) for p in ring(hs, c, gy, rx, rz, 0.16, 0.82) if crown(p[0], p[2]) is not None]
                    if len(gb) < 48 or max(gb) > 0: continue
                    gt = [p[1] - crown(p[0], p[2]) for p in ring(hs, c, gy, rx, rz, 0.64, 0.80) if crown(p[0], p[2]) is not None]
                    if gt and min(gt) > 0.003: hats.append((hs, min(gt), c, rx, rz, round(float(gy), 3)))
                    break
hs, clear, c, rx, rz, gy = max(hats, key=lambda h: (h[0], h[1]))   # the biggest hat that fits, then the most clearance
HAT = {"s": hs, "x": round((c[0] - H0[0]) * kk, 4), "y": gy, "z": round((c[1] - H0[2]) * kk, 4), "rx": rx, "rz": rz, "cuffY": 1.6, "cuffAt": 0.40}
print("hat", HAT, "cuff top clears the crown by", round(clear, 4))
dom = np.argmax(full, axis=1)
json.dump({"hat": HAT, "note": "monster_skin.py output: GLB units (height 1.0); story.js maps them to the rig (legs plane z -0.18 -> 0)", "zc": -0.18,
           "bones": BONES, "joints": {k: list(v) for k, v in J0.items()}, "proxies": prox}, open("monster_rig.json", "w"), indent=0)
print(f"{len(P)} verts, {n} welded, {len(T)} tris, unreached {int((~reach).sum())}")
print("seeds", seeds); print("dominant", {k: int((dom == j).sum()) for j, k in enumerate(BONES)})
print("blended (2nd weight > 0.2):", int((q[:, 1] > 51).sum()), "of", n)
