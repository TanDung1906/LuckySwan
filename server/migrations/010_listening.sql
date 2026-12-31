-- Reading and Listening of the same test are separate papers, so each can be made and checked on its own.
ALTER TABLE tests
  ADD COLUMN section text NOT NULL DEFAULT 'reading' CHECK (section IN ('reading', 'listening')),
  DROP CONSTRAINT tests_book_id_number_key,
  ADD UNIQUE (book_id, number, section);

-- Where the picture was cut out, so an admin can move the frame.
ALTER TABLE passages
  ADD COLUMN image_scan text,
  ADD COLUMN image_box int[]; -- top, left, bottom, right on the scanned page, from 0 to 1000
