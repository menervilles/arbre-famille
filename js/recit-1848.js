// Chapitre « 1848 » : Reine, Ambroise et leur famille deviennent libres et reçoivent un nom.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { personnesAffichees } from './donnees.js';
import { frere, insecables, nom, sources, trouver } from './recit-outils.js';
import { debutPeint, PISTE, planche, recitatif, scene } from './recit-peintures.js';
import { enVie, viesEnParallele } from './recit-vies.js';

const GUADELOUPE = 'https://earchives.archivesguadeloupe.fr/viewer/show/full/E/001E';
const DESIRADE = 'https://famillesdeladesirade.over-blog.com';

const REINE = 'Reine MENERVILLE';
const AMBROISE = 'ambroise-menerville-1827';
/** Nouveaux libres de Pointe-à-Pitre, 27 septembre 1848, articles 1857 et 1859. */
const NATENDAL = ['Julie NATENDAL', 'Mélanie NATENDAL'];

const S = {
  acte: {
    titre: 'registre des nouveaux libres, n° 855 à 857',
    url: `${GUADELOUPE}/1E36_001/FRAD971_1E36_001_101_087_C.jpg`,
  },
  acte2: {
    titre: 'n° 857 à 864',
    url: `${GUADELOUPE}/1E36_001/FRAD971_1E36_001_101_088_C.jpg`,
  },
  zenon: {
    titre: 'signature de Zénon, 20 septembre 1848',
    url: `${GUADELOUPE}/1E36_001/FRAD971_1E36_001_101_089_C.jpg`,
  },
  noms: {
    titre: 'La nomination des Guadeloupéens (CM98)',
    url: 'https://www.anchoukaj.org/nomination_guadeloupeens.php',
  },
  longin: {
    titre: 'F. Longin, Voyage à la Guadeloupe, p. 224 (Wikisource)',
    url: 'https://fr.wikisource.org/wiki/Voyage_%C3%A0_la_Guadeloupe/24',
  },
  abolition: {
    titre: 'L’abolition en Guadeloupe (RCI)',
    url: 'https://rci.fm/guadeloupe/infos/Societe/Le-27-mai-1848-lesclavage-est-aboli-en-Guadeloupe',
  },
  premiere: {
    titre: '1794 et 1802 (Fondation pour la mémoire de l’esclavage)',
    url: 'https://memoire-esclavage.org/sites/default/files/2021-03/CP%20FME%20expo%20Napoleon%2010%2003%202021.pdf',
  },
  augustin: {
    titre: 'Augustin, 1841',
    url: `${GUADELOUPE}/1E35_001/FRAD971_1E35_001_101_028_C.jpg`,
  },
  bathilde: {
    titre: 'Bathilde et Augustine, 1847',
    url: `${GUADELOUPE}/1E35_007/FRAD971_1E35_007_101_014_C.jpg`,
  },
  cesaire: {
    titre: 'Césaire, 1847',
    url: `${GUADELOUPE}/1E35_007/FRAD971_1E35_007_101_015_C.jpg`,
  },
  francoise: {
    titre: 'Françoise, 1848',
    url: `${GUADELOUPE}/1E35_008/FRAD971_1E35_008_101_013_C.jpg`,
  },
  contrat: {
    titre: 'contrat du 3 août 1835, cité par D. Quénéhervé',
    url: `${DESIRADE}/2018/07/identification-des-esclaves-de-michel-robin-cites-dans-son-contrat-de-mariage.html`,
  },
  felicien: {
    titre: 'la liste de Marie Joseph (D. Quénéhervé)',
    url: `${DESIRADE}/2021/02/felicien.html`,
  },
  mornette: {
    titre: 'étude sur Jeanne Mornette (D. Quénéhervé)',
    url: `${DESIRADE}/2026/08/jeanne-mornette.html`,
  },
  pioche: {
    titre: 'nouveaux libres de La Désirade, n° 15',
    url: `${DESIRADE}/2016/09/les-nouveaux-libres-articles-1-a-50.html`,
  },
  victor: {
    titre: 'registre de 1848 (D. Quénéhervé)',
    url: `${DESIRADE}/2022/02/registre-des-esclaves-de-1848.html`,
  },
  rosette: {
    titre: 'étude sur Rosette Boucousou (D. Quénéhervé)',
    url: `${DESIRADE}/2022/11/rosette-boucousou-et-ses-enfants.html`,
  },
  cholera: {
    titre: 'Le choléra de 1865 (RCI)',
    url: 'https://rci.fm/guadeloupe/infos/Culture/Histoire-quand-la-Guadeloupe-affrontait-lepidemie-de-cholera',
  },
  indemnite: {
    titre: 'L’indemnité de 1849 (CNRS, par Outremers 360°)',
    url: 'https://outremers360.com/bassin-atlantique-appli/le-cnrs-a-recense-dans-une-base-de-donnees-les-indemnites-versees-aux-proprietaires-desclaves',
  },
  deces: {
    titre: 'décès de Reine, 1853',
    url: `${GUADELOUPE}/FRAD971_1E1_058/FRAD971_1E1_058_101_061_C.jpg`,
  },
  natendal: {
    titre: 'Julie et ses enfants, n° 1857 à 1861',
    url: `${GUADELOUPE}/1E36_055/FRAD971_1E36_055_120_023_C.jpg`,
  },
  natendal2: {
    titre: 'page suivante',
    url: `${GUADELOUPE}/1E36_055/FRAD971_1E36_055_120_024_C.jpg`,
  },
  elmire: {
    titre: 'naissance d’Elmire, 1848',
    url: 'https://www.geneanet.org/registres/view/362806/88',
  },
  guilliod: {
    titre: 'la famille Guilliod (GHC n° 52)',
    url: 'https://www.ghcaraibe.org/bul/ghc052/p0858.html',
  },
  seisme: {
    titre: 'Le séisme de 1843 (RCI)',
    url: 'https://rci.fm/guadeloupe/infos/Culture/Il-y-180-ans-un-seisme-faisait-3-000-morts-en-Guadeloupe',
  },
  decesJulie: {
    titre: 'décès de Julie, 1868',
    url: 'https://www.geneanet.org/registres/view/363352/180',
  },
  francois: {
    titre: 'naissance de François, 1858',
    url: `${GUADELOUPE}/FRAD971_1E1_075/FRAD971_1E1_075_101_015_C.jpg`,
  },
};

