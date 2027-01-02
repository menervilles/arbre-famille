// Chapitre « 1898 » : les ancêtres de Line qui arrivent à Bordeaux, et deux mariages.
// Uniquement des faits sourcés. Aucune date d'arrivée n'est connue, seulement la première trace.
import { carteDesArrivees } from './recit-arrivees.js';
import { frere, insecables, nom, sources } from './recit-outils.js';
import { bulle, debutPeint, planche, recitatif, scene } from './recit-peintures.js';

const REGISTRE = 'https://www.geneanet.org/registres/view';
const AARAUD = 'https://gw.geneanet.org/aaraud?lang=fr';
const JEANPHI = 'https://gw.geneanet.org/jeanphi07?lang=fr';

const S = {
  population: {
    titre: 'population de Bordeaux (Wikipédia)',
    url: 'https://fr.wikipedia.org/wiki/Bordeaux',
  },
  tremoulet: {
    titre: 'Trémoulet, arbre d’Annie Araud',
    url: `${AARAUD}&n=tremoulet&p=jean+pierre`,
  },
  pauline: {
    titre: 'naissance de Pauline, fille de Jeanne Labarbe, 1812',
    url: `${AARAUD}&n=tremoulet&p=pauline`,
  },
  jacques: {
    titre: 'de Jacques, fils de Marie Dausset, 1851 (arbres)',
    url: `${JEANPHI}&n=lesouple&p=jacques+gustave`,
  },
  labarbe: { titre: 'mariage de 1817', url: `${REGISTRE}/2297314/112` },
  audubert: { titre: 'mariage de 1840', url: `${REGISTRE}/2297784/113` },
  cacayrac: {
    titre: 'Jean Pierre Audubert, arbre d’Annie Araud',
    url: `${AARAUD}&n=audubert+dit+cacayrac&p=jean+pierre`,
  },
  marie: { titre: 'mariage de Marie Dausset, 1856', url: `${REGISTRE}/2297808/16` },
  pierre: { titre: 'mariage de Pierre Esteyries, 1863', url: `${REGISTRE}/2297376/92` },
  rimont: { titre: 'naissance de Joseph Rimont, 1870', url: `${REGISTRE}/2298088/182` },
  etrangers: {
    titre: 'registre des étrangers (index)',
    url: 'https://www.geneanet.org/cercles/view/colgnecbordeaux/20713',
  },
  bocheron: {
    titre: 'Julien Bocheron, arbre de jeanphi07',
    url: `${JEANPHI}&n=bocheron&p=julien+guillaume`,
  },
  pilar: { titre: 'mariage de Pilar et Antoine, 1898', url: `${REGISTRE}/2297860/191` },
  decrotteurs: {
    titre: 'le registre des décrotteurs, 1834-1839 (M. Lambert, Cahiers d’archives)',
    url: 'https://cahiersdarchives.fr/index.php?Itemid=123&id=23&option=com_content&view=category',
  },
  aran: {
    titre: 'le Val d’Aran et ses émigrés (MSHA)',
    url: 'https://books.openedition.org/msha/14708?lang=fr',
  },
  garonne: { titre: 'la Garonne (Wikipédia)', url: 'https://en.wikipedia.org/wiki/Garonne' },
  andre: {
    titre: 'mariage d’André et Jeanne, 1898',
    url: 'https://archives.gironde.fr/ark:/25651/vta03bede616a40d11a/daogrp/0/110',
  },
  henri: { titre: 'naissance d’Henri et mentions', url: `${REGISTRE}/1442852/180` },
  renee: { titre: 'naissance de Renée et mentions', url: `${REGISTRE}/1442866/142` },
};

const IMAGES = '1898';

