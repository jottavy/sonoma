# 0002. Migrations numérotées, jamais réécrites une fois appliquées

- Date : 10 décembre 2026
- Statut : Acceptée

## Contexte

Le schéma de la base évolue au fil des lots. Le script `backend/scripts/migrate.js` applique chaque fichier de `backend/migrations/` une seule fois, dans l'ordre, et note les fichiers appliqués dans la table `schema_migrations`.

## Décision

Tout changement de schéma passe par un nouveau fichier de migration numéroté (`002_…`, `003_…`). Une migration déjà appliquée n'est jamais modifiée.

## Conséquences

- Le script ne rejoue pas un fichier déjà noté comme appliqué : modifier un fichier ancien ne changerait pas une base existante.
- L'historique du schéma se lit dans les fichiers, dans l'ordre.
- Une migration qui ajoute une contrainte (par exemple `NOT NULL`) peut échouer si la base contient déjà des données incompatibles. En développement, on recrée alors la base (`docker compose down -v`, puis migrations et seed).
- Exemples : `002` (description d'une soirée), `003` (pochette et durée obligatoires), `004` (proposeur d'un morceau).
