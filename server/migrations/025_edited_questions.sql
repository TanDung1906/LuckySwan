-- When an admin changed, hid or showed a lesson question by hand. A new import of the book leaves it alone.
ALTER TABLE questions ADD COLUMN edited_at timestamptz;
