-- A word is learned on the day it was right for the first time. Until now one answer was enough, so what is there stays learned.
ALTER TABLE user_words ADD COLUMN learned_on date;
UPDATE user_words SET learned_on = started_on;

-- What the site tells one learner, behind the bell. The page has the words for each kind, in both languages.
CREATE TABLE notices (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    bigint NOT NULL REFERENCES users ON DELETE CASCADE,
  kind       text NOT NULL CHECK (kind IN ('blank_warning', 'blank_ban')),
  created_at timestamptz NOT NULL DEFAULT now(),
  read_at    timestamptz
);
CREATE INDEX ON notices (user_id, created_at);
