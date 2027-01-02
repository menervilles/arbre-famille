// Vue éventail : dessin des cases, zoom et légende. Les noms sont écrits par eventail-textes.js.
import { TRACE_ETOILE } from './composants.js';
import { compterParLieu, couleurBranche, couleurLieu } from './couleurs.js';
import { $, animer, esc, pageFixe, pluriel, sansAnimation } from './dom.js';
import { lignee, personnesAffichees, profondeur, racine } from './donnees.js';
import { etat } from './etat.js';
import {
  borner,
  cadreVisible,
  degres,
  dessin,
  estTelephone,
  point,
  pointZoome,
  radians,
  zoom,
  zoomDeDepart,
  zoomerAutour,
  zoomMaxi,
} from './eventail-repere.js';
import { ecrireTextes, oublierLargeurs } from './eventail-textes.js';
import { forceMolette, moletteZoome, suivreGestes } from './gestes.js';
import { estATrouver } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {import('./eventail-repere.js').Zoom} Zoom */

// ---------- Dessin

/**
 * Dessine l'éventail de la famille affichée.
 * @param {'lit' | 'unfold' | 'play'} [animation] lignée qui s'allume, éventail qui s'ouvre, ou générations une à une
 */
export function dessinerEventail(animation = 'lit') {
  calculerDimensions();
  const liste = personnesAffichees();
  const surLignee = lignee();
  /** @type {string[]} */
  const cases = [];
  const dessiner = (
    /** @type {Personne} */ p,
    /** @type {number} */ t0,
    /** @type {number} */ t1,
  ) => {
    cases.push(dessinerCase(p, t0, t1, surLignee));
    let debut = t0;
    for (const parent of p.parents) {
      const fin = debut - (t0 - t1) * partDe(parent, p);
      dessiner(parent, debut, fin);
      debut = fin;
    }
  };
  dessiner(racine(), 180, 0);

  const svg = $('fan');
  const largeur = 2 * dessin.rayon + 20;
  const hauteur = dessin.rayon + 10;
  svg.setAttribute('width', largeur);
  svg.setAttribute('height', hauteur);
  svg.setAttribute('viewBox', `0 0 ${largeur} ${hauteur}`);
  svg.setAttribute('class', '');
  svg.innerHTML = `<defs id="arcs"></defs><g id="ez"><g class="${animation === 'lit' ? 'lit' : ''}">${cases.join('')}</g></g>`;
  for (const p of liste) p.texte = p.etoile = null;
  for (const texte of svg.querySelectorAll('[data-t]')) liste[texte.dataset.t].texte = texte;
  for (const etoile of svg.querySelectorAll('[data-e]')) liste[etoile.dataset.e].etoile = etoile;

  Object.assign(zoom, borner(zoom.k ? zoom : zoomDeDepart()));
  appliquerZoom();
  conseillerZoom();
  // Le navigateur doit avoir vu l'éventail sans classe pour jouer l'animation
  void svg.getBoundingClientRect();
  const attenue = etat.choisie.generation && animation !== 'play' ? ' dim' : '';
  svg.setAttribute('class', (animation === 'lit' ? '' : animation) + attenue);
}

function calculerDimensions() {
  const largeur = $('vue').clientWidth;
  const moitie = largeur / 2 - 20;
  const generations = profondeur();
  let maxi = 300;
  if (largeur >= 600) {
    maxi = pageFixe.matches
      ? Math.max(220, $('fan').parentElement.clientHeight - 92)
      : Math.max(300, Math.min(innerHeight - 290, 820));
  }
  const rayon = Math.min(moitie, maxi);
  const centre = (rayon / (generations + 1)) * (generations > 8 ? 1.7 : 1.12);
  const anneau = (rayon - centre) / generations;
  Object.assign(dessin, { rayon, centre, anneau, cx: rayon + 10, cy: rayon + 10 });
}

