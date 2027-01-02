"""Aperçus de liens pour WhatsApp : une page par ancêtre et par chapitre, rien sur les vivants, et chacune mène au bon endroit."""
import html, json, re, sys
from commun import RACINE, site, page, Bilan
from PIL import Image

sys.path.insert(0, str(RACINE / 'outils'))
from apercus import chapitres, empreinte

b = Bilan()
SITE = 'https://menervilles.github.io/arbre-famille/'
pages = {str(f.relative_to(RACINE)): f.read_text() for f in (RACINE / 'p').rglob('*.html')}
champ = lambda t, c: html.unescape((re.search(rf'<meta\s+property="og:{c}"\s+content="([^"]*)"', t) or ['', ''])[1])

F = json.loads((RACINE / 'famille.json').read_text())


def lire(n):
    yield n
    for p in n.get('parents', []):
        yield from lire(p)


for famille, f in F.items():
    gens = [n for n in lire(f['arbre']) if not n.get('voir')]
    siennes = {k: t for k, t in pages.items() if k.startswith(f'p/{famille}/')}
    titres = [champ(t, 'title') for k, t in siennes.items() if not re.search(r'/(recit-\d+|lien)\.html$', k)]
    b(sorted(titres) == sorted(n['nom'] for n in gens if not n.get('masque') and not n.get('inconnu')), f'{famille} : une page par ancêtre connu', (len(titres), len(gens)))
    vivants = [n['nom'] for n in gens if n.get('masque')]
    x = [(k, v) for k, t in siennes.items() for v in vivants if v in html.unescape(t)]
    b(vivants and not x, f'{famille} : aucune personne vivante', x)
    n = len([c for c, fam in chapitres().items() if fam == famille])
    b(len([k for k in siennes if '/recit-' in k]) == n, f'{famille} : une page par chapitre ({n})')

x = [k for k, t in pages.items() if not champ(t, 'title') or not 10 < len(champ(t, 'description')) <= 201 or champ(t, 'url') != SITE + k or 'undefined' in t or 'noindex' not in t]
b(not x, f'{len(pages)} pages complètes, non référencées par les moteurs', x[:5])
images = {champ(t, 'image') for t in [*pages.values(), (RACINE / 'index.html').read_text()]}
x = []
for i in images:
    f = RACINE / i.removeprefix(SITE)
    if not i.startswith(SITE) or not f.exists() or Image.open(f).size != (1200, 630) or f.stat().st_size > 300_000:
        x.append(i)
b(not x and len(images) > 14, 'images en 1200 x 630, moins de 300 Ko', x)
notees = json.loads((RACINE / 'images/apercus/empreintes.json').read_text())
x = [a for a in chapitres() if notees.get(a) != empreinte(a)]
b(not x, 'images des chapitres à jour', f"lancer « python3 outils/apercus.py {' '.join(x)} »")

with site() as (nav, url):
    lieu = '()=>location.pathname+location.hash'
    for chemin, voulu, texte in (
        ('p/stephane/reine-menerville.html', '/#stephane/reine-menerville', 'Reine'),
        ('p/line/recit-1917.html', '/#line-recit/1917', '1917'),
        ('p/stephane/lien.html#firmin-saint-auret/louise-saint-auret', '', 'ancêtre'),
    ):
        g = page(nav, url + chemin, 390, 844)
        g.wait_for_timeout(3500)
        ou = g.evaluate(lieu)
        b((ou == voulu or not voulu) and texte in g.inner_text('body') and not g.erreurs, f'{chemin} mène au site', (ou, g.erreurs))
        if 'lien.html' in chemin:
            b(g.locator('#par[open]').count() == 1 and 'Firmin' in g.inner_text('#par') and 'Louise' in g.inner_text('#par'), 'le lien entre deux personnes s’ouvre', ou)
        g.close()

    # Fiche renommée ou redatée : GitHub Pages sert 404.html à l'ancienne adresse
    g = nav.new_page()
    g.route('**/p/stephane/*.html', lambda r: r.fulfill(status=404, content_type='text/html', body=(RACINE / '404.html').read_text()))
    g.goto(f'{url}p/stephane/reine-menerville-1790.html')
    g.wait_for_timeout(2500)
    b('Reine' in g.inner_text('#nom'), 'un ancien lien retrouve la personne', g.url)
    g.close()
b.fin()
