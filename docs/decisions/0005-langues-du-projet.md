# 0005. Anglais dans le code et la base, français pour ce qui est lu par des personnes

- Date : 10 décembre 2026
- Statut : Acceptée

## Contexte

Le projet est écrit par un développeur francophone, pour des utilisateurs francophones, et sa documentation est en français. Le code, la base de données et l'historique Git sont, eux, des éléments techniques qui suivent habituellement les usages de l'écosystème (noms de fonctions, de tables, de commandes). Il faut une règle simple pour savoir quelle langue utiliser où.

## Décision

**En anglais :**
- les noms de variables, de fonctions et de fichiers de code ;
- les tables et les colonnes de la base de données ;
- les noms de branches ;
- les messages de commit.

**En français :**
- les textes affichés à l'utilisateur (interface, messages d'erreur renvoyés par l'API) ;
- les commentaires dans le code ;
- la documentation ;
- les descriptions de pull request.

## Conséquences

- Les noms techniques restent cohérents avec le vocabulaire de Node, d'Express, de React et de PostgreSQL.
- Un message d'erreur visible par l'utilisateur est écrit en français, même s'il est produit par du code en anglais (par exemple une erreur 409 « Ce pseudo est déjà pris dans cette soirée. »).
- Les noms des fichiers de documentation peuvent être en français (`regles-metier.md`) : la règle porte sur les fichiers de code.
- Si un jour l'interface est traduite, les textes visibles devront être sortis du code pour être traduits : cette décision n'est pas prise pour la V1.
