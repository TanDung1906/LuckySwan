-- Words that are not in an open word list and are rare in the papers. They stay with their voices and what was learned, but nobody sees them.
ALTER TABLE words ADD COLUMN is_hidden boolean NOT NULL DEFAULT false;

UPDATE words SET is_hidden = true WHERE word IN (
  'abide by', 'accustom to', 'aggressively', 'ascertain', 'attainment', 'be aware of', 'be in charge of', 'be made of', 'bring together', 'build up',
  'call in', 'casually', 'cautiously', 'check in', 'conducive', 'daringly', 'delicately', 'disparate', 'disperse', 'disseminate', 'diversify',
  'down payment', 'elegance', 'embarkation', 'essentially', 'fad', 'fall to', 'flexibly', 'get out of', 'give up', 'hamper', 'illuminate',
  'inconsiderately', 'influx', 'instinct', 'lead time', 'lock into', 'look up to', 'mix-up', 'move up', 'nervously', 'on track', 'perceptive',
  'persuasion', 'preclude', 'prerequisite', 'profitably', 'proximity', 'punctually', 'reconcile', 'rectify', 'relinquish', 'repel', 'scrutiny',
  'shut down', 'spectrum', 'stay on top of', 'subjective', 'substitution', 'sufficiently', 'systematically', 'take back', 'take out', 'take part in',
  'technically', 'tedious', 'throw out', 'tier', 'time-consuming', 'uniformly', 'verbally', 'vested', 'weakly'
);
