"""Survol : un élément survolé reste visible sur son fond, et son texte reste lisible."""
from commun import site, page, Bilan

b = Bilan()
MESURE = '''e=>{const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const rgb=(...l)=>{c.clearRect(0,0,1,1);for(const x of l){c.fillStyle=x;c.fillRect(0,0,1,1)}return[...c.getImageData(0,0,1,1).data]};
 const L=x=>{const f=x.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]};
 const K=(a,b)=>{const[x,y]=[L(a),L(b)].sort((m,n)=>n-m);return(x+.05)/(y+.05)};
 const fonds=x=>{const l=[];for(;x;x=x.parentElement)l.unshift(getComputedStyle(x).backgroundColor);return l};
 const moi=rgb('#fff',...fonds(e)),derriere=rgb('#fff',...fonds(e.parentElement));
 const ecart=Math.max(...[0,1,2].map(i=>Math.abs(moi[i]-derriere[i])));
 let pire=99;for(const t of[e,...e.querySelectorAll('*')]){if(t.closest('svg')||![...t.childNodes].some(n=>n.nodeType===3&&n.data.trim()))continue;
  const s=getComputedStyle(t);if(s.visibility==='hidden'||!t.getClientRects().length)continue;const f=rgb('#fff',...fonds(t));pire=Math.min(pire,K(rgb(...fonds(t),s.color),f))}
 return{ecart,pire,plein:getComputedStyle(e).backgroundColor}}'''
SIGNE = '''e=>{const s=[...document.querySelectorAll('button,summary')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&getComputedStyle(x).visibility!=='hidden'&&!x.closest('#fan,#map')});
 const vu=new Set,l=[];for(const x of s){const k=[x.tagName,x.id||x.className.replace?.(/ \\d+/g,''),x.parentElement.id||x.parentElement.className,x.closest('[id]')?.id].join('|');if(vu.has(k))continue;vu.add(k);x.dataset.survol=l.length;l.push(k)}return l}'''

with site() as (nav, url):
    for theme in ('light', 'dark'):
        for vue in ('stephane', 'stephane-arbre', 'stephane-carte', 'stephane-liste', 'line-liste', 'stephane-recit'):
            g = page(nav, f'{url}#{vue}', color_scheme=theme, reduced_motion='reduce')
            g.wait_for_timeout(1500)
            if 'carte' not in vue and 'recit' not in vue:
                g.click('#cher')
                g.fill('#q', 'rupert adolphe')
                g.wait_for_timeout(300)
                g.locator('#rl button').first.click()
                g.wait_for_timeout(600)
            g.add_style_tag(content='*{transition:none!important;animation:none!important}')
            fautes = []
            noms = g.evaluate(SIGNE)
            for i, nom in enumerate(noms):
                e = g.locator(f'[data-survol="{i}"]').first
                try:
                    avant = e.evaluate(MESURE)
                    e.hover(timeout=1500)
                    apres = e.evaluate(MESURE)
                except Exception:
                    continue
                # Un fond visible au repos doit le rester ; le texte garde un contraste de 4,5
                if (avant['ecart'] > 8 and apres['ecart'] <= 8) or apres['pire'] < 4.5 <= avant['pire']:
                    fautes.append((nom, round(apres['ecart']), round(apres['pire'], 1)))
            b(not fautes and len(noms) > 5, f'{theme} {vue} : {len(noms)} éléments survolés', fautes)
            g.close()
b.fin()
