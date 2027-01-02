// Garde le site sur l'appareil, pour le lire sans connexion. C'est sw.js qui sert ensuite ces fichiers.
// Le site seul est gardé d'office, une fois la page au calme. Les peintures du récit, lourdes, se gardent avec un bouton.
import { $ } from './dom.js';

const SITE = 'site-';
const PEINTURES = 'peintures';
const ENSEMBLE = 6;

/** Liste des fichiers et de leurs empreintes, faite par fichiers.mjs. @typedef {{ empreinte: string, poids: number, site: Record<string, string>, peintures: Record<string, string> }} Fichiers */

/** @type {Fichiers} */
let fichiers;
let siteGarde = false;

/** Sur un forfait où l'on économise les données, rien n'est téléchargé sans demande. */
const econome = () => Boolean(/** @type {any} */ (navigator).connection?.saveData);

/** @param {ArrayBuffer} contenu */
async function empreinteDe(contenu) {
  const somme = await crypto.subtle.digest('SHA-256', contenu);
  return [...new Uint8Array(somme, 0, 8)].map((o) => o.toString(16).padStart(2, '0')).join('');
}

/** Télécharge un fichier et vérifie que c'est la bonne version, même juste après une publication. @param {string} nom @param {string} empreinte */
async function telecharger(nom, empreinte) {
  for (const cache of /** @type {RequestCache[]} */ (['default', 'reload'])) {
    const reponse = await fetch(nom, { cache });
    if (!reponse.ok) continue;
    const contenu = await reponse.arrayBuffer();
    if ((await empreinteDe(contenu)) !== empreinte) continue;
    const type = reponse.headers.get('content-type') ?? '';
    return new Response(contenu, { headers: { 'content-type': type } });
  }
  throw new Error(`Version inattendue : ${nom}`);
}

/**
 * Complète une copie. Ce qui est déjà là, ou dans une copie plus ancienne, n'est pas téléchargé de nouveau.
 * @param {Cache} cache @param {Record<string, string>} liste @param {(fait: number) => void} [avancer] de 0 à 1
 */
async function remplir(cache, liste, avancer = () => {}) {
  const reste = Object.entries(liste);
  const total = reste.length;
  let faits = 0;
  const suivre = async () => {
    for (let suite = reste.pop(); suite; suite = reste.pop()) {
      const [nom, empreinte] = suite;
      const cle = `${nom}?${empreinte}`;
      if (!(await cache.match(cle)))
        await cache.put(cle, (await caches.match(cle)) ?? (await telecharger(nom, empreinte)));
      faits += 1;
      avancer(faits / total);
    }
  };
  await Promise.all(Array.from({ length: ENSEMBLE }, suivre));
}

async function garderSite() {
  const nom = SITE + fichiers.empreinte;
  const cache = await caches.open(nom);
  await remplir(cache, fichiers.site);
  const version = await fetch('version.json', { cache: 'no-cache' });
  if (!version.ok) return;
  await cache.put('fichiers.json', new Response(JSON.stringify(fichiers)));
  await cache.put('version.json', new Response(await version.text())); // en dernier : la copie est complète
  for (const ancien of await caches.keys())
    if (ancien.startsWith(SITE) && ancien !== nom) await caches.delete(ancien);
  siteGarde = true;
}

/** @param {(fait: number) => void} [avancer] */
async function garderPeintures(avancer) {
  const cache = await caches.open(PEINTURES);
  await remplir(cache, fichiers.peintures, avancer);
  const voulues = new Set(
    Object.entries(fichiers.peintures).map(
      ([nom, e]) => new URL(`${nom}?${e}`, location.href).href,
    ),
  );
  for (const demande of await cache.keys())
    if (!voulues.has(demande.url)) await cache.delete(demande);
}

// ---------- Bouton de la vue Liste

/** @param {string} bouton @param {string} texte */
function ecrire(bouton, texte) {
  $('garder').textContent = bouton;
  $('garde').textContent = texte;
}

const poids = () => `${Math.round(fichiers.poids / 1e6)} Mo`;

/** @param {boolean} gardees */
function montrerEtat(gardees) {
  document.documentElement.classList.toggle('peintures', gardees);
  $('garder').dataset.fait = gardees ? 'oui' : '';
  if (gardees)
    ecrire(
      'Retirer les peintures gardées',
      'Tout le site se lit sans connexion sur cet appareil, même le récit.',
    );
  else
    ecrire(
      `Garder le récit sans connexion (${poids()})`,
      siteGarde
        ? 'Sans connexion, le site s’ouvre quand même sur cet appareil. Il ne manque que les peintures du récit.'
        : 'Pour lire tout le site sans connexion sur cet appareil, avec les peintures du récit.',
    );
}

function manquer() {
  montrerEtat(false);
  ecrire(
    'Continuer le téléchargement',
    'Il manque des peintures du récit. Vérifiez la connexion, puis touchez le bouton.',
  );
}

async function toucher() {
  const bouton = $('garder');
  bouton.disabled = true;
  try {
    if (bouton.dataset.fait) {
      await caches.delete(PEINTURES);
      montrerEtat(false);
      return;
    }
    await navigator.storage?.persist?.(); // demande au navigateur de ne pas effacer la copie tout seul
    await garderSite();
    await garderPeintures((fait) => {
      bouton.textContent = `Téléchargement, ${Math.floor(fait * 100)} %`;
    });
    montrerEtat(true);
  } catch {
    manquer();
  } finally {
    bouton.disabled = false;
  }
}

/** Mot à côté de la version, quand il n'y a pas de connexion. */
function direConnexion() {
  document.documentElement.classList.toggle('hors-ligne', !navigator.onLine);
}

/** Sans effet si le navigateur ne sait pas faire, comme en navigation privée sur certains. */
export async function initialiserHorsLigne() {
  if (!navigator.serviceWorker || !window.caches || !window.crypto?.subtle) return;
  addEventListener('online', direConnexion);
  addEventListener('offline', direConnexion);
  direConnexion();
  await navigator.serviceWorker.register('sw.js');
  const reponse = await fetch('fichiers.json', { cache: 'no-cache' });
  fichiers = await reponse.json();
  const voulues = await caches.has(PEINTURES);
  if (!econome()) await garderSite().catch(() => {}); // publication en cours : repris à la prochaine visite
  $('garder').addEventListener('click', toucher);
  montrerEtat(voulues);
  $('garder').hidden = false;
  $('garde').hidden = false;
  if (!voulues || econome()) return;
  try {
    await garderPeintures(); // celles qui ont été repeintes depuis, ou la fin d'un téléchargement interrompu
  } catch {
    manquer();
  }
}
