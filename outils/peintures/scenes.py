"""Peintures du récit : chaque scène est peinte en plans séparés (.webp), pour l’effet de profondeur.

Usage, dans un dossier vide : python3 scenes.py ouverture noces nuit beautiran rivage
Il faut numpy, opencv-python-headless et pillow. Aucun visage : ces personnes n’ont pas de portrait connu.
"""
import sys
from moteur import *
from PIL import Image,ImageDraw,ImageFilter
def voilier(w=900,h=1000,ss=3):
    """Trois-mâts vu de côté, proue à droite. Renvoie couleur et masque."""
    im=Image.new('RGB',(w*ss,h*ss),(20,50,60)); al=Image.new('L',(w*ss,h*ss),0); d=ImageDraw.Draw(im); m=ImageDraw.Draw(al)
    S=lambda P:[(x*ss,y*ss) for x,y in P]
    def poly(P,c): d.polygon(S(P),fill=c); m.polygon(S(P),fill=255)
    def trait(P,c,e): d.line(S(P),fill=c,width=int(e*ss),joint='curve'); m.line(S(P),fill=255,width=int(e*ss),joint='curve')
    def q(a,b,c,n=18): t=np.linspace(0,1,n); return [((1-u)**2*a[0]+2*u*(1-u)*b[0]+u*u*c[0],(1-u)**2*a[1]+2*u*(1-u)*b[1]+u*u*c[1]) for u in t]
    bois='#3a2a24'; cord='#33454a'
    # gréement derrière
    for a,b in [((205,250),(70,760)),((205,250),(330,770)),((400,120),(270,770)),((400,120),(545,770)),((590,200),(470,770)),((590,200),(700,760)),((590,200),(880,655)),((590,330),(840,672)),((400,120),(590,330)),((205,250),(400,400))]: trait([a,b],cord,1.3)
    # mâts
    for x,y0 in((205,235),(400,95),(590,180)): trait([(x,y0),(x-3,790)],bois,7)
    trait([(690,752),(890,650)],bois,8)
    def voile(x,y,lh,lb,ht,bomb=26,c=('#f9dcae','#e0a878','#7c6a62')):
        """Voile carrée gonflée vers la droite, éclairée par le couchant"""
        g=q((x-lh,y),(x+bomb*.2,y-5),(x+lh,y)); dr=q((x+lh,y),(x+lh+bomb,y+ht*.55),(x+lb,y+ht)); b=q((x+lb,y+ht),(x+6,y+ht-22),(x-lb,y+ht)); ga=q((x-lb,y+ht),(x-lh+bomb*.75,y+ht*.5),(x-lh,y))
        poly(g+dr+b+ga,c[1])
        for k,(f,cc) in enumerate(((.0,c[2]),(.16,'#a98874'),(.34,c[1]),(.60,'#f0c594'),(.80,c[0]))):
            a0=-1+2*f; P=[]
            for u in np.linspace(0,1,14):
                l=lh+(lb-lh)*u; bo=bomb*4*u*(1-u)*(.55+.45*f); P.append((x+a0*l+bo*.75,y+ht*u-(0 if u<.98 else 8)))
            R=[(x+(lh+(lb-lh)*u)+bomb*1.0*2*u*(1-u),y+ht*u-(0 if u<.98 else 3)) for u in np.linspace(1,0,14)]
            d.polygon(S(P+R),fill=cc)
        trait([(x-lh-8,y-2),(x+lh+8,y-4)],bois,4.5)
    voile(205,520,62,74,150,24); voile(205,395,48,60,112,22); voile(205,300,34,46,84,18)
    voile(400,470,84,98,215,34); voile(400,290,66,82,165,30); voile(400,165,46,64,112,22)
    voile(590,505,76,88,180,32); voile(590,345,58,74,145,28); voile(590,232,40,56,100,20)
    # focs
    for A,B,C in (((612,330),(842,668),(668,690)),((606,235),(880,652),(745,610))):
        poly(q(A,((A[0]+B[0])/2-4,(A[1]+B[1])/2),B)+q(B,((B[0]+C[0])/2,(B[1]+C[1])/2+10),C)+q(C,((C[0]+A[0])/2+26,(C[1]+A[1])/2+30),A),'#e9bb8b'); d.polygon(S([A,C,((A[0]+C[0])/2+34,(A[1]+C[1])/2+46)]),fill='#a98874')
    # brigantine
    poly([(196,560),(86,590),(60,742),(196,726)],'#b08d76'); d.polygon(S([(196,560),(140,575),(125,735),(196,726)]),fill='#dbaa7e')
    # coque
    hau=q((48,700),(70,742),(190,748))+q((190,748),(440,784),(640,760))+q((640,760),(690,752),(742,726)); bas=q((742,726),(722,812),(668,872))+[(150,876)]+q((150,876),(92,850),(64,790)); poly(hau+bas,'#2b2422')
    ba=lambda o,e,c:trait([(x,y+o) for x,y in hau[4:-5]],c,e)
    ba(20,15,'#8a5a34'); ba(40,5,'#c58a4f'); ba(60,10,'#4b3226'); ba(4,4,'#d9a468')
    for x in range(150,640,46): d.rectangle([x*ss,(781+12*np.sin((x-60)/640*3.1))*ss-4*ss,(x+13)*ss,(781+12*np.sin((x-60)/640*3.1))*ss+9*ss],fill='#16110f')
    poly([(44,690),(62,640),(150,662),(188,748),(70,742)],'#4a3024'); 
    for x in(66,86,106): d.rectangle([x*ss,690*ss,(x+11)*ss,706*ss],fill='#ffcf7a')
    trait([(48,700),(62,640),(150,662)],'#d9a468',4)
    trait(q((400,96),(440,84),(486,104)),'#b8430f',6); trait(q((400,100),(440,92),(470,110)),'#b8430f',5)
    for a,b in [((205,250),(128,752)),((205,250),(262,756)),((400,120),(338,770)),((400,120),(470,774)),((590,200),(540,770)),((590,200),(652,760))]: d.line(S([a,b]),fill='#2f4146',width=ss)
    f=lambda i:np.asarray(i.resize((w,h),Image.LANCZOS)).astype(np.float32); return f(im),f(al)/255
