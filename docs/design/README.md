# Design system

Les choix visuels de Sonoma : couleurs, typographie, espacements et composants. L'application est conçue pour **mobile uniquement** en V1 (écrans de 402 × 874, format iPhone), avec un thème sombre.

Ces valeurs sont les références du projet. Elles correspondent aux variables Figma et serviront à écrire les variables CSS du frontend (`frontend/src/styles/global.css`, pas encore créé).

## Couleurs

![Palette de couleurs](palette.png)

Les noms suivent la structure des variables Figma (`color/bg/page`, etc.). Le seul élément absent de l'image est `color/overlay` (`#00000099`, noir à 60 % d'opacité), utilisé pour le fond des fenêtres de confirmation.

### Lisibilité

Rapports de contraste calculés selon la méthode WCAG (4,5 : minimum pour du texte courant, 3 : minimum pour du grand texte et des éléments d'interface).

| Texte | Fond | Rapport |
| --- | --- | --- |
| Texte principal | `bg/card` | 18,8 |
| Texte secondaire | `bg/card` | 9,6 |
| Placeholder | `bg/card` | 4,6 |
| Accent (violet) | `bg/card` | 7,4 |
| Texte sur bouton principal (`on-primary`) | `action/primary` | 18,7 |
| Texte sur bouton « Voté » | `accent` | 8,0 |
| Badge « En direct » | `status/live-bg` | 9,3 |
| Badge « À venir » | `status/upcoming-bg` | 7,9 |
| Badge « Terminée » | `status/finished-bg` | 7,9 |
| Message d'erreur | `feedback/error-bg` | 5,4 |
| Texte désactivé | `bg/card` | 3,8 |
| Texte d'un bouton désactivé | `action/disabled-bg` | 2,7 |

Les deux derniers sont sous 4,5 : c'est voulu, un élément désactivé n'est pas censé être lu comme actif. Il ne faut jamais porter une information essentielle dans un texte désactivé.

## Typographie

- **Titres** : Bricolage Grotesque.
- **Texte** : Geist.

| Style | Police | Taille / interligne | Graisse | Usage |
| --- | --- | --- | --- | --- |
| Page/Titre | Bricolage Grotesque | 28 / 34 | Bold (700) | Titre d'un écran |
| Header/Titre | Bricolage Grotesque | 22 / 28 | SemiBold (600) | Titre dans l'en-tête |
| Page/Sous-titre | Geist | 17 / 24 | Regular (400) | Texte sous un titre |
| Carte/Titre | Geist | 17 / 24 | Medium (500) | Titre d'une carte ou d'un morceau |
| Carte/Détail | Geist | 15 / 22 | Regular (400) | Détail d'une carte |
| Libellé/Champ et menu | Geist | 15 / 22 | Medium (500) | Libellé d'un champ, onglets |
| CTA/Bouton | Geist | 17 / 24 | SemiBold (600) | Texte des boutons principaux |
| Carte/Date et durée | Geist | 13 / 18 | Regular (400) | Dates, durées |
| Badge/Statut | Geist | 13 / 18 | SemiBold (600) | Badges de statut, pilules |
| Header/Titre de salle | Bricolage Grotesque | 17 / automatique | Bold (700) | Nom de la soirée dans l'en-tête |
| Classement/Rang | Bricolage Grotesque | 17 / 24 | SemiBold (600) | Numéro de rang dans le classement |
| Header/Titre d'écran | Geist | 16 / automatique | Medium (500) | Titre de la barre d'en-tête de la page Profil (« Mon profil ») |
| Avatar/Initiales | Geist | 16 / automatique | Regular (400) | Initiales de l'avatar du tableau de bord |

## Espacements, arrondis et tailles

| Espacement | Valeur |
| --- | --- |
| `space/1` | 4 |
| `space/2` | 8 |
| `space/3` | 12 |
| `space/4` | 16 |
| `space/5` | 20 |
| `space/6` | 24 |
| `space/8` | 32 |
| `space/12` | 48 |

| Arrondi | Valeur |
| --- | --- |
| `radius/sm` | 8 |
| `radius/md` | 12 |
| `radius/card` | 16 |
| `radius/lg` | 20 |
| `radius/xl` | 28 |
| `radius/full` | 999 |

| Taille | Valeur | Usage |
| --- | --- | --- |
| `size/touch-min` | 44 | Zone tactile minimale (recommandation iOS) |
| `size/icon-md` | 20 | Icône standard |
| `size/border` | 0,5 | Bordure fine des cartes et des boutons secondaires |
| `size/focus-ring` | 2 | Contour d'un champ actif |

Toutes les valeurs sont en pixels.

## Composants

### Bouton principal (CTA)

Hauteur 56, rayon `radius/lg`, padding vertical 16. Fond `action/primary`, texte `text/on-primary` au style CTA/Bouton. Désactivé : fond `action/disabled-bg`, texte `text/disabled`. Il est posé en bas de l'écran, sur le fond « Fond du bouton » : un dégradé de 120 de haut, de transparent à `bg/page` en 7 paliers, pour que le contenu qui défile dessous s'estompe au lieu d'être coupé net. La couleur du dégradé est une valeur fixe (Figma ne permet pas la transparence avec une variable dans un dégradé) : si `bg/page` change, il faut la mettre à jour à la main dans le composant.

### Bouton secondaire

Même gabarit que le bouton principal. Fond `bg/card`, bordure 0,5 `border/subtle`, texte `text/primary`. Exemple : « Copier le lien ». Une fois cliqué, le texte devient « Lien copié ✓ » avec une coche violette.

### Champ de saisie

Hauteur 56, texte au style Carte/Détail (15 / 22), padding horizontal 17, rayon `radius/sm` (8), bordure 1 `border/field`. Le libellé est placé 8 au-dessus. États : actif (bordure de 2 en `accent`), erreur (bordure de 2 en `feedback/error`, message sur fond `feedback/error-bg` dessous), lecture seule (fond `bg/raised`, bordure de 1 en `border/subtle`, texte `text/secondary`, sans contour d'accent : le champ s'affiche mais ne se modifie pas). Le placeholder est en `text/placeholder`. Une zone de texte (description, « Champ multiligne ») mesure au minimum 104 de haut, avec un padding de 16 et le même rayon (8).

Sous un champ, le composant « Message du champ » affiche l'aide (texte secondaire) ou l'erreur (texte `feedback/error`), qui remplace l'aide. Il est placé 6 sous le champ. Un champ de recherche associe le champ et un bouton rond, séparés de 12.

### Bouton rond

Cercle de 44 (la zone tactile minimale, `size/touch-min`), bordure 1, avec une icône de 24 centrée. Deux variantes : **Retour** et **QR code** (l'icône de l'en-tête de l'hôte, qui représente la page « Lien de la soirée » ; le QR code lui-même reste hors V1). Il se place au milieu de la barre de 46 de l'en-tête.

Le lien de bascule (« Déjà un compte ? Se connecter ») est placé 24 sous le dernier champ ou bouton.

### Choix sélectionnable (tuiles, onglets segmentés)

Sélectionné : fond plein `accent`, texte `text/on-primary` et coche. Non sélectionné : fond `bg/raised`, sans bordure d'accent. Cela distingue ces choix d'un champ de saisie actif, qui a un contour.

### Carte

Fond `bg/card`, bordure 0,5 `border/subtle`. Carte de soirée : padding 16, rayon 16. Les cartes sont espacées de 12. Le rayon 16 (cartes de soirée et de morceau, état vide, encart d'erreur, lien d'invitation) est porté par la variable `radius/card`.

La carte de soirée a deux états. **Par défaut** : fond `bg/card`, bordure 0,5 `border/subtle`. **Survol** : fond `bg/raised`, bordure 1 `accent` et chevron violet. Toute la carte est cliquable, pas seulement le chevron : « À venir » ouvre « Lien de la soirée », « En direct » et « Terminée » ouvrent la salle.

### Carte de service

Trois cartes côte à côte à la création d'une soirée (Spotify, Deezer, Apple Music). **Sélectionnée** : fond plein `accent`. **Disponible** et **Indisponible** : fond `bg/raised`, l'indisponible porte la mention « Bientôt ». En V1, seul Spotify est sélectionnable.

### Badge de statut

Forme de pilule, texte Badge/Statut. Trois états : « En direct » (vert), « À venir » (violet clair), « Terminée » (gris). Deux tailles : **Standard** (hauteur 30, padding horizontal 16) et **Compact** (hauteur 24, padding horizontal 10).

### Carte de morceau

Quatre composants : **Résultat**, **Proposition**, **Vote** et **Classement** (avec le rang à gauche). Padding 16, rayon 16, pochette de 56 (rayon `radius/md`), titre, artiste et une pilule à droite de 40 de haut. Les cartes Résultat, Proposition et Vote font 88 de haut. La carte Vote n'affiche pas le nombre de votes (il ne serait pas à jour en temps réel) :
- **Proposer** : fond `action/primary`.
- **Proposé ✓** : fond `bg/raised`, coche violette.
- **Déjà proposé** : fond `bg/raised`, texte secondaire, non cliquable.
- **Voter** : fond `bg/raised`. **Voté ✓** : fond `accent`.

Dans le classement, la pilule affiche le nombre de votes : hauteur 32, largeur minimale 56, fond `bg/raised`, icône et chiffre au style Badge/Statut. La carte Classement ajoute sous l'artiste une ligne « Proposé par … » (pseudo de la personne, suivi de « (hôte) » pour l'hôte), au style Carte/Date et durée, sur une seule ligne tronquée : la carte passe à 103 de haut.

### Avatar du tableau de bord

Cercle de 42 avec les initiales (style Avatar/Initiales), suivi de la salutation (« Bonjour » et le pseudo). L'avatar et la salutation sont cliquables et ouvrent la page Profil, où le pseudo et l'adresse e-mail s'affichent dans deux champs en lecture seule, avec un bouton secondaire « Se déconnecter ». Ce bouton ouvre une boîte de confirmation « Se déconnecter ? » (même boîte que « Terminer la soirée ? ») avec deux boutons : « Se déconnecter » (principal) et « Annuler » (secondaire).

### En-tête

Hauteur 120, fond `bg/card`. Pseudo (prénom pour l'hôte) en texte secondaire, nom de la soirée en `text/primary` dessous, puis le badge de statut. Cinq variantes : **Salle — invité** (aucun bouton), **Salle — hôte** (bouton retour vers « Mes soirées » et bouton vers « Lien de la soirée », où l'hôte termine la soirée), **Salle terminée — invité** (nom et badge « Terminée » seulement), **Salle terminée — hôte** (idem, avec le bouton retour) et **Page** (écrans hors salle).

### Barre de navigation

Trois onglets (Proposer, Voter, Classement) : 12 entre le haut de la barre et les icônes, 56 de contenu et 34 de zone de sécurité en bas, soit 90. L'onglet actif est en `accent`. Une soirée terminée n'a pas de barre de navigation.

### Titres, états vides et messages

- **Introduction** : titre (Page/Titre) et sous-titre, 24 en dessous. Variantes : titre et sous-titre, titre seul, avec badge de soirée.
- **Titre de section** : trois types (simple, avec compteur de morceaux, avec sous-titre) et deux positions. Le premier d'un écran n'a pas de marge au-dessus ; les suivants ont 20 au-dessus. 12 en dessous dans tous les cas.
- **État vide** : fond `bg/raised`, padding 16, texte secondaire (« Tu n'as encore proposé aucun morceau. »).
- **Encart d'erreur** : fond `feedback/error-bg`, texte `feedback/error`, pleine largeur, hauteur selon le texte. 8 au-dessus (sous un titre, une introduction ou un champ) et 24 en dessous.
- **Bandeau « Terminée »** : fond `status/finished-bg`, rayon `radius/md`, padding 14 / 16, texte « La soirée est terminée. Le classement final est en lecture seule. ».
- **Lien d'invitation** : fond `bg/raised`, hauteur 56, padding 16. Le bouton secondaire « Copier le lien » se place dessous.

### Rythme vertical

Titres de section : 20 avant (sauf le premier), 12 après. Les cartes ont 12 d'écart. Un message d'erreur est à 8 de ce qui précède et à 24 de ce qui suit.

### Construction des écrans

Les écrans Figma sont assemblés avec ces composants (page « Design system et composants ») : modifier un composant met à jour tous les écrans.

## Ce qui reste à faire

- Les icônes sont des composants Lucide (« Icône / … », trois couleurs : secondaire, accent, primaire). L'icône `qr-code` n'est utilisée que dans le bouton rond de l'en-tête de l'hôte.
- Créer les variables CSS à partir de ces valeurs.
