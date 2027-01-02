"""Boîte à outils des planches : ciels, paysages, maisons, véhicules et silhouettes en costume, de 1664 à 1953.
Chaque scène donne un fond, un sujet et un premier plan flou, tous sur la même toile. Aucun visage."""
import os,sys
from scenes import *
from scenes import mer as _mer, personne as _perso, feuille, palmier
CIELS={ # dégradé, nuages (ombre -> lumière), soleil, halo
 'or':([(0,'#4d6a74'),(.45,'#98a59b'),(.8,'#dfc191'),(1,'#edba7d')],('#566d73','#8b9390','#c4aa88','#eccb9a','#ffecc4'),('#ffedc2','#edb87c'),(.40,.64)),
 'aube':([(0,'#3f5a72'),(.4,'#8a95a0'),(.75,'#e6b79a'),(1,'#f6c48c')],('#566a7c','#8d8f98','#cf9f8f','#f2c0a0','#ffe9cf'),('#fff0d0','#f4b184'),(.42,.68)),
 'jour':([(0,'#3f7f8d'),(.5,'#8fbcb6'),(.85,'#dfe0bd'),(1,'#f0d9a6')],('#6d949a','#9db4ae','#d6cba9','#f4e6c2','#fff8e2'),('#fff6d8','#f3dca6'),(.44,.70)),
 'gris':([(0,'#55656c'),(.5,'#8b9896'),(1,'#c3c3b2')],('#4b5a61','#707d80','#98a09c','#bfc0b3','#e0ddcb'),('#eae6d2','#c9c6b2'),(.34,.62)),
 'nuit':([(0,'#0a1626'),(.5,'#153046'),(.85,'#2f5263'),(1,'#466a74')],('#0c1e2e','#1f3d50','#426876','#86a0a4','#d2ddd4'),('#dfeae0','#456f7e'),(.46,.72)),
 'soir':([(0,'#2a2b3a'),(.4,'#5a4a58'),(.72,'#a36a5c'),(1,'#df9560')],('#2e2c38','#53465070'[:7],'#8c645e','#c68562','#f0b985'),('#f9c78f','#d5814f'),(.38,.66)),
 'neige':([(0,'#7b8a94'),(.5,'#a9b3b6'),(1,'#d9d4c8')],('#78868f','#98a3a7','#bcc0bd','#dbd8cd','#f2eee2'),('#f6f0e0','#d8cfbf'),(.36,.64)),
 'orage':([(0,'#1b2a33'),(.5,'#3f5358'),(.85,'#7d8477'),(1,'#a89a78')],('#18252d','#2f4148','#566466','#8a8c7d','#c9bd98'),('#e6d5a4','#a79a75'),(.32,.58)),
}
EAUX={'or':([(0,'#c8ab84'),(.2,'#8c9a8c'),(1,'#3f5d60')],('#2f4f55','#a9bbaa','#f0c493','#ffe9c6')),'aube':([(0,'#dcae92'),(.2,'#8d9ba0'),(1,'#3a5a6c')],('#2d4c5e','#b4c0c0','#f6c8a0','#ffeccf')),
 'jour':([(0,'#7fb5ae'),(.15,'#3f9297'),(.5,'#1f6f7c'),(1,'#12505f')],('#14596a','#9fd6ca','#f3e3b4','#fff7dc')),'gris':([(0,'#a3aaa2'),(.2,'#748a8c'),(1,'#34505a')],('#2b454e','#a9b9b4','#d6d3bf','#f0ecdb')),
 'nuit':([(0,'#466a74'),(.1,'#284d5b'),(.5,'#102f3e'),(1,'#061a25')],('#071d29','#4a7682','#c4d8ce','#f6f6e0')),'soir':([(0,'#bd7a58'),(.12,'#70565a'),(.5,'#373241'),(1,'#1d1e2a')],('#20212e','#82696a','#e6a06e','#ffd39f')),
 'neige':([(0,'#b9beb8'),(.2,'#8c9da2'),(1,'#4f6873')],('#465e69','#c3cccb','#e6e0d0','#faf5e8')),'orage':([(0,'#8a8b78'),(.15,'#4c6164'),(.5,'#253d46'),(1,'#122730')],('#132a34','#8fa39c','#c9bd94','#ece0b8'))}
OMBRE={'nuit':'#040c14','soir':'#0f0c14','neige':'#171c20','orage':'#0a1216','gris':'#12191c'}
VOIL=None
def poser(c,al,im,a,x,y):
    H,W=al.shape; h,w=a.shape; x0,y0,x1,y1=max(0,x),max(0,y),min(W,x+w),min(H,y+h)
    if x1<=x0 or y1<=y0: return c,al
    q=a[y0-y:y1-y,x0-x:x1-x]; z=im[y0-y:y1-y,x0-x:x1-x]; c=c.copy(); al=al.copy(); c[y0:y1,x0:x1]=c[y0:y1,x0:x1]*(1-q[...,None])+z*q[...,None]; al[y0:y1,x0:x1]=np.maximum(al[y0:y1,x0:x1],q); return c,al
