"""Événements historiques dans les frises : sources, règle de présence, deux au plus par personne."""
import json, re
from commun import RACINE, site, page, Bilan

b = Bilan()
E = json.loads((RACINE / 'evenements.json').read_text())
lieux = json.loads((RACINE / 'lieux.json').read_text())
x = [e['id'] for e in E if not e['sources'] or any(not s['titre'] or not s['url'].startswith('https://') for s in e['sources'])]
b(not x, 'chaque événement a une source', x)
x = [(e['id'], l) for e in E for l in e['lieux'] if l not in lieux]
b(not x, 'lieux connus de lieux.json', x)
x = [e['id'] for e in E if not re.fullmatch(r'\d\d/\d\d/\d{4}', e['le']) or e['le'][-4:] not in e['date'] or "'" in e['quoi']]
b(not x, 'dates et apostrophes', x)
b(len({e['id'] for e in E}) == len(E), 'identifiants uniques')

TOUT = '''()=>{const r={},vu=new Set;for(const c of[...document.querySelectorAll('#gens [data-id]')]){if(vu.has(c.dataset.id))continue;vu.add(c.dataset.id);c.click();
 const li=[...document.querySelectorAll('#info .vie li')];
 (r[document.querySelector('#nom').textContent]??=[]).push({tout:li.map(l=>l.textContent),ev:li.filter(l=>l.matches('.ev')).map(l=>l.textContent),
  sans:li.filter(l=>l.matches('.ev')&&!l.querySelector('a[href^="https://"]')).length})}return r}'''
annees = lambda l: [int(m[0]) for t in l if (m := re.findall(r'(?<!\d)1[5-9]\d\d(?!\d)|20\d\d', t.split('source')[0]))]
with site() as (nav, url):
    R = {}
    for f in ('stephane', 'line'):
        g = page(nav, f'{url}#{f}-liste')
        g.wait_for_function('document.documentElement.dataset.epoque', timeout=8000)
        r = g.evaluate(TOUT)
        b(not g.erreurs, f'{f} : aucune erreur', g.erreurs)
        tous = [(n, c) for n, l in r.items() for c in l]
        print('    avec événement :', sum(bool(c['ev']) for _, c in tous), 'sur', len(tous))
        b(sum(bool(c['ev']) for _, c in tous) > 10, f'{f} : des événements s’affichent')
        b(not [n for n, c in tous if len(c['ev']) > 2], f'{f} : deux au plus par personne')
        x = [n for n, c in tous if c['ev'] and re.search(r' [A-ZÉ]\.$', n)]
        b(not x, f'{f} : rien pour les vivants', x)
        b(not [n for n, c in tous if c['sans']], f'{f} : une source pour chacun')
        x = [(n, e) for n, c in tous for e in c['ev'] if not re.search(r', à (environ )?\d+ (ans?|mois)', e) and not re.search('vers|avant', c['tout'][0]) and 'Naissance' in c['tout'][0] and annees(c['tout'][:1])]
        b(not x, f'{f} : l’âge est donné', x[:3])
        x = [n for n, c in tous if annees(c['tout']) != sorted(annees(c['tout']))]
        b(not x, f'{f} : dans l’ordre du temps', x)
        frises = {}  # même nom et même naissance : même personne, présente dans deux branches
        for n, c in tous:
            frises.setdefault((n, (c['tout'] or [''])[0]), set()).add(tuple(c['ev']))
        x = [k for k, v in frises.items() if len(v) > 1]
        b(not x, f'{f} : même frise dans chaque branche', x)
        R[f] = {n: ' | '.join(e for c in l for e in c['ev']) for n, l in r.items()}
        g.close()
    for f, qui, oui, non in (
        ('stephane', 'Firmin SAINT-AURET', 'aboli en Guadeloupe, à 8 mois', 'Anglais'),
        ('stephane', 'Médard ROBIN', 'choléra tue 298 personnes à La Désirade, à environ 29 ans', '1899'),
        ('stephane', 'Ernest Sully Jeannot SAINT-AURET', 'cyclone dévaste la Guadeloupe : près de 1 200 morts, à 6 ans', 'aboli'),
        ('stephane', 'Julie NATENDAL', 'aboli en Guadeloupe, à environ 45 ans', 'Désirade'),
        ('line', 'Emilienne Marie Louise PLOUZEAU', 'Avoine, le village voisin, à 66 ans', 'Bordeaux'),
        ('line', 'Louise Elisabeth LESOUPLE', 'réfugie à Bordeaux, à 57 ans', 'Savigny'),
        ('line', 'Magdelaine LABELLE', 'tout près de Bessens, à environ', 'crue'),
    ):
        t = R[f].get(qui, '')
        b(oui in t and non not in t, f'{qui} : {oui}', t)
    # Mort le 20/11/1865 : le choléra n'est attesté sur l'île qu'en décembre. Et un homme en âge d'être soldat n'est pas placé chez lui.
    x = [(n, t) for n, t in R['stephane'].items() if n == 'Jean Baptiste POULLIN' and 'choléra' in t]
    b(not x, 'mort avant le choléra attesté : rien', x)
    b('1914' not in R['line']['Julien André BOCHERON'], 'soldat possible en 1914 : rien', R['line']['Julien André BOCHERON'])
    g = page(nav, f'{url}#stephane')
    g.wait_for_timeout(2500)
    o = g.evaluate('''()=>{const t=n=>performance.getEntriesByType('resource').find(r=>r.name.endsWith(n))?.startTime;
      return{peint:performance.getEntriesByName('first-contentful-paint')[0].startTime,js:t('/epoque.js'),json:t('/evenements.json')}}''')
    b(o['js'] and o['js'] > o['peint'] and o['json'] > o['peint'], 'chargé après le premier affichage', o)
    g.close()
    g = nav.new_page()
    g.route('**/evenements.json', lambda r: r.abort())
    g.goto(f'{url}#stephane-liste')
    g.wait_for_timeout(1500)
    g.locator('#gens [data-id]').filter(has_text='Firmin SAINT-AURET').first.click()
    b(g.locator('#info .vie li').count() > 1 and not g.locator('#info .ev').count(), 'sans evenements.json, la fiche marche')
    g.close()
b.fin()
