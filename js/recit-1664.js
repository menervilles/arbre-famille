// Chapitre « 1664 » : les plus anciens ancêtres de Stéphane en Guadeloupe, et les esclaves inscrits avec eux.
// Uniquement des faits sourcés. Sept des douze ancêtres de la liste sont encore des pistes.
import { frere, insecables, nom, piste, sources } from './recit-outils.js';

const GHC = 'https://www.ghcaraibe.org/docu/guadeloupe';

const S = {
  liste: { titre: 'recensement de 1664 (GHC)', url: `${GHC}/R1664-2015.pdf` },
  cases: { titre: 'recensement de 1671 (GHC)', url: `${GHC}/RG1671nominatif.html` },
  terres: { titre: 'cadastre de 1671 (GHC)', url: `${GHC}/RG1671terrier.html` },
  lechelle: {
    titre: 'la famille Léchelle (GHC n° 70)',
    url: 'https://www.ghcaraibe.org/bul/ghc070/p1323.html',
  },
  noces: {
    titre: 'mariage de 1687',
    url: 'https://www.geneanet.org/registres/view/360323/1',
  },
  foy: {
    titre: 'mariage d’Etienne Foy, 1710',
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
};

/** Les dix-neuf personnes de la case de Léger, dans l'ordre du registre, puis les vingt et un anonymes de 1671. */
function laCase() {
  const compte = '<i class="paie"><span class="lu">Compte pour l’impôt : </span></i>';
  const ligne = (
    /** @type {string} */ qui,
    /** @type {number} */ age,
    /** @type {boolean} */ paie,
  ) => `<li>${paie ? compte : ''}<b>${qui}</b> <span>${age} ans</span></li>`;
  /** Un homme libre compte dès 12 ans, une femme libre jamais. @type {[string, number, boolean][]} */
  const libres = [
    [nom('Léger MILLARD', 'Léger Millard'), 58, true],
    [nom('Marguerite ROMAIN', 'Marguerite Romain'), 34, false],
    ['Léger', 9, false],
    ['Louis', 8, false],
    [nom('jean-millard-1659', 'Jean'), 5, false],
    ['un autre Jean', 2, false],
    ['Marguerite', 4, false],
  ];
  /** @type {[string, number][]} */
  const esclaves = [
    ['Antoine', 50],
    ['Simon', 26],
    ['Nicolas', 30],
    ['Marie', 30],
    ['Victor', 26],
    ['Louise', 25],
    ['Suzanne', 26],
    ['Nicolas', 11],
    ['Antoine', 9],
    ['Geoffroy', 9],
    ['Thomas', 5],
    ['Grasse', 5],
  ];
  const vides = [
    [7, 'hommes'],
    [6, 'femmes'],
    [4, 'garçons'],
    [4, 'filles'],
  ];
  return `<figure class="rol">
  <div>
    <p class="an">1664</p>
    <h4>La famille</h4>
    <ul class="lbr">${libres.map((l) => ligne(...l)).join('')}</ul>
    <h4>Les esclaves</h4>
    <ul class="esc">${esclaves.map(([qui, age]) => ligne(qui, age, age >= 12)).join('')}</ul>
  </div>
  <div class="apres">
    <p class="an">1671</p>
    <h4>Les esclaves</h4>
    <ul>${vides.map(([n, qui]) => `<li><span>${n} ${qui}</span><span class="sans" aria-hidden="true">${'<i></i>'.repeat(Number(n))}</span></li>`).join('')}</ul>
  </div>
</figure>`;
}

const ecrire = () =>
  insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1664</p>
  <h2><span class="lu">1664 : </span>Les premiers inscrits</h2>
  <p>En août 1664, on dresse la liste des habitants de la Guadeloupe, case par case. Cinq ancêtres de Stéphane y sont, et peut-être sept autres. Des esclaves aussi, parfois avec leur prénom.</p>
</div>
<section>
  <h3>Cécile a quatre ans</h3>
  <p>À Trois-Rivières, l’employé inscrit ${nom('Etienne JOUSSEAUME', 'Etienne Jousseaume')}, 35 ans, sa femme ${nom('Jeanne POULLIN', 'Jeanne Poullin')}, 32 ans, et leurs deux enfants : ${frere('marie-cecile-jousseaume-1660', 'Jean')}, 2 ans, et ${nom('marie-cecile-jousseaume-1660', 'Cécile')}, 4 ans.</p>
  <p>À Capesterre, il écrit les noms comme il les entend. ${nom('Etienne DEVARIEUX', 'Etienne Devarieux')}, 45 ans, devient « des Vaxtieux ». Il vit avec Guillaume, 3 ans. ${nom('Jacques FORTIN', 'Jacques Fortin')}, 40 ans, a trois garçons. Aucune épouse n’est notée chez eux : à Capesterre, l’employé n’inscrit une femme libre que si elle dirige la case.</p>
  ${sources(S.liste)}
</section>
<section>
  <h3>Qui compte ?</h3>
  <p>Cette liste sert à l’impôt. La Compagnie des Indes occidentales rachète l’île, et veut savoir qui devra payer.</p>
  <p>Chez les personnes libres, seuls les hommes comptent, à partir de 12 ans. Chez les esclaves, les hommes et les femmes comptent, de 12 ans jusqu’à leur mort.</p>
  <p>Chez Etienne Devarieux, il y a aussi Mignet et Marie, 16 ans chacun. L’employé ne dit pas qui ils sont. Mais Marie compte pour l’impôt : elle est donc sans doute esclave.</p>
  ${sources(S.liste)}
</section>
<section class="large">
  <h3>Dix-neuf personnes dans une case</h3>
  <p>Trois pages avant Cécile, l’employé inscrit la case de ${nom('Léger MILLARD', 'Léger Millard')}, dit Champagne. Sept ans plus tard, on recense l’île à nouveau.</p>
  ${laCase()}
  <p class="cle"><i class="paie"></i> Compte pour l’impôt. Prénoms dans l’orthographe d’aujourd’hui. Victor est une femme : c’est ce qu’écrit le registre.</p>
  ${sources(S.liste, S.cases)}
</section>
<section>
  <p>En 1664, Léger doit payer pour huit personnes : lui et sept esclaves. Marguerite, sa femme, ne compte pas. Marie, Victor, Louise et Suzanne, si. Nicolas a 11 ans : dans un an, il comptera aussi.</p>
  <p>En 1671, la terre de Léger a un moulin et une sucrerie. Elle donne environ 2 500 livres de sucre par an. Les esclaves sont maintenant vingt et un, mais la nouvelle liste n’écrit plus que des nombres. La petite Grasse aurait 12 ans. Est-elle encore là ? On ne peut pas le savoir.</p>
  <p>Dans d’autres quartiers, dès 1664, les esclaves n’ont pas de prénom du tout. Chez ${nom('Jacques RENOU', 'Jacques Renou')}, près de la rivière des Habitants, l’employé note seulement deux hommes, deux femmes, un enfant de 18 mois et une petite fille de six jours.</p>
  ${piste(`<p>Léger et Jacques sont des ancêtres probables de Stéphane. En 1687, ${nom('jean-millard-1659', 'Jean Millard')} épouse ${nom('gertrude-renou-la-tour', 'Gertrude Renou La Tour')}. Mais le lien entre ce couple et la suite de l’arbre reste à prouver.</p>`)}
  ${sources(S.liste, S.cases, S.terres, S.noces)}
</section>
<section>
  <h3>Deux jumelles à Vieux-Fort</h3>
  <p>À Vieux-Fort vit une famille de huit personnes. ${nom('Pierre LÉCHELLE', 'Pierre Léchelle')}, 38 ans, et ${nom('Perrine MOUSUT', 'Perrine Mousut')}, 30 ans, ont six enfants. Les dernières ont un an. L’employé écrit ${frere('anne-lechelle-1663', 'Catherine')}, « fille besonne », puis ${nom('anne-lechelle-1663', 'Anne')}, « sa sœur aussi besonne ». Besonne veut dire jumelle.</p>
  <p>Anne épouse plus tard ${nom('Michel ROBIN', 'Michel Robin')}. En 1671, il vit déjà à Vieux-Fort, avec un mousqueton pour tout bien déclaré.</p>
  ${piste('<p>Michel et Anne seraient les parents de Louis Robin, le chef de La Désirade. C’est un arbre qui le dit : il manque un acte.</p>')}
  ${sources(S.liste, S.lechelle, S.cases)}
</section>
<section>
  <h3>Et Cécile ?</h3>
  <p>En 1671, elle est toujours à Trois-Rivières avec ses parents et son frère. La famille possède une vache, quatre armes, et une femme esclave dont le nom n’est pas écrit.</p>
  <p>Dans le même quartier travaille un scieur de long, « Jean Fouet ». C’est très probablement ${nom('Jean FOY', 'Jean Foy')}, que Cécile épouse ensuite. Ils partent vivre aux Saintes, où leur fils ${nom('foyE', 'Etienne')} se marie en 1710.</p>
  <p>En 1757, à La Désirade, la petite-fille de Cécile, ${nom('foy', 'Marie Jeanne Foy')}, se marie avec un homme venu de Beautiran, près de Bordeaux : ${nom('bernardSA', 'Bernard Saint-Auret')}.</p>
  <p><button class="suite" data-chap="1739">Lire la suite en 1739</button></p>
  ${sources(S.cases, S.saintes, S.foy, S.desirade)}
</section>`);

/** @type {import('./recit.js').Chapitre} */
export const chapitre1664 = { annee: '1664', titre: 'Les premiers inscrits', ecrire };
