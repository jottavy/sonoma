# Wireframes de Sonoma (V1)

Schémas des écrans de la V1, au format iPhone (402 × 874, exportés en 804 × 1748). Ils servent à comprendre le parcours, pas à remplacer les maquettes Figma.

- Les titres, libellés de champs et textes de boutons sont indicatifs. Les barres grises remplacent les textes descriptifs.
- Les couleurs et les dimensions suivent les tokens de design du projet.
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
        A["Inscription"] --> C["Mes soirées"]
        B["Connexion"] --> C
        C -->|"Créer une soirée"| D["Création de soirée"]
        D --> E["Lien de la soirée"]
        C -->|"Soirée à venir"| E
    end
    subgraph invite["Invité"]
        L["Ouvre le lien"] --> M{"Soirée démarrée ?"}
        M -->|"Non"| N["Refus d'entrée"]
        M -->|"Oui"| P["Pseudo"]
    end
    subgraph salle["Salle"]
        S1["Proposer"] <--> S2["Voter"]
        S2 <--> S3["Classement"]
    end
    E -->|"Démarrer la soirée"| S1
    C -->|"Soirée en direct"| S1
    C -->|"Soirée terminée"| S3
    P --> S1
```

Une soirée terminée n'ouvre que le classement, en consultation.

## Écrans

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
| `17-classement.png` | Salle, onglet Classement |

## Pas encore dessiné

Confirmation « Terminer la soirée », soirée terminée, classement vide, état « Déjà proposé », en-tête de l'hôte avec le bouton « Terminer », version invité de l'en-tête de la salle.
