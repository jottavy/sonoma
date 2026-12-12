# Wireframes de Sonoma (V1)

Schémas des écrans de la V1, au format iPhone (402 × 874, exportés en 804 × 1748). Ils servent à comprendre le parcours, pas à remplacer les maquettes Figma.

- Les titres, libellés de champs et textes de boutons sont indicatifs. Les barres grises remplacent les textes descriptifs.
- Les couleurs et les dimensions suivent les tokens de design du projet.
- Ils montrent le **parcours normal** de l'hôte et de l'invité, avec quelques écrans de cas particuliers (`08`, `11` et `19`). Les autres erreurs, états vides, états de chargement et confirmations ne sont dessinés que dans les maquettes Figma (page « Écrans et specs »).
- Quand un texte diffère entre un wireframe et la maquette Figma, c'est **la maquette qui fait foi** : titres de la salle « Proposer », « Voter » et « Classement » (et non « Propose tes sons » ou « Le grand vote »), boutons « Nouvelle soirée » et « Créer la soirée » (et non « Créer une nouvelle soirée » ou « Générer la soirée »), en-tête de la salle avec le pseudo, le nom de la soirée et le badge de statut.
- Les titres sont en Inter (et non Bricolage Grotesque) et les icônes sont provisoires.

## Parcours

### Hôte

![Parcours de l'hôte](flux-hote.png)

### Invité (via le lien d'invitation)

![Parcours de l'invité](flux-invite.png)

### Salle (hôte et invités)

![La salle](flux-salle.png)

## Navigation entre les écrans

```mermaid
flowchart LR
    subgraph hote["Hôte"]
        A["Inscription"] -.->|"connexion auto ?"| C["Mes soirées"]
        B["Connexion"] --> C
        C -->|"Nouvelle soirée"| D["Création de soirée"]
        D -->|"Créer la soirée"| E["Lien de la soirée"]
        C -->|"Soirée à venir"| E
        C -->|"Avatar"| PR["Profil"]
        PR -->|"Se déconnecter"| B
        PR -->|"Retour"| C
    end
    subgraph invite["Invité"]
        L["Ouvre le lien"] --> M{"Soirée démarrée ?"}
        M -->|"Non"| N["Refus d'entrée"]
        M -->|"Oui"| P["Pseudo"]
        M -->|"Terminée"| T["Cette soirée est terminée"]
    end
    subgraph salle["Salle"]
        S1["Proposer"] <--> S2["Voter"]
        S2 <--> S3["Classement"]
    end
    E -->|"Démarrer la soirée"| S1
    C -->|"Soirée en direct"| S1
    C -->|"Soirée terminée"| F["Classement final"]
    P --> S1
    salle -->|"En-tête (hôte)"| E
    E -.->|"Retour (soirée en direct)"| S1
    salle -->|"Retour (hôte)"| C
    E -->|"Terminer la soirée"| F
    F -->|"Retour (hôte)"| C
    T -.->|"Voir le classement"| F
```

Une soirée terminée n'ouvre que le classement final, en consultation. L'hôte la termine depuis l'écran « Lien de la soirée », atteint par le bouton de l'en-tête de la salle, avec une confirmation (« Terminer » / « Annuler »). L'invité qui ouvre le lien d'une soirée terminée voit d'abord « Cette soirée est terminée. » ; son accès au classement final reste à ajouter.

## Écrans

Ce tableau liste toutes les images de ce dossier.

| Fichier | Écran |
|---|---|
| `01-inscription.png` | Inscription |
| `02-connexion.png` | Connexion |
| `03-dashboard.png` | Mes soirées |
| `04-creation-vide.png` | Création de soirée, formulaire vide |
| `05-creation-remplie.png` | Création de soirée, formulaire rempli |
| `06-lien.png` | Lien de la soirée |
| `07-lien-copie.png` | Lien de la soirée, lien copié |
| `08-rejoindre-avant-direct.png` | Invité : la soirée n'a pas encore démarré |
| `09-pseudo-vide.png` | Invité : pseudo |
| `10-pseudo-saisi.png` | Invité : pseudo saisi |
| `11-pseudo-erreur.png` | Invité : pseudo déjà pris |
| `12-proposer-vide.png` | Salle, onglet Proposer |
| `13-proposer-resultats.png` | Proposer : résultats de recherche |
| `14-proposer-propose.png` | Proposer : morceau proposé |
| `15-voter.png` | Salle, onglet Voter |
| `16-voter-vote.png` | Voter : morceau voté |
| `17-classement.png` | Salle, onglet Classement (avec « Proposé par ») |
| `18-profil.png` | Hôte : page Profil (pseudo et e-mail en lecture seule) |
| `19-profil-deconnexion.png` | Hôte : confirmation « Se déconnecter ? » |

## Hors des wireframes

Ce qui n'a pas d'image dans ce dossier n'existe que dans Figma : confirmation « Terminer la soirée », soirée terminée et classement final, classement vide, état « Déjà proposé », autres erreurs de champs (dont « Pseudo non valide » et « Mot de passe trop long » à l'inscription), erreurs de chargement et de réseau, « aucun résultat », en-tête de l'hôte et de l'invité, lien invalide.
