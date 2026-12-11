# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
J'ai travaillé à partir des maquettes Figma fournies pour l'AMAP *Les Pieds dans la Terre* (versions mobile et ordinateur). La principale difficulté a été de compléter les états manquants demandés par le client, notamment le tableau tarifaire et la visionneuse d'images : au début, je risquais d'écraser la page de base, j'ai donc appris à dupliquer la frame (`copie ferme-du-grand-jardin`) pour prototyper la modale ouverte proprement avant de coder.

## Le HTML
J'ai structuré chaque page (`index.html`, les fiches producteurs, `l-amap.html`, `contact.html`, `mentions-legales.html` et `404.html`) avec des balises sémantiques (`header`, `nav`, `main`, `section`, `figure`, `figcaption`, `aside`). Ce n'était pas toujours évident de garder exactement la même structure d'en-tête, de logo et de navigation sur toutes les pages sans oublier de lien cassé, surtout lors de l'ajout de la page d'erreur 404.

## Le CSS
J'ai utilisé une approche mobile-first dans `style.css` en gérant le passage vers la tablette et l'ordinateur via une media query à `768px`. J'ai rencontré plusieurs difficultés d'alignement entre le mobile et le desktop (notamment sur la grille de galerie, le tableau des paniers et le positionnement fixe de la visionneuse par-dessus le reste de la page), ce qui m'a appris à mieux organiser mon fichier par sections commentées.

## Le défi de ma charte
Le défi principal a été de respecter l'identité visuelle naturelle et chaleureuse de l'AMAP (fond beige clair, vert forêt, typographies douces et photos cadrées en arche) sur les nouveaux éléments ajoutés en cours de semaine. Il a fallu adapter le tableau des prix et les boutons ronds de la visionneuse pour qu'ils s'intègrent sans casser l'ambiance graphique du reste du site.

## L’accessibilité
J'ai veillé à renseigner les attributs `alt` sur toutes les photos des producteurs et des produits, à utiliser des labels clairs (`aria-label`) sur les menus et les boutons de navigation du carrousel et de la visionneuse, ainsi qu'à permettre la fermeture de la visionneuse au clavier avec la touche `Échap` et le défilement avec les flèches. J'ai retenu qu'un site joli visuellement doit aussi rester utilisable sans souris et lisible avec de bons contrastes.

## Le poids des pages
J'ai fait attention à utiliser des images légères au format `.webp` dans `assets/medias/` et j'ai dû compresser une vidéo trop lourde avant de l'intégrer pour éviter que la page ne mette trop de temps à charger. J'ai compris l'importance d'optimiser les médias dès le départ, surtout pour une consultation sur smartphone.

## Le JavaScript
C'est la partie qui m'a demandé le plus d'efforts et d'aide. J'ai regroupé les fonctionnalités dans `src/js/script.js` (le carrousel des producteurs, le tableau des tarifs et la visionneuse d'images au clic). Ma principale difficulté a été de cibler uniquement les photos des fiches producteurs sans déclencher la visionneuse sur les autres images de la page, tout en récupérant automatiquement la légende `<figcaption>` associée.

## L’IA
J'ai utilisé l'IA de Figma pour m'aider à générer les maquettes du tableau et de la visionneuse (en lui indiquant précisément quel calque photo utiliser), ainsi qu'un assistant IA pour débloquer mes erreurs en JavaScript, structurer mon CSS et résoudre mes problèmes de configuration DNS entre Infomaniak et Netlify. J'ai retenu que l'IA fait gagner du temps sur les blocages techniques, mais qu'il faut toujours vérifier et adapter ce qu'elle propose pour que cela corresponde exactement au projet.