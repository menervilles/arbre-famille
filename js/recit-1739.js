// Chapitre « 1739 » : ceux qui ont traversé l'océan, par choix ou de force.
// Aucune traversée n'est prouvée : on dit d'où ils viennent, et quand on les voit pour la première fois.
import { bulle, ouverturePeinte, planche, recitatif } from './recit-peintures.js';
import { insecables, nom, sources } from './recit-outils.js';
import { cartesDesTraversees, quelquePartDansLaBarre } from './recit-traversees.js';

const REGISTRES = 'https://www.geneanet.org/registres/view';
const ANOM =
  'https://archives.rediffusion.anom.ligeo-archives.com/iiif/pool2/anom-rediffusion/ETAT_CIVIL/ETAT_CIVIL/GUADELOUPE';
const GUADELOUPE = 'https://earchives.archivesguadeloupe.fr/viewer/show/full/E/001E';

const S = {
  martineau: { titre: 'mariage de Pierre Martineau, 1738', url: `${REGISTRES}/361272/8` },
  robert: { titre: 'de Jean Baptiste Robert, 1739', url: `${REGISTRES}/363746/7` },
  poullin: { titre: 'de Louis Poullin, 1739', url: `${REGISTRES}/363746/12` },
  etudePoullin: {
    titre: 'étude sur Louis Poullin (D. Quénéhervé)',
    url: 'https://famillesdeladesirade.over-blog.com/2015/10/louis-poullin-1702-1789.html',
  },
  duval: { titre: 'Louis Duval, 1700', url: `${REGISTRES}/361572/2` },
  saintAuret: {
    titre: 'Bernard Saint-Auret, 1757',
    url: `${ANOM}/1DPPC0974/FRANOM49_1DPPC0974_023.jpg/full/1500,/0/default.jpg`,
  },
  bernard: {
    titre: 'Pierre Bernard, 1757',
    url: `${ANOM}/1DPPC0974/FRANOM49_1DPPC0974_025.jpg/full/1500,/0/default.jpg`,
  },
  siminiaty: { titre: 'François Siminiaty, 1769', url: `${REGISTRES}/362966/1` },
  ricou: { titre: 'André François Ricou, 1771', url: `${REGISTRES}/362028/2` },
  lezeau: {
    titre: 'Charles Lezeau, 1801',
    url: `${ANOM}/1DPPC0975/FRANOM49_1DPPC0975_140.jpg/full/1500,/0/default.jpg`,
  },
  arrivants: {
    titre: 'origine des arrivants à La Désirade (GHC, n° 20)',
    url: 'https://www.ghcaraibe.org/bul/NS20comp.pdf',
  },
  desamisFils: {
    titre: 'baptême du fils de René Desamis, 1727',
    url: `${REGISTRES}/363614/2`,
  },
  desamis: { titre: 'décès de René Desamis, 1754', url: `${REGISTRES}/360788/2` },
  fayette: {
    titre: 'les familles Fayette et Siminiaty (GHC n° 44)',
    url: 'https://www.ghcaraibe.org/bul/ghc044/p0706.html',
  },
  traversee: {
    titre: 'les capitaines de navire (Presses universitaires de Rennes)',
    url: 'https://books.openedition.org/pur/158037?lang=fr',
  },
  bordeaux: {
    titre: 'les départs de Bordeaux (P. Butel)',
    url: 'https://excerpts.numilog.com/books/9782403042894.pdf',
  },
  engages: {
    titre: 'les engagés, « trente-six mois » (GHC, 1991)',
    url: 'https://www.ghcaraibe.org/docu/Bordeaux%201991.pdf',
  },
  decesSA: { titre: 'sépulture de Bernard, 1782', url: `${REGISTRES}/362593/1` },
  decesBernard: { titre: 'décès de Pierre, 1803', url: `${REGISTRES}/361723/4` },
  baptemeBernard: { titre: 'baptême de Pierre, 1728', url: `${REGISTRES}/2287925/146` },
  tuder: {
    titre: 'mariage de Michel Archange Tuder, 1834',
    url: 'https://gw.geneanet.org/bretoncreole?lang=fr&n=tuder&p=john+ouen',
  },
  ignan: {
    titre: 'Jean et Fanchon, 1848',
    url: `${GUADELOUPE}/1E36_002/FRAD971_1E36_002_101_030_C.jpg`,
  },
  oculi: {
    titre: 'naissance d’Oculi, 1842',
    url: `${GUADELOUPE}/1E35_002/FRAD971_1E35_002_101_026_C.jpg`,
  },
  decesJean: {
    titre: 'décès de Jean, 1873',
    url: `${GUADELOUPE}/FRAD971_1E1_127/FRAD971_1E1_127_101_035_C.jpg`,
  },
  decesFanchon: {
    titre: 'décès de Fanchon, 1886',
    url: `${GUADELOUPE}/FRAD971_1E1_155/FRAD971_1E1_155_101_018_C.jpg`,
  },
  nantes: {
    titre: 'la traite illégale (Mémorial de Nantes)',
    url: 'https://memorial.nantes.fr/le-long-combat-des-abolitionnistes/?lang=en',
  },
};

