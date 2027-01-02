// Chapitre « 1664 » : deux petites filles du même quartier, Cécile, ancêtre de Stéphane, et Grasse, esclave.
// Texte validé par Stéphane le 02/01/2027. Uniquement des faits lus dans les recensements et les registres.
import { frere, insecables, nom, sources } from './recit-outils.js';
import { debutPeint, planche, recitatif } from './recit-peintures.js';
import * as scenes from './scenes-1664.js';

const GHC = 'https://www.ghcaraibe.org/docu/guadeloupe';
const IMAGES = '1664';

const S = {
  liste: { titre: 'recensement de 1664 (GHC)', url: `${GHC}/R1664-2015.pdf` },
  cases: { titre: 'recensement de 1671 (GHC)', url: `${GHC}/RG1671nominatif.html` },
  terres: { titre: 'cadastre de 1671 (GHC)', url: `${GHC}/RG1671terrier.html` },
  foy: {
    titre: 'mariage d’Etienne, leur fils, 1710',
    url: 'https://www.geneanet.org/registres/view/360738/2',
  },
  saintes: {
    titre: 'les familles des Saintes (GHC, 2015)',
    url: 'https://www.ghcaraibe.org/articles/2015-art25.pdf',
  },
  desirade: {
    titre: 'mariage de Marie Jeanne Foy, 1757',
    url: 'https://archives.rediffusion.anom.ligeo-archives.com/iiif/pool2/anom-rediffusion/ETAT_CIVIL/ETAT_CIVIL/GUADELOUPE/1DPPC0974/FRANOM49_1DPPC0974_023.jpg/full/1500,/0/default.jpg',
  },
  logis: {
    titre: 'cases des habitants, d’après Du Tertre (L’Or des îles)',
    url: 'https://ordesiles.com/2019/03/batiments-prives-a-usage-dhabitation/',
  },
  habits: {
    titre: 'cases et habits des esclaves, d’après Du Tertre (L. Peytraud)',
    url: 'https://fr.wikisource.org/wiki/L%27esclavage_aux_Antilles_fran%C3%A7aises_avant_1789/II/IV',
  },
  moulins: {
    titre: 'moulins du XVIIe siècle (Société d’histoire de la Guadeloupe)',
    url: 'https://www.erudit.org/en/revue/bshg/1967/v/n7/1046340ar.pdf',
  },
};

const LIEU = 'Les pentes vertes, la rivière et les plantes sont celles de Trois-Rivières.';
const COULEUR =
  'La liste inscrit cette famille parmi les habitants libres : la couleur de peau est déduite.';

const deuxFilles = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        calques: scenes.PLUME,
        dit: 'Peinture : une main écrit à la plume dans un grand registre, à la lumière d’une bougie',
        vrai: 'La liste de 1664 existe toujours. La main, la plume et la bougie sont imaginées : on ne sait pas qui a écrit, ni s’il est passé de case en case.',
        bas: recitatif(
          `<h3>La plume</h3><p>Une plume écrit un prénom : ${nom('marie-cecile-jousseaume-1660', 'Cécile')}. Puis un âge : 4 ans.</p>`,
        ),
      },
      {
        taille: 'c3 haute',
        calques: scenes.FAMILLE,
        dit: 'Peinture : Cécile, 4 ans, debout devant son père, sa mère et son petit frère, près de leur case de roseaux',
        vrai: `Les prénoms et les âges viennent de la liste. Les cases de roseaux couvertes de palmes sont décrites par le père Du Tertre, en 1667. Les visages et les habits sont imaginés. ${COULEUR} ${LIEU}`,
        bas: recitatif(
          `<p>Elle vit aux Trois-Rivières, en Guadeloupe, avec son père ${nom('Etienne JOUSSEAUME', 'Etienne')}, sa mère ${nom('Jeanne POULLIN', 'Jeanne')} et ${frere('marie-cecile-jousseaume-1660', 'Jean')}, son petit frère. En cet été 1664, on fait la liste de tous les habitants, pour savoir qui devra payer l’impôt.</p>`,
        ),
      },
      {
        taille: 'c6 grande',
        calques: scenes.GRASSE,
        format: 16 / 9,
        dit: 'Peinture : Grasse, 5 ans, en robe de toile, nous regarde, devant de très petites cases de paille',
        vrai: `Son prénom, son âge et le nom de son maître viennent de la liste. La robe de grosse toile, les pieds nus et les très petites cases de roseaux sont décrits par Du Tertre. Son visage est imaginé. ${LIEU}`,
        bas: recitatif(
          `<h3>L’autre petite fille</h3><p>Trois pages plus tôt, dans la même liste : Grasse, 5 ans. Elle est esclave chez ${nom('Léger MILLARD', 'Léger Millard')}, avec onze autres personnes. La liste ne dit pas qui est sa mère.</p>`,
        ),
      },
      {
        haut: '<p class="voix">Une quinzaine de cases séparent les deux enfants. Se sont-elles croisées ? Rien ne le dit.</p>',
      },
    ],
    S.liste,
    S.logis,
    S.habits,
  );