const duLot = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        plans: scene('lot', 'fond', 'sujet', 'devant'),
        cadre: '50% 76%',
        dit: 'Peinture : une famille de dos quitte son village, un ballot sur la tête',
        haut: recitatif(
          `<h3>Une famille entière quitte le Lot</h3><p>${nom('jean-pierre-audubert-1778', 'Jean Pierre Audubert')} est cultivateur à Gagnac-sur-Cère. Ses enfants partent l’un après l’autre. ${frere('francois-audubert-1812', 'Catherine')} se marie à Bordeaux dès 1829.</p>`,
        ),
      },
      {
        taille: 'c2',
        plans: scene('pierres', 'fond', 'sujet', 'devant'),
        cadre: '40% 78%',
        dit: 'Peinture : un tailleur de pierres de dos, son maillet à la main, devant ses blocs',
        haut: recitatif(
          `<p>En 1840, les parents y vivent à leur tour, rue Saint-Vincent-de-Paul, avec leur fils ${nom('francois-audubert-1812', 'François')}, tailleur de pierres.</p>`,
        ),
      },
      {
        bas: '<p>Jean Pierre a alors 62 ans. Il meurt à Bordeaux quinze ans plus tard, à l’hospice des vieillards.</p>',
      },
    ],
    S.audubert,
    S.cacayrac,
  );

const duCantal = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        plans: scene('laroque', 'fond', 'sujet', 'devant'),
        encre: true,
        cadre: '50% 72%',
        dit: 'Peinture : un bourg de pierre au bord d’une rivière, sous un château en ruine',
        haut: recitatif(
          `<h3>Deux voisins du Cantal</h3><p>${nom('marie-dausset-1831', 'Marie Dausset')} et ${nom('pierre-esteyries-1836', 'Pierre Esteyries')} sont nés à cinq ans d’écart dans le même bourg, Laroquebrou. Elle est lingère à Bordeaux, il y est cordonnier.</p>`,
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="voix">Rien ne dit s’ils se connaissaient.</p>',
      },
      {
        taille: 'c3',
        plans: scene('1739/acte', 'fond', 'sujet'),
        cadre: '38% 60%',
        dit: 'Peinture : un acte, avec son cachet de cire rouge',
        haut: recitatif(
          '<p>Pour se marier, en 1863, Pierre doit demander l’accord d’un général. Et comme sa naissance n’est pas dans les registres, il faut des témoins, puis un tribunal, pour prouver qu’il est bien né.</p>',
        ),
      },
    ],
    S.marie,
    S.pierre,
  );

const decrotteurs = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('decrotteur', 'fond', 'sujet', 'devant'),
        cadre: '48% 78%',
        dit: 'Peinture : un garçon accroupi nettoie les chaussures d’un passant, dans une rue de Bordeaux',
        haut: recitatif(
          '<h3>Les petits décrotteurs</h3><p>De 1834 à 1839, la ville tient la liste des décrotteurs, qui nettoient les chaussures des passants. Beaucoup sont des enfants.</p>',
        ),
      },
      {
        taille: 'c2',
        haut: '<p class="num">428 <small>du Cantal</small></p>',
        bas: '<p>C’est le tiers des 1 298 noms de la liste. Les gens du Cantal sont nombreux à Bordeaux.</p>',
      },
      {
        taille: 'c2',
        haut: '<p class="num">291 <small>d’Espagne</small></p>',
        bas: '<p>Ils viennent du Val d’Aran, de Catalogne ou du reste du pays.</p>',
      },
      {
        taille: 'c2',
        haut: '<p class="num">9 <small>ans</small></p>',
        bas: '<p>C’est l’âge du plus jeune, Antoine Brussa. Il vient de Gessa, dans le Val d’Aran : la vallée où naîtra Pilar.</p>',
      },
    ],
    S.decrotteurs,
  );

