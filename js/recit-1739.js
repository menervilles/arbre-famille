// Chapitre « 1739 » : ceux qui ont traversé l'océan, par choix ou de force.
// Aucune traversée n'est prouvée : on dit d'où ils viennent, et quand on les voit pour la première fois.
import { avecPeinture, ouverturePeinte } from './recit-peintures.js';
import { insecables, nom, piste, sources } from './recit-outils.js';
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

const NOCES = {
  dossier: '1739',
  dit: 'Peinture : des mariés et deux témoins, de dos, devant une petite église entre des palmiers',
  legende: 'Saint-François, scène imaginée',
  plans: [
    { img: 'b-fond', h: 1.4, x: -5, y: -5, l: 110, p: 4 },
    { img: 'b-brume', h: 0.35, x: -15, y: 52, l: 130, p: 3, style: 'derive' },
    { img: 'b-eglise', h: 1.4, x: -2, y: -1, l: 104, p: 1, z: 1.06 },
    { img: 'b-devant', h: 1.4, x: -6, y: -4, l: 112, p: -4, z: 1.14, style: 'sol' },
  ],
};
const NUIT = {
  dossier: '1739',
  dit: 'Peinture : la nuit, un homme de dos au bord d’un navire regarde un autre voilier sous la lune',
  legende: 'En mer, scène imaginée',
  gauche: true,
  plans: [
    { img: 'c-ciel', h: 1.4, x: -5, y: -5, l: 110, p: 5 },
    { img: 'c-mer', h: 0.62, x: -3, y: 55.5, l: 106, p: 3 },
    { img: 'c-navire', h: 1.111, x: 33, y: 33, l: 40, p: 2, z: 1.12, style: 'tangue' },
    { img: 'c-brume', h: 0.35, x: -15, y: 49, l: 130, p: 1, style: 'derive' },
    { img: 'c-devant', h: 1.4, x: -6, y: -3, l: 112, p: -3, z: 1.1, style: 'sol houle' },
  ],
};
const VILLAGE = {
  dossier: '1739',
  dit: 'Peinture : un homme de dos, son sac à l’épaule, regarde un village et son clocher derrière les vignes',
  legende: 'Beautiran et ses vignes, scène imaginée',
  plans: [
    { img: 'd-fond', h: 1.4, x: -5, y: -5, l: 110, p: 4 },
    { img: 'd-brume', h: 0.35, x: -15, y: 48, l: 130, p: 3, style: 'derive' },
    { img: 'd-village', h: 1.4, x: -2, y: -1, l: 104, p: 1, z: 1.04 },
    { img: 'd-devant', h: 1.4, x: -6, y: -4, l: 112, p: -4, z: 1.14, style: 'sol' },
  ],
};
const RIVAGE = {
  dossier: '1739',
  dit: 'Peinture : au crépuscule, un rivage vide et un voilier au loin',
  legende: 'Un rivage d’Afrique, scène imaginée',
  gauche: true,
  plans: [
    { img: 'e-ciel', h: 1.4, x: -5, y: -5, l: 110, p: 5 },
    { img: 'e-mer', h: 0.64, x: -3, y: 54, l: 106, p: 3 },
    { img: 'e-navire', h: 1.111, x: 50, y: 41.5, l: 23, p: 2.5, z: 0.8 },
    { img: 'e-brume', h: 0.35, x: -15, y: 46, l: 130, p: 1, style: 'derive' },
    { img: 'e-devant', h: 1.4, x: -6, y: -3, l: 112, p: -3, z: 1.1, style: 'sol' },
  ],
};

