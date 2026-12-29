-- How many codes were sent in a row. After 3, the user waits 24 hours.
ALTER TABLE email_codes ADD COLUMN sends int NOT NULL DEFAULT 1;
