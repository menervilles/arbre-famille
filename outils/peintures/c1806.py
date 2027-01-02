from decors import *
n='#171c20'
def fort(S,y,x0=560,x1=1500,m='#b98a72',h=70):
    """Remparts bas et leurs bastions"""
    D=S.D; D.poly([(x0,y),(x0+60,y-h),(x0+190,y-h),(x0+230,y-h*.72),(x0+430,y-h*.72),(x0+470,y-h*1.15),(x0+660,y-h*1.15),(x0+700,y-h*.72),(x1-160,y-h*.72),(x1-120,y-h),(x1,y-h),(x1+50,y)],m); D.poly([(x0+470,y-h*1.15),(x0+660,y-h*1.15),(x0+640,y),(x0+500,y)],'#a0745f'); D.trait([(x0+60,y-h),(x0+190,y-h),(x0+230,y-h*.72),(x0+430,y-h*.72),(x0+470,y-h*1.15),(x0+660,y-h*1.15),(x0+700,y-h*.72),(x1-160,y-h*.72),(x1-120,y-h),(x1,y-h)],'#ece9e0',9)
def ouv():
    S=Scene('ouv','neige',(.62,.44),.60,91,1900,1180); S.relief([(0,640),(400,600),(900,560),(1300,590),(1900,520)],'#8896a0','#cfd2cf'); D=S.D; D.poly([(0,790),(1900,770),(1900,1180),(0,1180)],'#d6d6cf'); maison(D,1010,770,170,70,54,'#c9b494','#e6e4dc',4); eglise(D,1240,772,.5,'#c9b494','#7d8288'); maison(D,1400,770,210,64,50,'#c0a98a','#e6e4dc',5); fort(S,840,820,1800); D.poly([(0,900),(700,880),(1900,930),(1900,990),(700,950),(0,980)],'#8ea0a8'); [arbre_nu(D,x,890,h,'#4a4644') for x,h in((620,230),(520,190),(1840,250))]; flocons(S)
    F=S.F; terre(F,S,1080,8,130); gens(F,1120,1092,370,'shako',S.n,1,'fusil'); herbes(F,S,1095,90,(20,60)); S.rendre(larg=1500,flou_=2)
def flocons(S,k=260):
    for _ in range(int(k*S.W/1200)): x,y=S.r.uniform(0,S.W),S.r.uniform(0,S.H); cv2.circle(S.c,(int(x),int(y)),int(S.r.uniform(2,5)),(246,244,238),-1,cv2.LINE_AA)
def atelier():
    S=Scene('atelier','or',g=92); mur(S,'#5d5240','#a08a62',.60); D=S.D; rect(D,440,70,300,330,'#f7e2b0'); [rect(D,440+a,70,15,330,'#5a4030') for a in(0,142,285)]; rect(D,440,226,300,15,'#5a4030'); D.poly([(60,640),(1140,620),(1200,860),(0,880)],'#8a5f3c'); D.poly([(240,660),(820,640),(900,800),(200,820)],'#3f5668'); [D.trait([(240+i*84,664-i*3),(220+i*104,812-i*3)],'#2f4454',6) for i in range(8)]; D.poly([(820,660),(1010,690),(980,720),(810,690)],'#b9543a'); [D.rond(x,y,24,18,c) for x,y,c in((960,780,'#e8dcc0'),(1030,770,'#2f4a5c'))]; D.trait([(430,770),(640,700)],'#aab0ae',11); D.trait([(430,706),(640,764)],'#8f9694',11); D.rond(404,700,32,22,'#33291f'); D.rond(404,776,32,22,'#33291f'); S.rendre(devant=False)
def noces():
    S=Scene('noces','jour',(.34,.36),.60,93); D=S.D; sol(S,650,'#a49a62',0); [maison(D,x,700,w,h,50,'#c98f6e','#a35c42',2,True,'#5b4a40',2) for x,w,h in((-20,190,190),(180,150,170),(870,160,175),(1040,200,200))]; eglise(D,430,710,1.35,'#c08466','#8a5a48',fl=.9); chemin(D,520,712,30,600,900,260,'#d8c39a'); F=S.F; gens(F,545,868,330,'haut',n); gens(F,655,868,305,'f17',n); gens(F,330,868,310,'haut',n,-1); gens(F,870,868,290,'f17',n); terre(F,S,864,3); S.rendre(flou_=1.3)
def grandpere():
    S=Scene('grandpere','aube',(.62,.44),.60,94); D=S.D; sol(S,660,'#a8986a',0); maison(D,560,740,420,270,110,'#d6a582','#a35c42',3,True,'#5b4a40',2); rect(D,690,760,120,14,'#b8a888'); [peuplier(D,x,730,h) for x,h in((80,420),(170,370),(260,400))]; F=S.F; gens(F,440,870,390,'paille',n,1,'bebe'); terre(F,S,866,3); S.rendre(flou_=1.3)
def absent():
    S=Scene('absent','or',g=95); mur(S,'#4f4638','#8f7a56',.68); D=S.D; chaise(D,520,800,1.5); D.rond(590,664,66,13,'#2c2722'); D.poly([(548,662),(632,662),(624,612),(556,612)],'#37302a'); rect(D,800,120,180,240,'#f7e2b0'); rect(D,884,120,13,240,'#5a4030'); rect(D,800,232,180,13,'#5a4030'); S.rendre(devant=False)
