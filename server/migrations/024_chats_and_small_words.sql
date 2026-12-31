-- More questions for lessons the books hardly cover. All texts here are written for LuckySwan.
WITH texts (key, content) AS (VALUES
  ('chat1', '**Mina Cho** [9:12]
Hi, Leo. Are you at the client''s office yet?

**Leo Grant** [9:13]
Not yet. The train stopped for twenty minutes, so I''ll be a little late.

**Mina Cho** [9:14]
OK. Do you want me to call Ms. Ortiz and let her know?

**Leo Grant** [9:14]
That would be a big help. Tell her I''ll be there by 9:45.

**Mina Cho** [9:15]
Will do. The samples are in the blue bag, by the way.'),
  ('chat2', '**Dana Wells** [2:03]
The printer on the third floor is out of paper again.

**Omar Haddad** [2:04]
I ordered ten boxes last week. They should be in the storage room.

**Dana Wells** [2:06]
I just looked. There are only envelopes.

**Omar Haddad** [2:07]
Really? Let me check with the supplier.

**Omar Haddad** [2:15]
They sent the boxes to our old address. A driver will bring them over before five.

**Dana Wells** [2:16]
Fine. I''ll use the printer downstairs until then.'),
  ('chat3', '**Priya Nair** [10:30]
Quick question for both of you. Can we move Thursday''s staff lunch to Friday?

**Ken Abe** [10:31]
Friday works for me. What happened?

**Priya Nair** [10:32]
The restaurant is closed on Thursday for repairs.

**Sofia Lund** [10:34]
I''m visiting the factory on Friday, but I should be back by noon.

**Priya Nair** [10:35]
Then let''s say 12:30. I''ll change the booking for eight people.

**Ken Abe** [10:36]
Make it nine. The new designer starts that morning.

**Priya Nair** [10:36]
Good point.'),
  ('chat4', '**Tom Reyes** [4:41]
Has the Baxter order gone out?

**Lily Hart** [4:42]
It''s on the truck, but the truck hasn''t left.

**Tom Reyes** [4:42]
Good. They just called. They need twelve lamps, not ten.

**Lily Hart** [4:43]
We have two more on the shelf. Give me five minutes.

**Tom Reyes** [4:44]
You''re a lifesaver. I''ll send you the new invoice to put in the box.'),
  ('put1', 'To: All staff
From: Building Office
Subject: Elevator repairs

The east elevator will be out of service on Monday and Tuesday. — [1] — Workers will replace the doors and the control panel. — [2] — The west elevator will run as usual, but it may be busy in the morning. — [3] — If you need to move heavy boxes, please call the front desk one day ahead. — [4] —

Thank you for your patience.'),
  ('put2', 'Greenfield Library is opening a new study room on March 3. — [1] — It has twelve desks, fast internet, and a quiet corner for phone calls. — [2] — Members can book a desk online for up to three hours a day. — [3] — Visitors without a card may use the room on weekdays only. — [4] —'),
  ('put3', 'Dear Ms. Park,

Thank you for ordering from Willow Home. Your dining table left our warehouse this morning. — [1] — The matching chairs, however, are not in stock at the moment. — [2] — We expect new ones on May 12 and will send them to you at no extra cost. — [3] — If you would rather not wait, we can return the price of the chairs. — [4] — Just reply to this e-mail and tell us what you prefer.

Willow Home')
), data (lesson, key, prompt, words, answer, explanation) AS (VALUES
  ('Chats', 'chat1', 'Why is Mr. Grant late?', ARRAY['He forgot the samples.', 'His train was delayed.', 'He went to the wrong office.', 'His meeting started early.'], 2, 'Leo viết: “The train stopped for twenty minutes”.'),
  ('Chats', 'chat1', 'At 9:15, what does Ms. Cho mean when she writes, “Will do”?', ARRAY['She will call Ms. Ortiz.', 'She will bring the samples.', 'She will take the next train.', 'She will change the meeting room.'], 1, 'Ngay trước đó Leo nhờ báo cho Ms. Ortiz. “Will do” là nhận lời làm việc vừa được nhờ.'),
  ('Chats', 'chat1', 'What is in the blue bag?', ARRAY['Train tickets', 'A laptop', 'Some samples', 'A contract'], 3, 'Tin cuối: “The samples are in the blue bag”.'),
  ('Chats', 'chat2', 'What is the problem?', ARRAY['A printer is broken.', 'Some paper has not arrived.', 'A storage room is locked.', 'An invoice is wrong.'], 2, 'Máy in hết giấy, và số giấy đặt tuần trước không có trong kho.'),
  ('Chats', 'chat2', 'At 2:07, why does Mr. Haddad write, “Really?”', ARRAY['He is surprised by the news.', 'He does not like the printer.', 'He wants more envelopes.', 'He agrees with Ms. Wells.'], 1, 'Omar tưởng giấy đã ở trong kho, nên ngạc nhiên khi Dana nói chỉ có phong bì.'),
  ('Chats', 'chat2', 'What will Ms. Wells most likely do next?', ARRAY['Drive to the old address', 'Order more boxes', 'Print on another floor', 'Call the supplier'], 3, 'Dana viết: “I''ll use the printer downstairs until then”.'),
  ('Chats', 'chat3', 'Why does the lunch have to move?', ARRAY['The factory is closed.', 'A designer is away.', 'The staff are too busy.', 'The restaurant is being repaired.'], 4, 'Priya viết: “The restaurant is closed on Thursday for repairs”.'),
  ('Chats', 'chat3', 'What is suggested about Ms. Lund?', ARRAY['She cannot come to the lunch.', 'She will come after a visit to the factory.', 'She works at the restaurant.', 'She hired the new designer.'], 2, 'Sofia đi nhà máy sáng thứ Sáu và về trước 12 giờ, bữa trưa lúc 12:30.'),
  ('Chats', 'chat3', 'At 10:36, what does Ms. Nair mean when she writes, “Good point”?', ARRAY['She will book for one more person.', 'She likes the new time.', 'She wants to visit the factory.', 'She will choose another restaurant.'], 1, 'Ken nhắc thêm người thiết kế mới, tức là chín người. Priya đồng ý với điều đó.'),
  ('Chats', 'chat4', 'What did the customer ask for?', ARRAY['A lower price', 'A faster truck', 'Two more lamps', 'A different color'], 3, 'Khách cần mười hai đèn thay vì mười, tức là thêm hai cái.'),
  ('Chats', 'chat4', 'At 4:43, what does Ms. Hart mean when she writes, “Give me five minutes”?', ARRAY['She needs a short break.', 'She will add the lamps right away.', 'She will call the customer.', 'She wants to leave with the truck.'], 2, 'Lily vừa nói còn hai cái trên kệ, nên cô ấy xin năm phút để bỏ thêm vào đơn.'),
  ('Chats', 'chat4', 'What will Mr. Reyes send?', ARRAY['A new invoice', 'A map', 'An empty box', 'A list of drivers'], 1, 'Tom viết: “I''ll send you the new invoice”.'),
  ('Put a sentence in', 'put1', 'Where does this sentence best belong? “Please allow a few extra minutes.”', ARRAY['[1]', '[2]', '[3]', '[4]'], 3, 'Câu trước [3] nói thang máy phía tây có thể đông vào buổi sáng, nên mới cần thêm vài phút.'),
  ('Put a sentence in', 'put1', 'Where does this sentence best belong? “Both parts are more than twenty years old.”', ARRAY['[1]', '[2]', '[3]', '[4]'], 2, '“Both parts” chỉ hai thứ vừa nhắc: the doors và the control panel.'),
  ('Put a sentence in', 'put2', 'Where does this sentence best belong? “To do so, sign in with the number on your card.”', ARRAY['[1]', '[2]', '[3]', '[4]'], 3, '“To do so” chỉ việc đặt bàn qua mạng ở câu ngay trước [3].'),
  ('Put a sentence in', 'put2', 'Where does this sentence best belong? “It is on the second floor, next to the children''s area.”', ARRAY['[1]', '[2]', '[3]', '[4]'], 1, '“It” là phòng học vừa được giới thiệu. Nói vị trí trước, rồi mới tả bên trong phòng.'),
  ('Put a sentence in', 'put3', 'Where does this sentence best belong? “It should reach you on Thursday.”', ARRAY['[1]', '[2]', '[3]', '[4]'], 1, '“It” là cái bàn đã rời kho sáng nay. Ghế là số nhiều nên phải dùng they.'),
  ('Put a sentence in', 'put3', 'Where does this sentence best belong? “They are our most popular model and sold out last week.”', ARRAY['[1]', '[2]', '[3]', '[4]'], 2, '“They” là những chiếc ghế hết hàng ở câu ngay trước [2].')
), keyed AS (
  SELECT data.*, texts.content, row_number() OVER (ORDER BY data.lesson, data.key, data.prompt) AS place FROM data JOIN texts USING (key)
), saved AS (
  INSERT INTO passages (content) SELECT content FROM texts RETURNING id, content
), added AS (
  INSERT INTO questions (part_id, lesson_id, passage_id, kind, prompt, explanation, source, visibility, status)
  SELECT parts.id, lessons.id, saved.id, 'choice', keyed.prompt, keyed.explanation, 'LuckySwan', 'public', 'reviewed'
  FROM keyed JOIN saved USING (content) JOIN lessons ON lessons.stage = 6 AND lessons.title = keyed.lesson
  JOIN parts ON parts.certificate_id = lessons.certificate_id AND parts.name = 'Part 7'
  ORDER BY keyed.place
  RETURNING id, prompt
)
INSERT INTO options (question_id, label, content, is_correct)
SELECT added.id, chr(64 + place::int), word, place = answer
FROM added JOIN data USING (prompt), unnest(words) WITH ORDINALITY AS each (word, place);

WITH data (title, kind, prompt, words, answer, explanation) AS (VALUES
  ('This, that, those', 'choice', '_____ boxes by the door are ready to ship.', ARRAY['This', 'That', 'Those', 'It'], 3, 'Boxes ở số nhiều nên dùng these hoặc those.'),
  ('This, that, those', 'choice', 'The rooms here are larger than _____ on the first floor.', ARRAY['that', 'those', 'this', 'them'], 2, 'Those thay cho the rooms để khỏi lặp lại danh từ số nhiều.'),
  ('This, that, those', 'choice', 'The price of this model is lower than _____ of the old one.', ARRAY['that', 'those', 'these', 'it'], 1, 'That thay cho the price, một danh từ số ít.'),
  ('This, that, those', 'choice', '_____ who arrive early may wait in the lobby.', ARRAY['They', 'That', 'Those', 'This'], 3, 'Those who nghĩa là những người mà.'),
  ('This, that, those', 'choice', 'Please sign _____ form before you leave today.', ARRAY['these', 'those', 'them', 'this'], 4, 'Form ở số ít nên dùng this.'),
  ('This, that, those', 'write', 'Những báo cáo này thì mới.
(these / report / be / new)', ARRAY['These reports are new.'], NULL, 'These đi với danh từ số nhiều: reports, động từ là are.'),
  ('This, that, those', 'write', 'Cái máy tính đó là của tôi.
(that / computer / be / mine)', ARRAY['That computer is mine.'], NULL, 'That đi với danh từ số ít: computer, động từ là is.'),
  ('This, that, those', 'fill', 'Our sales are higher than _____ of last year. (that / those)', ARRAY['those'], NULL, 'Sales là danh từ số nhiều nên thay bằng those.')
), added AS (
  INSERT INTO questions (part_id, lesson_id, kind, prompt, accepted, explanation, source, visibility, status)
  SELECT parts.id, lessons.id, kind, prompt, CASE WHEN kind = 'choice' THEN '{}' ELSE words END, explanation, 'LuckySwan', 'public', 'reviewed'
  FROM data JOIN lessons USING (title) JOIN parts ON parts.certificate_id = lessons.certificate_id AND parts.name = 'Part 5'
  RETURNING id, prompt, kind
)
INSERT INTO options (question_id, label, content, is_correct)
SELECT added.id, chr(64 + place::int), content, place = answer
FROM added JOIN data USING (prompt), unnest(words) WITH ORDINALITY AS each (content, place)
WHERE added.kind = 'choice';