const garonne = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('source', 'fond', 'sujet', 'devant'),
        cadre: '62% 72%',
        dit: 'Peinture : une jeune femme de dos, sa valise à la main, près d’un torrent, sous des montagnes',
        haut: recitatif(
          `<h3>Descendre la Garonne</h3><p>${nom('pilar-castaneta-1873', 'Pilar')} Castañeta naît à Garos en 1873, côté espagnol. La Garonne prend sa source dans cette vallée.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('descente', 'fond', 'sujet', 'devant'),
        cadre: '48% 74%',
        dit: 'Peinture : un bateau à voile descend un grand fleuve bordé de peupliers',
        haut: recitatif(
          '<p>Le fleuve passe à Bordeaux près de 500 kilomètres plus loin. Beaucoup de gens du Val d’Aran suivent le même chemin.</p>',
        ),
      },
      {
        taille: 'c3',
        bas: `<p>En 1898, Pilar est tailleuse à Bordeaux, où elle vit avec sa mère, veuve. Elle va épouser ${nom('antoine-rimont-1873', 'Antoine Rimont')}, un maçon né à Bordeaux de parents espagnols.</p><p>Il manque quelqu’un à la noce : ${nom('François Joseph RIMONT', 'François Joseph')}, le père d’Antoine, maçon lui aussi.</p>`,
      },
      {
        taille: 'c3',
        plans: scene('depart', 'fond', 'sujet'),
        cadre: '50% 62%',
        dit: 'Peinture : un homme s’éloigne seul sur une longue route, au crépuscule',
        haut: recitatif('<p>Il est parti, et l’acte le dit</p>'),
        bas: bulle('absent sans nouvelles'),
      },
    ],
    S.pilar,
    S.aran,
    S.garonne,
  );

const noces = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('parvis', 'fond', 'sujet', 'devant'),
        cadre: '50% 78%',
        dit: 'Peinture : des couples de dos devant le portail d’une église',
        haut: recitatif(
          `<h3>Deux noces la même année</h3><p>Le 12 mai 1898, ${frere('jeanne-marguerite-esteyries-1864', 'André')}, le fils de Pierre Esteyries, épouse ${frere('louise-elisabeth-lesouple-1882', 'Jeanne Désirée')}, la petite-fille de Marie Dausset. Les deux familles de Laroquebrou se sont retrouvées.</p>`,
        ),
      },
      {
        taille: 'c3',
        bas: `<p>Pilar et Antoine se marient sept mois plus tard, le 22 décembre.</p><p>En 1931, ${nom('henri-antoine-rimont-1903', 'Henri')}, leur fils, épouse ${nom('renee-bocheron-1908', 'Renée')}, arrière-petite-fille de Pierre et de Marie.</p>`,
      },
      {
        taille: 'c3',
        haut: '<p class="voix">Tous deux sont nés à Bordeaux : on n’arrive plus, on est d’ici.</p>',
        bas: '<p>Pas pour longtemps.</p>',
      },
      {
        taille: 'c6 grande',
        plans: scene('bamako', 'fond', 'sujet', 'devant'),
        cadre: '54% 76%',
        dit: 'Peinture : un couple de dos, un bébé dans les bras, au bord d’un grand fleuve d’Afrique',
        haut: recitatif(
          `<p>Dix mois après, leur fille ${nom('Christiane Marthe RIMONT', 'Christiane')} naît à Bamako, en Afrique. C’est elle qui épousera ${nom('Pierre Emile François CASTERA', 'Pierre Castera')}, le petit-fils de l’épicier de Lectoure.</p>`,
        ),
      },
    ],
    S.pilar,
    S.andre,
    S.henri,
    S.renee,
  );

const ecrire = () =>
  insecables(`
${debutPeint(
  '1898',
  'Bordeaux, ville d’arrivée',
  'Cordonniers, maçons, couturières : depuis un siècle, des ancêtres de Line arrivent à Bordeaux. Ils viennent du Lot, du Cantal, de Brest, de La Rochelle ou d’Espagne. En 1898, deux mariages les réunissent.',
)}
<section class="large">
  <h3>Tous les chemins</h3>
  <p>Bordeaux grandit vite : 150 000 habitants en 1856, 257 000 quarante ans plus tard. Voici d’où viennent quinze ancêtres de Line, et l’année où on les trouve à Bordeaux pour la première fois.</p>
  ${carteDesArrivees()}
  <p class="cle">Aucun document ne dit quand ils sont arrivés : ils l’ont fait cette année-là, ou avant. En pointillés, l’origine vient d’un arbre en ligne ou d’un index, et l’acte reste à lire. En bleu, la Garonne.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.population, S.tremoulet, S.pauline, S.jacques, S.labarbe, S.audubert, S.marie, S.pierre, S.rimont, S.etrangers, S.bocheron, S.pilar)}</details>
</section>
${duLot()}
${duCantal()}
${decrotteurs()}
${garonne()}
${noces()}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1898 = { annee: '1898', titre: 'Bordeaux, ville d’arrivée', ecrire };
