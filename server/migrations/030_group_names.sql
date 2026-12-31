-- "Words" is already the name of a page, so the groups of the basics get clearer names.
UPDATE lessons SET group_name = CASE group_name WHEN 'Words' THEN 'Everyday words' ELSE 'Grammar words' END
WHERE stage = 0 AND group_name IN ('Words', 'Small words');