def colonne():
    S=Scene('colonne','neige',(.50,.40),.56,96); S.relief([(0,480),(500,430),(1200,470)],'#8896a0','#c6cbc9'); D=S.D; D.poly([(0,560),(1200,540),(1200,900),(0,900)],'#d8d8d1'); chemin(D,640,552,12,520,900,260,'#b9b5a8'); [arbre_nu(D,x,y,h,'#4a4644') for x,y,h in((250,720,360),(390,630,220),(470,590,140),(900,700,340),(800,620,210),(740,586,130))]
    for i in range(9): gens(D,634-i*6-10,560+i*i*3.2,26+i*i*2.1,'shako','#2a2f34'); gens(D,646+i*2,560+i*i*3.2,26+i*i*2.1,'shako','#2a2f34')
    flocons(S); F=S.F; gens(F,430,880,400,'shako',S.n,1,'fusil'); gens(F,690,885,400,'shako',S.n,1,'fusil'); S.rendre(flou_=1.5)
def forteresse():
    S=Scene('forteresse','gris',(.42,.42),.50,97); S.relief([(0,420),(400,380),(800,400),(1200,330)],'#74838a','#a9afa4'); D=S.D; sol(S,455,'#8a9068',0,None,40); cx,cy=600,610; P=[]; Q=[]
    for i in range(10): a=-np.pi/2+i*np.pi/5; r=1 if i%2==0 else .64; P.append((cx+np.cos(a)*470*r,cy+np.sin(a)*190*r)); Q.append((cx+np.cos(a)*560*r,cy+np.sin(a)*232*r))
    D.poly(Q,'#7f959c'); D.poly([(x,y+16) for x,y in P],'#8d6450'); D.poly(P,'#b98a72'); D.poly([(cx+(x-cx)*.86,cy+(y-cy)*.86) for x,y in P],'#8f9a68')
    for x,y,w in((430,600,90),(540,570,80),(640,585,96),(470,660,100),(600,670,110),(720,640,80)): maison(D,x,y,w,34,26,'#d9c3a0','#8a5a48',4)
    eglise(D,560,640,.36,'#e2d0ae'); D.poly([(0,830),(500,845),(1200,790),(1200,870),(500,900),(0,900)],'#7f959c'); S.rendre(devant=False)
def hopital():
    S=Scene('hopital','nuit',g=98); mur(S,'#232c33','#4a5350',.66,'#2a221d','#4a3626',False); D=S.D; [(rect(D,x,110,110,230,'#7d95a0'),rect(D,x+49,110,12,230,'#1c2428'),rect(D,x,216,110,12,'#1c2428')) for x in(140,540,940)]
    for i,x in enumerate((60,330,600,870)): rect(D,x,470,16,300,'#3c2c22'); D.poly([(x+10,620),(x+150,600),(x+250,780),(x+70,810)],'#cfc8b4' if i!=2 else '#ded6be'); D.poly([(x+10,620),(x+150,600),(x+160,560),(x+14,576)],'#efe9d6'); D.poly([(x+70,810),(x+250,780),(x+250,836),(x+70,866)],'#57422f')
    rect(D,795,640,60,130,'#4a3626'); S.L=(*S.L,(818,586,13,30)); rect(D,812,610,24,32,'#efe2bd'); S.rendre(devant=False)
def compagnons():
    S=Scene('compagnons','soir',(.50,.52),.56,99,eau=True); S.relief([(0,470),(500,440),(1200,460)],'#5c4a58','#b0705c'); S.eau(506); F=S.F; terre(F,S,846,6); gens(F,500,856,360,'shako',S.n); gens(F,690,856,350,'shako',S.n); arbre_nu(F,980,870,520,S.n); S.rendre(flou_=1.3)
def extrait():
    S=Scene('extrait','or',g=100); table(S,lum=(.45,.45)); D=S.D; A,B,C,E=(300,130),(880,90),(960,800),(260,830); page(D,A,B,C,E,0); encre(D,A,B,C,E,15,6,ep=3); D.trait([(282,480),(922,444)],'#b89f70',6); D.rond(800,720,58,56,'#8d2f22'); D.rond(800,716,38,36,'#b04a36'); bougie(S,1070,640,110); S.rendre(devant=False)
def verdun():
    S=Scene('verdun','or',(.40,.42),.56,101); S.relief([(0,470),(600,440),(1200,460)],'#7f9688','#d9c392'); D=S.D; sol(S,520,'#9a9a5c',0,None,60); D.poly([(0,640),(500,620),(1200,650),(1200,760),(500,740),(0,770)],'#8ba3a0'); [maison(D,x,600,w,60,38,'#cf9a78','#a35c42',2) for x,w in((430,90),(530,80),(760,100),(870,90))]; eglise(D,620,606,.85,'#c08466','#8a5a48',fl=.9); [peuplier(D,x,640,h) for x,h in((120,300),(200,260),(1040,290),(1120,250))]; F=S.F; terre(F,S,858,5); gens(F,520,866,320,'haut',n); gens(F,625,866,300,'f17',n); gens(F,730,866,285,'f17',n,-1); S.rendre(flou_=1.3)
if __name__=='__main__': lancer(globals())
