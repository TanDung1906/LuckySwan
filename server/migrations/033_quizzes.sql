-- A quick check after a lesson: a few questions of it and one or two old ones. Without a lesson it asks the missed questions that are due.
CREATE TABLE quizzes (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     bigint NOT NULL REFERENCES users ON DELETE CASCADE,
  lesson_id   int REFERENCES lessons ON DELETE CASCADE,
  started_at  timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz
);
CREATE UNIQUE INDEX one_open_quiz ON quizzes (user_id, coalesce(lesson_id, 0)) WHERE finished_at IS NULL;
CREATE INDEX ON quizzes (user_id, finished_at);

CREATE TABLE quiz_questions (
  quiz_id     bigint NOT NULL REFERENCES quizzes ON DELETE CASCADE,
  question_id bigint NOT NULL REFERENCES questions ON DELETE CASCADE,
  position    smallint NOT NULL,
  is_right    boolean, -- the first answer, empty until there is one
  PRIMARY KEY (quiz_id, question_id)
);
CREATE INDEX ON quiz_questions (question_id);

-- A question that was wrong in a quick check comes back until it was right on two different days.
CREATE TABLE missed_questions (
  user_id     bigint NOT NULL REFERENCES users ON DELETE CASCADE,
  question_id bigint NOT NULL REFERENCES questions ON DELETE CASCADE,
  step        smallint NOT NULL, -- on how many days it was right since the last mistake
  due_on      date,              -- empty when it does not have to come back
  PRIMARY KEY (user_id, question_id)
);
CREATE INDEX ON missed_questions (question_id);

-- A word that is known stays known. A mistake only brings it back sooner.
ALTER TABLE user_words ADD COLUMN is_known boolean NOT NULL DEFAULT false;
UPDATE user_words SET is_known = true WHERE step >= 2;
