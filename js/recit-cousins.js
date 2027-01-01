// Graphiques du chapitre « 1754 » : ancêtres différents par génération, et deux frères qui épousent deux sœurs.
import { esc } from './dom.js';
import { personnesAffichees, racine } from './donnees.js';
import { separerNom } from './personnes.js';
import { trouver } from './recit-outils.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/**
 * Remonte l'arbre par tous les chemins. Un ancêtre présent dans deux branches est compté à chaque fois,
 * avec tous ses ancêtres : dans l'arbre affiché, ils ne sont dessinés qu'une seule fois.
 * @returns {{ places: number[], gens: Set<string>[], chemins: Map<object, number> }}
 */
export function remonter() {
  /** @type {Map<object, Personne>} */
  const original = new Map();
  for (const p of personnesAffichees()) if (!p.doublon) original.set(p.fiche, p);
  /** @type {number[]} */
  const places = [];
  /** @type {Set<any>[]} */
  const gens = [];
  const chemins = new Map();
  const monter = (/** @type {Personne} */ p, /** @type {number} */ generation) => {
    // Un parent inconnu n'est pas compté, mais ses propres ancêtres peuvent être connus
    if (!p.fiche.inconnu) {
      places[generation] = (places[generation] ?? 0) + 1;
      (gens[generation] ??= new Set()).add(p.fiche);
      chemins.set(p.fiche, (chemins.get(p.fiche) ?? 0) + 1);
    }
    for (const parent of (original.get(p.fiche) ?? p).parents) monter(parent, generation + 1);
  };
  monter(racine(), 0);
  return { places, gens, chemins };
}

/** Une barre par génération : les places remplies, et les personnes différentes. @param {ReturnType<typeof remonter>} arbre @param {number} de @param {number} a */
export function barresCousins({ places, gens }, de, a) {
  const plus = Math.max(...places.slice(de, a + 1));
  const part = (/** @type {number} */ n) => `${((n / plus) * 100).toFixed(2)}%`;
  const rangees = [];
  for (let g = de; g <= a; g++) {
    const personnes = gens[g].size;
    rangees.push(
      `<li><b>${g}e<span class="lu"> génération</span></b><span class="bar" aria-hidden="true"><i style="width:${part(places[g])}"></i><i style="width:${part(personnes)}"></i></span><span class="val"><b>${personnes} personnes</b> pour ${places[g]} places</span></li>`,
    );
  }
  return `<figure class="cou"><figcaption aria-hidden="true"><span><i></i>Personnes différentes</span><span><i></i>Places dans l’arbre</span></figcaption><ol>${rangees.join('')}</ol></figure>`;
}

/** Case du schéma. @param {string} cle @param {string} classe @param {string} [texte] */
function boite(cle, classe, texte) {
  const p = trouver(cle);
  const [prenoms, famille] = separerNom(p);
  const nom = famille.toLowerCase().replace(/(^|-)./g, (lettre) => lettre.toUpperCase());
  return `<button class="${classe}" data-id="${p.id}"><b>${esc(texte ?? prenoms)}</b><small>${esc(nom)}</small></button>`;
}

/** Traits entre deux rangées, de haut en bas, en pourcentage de la largeur. @param {[number, number, string][]} traits */
const liens = (traits) =>
  `<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">${traits
    .map(([x, y, classe]) => `<path class="${classe}" d="M${x} 0C${x} 6 ${y} 4 ${y} 10"/>`)
    .join('')}</svg>`;

/** Deux frères Saint-Auret épousent deux sœurs Ricou, puis leurs enfants se marient. */
export function schemaDoublesCousins() {
  return `<figure class="tis" role="group" aria-label="Firmin et Louise ont les quatre mêmes grands-parents">
<div class="r2"><div>${boite('gedeon', 's', 'Gédéon')}${boite('favreauMM', 's', 'Marie Madeleine')}</div><div>${boite('ricou83', 'r')}${boite('pouMTE', 'r', 'Marie Thérèse')}</div></div>
${liens([
  [25, 12.5, 's'],
  [25, 62.5, 's'],
  [75, 37.5, 'r'],
  [75, 87.5, 'r'],
])}
<div class="r2"><div>${boite('sebastien', 's')}${boite('stephanie', 'r', 'Stéphanie')}</div><div>${boite('charlesSA', 's')}${boite('ricouL', 'r', 'Louise')}</div></div>
${liens([
  [12.5, 25, 's'],
  [37.5, 25, 'r'],
  [62.5, 75, 's'],
  [87.5, 75, 'r'],
])}
<div class="r2"><div>${boite('firmin-saint-auret-1847', 'sr')}</div><div>${boite('louise-saint-auret-1844', 'sr')}</div></div>
${liens([
  [25, 50, 's'],
  [75, 50, 's'],
])}
<div class="r1">${boite('rupert-adolphe-saint-auret-1880', 'sr', 'Rupert')}</div>
<figcaption>Firmin et Louise ont les quatre mêmes grands-parents. Leur fils Rupert a donc quatre arrière-grands-parents, au lieu de huit.</figcaption></figure>`;
}
