# Split logo: Patch (full colour) + Max as a mystery silhouette. Plates: work/raw/f0010 (Patch), f0011 (Max), f0012 (empty).
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance, ImageFont
import numpy as np
from scipy import ndimage
cr=(0,300,1080,1380)
P=Image.open('work/raw/f0010.jpg').crop(cr).convert('RGB')
M=Image.open('work/raw/f0011.jpg').crop(cr).convert('RGB')
B=Image.open('work/raw/f0012.jpg').crop(cr).convert('RGB')
diff=np.abs(np.asarray(M,int)-np.asarray(B,int)).sum(2)>60
lab,n=ndimage.label(diff); sizes=ndimage.sum(diff,lab,range(1,n+1)); big=lab==(np.argmax(sizes)+1)
big=ndimage.binary_fill_holes(ndimage.binary_closing(big,iterations=4))
mask0=Image.fromarray((big*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
EYES=[(477,456),(620,429)]
def shift(img,dx): return ImageChops.offset(img,dx,0)
def silhouette(bg,dx,night=False):
    mask=shift(mask0,dx); eyes=[(x+dx,y) for x,y in EYES]
    out=Image.composite(Image.new('RGB',bg.size,(14,14,26)),bg,mask)
    edge=ImageChops.subtract(mask.filter(ImageFilter.MaxFilter(7)),mask)
    out=Image.composite(Image.new('RGB',bg.size,(120,170,255) if night else (255,170,110)),out,edge.point(lambda v:int(v*0.8)))
    g=Image.new('RGB',bg.size); d=ImageDraw.Draw(g)
    for x,y in eyes: d.ellipse((x-16,y-22,x+16,y+22),fill=(255,236,150))
    out=ImageChops.add(out,ImageEnhance.Brightness(g.filter(ImageFilter.GaussianBlur(18))).enhance(2.2))
    d2=ImageDraw.Draw(out)
    for x,y in eyes: d2.ellipse((x-11,y-16,x+11,y+16),fill=(255,250,220))
    return out
def night(img): return ImageEnhance.Brightness(Image.blend(img,Image.new('RGB',img.size,(20,30,80)),0.55)).enhance(0.7)
def comp(left,right,poly):
    m=Image.new('L',left.size,0); ImageDraw.Draw(m).polygon(poly,fill=255); return Image.composite(right,left,m),m
S=645
J,_=comp(P,silhouette(B,85),[(S,0),(1080,0),(1080,1080),(S,1080)])
zig=[(S+20,0)]+[(S+(22 if i%2 else -22),i*90) for i in range(1,12)]+[(S,1080)]
K,km=comp(P,silhouette(night(B),85,True),zig+[(1080,1080),(1080,0)])
line=ImageChops.subtract(km.filter(ImageFilter.MaxFilter(9)),km.filter(ImageFilter.MinFilter(9)))
K=Image.composite(Image.new('RGB',K.size,(255,214,90)),K,line)
S2=435
Lg,_=comp(P,silhouette(B,-110),[(0,0),(S2,0),(S2,1080),(0,1080)])
sheet=Image.new('RGB',(1500,620),(24,24,28)); dd=ImageDraw.Draw(sheet); fnt=ImageFont.truetype('../../engine/web/Anton.ttf',48)
for i,(nm,im) in enumerate(zip('JKL',[J,K,Lg])):
    im.save(f'logo_{nm}.png'); c=im.resize((440,440)); mk=Image.new('L',(440,440),0); ImageDraw.Draw(mk).ellipse((0,0,439,439),fill=255)
    sheet.paste(c,(30+i*490,40),mk); dd.text((30+i*490+205,500),nm,fill='white',font=fnt)
    t=im.resize((48,48)); tm=Image.new('L',(48,48),0); ImageDraw.Draw(tm).ellipse((0,0,47,47),fill=255); sheet.paste(t,(30+i*490+380,520),tm)
sheet.save('logo_options_split.jpg',quality=92)
