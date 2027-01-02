# Arbre de famille

Site statique : https://menervilles.github.io/arbre-famille/

- `index.html` : la structure de la page, sans dépendance, avec le style de base et de l'en-tête
- `style.css` : le reste de la mise en forme
- `js/` : le code, en modules JavaScript natifs (voir « Le code »)
- `famille.json` : les données, **le seul fichier à modifier** pour compléter l'arbre
- `arbre.json` : les mêmes données sans les histoires ni les sources, pour un affichage plus rapide. Fabriqué par `node alleger.mjs`, à relancer après chaque changement de `famille.json`. En cas d'oubli, la page utilise `famille.json`
- `version.json` : numéro de version et date de mise à jour. Fabriqué par `node version.mjs`, à lancer avant chaque publication
- `evenements.json` : les événements historiques montrés dans les frises (voir « La grande histoire »)
- `roboto-flex.woff2` : la police Roboto Flex (licence SIL OFL, voir `LICENCE-police.txt`)

## Une fiche

Chaque personne contient ses `parents`, le père puis la mère. Seul `nom` est obligatoire.

```json
{
  "nom": "Jeanne EXEMPLE",
  "sexe": "F",
  "naissance": "12/03/1850",
  "lieuNaissance": "Avoine",
  "deces": "1912",
  "lieuDeces": "Savigny",
  "metier": "couturière",
  "parents": []
}
```

| Champ | Rôle |
|---|---|
| `nom` | Prénoms puis NOM EN MAJUSCULES : la casse sert à séparer les deux |
| `usage` | Prénom utilisé au quotidien, s'il n'est pas le premier : c'est lui qui s'affiche dans l'éventail |
| `sexe` | `"M"` ou `"F"`, pour écrire « Né » ou « Née ». `"?"` si l'on ignore si c'est le père ou la mère |
| `naissance`, `deces` | Texte libre : `"12/03/1850"`, `"1850"`, `"vers 1850"` |
| `lieuNaissance`, `lieuDeces` | Texte libre. Sans lieu de naissance, la page affiche « lieu ? » |
| `metier` | Le métier, en minuscules. Plusieurs métiers : « cultivateur, puis maçon » |
| `mariages` | Liste de mariages : `{ "date": "…", "lieu": "…", "avec": "Prénom NOM" }`. Jamais avec une personne vivante |
| `note` | Une courte précision qui n’entre pas dans les autres champs |
| `sources` | Liste de `{ "type", "titre", "url" }`, affichée dans la fiche. Types : `acte`, `arbre`, `fichier`, `releve`, `memoire`, `avis`, `famille`, `registre`, `etude`. Le titre d’un acte nomme l’événement et sa date (« Acte de naissance de …, 12/03/1850 ») : la fiche en déduit ce qui est prouvé (`actesVus` dans `js/preuve.js`) |
| `portrait` | `{ "image", "legende", "credit", "url" }`, image dans `images/portraits/`, en 360 × 480. Jamais pour une personne vivante. L’image doit être libre de réutilisation, et `credit` porte la mention demandée par les archives. Une carte du combattant est recadrée sur la photo. Aussi pour un frère ou une sœur |
| `histoire` | Liste de `{ "titre", "texte", "liens": [{ "titre", "url" }] }`, affichée sous la fiche. Ajouter `"piste": true` si c'est une hypothèse. L'étoile s'affiche toute seule : vide pour une histoire, pleine à partir de deux |
| `id` et `voir` | Un ancêtre présent dans plusieurs branches est écrit une seule fois, avec un `id`. Ailleurs, `{ "voir": "cet-id" }` suffit |
| `fratrie` | Clé de ses frères et sœurs dans `fratries.json`. La personne doit avoir un `id` |
| `suite: true` | Ses parents sont connus de la source, mais pas affichés (9 générations au maximum) |
| `masque: true` | N'affiche que le nom. À mettre pour **toute personne vivante** |
| `inconnu: true` | Case en pointillés « ? », ajoutée à « Ce qu'il reste à trouver » |
| `hypothese` | `true`, ou un texte : case en pointillés, marquée comme à confirmer |

