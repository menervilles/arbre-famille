"""Planches peintes du récit : chaque chapitre, sur ordinateur, tablette et téléphone."""
import pathlib
from commun import RACINE, Bilan, page, site

CHAPITRES = {
    'stephane': ['1664', '1739', '1754', '1794', '1848', '1865'],
    'line': ['1806', '1856', '1868', '1898', '1917', '1944'],
}
MESURE = """(annee) => {
  const chap = document.querySelector('#chap-' + annee);
  const cases = [...chap.querySelectorAll('.cas')];
  const sortent = cases.flatMap((c) => {
    const r = c.getBoundingClientRect();
    return [...c.querySelectorAll('.rct, .dit, .voix, .num, p')].filter((e) => {
      const q = e.getBoundingClientRect();
      return q.left < r.left || q.right > r.right + 1 || q.top < r.top || q.bottom > r.bottom + 1 || e.scrollWidth > e.clientWidth + 1;
    }).map((e) => e.textContent);
  });
  // Entre le texte du haut et celui du bas, il doit rester de quoi voir la peinture
  const cachees = cases.filter((c) => c.querySelector('.vue')).filter((c) => {
    const [haut, bas] = [...c.querySelectorAll('.mots')].map((m) => m.getBoundingClientRect());
    const profonde = c.querySelector('.prof');
    return bas.top - (profonde ? profonde.getBoundingClientRect().top : haut.bottom) < (profonde ? 300 : 120);
  }).map((c) => c.textContent.slice(0, 40));
  return {
    large: document.documentElement.scrollWidth - innerWidth,
    cases: cases.length,
    sortent,
    cachees,
    muettes: cases.filter((c) => c.querySelector('img') && !c.querySelector('.vue')?.getAttribute('aria-label')).length,
    vides: [...chap.querySelectorAll('img')].filter((i) => !i.naturalWidth).map((i) => i.src),
    images: [...chap.querySelectorAll('img')].map((i) => decodeURI(new URL(i.src).pathname).split('/images/')[1]),
    ouverture: chap.querySelectorAll('.ouv.peinte .plan img, .ouv.peinte .cal').length,
    ouvertes: chap.querySelectorAll('.srx[open]').length,
    sources: [...chap.querySelectorAll('.pla')].every((p) => p.querySelector('.srx a')),
    texte: chap.innerText,
  };
}"""

b = Bilan()
servies = set()
with site() as (nav, url):
    for l in (1920, 1400, 820, 390, 320):
        for famille, annees in CHAPITRES.items():
            g = page(nav, f'{url}#{famille}-recit', l, 850)
            g.wait_for_selector(f'#chap-{annees[-1]} .plc')
            g.evaluate("document.querySelectorAll('.chap img').forEach((i) => (i.loading = 'eager'))")
            g.wait_for_function("[...document.querySelectorAll('.chap img')].every((i) => i.complete)")
            for annee in annees:
                x = g.evaluate(MESURE, annee)
                servies |= set(x.pop('images'))
                texte = x.pop('texte')
                bon = x['large'] <= 0 and x['cases'] >= 8 and x['ouverture'] >= 3 and x['sources'] and not x['ouvertes']
                b(bon and not (x['sortent'] or x['cachees'] or x['muettes'] or x['vides']), f'{l} : {annee}, texte dans les cases, peintures visibles', x)
                if l == 1400:
                    b(not any(m in texte for m in ('undefined', 'null', 'NaN', "'")), f'{annee} : texte propre')
            b(not g.erreurs, f'{l} : {famille}, aucune erreur', g.erreurs)
            g.close()
    # Aucune peinture oubliée dans le dossier (les portraits sont contrôlés par donnees.py)
    sur_disque = {str(f.relative_to(RACINE / 'images')) for f in pathlib.Path(RACINE / 'images').glob('[0-9]*/*.webp')}
    b(sur_disque == servies, 'toutes les peintures servent', sorted(sur_disque ^ servies))
    # La fiche s'efface pendant la lecture, et se pose par-dessus quand on touche un prénom
    g = page(nav, f'{url}#stephane-recit', 1400, 900)
    g.wait_for_selector('#chap-1739 .plc')
    voir = "getComputedStyle(document.querySelector('#pan')).visibility"
    large = "document.querySelector('#vue').getBoundingClientRect().width"
    avant = g.evaluate(large)
    b(g.evaluate(voir) == 'hidden' and avant > 1300, 'lecture : la fiche s’efface, le récit prend la largeur', avant)
    g.locator('#chap-1739 .nm', has_text='Louis Poullin').first.click()
    g.wait_for_timeout(500)
    b(g.evaluate(voir) == 'visible' and 'Louis' in g.inner_text('#nom') and g.evaluate(large) == avant, 'un prénom touché : la fiche se pose sans décaler la page')
    g.click('#pf')
    g.wait_for_timeout(400)
    b(g.evaluate(voir) == 'hidden', 'la fiche se ferme')
    g.click('[data-v="liste"]')
    g.wait_for_timeout(400)
    b(g.evaluate(voir) == 'visible', 'hors du récit, la fiche revient à sa place')
    g.close()
    # 1848 : Julie Natendal et ses quatre enfants restent une piste
    g = page(nav, f'{url}#stephane-recit', 1400, 900)
    g.wait_for_selector('#chap-1848 .raye')
    julie = g.locator('#chap-1848 .pla', has_text='Une semaine plus tard').first
    noms = julie.locator('.cas').first.locator('.nm').all_inner_texts()
    b(noms == ['Julie', 'Jeanne', 'Mélanie', 'Monrose', 'Marguerite'] and julie.locator('.ptt').count() == 1, 'Julie et ses quatre enfants, marqués comme piste', noms)
    g.close()
b.fin()
