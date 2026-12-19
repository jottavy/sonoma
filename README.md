# Sonoma

Application web de playlists collaboratives pour soirées : un hôte crée une soirée, partage un lien, et les invités proposent et votent pour les morceaux, sans avoir besoin de créer de compte.

> **Statut : réécriture en cours.** Reconstruction en solo après la soutenance de la première version, réalisée en équipe de 4 à Ada Tech School. Le périmètre visé pour l'instant est celui de la V1. Le projet avance par lots ; l'état du travail est visible dans les issues et le tableau du projet GitHub.

## Principe

- L'**hôte** crée un compte, prépare une soirée et partage un lien d'invitation.
- Les **invités** rejoignent avec un simple pseudo (identifiés par cookie, sans inscription).
- Chacun peut **proposer des morceaux** (recherche via Spotify) et **voter** pour ceux qu'il veut entendre.
- Un **classement** se met à jour en fonction des votes.
- La V1 est pensée **pour mobile uniquement** : l'affichage sur ordinateur n'est pas prévu pour l'instant.

## Stack

| Partie          | Technologies                                        |
| --------------- | --------------------------------------------------- |
| Frontend        | React, Vite                                         |
| Backend         | Node.js, Express                                    |
| Base de données | PostgreSQL, lancée avec Docker                      |
| Tests           | `node:test` (backend) ; tests du frontend à venir   |
| Conception      | Figma (wireframes, composants, variables de design) |

## Où en est le projet

- [x] Cadrage : règles métier et choix produit
- [x] Base de données : schéma, migrations, données de démonstration
- [x] Conception des écrans (wireframes, écrans et composants Figma)
- [x] Authentification de l'hôte côté serveur (inscription, connexion, profil, déconnexion)
- [ ] Authentification côté interface (connexion, routes protégées)
- [ ] Soirées, invitations, morceaux, votes
- [ ] Interface React
- [ ] Intégration continue (GitHub Actions : lint et tests)
- [ ] Mise en ligne (hébergement, déploiement, vérification de la V1)
- [ ] Documentation d'installation et des routes

## Organisation du travail

Le suivi se fait dans GitHub Projects : issues, un milestone par lot, kanban. Chaque modification passe par une pull request.

## Installation

À venir (lot « documentation »).

## Documentation

- [Règles métier de la V1](docs/regles-metier.md)
- [Base de données](docs/base-de-donnees.md)
- [Wireframes et parcours de la V1](docs/wireframes/README.md)
- [Design system](docs/design/README.md)
- [Décisions techniques](docs/decisions/README.md)
