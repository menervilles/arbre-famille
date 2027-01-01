// Chapitre « 1917 » : la guerre des jeunes hommes de la famille de Line.
// Uniquement des faits sourcés, d'abord les fiches militaires.
import { guerreMoisParMois } from './recit-guerre.js';
import { frere, insecables, nom, sources } from './recit-outils.js';

const AD37 = 'https://archives.touraine.fr/ark:/37621';

const S = {
  adrien: {
    titre: 'fiche militaire d’Adrien',
    url: `${AD37}/zw174836vmgc/c4c848fd-3758-48d6-9c11-d52eb4a26ca2`,
  },
  citation: {
    titre: 'sa blessure et sa citation',
    url: `${AD37}/zw174836vmgc/2f903c7c-2409-4385-a5ed-227d0e5b5939`,
  },
  auguste: {
    titre: 'fiche militaire d’Auguste',
    url: `${AD37}/60jzcv1tx7nw/5cf9a449-ae21-4618-ad88-af5424577889`,
  },
  emile: {
    titre: 'fiche militaire d’Émile',
    url: `${AD37}/zw174836vmgc/308be12e-cdd8-43f9-ba57-1434ad859ced`,
  },
  louis: {
    titre: 'fiche militaire de Louis',
    url: `${AD37}/k4fbph7g8rz1/f5acb642-f394-4070-b138-7afa6aecc7c1`,
  },
  jeanPierre: {
    titre: 'fiche militaire de Jean Pierre (Archives du Gers)',
    url: 'https://www.archives32.fr/archives_numerisees/portail/matricules_militaires/rm/visu/?image=FRAD032_1R_649_0417_0001.jpg&annee=1918&num=417',
  },
  julien: {
    titre: 'mariage de Julien et Louise, 1917',
    url: 'https://www.geneanet.org/registres/view/1441898/73',
  },
  garnison: {
    titre: 'le 114e régiment à Parthenay (Geneawiki)',
    url: 'https://fr.geneawiki.com/wiki/9e_Corps_d%27Arm%C3%A9e_-_1914-1918',
  },
  ri5: {
    titre: 'historique du 5e régiment',
    url: 'https://horizon14-18.eu/wa_files/RI5.pdf',
  },
  ri224: {
    titre: 'historique du 224e régiment',
    url: 'https://memorial19141918.wordpress.com/2025/04/02/224eme-ri/',
  },
  ri408: {
    titre: 'le 408e régiment (Wikipédia)',
    url: 'https://fr.wikipedia.org/wiki/408e_r%C3%A9giment_d%27infanterie',
  },
  ri76: {
    titre: 'historique du 76e régiment',
    url: 'https://argonnaute.parisnanterre.fr/media/a85c5e61-ab3b-4700-b567-b99ebdc1994e.pdf',
  },
  noce1916: {
    titre: 'mariage de Louis et Emilienne, 1916',
    url: `${AD37}/7r40kfpq8v9l/a87ce291-cecb-4a5d-b78b-a840cf54a6a8`,
  },
  noce1918: {
    titre: 'Émile, arbre de Valerie M.',
    url: 'https://gw.geneanet.org/valeriemagnin?lang=fr&n=plouzeau&p=emile+rene+louis',
  },
  noce1919: {
    titre: 'mariage d’Adrien, 1919',
    url: `${AD37}/7r40kfpq8v9l/b8f24ca8-766c-4ce0-b2f4-fff780754782`,
  },
  plaque: {
    titre: 'plaque de Mont-de-Marsan (Aérostèles)',
    url: 'https://www.aerosteles.net/stelefr-mdm-noratlas2',
  },
};
const CARTE_ADRIEN = `${AD37}/rs05ktw6l9gz/b2d9ce4c-c407-4c0f-9485-f3dab43a037b`;
const CARTE_EMILE = `${AD37}/zpm8gfsh27bq/35e9f5b0-eb37-4d32-a600-f14ebd00a62d`;

/** @param {string} url @param {string} texte */
const voir = (url, texte) =>
  `<a class="vis" href="${url}" target="_blank" rel="noopener noreferrer">${texte}</a>`;

