# 0007. Statut d'un morceau porté par la table `tracks`

- Date : 22 décembre 2026
- Statut : Acceptée

## Contexte

Sonoma ne joue pas de son : c'est l'hôte qui fait avancer la soirée avec le bouton « Morceau suivant ». Il faut donc savoir, pour chaque morceau d'une soirée, s'il est encore à jouer, en cours de lecture ou déjà joué. L'écran de l'hôte et celui des invités en ont besoin pour afficher « EN LECTURE », « À jouer » et « Déjà joués ».

Règles métier : un seul morceau est en lecture à la fois dans une soirée, et « Morceau suivant » passe le morceau en lecture à joué, puis le morceau à jouer le plus voté en lecture. On veut que la base de données garantisse ces règles, et pas seulement le code, pour qu'une erreur de programmation ne puisse pas les casser.

## Décision

Le statut est une colonne de la table `tracks` (migration `005`) :

- `status` : `queued` (à jouer, valeur par défaut), `playing` (en lecture) ou `played` (joué). Libellés affichés : à jouer, en lecture, joué.
- `played_at` : date à laquelle le morceau est passé à joué, vide sinon. Un `CHECK` impose qu'elle soit renseignée si et seulement si le morceau est `played`.
- Un index unique partiel `tracks_one_playing_per_playlist` sur `tracks(playlist_id)` où `status = 'playing'` : PostgreSQL refuse un second morceau en lecture dans la même soirée.

Alternatives écartées :

- **Un booléen `is_playing`.** Il dirait seulement si le morceau est en lecture. Il ne permet pas de distinguer un morceau à jouer d'un morceau déjà joué, qu'il faudrait retrouver autrement.
- **Une colonne `playlists.current_track_id`.** Elle désigne le morceau en lecture et garantit mécaniquement qu'il n'y en a qu'un. En revanche, elle ne dit rien des morceaux déjà joués, et elle crée une référence circulaire entre `playlists` et `tracks`, plus compliquée à créer et à supprimer.

## Conséquences

- Tous les morceaux déjà en base passent à `queued` grâce à la valeur par défaut.
- Le service qui fera avancer la soirée devra changer deux lignes dans la même transaction : l'ancien morceau en lecture passe à `played`, puis le suivant passe à `playing`. L'ordre compte, sinon l'index unique refuse la seconde écriture. Cette route n'existe pas encore.
- Le classement ordonne les morceaux à jouer par nombre de votes, puis par ordre de proposition en cas d'égalité. Ce tri n'est pas porté par la base.
- Que montre la carte de la soirée quand des morceaux sont à jouer mais qu'aucun n'est en lecture ? Cette question produit reste ouverte et ne dépend pas de cette décision.