class Scene:
    def __init__(s,nom,ciel='or',soleil=(.7,.5),yh=.62,g=1,W=1200,H=900,eau=False,dossier='.',et=1.):
        s.nom,s.W,s.H,s.ciel,s.g,s.dos=nom,W,H,ciel,g,dossier; s.yh=int(H*yh); s.sx,s.sy=int(W*soleil[0]),int(H*soleil[1]); pal,nu,sol,cl=CIELS[ciel]
        s.c=globals()['ciel'](W,H,s.yh,s.sx,s.sy,pal,nu,sol,g=g*7+3,cl=cl,halo=.55 if ciel in('gris','neige','orage') else .9,et=et); s.X,s.Y=grille(W,H)
        if eau: s.eau(s.yh)
        if ciel=='nuit':
            r=np.random.default_rng(g)
            for _ in range(int(150*W/1200)): x,y=r.uniform(0,W),r.uniform(0,s.yh*.75); cv2.circle(s.c,(int(x*8),int(y*8)),int(r.uniform(.8,2.)*8),(232,236,220),-1,cv2.LINE_AA,3)
        s.D=Toile(W,H); s.F=Toile(W,H); s.n=OMBRE.get(ciel,'#131a18'); s.r=np.random.default_rng(g+100); s.lune=False
    def eau(s,y0,y1=None,pal=None):
        p,e=EAUX[pal or s.ciel]; m=_mer(s.W,s.H,y0,s.sx,p,e,g=30+s.g); k=(s.Y>=y0)&(s.Y<(y1 or s.H+1)); s.c=np.where(k[...,None],m,s.c); return s
    def relief(s,pts,co,cb,ru=18,br=.5,fond=170):
        P=[(x*s.W/1200,y*s.H/900) for x,y in pts]; cr=np.interp(s.X[0],*zip(*P))+(bruit(s.H,s.W,70,2000,4,s.g*9+len(pts)+int(pts[0][1]))[0]-.5)*ru; n=bruit(s.H,s.W,60,50,4,s.g*5+int(pts[0][1]))
        s.c=np.where((s.Y>cr[None,:])[...,None],mel(np.broadcast_to(hexa(co),s.c.shape),hexa(cb),lisse(0,fond,s.Y-cr[None,:])*.6+(n-.5)*br),s.c); return s
    def rendre(s,sujet=True,devant=True,larg=900,q=58,flou_=3.6,teinte=None,ft=.14,tailles=(12,7,4,2.5),long=5.):
        n=f'{s.dos}/{s.nom}'; c=s.c
        if s.lune: k=1-lisse(s.lune-3,s.lune+2,np.hypot(s.X-s.sx,s.Y-s.sy))
        p=peindre(c,horiz(s.W,s.H,.9,s.g*3+5),**T); 
        if s.lune: p=mel(p,hexa('#f6f3dc'),k)
        sauver(n+'-fond.webp',p,None,q,larg)
        if sujet:
            c,al=s.D.rendre()
            for im,a,x,y in s.colle: c,al=poser(c,al,im,a,x,y)
            c=eclairer(c,al,s.sx,*{'nuit':('#9db7b8','#0e2230'),'soir':('#ffcf9a','#33283a'),'neige':('#f6f1e2','#56626b'),'gris':('#e8e3cf','#414d52'),'orage':('#d9cc9f','#1f2c33')}.get(s.ciel,('#fff0c8','#3d4a50')),s.g+20)
            if s.ciel in('nuit','soir','orage'): c=mel(c,hexa({'nuit':'#0f2b3b','soir':'#4a3342','orage':'#2a3a40'}[s.ciel]),np.full((s.H,s.W),{'nuit':.52,'soir':.30,'orage':.30}[s.ciel],np.float32)); c=s.lueurs(c)
            if teinte: c=mel(c,hexa(teinte),np.full((s.H,s.W),ft,np.float32))
            c=mel(c,hexa(CIELS[s.ciel][0][-1][1]),(1-lisse(s.yh,s.yh+220,s.Y))*.12); c=mel(c,hexa(s.n),lisse(s.H*.80,s.H*1.03,s.Y)*.45)
            sortir(n+'-sujet.webp',c,al,np.where(s.Y>s.yh+60,.25,1.25)+horiz(s.W,s.H,.5,18),larg=larg,tailles=tailles)
        if devant:
            c,al=s.F.rendre(); c=etendre(c,al); al=cv2.GaussianBlur(al,(0,0),flou_*s.W/1200); sauver(n+'-devant.webp',cv2.GaussianBlur(c,(0,0),flou_),al,56,int(680*larg/900))
    L=()
    colle=()
    def navire(s,x,y,l):
        """Trois-mâts : x centre, y flottaison, l largeur"""
        global VOIL
        VOIL=VOIL or voilier(); im,a=VOIL; k=l/900; z=(max(1,int(l)),max(1,int(1000*k))); s.colle=(*s.colle,(cv2.resize(im,z,interpolation=cv2.INTER_AREA),cv2.resize(a,z,interpolation=cv2.INTER_AREA)*(1-lisse(846,874,np.mgrid[0:z[1],0:z[0]][0]/k)),int(x-l/2),int(y-862*k))); return s
    def lueurs(s,c):
        for x,y,w,h in s.L:
            k=(s.X>x)&(s.X<x+w)&(s.Y>y)&(s.Y<y+h)&((w<40)|(h>1.9*w)|((np.abs(s.X-x-w/2)>w*.04)&(np.abs(s.Y-y-h*.45)>h*.03))); c=np.where(k[...,None],hexa('#ffd58a'),c); c=mel(c,hexa('#f2a95a'),np.exp(-((s.X-x-w/2)**2+(s.Y-y-h/2)**2)/(2*(w*2.6)**2))*.45)
        return c
    def fen(s,x,y,w,h): s.L=(*s.L,(x,y,w,h)); s.D.poly([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],'#ffd58a')
# ---------- décor
def rect(D,x,y,w,h,c): D.poly([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],c)
def sol(S,y,c,pente=0,c2=None,touffes=0,cols=('#6f7a48','#a5a062','#576a42')):
    D,W,H=S.D,S.W,S.H; D.poly([(0,y),(W*.3,y-10),(W*.65,y+4),(W,y+pente),(W,H),(0,H)],c)
    for _ in range(touffes): x,v=S.r.uniform(0,W),S.r.uniform(0,1)**1.3; yy=y+14+v*(H-y); D.trait([(x,yy),(x+S.r.normal(0,6),yy-S.r.uniform(8,14+26*v))],S.r.choice(cols),2+2*v)
def chemin(D,x0,y0,l0,x1,y1,l1,c='#d3b98a'): D.poly([(x0-l0,y0),(x0+l0,y0),(x1+l1,y1),(x1-l1,y1)],c)
def maison(D,x,y,w,h,t,mur='#e3cda0',toit='#8a5238',fen=2,porte=True,vol='#5b4a40',etages=1,chem=False):
    """y : bas du mur"""
    rect(D,x,y-h,w,h,mur); rect(D,x+w*.86,y-h,w*.14,h,'#a8987a' if mur!='#a9805a' else '#7d5c40')
    if chem: rect(D,x+w*.72,y-h-t*1.25,w*.08,t,'#8d6f5c')
    D.poly([(x-w*.06,y-h+3),(x+w*1.06,y-h+3),(x+w*.93,y-h-t),(x+w*.07,y-h-t)],toit); fh=h/etages
    for e in range(etages):
        for i in range(fen+1):
            a=x+w*(i+.5)/(fen+1)-w*.045
            if porte and e==0 and i==fen//2: rect(D,a-w*.01,y-fh*.66,w*.12,fh*.66,'#5a3f30')
            else: rect(D,a,y-fh*(e+1)+fh*.30,w*.09,fh*.36,vol)