T=dict(tailles=(24,12,7,4),seuils=(0,7,8,9),gigue=5,relief=.3)
def grille(W,H): return np.mgrid[0:H,0:W].astype(np.float32)[::-1]
def ciel(W,H,yh,sx,sy,pal,nu,sol,rs=.16,cl=(.47,.72),g=21,et=1.,halo=.9,ecl=.9):
    X,Y=grille(W,H); E=1400.; t=np.clip(Y/yh,0,1); r=np.hypot((X-sx)/E,(Y-sy)/E*1.1)
    c=degrade(t,pal); c=mel(c,hexa(sol[1]),np.exp(-(r/(rs*2.4))**2)*.55*halo); c=mel(c,hexa(sol[0]),np.exp(-(r/rs)**2)*halo)
    dz=1/(np.clip(1-t,0,1)*.9+.16); m=bruit(1600,2600,460,210,6,g,.55); u=(X-sx)*.5*et*dz+1300; v=dz*170
    n=cv2.remap(m,u%2598,v%1598,cv2.INTER_LINEAR); pv=cv2.remap(m,(u+(sx-X)*.05)%2598,(v+20)%1598,cv2.INTER_LINEAR)
    lum=np.clip((n-pv)*4.5+.42,0,1)*np.clip(1.25-r*1.0,.3,1); k=degrade(lum,list(zip((0,.35,.6,.82,1),nu)))
    c=mel(c,k,lisse(*cl,n)*ecl*(1-lisse(.9,1,t)*.7)); return c
def mer(W,H,yh,X0,pal,eclats,g=33,lar=(.03,.18),force=1.):
    X,Y=grille(W,H); t=np.clip((Y-yh)/(H-yh),0,1); dz=1/(t*.75+.035); m=bruit(1800,2600,90,30,5,g,.66)
    n=cv2.remap(m,((X-X0)*dz*.24+1300)%2598,(dz*64+t*900)%1798,cv2.INTER_LINEAR); c=degrade(t,pal)
    c=mel(c,hexa(eclats[0]),(1-lisse(.28,.5,n))*.7); c=mel(c,hexa(eclats[1]),lisse(.62,.8,n)*.5*(1-t*.4))
    G=np.exp(-((X-X0)/1900/(lar[0]+t*lar[1]))**2)*force; c=mel(c,hexa(eclats[2]),G*lisse(.42,.66,n)); return mel(c,hexa(eclats[3]),G*lisse(.64,.8,n))
