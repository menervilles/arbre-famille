// Chapitre « 1794 » : huit ans de liberté, puis le retour de l'esclavage, vus dans le registre de La Désirade.
// Uniquement des faits sourcés. Le lien avec Reine, Fanchon, Julie et Charles est encore une piste.
import { insecables, nom, piste, sources } from './recit-outils.js';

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

const ecrire = () =>
  insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1794</p>
  <h2><span class="lu">1794 : </span>La liberté reprise</h2>
  <p>En 1794, l’esclavage est aboli en Guadeloupe. En 1802, Bonaparte le rétablit. Dans le registre de La Désirade, on voit la liberté s’en aller, mot après mot.</p>
</div>
<section>
  <h3>Le 7 juin 1794</h3>
  <p>En avril 1794, les Anglais prennent la Guadeloupe. Ils emmènent des habitants, dont deux de La Désirade. L’un d’eux, « Salinière Martineau fils », est sans doute parent de ${nom('martineauJP', 'Jean Pierre Martineau')} : on ne sait pas qui c’est.</p>
  <p>En juin, des soldats arrivent de France avec Victor Hugues, l’envoyé de la Convention. Le 7, il proclame la fin de l’esclavage.</p>
  ${sources(S.anglais, S.deportes, S.chronologie)}
</section>
<section>
  <h3>Libres, mais pas de partir</h3>
  <p>Les anciens esclaves deviennent citoyens. On les appelle « cultivateurs ». Mais ils doivent rester sur leur ancienne habitation, sauf pour entrer à l’armée. Ils ne votent jamais. En 1799, un règlement leur promet un salaire : on ne sait pas s’il a été payé à La Désirade.</p>
  <p>En 1796, on recense l’île. La veuve Robin, ${nom('gollinME', 'Marie Magdeleine Gollin')}, cultive le coton avec ses enfants. Son fils ${nom('robinJBJ', 'Julien')}, 18 ans, est garde national. Parmi les cultivatrices, il y a Victoire, 15 ans.</p>
  <p>Chez ${nom('robinMM51', 'Marie Madeleine Robin')}, la veuve Favreau, on trouve Luce, 15 ans, et Marianne, 11 ans. On les retrouve sans doute toutes les trois dans le registre, six ans plus tard : Marianne y est écrite Marie-Anne.</p>
  ${sources(S.glossaire, S.chronologie, S.robin, S.huit)}
</section>
<section class="large">
  <h3>Sept mois, neuf actes</h3>
  <p>En 1802, le registre de La Désirade note huit enfants de cultivatrices, et la mort d’un cultivateur. Voici comment il nomme ces personnes, de février à août.</p>
  ${lesMots()}
  <p class="cle">Mots des actes, dans l’orthographe d’aujourd’hui. Celui du 18 avril est connu par le résumé de David Quénéhervé, qui a étudié ces naissances.</p>
  ${sources(S.huit, S.affriquin, S.aout, S.aoutSuite, S.chronologie, S.glossaire)}
</section>
<section>
  <p>En février, Luce est une citoyenne. En juin, on écrit déjà que Marie « appartient » à quelqu’un. En août, le mot « citoyenne » a disparu pour les mères. Les propriétaires, eux, le gardent.</p>
  <p>Le salaire promis est supprimé. En Guadeloupe, on recommence à vendre des personnes dès juillet 1802. La loi, elle, n’est publiée qu’en mai 1803.</p>
  ${sources(S.huit, S.chronologie, S.glossaire)}
</section>
<section>
  <h3>Le parrain et la marraine</h3>
  <p>En février 1802, d’après David Quénéhervé, Lucile a pour parrain ${nom('gedeon', 'Gédéon Saint-Auret')}, 16 ans, et pour marraine ${nom('favreauMM', 'Marie Madeleine Favreau')}, 19 ans, la fille de la veuve. Ils se marient l’année suivante. Stéphane descend d’eux.</p>
  <p>Le 29 août, Gédéon est encore parrain, celui de Valentin. C’est la même habitation, la même année. Mais Lucile était la fille d’une « citoyenne ». Valentin, né deux mois plus tôt, est le fils d’une femme « appartenante ».</p>
  <p>Ce jour-là, ${nom('robinBe', 'Benjamin Robin')} et ${nom('devMF84', 'Marie Françoise Devarieux')}, deux autres ancêtres, sont parrain et marraine du petit Jean Pierre.</p>
  ${sources(S.huit, S.aout, S.aoutSuite, S.noces)}
</section>
<section>
  <h3>Quarante-six ans de plus</h3>
  <p>Ailleurs en Guadeloupe, d’autres enfants perdent leur liberté. Si les âges écrits en 1848 et 1849 sont justes, ${nom('Reine MENERVILLE', 'Reine')} a environ 8 ans en 1802, et ${nom('fanchon-bellon-1796', 'Fanchon')} 6 ans. Fanchon serait donc née libre. ${nom('Charles BRIGIT', 'Charles')} et ${nom('Julie NATENDAL', 'Julie')} naissent vers 1803, juste après.</p>
  <p>Tous les quatre attendront 1848.</p>
  ${piste('<p>Reine, Fanchon, Charles et Julie sont des ancêtres probables de Stéphane. Il manque encore des actes pour le prouver.</p>')}
  <p><button class="suite" data-chap="1848">Lire la suite en 1848</button></p>
  ${sources(S.reine, S.fanchon, S.charles, S.julie)}
</section>`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1794 = { annee: '1794', titre: 'La liberté reprise', ecrire };
