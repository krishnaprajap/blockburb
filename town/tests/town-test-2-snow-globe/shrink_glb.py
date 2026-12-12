# Rewrite a GLB with its embedded images downscaled (max side N px) and re-encoded: JPEG if no alpha, else PNG.
import io, json, struct, sys
from PIL import Image
src, dst, N = sys.argv[1], sys.argv[2], int(sys.argv[3])
b = open(src, 'rb').read()
jl = struct.unpack_from('<I', b, 12)[0]; j = json.loads(b[20:20 + jl])
o = 20 + jl; bl = struct.unpack_from('<I', b, o)[0]; bin_ = b[o + 8:o + 8 + bl]
views = j['bufferViews']; img_views = {im['bufferView']: k for k, im in enumerate(j['images'])}
out = bytearray(); newv = []
for vi, v in enumerate(views):
    data = bin_[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]
    if vi in img_views:
        im = Image.open(io.BytesIO(data)); im.load()
        before = (im.size, len(data))
        if max(im.size) > N: im.thumbnail((N, N), Image.LANCZOS)
        has_a = im.mode in ('RGBA', 'LA') and im.getchannel('A').getextrema()[0] < 255
        buf = io.BytesIO()
        if has_a: im.save(buf, 'PNG', optimize=True); mt = 'image/png'
        else: im.convert('RGB').save(buf, 'JPEG', quality=90); mt = 'image/jpeg'
        data = buf.getvalue(); j['images'][img_views[vi]]['mimeType'] = mt
        print('image', img_views[vi], before, '->', im.size, len(data), mt)
    while len(out) % 4: out.append(0)
    nv = dict(v); nv['byteOffset'] = len(out); nv['byteLength'] = len(data); out += data; newv.append(nv)
while len(out) % 4: out.append(0)
j['bufferViews'] = newv; j['buffers'][0]['byteLength'] = len(out)
js = json.dumps(j, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
total = 12 + 8 + len(js) + 8 + len(out)
with open(dst, 'wb') as f:
    f.write(struct.pack('<III', 0x46546C67, 2, total)); f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
    f.write(struct.pack('<II', len(out), 0x004E4942)); f.write(out)
print('size', len(b) // 1024, 'KB ->', total // 1024, 'KB')
