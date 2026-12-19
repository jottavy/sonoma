# Données personnelles

Ce document dit quelles données Sonoma conserve, pourquoi, et pour combien de temps. Il est complété au fur et à mesure que les fonctionnalités arrivent. Il décrit l'état réel du projet : ce n'est pas un avis juridique.

État au 18 décembre 2026. Légende : ✅ en place dans le code, ⬜ prévu, pas encore codé.

## Ce qui est conservé

| Qui | Donnée | Pourquoi | État |
| --- | --- | --- | --- |
| Hôte | pseudo, adresse e-mail | l'identifier et lui permettre de se connecter | ✅ |
| Hôte | mot de passe, conservé uniquement haché (bcrypt) | se connecter sans jamais stocker le mot de passe en clair | ✅ |
| Hôte | date de création du compte | donnée technique | ✅ |
| Hôte | ses soirées (nom, date, description, code du lien, statut) | organiser et retrouver ses soirées | ⬜ |
| Invité | pseudo choisi pour une soirée, jeton de reconnaissance | participer sans compte | ⬜ |
| Hôte et invités | morceaux proposés (titre, artiste, pochette, durée) et votes | construire le classement de la soirée | ⬜ |

L'adresse e-mail ne sert qu'à identifier l'hôte : Sonoma n'envoie aucun message. Un invité n'a ni compte, ni adresse e-mail.

## Cookies

| Cookie | Pour qui | Contenu et réglages | Durée | État |
| --- | --- | --- | --- | --- |
| `token` | hôte | jeton de session (JWT), `httpOnly`, `sameSite=lax`, `secure` en production | 2 heures | ✅ |
| jeton d'invité | invité | jeton qui le reconnaît dans une soirée (nom du cookie à définir) | à définir | ⬜ |

Ce sont des cookies nécessaires au fonctionnement. Sonoma n'utilise ni cookie de suivi, ni statistiques de visite, ni publicité.

## Services tiers

| Service | Ce qui est échangé | État |
| --- | --- | --- |
| Google Fonts | le navigateur de chaque visiteur télécharge les polices depuis les serveurs de Google, qui reçoivent donc son adresse IP | ✅ |
| Spotify | la recherche de morceaux passe par le serveur de Sonoma : le navigateur du visiteur ne contacte pas Spotify | ⬜ |

## Durées de conservation

À décider avant la mise en ligne.

| Donnée | Durée |
| --- | --- |
| Compte hôte | à décider |
| Soirées terminées, morceaux et votes | à décider |
| Invités d'une soirée | à décider |
| Journaux du serveur (adresses IP) | à préciser au déploiement |

## Suppression

Aucune suppression de compte ni de soirée n'est codée pour l'instant. La règle sera décidée avec les durées de conservation.

## Ce qui n'est pas collecté

Sonoma ne demande ni nom, ni numéro de téléphone, ni localisation, et ne mesure pas les visites.
