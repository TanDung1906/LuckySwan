-- Accounts
CREATE TABLE users (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email         text NOT NULL UNIQUE CHECK (email = lower(email)),
  password_hash text, -- empty when the user only signs in with Google
  google_id     text UNIQUE,
  role          text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at    timestamptz NOT NULL DEFAULT now(),
  CHECK (password_hash IS NOT NULL OR google_id IS NOT NULL)
);

CREATE TABLE profiles (
  user_id      bigint PRIMARY KEY REFERENCES users ON DELETE CASCADE,
  display_name text NOT NULL,
  avatar_path  text,
  timezone     text NOT NULL DEFAULT 'Asia/Ho_Chi_Minh' -- decides when a streak day ends
);

CREATE TABLE sessions (
  token_hash text PRIMARY KEY, -- never store the raw token
  user_id    bigint NOT NULL REFERENCES users ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX ON sessions (user_id);

-- Certificates
CREATE TABLE certificates (
  id   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE parts (
  id             int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  certificate_id int NOT NULL REFERENCES certificates,
  skill          text NOT NULL CHECK (skill IN ('listening', 'reading', 'speaking', 'writing')),
  name           text NOT NULL,
  UNIQUE (certificate_id, skill, name)
);

CREATE TABLE goals (
  user_id        bigint REFERENCES users ON DELETE CASCADE,
  certificate_id int REFERENCES certificates,
  target_score   numeric NOT NULL,
  target_date    date,
  PRIMARY KEY (user_id, certificate_id)
);

-- Question bank
CREATE TABLE topics (
  id   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE passages (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  content    text, -- reading text or audio transcript
  audio_path text,
  image_path text
);

CREATE TABLE questions (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  part_id     int NOT NULL REFERENCES parts,
  passage_id  bigint REFERENCES passages,
  topic_id    int REFERENCES topics,
  prompt      text,
  audio_path  text,
  image_path  text,
  explanation text,
  level       text CHECK (level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  source      text NOT NULL,
  visibility  text NOT NULL DEFAULT 'private' CHECK (visibility IN ('private', 'public')),
  status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'reviewed'))
);
CREATE INDEX ON questions (part_id, topic_id);
CREATE INDEX ON questions (passage_id);

CREATE TABLE options (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  question_id bigint NOT NULL REFERENCES questions ON DELETE CASCADE,
  label       char(1) NOT NULL,
  content     text,
  is_correct  boolean NOT NULL DEFAULT false,
  trap_type   text,
  UNIQUE (question_id, label),
  UNIQUE (id, question_id) -- lets answers prove the option belongs to the question
);
CREATE UNIQUE INDEX one_correct_option ON options (question_id) WHERE is_correct;

-- Tests
CREATE TABLE tests (
  id             int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  certificate_id int NOT NULL REFERENCES certificates,
  title          text NOT NULL,
  audio_path     text -- one continuous file for the whole listening section
);

CREATE TABLE test_questions (
  test_id     int REFERENCES tests ON DELETE CASCADE,
  question_id bigint REFERENCES questions,
  position    int NOT NULL,
  PRIMARY KEY (test_id, question_id),
  UNIQUE (test_id, position)
);
CREATE INDEX ON test_questions (question_id);

-- User work
CREATE TABLE attempts (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      bigint NOT NULL REFERENCES users ON DELETE CASCADE,
  test_id      int REFERENCES tests, -- empty for practice
  started_at   timestamptz NOT NULL DEFAULT now(),
  submitted_at timestamptz
);
CREATE INDEX ON attempts (user_id, started_at);

CREATE TABLE answers (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  attempt_id  bigint NOT NULL REFERENCES attempts ON DELETE CASCADE,
  question_id bigint NOT NULL REFERENCES questions,
  option_id   bigint, -- multiple choice
  text_answer text,   -- writing, or the transcript of a recording
  audio_path  text,   -- speaking
  answered_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (attempt_id, question_id),
  FOREIGN KEY (option_id, question_id) REFERENCES options (id, question_id)
);
CREATE INDEX ON answers (question_id);

-- AI grading for speaking and writing
CREATE TABLE evaluations (
  answer_id bigint PRIMARY KEY REFERENCES answers ON DELETE CASCADE,
  status    text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'done', 'failed')),
  scores    jsonb, -- {"grammar": 3, "vocabulary": 4}
  feedback  text
);
