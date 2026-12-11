# Point Portfolio — SAÉ 105 (Site AMAP « Les Pieds dans la Terre »)

## 1. Positionnement sur les apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
| :--- | :--- | :--- |
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | Fait seul | J'ai réussi à m'organiser seule entre VS Code, Figma et GitHub en fermant mes tickets grâce aux messages de commits (`closes #2`, `closes #3`). J'ai quand même eu du mal au début à bien me repérer entre mes fichiers et à comprendre la logique des maquettes avant de coder, ce qui m'a demandé pas mal d'allers-retours. |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | J'ai structuré mes pages comme `ferme-du-grand-jardin.html` avec les bonnes balises HTML (`header`, `nav`, `main`, `figure`, `figcaption`) et géré le responsive dans `style.css`. Cela m'a pris du temps de tout aligner proprement entre la version mobile et ordinateur sans casser la mise en page existante. J'ai dû solliciter l'IA afin qu'elle me corrige toutes mes erreurs |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | J'ai intégré les interactions dans `src/js/script.js` (le carrousel, le tableau des tarifs et la visionneuse d'images au clic). Comme le JavaScript reste difficile pour moi, j'ai eu besoin d'aide pour écrire la logique du code et comprendre comment cibler uniquement les bonnes photos de la page sans toucher au reste. |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait avec aide | J'ai mis le site en ligne sur Netlify (`neon-raindrop-625cdd.netlify.app`) et configuré le sous-domaine `les-pieds-dans-la-terre.nisic.fr` sur Infomaniak. Cette étape a été particulièrement compliquée à cause du blocage de mon nom de domaine chez Infomaniak et de la configuration DNS, j'ai donc dû être guidé pas à pas pour m'en sortir. |

---

## 2. Trace développée : Mise en place de la visionneuse d'images et déploiement du site

### Situation (quoi, quand, sur quelle page)
En fin de semaine, pour répondre à la demande du client (ticket `#3`), j'ai dû créer la maquette puis intégrer une visionneuse d'images sur les fiches producteurs (`ferme-du-grand-jardin.html` et `verger-des-cotes.html`), avant de mettre le site en ligne avec mon propre nom de domaine. L'objectif était de permettre d'agrandir les photos de la ferme au clic avec leur légende.

### Argumentation et analyse réflexive
J'ai rencontré plusieurs difficultés concrètes sur cette tâche. D'abord sur Figma, j'ai compris qu'il fallait dupliquer la page de *La Ferme du Grand Jardin* pour montrer l'état ouvert de la visionneuse sans écraser ma maquette normale, puis j'ai dû me faire aider pour la partie JavaScript dans `src/js/script.js` afin que la visionneuse s'ouvre uniquement sur les photos du producteur et non sur les autres images de la page. Enfin, la mise en ligne a été bloquée par une erreur d'enregistrement de mon profil sur Infomaniak et le paramétrage DNS vers Netlify. Si je devais le refaire autrement, je m'y prendrais beaucoup plus tôt sur la partie nom de domaine et j'essaierais de décortiquer le code JavaScript ligne par ligne au fur et à mesure pour gagner en autonomie.

### Composante essentielle illustrée
Cette trace illustre principalement la composante essentielle **« En assurant la qualité et la maintenabilité du code produit »** ainsi que **« En proposant une solution ergonomique et accessible »** de la compétence *Développer pour le web et les médias numériques*.