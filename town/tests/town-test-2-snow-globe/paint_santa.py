# Paint the owner's blocky Santa STL by region (colours from the owner's reference photo), split it into 6 posable parts
# (head, body, armL, armR, legL, legR; each node's origin = its joint) and write a glTF binary with vertex colours. Y up, feet at y 0, face toward +Z.
import json, struct, sys, numpy as np
src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read(); n = struct.unpack_from('<I', b, 80)[0]
d = np.frombuffer(b[84:84 + 50 * n], dtype=np.dtype([('n', '<3f4'), ('v', '<9f4'), ('a', '<u2')]))
T = d['v'].reshape(-1, 3, 3).astype(np.float64)           # STL: x right, y back (face at -y), z up
C = T.mean(1); x, y, z = C[:, 0], C[:, 1], C[:, 2]
N = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
hexc = lambda h: [lin(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)]
COL = dict(red=hexc('#d42222'), hat=hexc('#d01f1f'), fur=hexc('#f3f3f5'), beard=hexc('#f8f8fa'), skin=hexc('#f3c7a3'), nose=hexc('#ee8a80'),
           belt=hexc('#2a2c33'), gold=hexc('#f2c21b'), glove=hexc('#363941'), boot=hexc('#363941'), pom=hexc('#e6edf7'), mouth=hexc('#7e1820'), tongue=hexc('#e0564c'), iris=hexc('#3a2418'), ink=hexc('#1a1414'), white=hexc('#ffffff'))
lab = np.full(n, 'red', dtype=object)
# --- arms: bands along each arm's own axis (the arms tilt out + forward)
armmask = (np.abs(x) > 0.305) & (z < 0.345) & (y > -0.215)
for s in (-1, 1):
    m = armmask & (np.sign(x) == s); P = C[m]; c0 = P.mean(0); u = np.linalg.svd(P - c0)[2][0]
    if u[2] > 0: u = -u                                    # axis pointing down the arm
    t = (P - c0) @ u
    zc = lambda zz: ((np.array([0, 0, zz]) - c0) @ u)      # approx: a z level at the arm centre -> axis coordinate
    L = np.full(m.sum(), 'red', dtype=object); L[t > zc(-0.137)] = 'fur'; L[t > zc(-0.278)] = 'glove'
    lab[np.where(m)[0]] = L
# --- legs + hem + belt + buckle
legs = z < -0.497
lab[legs] = 'red'; lab[legs & (z < -0.727)] = 'fur'; lab[legs & (z < -0.834)] = 'boot'
body = ~armmask & ~legs & (z <= 0.335)
lab[body & (z < -0.374)] = 'fur'                          # jacket hem
belt = body & (z >= -0.336) & (z <= -0.214); lab[belt] = 'belt'
lab[body & (y < -0.214) & (np.abs(x) < 0.105) & (z > -0.36) & (z < -0.195)] = 'gold'   # the buckle (raised square)
# --- beard + moustache: everything in front of the face / chest planes
beard = (y < -0.2165) & (np.abs(x) < 0.36) & (z > -0.22) & (z < 0.445)
lab[beard & (z <= 0.335)] = 'beard'
# --- head
head = ~armmask & ~legs & ((z > 0.335) | ((z > 0.14) & (y > 0.199)))
lab[head] = 'fur'                                          # hair at the sides + back below the brim (white, as in the photo)
face = head & (y < -0.24) & (np.abs(x) < 0.285) & (z < 0.606) & (N[:, 1] < -0.5)
lab[face] = 'skin'
lab[head & (y < -0.2565) & (z > 0.335) & (z < 0.448)] = 'beard'                      # moustache
lab[head & (y < -0.257) & (z >= 0.543) & (z < 0.606) & (np.abs(x) < 0.27)] = 'fur'    # eyebrows (raised)
ears = head & (np.abs(x) > 0.292) & (z > 0.37) & (z < 0.5) & (y > -0.13) & (y < 0.06) & (np.abs(x) < 0.37)
lab[ears] = 'skin'
hat = head & (z >= 0.606); lab[hat] = 'hat'
lab[head & (z >= 0.606) & (z < 0.716) & (np.abs(x) < 0.312) & ((y < 0.295) | ((y < 0.32) & (x > -0.15)))] = 'fur'   # the brim band
cone_side = head & (x < -0.312) & (z > 0.42) & ~ears; lab[cone_side] = 'hat'                  # the floppy tip hanging on the left
# nose + pom-pom (spheres)
nm = head & (np.abs(x) < 0.075) & (z > 0.385) & (z < 0.485) & (y < -0.27); nc = C[nm].mean(0)
lab[head & (np.linalg.norm(C - nc, axis=1) < 0.058) & (y < -0.25)] = 'nose'
pm = (x < -0.36) & (z > 0.35) & (z < 0.56); pc = C[pm].mean(0)
lab[np.linalg.norm(C - pc, axis=1) < 0.075] = 'pom'
mo = head & (np.abs(x) < 0.125) & (z > 0.322) & (z < 0.38) & (y > -0.262) & (y < -0.2)
lab[mo] = 'mouth'; lab[mo & (z < 0.343)] = 'tongue'
print('nose centre', nc.round(3), 'pom centre', pc.round(3))
EXTRA = []   # (triangles (k,3,3) in STL coords, label)
def box(x0, x1, y0, y1, z0_, z1):
    v = np.array([[x0,y0,z0_],[x1,y0,z0_],[x1,y1,z0_],[x0,y1,z0_],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]])
    f = [(0,1,5),(0,5,4),(1,2,6),(1,6,5),(2,3,7),(2,7,6),(3,0,4),(3,4,7),(4,5,6),(4,6,7),(0,3,2),(0,2,1)]
    return v[np.array(f)]
