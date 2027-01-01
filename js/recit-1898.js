// Chapitre « 1898 » : les ancêtres de Line qui arrivent à Bordeaux, et deux mariages.
// Uniquement des faits sourcés. Aucune date d'arrivée n'est connue, seulement la première trace.
import { carteDesArrivees } from './recit-arrivees.js';
import { frere, insecables, nom, sources } from './recit-outils.js';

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

function ecrire() {
  const marie = nom('marie-dausset-1831', 'Marie Dausset');
  const pierre = nom('pierre-esteyries-1836', 'Pierre Esteyries');
  const pilar = nom('pilar-castaneta-1873', 'Pilar');
  return insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1898</p>
  <h2><span class="lu">1898 : </span>Bordeaux, ville d’arrivée</h2>
  <p>Cordonniers, maçons, couturières : depuis un siècle, des ancêtres de Line arrivent à Bordeaux. Ils viennent du Lot, du Cantal, de Brest, de La Rochelle ou d’Espagne. En 1898, deux mariages les réunissent.</p>
</div>
<section class="large">
  <h3>Tous les chemins</h3>
  <p>Bordeaux grandit vite : 150 000 habitants en 1856, 257 000 quarante ans plus tard. Voici d’où viennent quinze ancêtres de Line, et l’année où on les trouve à Bordeaux pour la première fois.</p>
  ${carteDesArrivees()}
  <p class="cle">Aucun document ne dit quand ils sont arrivés : ils l’ont fait cette année-là, ou avant. En pointillés, l’origine vient d’un arbre en ligne ou d’un index, et l’acte reste à lire. En bleu, la Garonne.</p>
  ${sources(S.population, S.tremoulet, S.pauline, S.jacques, S.labarbe, S.audubert, S.marie, S.pierre, S.rimont, S.etrangers, S.bocheron, S.pilar)}
</section>
<section>
  <h3>Une famille entière quitte le Lot</h3>
  <p>${nom('jean-pierre-audubert-1778', 'Jean Pierre Audubert')} est cultivateur à Gagnac-sur-Cère. Ses enfants partent l’un après l’autre. ${frere('francois-audubert-1812', 'Catherine')} se marie à Bordeaux dès 1829.</p>
  <p>En 1840, les parents y vivent à leur tour, rue Saint-Vincent-de-Paul, avec leur fils ${nom('francois-audubert-1812', 'François')}, tailleur de pierres. Jean Pierre a alors 62 ans. Il meurt à Bordeaux quinze ans plus tard, à l’hospice des vieillards.</p>
  ${sources(S.audubert, S.cacayrac)}
</section>
<section>
  <h3>Deux voisins du Cantal</h3>
  <p>${marie} et ${pierre} sont nés à cinq ans d’écart dans le même bourg, Laroquebrou. Elle est lingère à Bordeaux, il y est cordonnier. Rien ne dit s’ils se connaissaient.</p>
  <p>Pour se marier, en 1863, Pierre doit demander l’accord d’un général. Et comme sa naissance n’est pas dans les registres, il faut des témoins, puis un tribunal, pour prouver qu’il est bien né.</p>
  ${sources(S.marie, S.pierre)}
</section>
<section>
  <h3>Les petits décrotteurs</h3>
  <p>Les gens du Cantal sont nombreux à Bordeaux. De 1834 à 1839, la ville tient la liste des décrotteurs, qui nettoient les chaussures des passants. Sur 1 298 noms, 428 viennent du Cantal, et 291 du Val d’Aran, de Catalogne ou du reste de l’Espagne.</p>
  <p>Beaucoup sont des enfants. Le plus jeune, Antoine Brussa, a 9 ans. Il vient de Gessa, dans le Val d’Aran. C’est la vallée où naîtra Pilar.</p>
  ${sources(S.decrotteurs)}
</section>
<section>
  <h3>Descendre la Garonne</h3>
  <p>${pilar} Castañeta naît à Garos en 1873, côté espagnol. La Garonne prend sa source dans cette vallée, et passe à Bordeaux près de 500 kilomètres plus loin. Beaucoup de gens du Val d’Aran suivent le même chemin.</p>
  <p>En 1898, Pilar est tailleuse à Bordeaux, où elle vit avec sa mère, veuve. Elle va épouser ${nom('antoine-rimont-1873', 'Antoine Rimont')}, un maçon né à Bordeaux de parents espagnols.</p>
  <p>Il manque quelqu’un à la noce : ${nom('François Joseph RIMONT', 'François Joseph')}, le père d’Antoine, maçon lui aussi. Il est parti, et l’acte le dit « absent sans nouvelles ».</p>
  ${sources(S.pilar, S.aran, S.garonne)}
</section>
<section>
  <h3>Deux noces la même année</h3>
  <p>Pilar et Antoine se marient le 22 décembre 1898. Sept mois plus tôt, le 12 mai, ${frere('jeanne-marguerite-esteyries-1864', 'André')}, le fils de Pierre Esteyries, a épousé ${frere('louise-elisabeth-lesouple-1882', 'Jeanne Désirée')}, la petite-fille de Marie Dausset. Les deux familles de Laroquebrou se sont retrouvées.</p>
  <p>En 1931, ${nom('henri-antoine-rimont-1903', 'Henri')}, le fils de Pilar, épouse ${nom('renee-bocheron-1908', 'Renée')}, arrière-petite-fille de Pierre et de Marie. Tous deux sont nés à Bordeaux : on n’arrive plus, on est d’ici.</p>
  <p>Pas pour longtemps. Dix mois après, leur fille ${nom('Christiane Marthe RIMONT', 'Christiane')} naît à Bamako, en Afrique. C’est elle qui épousera ${nom('Pierre Emile François CASTERA', 'Pierre Castera')}, le petit-fils de l’épicier de Lectoure.</p>
  ${sources(S.pilar, S.andre, S.henri, S.renee)}
</section>`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1898 = { annee: '1898', titre: 'Bordeaux, ville d’arrivée', ecrire };
