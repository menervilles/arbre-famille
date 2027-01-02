"""Remet chaque plan des scènes en hauteur sur une toile entière (1000 x 1400), pour qu'un recadrage garde les plans alignés"""
from PIL import Image
def poser(f,x,y,l,sortie,larg=900,q=60):
    i=Image.open(f).convert('RGBA'); i=i.resize((l,round(i.height*l/i.width)),Image.LANCZOS); t=Image.new('RGBA',(1000,1400),i.getpixel((l//2,0))[:3]+(0,)); t.alpha_composite(i,(x,y)); t.resize((larg,round(larg*1.4)),Image.LANCZOS).save(sortie,quality=q,method=6,alpha_quality=70)
poser('c-mer.webp',0,780,1000,'c-mer-p.webp'); poser('c-navire.webp',330,475,400,'c-navire-p.webp',q=70); poser('c-brume.webp',0,690,1000,'c-brume-p.webp',600,40)
poser('e-mer.webp',0,760,1000,'e-mer-p.webp'); poser('e-navire.webp',520,588,230,'e-navire-p.webp',q=70); poser('e-brume.webp',0,650,1000,'e-brume-p.webp',600,40)
poser('b-brume.webp',0,740,1000,'b-brume-p.webp',600,40); poser('d-brume.webp',0,690,1000,'d-brume-p.webp',600,40)