def disc(cx, cz, yy, a, b_, k=20):
    th = np.linspace(0, 2 * np.pi, k + 1); P = np.stack([cx + a * np.cos(th), np.full_like(th, yy), cz + b_ * np.sin(th)], 1); c = np.array([cx, yy, cz])
    return np.array([[c, P[i], P[i + 1]] for i in range(k)])
FY = -0.2494
def face_front(tris):   # make every triangle face -y (toward the viewer)
    tris = np.array(tris); nn = np.cross(tris[:, 1] - tris[:, 0], tris[:, 2] - tris[:, 0])
    flip = nn[:, 1] > 0; tris[flip] = tris[flip][:, [0, 2, 1]]; return tris
def arc(cx, cz, yy, a, b_, w, t0, t1, k=16):
    th = np.linspace(t0, t1, k + 1); out = []
    for i in range(k):
        p = lambda t, r: [cx + (a + r) * np.cos(t), yy, cz + (b_ + r) * np.sin(t)]
        q0, q1, q2, q3 = p(th[i], 0), p(th[i + 1], 0), p(th[i + 1], w), p(th[i], w)
        out += [[q0, q1, q2], [q0, q2, q3]]
    return face_front(out)
def quad(p0, p1, p2, p3, yy):
    P = [[q[0], yy, q[1]] for q in (p0, p1, p2, p3)]; return face_front([[P[0], P[1], P[2]], [P[0], P[2], P[3]]])
gm = lab == 'gold'; gy = C[gm, 1].min(); gx0, gx1 = C[gm, 0].min(), C[gm, 0].max(); gz0, gz1 = C[gm, 2].min(), C[gm, 2].max()
gcx, gcz, gw, gh = (gx0 + gx1) / 2, (gz0 + gz1) / 2, (gx1 - gx0), (gz1 - gz0)
EXTRA.append((box(gcx - gw * 0.27, gcx + gw * 0.27, gy - 0.004, gy + 0.004, gcz - gh * 0.27, gcz + gh * 0.27), 'belt'))
print('buckle', round(gcx, 3), round(gcz, 3), round(gw, 3), round(gh, 3), 'front y', round(gy, 3))
for sx in (-1, 1):
    EXTRA.append((box(sx * 0.024 if sx > 0 else -0.179, 0.179 if sx > 0 else -0.024, FY - 0.023, FY + 0.01, 0.466, 0.534), 'skin'))
    ex = sx * 0.097
    EXTRA.append((disc(ex, 0.497, FY - 0.0245, 0.026, 0.033), 'iris'))
    EXTRA.append((disc(ex - 0.008, 0.509, FY - 0.0255, 0.0085, 0.0085, 12), 'white'))
    EXTRA.append((arc(ex, 0.497, FY - 0.0258, 0.026, 0.033, 0.0065, 0.25, np.pi - 0.25), 'ink'))       # upper lid: a thin arc over the iris (happy, open)
    EXTRA.append((quad([ex + sx * 0.020, 0.523], [ex + sx * 0.027, 0.517], [ex + sx * 0.044, 0.533], [ex + sx * 0.037, 0.539], FY - 0.0258), 'ink'))  # outer lash, flicking up
