import numpy as np
from PIL import Image, ImageDraw, ImageFont
BASE='/home/claude/in/pl/PointLeague_Progetto_2026-12-26/3_PWA/player/'
OUT='/home/claude/annuale/pwa/'
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
# stesso layout delle icone admin PointLeague: cerchio (x, y, diametro) e riquadro etichetta
LAYOUT={'icon-512':(512,(66,30,379),(50,409,461,487)),'icon-maskable-512':(512,(127,101,257),(137,340,374,397)),
        'icon-192':(192,(24,11,144),(18,153,173,183)),'apple-touch-icon':(180,(23,10,134),(17,143,162,171))}
APP={'team':dict(label='PL CHAMP TEAM',fondo=(184,28,36),accento=(255,208,48),bordo=(120,14,20)),
     'admin':dict(label='PL CHAMP ADMIN',fondo=(240,112,0),accento=(18,38,82),bordo=(150,66,0))}
def bbox(im):
    m=np.abs(np.array(im).astype(int)-255).sum(2)>30
    ys,xs=np.where(m); return xs.min(),ys.min(),xs.max(),ys.max()
def ricolora(im,p):
    a=np.array(im).astype(float); hsv=np.array(im.convert('HSV')).astype(float)
    H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
    blu=(H>=120)&(H<=200)&(S>40)&(V>62); rosso=((H>=225)|(H<=12))&(S>60)&(V>90)
    med=np.median(V[blu])
    k=np.clip(V/med,0.6,1.35)[...,None]
    a[blu]=np.clip(np.array(p['fondo'])*k,0,255)[blu]
    a[rosso]=p['accento']
    return Image.fromarray(a.astype('uint8'))
for app,p in APP.items():
    for nome,(S,(cx,cy,d),(x0,y0,x1,y1)) in LAYOUT.items():
        src=Image.open(BASE+nome+'.png').convert('RGB')
        rx0,ry0,rx1,ry1=bbox(src); s=d/(rx1-rx0+1)
        sc=ricolora(src,p).resize((round(src.width*s),round(src.height*s)),Image.LANCZOS)
        can=Image.new('RGB',(S,S),'white'); can.paste(sc,(round(cx-rx0*s),round(cy-ry0*s)))
        K=4; L=Image.new('RGBA',(S*K,S*K),(0,0,0,0)); dr=ImageDraw.Draw(L)
        w,h=x1-x0+1,y1-y0+1; t=max(2,round(h*.1)); r=round(h*.26)
        dr.rounded_rectangle([x0*K,y0*K,(x1+1)*K-1,(y1+1)*K-1],radius=r*K,fill=p['bordo'])
        dr.rounded_rectangle([(x0+t)*K,(y0+t)*K,(x1+1-t)*K-1,(y1+1-t)*K-1],radius=max(1,r-t)*K,fill='white')
        fs=int(h*.53*K)
        while dr.textlength(p['label'],font=ImageFont.truetype(FONT,fs))>(w-4*t)*K: fs-=1
        dr.text(((x0+w/2)*K,(y0+h/2)*K),p['label'],font=ImageFont.truetype(FONT,fs),fill=p['bordo'],anchor='mm')
        can=can.convert('RGBA'); can.alpha_composite(L.resize((S,S),Image.LANCZOS))
        can.convert('RGB').save(OUT+app+'/'+nome+'.png')
a=Image.open(OUT+'team/icon-512.png').resize((384,384)); b=Image.open(OUT+'admin/icon-512.png').resize((384,384))
c=Image.new('RGB',(790,384),'white'); c.paste(a,(0,0)); c.paste(b,(406,0)); c.save('/home/claude/peek/icone.png')
