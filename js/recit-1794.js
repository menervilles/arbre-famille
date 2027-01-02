// Chapitre « 1794 » : huit ans de liberté, puis le retour de l'esclavage, vus dans le registre de La Désirade.
// Uniquement des faits sourcés. Le lien avec Reine, Fanchon, Julie et Charles est encore une piste.
import { insecables, nom, sources } from './recit-outils.js';
import { debutPeint, PISTE, planche, recitatif } from './recit-peintures.js';
import * as scenes from './scenes-1794.js';

const REGISTRES = 'https://www.geneanet.org/registres/view';
const DESIRADE = 'https://famillesdeladesirade.over-blog.com';
const LAMECA =
  'https://www.lameca.org/publications-numeriques/dossiers-et-articles/1802-la-rebellion-en-guadeloupe';
const GUADELOUPE = 'https://earchives.archivesguadeloupe.fr/viewer/show/full/E/001E';

const S = {
  anglais: {
    titre: 'déportés de la Guadeloupe, 1794 (GHC)',
    url: 'https://www.ghcaraibe.org/docu/guadeloupe/DEPORTES.html',
  },
  deportes: {
    titre: 'deux Désiradiens déportés (D. Quénéhervé)',
    url: `${DESIRADE}/2018/11/deux-desiradiens-deportes-par-les-anglais-en-1794.html`,
  },
  chronologie: {
    titre: 'chronologie 1794-1803 (médiathèque Caraïbe)',
    url: `${LAMECA}/histoire-chronologie/`,
  },
  glossaire: {
    titre: 'citoyen, habitation, recensement (médiathèque Caraïbe)',
    url: `${LAMECA}/references-glossaire-historique/`,
  },
  robin: {
    titre: 'la veuve Robin au recensement de l’an IV (GHC n° 139)',
    url: 'https://www.ghcaraibe.org/bul/ghc139/p3248.rtf',
  },
  huit: {
    titre: 'les huit naissances de l’an X (D. Quénéhervé)',
    url: `${DESIRADE}/2017/12/les-huit-naissances-d-enfants-de-cultivatrices-en-l-an-x.html`,
  },
  affriquin: {
    titre: 'Affriquin (D. Quénéhervé)',
    url: `${DESIRADE}/2016/03/affriquin-cultivateur-sur-l-habitation-de-la-veuve-lalanne.html`,
  },
  aout: { titre: 'actes du 29 août 1802', url: `${REGISTRES}/361229/10` },
  aoutSuite: { titre: 'page suivante', url: `${REGISTRES}/361229/11` },
  recensement: {
    titre: 'recensement de La Désirade de 1796 (D. Quénéhervé)',
    url: `${DESIRADE}/2016/06/recensement-de-la-desirade-de-1796.html`,
  },
  ile: {
    titre: 'relief, plantes et église de La Désirade',
    url: 'https://fr.wikipedia.org/wiki/La_D%C3%A9sirade_(%C3%AEle)',
  },
  cases: {
    titre: 'les cases de Guadeloupe (Inrap)',
    url: 'https://www.inrap.fr/sites/inrap.fr/files/atoms/files/memoire-fouilles-guadeloupe_2015.pdf',
  },
  toiles: {
    titre: 'les vêtements des esclaves (R. S. DuPlessis)',
    url: 'https://core.ac.uk/download/76221025.pdf',
  },
  place: {
    titre: 'la place de la Victoire (Inventaire)',
    url: 'https://pop.culture.gouv.fr/notice/merimee/IA97100204',
  },
  noces: { titre: 'mariages de 1803', url: `${REGISTRES}/361723/8` },
  reine: {
    titre: 'Reine, 1848',
    url: `${GUADELOUPE}/1E36_001/FRAD971_1E36_001_101_087_C.jpg`,
  },
  fanchon: {
    titre: 'Fanchon et ses sœurs, 1849',
    url: `${GUADELOUPE}/1E36_080/FRAD971_1E36_080_128_111_C.jpg`,
  },
  charles: {
    titre: 'Charles, 1849',
    url: `${GUADELOUPE}/1E36_080/FRAD971_1E36_080_128_128_C.jpg`,
  },
  julie: {
    titre: 'Julie, 1848',
    url: `${GUADELOUPE}/1E36_055/FRAD971_1E36_055_120_023_C.jpg`,
  },
};

const libre = (/** @type {string} */ mot) => `<mark class="mot-libre">${mot}</mark>`;
const entre = (/** @type {string} */ mot) => `<mark class="mot-entre">${mot}</mark>`;
const bien = (/** @type {string} */ mot) => `<mark class="mot-bien">${mot}</mark>`;