def case_(D,x,y,w,h,t,bois='#a9805a',paille='#c2a060'):
    rect(D,x,y-h,w,h,bois); [D.trait([(a,y),(a,y-h)],'#8a6444',2.5) for a in np.arange(x+10,x+w,w/14)]; D.poly([(x-w*.11,y-h+h*.1),(x+w*1.11,y-h+h*.1),(x+w*.83,y-h-t),(x+w*.17,y-h-t)],paille)
    [D.trait([(x+w*.17+(a+w*.11)*.54,y-h-t),(x+a,y-h+h*.1)],'#a5834a',2.5) for a in np.linspace(-w*.1,w*1.1,20)]; rect(D,x+w*.38,y-h*.78,w*.2,h*.78,'#4a3426'); rect(D,x+w*.70,y-h*.68,w*.15,h*.3,'#4a3426')
def eglise(D,x,y,s=1.,mur='#e9d9b6',toit='#6b6f74',fl=1.,nef=True,carre=False):
    """Église vue de côté, clocher à gauche"""
    if nef: rect(D,x+40*s,y-95*s,190*s,95*s,mur); D.poly([(x+30*s,y-92*s),(x+240*s,y-92*s),(x+216*s,y-158*s),(x+54*s,y-158*s)],toit); [D.poly([(x+a*s,y-22*s),(x+(a+14)*s,y-22*s),(x+(a+14)*s,y-62*s),(x+(a+7)*s,y-74*s),(x+a*s,y-62*s)],'#54473e') for a in(92,138,184)]
    rect(D,x,y-230*s,62*s,230*s,mur); rect(D,x+48*s,y-230*s,14*s,230*s,'#a9987a'); D.poly([(x+20*s,y-170*s),(x+20*s,y-200*s),(x+31*s,y-214*s),(x+42*s,y-200*s),(x+42*s,y-170*s)],'#4a3f38'); rect(D,x+22*s,y-44*s,20*s,44*s,'#5a4032')
    if carre: D.poly([(x-5*s,y-228*s),(x+67*s,y-228*s),(x+50*s,y-262*s),(x+12*s,y-262*s)],toit)
    else: D.poly([(x-8*s,y-226*s),(x+70*s,y-226*s),(x+31*s,y-(226+150*fl)*s)],toit)
    yy=y-((262 if carre else 226+150*fl))*s; D.trait([(x+31*s,yy+4),(x+31*s,yy-30*s)],'#4a3c36',3*s); D.trait([(x+21*s,yy-20*s),(x+41*s,yy-20*s)],'#4a3c36',3*s)
def arbre(D,x,y,h,cols=('#4f6a3c','#667a40','#7f8442'),r=None,tr='#5a4534'):
    r=r or np.random.default_rng(int(x*7+h)); D.trait([(x,y),(x+h*.02,y-h*.5)],tr,h*.05)
    [D.trait([(x+h*.015,y-h*.42),(x+h*b,y-h*.66)],tr,h*.022) for b in(-.13,.0,.15)]
    for i in range(150): a,d=r.uniform(0,6.3),r.uniform(0,1)**.5; yy=np.sin(a)*d; D.rond(x+np.cos(a)*d*h*.29*(1.05-.2*abs(yy)),y-h*.66+yy*h*.29,h*r.uniform(.022,.055),h*r.uniform(.018,.04),cols[min(2,int((1-yy)*1.1+r.uniform(-.5,.6)))] if yy<1 else cols[0])
def arbre_nu(D,x,y,h,c='#2f2a28',r=None,cas=False,prof=6):
    r=r or np.random.default_rng(int(x*3+h))
    def br(x,y,a,l,e,p):
        x2,y2=x+np.cos(a)*l,y-np.sin(a)*l; D.trait([(x,y),(x2,y2)],c,max(1.,e))
        if p and not(cas and r.random()<.3): [br(x2,y2,a+b+r.normal(0,.13),l*r.uniform(.62,.82),e*.66,p-1) for b in(-.42,.38)]
    br(x,y,np.pi/2+r.normal(0,.05),h*.27,h*.035,prof)
def sapin(D,x,y,h,c='#33463f',c2='#4b5f52'):
    for k in range(6): w=h*.30*(1-k/7.5); yy=y-h*.08-k*h*.15; D.poly([(x-w,yy),(x+w,yy),(x,yy-h*.25)],c if k%2 else c2)
def peuplier(D,x,y,h,c=('#55693f','#6f8046')):
    r=np.random.default_rng(int(x)); D.trait([(x,y),(x,y-h*.3)],'#5a4534',h*.025); [D.rond(x+r.normal(0,h*.045),y-h*r.uniform(.14,.97),h*.042,h*.05,r.choice(c)) for _ in range(40)]; [D.rond(x+np.sin(t*9)*h*.012,y-h*(.14+.83*t),h*.055*(1.15-.55*t),h*.05,c[int(t*40)%len(c)]) for t in np.linspace(0,1,26)]
def canne(S,y0,y1,c=('#7c9a48','#9db35a','#5f7f3c','#b9b964'),dens=1.,D=None):
    for y in np.linspace(y0,y1,9):
        t=(y-y0)/max(1,y1-y0); h=34+70*t
        for x in np.arange(-10,S.W+10,(13+14*t)/dens): x+=S.r.normal(0,4); k=S.r.choice(c); (D or S.D).trait([(x,y+8),(x+S.r.normal(0,5),y-h*.7),(x+S.r.normal(0,20),y-h)],k,2.2+2.4*t)
