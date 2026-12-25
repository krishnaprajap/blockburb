import re,sys,collections,json,subprocess
fn=sys.argv[1]
IGN=re.compile(r'(sitting|hovering|hex into bedroom|hex lying|gran into rocker|washer into lopez|prop into kitchen|cookie into (gran|mayor)|prop into gran|hexbrush into hex|prop into hex)')
shots=[]
import glob
for p in sorted(glob.glob('work/src/4*.js')):
    for l in open(p):
        m=re.match(r'SH\.push\(\[(\d+), (\d+),',l)
        if m: shots.append((int(m.group(1)),int(m.group(2))))
shots.sort()
def shot(f):
    for i,(a,b) in enumerate(shots):
        if a<=f<b: return i
    return -1
g=collections.defaultdict(lambda: collections.defaultdict(list))
for l in open(fn):
    m=re.match(r'f(\d+) (.*)',l)
    if not m: continue
    f=int(m.group(1)); t=m.group(2)
    if IGN.search(t): continue
    k=re.sub(r'\bdepth [\d.]+','',t); k=re.sub(r'\(\d+% [a-z ]*\)','',k); k=re.sub(r'\(\d+ in frame\)','',k); k=re.sub(r'@-?[\d.,]+','',k); k=re.sub(r'\be\d+\b','eN',k).strip()
    g[shot(f)][k].append(f)
for s in sorted(g):
    a,b=shots[s] if s>=0 else (0,0)
    print(f'--- shot #{s} ({a}-{b})')
    for k,fs in g[s].items(): print(f'   x{len(fs)} {k}  {fs[0]}-{fs[-1]}')
