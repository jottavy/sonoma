# Base de données

Schéma PostgreSQL de Sonoma, tel qu'il résulte des migrations `001` à `003` (`backend/migrations/`).

## Diagramme

```mermaid
erDiagram
    users ||--o{ playlists : "organise"
    playlists ||--o{ playlist_guests : "accueille"
    playlists ||--o{ tracks : "contient"
    tracks ||--o{ votes : "reçoit"
    playlist_guests |o--o{ votes : "émet"
    users |o--o{ votes : "émet (hôte)"

    users {
        int id PK
        text username
        text email UK
        text password_hash
        timestamptz created_at
    }

    playlists {
        int id PK
        int host_id FK
        text name
        timestamptz starts_at
        text code UK
        text status "ready, active ou finished"
        text description "facultatif"
        timestamptz created_at
    }

    playlist_guests {
        int id PK
        int playlist_id FK
        text pseudo
        text token UK
        timestamptz created_at
    }

    tracks {
        int id PK
        int playlist_id FK
        text external_id
        text title
        text artist
        text image_url
        int duration_ms
        timestamptz created_at
    }

    votes {
        int id PK
        int track_id FK
        int guest_id FK "facultatif"
        int host_id FK "facultatif"
        timestamptz created_at
    }
```

## Les tables

| Table | Rôle |
| --- | --- |
| `users` | Les hôtes, qui ont un compte (email et mot de passe haché). |
| `playlists` | Une soirée, créée par un hôte. Son `code` sert dans le lien d'invitation, son `status` suit son avancement. |
| `playlist_guests` | Les invités d'une soirée : un pseudo et un jeton (`token`), sans compte. |
| `tracks` | Les morceaux proposés dans une soirée (identifiant Spotify, titre, artiste, pochette, durée). |
| `votes` | Un vote pour un morceau, donné soit par un invité, soit par l'hôte. |

## Contraintes à connaître

- **Statuts d'une soirée** : `ready` (À venir), `active` (En direct), `finished` (Terminée). Une valeur par défaut `ready` et un `CHECK` interdisent toute autre valeur.
- **Un morceau n'est proposé qu'une fois par soirée** : `UNIQUE (playlist_id, external_id)`.
- **Un pseudo est unique dans une soirée** : `UNIQUE (playlist_id, pseudo)`.
- **Un vote vient d'un invité ou de l'hôte, jamais des deux** : `CHECK (num_nonnulls(guest_id, host_id) = 1)`.
- **Un seul vote par personne et par morceau** : `UNIQUE (guest_id, track_id)` et `UNIQUE (host_id, track_id)`.
- **Pochette et durée obligatoires** pour un morceau (`image_url` et `duration_ms` en `NOT NULL`, migration `003`).
- **Description d'une soirée facultative** (migration `002`). La limite de 150 caractères est contrôlée par le controller, pas par la base.
- **Suppression** : supprimer une soirée supprime ses invités, ses morceaux et leurs votes (`ON DELETE CASCADE`). Les clés vers `users` n'ont pas de `CASCADE`.

## Index

- `idx_votes_track_id` sur `votes(track_id)` : compter les votes d'un morceau.
- `idx_playlists_host_id` sur `playlists(host_id)` : lister les soirées d'un hôte.

## Points à trancher

- La table `tracks` ne garde pas qui a proposé un morceau (ni un invité, ni l'hôte). À décider si l'interface doit un jour l'afficher.