def coton(S,y0,y1):
    for y in np.linspace(y0,y1,8):
        t=(y-y0)/(y1-y0); s=10+18*t
        for x in np.arange(0,S.W,30+36*t):
            x+=S.r.normal(0,6); [S.D.rond(x+S.r.normal(0,s*.6),y-S.r.uniform(0,s*1.3),s*.5,s*.42,S.r.choice(['#5d7443','#78894f','#4b6238'])) for _ in range(6)]; [S.D.rond(x+S.r.normal(0,s*.7),y-S.r.uniform(.2,1.5)*s,s*.2,s*.18,'#f6f0df') for _ in range(5)]
def sillons(S,y0,yf,c='#8a6a44',c2='#a98654',n=26,xf=None):
    xf=xf or S.W/2; S.D.poly([(0,y0),(S.W,y0),(S.W,S.H),(0,S.H)],c)
    for k in range(-n,n+1): S.D.trait([(xf+k*S.W/40,y0),(xf+k*S.W/5.2,S.H+10)],c2 if k%2 else '#745636',5)
def vague(D,y,W,c,e=5,a=5,l=80): D.trait([(x,y+a*np.sin(x/l*6.28)) for x in range(0,int(W)+20,12)],c,e)
def barque(D,x,y,l,c='#3a2a24',voile=None,mat=1.,sens=1,lis='#b98a52'):
    q=lambda P:[(x+sens*a*l,y+b*l) for a,b in P]; D.poly(q([(-.5,-.10),(-.38,.06),(.34,.06),(.54,-.15),(.30,-.075),(-.2,-.065)]),c); D.trait(q([(-.5,-.10),(-.2,-.065),(.30,-.075),(.54,-.15)]),lis,max(2,l*.02))
    if voile: D.trait(q([(-.02,-.05),(.0,-.95*mat)]),'#4a3830',l*.022); D.poly(q([(.02,-.90*mat),(.42,-.22),(.02,-.16)]),voile); D.poly(q([(-.03,-.86*mat),(-.30,-.70*mat),(-.42,-.18),(-.03,-.14)]),voile); D.poly(q([(.02,-.90*mat),(.16,-.60*mat),(.10,-.18),(.02,-.16)]),'#cbb48c')
def moulin(D,x,y,s=1.,mur='#d9c8a2'):
    D.poly([(x-58*s,y),(x+58*s,y),(x+40*s,y-170*s),(x-40*s,y-170*s)],mur); D.poly([(x+22*s,y),(x+58*s,y),(x+40*s,y-170*s),(x+16*s,y-170*s)],'#a7946f'); D.poly([(x-48*s,y-166*s),(x+48*s,y-166*s),(x,y-226*s)],'#7a5a42'); rect(D,x-14*s,y-52*s,28*s,52*s,'#4a382c'); cx,cy=x-6*s,y-186*s
    for a in(.5,2.07,3.64,5.21): ca,sa=np.cos(a),np.sin(a); D.trait([(cx,cy),(cx+ca*165*s,cy+sa*165*s)],'#4a382c',5*s); D.poly([(cx+ca*34*s-sa*3*s,cy+sa*34*s+ca*3*s),(cx+ca*160*s-sa*3*s,cy+sa*160*s+ca*3*s),(cx+ca*160*s-sa*34*s,cy+sa*160*s+ca*34*s),(cx+ca*34*s-sa*34*s,cy+sa*34*s+ca*34*s)],'#e7d7b0')
def sucrerie(D,x,y,s=1.):
    rect(D,x,y-70*s,210*s,70*s,'#cdb78c'); D.poly([(x-10*s,y-67*s),(x+220*s,y-67*s),(x+196*s,y-116*s),(x+14*s,y-116*s)],'#8a5a40'); [rect(D,x+(18+i*38)*s,y-48*s,20*s,26*s,'#4e3c30') for i in range(5)]; rect(D,x+176*s,y-176*s,26*s,110*s,'#a88a68')
def train(D,x,y,s=1.,wag=3,vap=True,coul='#2b3236',wc=('#5c4436','#5c4436')):
    """Locomotive à vapeur vers la droite, y : rail"""
    rect(D,x-130*s,y-96*s,58*s,78*s,coul); rect(D,x-138*s,y-102*s,76*s,9*s,'#4b3a30'); rect(D,x-120*s,y-84*s,34*s,28*s,'#9fb0a8'); rect(D,x-76*s,y-72*s,150*s,46*s,coul); D.rond(x+74*s,y-49*s,12*s,23*s,'#40494c'); rect(D,x+34*s,y-112*s,18*s,44*s,coul); rect(D,x+28*s,y-118*s,30*s,9*s,'#4b3a30'); D.rond(x-10*s,y-76*s,15*s,14*s,'#b98a4c'); D.poly([(x+74*s,y-20*s),(x+104*s,y-2*s),(x+70*s,y-2*s)],'#4b3a30'); rect(D,x-130*s,y-30*s,206*s,8*s,'#8b3d28')
    for a,r in((-104,20),(-50,24),(0,24),(48,15)): D.rond(x+a*s,y-r*s*.9,r*s,r*s,'#1c2022'); D.rond(x+a*s,y-r*s*.9,r*s*.62,r*s*.62,'#7c4a36'); D.rond(x+a*s,y-r*s*.9,r*s*.2,r*s*.2,'#1c2022')
    D.trait([(x-50*s,y-16*s),(x,y-16*s)],'#b9a98a',5*s)
    for k in range(wag):
        a=x-(310+k*182)*s; rect(D,a,y-92*s,168*s,70*s,wc[k%2]); D.poly([(a-4*s,y-90*s),(a+172*s,y-90*s),(a+160*s,y-104*s),(a+8*s,y-104*s)],'#3c3632'); [rect(D,a+(12+i*40)*s,y-80*s,24*s,28*s,'#d8c79a') for i in range(4)]; [(D.rond(a+b*s,y-13*s,14*s,14*s,'#1c2022')) for b in(30,138)]
def fourgons(D,x,y,s,n,c=('#4a3630','#55403a')):
    """Wagons de marchandises fermés"""
    for k in range(n): a=x-k*190*s; rect(D,a,y-116*s,176*s,96*s,c[k%2]); D.poly([(a-5*s,y-113*s),(a+181*s,y-113*s),(a+160*s,y-132*s),(a+16*s,y-132*s)],'#2f2826'); rect(D,a+62*s,y-108*s,54*s,86*s,'#3b2b27'); [D.trait([(a+b*s,y-114*s),(a+b*s,y-22*s)],'#33241f',3*s) for b in(4,30,58,120,148,172)]; rect(D,a+12*s,y-104*s,32*s,14*s,'#15110f'); [D.rond(a+b*s,y-14*s,15*s,15*s,'#141414') for b in(34,142)]
