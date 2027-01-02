"""Petites cases du chapitre 1739 : python3 cases.py (toutes) ou python3 cases.py venise acte
Chaque plan couvre toute la case (1200 x 900), pour rester aligné quand la case est recadrée."""
import sys
from scenes import *
from scenes import mer as eau_de
W,H=1200,900
X,Y=grille(W,H)
def plein(nom,c,larg=900,q=58,**k): sortir(nom,c,None,horiz(W,H,.9,len(nom)*7),q=q,larg=larg,**k)
def sujet(nom,D,a=None,sx=900,larg=900,lum='#fff0c8',omb='#3d4a50',f=.34,g=60,apres=None,**k):
    c,al=D.rendre(); c=eclairer(c,al,sx,lum,omb,g,f=f); c=apres(c) if apres else c
    sortir(nom,c,al,(np.full((H,W),.2,np.float32) if a is None else a)+horiz(W,H,.5,18),larg=larg,tailles=k.pop('tailles',(12,7,4,2.5)),**k)
def ecriture(D,A,B,C,E,lignes,enc,g,marge=.07,trous=()):
    """Lignes d'encre illisibles dans un quadrilatère A B C E (haut gauche, haut droit, bas droit, bas gauche)"""
    r=np.random.default_rng(g); P=lambda u,v:((A[0]*(1-u)+B[0]*u)*(1-v)+(E[0]*(1-u)+C[0]*u)*v,(A[1]*(1-u)+B[1]*u)*(1-v)+(E[1]*(1-u)+C[1]*u)*v)
    for l in range(lignes):
        v=.09+.84*l/lignes; u=marge+(0.06 if l%6==0 else 0); fin=1-marge-(r.uniform(.2,.6) if l%6==5 else r.uniform(0,.04))
        while u<fin:
            m=r.uniform(.03,.10); pts=[P(min(fin,u+m*t),v+r.normal(0,.007)+.008*np.sin(t*m*420)) for t in np.linspace(0,1,9)]; D.trait(pts,enc,2.4); u+=m+.016
def bois(c1,c2,g):
    n=bruit(H,W,700,26,5,g,.6); n2=bruit(H,W,400,300,3,g+1); return mel(np.broadcast_to(hexa(c1),(H,W,3)),hexa(c2),n*.8+n2*.3-.1)
def bougie(nom,g,manque=False):
    c=bois('#1d1714','#4a3222',g); c=mel(c,hexa('#0d0c0d'),(1-lisse(150,430,Y))*.8); r=np.hypot(X-985,(Y-330)*1.1); c=mel(c,hexa('#d9924e'),np.exp(-(r/300)**2)*.75); c=mel(c,hexa('#ffe2a4'),np.exp(-(r/90)**2)*.9); plein(nom+'-fond.webp',c)
    D=Toile(W,H); p1,p2='#e8d3a6','#d6bd8c'
    D.poly([(130,420),(1010,400),(1120,842),(40,868)],'#4b2f22')
    D.poly([(150,405),(585,392),(590,832),(66,846)],p1); D.poly([(585,392),(995,388),(1092,822),(590,832)],p2); D.poly([(560,394),(612,393),(618,832),(566,833)],'#a98d62')
    for k in range(5): D.trait([(70-k*5,848+k*4),(590,834+k*4),(1092+k*5,824+k*4)],'#b99c6c',2)
    enc='#3b2a22'; ecriture(D,(165,418),(560,405),(560,815),(90,828),17,enc,g)
    if manque:
        r=np.random.default_rng(6); bord=[(612,393)]+[(700+r.normal(0,26)+t*26,393+t*439) for t in np.linspace(0,1,24)]+[(618,832)]
        D.poly([(600,392),(995,388),(1092,822),(600,832)],'#5b3d2a'); D.poly([(640,402),(985,398),(1076,812),(640,822)],'#3f2a1f'); D.poly(bord,p1)
    else: ecriture(D,(615,404),(975,402),(1066,806),(622,816),17,enc,g+1)
    D.poly([(905,372),(1065,372),(1052,352),(918,352)],'#7a5a36'); D.poly([(948,352),(1022,352),(1018,214),(952,214)],'#f2dfb4'); D.poly([(1000,352),(1022,352),(1018,214),(1000,214)],'#c49a62')
    D.trait([(985,214),(985,196)],'#2b1d16',4); D.poly([(985,120),(1004,168),(985,200),(966,168)],'#ffdf8e'); D.poly([(985,150),(995,176),(985,196),(975,176)],'#fff6d4')
    D.poly([(150,392),(262,388),(276,300),(232,262),(180,264),(138,304)],'#27333a'); D.rond(206,266,30,10,'#0f1518')
    q=np.linspace(0,1,24); ax=[(206+230*t**1.2,262-236*t) for t in q]; [D.trait([a,(a[0]-34*np.sin(np.pi*min(1,i/16))*(i>7),a[1]-22)],'#ece2c8',5) or D.trait([a,(a[0]+40*np.sin(np.pi*min(1,i/17))*(i>7),a[1]-8)],'#c9bb98',5) for i,a in enumerate(ax)]; D.trait(ax,'#8c7a58',4)
    ap=lambda c:mel(mel(c,hexa('#ffca7c'),np.exp(-(np.hypot(X-985,(Y-330))/420)**2)*.30),hexa('#120d0c'),lisse(330,1050,np.hypot(X-930,(Y-420)*1.2))*.72)
    sujet(nom+'-sujet.webp',D,None,985,lum='#ffdf9e',omb='#3a2a24',g=g,apres=ap)
