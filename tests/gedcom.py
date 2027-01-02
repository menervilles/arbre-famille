"""Export GEDCOM : structure, liens dans les deux sens, rien de perdu, rien sur les vivants, et le bouton."""
import collections, json, re, subprocess
from commun import RACINE, site, page, Bilan

b = Bilan()
CODE = '''
import { readFileSync } from 'node:fs';
import { personnes, remplacer } from './js/donnees.js';
import { lieux } from './js/lieux.js';
import * as G from './js/gedcom.js';
const lire = (f) => JSON.parse(readFileSync(f));
remplacer(lire('famille.json'));
lieux.table = lire('lieux.json');
const dates = ['12/03/1850', 'vers 1850', 'août 1755', 'vers novembre 1672', 'vers le 30/10/1806', 'avant 1740', '1744', '11/06/1763 (à confirmer)', 'an II'].map(G.dateGedcom);
const noms = ['Marie Jeanne FOY', 'Jean LAGRANGE, dit l’aîné', 'Firmin SAINT-AURET', 'Marguerite L’EAU', 'Oculi', 'Paul dit Juillet SAINT-AURET'].map(G.nomGedcom);
const textes = Object.fromEntries(['line', 'stephane'].map((f) => [f, G.ecrireGedcom(personnes[f], lire('fratries.json'), '1.2.3')]));
console.log(JSON.stringify({ dates, noms, textes }));
'''
r = json.loads(subprocess.run(['node', '--input-type=module', '-e', CODE], cwd=RACINE, capture_output=True, text=True, check=True).stdout)
b(r['dates'] == ['12 MAR 1850', 'ABT 1850', 'AUG 1755', 'ABT NOV 1672', 'ABT 30 OCT 1806', 'BEF 1740', '1744', 'ABT 11 JUN 1763', '(an II)'], 'dates traduites', r['dates'])
b(r['noms'] == ['Marie Jeanne /FOY/', 'Jean dit l’aîné /LAGRANGE/', 'Firmin /SAINT-AURET/', 'Marguerite /L’EAU/', 'Oculi //', 'Paul dit Juillet /SAINT-AURET/'], 'noms de famille entre barres', r['noms'])

F, S = (json.loads((RACINE / f).read_text()) for f in ('famille.json', 'fratries.json'))


def lire(n):
    yield n
    for p in n.get('parents', []):
        yield from lire(p)


for famille, texte in r['textes'].items():
    lignes = texte.split('\r\n')
    faux = [x for x in lignes[:-1] if not re.fullmatch(r'\d (@\w+@ )?[A-Z]+( .*)?', x) or len(x.encode()) > 255]
    niveaux = [int(x[0]) for x in lignes[:-1]]
    sauts = [lignes[i + 1] for i, (x, y) in enumerate(zip(niveaux, niveaux[1:])) if y > x + 1]
    b(not faux and not sauts and lignes[0] == '0 HEAD' and lignes[-2] == '0 TRLR', f'{famille} : chaque ligne suit la norme', (faux[:3], sauts[:3]))
    fiches, actuelle = {}, None
    for x in lignes[:-1]:
        if m := re.match(r'0 (@\w+@) (\w+)', x):
            actuelle = fiches.setdefault(m[1], {'type': m[2], 'lignes': []})['lignes']
        elif actuelle is not None:
            actuelle.append(x)
    renvoi = lambda i, balise: [x.split()[2] for x in fiches[i]['lignes'] if x.startswith(f'1 {balise} @')]
    perdus = [x for x in lignes if (m := re.fullmatch(r'\d [A-Z]+ (@\w+@)', x)) and m[1] not in fiches]
    b(not perdus, f'{famille} : aucun renvoi perdu', perdus[:5])
    gens, unions = ([i for i, f in fiches.items() if f['type'] == t] for t in ('INDI', 'FAM'))
    sens = [i for i in gens for u in renvoi(i, 'FAMC') if i not in renvoi(u, 'CHIL')]
    sens += [i for i in gens for u in renvoi(i, 'FAMS') if i not in renvoi(u, 'HUSB') + renvoi(u, 'WIFE')]
    sens += [u for u in unions for i in renvoi(u, 'CHIL') if u not in renvoi(i, 'FAMC')]
    sens += [i for i in gens if len(renvoi(i, 'FAMC')) > 1]
    b(not sens, f'{famille} : liens écrits dans les deux sens, une seule famille de naissance', sens[:5])
    boucle = []
    for i in gens:
        vus, suite = set(), [i]
        while suite:
            for u in renvoi(suite.pop(), 'FAMC'):
                for p in renvoi(u, 'HUSB') + renvoi(u, 'WIFE'):
                    boucle += [i] if p == i else []
                    suite += [] if p in vus else [p]
                    vus.add(p)
    b(not boucle, f'{famille} : personne n’est son propre ancêtre', boucle[:5])
    # Rien de perdu : chaque naissance, décès, métier et histoire de nos fichiers
    tous = [n for n in lire(F[famille]['arbre']) if not n.get('voir') and not n.get('masque')]
    cles = {n['fratrie'] for n in tous if n.get('fratrie')}
    siens = {(e['nom'], e.get('naissance'), k if not e.get('naissance') else ''): e for k in cles for e in S[k]['enfants'] if not e.get('voir')}
    tous += siens.values()
    compte = collections.Counter(x[2:6] for x in lignes if x.startswith('1 '))
    attendu = {'BIRT': sum(bool(n.get('naissance') or n.get('lieuNaissance')) for n in tous), 'DEAT': sum(bool(n.get('deces') or n.get('lieuDeces')) for n in tous), 'OCCU': sum(bool(n.get('metier')) for n in tous)}
    b(all(compte[k] == v for k, v in attendu.items()), f"{famille} : {len(gens)} personnes, {len(unions)} unions, rien de perdu", (attendu, {k: compte[k] for k in attendu}))
    plat = re.sub(r'\r\n\d CONC ', '', texte)
    oublis = [h['titre'] for n in tous for h in n.get('histoire', []) if h['titre'].replace('@', '@@') not in plat]
    b(not oublis, f'{famille} : toutes les histoires y sont', oublis[:3])
    vivants = [n['nom'] for n in lire(F[famille]['arbre']) if n.get('masque')]
    blocs = [f['lignes'] for f in fiches.values() if f['type'] == 'INDI' and '1 RESN privacy' in f['lignes']]
    b(len(blocs) == len(vivants) and not any(re.match(r'1 (BIRT|DEAT|OCCU|NOTE|SOUR)|2 DATE', x) for l in blocs for x in l), f'{famille} : les vivants n’ont que leur nom', blocs)

with site() as (nav, url):
    g = page(nav, f'{url}#stephane-liste', 390, 844)
    g.wait_for_timeout(3500)
    with g.expect_download() as attente:
        g.click('#gedcom')
    f = attente.value
    contenu = open(f.path(), encoding='utf-8', newline='').read()
    b(f.suggested_filename == 'arbre-stephane.ged' and contenu.startswith('0 HEAD') and 'Firmin /SAINT-AURET/' in contenu and 'La Désirade, Guadeloupe' in contenu and not g.erreurs, 'le bouton télécharge l’arbre affiché', (f.suggested_filename, contenu[:80], g.erreurs))
    g.close()
b.fin()
