-- Lessons come in four levels by score: 1 is below 300, 2 is 300 to 500, 3 is 500 to 700, 4 is 700 and more.
ALTER TABLE lessons ADD COLUMN level smallint NOT NULL DEFAULT 1 CHECK (level BETWEEN 1 AND 4);

UPDATE lessons SET level = data.level FROM (VALUES
  (2, 3, ARRAY[7, 8, 10, 11, 12, 13, 15, 16, 18, 19, 21, 22, 23, 25, 28, 31, 33]),
  (2, 5, ARRAY[1, 4]),
  (2, 6, ARRAY[3, 4, 5, 6, 7, 9, 11, 12, 13, 21, 22, 26, 27, 35, 36, 40]),
  (3, 3, ARRAY[14, 17, 20, 24, 26, 27, 32]),
  (3, 5, ARRAY[3, 5]),
  (3, 6, ARRAY[8, 10, 14, 15, 16, 17, 19, 23, 24, 28, 29, 31, 32, 33, 37, 38, 39, 42, 43, 45]),
  (4, 3, ARRAY[29, 30, 34, 35, 36]),
  (4, 6, ARRAY[18, 20, 25, 30, 34, 41, 44, 46, 47])
) AS data (level, stage, positions) WHERE lessons.stage = data.stage AND position = ANY (positions);
