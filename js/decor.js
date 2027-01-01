// Décor de l'éventail : la Touraine pour Line, la Désirade pour Stéphane.
import { $ } from './dom.js';

/** Paysage au loin. @type {Record<string, string>} */
const LOINTAIN = {
  line: '<path fill="var(--far)" d="M0 150C150 70 300 90 460 150S800 210 930 130 1120 80 1200 120V300H0Z"/><path fill="var(--mid)" opacity=".55" d="M0 230C200 150 380 200 560 235S960 250 1200 180V300H0Z"/>',
  stephane:
    '<path fill="var(--far)" d="M0 205H1200V300H0Z"/><path transform="translate(-670 0)" fill="var(--mid)" d="M690 215C720 190 740 128 790 116L1090 100C1130 100 1150 150 1200 172V215Z"/><path transform="translate(-670 0)" fill="var(--ground)" opacity=".35" d="M690 215C760 196 900 178 1200 196V215Z"/>',
};
/** Rangs de vigne, qui partent tous du même point. */
const vignes = () =>
  Array.from({ length: 34 }, (_, i) => {
    const x = 600 + (i - 16.5) * 42;
    return `<path d="M${x} 80L${600 + (i - 16.5) * 88} 110" stroke="var(--mid)" stroke-width="4" opacity=".55"/>`;
  }).join('');
/** Rive, au premier plan. @type {Record<string, () => string>} */
const RIVE = {
  line: () =>
    '<path fill="var(--mid)" d="M0 0H1200V110H0Z"/><path fill="var(--water,#8ec6cf)" d="M0 10C260 2 420 14 640 9S1000 2 1200 9V96H0Z"/><path class="swell" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round" d="M90 30H190M250 58H330M470 24H540M620 64H740M820 34H890M960 60H1080M1110 26H1160M30 70H110M400 46H460M780 72H850"/><path fill="var(--ground)" d="M0 84C300 76 700 88 1200 79V110H0Z"/>' +
    vignes(),
  stephane: () =>
    '<path fill="var(--mid)" d="M0 0H1200V110H0Z"/><path fill="var(--far)" opacity=".7" d="M470 8H730L715 14H490ZM500 24H700L680 31H525ZM540 42H665L650 48H555Z"/><path class="swell" fill="var(--ground)" d="M-120 62C-80 46 -40 46 0 62V110H-120ZM1200 62C1240 46 1290 46 1320 62V110H1200ZM0 62C100 46 200 46 300 62S500 78 600 62 800 46 900 62 1100 78 1200 62V110H0Z"/>',
};
/** @type {Record<string, { cadre: string, dessin: string }>} */
const BATEAU = {
  line: {
    cadre: '0 0 146 88',
    dessin:
      '<g><path d="M74 5V72" stroke="#4a2a1c" stroke-width="3" stroke-linecap="round"/><path d="M74 7L20 71M74 7L132 66" stroke="#4a2a1c" stroke-width="1" fill="none"/><path d="M46 15H102C107 30 107 44 101 58Q74 65 47 58C53 44 52 30 46 15Z" fill="#fff4df"/><path d="M84 15H102C107 30 107 44 101 58Q93 61 84 61.500C89 45 89 30 84 15Z" fill="#ecd3ab"/><path d="M49 29.500Q77 33 105 29.500M50.500 44Q77 48 105 44" stroke="#d9b98a" stroke-width="1.300" fill="none"/><path d="M43 14H105" stroke="#4a2a1c" stroke-width="3" stroke-linecap="round"/><path d="M74 5L88 1.500V7.500Z" fill="#a32a56"/><path d="M22 60H43V72H22Z" fill="#e9c79a"/><path d="M19 61Q32 52 46 61Z" fill="#8a4a2c"/><path d="M29 64H35V69H29Z" fill="#4a2a1c"/><path d="M4 68L14 70H112C124 69 134 65 144 57C141 70 132 82 118 84H20C12 82 6 76 4 68Z" fill="#6b3a24"/><path d="M14 70H112C124 69 134 65 144 57L143 61C134 69 124 73.500 112 74.500H11L4 68Z" fill="#a9683f"/><path d="M8 72L0 86" stroke="#4a2a1c" stroke-width="3" stroke-linecap="round"/></g>',
  },
  stephane: {
    cadre: '0 0 80 60',
    dessin:
      '<g><path d="M34 4V46" stroke="var(--ink)" stroke-width="2.5"/><path d="M36 5L72 41H36Z" fill="#fff"/><path d="M32 12L12 41H32Z" fill="#ffd9c9"/><path d="M6 45H76C72 53 66 56 58 56H16C11 54 8 50 6 45Z" fill="var(--b)"/></g>',
  },
};
/** @param {string} haut @param {number} largeur @param {number} duree @param {number} depart */
const nuage = (haut, largeur, duree, depart) =>
  `<svg class="cloud" style="top:${haut};width:${largeur}px;animation-duration:${duree}s;animation-delay:${depart}s" viewBox="0 0 200 60"><path d="M20 58C2 58 2 34 24 34 26 14 56 8 68 24 82 2 122 4 126 28 146 18 166 30 162 42 186 38 192 58 176 58Z"/></svg>`;
/** @param {string} haut @param {number} depart @param {number} largeur */
const oiseau = (haut, depart, largeur) =>
  `<svg class="bird" style="top:${haut};width:${largeur}px;animation-delay:${depart}s" viewBox="0 0 40 16"><path d="M2 4C10 2 16 6 20 14 24 6 30 2 38 4"/></svg>`;
/** @type {Record<string, () => string>} */
const OISEAUX = {
  line: () => oiseau('30%', -6, 26) + oiseau('33%', -7.2, 20) + oiseau('28%', -8, 18),
  stephane: () => oiseau('36%', -12, 24) + oiseau('39%', -13.4, 18),
};

/** @param {string} famille */
export function dessinerDecor(famille) {
  $('far').innerHTML = LOINTAIN[famille];
  $('boat').innerHTML = BATEAU[famille].dessin;
  $('boat').setAttribute('viewBox', BATEAU[famille].cadre);
  $('sky').innerHTML =
    nuage('24%', 190, 95, -30) + nuage('40%', 130, 120, -85) + OISEAUX[famille]();
  $('near').innerHTML = RIVE[famille]();
}

/** Bouton qui arrête ou relance les animations du décor. */
export function initialiserDecor() {
  const bouton = $('stop');
  bouton.addEventListener('click', () => {
    const arret = bouton.classList.toggle('x');
    bouton.textContent = arret
      ? 'Relancer les animations du décor'
      : 'Arrêter les animations du décor';
    for (const e of document.querySelectorAll('.rays,#sky,.shore'))
      e.classList.toggle('still', arret);
  });
}
