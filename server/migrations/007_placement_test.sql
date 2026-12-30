-- Files live in storage/. The paths are relative to it, like audio_path.
ALTER TABLE tests
  ADD COLUMN listening_path text,
  ADD COLUMN reading_path text,
  ADD COLUMN is_placement boolean NOT NULL DEFAULT false;
CREATE UNIQUE INDEX one_placement_test ON tests (certificate_id) WHERE is_placement;

ALTER TABLE attempts ADD COLUMN reading_started_at timestamptz; -- empty during Listening
CREATE UNIQUE INDEX one_open_attempt ON attempts (user_id, test_id) WHERE submitted_at IS NULL;

INSERT INTO parts (certificate_id, skill, name)
SELECT certificates.id, skill, part
FROM certificates, (VALUES
  ('listening', 'Part 1'), ('listening', 'Part 2'), ('listening', 'Part 3'), ('listening', 'Part 4'),
  ('reading', 'Part 5'), ('reading', 'Part 6'), ('reading', 'Part 7')) AS toeic (skill, part)
WHERE certificates.name = 'TOEIC';