/** Les dix personnes de l'acte, dans son ordre : numéro, prénom, âge, lien. */
function registre() {
  /** @type {[string, string, string, string][]} */
  const lignes = [
    ['3349', nom(REINE, 'Reine'), '54 ans', ''],
    ['3351', frere(AMBROISE, 'Sidoine'), '30 ans', 'son fils'],
    ['3352', frere(AMBROISE, 'Héloïse'), '29 ans', 'sa fille'],
    ['3362', 'Pamphile', '9 ans', 'fils d’Héloïse'],
    ['3365', 'Saint Jean dit Augustin', '7 ans', 'fils d’Héloïse'],
    ['4752', 'Bathilde', '1 an', 'fille d’Héloïse'],
    ['3353', frere(AMBROISE, 'Annézine'), '23 ans', 'sa fille'],
    ['4945', 'Françoise dite Lucie', '6 mois', 'fille d’Annézine'],
    ['3354', nom(AMBROISE, 'Ambroise'), '21 ans', 'son fils'],
    ['3355', `${frere(AMBROISE, 'Marcélie')} dite Chon`, '19 ans', 'sa fille'],
  ];
  const rangees = lignes
    .map(
      ([numero, prenom, age, lien]) =>
        `<tr><td>${numero}</td><th scope="row">${prenom}${lien && `<small>${lien}</small>`}</th><td>${age}</td></tr>`,
    )
    .join('');
  return `<figure class="reg"><table><thead class="lu"><tr><th>Numéro</th><th>Prénom</th><th>Âge</th></tr></thead><tbody>${rangees}</tbody></table><div class="don" aria-hidden="true"><span>Ménerville</span></div><figcaption>« Et nous leur avons donné à tous les dix le nom patronymique de Ménerville. »</figcaption></figure>`;
}

