from decors import *
n='#101416'
def casse(D,x,y,h,c,g=1):
    r=np.random.default_rng(g); D.poly([(x-h*.03,y),(x+h*.03,y),(x+h*.018,y-h*.9),(x,y-h),(x-h*.02,y-h*.86)],c); [D.trait([(x,y-h*a),(x+s*h*b,y-h*(a+b*.7))],c,h*.016) for a,b,s in((.5,.18,1),(.64,.12,-1),(.76,.10,1))]
def ravage(S,y,c='#6d6350'):
    sol(S,y,c,0); r=S.r
    for _ in range(26): t=r.uniform(0,1)**1.3; x,yy=r.uniform(0,S.W),y+20+t*(S.H-y-60); a=20+80*t; S.D.rond(x,yy,a,a*.24,'#4c4638'); S.D.rond(x,yy-a*.05,a*.86,a*.16,r.choice(['#8a9694','#5a5444','#77806f']))
def ouv():
    S=Scene('ouv','orage',(.64,.46),.60,171,1900,1180); S.relief([(0,700),(700,670),(1300,620),(1900,660)],'#56605a','#8f8f76',14); ravage(S,790); D=S.D; [casse(D,x,y,h,'#2e2b27',i) for i,(x,y,h) in enumerate(((700,850,260),(560,830,170),(960,820,150),(1560,860,300),(1720,840,200),(420,850,120)))]; F=S.F; terre(F,S,1086,9,110); [gens(F,x,1094,h,'poilu',S.n,1,o) for x,h,o in((1010,345,'fusil'),(1130,350,None),(1250,345,'fusil'))]; cloture(F,1100,1094,1900,S.n,12,80,3); S.rendre(larg=1500,flou_=2)
def appel():
    S=Scene('appel','aube',(.58,.46),.56,172); S.relief([(0,480),(600,460),(1200,470)],'#8794a0','#eec0a0',8); D=S.D; sol(S,520,'#9a9a5c',0,None,70); eglise(D,720,560,.6,'#e2d6ba','#6f7a82'); [maison(D,x,562,76,44,36,'#efe2c0','#5f6a72',2,True,'#5b5a50',1,True) for x in(590,900,990)]; D.poly([(660,568),(680,568),(700,900),(360,900)],'#d8c39a'); [peuplier(D,x,600,h) for x,h in((140,300),(230,260))]; F=S.F; gens(F,500,872,350,'casq',n,1,'valise'); gens(F,860,872,305,'f1900',n,-1); terre(F,S,868,3); S.rendre(flou_=1.3)
def lit():
    S=Scene('lit','gris',g=173); mur(S,'#8d978f','#c3c8b8',.72,'#5a4a3a','#8a6f52'); D=S.D; fenetre_mur(D,420,90,320,370,'#e6ecdf'); D.poly([(160,690),(900,650),(1010,760),(190,812)],'#e9e6d6'); D.poly([(160,690),(330,681),(350,640),(180,648)],'#f6f3e6'); D.poly([(190,812),(1010,760),(1010,810),(190,862)],'#b9bcae'); [D.trait([(x,y),(x,y-h)],'#4a5254',11) for x,y,h in((150,880,330),(1010,850,210),(300,650,90))]; [D.trait([(150,y),(300,y-16)],'#4a5254',7) for y in(566,620)]; rect(D,1050,620,130,16,'#7a5a3c'); rect(D,1066,636,100,200,'#8a6a48'); rect(D,1090,560,28,60,'#9fc0bc'); S.rendre(devant=False)
def tranchee():
    S=Scene('tranchee','nuit',(.60,.50),.56,174,et=1.3); S.c=mel(S.c,hexa('#d98a4e'),np.exp(-((S.X-720)/420)**2-((S.Y-470)/110)**2)*.75); D=S.D; D.poly([(0,520),(300,500),(600,512),(900,496),(1200,520),(1200,900),(0,900)],'#2c2a26'); [casse(D,x,520,h,'#171a1c',i) for i,(x,h) in enumerate(((180,170),(340,90),(1010,190),(880,110)))]; cloture(D,512,512,1200,'#171a1c',16,46,2); D.poly([(0,600),(1200,590),(1200,900),(0,900)],'#3c342a'); [D.trait([(x,596),(x+4,900)],'#211c17',9) for x in range(20,1200,62)]; [D.rond(x,596,44,17,'#57503f') for x in range(20,1230,74)]; F=S.F; [gens(F,x,930,h,'poilu',S.n,s,o) for x,h,s,o in((330,400,1,'fusil'),(530,410,1,None),(720,405,-1,'fusil'),(960,400,1,None))]; S.rendre(flou_=1.5)
def crete():
    S=Scene('crete','gris',(.50,.40),.54,175); S.relief([(0,470),(300,430),(700,400),(1200,440)],'#7d8478','#aaa88c',10); ravage(S,540,'#857a60'); D=S.D; D.poly([(540,548),(590,548),(520,640),(640,720),(480,900),(260,900),(470,730),(430,640)],'#4a4234'); [casse(D,x,y,h,'#3a362f',i) for i,(x,y,h) in enumerate(((820,620,210),(960,700,280),(160,640,190),(700,580,100)))]; cloture(D,600,596,1200,'#3a362f',14,54,3); S.rendre(devant=False)
