ALTER TABLE users ADD COLUMN blocked_at timestamptz; -- a blocked user cannot sign in

-- What happened on the site. Never put passwords, codes or keys in detail.
CREATE TABLE logs (
  id      bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  at      timestamptz NOT NULL DEFAULT now(),
  level   text NOT NULL DEFAULT 'info' CHECK (level IN ('info', 'warning', 'error')),
  user_id bigint REFERENCES users ON DELETE SET NULL, -- who did it
  action  text NOT NULL,
  detail  text NOT NULL DEFAULT ''
);
CREATE INDEX ON logs (at);

-- A set of papers in one folder in storage/, such as ETS 2026 with 10 tests.
CREATE TABLE books (
  id             int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  certificate_id int NOT NULL REFERENCES certificates,
  name           text NOT NULL,
  folder         text NOT NULL UNIQUE,
  reading_file   text NOT NULL,
  key_file       text NOT NULL,
  state          text NOT NULL DEFAULT 'working' CHECK (state IN ('working', 'stopped', 'failed', 'ready')),
  progress       text NOT NULL DEFAULT '', -- shown to the admin, such as "Page 12 of 304"
  created_at     timestamptz NOT NULL DEFAULT now()
);

-- state is empty for a paper added with npm run import-test.
ALTER TABLE tests
  ADD COLUMN book_id int REFERENCES books ON DELETE CASCADE,
  ADD COLUMN number int,
  ADD COLUMN state text CHECK (state IN ('waiting', 'working', 'stopped', 'failed', 'review', 'published')),
  ADD COLUMN progress text NOT NULL DEFAULT '',
  ADD UNIQUE (book_id, number);

ALTER TABLE questions
  ADD COLUMN scan_paths text[] NOT NULL DEFAULT '{}', -- the scanned pages this question comes from
  ADD COLUMN problems text[] NOT NULL DEFAULT '{}';   -- what the admin must check, empty when all is well