def horiz(W,H,f=.3,g=12): return (bruit(H,W,300,90,3,g)-.5)*f
def etendre(c,al):
    p=c.astype(np.float32).copy(); k=al>.9
    for s in(3,8,20,50):
        f=cv2.GaussianBlur(p*k[...,None],(0,0),s); q=cv2.GaussianBlur(k.astype(np.float32),(0,0),s); z=(~k)&(q>.01); p[z]=(f/np.maximum(q,.001)[...,None])[z]; k=k|z
    return p
class Toile:
    """Dessin vectoriel sur-échantillonné : couleur et masque"""
    def __init__(s,w,h,ss=2): s.w,s.h,s.ss=w,h,ss; s.c=Image.new('RGB',(w*ss,h*ss)); s.a=Image.new('L',(w*ss,h*ss),0); s.d=ImageDraw.Draw(s.c); s.m=ImageDraw.Draw(s.a)
    def S(s,P): return [(x*s.ss,y*s.ss) for x,y in P]
    def poly(s,P,c): s.d.polygon(s.S(P),fill=c); s.m.polygon(s.S(P),fill=255)
    def trait(s,P,c,e): s.d.line(s.S(P),fill=c,width=max(1,int(e*s.ss)),joint='curve'); s.m.line(s.S(P),fill=255,width=max(1,int(e*s.ss)),joint='curve')
    def rond(s,x,y,a,b,c): R=[(x-a)*s.ss,(y-b)*s.ss,(x+a)*s.ss,(y+b)*s.ss]; s.d.ellipse(R,fill=c); s.m.ellipse(R,fill=255)
    def rendre(s): f=lambda i:np.asarray(i.resize((s.w,s.h),Image.LANCZOS)).astype(np.float32); return f(s.c),f(s.a)/255
R=np.random.default_rng(7)
def palmier(T_,x,y,h,pen,c1,c2,tr='#4a3a30',n=13,L=None,ep=1.):
    L=L or h*.42; t=np.linspace(0,1,16); P=[(x+pen*u**1.7,y-h*u) for u in t]
    for i in range(15): T_.trait(P[i:i+2],tr,ep*(h*.034*(1-.5*t[i])+1))
    X,Y=P[-1]
    for k in range(n):
        a=np.pi*(-.12+1.24*k/(n-1))+R.normal(0,.07); l=L*R.uniform(.82,1.1); dx,dy=np.cos(a),-np.sin(a); pr=None
        for u in np.linspace(0,1,26):
            px,py=X+dx*l*u,Y+dy*l*u*.8+l*.72*u*u
            if pr:
                T_.trait([pr,(px,py)],c1,ep*2.2); f=l*.30*np.sin(np.pi*min(1,u*.9+.12))
                for sg in(-1,1): T_.trait([(px,py),(px+dx*f*.5+sg*f*.28,py+f*.85)],c1 if (k+int(u*26))%3 else c2,ep*2.6)
            pr=(px,py)
