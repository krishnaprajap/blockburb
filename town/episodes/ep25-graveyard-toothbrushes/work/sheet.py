import sys,glob
from PIL import Image, ImageDraw
d=sys.argv[1]; out=sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 5; w=int(sys.argv[4]) if len(sys.argv)>4 else 360
fs=sorted(glob.glob(d+"/f*.jpg"))
ims=[Image.open(x) for x in fs]
h=int(ims[0].size[1]*w/ims[0].size[0])
rows=(len(ims)+cols-1)//cols
S=Image.new("RGB",(cols*w+(cols+1)*4,rows*h+(rows+1)*4),"white")
for i,(im,fn) in enumerate(zip(ims,fs)):
    t=im.resize((w,h)); dr=ImageDraw.Draw(t); dr.text((6,6),fn.split("/")[-1][1:5],fill="red")
    S.paste(t,(4+(i%cols)*(w+4),4+(i//cols)*(h+4)))
S.save(out,quality=82)
