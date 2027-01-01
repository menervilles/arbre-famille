// Chapitre « 1806 » : Antoine Castera, mort à l'hôpital militaire de Huningue.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { insecables, nom, sources } from './recit-outils.js';

const AD82 = 'https://viewer-recherche.archives82.fr/series/002_etat_civil_ec/6e/190';
const AD68 = 'https://archives68.alsace.eu/ark:/46858/cq1pz0sl93wk';

const S = {
  mariage: { titre: 'mariage de 1802', url: `${AD82}/190_019_01_6e190` },
  naissance: { titre: 'naissance de François, 1805', url: `${AD82}/190_017_05_6e190` },
  deces: { titre: 'décès d’Antoine', url: `${AD68}/a21050fb-dac1-4322-8e6c-f2db79a8e7e4` },
  bosquet: {
    titre: 'décès de Bernard Bosquet',
    url: `${AD68}/d05ba51b-3c0c-4e86-b12b-4b3bf12e7d57`,
  },
  registre: {
    titre: 'registre des décès de Huningue, vues 238 à 270 (Archives d’Alsace, 5Mi234/9)',
    url: `${AD68}/cf350d8e-f5ab-48e3-b6c5-20bbdc7cd71a`,
  },
  regiment: {
    titre: 'histoire du régiment (P. Arvers, 1876, p. 183 et 190)',
    url: 'https://books.google.fr/books?id=f2RGAAAAYAAJ&q=Huningue',
  },
  huningue: {
    titre: 'Huningue (Dictionnaire historique de la Suisse)',
    url: 'https://hls-dhs-dss.ch/fr/articles/007072',
  },
  stura: {
    titre: 'les départements réunis (napoleon.org)',
    url: 'https://www.napoleon.org/histoire-des-2-empires/articles/institutions-les-departements-reunis-et-les-gouverneurs-generaux-sous-le-consulat-et-lempire/',
  },
  fils: { titre: 'mariage de François, 1835', url: `${AD82}/190_035_04_6e190` },
};

/**
 * Soldats du 7e léger morts à l'hôpital militaire de Huningue, mois par mois, de janvier 1806 à mai 1807.
 * Comptés acte par acte le 01/01/2027. Le détail est dans recherches/huningue.md.
 */
const MORTS = [1, 5, 7, 1, 0, 0, 0, 1, 0, 0, 0, 4, 0, 3, 5, 9, 5];
const TOTAL = MORTS.reduce((somme, n) => somme + n);
const MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre';
const NOMS_MOIS = MOIS.split(' ');
/** Rang du mois où meurent Antoine et Bernard Bosquet. */
const ANTOINE = 11;
const BERNARD = 13;

function graphique() {
  const colonnes = MORTS.map((n, rang) => {
    const mois = NOMS_MOIS[rang % 12];
    const classe = { [ANTOINE]: 'an', [BERNARD]: 'be' }[rang];
    const points = Array.from({ length: n }, (_, i) =>
      i === 0 && classe ? `<i class="${classe}"></i>` : '<i></i>',
    ).join('');
    return `<li><span aria-hidden="true">${points}<b>${n || ''}</b></span><small aria-hidden="true">${mois[0].toUpperCase()}</small><span class="lu">${mois} ${rang < 12 ? 1806 : 1807} : ${n}</span></li>`;
  }).join('');
  return `<figure class="mor"><ol>${colonnes}</ol><p class="ans" aria-hidden="true"><span>1806</span><span>1807</span></p><ul><li><i class="an"></i>${nom('antoine-castera-1779', 'Antoine')}</li><li><i class="be"></i>Bernard Bosquet</li><li><i></i>Autres soldats du régiment</li></ul></figure>`;
}

const ecrire = () =>
  insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1806</p>
  <h2><span class="lu">1806 : </span>Antoine, mort à Huningue</h2>
  <p>Antoine Castera est tailleur à Verdun-sur-Garonne. Il meurt soldat, à 27 ans, à plus de 600 kilomètres de chez lui. Il laisse une femme de 22 ans et un petit garçon.</p>
</div>
<section>
  <h3>Un père absent</h3>
  <p>${nom('antoine-castera-1779', 'Antoine')} n’a plus ses parents quand il épouse ${nom('jeanne-lateule-1783', 'Jeanne Lateule')}, en juillet 1802. Il a 22 ans, elle 18. Aucun des deux ne sait signer.</p>
  <p>Leur fils ${nom('francois-castera-1805', 'François')} naît le 12 mars 1805. C’est le grand-père, ${nom('Pierre LATEULE', 'Pierre Lateule')}, qui va le déclarer à la mairie. Le père est « absent étant au service » : il est à l’armée. Rien ne dit s’il a vu son fils.</p>
  ${sources(S.mariage, S.naissance)}
</section>
<section>
  <h3>Une forteresse près de Bâle</h3>
  <p>Huningue est une place forte construite par Vauban, à la frontière suisse. Le bataillon d’Antoine, le 4e du 7e régiment d’infanterie légère, s’y installe à la fin de 1805. Les autres bataillons partent faire la guerre en Allemagne.</p>
  <p>Antoine, lui, tombe malade ou se blesse : on ne sait pas. Il meurt à l’hôpital militaire le 12 décembre 1806, à cinq heures du matin. Deux employés de l’hôpital vont le déclarer, comme ils le font pour chaque soldat.</p>
  ${sources(S.huningue, S.regiment, S.deces)}
</section>
<section class="large">
  <h3>Il n’est pas le seul</h3>
  <p>De janvier 1806 à mai 1807, ${TOTAL} soldats de son régiment meurent dans cet hôpital, loin des combats. Antoine est l’un d’eux. Trois autres meurent le même mois que lui.</p>
  ${graphique()}
  <p class="cle">Un point : un soldat mort à l’hôpital de Huningue. En bas, les mois, de janvier 1806 à mai 1807.</p>
  ${sources(S.registre)}
</section>
<section>
  <p>Beaucoup meurent à la fin de l’hiver et au printemps. Aucun acte ne dit de quoi. En 1807, la plupart ont 20 ans.</p>
  <p>Ils viennent de loin : seize du Gard, cinq des Basses-Pyrénées, trois du Vaucluse. Six viennent de la Stura, autour de Coni, en Italie : cette région est alors française.</p>
  ${sources(S.registre, S.stura)}
  <h3>Un autre homme de Verdun</h3>
  <p>Le 19 février 1807, deux mois après Antoine, un autre soldat du bataillon meurt dans le même hôpital. Il s’appelle Bernard Bosquet, il a 26 ans, et il est né à Verdun, comme lui.</p>
  <p>Aucun document ne dit s’ils se connaissaient.</p>
  ${sources(S.bosquet)}
</section>
<section>
  <h3>Un papier daté du jour même</h3>
  <p>Le jour de la mort d’Antoine, le maire de Huningue établit un extrait de l’acte. Ce papier arrive jusqu’à Verdun.</p>
  <p>Il sert encore 29 ans plus tard. Le 20 novembre 1835, François se marie. Il faut prouver que son père est mort : on montre l’extrait daté du 12 décembre 1806. Jeanne est là, et donne son accord.</p>
  <p>François est cultivateur. Son fils ${nom('pierre-castera-1840', 'Pierre')} quittera la terre pour le chemin de fer. Dans l’arbre, tous les Castera qui suivent descendent de cet enfant qu’Antoine n’a peut-être jamais vu.</p>
  ${sources(S.fils)}
</section>`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1806 = { annee: '1806', titre: 'Antoine, mort à Huningue', ecrire };
