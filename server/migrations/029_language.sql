-- The language of menus, buttons and emails. Empty until the learner chooses one, and then the site uses Vietnamese.
ALTER TABLE profiles ADD COLUMN language text CHECK (language IN ('vi', 'en'));