def registre(): bougie('f-registre',11)
def manque(): bougie('f-manque',29,True)
def acte():
    c=bois('#2a1e18','#5b3d28',41); c=mel(c,hexa('#0f0c0c'),lisse(380,900,np.hypot(X-560,Y-430))*.75); plein('f-acte-fond.webp',c)
    D=Toile(W,H); D.poly([(250,70),(930,120),(880,870),(180,800)],'#33241c'); D.poly([(236,52),(916,102),(866,850),(166,782)],'#ead7ac'); ecriture(D,(262,80),(890,126),(858,640),(200,576),15,'#3b2a22',5); ecriture(D,(250,90),(560,110),(556,170),(244,150),1,'#2b1c16',9)
    t=np.linspace(0,1,60); D.trait([(470+250*u+34*np.sin(u*26),712-22*u+40*np.cos(u*26)*(1-u*.5)) for u in t],'#2b1c16',4); D.trait([(450,760),(640,735),(760,752)],'#2b1c16',3)
    r=np.random.default_rng(1); D.poly([(330+(82+r.normal(0,6))*np.cos(a),690+(74+r.normal(0,6))*np.sin(a)) for a in np.linspace(0,2*np.pi,26)],'#8f2f1c'); D.rond(330,690,54,48,'#b8472a'); D.rond(330,690,42,37,'#9a3520'); D.trait([(312,668),(330,712),(350,668)],'#c9603f',6); D.rond(312,668,16,10,'#d37a55')
    for k in range(3): D.trait([(880-k*40,300+k*30),(1130,40+k*16)],'#d9ccae',6-k)
    D.trait([(800,420),(1120,60)],'#f0e6cc',7); [D.trait([(800+i*13,420-i*14.6),(800+i*13+46,420-i*14.6+26)],'#d8c9a4',6) for i in range(9,24)]; [D.trait([(800+i*13,420-i*14.6),(800+i*13-12,420-i*14.6-46)],'#f2e9d2',6) for i in range(9,24)]; D.trait([(786,436),(806,414)],'#1d1512',5)
    ap=lambda c:mel(c,hexa('#1a1210'),lisse(300,860,np.hypot(X-470,Y-360))*.6); sujet('f-acte-sujet.webp',D,None,200,lum='#ffe6b0',omb='#4a3628',g=42,apres=ap)
