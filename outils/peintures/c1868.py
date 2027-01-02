from decors import *
n='#12181a'
def ouv():
    S=Scene('ouv','soir',(.60,.52),.60,131,1900,1180); S.relief([(0,640),(700,600),(1300,620),(1900,560)],'#5f4d5b','#b8735d',14); D=S.D; sol(S,760,'#6f5a42',0,None,110,('#85724a','#a58a50','#5f573c')); fumee(S,1385,690,1.7,c='#f0d2ae'); rect(D,0,862,1900,16,'#33262a'); rect(D,0,878,1900,22,'#584638'); train(D,1330,862,1.55,4); maison(D,1560,860,170,110,80,'#c99a7c','#7a4636',1,True,'#3a2c2c',1,True); S.fen(1684,790,26,34)
    F=S.F; terre(F,S,1085,8,130); gens(F,1130,1094,345,'casq',S.n,-1); gens(F,1230,1094,320,'f',S.n); herbes(F,S,1098,240,(24,80)); S.rendre(larg=1500,flou_=2)
def champ():
    S=Scene('champ','jour',(.36,.34),.52,132); S.relief([(0,450),(600,420),(1200,440)],'#73998f','#cfd2a6',10); D=S.D; sol(S,486,'#a7a35c',0); eglise(D,820,520,.5,'#c98f6e','#a35c42',fl=.9); [maison(D,x,522,60,32,24,'#d6a582','#a35c42',1) for x in(950,1020,760)]; [peuplier(D,x,530,h) for x,h in((120,210),(180,180),(240,220))]; sillons(S,560,0,xf=600); F=S.F; gens(F,560,880,400,'paille',n,1,'houe'); gens(F,800,760,230,'f',n,1,1); S.rendre(flou_=1.3)
def passage():
    S=Scene('passage','or',(.62,.40),.56,133); S.relief([(0,480),(600,450),(1200,470)],'#7f9688','#dcc597',10); D=S.D; sol(S,520,'#a39a58',0,None,70); fumee(S,840,420,1.4); rect(D,0,612,1200,10,'#4a3a30'); rect(D,0,622,1200,14,'#8a7a62'); train(D,760,612,1.15,4); F=S.F; gens(F,420,872,350,'casq',n); herbes(F,S,880,280,(30,120)); terre(F,S,866,4); S.rendre(flou_=1.4)
def voie():
    S=Scene('voie','aube',(.50,.48),.54,134); S.relief([(0,460),(600,440),(1200,450)],'#8794a0','#eec0a0',8); D=S.D; sol(S,486,'#8f8a5c',0,None,60); rails(D,600,490,600,900,90); [(D.trait([(x,y),(x,y-h)],'#3c3230',h*.03),[D.trait([(x-h*.1,y-h*k),(x+h*.1,y-h*k)],'#3c3230',h*.02) for k in(.86,.94)]) for x,y,h in((820,640,300),(730,560,170),(690,526,100),(960,780,470))]; [D.trait([(960,780-470*k),(820,640-300*k),(730,560-170*k),(690,526-100*k)],'#4a4240',2) for k in(.86,.94)]; F=S.F; gens(F,450,880,380,'casq',n,1,'musette'); F.trait([(506,720),(512,752)],n,7); rect(F,494,752,36,50,n); S.L=((502,762,20,26),); S.rendre(flou_=1.3)
def maisonnette():
    S=Scene('maisonnette','nuit',(.26,.22),.58,135); S.lune=30; S.relief([(0,500),(600,470),(1200,490)],'#11293a','#25495a',10); D=S.D; sol(S,620,'#253f42',0,None,70,('#33534f','#1c3438')); maison(D,560,760,330,210,130,'#8f8878','#5a4238',2,True,'#22303a',1,True); S.fen(588,612,44,68); S.fen(820,612,44,68); rect(D,0,806,1200,9,'#5d6a6c'); rect(D,0,832,1200,9,'#5d6a6c'); [rect(D,x,812,40,22,'#2c2622') for x in range(0,1200,74)]; D.trait([(450,800),(450,560)],'#2c2622',11); D.trait([(450,576),(290,520)],'#8a8f88',13); F=S.F; herbes(F,S,905,130,(20,70)); S.rendre(flou_=2)
def signature():
    S=Scene('signature','or',g=136); table(S,lum=(.5,.5)); D=S.D; A,B,C,E=(140,60),(1070,40),(1100,880),(110,890); page(D,A,B,C,E,0); encre(D,A,B,(1086,470),(124,490),7,3,ep=3.4)
    t=np.linspace(0,1,120); D.trait([(360+u*480+26*np.sin(u*50),640-34*np.cos(u*50)*(1.25-u*.5)-u*26) for u in t],'#2c211c',7); D.trait([(400,720),(620,700),(840,690),(700,724),(480,742)],'#2c211c',5); D.trait([(610,560),(650,536)],'#2c211c',7); plume(D,860,640,200,-330); S.rendre(devant=False)
def route():
    S=Scene('route','gris',(.56,.40),.54,137); S.relief([(0,480),(300,430),(700,450),(1200,400)],'#7d8b82','#b7b69c',12); D=S.D; sol(S,540,'#96925f',0,None,60); D.poly([(560,548),(590,548),(700,660),(820,900),(380,900),(560,660)],'#cdbd97'); [arbre(D,x,y,h) for x,y,h in((300,720,330),(430,620,190),(840,700,300),(720,600,160),(1080,790,430))]; eglise(D,470,546,.3); F=S.F; gens(F,580,880,370,'feutre',n,1,'valise'); S.rendre(flou_=1.3)
