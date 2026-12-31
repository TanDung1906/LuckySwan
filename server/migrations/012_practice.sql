-- An attempt with a part is practice: answers are shown at once. Without a part it is an exam on the whole paper.
ALTER TABLE attempts
  ADD COLUMN part_id int REFERENCES parts,
  ADD COLUMN reached int; -- the question the Listening exam has reached, so a refresh goes on from there

DROP INDEX one_open_attempt;
CREATE UNIQUE INDEX one_open_attempt ON attempts (user_id, test_id, coalesce(part_id, 0)) WHERE submitted_at IS NULL;