def livres():
    c=mel(np.broadcast_to(hexa('#3b4a4a'),(H,W,3)),hexa('#6e7a6c'),bruit(H,W,300,300,4,8)*.6); r=(X*.8-Y+60); c=mel(c,hexa('#f4dca8'),lisse(0,90,r)*(1-lisse(330,460,r))*.55+lisse(520,600,r)*(1-lisse(800,930,r))*.45); c=np.where((Y>690)[...,None],mel(bois('#4a3222','#7d5534',3),hexa('#f0cf94'),(lisse(150,300,X-Y*.2)*(1-lisse(700,1000,X)))*.35),c); plein('f-livres-fond.webp',c)
    D=Toile(W,H)
    for x,y,w,h,co,dos in((330,760,430,62,'#6b2f22','#8d4630'),(352,698,390,54,'#2f4a4a','#47696a'),(320,644,410,58,'#7c5a2c','#a17a40'),(372,586,340,44,'#3c3245','#5b4b66')): D.poly([(x,y),(x+w,y),(x+w,y-h),(x,y-h)],co); D.poly([(x+w*.86,y-6),(x+w-6,y-6),(x+w-6,y-h+6),(x+w*.86,y-h+6)],'#e6d3a8'); D.poly([(x,y),(x+16,y),(x+16,y-h),(x,y-h)],dos); D.trait([(x+60,y-3),(x+60,y-h+3)],dos,6); D.trait([(x+78,y-3),(x+78,y-h+3)],dos,3)
    D.poly([(300,548),(560,540),(560,470),(330,452)],'#efe0b8'); D.poly([(560,540),(806,548),(780,452),(560,470)],'#dcc797'); ecriture(D,(345,466),(548,478),(548,530),(325,536),4,'#4a382c',3); ecriture(D,(574,478),(766,464),(786,536),(574,530),4,'#4a382c',4)
    D.poly([(840,770),(1060,742),(1030,470),(820,496)],'#7a5636'); D.poly([(856,748),(1040,724),(1014,492),(840,514)],'#2c3538'); ecriture(D,(856,530),(1004,512),(1028,706),(870,728),4,'#d8dccf',12,.08)
    D.poly([(180,764),(262,764),(256,650),(186,650)],'#c8b48a'); [D.trait([(200+i*18,654),(186+i*26,500-i*8)],['#e9dfc4','#c9bb98','#8b6a42'][i],7) for i in range(3)]
    ap=lambda c:mel(c,hexa('#26201c'),lisse(500,980,np.hypot(X-620,Y-520))*.6); sujet('f-livres-sujet.webp',D,None,200,lum='#ffe9b8',omb='#33393a',g=19,apres=ap)
def soldat():
    b=Image.open('a-ciel.webp').convert('RGBA')
    for f,x,y,l in(('a-mer.webp',0,590,1900),('a-navire.webp',990,178,620)): i=Image.open(f).convert('RGBA'); i=i.resize((l,round(i.height*l/i.width)),Image.LANCZOS); b.alpha_composite(i,(x,y))
    b=b.convert('RGB').crop((640,190,1740,1015)).resize((W,H),Image.LANCZOS); c=np.asarray(b).astype(np.float32); c=mel(c,hexa('#2e4a55'),np.full((H,W),.22,np.float32)); sauver('f-soldat-fond.webp',c,None,60,900)
    F=Toile(W,H); n='#0c1519'; F.poly([(0,800),(1200,770),(1200,900),(0,900)],n); personne(F,300,812,560,'h',n); F.trait([(392,520),(372,150)],n,13); F.trait([(372,150),(366,60)],n,5); F.poly([(210,372),(300,362),(312,486),(222,498)],n); F.rond(256,352,62,20,n)
    for x,w,h in((980,110,92),(1085,90,140)): F.poly([(x,800),(x+w,800),(x+w-4,800-h),(x+4,800-h)],n)
    flou('f-soldat-devant.webp',F,3.5,680)
