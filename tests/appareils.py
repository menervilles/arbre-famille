"""Petits écrans, anciens téléphones, et noms des groupes de la carte."""
from commun import site, page, Bilan

b = Bilan()
# Fonctions absentes de Safari 16, le dernier pour les iPhone 8 et X
ANCIEN = '''()=>{delete Map.groupBy;delete Object.groupBy;delete Array.fromAsync;delete Promise.withResolvers;delete Promise.try;delete URL.parse;
for(const f of['union','intersection','difference','symmetricDifference','isSubsetOf','isSupersetOf','isDisjointFrom'])delete Set.prototype[f];
const I=Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));for(const f of['map','filter','take','drop','flatMap','reduce','toArray','forEach','some','every','find'])delete I[f];
delete window.requestIdleCallback;delete Document.prototype.startViewTransition}'''
RECOUVRE = '''([a,c])=>{const t=document.createRange(),e=document.querySelector(a);t.selectNodeContents(e);const r=t.getBoundingClientRect(),q=document.querySelector(c).getBoundingClientRect();
return r.right>q.left&&r.left<q.right&&r.bottom>q.top&&r.top<q.bottom}'''
NOMS = "()=>[...document.querySelectorAll('#map .m')].map(m=>({titre:m.getAttribute('aria-label'),nomme:m.querySelectorAll('text').length>1,n:+m.querySelector('.n').textContent}))"

with site() as (nav, url):
    for adresse, attendu in (('#line/adrien-auguste-sourdais', 'Adrien'), ('#stephane-liste/reine-menerville', 'Reine'), ('#stephane-recit', ''), ('#line-carte', '')):
        g = page(nav, 'about:blank', 390, 844)
        g.add_init_script(f'({ANCIEN})()')
        g.goto(url + adresse)
        g.wait_for_timeout(3000)
        b(attendu in g.inner_text('#nom') and not g.erreurs and g.evaluate("!document.documentElement.classList.contains('att')"), f'ancien téléphone : {adresse}', g.erreurs)
        g.evaluate("document.querySelector('[data-v=liste]').click()")
        g.wait_for_timeout(400)
        g.evaluate("document.querySelectorAll('#gens [data-id]')[3].click()")
        g.wait_for_timeout(600)
        b('-liste/' in g.evaluate('location.hash') and not g.erreurs, f'ancien téléphone : {adresse}, l’adresse suit la fiche', g.erreurs)
        g.close()

    for l in (320, 360):
        for f in ('line', 'stephane'):
            g = page(nav, f'{url}#{f}-carte', l, 640)
            g.wait_for_timeout(2200)
            b(not g.evaluate(RECOUVRE, ['h1', '#cher']), f'{l} {f} : le titre ne passe pas sous la loupe')
            b(not g.evaluate(RECOUVRE, ['#epl', '#zm']), f'{l} {f} : l’époque ne passe pas sous le zoom')
            b(g.evaluate("[...document.querySelectorAll('.fams button')].every(e=>e.scrollHeight<=e.clientHeight)"), f'{l} {f} : les noms de famille tiennent dans leur bouton')
            g.close()

    for l, h in ((320, 568), (390, 844), (844, 390), (1024, 768), (1400, 900)):
        for f in ('line', 'stephane'):
            g = page(nav, f'{url}#{f}-carte', l, h)
            g.wait_for_timeout(2200)
            groupes = g.evaluate(NOMS)
            b(max(groupes, key=lambda m: m['n'])['nomme'], f'{l} {f} : le plus grand groupe a un nom', groupes)
            b(not any('Beautiran' in m['titre'] and m['n'] > 15 for m in groupes), f'{l} {f} : pas de village pour un groupe de plusieurs pays', groupes)
            g.close()
b.fin()
