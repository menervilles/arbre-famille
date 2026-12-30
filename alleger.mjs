// Fabrique arbre.json : famille.json sans les histoires ni les sources, pour que l'arbre s'affiche plus vite.
// À relancer après chaque changement de famille.json : node alleger.mjs
// En cas d'oubli, la page s'en rend compte et utilise famille.json.
import{readFileSync,writeFileSync}from'node:fs';
export const alleger=o=>{const{histoire,sources,parents,...r}=o;if(histoire?.length)r.nh=histoire.length;if(parents)r.parents=parents.map(alleger);return r};
const F=JSON.parse(readFileSync('famille.json','utf8')),L={};
for(const f in F)L[f]={...F[f],arbre:alleger(F[f].arbre)};
writeFileSync('arbre.json',JSON.stringify(L));
