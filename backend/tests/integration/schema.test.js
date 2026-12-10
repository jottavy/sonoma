import "../guardTestDb.js";
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { pool } from "../../server/db.js";

// Exécute un test dans une transaction, puis annule tout (ROLLBACK).
// La base de test reste vide entre deux tests.
async function withRollback(testBody) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await testBody(client);
  } finally {
    await client.query("ROLLBACK");
    client.release();
  }
}

// Vérifie qu'une requête est refusée par PostgreSQL avec le code d'erreur attendu.
// 23505 = unicité, 23514 = CHECK, 23502 = NOT NULL.
async function expectDbError(promise, code) {
  await assert.rejects(promise, (err) => err.code === code);
}

// Crée un hôte valide et renvoie son id.
async function createHost(client) {
  const { rows } = await client.query(
    "INSERT INTO users (username, email, password_hash) VALUES ('hote', 'hote@test.local', 'x') RETURNING id",
  );
  return rows[0].id;
}

// Crée une soirée valide et renvoie son id. Le code doit être unique.
async function createPlaylist(client, hostId, code = "TEST01") {
  const { rows } = await client.query(
    "INSERT INTO playlists (host_id, name, starts_at, code) VALUES ($1, 'Soirée test', now(), $2) RETURNING id",
    [hostId, code],
  );
  return rows[0].id;
}

// Crée un invité valide et renvoie son id. Le jeton doit être unique.
async function createGuest(client, playlistId, pseudo) {
  const { rows } = await client.query(
    "INSERT INTO playlist_guests (playlist_id, pseudo, token) VALUES ($1, $2, $3) RETURNING id",
    [playlistId, pseudo, `token-${playlistId}-${pseudo}`],
  );
  return rows[0].id;
}

// Crée un morceau valide, proposé par l'hôte, et renvoie son id.
async function createTrack(client, playlistId, hostId, externalId) {
  const { rows } = await client.query(
    `INSERT INTO tracks
       (playlist_id, external_id, title, artist, image_url, duration_ms, proposed_by_host_id)
     VALUES ($1, $2, 'Titre', 'Artiste', 'https://example.com/cover.jpg', 180000, $3)
     RETURNING id`,
    [playlistId, externalId, hostId],
  );
  return rows[0].id;
}

after(() => pool.end());

test("un morceau ne peut pas être proposé deux fois dans la même soirée", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);

    await createTrack(client, playlistId, hostId, "spotify-1");

    await expectDbError(
      createTrack(client, playlistId, hostId, "spotify-1"),
      "23505",
    );
  }));

test("un même morceau peut être proposé dans deux soirées différentes", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const firstPlaylistId = await createPlaylist(client, hostId, "TEST01");
    const secondPlaylistId = await createPlaylist(client, hostId, "TEST02");

    await createTrack(client, firstPlaylistId, hostId, "spotify-1");
    await createTrack(client, secondPlaylistId, hostId, "spotify-1");
  }));

test("deux invités ne peuvent pas avoir le même pseudo dans la même soirée", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);

    await client.query(
      "INSERT INTO playlist_guests (playlist_id, pseudo, token) VALUES ($1, 'Léa', 'token-a')",
      [playlistId],
    );

    await expectDbError(
      client.query(
        "INSERT INTO playlist_guests (playlist_id, pseudo, token) VALUES ($1, 'Léa', 'token-b')",
        [playlistId],
      ),
      "23505",
    );
  }));

test("un même pseudo peut exister dans deux soirées différentes", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const firstPlaylistId = await createPlaylist(client, hostId, "TEST01");
    const secondPlaylistId = await createPlaylist(client, hostId, "TEST02");

    await createGuest(client, firstPlaylistId, "Léa");
    await createGuest(client, secondPlaylistId, "Léa");
  }));

test("un vote sans votant est refusé", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);
    const trackId = await createTrack(client, playlistId, hostId, "spotify-1");

    await expectDbError(
      client.query("INSERT INTO votes (track_id) VALUES ($1)", [trackId]),
      "23514",
    );
  }));