/** Plans de l'ouverture, du ciel au quai. */
const QUAI = ouverturePeinte(
  '1739',
  '1739',
  [{ img: 'a-ciel', h: 0.621, x: -4, y: -7, l: 108, p: 7 }],
  [
    { img: 'a-mer', h: 0.3105, y: 50, p: 4, l: 104, x: -2 },
    { img: 'a-brume', h: 0.35, x: -10, y: 47, l: 120, p: 3, style: 'derive' },
    { img: 'a-navire', h: 1.111, x: 56, y: 17, l: 31.5, p: 2, z: 1.06, style: 'tangue' },
    { img: 'a-quai', h: 0.3263, x: -3, y: 51, l: 106, p: -5, z: 1.05, style: 'sol' },
  ],
);

/** @typedef {import('./recit-peintures.js').Plan} Plan */

/** Plans d'une petite case : fond, sujet net, premier plan flou qui avance plus vite. @type {Record<string, Omit<Plan, 'img'>>} */
const PLANS = { fond: { p: 3 }, sujet: { p: 1, z: 1.05 }, devant: { p: -3, z: 1.12 } };

/** @param {string} scene @param {...string} plans */
const scene = (scene, ...plans) =>
  plans.map((plan) => ({ img: `${scene}-${plan}`, ...PLANS[plan] }));

const NOCES = [
  { img: 'b-fond', p: 3 },
  { img: 'b-brume', p: 2, style: 'derive' },
  { img: 'b-eglise', p: 1, z: 1.05 },
  { img: 'b-devant', p: -2, z: 1.12 },
];
const VOILIER = [
  { img: 'c-ciel', p: 3 },
  { img: 'c-mer', p: 2 },
  { img: 'c-navire', p: 1.5, z: 1.06, style: 'tangue' },
  { img: 'c-brume', p: 1, style: 'derive' },
];
const NUIT = [...VOILIER, { img: 'c-devant', p: -2, z: 1.1, style: 'houle' }];
const VILLAGE = [
  { img: 'd-fond', p: 3 },
  { img: 'd-brume', p: 2, style: 'derive' },
  { img: 'd-village', p: 1, z: 1.04 },
  { img: 'd-devant', p: -2, z: 1.12 },
];
const RIVAGE = [
  { img: 'e-ciel', p: 3 },
  { img: 'e-mer', p: 2 },
  { img: 'e-navire', p: 1.5, style: 'tangue' },
  { img: 'e-brume', p: 1, style: 'derive' },
  { img: 'e-devant', p: -2, z: 1.08 },
];