/** Les dix personnes du contrat de mariage de Michel Robin : prix en francs, prénom, âge. */
function contrat() {
  const lignes = [
    ['1 100', 'Justine', '30 ans'],
    ['1 100', 'Louisonne', '29 ans'],
    ['1 100', 'Adeline', '29 ans'],
    ['150', 'Congo', '79 ans'],
    ['400', 'Asélia', '6 ans'],
    ['400', 'Angèle', '7 ans'],
    ['300', 'Célina', '5 ans'],
    ['300', 'Paulina', '3 ans'],
    ['200', 'Zabeth', '1 an'],
    ['100', 'Lise', 'nourrisson'],
  ];
  return `<figure class="reg prix"><table><thead class="lu"><tr><th>Prix</th><th>Prénom</th><th>Âge</th></tr></thead><tbody>${lignes
    .map(
      ([prix, prenom, age]) =>
        `<tr><td>${prix} F</td><th scope="row">${prenom}</th><td>${age}</td></tr>`,
    )
    .join('')}</tbody></table></figure>`;
}

const ABOLITION = new Date(1848, 4, 27);

function vies() {
  const tous = enVie(personnesAffichees(), ABOLITION);
  // Branche encore en piste : elle peut changer, donc on prend ceux qui sont dans l'arbre.
  const natendal = tous.filter(({ nom: n }) => NATENDAL.includes(n));
  const libres = [...[REINE, AMBROISE].map(trouver), ...natendal];
  const maitres = ['robinMi08', 'fayetteMJ', 'michel-archange-tuder-1810'].map(trouver);
  const probables = ['devL10', 'jpou86', 'favreauMM'].map(trouver);
  const inconnus = [trouver('Christonne Bellon BRIGIT')];
  const nommes = new Set([...libres, ...maitres, ...probables, ...inconnus]);
  return {
    nombre: tous.length,
    graphique: viesEnParallele({
      epoque: [1770, 1920],
      jour: ABOLITION,
      evenements: [
        { annee: 1794, nom: 'abolition', cote: 'gau' },
        { annee: 1802, nom: 'rétabli', cote: 'dro' },
        { annee: 1848, nom: 'abolition', cote: 'mil', fort: true },
        { annee: 1865, nom: 'choléra', cote: 'dro' },
      ],
      groupes: [
        { titre: 'Libres en 1848', classe: 'lib', gens: libres },
        { titre: 'Propriétaires d’esclaves', classe: 'pro', gens: maitres },
        { titre: 'Propriétaires probables', classe: 'pro prob', gens: probables },
        { titre: 'On ignore si elle était libre', classe: 'aut', gens: inconnus },
        { titre: 'Les autres', classe: 'aut', gens: tous.filter((p) => !nommes.has(p)) },
      ],
    }),
  };
}

const IMAGES = '1848';

const nouvelle = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('nouvelle', 'fond', 'sujet', 'devant'),
        cadre: '50% 76%',
        dit: 'Peinture : une foule de dos, des bras levés, entre des cases et des palmiers',
        haut: recitatif(
          '<p>27 mai 1848. L’esclavage est aboli en Guadeloupe. C’est la deuxième fois.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('huit', 'fond', 'sujet', 'devant'),
        cadre: '46% 74%',
        dit: 'Peinture : une petite fille seule, de dos, devant un champ de canne, au crépuscule',
        haut: recitatif(
          '<p>Reine est née vers 1794, autour de la première abolition. Mais en 1802, Bonaparte rétablit l’esclavage en Guadeloupe. Elle a alors environ 8 ans.</p>',
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="num">46 <small>ans</small></p><p class="voix">C’est le temps qu’elle attendra encore la liberté.</p>',
        bas: `<div>${PISTE}<p>Reine et Ambroise sont très probablement des ancêtres de Stéphane. Pour le prouver, il manque un seul acte : la naissance d’${nom('Annoncia MENERVILLE', 'Annoncia')}, en 1919.</p></div>`,
      },
    ],
    S.abolition,
    S.premiere,
  );

