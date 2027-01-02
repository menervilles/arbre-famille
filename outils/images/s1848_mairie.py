# Scène « mairie » de 1848 : Reine et sa famille devant l'officier, 20 septembre 1848.
# SCENE=dossier python3 s1848_mairie.py images/1848   (images sorties de ComfyUI, modèle Z-Image Turbo)
#
# Ce qui vient des documents : les dix personnes et leurs âges (registre des nouveaux libres, n° 855 à 864) ;
# les vêtements (Félix Longin, Voyage à la Guadeloupe, 1848, p. 224-225 : culotte de toile jaune, chemise et
# jupon de guingan, mouchoir sur la tête, vieux chapeau). Imaginés : les visages et la salle.
# L'officier, Jean Baptiste Zénon, reste flou et de dos : on ne sait rien de son apparence.
#
# Chaque groupe est peint seul sur un fond gris uni, lumière de droite, avec la même phrase de style :
# « Painterly digital concept art illustration … visible confident brushstrokes, chiaroscuro, warm ochre, umber and
# muted blue palette … isolated on a completely plain flat light grey background, no floor, no furniture, no shadow. »
from monter import *
f=np.asarray(Image.open(D+'2.png').convert('RGB')).astype(np.float32)
f=cv2.GaussianBlur(f,(0,0),1.3); f=np.clip(f*1.1+5,0,255)
f=np.dstack([f,np.full(f.shape[:2],255,np.float32)])
fond=pose(f,-95,-71,1.392)
fr=pose(etal(ouvre('freres'),.84,(1.04,.97,.87),.07),185,318,.70,.5)
am=pose(etal(ouvre('ambroise'),.97,(1.03,.98,.9),.02),668,262,.80)
re=pose(etal(ouvre('reine'),1.0,(1.03,.98,.9)),512,330,.86)
ga=pose(etal(ouvre('garcons'),1.0,(1.03,.98,.9)),222,585,.55)
b=ouvre('bureau',3); bu=pose(etal(b,.93,(1.02,.97,.9)),-140,320,1.34)
o=ouvre('officier'); o[:165,...,3]=0
of=pose(etal(o,.60),1130,690,.98,10)
# Rayons de la fenêtre et poussière
rng=np.random.default_rng(1848); T=(H+MH+MB,W+MG+MD)
r=np.zeros(T,np.float32)
for x0,x1,force in ((1290,1345,.9),(1365,1400,.7),(1420,1500,1.)):
    pts=np.array([[x0,300],[x1,330],[x1-820,1260],[x0-960,1260]],np.int32)+[MG,MH]
    m=np.zeros(T,np.float32); cv2.fillPoly(m,[pts],float(force)); r=np.maximum(r,m)
r=cv2.GaussianBlur(r,(0,0),16); yy=np.mgrid[0:T[0],0:T[1]][0]; r*=np.clip(1.15-(yy-MH)/H*.95,0,1)*.40
p=np.zeros(T,np.float32)
for _ in range(210):
    x,y=rng.integers(200,1560)+MG,rng.integers(260,1150)+MH; cv2.circle(p,(int(x),int(y)),int(rng.choice([1,1,2,3])),float(rng.uniform(.25,.9)),-1)
p=cv2.GaussianBlur(p,(0,0),1.1)*np.clip(r*7,.12,1)
def lueur(a,c=(255,222,160)): return Image.fromarray(np.dstack([np.full(T,v,np.float32) for v in c]+[np.clip(a,0,1)*255]).astype(np.uint8),'RGBA')
plans=[('fond',fond),('freres',fr),('ambroise',am),('reine',re),('rayons',lueur(r)),('garcons',ga),('bureau',bu),('poussiere',lueur(p)),('officier',of)]
if __name__=='__main__':
    vue(*[t for _,t in plans]).save(D+'vue.png')
    if len(sys.argv)>1:
        os.makedirs(sys.argv[1],exist_ok=True)
        print(json.dumps({n:ecrire(sys.argv[1],'mairie-'+n,t,*((.35,70) if n in('officier','rayons') else (.72,76))) for n,t in plans}))
