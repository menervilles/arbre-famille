"""Récit : le chapitre s'affiche, ses liens ouvrent les fiches, rien ne dépasse, et il ne pèse pas au départ."""
from commun import site, page, Bilan

b = Bilan()
with site() as (nav, url):
    for l, h in ((1400, 900), (390, 800), (320, 640)):
        for theme in ('light', 'dark'):
            g = page(nav, f'{url}#stephane-recit', l, h, color_scheme=theme)
            g.wait_for_selector('#v-recit .chap')
            g.wait_for_timeout(1200)
            x = g.evaluate('document.documentElement.scrollWidth - innerWidth')
            b(x <= 0 and not g.erreurs, f'{l} {theme} : rien ne dépasse, aucune erreur', (x, g.erreurs))
            g.close()
    g = page(nav, f'{url}#stephane-recit')
    g.wait_for_selector('#v-recit .chap')
    g.wait_for_timeout(1200)
    r = g.evaluate('''()=>{const s='#v-recit ',t=document.querySelector(s).innerText;return{
      pressee:document.querySelector('[data-v="recit"]').getAttribute('aria-pressed'),
      registre:document.querySelectorAll(s+'.reg:not(.prix) tbody tr').length,
      sansLien:[...document.querySelectorAll(s+'.nm')].filter(e=>e.dataset.id==null).length,
      sources:[...document.querySelectorAll(s+'a[href^="http"]:not(.nm)')].filter(a=>!a.href.startsWith('https://')).length,
      vide:/undefined|null|NaN/.test(t),droite:t.includes("'")}}''')
    b(r['pressee'] == 'true' and r['registre'] == 10, 'bouton actif, dix personnes dans le registre', r)
    b(not (r['sansLien'] or r['sources'] or r['vide'] or r['droite']), 'liens, sources et apostrophes', r)
    v = g.evaluate('''()=>({
      ages:[...document.querySelectorAll('.vies .age')].map(e=>e.textContent),
      libres:[...document.querySelectorAll('.vies ol.lib .qui')].map(e=>e.textContent),
      tous:[...document.querySelectorAll('.vies .qui')].map(e=>e.textContent)})''')
    b(v['ages'] and not [x for x in v['ages'] if '-' in x], 'personne n’est né après le 27 mai 1848', v['ages'])
    # Julie et Mélanie Natendal : nouveaux libres de Pointe-à-Pitre, 27/09/1848, articles 1857 et 1859
    b(not [x for x in v['tous'] if x not in v['libres'] and ('Julie NATENDAL' in x or 'Mélanie NATENDAL' in x)],
      'les Natendal libérées en 1848 sont parmi les libres', v['libres'])
    for nom, attendu in (('Ambroise', 'Ambroise'), ('Reine', 'Reine')):
        g.locator('#v-recit .nm', has_text=nom).first.click()
        g.wait_for_timeout(500)
        b(attendu in g.inner_text('#nom'), f'le lien {nom} ouvre sa fiche', g.inner_text('#nom'))
    g.locator('#v-recit .nm', has_text='Héloïse').first.click()
    g.wait_for_timeout(700)
    b('Héloïse' in g.locator('#lien details[open] h4').first.inner_text(), 'le lien Héloïse ouvre sa ligne dans la fiche')
    g.click('[data-f="line"]')
    g.wait_for_timeout(700)
    b('pas encore écrit' in g.inner_text('#v-recit') and not g.erreurs, 'Line : message en attendant le récit', g.erreurs)
    g.close()
    g = nav.new_page()
    g.route('**/recit.js', lambda r: r.abort())
    g.goto(f'{url}#stephane-recit')
    g.wait_for_timeout(1500)
    b('pas pu se charger' in g.inner_text('#v-recit'), 'sans recit.js, un message le dit')
    g.close()
    # Le récit attend que l'arbre soit dessiné
    g = nav.new_page()
    g.goto(f'{url}#stephane')
    g.wait_for_timeout(2000)
    ordre = g.evaluate('''()=>{const t=n=>performance.getEntriesByType('resource').find(r=>r.name.endsWith(n))?.startTime;
      return{peint:performance.getEntriesByName('first-contentful-paint')[0].startTime,js:t('/recit.js'),css:t('/recit.css')}}''')
    b(ordre['js'] > ordre['peint'] and ordre['css'] > ordre['peint'], 'chargé après le premier affichage', ordre)
b.fin()
