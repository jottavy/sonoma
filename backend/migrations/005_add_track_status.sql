ALTER TABLE tracks
ADD COLUMN status TEXT NOT NULL DEFAULT 'queued',
ADD COLUMN played_at TIMESTAMPTZ,
ADD CONSTRAINT tracks_status_check CHECK (
    status IN ('queued', 'playing', 'played')
),
ADD CONSTRAINT tracks_played_at_matches_status CHECK (
    (status = 'played') = (played_at IS NOT NULL)
);

CREATE UNIQUE INDEX tracks_one_playing_per_playlist ON tracks (playlist_id)
WHERE status = 'playing';
