// Chapitre « 1754 » : La Désirade, où les mêmes familles se marient entre elles pendant cent cinquante ans.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { personnesAffichees } from './donnees.js';
import { barresCousins, remonter, schemaDoublesCousins } from './recit-cousins.js';
import { frere, insecables, nom, sources, trouver } from './recit-outils.js';
import { debutPeint, planche, recitatif } from './recit-peintures.js';
import * as scenes from './scenes-1754.js';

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
  huit: {
    titre: 'les huit naissances de l’an X (D. Quénéhervé)',
    url: 'https://famillesdeladesirade.over-blog.com/2017/12/les-huit-naissances-d-enfants-de-cultivatrices-en-l-an-x.html',
  },
  arrivee: { titre: 'mariage de 1741, aux Saintes', url: `${REGISTRES}/359291/2` },
  milice: {
    titre: 'l’habit des miliciens de Guadeloupe (A. Forestier)',
    url: 'https://www.erudit.org/fr/livres/hors-collection/les-occupations-anglaises-guadeloupe-978-2-900339-41-1/004485co.pdf',
  },
  carmes: {
    titre: 'les paroisses des carmes en Guadeloupe (C. Fabre)',
    url: 'https://www.erudit.org/en/revue/bshg/1974/v/n21/1044146ar.pdf',
  },
  recensement: {
    titre: 'recensement de La Désirade de 1796 (D. Quénéhervé)',
    url: 'https://famillesdeladesirade.over-blog.com/2016/06/recensement-de-la-desirade-de-1796.html',
  },
  ile: {
    titre: 'relief, plantes et église de La Désirade',
    url: 'https://fr.wikipedia.org/wiki/La_D%C3%A9sirade_(%C3%AEle)',
  },
  cases: {
    titre: 'les cases de Guadeloupe (Inrap)',
    url: 'https://www.inrap.fr/sites/inrap.fr/files/atoms/files/memoire-fouilles-guadeloupe_2015.pdf',
  },
  toiles: {
    titre: 'les vêtements des esclaves (R. S. DuPlessis)',
    url: 'https://core.ac.uk/download/76221025.pdf',
  },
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
const LIEU = 'Le long plateau vert et les plantes sont ceux de La Désirade.';
const COULEUR = 'Le recensement de 1796 inscrit ces familles parmi les « blancs ».';
const EGLISE =
  'L’église sans clocher est supposée : la tour actuelle date de 1935, et aucune image plus ancienne n’a été trouvée.';

const robin = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.CHEF,
        format: 16 / 9,
        dit: 'Peinture : un homme de cinquante ans, son fils et ses trois filles débarquent sur une plage de La Désirade, leurs paquets à la main',
        vrai: `Les Robin arrivent entre 1733 et 1741, on ne sait pas quel jour ni comment : le bateau et les bagages sont imaginés. Louis a au moins six enfants, la scène en montre quatre. ${COULEUR} Les visages et les habits sont imaginés. ${LIEU}`,
        bas: recitatif(
          `<h3>Les Robin, chefs de l’île</h3><p>${nom('robinL', 'Louis Robin')} vient des Saintes avec ses enfants. En 1750, au mariage de son fils, le curé l’appelle « chef en l’isle Désirade ».</p>`,
        ),
      },
      {
        taille: 'c3',
        calques: scenes.CROIX,
        dit: 'Peinture : une croix de bois face à la mer, au couchant',
        vrai: 'La tombe et sa place sont imaginées : on sait seulement que Louis est enterré à La Désirade.',
        bas: recitatif('<p>Il meurt en mai 1756, deux ans après la création de la paroisse.</p>'),
      },
      {
        taille: 'c3',
        calques: scenes.COMMANDANT,
        dit: 'Peinture : Jean Baptiste Robin, 50 ans, en habit de milice, l’épée au côté, devant les cases de Grande-Anse',
        vrai: `Son âge et son titre viennent des actes. L’habit à revers, le tricorne et l’épée sont ceux des miliciens de Guadeloupe à cette époque ; la couleur de ceux de La Désirade n’est pas connue. ${COULEUR} Le visage est imaginé.`,
        bas: recitatif(
          `<p>Son fils ${nom('robinJB18', 'Jean Baptiste')} est commandant de l’île en 1769. Son petit-fils ${nom('robinBe', 'Benjamin')} l’est à son tour, à sa mort en 1820.</p>`,
        ),
      },
    ],
    S.paroisse,
    S.arrivee,
    S.chef,
    S.marguillier,
    S.commandant,
    S.benjamin,
    S.milice,
    S.recensement,
    S.ile,
    S.cases,
  );

