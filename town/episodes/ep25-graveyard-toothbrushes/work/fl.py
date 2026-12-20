import re,sys,collections
a,b=int(sys.argv[1]),int(sys.argv[2]); fn=sys.argv[3] if len(sys.argv)>3 else 'work/clip1.txt'
g=collections.defaultdict(list)
for l in open(fn):
    m=re.match(r'f(\d+) (.*)',l)
    if m and a<=int(m.group(1))<=b: g[m.group(2)].append(int(m.group(1)))
for k,fs in sorted(g.items(), key=lambda kv:kv[1][0]): print(f'{fs[0]}-{fs[-1]} x{len(fs)}: {k}')
