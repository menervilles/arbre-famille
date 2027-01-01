"""Ordinateur : la molette seule fait défiler la page, Ctrl + molette zoome (éventail et carte)."""
import sys
from commun import site

ok=True
with site() as (b, url):
    for v in('stephane','line','stephane-carte'):
      for w,h in((1400,900),(1920,1080),(900,800)):
        g=b.new_page(viewport={'width':w,'height':h});er=[];g.on('pageerror',lambda t:er.append(str(t)));g.goto(url+'#'+v);g.wait_for_timeout(3000)
        c='#map' if 'carte' in v else '#fan';box='#cw' if 'carte' in v else '#v-fan .scene'
        q=g.locator(c).bounding_box();x=q['x']+q['width']/2;y=min(q['y']+q['height']/2,h-120)
        # état du zoom, sans dépendre des animations de survol
        etat=lambda:g.evaluate('''c=>c=='#map'?document.querySelector(c).getAttribute('viewBox')+[...document.querySelectorAll('#map .m')].slice(0,2).map(e=>e.getAttribute('transform')):JSON.stringify([document.getElementById("fan").getAttribute("viewBox"),document.getElementById("fan").getAttribute("style"),...[...document.querySelectorAll("#fan, #fan > g, #fan > g > g")].slice(0,6).map(e=>[e.getAttribute("transform"),getComputedStyle(e).transform])])''',c)
        g.mouse.move(x,y);g.wait_for_timeout(300);a=etat()
        for _ in range(3):g.mouse.wheel(0,-150);g.wait_for_timeout(100)
        for _ in range(2):g.mouse.wheel(0,150);g.wait_for_timeout(100)
        g.wait_for_timeout(300);seule=etat()!=a;msg=g.evaluate("b=>document.querySelector(b+' .astuce').className",box)
        g.evaluate("scrollTo(0,0)");a=etat();g.keyboard.down('Control');g.mouse.wheel(0,-200);g.wait_for_timeout(500);g.keyboard.up('Control');ctrl=etat()!=a
        ok&=(not seule) and ctrl and 'vu' in msg and not er;print(v,w,h,'| seule bouge:',seule,'| ctrl bouge:',ctrl,'|',msg,er);g.close()
# La barque de Line reste sur l'eau : plus haut que la rive, qui commence à 76/110 du décor
with site() as (b, url):
    for w,h in((1920,1080),(1400,900),(900,800),(390,844),(320,640)):
        g=b.new_page(viewport={'width':w,'height':h});g.goto(url+'#line');g.wait_for_selector('#near path');g.wait_for_timeout(600)
        haut,bas=g.evaluate("()=>{const[r,e]=['near','boat'].map(i=>document.getElementById(i).getBoundingClientRect());return[(e.top-r.top)/r.height*110,(e.bottom-r.top)/r.height*110]}")
        flotte=14<haut and bas<75
        ok&=flotte;print('' if flotte else 'KO ','barque',w,round(haut),round(bas),'sur l’eau:',flotte);g.close()
print('TOTAL KO',int(not ok))
sys.exit(not ok)
