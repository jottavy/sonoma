ALTER TABLE tracks
ADD COLUMN proposed_by_guest_id INTEGER REFERENCES playlist_guests (id) ON DELETE CASCADE,
ADD COLUMN proposed_by_host_id INTEGER REFERENCES users (id),
ADD CONSTRAINT tracks_one_proposer CHECK (
    num_nonnulls (proposed_by_guest_id, proposed_by_host_id) = 1
);