def epicerie():
    S=Scene('epicerie','jour',(.5,.2),.20,138); D=S.D; rect(D,0,0,1200,800,'#dcc8a0'); rect(D,0,800,1200,100,'#b3a68c'); rect(D,170,250,860,550,'#3d5f57'); rect(D,200,262,800,70,'#2c4640'); encre(D,(300,262),(900,262),(900,332),(300,332),1,2,'#e9cf8f',.04,8); [D.poly([(180+i*84,340),(264+i*84,340),(256+i*86,430),(160+i*86,430)],'#b8563c' if i%2 else '#efe3c6') for i in range(10)]; rect(D,215,430,290,290,'#2b2723'); rect(D,695,430,290,290,'#2b2723'); rect(D,540,430,120,370,'#5b3f2c'); rect(D,556,450,88,170,'#c9d3c2')
    for x0 in(215,695):
        for j,y in enumerate((530,620,712)):
            rect(D,x0,y,290,8,'#8a6a48'); [(D.rond(x0+22+i*31,y-16,13,15,S.r.choice(['#d98a3c','#c9583a','#e8cf7a','#7f9a50'])) if (i+j)%2 else rect(D,x0+10+i*31,y-44,23,44,S.r.choice(['#c9a86a','#8fb0a8','#e6d8b4','#a8543c']))) for i in range(9)]
    for x in(230,330,720,830): rect(D,x,752,86,54,'#a67c4c'); [D.rond(x+14+i*19,752,11,10,S.r.choice(['#d98a3c','#c9583a','#9db35a'])) for i in range(4)]
    [rect(D,x,60,110,150,'#5b6b66') for x in(260,545,830)]; F=S.F; gens(F,600,890,330,'garcon',n); gens(F,420,905,345,'f1900',n,1,1); S.rendre(flou_=1.5)
def rayons():
    S=Scene('rayons','or',g=139); mur(S,'#4a3826','#6d5236',.95,lum=False); D=S.D
    for j,y in enumerate((220,400,580,760)):
        x=60
        while x<1120:
            k=S.r.integers(0,5); w=int(S.r.uniform(40,90)); h=int(S.r.uniform(60,130))
            if k==0: rect(D,x,y-h,w,h,'#9fb8b4'); rect(D,x+w*.1,y-h-14,w*.8,16,'#8a6a48'); rect(D,x+6,y-h*.6,w-12,h*.56,S.r.choice(['#c9583a','#d9a24a','#7f9a50']))
            elif k==1: rect(D,x,y-h*.7,w,h*.7,S.r.choice(['#b8563c','#3f6f7c','#d9b45a'])); rect(D,x+7,y-h*.5,w-14,h*.24,'#efe3c6')
            elif k==2: D.rond(x+w/2,y-h*.36,w*.5,h*.38,'#d8c496'); D.rond(x+w/2,y-h*.74,w*.2,h*.1,'#8a6a48')
            elif k==3: [rect(D,x+i*18,y-h,13,h,'#4f6f58') or rect(D,x+i*18+4,y-h-18,5,20,'#4f6f58') for i in range(max(2,w//18))]
            else: [D.poly([(x+4,y-i*17),(x+w,y-i*17),(x+w-4,y-i*17-14),(x,y-i*17-14)],S.r.choice(['#e6d8b4','#c9a86a','#b98a52'])) for i in range(4)]
            x+=w+14
        rect(D,30,y,1140,15,'#8a6038'); rect(D,30,y+15,1140,8,'#3a2a1c')
    S.rendre(devant=False)
def rue():
    S=Scene('rue','or',(.50,.40),.56,140); D=S.D; sol(S,640,'#c5ab7a',0); x=-20
    for i,(w,h,c) in enumerate(((270,330,'#e9d6ac'),(250,360,'#d8b98a'),(300,340,'#ecdcb4'),(230,370,'#dfc08e'),(260,330,'#e6d4ae'))): maison(D,x,740,w,h,70,c,'#a35c42',3,True,'#6b7c7c',3); rect(D,x+14,604,w-60,32,('#3d5f57','#7a3a2c','#2f4a5c','#5b4a30','#3d5f57')[i]); x+=w-4
    rect(D,0,740,1200,16,'#a89674'); F=S.F; [gens(F,x,878,h,st,n,s,o) for x,h,st,s,o in((350,330,'feutre',1,'canne'),(560,320,'casq',1,None),(640,300,'f1900',-1,1),(860,325,'feutre',-1,None))]; terre(F,S,874,2); S.rendre(flou_=1.3)
def seule():
    S=Scene('seule','gris',(.5,.34),.50,141); D=S.D; sol(S,620,'#a99f88',0); maison(D,90,760,470,420,90,'#d3c19a','#8a5238',3,True,'#56645f',3); maison(D,556,760,320,380,80,'#c9b48c','#8a5238',2,True,'#56645f',3); maison(D,872,760,420,430,90,'#d8c8a4','#8a5238',3,True,'#56645f',3); F=S.F; gens(F,690,880,310,'f1930',n); terre(F,S,876,2); S.rendre(flou_=1.3)
def avion():
    S=Scene('avion','soir',(.44,.50),.62,142); S.relief([(0,530),(700,510),(1200,530)],'#67525f','#c27d5d',8); D=S.D; noratlas_cote(D,830,470,.8,'#c9b49c','#7d6a6a'); sol(S,640,'#7a6346',0,None,50,('#8f7a4e','#a58a50')); [D.poly([(x,668),(x+190,668),(x+190,600),(x+95,560),(x,600)],'#5d4a46') for x in(760,970)]; F=S.F; gens(F,500,870,330,'garcon',n); herbes(F,S,880,140,(20,60)); terre(F,S,866,3); S.rendre(flou_=1.3)
if __name__=='__main__': lancer(globals())