function ecrire() {
  const adrien = nom('adrien-auguste-sourdais-1895', 'Adrien');
  const auguste = frere('adrien-auguste-sourdais-1895', 'Auguste');
  const emile = frere('emilienne-plouzeau-1896', 'Emile', 'Émile Plouzeau');
  const louis = nom('louis-emile-marcel-page-1896', 'Louis Page');
  return insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1917</p>
  <h2><span class="lu">1917 : </span>Quinze jours de juillet</h2>
  <p>Auguste, Émile et Adrien sont nés dans le même village, Savigny-en-Véron. En juillet 1917, en quinze jours, l’un meurt et les deux autres sont blessés.</p>
</div>
<section class="large">
  <h3>Leur guerre, mois par mois</h3>
  <p>Voici six jeunes hommes de la famille de Line. L’armée note tout sur leur fiche : les jours passés près du front, à l’arrière ou à l’hôpital.</p>
  ${guerreMoisParMois()}
  <p class="cle">La bande verticale : juillet 1917. « Près du front » traduit les mots de l’armée, « aux armées ». La fiche de Julien reste à lire : on sait seulement qu’il est soldat le jour de son mariage.</p>
  ${sources(S.adrien, S.auguste, S.emile, S.louis, S.jeanPierre, S.julien)}
</section>
<section>
  <h3>Le 13 juillet, Auguste</h3>
  <p>${auguste} Sourdais a 18 ans. Il est cultivateur, et son père est mort deux ans plus tôt. Au début de mai 1917, l’armée l’appelle. Il rejoint le 114e régiment d’infanterie.</p>
  <p>Il ne verra pas le front. Le 13 juillet, après dix semaines d’armée, il meurt de maladie à l’hôpital de Parthenay, la ville de garnison de son régiment.</p>
  ${sources(S.auguste, S.garnison)}
</section>
<section>
  <h3>Le 23 juillet, Émile</h3>
  <p>${emile} est le frère d’${nom('emilienne-plouzeau-1896', 'Emilienne')}. Il a déjà été blessé une fois, le 1er juin 1916, devant Douaumont, près de Verdun. Ce jour-là, les Allemands attaquent à quatre heures du matin. Une balle le blesse à l’avant-bras droit.</p>
  <p>Il revient au front en novembre. Le 23 juillet 1917, au Chemin des Dames, une partie de son régiment attaque une tranchée à sept heures du matin. Ce même jour, un éclat d’obus blesse Émile à la tête.</p>
  ${sources(S.emile, S.ri5, S.ri224)}
</section>
<section>
  <h3>Le 27 juillet, Adrien</h3>
  <p>${adrien} est le grand frère d’Auguste. Il a passé vingt-huit mois près du front. Son régiment vient d’arriver dans le secteur de la cote 304, près de Verdun. Le 27 juillet, des éclats d’obus le touchent au bras, à la jambe, à la main et au visage.</p>
  <p>Sa citation le dit « soldat brave et courageux ». Il reçoit la Croix de guerre, et passe plus d’un an à l’arrière.</p>
  <p>${nom('rose-devant-1865', 'Rose')}, leur mère, est veuve depuis mai 1915. En deux semaines, elle a perdu un fils, et l’autre est blessé.</p>
  ${sources(S.adrien, S.citation, S.ri408, S.noce1919)}
</section>
<section>
  <h3>Se marier quand même</h3>
  <p>Emilienne a 19 ans quand elle épouse ${louis}, en juin 1916. Onze semaines plus tard, il est à l’armée.</p>
  <p>À Bordeaux, le 12 mai 1917, le soldat ${nom('julien-andre-bocheron-1892', 'Julien Bocheron')} épouse ${nom('louise-elisabeth-lesouple-1882', 'Louise')}. Le même jour, il reconnaît ${nom('renee-bocheron-1908', 'Renée')}, qui a 8 ans.</p>
  <p>Émile, lui, tombe malade et quitte le front au début de juin 1918. Le 18, il se marie à Savigny. Le 5 juillet, il est de retour aux armées.</p>
  ${sources(S.noce1916, S.louis, S.julien, S.emile, S.noce1918)}
</section>
<section>
  <h3>Loin des tranchées</h3>
  <p>${nom('jean-pierre-castera-1898', 'Jean Pierre Castera')}, le fils de l’épicier de Lectoure, a l’âge d’Auguste. L’armée l’appelle le même mois. Il est étudiant. On l’envoie dans l’aviation, à l’arrière. En septembre 1917, l’armée le juge de constitution trop faible et le garde dans les services auxiliaires.</p>
  <p>Il y devient caporal secrétaire et ne rentre qu’en mai 1920. Plus tard, son fils ${nom('Pierre Emile François CASTERA', 'Pierre')} sera mécanicien dans l’armée de l’air.</p>
  ${sources(S.jeanPierre, S.plaque)}
</section>
<section>
  <h3>Deux visages</h3>
  <p>Louis est le dernier touché. Le 23 octobre 1918, trois semaines avant la fin de la guerre, il est gazé à Olizy, dans les Ardennes.</p>
  <p>Le 1er avril 1919, avant même la fin de leur service, l’armée laisse Adrien et Émile rentrer à Savigny comme cultivateurs. Louis est libéré en septembre.</p>
  <p>Vers 1930, Émile et Adrien reçoivent leur carte du combattant. Leur photo est collée dessus, en costume et cravate. On peut encore les regarder : ${voir(CARTE_ADRIEN, 'le visage d’Adrien')} et ${voir(CARTE_EMILE, 'celui d’Émile')}.</p>
  ${sources(S.louis, S.ri76, S.adrien, S.emile)}
</section>`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1917 = { annee: '1917', titre: 'Quinze jours de juillet', ecrire };
