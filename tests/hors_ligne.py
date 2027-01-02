"""Lecture sans connexion : le site gardé d'office, les peintures à la demande, et jamais une vieille version quand on est connecté."""
import functools, http.server, json, os, shutil, tempfile, threading, time
from pathlib import Path
from playwright.sync_api import sync_playwright
from commun import RACINE, Bilan

b = Bilan()
lus = []


class Serveur(http.server.SimpleHTTPRequestHandler):
    lent = 0

    def do_GET(self):
        time.sleep(Serveur.lent)
        lus.append(self.path)
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, *a):
        pass


class Muet(http.server.ThreadingHTTPServer):
    def handle_error(self, *a):
        pass  # page fermée pendant un envoi


def servir(dossier, port=0):
    s = Muet(('127.0.0.1', port), functools.partial(Serveur, directory=dossier))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


PRET = '''async () => { for (const n of await caches.keys()) if (n.startsWith('site-') && await (await caches.open(n)).match('version.json')) return true }'''
MANQUE = '''() => [...document.querySelectorAll('#v-recit img')].filter((i) => i.complete && !i.naturalWidth).length'''

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    copie = Path(tmp) / 'site'
    shutil.copytree(RACINE, copie, ignore=shutil.ignore_patterns('.git', 'node_modules', 'recherches', 'outils', 'tests', 'apercus'))
    s = servir(str(copie))
    port = s.server_port
    url = f'http://127.0.0.1:{port}/'
    nav = p.chromium.launch(executable_path=os.environ.get('CHROME') or shutil.which('google-chrome') or shutil.which('chromium'))
    c = nav.new_context(viewport={'width': 390, 'height': 844})
    g = c.new_page()
    erreurs = []
    g.on('pageerror', lambda e: erreurs.append(str(e)[:200]))
    g.goto(f'{url}#stephane-liste')
    g.wait_for_selector('#garder:not([hidden])', timeout=30000)
    b(g.evaluate(PRET), 'le site est gardé après la première visite')
    b(not [x for x in lus if x.startswith('/images/1') and x.endswith('.webp')], 'aucune peinture téléchargée sans demande')
    b('Mo' in g.inner_text('#garder') and 'Sans connexion' in g.inner_text('#garde'), 'le bouton dit le poids', g.inner_text('#garder'))

    # Connecté : une nouvelle version se voit tout de suite, et la copie suit
    page = copie / 'index.html'
    page.write_text(page.read_text().replace('Génération par génération', 'Génération après génération'))
    g.reload()
    g.wait_for_timeout(1500)
    b('après' in g.text_content('#v-liste h2'), 'connecté : la nouvelle version, pas la copie')
    b(g.evaluate('Boolean(navigator.serviceWorker.controller)'), 'la page passe par sw.js')

    # Connexion si lente que rien ne vient : la copie prend le relais
    Serveur.lent = 15
    debut = time.time()
    g.goto(f'{url}?lent#stephane/reine-menerville', wait_until='commit')
    g.wait_for_function("document.querySelector('#nom')?.textContent.includes('Reine')", timeout=12000)
    b(time.time() - debut < 9, 'connexion trop lente : la copie s’ouvre', time.time() - debut)
    Serveur.lent = 0
    time.sleep(1)

    # Plus de serveur du tout
    s.shutdown()
    s.server_close()
    for adresse, attendu in (
        ('#stephane/reine-menerville', "document.querySelector('#nom')?.textContent.includes('Reine') && document.querySelector('#hist, .histoire, article')"),
        ('p/line/recit-1917.html', "location.hash === '#line-recit/1917' && document.querySelector('#chap-1917')"),
        ('p/stephane/lien.html#firmin-saint-auret/louise-saint-auret', "document.querySelector('#par[open]')?.textContent.includes('Firmin')"),
        ('#line-carte', "document.querySelectorAll('#map path').length > 5"),
    ):
        g.goto('about:blank')
        g.goto(url + adresse)
        try:
            g.wait_for_function(attendu, timeout=12000)
            b(True, f'sans connexion : {adresse}')
        except Exception as e:
            b(False, f'sans connexion : {adresse}', (g.url, g.inner_text('body')[:200]))
    c.set_offline(True)
    g.wait_for_timeout(300)
    b('sans connexion' in g.evaluate("getComputedStyle(document.querySelector('#ver'), '::after').content"), 'la page dit qu’il n’y a pas de connexion')
    c.set_offline(False)

    # Les peintures, à la demande
    s = servir(str(copie), port)
    shutil.copy(RACINE / 'index.html', page)
    g.goto('about:blank')
    g.goto(f'{url}#stephane-liste')
    g.wait_for_selector('#garder:not([hidden])', timeout=30000)
    lus.clear()
    g.click('#garder')
    g.wait_for_selector('#garder[data-fait=oui]', timeout=60000)
    voulues = json.loads((RACINE / 'fichiers.json').read_text())['peintures']
    n = g.evaluate("async () => (await (await caches.open('peintures')).keys()).length")
    b(n == len(voulues), f'les {n} peintures sont gardées', len(voulues))
    s.shutdown()
    s.server_close()
    g.goto('about:blank')
    g.goto(f'{url}#stephane-recit/1848')
    g.wait_for_selector('#chap-1848 .toile img', timeout=12000)
    g.wait_for_timeout(2500)
    vues = g.evaluate("[...document.querySelectorAll('#chap-1848 img')].filter((i) => i.naturalWidth).length")
    b(vues > 3 and not g.evaluate(MANQUE), 'sans connexion : le récit a ses peintures', (vues, g.evaluate(MANQUE)))

    # Une peinture refaite : elle seule est reprise. Puis on retire tout
    s = servir(str(copie), port)
    liste = json.loads((copie / 'fichiers.json').read_text())
    une = next(k for k in liste['peintures'] if k.startswith('images/1664'))
    autre = next(k for k in liste['peintures'] if k.startswith('images/1739'))
    shutil.copy(copie / autre, copie / une)
    liste['peintures'][une] = liste['peintures'][autre]
    (copie / 'fichiers.json').write_text(json.dumps(liste))
    lus.clear()
    g.goto('about:blank')
    g.goto(f'{url}#stephane-liste')
    g.wait_for_selector('#garder[data-fait=oui]', timeout=30000)
    g.wait_for_timeout(2500)
    x = [k for k in lus if k.startswith('/images/1')]
    b(x and set(x) == {'/' + une}, 'une peinture refaite est reprise, et elle seule', x[:4])
    g.click('#garder')
    g.wait_for_selector('#garder[data-fait=""]')
    b(not g.evaluate("caches.has('peintures')"), 'les peintures se retirent')
    b(g.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'téléphone : rien ne dépasse')
    b(not erreurs, 'sans erreur', erreurs)
    nav.close()
    s.shutdown()
b.fin()
