# Macht aus dem Flow-Bild titel.jpg (Hochformat) und titel-quer.jpg (Querformat, links und rechts weich verlängert) und thumb.png
from PIL import Image, ImageFilter, ImageOps
im=Image.open('quelle/titelbild-original.jpg').convert('RGB')
im.resize((1080,1920),Image.LANCZOS).save('titel.jpg',quality=84,progressive=True,optimize=True)
a=im.crop((0,850,1530,2050));L,R=1150,400;w,h=a.size
def side(part,n,flip):  # gespiegelt, nach außen immer unschärfer; part grenzt an das Bild
    m=ImageOps.mirror(part);e=Image.new('RGB',(n,h));k=m.width;e.paste(m.resize((n,h)),(0,0));e.paste(m,((n-k) if flip else 0,0));m=e;out=m.copy()
    q=m.resize((n//4,h//4))
    for i,(r,x) in enumerate([(2,10),(5,40),(10,90),(18,160),(34,260),(60,380)]):
        b=q.filter(ImageFilter.GaussianBlur(r)).resize((n,h),Image.BICUBIC)
        mask=Image.new('L',(n,1));mask.putdata([max(0,min(255,int(((n-1-k if flip else k)-x+60)/120*255))) for k in range(n)])
        out.paste(b,(0,0),mask.resize((n,h)))
    return out
o=Image.new('RGB',(L+w+R,h));o.paste(side(a.crop((0,0,440,h)),L,True),(0,0));o.paste(a,(L,0));o.paste(side(a.crop((w-300,0,w,h)),R,False),(L+w,0))
o=o.resize((o.width*1000//h,1000),Image.LANCZOS);o.save('titel-quer.jpg',quality=82,progressive=True,optimize=True);print(o.size)
