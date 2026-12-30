ALTER TABLE certificates
  ADD COLUMN description text NOT NULL DEFAULT '',
  ADD COLUMN is_ready boolean NOT NULL DEFAULT false; -- users can choose it only when it has content

INSERT INTO certificates (name, description, is_ready) VALUES
  ('TOEIC', 'English at work. Listening and Reading, up to 990 points.', true),
  ('IELTS', 'English for study abroad. Four skills, up to band 9.', false);

ALTER TABLE profiles ADD COLUMN certificate_id int REFERENCES certificates; -- empty until the user chooses
