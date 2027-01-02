"""Images des aperçus de liens (WhatsApp, SMS), en 1200 x 630 : images/apercus/*.jpg

python3 outils/apercus.py              toutes
python3 outils/apercus.py 1848 line    seulement celles-là

À relancer pour un chapitre quand sa scène d'ouverture change (tests/apercus.py le signale), et après un nouveau portrait.
"""
import hashlib, io, json, re, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE / 'tests'))
from commun import site
from PIL import Image

OU = RACINE / 'images' / 'apercus'
L, H = 1200, 630
POIDS = 290_000  # WhatsApp refuse les images trop lourdes
FAMILLES = {'line': 'Famille de Line', 'stephane': 'Famille de Stéphane'}


def empreinte(annee):
    """Résumé des peintures d'ouverture d'un chapitre, pour savoir si l'aperçu est encore bon."""
    somme = hashlib.sha256()
    for f in sorted((RACINE / 'images' / annee).glob('ouv-*.webp')):
        somme.update(f.name.encode() + f.read_bytes())
    return somme.hexdigest()[:16]


def chapitres():
    texte = (RACINE / 'js' / 'recit.js').read_text()
    return {a: f for f in FAMILLES for a in re.findall(r'chapitre(\d{4})', re.search(rf'  {f}: \[(.*?)\]', texte, re.S)[1])}


def portraits():
    """Portraits des ancêtres : un frère ou une sœur n'a pas de lien à lui."""
    def lire(n):
        if n.get('portrait'):
            yield n['portrait']
        for p in n.get('parents', []):
            yield from lire(p)
    familles = json.loads((RACINE / 'famille.json').read_text())
    return {Path(p['image']).stem: p for f in familles.values() for p in lire(f['arbre'])}


def garder(nom, capture):
    im = Image.open(io.BytesIO(capture)).convert('RGB').resize((L, H), Image.LANCZOS)
    for qualite in range(88, 40, -4):
        sortie = io.BytesIO()
        im.save(sortie, 'JPEG', quality=qualite, optimize=True, progressive=True)
        if sortie.tell() <= POIDS:
            break
    OU.mkdir(exist_ok=True)
    (OU / f'{nom}.jpg').write_bytes(sortie.getvalue())
    print(nom, sortie.tell() // 1000, 'Ko')


CHAPITRE = '''(annee) => {
  const scene = document.querySelector(`#chap-${annee} .toile`);
  document.body.replaceChildren(scene);
  const style = document.createElement('style');
  style.textContent = `body{margin:0!important;padding:0!important;overflow:hidden!important;background:#111}
    .toile{position:fixed!important;inset:0!important;width:1200px!important;height:630px!important;max-width:none!important;margin:0!important;border-radius:0!important}
    *{animation:none!important;transition:none!important}`;
  document.head.append(style);
}'''
CARTE = '''({ titre, sous, svg, portrait, credit }) => {
  document.body.innerHTML = `<div id="carte">${portrait ? `<img src="${portrait}" alt="">` : svg}
    <div>${titre ? `<b>${titre}</b>` : ''}<span>${sous}</span></div></div>`;
  const style = document.createElement('style');
  style.textContent = `body{margin:0!important;padding:0!important;overflow:hidden!important}
    #carte{position:fixed;inset:0;width:1200px;height:630px;background:#2b0d1a;color:#ffd9e2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;font-family:'Roboto Flex',sans-serif;text-align:center}
    #carte svg{width:640px;height:330px}
    #carte img{height:540px;border-radius:36px}
    #carte div{display:grid;gap:4px}
    #carte b{font-size:64px;line-height:1.1;font-weight:800}
    #carte span{font-size:${portrait ? 22 : 36}px}`;
  document.head.append(style);
}'''


def main(voulus):
    chaps, portr = chapitres(), portraits()
    noms = voulus or ['accueil', *FAMILLES, *chaps, *portr]
    fichier = OU / 'empreintes.json'
    empreintes = json.loads(fichier.read_text()) if fichier.exists() else {}
    icone = (RACINE / 'favicon.svg').read_text().replace('viewBox="0 0 64 64"', 'viewBox="0 15 64 33"')
    with site() as (nav, url):
        for nom in noms:
            g = nav.new_page(viewport={'width': L, 'height': H}, color_scheme='dark', reduced_motion='reduce')
            g.goto(f'{url}#{chaps[nom]}-recit/{nom}' if nom in chaps else url)
            g.wait_for_timeout(2500)
            if nom in chaps:
                g.wait_for_selector(f'#chap-{nom} .toile')
                g.evaluate('(a) => document.querySelectorAll(`#chap-${a} .toile img`).forEach((i) => { i.loading = "eager"; })', nom)
                g.evaluate(CHAPITRE, nom)
                empreintes[nom] = empreinte(nom)
            elif nom in portr:
                g.evaluate(CARTE, {'portrait': portr[nom]['image'], 'sous': portr[nom]['credit']})
            else:
                titre, sous = ('Nos arbres généalogiques', 'Familles de Line et de Stéphane') if nom == 'accueil' else (FAMILLES[nom], 'Nos arbres généalogiques')
                g.evaluate(CARTE, {'titre': titre, 'sous': sous, 'svg': icone})
            g.wait_for_function('[...document.images].every((i) => i.complete && i.naturalWidth)')
            g.wait_for_timeout(600)
            garder(nom, g.screenshot())
            g.close()
    fichier.write_text(json.dumps(empreintes, indent=2, sort_keys=True) + '\n')


if __name__ == '__main__':
    main(sys.argv[1:])
