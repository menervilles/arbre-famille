"""Frères et sœurs : dans la fiche, chez les parents, dans la recherche, et sans fratries.json."""
import json
from commun import RACINE, site, page, Bilan

b = Bilan()
S = json.loads((RACINE / 'fratries.json').read_text())
RELEVE = '''()=>{const r={fiches:0,lignes:0,sansMoi:[],vivants:[],large:0},vu=new Set;
 for(const c of[...document.querySelectorAll('#gens [data-id]')]){if(vu.has(c.dataset.id))continue;vu.add(c.dataset.id);c.click();
  const l=document.querySelector('#lien'),nom=document.querySelector('#nom').textContent,n=l.querySelectorAll('.fra').length;if(!n)continue;
  r.fiches++;r.lignes+=l.querySelectorAll('.fra li').length;if(/ [A-ZÉ]\\.$/.test(nom))r.vivants.push(nom);
  for(const d of l.querySelectorAll('details'))d.open=true;r.large=Math.max(r.large,l.scrollWidth-l.clientWidth)}
 return r}'''
with site() as (nav, url):
    for l, h in ((1400, 900), (390, 800)):
        for f in ('stephane', 'line'):
            g = page(nav, f'{url}#{f}-liste', l, h)
            g.wait_for_timeout(1500)
            r = g.evaluate(RELEVE)
            b(r['fiches'] > 3 and not g.erreurs, f"{l} {f} : {r['fiches']} fiches avec frères, sœurs ou enfants", (r, g.erreurs))
            b(not r['vivants'], f'{l} {f} : rien pour les vivants', r['vivants'])
            b(r['large'] <= 0, f'{l} {f} : rien ne dépasse', r['large'])
            g.close()
    g = page(nav, f'{url}#stephane-arbre')
    g.wait_for_timeout(1500)
    b(g.locator('#tree .nf').count() > 0, 'arbre : pastilles « +4 »')
    g.click('#cher')
    g.fill('#q', 'octavien jules')
    g.wait_for_timeout(300)
    g.locator('#rl button').first.click()
    g.wait_for_timeout(800)
    b(g.locator('#lien details[open] h4').inner_text() == 'Octavien Jules MENERVILLE' and not g.erreurs, 'recherche : ouvre la fiche au bon endroit', g.erreurs)
    g.close()
    g = nav.new_page()
    erreurs = []
    g.on('pageerror', lambda e: erreurs.append(str(e)))
    g.route('**/fratries.json', lambda r: r.abort())
    g.goto(f'{url}#stephane-liste')
    g.wait_for_timeout(1500)
    g.locator('#gens [data-id]').nth(8).click()
    b(g.inner_text('#nom') != '' and not erreurs, 'sans fratries.json, la fiche marche encore', erreurs)
b.fin()
