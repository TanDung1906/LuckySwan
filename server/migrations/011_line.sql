-- Tests that wait for the AI, first come first served. Empty when a test is not in line.
ALTER TABLE tests ADD COLUMN queued_at timestamptz;
