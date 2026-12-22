# Règles métier de la V1

Comment fonctionne Sonoma : qui peut faire quoi, et à quel moment. Ces règles décrivent le comportement visé pour la V1. L'application est conçue pour **mobile uniquement**.

## Les deux rôles

- **L'hôte** a un compte (pseudo, adresse e-mail, mot de passe). Il crée et gère ses soirées. Les règles de ce compte sont détaillées plus bas.
- **L'invité** n'a pas de compte. Il rejoint une soirée avec un pseudo, et son navigateur garde un jeton (dans un cookie) pour le reconnaître.

## Le compte de l'hôte

- L'adresse e-mail ne sert qu'à un seul compte, et le mot de passe n'est jamais stocké en clair.
- Le pseudo fait de 3 à 20 caractères : lettres, chiffres, tirets et underscores. Sinon il est refusé avec « Pseudo non valide : 3 à 20 caractères, avec des lettres, des chiffres, des tirets et des underscores. ».
- Le mot de passe fait 8 caractères au minimum, avec une majuscule, un chiffre et un caractère spécial. Sinon il est refusé avec « Mot de passe trop faible : 8 caractères minimum, avec une majuscule, un chiffre et un caractère spécial. ».
- Il fait 72 octets au maximum (limite de bcrypt). Au-delà, il est refusé avec « Mot de passe trop long : 72 caractères maximum. ».
- Aucune autre contrainte sur le mot de passe.

## Le cycle d'une soirée

Une soirée a un nom, une date et une heure, et peut avoir une description facultative de 150 caractères au maximum. L'hôte reçoit un lien d'invitation, construit à partir d'un code unique.

Elle passe par trois états, toujours dans cet ordre, sans retour en arrière :

| État (technique) | Affichage | Ce qui est possible |
| --- | --- | --- |
| `ready` | À venir | Rien pour les invités : le lien est refusé (« La soirée n'a pas encore commencé »). L'hôte voit le lien et peut démarrer la soirée. |
| `active` | En direct | Les invités rejoignent avec un pseudo. Tout le monde, hôte compris, peut proposer des morceaux et voter. |
| `finished` | Terminée | Consultation seule du classement. Plus de proposition ni de vote, et aucun pseudo n'est demandé. L'invité qui ouvre le lien voit d'abord « Cette soirée est terminée. », puis le classement final. |

L'hôte démarre la soirée avec un bouton, et la termine avec un autre bouton, tous deux sur le même écran, qui s'appelle « Ta soirée est prête » avant le démarrage et « Gérer la soirée » pendant le direct (la fin demande une confirmation). Le démarrage et la fin sont manuels : une soirée ne démarre ni ne se termine toute seule, la date et l'heure prévues servent d'information. L'hôte peut donc démarrer la soirée à tout moment, même avant l'heure prévue. Seul l'hôte propriétaire voit et gère sa soirée.

## L'espace de l'hôte

- Après sa connexion, l'hôte arrive sur « Mes soirées », qui liste ses soirées triées sur la **date de la soirée**, les plus récentes en premier.
- Sur « Mes soirées », la grande carte montre la soirée en direct, sinon la prochaine à venir, sinon la dernière terminée. Elle n'est pas répétée dans la liste, porte le badge de son statut et un bouton : « Ouvrir la soirée » (en direct), « Préparer la soirée » (à venir, qui mène à « Ta soirée est prête », avec le lien à partager) ou « Voir le classement » (terminée). Quand la soirée est en direct, la carte montre aussi le bloc « EN TÊTE DU CLASSEMENT » : le morceau en lecture. Si aucun morceau n'a été proposé, le bloc est remplacé par « Aucun morceau pour l'instant » et « Le premier morceau proposé apparaîtra ici. ».
- Quand sa session a expiré, l'hôte retrouve l'écran de connexion avec le message « Ta session a expiré. Reconnecte-toi. ».
- Un clic sur son avatar ou son nom, sur « Mes soirées », ouvre la page **Profil** : un récapitulatif en lecture seule de son pseudo et de son adresse e-mail. Le profil ne se modifie pas en V1.
- Le bouton « Se déconnecter » de la page Profil supprime le cookie de session et ramène à l'écran de connexion.

## Les invités

- Dans une même soirée, deux invités ne peuvent pas avoir le même pseudo (« Ce pseudo est déjà pris dans cette soirée. »).
- Deux soirées différentes peuvent avoir des invités de même pseudo.
- On ne peut rejoindre une soirée que lorsqu'elle est en direct.
- Quand un invité ouvre le lien d'une soirée à venir ou terminée, la carte de la soirée porte le badge « À venir » ou « Terminée », avec un message dessous (« La soirée n'a pas encore commencé. » ou « Cette soirée est terminée. »). Seule la carte « Terminée » est cliquable : elle ouvre le classement final en lecture seule.
- La carte de la soirée en direct, sur l'écran Rejoindre, montre le bloc « EN TÊTE DU CLASSEMENT » comme sur « Mes soirées », avec le même remplacement quand aucun morceau n'a été proposé. Il apparaît avant la saisie du pseudo.
- Chaque fois qu'un invité rejoint la soirée, une fenêtre « Règles de la soirée » s'ouvre par-dessus le premier écran qu'il voit. Elle rappelle le nom de la soirée et son hôte, puis trois consignes : proposer un morceau, voter pour les autres, suivre le classement. Le bouton « Compris » la ferme. Le bouton « ? » de l'en-tête de la salle, présent sur les trois onglets, la rouvre. L'hôte ne la voit pas.
- Un invité n'a pas de bouton pour quitter la soirée : il ferme la page et peut revenir avec le même lien.

