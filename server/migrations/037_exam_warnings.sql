-- How often the learner left the screen of a full test or used copy and paste. The third time it is handed in. Reading goes on with the count of Listening.
ALTER TABLE attempts ADD COLUMN warnings smallint NOT NULL DEFAULT 0;
