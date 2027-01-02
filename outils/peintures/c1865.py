from decors import *
n='#12181a'
def ouv():
    S=Scene('ouv','soir',(.60,.50),.60,71,1900,1180,eau=True); S.relief([(0,900),(1100,900),(1101,664),(1240,610),(1500,590),(1900,560)],'#5b4a58','#a8695a'); S.eau(790); D=S.D; barque(D,1010,880,330,'#241a1c',voile='#d9a67e'); gens(D,905,868,120,'paille','#1d1518'); gens(D,1090,868,118,'paille','#1d1518',-1,'rame'); [case_(D,x,800,84,46,36,'#6e4c40','#8d6a48') for x in(1400,1530,1650)]
    F=S.F; F.poly([(0,1120),(700,1100),(1300,1050),(1900,1010),(1900,1180),(0,1180)],S.n); [gens(F,x,1106-(x-700)*.08,h,st,S.n,s) for x,h,st,s in((1290,330,'paille',-1),(1390,305,'madras',-1),(1470,170,'garcon',-1))]; palmier(F,1780,1120,850,-130,S.n,S.n,S.n); branches(F,S,'d',24,(.75,1.)); S.rendre(larg=1500,flou_=2)
def souffleur():
    S=Scene('souffleur','nuit',(.74,.20),.52,72,eau=True); S.lune=26; D=S.D; D.poly([(0,600),(500,570),(1200,620),(1200,900),(0,900)],'#243d42'); [case_(D,x,y,w,w*.56,w*.42,'#4c463f','#5c6050') for x,y,w in((90,690,170),(330,650,120),(800,670,150),(990,720,200))]; case_(D,500,780,260,146,110,'#4f4a42','#62664f'); S.fen(600,668,50,112); [palmier(D,x,y,h,b,'#1d3a3a','#35565a','#26343a') for x,y,h,b in((290,690,380,-40),(960,690,420,50))]
    F=S.F; branches(F,S,'g',36,(.6,1.)); terre(F,S,872,5); S.rendre(flou_=2)
def tombes():
    S=Scene('tombes','soir',(.50,.52),.56,73,eau=True); F=S.F; F.poly([(0,820),(400,770),(700,756),(1200,810),(1200,900),(0,900)],S.n); croix(F,430,790,250,S.n); croix(F,600,770,150,S.n); croix(F,755,780,220,S.n); herbes(F,S,830,90,(20,60)); S.rendre(flou_=1.5)
def fuite():
    S=Scene('fuite','orage',(.36,.46),.58,74,eau=True); S.relief([(0,900),(560,900),(561,500),(760,380),(960,330),(1200,350)],'#4b5d55','#8b8b6c'); S.eau(522); D=S.D; D.poly([(0,690),(500,640),(1200,560),(1200,900),(0,900)],'#5f6248'); D.poly([(0,860),(500,760),(1200,640),(1200,690),(540,840),(200,900),(0,900)],'#a19470')
    F=S.F; [gens(F,x,870-(x-200)*.19,h,st,S.n,1,o) for x,h,st,o in((230,330,'paille','valise'),(360,300,'madras','ballot'),(470,180,'fille',None),(560,285,'madras','bebe'),(700,250,'paille','ballot'),(820,220,'madras',None),(930,190,'paille',None))]; terre(F,S,880,3); S.rendre(flou_=1.3)
def elise():
    S=Scene('elise','gris',(.56,.42),.58,75); D=S.D; sol(S,600,'#85835f',0,None,60); chemin(D,600,606,14,600,900,230,'#c0b08a'); [case_(D,x,y,w,w*.56,w*.42,'#806a52','#9c8a64') for x,y,w in((110,720,190),(360,660,110),(760,666,120),(930,730,200))]; F=S.F; gens(F,440,868,350,'haut',n,1,'canne'); gens(F,595,868,330,'soeur',n); gens(F,745,868,345,'gend',n); terre(F,S,864,3); S.rendre(flou_=1.3)
