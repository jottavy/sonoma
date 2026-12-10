# 0003. Tests avec `node:test` sur une base dédiée

- Date : 10 décembre 2026
- Statut : Acceptée

## Contexte

Le backend a besoin de tests, y compris des tests d'intégration qui écrivent dans PostgreSQL. Il faut éviter d'ajouter des dépendances inutiles et d'abîmer les données de développement.

## Décision

- Les tests du backend utilisent `node:test`, le lanceur de tests intégré à Node.
- Les tests tournent sur une base distincte, dont le nom doit obligatoirement se terminer par `_test` (`sonoma_test`).

## Conséquences

- Aucune dépendance de test à installer côté backend.
- La base de développement n'est jamais touchée par les tests. Dans l'autre sens, le script de seed refuse de tourner sur une base `_test`.
- Les tests du frontend ne sont pas encore décidés : cette décision ne concerne que le backend.
