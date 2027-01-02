// Chapitre « 1794 » : huit ans de liberté, puis le retour de l'esclavage, vus dans le registre de La Désirade.
// Uniquement des faits sourcés. Le lien avec Reine, Fanchon, Julie et Charles est encore une piste.
import { insecables, nom, sources } from './recit-outils.js';
import { debutPeint, PISTE, planche, recitatif, scene } from './recit-peintures.js';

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

const juin = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('flotte', 'fond', 'sujet', 'devant'),
        cadre: '56% 62%',
        dit: 'Peinture : sous un ciel d’orage, un couple de dos regarde passer des navires de guerre',
        haut: recitatif(
          `<p>Avril 1794. Les Anglais prennent la Guadeloupe. Ils emmènent des habitants, dont deux de La Désirade. L’un d’eux, « Salinière Martineau fils », est sans doute parent de ${nom('martineauJP', 'Jean Pierre Martineau')} : on ne sait pas qui c’est.</p>`,
        ),
      },
      {
        taille: 'c3 haute',
        plans: scene('proclame', 'fond', 'sujet', 'devant'),
        encre: true,
        cadre: '52% 66%',
        dit: 'Peinture : une foule de dos écoute un officier, devant une maison au drapeau tricolore',
        haut: recitatif(
          '<h3>Le 7 juin 1794</h3><p>Des soldats arrivent de France avec Victor Hugues, l’envoyé de la Convention. Le 7, il proclame la fin de l’esclavage.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('garde', 'fond', 'devant'),
        cadre: '46% 62%',
        dit: 'Peinture : un jeune garde de dos, son fusil à l’épaule, face à la mer sous la lune',
        haut: recitatif(
          `<p>En 1796, on recense La Désirade. La veuve Robin, ${nom('gollinME', 'Marie Magdeleine Gollin')}, cultive le coton avec ses enfants. Son fils ${nom('robinJBJ', 'Julien')}, 18 ans, est garde national.</p>`,
        ),
      },
    ],
    S.anglais,
    S.deportes,
    S.chronologie,
    S.robin,
  );

const pasPartir = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('barriere', 'fond', 'sujet', 'devant'),
        cadre: '50% 76%',
        dit: 'Peinture : une femme de dos devant une barrière fermée, au bord d’un champ de coton',
        haut: recitatif(
          '<h3>Libres, mais pas de partir</h3><p>Les anciens esclaves deviennent citoyens. On les appelle « cultivateurs ». Mais ils doivent rester sur leur ancienne habitation, sauf pour entrer à l’armée. Ils ne votent jamais.</p>',
        ),
        bas: recitatif(
          '<p>En 1799, un règlement leur promet un salaire : on ne sait pas s’il a été payé à La Désirade.</p>',
        ),
      },
      {
        haut: '<p class="voix">Victoire, 15 ans. Luce, 15 ans. Marianne, 11 ans.</p>',
        bas: `<p>Trois cultivatrices, recensées en 1796 : Victoire chez la veuve Robin, Luce et Marianne chez ${nom('robinMM51', 'Marie Madeleine Robin')}, la veuve Favreau. On les retrouve sans doute toutes les trois dans le registre, six ans plus tard : Marianne y est écrite Marie-Anne.</p>`,
      },
    ],
    S.glossaire,
    S.chronologie,
    S.robin,
    S.huit,
  );

const leMot = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('mot', 'fond', 'sujet'),
        cadre: '50% 45%',
        dit: 'Peinture : une page de registre, avec des mots rayés',
        bas: recitatif(
          '<p>En février, Luce est une citoyenne. En juin, on écrit déjà que Marie « appartient » à quelqu’un. En août, le mot « citoyenne » a disparu pour les mères. Les propriétaires, eux, le gardent.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('soldats', 'fond', 'sujet', 'devant'),
        cadre: '50% 66%',
        dit: 'Peinture : une rangée de soldats de dos, au crépuscule',
        haut: recitatif(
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
        taille: 'c4 grande',
        plans: scene('bapteme', 'fond', 'sujet', 'devant'),
        cadre: '50% 70%',
        dit: 'Peinture : une femme porte un bébé vers l’église, entre un homme et une autre femme',
        haut: recitatif(
          `<h3>Le parrain et la marraine</h3><p>Février 1802. D’après David Quénéhervé, Lucile a pour parrain ${nom('gedeon', 'Gédéon Saint-Auret')}, 16 ans, et pour marraine ${nom('favreauMM', 'Marie Madeleine Favreau')}, 19 ans, la fille de la veuve.</p>`,
        ),
        bas: recitatif('<p>Ils se marient l’année suivante. Stéphane descend d’eux.</p>'),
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
  );

const encore = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('enfants', 'fond', 'sujet', 'devant'),
        cadre: '50% 72%',
        dit: 'Peinture : deux petites filles de dos face à la mer, sous la lune',
        haut: recitatif(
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
  );

const ecrire = () =>
  insecables(`
${debutPeint(
  '1794',
  'La liberté reprise',
  'En 1794, l’esclavage est aboli en Guadeloupe. En 1802, Bonaparte le rétablit. Dans le registre de La Désirade, on voit la liberté s’en aller, mot après mot.',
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
