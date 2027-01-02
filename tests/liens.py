"""Fenêtre « Quel lien entre ces deux personnes ? » : calcul de la parenté, puis la fenêtre elle-même."""
import json, subprocess
from commun import RACINE, site, page, Bilan

b = Bilan()
CODE = '''
import { readFileSync } from 'node:fs';
import { personnes, remplacer } from './js/donnees.js';
import * as P from './js/parente.js';
import * as M from './js/parente-mots.js';
const f = (nom, sexe, parents = [], plus = {}) => ({ nom, sexe, naissance: '1800', sources: [], parents, ...plus });
// Ego a pour parents deux cousins germains ; Oncle est le frère de Pere, et Demie sa demi-sœur
const gp = f('Aïeul X', 'M', [f('Ancien X', 'M')], { id: 'gp' }), gm = f('Aïeule Y', 'F', [], { id: 'gm' });
const pere = f('Père X', 'M', [f('Fils X', 'M', [gp, gm]), f('Autre Z', 'F')], { id: 'pere', fratrie: 'px', mariages: [{ avec: 'Mère X', date: '1820' }] });
const mere = f('Mère X', 'F', [f('Cadet X', 'M', [{ voir: 'gp' }, { voir: 'gm' }]), f('Bru W', 'F', [f('Loin W', 'M')])], { id: 'mere' });
const essai = { arbre: f('Ego X', undefined, [pere, mere]) };
remplacer({ essai });
const fratries = { px: { enfants: [{ voir: 'pere' }, f('Oncle X', 'M'), f('Demie X', 'F', [], { demi: { par: 'pere', avec: 'V' } })] } };
const reseau = (liste, fr) => { const g = [...P.relier(liste, fr).values()]; return (nom) => g.find((n) => n.fiche.nom === nom); };
const q = reseau(personnes.essai, fratries);
const dire = (x, y) => { const c = P.cousinages(q(x), q(y)); return c.length ? M.phrase(q(x), q(y), c[0]) : `${P.chemin(q(x), q(y)).length} étapes`; };
const phrases = [['Père X', 'Mère X'], ['Aïeul X', 'Ego X'], ['Ego X', 'Aïeule Y'], ['Ancien X', 'Ego X'], ['Oncle X', 'Ego X'], ['Oncle X', 'Père X'], ['Demie X', 'Père X'], ['Demie X', 'Oncle X'], ['Mère X', 'Fils X'], ['Loin W', 'Autre Z']].map(([x, y]) => dire(x, y));
// Les vraies familles : chaque paire tirée au sort a une phrase correcte, ou un chemin
remplacer(JSON.parse(readFileSync('famille.json')));
const vraies = JSON.parse(readFileSync('fratries.json')), faux = [], couples = {};
let n = 0, graine = 7;
const hasard = (max) => (graine = (graine * 48271) % 2147483647) % max;
for (const famille in personnes) {
  const noeuds = P.relier(personnes[famille], vraies), liste = [...noeuds.values()];
  couples[famille] = P.couplesCousins(noeuds).map(({ a, b }) => `${a.fiche.nom} et ${b.fiche.nom}`);
  for (let i = 0; i < 3000; i++) {
    const x = liste[hasard(liste.length)], y = liste[hasard(liste.length)];
    if (x === y) continue;
    n++;
    const [c] = P.cousinages(x, y), retour = P.cousinages(y, x)[0];
    const texte = c ? M.phrase(x, y, c) + M.explication(x, y, c) + M.enBref(x, y, c) : '';
    if (Boolean(c) !== Boolean(retour) || (c && c.versA.length !== retour.versB.length) || /undefined|null|NaN/.test(texte) || (!c && P.chemin(x, y).length < 2)) faux.push(`${x.fiche.nom} / ${y.fiche.nom}`);
  }
}
console.log(JSON.stringify({ phrases, faux, n, couples }));
'''
r = json.loads(subprocess.run(['node', '--input-type=module', '-e', CODE], cwd=RACINE, capture_output=True, text=True, check=True).stdout)
attendu = [
    'Père X et Mère X sont cousins germains', 'Aïeul X est l’arrière-grand-père d’Ego X', 'Aïeule Y est l’arrière-grand-mère d’Ego X',
    'Ancien X est l’arrière-arrière-grand-père d’Ego X', 'Oncle X est l’oncle d’Ego X', 'Oncle X et Père X sont frères',
    'Demie X et Père X sont demi-frère et demi-sœur', 'Demie X et Oncle X sont demi-frère et demi-sœur', 'Fils X est l’oncle de Mère X', '6 étapes',
]
b(r['phrases'] == attendu, 'parenté : dix cas connus', [x for x in zip(r['phrases'], attendu) if x[0] != x[1]])
b(not r['faux'], f"parenté : {r['n']} paires au hasard, même réponse dans les deux sens", r['faux'][:5])
b('Firmin SAINT-AURET et Louise SAINT-AURET' == r['couples']['stephane'][0], 'couples de cousins : du plus proche au plus lointain', r['couples']['stephane'][:2])

