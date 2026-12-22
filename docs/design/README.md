# Design system

Les choix visuels de Sonoma : couleurs, typographie, espacements et composants. L'application est conçue pour **mobile uniquement** en V1 (écrans de 402 × 874, format iPhone).

Ces valeurs sont les références du projet. Elles correspondent aux variables Figma et au fichier `frontend/src/styles/global.css`.

## Couleurs

![Palette de couleurs](palette.png)

Les noms suivent la structure des variables Figma (`color/bg/page`, etc.). Trois couleurs sont absentes de l'image : `color/overlay` (`#00000099`, noir à 60 % d'opacité), utilisée pour le fond des fenêtres de confirmation ; `color/text/tertiary` (`#8E8EB0`), utilisée pour les onglets inactifs de la navigation ; `color/action/primary-tint` (`#EAFF9929`, lime à 16 % d'opacité), utilisée pour la pastille de l'onglet actif.

### Lisibilité

Rapports de contraste calculés selon la méthode WCAG (4,5 : minimum pour du texte courant, 3 : minimum pour du grand texte et des éléments d'interface).

| Texte | Fond | Rapport |
| --- | --- | --- |
| Texte principal | `bg/card` | 18,8 |
| Texte secondaire | `bg/card` | 9,6 |
| Placeholder | `bg/card` | 4,6 |
| Texte sur bouton principal (`on-primary`) | `action/primary` | 18,7 |
| Message d'erreur | `feedback/error-bg` | 5,4 |

Le texte désactivé est volontairement sous 4,5 (3,8 sur une carte, 2,7 sur un bouton) : un élément désactivé ne doit pas se lire comme actif. Il ne faut jamais porter une information essentielle dans un texte désactivé.

## Typographie

- **Titres** : Bricolage Grotesque.
- **Texte** : Geist.

Les styles de texte (tailles, graisses, usages) sont définis dans Figma.

## Espacements, arrondis et tailles

Les espacements (`space/1` à `space/12`), les arrondis (`radius/sm` à `radius/full`) et les tailles (`size/…`) sont des variables Figma, reprises dans `global.css`. Toutes les valeurs sont en pixels. La zone tactile minimale est de 44 (`size/touch-min`).

## Composants

Les dimensions et les couleurs de chaque composant sont dans Figma (page « Design system et composants »). Les écrans sont assemblés avec ces composants : modifier un composant met à jour tous les écrans. Ce qui suit décrit les règles de comportement, qu'une image ne montre pas.

### Boutons

- **Principal** : posé en bas de l'écran, sur un dégradé de fond qui estompe le contenu défilant au lieu de le couper net. La couleur du dégradé est une valeur fixe (Figma ne permet pas la transparence avec une variable dans un dégradé) : si `bg/page` change, il faut la mettre à jour à la main dans le composant.
- **Secondaire** : « Copier le lien » devient « Lien copié ✓ » (libellé violet) une fois cliqué.
- **Rond** (44 px) : **Retour**, **Options « ⋯ »**, **Aide « ? »** et les boutons des cartes de morceau (**Proposer**, **Proposé**, **Voter**, **Voté**). Le bouton « ⋯ » est celui de l'en-tête de l'hôte : il ouvre l'écran « Gérer la soirée ». Le QR code reste hors V1.

### Champ de saisie

Quatre états : repos, actif (contour d'accent), erreur et lecture seule (le champ s'affiche mais ne se modifie pas, sans contour d'accent). Sous le champ, le message d'aide est remplacé par le message d'erreur quand il y en a un.

### Choix sélectionnable (cartes de service, sélecteur segmenté)

Une carte de service sélectionnée a un fond plein `accent` et un texte sombre, sans contour. Cela la distingue d'un champ de saisie actif, qui a un contour. Le sélecteur « Populaires » / « Récents » de l'onglet Voter a deux segments : le segment actif a un fond `accent` à 16 %, un contour `accent` et un texte blanc ; le segment inactif n'a pas de fond.

### Interrupteur

Le libellé est à gauche et la piste à droite : le composant prend toute la largeur de la ligne. Inactif, la piste est en `border/subtle` et le bouton en `text/secondary` ; actif, la piste est en `accent` et le bouton est blanc. L'onglet Voter s'en sert pour « Masquer mes morceaux votés », indépendamment du tri.

### Carte de soirée

Dans la liste de « Mes soirées » (soirées à venir et terminées), toute la carte est cliquable, avec un chevron à droite : « À venir » ouvre « Ta soirée est prête », « Terminée » ouvre le classement final. Au survol, seul le fond s'éclaircit : le contour et le chevron ne changent pas. Sur la grande carte de la soirée en direct, seul le bouton « Ouvrir la soirée » est cliquable. La carte de la soirée en direct contient aussi un bloc « EN TÊTE DU CLASSEMENT » avec le morceau en lecture ; sans morceau en lecture, le bloc n'apparaît pas.

### Carte de service

Trois cartes côte à côte à la création d'une soirée (Spotify, Deezer, Apple Music). En V1, seul Spotify est sélectionnable ; les deux autres sont à l'état « Indisponible » : grisées et non sélectionnables.

### Badge de statut

Trois états : « En direct » (vert), « À venir » (violet clair), « Terminée » (gris). Deux tailles : standard et compact.

### Cartes de morceau

Six composants : **Résultat**, **Proposition**, **Vote**, **Classement** (la carte normale, « À jouer »), **En cours** (la carte du morceau en lecture, en haut, avec le libellé vert « EN LECTURE ») et **Jouée** (bloc « Déjà joués »). À droite, un bouton rond indique l'action ou l'état :

- **Proposer** : « + » en contour violet, puis **Proposé ✓**.
- **Déjà dans la soirée** : coche non cliquable à la place du « + », quel que soit le proposeur ou le statut du morceau.
- **Voter** : pouce en contour violet, puis **Voté ✓** (fond `accent`).

La carte Vote affiche une ligne de texte secondaire « Proposé par … · N votes ». Dans le classement, un compteur compact (icône pouce et nombre, sans le mot « votes ») affiche ce nombre sur toutes les cartes, et une ligne « Proposé par … » donne le pseudo de la personne (suivi de « (hôte) » pour l'hôte), tronquée sur une seule ligne. Le rang (1, 2, 3…) n'apparaît que dans le classement final.

Sur l'onglet Voter, l'interrupteur « Masquer mes morceaux votés » se place au-dessus de la liste, pleine largeur : le libellé à gauche, l'interrupteur à droite.

### Avatar du tableau de bord

L'avatar (initiales) et la salutation (« Bonjour » et le pseudo) sont cliquables et ouvrent la page Profil. Le pseudo et l'adresse e-mail y sont en lecture seule. Le bouton secondaire « Se déconnecter » ouvre une boîte de confirmation « Se déconnecter ? » (la même que « Terminer la soirée ? ») avec « Se déconnecter » (principal) et « Annuler » (secondaire).

### En-tête

Huit types, selon l'écran. Les quatre premiers sont ceux de la salle : ils affichent le pseudo, le nom de la soirée et le badge de statut.

- **Salle, invité** : un bouton rond « ? » qui rouvre la fenêtre des règles de la soirée.
- **Salle, hôte** : bouton retour vers « Mes soirées » et bouton rond « ⋯ » vers « Gérer la soirée », où l'hôte copie le lien et termine la soirée.
- **Salle terminée, invité** : nom et badge « Terminée » seulement.
- **Salle terminée, hôte** : idem, avec le bouton retour.
- **Accueil** : le tableau de bord « Mes soirées ».
- **Retour et titre** : « Ta soirée est prête », « Gérer la soirée », le profil et la création de soirée.
- **Titre** : les écrans « Rejoindre ».
- **Page** : l'inscription et la connexion.

### Barre de navigation

Trois onglets : Proposer, Voter, Classement. L'onglet actif a une pastille `action/primary-tint` derrière l'icône, avec l'icône et le libellé en `action/primary` ; l'onglet inactif est en `text/tertiary`, sans pastille. Le violet n'est pas utilisé dans la navigation : il est réservé aux actions. Une soirée terminée n'a pas de barre de navigation.

### États vides, erreurs et messages

- **État vide** : fond `bg/raised`, rayon de 16, texte centré en `text/disabled` (« Tu n'as encore proposé aucun morceau. »). Même style partout.
- **Encart d'erreur** : texte `feedback/error` sur fond `feedback/error-bg`, pleine largeur.
- **Bandeau « Terminée »** : « La soirée est terminée. Le classement final est en lecture seule. »
- **Lien d'invitation** : le bouton secondaire « Copier le lien » se place dessous.

## Icônes

Les icônes sont des composants Lucide (trois couleurs : secondaire, accent, primaire). L'icône « ⋯ » (trois points) n'est utilisée que dans le bouton rond de l'en-tête de l'hôte.