/** Part de l'arc d'une personne qui revient à un de ses parents. @param {Personne} parent @param {Personne} p */
export function partDe(parent, p) {
  const part = parent.largeur / p.largeur;
  if (p.generation >= 5 || p.parents.length !== 2) return part;
  // Près du centre, une petite branche garde assez de place pour son nom
  const mini = p.generation < 3 ? 0.15 : p.generation < 4 ? 0.12 : 0.45;
  return Math.min(1 - mini, Math.max(mini, part));
}

/** Longueur d'une case, au milieu de l'anneau. @param {Personne} p */
const longueurCase = ({ secteur: { r0, r1, t0, t1 } }) => (radians(t0 - t1) * (r0 + r1)) / 2;

/** @param {Personne} p @param {number} t0 @param {number} t1 @param {Set<Personne>} surLignee */
function dessinerCase(p, t0, t1, surLignee) {
  const { centre, anneau, cx, cy } = dessin;
  const { generation, incertaine, histoires } = p;
  const r0 = generation ? centre + (generation - 1) * anneau : 0;
  const r1 = generation ? r0 + anneau : centre;
  p.secteur = { r0, r1, t0, t1 };
  if (generation) dessin.caseMini = Math.min(dessin.caseMini, longueurCase(p));
  else dessin.caseMini = Infinity;

  const milieu = (t0 + t1) / 2;
  const longueur = radians(t0 - t1) * (generation ? (r0 + r1) / 2 : centre * 0.42);
  const coin = incertaine ? 0 : Math.min(9, anneau * 0.13, longueur * 0.26);
  const trace = traceCase(p, coin + Math.min(2, longueur * 0.09));
  const couleur =
    generation && etat.parLieu ? couleurLieu(p) : generation ? couleurBranche(p) : 'var(--ground)';
  const allumee = surLignee.has(p);
  const estParent = p.enfant === etat.choisie && etat.choisie.generation > 0;
  const ecart = generation ? 7 : 0; // la case s'écarte un peu au survol
  const style = [
    `--n:${generation}`,
    `--k:${((180 - milieu) / 180).toFixed(2)}`,
    `--dx:${(Math.cos(radians(milieu)) * ecart).toFixed(1)}px`,
    `--dy:${(-Math.sin(radians(milieu)) * ecart).toFixed(1)}px`,
    `--was:${incertaine ? '#fff' : couleur}`,
    `transform-origin:${cx}px ${cy}px`,
  ].join(';');
  const classeIncertaine = incertaine ? `u${longueur < 22 ? ' tf' : ''}` : '';
  const halo =
    estParent && !incertaine
      ? `<path class="halo" style="--f:var(--sun);" data-l="${(coin * 2).toFixed(2)}" d="${trace}"/>`
      : '';
  const remplissage = incertaine
    ? ''
    : `style="--f:${couleur};stroke-width:${(coin * 2).toFixed(1)}"`;
  const nom = esc(p.nom);
  const aLire = histoires ? `, ${histoires} histoire${pluriel(histoires)}` : '';
  const etoile = histoires
    ? `<path class="et${histoires > 1 ? ' pl' : ''}${allumee ? ' sur' : ''}" data-e="${p.id}" d="${TRACE_ETOILE}"/>`
    : '';
  return `<g data-g class="${estParent ? 'par' : ''}" style="${style}">${halo}<path data-id="${p.id}" tabindex="${p === etat.choisie ? 0 : -1}" role="button" aria-label="${nom}${aLire}" class="${allumee ? 'on' : classeIncertaine}" ${remplissage} d="${trace}"><title>${nom}</title></path><text data-t="${p.id}" class="${allumee || incertaine ? 'dk' : ''}"></text>${etoile}</g>`;
}