const douzeAns = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        calques: scenes.DOUZE,
        dit: 'Peinture : Jean, chaussé, et Grasse, pieds nus, debout côte à côte, de la même taille',
        vrai: `Les deux enfants ont 5 ans dans la liste. Les souliers de l’un et les pieds nus de l’autre suivent les usages décrits par Du Tertre et la mode française de ces années. Les visages sont imaginés. ${LIEU}`,
        bas: recitatif(
          `<h3>Douze ans</h3><p>Dans la case de Grasse vit un garçon de son âge : ${nom('jean-millard-1659', 'Jean')}, le fils de Léger. À 12 ans, Jean comptera pour l’impôt. Grasse aussi.</p>`,
        ),
      },
      {
        taille: 'c2',
        haut: '<p class="voix">Cécile, jamais.</p>',
        bas: '<p>Une femme libre ne compte pas. Une femme esclave compte jusqu’à sa mort.</p>',
      },
    ],
    S.liste,
    S.habits,
  );

const septAns = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.TERRE,
        format: 16 / 9,
        dit: 'Peinture : une petite terre défrichée entre une rivière et la forêt, avec des souches, de jeunes plants et une vache rousse',
        vrai: `Les mesures, les cultures et la vache viennent du cadastre et du recensement de 1671. Les jeunes plants sont supposés : le cadastre dit seulement « vivres ». La vue est imaginée. ${LIEU}`,
        bas: recitatif(
          '<h3>Sept ans passent</h3><p>La terre d’Etienne part de la rivière. Cent pas de large, quatre cents de long. Il a planté de quoi manger, et il a une vache. Les trois quarts restent à défricher.</p>',
        ),
      },
      {
        taille: 'c4 grande',
        calques: scenes.FEMME,
        dit: 'Peinture : Cécile à 11 ans nous regarde. Derrière elle, floue, une femme porte un panier de manioc',
        vrai: `Le recensement de 1671 compte cette femme, sans rien dire d’elle : c’est pourquoi elle est floue. L’âge de Cécile est calculé d’après 1664. Son visage et les habits sont imaginés. ${COULEUR} ${LIEU}`,
        bas: recitatif(
          '<p>En 1671, on refait la liste. Chez Etienne, il y a quelqu’un de plus : une femme esclave. Son prénom n’est pas écrit.</p>',
        ),
      },
      {
        taille: 'c2',
        bas: '<p>Cécile a environ 11 ans. Sa famille aussi possède maintenant quelqu’un.</p>',
      },
    ],
    S.terres,
    S.cases,
    S.logis,
  );

