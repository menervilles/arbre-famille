"""Preuve par événement, département des lieux, place dans le récit, éventail au clavier."""
import json, subprocess
from commun import RACINE, site, page, Bilan

b = Bilan()

# Événements prouvés, sans navigateur
CAS = [
    ({'nom': 'Jean X', 'naissance': '01/02/1850', 'sources': [{'type': 'acte', 'titre': 'Acte de naissance n° 3 de Jean X, 02/02/1850'}]}, 'n'),
    ({'nom': 'Jean X', 'naissance': '01/02/1850', 'sources': [{'type': 'acte', 'titre': 'Acte de naissance de son fils Paul X, 05/06/1880'}]}, ''),
    ({'nom': 'Jean X', 'naissance': '01/02/1850', 'sources': [{'type': 'arbre', 'titre': 'Naissance de Jean, 1850'}]}, ''),
    ({'nom': 'Jean X', 'naissance': '01/02/1850', 'deces': '03/04/1910', 'mariages': [{'date': '05/06/1875'}], 'sources': [{'type': 'acte', 'titre': 'Acte de naissance n° 3, 1850, avec son décès en marge'}, {'type': 'acte', 'titre': 'Mariage X et Y, 5 juin 1875'}]}, 'nmd'),
    ({'nom': 'Jean X', 'mariages': [{'date': '05/06/1875'}, {'date': '01/01/1890'}], 'sources': [{'type': 'acte', 'titre': 'Mariage X et Y, 5 juin 1875'}]}, ''),
    ({'nom': 'Jean X', 'deces': 'janvier 1790', 'sources': [{'type': 'registre', 'titre': 'Sépulture du sieur X, janvier 1790'}]}, 'd'),
]
code = "import {actesVus} from './js/preuve.js';console.log(JSON.stringify(JSON.parse(process.argv[1]).map(actesVus)))"
r = json.loads(subprocess.run(['node', '--input-type=module', '-e', code, json.dumps([c for c, _ in CAS])], cwd=RACINE, capture_output=True, text=True, check=True).stdout)
b(r == [a for _, a in CAS], 'actes vus : un acte compte pour son événement, pas pour celui d’un proche', r)

HAUT = "a=>{const c=document.querySelector('#chap-'+a).getBoundingClientRect();return Math.round(c.top)}"
with site() as (nav, url):
    for famille, qui, titre, texte in (('line', 'adrien-auguste-sourdais', 'Prouvé en partie', 'Actes vus : naissance et mariage. Pas encore vu : décès.'), ('stephane', 'guillaume-fayette', '', '')):
        g = page(nav, f'{url}#{famille}/{qui}')
        g.wait_for_timeout(2500)
        t = g.inner_text('#info .pv')
        b(titre in t and texte in t and not g.erreurs, f'{qui} : preuve détaillée', (t, g.erreurs))
        g.close()
    g = page(nav, f'{url}#line/auguste-sourdais')
    g.wait_for_timeout(2500)
    t = g.inner_text('#info .vie')
    b(t.count('(Indre-et-Loire)') >= 1 and t.count('Savigny (Indre-et-Loire)') <= 1, 'frise : le département suit la première mention du lieu', t)
    g.close()

    # Récit : l’adresse suit la lecture, et y ramène
    for l, h in ((390, 844), (1400, 900)):
        g = page(nav, f'{url}#stephane-recit/1848', l, h)
        g.wait_for_timeout(4000)
        y = g.evaluate(HAUT, '1848')
        b(-60 < y < h / 2 and g.evaluate('location.hash') == '#stephane-recit/1848' and not g.erreurs, f'{l} récit : le lien ouvre le chapitre', (y, g.evaluate('location.hash'), g.erreurs))
        g.reload()
        g.wait_for_timeout(4000)
        y = g.evaluate(HAUT, '1848')
        b(-60 < y < h / 2, f'{l} récit : recharger garde le chapitre', y)
        g.mouse.move(l / 2, h / 2)
        g.mouse.wheel(0, 50)
        g.evaluate("document.querySelector('#chap-1754').scrollIntoView()")
        g.wait_for_timeout(700)
        b(g.evaluate('location.hash') == '#stephane-recit/1754', f'{l} récit : l’adresse suit la lecture', g.evaluate('location.hash'))
        n = g.evaluate('history.length')
        g.evaluate("document.querySelector('#chap-1664').scrollIntoView()")
        g.wait_for_timeout(700)
        b(g.evaluate('location.hash') == '#stephane-recit' and g.evaluate('history.length') == n, f'{l} récit : sans étape de plus dans l’historique', g.evaluate('location.hash'))
        g.evaluate("document.querySelector('[data-f=line]').click()")
        g.wait_for_timeout(1200)
        b(g.evaluate('location.hash') == '#line-recit', f'{l} récit : l’autre famille commence au début', g.evaluate('location.hash'))
        g.close()
    c = nav.new_context(viewport={'width': 1400, 'height': 900}, permissions=['clipboard-read', 'clipboard-write'])
    g = c.new_page()
    g.goto(f'{url}#line-recit')
    g.wait_for_timeout(3000)
    g.locator('#chap-1917 [data-envoi]').click()
    g.wait_for_timeout(500)
    b(g.evaluate('navigator.clipboard.readText()').endswith('/p/line/recit-1917.html') and 'copié' in g.inner_text('#chap-1917 .envoi'), 'récit : partager un chapitre')
    c.close()

    # Éventail au clavier : un seul arrêt avec Tab, puis les flèches
    g = page(nav, f'{url}#line')
    g.wait_for_timeout(2500)
    b(g.locator('#fan [tabindex="0"]').count() == 1, 'clavier : un seul arrêt dans l’éventail', g.locator('#fan [tabindex="0"]').count())
    actif = "document.activeElement.getAttribute('aria-label')||''"
    g.evaluate("document.querySelector('#fan [tabindex=\"0\"]').focus()")
    suite = []
    for touche in ('ArrowUp', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowLeft'):
        g.keyboard.press(touche)
        g.wait_for_timeout(500)
        suite.append(g.evaluate(actif).split(',')[0])
    b(suite[0].startswith('Bernard') and suite[1].startswith('Monique') and 'SOURDAIS' in suite[2] and 'Adrien' in suite[3] and suite[4] == suite[2] and 'RIMONT' in suite[5], 'clavier : flèches vers les parents, l’enfant et les voisins', suite)
    g.keyboard.press('Enter')
    g.wait_for_timeout(900)
    b('RIMONT' in g.inner_text('#nom') and 'RIMONT' in g.evaluate(actif) and not g.erreurs, 'clavier : Entrée ouvre la fiche et garde la place', (g.inner_text('#nom'), g.erreurs))
    avant = g.evaluate("document.querySelector('.scene').scrollTop")
    g.keyboard.press('Tab')
    b('PATH' not in g.evaluate('document.activeElement.tagName.toUpperCase()') and not avant, 'clavier : Tab sort de l’éventail', g.evaluate('document.activeElement.outerHTML.slice(0,80)'))
    g.close()
b.fin()