const exiles = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.EXILE,
        format: 16 / 9,
        dit: 'Peinture : trois jeunes exilés, de face, devant les cases des Galets, sous un ciel gris',
        vrai: `Les exilés avaient de 17 à 47 ans. Le terrain plat, les cases de bois et les jarres pour l’eau de pluie viennent de l’étude de B. et P. Rossignol ; la forme des cases est supposée. Le roi promettait un habit complet par an. Aucun des trois n’est une personne précise. ${LIEU}`,
        bas: recitatif(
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
    S.ile,
  );

const tropJeunes = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.CHAPELLE,
        format: 16 / 9,
        dit: 'Peinture : un curé barbu, en robe brune de capucin, son registre ouvert et sa plume à la main, devant la petite église blanche de l’île',
        vrai: `Les mariages et les âges viennent des registres, tenus par les curés. Celui-ci n’est pas un curé précis : son visage est imaginé. En Guadeloupe, c’étaient des religieux. La robe brune des capucins, présents dans les paroisses voisines, est la plus probable. ${EGLISE} ${LIEU}`,
        bas: recitatif(
          '<h3>Mariés à douze, treize et seize ans</h3><p>Le curé écrit les baptêmes et les mariages. Grâce aux registres, on sait que trois ancêtres de Stéphane se marient très tôt.</p>',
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
    S.carmes,
    S.ile,
  );

const troisSoeurs = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.SOEURS,
        format: 16 / 9,
        dit: 'Peinture : trois jeunes couples, de face, bras dessus bras dessous, dans une ruelle de La Désirade',
        vrai: `Les mariés ont de 19 à 26 ans. Les trois noces n’ont pas lieu le même jour : la scène les réunit. ${COULEUR} Les visages sont imaginés, et les habits suivent la mode française de 1835. ${LIEU}`,
        bas: recitatif(
          '<h3>Trois sœurs pour trois frères</h3><p>Entre 1834 et 1837, les trois sœurs Robin épousent trois frères Devarieux.</p>',
        ),
      },
    ],
    S.table1834,
    S.table1836,
    S.table1837,
    S.recensement,
    S.ile,
  );

const invisibles = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        calques: scenes.COTON,
        format: 16 / 9,
        dit: 'Peinture : trois mères esclaves et leurs quatre enfants, de face, devant un champ de coton et des cases',
        vrai: `Les prénoms et l’âge des enfants viennent des actes : 2, 7, 8 et 14 mois. L’âge des mères est estimé par David Quénéhervé. Elles vivent sur deux habitations : la scène les réunit. Les actes les disent « négresses ». Les visages sont imaginés, les toiles sont celles des esclaves de ce temps. ${LIEU} Les cases suivent les descriptions de l’Inrap.`,
        bas: recitatif(
          '<h3>Ceux que l’arbre ne montre pas</h3><p>Ces familles cultivent le coton, et elles possèdent des esclaves.</p>',
        ),
      },
      {
        haut: `<p>Le 29 août 1802, on inscrit au registre les enfants de femmes « appartenant » à ${nom('devPE', 'Étienne Devarieux')} et à ${nom('robinMM51', 'la veuve Favreau')}, fille de Jean Baptiste Robin.</p><p class="voix">Fanchonnette, Jean Pierre, Samson et Valentin.</p>`,
        bas: '<p>Leurs mères s’appellent Ressule, Marie Catherine et Marie Anne. L’arbre, lui, ne montre que les propriétaires.</p><p><button class="suite" data-chap="1848">Lire la suite en 1848</button></p>',
      },
    ],
    S.an10,
    S.an10suite,
    S.huit,
    S.robin,
    S.toiles,
    S.ile,
    S.cases,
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
  { calques: scenes.OUV, format: 16 / 9, derriere: 1 },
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