def port():
    yh=560; c=ciel(W,H,yh,300,430,[(0,'#54707a'),(.5,'#a3ab9d'),(.85,'#e2c698'),(1,'#e9b981')],('#566d73','#8b9390','#c4aa88','#eccb9a','#ffecc4'),('#ffedc2','#edb87c'),g=75,cl=(.40,.66))
    e=eau_de(W,H,yh,300,[(0,'#c8ab84'),(.2,'#8c9a8c'),(1,'#3f5d60')],('#2f4f55','#a9bbaa','#f0c493','#ffe9c6'),g=48); c=np.where((Y>=yh)[...,None],e,c); plein('f-port-fond.webp',c)
    D=Toile(W,H); r=np.random.default_rng(4); x=-20
    while x<1230:
        w=r.integers(74,112); h=r.integers(150,190); t=.35+.65*abs(x-600)/620; h=int(h*(.75+.45*t)); m=r.choice(['#e3cda0','#d8bf92','#ecd9b0']); b0=575+int(14*t); D.poly([(x,b0),(x+w,b0),(x+w,b0-h),(x,b0-h)],m); D.poly([(x-3,b0-h+3),(x+w+3,b0-h+3),(x+w-8,b0-h-36),(x+8,b0-h-36)],'#6f6a6c')
        for j in range(3): [D.poly([(a,b0-h+22+j*44),(a+12,b0-h+22+j*44),(a+12,b0-h+48+j*44),(a,b0-h+48+j*44)],'#6a5a4c') for a in(x+w*.14,x+w*.43,x+w*.72)]
        D.trait([(x,b0-50),(x+w,b0-50)],'#b99f74',3); x+=w
    for x,h in((180,420),(330,500),(560,380),(820,520),(1010,440)):
        D.poly([(x-96,640),(x+104,640),(x+84,690),(x-76,690)],'#3a2a24'); D.trait([(x-90,648),(x+98,648)],'#8a5a34',5)
        for dx,k in((-50,.82),(0,1),(54,.86)): D.trait([(x+dx,642),(x+dx,642-h*k)],'#4a3830',5); [D.trait([(x+dx-w_,642-h*k*v),(x+dx+w_,642-h*k*v)],'#4a3830',4) for w_,v in((34,.5),(26,.72),(17,.88))]
        D.trait([(x-96,640),(x,642-h),(x+110,640)],'#5a6464',1.5)
    sujet('f-port-sujet.webp',D,None,300,g=23,apres=lambda c:mel(c,hexa('#e8c898'),(1-lisse(380,640,Y))*.22))
    F=Toile(W,H); n='#14181a'; F.poly([(0,820),(1200,795),(1200,900),(0,900)],n); personne(F,170,838,330,'h',n,0,1,'sac'); personne(F,1060,826,310,'h',n,0,-1); personne(F,960,830,285,'f',n,0,1,1)
    for x in(330,408,370): F.rond(x,790-(60 if x==370 else 0),38,42,n)
    flou('f-port-devant.webp',F,3.8,680)
def desirade():
    yh=560; c=ciel(W,H,yh,880,300,[(0,'#3f7f8d'),(.5,'#8fbcb6'),(.85,'#dfe0bd'),(1,'#f0d9a6')],('#6d949a','#9db4ae','#d6cba9','#f4e6c2','#fff8e2'),('#fff6d8','#f3dca6'),g=82,cl=(.44,.70)); e=eau_de(W,H,yh,880,[(0,'#7fb5ae'),(.15,'#3f9297'),(.5,'#1f6f7c'),(1,'#12505f')],('#14596a','#9fd6ca','#f3e3b4','#fff7dc'),g=53)
    c=np.where((Y>=yh)[...,None],e,c); cr=np.interp(X[0],[0,120,210,260,700,900,960,1060,1200],[yh,yh-6,yh-74,yh-88,yh-96,yh-90,yh-52,yh-12,yh])+(bruit(H,W,60,2000,4,5)[0]-.5)*12; m=(Y>cr[None,:])&(Y<yh); n=bruit(H,W,50,70,4,9); c=np.where(m[...,None],mel(mel(np.broadcast_to(hexa('#6f8a62'),c.shape),hexa('#c9b789'),n),hexa('#a7c0b4'),np.full((H,W),.25,np.float32)),c); plein('f-desirade-fond.webp',c)
    F=Toile(W,H); n='#10201f'; F.poly([(x,812+16*np.sin(x/120)) for x in range(0,1201,20)]+[(1200,900),(0,900)],n); personne(F,440,838,430,'h',n,0,1,'sac'); personne(F,600,842,412,'h',n,0,-1,'canne'); palmier(F,1150,850,760,-90,n,n,n,n=14,L=300,ep=1.8); flou('f-desirade-devant.webp',F,3.8,680)