def personne(T_,x,y,h,genre,c,pen=0,sens=1,objet=None):
    """Silhouette de dos, sans visage : tricorne, habit et bas, ou coiffe, châle et jupe"""
    k=h/100; q=lambda P:[(x+sens*a*k,y-b*k) for a,b in P]; rd=lambda a,b,r1,r2:T_.rond(x+sens*a*k,y-b*k,r1*k,r2*k,c)
    if genre=='f':
        T_.poly(q([(-4,87),(4,87),(6,82),(13,79),(16,68),(17,56),(12,50),(8,55),(7.5,53),(13,40),(20,18),(23,0),(-19,0),(-16,20),(-11,40),(-6.5,53),(-8,56),(-13,52),(-17,57),(-14,70),(-11,79),(-6,82)]),c)
        rd(0,91,5.6,6.4); rd(-1,94,6.2,5); T_.poly(q([(-6,92),(-8,85),(-3,83),(2,86)]),c); T_.poly(q([(-12,79),(12,79),(3,58),(-2,57)]),c)
        if objet: T_.poly(q([(12,52),(30,52),(27,40),(15,40)]),c); T_.trait(q([(13,52),(17,61),(25,61),(29,52)]),c,1.6*k)
    else:
        T_.poly(q([(-3.5,86),(3.5,86),(5,82),(13,79),(16.5,70),(18,56),(17,43),(13,42),(12.5,54),(11,60),(10.5,46),(15,24),(8,23),(2,25),(-3,23),(-13,25),(-10,46),(-10.5,60),(-13,54),(-15,42),(-18.5,44),(-18,58),(-15,71),(-12,79),(-5,82)]),c)
        T_.poly(q([(2,27),(9,27),(8.5,12),(7.5,3),(12,0),(2,0),(3,12)]),c); T_.poly(q([(-9,27),(-2,27),(-4,12),(-4.5,3),(-3,0),(-12,0),(-9.5,4),(-10,12)]),c)
        rd(0,90,4.9,5.8); T_.poly(q([(-2,86),(2,86),(1.5,74),(-1.5,74)]),c); T_.poly(q([(-14,95.5),(-9,93),(0,91.5),(10,93),(15,96),(8,98),(5.5,102),(-5,102.5),(-8,98.5)]),c)
        if objet=='canne': T_.trait(q([(16,44),(21,0)]),c,1.5*k)
        if objet=='sac': rd(20,62,10,15); T_.trait(q([(-10,78),(14,62)]),c,2*k)
def feuille(T_,x,y,r,a,c):
    P=[]
    for t in np.linspace(0,2*np.pi,30,endpoint=False): z=r*(.62+.30*abs(np.cos(2.5*t))+.08*np.cos(15*t)); P.append((x+z*np.cos(t+a),y+z*np.sin(t+a)*.85))
    T_.poly(P,c)
def eclairer(c,al,sx,lum='#fff0c8',omb='#3d4a50',g=60,fin=None,f=.34):
    """Volume : lumière rasante du côté du soleil, ombres froides, matière"""
    H,W=al.shape; X,Y=grille(W,H); n=bruit(H,W,46,46,4,g,.6); n2=bruit(H,W,260,200,4,g+1,.55); bor=cv2.GaussianBlur(c.mean(2),(0,0),9)-cv2.GaussianBlur(np.roll(c.mean(2),10 if sx>W/2 else -10,1),(0,0),9)
    c=mel(c,hexa(omb),np.clip((.62-n)*.9+(.55-n2)*.8,0,1)*f*1.5); c=mel(c,hexa(lum),np.clip((n-.55)*1.1+(n2-.5)*.7,0,1)*f*1.1); c=mel(c,hexa(lum),np.clip(bor/90,0,.3)); return mel(c,hexa(omb),np.clip(-bor/80,0,.34))
def flou(nom,T_,s,larg,op=1.,q=58):
    c,al=T_.rendre(); c=etendre(c,al); al=cv2.GaussianBlur(al,(0,0),s)*op; c=cv2.GaussianBlur(c,(0,0),s); sauver(nom,c,al,q,larg)
def sortir(nom,c,al,ang,q=62,larg=None,f=2.,**k):
    p=peindre(etendre(c,al) if al is not None else c,ang,masque=None if al is None else cv2.dilate(al,np.ones((21,21))),**{**T,**k}); sauver(nom,p,None if al is None else bord(al,f,12),q,larg)
def navire(nom,teinte,force,l=700,lum=None,q=68,gris=0.):
    c,al=voilier(); h,w=al.shape; X,Y=grille(w,h); c=etendre(c,al)
    if gris: c=mel(c,c.mean(2,keepdims=True).repeat(3,2),np.full((h,w),gris,np.float32))
    a=np.where(Y>745,.04,1.45)+(bruit(h,w,120,120,3,40)-.5)*.5; p=peindre(c,a,(8,4,2),(0,5,6),4,gigue=5,masque=cv2.dilate(al,np.ones((15,15))),relief=.35)
    p=mel(p,hexa(teinte),np.full((h,w),force,np.float32)); p=mel(p,hexa(teinte),lisse(700,880,Y)*.5)
    sauver(nom,p,bord(al*(1-lisse(846,874,Y)),1.2,8),q,l)
