ALTER TABLE users ADD COLUMN email_verified_at timestamptz; -- empty until the user enters the code

-- One code per user. A new code replaces the old one.
CREATE TABLE email_codes (
  user_id    bigint PRIMARY KEY REFERENCES users ON DELETE CASCADE,
  code_hash  text NOT NULL,
  attempts   int NOT NULL DEFAULT 0,
  sent_at    timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);
