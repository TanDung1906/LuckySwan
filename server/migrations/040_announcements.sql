-- What an admin writes to learners. Each learner who gets it has a row in notices, so we know who read it.
CREATE TABLE announcements (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      text NOT NULL,
  text       text NOT NULL,
  is_for_all boolean NOT NULL, -- false: the admin chose the people
  created_by bigint REFERENCES users ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE notices
  DROP CONSTRAINT notices_kind_check,
  ADD CONSTRAINT notices_kind_check CHECK (kind IN ('blank_warning', 'blank_ban', 'message')),
  ADD COLUMN announcement_id bigint REFERENCES announcements ON DELETE CASCADE,
  ADD CHECK ((kind = 'message') = (announcement_id IS NOT NULL)),
  ADD UNIQUE (announcement_id, user_id);
