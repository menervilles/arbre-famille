// Chapitre « 1754 » : La Désirade, où les mêmes familles se marient entre elles pendant cent cinquante ans.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { personnesAffichees } from './donnees.js';
import { barresCousins, remonter, schemaDoublesCousins } from './recit-cousins.js';
import { frere, insecables, nom, sources, trouver } from './recit-outils.js';
import { bulle, debutPeint, planche, recitatif, scene } from './recit-peintures.js';

const REGISTRES = 'https://www.geneanet.org/registres/view';
const ANOM =
  'https://archives.rediffusion.anom.ligeo-archives.com/iiif/pool2/anom-rediffusion/ETAT_CIVIL/ETAT_CIVIL/GUADELOUPE';
const ARBRE = 'https://gw.geneanet.org/bretoncreole?lang=fr';

const S = {
  paroisse: {
    titre: 'La paroisse de La Désirade (GHC)',
    url: 'https://www.ghcaraibe.org/articles/2015-art25.pdf',
  },
  chef: { titre: 'mariage de 1750', url: `${REGISTRES}/363840/12` },
  marguillier: { titre: 'inhumation de Louis, 1756', url: `${REGISTRES}/362229/4` },
  commandant: {
    titre: 'mariage de 1769',
    url: `${ANOM}/1DPPC0974/FRANOM49_1DPPC0974_100.jpg/full/1500,/0/default.jpg`,
  },
  benjamin: {
    titre: 'les enfants de Jean Baptiste Robin (GHC n° 139)',
    url: 'https://www.ghcaraibe.org/bul/ghc139/p3249.rtf',
  },
  robin: {
    titre: 'Jean Baptiste Robin et ses trois mariages (GHC n° 139)',
    url: 'https://www.ghcaraibe.org/bul/ghc139/p3248.rtf',
  },
  exile: { titre: 'sépulture du 25 mars 1766', url: `${REGISTRES}/363227/3` },
  sujets: {
    titre: 'Les « mauvais sujets » de la Désirade (B. et P. Rossignol, 2009)',
    url: 'https://www.erudit.org/en/revue/bshg/2009/v/n153/1036864ar.pdf',
  },
  bapteme13: { titre: 'baptême de Marie Magdeleine, 1755', url: `${REGISTRES}/360704/6` },
  bapteme12: { titre: 'baptême de Marie Françoise, 1766', url: `${REGISTRES}/363227/3` },
  noces12: { titre: 'son mariage, 1778', url: `${REGISTRES}/361440/5` },
  noces16: { titre: 'Jean Joseph (D. Quénéhervé)', url: `${ARBRE}&n=poullin&p=jean+joseph` },
  table1834: { titre: 'table de 1834', url: `${REGISTRES}/363669/23` },
  table1836: { titre: '1836', url: `${REGISTRES}/361505/22` },
  table1837: { titre: '1837', url: `${REGISTRES}/361520/24` },
  paul: {
    titre: 'Paul et Silvérine',
    url: `${ARBRE}&n=saint+auret&p=paul+dit+juillet`,
  },
  firmin: { titre: 'Firmin et Louise', url: `${ARBRE}&n=saint+auret&p=louise` },
  joseph: {
    titre: 'Joseph et Elisabeth (D. Quénéhervé)',
    url: `${ARBRE}&n=saint+auret&p=joseph&oc=1`,
  },
  poullin: {
    titre: 'étude sur Louis Poullin (D. Quénéhervé)',
    url: 'https://famillesdeladesirade.over-blog.com/2015/10/louis-poullin-1702-1789.html',
  },
  an10: { titre: 'actes du 29 août 1802', url: `${REGISTRES}/361229/10` },
  an10suite: { titre: 'page suivante', url: `${REGISTRES}/361229/11` },
};

/** Les trois noces de 1834 à 1837. */
function noces() {
  const lignes = [
    ['1834', frere('robinJu', 'Marie Julienne'), frere('devL10', 'Antoine Frédéric')],
    ['1836', nom('robinJu', 'Julienne'), nom('devL10', 'Lucien')],
    ['1837', frere('robinJu', 'Rose Lise'), frere('devL10', 'Pierre Firmin')],
  ];
  return `<figure class="reg noc"><table><thead><tr><th><span class="lu">Année</span></th><th>Sœurs Robin</th><th>Frères Devarieux</th></tr></thead><tbody>${lignes
    .map(
      ([annee, elle, lui]) =>
        `<tr><td>${annee}</td><th scope="row">${elle}</th><td>${lui}</td></tr>`,
    )
    .join('')}</tbody></table></figure>`;
}