def brume(nom,c,W=1200,H=420,g=3,op=.8):
    X,Y=grille(W,H); n=bruit(H,W,420,120,5,g,.5); a=lisse(.32,.85,n)*np.sin(np.pi*np.clip(Y/H,0,1))**1.3*op; a*=lisse(0,160,X)*lisse(0,160,W-X)
    sauver(nom,np.broadcast_to(hexa(c),(H,W,3)),a,40,900)
def ouverture():
    W,H=1900,1180; yh=int(H*.62); sx,sy=int(W*.70),int(H*.53); X,Y=grille(W,H)
    c=ciel(W,H,yh,sx,sy,[(0,'#173742'),(.30,'#3d5f64'),(.58,'#85928a'),(.80,'#cfb48c'),(1,'#dfa673')],('#24424b','#5c6c6d','#a58f7c','#dcb690','#f7dfb6'),('#ffe9bd','#eab37a'),cl=(.42,.68),ecl=.95)
    sortir('a-ciel.webp',c,None,horiz(W,H,.9,5)-.06,q=58)
    c=mer(W,H,yh,sx,[(0,'#c79d78'),(.10,'#7f9a94'),(.45,'#2d5f69'),(1,'#0b3c4a')],('#123f4b','#9dbab0','#f0c493','#ffe9c6'))
    ter=yh-(78*np.exp(-((X-W*.10)/(W*.11))**2)+40*np.exp(-((X-W*.27)/(W*.09))**2))*(.8+.4*bruit(H,W,90,2000,4,8)[0][None,:]); k=(Y>ter)&(Y<yh+2); c=np.where(k[...,None],mel(np.broadcast_to(hexa('#55747a'),c.shape),hexa('#c7a382'),lisse(0,70,Y-ter)*.6),c)
    al=((Y>=yh)|k).astype(np.float32); z=int(H*.5); p=peindre(c,horiz(W,H),**{**T,'tailles':(16,9,5,3)},masque=cv2.dilate(al,np.ones((21,21)))); sauver('a-mer.webp',p[z:],bord(al,2,20)[z:],58)
    navire('a-navire.webp','#8a7a6c',.06,900); brume('a-brume.webp','#e3c7a3')
    # le quai : silhouettes de dos, floues
    Q=Toile(1900,620); n='#0c1b20'; Q.poly([(0,470),(1900,430),(1900,620),(0,620)],n)
    for x,h,g,se,o in((130,345,'h',1,'canne'),(262,318,'f',-1,1),(360,205,'h',1,None),(1470,330,'h',-1,'sac'),(1610,312,'f',1,None),(1725,352,'h',1,None)): personne(Q,x,505,h,g,n,0,se,o)
    for x,w,h in((440,120,80),(530,90,120),(1380,110,74)): Q.poly([(x,490),(x+w,490),(x+w-4,490-h),(x+4,490-h)],n)
    for x in(760,1210): Q.poly([(x-20,480),(x+20,480),(x+15,400),(x-15,400)],n); Q.rond(x,400,24,13,n)
    for x0 in(-20,1900): 
        pass
    flou('a-quai.webp',Q,3.6,1400)
