// Graphique du chapitre « 1917 » : où étaient-ils, mois par mois ?
// Chaque période vient du tableau « Campagnes » de la fiche militaire.
import { frere, nom } from './recit-outils.js';

const DEBUT = Date.UTC(1914, 7, 1);
const FIN = Date.UTC(1919, 11, 31);

/** @typedef {'front' | 'arriere' | 'blesse'} Ou */
/** @typedef {[de: string, a: string, ou: Ou]} Periode dates en AAAA-MM-JJ */

const MOTS = { front: 'près du front', arriere: 'à l’arrière', blesse: 'blessé ou malade' };

/** Place d'une date sur la frise, en pourcentage. @param {string} date */
const place = (date) => ((Date.parse(date) - DEBUT) / (FIN - DEBUT)) * 100;

const enClair = (/** @type {string} */ date) =>
  new Date(date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** @type {() => { qui: string, mot: string, periodes: Periode[], mort?: string, trace?: string }[]} */
const soldats = () => [
  {
    qui: nom('adrien-auguste-sourdais-1895', 'Adrien Sourdais'),
    mot: 'blessé en juillet 1917',
    periodes: [
      ['1914-12-17', '1915-03-20', 'arriere'],
      ['1915-03-21', '1917-07-26', 'front'],
      ['1917-07-27', '1918-07-26', 'blesse'],
      ['1918-07-27', '1918-11-15', 'arriere'],
      ['1918-11-16', '1919-03-31', 'front'],
    ],
  },
  {
    qui: frere('adrien-auguste-sourdais-1895', 'Auguste', 'Auguste Sourdais'),
    mot: 'mort en juillet 1917',
    periodes: [['1917-05-03', '1917-07-13', 'arriere']],
    mort: '1917-07-13',
  },
  {
    qui: frere('emilienne-plouzeau-1896', 'Emile', 'Émile Plouzeau'),
    mot: 'blessé en juin 1916 et en juillet 1917',
    periodes: [
      ['1914-12-17', '1915-10-10', 'arriere'],
      ['1915-10-11', '1916-05-31', 'front'],
      ['1916-06-01', '1916-11-21', 'blesse'],
      ['1916-11-22', '1917-07-22', 'front'],
      ['1917-07-23', '1917-12-24', 'blesse'],
      ['1917-12-25', '1918-06-01', 'front'],
      ['1918-06-02', '1918-07-04', 'blesse'],
      ['1918-07-05', '1919-03-31', 'front'],
    ],
  },
  {
    qui: nom('louis-emile-marcel-page-1896', 'Louis Page'),
    mot: 'gazé en octobre 1918',
    periodes: [
      ['1916-09-06', '1917-02-28', 'arriere'],
      ['1917-03-01', '1918-05-08', 'front'],
      ['1918-05-09', '1918-08-13', 'arriere'],
      ['1918-08-14', '1918-10-22', 'front'],
      ['1918-10-23', '1918-12-08', 'blesse'],
      ['1918-12-09', '1919-04-08', 'front'],
      ['1919-04-09', '1919-09-22', 'arriere'],
    ],
  },
  {
    qui: nom('jean-pierre-castera-1898', 'Jean Pierre Castera'),
    mot: 'dans l’aviation',
    periodes: [['1917-05-04', '1919-10-23', 'arriere']],
  },
  {
    qui: nom('julien-andre-bocheron-1892', 'Julien Bocheron'),
    mot: 'soldat en mai 1917, le reste est à trouver',
    periodes: [],
    trace: '1917-05-12',
  },
];

export function guerreMoisParMois() {
  const rangees = soldats()
    .map(({ qui, mot, periodes, mort, trace }) => {
      const barres = periodes
        .map(([de, a, ou]) => {
          const gauche = place(de);
          return `<i class="${ou}" style="left:${gauche.toFixed(2)}%;width:${(place(a) - gauche).toFixed(2)}%"></i>`;
        })
        .join('');
      const marque = mort
        ? `<b class="mt" style="left:${place(mort).toFixed(2)}%">✝</b>`
        : trace
          ? `<i class="tc" style="left:${place(trace).toFixed(2)}%"></i>`
          : '';
      const lu = periodes
        .map(([de, a, ou]) => `de ${enClair(de)} à ${enClair(a)}, ${MOTS[ou]}`)
        .join(' ; ');
      return `<li><p>${qui} <span>${mot}</span></p><div class="fr" aria-hidden="true">${barres}${marque}</div>${lu ? `<span class="lu">${lu}</span>` : ''}</li>`;
    })
    .join('');
  const ans = [1915, 1916, 1917, 1918, 1919]
    .map((an) => `<span style="left:${place(`${an}-01-01`).toFixed(2)}%">${an}</span>`)
    .join('');
  const juillet = `left:${place('1917-07-01').toFixed(2)}%;width:${(place('1917-08-01') - place('1917-07-01')).toFixed(2)}%`;
  return `<figure class="gue">
  <ul class="lg"><li><i class="front"></i>Près du front</li><li><i class="arriere"></i>À l’arrière</li><li><i class="blesse"></i>Blessé ou malade</li></ul>
  <div class="cor"><i class="jl" style="${juillet}"></i><ol>${rangees}</ol></div>
  <p class="ans" aria-hidden="true">${ans}</p>
</figure>`;
}
