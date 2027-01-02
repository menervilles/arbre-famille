"""Données : vie privée, sources, liens internes, arbre.json à jour, modules préchargés. Sans navigateur."""
import collections, datetime, json, re, subprocess
from commun import RACINE, Bilan

b = Bilan()
F = json.loads((RACINE / 'famille.json').read_text())
tous, ids = [], {}


def lire(n):
    tous.append(n)
    if n.get('id'):
        ids[n['id']] = n
    for p in n.get('parents', []):
        lire(p)


for f in F.values():
    lire(f['arbre'])
gens = [n for n in tous if not n.get('voir')]
vivants = [n for n in gens if n.get('masque')]
ancetres = [n for n in gens if not n.get('masque') and not n.get('inconnu')]
annee = lambda x: int((re.search(r'\d{4}', x or '') or [0])[0])

PRIVE = ('naissance', 'deces', 'lieuNaissance', 'lieuDeces', 'metier', 'mariages', 'note', 'histoire', 'portrait')
x = [n['nom'] for n in vivants if any(n.get(k) for k in PRIVE)]
b(not x, 'personnes vivantes : aucune date, aucun lieu, aucune histoire', x)
x = [n['nom'] for n in vivants if not re.search(r' [A-ZÉ]\.$', n['nom'])]
b(not x, 'personnes vivantes : prénom et initiale seulement', x)
x = [n['nom'] for n in ancetres if annee(n.get('naissance')) > 1915 and not n.get('deces')]
b(not x, 'né après 1915 sans décès connu : doit être masqué', x)
noms = {n['nom'] for n in ancetres}
x = [(n['nom'], m['avec']) for n in ancetres for m in n.get('mariages', []) if m['avec'] not in noms]
b(not x, 'mariages : le conjoint est un ancêtre affiché', x)
x = [n['nom'] for n in ancetres if not n.get('sources')]
b(not x, 'chaque ancêtre a au moins une source', x)
x = [n['voir'] for n in tous if n.get('voir') and n['voir'] not in ids]
b(not x, 'renvois « voir » valides', x)
x = [(n['nom'], m['date'], n['deces']) for n in ancetres for m in n.get('mariages', []) if annee(n.get('deces')) and annee(m['date']) > annee(n['deces'])]
b(not x, 'aucun mariage après un décès', x)

conjoint = lambda n, nom: next((c for c in couples.get(id(n), []) if c['nom'] == nom), None)
couples = {}
for n in tous:
    p = [ids.get(x.get('voir'), x) for x in n.get('parents', [])]
    for x in p:
        couples.setdefault(id(x), []).extend(y for y in p if y is not x and y.get('nom'))
x = [(n['nom'], m['date'], m['avec']) for n in ancetres for m in n.get('mariages', []) if (c := conjoint(n, m['avec']))
     and {'date': m['date'], 'lieu': m.get('lieu')} not in [{'date': k['date'], 'lieu': k.get('lieu')} for k in c.get('mariages', []) if k['avec'] == n['nom']]]
b(not x, 'mariages : écrits de la même façon chez les deux époux', x)

# Frères et sœurs
S = json.loads((RACINE / 'fratries.json').read_text())
siens = {}
for n in gens:
    if n.get('fratrie'):
        siens.setdefault(n['fratrie'], []).append(n)