def croix():
    yh=600; c=ciel(W,H,yh,420,540,[(0,'#2f4653'),(.45,'#6d7f80'),(.8,'#d3ab82'),(1,'#e59f68')],('#374b55','#637175','#a98a78','#e0ab7c','#fbdcae'),('#ffe2b0','#e9a46a'),g=97,cl=(.38,.64)); e=eau_de(W,H,yh,420,[(0,'#c48d68'),(.15,'#6f7f80'),(1,'#1f3f4b')],('#1d3a46','#8fa8a2','#f0b47c','#ffe3b4'),g=57); plein('f-croix-fond.webp',np.where((Y>=yh)[...,None],e,c))
    F=Toile(W,H); n='#0f171a'; F.poly([(x,742+34*np.sin(x/260+2.4)) for x in range(0,1201,20)]+[(1200,900),(0,900)],n); F.trait([(780,790),(770,330)],n,24); F.trait([(660,452),(884,440)],n,22)
    for x,y,h in((300,770,150),(1020,752,120)): F.trait([(x,y),(x-4,y-h)],n,12); F.trait([(x-36,y-h*.72),(x+32,y-h*.75)],n,11)
    for _ in range(300): x=R.uniform(0,1200); y=768+34*np.sin(x/260+2.4); l=R.uniform(24,90); F.trait([(x,y),(x+l*.2,y-l*.6),(x+l*.5,y-l)],n,3)
    flou('f-croix-devant.webp',F,3,680)
def venise():
    yh=590; c=ciel(W,H,yh,820,470,[(0,'#5e7f92'),(.5,'#b9b6a4'),(.85,'#f0c892'),(1,'#f2b27a')],('#6d8490','#a09c98','#d8b28e','#f4d0a0','#fff0cc'),('#fff0c8','#f2b878'),g=61,cl=(.42,.68)); e=eau_de(W,H,yh,820,[(0,'#dcb088'),(.2,'#8fa49c'),(1,'#33616a')],('#2f5c66','#b3c9bb','#f8cc94','#fff0cc'),g=43); plein('f-venise-fond.webp',np.where((Y>=yh)[...,None],e,c))
    D=Toile(W,H); b=600
    for x,w,h,m in((-10,120,120,'#d9a884'),(100,90,150,'#e6c49a'),(186,110,110,'#c98f6e'),(690,130,120,'#e3bf94'),(815,96,150,'#d3a07c'),(905,140,112,'#ead0a4'),(1040,170,140,'#cf9c78')):
        D.poly([(x,b),(x+w,b),(x+w,b-h),(x,b-h)],m); D.poly([(x-4,b-h+2),(x+w+4,b-h+2),(x+w-12,b-h-22),(x+12,b-h-22)],'#9a5a44')
        for a in np.arange(x+14,x+w-14,26): D.poly([(a,b-h+70),(a,b-h+40),(a+6,b-h+30),(a+12,b-h+40),(a+12,b-h+70)],'#6b5148')
    D.poly([(330,b),(394,b),(394,250),(330,250)],'#b8694c'); D.poly([(324,252),(400,252),(400,196),(324,196)],'#ead8b2'); [D.poly([(a,246),(a+13,246),(a+13,210),(a,210)],'#6b5148') for a in(334,356,378)]; D.poly([(322,196),(402,196),(362,92)],'#6f8f84'); D.trait([(362,94),(362,66)],'#caa253',5)
    D.poly([(430,b),(690,b),(690,b-128),(430,b-128)],'#ecd9b4'); [D.rond(x,b-132,r,r*.95,'#8fa39a') for x,r in((476,34),(560,54),(646,34))]; [D.trait([(x,b-132-r),(x,b-160-r)],'#caa253',4) for x,r in((476,30),(560,50),(646,30))]; [D.poly([(a,b),(a,b-56),(a+16,b-76),(a+32,b-56),(a+32,b)],'#8a6a58') for a in range(446,680,46)]
    sujet('f-venise-sujet.webp',D,None,820,g=67,apres=lambda c:mel(c,hexa('#f4cf9c'),np.full((H,W),.14,np.float32)))
    F=Toile(W,H); n='#141c22'; F.poly([(300,760),(352,800),(820,806),(930,748),(968,690),(946,752),(860,842),(400,846)],n); F.trait([(300,762),(262,700),(274,676)],n,9); personne(F,780,806,250,'h',n); F.trait([(846,640),(980,880)],n,6); F.poly([(480,804),(486,744),(600,740),(612,804)],n); [F.trait([(x,900),(x+6,470)],n,13) for x in(80,140,1120)]; flou('f-venise-devant.webp',F,3.4,680)
