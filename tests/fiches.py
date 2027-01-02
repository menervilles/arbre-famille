"""Fiches : chacune s'ouvre, avec son niveau de preuve et sa frise. Recherche d'une personne."""
from commun import site, page, Bilan

b = Bilan()
TOUT = '''()=>{const r={n:0,sansPreuve:[],sansFrise:[],vivants:[]},vu=new Set;for(const c of[...document.querySelectorAll('#gens [data-id]')]){if(vu.has(c.dataset.id))continue;vu.add(c.dataset.id);c.click();r.n++;
 const nom=document.querySelector('#nom').textContent,i=document.querySelector('#info'),vivant=/ [A-ZÉ]\\.$/.test(nom);
 if(vivant){if(/\\d{4}/.test(i.textContent)||i.querySelector('.vie,.me,.pv'))r.vivants.push(nom);continue}
 if(!i.querySelector('.pv'))r.sansPreuve.push(nom);if(!i.querySelector('.vie'))r.sansFrise.push(nom)}return r}'''

with site() as (nav, url):
    for l, h in ((1400, 900), (390, 800)):
        for f in ('stephane', 'line'):
            g = page(nav, f'{url}#{f}-liste', l, h)
            g.wait_for_timeout(1500)
            r = g.evaluate(TOUT)
            b(r['n'] > 100 and not g.erreurs, f"{l} {f} : {r['n']} fiches ouvertes sans erreur", g.erreurs)
            b(not r['vivants'], f'{l} {f} : rien sur les vivants', r['vivants'])
            b(not r['sansPreuve'], f'{l} {f} : niveau de preuve partout', r['sansPreuve'])
            print('    sans date ni lieu :', len(r['sansFrise']))
            b(g.evaluate('document.documentElement.scrollWidth') <= l, f'{l} {f} : pas de défilement horizontal')
            g.close()
    g = page(nav, f'{url}#stephane-liste')
    g.wait_for_timeout(1500)
    for qui, attendu in (('Ambroise MENERVILLE', 'Sa mère'), ('Jean Baptiste ROBERT', 'Son père'), ('Firmin SAINT-AURET', 'Ses parents')):
        g.locator('#gens [data-id]').filter(has_text=qui).first.click()
        titre = g.locator('#lien h3').first.text_content()
        b(titre == attendu, f'parents de {qui} : « {attendu} »', titre)
    g.close()
    g = page(nav, f'{url}#line-liste/adrien-auguste-sourdais', 390, 800)
    g.wait_for_timeout(2000)
    charge = '''(s)=>{const i=document.querySelector(s);return Boolean(i&&i.offsetWidth&&i.src)}'''
    b(g.evaluate(charge, '#por') and g.evaluate(charge, '#info .por img'), 'portrait : dans le rond et en grand')
    b('3R318' in g.inner_text('#info .por'), 'portrait : source affichée')
    g.close()
    g = page(nav, f'{url}#line-liste/emilienne-marie-louise-plouzeau')
    g.wait_for_timeout(2000)
    b(not g.evaluate(charge, '#por'), 'portrait : rien quand il n’y en a pas')
    g.locator('.fra summary').filter(has_text='Emile').first.click()
    b(g.evaluate(charge, '.fra .por img') and not g.erreurs, 'portrait : dans la fratrie', g.erreurs)
    g.close()
    for v in ('stephane', 'stephane-liste'):
        g = page(nav, f'{url}#{v}')
        g.wait_for_timeout(1500)
        g.click('#cher')
        g.fill('#q', 'jeanne mora')
        g.wait_for_timeout(300)
        g.locator('#rl button').first.click()
        g.wait_for_timeout(1000)
        b('MORA' in g.inner_text('#nom') and not g.erreurs, f'recherche depuis #{v}', (g.inner_text('#nom'), g.erreurs))
        g.close()
b.fin()
