# Wireframes de Sonoma (V1)

Schémas des écrans de la V1, au format iPhone (432 × 940). Ils servent à comprendre le parcours ; les maquettes Figma restent la référence, et elles font foi en cas de différence de texte. Ici, les textes importants (titres, libellés, boutons) sont réels, des barres grises remplacent les textes secondaires, et les icônes sont provisoires.

Ils montrent le parcours normal de l'hôte et de l'invité. Les erreurs, états vides, chargements et confirmations ne sont dessinés que dans Figma (page « Écrans et specs »).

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
        A["Inscription"] -->|"Compte créé"| B["Connexion"]
        B --> C["Mes soirées"]
        C -->|"Nouvelle soirée"| D["Création de soirée"]
        D -->|"Créer la soirée"| E["Ta soirée est prête / Gérer la soirée"]
        C -->|"Soirée à venir"| E
        C -->|"Avatar"| PR["Profil"]
        PR -->|"Se déconnecter"| B
        PR -->|"Retour"| C
    end
    subgraph invite["Invité"]
        L["Ouvre le lien"] --> M{"État de la soirée"}
        M -->|"À venir"| N["Carte « À venir » et message"]
        M -->|"En direct"| P["Pseudo"]
        P --> RG["Règles de la soirée"]
        M -->|"Terminée"| T["Carte « Terminée » et message"]
    end
    subgraph salle["Salle"]
        S1["Proposer"] <--> S2["Voter"]
        S2 <--> S3["Classement"]
    end
    E -->|"Démarrer la soirée"| S1
    C -->|"Soirée en direct"| S1
    C -->|"Soirée terminée"| F["Classement final"]
    RG -->|"Compris"| S1
    salle -->|"« ? » (invité)"| RG
    salle -->|"Bouton ⋯ (hôte)"| E
    E -.->|"Retour (soirée en direct)"| S1
    salle -->|"Retour (hôte)"| C
    E -->|"Terminer la soirée"| F
    F -->|"Retour (hôte)"| C
    T -.->|"Voir le classement"| F
```

Une soirée terminée n'ouvre que le classement final, en consultation. L'hôte la termine depuis l'écran « Gérer la soirée », atteint par le bouton « ⋯ » de l'en-tête de la salle, avec une confirmation (« Terminer » / « Annuler »). L'invité qui ouvre le lien d'une soirée terminée voit la carte « Terminée » et le message « Cette soirée est terminée. » ; la carte ouvre le classement final en lecture seule (l'accès côté serveur reste à coder).

## Écrans

Ce tableau liste toutes les images de ce dossier.

| Fichier | Écran |
|---|---|
| `01-inscription.png` | Inscription |
| `02-connexion.png` | Connexion |
| `03-dashboard.png` | Mes soirées (grande carte de la soirée en direct) |
| `04-creation-vide.png` | Création de soirée, formulaire vide |
| `05-creation-remplie.png` | Création de soirée, formulaire rempli |
| `06-lien.png` | Ta soirée est prête (lien à partager) |
| `07-lien-copie.png` | Ta soirée est prête, lien copié |
| `08-rejoindre-avant-direct.png` | Invité : carte « À venir », la soirée n'a pas encore démarré |
| `09-pseudo-vide.png` | Invité : pseudo |
| `10-pseudo-saisi.png` | Invité : pseudo saisi |
| `11-pseudo-erreur.png` | Invité : pseudo déjà pris |
| `12-proposer-vide.png` | Salle, onglet Proposer |
| `13-proposer-resultats.png` | Proposer : résultats de recherche |
| `14-proposer-propose.png` | Proposer : morceau proposé |
| `15-voter.png` | Salle, onglet Voter |
| `16-voter-vote.png` | Voter : morceau voté |
| `17-classement.png` | Salle, onglet Classement (morceau en lecture, puis morceaux à jouer) |
| `18-profil.png` | Hôte : page Profil (pseudo et e-mail en lecture seule) |
| `19-profil-deconnexion.png` | Hôte : confirmation « Se déconnecter ? » |
| `20-regles-arrivee.png` | Invité : fenêtre des règles de la soirée, ouverte sur l'onglet Proposer à l'arrivée |
