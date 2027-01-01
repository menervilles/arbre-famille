// Fabrique arbre.json : famille.json sans les histoires ni les sources, pour que l'arbre s'affiche plus vite.
// À relancer après chaque changement de famille.json : node alleger.mjs
// En cas d'oubli, la page s'en rend compte et utilise famille.json.
import{readFileSync,writeFileSync}from'node:fs';
// Niveau de preuve : même fonction que dans index.html, à changer ensemble.
const preuve=s=>{const t=(s||[]).map(x=>x.type);return!t.length?'':t.some(x=>x==='acte'||x==='registre')?'acte':t.some(x=>x==='releve'||x==='etude'||x==='fichier')?'releve':t.includes('arbre')?'arbre':'famille'};
export const alleger=o=>{const{histoire,sources,parents,...r}=o;if(histoire?.length)r.nh=histoire.length;const v=preuve(sources);if(v)r.pv=v;if(parents)r.parents=parents.map(alleger);return r};
const F=JSON.parse(readFileSync('famille.json','utf8')),L={};
for(const f in F)L[f]={...F[f],arbre:alleger(F[f].arbre)};
writeFileSync('arbre.json',JSON.stringify(L));