x = [n['nom'] for n in vivants if n.get('fratrie')]
b(not x, 'fratries : aucune pour une personne vivante', x)
b(set(S) == set(siens), 'fratries : chacune sert, aucune ne manque', set(S) ^ set(siens))
x = [(k, n['nom']) for k, l in siens.items() for n in l if not n.get('inconnu') and {'voir': n.get('id')} not in S[k]['enfants']]
b(not x, 'fratries : chaque ancêtre est dans la sienne', x)
x = [(k, e['voir']) for k, f in S.items() for e in f['enfants'] if e.get('voir') and ids.get(e['voir'], {}).get('fratrie') != k]
b(not x, 'fratries : renvois « voir » valides', x)
freres = [e for f in S.values() for e in f['enfants'] if not e.get('voir')]
limite = datetime.date.today().year - 100
x = [e['nom'] for e in freres if not e.get('deces') and annee(e.get('naissance')) > limite]
b(not x, 'fratries : personne né il y a moins de 100 ans, sauf décès connu', x)
x = [e['nom'] for e in freres if not e.get('sources') or e.get('sexe') not in ('M', 'F')]
b(not x, 'fratries : une source et un sexe pour chacun', x)
x = [e['nom'] for e in freres if annee(e.get('deces')) and annee(e.get('naissance')) > annee(e['deces'])]
b(not x, 'fratries : aucun décès avant la naissance', x)
x = [k for k, f in S.items() if 'recherche' in f and not f['recherche'].get('texte')]
b(not x, 'fratries : l’état de la recherche est expliqué', x)
x = [(k, n) for k, f in S.items() for n, t in collections.Counter((e['nom'], e.get('naissance')) for e in f['enfants'] if not e.get('voir')).items() if t > 1]
b(not x, 'fratries : pas de doublon', x)

portraits = [(n['nom'], n['portrait']) for n in ancetres + freres if n.get('portrait')]
x = [nom for nom, p in portraits if not (RACINE / p['image']).is_file() or not all(p.get(k) for k in ('legende', 'credit', 'url'))]
b(not x, 'portraits : une image, une légende et une source', x)
x = {p.name for p in (RACINE / 'images/portraits').iterdir()} ^ {p['image'].split('/')[-1] for _, p in portraits}
b(not x, 'portraits : chaque image sert', x)

x = [p.name for p in RACINE.rglob('*') if p.suffix in ('.html', '.json', '.md', '.mjs', '.js', '.css', '.py') and '.git' not in p.parts
     and re.search(r'[\w.+-]+@[\w-]+\.[a-z]{2,}', p.read_text())]
b(not x, 'aucune adresse e-mail dans le dépôt', x)

git = lambda *a: subprocess.run(['git', *a], cwd=RACINE, capture_output=True, text=True).stdout
change = [f for f in git('diff', '--name-only', 'origin/main').split() if f.endswith(('.json', '.js', '.css', '.html'))]
en_ligne = json.loads(git('show', 'origin/main:version.json') or '{"version": "0.0.0"}')['version']
ici = json.loads((RACINE / 'version.json').read_text())['version']
numero = lambda v: [int(x) for x in v.split('.')]
b(not change or numero(ici) > numero(en_ligne), 'version.json à jour', 'lancer « node version.mjs »')

apercus = lambda: {str(f.relative_to(RACINE)): f.read_bytes() for f in sorted((RACINE / 'p').rglob('*.html'))}
avant, pages = (RACINE / 'arbre.json').read_bytes(), apercus()
liste = (RACINE / 'fichiers.json').read_bytes()
subprocess.run(['node', 'alleger.mjs'], cwd=RACINE, check=True)
apres = (RACINE / 'arbre.json').read_bytes()
(RACINE / 'arbre.json').write_bytes(avant)
b(liste == (RACINE / 'fichiers.json').read_bytes(), 'fichiers.json à jour (refait à l’instant)', 'lancer « node alleger.mjs » en dernier')
refaites = apercus()
x = [f for f in {**pages, **refaites} if pages.get(f) != refaites.get(f)]
b(not x, 'pages d’aperçu à jour (dossier p/, refait à l’instant)', x[:5])
au_depart, a_lire = set(), ['main.js']
while a_lire:
    if (m := a_lire.pop()) not in au_depart:
        au_depart.add(m)
        a_lire += re.findall(r"^(?:import|\}) .*?from '\./([\w-]+\.js)'", (RACINE / 'js' / m).read_text(), re.M)
modules = {f'js/{m}' for m in au_depart}
cites = set(re.findall(r'(?:modulepreload" href|type="module" src)="([^"]+)"', (RACINE / 'index.html').read_text()))
b(modules == cites, 'index.html : précharge les modules du départ, et eux seuls', modules ^ cites)
b(avant == apres, 'arbre.json à jour', 'lancer « node alleger.mjs »')
b.fin()
