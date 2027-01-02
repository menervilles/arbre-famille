"""Récit : le chapitre s'affiche, ses liens ouvrent les fiches, rien ne dépasse, et il ne pèse pas au départ."""
import json
from commun import RACINE, site, page, Bilan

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
      registre:document.querySelectorAll('#chap-1848 .reg:not(.prix) tbody tr').length,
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
    # Chapitre « 1754 » : les comptes du graphique sont refaits ici, depuis famille.json
    F = json.loads((RACINE / 'famille.json').read_text())['stephane']['arbre']
    ids, rangs = {}, {}

    def indexer(o):
        if o.get('id'):
            ids[o['id']] = o
        for q in o.get('parents', []):
            indexer(q)

    def monter(o, n):
        o = ids.get(o.get('voir'), o)
        if not o.get('inconnu'):
            rangs.setdefault(n, []).append(id(o))
        for q in o.get('parents', []):
            monter(q, n + 1)

    indexer(F)
    monter(F, 0)
    b(len(set(rangs[4])) >= 10, 'les ancêtres d’un parent inconnu sont comptés', len(set(rangs[4])))
    voulu = [f'{len(set(rangs[n]))} personnes pour {len(rangs[n])} places' for n in range(4, 10)]
    lu = g.evaluate("[...document.querySelectorAll('.cou .val')].map(e=>e.textContent)")
    b(lu == voulu, 'cousins : les comptes sont justes', (lu, voulu))
    b(g.locator('.noc tbody tr').count() == 3 and g.locator('.noc .nm').count() == 6, 'trois noces, six liens')
    b(g.evaluate("[...document.querySelectorAll('.som button b')].map(e=>e.textContent).join()") == '1664,1739,1754,1794,1848,1865', 'sommaire dans l’ordre')
    # Chapitre « 1865 » : le calendrier doit retrouver le total du texte, et nommer les onze proches
    c = g.evaluate('''()=>({n:[...document.querySelectorAll('.sem .val b')].map(e=>Number(e.textContent)),
      gens:document.querySelectorAll('.sem ul li').length,liens:document.querySelectorAll('.sem ul .nm').length,
      texte:document.querySelector('#chap-1865').innerText})''')
    # Registre : 302 numéros en 1865 (51 + 251), dont 26 avant le 18 novembre
    b(sum(c['n']) == 51 + 251 and c['n'][0] == 26 and f"en inscrit {sum(c['n'][1:])}" in c['texte'], 'calendrier : le compte est bon', c['n'])
    b(c['gens'] == c['liens'] == 11, 'calendrier : onze proches, onze liens', c)
    # Un frère touché : lui seul est surligné, et la fiche dit de qui il est le frère
    g.locator('.sem .nm', has_text='Jean Charles').click()
    g.wait_for_timeout(700)
    s = g.evaluate("[...document.querySelectorAll('#v-recit .sel')].map(e=>e.textContent)")
    b(s and all('Jean Charles' in x for x in s), 'frère touché : c’est lui qui est surligné', s)
    b('Frère de Jean Zéphir' in g.locator('#lien details[open] .de').inner_text(), 'la fiche dit de qui il est le frère')
    g.locator('.sem .nm', has_text='Jean Zéphir').click()
    g.wait_for_timeout(500)
    s = g.evaluate("[...document.querySelectorAll('#v-recit .sel')].map(e=>e.textContent)")
    b(s and all('Jean Zéphir' in x for x in s), 'puis l’ancêtre : lui seul est surligné', s)
    haut = "document.querySelector('#chap-1848').getBoundingClientRect().top - document.querySelector('#v-recit').getBoundingClientRect().top"
    g.click('.som [data-chap="1848"]')
    for _ in range(20):  # défilement animé : on attend qu'il s'arrête
        avant = g.evaluate(haut)
        g.wait_for_timeout(300)
        if avant == g.evaluate(haut):
            break
    b(abs(g.evaluate(haut)) < 40, 'le sommaire mène au chapitre', g.evaluate(haut))
    g.close()
    for l, h in ((1400, 900), (390, 800)):  # de la fiche au récit
        g = page(nav, f'{url}#stephane-liste', l, h)
        g.wait_for_timeout(2500)
        g.evaluate("[...document.querySelectorAll('#gens [data-id]')].find(e=>e.textContent.includes('Louis POULLIN')&&e.textContent.includes('Mesquer')).click()")
        b(g.locator('#dr button').count() == 2, f'{l} : la fiche renvoie aux deux chapitres', g.inner_text('#dr'))
        g.locator('#dr [data-chap="1754"]').click()
        g.wait_for_timeout(1500)
        y = g.evaluate("(()=>{const e=document.querySelector('#chap-1754 .nm.sel');if(!e)return null;const r=e.getBoundingClientRect();return[r.top,innerHeight,e.textContent]})()")
        b(y and 0 < y[0] < y[1] and 'Poullin' in y[2] and not g.erreurs, f'{l} : on arrive sur son nom', (y, g.erreurs))
        g.evaluate("location.hash='#stephane-liste'")
        g.wait_for_timeout(500)
        g.evaluate("[...document.querySelectorAll('#gens [data-id]')].find(e=>/ [A-ZÉ]\\.$/.test(e.querySelector('b').textContent)).click()")
        b(not g.locator('#dr button').count(), f'{l} : rien pour un vivant')
        g.close()
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#stephane-recit', l, 800)
        g.wait_for_selector('.tis')
        g.wait_for_timeout(600)
        x = g.evaluate("[...document.querySelectorAll('.tis button,.cou li,.sem li,.noc td,.noc th')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)")
        b(not x, f'{l} : aucun texte coupé dans les schémas', x)
        g.close()
    # Chapitre « 1806 », famille de Line : un point par acte relevé dans recherches/huningue.md
    import collections
    import re
    from commun import RACINE
    notes = (RACINE / 'recherches/huningue.md').read_text()
    actes = re.findall(r'^\| (?:\d\d/|fin )(\d\d)/(\d{4}) \|', notes, re.M)
    par_mois = collections.Counter((a, m) for m, a in actes)
    g = page(nav, f'{url}#line-recit')
    g.wait_for_selector('#chap-1806 .mor')
    b(g.evaluate("[...document.querySelectorAll('.som button b')].map(e=>e.textContent).join()") == '1806,1856,1868,1898,1917,1944', 'sommaire de Line')
    m = g.evaluate("[...document.querySelectorAll('.mor ol > li')].map(l=>[l.querySelectorAll('i').length,l.querySelector('.an,.be')?.className||''])")
    attendu = [par_mois[(str(1806 + i // 12), f'{i % 12 + 1:02}')] for i in range(17)]
    b(len(actes) == 41 and [x[0] for x in m] == attendu, 'un point par soldat, comme dans le relevé', (len(actes), m, attendu))
    b(m[11][1] == 'an' and m[13][1] == 'be', 'Antoine en décembre 1806, Bernard en février 1807')
    t = g.evaluate("document.querySelector('#chap-1806').innerText")
    b('41 soldats' in t and not any(x in t for x in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
    g.close()
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#line-recit', l, 800)
        g.wait_for_selector('.mor')
        g.wait_for_timeout(600)
        x = g.evaluate("[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.mor ol > li')].filter(e=>e.scrollWidth>e.clientWidth+1).length]")
        b(x[0] <= 0 and not x[1], f'{l} : Huningue tient dans la page', x)
        g.close()
    # Chapitre « 1664 », famille de Stéphane : la case de Léger Millard, nommée en 1664, sans noms en 1671
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#stephane-recit', l, 800)
        g.wait_for_selector('#chap-1664 .rol')
        g.wait_for_timeout(600)
        x = g.evaluate("""() => {
          const n = (s) => document.querySelectorAll('.rol ' + s).length;
          const c = document.querySelector('.rol').getBoundingClientRect();
          const larges = [...document.querySelectorAll('.rol li, .rol b')].filter((e) => e.getBoundingClientRect().right > c.right || e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map((e) => e.textContent);
          return [document.documentElement.scrollWidth - innerWidth, n('.lbr li'), n('.esc li'), n('.paie'), n('.sans i'), larges];
        }""")
        # Le registre compte « 8*11 » pour cette case : huit payants, onze autres
        b(x[0] <= 0 and x[1:5] == [7, 12, 8, 21] and not x[5], f'{l} : sept libres, douze esclaves, huit payants, vingt et un sans nom', x)
        if l == 1400:
            t = g.evaluate("document.querySelector('#chap-1664').innerText")
            b(not any(m in t for m in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
        g.close()
    # Chapitre « 1739 », famille de Stéphane : les cartes des origines, et une fenêtre par traversée
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#stephane-recit', l, 800)
        g.wait_for_selector('#chap-1739 .oce')
        g.wait_for_timeout(600)
        x = g.evaluate("""() => {
          const faux = [...document.querySelectorAll('.oce svg')].flatMap((svg) => {
            const c = svg.getBoundingClientRect();
            const b = [...svg.querySelectorAll('text')].map((t) => [t.textContent, t.getBoundingClientRect()]);
            return [
              ...b.filter(([, r]) => r.left < c.left || r.right > c.right || r.top < c.top || r.bottom > c.bottom).map(([n]) => 'coupé ' + n),
              ...b.flatMap(([n, r], i) => b.slice(i + 1).filter(([, s]) => r.left < s.right && s.left < r.right && r.top + 3 < s.bottom && s.top + 3 < r.bottom).map(([m]) => n + '/' + m)),
            ];
          });
          const barres = [...document.querySelectorAll('#chap-1739 .fen .fe')].filter((f) => {
            const c = f.getBoundingClientRect();
            const i = f.querySelector('i')?.getBoundingClientRect();
            const p = f.querySelector('b').getBoundingClientRect();
            return (i && (i.left < c.left - 1 || Math.abs(i.right - (p.left + p.width / 2)) > 2)) || p.right > c.right + 8;
          }).length;
          return [document.documentElement.scrollWidth - innerWidth, faux, document.querySelectorAll('#chap-1739 .fen li').length, barres];
        }""")
        b(x[0] <= 0 and not x[1] and x[2] == 14 and not x[3], f'{l} : lieux lisibles, quatorze voyageurs, barres justes', x)
        if l == 1400:
            t = g.evaluate("document.querySelector('#chap-1739').innerText")
            b(not any(m in t for m in ('undefined', 'null', 'NaN', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
        g.close()
    # Planches du chapitre « 1739 » : peintures chargées, cartouches dans leur case, et fiche posée par-dessus la lecture
    for l in (1920, 1400, 820, 390, 320):
        g = page(nav, f'{url}#stephane-recit', l, 850)
        g.wait_for_selector('#chap-1739 .plc')
        g.evaluate("document.querySelectorAll('#chap-1739 img').forEach((i) => (i.loading = 'eager'))")
        g.wait_for_function("[...document.querySelectorAll('#chap-1739 img')].every((i) => i.complete)")
        x = g.evaluate("""() => {
          const cases = [...document.querySelectorAll('#chap-1739 .cas')];
          const sortent = cases.flatMap((c) => {
            const r = c.getBoundingClientRect();
            return [...c.querySelectorAll('.rct, .dit, .voix, .num')].filter((e) => {
              const q = e.getBoundingClientRect();
              return q.left < r.left || q.right > r.right + 1 || q.top < r.top || q.bottom > r.bottom + 1 || e.scrollWidth > e.clientWidth + 1;
            }).map((e) => e.textContent);
          });
          const muettes = cases.filter((c) => c.querySelector('img') && !c.querySelector('.vue')?.ariaLabel && !c.querySelector('.vue')?.getAttribute('aria-label')).length;
          const vides = [...document.querySelectorAll('#chap-1739 img')].filter((i) => !i.naturalWidth).map((i) => i.src);
          return [document.documentElement.scrollWidth - innerWidth, cases.length, sortent, muettes, vides, document.querySelectorAll('#chap-1739 .srx:not([open])').length];
        }""")
        b(x[0] <= 0 and x[1] == 20 and not x[2] and not x[3] and not x[4] and x[5] == 6, f'{l} : vingt cases, texte dedans, peintures chargées, sources repliées', x)
        g.close()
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
    # Chapitre « 1794 », famille de Stéphane : les mots du registre, avant et après le 17 juillet 1802
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#stephane-recit', l, 800)
        g.wait_for_selector('#chap-1794 .mts')
        g.wait_for_timeout(600)
        x = g.evaluate("""() => {
          const listes = [...document.querySelectorAll('.mts ol')].map((o) => ['mot-libre', 'mot-entre', 'mot-bien'].map((c) => o.querySelectorAll('.' + c).length));
          const larges = [...document.querySelectorAll('.mts mark')].filter((m) => m.getBoundingClientRect().right > m.closest('.mts').getBoundingClientRect().right).length;
          return [document.documentElement.scrollWidth - innerWidth, listes, larges];
        }""")
        b(x[0] <= 0 and x[1] == [[8, 2, 2], [0, 0, 5]] and not x[2], f'{l} : plus aucun mot de liberté après le 17 juillet', x)
        if l == 1400:
            t = g.evaluate("document.querySelector('#chap-1794').innerText")
            b(not any(m in t for m in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
        g.close()
    # Chapitre « 1944 », famille de Line : la carte du train, et rien sur les personnes vivantes
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#line-recit', l, 800)
        g.wait_for_selector('#chap-1944 .tra')
        g.wait_for_timeout(600)
        x = g.evaluate("""() => {
          const boites = [...document.querySelectorAll('.tra text')].map((t) => [t.textContent, t.getBoundingClientRect()]);
          const cadre = document.querySelector('.tra svg').getBoundingClientRect();
          const cachees = boites.filter(([, r]) => r.left < cadre.left || r.right > cadre.right || r.bottom > cadre.bottom || r.top < cadre.top).map(([n]) => n);
          const melees = boites.flatMap(([n, r], i) => boites.slice(i + 1).filter(([, s]) => r.left < s.right && s.left < r.right && r.top + 3 < s.bottom && s.top + 3 < r.bottom).map(([m]) => n + '/' + m));
          return [document.documentElement.scrollWidth - innerWidth, boites.length, cachees, melees, document.querySelectorAll('.tra li').length];
        }""")
        b(x[0] <= 0 and x[1] == 9 and not x[2] and not x[3] and x[4] == 9, f'{l} : neuf étapes sur la carte, entières et séparées', x)
        if l == 1400:
            t = g.evaluate("document.querySelector('#chap-1944').innerText")
            b(not any(m in t for m in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
            b(not any(m in t for m in ('Bernard', 'Line ')), 'aucune personne vivante dans le chapitre')
        g.close()
    # Chapitre « 1917 », famille de Line : une frise par soldat, et juillet 1917 au bon endroit
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#line-recit', l, 800)
        g.wait_for_selector('#chap-1917 .gue')
        g.wait_for_timeout(600)
        x = g.evaluate("""() => {
          const jl = document.querySelector('.gue .jl').getBoundingClientRect();
          const frises = [...document.querySelectorAll('.gue .fr')].map((f) => [f.getBoundingClientRect(), [...f.querySelectorAll('i:not(.tc)')].map((i) => [i.className, i.getBoundingClientRect()])]);
          const dehors = frises.flatMap(([f, b]) => b.filter(([, r]) => r.left < f.left || r.right > f.right + 1 || r.width <= 0)).length;
          const meles = frises.flatMap(([, b]) => b.slice(1).filter(([, r], i) => r.left < b[i][1].right - 1)).length;
          const touches = [0, 2].map((n) => frises[n][1].some(([c, r]) => c === 'blesse' && r.left >= jl.left - 1 && r.left <= jl.right + 1));
          return [document.documentElement.scrollWidth - innerWidth, frises.length, dehors, meles, touches];
        }""")
        b(x[0] <= 0 and x[1:4] == [6, 0, 0] and all(x[4]), f'{l} : six frises, Adrien et Émile blessés en juillet 1917', x)
        if l == 1400:
            b(g.evaluate("[...document.querySelectorAll('.gue li p .nm, .gue li p button')].length") >= 6, 'chaque soldat mène à sa fiche')
            t = g.evaluate("document.querySelector('#chap-1917').innerText")
            b(not any(m in t for m in ('undefined', 'null', "'", 'Invalid')) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
        g.close()
    # Chapitre « 1898 », famille de Line : la carte des arrivées à Bordeaux
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#line-recit', l, 800)
        g.wait_for_selector('#chap-1898 .arr')
        g.wait_for_timeout(600)
        x = g.evaluate("""() => {
          const boites = [...document.querySelectorAll('.arr text')].map((t) => [t.textContent, t.getBoundingClientRect()]);
          const cadre = document.querySelector('.arr svg').getBoundingClientRect();
          const cachees = boites.filter(([, r]) => r.left < cadre.left || r.right > cadre.right || r.bottom > cadre.bottom || r.top < cadre.top).map(([n]) => n);
          const melees = boites.flatMap(([n, r], i) => boites.slice(i + 1).filter(([, s]) => r.left < s.right && s.left < r.right && r.top + 3 < s.bottom && s.top + 3 < r.bottom).map(([m]) => n + '/' + m));
          return [document.documentElement.scrollWidth - innerWidth, boites.length, cachees, melees];
        }""")
        b(x[0] <= 0 and x[1] == 11 and not x[2] and not x[3], f'{l} : onze noms sur la carte, entiers et séparés', x)
        if l == 1400:
            b(g.evaluate("document.querySelectorAll('.arr ol .nm').length") == 15, 'quinze ancêtres dans la liste')
            t = g.evaluate("document.querySelector('#chap-1898').innerText")
            b(not any(m in t for m in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
        g.close()
    # Chapitre « 1868 », famille de Line : la ligne des Castera, et le bon François des deux
    g = page(nav, f'{url}#line-recit')
    g.wait_for_selector('#chap-1868 .lig')
    b(g.evaluate("[...document.querySelectorAll('.lig li')].map(l=>l.className+l.querySelector('b').textContent).join()") == 'terre1840,terre1864,rail1868,inconnu1898,vente1901,vente1911,vente1922', 'sept arrêts, du champ au magasin')
    t = g.evaluate("document.querySelector('#chap-1868').innerText")
    b(not any(x in t for x in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
    g.click('#chap-1868 section:nth-of-type(2) .nm')
    g.wait_for_timeout(700)
    f = g.evaluate("document.querySelector('#pane,aside').innerText")
    b('1868' in f and 'Ruche' in f, 'François ouvre la fiche de l’épicier', f[:200])
    g.close()
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#line-recit', l, 800)
        g.wait_for_selector('.lig')
        g.wait_for_timeout(600)
        x = g.evaluate("[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.lig li')].filter(e=>e.scrollWidth>e.clientWidth+1).length]")
        b(x[0] <= 0 and not x[1], f'{l} : la ligne tient dans la page', x)
        g.close()
    # Chapitre « 1856 », famille de Line : un tracé par signature, et les comptes du texte
    g = page(nav, f'{url}#stephane-recit')
    g.wait_for_selector('#v-recit .chap')
    g.click('[data-f="line"]')
    g.wait_for_selector('#chap-1856')
    g.wait_for_timeout(700)
    s = g.evaluate('''()=>({t:document.querySelector('#v-recit').innerText,
      noces:[...document.querySelectorAll('.sig li:not(.tete)')].map(l=>{const[m,p]=[...l.querySelectorAll('.pl > span')].map(x=>[...x.children].map(i=>i.className));
        return{an:l.querySelector('b').textContent,noms:l.querySelectorAll('.nm').length,m,p,dit:l.querySelector('.lu').textContent.replace(/\u00a0/g,' ')}})})''')
    n = s['noces']
    b(len(n) == 14 and all(x['noms'] == 2 and len(x['m']) == 2 and len(x['p']) == 4 for x in n), 'quatorze noces, deux mariés, quatre places pour les parents', n)
    avant = [x for x in n if x['an'] <= '1853']
    b(len(avant) == 6 and not [c for x in avant for c in x['m'] if c], 'de 1813 à 1853, aucun des douze mariés ne signe', avant)
    b([x['dit'] for x in n][-2:] == ['Signent : 2 sur 2 chez les mariés, 3 sur 4 chez leurs parents.', 'Signent : 2 sur 2 chez les mariés, 4 sur 4 chez leurs parents.'], 'une signature manque en 1894, aucune en 1916')
    b(not any(m in s['t'] for m in ('undefined', 'null', "'")) and not g.erreurs, 'texte propre, aucune erreur', g.erreurs)
    g.close()
    for l in (1400, 390, 320):
        g = page(nav, f'{url}#line-recit', l, 800)
        g.wait_for_selector('.sig')
        g.wait_for_timeout(600)
        x = g.evaluate("[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.sig li > span:not(.lu)')].filter(e=>e.scrollWidth>e.clientWidth+1).length]")
        b(x[0] <= 0 and not x[1], f'{l} : Savigny tient dans la page', x)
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