def noces():
    W,H=1000,1400; yh=900; X,Y=grille(W,H)
    c=ciel(W,H,yh,760,480,[(0,'#587a80'),(.45,'#a9b7a4'),(.8,'#e6cf9f'),(1,'#efca93')],('#6d8585','#98a398','#cdbd9c','#f0dcb4','#fff3d6'),('#fff1cb','#f1cc93'),g=44,cl=(.40,.66))
    for k,(b,am,co,cb) in enumerate(((690,190,'#7f9a90','#d3c5a0'),(790,130,'#557a6c','#b9b78e'))):
        cr=b-am*(bruit(H,W,520,3000,5,60+k,.5)[0]-.35)[None,:]; m=Y>cr; n=bruit(H,W,70,60,4,70+k); q=mel(np.broadcast_to(hexa(co),c.shape),hexa(cb),lisse(0,210,Y-cr)*.75+(n-.5)*.4); c=np.where(m[...,None],q,c)
    sortir('b-fond.webp',c,None,horiz(W,H,1.1,15),larg=900)
    D=Toile(W,H); R2=np.random.default_rng(2)
    D.poly([(0,1010),(200,985),(520,975),(820,990),(1000,1000),(1000,1400),(0,1400)],'#8c8a58'); D.poly([(430,985),(600,985),(790,1400),(180,1400)],'#d8bd8c')
    for x,y,h,p in((120,1030,430,-60),(235,1005,330,45),(905,1020,470,55)): palmier(D,x,y,h,p,'#3e5c42','#8c9a58','#6b5642')
    # petite église
    D.poly([(345,985),(345,760),(510,610),(675,760),(675,985)],'#efe0bf'); D.poly([(675,985),(675,760),(800,735),(800,975)],'#b3a487'); D.poly([(510,600),(680,752),(812,730),(640,588)],'#8a6046')
    D.trait([(330,772),(510,604),(690,772)],'#6b4634',13); D.poly([(478,640),(478,540),(510,505),(542,540),(542,640)],'#efe0bf'); D.poly([(494,612),(494,560),(510,546),(526,560),(526,612)],'#4a3c36'); D.rond(510,594,9,12,'#b98a4c'); D.trait([(470,545),(510,500),(550,545)],'#6b4634',9); D.trait([(510,500),(510,446)],'#4a3c36',5); D.trait([(494,464),(526,464)],'#4a3c36',5)
    D.poly([(468,985),(468,850),(490,822),(530,822),(552,850),(552,985)],'#5a3f30'); D.poly([(510,985),(510,822),(530,822),(552,850),(552,985)],'#6f4d38'); D.rond(510,722,23,23,'#55616a'); D.poly([(345,985),(345,760),(385,725),(385,985)],'#d4c39f')
    for x in(715,760): D.poly([(x,905),(x,828),(x+20,824),(x+20,902)],'#4f4740')
    D.poly([(440,985),(580,985),(596,1006),(424,1006)],'#cdb995')
    for _ in range(260): x,y=R2.uniform(0,1000),R2.uniform(1000,1390); D.trait([(x,y),(x+R2.normal(0,7),y-R2.uniform(12,34))],R2.choice(['#6f7a48','#a5a062','#576a42']),3) if not(430-(y-985)*.6-10<x<600+(y-985)*.46+10) else None
    c,al=D.rendre(); c=eclairer(c,al,760); om=cv2.GaussianBlur(((Y>985)&(Y<1000+.25*(X-330))&(X>330)&(X<880)).astype(np.float32),(0,0),9); c=mel(c,hexa('#4b5540'),om*.55); c=mel(c,hexa('#39432f'),lisse(1120,1400,Y)*.45); a=np.where(Y>985,.1,1.4)+horiz(W,H,.5,18); sortir('b-eglise.webp',c,al,a,larg=900,tailles=(12,7,4,2.5))
    F=Toile(W,H); n='#14211d'; personne(F,425,1415,455,'h',n); personne(F,590,1415,425,'f',n,0,-1); personne(F,130,1470,430,'f',n,0,1,1); personne(F,880,1480,470,'h',n,0,-1,'canne')
    for x,y,a in((-40,120,0),(1040,40,1)): palmier(F,x,y+420,420,0,n,n,n,n=15,L=420,ep=2.2)
    flou('b-devant.webp',F,4.5,680); brume('b-brume.webp','#f3e2bd',g=8)
