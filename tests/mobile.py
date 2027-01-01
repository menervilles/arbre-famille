"""Éventail sur téléphone : textes dans leur case, taille lisible, étoiles, bateau. Option : un dossier où écrire les captures."""
import json, sys
from commun import site

photo = sys.argv[1] if len(sys.argv) > 1 else None
JS=r'''()=>{const S=document.getElementById('v-fan').querySelector('.scene').getBoundingClientRect(),k=new DOMMatrix(getComputedStyle(document.getElementById('ez')).transform).a||1;
const kk=+/scale\(([\d.]+)/.exec(document.getElementById('ez').getAttribute('transform'))[1];
const r={cases:0,nommes:0,annees:0,debord:[],petit:[],coupe:[],etoile:[],gros:0,vides:[],halo:0,vivants:[]};const fan=document.getElementById('fan');
for(const t of document.querySelectorAll('#fan [data-t]')){const id=t.dataset.t,p=document.querySelector(`#fan path[data-id="${id}"]`),b=p.getBoundingClientRect(),nom=p.getAttribute('aria-label');
 if(b.right<S.left||b.left>S.right||b.bottom<S.top||b.top>S.bottom-5)continue;r.cases++;
 const dans=(x,y)=>{const q=new DOMPoint(x,y).matrixTransform(p.getScreenCTM().inverse()),s=fan.createSVGPoint();s.x=q.x;s.y=q.y;return p.isPointInFill(s)||p.isPointInStroke(s)};
 const pts=[],n=t.getNumberOfChars(),fs=+t.getAttribute('font-size')*kk;
 if(n&&t.textContent){r.nommes++;if(/\d{4}/.test(t.textContent)){r.annees++;if(/ [A-Z]\.(,|$)/.test(nom))r.vivants.push(nom)}if(/\./.test(t.textContent)&&!/ [A-Z]\.(,|$)/.test(nom))r.coupe.push(t.textContent);if(fs<(t.textContent=='?'||id==0||p.classList.contains('on')||p.closest('.par')||/^(Christian|Suzette|Bernard|Monique)/.test(nom)?6.9:8.95))r.petit.push([t.textContent,fs]);
  const M=t.getScreenCTM();for(let i=0;i<n;i++){let a,z,ro;try{a=t.getStartPositionOfChar(i);z=t.getEndPositionOfChar(i);ro=t.getRotationOfChar(i)*Math.PI/180}catch{continue}const h=+t.getAttribute('font-size')*.62;for(const q of[a,z])for(const hh of[0,h]){const s=new DOMPoint(q.x+Math.sin(ro)*hh,q.y-Math.cos(ro)*hh).matrixTransform(M);pts.push([s.x,s.y])}}
  const o=pts.filter(q=>!dans(...q)).length;if(o>0)r.debord.push([t.textContent,o])}
 else if(id!=0&&(p.closest('.par')||p.classList.contains('on'))&&(b.left+b.right)/2>S.left&&(b.left+b.right)/2<S.right)r.vides.push(nom);
 const e=document.querySelector(`#fan [data-e="${id}"]`);if(e&&getComputedStyle(e).display!='none'){const q=e.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2,R=q.width/2;r.gros=Math.max(r.gros,+q.width.toFixed(1));
  for(let i=0;i<8;i++)if(!dans(cx+R*.9*Math.cos(i*Math.PI/4),cy+R*.9*Math.sin(i*Math.PI/4))){r.etoile.push(['hors case',nom]);break}
  if(pts.some(u=>Math.hypot(u[0]-cx,u[1]-cy)<R*1.05))r.etoile.push(['touche le nom',nom])}}
for(const h of document.querySelectorAll('#fan .halo')){const p=h.nextElementSibling;r.halo=Math.max(r.halo,(parseFloat(getComputedStyle(h).strokeWidth)-parseFloat(getComputedStyle(p).strokeWidth))/2*kk)}
return r}'''
BAT="()=>{const b=document.getElementById('boat').getBoundingClientRect(),d=document.querySelector('.dock').getBoundingClientRect(),s=document.querySelector('.scene').getBoundingClientRect();return[Math.round(d.top-b.bottom),Math.round(b.top-s.bottom)]}"
ko=0
def ctl(nom,r):
    global ko
    bad={x:r[x][:3] for x in('debord','petit','coupe','etoile','vides','vivants') if r[x]}
    if r['gros']>12.5: bad['gros']=r['gros']
    if r['halo']>4: bad['halo']=round(r['halo'],1)
    ko+=bool(bad);print(('KO ' if bad else 'ok '),nom,f"{r['nommes']}/{r['cases']} noms, {r['annees']} années, étoile {r['gros']}",json.dumps({k:v for k,v in bad.items()},ensure_ascii=False)[:420],{x:len(r[x]) for x in bad if isinstance(r[x],list)})
with site() as (b, url):
    for fam,qui in(('stephane',('John Ouen','Annoncia','Andoche')),('line',None)):
      for w in(411,360):
        c=b.new_context(viewport={'width':w,'height':760},device_scale_factor=2,has_touch=True,is_mobile=True,color_scheme='dark' if w==411 else 'light',reduced_motion='reduce');g=c.new_page();er=[];g.on('pageerror',lambda t:er.append(str(t)))
        g.goto(f'{url}#{fam}');g.wait_for_timeout(2500)
        def ph(n):
            if photo:g.screenshot(path=f'{photo}/{fam}-{w}-{n}.png',clip={'x':0,'y':176,'width':w,'height':580})
        ctl(f'{fam} {w} départ',g.evaluate(JS));ph('0');bt=g.evaluate(BAT);print('   bateau : marge avant panneau',bt[0],'px, sous éventail',bt[1]);ko+=bt[0]<0
        for i in range(3):g.locator('#em').tap(force=True) if g.locator('#em').is_enabled() else 0;g.wait_for_timeout(300)
        ctl(f'{fam} {w} dézoomé',g.evaluate(JS));ph('1')
        noms=qui or g.evaluate("[...document.querySelectorAll('#fan path[data-id]')].filter((e,i)=>i%17==5&&!/\\?|trouver/.test(e.getAttribute('aria-label'))).slice(0,3).map(e=>e.getAttribute('aria-label').split(',')[0])")
        for j,q in enumerate(noms):
            g.evaluate("n=>[...document.querySelectorAll('#fan path[data-id]')].find(e=>e.getAttribute('aria-label').startsWith(n)).dispatchEvent(new MouseEvent('click',{bubbles:true}))",q);g.wait_for_timeout(500);g.keyboard.press('Escape');g.wait_for_timeout(500);g.evaluate("scrollTo(0,0)")
            ctl(f'{fam} {w} {q}',g.evaluate(JS));ph(str(2+j))
        for i in range(3):g.locator('#ep').tap() if g.locator('#ep').is_enabled() else 0;g.wait_for_timeout(250)
        ctl(f'{fam} {w} zoom+3',g.evaluate(JS));ph('9')
        ko+=len(er);print('  ',er);c.close()
print('TOTAL KO',ko)
sys.exit(bool(ko))