const IMAGES = '1754';

const robin = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        plans: scene('chef', 'fond', 'sujet', 'devant'),
        encre: true,
        cadre: '50% 62%',
        dit: 'Peinture : une famille arrive en barque, un homme de dos l’attend sur le rivage',
        haut: recitatif(
          `<h3>Les Robin, chefs de l’île</h3><p>${nom('robinL', 'Louis Robin')} vient des Saintes avec ses enfants. En 1750, au mariage de son fils, le curé l’appelle</p>`,
        ),
        bas: bulle('chef en l’isle Désirade'),
      },
      {
        taille: 'c3',
        plans: scene('1739/croix', 'fond', 'devant'),
        cadre: '70% 50%',
        dit: 'Peinture : une croix de bois face à la mer, au couchant',
        haut: recitatif('<p>Il meurt en mai 1756, deux ans après la création de la paroisse.</p>'),
      },
      {
        taille: 'c3',
        plans: scene('commandant', 'fond', 'sujet', 'devant'),
        cadre: '44% 62%',
        dit: 'Peinture : un officier de dos, sa canne à la main, entre deux canons face à la mer',
        haut: recitatif(
          `<p>Son fils ${nom('robinJB18', 'Jean Baptiste')} est commandant de l’île en 1769. Son petit-fils ${nom('robinBe', 'Benjamin')} l’est à son tour, à sa mort en 1820.</p>`,
        ),
      },
    ],
    S.paroisse,
    S.chef,
    S.marguillier,
    S.commandant,
    S.benjamin,
  );

const exiles = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('exile', 'fond', 'sujet', 'devant'),
        cadre: '48% 74%',
        dit: 'Peinture : un jeune homme seul, de dos, sur une plage de galets, face à une mer grise',
        haut: recitatif(
          '<h3>Les exilés du roi</h3><p>De 1764 à 1767, le roi envoie à La Désirade des « mauvais sujets » : des jeunes gens dont les parents demandent l’exil. On les garde au quartier des Galets.</p>',
        ),
      },
      {
        haut: '<p>Le 25 mars 1766, on enterre l’un d’eux, André Louis de Saint Paul, né à Versailles. Pour le registre, il est</p><p class="voix">« prisonnier par ordre du Roy ».</p>',
        bas: '<p>Cette année-là, Jean Baptiste Robin est capitaine et syndic de la paroisse.</p>',
      },
    ],
    S.exile,
    S.sujets,
  );

const tropJeunes = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('chapelle', 'fond', 'sujet', 'devant'),
        cadre: '50% 62%',
        dit: 'Peinture : une petite église blanche, seule face à la mer, au lever du jour',
        haut: recitatif(
          '<h3>Mariés à douze, treize et seize ans</h3><p>Trois ancêtres de Stéphane se marient très tôt.</p>',
        ),
      },
      {
        taille: 'c2',
        haut: '<p class="num">13 <small>ans, 1769</small></p>',
        bas: `<p>${nom('gollinME', 'Marie Magdeleine Gollin')} épouse Jean Baptiste Robin, le commandant. Il a 50 ans et il est deux fois veuf.</p>`,
      },
      {
        taille: 'c2',
        haut: '<p class="num">12 <small>ans, 1778</small></p>',
        bas: `<p>${nom('devMF66', 'Marie Françoise Devarieux')} épouse ${nom('jpou49', 'Jean Baptiste Poullin')}, 28 ans.</p>`,
      },
      {
        taille: 'c2',
        haut: '<p class="num">16 <small>ans, 1806</small></p>',
        bas: `<p>Cette fois, c’est le marié : ${nom('jean-joseph-poullin-1789', 'Jean Joseph Poullin')}. ${nom('marie-joseph-solange-saint-auret-1787', 'Soulange Saint-Auret')} en a 18.</p>`,
      },
    ],
    S.bapteme13,
    S.robin,
    S.bapteme12,
    S.noces12,
    S.noces16,
  );

