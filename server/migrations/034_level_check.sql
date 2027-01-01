-- Quick checks get a kind: after a lesson, the missed questions, parts the learner chose, or the short test that finds the level.
ALTER TABLE quizzes ADD COLUMN kind text NOT NULL DEFAULT 'lesson' CHECK (kind IN ('lesson', 'missed', 'chosen', 'level'));
UPDATE quizzes SET kind = 'missed' WHERE lesson_id IS NULL;
DROP INDEX one_open_quiz;
CREATE UNIQUE INDEX one_open_quiz ON quizzes (user_id, kind, coalesce(lesson_id, 0)) WHERE finished_at IS NULL;

ALTER TABLE quiz_questions ADD COLUMN chosen text; -- the letter, in a level check an answer can change until the end

-- Where the short test says to begin. It counts for the certificate in skipped_test_of, and a full test counts more.
ALTER TABLE profiles ADD COLUMN start_level smallint CHECK (start_level BETWEEN 1 AND 4);
