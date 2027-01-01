// Chapitre « 1865 » : le choléra à La Désirade, et ceux qui restent.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { frere, insecables, nom, piste, sources } from './recit-outils.js';

const REGISTRE = 'https://www.geneanet.org/registres/view/363781';
const CUZENT = 'https://wellcomecollection.org/works/w5wv5bed/items?canvas=';
const ANOM =
  'https://archives.rediffusion.anom.ligeo-archives.com/iiif/pool2/anom-rediffusion/ETAT_CIVIL/ETAT_CIVIL/GUADELOUPE';

const S = {
  cuzent: { titre: 'G. Cuzent, Épidémie de la Guadeloupe, 1867, page 75', url: `${CUZENT}87` },
  lepreux: { titre: 'Cuzent, page 76', url: `${CUZENT}88` },
  maire: { titre: 'page 77', url: `${CUZENT}89` },
  tableau: { titre: 'tableau des morts, page 79', url: `${CUZENT}91` },
  evariste: { titre: 'actes n° 26 à 28', url: `${REGISTRE}/8` },
  leo: { titre: 'acte n° 32', url: `${REGISTRE}/9` },
  table1: { titre: 'table des décès de 1865, premier cahier', url: `${REGISTRE}/14` },
  table2: { titre: 'second cahier', url: `${REGISTRE}/108` },
  medard: { titre: 'décès de Médard', url: `${REGISTRE}/74` },
  zephir: { titre: 'de Jean Zéphir', url: `${REGISTRE}/78` },
  fayette: { titre: 'de Marie Joseph', url: `${REGISTRE}/83` },
  ghc: {
    titre: 'la famille Fayette (GHC n° 44)',
    url: 'https://www.ghcaraibe.org/bul/ghc044/p0706.html',
  },
  soulange: {
    titre: 'Soulange Tuder (D. Quénéhervé)',
    url: 'https://gw.geneanet.org/bretoncreole?lang=fr&n=tuder&p=marie+joseph+soulange',
  },
  stephanie: {
    titre: 'mariage de Stéphanie, 1876',
    url: 'https://www.geneanet.org/registres/view/362978/11',
  },
  narcilie: {
    titre: 'naissance de Marie Narcilie, 1884',
    url: 'https://www.geneanet.org/registres/view/360986/9',
  },
  noces: {
    titre: 'mariage de Michel Archange, 1889',
    url: `${ANOM}/1DPPC0991/FRANOM21_1DPPC0991_021.jpg/full/1500,/0/default.jpg`,
  },
  herveline: {
    titre: 'naissance d’Hervéline, 1893',
    url: `${ANOM}/1DPPC0991/FRANOM21_1DPPC0991_132.jpg/full/1500,/0/default.jpg`,
  },
};

const AVANT = 26;
/**
 * Actes de décès inscrits chaque semaine, comptés par leur numéro dans les deux tables de 1865.
 * Premier cahier : n° 26 à 51. Second cahier : n° 1 à 251, dont 249 (15 novembre), 250 (23 novembre)
 * et 251 (5 décembre), ajoutés en retard et comptés à leur date.
 * @returns {[string, number, string[]][]}
 */
