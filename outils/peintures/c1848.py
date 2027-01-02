from decors import *
from c1794 import foule
n='#12181a'
def ouv():
    S=Scene('ouv','aube',(.68,.50),.60,51,1900,1180); S.relief([(0,600),(500,540),(900,420),(1000,390),(1120,440),(1500,520),(1900,500)],'#8794a0','#e9bb98',22); D=S.D; sol(S,770,'#9b8f58',0,None,90); moulin(D,760,880,.9); sucrerie(D,850,876,.95); canne(S,880,1090)
    F=S.F; terre(F,S,1080,9,120); [gens(F,x,1092,h,st,S.n,s,o) for x,h,st,s,o in((1000,300,'vieille',1,None),(1090,345,'paille',1,None),(1180,322,'madras',1,'bebe'),(1265,195,'garcon',1,None),(1330,165,'garcon',1,None),(1410,318,'madras',-1,'bebe'),(1500,345,'paille',-1,None),(1590,318,'madras',1,None))]; branches(F,S,'d',26,(.66,1.)); herbes(F,S,1100,160); S.rendre(larg=1500,flou_=2)
def nouvelle():
    S=Scene('nouvelle','or',(.50,.40),.58,52); S.relief([(0,470),(400,380),(640,330),(820,400),(1200,470)],'#7d9490','#e2c79a'); D=S.D; sol(S,610,'#b5985e',0,None,40); [case_(D,x,700,w,w*.56,w*.42) for x,w in((60,180),(290,140),(820,150),(1010,190))]; palmier(D,720,690,380,40,'#4b6a41','#a59d5c','#6b5642')
    F=S.F; r=np.random.default_rng(8)
    for x,st,h in((60,'madras',300),(150,'paille',325),(245,'madras',295),(330,'garcon',185),(420,'paille',330),(520,'madras',305),(620,'vieille',290),(715,'paille',335),(800,'fille',190),(885,'madras',300),(985,'paille',325),(1075,'madras',300),(1160,'paille',320)):
        y=874+r.uniform(-8,10); gens(F,x,y,h,st,n,r.choice([-1,1])); (x in(150,245,420,520,715,885,985,330,1160)) and bras(F,x,y,h,n,r.choice([-1,1]),x not in(245,985))
    terre(F,S,878,3); S.rendre(flou_=1.3)
def huit():
    S=Scene('huit','soir',(.46,.52),.60,53); S.relief([(0,500),(400,430),(700,460),(1200,420)],'#67525f','#c27d5d'); D=S.D; sol(S,600,'#6d5340',0); canne(S,620,790,('#7d7a46','#9d8a4a','#5f5d3c','#b39a58')); F=S.F; terre(F,S,852,5); gens(F,560,862,255,'fille',S.n); canne(S,850,905,(S.n,),.7,F); S.rendre(flou_=1.2)
def mairie():
    S=Scene('mairie','or',g=54); mur(S,'#5b5140','#9a845c',.70); D=S.D; rect(D,470,90,250,300,'#f7e2b0'); [rect(D,470+a,90,14,300,'#5a4030') for a in(0,118,236)]; [rect(D,470,90+a,250,14,'#5a4030') for a in(0,143,286)]; gens(D,600,800,440,'garcon','#33291f'); rect(D,330,600,560,34,'#7a5334'); rect(D,350,634,40,160,'#5e3f28'); rect(D,830,634,40,160,'#5e3f28'); D.poly([(470,596),(600,560),(600,598)],'#efe0b8'); D.poly([(600,560),(742,596),(600,598)],'#e0cda0'); plume(D,790,596,60,-150)
    F=S.F; [gens(F,x,930,h,st,n,s,o) for x,h,st,s,o in((240,470,'paille',1,None),(390,440,'madras',1,'bebe'),(545,430,'vieille',1,None),(820,440,'madras',-1,'bebe'),(960,470,'paille',-1,None),(1080,430,'madras',1,None))]; gens(F,690,930,250,'garcon',n); gens(F,300,935,215,'garcon',n); S.rendre(flou_=1.5)
def doyon():
    S=Scene('doyon','jour',(.66,.34),.56,55); S.relief([(0,430),(300,330),(480,270),(620,330),(1200,440)],'#73998f','#cfd2a6').relief([(0,520),(700,480),(1200,520)],'#5f8a52','#b2b46a'); D=S.D; sol(S,590,'#988f50',0,None,60); maison(D,480,600,250,100,76,'#f0e3c0','#8f5b40',4,True,'#5b4a40',1); [case_(D,x,730,120,68,52) for x in(70,240,800,970)]; chemin(D,605,604,14,600,900,120,'#d0b684'); fumee(S,905,560,.5); canne(S,770,890); F=S.F; branches(F,S,'d',34,(.6,1.)); branches(F,S,'g',24,(.68,1.)); S.rendre()
def mai():
    S=Scene('mai','nuit',(.24,.24),.56,56); S.lune=30; S.relief([(0,470),(500,410),(1200,440)],'#11293a','#22485a'); D=S.D; sol(S,620,'#243f45',0,None,40,('#2e4f4f','#1b343a')); case_(D,520,760,400,210,160,'#4f4a42','#5f6354'); S.fen(672,596,80,164); F=S.F; gens(F,470,850,290,'madras',S.n); terre(F,S,846,4); branches(F,S,'d',30,(.5,1.)); S.rendre(flou_=1.3)
