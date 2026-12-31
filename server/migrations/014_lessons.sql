-- One small point to learn. The stages and their order come from design/lo-trinh-toeic.md.
CREATE TABLE lessons (
  id             int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  certificate_id int NOT NULL REFERENCES certificates,
  stage          int NOT NULL,
  position       int NOT NULL, -- order inside the stage
  group_name     text NOT NULL,
  title          text NOT NULL,
  body           jsonb, -- {"intro", "cards": [{"word", "note", "examples"}], "tip"}. Empty until the lesson is written.
  UNIQUE (certificate_id, stage, position)
);

ALTER TABLE questions ADD COLUMN lesson_id int REFERENCES lessons;
CREATE INDEX ON questions (lesson_id);

-- An attempt with a lesson is practice of that lesson. It has no test.
ALTER TABLE attempts ADD COLUMN lesson_id int REFERENCES lessons;
CREATE UNIQUE INDEX one_open_lesson ON attempts (user_id, lesson_id) WHERE submitted_at IS NULL AND lesson_id IS NOT NULL;

INSERT INTO lessons (certificate_id, stage, position, group_name, title)
SELECT certificates.id, stage, row_number() OVER (PARTITION BY stage ORDER BY line, place), group_name, title
FROM certificates, (VALUES
  (1, 0, 'Sentences', ARRAY['Subject and verb', 'Be and other verbs', 'Yes/no and wh- questions']),
  (2, 0, 'Small words', ARRAY['One or many', 'A, an, the, this, that', 'In, on, at', 'Can, must, should', 'There is, there are']),
  (3, 0, 'Words', ARRAY['Numbers, times, prices', 'People, office, shopping']),
  (4, 3, 'Word forms', ARRAY['Nouns and their endings', 'Adjectives, -ing and -ed', 'Adverbs', 'Verbs', 'Count and noncount nouns']),
  (5, 3, 'Pronouns', ARRAY['I, my, me', 'Mine and myself', 'Each, every, most, few']),
  (6, 3, 'Tenses', ARRAY['Present simple and continuous', 'Past simple, present perfect', 'Will, and time clauses', 'Since, ago, already']),
  (7, 3, 'Subject and verb', ARRAY['Find the real subject', 'Tricky subjects']),
  (8, 3, 'Active and passive', ARRAY['See the passive', 'Passive in each tense', 'Look for the object']),
  (9, 3, 'To do or doing', ARRAY['Verbs with to', 'Verbs with -ing', 'Ask someone to do it']),
  (10, 3, 'Linking words', ARRAY['Because or because of', 'By, until, for, since, during', 'Both, either, neither', 'However, therefore']),
  (11, 3, 'Relative clauses', ARRAY['Who, which, that', 'Whose, where, when', 'Shorter with -ing and -ed']),
  (12, 3, 'If and suggest', ARRAY['If, types 1 and 2', 'If sentences without if', 'Suggest that he go']),
  (13, 3, 'Fixed phrases', ARRAY['Adjective + preposition', 'Verb or noun + preposition', 'Compare things']),
  (14, 3, 'For 800+', ARRAY['Start with -ing or -ed', 'That, whether, what', 'When using, while waiting']),
  (15, 4, 'Single sounds', ARRAY['Long and short vowels', 'Double vowels', 'Hard consonants', 'Last sounds: s, t, d, k', 'Sounds you mix up']),
  (16, 4, 'In a sentence', ARRAY['Word stress', 'Sentence stress', 'Linked sounds', 'Weak and lost sounds']),
  (17, 5, 'Listen', ARRAY['Write what you hear', 'Say it after the speaker', 'Four accents']),
  (18, 5, 'Words', ARRAY['Words in phrases', 'Word families', 'Words by topic']),
  (19, 6, 'Part 1', ARRAY['Read the picture', 'Verbs for pictures', 'Doing or done', 'Traps in pictures']),
  (20, 6, 'Part 2', ARRAY['Wh- questions', 'Yes/no and tag questions', 'A or B questions', 'Statements', 'Offers and requests', 'Indirect answers', 'Words that sound the same']),
  (21, 6, 'Part 3', ARRAY['Read the questions first', 'Who, where, why', 'Problems and details', 'What happens next', 'When plans change', 'Same idea, other words', 'What the speaker means', 'Charts and pictures', 'Three speakers']),
  (22, 6, 'Part 4', ARRAY['Speaker and listeners', 'Kinds of talks', 'Words that show a change', 'Purpose and details', 'Charts in talks']),
  (23, 6, 'Part 5', ARRAY['What to check first', 'Look around the gap', 'Cross out wrong answers', 'Words that are close', 'Work fast']),
  (24, 6, 'Part 6', ARRAY['Grammar or meaning', 'Link two sentences', 'Who is it, what is this', 'Choose a whole sentence']),
  (25, 6, 'Part 7', ARRAY['See the kind of text', 'Find the right place', 'Find the proof', 'Same idea in the text', 'Main idea and purpose', 'Details', 'What it suggests', 'Not and except', 'Word meaning in a text', 'Put a sentence in', 'Chats', 'Two and three texts', 'Use your time'])
) AS groups (line, stage, group_name, titles), unnest(titles) WITH ORDINALITY AS each (title, place)
WHERE certificates.name = 'TOEIC';
