# Design system

Les choix visuels de Sonoma : couleurs, typographie, espacements et composants. L'application est conçue pour **mobile uniquement** en V1 (écrans de 402 × 874, format iPhone), avec un thème sombre baptisé « Ultraviolet ».

Ces valeurs sont les références du projet. Elles correspondent aux variables Figma et serviront à écrire les variables CSS du frontend (`frontend/src/styles/global.css`, pas encore créé).

## Couleurs

![Palette Ultraviolet](palette.png)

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

Hauteur 56, rayon `radius/lg`, padding vertical 16. Fond `action/primary`, texte `text/on-primary` au style CTA/Bouton. Désactivé : fond `action/disabled-bg`, texte `text/disabled`. Il est posé en bas de l'écran.

### Bouton secondaire

Même gabarit que le bouton principal. Fond `bg/card`, bordure 0,5 `border/subtle`, texte `text/primary`. Exemple : « Copier le lien ». Une fois cliqué, le texte devient « ✓ Lien copié » avec une coche violette.

### Champ de saisie

Hauteur 56, texte 17 / 24, padding 16, rayon `radius/lg`, bordure 1 `border/field`. Le libellé est placé 8 au-dessus. États : actif (bordure de 2 en `accent`), erreur (bordure de 2 en `feedback/error`, message sur fond `feedback/error-bg` dessous). Le placeholder est en `text/placeholder`. Une zone de texte (description) mesure au minimum 104 de haut.

### Choix sélectionnable (tuiles, onglets segmentés)

Sélectionné : fond plein `accent`, texte `text/on-primary` et coche. Non sélectionné : fond `bg/raised`, sans bordure d'accent. Cela distingue ces choix d'un champ de saisie actif, qui a un contour.

### Carte

Fond `bg/card`, bordure 0,5 `border/subtle`. Carte de soirée : padding 20, rayon `radius/lg`. Les cartes sont espacées de 12.

### Badge de statut

Hauteur 26, forme de pilule, texte Badge/Statut. Trois variantes : « En direct » (vert), « À venir » (violet clair), « Terminée » (gris).

### Carte de morceau

Padding 16, pochette de 56 (rayon `radius/md`), titre, artiste et une pilule à droite de 40 de haut :
- **Proposer** : fond `action/primary`.
- **✓ Proposé** : fond `bg/raised`, coche violette.
- **Déjà proposé** : fond `bg/raised`, texte secondaire, non cliquable.
- **Voter** : fond `bg/raised`. **✓ Voté** : fond `accent`.

Dans le classement, la pilule affiche le nombre de votes : hauteur 32, largeur minimale 56, fond `bg/raised`, icône et chiffre au style Badge/Statut.

### Barre de navigation

Trois onglets (Proposer, Voter, Classement) : 56 de contenu et 34 de zone de sécurité en bas, soit 90. L'onglet actif est en `accent`.

### Rythme vertical

32 avant un titre de section, 16 après. Les cartes ont 12 d'écart.

## Ce qui reste à faire

- Remplacer les icônes provisoires.
- Créer les variables CSS à partir de ces valeurs.
- Les variables `color/text/placeholder`, `size/icon-md` et `size/border` sont à ajouter dans Figma si ce n'est pas encore fait.