## Les frères et sœurs

`fratries.json` : une entrée par couple de parents, pour que deux frères qui sont tous les deux des ancêtres partagent la même liste. Les ancêtres concernés portent la même clé dans `fratrie`.

```json
"jean-exemple-anne-modele": {
  "pere": "Jean EXEMPLE",
  "mere": "Anne MODÈLE",
  "recherche": { "complete": false, "texte": "Registres lus de 1830 à 1852. Manque 1841." },
  "enfants": [
    { "voir": "id-de-l-ancetre" },
    { "nom": "Marie EXEMPLE", "sexe": "F", "naissance": "1831", "sources": [] },
    { "nom": "Louis EXEMPLE", "sexe": "M", "demi": { "par": "pere", "avec": "Rose AUTRE" }, "sources": [] }
  ]
}
```

- Un enfant a les mêmes champs qu'une fiche, sans `parents`. `sexe` et au moins une source sont obligatoires. La page les range par date de naissance.
- `demi` : `par` est le parent commun (`pere` ou `mere`), `avec` est l'autre parent.
- `recherche` : ce qui a été lu et ce qui manque. `complete: true` seulement si les registres ont été lus du mariage aux 48 ans environ de la mère, sans lacune.
- Vie privée : personne né il y a moins de 100 ans, sauf décès prouvé. Jamais de fratrie pour une personne vivante.

## Le code

Modules JavaScript natifs, chargés tels quels par le navigateur : ni librairie, ni étape de build. `js/main.js` est le point d'entrée.

| Module | Rôle |
|---|---|
| `main.js` | Démarrage : charge l'arbre, l'affiche, puis ajoute les histoires |
| `differe.js` | Charge plus tard ce qui ne sert pas au départ : carte, récit, recherche, aide, partage |
| `etat.js` | Ce qui est affiché en ce moment : famille, vue, personne choisie |
| `donnees.js`, `preuve.js` | Lecture des JSON, niveau de preuve |
| `personnes.js`, `couleurs.js`, `composants.js`, `dom.js`, `gestes.js` | Outils communs aux vues |
| `entete.js` | En-tête réduit à la rangée des vues, en descendant sur petit écran |
| `navigation.js` | Passer d'une famille, d'une vue ou d'une personne à l'autre |
| `adresse.js`, `partager.js` | Adresse de chaque fiche (`#stephane/reine-menerville`) et de chaque chapitre du récit (`#stephane-recit/1848`), bouton Retour, bouton Partager |
| `../apercus.mjs`, `../404.html` | Pages du dossier `p/`, pour qu’un lien partagé dans WhatsApp montre un nom, un résumé et une image, puis mène au site. Refaites par `node alleger.mjs`, jamais à la main. Rien pour les personnes vivantes. Une ancienne adresse passe par `404.html`. Images dans `images/apercus/`, faites par `python3 outils/apercus.py` |
| `lien.js` (et `lien.css`), `parente.js`, `parente-mots.js` | Fenêtre « Quel lien entre ces deux personnes ? » : la fenêtre, le calcul des ancêtres communs, et sa mise en mots. Adresse : `#stephane-lien/firmin-saint-auret/louise-saint-auret` |
| `hors-ligne.js`, `../sw.js`, `../fichiers.mjs` | Lecture sans connexion. `hors-ligne.js` garde le site sur l’appareil après la première visite, et les peintures du récit à la demande (bouton de la vue Liste). `sw.js` ne sert cette copie que sans connexion, ou si rien ne vient en 4 secondes. La liste des fichiers et leurs empreintes sont dans `fichiers.json`, refait par `node alleger.mjs` |
| `gedcom.js` | Export de la famille affichée au format GEDCOM 5.5.1, avec les conjoints, les sources et les histoires (bouton de la vue Liste) |
| `lieux.js` | Nom complet et département des lieux de `lieux.json` |
| `eventail.js`, `eventail-repere.js`, `eventail-textes.js`, `remonter-temps.js`, `decor.js` | Vue éventail |
| `arbre.js`, `liste.js` | Vues arbre et liste |
| `carte-acces.js`, `carte.js`, `carte-donnees.js`, `carte-dessin.js`, `carte-liste.js` | Vue carte |
| `recit-acces.js`, `recit.js`, `recit-outils.js`, `recit-vies.js`, `recit-cousins.js`, `recit-signatures.js`, `recit-peintures.js` (planches peintes), puis un module par chapitre (`recit-1664.js` (ses scènes sont dans `scenes-1664.js`), `recit-1739.js` (ses figures sont dans `recit-traversees.js`), `recit-1754.js`, `recit-1794.js`, `recit-1806.js`, `recit-1848.js`, `recit-1856.js`, `recit-1865.js`, `recit-1868.js`, `recit-1898.js` (sa carte est dans `recit-arrivees.js`), `recit-1917.js` (son graphique est dans `recit-guerre.js`), `recit-1944.js` (sa carte est dans `recit-train.js`)), à ajouter à la liste `CHAPITRES` de `recit.js` | Vue récit, avec son style dans `recit.css`, chargé à la demande. Les peintures sont dans `images/ANNÉE/`, faites par `outils/peintures/` |
| `fiche.js`, `panneau.js` | Fiche d'une personne, et panneau qui la porte |
| `vie.js`, `sources.js`, `fratrie.js` | Morceaux de la fiche : frise, preuves et sources, frères et sœurs |
| `epoque.js` | Événements historiques de la frise, chargés après l’arbre |
| `livret.js`, `livret-eventail.js` | Version à imprimer, ou à enregistrer en PDF, avec son style dans `livret.css` |
| `version.js` | Numéro de version et date de mise à jour |
| `recherche.js`, `aide.js`, `theme.js` | Recherche, aide, thème clair ou sombre |