const nombres = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.MOULIN,
        format: 16 / 9,
        dit: 'Peinture : le soir, un moulin à sucre sous un grand toit de paille, une sucrerie éclairée par le feu et un champ de canne',
        vrai: `Le cadastre cite un moulin et une sucrerie. Il ne dit pas quel moulin : en Guadeloupe, ils étaient alors à bêtes ou à eau, et Léger avait des bœufs et des chevaux. La forme des bâtiments est imaginée. ${LIEU}`,
        bas: recitatif(
          '<h3>Des nombres</h3><p>Cette fois, la liste ne nomme plus les enfants. Chez Etienne, elle dit : une fille. C’est Cécile. Chez Léger, il y a maintenant un moulin et une sucrerie.</p>',
        ),
      },
      {
        taille: 'c3',
        haut: '<p>Pour les esclaves, elle dit :</p><p class="voix">sept hommes, six femmes, quatre garçons, quatre filles.</p>',
      },
      {
        taille: 'c3',
        haut: '<p>Grasse aurait 12 ans. Est-elle l’une des six femmes ? L’une des quatre filles ? Ou n’est-elle plus là ?</p>',
      },
    ],
    S.cases,
    S.terres,
    S.moulins,
  );

const scieur = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        calques: scenes.SCIEUR,
        dit: 'Peinture : Jean Foy, un jeune scieur de long, s’essuie le front, la main sur sa grande scie, dans la forêt',
        vrai: `Son métier vient du recensement de 1671, où il est écrit « Jean Fouet ». Son âge, son visage et son geste sont imaginés. ${LIEU}`,
        bas: recitatif(
          `<h3>Le scieur de long</h3><p>Cécile, elle, retrouve son nom. Dans le quartier, un ouvrier scie des troncs. C’est très probablement ${nom('Jean FOY', 'Jean Foy')}, qu’elle épouse plus tard.</p>`,
        ),
      },
      {
        taille: 'c3 haute',
        calques: scenes.SAINTES,
        dit: 'Peinture : Cécile et Jean sourient à leur fille nouveau-née, sur une plage des Saintes, face à la Guadeloupe',
        vrai: 'L’étude citée donne la naissance de leur fille aux Saintes, le 20 novembre 1684. Cécile a environ 24 ans. Les visages, les habits et la plage sont imaginés.',
        bas: recitatif(
          `<p>Ils s’installent aux Saintes, les îles d’en face. En 1684, ils ont une fille. Ils l’appellent ${frere('foyE', 'Cécile')}.</p>`,
        ),
      },
    ],
    S.cases,
    S.saintes,
    S.foy,
  );

const reste = () =>
  planche(
    IMAGES,
    [
      {
        haut: `<h3>Ce qui reste</h3><p>En 1757, une petite-fille de Cécile, ${nom('foy', 'Marie Jeanne')}, se marie à La Désirade, avec un homme qui ne sait pas écrire son nom. Stéphane descend d’eux.</p>`,
      },
      {
        taille: 'c6 grande',
        calques: scenes.RESTE,
        format: 16 / 9,
        dit: 'Peinture : le visage de Grasse, à la tombée du jour, à demi effacé dans la brume',
        vrai: 'Le visage de Grasse est imaginé. Elle n’a pas été retrouvée dans les documents lus jusqu’ici.',
        bas: recitatif(
          '<p>De Grasse, nous n’avons rien trouvé d’autre.</p><p>Un prénom. Un âge. Cinq ans.</p>',
        ),
      },
      {
        haut: '<p><button class="suite" data-chap="1739">Lire la suite</button></p>',
      },
    ],
    S.liste,
    S.desirade,
  );

const ecrire = () =>
  insecables(`
${debutPeint(
  '1664',
  'Cécile et Grasse',
  'Deux petites filles vivent dans le même quartier. La même année, on écrit leurs prénoms. Que vont-elles devenir ?',
  { calques: scenes.OUV, format: 16 / 9, derriere: 1 },
)}
${deuxFilles()}
${douzeAns()}
${septAns()}
${nombres()}
${scieur()}
${reste()}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1664 = { annee: '1664', titre: 'Cécile et Grasse', ecrire };
