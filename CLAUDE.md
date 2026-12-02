# UNIK — contexte du projet

Site web d'un projet scolaire : un stand mode (défilés, animations, créateurs). Il présente les évènements à venir ET passés (archives). Il contient aussi le portfolio noté de l'année du projet.
Public : visiteurs, créateurs et mannequins à recruter, partenaires, école.
Équipe technique : 2 personnes qui travaillent en parallèle. Le propriétaire du dépôt débute en code : explique simplement, sans jargon inutile.

## Choix techniques (décidés, ne pas les remettre en cause)
- HTML / CSS / JS pur. Pas de framework, pas de bundler.
- Le contenu n'est jamais écrit en dur dans les pages : il vit dans `js/data/` (`events.js`, `creators.js`, et plus tard `timeline.js`, `team.js`, `editions.js`, `stats.js`). Ajouter un contenu = ajouter un bloc de données.
- Un évènement passe tout seul de « À venir » à « Archives » selon sa date. Ne pas gérer ça à la main.
- Le site doit marcher en ouvrant `index.html` directement, sans serveur. Donc pas de `fetch` sur des fichiers JSON locaux.
- Mobile d'abord, accessible (contrastes, texte alternatif sur les images, navigation au clavier).
- Hébergement prévu : GitHub Pages.

## Structure du site
Voir `docs/arborescence.md` (v1, en cours de validation). Un seul site, deux zones : Vitrine et « Le projet » (portfolio). Ne pas créer de pages hors de cette liste sans demander.
Les wireframes et maquettes viennent des designers digitaux : ne pas inventer un design qui les contredit. En attendant, applique la charte ci-dessous.

## Charte graphique 2027 (obligatoire)
Source : `UNIK Charte.pdf` (charte 2027). Elle remplace l'ancienne charte.
Couleurs :
- Noir `#000000` (le fond, le podium), blanc `#FFFFFF` (le regard), bordeaux `#92172B` (le focus : un seul point fort par visuel).
- Chrome `#B2B2B2` = une matière (logo, objets, éclats), jamais un fond. Toujours sur noir ou blanc, jamais sur bordeaux.
Polices (Google Fonts) :
- Anton : titres, accroches, chiffres. Toujours en capitales, interligne 0,9. Jamais pour un texte long.
- Inter : textes, infos pratiques, légendes. Regular 400 pour le texte, SemiBold 600 pour les sous-titres.
Logo (fichiers dans `assets/logo/`, tracés officiels, ne pas les redessiner) :
- Quatre lettres condensées, le point du i est un œil avec une étoile dans la pupille.
- Toujours en couleur pleine, sur noir, blanc ou bordeaux plein. 120 px de large minimum.
- Zone de protection autour du logo = hauteur de l'œil.
- Monogramme (l'œil seul) pour favicon et petits formats, 24 px minimum.
Interdits : déformer, faire pivoter, couleur hors charte, chrome sur bordeaux, modifier l'œil ou l'étoile, reprendre la découpe diagonale 2026, ajouter des effets, fond chargé peu lisible.
Éléments : l'œil (signe central), le sceau (stickers, merch), l'étoile (ponctuation, éclat).

## Règles de travail Git
- Ne jamais commiter sur `main`. Une branche par tâche (`git switch -c nom-de-la-tache`), tâche courte.
- Toujours `git switch main` puis `git pull` avant de créer une branche.
- Une tâche = une pull request relue par l'autre personne avant fusion.
- Répartition des fichiers pour éviter les conflits : une personne sur le design (`css/`, structure HTML), l'autre sur le contenu et la logique (`js/`, `data/`). Prévenir avant de toucher un fichier de l'autre.
- Petits commits, messages clairs en français.

## Façon de travailler avec le propriétaire
- Une chose à la fois : on fait, on teste, on passe à la suite. Pas dix améliorations d'un coup.
- Modifie directement les fichiers, ne montre pas le code en disant « tu pourrais faire ».
- Après une modification, relis les fichiers impactés et vérifie que les pages marchent encore.
- Réponses courtes. Si tu n'es pas sûr d'un choix qui engage la suite, dis-le avant de coder.
- Ne jamais inventer de contenu réel (noms de créateurs, dates, chiffres). Utilise des exemples clairement marqués « à remplacer ».