Les types sont décrits en commentaires (JSDoc). Facultatif, avec Node :

```
npm run verifier
npm run formater
```

## La grande histoire

`evenements.json` : une liste d'événements, chacun avec `id`, `quoi`, `date` (texte affiché), `le` (jour qui sert aux calculs), `lieux` (écrits comme dans `famille.json`), `poids` (le plus fort passe devant), `sources`, et `guerre: true` si un homme en âge d'être soldat était peut-être ailleurs.

La page choisit toute seule qui l'a vécu, et en montre deux au plus par personne. Il faut que la personne soit en vie, et que la dernière date connue avant l'événement et la première après soient toutes les deux dans les `lieux` touchés. Rien pour les personnes vivantes. Un nouvel ancêtre reçoit donc ses événements sans rien faire de plus.

## La carte

- `lieux.json` : un lieu de `famille.json` y est relié à sa commune et à ses coordonnées. Pour un nouveau lieu, ajouter une ligne avec `nom`, `carte` (`france`, `guadeloupe`, `martinique` ou `monde`), `lon` et `lat`. Sans coordonnées, le lieu est cité dans la liste, sans point sur la carte. `court` : nom abrégé affiché sur la carte (facultatif).
- `carte.json` : les contours, générés depuis IGN Admin Express 2018 (Licence ouverte) et Natural Earth (domaine public). Ne pas modifier.

## Attention

Le dépôt est **public** : `masque` cache les dates à l'écran, mais pas dans le fichier.
Pour une personne vivante, n'écrire ni date ni lieu, et seulement le prénom et l'initiale.

## Tester en local

La page lit `famille.json` par `fetch`, qui ne marche pas en ouvrant le fichier directement :

```
npx serve
```

Contrôles automatiques (Python, `playwright` et Chrome) :

```
python3 tests/tout.py
```