/**
 * Les dix personnes de l'acte, vues depuis la place de l'officier, flou au premier plan.
 * C'est Jean Baptiste Zénon, deuxième adjoint, qui a signé : on ne sait rien de son apparence, on ne la montre pas.
 * @type {import('./recit-peintures.js').Calque[]}
 */
const MAIRIE = [
  { img: 'mairie-fond', boite: [-5.65, -5.63, 111.37, 111.35], d: -1, z: 1.06 },
  { img: 'mairie-freres', boite: [15.71, 27.7, 47.5, 53.65], d: -0.45, z: 1.1 },
  { img: 'mairie-ambroise', boite: [61.9, 23.33, 23.57, 61.43], d: -0.14, z: 1.13 },
  { img: 'mairie-reine', boite: [52.44, 30.16, 25, 59.6], d: 0, z: 1.14 },
  { img: 'mairie-rayons', boite: [20.6, 22.46, 69.4, 78.1], d: 0.1, z: 1.15 },
  { img: 'mairie-garcons', boite: [19.88, 48.65, 30.89, 41.75], d: 0.28, z: 1.17 },
  { img: 'mairie-bureau', boite: [-8.33, 52.3, 107.2, 80.32], d: 0.9, z: 1.24 },
  { img: 'mairie-poussiere', boite: [12.5, 20.48, 79.64, 69.6], d: 1.4, z: 1.34 },
  { img: 'mairie-officier', boite: [75.95, 66.11, 38.33, 67.22], d: 2.4, z: 1.45 },
];

const numeros = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        calques: MAIRIE,
        dit: 'Peinture : Reine et sa famille, de face, debout devant un bureau et un registre ouvert',
        vrai: 'Les dix personnes et leurs âges viennent de l’acte. Les vêtements suivent la description de Félix Longin, qui a vécu en Guadeloupe vers 1820 : chemise et jupon de guingan, culotte de toile jaune, mouchoir sur la tête. Les visages et la salle sont imaginés. L’officier reste flou, car on ne sait rien de son apparence.',
        bas: recitatif(
          '<h3>Un prénom et un numéro</h3><p>Le 20 septembre 1848, la mairie des Abymes inscrit Reine, ses cinq enfants et ses quatre petits-enfants au registre des nouveaux libres.</p>',
        ),
      },
      {
        taille: 'c2',
        haut: '<p>Jusque-là, un autre registre la désignait par un prénom et un numéro.</p><p class="num raye">3349</p>',
        bas: '<p class="voix">Reine Ménerville</p>',
      },
    ],
    S.acte,
    S.acte2,
    S.longin,
  );

const doyon = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('doyon', 'fond', 'sujet', 'devant'),
        cadre: '52% 72%',
        dit: 'Peinture : une grande maison sur une hauteur, des cases plus bas, et un champ de canne',
        haut: recitatif(
          '<h3>Sur l’habitation Doyon</h3><p>En 1848, Reine vit aux Abymes chez Auguste Sainte-Marie Mazoire, propriétaire de l’habitation Doyon. Une « habitation » était une plantation, avec ses terres et ses cases.</p>',
        ),
      },
      {
        taille: 'c3',
        haut: '<p>Trois de ses petits-enfants au moins y sont nés esclaves.</p><p class="voix">Augustin en 1841, Bathilde en 1847, Françoise le 2 avril 1848.</p>',
        bas: '<p>Pour Françoise, c’est moins de deux mois avant l’abolition.</p>',
      },
      {
        taille: 'c6 grande',
        plans: scene('mai', 'fond', 'sujet', 'devant'),
        cadre: '48% 78%',
        dit: 'Peinture : la nuit, une femme de dos devant une case où brille une lumière',
        haut: recitatif(
          `<p>Mai 1847 est un mois terrible pour ${frere(AMBROISE, 'Héloïse')}, la fille de Reine. Elle met au monde Bathilde le 1er, perd Augustine, 3 ans, le 10, puis Césaire, 2 ans, le 17.</p>`,
        ),
      },
    ],
    S.acte,
    S.augustin,
    S.bathilde,
    S.cesaire,
    S.francoise,
  );