def fumee(S,x,y,s=1.,n=40,c='#e9e2cf',dx=-9,D=None):
    for k in range(n): t=k/n; S.c=mel(S.c,hexa(c),np.exp(-(((S.X-(x+dx*k*s+S.r.normal(0,6*s)))/(s*(16+60*t)))**2+((S.Y-(y-k*3.2*s-S.r.uniform(0,20*s)))/(s*(12+36*t)))**2))*(.55*(1-t)+.1))
def rails(D,xf,yf,xb,yb,l=90,n=26,t='#5a4838',r='#8f9a98'):
    """Voie en perspective, du lointain (xf,yf) au premier plan (xb,yb)"""
    D.poly([(xf-3,yf),(xf+3,yf),(xb+l*1.9,yb),(xb-l*1.9,yb)],'#8a7c68')
    for k in range(n): u=(k/n)**2.2; x,y=xf+(xb-xf)*u,yf+(yb-yf)*u; D.trait([(x-l*1.45*u-2,y),(x+l*1.45*u+2,y)],t,1+13*u)
    for g in(-1,1): D.poly([(xf+g*1,yf),(xf+g*2,yf),(xb+g*(l+7),yb),(xb+g*(l-5),yb)],r)
def biplan(D,x,y,s=1.,c='#c9b98a'):
    D.poly([(x-190*s,y-10*s),(x+70*s,y-34*s),(x+92*s,y-8*s),(x+70*s,y+22*s),(x-190*s,y+6*s)],c); D.trait([(x-190*s,y-10*s),(x+70*s,y-34*s),(x+92*s,y-8*s),(x+70*s,y+22*s),(x-190*s,y+6*s),(x-190*s,y-10*s)],'#5a4a34',5*s); D.poly([(x-196*s,y-8*s),(x-150*s,y-8*s),(x-176*s,y-58*s),(x-204*s,y-58*s)],'#a5432f'); rect(D,x-50*s,y-96*s,110*s,12*s,c); rect(D,x-60*s,y+24*s,112*s,12*s,c); [D.trait([(x+a*s,y-86*s),(x+(a-6)*s,y+26*s)],'#4a3c30',5*s) for a in(-36,44)]; D.trait([(x+96*s,y-74*s),(x+96*s,y+58*s)],'#5a4232',7*s); [D.rond(x+a*s,y+66*s,18*s,18*s,'#23282a') for a in(18,)]; D.trait([(x-10*s,y+30*s),(x+18*s,y+62*s),(x+44*s,y+30*s)],'#4a3c30',5*s); D.rond(x-20*s,y-26*s,18*s,10*s,'#4a3c30'); D.rond(x-96*s,y-2*s,13*s,12*s,'#2f4f7a'); D.rond(x-96*s,y-2*s,8*s,8*s,'#efe6cf'); D.rond(x-96*s,y-2*s,4*s,4*s,'#a5432f')
def noratlas(D,x,y,s=1.,c='#aab4b6',c2='#7f8b8f'):
    """Bimoteur à double queue, de trois quarts bas"""
    D.poly([(x-60*s,y-22*s),(x+66*s,y-26*s),(x+96*s,y),(x+66*s,y+26*s),(x-60*s,y+20*s),(x-74*s,y)],c); D.poly([(x+64*s,y-18*s),(x+92*s,y-2*s),(x+66*s,y-2*s)],'#3a464c'); D.poly([(x-16*s,y-26*s),(x+26*s,y-28*s),(x+14*s,y-170*s),(x-10*s,y-170*s)],c2); D.poly([(x-16*s,y+18*s),(x+26*s,y+20*s),(x+6*s,y+120*s),(x-16*s,y+120*s)],c)
    for d in(-62,54): D.poly([(x+52*s,y+(d-9)*s),(x+52*s,y+(d+9)*s),(x-210*s,y+(d+5)*s),(x-210*s,y+(d-5)*s)],c2 if d<0 else c); D.trait([(x+58*s,y+(d-26)*s),(x+58*s,y+(d+26)*s)],'#39434a',4*s); D.poly([(x-214*s,y+(d+4)*s),(x-182*s,y+(d+4)*s),(x-200*s,y+(d-40)*s),(x-222*s,y+(d-40)*s)],c2)
    rect(D,x-216*s,y-62*s,20*s,116*s,c)
def croix(F,x,y,h,c,e=.07): F.trait([(x,y),(x,y-h)],c,h*e); F.trait([(x-h*.26,y-h*.70),(x+h*.26,y-h*.72)],c,h*e)
def cloture(F,y0,y1,W,c,n=9,h=150,fils=2):
    for i in range(n): x=W*(i+.3)/n; yy=y0+(y1-y0)*x/W; F.trait([(x,yy+20),(x+4,yy-h)],c,10)
    for k in range(fils): F.trait([(0,y0-h*(.35+.4*k)),(W,y1-h*(.35+.4*k))],c,4)
def terre(F,S,y,a=10,l=90): F.poly([(x,y+a*np.sin(x/l)) for x in range(0,S.W+20,20)]+[(S.W,S.H),(0,S.H)],S.n)
def herbes(F,S,y,n=200,h=(24,90)):
    for _ in range(n): x,l=S.r.uniform(0,S.W),S.r.uniform(*h); F.trait([(x,y),(x+l*.2,y-l*.6),(x+l*.5,y-l)],S.n,3)
def branches(F,S,cote='d',n=46,y=(.55,1.),r=(28,58)):
    for _ in range(n): x=S.r.normal(S.W*(.97 if cote=='d' else .03),S.W*.06); feuille(F,x,S.H*S.r.uniform(*y),S.r.uniform(*r),S.r.uniform(0,6),S.n)