/** Les mots du registre de l'an X, dans l'ordre des actes. Orthographe d'aujourd'hui. */
function lesMots() {
  const rang = (/** @type {[string, string, string]} */ [jour, mots, acte]) =>
    `<li><b>${jour}</b><p>« ${mots} »<small>${acte}</small></p></li>`;
  const veuve = nom('robinMM51', 'veuve Favreau');
  const etienne = nom('devPE', 'Étienne Devarieux');
  const cultivatrice = libre('cultivatrice');
  /** @type {[string, string, string][]} */
  const avant = [
    [
      '9 février',
      `la ${libre('citoyenne')} Luce, ${cultivatrice} ${entre('attachée à l’habitation')} de la citoyenne ${veuve}`,
      'Naissance de Lucile, 2 mois',
    ],
    [
      '18 avril',
      `la ${libre('citoyenne')} Victoire, ${cultivatrice} ${entre('attachée à l’habitation')} de la citoyenne ${nom('gollinME', 'veuve Robin')}`,
      'Naissance d’Anne Victoire, 5 mois',
    ],
    [
      '7 juin',
      `le ${libre('citoyen')} Affriquin, ${libre('cultivateur')} ${bien('appartenant')} à la citoyenne veuve Lalanne`,
      'Mort d’Affriquin, 40 ans',
    ],
    [
      '19 juin',
      `la ${libre('citoyenne')} Marie, ${cultivatrice}, ${bien('appartenant')} au citoyen ${etienne}`,
      'Naissance de Gabriel Thézénasse, 7 mois',
    ],
  ];
  const mere = (/** @type {string} */ prenom) =>
    `la nommée ${prenom}, négresse ${bien('appartenante')}`;
  /** @type {[string, string, string][]} */
  const apres = [
    ['29 août', `${mere('Marie-Anne')} à la citoyenne ${veuve}`, 'Naissance de Samson, 14 mois'],
    [
      '29 août',
      `la nommée Marie-Anne, ${bien('appartenante')} à la citoyenne ${veuve}`,
      'Naissance de Valentin, 2 mois',
    ],
    ['29 août', `${mere('Ressule')} au citoyen ${etienne}`, 'Naissance de Fanchonnette, 8 mois'],
    [
      '29 août',
      `${mere('Marie Catherine')} au citoyen ${etienne}`,
      'Naissance de Jean Pierre, 7 mois',
    ],
    [
      '29 août',
      `${mere('Anne-Toinette')} au citoyen Toussaint Sablon`,
      'Naissance de Victorine, 18 mois',
    ],
  ];
  return `<figure class="mts">
  <ol>${avant.map(rang).join('')}</ol>
  <p class="mot-loi"><b>17 juillet 1802</b> En Guadeloupe, le général Richepance interdit aux Noirs le titre de citoyen. La veille, à Paris, Bonaparte a décidé de rétablir l’esclavage.</p>
  <ol>${apres.map(rang).join('')}</ol>
</figure>`;
}

const IMAGES = '1794';
/** Le recensement de 1796 dit la couleur de chacun : il a des colonnes « blancs », « rouges » et « noirs ». */
const COULEUR = 'La couleur de peau vient du recensement de 1796.';
const LIEU =
  'Le long plateau vert et les plantes sont ceux de La Désirade. Les cases suivent les descriptions de l’Inrap.';

