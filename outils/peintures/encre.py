"""Bords en tache d'encre, qui servent de masque aux peintures : python3 encre.py"""
from moteur import *
from PIL import Image
H,W=980,700; Y,X=np.mgrid[0:H,0:W].astype(np.float32); d=np.minimum(np.minimum(X,W-X),np.minimum(Y,H-Y))
for nom,g in(('encre',211),('encre-2',307)):
    n=bruit(H,W,110,110,4,g,.5); n2=bruit(H,W,24,24,3,g+1); n3=bruit(H,W,60,420,3,g+2)
    a=lisse(0,7,d-10-30*np.minimum(n,.8)**1.6-20*n3*n-15*(n2-.5)); r=np.random.default_rng(g)
    for _ in range(34):
        s=r.integers(4); x,y=[(r.uniform(0,W),r.uniform(4,24)),(r.uniform(0,W),H-r.uniform(4,24)),(r.uniform(4,22),r.uniform(0,H)),(W-r.uniform(4,22),r.uniform(0,H))][s]; rr=r.uniform(1.5,6); a=np.maximum(a,1-lisse(rr-1,rr+1,np.hypot(X-x,Y-y)))
    Image.fromarray(np.dstack([np.zeros((H,W,3),np.uint8),(a*255).astype(np.uint8)])).save(nom+'.webp',quality=30,method=6,alpha_quality=60)