# ---------- silhouettes, de dos
HOMME=[(-3.5,86),(3.5,86),(5,82),(13,79),(16.5,70),(18,56),(17,43),(13,42),(12.5,54),(11,60)]
def gens(F,x,y,h,style='paille',c='#12181a',sens=1,objet=None):
    k=h/100; q=lambda P:[(x+sens*a*k,y-b*k) for a,b in P]; rd=lambda a,b,r1,r2:F.rond(x+sens*a*k,y-b*k,r1*k,r2*k,c); po=lambda P:F.poly(q(P),c); tr=lambda P,e:F.trait(q(P),c,e*k)
    if style in('h','f'): _perso(F,x,y,h,style,c,0,sens,objet if objet in('canne','sac',1) else None)
    elif style in('madras','f1900','f1930','soeur','vieille','fille','f17','foul'):
        if style=='fille': po([(-4,82),(4,82),(12,76),(15,56),(11,48),(9,52),(9,48),(17,18),(-16,18),(-9,48),(-9,52),(-11,48),(-15,56),(-12,76)]); po([(3,20),(8,20),(7,2),(10,0),(2,0)]); po([(-8,20),(-3,20),(-3,2),(-2,0),(-9,0)]); rd(0,90,6,7); po([(-6,92),(6,92),(7,76),(4,74),(-4,74),(-7,76)])
        elif style=='f1930': po([(-4,87),(4,87),(6,82),(13,79),(16,66),(17,50),(13,49),(11,60),(8,62),(8,52),(13,26),(-12,26),(-8,52),(-8,62),(-11,60),(-13,49),(-17,50),(-15,68),(-12,79),(-6,82)]); po([(3,28),(8,28),(7,10),(7,3),(10,0),(2,0)]); po([(-8,28),(-3,28),(-3,10),(-4,3),(-2,0),(-10,0)]); rd(0,91,5.8,6.4); rd(0,92,6.6,5.6)
        else: _perso(F,x,y,h,'f',c,0,sens,1 if objet=='panier' else None)
        if style=='foul': rd(0,91,7.2,7.6); rd(-6,86,3,2.6)
        if style=='madras': po([(-8,93),(-6,101),(1,99),(4,105),(9,95),(6,88)]); rd(-5,88,3,4)
        if style=='f1900': rd(0,98,13,2.6); rd(0,100,7.5,4.5)
        if style=='soeur': po([(-17,90),(-9,100),(0,97),(9,100),(17,90),(8,88),(13,58),(-13,58),(-8,88)])
        if style=='vieille': tr([(16,50),(19,0)],1.7)
        if style=='f17': po([(-7,92),(-8,82),(8,82),(7,92),(4,99),(-4,99)])
    else:
        habit=style in('h17','shako','haut','poilu')
        if style=='poilu': po(HOMME+[(11,46),(16,22),(-15,22),(-10,46)]+[(-a,b) for a,b in HOMME[::-1]]); po([(2,24),(9,24),(8,3),(12,0),(2,0)]); po([(-9,24),(-2,24),(-3,3),(-2,0),(-12,0)]); po([(-11,76),(11,76),(10,56),(-10,56)]); rd(0,80,13,3.4)
        elif habit: po(HOMME+[(10.5,46),(14,26),(1,28),(-13,26),(-10.5,46)]+[(-a,b) for a,b in HOMME[::-1]]); po([(2,30),(9,30),(8,3),(12,0),(2,0)]); po([(-9,30),(-2,30),(-3,3),(-2,0),(-12,0)])
        else: po(HOMME+[(10,46),(-10,46)]+[(-a,b) for a,b in HOMME[::-1]]); po([(-10,48),(10,48),(11,2),(13,0),(2,0),(0,38),(-3,0),(-13,0),(-11,2)])
        rd(0,90,4.9,5.8)
        if style=='paille': rd(0,94,14,2.5); po([(-7,94),(7,94),(5.5,102),(-5.5,102)])
        if style=='h17': rd(0,94,16,3); po([(-7,94),(7,94),(6,105),(-6,105)]); po([(5,104),(10,108),(17,107),(22,101),(20,97),(16,102),(10,103),(6,101)])
        if style=='shako': po([(-6,92),(6,92),(7,110),(-7,110)]); tr([(0,110),(0,119)],3); tr([(-13,74),(12,48)],2.2); po([(-11,76),(11,76),(10,58),(-10,58)])
        if style=='haut': rd(0,95,10,1.9); po([(-6.5,95),(6.5,95),(7,110),(-7,110)])
        if style=='casq': po([(-6.5,92),(6.5,92),(8.5,97),(4,99.5),(-5,99.5),(-8,96)]); 
        if style=='feutre': rd(0,95,11.5,2.1); po([(-6.5,95),(6.5,95),(5.5,102.5),(1,101),(-5,103)])
        if style=='poilu': po([(-7.5,92),(7.5,92),(6.5,98),(3,101),(-3,101),(-6.5,98)]); rd(0,92.5,9.5,1.8)
        if style=='calot': po([(-6,93),(6,93),(5,100),(-7,98)]); tr([(-12,78),(10,50)],1.6)
        if style=='gend': po([(-13,94),(-4,101),(5,101),(13,94),(0,92)]); tr([(-13,76),(13,50)],2.4)
        if style=='garcon': rd(0,92,6.4,6.4)
    if objet=='fusil': tr([(13,40),(9,132)],2.2); tr([(13,40),(12,66)],4)
    if objet=='houe': tr([(18,30),(25,112)],1.9); po([(21,111),(35,105),(34,114),(26,118)])
    if objet=='canne' and style not in('h','f'): tr([(16,44),(21,0)],1.5)
    if objet=='valise': rect(F,x+sens*17*k-(0 if sens>0 else 20*k),y-36*k,20*k,18*k,c); tr([(22,36),(22,42),(32,42),(32,36)],1.5)
    if objet=='bebe': rd(13,64,9,5.5); rd(20,68,4,4)
    if objet=='ballot': b=101 if style=='paille' else 97; po([(-15,b),(18,b),(25,b+7),(21,b+17),(8,b+20),(-9,b+19),(-20,b+13),(-21,b+5)])
    if objet=='panier' and style in('paille','casq'): po([(12,48),(32,48),(29,34),(15,34)])
    if objet=='rame': tr([(20,0),(25,128)],2.1); po([(22,128),(29,128),(30,150),(23,150)])
    if objet=='musette': po([(-16,52),(-4,52),(-5,38),(-15,38)]); tr([(-8,52),(8,80)],1.5)
