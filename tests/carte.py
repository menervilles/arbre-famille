"""Carte : jamais vide, quel que soit le chemin pour y arriver, et loader en cas de lenteur ou de panne."""
from commun import site, page, Bilan

b = Bilan()
ETAT = '''()=>{const m=document.querySelector('#map'),v=(m.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number),r=m.getBoundingClientRect();
 return{points:document.querySelectorAll('#map .m').length,cadre:v,ok:v.length===4&&v.every(isFinite)&&v[2]>0&&v[3]>0&&r.width>0&&r.height>0&&document.querySelectorAll('#map .m').length>0,classe:document.querySelector('#cw').className}}'''
LENT = "const F=window.fetch;window.fetch=(u,o)=>/carte\\.json/.test(u)?new Promise(s=>setTimeout(s,1500)).then(()=>F(u,o)):F(u,o)"
vue = lambda g, v: g.evaluate("v=>document.querySelector('[data-v='+v+']').click()", v)


def dessinee(g, texte):
    e = g.evaluate(ETAT)
    b(e['ok'] and not e['classe'] and not g.erreurs, texte, (e, g.erreurs))


with site() as (nav, url):
    for l, h in ((1400, 900), (390, 800)):
        def ouvrir(script=None, coupures=0):
            g = page(nav, 'about:blank', l, h)
            if script:
                g.add_init_script(script)
            if coupures:
                reste = [coupures]

                def route(r):
                    reste[0] -= 1
                    r.abort() if reste[0] >= 0 else r.continue_()
                g.route('**/carte.json', route)
                g.route('**/fichiers.json', lambda r: r.abort())  # la copie pour lire sans connexion demande aussi carte.json
            g.goto(url + '#stephane')
            g.wait_for_selector('#fan path', state='attached')
            g.wait_for_timeout(600)
            return g

        g = ouvrir()
        for suite in ('carte', 'fan carte', 'arbre carte', 'liste carte', 'fan carte fan carte fan carte'):
            for v in suite.split():
                vue(g, v)
                g.wait_for_timeout(150)
            g.wait_for_timeout(1500)
            dessinee(g, f'{l} {suite}')
        g.close()

        g = ouvrir(LENT)
        vue(g, 'carte')
        g.wait_for_timeout(500)
        b(g.evaluate(ETAT)['classe'] == 'charge', f'{l} connexion lente : loader visible')
        vue(g, 'fan')
        g.wait_for_timeout(1800)
        vue(g, 'carte')
        g.wait_for_timeout(1000)
        dessinee(g, f'{l} vue quittée pendant le chargement, puis rouverte')
        g.close()

        g = ouvrir(coupures=1)
        vue(g, 'carte')
        g.wait_for_timeout(3000)
        dessinee(g, f'{l} une coupure : second essai automatique')
        g.close()

        g = ouvrir(coupures=2)
        vue(g, 'carte')
        g.wait_for_timeout(3000)
        b('panne' in g.evaluate(ETAT)['classe'], f'{l} panne : message affiché')
        g.click('#att button')
        g.wait_for_timeout(1500)
        dessinee(g, f'{l} panne : bouton Réessayer')
        g.close()
b.fin()
