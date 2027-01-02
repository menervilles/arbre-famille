"""Peinture procédurale : une image de référence, repeinte à coups de brosse orientés."""
import numpy as np, cv2
rng=np.random.default_rng(1739)
def hexa(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in(0,2,4)],np.float32)
def bruit(h,w,ex,ey,oct=5,graine=0,pers=.55):
    """fbm lisse, environ 0..1 ; ex, ey : taille des plus grosses formes en pixels"""
    r=np.random.default_rng(graine); s=np.zeros((h,w),np.float32); a=1;t=0
    for k in range(oct):
        gh,gw=max(2,int(h/ey*2**k)+3),max(2,int(w/ex*2**k)+3)
        g=r.random((min(gh,h),min(gw,w))).astype(np.float32)
        s+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC); t+=a; a*=pers
    s/=t; return np.clip((s-.5)*1.9+.5,0,1)
def degrade(t,pts):
    """t 0..1 -> couleurs ; pts [(pos,hex)]"""
    p=[a for a,_ in pts]; c=np.array([hexa(b) for _,b in pts]); return np.stack([np.interp(t,p,c[:,k]) for k in range(3)],-1).astype(np.float32)
def mel(a,b,m): m=np.clip(m,0,1)[...,None] if np.ndim(m)==2 else m; return a*(1-m)+b*m
def lisse(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def peindre(ref,angle,tailles=(34,18,9,5),seuils=(0,9,10,11),long=5.,gigue=7,masque=None,relief=.55,densite=1.,courbe=.0):
    H,W=ref.shape[:2]; ref=np.clip(ref,0,255).astype(np.float32)
    toile=cv2.GaussianBlur(ref,(0,0),tailles[0]*.8)*.96; haut=np.full((H,W),.5,np.float32)
    for R,S in zip(tailles,seuils):
        flou=cv2.GaussianBlur(ref,(0,0),max(.8,R*.35)); pas=max(2,R*.95/densite)
        gy,gx=np.mgrid[0:H+pas:pas,0:W+pas:pas]; p=np.stack([gx.ravel(),gy.ravel()],1).astype(np.float64); p+=rng.normal(0,pas*.45,p.shape)
        p=p[(p[:,0]>=0)&(p[:,0]<W)&(p[:,1]>=0)&(p[:,1]<H)]; xi=p[:,0].astype(int); yi=p[:,1].astype(int)
        if masque is not None: k=masque[yi,xi]>.02; p,xi,yi=p[k],xi[k],yi[k]
        if S:
            e=np.abs(cv2.GaussianBlur(toile,(0,0),max(1,R*.4))-flou).sum(2); k=e[yi,xi]>S*3; p,xi,yi=p[k],xi[k],yi[k]
        o=rng.permutation(len(p)); n=max(3,min(9,int(R/2.2))); ep=max(1,int(round(R*1.5/n)))
        for i in o:
            x,y=p[i]; a=angle[yi[i],xi[i]]+rng.normal(0,.12); L=R*long*rng.uniform(.6,1.25); c=flou[yi[i],xi[i]]+rng.normal(0,gigue)+rng.normal(0,gigue*.45,3)
            b=rng.normal(courbe,.16); t=np.linspace(-.5,.5,6); aa=a+b*t*2
            xs=x+np.cumsum(np.cos(aa))*L/6-np.cos(a)*L/2; ys=y+np.cumsum(np.sin(aa))*L/6-np.sin(a)*L/2
            nx,ny=-np.sin(a),np.cos(a)
            for j in range(n):
                d=(j-(n-1)/2)*ep*.95; m0,m1=(0,6) if rng.random()>.35 else (rng.integers(0,2),rng.integers(4,7))
                q=np.stack([xs[m0:m1]+nx*d,ys[m0:m1]+ny*d],1); q=(q*8).astype(np.int32).reshape(-1,1,2)
                v=rng.normal(0,gigue*.5); cc=tuple(float(np.clip(z+v,0,255)) for z in c)
                cv2.polylines(toile,[q],False,cc,ep,cv2.LINE_AA,3); cv2.polylines(haut,[q],False,float(rng.random()),ep,cv2.LINE_AA,3)
    h=cv2.GaussianBlur(haut,(0,0),.9); lum=(h-np.roll(np.roll(h,2,0),2,1))
    g=np.random.default_rng(4).normal(0,1,(H,W)).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),1.1)*1.6
    return np.clip(toile*(1+relief*.16*np.clip(lum*2,-1,1))[...,None]+g[...,None]*1.3,0,255)
def bord(alpha,force=5,ech=14,graine=9):
    """Bord de pinceau : déplace le masque avec un bruit"""
    H,W=alpha.shape; dx=(bruit(H,W,ech,ech,3,graine)-.5)*2*force; dy=(bruit(H,W,ech,ech,3,graine+1)-.5)*2*force
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); return cv2.remap(alpha.astype(np.float32),xx+dx,yy+dy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def sauver(nom,rgb,alpha=None,q=62,larg=None):
    from PIL import Image
    a=np.clip(rgb,0,255).astype(np.uint8)
    if alpha is not None: a=np.dstack([a,(np.clip(alpha,0,1)*255).astype(np.uint8)])
    im=Image.fromarray(a)
    if larg: im=im.resize((larg,round(im.height*larg/im.width)),Image.LANCZOS)
    im.save(nom,quality=q,method=6,alpha_quality=70); import os; print(nom,im.size,os.path.getsize(nom)//1024,'Ko')
