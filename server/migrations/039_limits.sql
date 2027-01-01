-- Counts tries per person and place: wrong passwords, emailed codes, tries of a code.
-- The key is a hash, so no email or network address can be read here. Old rows are deleted on the next count.
CREATE TABLE limits (
  key     text PRIMARY KEY,
  uses    int NOT NULL,
  ends_at timestamptz NOT NULL
);
CREATE INDEX limits_ends_at ON limits (ends_at);
