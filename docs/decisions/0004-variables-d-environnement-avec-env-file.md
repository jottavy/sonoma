# 0004. Variables d'environnement chargées avec `--env-file`

- Date : 10 décembre 2026
- Statut : Acceptée

## Contexte

Le backend lit sa configuration (accès à la base, `JWT_SECRET`, etc.) dans des fichiers `.env`, qui ne sont pas versionnés. Il faut un moyen de les charger au lancement.

## Décision

Node charge lui-même les variables avec l'option `--env-file` (ou `--env-file-if-exists`), définie dans les scripts de `package.json`. La bibliothèque `dotenv` n'est pas utilisée.

## Conséquences

- Une dépendance de moins.
- Les scripts doivent passer l'option : `npm run dev`, `npm test`, `npm run migrate`, etc. s'en chargent déjà.
- Le projet impose une version récente de Node (indiquée dans le champ `engines` du `package.json` du backend).
- Les fichiers `.env` restent hors de Git (`.env.example` et `.env.test.example` servent de modèles).