## Les morceaux

- Les morceaux viennent de **Spotify**, seul service de streaming de la V1. Chaque morceau a un identifiant externe, un titre, un artiste, une pochette et une durée.
- En V1, une proposition est définitive : on ne peut pas la retirer.
- Un morceau n'est proposé qu'**une seule fois par soirée**. Il peut en revanche être proposé dans une autre soirée.
- Personne ne peut proposer de morceau avant le direct, pas même l'hôte.
- Chaque morceau garde la personne qui l'a proposé (un invité ou l'hôte).
- Il n'y a pas de limite au nombre de morceaux proposés par personne.
- Dans les résultats de recherche, un morceau déjà proposé dans la soirée porte une coche « déjà dans la soirée », quel que soit son statut ou la personne qui l'a proposé.
- Un morceau a un statut : **à jouer** (dès qu'il est proposé), **en lecture** ou **joué**. Un seul morceau est « en lecture » à la fois dans une soirée. Sonoma ne joue pas de son : c'est l'hôte qui fait avancer les statuts.
- Le bouton « Morceau suivant » de l'hôte fait passer le morceau en lecture à « joué », puis le morceau « à jouer » le plus voté à « en lecture ». À égalité de votes, le morceau proposé en premier passe. Le bouton est désactivé quand il n'y a plus de morceau « à jouer ». La soirée ne se termine pas pour autant : c'est toujours l'hôte qui la termine.

## Les votes

- Chaque personne vote **une fois par morceau**. Le vote est un interrupteur : « Voter », puis « Voté ✓ ». Un second clic sur « Voté ✓ » retire le vote.
- Il n'y a pas de limite au nombre de morceaux pour lesquels on peut voter.
- On ne vote que pour un morceau « à jouer » de sa propre soirée, et seulement pendant le direct. Le morceau en lecture et les morceaux joués ne se votent plus.
- Après un rechargement de la page, chacun retrouve ses propres votes.
- Chaque carte de l'onglet Voter affiche le pseudo de la personne qui a proposé le morceau et son nombre de votes (« Proposé par Jean · 4 votes »). Ce nombre ne se met pas à jour en temps réel (hors V1). Le bouton « Voté ✓ » confirme le vote.
- Un sélecteur « Populaires » / « Récents » trie l'onglet Voter. « Populaires » (choix par défaut) classe par nombre de votes, du plus voté au moins voté, et à égalité le morceau proposé en premier passe devant. « Récents » met d'abord le morceau proposé le plus récemment.
- L'onglet Voter ne montre que les morceaux « à jouer ». Un interrupteur « Masquer mes morceaux votés » permet de cacher ceux pour lesquels on a déjà voté.

## Le classement

Le classement a trois blocs, de haut en bas :

- le morceau **en lecture**, avec le libellé « EN LECTURE » et sans titre de section ;
- « **À jouer** » : les morceaux à jouer, du plus voté au moins voté (à égalité, le morceau proposé en premier passe devant) ;
- « **Déjà joués** » : les morceaux joués, dans leur ordre de passage.

Les rangs (1, 2, 3…) n'existent que dans le **classement final** d'une soirée terminée. Il classe tous les morceaux, y compris ceux déjà joués, du plus voté au moins voté, avec la même règle d'égalité. Il n'y a ni limite de morceaux ni seuil de votes.

Chaque morceau indique le pseudo de la personne qui l'a proposé (suivi de « (hôte) » quand c'est l'hôte) et son nombre de votes, sous la forme d'un compteur compact (icône de pouce et nombre) que les lecteurs d'écran lisent « N votes ». Ces nombres sont à jour au chargement de la page et à chaque ouverture de l'onglet, pas en temps réel.

## Ce que la V1 ne fait pas

- Pas de version pour ordinateur ou tablette : l'application est pensée pour mobile uniquement.
- Pas de lecture du son dans Sonoma : l'hôte fait avancer les morceaux à la main, avec « Morceau suivant ».
- Pas de mise à jour en temps réel des votes et du classement.
- Pas de QR code : le partage se fait par un lien à copier. Le bouton « ⋯ » de l'en-tête de l'hôte ouvre l'écran « Gérer la soirée », où se trouve le lien.
- Pas de préparation de la playlist avant le direct.
- Pas de suppression d'une soirée.
- Pas de retrait d'un morceau déjà proposé.
- Pas de modification du profil de l'hôte (pseudo, adresse e-mail, mot de passe).
- Un seul service de streaming : Spotify.
