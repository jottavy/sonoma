# Décisions techniques

Chaque page garde la trace d'une décision importante : le contexte, ce qui a été décidé et ce que ça entraîne. On les écrit au moment où la décision est prise.

| N° | Décision | Statut |
| --- | --- | --- |
| [0001](0001-mobile-uniquement-en-v1.md) | Application conçue pour mobile uniquement en V1 | Acceptée |
| [0002](0002-migrations-numerotees-jamais-reecrites.md) | Migrations numérotées, jamais réécrites une fois appliquées | Acceptée |
| [0003](0003-tests-node-test-et-base-de-test.md) | Tests avec `node:test` sur une base dédiée | Acceptée |
| [0004](0004-variables-d-environnement-avec-env-file.md) | Variables d'environnement chargées avec `--env-file` | Acceptée |
| [0005](0005-langues-du-projet.md) | Anglais dans le code et la base, français pour ce qui est lu par des personnes | Acceptée |
| [0006](0006-authentification-jwt-cookie-httponly.md) | Authentification de l'hôte par JWT dans un cookie `httpOnly` | Acceptée |
| [0007](0007-statuts-des-morceaux.md) | Statut d'un morceau (`queued`, `playing`, `played`) porté par la table `tracks` | Acceptée |

## Modèle

```markdown
# 000X. Titre de la décision

- Date : JJ mois AAAA
- Statut : Proposée, Acceptée ou Remplacée par 00YY

## Contexte
Le problème, les contraintes.

## Décision
Ce qui est décidé, en une ou deux phrases.

## Conséquences
Ce que ça change, avantages et limites.
```