with site() as (nav, url):
    for l, h in ((390, 844), (1400, 900)):
        g = page(nav, f'{url}#stephane-liste', l, h)
        g.wait_for_timeout(2500)
        g.evaluate("document.querySelector('#cousins').click()")
        g.wait_for_selector('#par[open]')
        t = g.inner_text('#pr')
        b('Firmin' in t and not any(x in t for x in ('Mina D.', 'Suzette', 'Christian')), f'{l} : couples proposés, aucun vivant', t[:200])
        g.evaluate("document.querySelector('[data-couple]').click()")
        t = g.inner_text('#pr')
        b('sont cousins germains.' in t and 'mari et femme' in t and '2 liens de parenté' in t, f'{l} : un couple proposé s’ouvre', t[:200])
        avant = g.inner_text('#pr .communs')
        g.evaluate("document.querySelector('[data-rang=\"1\"]').click()")
        b(g.inner_text('#pr .communs') != avant, f'{l} : l’autre lien s’affiche', avant)
        g.evaluate("document.querySelector('[data-place=\"1\"]').click()")
        g.fill('#pq', 'octavien jules')
        g.wait_for_timeout(200)
        g.keyboard.press('Enter')
        t = g.inner_text('#pr')
        b('pas d’ancêtre commun' in t and g.is_hidden('#pp'), f'{l} : un frère peut être choisi', t[:200])
        g.evaluate("[...document.querySelectorAll('.et0')].find(e=>/Octavien/.test(e.textContent)).click()")
        g.wait_for_timeout(1200)
        b(not g.locator('#par').evaluate('d=>d.open') and g.evaluate("[...document.querySelectorAll('.fra details[open]')].some(d=>/Octavien/.test(d.textContent))") and not g.erreurs, f'{l} : toucher un nom ouvre sa fiche', g.erreurs)
        g.close()

        g = page(nav, f'{url}#line/adrien-auguste-sourdais', l, h)
        g.wait_for_timeout(2500)
        g.evaluate("document.querySelector('#quel').click()")
        g.wait_for_selector('#par[open]')
        b('Adrien' in g.inner_text('#pc') and g.evaluate("document.querySelector('#par').scrollWidth<=document.querySelector('#par').clientWidth"), f'{l} : la personne de la fiche est déjà choisie')
        g.close()

        g = page(nav, f'{url}#stephane-lien/reine-menerville/annoncia-menerville', l, h)
        g.wait_for_timeout(3000)
        t = g.inner_text('#par')
        b('arrière-arrière-grand-mère d’Annoncia' in t and 'Piste' in t and not g.erreurs, f'{l} : un lien partagé s’ouvre, et la piste est dite', (t[:300], g.erreurs))
        g.close()
    c = nav.new_context(viewport={'width': 1400, 'height': 900}, permissions=['clipboard-read', 'clipboard-write'])
    g = c.new_page()
    g.goto(f'{url}#stephane-lien/firmin-saint-auret/louise-saint-auret')
    g.wait_for_selector('#par[open]')
    g.click('#pp')
    g.wait_for_timeout(400)
    b(g.evaluate('navigator.clipboard.readText()').endswith('/p/stephane/lien.html#firmin-saint-auret/louise-saint-auret'), 'partager : copie la bonne adresse')
    c.close()
b.fin()
