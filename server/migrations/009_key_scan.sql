-- The scanned answer key of a test, so an admin can compare it with the saved answer.
ALTER TABLE tests
  ADD COLUMN key_path text,
  ADD COLUMN key_box int[]; -- top, left, bottom, right of the table, from 0 to 1000. Empty shows the whole page.
