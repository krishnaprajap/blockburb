# Banner: cast at sunset + Max as a dark silhouette (glowing eyes) in the centre, title over him.
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance, ImageFont
import numpy as np
from scipy import ndimage
import os
RAW=os.environ.get('RAW','work/raw')
A=Image.open(f'{RAW}/f0000.jpg').convert('RGB'); M=Image.open(f'{RAW}/f0001.jpg').convert('RGB')
diff=np.abs(np.asarray(M,int)-np.asarray(A,int)).sum(2)>140
lab,n=ndimage.label(diff); sz=ndimage.sum(diff,lab,range(1,n+1)); big=lab==(np.argmax(sz)+1)
K=A.size[0]/2160
big=ndimage.binary_fill_holes(ndimage.binary_closing(big,iterations=4))
ys,xs=np.where(big); print('max box',xs.min(),xs.max(),ys.min(),ys.max())
# eyes = very dark pixels inside the upper part of Max's head
g=np.asarray(M.convert('L'),int); top=ys.min(); h=ys.max()-top
reg=np.zeros_like(big); reg[top+int(h*0.08):top+int(h*0.25)]=True
ey,ex=np.where(big&reg&(g<55)); cxm=(xs.min()+xs.max())//2
eyes=[(int(ex[ex<cxm].mean()),int(ey[ex<cxm].mean())),(int(ex[ex>=cxm].mean()),int(ey[ex>=cxm].mean()))]; print('eyes',eyes)
mask=Image.fromarray((big*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5*K))
out=Image.composite(Image.new('RGB',A.size,(14,14,26)),A,mask)
edge=ImageChops.subtract(mask.filter(ImageFilter.MaxFilter(int(7*K)|1)),mask)
out=Image.composite(Image.new('RGB',A.size,(255,170,110)),out,edge.point(lambda v:int(v*0.8)))
gl=Image.new('RGB',A.size); d=ImageDraw.Draw(gl); r=5*K
for x,y in eyes: d.ellipse((x-r*1.5,y-r*2,x+r*1.5,y+r*2),fill=(255,236,150))
out=ImageChops.add(out,ImageEnhance.Brightness(gl.filter(ImageFilter.GaussianBlur(5*K))).enhance(1.5))
d2=ImageDraw.Draw(out)
for x,y in eyes: d2.ellipse((x-r,y-r*1.4,x+r,y+r*1.4),fill=(255,250,220))
W,H=out.size; hh=int(W*1440/2560); y0=H//2-hh//2
b=out.crop((0,y0,W,y0+hh)).resize((2560,1440),Image.LANCZOS); d=ImageDraw.Draw(b)
F='../../engine/web/Anton.ttf'
def text(t,size,cy,fill,stroke):
    f=ImageFont.truetype(F,size); w=d.textlength(t,font=f); x=1280-w/2
    d.text((x+6,cy+6),t,font=f,fill=(40,20,30),anchor='lm',stroke_width=stroke,stroke_fill=(40,20,30))
    d.text((x,cy),t,font=f,fill=fill,anchor='lm',stroke_width=stroke,stroke_fill=(30,22,40))
text('BLOCKBURB',112,TY:=int(__import__('os').environ.get('TY','775')),(240,184,40),8); text('NEW STORIES EVERY DAY',40,TY+100,(255,255,255),5)
b.save('blockburb_banner_2560.png')
c=b.copy(); dc=ImageDraw.Draw(c)
dc.rectangle((0,509,2559,931),outline=(0,255,255),width=6); dc.rectangle((507,509,2053,931),outline=(255,0,255),width=6)
c.resize((1280,720)).save('banner_safe_area_check.jpg')