const troisSoeurs = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('soeurs', 'fond', 'sujet', 'devant'),
        cadre: '50% 72%',
        dit: 'Peinture : trois couples de dos, sur le chemin d’une église',
        haut: recitatif(
          '<h3>Trois sœurs pour trois frères</h3><p>Entre 1834 et 1837, les trois sœurs Robin épousent trois frères Devarieux.</p>',
        ),
      },
    ],
    S.table1834,
    S.table1836,
    S.table1837,
  );

const invisibles = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('coton', 'fond', 'sujet', 'devant'),
        cadre: '52% 74%',
        dit: 'Peinture : des femmes et des hommes de dos dans un champ de coton, et une grande maison au loin',
        haut: recitatif(
          '<h3>Ceux que l’arbre ne montre pas</h3><p>Ces familles cultivent le coton, et elles possèdent des esclaves.</p>',
        ),
      },
      {
        haut: `<p>Le 29 août 1802, on inscrit au registre les enfants de femmes « appartenant » à ${nom('devPE', 'Étienne Devarieux')} et à ${nom('robinMM51', 'la veuve Favreau')}, fille de Jean Baptiste Robin.</p><p class="voix">Fanchonnette, Jean Pierre, Samson et Valentin.</p>`,
        bas: '<p>La mère de Samson et de Valentin s’appelle Marie Anne. L’arbre, lui, ne montre que les propriétaires.</p><p><button class="suite" data-chap="1848">Lire la suite en 1848</button></p>',
      },
    ],
    S.an10,
    S.an10suite,
    S.robin,
  );

function ecrire() {
  const arbre = remonter();
  const chemins = (/** @type {string} */ cle) => arbre.chemins.get(trouver(cle).fiche);
  const natifs = personnesAffichees().filter(
    ({ doublon, fiche }) => !doublon && fiche.lieuNaissance === 'La Désirade',
  ).length;
  return insecables(`
${debutPeint(
  '1754',
  'Une île de cousins',
  `En 1754, La Désirade devient une paroisse et ouvre ses registres. Pendant cent cinquante ans, on y lit les mêmes noms : Robin, Poullin, Devarieux, Saint-Auret. Au moins ${natifs} ancêtres de Stéphane naissent sur cette petite île.`,
)}
${robin()}
${exiles()}
${tropJeunes()}
${troisSoeurs()}
<section class="large acote">
  <h3>Qui épouse qui ?</h3>
  ${noces()}
  <p>Trois mariages, de 1834 à 1837.</p>
  <p>Et leur frère ${frere('robinJu', 'Michel Julien')} ? En juin 1834, il épouse Marie Clémentine Devarieux, la demi-sœur des trois maris.</p>
</section>
<section class="large acote">
  <h3>Et les enfants recommencent</h3>
  <p>Chez les Saint-Auret, deux frères épousent deux sœurs Ricou. Puis, entre 1868 et 1883, trois de leurs fils épousent trois de leurs filles : ${frere('firmin-saint-auret-1847', 'Paul')} et ${frere('louise-saint-auret-1844', 'Silvérine')}, ${nom('firmin-saint-auret-1847', 'Firmin')} et ${nom('louise-saint-auret-1844', 'Louise')}, ${frere('firmin-saint-auret-1847', 'Joseph')} et ${frere('louise-saint-auret-1844', 'Elisabeth')}.</p>
  ${schemaDoublesCousins()}
  <details class="srx"><summary>Sources</summary>${sources(S.paul, S.firmin, S.joseph)}</details>
</section>
<section class="large acote">
  <h3>Beaucoup de places, peu de monde</h3>
  <p>À force de mariages entre cousins, les mêmes personnes reviennent dans plusieurs branches. À la 8e génération, ${arbre.places[8]} places de l’arbre sont remplies, mais par ${arbre.gens[8].size} personnes seulement.</p>
  ${barresCousins(arbre, 4, 9)}
  <p>Ainsi, ${chemins('robinL')} chemins différents mènent de Stéphane à Louis Robin, et ${chemins('pouL02')} à ${nom('pouL02', 'Louis Poullin')}, un maître d’école né en Bretagne.</p>
  <p class="cle">Compté sur l’arbre de ce site, avec ses pistes. Les ancêtres encore inconnus ne sont pas comptés.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.poullin)}</details>
</section>
${invisibles()}`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1754 = { annee: '1754', titre: 'Une île de cousins', ecrire };
