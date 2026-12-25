import re,sys,glob
shots=[]
for p in sorted(glob.glob('/home/user/blockburb/town/episodes/ep25-graveyard-toothbrushes/work/src/[0-9]*_shots_*.js')):
    s=open(p).read()
    for m in re.finditer(r'SH\.push\(\[(\d+), (\d+), \(\) => \{',s):
        # comment line before
        pre=s[:m.start()].rstrip().split('\n')[-1]
        shots.append((int(m.group(1)),int(m.group(2)),p.split('/')[-1],pre[:110]))
shots.sort()
for a in sys.argv[1:]:
    f=int(a)
    for s in shots:
        if s[0]<=f<s[1]: print(f, s)