def auvergne():
    yh=560; c=ciel(W,H,yh,260,330,[(0,'#4f7180'),(.5,'#9eb0a4'),(1,'#ecd6a6')],('#65808a','#94a39c','#cdbf9f','#f1dfb8','#fff5d8'),('#fff1cb','#f0d196'),g=31,cl=(.42,.68))
    for k,(P,co,cb) in enumerate((([(0,470),(150,430),(330,330),(420,262),(500,300),(640,420),(820,400),(930,330),(1010,352),(1200,450)],'#7f97a0','#d8cbaa'),([(0,520),(200,480),(360,500),(560,470),(700,440),(790,408),(880,430),(1040,500),(1200,490)],'#5d7f6e','#c3be90'),([(0,600),(300,570),(620,610),(900,566),(1200,600)],'#6d8448','#b9ad62'))):
        cr=np.interp(X[0],*zip(*P))+(bruit(H,W,70,2000,4,90+k)[0]-.5)*16; n=bruit(H,W,60,50,4,50+k); c=np.where((Y>cr[None,:])[...,None],mel(np.broadcast_to(hexa(co),c.shape),hexa(cb),lisse(0,150,Y-cr[None,:])*.6+(n-.5)*.5),c)
    plein('f-auvergne-fond.webp',c)
    D=Toile(W,H); r=np.random.default_rng(8); D.poly([(0,690),(400,668),(800,684),(1200,662),(1200,900),(0,900)],'#8a8a4c')
    for x,y,w,h in((560,700,110,58),(676,696,84,70),(470,704,92,50),(780,704,120,54)): D.poly([(x,y),(x+w,y),(x+w,y-h),(x,y-h)],'#6d6a66'); D.poly([(x-7,y-h+3),(x+w+7,y-h+3),(x+w-16,y-h-44),(x+16,y-h-44)],'#8a4f3a'); [D.poly([(a,y-h*.3),(a+11,y-h*.3),(a+11,y-h*.7),(a,y-h*.7)],'#2f2c2b') for a in(x+w*.25,x+w*.62)]
    D.poly([(640,700),(700,700),(700,520),(640,520)],'#5f5c5a'); D.poly([(630,524),(710,524),(670,430)],'#4a4a4e'); [D.poly([(a,580),(a+10,580),(a+10,546),(a,546)],'#26262a') for a in(652,676)]
    for x in list(range(20,460,60))+list(range(920,1200,56)): D.rond(x+r.normal(0,10),690+r.normal(0,8),r.uniform(28,46),r.uniform(28,50),r.choice(['#4f6a3c','#667a40','#7f8442']))
    sujet('f-auvergne-sujet.webp',D,None,260,g=71,apres=lambda c:mel(c,hexa('#3c3f26'),lisse(740,900,Y)*.5)); F=Toile(W,H); n='#151a14'; F.poly([(x,842+10*np.sin(x/90)) for x in range(0,1201,20)]+[(1200,900),(0,900)],n); personne(F,290,866,420,'h',n,0,1,'canne'); F.poly([(200,690),(262,690),(266,742),(196,742)],n); F.trait([(206,690),(218,668),(244,668),(256,690)],n,6); [feuille(F,x,y,R.uniform(26,54),R.uniform(0,6),n) for x,y in zip(R.normal(1120,70,46),R.uniform(560,900,46))]; flou('f-auvergne-devant.webp',F,3.8,680)
