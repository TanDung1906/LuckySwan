-- An exam is open on one page at a time. page is that page, and page_seen_at is empty once it was closed.
-- returns counts how often the learner closed it and came back: the first time is free, the next ones are warnings.
-- last_warning is the key of the last warning, so one that is sent again after a lost connection counts once.
ALTER TABLE attempts
  ADD COLUMN page text,
  ADD COLUMN page_seen_at timestamptz,
  ADD COLUMN returns smallint NOT NULL DEFAULT 0,
  ADD COLUMN last_warning text;
