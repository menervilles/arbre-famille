// Chapitre « 1944 » : Henri Rimont, Renée Bocheron et Pierre Castera, morts entre 1945 et 1953.
// Accord de Line donné le 01/01/2027. Uniquement des faits sourcés, rien sur les personnes vivantes.
import { insecables, nom, sources } from './recit-outils.js';
import { debutPeint, planche, recitatif, scene } from './recit-peintures.js';
import { carteDuTrain } from './recit-train.js';

const S = {
  henri: {
    titre: 'naissance et mariage d’Henri',
    url: 'https://www.geneanet.org/registres/view/1442852/180',
  },
  renee: {
    titre: 'naissance et décès de Renée',
    url: 'https://www.geneanet.org/registres/view/1442866/142',
  },
  louise: {
    titre: 'décès de Louise (arbre Geneanet)',
    url: 'https://gw.geneanet.org/jeanphi07?lang=fr&n=lesouple&p=louise+elisabeth',
  },
  chartreuse: {
    titre: 'registre du cimetière de la Chartreuse',
    url: 'https://www.geneanet.org/registres/view/1440570/188',
  },
  mauthausen: {
    titre: 'fiche d’Henri (Amicale de Mauthausen)',
    url: 'https://monument3.amicalemauthausen.fr/fiche.php?id=6970',
  },
  memorial: {
    titre: 'liste des déportés du train (Livre-Mémorial)',
    url: 'https://www.bddm.org/liv/details.php?id=I.261.',
  },
  resistance: {
    titre: 'dossier de résistant, GR 16 P 511770',
    url: 'https://www.geneanet.org/cercles/view/colgnecmmhtitresre/501117',
  },
  amicale: {
    titre: 'les étapes du train (Amicale des déportés)',
    url: 'http://www.lesdeportesdutrainfantome.org/',
  },
  evades: {
    titre: 'liste des évadés et des morts du trajet',
    url: 'http://www.lesdeportesdutrainfantome.org/evasions.htm',
  },
  dachau: {
    titre: 'témoignages sur l’arrivée à Dachau',
    url: 'http://www.lesdeportesdutrainfantome.org/ville_dachau.htm',
  },
  train: {
    titre: 'le Train fantôme (Wikipédia)',
    url: 'https://fr.wikipedia.org/wiki/Train_fant%C3%B4me_(d%C3%A9portation_en_France)',
  },
  accident: {
    titre: 'rapport d’accident (BAAA)',
    url: 'https://www.baaa-acro.com/crash/crash-nord-2501-noratlas-near-setcases-11-killed',
  },
  ceam: {
    titre: 'récit des anciens de la base (p. 15-16)',
    url: 'http://aa-ceam.fr/PDF/Morts%20en%20Service%20A%C3%A9rien/MORTS%20EN%20SERVICE%20AERIEN-dec-2024.pdf',
  },
  stele: {
    titre: 'stèle de Setcases (Aérostèles)',
    url: 'https://www.aerosteles.net/stelefr-setcasas-noratlas',
  },
  mur: {
    titre: 'plaque de Mont-de-Marsan (Aérostèles)',
    url: 'https://www.aerosteles.net/stelefr-mdm-noratlas2',
  },
  insee: {
    titre: 'fichier des décès, famille Rimont',
    url: 'https://www.acte-deces.fr/recherche-deces-famille-rimont',
  },
};

const IMAGES = '1944';

const avant = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        plans: scene('1898/bamako', 'fond', 'sujet', 'devant'),
        cadre: '56% 76%',
        dit: 'Peinture : un couple de dos, un bébé dans les bras, au bord d’un grand fleuve d’Afrique',
        haut: recitatif(
          `<h3>Née à Bamako</h3><p>${nom('henri-antoine-rimont-1903', 'Henri')} est le fils d’un maçon et d’une tailleuse de Bordeaux. Il épouse ${nom('renee-bocheron-1908', 'Renée')} en novembre 1931. Leur fille ${nom('Christiane Marthe RIMONT', 'Christiane')} naît dix mois plus tard à Bamako, en Afrique.</p>`,
        ),
      },
      {
        taille: 'c2',
        plans: scene('bergerac', 'fond', 'sujet', 'devant'),
        cadre: '46% 76%',
        dit: 'Peinture : un homme de dos devant un vieux pont et une ville, au bord d’une rivière',
        haut: recitatif(
          '<p>Pendant la guerre, Henri habite Bergerac, en Dordogne. L’armée garde un dossier à son nom, parmi ceux de la Résistance.</p>',
        ),
      },
      {
        taille: 'c6 basse',
        plans: scene('ha', 'fond', 'sujet', 'devant'),
        cadre: '50% 48%',
        dit: 'Peinture : les tours d’un vieux fort, sous un ciel gris',
        haut: recitatif(
          '<p>En 1944, il est enfermé à Bordeaux, au fort du Hâ. On ne sait ni quand il est arrêté, ni pourquoi.</p>',
        ),
      },
    ],
    S.henri,
    S.mauthausen,
    S.resistance,
  );

const train = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('train', 'fond', 'sujet', 'devant'),
        cadre: '50% 82%',
        dit: 'Peinture : un train de wagons fermés, au crépuscule',
        haut: recitatif(
          '<h3>Dix-neuf jours de train</h3><p>Le 9 août 1944, Henri est mis dans un train pour l’Allemagne. Ce convoi est parti de Toulouse le 3 juillet. La route du nord est coupée : il a dû faire demi-tour, et repart par le sud. On l’appelle le « Train fantôme ».</p>',
        ),
      },
    ],
    S.amicale,
    S.train,
  );

