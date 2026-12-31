-- Besides choosing, a learner can type one or two missing words, or write a whole sentence.
ALTER TABLE questions
  ADD COLUMN kind text NOT NULL DEFAULT 'choice' CHECK (kind IN ('choice', 'fill', 'write')),
  ADD COLUMN accepted text[] NOT NULL DEFAULT '{}', -- every right answer that is typed, the best one first
  ADD CHECK ((kind = 'choice') = (accepted = '{}'));

ALTER TABLE answers ADD COLUMN is_right boolean; -- only for typed answers, a choice knows it by its option