/** Julie et ses quatre enfants : branche encore en piste. */
const julie = () => {
  const julie = nom('Julie NATENDAL', 'Julie');
  const melanie = nom('Mélanie NATENDAL', 'Mélanie');
  const enfant = (/** @type {string} */ prenom) => frere('Mélanie NATENDAL', prenom);
  return planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        plans: scene('natendal', 'fond', 'sujet', 'devant'),
        cadre: '56% 78%',
        dit: 'Peinture : une femme et ses quatre enfants, de dos, dans une rue de Pointe-à-Pitre',
        haut: recitatif(
          `${PISTE}<h3>Une semaine plus tard, à Pointe-à-Pitre</h3><p>Le 27 septembre, ${julie}, ménagère, se présente à la mairie avec ses quatre enfants : ${enfant('Jeanne')}, 19 ans, cuisinière, ${melanie}, 17 ans, couturière, ${enfant('Monrose')}, 14 ans, et ${enfant('Marguerite')}, 9 ans.</p>`,
        ),
      },
      {
        taille: 'c2',
        haut: '<p>Julie a 45 ans. L’officier leur donne « à tous cinq » le même nom.</p><p class="num raye">5754</p>',
        bas: '<p class="voix">Julie Natendal</p>',
      },
      {
        taille: 'c3',
        plans: scene('fenetre', 'fond', 'sujet'),
        cadre: '50% 50%',
        dit: 'Peinture : la nuit, une fenêtre éclairée à l’étage d’une maison',
        haut: recitatif(
          `<p>Le 12 décembre, Mélanie met au monde ${nom('Elmire NATENDAL', 'Elmire')}, « dans la maison du sieur Guilliod ». Elmire naît libre.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('ruines', 'fond', 'sujet'),
        cadre: '45% 60%',
        dit: 'Peinture : une ville en ruine, après un tremblement de terre',
        haut: recitatif(
          '<p>Guilliod est sans doute un notaire venu de Marie-Galante, comme Julie. Si elle vivait déjà chez lui, elle et ses enfants ont survécu au tremblement de terre du 8 février 1843, qui détruit presque toute la ville.</p>',
        ),
      },
      {
        haut: `<p>Julie meurt en avril 1868, rue Peynier, à Pointe-à-Pitre. Elle est libre depuis vingt ans. L’acte la dit née à Marie-Galante, « de parents inconnus ».</p>`,
        bas: '<p>Julie, Mélanie et Elmire sont des ancêtres probables de Stéphane. Il manque l’acte de naissance d’Albert Marcel Natendal, en 1909. Aucun document trouvé ne dit qui était leur propriétaire.</p>',
      },
    ],
    S.natendal,
    S.natendal2,
    S.elmire,
    S.guilliod,
    S.seisme,
    S.decesJulie,
  );
};

const memeMoment = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('habitation', 'fond', 'sujet'),
        cadre: '54% 74%',
        dit: 'Peinture : une habitation de La Désirade, sa grande maison, ses cases et son champ de coton',
        haut: recitatif(
          '<h3>Au même moment, à La Désirade</h3><p>Dans d’autres branches de l’arbre, des ancêtres de Stéphane possèdent des esclaves. Les documents de l’époque le disent, et donnent des prénoms.</p>',
        ),
      },
    ],
    S.contrat,
  );

const mornette = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('mornette', 'fond', 'sujet', 'devant'),
        cadre: '44% 76%',
        dit: 'Peinture : une femme âgée de dos, sa canne à la main, face à la mer',
        haut: recitatif(
          `<h3>Jeanne Mornette</h3><p>Jeanne a environ 50 ans quand elle reçoit son nom, en janvier 1851. Elle avait vécu chez ${nom('michel-archange-tuder-1810', 'Michel Archange Tuder')}. Elle meurt moins de cinq mois plus tard, le 8 juin.</p>`,
        ),
      },
      {
        taille: 'c3',
        haut: `<div>${PISTE}<p><b>Trois autres ancêtres.</b> En mars 1849, Jean Pierre, Jeanne et Jean reçoivent le nom Pioche : ils vivent sur l’habitation de ${nom('devL10', 'Lucien Devarieux')}. Le 1er juin 1848, cinq jours après l’abolition, Victor naît chez un Jean Baptiste Poullin, sans doute ${nom('jpou86', 'celui de l’arbre')}. En 1841, une « veuve Saint-Auret » possède des esclaves : c’est ${nom('favreauMM', 'Marie Madeleine Favreau')}, ou sa belle-fille.</p></div>`,
      },
    ],
    S.mornette,
    S.pioche,
    S.victor,
    S.rosette,
  );

const apres = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        plans: scene('monrepos', 'fond', 'sujet', 'devant'),
        cadre: '52% 78%',
        dit: 'Peinture : une femme âgée de dos, devant une case et un grand arbre',
        haut: recitatif(
          '<h3>Après</h3><p>Reine vit libre cinq ans et demi. Elle meurt le 17 novembre 1853 au hameau Monrepos, aux Abymes. L’acte la dit née « de parents inconnus ».</p>',
        ),
      },
      {
        taille: 'c2',
        haut: '<p class="num">126 <small>millions</small></p>',
        bas: '<p>En 1849, une loi accorde 126 millions de francs. Ils vont aux anciens propriétaires d’esclaves des colonies françaises.</p>',
      },
      {
        taille: 'c6 grande',
        plans: scene('naissance', 'fond', 'sujet', 'devant'),
        cadre: '50% 76%',
        dit: 'Peinture : un homme de dos, un bébé dans les bras, sur le chemin d’un village, au lever du jour',
        haut: recitatif(
          `<p>Le 17 avril 1858, Ambroise va à la mairie déclarer la naissance de son fils ${nom('François MENERVILLE', 'François')}. L’enfant est né libre, et il a un nom dès sa naissance : Ménerville.</p>`,
        ),
      },
    ],
    S.indemnite,
    S.deces,
    S.francois,
  );

function ecrire() {
  const { nombre, graphique } = vies();
  return insecables(`
${debutPeint(
  '1848',
  'Dix personnes reçoivent un nom',
  `Le 27 mai 1848, l’esclavage est aboli en Guadeloupe. ${nom(REINE, 'Reine')} a environ 54 ans, son fils ${nom(AMBROISE, 'Ambroise')} environ 21. Moins de quatre mois plus tard, ils s’appellent Ménerville.`,
)}
${nouvelle()}
${numeros()}
<section class="large acote">
  <h3>Les dix Ménerville</h3>
  ${registre()}
  <p>L’homme qui leur donne ce nom s’appelle Jean Baptiste Zénon. Il est deuxième adjoint au maire, et il inscrit cinquante personnes ce jour-là. L’acte ne dit pas pourquoi il choisit Ménerville.</p>
  <p>Le 17 octobre, sur la liste d’une autre habitation, il donne à six personnes les noms de Chétif, Laisséboulé, Sansculotte, Zody, Vapeur et Terrible.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.acte, S.acte2, S.zenon, S.noms)}</details>
</section>
${doyon()}
${julie()}
${memeMoment()}
<section class="large acote">
  <h3>Dix personnes, un prix</h3>
  <p>En août 1835, ${nom('robinMi08', 'Michel Robin')} épouse ${nom('fayetteMJ', 'Marie Joseph Fayette')}. Leur contrat de mariage dresse la liste des esclaves de Michel, avec un prix pour chacun.</p>
  ${contrat()}
  <p>Marie Joseph en possède aussi : Anne, Alexandre, Alexandrine, Félicien, Auguste et Andria.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.contrat, S.felicien)}</details>
</section>
${mornette()}
<section class="large">
  <h3>Les vies en parallèle</h3>
  <p>Au moins ${nombre} ancêtres de Stéphane sont en vie le 27 mai 1848. Touchez une ligne pour ouvrir la fiche.</p>
  ${graphique}
  <p class="cle"><i></i>Bout effacé : date approximative ou inconnue. Nom souligné en pointillés : ancêtre probable, non prouvé. « Les autres » : les documents lus jusqu’ici ne citent pas d’esclaves chez eux.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.premiere, S.abolition, S.cholera)}</details>
</section>
${apres()}`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1848 = { annee: '1848', titre: 'Dix personnes reçoivent un nom', ecrire };