const semaines = () => [
  [
    '18 au 24 nov.',
    34,
    [
      `${nom('jpou86', 'Jean Baptiste Poullin')}, le 20`,
      `${frere('isabelle-lorvelie-poullin-1831', 'Jean Baptiste dit Léo', 'Léo Poullin')}, son fils, le 20`,
      `${frere('gedeon', 'Marie Gabrielle', 'Marie Gabrielle Saint-Auret')}, sœur de Gédéon, le 23`,
    ],
  ],
  [
    '25 nov. au 1er déc.',
    38,
    [
      `${frere('willeb-saint-auret-1837', 'Jean Athanase', 'Jean Athanase Saint-Auret')}, frère de Willeb, le 25`,
    ],
  ],
  ['2 au 8 déc.', 60, []],
  [
    '9 au 15 déc.',
    35,
    [
      `${frere('sebastien', 'Michel Frédéric', 'Michel Frédéric Saint-Auret')}, frère de Sébastien, le 12`,
      `${nom('medard-robin-1836', 'Médard Robin')}, le 14`,
      `${frere('devMF84', 'Etienne Monvillier', 'Etienne Monvillier Devarieux')}, frère de Marie Françoise, le 14`,
    ],
  ],
  [
    '16 au 22 déc.',
    49,
    [
      `${nom('lezeauZ', 'Jean Zéphir Lezeau')}, le 16`,
      `${nom('fayetteMJ', 'Marie Joseph Fayette')}, le 18`,
    ],
  ],
  [
    '23 au 29 déc.',
    49,
    [
      `${frere('lezeauZ', 'Jean Charles', 'Jean Charles Lezeau')}, frère de Jean Zéphir, le 25`,
      `${frere('devMF84', 'Marie Elisabeth Geneviève', 'Marie Elisabeth Geneviève Devarieux')}, sœur de Marie Françoise, le 29`,
    ],
  ],
  ['30 et 31 déc.', 11, []],
];

/** Une barre par semaine, avec les proches qui meurent cette semaine-là. @param {ReturnType<typeof semaines>} liste */
function calendrier(liste) {
  const plus = Math.max(...liste.map(([, morts]) => morts));
  const rangee = (
    /** @type {string} */ quand,
    /** @type {number} */ morts,
    /** @type {string} */ suite,
    /** @type {string[]} */ gens,
  ) =>
    `<li><b>${quand}</b><span class="bar" aria-hidden="true"><i style="width:${((morts / plus) * 100).toFixed(2)}%"></i></span><span class="val"><b>${morts}</b> décès${suite}</span>${gens.length ? `<ul>${gens.map((g) => `<li>${g}</li>`).join('')}</ul>` : ''}</li>`;
  return `<figure class="sem"><ol>${rangee('Avant le 18 nov.', AVANT, ' en 46 semaines', [])}${liste
    .map(([quand, morts, gens], i) =>
      rangee(quand, morts, i === liste.length - 1 ? ' en deux jours' : '', gens),
    )
    .join('')}</ol></figure>`;
}