def natendal():
    S=Scene('natendal','or',(.54,.40),.58,57); D=S.D; sol(S,640,'#c5ab7a',0); x=-30
    for i,(w,h) in enumerate(((190,300),(170,250),(150,210),(120,170),(90,130))): maison(D,x,660+110-i*22,w,h,56-i*6,('#ecdcb4','#dfc08e','#e9d3a6','#d8b98a','#e6d4ae')[i],'#8f5b40',2,True,'#5b5a50',2); D.trait([(x,770-i*22-h*.5),(x+w,770-i*22-h*.5)],'#7a6248',6); x+=w-6
    x=1230
    for i,(w,h) in enumerate(((200,310),(170,260),(150,210),(120,170),(80,130))): x-=w-6; maison(D,x,660+110-i*22,w,h,56-i*6,('#e3c792','#eadbb4','#d9bb8c','#e9d6ac','#dcc49a')[i],'#8a5238',2,True,'#5b5a50',2); D.trait([(x,770-i*22-h*.5),(x+w,770-i*22-h*.5)],'#7a6248',6)
    F=S.F; terre(F,S,864,3); [gens(F,x,872,h,st,n,s) for x,h,st,s in((470,345,'madras',1),(575,335,'madras',-1),(672,330,'madras',1),(765,300,'garcon',1),(842,210,'fille',1))]; S.rendre(flou_=1.3)
def ruines():
    S=Scene('ruines','orage',(.56,.46),.58,58); D=S.D; sol(S,620,'#6e6654',0); r=S.r
    for x,w,h in((40,170,210),(260,130,130),(450,190,250),(760,150,160),(960,200,230)): D.poly([(x,700),(x,700-h),(x+w*.2,700-h*.8),(x+w*.35,700-h*1.02),(x+w*.55,700-h*.5),(x+w*.8,700-h*.66),(x+w,700-h*.3),(x+w,700)],'#a3937a'); rect(D,x+w*.2,700-h*.42,w*.16,h*.3,'#3b362e')
    for _ in range(120): a,b=r.uniform(0,1200),r.uniform(690,860); D.poly([(a,b),(a+r.uniform(14,50),b-r.uniform(4,22)),(a+r.uniform(30,70),b+8)],r.choice(['#8d7f68','#6c6150','#b0a084']))
    fumee(S,360,560,2); fumee(S,900,540,2.2); S.rendre(devant=False)
def fenetre():
    S=Scene('fenetre','nuit',(.24,.2),.62,59); D=S.D; rect(D,200,120,800,790,'#6c6250'); D.poly([(150,130),(1050,130),(960,20),(240,20)],'#3f3a38'); S.fen(500,330,200,260); rect(D,592,330,16,260,'#4a382c'); rect(D,500,450,200,12,'#4a382c'); [rect(D,a,320,86,280,'#16282b') for a in(406,708)]; [D.trait([(a+8,y),(a+78,y)],'#33504f',5) for a in(406,708) for y in range(338,590,20)]; S.rendre(devant=False)
def mornette():
    S=Scene('mornette','gris',(.60,.40),.54,60,eau=True); D=S.D; D.poly([(0,620),(500,590),(1200,640),(1200,900),(0,900)],'#8f8b64'); chemin(D,760,612,14,560,900,150,'#c3b28a'); case_(D,820,650,150,82,62); [D.trait([(x,700),(x+20,640)],'#6f6a48',4) for x in range(40,400,26)]; F=S.F; terre(F,S,856,4); gens(F,540,866,330,'vieille',n); S.rendre(flou_=1.3)
def habitation():
    S=Scene('habitation','or',(.34,.42),.56,61,eau=True); D=S.D; D.poly([(0,600),(700,570),(1200,600),(1200,900),(0,900)],'#9a8c50'); maison(D,620,640,300,130,90,'#eee0ba','#8f5b40',4); [case_(D,x,y,84,48,36) for x,y in((200,650),(330,636),(90,670))]; coton(S,700,880); palmier(D,1020,650,380,-30,'#4b6a41','#a59d5c','#6b5642'); S.rendre(devant=False)
def monrepos():
    S=Scene('monrepos','or',(.36,.44),.60,62); S.relief([(0,500),(500,440),(900,480),(1200,430)],'#7d9490','#e2c79a'); D=S.D; sol(S,620,'#a39350',0,None,90); case_(D,640,740,250,130,100); arbre(D,960,760,520); [D.rond(S.r.uniform(520,660),S.r.uniform(742,770),9,8,S.r.choice(['#c9583a','#e0a34a','#6a8045'])) for _ in range(26)]; F=S.F; terre(F,S,858,4); gens(F,520,866,310,'vieille',n); herbes(F,S,870,130,(20,60)); S.rendre(flou_=1.3)
def naissance():
    S=Scene('naissance','aube',(.52,.52),.60,63); S.relief([(0,510),(400,450),(700,400),(1200,480)],'#8794a0','#eec0a0'); D=S.D; sol(S,620,'#a8965c',0,None,60); chemin(D,620,630,16,600,900,210,'#dcc095'); eglise(D,700,640,.62,fl=.6); [maison(D,x,646,80,44,30) for x in(480,890,1000)]; [palmier(D,x,700,h,b,'#4b6a41','#a59d5c','#6b5642') for x,h,b in((240,420,-40),(1080,400,40))]; F=S.F; gens(F,600,868,360,'paille',n,1,'bebe'); terre(F,S,864,4); S.rendre(flou_=1.2)
if __name__=='__main__': lancer(globals())