# ---------- natures mortes
def table(S,c1='#2a1e18',c2='#5b3d28',lum=(.3,.4)): S.c=mel(np.broadcast_to(hexa(c1),(S.H,S.W,3)),hexa(c2),bruit(S.H,S.W,700,26,5,S.g+3,.6)*.9-.05); S.c=mel(S.c,hexa('#0f0c0c'),lisse(330,880,np.hypot(S.X-S.W*lum[0]*1.,S.Y-S.H*lum[1]))*.72); return S
def mur(S,c1,c2,y=.72,t1='#4a3222',t2='#7d5534',lum=True):
    S.c=mel(np.broadcast_to(hexa(c1),(S.H,S.W,3)),hexa(c2),bruit(S.H,S.W,300,300,4,S.g)*.7); r=S.X*.8-S.Y+60
    if lum: S.c=mel(S.c,hexa('#f4dca8'),lisse(0,90,r)*(1-lisse(330,460,r))*.5+lisse(520,600,r)*(1-lisse(800,930,r))*.4)
    b=mel(np.broadcast_to(hexa(t1),(S.H,S.W,3)),hexa(t2),bruit(S.H,S.W,700,26,5,S.g+9,.6)); S.c=np.where((S.Y>S.H*y)[...,None],b,S.c); return S
def encre(D,A,B,C,E,lignes,g=1,enc='#3b2a22',marge=.08,ep=2.4):
    r=np.random.default_rng(g); P=lambda u,v:((A[0]*(1-u)+B[0]*u)*(1-v)+(E[0]*(1-u)+C[0]*u)*v,(A[1]*(1-u)+B[1]*u)*(1-v)+(E[1]*(1-u)+C[1]*u)*v)
    for l in range(lignes):
        v=.09+.84*l/lignes; u=marge; fin=1-marge-(r.uniform(.2,.6) if l%6==5 else r.uniform(0,.04))
        while u<fin: m=r.uniform(.03,.10); D.trait([P(min(fin,u+m*t),v+r.normal(0,.007)+.008*np.sin(t*m*420)) for t in np.linspace(0,1,9)],enc,ep); u+=m+.016
def page(D,A,B,C,E,lignes=12,g=1,c='#ead7ac',ombre=True):
    if ombre: D.poly([(p[0]+14,p[1]+16) for p in(A,B,C,E)],'#2b1e17')
    D.poly([A,B,C,E],c); lignes and encre(D,A,B,C,E,lignes,g)
def plume(D,x,y,dx=230,dy=-240):
    q=np.linspace(0,1,26); ax=[(x+dx*t,y+dy*t**.9) for t in q]; L=np.hypot(dx,dy); nx,ny=-dy/L,dx/L
    for i,a in enumerate(ax):
        if i>7: w=34*np.sin(np.pi*min(1,(i-6)/20)); D.trait([a,(a[0]+nx*w+dx*.06,a[1]+ny*w+dy*.06)],'#8f9a98',6); D.trait([a,(a[0]-nx*w*.8+dx*.06,a[1]-ny*w*.8+dy*.06)],'#5c6668',6)
    D.trait(ax,'#3a3a38',5)
def bougie(S,x,y,h=130):
    D=S.D; rect(D,x-60,y,120,14,'#7a5a36'); rect(D,x-26,y-h,52,h,'#f2dfb4'); rect(D,x+8,y-h,18,h,'#c49a62'); D.poly([(x,y-h-88),(x+18,y-h-42),(x,y-h-12),(x-18,y-h-42)],'#ffdf8e'); D.poly([(x,y-h-58),(x+9,y-h-34),(x,y-h-16),(x-9,y-h-34)],'#fff6d4'); r=np.hypot(S.X-x,S.Y-(y-h-40)); S.c=mel(S.c,hexa('#d9924e'),np.exp(-(r/300)**2)*.7); S.c=mel(S.c,hexa('#ffe2a4'),np.exp(-(r/85)**2)*.85)
def chaise(D,x,y,s=1.,c='#6b4a34',c2='#4a3426'):
    [D.trait([(x+a*s,y),(x+a*s,y-96*s)],c,9*s) for a in(0,92)]; D.trait([(x+22*s,y-16*s),(x+22*s,y-100*s)],c2,8*s); D.trait([(x+112*s,y-16*s),(x+112*s,y-200*s)],c2,8*s); D.trait([(x+92*s,y-90*s),(x+100*s,y-216*s)],c,9*s); D.poly([(x-8*s,y-92*s),(x+96*s,y-92*s),(x+120*s,y-112*s),(x+18*s,y-112*s)],'#b08c5a'); [D.trait([(x+97*s,y-b*s),(x+113*s,y-(b-12)*s)],c,9*s) for b in(206,176,146)]
def scene(nom,*a,**k): return Scene(nom,*a,**k)
def lancer(ns):
    import time
    for f in sys.argv[1:]: ns[f]()

def bras(F,x,y,h,c='#12181a',sens=1,deux=True):
    """Bras levés, à ajouter à une silhouette"""
    k=h/100
    r=np.random.default_rng(int(x))
    for d in((1,-1) if deux else (sens,)): a,b=r.uniform(17,27),r.uniform(106,120); F.trait([(x+d*12*k,y-76*k),(x+d*(a+1)*k,y-92*k)],c,6*k); F.trait([(x+d*(a+1)*k,y-92*k),(x+d*(a+2)*k,y-b*k)],c,4*k); F.trait([(x+d*(a+2)*k,y-b*k),(x+d*(a+4)*k,y-(b+7)*k)],c,3*k)
def berceau(D,x,y,s=1.,c='#8a5f3c',lin='#eee0c0'):
    D.poly([(x-150*s,y-130*s),(x+140*s,y-118*s),(x+120*s,y),(x-130*s,y)],c); D.poly([(x-150*s,y-130*s),(x-150*s,y-215*s),(x-60*s,y-200*s),(x-50*s,y-126*s)],'#6e4a30'); D.poly([(x-50*s,y-128*s),(x+136*s,y-118*s),(x+110*s,y-158*s),(x-30*s,y-166*s)],lin); D.rond(x-62*s,y-146*s,34*s,20*s,'#fff3d8')
    [D.trait([(x-130*s,y-b*s),(x+124*s,y-(b-6)*s)],'#6e4a30',4*s) for b in(44,86)]; [D.trait([(x+a*s-50*s,y+2*s),(x+a*s,y+18*s),(x+a*s+50*s,y+2*s)],'#5a3a26',13*s) for a in(-84,76)]