def nuit():
    W,H=1000,1400; yh=800; X,Y=grille(W,H); sx,sy=640,300
    c=ciel(W,H,yh,sx,sy,[(0,'#0a1c2c'),(.5,'#16384a'),(.85,'#3b6470'),(1,'#5b8084')],('#0d2434','#24485a','#4d7480','#93aeb0','#dbe6dc'),('#dfeae0','#4f7c88'),rs=.07,cl=(.44,.70),g=52,halo=.8)
    for _ in range(230):
        x,y=R.uniform(0,W),R.uniform(0,yh*.8); cv2.circle(c,(int(x*8),int(y*8)),int(R.uniform(.8,2.2)*8),(235,238,220),-1,cv2.LINE_AA,3)
    p=peindre(c,horiz(W,H,1.,25),**T); k=1-lisse(40,44,np.hypot(X-sx,Y-sy)); p=mel(p,hexa('#f6f3dc'),k); sauver('c-ciel.webp',p,None,58,900)
    c=mer(W,H,yh,sx,[(0,'#5b8084'),(.1,'#2f5866'),(.5,'#123847'),(1,'#061f2b')],('#08222f','#4f7d88','#c9dcd2','#f6f6e0'),g=36,lar=(.02,.10)); al=(Y>=yh).astype(np.float32); p=peindre(c,horiz(W,H),**{**T,'tailles':(16,9,5,3)},masque=cv2.dilate(al,np.ones((21,21)))); sauver('c-mer.webp',p[yh-20:],bord(al,2,20)[yh-20:],58,900)
    navire('c-navire.webp','#1c3a49',.58,520,gris=.6); brume('c-brume.webp','#86a9ae',g=12,op=.6)
    F=Toile(W,H); n='#050f16'; F.poly([(0,1265),(1000,1215),(1000,1262),(0,1315)],n); F.poly([(0,1385),(1000,1340),(1000,1400),(0,1400)],n)
    for x in range(40,1000,96): F.trait([(x,1290-x*.05),(x,1400)],n,20)
    for k in range(7): F.trait([(-30+k*46,1290),(-300+k*88-260,-700)] if False else [(30+k*52,1300),(-250+k*36,0)],n,7)
    for y in range(90,1290,95): F.trait([(-240,y+6),(30+330*((y)/1300)**1.0-20,y)],n,5)
    F.trait([(1000,140),(790,1230)],n,8); F.trait([(1000,-100),(650,1240)],n,5); personne(F,760,1450,500,'h',n); flou('c-devant.webp',F,4,680)
def beautiran():
    W,H=1000,1400; yh=760; X,Y=grille(W,H)
    c=ciel(W,H,yh,300,560,[(0,'#4d6a74'),(.45,'#98a59b'),(.8,'#dfc191'),(1,'#edba7d')],('#566d73','#8b9390','#c4aa88','#eccb9a','#ffecc4'),('#ffedc2','#edb87c'),g=71,cl=(.40,.64))
    cr=735-60*(bruit(H,W,600,3000,4,80)[0]-.4)[None,:]; c=np.where((Y>cr)[...,None],mel(np.broadcast_to(hexa('#8a9580'),c.shape),hexa('#d9bd8c'),lisse(0,70,Y-cr)),c); m=(Y>798)&(Y<862); c=np.where(m[...,None],mel(np.broadcast_to(hexa('#9fb0a4'),c.shape),hexa('#fbdda6'),np.exp(-((X-300)/170)**2)*.9+(bruit(H,W,90,8,3,6)-.5)*.5),c); c=np.where((Y>=862)[...,None],hexa('#8f8a55'),c)
    sortir('d-fond.webp',c,None,horiz(W,H,.9,35),larg=900)
    D=Toile(W,H); R2=np.random.default_rng(5)
    for x in range(0,1000,34): D.rond(x+R2.normal(0,8),905+R2.normal(0,8),34,R2.uniform(26,52),R2.choice(['#4c5e3f','#637049','#7b7f4f']))
    for x,y,w,h,t,mur,toit in((90,915,120,60,44,'#d9c194','#8a5238'),(205,922,90,74,40,'#ead3a4','#96603f'),(640,918,130,62,46,'#dcc598','#8a5238'),(765,924,96,78,40,'#c9b184','#7b4a35'),(300,926,104,58,42,'#d2ba8c','#a06a45')):
        D.poly([(x,y),(x+w,y),(x+w,y-h),(x,y-h)],mur); D.poly([(x-8,y-h+3),(x+w+8,y-h+3),(x+w-14,y-h-t),(x+14,y-h-t)],toit); [D.poly([(a,y-h*.28),(a+11,y-h*.28),(a+11,y-h*.66),(a,y-h*.66)],'#5b4a40') for a in(x+w*.22,x+w*.64)]
    D.poly([(420,930),(620,930),(620,820),(420,820)],'#e6d0a2'); D.poly([(408,824),(632,824),(606,752),(434,752)],'#7e4c38'); D.poly([(452,930),(528,930),(528,660),(452,660)],'#f0dcb0'); D.poly([(506,930),(528,930),(528,660),(506,660)],'#b79f78'); D.poly([(440,664),(540,664),(490,500)],'#5f6468'); D.poly([(490,664),(540,664),(490,500)],'#494d52'); D.trait([(490,504),(490,470)],'#4a3c36',4); D.poly([(478,742),(478,700),(490,686),(502,700),(502,742)],'#4f4338')
    D.poly([(0,925),(1000,930),(1000,1400),(0,1400)],'#9a8450')
    for k in range(-11,13):
        x0=500+k*34; x1=500+k*190
        D.trait([(x0,935),(x1,1420)],'#7a5f3c',3)
        for u in np.linspace(0,1,26)**1.7: x,y=x0+(x1-x0)*u,935+485*u; s=4+30*u; [D.rond(x+R2.normal(0,s*.5),y-s*.7+R2.normal(0,s*.3),s*.75,s*.6,R2.choice(['#5d6b38','#7f8442','#a89a4c','#b9853f'])) for _ in range(3)]
    c,al=D.rendre(); c=eclairer(c,al,300,'#ffe6ae','#4a4a48',80); c=mel(c,hexa('#3c3a22'),lisse(1050,1400,Y)*.5); c=mel(c,hexa('#f0cf98'),(1-lisse(880,960,Y))*.20); sortir('d-village.webp',c,al,np.where(Y>935,1.0,1.35)+horiz(W,H,.9,38),larg=900,tailles=(12,7,4,2.5))
    F=Toile(W,H); n='#1b1c12'
    for x in(70,300,800,960): F.trait([(x,1400),(x+R.normal(0,10),1400-R.uniform(330,520))],n,20)
    F.trait([(0,1110),(1000,1085)],n,6)
    for _ in range(150): x=R.choice([R.normal(90,115),R.normal(915,105)]); y=R.uniform(900,1400); feuille(F,x,y+abs(x-(0 if x<500 else 1000))*.6,R.uniform(26,62),R.uniform(0,6),n)
    personne(F,545,1450,430,'h',n,0,1,'sac'); flou('d-devant.webp',F,4.5,680); brume('d-brume.webp','#f3dcb2',g=18)