const juin = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        calques: scenes.FLOTTE,
        dit: 'Peinture : deux hommes et une femme guettent, inquiets, des navires de guerre sous un ciel d’orage',
        vrai: 'Les trois personnes sont imaginées : ce ne sont pas les deux déportés, dont on ne sait presque rien.',
        bas: recitatif(
          '<p>Avril 1794. Les Anglais prennent la Guadeloupe. Ils emmènent des habitants, dont deux de La Désirade.</p>',
        ),
      },
      {
        taille: 'c3',
        bas: `<p>L’un des deux, « Salinière Martineau fils », est sans doute parent de ${nom('martineauJP', 'Jean Pierre Martineau')} : on ne sait pas qui c’est.</p>`,
      },
      {
        taille: 'c6 grande',
        calques: scenes.JOIE,
        format: 16 / 9,
        dit: 'Peinture : des femmes, des hommes et un enfant rient et se serrent autour d’une vieille femme, sur une place de Pointe-à-Pitre',
        vrai: 'La scène et les visages sont imaginés. Les habits de toile écrue et les carreaux bleus sont ceux des esclaves de ce temps. Aucune vue de la ville en 1794 n’a été trouvée : les maisons de bois aux toits d’essentes sont imaginées.',
        bas: recitatif(
          '<h3>Le 7 juin 1794</h3><p>Des soldats arrivent de France avec Victor Hugues, l’envoyé de la Convention. Le 7, il proclame la fin de l’esclavage.</p>',
        ),
      },
      {
        taille: 'c3',
        calques: scenes.GARDE,
        dit: 'Peinture : Julien Robin, 18 ans, et un autre garde national, leur fusil à la main, devant le plateau de La Désirade',
        vrai: `L’âge de Julien et son rôle de garde viennent du recensement. Son voisin n’est pas nommé. ${COULEUR} Les visages et les habits sont imaginés : on ne sait pas si les gardes de l’île avaient un uniforme. ${LIEU}`,
        bas: recitatif(
          `<p>En 1796, on recense La Désirade. La veuve Robin, ${nom('gollinME', 'Marie Magdeleine Gollin')}, cultive le coton avec ses enfants. Son fils ${nom('robinJBJ', 'Julien')}, 18 ans, est garde national.</p>`,
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="num">591 <small>habitants « noirs » sur 930</small></p>',
        bas: '<p>Le recensement range les gens en trois colonnes : « blancs », « rouges » et « noirs ». Dans la garde nationale, il y a des noirs et des blancs. Un homme noir de 70 ans, Franchipanne, est inscrit comme habitant cotonnier, à la tête de sa propre habitation.</p>',
      },
    ],
    S.anglais,
    S.deportes,
    S.chronologie,
    S.robin,
    S.recensement,
    S.place,
    S.toiles,
    S.ile,
    S.cases,
  );

const pasPartir = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande adroite',
        calques: scenes.FILLES,
        format: 16 / 9,
        dit: 'Peinture : trois jeunes cultivatrices, de 15, 15 et 11 ans, devant un champ de coton, des cases et la maison de l’habitation',
        vrai: `Les trois prénoms, les âges et le mot « cultivatrice » viennent du recensement. Elles vivaient sur deux habitations : la scène les réunit. ${COULEUR} Les visages sont imaginés. ${LIEU}`,
        bas: recitatif(
          '<h3>Libres, mais pas de partir</h3><p>Les anciens esclaves deviennent citoyens. On les appelle « cultivateurs ». Mais ils doivent rester sur leur ancienne habitation, sauf pour entrer à l’armée. Ils ne votent jamais.</p>',
        ),
      },
      {
        taille: 'c4',
        haut: '<p class="voix">Victoire, 15 ans. Luce, 15 ans. Marianne, 11 ans.</p>',
        bas: `<p>Trois cultivatrices, recensées en 1796 : Victoire chez la veuve Robin, Luce et Marianne chez ${nom('robinMM51', 'Marie Madeleine Robin')}, la veuve Favreau. On les retrouve sans doute toutes les trois dans le registre, six ans plus tard : Marianne y est écrite Marie-Anne.</p>`,
      },
      {
        taille: 'c2',
        bas: '<p>En 1799, un règlement leur promet un salaire : on ne sait pas s’il a été payé à La Désirade.</p>',
      },
    ],
    S.glossaire,
    S.chronologie,
    S.robin,
    S.recensement,
    S.huit,
    S.toiles,
    S.ile,
    S.cases,
  );

const leMot = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        calques: scenes.REGISTRE,
        dit: 'Peinture : un homme âgé écrit à la plume dans un registre, à la lumière d’une bougie',
        vrai: 'Les mots viennent des actes. Celui qui les écrit est imaginé, comme la pièce.',
        bas: recitatif(
          '<p>En février, Luce est une citoyenne. En juin, on écrit déjà que Marie « appartient » à quelqu’un. En août, le mot « citoyenne » a disparu pour les mères. Les propriétaires, eux, le gardent.</p>',
        ),
      },
      {
        taille: 'c3',
        calques: scenes.SOLDATS,
        dit: 'Peinture : quatre soldats français de 1802, de face, devant des navires au crépuscule',
        vrai: 'Les troupes du général Richepance débarquent en Grande-Terre le 6 mai 1802. Le port et les visages sont imaginés.',
        bas: recitatif(
          '<p>Le salaire promis est supprimé. En Guadeloupe, on recommence à vendre des personnes dès juillet 1802. La loi, elle, n’est publiée qu’en mai 1803.</p>',
        ),
      },
    ],
    S.huit,
    S.chronologie,
    S.glossaire,
  );