/** Contour d'une case, réduit de tous les côtés pour laisser la place aux coins arrondis. @param {Personne} p @param {number} marge */
function traceCase({ generation, secteur: { r0, r1, t0, t1 } }, marge) {
  const en = (/** @type {number} */ rayon, /** @type {number} */ angle) => {
    const { x, y } = point(rayon, radians(angle));
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  const retrait = (/** @type {number} */ rayon) => degres(Math.asin(Math.min(1, marge / rayon)));
  const dehors = r1 - marge;
  if (!generation) {
    return `M${en(dehors, 180)}A${dehors} ${dehors} 0 0 1 ${en(dehors, 0)}Z`;
  }
  const dedans = r0 + marge;
  const a = retrait(dehors);
  const b = retrait(dedans);
  return `M${en(dehors, t0 - a)}A${dehors} ${dehors} 0 0 1 ${en(dehors, t1 + a)}L${en(dedans, t1 + b)}A${dedans} ${dedans} 0 0 0 ${en(dedans, t0 - b)}Z`;
}

/** Nom des générations, écrit sous chaque anneau, des deux côtés. */
function nommerAnneaux() {
  const svg = $('gl');
  const { cx, cy, centre, anneau } = dessin;
  if (pointZoome(0, 0).y > cy + 3) {
    svg.innerHTML = '';
    return;
  }
  const cadre = cadreVisible();
  const decalage = $('fan').getBoundingClientRect().left - svg.getBoundingClientRect().left;
  const largeur = anneau * zoom.k;
  const etroit = largeur < 34;
  const taille = etroit ? 11 : Math.max(10, Math.min(13, largeur / 5.6));
  let textes = '';
  // Anneaux étroits : un numéro sur deux
  for (let n = etroit ? 2 : 1; n <= profondeur(); n += etroit ? 2 : 1) {
    const lignes = etroit ? [`${n}e`] : lignesAnneau(n, largeur);
    for (const cote of [-1, 1]) {
      const x = zoom.x + zoom.k * (cx + cote * (centre + (n - 0.5) * anneau));
      if (x - largeur / 2 < cadre.gauche || x + largeur / 2 > cadre.droite) continue;
      textes += lignes
        .map((ligne, i) => {
          const y = etroit ? '16' : (taille + 3 + i * taille * 1.05).toFixed(1);
          return `<text x="${(x + decalage).toFixed(1)}" y="${y}" font-size="${etroit ? taille : taille.toFixed(1)}">${ligne}</text>`;
        })
        .join('');
    }
  }
  svg.innerHTML = textes;
}

/** @param {number} n @param {number} largeur */
function lignesAnneau(n, largeur) {
  if (n === 1) return ['Parents'];
  if (n === 2) return ['Grands-', 'parents'];
  if (n === 3 && largeur >= 62) return ['Arr.-grands-', 'parents'];
  return [`${n}e`, 'génér.'];
}

/** Légende des lieux, sous l'éventail. */
export function afficherLegende() {
  $('leg').innerHTML = etat.parLieu
    ? compterParLieu(personnesAffichees())
        .map(
          ({ couleur, nom, nombre }) =>
            `<span><i style="background:${couleur}"></i>${nom} (${nombre})</span>`,
        )
        .join('')
    : '';
}

function conseillerZoom() {
  const generations = profondeur();
  $('bord').hidden = generations <= 8;
  $('bord').textContent =
    `Dézoomez pour voir les ${generations} générations d’un coup, zoomez pour lire les noms.`;
}

// ---------- Zoom

let image = 0; // animation en cours
let attenteTextes = 0;
/** Zoom vers lequel l'éventail se dirige. @type {Zoom | undefined} */
let cible;

/** Le prochain dessin se cadrera comme au premier affichage. */
export function oublierZoom() {
  zoom.k = 0;
}

/** Montre tout l'éventail, sans attendre le prochain dessin. */
export const dezoomer = () => Object.assign(zoom, { k: 1, x: 0, y: 0 });

export const revenirAuDepart = () => glisser(zoomDeDepart());

function appliquerZoom(avecTextes = true) {
  nommerAnneaux();
  const groupe = $('ez');
  for (const halo of groupe.querySelectorAll('.halo')) {
    halo.style.strokeWidth = Number(halo.dataset.l) + 6 / zoom.k;
  }
  groupe.setAttribute(
    'transform',
    `translate(${zoom.x.toFixed(2)} ${zoom.y.toFixed(2)}) scale(${zoom.k.toFixed(4)})`,
  );
  if (avecTextes) ecrireTextes();
  $('em').disabled = zoom.k < 1.01;
  $('ep').disabled = zoom.k > zoomMaxi() * 0.99;
}

/**
 * Suit un geste. Sur téléphone, les noms suivent le zoom et ne sont recalculés qu'une fois le geste ralenti.
 * @param {Zoom} demande
 */
function suivre(demande) {
  cancelAnimationFrame(image);
  cible = borner(demande);
  Object.assign(zoom, cible);
  image = requestAnimationFrame(() => appliquerZoom(!estTelephone()));
  if (!estTelephone()) return;
  clearTimeout(attenteTextes);
  attenteTextes = setTimeout(ecrireTextes, 90);
}

/** Va en douceur jusqu'à un autre zoom. @param {Zoom} demande */
function glisser(demande) {
  const depart = { ...zoom };
  const arrivee = borner(demande);
  cible = arrivee;
  cancelAnimationFrame(image);
  if (sansAnimation()) {
    Object.assign(zoom, arrivee);
    appliquerZoom();
    return;
  }
  animer(
    650,
    (avancee, fini) => {
      for (const c of /** @type {const} */ (['k', 'x', 'y'])) {
        zoom[c] = depart[c] + (arrivee[c] - depart[c]) * avancee;
      }
      appliquerZoom(fini);
    },
    (demandee) => (image = demandee),
  );
}

/** Cadre la personne avec ses parents et son enfant, sans bouger si tout est déjà lisible. @param {Personne} p */
export function viser(p) {
  if (!p.generation) {
    revenirAuDepart();
    return;
  }
  const famille = [p, ...p.parents];
  const points = [...famille.flatMap((m) => contour(m)), ...contour(p.enfant, p)];
  const x0 = Math.min(...points.map(({ x }) => x));
  const x1 = Math.max(...points.map(({ x }) => x));
  const y0 = Math.min(...points.map(({ y }) => y));
  const y1 = Math.max(...points.map(({ y }) => y));

  const { cy, anneau } = dessin;
  const { gauche, droite, haut } = cadreVisible();
  const estVisible =
    gauche + 8 <= zoom.x + zoom.k * x0 &&
    zoom.x + zoom.k * x1 <= droite - 8 &&
    haut <= zoom.y + zoom.k * y0 &&
    zoom.y + zoom.k * y1 <= cy + 2;
  if (estVisible && famille.every((m) => estATrouver(m) || m.texte?.textContent)) return;

  // Assez grand pour lire les noms, sans sortir du cadre
  const nommes = famille.filter((m) => !estATrouver(m));
  const lisible = estTelephone() ? 20 / Math.min(...nommes.map(longueurCase)) : 0;
  const tientDans = Math.min((droite - gauche - 32) / (x1 - x0), (cy - haut - 8) / (y1 - y0));
  const k = Math.min(
    zoomMaxi(),
    Math.max(1, Math.min(tientDans, Math.max(zoom.k, 62 / anneau, lisible))),
  );
  glisser({
    k,
    x: (gauche + droite) / 2 - (k * (x0 + x1)) / 2,
    y: (haut + cy) / 2 - (k * (y0 + y1)) / 2,
  });
}

/**
 * Points du bord d'une case. Pour un enfant, seulement le milieu, en face de son parent.
 * @param {Personne} p
 * @param {Personne} [enFaceDe]
 */
function contour({ secteur: { r0, r1, t0, t1 } }, enFaceDe) {
  const angles = Array.from({ length: 9 }, (_, i) => radians(t0 + ((t1 - t0) * i) / 8));
  if (!enFaceDe) return angles.flatMap((a) => [point(r0, a), point(r1, a)]);
  const { secteur } = enFaceDe;
  return angles
    .filter((a) => degres(a) <= secteur.t0 && degres(a) >= secteur.t1)
    .map((a) => point((r0 + r1) / 2, a));
}

/** Bas d'une case dans la fenêtre, une fois le zoom terminé. @param {Personne} p */
export function basDeLaCase({ secteur: { r0, t0, t1 } }) {
  const arrivee = cible && image ? cible : zoom;
  const haut = $('fan').getBoundingClientRect().top;
  const ordonnees = Array.from(
    { length: 7 },
    (_, i) => pointZoome(r0, radians(t0 + ((t1 - t0) * i) / 6), arrivee).y,
  );
  return haut + Math.max(...ordonnees);
}

// ---------- Gestes et boutons

export function initialiserEventail() {
  brancherGestes($('fan').parentElement);

  const zoomerAuCentre = (/** @type {number} */ facteur) => {
    const { gauche, droite, haut } = cadreVisible();
    const y = etat.choisie.generation ? (haut + dessin.cy) / 2 : dessin.cy;
    glisser(zoomerAutour(facteur, (gauche + droite) / 2, y));
  };
  $('ep').addEventListener('click', () => zoomerAuCentre(1.6));
  $('em').addEventListener('click', () => zoomerAuCentre(1 / 1.6));

  // Largeurs de texte mesurées avant l'arrivée de la police : on recommence avec la bonne
  document.fonts?.ready.then(() => {
    oublierLargeurs();
    if (estTelephone() && etat.vue === 'fan' && zoom.k) appliquerZoom();
  });
}

/** @param {HTMLElement} scene */
function brancherGestes(scene) {
  /** Doigts posés, ou souris enfoncée. @type {Map<number, { x: number, y: number }>} */
  const pointeurs = new Map();
  let depart = { zoom: { ...zoom }, points: [...pointeurs.values()] };
  let aBouge = false;

  const position = (/** @type {{ clientX: number, clientY: number }} */ e) => {
    const { left, top } = $('fan').getBoundingClientRect();
    return { x: e.clientX - left, y: e.clientY - top };
  };
  const commencer = () => {
    depart = { zoom: { ...zoom }, points: [...pointeurs.values()] };
  };
  const toucher = () => {
    if (!pointeurs.size) aBouge = false;
  };
  const poser = (/** @type {any} */ e) => {
    if (e.button || e.target?.closest('.zz')) return;
    toucher();
    pointeurs.set(e.pointerId, position(e));
    commencer();
  };
  const bouger = (/** @type {any} */ e) => {
    if (!pointeurs.has(e.pointerId)) return;
    pointeurs.set(e.pointerId, position(e));
    const [a, b] = pointeurs.values();
    const [a0, b0] = depart.points;
    if (pointeurs.size === 1) {
      const dx = a.x - a0.x;
      const dy = a.y - a0.y;
      if ((!aBouge && Math.hypot(dx, dy) < 7) || zoom.k < 1.01) return;
      if (!aBouge) {
        aBouge = true;
        scene.setPointerCapture(e.pointerId);
        scene.classList.add('tire');
      }
      suivre({ k: depart.zoom.k, x: depart.zoom.x + dx, y: depart.zoom.y + dy });
    } else if (pointeurs.size === 2 && depart.points.length === 2) {
      aBouge = true;
      const ecart = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const ecart0 = Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1;
      const x0 = (a0.x + b0.x) / 2;
      const y0 = (a0.y + b0.y) / 2;
      const z = zoomerAutour(ecart / ecart0, x0, y0, depart.zoom);
      suivre({ k: z.k, x: z.x + (a.x + b.x) / 2 - x0, y: z.y + (a.y + b.y) / 2 - y0 });
    }
  };
  const lever = (/** @type {any} */ e) => {
    if (!pointeurs.delete(e.pointerId)) return;
    if (pointeurs.size) commencer();
    else scene.classList.remove('tire');
  };

  suivreGestes(scene, scene, { toucher, poser, bouger, lever }, () => zoom.k > 1.01);
  scene.addEventListener(
    'wheel',
    (e) => {
      if (!moletteZoome(e, scene)) return;
      const facteur = Math.exp(-forceMolette(e));
      if (facteur < 1 && zoom.k < 1.01) return;
      const { x, y } = position(e);
      suivre(zoomerAutour(facteur, x, y));
    },
    { passive: false },
  );
  // Relâcher la souris après un déplacement n'ouvre pas de fiche
  scene.addEventListener(
    'click',
    (e) => {
      if (!aBouge) return;
      aBouge = false;
      e.stopPropagation();
    },
    true,
  );
}