const gusen = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('gusen', 'fond', 'sujet', 'devant'),
        cadre: '50% 70%',
        dit: 'Peinture : un champ de neige vide, derrière des barbelés',
        haut: recitatif(
          '<h3>Gusen</h3><p>Cent douze hommes du train sont envoyés à Mauthausen. Un survivant raconte que 87 d’entre eux étaient morts à la libération du camp, en mai 1945.</p>',
        ),
      },
      {
        haut: '<p class="voix">Henri meurt à Gusen en janvier 1945, à 41 ans.</p>',
        bas: '<p>L’Amicale de Mauthausen dit le 1er janvier, le Livre-Mémorial des déportés dit le 11.</p>',
      },
    ],
    S.dachau,
    S.mauthausen,
    S.memorial,
  );

const printemps = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        plans: scene('fenetre47', 'fond', 'sujet', 'devant'),
        encre: true,
        cadre: '52% 78%',
        dit: 'Peinture : une jeune fille de dos devant une fenêtre, près d’un bouquet',
        haut: recitatif(
          `<h3>Le printemps 1947</h3><p>Le 22 avril 1947, ${nom('louise-elisabeth-lesouple-1882', 'Louise')}, la mère de Renée, meurt à Bordeaux.</p>`,
        ),
      },
      {
        taille: 'c3',
        bas: '<p>Trois semaines plus tard, le 13 mai, Renée meurt à son tour. Elle a 38 ans.</p>',
      },
      {
        taille: 'c3',
        haut: '<p class="voix">Christiane a 14 ans.</p>',
      },
    ],
    S.louise,
    S.renee,
    S.chartreuse,
  );

const avion = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('piste', 'fond', 'sujet', 'devant'),
        cadre: '50% 76%',
        dit: 'Peinture : un mécanicien de dos devant un avion, sur la piste',
        haut: recitatif(
          `<h3>La nuit du 29 décembre 1953</h3><p>Christiane épouse ${nom('Pierre Emile François CASTERA', 'Pierre Castera')}, sergent mécanicien dans l’armée de l’air. Son unité, à Mont-de-Marsan, essaie un nouvel avion, le Noratlas.</p>`,
        ),
      },
      {
        taille: 'c3',
        bas: '<p>Le 8 décembre 1953, l’équipage part pour Dakar. Le 29, il est sur le chemin du retour.</p><p>D’après les anciens de la base, il se trompe sur la force du vent, en pleine tempête, et croit avoir déjà passé les Pyrénées.</p>',
      },
      {
        taille: 'c6 grande',
        plans: scene('tempete', 'fond', 'sujet'),
        cadre: '40% 40%',
        dit: 'Peinture : un avion seul dans la nuit et la neige, au-dessus des montagnes',
        bas: recitatif('<p>À 22 h 19, l’avion heurte le pic de Costabonne, côté espagnol.</p>'),
      },
      {
        taille: 'c3 grande',
        plans: scene('pic', 'fond', 'devant'),
        cadre: '52% 50%',
        dit: 'Peinture : une montagne enneigée, au petit matin',
        haut: recitatif(
          '<p>La garde civile espagnole trouve l’épave le 5 janvier. Les onze hommes à bord sont morts.</p>',
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="voix">Pierre avait 26 ans.</p>',
      },
    ],
    S.accident,
    S.ceam,
    S.mur,
  );

const noms = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        plans: scene('stele', 'fond', 'sujet', 'devant'),
        cadre: '54% 80%',
        dit: 'Peinture : une stèle de pierre dans une prairie, devant des montagnes',
        haut: recitatif(
          '<h3>Leurs noms</h3><p>Le nom de Pierre est gravé à Mont-de-Marsan. Depuis 2015, une stèle se dresse aussi là où l’avion est tombé, à 1&nbsp;900 mètres d’altitude.</p>',
        ),
      },
      {
        taille: 'c3',
        bas: '<p>Le nom d’Henri est dans le mémorial en ligne des Français de Mauthausen.</p>',
      },
      {
        taille: 'c6 grande',
        plans: scene('fin', 'fond', 'devant'),
        cadre: '50% 74%',
        dit: 'Peinture : une femme de dos face à la mer, au lever du jour',
        haut: recitatif(
          '<p>Christiane a vécu jusqu’à 93 ans. Elle est morte le 20 décembre 2025.</p>',
        ),
      },
    ],
    S.mur,
    S.stele,
    S.mauthausen,
    S.insee,
  );

const ecrire = () =>
  insecables(`
${debutPeint(
  '1944',
  'Les absents',
  'Christiane Rimont a 12 ans quand son père meurt en déportation. À 14 ans, elle perd sa mère. À 21 ans, elle perd son mari.',
)}
${avant()}
${train()}
<section class="large">
  <h3>Le trajet</h3>
  ${carteDuTrain()}
  <p class="cle">Le trajet passe par les villes connues, tracé en lignes droites. En pointillés : la route exacte n’est pas connue.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.amicale, S.evades, S.memorial, S.mauthausen, S.train)}</details>
</section>
${gusen()}
${printemps()}
${avion()}
${noms()}`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1944 = { annee: '1944', titre: 'Les absents', ecrire };