def cote():
    S=Scene('cote','soir',(.40,.50),.60,176); S.relief([(0,520),(300,440),(560,360),(760,350),(1000,430),(1200,500)],'#5c4a4c','#9a6a55',10); D=S.D; ravage(S,600,'#64503e'); [casse(D,x,y,h,'#211a1c',i) for i,(x,y,h) in enumerate(((620,372,90),(720,362,110),(530,400,80),(840,390,70),(200,660,260),(1010,690,300)))]; F=S.F; terre(F,S,856,7); gens(F,480,866,350,'poilu',S.n,1,'fusil'); cloture(F,876,880,1200,S.n,9,110,3); S.rendre(flou_=1.4)
def croixg():
    S=Scene('croixg','or',g=177); table(S,lum=(.5,.45)); D=S.D; page(D,(620,180),(1100,150),(1130,780),(600,800),12,5); rect(D,170,160,360,620,'#2a2420'); rect(D,186,176,328,588,'#6b2f2a'); medaille(D,350,560,1.35); S.rendre(devant=False)
def rose():
    S=Scene('rose','gris',(.62,.38),.58,178); S.relief([(0,500),(600,470),(1200,490)],'#7d8b82','#b7b69c',8); D=S.D; sol(S,560,'#96925f',0,None,80); maison(D,720,720,330,170,120,'#e9dcba','#5f6a72',2,True,'#5b5a50',1,True); D.poly([(560,566),(580,566),(560,900),(200,900)],'#cdbd97'); [peuplier(D,x,y,h) for x,y,h in((120,620,300),(210,600,250),(1130,720,420))]; F=S.F; gens(F,560,872,330,'f',n); terre(F,S,868,3); herbes(F,S,876,80,(20,50)); S.rendre(flou_=1.3)
def noce16():
    S=Scene('noce16','jour',(.40,.34),.58,179); D=S.D; sol(S,620,'#a7a35c',0); eglise(D,560,690,1.15,'#e9dcba','#6f7a82'); [maison(D,x,700,150,90,62,'#efe2c0','#5f6a72',2,True,'#5b5a50',1,True) for x in(120,300,930)]; chemin(D,590,700,26,600,900,240,'#dcc9a0'); [arbre(D,x,720,h) for x,h in((70,300),(1130,340))]; F=S.F; gens(F,545,868,335,'feutre',n); gens(F,650,868,312,'f1900',n); gens(F,380,868,300,'f',n); gens(F,830,868,325,'casq',n,-1); terre(F,S,864,3); S.rendre(flou_=1.3)
def renee():
    S=Scene('renee','or',(.5,.36),.56,180); D=S.D
    from c1898 import facade
    facade(S,690,1.25,9); rect(D,0,690,1200,210,'#b7a482'); F=S.F; gens(F,520,872,350,'poilu',n); gens(F,640,872,325,'f1900',n); gens(F,732,872,205,'fille',n); terre(F,S,868,2); S.rendre(flou_=1.3)
def terrain():
    S=Scene('terrain','jour',(.34,.34),.56,181); S.relief([(0,470),(600,450),(1200,460)],'#73998f','#cfd2a6',8); D=S.D; sol(S,520,'#a7a35c',0,None,70); [D.poly([(x,600),(x+170,600),(x+170,530),(x+85,488),(x,530)],'#8d7f68') for x in(60,260)]; biplan(D,760,640,1.5,'#d9c79a'); biplan(D,520,210,.42,'#c9b98a'); F=S.F; gens(F,440,872,345,'calot',n); terre(F,S,868,3); herbes(F,S,876,90,(20,50)); S.rendre(flou_=1.3)
def bureau():
    S=Scene('bureau','nuit',g=182); table(S,lum=(.35,.35)); D=S.D; page(D,(430,360),(760,340),(800,800),(410,820),16,3); page(D,(820,420),(1080,400),(1120,760),(840,780),10,8); [D.poly([(120,800-i*26),(360,790-i*26),(372,768-i*26),(132,778-i*26)],'#d8c79a' if i%2 else '#bfae84') for i in range(9)]; page(D,(130,160),(380,130),(400,420),(140,440),8,6); S.c=mel(S.c,hexa('#ffd890'),np.exp(-((S.X-420)/380)**2-((S.Y-500)/330)**2)*.5); D.rond(880,300,46,40,'#232a30'); D.rond(880,290,32,15,'#0c1014'); D.trait([(700,860),(930,700)],'#8a5a34',11); S.ciel='or'; S.rendre(devant=False)
def retour():
    S=Scene('retour','or',(.52,.46),.56,183); S.relief([(0,490),(600,470),(1200,480)],'#7f9688','#e2c79a',8); D=S.D; sol(S,530,'#a39a58',0,None,90); eglise(D,620,552,.42,'#e9dcba','#6f7a82'); [maison(D,x,554,52,30,26,'#efe2c0','#5f6a72',1) for x in(540,740,800)]; D.poly([(600,556),(616,556),(860,900),(360,900)],'#dcc39a'); [peuplier(D,x,y,h) for x,y,h in((330,760,460),(440,650,290),(510,590,170),(900,760,460),(780,650,290),(710,590,170))]; F=S.F; gens(F,540,872,340,'casq',n,1,'musette'); gens(F,680,872,345,'casq',n,-1,'musette'); terre(F,S,868,3); S.rendre(flou_=1.3)
if __name__=='__main__': lancer(globals())