const PISTE = '<em class="ptt">Piste, non prouvée</em>';

const noces = () =>
  planche(
    '1739',
    [
      {
        taille: 'c4 grande etroite',
        plans: NOCES,
        cadre: '50% 54%',
        dit: 'Peinture : des mariés et leurs témoins, de dos, devant une petite église entre des palmiers',
        haut: recitatif(
          `<h3>Trois noces à Saint-François</h3><p>Octobre 1738. ${nom('martineauP', 'Pierre Martineau')}, de Bordeaux, veut se marier.</p>`,
        ),
      },
      {
        taille: 'c2',
        plans: scene('registre', 'fond', 'sujet'),
        cadre: '30% 50%',
        dit: 'Peinture : un registre ouvert, une plume et une bougie',
        bas: recitatif('<p>Le curé se méfie : a-t-il déjà une femme en France ?</p>'),
      },
      {
        taille: 'c2',
        plans: scene('acte', 'fond', 'sujet'),
        cadre: '38% 50%',
        dit: 'Peinture : un acte de notaire, avec son cachet de cire rouge',
        haut: recitatif('<p>Un acte de notaire assure que non. Il a toujours vécu</p>'),
        bas: bulle('en honnête homme'),
      },
      {
        taille: 'c4',
        plans: scene('livres', 'fond', 'sujet'),
        cadre: '50% 75%',
        dit: 'Peinture : des livres, des plumes et une ardoise, dans un rayon de soleil',
        haut: recitatif(
          `<p>En juin 1739, c’est le tour de ${nom('robertJB05', 'Jean Baptiste Robert')}, de Bordeaux lui aussi. En novembre, celui de ${nom('pouL02', 'Louis Poullin')}, un fils de journalier breton devenu précepteur.</p>`,
        ),
        bas: recitatif('<p>Louis dit avoir 34 ans. D’après son baptême, il en a 37.</p>'),
      },
      {
        haut: '<p class="voix">C’est souvent ainsi qu’on les découvre : le jour de leurs noces. Ce qu’ils ont fait avant, on ne le sait pas.</p>',
      },
    ],
    S.martineau,
    S.robert,
    S.poullin,
    S.etudePoullin,
  );

