-- Messages from the Contact page. Visitors without an account can write too.
CREATE TABLE messages (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  user_id    bigint REFERENCES users ON DELETE CASCADE, -- empty for a visitor
  email      text NOT NULL, -- where the answer goes
  text       text NOT NULL,
  done_at    timestamptz -- empty until an admin has dealt with it
);
CREATE INDEX ON messages (created_at);