XT = np.concatenate([t for t, _ in EXTRA]); XL = np.concatenate([np.full(len(t), l, dtype=object) for t, l in EXTRA])
T = np.concatenate([T, XT]); lab = np.concatenate([lab, XL]); C = T.mean(1)
head = np.concatenate([head, np.ones(len(XT), bool)]); beard = np.concatenate([beard, np.zeros(len(XT), bool)])
armmask = np.concatenate([armmask, np.zeros(len(XT), bool)]); legs = np.concatenate([legs, np.zeros(len(XT), bool)])
x = C[:, 0]; n = len(T)
# --- parts + joints (STL coords)
part = np.full(n, 'body', dtype=object)
part[head | beard] = 'head'; part[armmask & (x < 0)] = 'armL'; part[armmask & (x > 0)] = 'armR'
part[legs & (x < 0)] = 'legL'; part[legs & (x > 0)] = 'legR'
part[np.linalg.norm(C - pc, axis=1) < 0.075] = 'head'
J = dict(body=(0, 0, -0.95), head=(0, 0.0, 0.31), armL=(-0.395, -0.03, 0.255), armR=(0.395, -0.03, 0.255), legL=(-0.165, -0.07, -0.497), legR=(0.165, -0.07, -0.497))
to_gl = lambda p: np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1)   # Y up, face toward +Z
z0 = T[..., 2].min()
for k, v in sorted(zip(*np.unique(lab.astype(str), return_counts=True)), key=lambda kv: -kv[1]): print(' ', k, v)
# --- write glb
bin_ = bytearray(); views = []; accs = []; meshes = []; nodes = [dict(name='santa', children=[])]
def add(arr, target=None, ub=False):
    a = np.ascontiguousarray(np.round(np.clip(arr, 0, 1) * 255) if ub else arr, dtype=np.uint8 if ub else np.float32); off = len(bin_); bin_.extend(a.tobytes())
    while len(bin_) % 4: bin_.append(0)
    views.append(dict(buffer=0, byteOffset=off, byteLength=a.nbytes, **({'target': target} if target else {})))
    acc = dict(bufferView=len(views) - 1, componentType=5121 if ub else 5126, count=a.shape[0], type='VEC%d' % a.shape[1], **({'normalized': True} if ub else {}))
    if a.shape[1] == 3 and not ub: acc['min'] = a.min(0).tolist(); acc['max'] = a.max(0).tolist()
    accs.append(acc); return len(accs) - 1
jw = {k: to_gl(np.array(v, dtype=np.float64)) - np.array([0, z0, 0]) for k, v in J.items()}
for p in ['body', 'head', 'armL', 'armR', 'legL', 'legR']:
    m = part == p; tri = to_gl(T[m]) - np.array([0, z0, 0])
    pos = (tri - (jw[p] - (jw['body'] if p != 'body' else 0))).reshape(-1, 3) if False else (tri - jw[p]).reshape(-1, 3)
    col = np.repeat(np.array([COL[l] + [1] for l in lab[m]]), 3, axis=0)
    a_p = add(pos, 34962); a_c = add(col, 34962, ub=True)
    meshes.append(dict(name=p, primitives=[dict(attributes=dict(POSITION=a_p, COLOR_0=a_c), material=0)]))
    rel = jw[p] - (jw['body'] if p != 'body' else 0)
    nodes.append(dict(name=p, mesh=len(meshes) - 1, translation=rel.tolist()))
# hierarchy: santa -> body (origin at the feet) -> head, arms, legs (origins at their joints)
nodes[0]['children'] = [1]; nodes[1]['children'] = [2, 3, 4, 5, 6]; nodes[1]['translation'] = jw['body'].tolist()
gl = dict(asset=dict(version='2.0', generator='blockburb paint_santa.py', extras=dict(note='the owner\'s Santa STL, painted from the owner\'s reference photo (12 Dec 2026)')),
          scene=0, scenes=[dict(nodes=[0])], nodes=nodes, meshes=meshes,
          materials=[dict(name='santa', pbrMetallicRoughness=dict(baseColorFactor=[1, 1, 1, 1], metallicFactor=0, roughnessFactor=0.85))],
          buffers=[dict(byteLength=len(bin_))], bufferViews=views, accessors=accs)
js = json.dumps(gl, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
tot = 12 + 8 + len(js) + 8 + len(bin_)
with open(dst, 'wb') as f:
    f.write(struct.pack('<III', 0x46546C67, 2, tot)); f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
    f.write(struct.pack('<II', len(bin_), 0x004E4942)); f.write(bin_)
print('wrote', dst, tot // 1024, 'KB')
