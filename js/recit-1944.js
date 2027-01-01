// Chapitre « 1944 » : Henri Rimont, Renée Bocheron et Pierre Castera, morts entre 1945 et 1953.
// Accord de Line donné le 01/01/2027. Uniquement des faits sourcés, rien sur les personnes vivantes.
import { insecables, nom, sources } from './recit-outils.js';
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

function ecrire() {
  const henri = nom('henri-antoine-rimont-1903', 'Henri');
  const renee = nom('renee-bocheron-1908', 'Renée');
  const christiane = nom('Christiane Marthe RIMONT', 'Christiane');
  return insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1944</p>
  <h2><span class="lu">1944 : </span>Les absents</h2>
  <p>Christiane Rimont a 12 ans quand son père meurt en déportation. À 14 ans, elle perd sa mère. À 21 ans, elle perd son mari.</p>
</div>
<section>
  <h3>Née à Bamako</h3>
  <p>${henri} est le fils d’un maçon et d’une tailleuse de Bordeaux. Il épouse ${renee} en novembre 1931. Leur fille ${christiane} naît dix mois plus tard à Bamako, en Afrique.</p>
  <p>Pendant la guerre, Henri habite Bergerac, en Dordogne. En 1944, il est enfermé à Bordeaux, au fort du Hâ. On ne sait ni quand il est arrêté, ni pourquoi. L’armée garde un dossier à son nom, parmi ceux de la Résistance.</p>
  ${sources(S.henri, S.mauthausen, S.resistance)}
</section>
<section class="large">
  <h3>Dix-neuf jours de train</h3>
  <p>Le 9 août 1944, Henri est mis dans un train pour l’Allemagne. Ce convoi est parti de Toulouse le 3 juillet. La route du nord est coupée : il a dû faire demi-tour, et repart par le sud. On l’appelle le « Train fantôme ».</p>
  ${carteDuTrain()}
  <p class="cle">Le trajet passe par les villes connues, tracé en lignes droites. En pointillés : la route exacte n’est pas connue.</p>
  ${sources(S.amicale, S.evades, S.memorial, S.mauthausen, S.train)}
</section>
<section>
  <h3>Gusen</h3>
  <p>Cent douze hommes du train sont envoyés à Mauthausen. Un survivant raconte que 87 d’entre eux étaient morts à la libération du camp, en mai 1945.</p>
  <p>Henri meurt à Gusen en janvier 1945, à 41 ans. L’Amicale de Mauthausen dit le 1er janvier, le Livre-Mémorial des déportés dit le 11.</p>
  ${sources(S.dachau, S.mauthausen, S.memorial)}
</section>
<section>
  <h3>Le printemps 1947</h3>
  <p>Le 22 avril 1947, ${nom('louise-elisabeth-lesouple-1882', 'Louise')}, la mère de Renée, meurt à Bordeaux. Trois semaines plus tard, le 13 mai, Renée meurt à son tour. Elle a 38 ans.</p>
  <p>Christiane a 14 ans.</p>
  ${sources(S.louise, S.renee, S.chartreuse)}
</section>
<section>
  <h3>La nuit du 29 décembre 1953</h3>
  <p>Christiane épouse ${nom('Pierre Emile François CASTERA', 'Pierre Castera')}, sergent mécanicien dans l’armée de l’air. Son unité, à Mont-de-Marsan, essaie un nouvel avion, le Noratlas.</p>
  <p>Le 8 décembre 1953, l’équipage part pour Dakar. Le 29, il est sur le chemin du retour. D’après les anciens de la base, il se trompe sur la force du vent, en pleine tempête, et croit avoir déjà passé les Pyrénées. À 22 h 19, l’avion heurte le pic de Costabonne, côté espagnol.</p>
  <p>La garde civile espagnole trouve l’épave le 5 janvier. Les onze hommes à bord sont morts. Pierre avait 26 ans.</p>
  ${sources(S.accident, S.ceam, S.mur)}
</section>
<section>
  <h3>Leurs noms</h3>
  <p>Le nom de Pierre est gravé à Mont-de-Marsan. Depuis 2015, une stèle se dresse aussi là où l’avion est tombé, à 1&nbsp;900 mètres d’altitude.</p>
  <p>Le nom d’Henri est dans le mémorial en ligne des Français de Mauthausen.</p>
  <p>Christiane a vécu jusqu’à 93 ans. Elle est morte le 20 décembre 2025.</p>
  ${sources(S.mur, S.stele, S.mauthausen, S.insee)}
</section>`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1944 = { annee: '1944', titre: 'Les absents', ecrire };
