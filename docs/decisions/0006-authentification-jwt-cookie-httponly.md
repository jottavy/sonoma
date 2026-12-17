# 0006. Authentification de l'hôte par JWT dans un cookie `httpOnly`

- Date : 17 décembre 2026
- Statut : Acceptée

## Contexte

L'hôte a un compte (pseudo, adresse e-mail, mot de passe) et doit rester connecté d'une page à l'autre. Il faut ne jamais conserver un mot de passe en clair, reconnaître l'hôte à chaque requête sans interroger la base à chaque fois, et limiter ce qu'un script ou un site tiers peut faire de sa session.

Les invités fonctionnent autrement (un pseudo et un jeton propres à chaque soirée) : cette décision ne les concerne pas.

## Décision

**Session**
- À la connexion, le serveur signe un JWT (algorithme HS256, durée de 2 heures) avec `JWT_SECRET`. Il contient l'identifiant de l'hôte.
- Le jeton est envoyé uniquement dans un cookie nommé `token` : `httpOnly`, `sameSite: "lax"`, `secure` seulement en production, durée de 2 heures. Il n'apparaît jamais dans le corps de la réponse.
- `JWT_SECRET` doit faire au moins 32 caractères : `server/server.js` refuse de démarrer sinon.
- Le middleware `auth` lit le cookie, vérifie le jeton (HS256 imposé) et place `req.user = { id }`, sans interroger la base. En cas d'échec, il répond 401.
- La déconnexion supprime le cookie (204). Elle n'utilise ni service ni base, et réussit même sans session.

**Comptes et mots de passe**
- Les mots de passe sont hachés avec bcrypt (coût 10) et le hachage n'est jamais renvoyé. Règles de la V1 : 8 caractères minimum, une majuscule, un chiffre, un caractère spécial, 72 octets maximum (limite de bcrypt).
- Le service met l'adresse e-mail en minuscules et sans espaces avant de la chercher ou de l'enregistrer. L'unicité est garantie par la base ; une adresse déjà utilisée donne un 409.
- À la connexion, un e-mail inconnu et un mauvais mot de passe renvoient le même 401, pour ne pas révéler quelles adresses ont un compte.
- Pas de connexion automatique après l'inscription : l'hôte est renvoyé vers l'écran de connexion (décision du 12 décembre).

## Conséquences

- Le jeton est dans un cookie `httpOnly`, que JavaScript ne peut pas lire : le frontend ne le manipule jamais. Le cookie est la source de vérité, et le frontend demande `GET /api/auth/myprofile` pour savoir qui est connecté.
- Un jeton n'est pas annulé côté serveur : après la déconnexion, une copie du jeton reste valable jusqu'à son expiration (2 heures).
- Le middleware ne vérifie pas que l'hôte existe encore. C'est `myprofile` qui répond 401 si le compte a disparu.
- Il n'y a pas de renouvellement : après 2 heures, l'hôte doit se reconnecter. Un jeton invalide ou expiré reçoit un message « session expirée », distinct du message des autres 401 (cookie absent, compte disparu).
- Pas de protection CSRF complète en V1 (reportée) : `sameSite: "lax"` limite le risque.
- Deux limites connues et acceptées : une légère différence de temps de réponse entre un e-mail inconnu et un mauvais mot de passe, et une erreur 500 possible si deux inscriptions avec la même adresse arrivent exactement en même temps.
