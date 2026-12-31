-- The voice a learner hears: General American or British.
ALTER TABLE profiles ADD COLUMN accent text NOT NULL DEFAULT 'us' CHECK (accent IN ('us', 'uk'));