test("un vote ne peut pas venir d'un invité et de l'hôte à la fois", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);
    const guestId = await createGuest(client, playlistId, "Léa");
    const trackId = await createTrack(client, playlistId, hostId, "spotify-1");

    await expectDbError(
      client.query(
        "INSERT INTO votes (track_id, guest_id, host_id) VALUES ($1, $2, $3)",
        [trackId, guestId, hostId],
      ),
      "23514",
    );
  }));

test("un invité ne peut pas voter deux fois pour le même morceau", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);
    const guestId = await createGuest(client, playlistId, "Léa");
    const trackId = await createTrack(client, playlistId, hostId, "spotify-1");

    await client.query(
      "INSERT INTO votes (track_id, guest_id) VALUES ($1, $2)",
      [trackId, guestId],
    );

    await expectDbError(
      client.query("INSERT INTO votes (track_id, guest_id) VALUES ($1, $2)", [
        trackId,
        guestId,
      ]),
      "23505",
    );
  }));

test("un morceau sans proposeur est refusé", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);

    await expectDbError(
      client.query(
        `INSERT INTO tracks (playlist_id, external_id, title, artist, image_url, duration_ms)
         VALUES ($1, 'spotify-1', 'Titre', 'Artiste', 'https://example.com/cover.jpg', 180000)`,
        [playlistId],
      ),
      "23514",
    );
  }));

test("un morceau ne peut pas avoir deux proposeurs", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);
    const guestId = await createGuest(client, playlistId, "Léa");

    await expectDbError(
      client.query(
        `INSERT INTO tracks
           (playlist_id, external_id, title, artist, image_url, duration_ms, proposed_by_guest_id, proposed_by_host_id)
         VALUES ($1, 'spotify-1', 'Titre', 'Artiste', 'https://example.com/cover.jpg', 180000, $2, $3)`,
        [playlistId, guestId, hostId],
      ),
      "23514",
    );
  }));

test("un statut de soirée inconnu est refusé", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);

    await expectDbError(
      client.query(
        "INSERT INTO playlists (host_id, name, starts_at, code, status) VALUES ($1, 'Soirée test', now(), 'TEST01', 'inconnu')",
        [hostId],
      ),
      "23514",
    );
  }));

test("un morceau sans pochette est refusé", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);

    await expectDbError(
      client.query(
        `INSERT INTO tracks (playlist_id, external_id, title, artist, duration_ms, proposed_by_host_id)
         VALUES ($1, 'spotify-1', 'Titre', 'Artiste', 180000, $2)`,
        [playlistId, hostId],
      ),
      "23502",
    );
  }));

test("un morceau sans durée est refusé", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);

    await expectDbError(
      client.query(
        `INSERT INTO tracks (playlist_id, external_id, title, artist, image_url, proposed_by_host_id)
         VALUES ($1, 'spotify-1', 'Titre', 'Artiste', 'https://example.com/cover.jpg', $2)`,
        [playlistId, hostId],
      ),
      "23502",
    );
  }));

test("supprimer une soirée supprime ses invités, ses morceaux et ses votes", () =>
  withRollback(async (client) => {
    const hostId = await createHost(client);
    const playlistId = await createPlaylist(client, hostId);
    const guestId = await createGuest(client, playlistId, "Léa");
    const trackId = await createTrack(client, playlistId, hostId, "spotify-1");
    await client.query(
      "INSERT INTO votes (track_id, guest_id) VALUES ($1, $2)",
      [trackId, guestId],
    );

    await client.query("DELETE FROM playlists WHERE id = $1", [playlistId]);

    const guests = await client.query(
      "SELECT 1 FROM playlist_guests WHERE playlist_id = $1",
      [playlistId],
    );
    const tracks = await client.query(
      "SELECT 1 FROM tracks WHERE playlist_id = $1",
      [playlistId],
    );
    const votes = await client.query("SELECT 1 FROM votes WHERE track_id = $1", [
      trackId,
    ]);
    assert.equal(guests.rowCount, 0);
    assert.equal(tracks.rowCount, 0);
    assert.equal(votes.rowCount, 0);
  }));
