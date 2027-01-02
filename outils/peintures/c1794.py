from decors import *
n='#12181a'
def foule(F,y,c,n_=26,x0=-20,x1=1220,h=(210,270),g=1,st=('foul','garcon','paille','foul','foul','paille')):
    r=np.random.default_rng(g)
    for x in np.sort(r.uniform(x0,x1,n_)): gens(F,x,y+r.uniform(0,26),r.uniform(*h),r.choice(st),c,r.choice([-1,1]))
def ouv():
    S=Scene('ouv','aube',(.66,.47),.60,41,1900,1180,eau=True); S.relief([(0,900),(1300,900),(1301,660),(1450,610),(1650,560),(1900,540)],'#7f8d84','#dcb594'); S.eau(790); S.navire(900,760,170); S.navire(1120,742,105); S.navire(690,748,120)
    F=S.F; F.poly([(0,1120),(600,1090),(1000,1040),(1400,1000),(1900,960),(1900,1180),(0,1180)],S.n); [gens(F,x,1110-(x-700)*.105+10,h,st,S.n,s,o) for x,h,st,s,o in((880,250,'foul',1,None),(960,275,'paille',1,None),(1040,140,'garcon',1,None),(1110,270,'foul',1,'bebe'),(1200,285,'garcon',1,None),(1290,262,'foul',-1,1),(1370,150,'fille',1,None),(1450,280,'paille',-1,'houe'),(1560,262,'foul',1,None))]; palmier(F,1780,1050,760,-120,S.n,S.n,S.n); S.rendre(larg=1500,flou_=2)
def flotte():
    S=Scene('flotte','orage',(.50,.44),.54,42,eau=True); S.navire(300,540,150); S.navire(520,560,210); S.navire(860,620,360); S.navire(1120,545,140); F=S.F; terre(F,S,850,7); palmier(F,110,900,640,70,S.n,S.n,S.n); gens(F,360,862,300,'h',S.n); gens(F,450,862,285,'f',S.n); S.rendre(flou_=1.8)
def proclame():
    S=Scene('proclame','jour',(.50,.36),.58,43); S.relief([(0,420),(420,340),(700,300),(1200,430)],'#73998f','#cfd2a6'); D=S.D; sol(S,600,'#b49f70',0); maison(D,390,700,420,270,110,'#eadcb6','#8f5b40',3,True,'#5b4a40',2); rect(D,500,690,200,22,'#c9b48c'); rect(D,480,712,240,22,'#b8a27a'); D.trait([(880,720),(880,240)],'#5a4636',9); rect(D,884,246,46,92,'#35527a'); rect(D,930,246,46,92,'#efe6cf'); rect(D,976,246,46,92,'#a8412f'); gens(D,600,696,190,'gend','#26221f'); bras(D,600,696,190,'#26221f',1,False); gens(D,490,712,175,'gend','#2f2a26',1,'fusil'); gens(D,712,712,175,'gend','#2f2a26',1,'fusil'); palmier(D,1090,730,430,-40,'#4b6a41','#8f9a58','#6b5642')
    F=S.F; foule(F,872,n,17,g=3); terre(F,S,880,3); S.rendre(flou_=1.5)
def barriere():
    S=Scene('barriere','gris',(.62,.40),.56,44); S.relief([(0,460),(500,400),(900,440),(1200,390)],'#7d8b82','#b7b69c'); D=S.D; sol(S,570,'#8d8a62',0,None,70); chemin(D,690,580,16,600,900,190,'#c0ad86'); coton(S,620,760); D.poly([(520,640),(760,636),(940,900),(300,900)],'#b7a47e'); F=S.F
    [F.trait([(x,870),(x+3,560)],n,22) for x in(240,960)]; [F.trait([(240,y),(960,y-4)],n,13) for y in(620,690,760)]; F.trait([(250,770),(950,612)],n,10); cloture(F,868,868,240,n,3,210,2); [F.trait([(x,870),(x+3,650)],n,10) for x in(1040,1130)]; [F.trait([(960,y),(1200,y)],n,6) for y in(680,740)]; gens(F,600,880,370,'foul',n); terre(F,S,876,3); S.rendre(flou_=1.3)
def garde():
    S=Scene('garde','nuit',(.60,.30),.52,45,eau=True); S.lune=34; F=S.F; F.poly([(0,830),(700,800),(900,850),(1200,870),(1200,900),(0,900)],S.n); gens(F,540,822,420,'gend',S.n,1,'fusil'); branches(F,S,'g',20,(.7,1.)); S.rendre(flou_=1.3)
def soldats():
    S=Scene('soldats','soir',(.50,.50),.60,46); S.relief([(0,500),(300,420),(640,350),(820,420),(1200,500)],'#67525f','#c27d5d'); D=S.D; sol(S,620,'#6d5340',0,None,40); maison(D,760,690,260,150,84,'#c9a98a','#6e4436',3); palmier(D,200,720,420,-40,'#4a4a3a','#7e6a48','#5b4642')
    F=S.F; [gens(F,x,862,330,'gend',S.n,1,'fusil') for x in range(110,1200,140)]; terre(F,S,856,3); S.rendre(flou_=1.4)
def mot():
    S=Scene('mot','or',g=47); table(S); D=S.D; A,B,C,E=(190,170),(990,120),(1060,830),(140,880); page(D,A,B,C,E,0); encre(D,A,B,C,E,13,9,ep=3.6); D.trait([(330,436),(470,424),(640,432),(760,416)],'#7a2a1c',13); D.trait([(345,452),(500,440),(750,430)],'#7a2a1c',8); plume(D,770,420,250,-330); S.rendre(devant=False)
def bapteme():
    S=Scene('bapteme','jour',(.68,.38),.60,48,eau=True); D=S.D; D.poly([(0,640),(500,606),(1200,640),(1200,900),(0,900)],'#9a9458'); chemin(D,640,690,40,560,900,230,'#dcc598'); eglise(D,520,700,1.25,fl=.55); palmier(D,300,720,400,-40,'#4b6a41','#8f9a58','#6b5642'); palmier(D,1030,720,430,30,'#4b6a41','#8f9a58','#6b5642')
    F=S.F; terre(F,S,858,4); gens(F,470,866,330,'h',n); gens(F,590,866,305,'foul',n,1,'bebe'); gens(F,705,866,305,'f',n); S.rendre(flou_=1.3)
def enfants():
    S=Scene('enfants','nuit',(.52,.36),.56,49,eau=True); S.lune=40; S.relief([(0,470),(160,430),(330,500),(331,900),(1200,900)],'#183040','#2f5263'); S.eau(504); F=S.F; terre(F,S,845,7); gens(F,545,856,230,'fille',S.n); gens(F,650,856,196,'fille',S.n); palmier(F,1080,900,640,-90,S.n,S.n,S.n); branches(F,S,'g',26,(.65,1.)); S.rendre(flou_=1.3)
if __name__=='__main__': lancer(globals())