const ecrire = () =>
  insecables(`
<div class="ouv peinte">
  ${QUAI}
  <h2><span class="lu">1739 : </span>Traverser l’océan</h2>
  <p>Ils viennent de Bordeaux, de Bretagne, d’Angers, et même de Venise ou d’Amérique. Deux autres sont arrachés à l’Afrique. Personne n’a encore retrouvé leur bateau.</p>
</div>
${avecPeinture(
  NOCES,
  `<section>
  <h3>Trois noces à Saint-François</h3>
  <p>En octobre 1738, ${nom('martineauP', 'Pierre Martineau')}, de Bordeaux, veut se marier à Saint-François. Le curé se méfie : a-t-il déjà une femme en France ? Un acte de notaire assure que non, et qu’il a toujours vécu « en honnête homme ».</p>
  <p>En juin 1739, c’est le tour de ${nom('robertJB05', 'Jean Baptiste Robert')}, de Bordeaux lui aussi. En novembre, celui de ${nom('pouL02', 'Louis Poullin')}, un fils de journalier breton devenu précepteur. Le curé vérifie encore. Louis dit avoir 34 ans. D’après son baptême, il en a 37.</p>
  <p>C’est souvent ainsi qu’on les découvre : le jour de leurs noces. Ce qu’ils ont fait avant, on ne le sait pas.</p>
  ${sources(S.martineau, S.robert, S.poullin, S.etudePoullin)}
</section>`,
)}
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
  ${sources(S.duval, S.desamis, S.martineau, S.robert, S.poullin, S.saintAuret, S.bernard, S.siminiaty, S.ricou, S.fayette, S.lezeau, S.arrivants, S.oculi, S.ignan)}
</section>
${avecPeinture(
  NUIT,
  `<section>
  <h3>Six ou sept semaines en mer</h3>
  <p>Au temps des voiliers, il faut en moyenne quarante à cinquante jours pour aller de La Rochelle aux Antilles. Bordeaux est un grand port de départ : environ 20 000 passagers y embarquent entre 1717 et 1787, sans compter les engagés, qui paient leur voyage par trois ans de travail.</p>
  <p>On les a cherchés dans une liste des départs de Bordeaux, de 1749 à 1757, gardée aux Archives nationales d’outre-mer. L’année 1750 manque. Un seul nom ressemble.</p>
  ${piste('<p>Le 1er septembre 1749, un soldat nommé Pierre Bernard part pour la Martinique sur <i>L’Assomption</i> (COL F5B 39, vue 50). Le nôtre a alors 21 ans. Mais le registre ne donne ni âge ni village, et ce nom est courant.</p>')}
  ${sources(S.traversee, S.bordeaux, S.engages)}
</section>`,
)}
${avecPeinture(
  VILLAGE,
  `<section>
  <h3>Deux hommes du même village</h3>
  <p>En 1757, deux hommes de Beautiran, près de Bordeaux, se marient à La Désirade : ${nom('bernardSA', 'Bernard Saint-Auret')} en février, ${nom('bernP', 'Pierre Bernard')} en juin. Ont-ils voyagé ensemble ? Rien ne le montre.</p>
  <p>Mais leur village ne s’oublie pas. En 1782, le registre écrit que Bernard est mort « Européen », natif de Beautiran. Et en 1803, ce sont les fils de Pierre qui font noter le nom du village où leur père est né, soixante-quatorze ans plus tôt.</p>
  ${sources(S.saintAuret, S.bernard, S.decesSA, S.baptemeBernard, S.decesBernard)}
</section>
<section>
  <h3>Un Vénitien, un Auvergnat, un Américain</h3>
  <p>${nom('siminiatyF', 'François Siminiaty')}, négociant, est né à Venise. Il se marie à Capesterre en 1769. Sa fille ${nom('siminiatyM', 'Madelaine')} épouse ${nom('fayetteG', 'Guillaume Fayette')}, un chirurgien venu d’Auvergne.</p>
  <p>${nom('john-ouen-tuder-1762', 'John Ouen Tuder')}, cordonnier, vient de New London, un port des États-Unis. En 1834, au mariage de son fils, l’employé de mairie écrit son prénom comme il l’entend : « Thon ou en ».</p>
  ${sources(S.siminiaty, S.fayette, S.arrivants, S.tuder)}
</section>`,
)}
${avecPeinture(
  RIVAGE,
  `<section>
  <h3>Ceux qui n’ont pas choisi</h3>
  <p>${nom('Jean IGNAN', 'Jean')} et ${nom('Fanchon IGNAN', 'Fanchon')} sont « nés en Afrique ». Les actes ne disent rien de plus : ni leur pays, ni leur nom d’avant, ni leur bateau. En Guadeloupe, ils portent un numéro : 808 pour lui, 3054 pour elle.</p>
  <p>D’après son âge, Fanchon est née vers 1817. Or le 8 janvier 1817, le roi interdit d’amener des esclaves dans les colonies. Si cet âge est juste, elle a donc traversé l’océan, sans doute très jeune, sur un bateau hors la loi. De 1815 à 1831, environ 100 000 Africains sont encore déportés sur des navires français.</p>
  <p>Jean et Fanchon deviennent libres en 1848, se marient, et possèdent un jour leur terre. Mais jusqu’à leur acte de décès, en 1873 et en 1886, on écrit encore qu’ils sont nés en Afrique.</p>
  ${piste('<p>Jean et Fanchon sont des ancêtres probables de Stéphane. Il manque un acte pour le prouver.</p>')}
  ${sources(S.ignan, S.nantes, S.decesJean, S.decesFanchon)}
</section>`,
)}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1739 = { annee: '1739', titre: 'Traverser l’océan', ecrire };