def newlondon():
    yh=590; c=ciel(W,H,yh,900,420,[(0,'#5a7488'),(.5,'#a6b4b6'),(.9,'#e6dcc4'),(1,'#ecd2a8')],('#6a7f8c','#98a4a8','#c9c3b4','#eee2c8','#fffaea'),('#fff7e0','#eed9ae'),g=14,cl=(.38,.64)); e=eau_de(W,H,yh,900,[(0,'#b5bdb2'),(.2,'#6c8f9a'),(1,'#264e62')],('#234a5c','#a9c3c6','#f0dfb8','#fffaea'),g=46); plein('f-newlondon-fond.webp',np.where((Y>=yh)[...,None],e,c))
    D=Toile(W,H); r=np.random.default_rng(3); D.poly([(0,560),(200,520),(420,546),(640,570),(760,606),(0,620)],'#6c7d58')
    for x,y,w,h,m,t in((40,606,90,64,'#a8563f','#5a5552'),(150,604,76,84,'#e8dfc8','#6a5f58'),(236,606,100,60,'#8c9aa0','#514c4a'),(350,608,80,78,'#c98f58','#5a5552'),(446,610,104,58,'#ece4d0','#6a5f58')): D.poly([(x,y),(x+w,y),(x+w,y-h),(x,y-h)],m); D.poly([(x-5,y-h+2),(x+w+5,y-h+2),(x+w/2,y-h-44)],t); [D.poly([(a,y-h*.35),(a+12,y-h*.35),(a+12,y-h*.75),(a,y-h*.75)],'#3a3a3c') for a in(x+w*.2,x+w*.62)]
    D.poly([(270,560),(318,560),(318,420),(270,420)],'#f0ead8'); D.poly([(264,424),(324,424),(294,290)],'#7a858a'); D.trait([(560,618),(900,640)],'#6a5140',12); [D.trait([(x,620+(x-560)*.065),(x,690)],'#5a4436',8) for x in range(580,900,50)]
    for x,h in((690,330),(1000,400)): D.poly([(x-110,648),(x+130,640),(x+96,700),(x-84,702)],'#33414a'); D.trait([(x-106,656),(x+124,648)],'#d9cba8',5); [D.trait([(x+dx,650),(x+dx,650-h*k)],'#54463c',6) for dx,k in((-44,1),(48,.9))]; D.poly([(x-40,650-h*.9),(x-40,610),(x+40,600),(x+24,650-h*.66)],'#efe6cf'); D.poly([(x+52,650-h*.8),(x+52,604),(x+124,596),(x+104,650-h*.55)],'#dccfb0')
    sujet('f-newlondon-sujet.webp',D,None,900,g=27,apres=lambda c:mel(c,hexa('#e6dcc4'),np.full((H,W),.12,np.float32))); F=Toile(W,H); n='#131a20'; F.poly([(0,836),(1200,812),(1200,900),(0,900)],n); personne(F,860,842,400,'h',n,0,-1,'sac'); [F.rond(x,y,40,44,n) for x,y in((200,800),(286,800),(243,732))]; flou('f-newlondon-devant.webp',F,3.8,680)