def lisse_sol(S,c='#1a1310'): return S
def rochers(S,y,n=9,c=('#7d6c58','#94816a','#665848')):
    for _ in range(n): x=S.r.uniform(0,S.W); r=S.r.uniform(20,60); S.D.poly([(x-r,y+S.r.uniform(0,30)),(x-r*.6,y-r*.7),(x+r*.2,y-r*.9),(x+r*.9,y-r*.3),(x+r,y+20)],S.r.choice(c))
def toue(D,x,y,l,c='#3a2a24',voile='#efdcb0',mat=True,sens=1,cab=True):
    """Bateau plat de Loire, à voile carrée"""
    q=lambda P:[(x+sens*a*l,y+b*l) for a,b in P]
    if mat: D.trait(q([(.02,-.04),(.02,-.98)]),'#4a3830',l*.02); D.poly(q([(-.20,-.90),(.24,-.90),(.29,-.24),(-.25,-.24)]),voile); D.poly(q([(.10,-.90),(.24,-.90),(.29,-.24),(.13,-.24)]),'#cdb68c'); D.trait(q([(-.24,-.91),(.28,-.91)]),'#4a3830',l*.018)
    if cab: D.poly(q([(-.40,-.05),(-.16,-.05),(-.18,-.17),(-.38,-.17)]),'#7d5a3e')
    D.poly(q([(-.52,-.09),(-.46,.03),(.40,.03),(.60,-.13),(.44,-.06)]),c); D.trait(q([(-.52,-.09),(.44,-.06),(.60,-.13)]),'#b98a52',max(2,l*.014))
def pont(D,x0,x1,y,h,n=6,c='#d2bf97'):
    w=(x1-x0)/n; rect(D,x0,y-h,x1-x0,h*.34,c)
    for i in range(n+1): rect(D,x0+i*w-w*.10,y-h*.8,w*.20,h*.82,c)
    for i in range(n):
        a=x0+i*w; P=[(a+w*.1,y-h*.28)]+[(a+w*.5-np.cos(t)*w*.4,y-h*.28-np.sin(t)*h*.40) for t in np.linspace(0,np.pi,14)]+[(a+w*.9,y-h*.28),(a+w*.9,y-h*.70),(a+w*.1,y-h*.70)]; D.poly([(a+w*.06,y-h*.68),(a+w*.94,y-h*.68)]+[(a+w*.5+np.cos(t)*w*.4,y-h*.28-np.sin(t)*h*.38) for t in np.linspace(0,np.pi,14)],c)
def fenetre_mur(D,x,y,w,h,c='#f7e2b0'):
    rect(D,x-9,y-9,w+18,h+18,'#5a4030'); rect(D,x,y,w,h,c); rect(D,x+w*.47,y,w*.06,h,'#5a4030'); rect(D,x,y+h*.44,w,h*.05,'#5a4030')
def barbeles(F,y,W,c,n=9,h=420):
    for i in range(n): x=W*(i+.5)/n; F.trait([(x,y),(x,y-h),(x+26,y-h-40)],c,13)
    for k in range(7):
        yy=y-h*(.12+.14*k); F.trait([(0,yy),(W,yy-3)],c,3); [F.trait([(x-6,yy-7),(x+6,yy+7)],c,3) or F.trait([(x-6,yy+7),(x+6,yy-7)],c,3) for x in range(20+(k%2)*24,int(W),48)]
def noratlas_cote(D,x,y,s=1.,c='#b4bcbc',c2='#7c888c',sombre='#39434a',a=0.):
    """Bimoteur à deux poutres, vu de côté, vers la droite. a : inclinaison"""
    ca,sa=np.cos(a),np.sin(a); q=lambda P:[(x+(u*ca-v*sa)*s,y+(u*sa+v*ca)*s) for u,v in P]
    D.poly(q([(-130,-34),(96,-38),(140,-22),(162,8),(150,30),(110,40),(-60,40),(-112,18),(-136,-6)]),c); D.poly(q([(-60,40),(110,40),(150,30),(162,8),(120,18),(-100,18)]),c2); D.poly(q([(112,-34),(140,-20),(156,2),(118,-2)]),sombre); [D.rond(*q([(u,-8)])[0],8*s,8*s,sombre) for u in(-70,-34,2,38,74)]
    D.poly(q([(-330,-56),(40,-62),(86,-48),(40,-30),(-330,-44)]),c2); D.poly(q([(-50,-52),(60,-54),(40,-40),(-40,-38)]),c); D.trait(q([(92,-98),(92,2)]),sombre,4*s); D.poly(q([(84,-56),(104,-49),(84,-42)]),sombre)
    D.poly(q([(-340,-44),(-270,-46),(-300,-142),(-346,-146),(-356,-90)]),c); D.poly(q([(-350,-60),(-262,-62),(-262,-53),(-350,-50)]),sombre)
def medaille(D,x,y,s=1.):
    """Croix de guerre, avec son ruban"""
    rect(D,x-46*s,y-250*s,92*s,150*s,'#4f6b4a'); [rect(D,x+a*s,y-250*s,8*s,150*s,'#a5432f') for a in(-34,-18,-4,10,26)]; D.rond(x,y-92*s,14*s,14*s,'#8a6a34')
    for a in(0,np.pi/2,np.pi,3*np.pi/2): ca,sa=np.cos(a),np.sin(a); D.poly([(x+(u*ca-v*sa)*s,y+(u*sa+v*ca)*s) for u,v in((12,-12),(84,-34),(84,34),(12,12))],'#9a7436')
    for a in(np.pi/4,3*np.pi/4): D.trait([(x-np.cos(a)*78*s,y-np.sin(a)*78*s),(x+np.cos(a)*78*s,y+np.sin(a)*78*s)],'#7a5a2c',7*s)
    D.rond(x,y,28*s,28*s,'#c49a4e'); D.rond(x,y,19*s,19*s,'#8a6a34')