const enMer = () =>
  planche(
    '1739',
    [
      {
        taille: 'c3 haute',
        plans: NUIT,
        encre: true,
        cadre: '50% 45%',
        dit: 'Peinture : la nuit, un homme de dos au bord d’un navire regarde un autre voilier sous la lune',
        haut: recitatif(
          '<h3>Six ou sept semaines en mer</h3><p>De La Rochelle aux Antilles, un voilier met en moyenne quarante à cinquante jours.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('port', 'fond', 'sujet', 'devant'),
        cadre: '50% 70%',
        dit: 'Peinture : un grand port sur un fleuve, ses façades et ses mâts',
        haut: recitatif(
          '<p>De 1717 à 1787, environ 20 000 passagers embarquent à Bordeaux. Sans compter les engagés, qui paient leur voyage par trois ans de travail.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('manque', 'fond', 'sujet'),
        cadre: '70% 45%',
        dit: 'Peinture : un registre dont une page est arrachée',
        bas: recitatif(
          '<p>On les a cherchés dans une liste des départs, de 1749 à 1757. L’année 1750 manque. Un seul nom ressemble.</p>',
        ),
      },
      {
        taille: 'c6 grande',
        plans: scene('soldat', 'fond', 'devant'),
        cadre: '36% 30%',
        dit: 'Peinture : un soldat de dos, sur un quai, devant un trois-mâts',
        bas: recitatif(
          `${PISTE}<p>Le 1er septembre 1749, un soldat nommé Pierre Bernard part pour la Martinique sur <i>L’Assomption</i> (COL F5B 39, vue 50). Le nôtre a alors 21 ans. Mais le registre ne donne ni âge ni village, et ce nom est courant.</p>`,
        ),
      },
    ],
    S.traversee,
    S.bordeaux,
    S.engages,
  );

const village = () =>
  planche(
    '1739',
    [
      {
        taille: 'c3',
        plans: scene('desirade', 'fond', 'devant'),
        cadre: '45% 70%',
        dit: 'Peinture : deux hommes de dos regardent une île longue et plate',
        haut: recitatif(
          `<h3>Deux hommes du même village</h3><p>1757. À La Désirade, ${nom('bernardSA', 'Bernard Saint-Auret')} se marie en février, ${nom('bernP', 'Pierre Bernard')} en juin.</p>`,
        ),
      },
      {
        taille: 'c3 haute',
        plans: VILLAGE,
        encre: true,
        cadre: '50% 75%',
        dit: 'Peinture : un homme de dos, son sac à l’épaule, regarde un village et son clocher derrière les vignes',
        haut: recitatif(
          '<p>Tous deux viennent de Beautiran, près de Bordeaux. Ont-ils voyagé ensemble ? Rien ne le montre.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('croix', 'fond', 'devant'),
        cadre: '70% 50%',
        dit: 'Peinture : une croix de bois face à la mer, au couchant',
        haut: `${recitatif('<p>1782. Bernard meurt. Pour le registre, il est toujours</p>')}${bulle('Européen')}`,
      },
      {
        taille: 'c6 basse',
        plans: scene('registre', 'fond', 'sujet'),
        cadre: '50% 55%',
        dit: 'Peinture : un registre ouvert, à la lumière d’une bougie',
        haut: recitatif(
          '<p>1803. Pierre meurt. Ses fils font noter le nom du village où il est né, soixante-quatorze ans plus tôt : Beautiran.</p>',
        ),
      },
    ],
    S.saintAuret,
    S.bernard,
    S.decesSA,
    S.baptemeBernard,
    S.decesBernard,
  );

const ailleurs = () =>
  planche(
    '1739',
    [
      {
        taille: 'c2 grande',
        plans: scene('venise', 'fond', 'sujet', 'devant'),
        cadre: '36% 50%',
        dit: 'Peinture : Venise, un campanile et une gondole',
        haut: recitatif(
          `<h3>Un Vénitien</h3><p>${nom('siminiatyF', 'François Siminiaty')}, négociant, est né à Venise. Il se marie à Capesterre en 1769.</p>`,
        ),
      },
      {
        taille: 'c2 grande',
        plans: scene('auvergne', 'fond', 'sujet', 'devant'),
        cadre: '40% 50%',
        dit: 'Peinture : un homme de dos, sa sacoche à la main, devant un village d’Auvergne',
        haut: recitatif(
          `<h3>Un Auvergnat</h3><p>${nom('fayetteG', 'Guillaume Fayette')}, chirurgien, épouse ${nom('siminiatyM', 'Madelaine')}, la fille de François.</p>`,
        ),
      },
      {
        taille: 'c2 grande',
        plans: scene('newlondon', 'fond', 'sujet', 'devant'),
        cadre: '76% 50%',
        dit: 'Peinture : un homme de dos, son sac à l’épaule, dans un port d’Amérique',
        haut: recitatif(
          `<h3>Un Américain</h3><p>${nom('john-ouen-tuder-1762', 'John Ouen Tuder')}, cordonnier, vient de New London. En 1834, l’employé de mairie écrit son prénom comme il l’entend.</p>`,
        ),
        bas: bulle('Thon ou en'),
      },
    ],
    S.siminiaty,
    S.fayette,
    S.arrivants,
    S.tuder,
  );

const sansChoix = () =>
  planche(
    '1739',
    [
      {
        taille: 'c6 grande',
        plans: RIVAGE,
        cadre: '50% 58%',
        dit: 'Peinture : au crépuscule, un rivage vide et un voilier au loin',
        haut: recitatif(
          `<h3>Ceux qui n’ont pas choisi</h3><p>${nom('Jean IGNAN', 'Jean')} et ${nom('Fanchon IGNAN', 'Fanchon')} sont « nés en Afrique ». Les actes ne disent rien de plus : ni leur pays, ni leur nom d’avant, ni leur bateau.</p>`,
        ),
        bas: recitatif(
          `${PISTE}<p>Ce sont des ancêtres probables de Stéphane. Il manque un acte pour le prouver.</p>`,
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="voix">En Guadeloupe, ils portent un numéro.</p>',
        bas: '<p class="num">808 <small>Jean</small></p><p class="num">3054 <small>Fanchon</small></p>',
      },
      {
        taille: 'c3 grande',
        plans: VOILIER,
        cadre: '50% 42%',
        dit: 'Peinture : un voilier, la nuit',
        haut: recitatif(
          '<p>Fanchon est née vers 1817, d’après son âge. Or le 8 janvier 1817, le roi interdit d’amener des esclaves dans les colonies.</p>',
        ),
        bas: recitatif(
          '<p>Si cet âge est juste, elle a traversé sur un bateau hors la loi, sans doute très jeune. De 1815 à 1831, environ 100 000 Africains sont encore déportés sur des navires français.</p>',
        ),
      },
      {
        taille: 'c6 grande',
        plans: scene('terre', 'fond', 'sujet', 'devant'),
        cadre: '50% 85%',
        dit: 'Peinture : un homme et une femme, de dos, devant leur case et leur champ',
        haut: recitatif(
          '<p>En 1848, Jean et Fanchon deviennent libres. Ils se marient, et possèdent un jour leur terre.</p>',
        ),
        bas: recitatif(
          '<p>Mais jusqu’à leur acte de décès, en 1873 et en 1886, on écrit encore qu’ils sont nés en Afrique.</p>',
        ),
      },
    ],
    S.ignan,
    S.nantes,
    S.decesJean,
    S.decesFanchon,
  );

const ecrire = () =>
  insecables(`
<div class="ouv peinte">
  ${QUAI}
  <h2><span class="lu">1739 : </span>Traverser l’océan</h2>
  <p>Ils viennent de Bordeaux, de Bretagne, d’Angers, et même de Venise ou d’Amérique. Deux autres sont arrachés à l’Afrique. Personne n’a encore retrouvé leur bateau.</p>
  <p class="ima">Les scènes sont imaginées. Aucun portrait de ces personnes n’est connu : on les voit de dos. Les mots entre guillemets viennent des actes.</p>
</div>
${noces()}
<section class="large">
  <h3>D’où viennent-ils ?</h3>
  <p>Voici les lieux que donnent les actes, pour quatorze ancêtres de Stéphane.</p>
  ${cartesDesTraversees()}
  <p class="cle">Les lignes montrent d’où ils viennent, pas la route suivie. En pointillés : la traversée forcée de Jean et de Fanchon. Les actes disent seulement « né en Afrique ».</p>
</section>
<section class="large">
  <h3>Quelque part dans cette barre</h3>
  <p>Aucune date de départ n’est connue. Chaque barre va de la naissance à la première trace en Guadeloupe : la traversée est quelque part dedans. Le point est cette première trace.</p>
  ${quelquePartDansLaBarre()}
  <p class="cle">Une barre qui s’efface à gauche : on ne connaît pas l’année de naissance. Plusieurs naissances sont calculées d’après l’âge, à quelques années près.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.duval, S.desamisFils, S.desamis, S.martineau, S.robert, S.poullin, S.saintAuret, S.bernard, S.siminiaty, S.ricou, S.fayette, S.lezeau, S.arrivants, S.oculi, S.ignan)}</details>
</section>
${enMer()}
${village()}
${ailleurs()}
${sansChoix()}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1739 = { annee: '1739', titre: 'Traverser l’océan', ecrire };
