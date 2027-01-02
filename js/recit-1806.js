// Chapitre « 1806 » : Antoine Castera, mort à l'hôpital militaire de Huningue.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { insecables, nom, sources } from './recit-outils.js';
import { bulle, debutPeint, planche, recitatif, scene } from './recit-peintures.js';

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

const IMAGES = '1806';

const absent = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c2',
        plans: scene('atelier', 'fond', 'sujet'),
        cadre: '50% 100%',
        dit: 'Peinture : la table d’un tailleur, avec du drap bleu, des ciseaux et du fil',
        haut: recitatif(
          `<h3>Un père absent</h3><p>${nom('antoine-castera-1779', 'Antoine')} est tailleur. Il n’a plus ses parents.</p>`,
        ),
      },
      {
        taille: 'c4 grande etroite',
        plans: scene('noces', 'fond', 'sujet', 'devant'),
        cadre: '50% 74%',
        dit: 'Peinture : des mariés de dos devant l’église de brique de leur village',
        haut: recitatif(
          `<p>Juillet 1802. Il épouse ${nom('jeanne-lateule-1783', 'Jeanne Lateule')}. Il a 22 ans, elle 18. Aucun des deux ne sait signer.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('grandpere', 'fond', 'sujet', 'devant'),
        cadre: '40% 76%',
        dit: 'Peinture : un homme de dos, un bébé dans les bras, devant une mairie',
        haut: recitatif(
          `<p>12 mars 1805. Leur fils ${nom('francois-castera-1805', 'François')} naît. C’est le grand-père, ${nom('Pierre LATEULE', 'Pierre Lateule')}, qui va le déclarer à la mairie.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('absent', 'fond', 'sujet'),
        cadre: '60% 82%',
        dit: 'Peinture : une chaise vide, avec un chapeau posé dessus',
        haut: `${recitatif('<p>Antoine est à l’armée. Rien ne dit s’il a vu son fils. Ce jour-là, l’acte le note</p>')}${bulle('absent étant au service')}`,
      },
    ],
    S.mariage,
    S.naissance,
  );

const forteresse = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        plans: scene('colonne', 'fond', 'sujet', 'devant'),
        encre: true,
        cadre: '47% 74%',
        dit: 'Peinture : des soldats de dos, sur une route enneigée',
        haut: recitatif(
          '<h3>Une forteresse près de Bâle</h3><p>Le bataillon d’Antoine, le 4e du 7e régiment d’infanterie légère, s’installe à Huningue à la fin de 1805. Les autres bataillons partent faire la guerre en Allemagne.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('forteresse', 'fond', 'sujet'),
        cadre: '50% 82%',
        dit: 'Peinture : une place forte en étoile, vue de haut, au bord d’un fleuve',
        haut: recitatif(
          '<p>Huningue est une place forte construite par Vauban, à la frontière suisse.</p>',
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="num">600 <small>kilomètres, et plus</small></p>',
        bas: '<p>C’est ce qui sépare Antoine de sa maison.</p>',
      },
      {
        taille: 'c6 grande',
        plans: scene('hopital', 'fond', 'sujet'),
        cadre: '60% 78%',
        dit: 'Peinture : la nuit, une rangée de lits vides dans une salle d’hôpital, et une bougie',
        haut: recitatif(
          '<p>Antoine tombe malade ou se blesse : on ne sait pas. Il meurt à l’hôpital militaire le 12 décembre 1806, à cinq heures du matin.</p>',
        ),
      },
      {
        bas: '<p>Deux employés de l’hôpital vont le déclarer, comme ils le font pour chaque soldat.</p>',
      },
    ],
    S.huningue,
    S.regiment,
    S.deces,
  );

const deVerdun = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        haut: '<p>Beaucoup meurent à la fin de l’hiver et au printemps. Aucun acte ne dit de quoi. En 1807, la plupart ont 20 ans.</p>',
        bas: '<p>Ils viennent de loin : seize du Gard, cinq des Basses-Pyrénées, trois du Vaucluse. Six viennent de la Stura, autour de Coni, en Italie : cette région est alors française.</p>',
      },
      {
        taille: 'c3',
        plans: scene('compagnons', 'fond', 'devant'),
        cadre: '50% 74%',
        dit: 'Peinture : deux soldats de dos, côte à côte face à un fleuve, au couchant',
        haut: recitatif(
          '<h3>Un autre homme de Verdun</h3><p>Le 19 février 1807, Bernard Bosquet, du même bataillon, meurt dans le même hôpital. Il a 26 ans, et il est né à Verdun, comme Antoine. Aucun document ne dit s’ils se connaissaient.</p>',
        ),
      },
    ],
    S.registre,
    S.stura,
    S.bosquet,
  );

const papier = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c2',
        plans: scene('extrait', 'fond', 'sujet'),
        cadre: '56% 60%',
        dit: 'Peinture : un acte avec son cachet de cire rouge, à la lumière d’une bougie',
        haut: recitatif(
          '<h3>Un papier daté du jour même</h3><p>Le jour de la mort d’Antoine, le maire de Huningue établit un extrait de l’acte. Ce papier arrive jusqu’à Verdun.</p>',
        ),
      },
      {
        taille: 'c4 grande',
        plans: scene('verdun', 'fond', 'sujet', 'devant'),
        cadre: '52% 76%',
        dit: 'Peinture : un homme et deux femmes de dos, devant un village de brique au bord de l’eau',
        haut: recitatif(
          '<p>Il sert encore 29 ans plus tard. Le 20 novembre 1835, François se marie. Il faut prouver que son père est mort : on montre l’extrait daté du 12 décembre 1806. Jeanne est là, et donne son accord.</p>',
        ),
      },
      {
        haut: '<p class="voix">Tous les Castera qui suivent descendent de cet enfant qu’Antoine n’a peut-être jamais vu.</p>',
        bas: `<p>François est cultivateur. Son fils ${nom('pierre-castera-1840', 'Pierre')} quittera la terre pour le chemin de fer.</p><p><button class="suite" data-chap="1868">Lire la suite en 1868</button></p>`,
      },
    ],
    S.fils,
  );

const ecrire = () =>
  insecables(`
${debutPeint(
  '1806',
  'Antoine, mort à Huningue',
  'Antoine Castera est tailleur à Verdun-sur-Garonne. Il meurt soldat, à 27 ans, à plus de 600 kilomètres de chez lui. Il laisse une femme de 22 ans et un petit garçon.',
)}
${absent()}
${forteresse()}
<section class="large acote">
  <h3>Il n’est pas le seul</h3>
  <p>De janvier 1806 à mai 1807, ${TOTAL} soldats de son régiment meurent dans cet hôpital, loin des combats. Antoine est l’un d’eux. Trois autres meurent le même mois que lui.</p>
  ${graphique()}
  <p class="cle">Un point : un soldat mort à l’hôpital de Huningue. En bas, les mois, de janvier 1806 à mai 1807.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.registre)}</details>
</section>
${deVerdun()}
${papier()}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1806 = { annee: '1806', titre: 'Antoine, mort à Huningue', ecrire };
