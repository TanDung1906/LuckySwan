-- An exam is a Listening paper, then a Reading paper of any other test. Both are drawn when it starts.
ALTER TABLE attempts
  ADD COLUMN next_test_id int REFERENCES tests ON DELETE CASCADE,            -- in the Listening half: the Reading paper that comes next
  ADD COLUMN after_id     bigint UNIQUE REFERENCES attempts ON DELETE CASCADE, -- in the Reading half: the Listening half
  ADD COLUMN size         smallint;                                          -- how many questions a short review of a lesson has, empty for normal practice
CREATE UNIQUE INDEX one_open_exam ON attempts (user_id) WHERE next_test_id IS NOT NULL AND submitted_at IS NULL;

-- The reviews a learner finished: of the day, or on the weekend of the whole week or month.
CREATE TABLE user_reviews (
  user_id bigint NOT NULL REFERENCES users ON DELETE CASCADE,
  done_on date NOT NULL,
  kind    text NOT NULL CHECK (kind IN ('day', 'week', 'month')),
  PRIMARY KEY (user_id, done_on, kind)
);
