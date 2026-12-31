-- A learner can skip the first test of a certificate. Then they start at the first lesson.
ALTER TABLE profiles ADD COLUMN skipped_test_of int REFERENCES certificates;