function ecrire() {
  const liste = semaines();
  const total = liste.reduce((somme, [, morts]) => somme + morts, 0);
  return insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1865</p>
  <h2><span class="lu">1865 : </span>La barque du 17 novembre</h2>
  <p>Une barque arrive de Pointe-à-Pitre au quartier du Souffleur, à La Désirade. Le choléra arrive avec elle. En moins de cinq mois, il tue 298 des 1 788 habitants de l’île : un sur six.</p>
</div>
<section>
  ${sources(S.cuzent, S.tableau)}
  <h3>Le Souffleur, 20 novembre</h3>
  <p>Le 18 novembre, à cinq heures du matin, Évariste Robert meurt au Souffleur. Il a 8 ans. Un voisin, Joseph Tuder, signe l’acte de décès.</p>
  <p>Deux jours plus tard, le quartier perd trois générations d’une même famille. À midi, ${nom('jpou86', 'Jean Baptiste Poullin')}, 78 ans. À trois heures, sa petite-fille Philomène, 5 ans. À dix heures du soir, le père de Philomène, ${frere('isabelle-lorvelie-poullin-1831', 'Jean Baptiste dit Léo')}, marin, 37 ans.</p>
  ${sources(S.evariste, S.leo)}
  <p>Gilbert Cuzent, pharmacien de la Marine, raconte la suite. Pris de panique, presque tous les habitants abandonnent les malades. Le 24 novembre, on trouve quinze morts dans les cases. Le maire, un gendarme et une religieuse, sœur Élise, les font enterrer.</p>
  ${sources(S.cuzent)}
</section>
<section class="large">
  <h3>Six semaines dans le registre</h3>
  <p>Du 1er janvier au 17 novembre, la mairie inscrit ${AVANT} décès. Du 18 novembre au 31 décembre, elle en inscrit ${total}. Dès le 24 novembre, il faut ouvrir un second cahier.</p>
  ${calendrier(liste)}
  <p class="cle">Sous les barres : quatre ancêtres de Stéphane, et sept frères et sœurs d’ancêtres. Touchez un nom : un frère ou une sœur s’ouvre dans la fiche de l’ancêtre. Les décès sont comptés d’après les tables du registre, toutes causes confondues.</p>
  ${sources(S.table1, S.table2)}
</section>
<section>
  <h3>Mi-décembre</h3>
  <p>${nom('medard-robin-1836', 'Médard Robin')} meurt le 14 décembre, à 29 ans. Il est au Souffleur, chez sa belle-mère, ${nom('osone-poullin-1813', 'Osone Poullin')}.</p>
  <p>Le 16, c’est le tour de ${nom('lezeauZ', 'Jean Zéphir Lezeau')}, marin, 56 ans. Ce jour-là, la mairie inscrit treize décès.</p>
  <p>Le 18, ${nom('fayetteMJ', 'Marie Joseph Fayette')}, la mère de Médard, meurt dans sa maison de Baie-Mahault. Elle a 54 ans. Elle a perdu son fils quatre jours plus tôt.</p>
  ${sources(S.medard, S.zephir, S.fayette)}
  ${piste(`<p>Aucun de ces actes ne dit la cause de la mort. Une étude attribue au choléra celle de Marie Joseph. Pour les trois autres ancêtres, il est très probable. Jean Baptiste, par exemple, meurt trois jours après l’arrivée de la maladie, dans le quartier où elle commence.</p>${sources(S.ghc)}`)}
  <p>À la léproserie de l’île, 26 malades sur 88 sont emportés. Le maire, Claude Philippe Pain, meurt à la fin de décembre.</p>
  ${sources(S.lepreux, S.maire)}
</section>
<section>
  <h3>Ceux qui restent</h3>
  <p>${nom('marie-joseph-soulange-tuder-1835', 'Soulange Tuder')}, la femme de Médard, est veuve à 30 ans. Elle a six enfants. Le dernier, ${frere('marie-joseph-robin-1857', 'François Olympe')}, a deux mois.</p>
  <p>${nom('lezeauS', 'Stéphanie Lezeau')}, la fille de Jean Zéphir, a 9 ans. Sa mère est morte en 1862 : la voilà orpheline. Quand elle se marie, à 19 ans, un conseil de famille doit donner son accord devant le juge de paix.</p>
  ${sources(S.soulange, S.stephanie)}
</section>
<section>
  <h3>Le bébé de 1865</h3>
  <p>Fin octobre 1884, au Souffleur, chez Soulange. Sa fille ${nom('marie-joseph-robin-1857', 'Marie Joseph')} met au monde ${nom('marie-narcilie-robin-1884', 'Marie Narcilie')}. Un marin de 19 ans, François Robin, va déclarer la naissance. C’est sans doute François Olympe, le bébé de 1865. Il meurt moins de deux ans plus tard, à 20 ans.</p>
  <p>Son frère ${nom('michel-archange-robin-1863', 'Michel Archange')} avait 2 ans à la mort de leur père. Marin lui aussi, il épouse ${nom('aimee-saint-auret-1870', 'Aimée Saint-Auret')} en 1889. Le maire de l’île est alors son oncle, ${frere('marie-joseph-soulange-tuder-1835', 'Joseph Tuder')}, qui porte le même nom que le voisin du 18 novembre 1865.</p>
  <p>En 1893, leur fille ${nom('herveline-robin-1893', 'Hervéline')} naît au bourg, pendant que Michel Archange est absent de l’île. C’est le grand-père, ${nom('willeb-saint-auret-1837', 'Willeb')}, marin, qui va la déclarer. Michel Archange meurt en 1899, à 36 ans.</p>
  <p>Soulange, elle, vit jusqu’en 1903. Ses petites-filles Marie Narcilie et Hervéline sont deux arrière-grands-mères de Stéphane : il descend donc deux fois de Soulange et de Médard.</p>
  ${sources(S.narcilie, S.noces, S.herveline, S.soulange)}
</section>`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1865 = { annee: '1865', titre: 'La barque du 17 novembre', ecrire };