def rivage():
    W,H=1000,1400; yh=780; X,Y=grille(W,H); sx,sy=420,770
    c=ciel(W,H,yh,sx,sy,[(0,'#23242f'),(.4,'#4a3f4b'),(.72,'#8f5f55'),(.92,'#c97e55'),(1,'#d9905c')],('#2a2832','#4c414a','#84605a','#bd7d5e','#eab17c'),('#f6bd84','#cf7c50'),g=91,cl=(.38,.66),halo=.7)
    sortir('e-ciel.webp',c,None,horiz(W,H,.9,45),larg=900)
    c=mer(W,H,yh,sx,[(0,'#b87456'),(.12,'#6a5254'),(.5,'#332f3a'),(1,'#1b1c26')],('#1d1e29','#7d6664','#e39b6a','#ffcf9a'),g=39,lar=(.02,.09)); al=(Y>=yh).astype(np.float32); p=peindre(c,horiz(W,H),**{**T,'tailles':(16,9,5,3)},masque=cv2.dilate(al,np.ones((21,21)))); sauver('e-mer.webp',p[yh-20:],bord(al,2,20)[yh-20:],58,900)
    navire('e-navire.webp','#2c2530',.72,420,gris=.7); brume('e-brume.webp','#b98068',g=22,op=.55)
    F=Toile(W,H); n='#0f0c12'; cr=[(x,1180+45*np.sin(x/190+.6)+18*np.sin(x/70)) for x in range(0,1001,20)]; F.poly(cr+[(1000,1400),(0,1400)],n)
    for _ in range(420): x=R.uniform(0,1000); y=1215+45*np.sin(x/190+.6); l=R.uniform(50,210)*(.5+abs(x-500)/600); F.trait([(x,y),(x+l*.15,y-l*.6),(x+l*.42,y-l)],n,4)
    palmier(F,940,1260,980,-150,n,n,n,n=14,L=330,ep=2.); flou('e-devant.webp',F,5,640)
if __name__ == "__main__":
    for f in sys.argv[1:]: globals()[f]()
