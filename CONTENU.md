# Les Pieds dans la Terre — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `producteurs.html` | Les producteurs |
| Fiche 1 | `ferme-du-grand-jardin.html` | — |
| Fiche 2 | `verger-des-cotes.html` | — |
| Présentation | `l-amap.html` | L’AMAP |
| Contact | `contact.html` | Contact et adhésion |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Les Pieds dans la Terre (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les producteurs · L’AMAP · Contact et adhésion · Mentions légales

**Pied de page**
- Les Pieds dans la Terre
- AMAP — Association pour le maintien d’une agriculture paysanne
- préau de l’école des Cerisiers, 5 rue des Griottiers, 25230 Seloncourt
- distribution chaque jeudi, 18 h – 19 h 30
- Courriel : amap@piedsdanslaterre.fr
- Téléphone : 03 53 01 00 66
- Liens : Les producteurs · L’AMAP · Contact et adhésion · Mentions légales
- © 2027 Les Pieds dans la Terre — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : AMAP · Seloncourt
- Titre : Vos légumes ont un visage. Et un prénom.
- Chapô : Une AMAP, c’est un engagement : vous payez votre panier à l’avance, le producteur vous garantit des produits frais, locaux et de saison. Chaque jeudi, on se retrouve pour la distribution.
- Bouton : Découvrir les producteurs
- Photo : `medias/accroche.jpg` — un panier de légumes de saison sur une table en bois.

**La liste**
- Titre : Nos producteurs
- Intro : Six fermes, toutes à moins de 20 km de Seloncourt. Vous choisissez les contrats qui vous conviennent.
- Trois cartes :
  - **La Ferme du Grand Jardin**
    - Étiquette : Légumes
    - Ligne 1 : Bavans · 10 km
    - Ligne 2 : Agriculture biologique
    - Photo : `medias/item-1-la-ferme-du-grand-jardin.jpg` — des rangs de légumes sous une serre
  - **Le Verger des Côtes**
    - Étiquette : Fruits
    - Ligne 1 : Hérimoncourt · 4 km
    - Ligne 2 : Agriculture biologique
    - Photo : `medias/item-2-le-verger-des-cotes.jpg` — des pommes sur une branche
  - **Les Poules de Mélanie**
    - Étiquette : Œufs
    - Ligne 1 : Abbévillers · 8 km
    - Ligne 2 : Plein air, sans label
    - Photo : `medias/item-3-les-poules-de-melanie.jpg` — des poules dans un pré
- Bouton : Les 6 producteurs

**L’AMAP, comment ça marche ?**
1. **Vous choisissez vos contrats** — Légumes, fruits, œufs, pain : un contrat par producteur, pour six mois.
2. **Vous payez à l’avance** — En un ou plusieurs chèques, encaissés chaque mois. Le producteur peut planter sereinement.
3. **Vous venez le jeudi** — De 18 h à 19 h 30, sous le préau. Vous repartez avec votre panier, et souvent une recette.

**Témoignage**
- Citation : « Depuis l’AMAP, je mange des panais, des topinambours et du chou kale. Il y a deux ans, je ne savais même pas que ça existait. »
- Auteur : Julien, adhérent depuis 2024

**Appel final**
- Titre : Rejoindre l’AMAP
- Texte : Les contrats de printemps démarrent en avril. Il reste des places pour le panier de légumes et le contrat d’œufs. Adhésion à l’association : 10 € par an.
- Bouton : Demander un contrat

## Les producteurs — `producteurs.html`

- Fil d’Ariane : Accueil  /  Les producteurs
- Titre : Nos producteurs
- Intro : Chaque ferme est visitée par l’association avant la signature des contrats. Les prix sont fixés ensemble, producteurs et adhérents, une fois par an.

**Les filtres** — légende : Filtrer les producteurs
- Produit ▾ : Tous · Légumes · Fruits · Œufs · Pain · Fromage · Miel
- Label ▾ : Tous · Agriculture biologique · Nature & Progrès · Sans label
- Bouton : Filtrer

- Compteur : 6 producteurs partenaires

**Les 6 cartes** (la maquette n’en montre que trois)
- **La Ferme du Grand Jardin**
  - Étiquette : Légumes
  - Ligne 1 : Bavans · 10 km
  - Ligne 2 : Agriculture biologique
  - Photo : `medias/item-1-la-ferme-du-grand-jardin.jpg` — des rangs de légumes sous une serre
- **Le Verger des Côtes**
  - Étiquette : Fruits
  - Ligne 1 : Hérimoncourt · 4 km
  - Ligne 2 : Agriculture biologique
  - Photo : `medias/item-2-le-verger-des-cotes.jpg` — des pommes sur une branche
- **Les Poules de Mélanie**
  - Étiquette : Œufs
  - Ligne 1 : Abbévillers · 8 km
  - Ligne 2 : Plein air, sans label
  - Photo : `medias/item-3-les-poules-de-melanie.jpg` — des poules dans un pré
- **Le Fournil de Joseph**
  - Étiquette : Pain
  - Ligne 1 : Seloncourt · 1 km
  - Ligne 2 : Farines biologiques
  - Photo : `medias/item-4-le-fournil-de-joseph.jpg` — des pains de campagne sur une planche
- **La Fromagerie des Prés-Hauts**
  - Étiquette : Fromage
  - Ligne 1 : Blamont · 12 km
  - Ligne 2 : Lait cru, sans label
  - Photo : `medias/item-5-la-fromagerie-des-pres-hauts.jpg` — des meules de fromage en cave
- **Le Rucher du Lomont**
  - Étiquette : Miel
  - Ligne 1 : Pont-de-Roide · 15 km
  - Ligne 2 : Nature & Progrès
  - Photo : `medias/item-6-le-rucher-du-lomont.jpg` — des pots de miel et un cadre de ruche

## Fiche 1 — `ferme-du-grand-jardin.html`

- Fil d’Ariane : Accueil  /  Les producteurs  /  La Ferme du Grand Jardin
- Étiquette : Légumes
- Titre : La Ferme du Grand Jardin
- Chapô : Sur trois hectares à Bavans, Amandine et Karim cultivent une quarantaine de légumes au fil de l’année, en agriculture biologique. Ils livrent l’AMAP depuis sa création.
- Photo : `medias/item-1-la-ferme-du-grand-jardin.jpg` — des rangs de légumes sous une serre
  - Légende : Les serres de la ferme, en plein mois de janvier.

**Infos pratiques**
- Produits : légumes de saison, une quarantaine de variétés
- Distance : 10 km de Seloncourt
- Livraison : chaque jeudi, toute l’année
- Label : agriculture biologique
- Panier : 18 € la semaine, 25 € le grand panier
- Bouton : Demander un contrat

**Au fil des saisons**
- Hiver : poireaux, choux, courges, carottes et panais
- Printemps : salades, radis, épinards, premières fèves
- Été : tomates, courgettes, haricots, poivrons
- Automne : potimarrons, céleris, betteraves, pommes de terre

**Visiter la ferme**

Une journée portes ouvertes par saison, et un chantier participatif chaque printemps pour planter les tomates. Les enfants sont les bienvenus.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — des mains qui récoltent des carottes
- Photo : `medias/fiche-1-galerie-2.jpg` — un panier de légumes à la distribution

**Un autre producteur ?**
- **Le Verger des Côtes**
  - Étiquette : Fruits
  - Ligne 1 : Hérimoncourt · 4 km
  - Ligne 2 : Agriculture biologique
  - Photo : `medias/item-2-le-verger-des-cotes.jpg` — des pommes sur une branche

## Fiche 2 — `verger-des-cotes.html`

- Fil d’Ariane : Accueil  /  Les producteurs  /  Le Verger des Côtes
- Étiquette : Fruits
- Titre : Le Verger des Côtes
- Chapô : Pommes, poires, cerises et mirabelles : Bernard entretient un verger de 400 arbres sur les côtes d’Hérimoncourt, dont des variétés anciennes qu’on ne trouve plus ailleurs.
- Photo : `medias/item-2-le-verger-des-cotes.jpg` — des pommes sur une branche
  - Légende : Le verger après la récolte d’automne.

**Infos pratiques**
- Produits : fruits de saison et jus de pomme
- Distance : 4 km de Seloncourt
- Livraison : un jeudi sur deux, de juin à mars
- Label : agriculture biologique
- Panier : 12 € la livraison
- Bouton : Demander un contrat

**Au fil des saisons**
- Été : cerises, puis mirabelles et quetsches
- Automne : pommes et poires, une vingtaine de variétés
- Hiver : pommes de garde et jus pressé à la ferme
- Printemps : pas de fruits, le verger est en fleurs

**Visiter la ferme**

Chaque automne, Bernard ouvre son verger pour une journée de cueillette et de pressage. Apportez vos bouteilles.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — des caisses de pommes dans une grange
- Photo : `medias/fiche-2-galerie-2.jpg` — un pressoir et du jus de pomme

**Un autre producteur ?**
- **La Ferme du Grand Jardin**
  - Étiquette : Légumes
  - Ligne 1 : Bavans · 10 km
  - Ligne 2 : Agriculture biologique
  - Photo : `medias/item-1-la-ferme-du-grand-jardin.jpg` — des rangs de légumes sous une serre

## L’AMAP — `l-amap.html`

- Fil d’Ariane : Accueil  /  L’AMAP
- Titre : L’AMAP
- Chapô : Créée en 2009, l’AMAP Les Pieds dans la Terre réunit 90 familles et six producteurs. Une association sans salarié, qui tient grâce à ses adhérents.
- Vidéo : Une distribution du jeudi — 1 min 15, sous-titrée (à trouver sur Pexels, recherche : « farmers market vegetables people »)

**Notre histoire**

Tout est parti d’une projection-débat sur les circuits courts, à la salle des fêtes de Seloncourt. À la sortie, une vingtaine de spectateurs ont décidé de créer une AMAP ; trois mois plus tard, la première distribution avait lieu sous le préau de l’école.

Depuis, l’AMAP a aidé deux jeunes maraîchers à s’installer, en signant leurs premiers contrats avant même la première récolte. C’est le principe : partager le risque avec ceux qui produisent.

**Citation**
- « Le jour où la grêle a tout détruit, les adhérents ne m’ont pas demandé de rembourser. Ils sont venus replanter. »
- — Amandine, maraîchère à la Ferme du Grand Jardin

**L’équipe**
- Odile Mougin — Présidente
- Samir Kaci — Coordinateur des contrats
- Léna Roy — Responsable des distributions

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- École des Cerisiers
- Collectif Circuits Courts 25
- Épicerie solidaire L’Escale
- Jardins partagés de la Combe

## Contact et adhésion — `contact.html`

- Fil d’Ariane : Accueil  /  Contact et adhésion
- Titre : Contact et adhésion
- Intro : Une question sur un contrat, une envie de visiter une ferme, de rejoindre l’équipe ? Écrivez-nous, ou passez un jeudi à la distribution.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Demander un contrat · Adhésion · Visiter une ferme · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- préau de l’école des Cerisiers, 5 rue des Griottiers, 25230 Seloncourt
- distribution chaque jeudi, 18 h – 19 h 30
- amap@piedsdanslaterre.fr
- 03 53 01 00 66
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Les Pieds dans la Terre, loi 1901, 5 rue des Griottiers, 25230 Seloncourt. Directrice de la publication : Odile Mougin.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à amap@piedsdanslaterre.fr.

**Crédits**

Site réalisé par [prénom et nom], étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