const parrains = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande adroite',
        calques: scenes.BAPTEME,
        dit: 'Peinture : Luce porte sa fille Lucile, entre Gédéon Saint-Auret et Marie Madeleine Favreau, devant la petite église blanche de l’île',
        vrai: `Les noms et les âges viennent des registres. ${COULEUR} L’église date de 1754 : son allure sans clocher est supposée, car la tour actuelle est de 1935. Les visages et les habits sont imaginés.`,
        bas: recitatif(
          `<h3>Le parrain et la marraine</h3><p>Février 1802. D’après David Quénéhervé, Lucile a pour parrain ${nom('gedeon', 'Gédéon Saint-Auret')}, 16 ans, et pour marraine ${nom('favreauMM', 'Marie Madeleine Favreau')}, 19 ans, la fille de la veuve. Ils se marient l’année suivante. Stéphane descend d’eux.</p>`,
        ),
      },
      {
        taille: 'c2',
        haut: '<p>Le 29 août, Gédéon est encore parrain, celui de Valentin. C’est la même habitation, la même année.</p>',
        bas: '<p class="voix">Lucile était la fille d’une « citoyenne ».</p><p class="voix">Valentin est le fils d’une femme « appartenante ».</p>',
      },
      {
        bas: `<p>Ce jour-là, ${nom('robinBe', 'Benjamin Robin')} et ${nom('devMF84', 'Marie Françoise Devarieux')}, deux autres ancêtres, sont parrain et marraine du petit Jean Pierre.</p>`,
      },
    ],
    S.huit,
    S.aout,
    S.aoutSuite,
    S.noces,
    S.recensement,
    S.ile,
  );

const encore = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.ENFANTS,
        format: 16 / 9,
        dit: 'Peinture : deux petites filles, de 8 et 6 ans, debout la nuit entre des cases et un champ de canne',
        vrai: 'Les âges sont calculés d’après les actes de 1848 et 1849. Rien ne dit que Reine et Fanchon se connaissaient, ni où elles vivaient en 1802 : la scène les réunit. Les visages sont imaginés. Les cases en rang suivent la fouille d’un village d’esclaves à Port-Louis.',
        bas: recitatif(
          `<h3>Quarante-six ans de plus</h3><p>Ailleurs en Guadeloupe, d’autres enfants perdent leur liberté. Si les âges écrits en 1848 et 1849 sont justes, ${nom('Reine MENERVILLE', 'Reine')} a environ 8 ans en 1802, et ${nom('fanchon-bellon-1796', 'Fanchon')} 6 ans. Fanchon serait donc née libre.</p>`,
        ),
      },
      {
        haut: '<p class="voix">Tous les quatre attendront 1848.</p>',
        bas: `<div>${PISTE}<p>${nom('Charles BRIGIT', 'Charles')} et ${nom('Julie NATENDAL', 'Julie')} naissent vers 1803, juste après. Tous les quatre sont des ancêtres probables de Stéphane : il manque encore des actes pour le prouver.</p><p><button class="suite" data-chap="1848">Lire la suite en 1848</button></p></div>`,
      },
    ],
    S.reine,
    S.fanchon,
    S.charles,
    S.julie,
    S.cases,
  );

const ecrire = () =>
  insecables(`
${debutPeint(
  '1794',
  'La liberté reprise',
  'En 1794, l’esclavage est aboli en Guadeloupe. En 1802, Bonaparte le rétablit. Dans le registre de La Désirade, on voit la liberté s’en aller, mot après mot.',
  { calques: scenes.OUV, format: 16 / 9, derriere: 1 },
)}
${juin()}
${pasPartir()}
<section class="large acote">
  <h3>Sept mois, neuf actes</h3>
  <p>En 1802, le registre de La Désirade note huit enfants de cultivatrices, et la mort d’un cultivateur. Voici comment il nomme ces personnes, de février à août.</p>
  ${lesMots()}
  <p class="cle">Mots des actes, dans l’orthographe d’aujourd’hui. Celui du 18 avril est connu par le résumé de David Quénéhervé, qui a étudié ces naissances.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.huit, S.affriquin, S.aout, S.aoutSuite, S.chronologie, S.glossaire)}</details>
</section>
${leMot()}
${parrains()}
${encore()}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1794 = { annee: '1794', titre: 'La liberté reprise', ecrire };
