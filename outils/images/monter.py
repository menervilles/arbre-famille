# Monte une scène : chaque calque est découpé à sa taille et placé en % de la toile (1680 x 1260, 12 % de marge hors cadre).
import json, os, sys, numpy as np, cv2
from PIL import Image
W,H=1680,1260
MG,MD,MH,MB=240,240,160,420   # ce qui peut dépasser de la toile
D=os.environ.get('SCENE','.')+'/'   # dossier des images détourées
def ouvre(n,rogne=2):
    a=np.asarray(Image.open(D+n+'.png')).astype(np.float32)
    al=cv2.erode(a[...,3]/255,np.ones((3,3)),iterations=rogne); al=cv2.GaussianBlur(al,(0,0),.8)
    return np.dstack([a[...,:3],al*255])
def etal(a,expo=1.,teinte=(1,1,1),brume=0.,cb=(150,112,72)):
    c=a[...,:3]*expo*np.array(teinte); c=c*(1-brume)+np.array(cb)*brume
    return np.dstack([np.clip(c,0,255),a[...,3]])
def flouter(p,f):
    p=p.astype(np.float32); al=p[...,3:]/255; p[...,:3]*=al; p=cv2.GaussianBlur(p,(0,0),f)
    al=p[...,3:]/255; p[...,:3]/=np.maximum(al,1e-3); return np.clip(p,0,255)
def pose(a,x,y,ech,flou=0):
    h,w=a.shape[:2]; im=Image.fromarray(a.astype(np.uint8),'RGBA').resize((round(w*ech),round(h*ech)),Image.LANCZOS)
    t=Image.new('RGBA',(W+MG+MD,H+MH+MB)); t.paste(im,(round(x)+MG,round(y)+MH))
    return Image.fromarray(flouter(np.asarray(t),flou).astype(np.uint8),'RGBA') if flou else t
def vue(*ts):
    f=Image.new('RGBA',ts[0].size)
    for t in ts: f.alpha_composite(t)
    return f.crop((MG,MH,MG+W,MH+H)).convert('RGB')
def ecrire(dossier,nom,t,ech=.72,q=78):
    b=t.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox(); c=t.crop(b)
    c=c.resize((max(1,round(c.width*ech)),max(1,round(c.height*ech))),Image.LANCZOS)
    f=f'{dossier}/{nom}.webp'; c.save(f,quality=q,method=6,alpha_quality=80)
    boite=[round(v,2) for v in ((b[0]-MG)/W*100,(b[1]-MH)/H*100,(b[2]-b[0])/W*100,(b[3]-b[1])/H*100)]
    print(nom,boite,c.size,os.path.getsize(f)//1024,'Ko'); return boite
