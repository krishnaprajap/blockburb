#!/usr/bin/env python3
"""santa_prep.py (TOWN-TEST 2): the owner's Santa (santa_reference.stl, bought by the owner: free to use, 12 Dec 2026) ->
santa.bin + santa.json: the model split into rigid parts (head + beard, body, 2 arms, 2 legs), each painted in the colours of the
owner's reference photo (santa_reference.webp) by where it sits on the model. story.js hangs each part on a joint of the blocky rig.
STL axes: z up, -y = his front, x = his left/right (+x = his left hand side as seen from the front is -x on screen... see story.js).
Usage: python3 santa_prep.py [--preview]  (--preview writes work/santa_front.png, _side.png, _back.png)"""
import struct, json, sys
import numpy as np
b = open("santa_reference.stl", "rb").read(); n = struct.unpack("<I", b[80:84])[0]
a = np.frombuffer(b[84:84 + 50 * n], dtype=np.dtype([("n", "<3f4"), ("v", "<9f4"), ("a", "<u2")]))
V = a["v"].reshape(-1, 3, 3).astype(np.float64); C = V.mean(1); x, y, z = C[:, 0], C[:, 1], C[:, 2]
Nn = np.cross(V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]); N = Nn / (np.linalg.norm(Nn, axis=1)[:, None] + 1e-12)

# ---- parts (measured box walls: arms |x| 0.29..0.56 between z -0.47 and 0.33; legs below z -0.49; head + hat above z 0.31)
part = np.full(n, "body", dtype=object)
part[(np.abs(x) > 0.292) & (z < 0.335) & (z > -0.475)] = "armL"
part[(part == "armL") & (x > 0)] = "armR"
part[z < -0.488] = "legL"; part[(z < -0.488) & (x > 0)] = "legR"
part[(z > 0.31) & (part == "body")] = "head"
beard = (np.abs(x) < 0.29) & (y < -0.232) & (z > -0.235) & (z <= 0.31)    # the beard hangs in front of the chest: it moves with the head
part[beard] = "head"

# ---- colours (the reference photo)
COL = {"red": (200, 37, 44), "fur": (244, 241, 234), "skin": (241, 196, 158), "nose": (236, 128, 136), "belt": (38, 38, 44),
       "gold": (236, 186, 48), "glove": (78, 78, 86), "beard": (246, 244, 240)}
col = np.array([COL["red"]] * n, dtype=np.float64)
def paint(m, c): col[m] = COL[c]
# legs: boots, white cuffs above them, red trousers
L = np.isin(part, ["legL", "legR"])
paint(L & (z < -0.79), "glove"); paint(L & (z >= -0.79) & (z < -0.71), "fur")
# body: white hem band, black belt + gold buckle
B = part == "body"
paint(B & (z < -0.37), "fur"); paint(B & (z >= -0.37) & (z < -0.255), "belt")
paint(B & (z >= -0.37) & (z < -0.255) & (np.abs(x) < 0.075) & (y < -0.2), "gold")
# arms: mittens at the bottom, white cuffs above them
A = np.isin(part, ["armL", "armR"])
paint(A & (z < -0.3), "glove"); paint(A & (z >= -0.3) & (z < -0.19), "fur")
# head: the hat (brim white, cone red, pom-pom white), face skin, brows, nose, moustache + beard white, white hair at the back + sides
Hd = part == "head"
paint(Hd & (z >= 0.31), "skin")
paint(Hd & (z > 0.575) & (z <= 0.725), "fur"); paint(Hd & (z > 0.725), "red")
pom = np.linalg.norm(C - np.array([-0.40, 0.33, 0.44]), axis=1) < 0.085
paint(Hd & (y > 0.08) & (z > 0.31) & (z <= 0.575), "fur")             # hair at the back
paint(Hd & (np.abs(x) > 0.25) & (z < 0.43) & (z > 0.31), "fur")        # sideburns
paint(Hd & (y < -0.24) & (z > 0.5) & (z < 0.6) & (np.abs(x) > 0.04), "fur")   # the eyebrow blocks
paint(Hd & (y < -0.232) & (z <= 0.43), "beard")                        # moustache + beard
paint(beard, "beard")
nose = np.linalg.norm(C - np.array([0.0, -0.33, 0.45]), axis=1) < 0.075
paint(Hd & nose & (y < -0.24), "nose")
paint(pom, "fur")
col = col.astype(np.uint8)

if "--preview" in sys.argv:
    from PIL import Image
    def view(h, v, d, sign, flip, name):
        W = 700; s = W / 2.1; img = np.full((W, W, 3), 30, np.uint8)
        light = np.clip(0.45 + 0.55 * np.abs(N @ np.array([0.3, -0.6 * sign, 0.7]) / 0.97), 0, 1)
        px = ((flip * C[:, h]) * s + W / 2).astype(int); py = (W / 2 - C[:, v] * s).astype(int)
        for i in np.argsort(sign * C[:, d])[::-1]:
            if 0 <= px[i] < W - 2 and 0 <= py[i] < W - 2: img[py[i]:py[i] + 2, px[i]:px[i] + 2] = (col[i] * light[i]).astype(np.uint8)
        Image.fromarray(img).save(name)
    view(0, 2, 1, 1, 1, "work/santa_front.png"); view(1, 2, 0, -1, 1, "work/santa_side.png"); view(0, 2, 1, -1, -1, "work/santa_back.png")

# ---- pivots (STL units): shoulders = the top centre of each arm, hips = the top centre of each leg, neck = the head's bottom centre
PIV = {"armL": [-0.425, 0.0, 0.30], "armR": [0.425, 0.0, 0.30], "legL": [-0.165, 0.0, -0.49], "legR": [0.165, 0.0, -0.49], "head": [0.0, 0.0, 0.31], "body": [0.0, 0.0, -0.49]}
out, meta, off = bytearray(), {"parts": {}, "pivots": PIV, "min": V.reshape(-1, 3).min(0).tolist(), "max": V.reshape(-1, 3).max(0).tolist()}, 0
for p in ["head", "body", "armL", "armR", "legL", "legR"]:
    m = part == p; k = int(m.sum())
    pos = (V[m] - np.array(PIV[p])).astype(np.float32).reshape(-1)        # relative to the part's pivot
    nor = np.repeat(N[m], 3, axis=0).astype(np.float32).reshape(-1)       # flat shading: the blocky look
    c = np.repeat(col[m], 3, axis=0).reshape(-1)
    meta["parts"][p] = {"tris": k, "pos": off, "nor": off + pos.nbytes, "col": off + 2 * pos.nbytes}
    out += pos.tobytes() + nor.tobytes() + c.tobytes(); off = len(out)
    while off % 4: out += b"\0"; off += 1
open("santa.bin", "wb").write(out); json.dump(meta, open("santa.json", "w"), indent=1)
print({p: v["tris"] for p, v in meta["parts"].items()}, len(out) // 1024, "KB")
