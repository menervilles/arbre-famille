from decors import *
n='#12181a'
def ile(S,y,x0,x1,h,a='#7f9a80',b='#cdbf8c'):
    u=np.clip((S.X-x0)/(x1-x0),0,1); cr=y-h*np.clip(np.minimum(u*9,(1-u)*5),0,1)*(.86+.14*np.sin(u*9))+(bruit(S.H,S.W,70,2000,4,S.g)[0]-.5)*10; S.c=np.where(((S.Y>cr)&(S.Y<y)&(u>0)&(u<1))[...,None],mel(np.broadcast_to(hexa(a),S.c.shape),hexa(b),lisse(0,h*1.1,S.Y-cr)*.75),S.c)
def ouv():
    S=Scene('ouv','jour',(.64,.40),.60,31,1900,1180,eau=True); ile(S,715,700,1960,170); D=S.D; eglise(D,1230,716,.42,fl=.7); [maison(D,x,718,52,24,18,'#eadcb4','#9a5f42',1,False) for x in(1130,1330,1400,1480)]; [palmier(D,x,720,h,-14,'#4b6a41','#8f9a58','#6b5642') for x,h in((1180,120),(1375,104),(1540,130),(1610,96))]; barque(D,930,850,190,voile='#f3e2b8'); barque(D,1560,800,110,voile='#ecd8a8',sens=-1)
    F=S.F; terre(F,S,1075); [gens(F,x,1085,h,st,S.n,s,o) for x,h,st,s,o in((1000,330,'h',1,'canne'),(1100,305,'f',1,None),(1190,315,'f',1,1),(1300,330,'h',-1,None),(1215,170,'fille',1,None))]; palmier(F,1800,1200,900,-130,S.n,S.n,S.n); branches(F,S,'d',30,(.7,1.)); herbes(F,S,1090,200); S.rendre(larg=1500,flou_=2.2)
def chef():
    S=Scene('chef','aube',(.34,.52),.52,32,eau=True); ile(S,470,300,1300,80,'#8b8f96','#e0b090'); D=S.D; barque(D,690,640,470,voile='#eed3ae'); [gens(D,x,628,h,st,'#2c2522') for x,h,st in((520,150,'h'),(600,140,'f'),(740,120,'garcon'),(800,100,'fille'),(860,145,'h'))]
    F=S.F; terre(F,S,852,7); gens(F,300,862,350,'h',n); rochers(S,880,0); branches(F,S,'g',36,(.55,1.)); S.rendre(flou_=2)
def commandant():
    S=Scene('commandant','or',(.62,.44),.56,33,eau=True); S.navire(820,560,150); D=S.D; D.poly([(0,690),(560,670),(640,720),(1200,735),(1200,900),(0,900)],'#a8946c'); D.poly([(0,690),(560,670),(640,720),(1200,735),(1200,752),(600,742),(540,694),(0,712)],'#cdb98a'); [(D.poly([(x,700),(x+150,676),(x+154,700),(x+6,728)],'#2c3030'),D.rond(x+34,734,26,26,'#4a3628')) for x in(690,930)]
    F=S.F; terre(F,S,856,4); gens(F,480,866,440,'h',n,1,'canne'); S.rendre(flou_=1.5)
def exile():
    S=Scene('exile','gris',(.60,.40),.54,34,eau=True); S.relief([(0,900),(840,900),(841,486),(930,420),(1060,395),(1200,380)],'#6f7b78','#aaa994'); S.eau(486); D=S.D; D.poly([(0,760),(300,730),(640,742),(900,700),(1200,660),(1200,900),(0,900)],'#8d8672'); [D.rond(S.r.uniform(0,1200),S.r.uniform(765,900),S.r.uniform(8,26),S.r.uniform(6,15),S.r.choice(['#a29a84','#756e5e','#b6ad96'])) for _ in range(190)]; case_(D,930,700,150,76,58,'#7e6a52','#9c8a64')
    F=S.F; gens(F,560,850,330,'h',n); F.poly([(480,850),(660,846),(680,868),(460,872)],n); F.trait([(0,880),(1200,872)],n,20); S.rendre(flou_=1.4)
def chapelle():
    S=Scene('chapelle','aube',(.72,.5),.60,35,eau=True); D=S.D; D.poly([(0,640),(400,600),(800,606),(1200,650),(1200,900),(0,900)],'#8d8a58'); chemin(D,604,690,26,520,900,150,'#d9bd90'); rect(D,430,480,350,215,'#f0e2bf'); rect(D,720,480,60,215,'#c0ab84'); D.poly([(405,486),(805,486),(605,330)],'#8f5b40'); rect(D,565,560,80,135,'#5a4030'); D.rond(605,442,24,24,'#5a4a40'); rect(D,585,262,42,80,'#f0e2bf'); D.poly([(575,266),(637,266),(606,214)],'#8f5b40'); D.trait([(606,216),(606,170)],'#4a3c36',6); D.trait([(590,188),(622,188)],'#4a3c36',6); palmier(D,930,700,430,40,'#4b6a41','#a59d5c','#6b5642'); palmier(D,270,710,340,-40,'#4b6a41','#a59d5c','#6b5642')
    F=S.F; branches(F,S,'g',40,(.6,1.)); branches(F,S,'d',40,(.6,1.)); S.rendre()
def soeurs():
    S=Scene('soeurs','or',(.50,.42),.58,36,eau=True); D=S.D; D.poly([(0,650),(500,610),(1200,640),(1200,900),(0,900)],'#9a9058'); chemin(D,600,640,30,600,900,300,'#dcc092'); eglise(D,560,640,.7,fl=.7); [palmier(D,x,660,h,b,'#4b6a41','#a59d5c','#6b5642') for x,h,b in((250,340,-40),(330,270,30),(930,300,40),(1030,380,-40))]
    F=S.F; terre(F,S,850,5); [(gens(F,x-46,858,300,'haut',n,-1),gens(F,x+46,858,280,'f',n)) for x in(280,600,920)]; S.rendre(flou_=1.2)
def coton_():
    S=Scene('coton','or',(.34,.44),.52,37,eau=True); D=S.D; D.poly([(0,520),(600,500),(1200,530),(1200,900),(0,900)],'#8f8450'); maison(D,830,540,190,80,60,'#eee0ba','#8f5b40',3); palmier(D,1090,560,300,-30,'#4b6a41','#a59d5c','#6b5642'); coton(S,590,850); [gens(D,x,y,h,st,'#2a2420',s,o) for x,y,h,st,s,o in((300,690,150,'foul',1,1),(480,720,170,'foul',-1,1),(690,680,145,'paille',1,None))]
    F=S.F; gens(F,560,905,330,'foul',n,1,1); gens(F,860,910,330,'paille',n,-1); S.rendre(flou_=1.6)
lancer(globals())
