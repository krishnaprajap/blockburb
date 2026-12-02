# Split logo: Patch (full colour) + Max as a mystery silhouette. Plates: work/raw/f0010 (Patch), f0011 (Max), f0012 (empty).
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance, ImageFont
import numpy as np
from scipy import ndimage
import os
RAW=os.environ.get('RAW','work/raw')
K=Image.open(f'{RAW}/f0010.jpg').size[0]/1080
cr=tuple(int(v*K) for v in (0,300,1080,1380)); N=int(1080*K)
P=Image.open(f'{RAW}/f0010.jpg').crop(cr).convert('RGB')
M=Image.open(f'{RAW}/f0011.jpg').crop(cr).convert('RGB')
B=Image.open(f'{RAW}/f0012.jpg').crop(cr).convert('RGB')
diff=np.abs(np.asarray(M,int)-np.asarray(B,int)).sum(2)>60
lab,n=ndimage.label(diff); sizes=ndimage.sum(diff,lab,range(1,n+1)); big=lab==(np.argmax(sizes)+1)
big=ndimage.binary_fill_holes(ndimage.binary_closing(big,iterations=4))
mask0=Image.fromarray((big*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2*K))
EYES=[(int(477*K),int(456*K)),(int(620*K),int(429*K))]
def shift(img,dx): return ImageChops.offset(img,dx,0)
def silhouette(bg,dx,night=False):
    mask=shift(mask0,dx); dx=int(dx*K); eyes=[(x+dx,y) for x,y in EYES]
    out=Image.composite(Image.new('RGB',bg.size,(14,14,26)),bg,mask)
    edge=ImageChops.subtract(mask.filter(ImageFilter.MaxFilter(int(7*K)|1)),mask)
    out=Image.composite(Image.new('RGB',bg.size,(120,170,255) if night else (255,170,110)),out,edge.point(lambda v:int(v*0.8)))
    g=Image.new('RGB',bg.size); d=ImageDraw.Draw(g)
    for x,y in eyes: d.ellipse((x-16*K,y-22*K,x+16*K,y+22*K),fill=(255,236,150))
    out=ImageChops.add(out,ImageEnhance.Brightness(g.filter(ImageFilter.GaussianBlur(18*K))).enhance(2.2))
    d2=ImageDraw.Draw(out)
    for x,y in eyes: d2.ellipse((x-11*K,y-16*K,x+11*K,y+16*K),fill=(255,250,220))
    return out
def night(img): return ImageEnhance.Brightness(Image.blend(img,Image.new('RGB',img.size,(20,30,80)),0.55)).enhance(0.7)
def comp(left,right,poly):
    m=Image.new('L',left.size,0); ImageDraw.Draw(m).polygon(poly,fill=255); return Image.composite(right,left,m),m
S=int(645*K)
J,_=comp(P,silhouette(B,85),[(S,0),(N,0),(N,N),(S,N)])
zig=[(S+20*K,0)]+[(S+(22*K if i%2 else -22*K),i*90*K) for i in range(1,12)]+[(S,N)]
KI,km=comp(P,silhouette(night(B),85,True),zig+[(N,N),(N,0)])
line=ImageChops.subtract(km.filter(ImageFilter.MaxFilter(int(9*K)|1)),km.filter(ImageFilter.MinFilter(int(9*K)|1)))
KI=Image.composite(Image.new('RGB',KI.size,(255,214,90)),KI,line)
S2=int(435*K)
Lg,_=comp(P,silhouette(B,-110),[(0,0),(S2,0),(S2,N),(0,N)])
sheet=Image.new('RGB',(1500,620),(24,24,28)); dd=ImageDraw.Draw(sheet); fnt=ImageFont.truetype('../../engine/web/Anton.ttf',48)
for i,(nm,im) in enumerate(zip('JKL',[J,KI,Lg])):
    im.save(f'logo_{nm}.png'); c=im.resize((440,440)); mk=Image.new('L',(440,440),0); ImageDraw.Draw(mk).ellipse((0,0,439,439),fill=255)
    sheet.paste(c,(30+i*490,40),mk); dd.text((30+i*490+205,500),nm,fill='white',font=fnt)
    t=im.resize((48,48)); tm=Image.new('L',(48,48),0); ImageDraw.Draw(tm).ellipse((0,0,47,47),fill=255); sheet.paste(t,(30+i*490+380,520),tm)
sheet.save('logo_options_split.jpg',quality=92)