def filets():
    S=Scene('filets','aube',(.40,.50),.54,76,eau=True); D=S.D; D.poly([(0,740),(500,700),(1200,730),(1200,900),(0,900)],'#c0a47c'); barque(D,620,800,520,'#4a3328',lis='#d09a5e'); D.trait([(520,770),(980,640)],'#7a5a40',9); [D.trait([(900+i*26,500),(880+i*30,800)],'#4c5a5c',2.5) for i in range(10)]; [D.trait([(890,520+i*34),(1170,524+i*34)],'#4c5a5c',2.5) for i in range(8)]; [D.trait([(x,490),(x-4,830)],'#5a4636',9) for x in(892,1170)]; S.rendre(devant=False)
def maison_():
    S=Scene('baie','soir',(.34,.50),.54,77,eau=True); D=S.D; D.poly([(0,640),(600,600),(1200,640),(1200,900),(0,900)],'#6d5340'); case_(D,560,760,330,180,140,'#8a6048','#a07c4e'); palmier(D,980,770,500,-60,'#5a5a3c','#9a7e4e','#5b4642'); F=S.F; branches(F,S,'g',30,(.6,1.)); terre(F,S,866,4); S.rendre(flou_=2)
def soulange():
    S=Scene('soulange','or',(.48,.44),.56,78,eau=True); barque(S.D,800,600,90,voile='#eed3a4'); F=S.F; terre(F,S,842,7); [gens(F,x,852,h,st,n,s,o) for x,h,st,s,o in((600,345,'madras',1,'bebe'),(505,250,'fille',1,None),(425,225,'garcon',1,None),(700,205,'fille',1,None),(770,175,'garcon',1,None),(832,140,'garcon',1,None))]; palmier(F,1080,880,640,-90,n,n,n); branches(F,S,'g',20,(.7,1.)); S.rendre(flou_=1.3)
def juge():
    S=Scene('juge','or',g=79); mur(S,'#544a3c','#94805a',.72); D=S.D; rect(D,690,110,190,260,'#f7e2b0'); [rect(D,690+a,110,13,260,'#5a4030') for a in(0,88,177)]; rect(D,690,232,190,13,'#5a4030'); [gens(D,x,780,420,'garcon','#33291f',s) for x,s in((330,1),(500,1),(670,-1),(840,-1))]; D.poly([(190,640),(1000,640),(1060,700),(130,700)],'#7a5334'); rect(D,130,700,930,100,'#5e3f28'); F=S.F; gens(F,590,985,440,'madras',n); S.rendre(flou_=1.5)
def marin():
    S=Scene('marin','jour',(.60,.36),.54,80,eau=True); barque(S.D,830,620,230,voile='#f3e2b8'); D=S.D; D.poly([(0,760),(500,730),(1200,750),(1200,900),(0,900)],'#d8c090'); F=S.F; gens(F,480,866,390,'paille',n,1,'rame'); terre(F,S,862,4); palmier(F,130,900,680,70,n,n,n); S.rendre(flou_=1.5)
def willeb():
    S=Scene('willeb','aube',(.40,.48),.56,81,eau=True); D=S.D; D.poly([(0,620),(600,590),(1200,620),(1200,900),(0,900)],'#a59a62'); chemin(D,640,612,16,560,900,210,'#dcc095'); eglise(D,720,640,.75,fl=.6); [maison(D,x,644,100,56,38,'#eadcb6') for x in(300,440,980)]; F=S.F; gens(F,520,866,370,'paille',n,1,'canne'); terre(F,S,862,4); branches(F,S,'d',20,(.7,1.)); S.rendre(flou_=1.3)
def vieille():
    S=Scene('vieille','or',(.56,.46),.56,82,eau=True); D=S.D; barque(D,760,600,80,voile='#eed3a4'); F=S.F; terre(F,S,846,7); gens(F,500,856,330,'vieille',n); gens(F,640,856,240,'fille',n); gens(F,730,856,220,'fille',n); palmier(F,1060,880,620,-80,n,n,n); S.rendre(flou_=1.3)
if __name__=='__main__': lancer(globals())
