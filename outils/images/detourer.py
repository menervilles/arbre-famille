# Détoure des personnages peints sur fond gris uni : python3 detourer.py entree.png sortie.png …
# Modèle : isnet-general-use.onnx (github.com/danielgatis/rembg/releases, v0.0.0), dans ~/.u2net/isnet.onnx
import os, sys
import numpy as np, cv2
from PIL import Image
import onnxruntime as ort
so=ort.SessionOptions(); so.enable_cpu_mem_arena=False; so.intra_op_num_threads=2
s=ort.InferenceSession(os.path.expanduser('~/.u2net/isnet.onnx'),so,providers=['CPUExecutionProvider'])
def reseau(im):
    a=np.asarray(im.resize((1024,1024),Image.LANCZOS)).astype(np.float32); a=a/a.max()-.5
    o=s.run(None,{s.get_inputs()[0].name:a.transpose(2,0,1)[None]})[0].squeeze()
    o=(o-o.min())/(o.max()-o.min())
    return np.asarray(Image.fromarray((o*255).astype(np.uint8)).resize(im.size,Image.LANCZOS)).astype(np.float32)/255
# Devant la sortie : « + » garde aussi ce que le réseau oublie (bras levés, longues feuilles), « = » laisse le liseré (vêtements blancs), « += » les deux ; « # » en plus bouche les petits trous
for i in range(1,len(sys.argv),2):
    large=sys.argv[i+1].startswith('+'); blanc='=' in sys.argv[i+1][:2]; trous='#' in sys.argv[i+1][:3]; sys.argv[i+1]=sys.argv[i+1].lstrip('+=#')
    im=Image.open(sys.argv[i]).convert('RGB'); rgb=np.asarray(im); h,w=rgb.shape[:2]
    m=reseau(im)
    lab=cv2.cvtColor(rgb,cv2.COLOR_RGB2LAB).astype(np.float32)
    # fond : surface lisse ajustée sur les pixels que le réseau dit vides
    sur=(cv2.dilate((m>.05).astype(np.uint8),np.ones((41,41)))==0)
    yy,xx=np.mgrid[0:h,0:w]; A=np.stack([np.ones(h*w),xx.ravel()/w,yy.ravel()/h,(xx.ravel()/w)**2,(yy.ravel()/h)**2],1)
    fl=np.zeros_like(lab); frgb=np.zeros((h,w,3),np.float32)
    for c in range(3):
        k=np.linalg.lstsq(A[sur.ravel()],lab[...,c].ravel()[sur.ravel()],rcond=None)[0]; fl[...,c]=(A@k).reshape(h,w)
        k=np.linalg.lstsq(A[sur.ravel()],rgb[...,c].astype(np.float32).ravel()[sur.ravel()],rcond=None)[0]; frgb[...,c]=(A@k).reshape(h,w)
    d=np.sqrt(((lab-fl)**2).sum(-1)); cle=np.clip((d-9)/15,0,1)
    # le réseau dit où est le sujet, la différence de couleur dessine le bord
    dedans=cv2.erode((m>.6).astype(np.uint8),np.ones((13,13))); pres=cv2.dilate((m>.35).astype(np.uint8),np.ones((15,15)))
    if large:  # le réseau a oublié un bras ou une feuille : on garde tout ce qui tranche sur le fond et touche le sujet
        n,lab2=cv2.connectedComponents(((d>20)|(m>.6)).astype(np.uint8)); garde=np.unique(lab2[(m>.6)]); tout=np.isin(lab2,garde[garde>0])
        pres=cv2.dilate((tout|(pres>0)).astype(np.uint8),np.ones((5,5)))
    a=np.where(dedans>0,1,np.where(pres>0,np.maximum(cle*(pres>0),0),0)).astype(np.float32)
    # liseré clair peint autour du sujet : même teinte que le fond, un peu plus lumineux ; on le mange depuis l'extérieur
    dl,da,db=[lab[...,c]-fl[...,c] for c in range(3)]
    lisere=((np.abs(da)<4)&(np.abs(db)<7)&(dl>-9)&(dl<34)).astype(np.uint8)
    dehors=(a<.1).astype(np.uint8)
    if large:
        n,l3,st,_=cv2.connectedComponentsWithStats(lisere); gros=[k for k in range(1,n) if st[k,4]>500]; dehors|=np.isin(l3,gros).astype(np.uint8)
    for _ in range(0 if blanc else 18): dehors|=cv2.dilate(dehors,np.ones((3,3),np.uint8))&lisere
    a=np.where(dehors>0,0,a).astype(np.float32)
    if trous:
        n,l4,st,_=cv2.connectedComponentsWithStats((a<.9).astype(np.uint8)); petits=[k for k in range(1,n) if st[k,4]<2500 and st[k,0]>0 and st[k,1]>0 and st[k,0]+st[k,2]<w and st[k,1]+st[k,3]<h]
        a=np.where(np.isin(l4,petits),1,a).astype(np.float32)
    a=cv2.GaussianBlur(a,(0,0),.8); a=np.clip((a-.15)/.8,0,1)
    b=a[...,None]; c=np.where(b>.03,(rgb-(1-b)*frgb)/np.maximum(b,.15),rgb)
    Image.fromarray(np.dstack([np.clip(c,0,255),a*255]).astype(np.uint8),'RGBA').save(sys.argv[i+1]); print(sys.argv[i+1],flush=True)
