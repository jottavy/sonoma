import { randomUUID } from "node:crypto";
import bcrypt from "bcrypt";
import { pool } from "../server/db.js";

const HOST_EMAIL = "hote@demo.local";

async function seed() {
  const { DB_DATABASE, SEED_HOST_PASSWORD } = process.env;

  if (DB_DATABASE.endsWith("_test")) {
    throw new Error("Le seed ne doit pas tourner sur la base de test.");
  }
  if (!SEED_HOST_PASSWORD) {
    throw new Error("SEED_HOST_PASSWORD manquant dans .env");
  }
  console.log(`Base : ${DB_DATABASE}`);

  const passwordHash = await bcrypt.hash(SEED_HOST_PASSWORD, 10);

  const client = await pool.connect();
  try {
    const existing = await client.query(
      "SELECT id FROM users WHERE email = $1",
      [HOST_EMAIL],
    );
    if (existing.rowCount > 0) {
      console.log("Seed déjà appliqué, rien à faire.");
      return;
    }

    await client.query("BEGIN");

    const host = await client.query(
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id",
      ["hote-demo", HOST_EMAIL, passwordHash],
    );
    const hostId = host.rows[0].id;

    const playlist = await client.query(
      "INSERT INTO playlists (host_id, name, starts_at, code, status) VALUES ($1, $2, now(), $3, 'active') RETURNING id",
      [hostId, "Soirée démo", "DEMO01"],
    );
    const playlistId = playlist.rows[0].id;

    const guestIds = [];
    for (const pseudo of ["Léa", "Sam"]) {
      const result = await client.query(
        "INSERT INTO playlist_guests (playlist_id, pseudo, token) VALUES ($1, $2, $3) RETURNING id",
        [playlistId, pseudo, randomUUID()],
      );
      guestIds.push(result.rows[0].id);
    }

    // Léa propose le morceau 1, Sam le 2, l'hôte le 3
    const tracks = [
      {
        externalId: "demo-1",
        title: "Titre démo 1",
        artist: "Artiste A",
        imageUrl: "https://example.com/covers/demo-1.jpg",
        proposedByGuestId: guestIds[0],
        durationMs: 180000,
      },
      {
        externalId: "demo-2",
        title: "Titre démo 2",
        artist: "Artiste B",
        imageUrl: "https://example.com/covers/demo-2.jpg",
        proposedByGuestId: guestIds[1],
        durationMs: 200000,
      },
      {
        externalId: "demo-3",
        title: "Titre démo 3",
        artist: "Artiste C",
        imageUrl: "https://example.com/covers/demo-3.jpg",
        proposedByHostId: hostId,
        durationMs: 220000,
      },
    ];
    const trackIds = [];
    for (const track of tracks) {
      const result = await client.query(
        "INSERT INTO tracks (playlist_id, external_id, title, artist, image_url, duration_ms, proposed_by_guest_id, proposed_by_host_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id",
        [
          playlistId,
          track.externalId,
          track.title,
          track.artist,
          track.imageUrl,
          track.durationMs,
          track.proposedByGuestId ?? null,
          track.proposedByHostId ?? null,
        ],
      );
      trackIds.push(result.rows[0].id);
    }

    // Léa vote pour les morceaux 1 et 2, Sam pour le 1, l'hôte pour le 3
    const guestVotes = [
      [guestIds[0], trackIds[0]],
      [guestIds[0], trackIds[1]],
      [guestIds[1], trackIds[0]],
    ];
    for (const [guestId, trackId] of guestVotes) {
      await client.query(
        "INSERT INTO votes (track_id, guest_id) VALUES ($1, $2)",
        [trackId, guestId],
      );
    }
    await client.query("INSERT INTO votes (track_id, host_id) VALUES ($1, $2)", [
      trackIds[2],
      hostId,
    ]);

    await client.query("COMMIT");
    console.log("Seed appliqué.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }

}

try {
  await seed();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
