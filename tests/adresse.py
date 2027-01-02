"""Adresse et recherche : un lien par personne, bouton Partager, bouton Retour, recherche par métier et dans les histoires."""
from commun import site, page, Bilan

b = Bilan()
OUVRIR = "q=>[...document.querySelectorAll('#gens [data-id]')].find(e=>e.textContent.includes(q)).click()"
ETAT = "()=>({nom:document.querySelector('#nom').textContent,hash:location.hash,feuille:document.querySelector('#pan').className.match(/peek|plein/)?.[0]??'',vue:document.querySelector('[data-v][aria-pressed=true]').dataset.v,fam:document.documentElement.dataset.fam,n:history.length})"


def chercher(g, texte):
    g.evaluate("document.querySelector('#cher').click()")
    g.wait_for_selector('#rech[open]')
    g.fill('#q', texte)
    g.wait_for_timeout(300)


with site() as (nav, url):
    for l, h in ((1400, 900), (390, 800)):
        petit = l < 1100
        # Lien direct vers une fiche
        g = page(nav, f'{url}#stephane/reine-menerville', l, h)
        g.wait_for_timeout(2000)
        e = g.evaluate(ETAT)
        b('Reine' in e['nom'] and e['vue'] == 'fan' and e['hash'] == '#stephane/reine-menerville', f'{l} : le lien ouvre la fiche', e)
        b(not petit or e['feuille'] == 'peek', f'{l} : la fiche est visible à l’arrivée', e)
        b('Reine' in g.title(), f'{l} : le titre de l’onglet nomme la personne', g.title())
        b(not g.erreurs, f'{l} : sans erreur', g.erreurs)
        g.close()

        # Retour et suivant
        g = page(nav, f'{url}#stephane-liste', l, h)
        g.wait_for_timeout(1800)
        debut = g.evaluate(ETAT)
        g.evaluate(OUVRIR, 'Reine')
        g.wait_for_timeout(300)
        reine = g.evaluate(ETAT)
        g.evaluate(OUVRIR, 'Reine')
        b(reine['hash'] == '#stephane-liste/reine-menerville', f'{l} : l’adresse suit la fiche', reine)
        b(g.evaluate('history.length') == reine['n'], f'{l} : la même fiche ne compte qu’une fois')
        g.evaluate(OUVRIR, 'Guillaume FAYETTE')
        g.wait_for_timeout(300)
        g.evaluate("document.querySelector('[data-v=carte]').click()")
        g.wait_for_timeout(1200)
        g.evaluate("document.querySelector('[data-f=line]').click()")
        g.wait_for_timeout(1500)
        b(g.evaluate(ETAT)['hash'] == '#line-carte', f'{l} : l’adresse suit la famille', g.evaluate(ETAT))
        vus = []
        for _ in range(4):
            g.go_back()
            g.wait_for_timeout(900)
            e = g.evaluate(ETAT)
            vus.append((e['fam'], e['vue'], e['nom'].split()[0]))
        voulu = [('stephane', 'carte', 'Guillaume'), ('stephane', 'liste', 'Guillaume'), ('stephane', 'liste', 'Reine'), ('stephane', 'liste', debut['nom'].split()[0])]
        b(vus == voulu, f'{l} : Retour repasse par chaque fiche, vue et famille', vus)
        b(e['feuille'] == '', f'{l} : au point de départ, la fiche est refermée', e)
        g.go_forward()
        g.wait_for_timeout(500)
        b('Reine' in g.evaluate(ETAT)['nom'], f'{l} : Suivant marche aussi')
        g.reload()
        g.wait_for_timeout(1500)
        b('Reine' in g.evaluate(ETAT)['nom'] and not g.erreurs, f'{l} : recharger garde la fiche', (g.evaluate(ETAT), g.erreurs))
        # Retour ramène aussi la liste à sa place
        for q in ('jeannot saint auret', 'perrine mousut'):
            chercher(g, q)
            g.locator('#rl button').first.click()
            g.wait_for_timeout(900)
        g.go_back()
        g.wait_for_timeout(900)
        y = g.evaluate("(()=>{const r=document.querySelector('#gens .sel').getBoundingClientRect();return[document.querySelector('#nom').textContent,r.top,r.bottom,innerHeight]})()")
        b('SAINT-AURET' in y[0] and y[1] > -5 and y[2] < y[3], f'{l} : Retour remet la liste à sa place', y)
        x = g.locator('#partager').bounding_box()
        b(bool(x) and x['y'] + x['height'] < h and x['width'] >= 44, f'{l} : Partager se voit sans défiler', x)
        g.close()

    # Adresses anciennes, fausses ou ambiguës
    for adresse, fam, vue, nom in (
        ('', 'line', 'fan', 'Line'),
        ('#stephane', 'stephane', 'fan', 'Stéphane'),
        ('#line-liste', 'line', 'liste', 'Line'),
        ('#stephane/personne-inconnue', 'stephane', 'fan', 'Stéphane'),
        ('#nimporte/quoi', 'line', 'fan', 'Line'),
        ('#stephane/michel-robin', 'stephane', 'fan', 'Michel'),
        ('#stephane/michel-robin-1999', 'stephane', 'fan', 'Michel'),
        ('#stephane-carte/francois-siminiaty', 'stephane', 'carte', 'François'),
    ):
        g = page(nav, url + adresse)
        g.wait_for_timeout(1500)
        e = g.evaluate(ETAT)
        b((e['fam'], e['vue'], e['nom'].split()[0]) == (fam, vue, nom) and not g.erreurs, f'adresse « {adresse} »', (e, g.erreurs))
        g.close()

    # Chaque ancêtre a son adresse, et elle ramène à lui
    g = page(nav, f'{url}#stephane')
    g.wait_for_timeout(1500)
    x = g.evaluate("""async()=>{const {personnes}=await import('/js/donnees.js'),{adresseDe,personneNommee}=await import('/js/adresse.js');
      const faux=[],vues=new Set;for(const f in personnes)for(const p of personnes[f]){if(p.doublon)continue;const a=adresseDe(f,'fan',p);
      if(vues.has(a)||!/^#[a-z]+(\\/[a-z0-9-]+)?$/.test(a))faux.push(a);vues.add(a);if(p.generation&&personneNommee(f,a.split('/')[1])!==p)faux.push(p.nom)}return[vues.size,faux]}""")
    b(x[0] > 450 and not x[1], f'{x[0]} adresses, toutes différentes', x[1][:8])
    g.close()

    # Partager : menu du téléphone, sinon copie du lien
    c = nav.new_context(viewport={'width': 390, 'height': 800}, has_touch=True, is_mobile=True)
    c.add_init_script("navigator.share=async d=>{window.partage=d}")
    g = c.new_page()
    g.goto(f'{url}#stephane-liste/reine-menerville')
    g.wait_for_timeout(2000)
    g.locator('#partager').tap()
    g.wait_for_timeout(600)
    d = g.evaluate('window.partage') or {}
    b(d.get('url', '').endswith('/p/stephane/reine-menerville.html') and 'Reine' in d.get('title', ''), 'téléphone : ouvre le menu de partage', d)
    c.close()
    c = nav.new_context(viewport={'width': 1400, 'height': 900}, permissions=['clipboard-read', 'clipboard-write'])
    g = c.new_page()
    g.goto(f'{url}#stephane/reine-menerville')
    g.wait_for_timeout(2000)
    g.click('#partager')
    g.wait_for_timeout(500)
    b(g.evaluate('navigator.clipboard.readText()').endswith('/p/stephane/reine-menerville.html') and 'copié' in g.inner_text('#copie'), 'ordinateur : copie le lien et le dit', g.inner_text('#copie'))
    g.wait_for_timeout(3000)
    b(not g.locator('#copie').text_content(), 'le message s’efface')
    g.click('#back')
    b(g.locator('#partager').is_hidden(), 'pas de partage pour une personne vivante')
    c.close()

    # Nom complet d'un village, et fautes de frappe
    g = page(nav, f'{url}#line')
    g.wait_for_timeout(2500)
    for q, attendu, mini in (('savigny en veron', '', 60), ('Savigny-en-Véron', '', 60), ('plouzau', 'plouzeau', 5), ('castéra', '', 20), ('sourdes', 'sourdais', 5), ('bordeau', '', 10), ('zzzzzz', '', 0)):
        chercher(g, q)
        g.wait_for_timeout(300)
        r = (g.inner_text('#rn'), g.locator('#rl .p').count())
        b(r[1] >= mini and (f'Voici « {attendu} »' in r[0] if attendu else 'Voici' not in r[0]) and (mini or not r[1]), f'recherche « {q} »', r)
        g.keyboard.press('Escape')
    b(not g.erreurs, 'recherche : sans erreur', g.erreurs)
    g.close()

    # Recherche par métier, dans les notes et dans les histoires
    for l, h in ((1400, 900), (390, 800)):
        g = page(nav, f'{url}#stephane', l, h)
        g.wait_for_timeout(2500)
        chercher(g, 'chirurgien')
        noms = g.locator('#rl button').all_inner_texts()
        b('FAYETTE' in noms[0] and any('Antoine FAYETTE' in n for n in noms), f'{l} : « chirurgien » trouve les Fayette', noms[:4])
        g.fill('#q', 'flessingue')
        g.wait_for_timeout(300)
        t = g.inner_text('#rl')
        b('Catherine LÉCHELLE' in t and 'Du Flamand' in t, f'{l} : cherche dans les histoires des frères et sœurs, et donne le titre', t[:200])
        g.fill('#q', 'dispense')
        g.wait_for_timeout(300)
        g.locator('#rl button', has_text='Benjamin ROBIN').first.click()
        g.wait_for_timeout(1200)
        y = g.evaluate("(()=>{const e=[...document.querySelectorAll('#hist h4')].find(e=>e.textContent.startsWith('Marié par dispense'));const r=e.getBoundingClientRect();return[r.top,innerHeight]})()")
        b('Benjamin' in g.inner_text('#nom') and 0 < y[0] < y[1] and not g.erreurs, f'{l} : le résultat mène à l’histoire', (y, g.erreurs))
        g.close()
    g = page(nav, f'{url}#stephane')
    g.wait_for_timeout(2500)
    chercher(g, 'reine menerville')
    b('Reine' in g.locator('#rl button').first.inner_text(), 'le nom passe avant le reste')
    chercher(g, 'zzzz')
    b('Personne ne correspond' in g.inner_text('#rn'), 'aucun résultat : le dit', g.inner_text('#rn'))
    g.close()
b.fin()