def paysans(F,n):
    """Années 1860 : chapeau de paille, chemise et pantalon ; madras noué, panier"""
    def q(x,y,k,P): return [(x+a*k,y-b*k) for a,b in P]
    x,y,k=330,905,3.8; F.poly(q(x,y,k,[(-4,86),(4,86),(6,82),(15,78),(19,60),(19,44),(14,43),(13,58),(11,62),(10,44),(-10,44),(-11,62),(-14,56),(-15,42),(-20,44),(-19,62),(-15,78),(-6,82)]),n); F.poly(q(x,y,k,[(-10,46),(10,46),(11,2),(2,2),(0,36),(-3,2),(-12,2)]),n); F.rond(x,y-90*k,4.8*k,5.6*k,n); F.rond(x,y-94*k,15*k,2.6*k,n); F.poly(q(x,y,k,[(-7,94),(7,94),(5.5,102),(-5.5,102)]),n); F.trait(q(x,y,k,[(18,44),(24,112)]),n,2*k); F.poly(q(x,y,k,[(20,110),(34,104),(33,114),(25,118)]),n)
    x,k=478,3.5; personne(F,x,y,350,'f',n,0,1,1); F.poly(q(x,y,k,[(-8,93),(-5,101),(1,99),(5,104),(9,93),(0,90)]),n)
def terre():
    yh=520; c=ciel(W,H,yh,860,400,[(0,'#5f8f96'),(.5,'#b5c4a8'),(1,'#f4d596')],('#7d9a98','#a9b0a0','#dcc49c','#f6ddb0','#fff6da'),('#fff2c4','#f4cd88'),g=67,cl=(.44,.70))
    for k,(P,co,cb) in enumerate((([(0,470),(260,420),(520,452),(760,400),(1000,430),(1200,390)],'#7fa08c','#d8cf9c'),([(0,540),(300,510),(640,536),(1200,500)],'#5f8a52','#b8b466'))):
        cr=np.interp(X[0],*zip(*P))+(bruit(H,W,70,2000,4,20+k)[0]-.5)*22; n=bruit(H,W,60,50,4,30+k); c=np.where((Y>cr[None,:])[...,None],mel(np.broadcast_to(hexa(co),c.shape),hexa(cb),lisse(0,160,Y-cr[None,:])*.6+(n-.5)*.5),c)
    plein('f-terre-fond.webp',c); D=Toile(W,H); r=np.random.default_rng(14); D.poly([(0,660),(600,642),(1200,664),(1200,900),(0,900)],'#8f8a48'); palmier(D,960,680,420,40,'#3e5c42','#8c9a58','#6b5642'); palmier(D,180,676,340,-30,'#3e5c42','#8c9a58','#6b5642')
    D.poly([(440,690),(760,690),(760,540),(440,540)],'#a9805a'); [D.trait([(x,690),(x,540)],'#8a6444',3) for x in range(456,760,22)]; D.poly([(404,556),(796,556),(706,430),(494,430)],'#c2a060'); [D.trait([(494+(x-404)*.541,430),(x,556)],'#a5834a',3) for x in range(410,796,16)]; D.poly([(560,690),(628,690),(628,572),(560,572)],'#4a3426'); D.poly([(672,630),(722,630),(722,584),(672,584)],'#4a3426')
    for l in range(6):
        y=730+l*32
        for x in range(30,1180,int(36+l*5)): s=9+l*2.6; [D.trait([(x+r.normal(0,3),y),(x+np.cos(a)*s*1.4,y-abs(np.sin(a))*s*1.8)],r.choice(['#4f7038','#6f8f42','#8aa050']),4) for a in np.linspace(.4,2.7,5)]
    sujet('f-terre-sujet.webp',D,np.where(Y>700,.2,1.3).astype(np.float32),860,g=33); F=Toile(W,H); n='#161c12'; paysans(F,n); [feuille(F,x,y,R.uniform(30,64),R.uniform(0,6),n) for x,y in zip(R.normal(1130,80,40),R.uniform(640,900,40))]; flou('f-terre-devant.webp',F,3.8,680)
TOUTES='registre manque acte livres soldat port desirade croix venise auvergne newlondon terre'.split()
if __name__=='__main__':
    for f in sys.argv[1:] or TOUTES: globals()[f]()
