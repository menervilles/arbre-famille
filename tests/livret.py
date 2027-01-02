"""Version à imprimer : tout y est, rien sur les vivants, pistes marquées. Et le lien vers les données."""
import json, re, subprocess, tempfile
from pathlib import Path
from commun import RACINE, site, page, Bilan

b = Bilan()
F = json.loads((RACINE / 'famille.json').read_text())
plat = lambda t: re.sub(r'\s+', '', t.replace('\u00ad', ''))


def lire(n):
    yield n
    for p in n.get('parents', []):
        yield from lire(p)


with site() as (nav, url), tempfile.TemporaryDirectory() as tmp:
    for f, theme in (('line', 'light'), ('stephane', 'dark')):
        gens = [n for n in lire(F[f]['arbre']) if not n.get('voir')]
        g = page(nav, f'{url}#{f}-liste', color_scheme=theme)
        g.wait_for_selector('#imprimer:not([disabled])')
        g.evaluate('window.print = () => { window.imprime = document.querySelector("#livret")?.textContent.length }')
        g.click('#imprimer')
        g.wait_for_function('window.imprime')
        b(g.evaluate('window.imprime') > 20000 and not g.erreurs, f'{f} : le livret est écrit avant l’impression', g.erreurs)
        b(not g.is_visible('#livret'), f'{f} : rien ne change à l’écran')
        pdf = Path(tmp) / f'{f}.pdf'
        g.pdf(path=str(pdf), prefer_css_page_size=True, print_background=False)
        texte = subprocess.run(['pdftotext', '-layout', str(pdf), '-'], capture_output=True, text=True).stdout
        pages = texte.count('\f')
        vides = [i + 1 for i, x in enumerate(texte.split('\f')[:pages]) if len(plat(x)) < 60]
        b(10 < pages < len(gens) / 2 and not vides, f'{f} : {pages} pages pour {len(gens)} personnes, aucune vide', vides)
        t = plat(texte)
        photos = [n['portrait'] for n in gens if n.get('portrait')]
        chargees = g.evaluate('[...document.querySelectorAll("#livret figure img")].filter((i) => i.naturalWidth).length')
        b(chargees == len(photos) and all(plat(x['credit']) in plat(g.inner_text('#livret') or g.text_content('#livret')) for x in photos), f'{f} : {len(photos)} portrait, avec la mention des archives', chargees)
        x = [n['nom'] for n in gens if plat(n['nom']) not in t]
        b(not x, f'{f} : tous les ancêtres y sont', x)
        brut = plat(g.evaluate('document.querySelector("#livret").textContent'))
        x = [h['titre'] for n in gens if not n.get('masque') for h in n.get('histoire', []) if plat(h['titre']) not in brut or plat(h['texte']) not in brut]
        b(not x, f'{f} : toutes les histoires y sont', x)
        b(re.search(r'v\d+\.\d+\.\d+, mise à jour le', texte.split('\f')[0]), f'{f} : version et date sur la couverture')
        vivants = g.evaluate('[...document.querySelectorAll("#livret .vivant")].map(e => e.textContent)')
        x = [v for v in vivants if re.search(r'\d', v)]
        b(len(vivants) == sum(bool(n.get('masque')) for n in gens) and not x, f'{f} : rien sur les vivants', vivants)
        pistes = g.evaluate('document.querySelectorAll("#livret .gens .piste > em").length')
        b(pistes == sum(bool(n.get('hypothese')) for n in gens), f'{f} : chaque piste est marquée', pistes)
        b(g.evaluate('document.title') == 'Nos arbres généalogiques', f'{f} : le titre de la page est remis')
        g.close()

    # Ctrl+P sans passer par le bouton, puis changement de famille
    g = page(nav, f'{url}#line')
    g.wait_for_selector('#imprimer:not([disabled])', state='attached')
    g.wait_for_timeout(1000)  # le livret arrive quand la page est au calme
    titre = lambda: g.evaluate('(dispatchEvent(new Event("beforeprint")), document.querySelector("#livret h1").textContent)')
    b('Line' in titre(), 'impression du navigateur : livret de Line')
    g.click('[data-f=stephane]')
    g.wait_for_timeout(800)
    b('Stéphane' in titre(), 'le livret suit la famille affichée')
    g.close()

    for l, h in ((1400, 900), (360, 740)):
        g = page(nav, f'{url}#line', l, h)
        g.wait_for_function('document.querySelector("#ver").textContent')
        ver = g.inner_text('#ver')
        b(re.fullmatch(r'v\d+\.\d+\.\d+ du \d\d/\d\d/\d{4}', ver) and g.is_visible('#ver'), f'{l} : version et date sous le titre', ver)
        g.close()
        g = page(nav, f'{url}#line-liste', l, h)
        g.wait_for_selector('#imprimer:not([disabled])')
        with g.expect_download() as d:
            g.click('#donnees')
        b(json.loads(Path(d.value.path()).read_text()).keys() == F.keys(), f'{l} : données téléchargées, {d.value.suggested_filename}')
        b(g.evaluate('document.documentElement.scrollWidth') <= l, f'{l} : pas de défilement horizontal')
        g.close()
b.fin()
