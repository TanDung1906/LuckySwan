-- The first four lessons with their questions, all written for LuckySwan.
-- In an example, **...** marks the words to look at.
WITH data (title, body) AS (VALUES
  ('Because or because of', $$ {
    "intro": "Because và because of đều nghĩa là “vì”, although và despite đều nghĩa là “mặc dù”. Khác nhau ở thứ đứng ngay sau.",
    "cards": [
      {"word": "because", "note": "rồi tới một câu có chủ ngữ và động từ", "examples": ["The shop is closed because **the owner is ill**.", "I took a taxi because **it was late**."]},
      {"word": "because of", "note": "rồi tới một danh từ", "examples": ["The shop is closed because of **the rain**.", "I took a taxi because of **the bad weather**."]},
      {"word": "although", "note": "rồi tới một câu có chủ ngữ và động từ", "examples": ["Although **it was expensive**, she bought it."]},
      {"word": "despite", "note": "rồi tới một danh từ", "examples": ["Despite **the high price**, she bought it."]}
    ],
    "tip": "Nhìn ngay sau chỗ trống. Có chủ ngữ và động từ thì chọn because hoặc although. Chỉ có danh từ thì chọn because of hoặc despite."
  } $$::jsonb),
  ('By, until, for, since, during', $$ {
    "intro": "Các từ này đều nói về thời gian. Tự hỏi: hạn chót, kéo dài tới lúc nào, trong bao lâu, hay từ khi nào?",
    "cards": [
      {"word": "by", "note": "xong trước hoặc đúng lúc đó", "examples": ["Please send the report by **Friday**."]},
      {"word": "until", "note": "kéo dài tới lúc đó mới dừng", "examples": ["The shop is open until **9 p.m.**"]},
      {"word": "for", "note": "rồi tới một khoảng thời gian", "examples": ["We waited for **two hours**."]},
      {"word": "since", "note": "rồi tới mốc bắt đầu, hay đi với hiện tại hoàn thành", "examples": ["She has worked here since **2020**."]},
      {"word": "during", "note": "rồi tới một danh từ", "examples": ["It rained during **the meeting**."]},
      {"word": "while", "note": "rồi tới một câu có chủ ngữ và động từ", "examples": ["He took notes while **she was speaking**."]}
    ],
    "tip": "Send, finish, arrive là việc xong một lần, thường đi với by. Stay, wait, be open là việc kéo dài, thường đi với until."
  } $$::jsonb),
  ('Both, either, neither', $$ {
    "intro": "Các từ này luôn đi thành cặp. Thấy một nửa là biết nửa còn lại.",
    "cards": [
      {"word": "both ... and", "note": "cả hai", "examples": ["**Both** the hotel **and** the restaurant are full."]},
      {"word": "either ... or", "note": "một trong hai", "examples": ["You can pay by **either** cash **or** card."]},
      {"word": "neither ... nor", "note": "không cái nào, đã có nghĩa phủ định", "examples": ["**Neither** the email **nor** the letter has arrived."]},
      {"word": "not only ... but also", "note": "không chỉ mà còn", "examples": ["The phone is **not only** cheap **but also** light."]}
    ],
    "tip": "Tìm nửa còn lại trong câu trước. Khi làm chủ ngữ, both ... and đi với động từ số nhiều. Với either ... or và neither ... nor, động từ theo danh từ đứng gần nó."
  } $$::jsonb),
  ('However, therefore', $$ {
    "intro": "Các từ này nối ý của hai câu. Muốn chọn đúng, đọc cả câu trước và câu sau.",
    "cards": [
      {"word": "however", "note": "tuy nhiên, hai ý trái ngược", "examples": ["The room is small. However, **it is very bright**."]},
      {"word": "therefore", "note": "vì vậy, nói kết quả", "examples": ["The flight was cancelled. Therefore, **we took the train**."]},
      {"word": "in addition", "note": "ngoài ra, thêm một ý cùng hướng", "examples": ["The hotel has a pool. In addition, **breakfast is free**."]},
      {"word": "otherwise", "note": "nếu không thì", "examples": ["Please book early. Otherwise, **you may not get a seat**."]}
    ],
    "tip": "Trước các từ này là dấu chấm hoặc dấu chấm phẩy, sau nó là dấu phẩy. Nếu chỉ có dấu phẩy ở phía trước thì cần but hoặc so."
  } $$::jsonb)
)
UPDATE lessons SET body = data.body FROM data WHERE lessons.title = data.title AND stage = 3;

WITH data (title, prompt, choices, answer, explanation) AS (VALUES
  ('Because or because of', 'The flight was late _____ bad weather.', ARRAY['because', 'because of', 'although', 'so'], 2, 'Sau chỗ trống là “bad weather”, một cụm danh từ, không có động từ. Vì vậy dùng because of.'),
  ('Because or because of', '_____ the price is high, many people buy this phone.', ARRAY['Despite', 'Because of', 'Although', 'During'], 3, '“The price is high” có chủ ngữ và động từ, nên chỉ although dùng được. Hai ý cũng trái ngược nhau: giá cao mà vẫn nhiều người mua.'),
  ('Because or because of', 'We moved the meeting _____ Ms. Lee was in another city.', ARRAY['because', 'because of', 'despite', 'during'], 1, '“Ms. Lee was in another city” có chủ ngữ và động từ, và nó là lý do. Vì vậy dùng because.'),
  ('Because or because of', '_____ the heavy traffic, the team arrived on time.', ARRAY['Because', 'Although', 'Because of', 'Despite'], 4, '“The heavy traffic” là cụm danh từ nên chỉ còn because of và despite. Kẹt xe mà vẫn đúng giờ là hai ý trái ngược, chọn despite.'),
  ('Because or because of', 'The store will close early today _____ a staff training session.', ARRAY['because', 'because of', 'although', 'while'], 2, '“A staff training session” là cụm danh từ. Because, although và while đều cần chủ ngữ và động từ phía sau.'),
  ('Because or because of', '_____ he had little experience, Mr. Park got the job.', ARRAY['Despite', 'Because of', 'Although', 'Due to'], 3, '“He had little experience” có chủ ngữ và động từ. Despite, because of và due to đều cần danh từ phía sau.'),
  ('Because or because of', 'Sales went up last month _____ the rise in prices.', ARRAY['despite', 'although', 'because', 'but'], 1, '“The rise in prices” là cụm danh từ, trong bốn đáp án chỉ despite đi được với danh từ.'),
  ('Because or because of', 'Ms. Tran took a taxi _____ her car was at the repair shop.', ARRAY['due to', 'despite', 'because of', 'because'], 4, '“Her car was at the repair shop” có chủ ngữ và động từ, nên chỉ because dùng được.'),

  ('By, until, for, since, during', 'Please send your report _____ Friday afternoon.', ARRAY['since', 'by', 'during', 'while'], 2, 'Gửi báo cáo là việc xong một lần và Friday afternoon là hạn chót, nên dùng by.'),
  ('By, until, for, since, during', 'The office will stay open _____ 8 p.m. tonight.', ARRAY['by', 'since', 'until', 'while'], 3, 'Stay open là việc kéo dài, tới 8 giờ tối mới dừng, nên dùng until.'),
  ('By, until, for, since, during', 'Mr. Kim has worked for this company _____ 2015.', ARRAY['since', 'for', 'until', 'during'], 1, 'Has worked là hiện tại hoàn thành và 2015 là mốc bắt đầu, nên dùng since. For cần một khoảng thời gian, ví dụ for ten years.'),
  ('By, until, for, since, during', 'The technicians worked on the machine _____ three hours.', ARRAY['since', 'by', 'while', 'for'], 4, '“Three hours” là một khoảng thời gian, nên dùng for.'),
  ('By, until, for, since, during', 'Please do not use your phone _____ the presentation.', ARRAY['while', 'during', 'since', 'and'], 2, '“The presentation” là danh từ nên dùng during. While cần chủ ngữ và động từ phía sau.'),
  ('By, until, for, since, during', 'The lights went out _____ we were having dinner.', ARRAY['during', 'by', 'while', 'despite'], 3, '“We were having dinner” có chủ ngữ và động từ, nên dùng while. Ba từ còn lại cần danh từ phía sau.'),
  ('By, until, for, since, during', 'All applications must arrive _____ March 31.', ARRAY['by', 'until', 'since', 'for'], 1, 'Arrive là việc xong một lần và March 31 là hạn chót, nên dùng by. Until chỉ dùng cho việc kéo dài.'),
  ('By, until, for, since, during', 'The elevator has been out of service _____ last Monday.', ARRAY['for', 'while', 'by', 'since'], 4, 'Has been là hiện tại hoàn thành và last Monday là mốc bắt đầu, nên dùng since.'),

  ('Both, either, neither', '_____ the hotel and the restaurant are full tonight.', ARRAY['Either', 'Both', 'Neither', 'Not only'], 2, 'Trong câu có and và động từ số nhiều are, nên nửa còn lại là both.'),
  ('Both, either, neither', 'You can pay by _____ cash or credit card.', ARRAY['both', 'neither', 'either', 'not only'], 3, 'Trong câu có or, nên nửa còn lại là either.'),
  ('Both, either, neither', 'Neither the email _____ the letter has arrived.', ARRAY['nor', 'or', 'and', 'but'], 1, 'Neither luôn đi với nor.'),
  ('Both, either, neither', 'The new phone is not only cheap _____ light.', ARRAY['and also', 'or', 'nor', 'but also'], 4, 'Not only đi với but also: không chỉ rẻ mà còn nhẹ.'),
  ('Both, either, neither', 'Both the manager and her assistant _____ at the meeting yesterday.', ARRAY['was', 'were', 'is', 'has been'], 2, 'Both ... and là hai người nên động từ số nhiều. Yesterday cho biết đây là quá khứ, chọn were.'),
  ('Both, either, neither', 'Neither the printer nor the copy machines _____ today.', ARRAY['works', 'is working', 'work', 'has worked'], 3, 'Với neither ... nor, động từ theo danh từ đứng gần nó. “The copy machines” là số nhiều nên dùng work.'),
  ('Both, either, neither', 'The workshop is free for _____ staff and visitors.', ARRAY['both', 'either', 'neither', 'not only'], 1, 'Trong câu có and, nên nửa còn lại là both.'),
  ('Both, either, neither', 'Please send the form either by email _____ by post.', ARRAY['and', 'nor', 'but', 'or'], 4, 'Either luôn đi với or.'),

  ('However, therefore', 'The hotel room was small. _____, it was very clean.', ARRAY['Therefore', 'However', 'Otherwise', 'For example'], 2, 'Phòng nhỏ là điểm chưa tốt, rất sạch là điểm tốt. Hai ý trái ngược nên dùng however.'),
  ('However, therefore', 'The main road is closed today. _____, drivers must take another route.', ARRAY['However', 'Otherwise', 'Therefore', 'For example'], 3, 'Đường chính đóng nên tài xế phải đi đường khác. Câu sau là kết quả, dùng therefore.'),
  ('However, therefore', 'The gym has a new pool. _____, it offers free yoga classes.', ARRAY['In addition', 'Otherwise', 'Therefore', 'Instead'], 1, 'Cả hai câu đều kể điểm tốt của phòng tập. Câu sau thêm một ý cùng hướng, dùng in addition.'),
  ('However, therefore', 'Please book your seat early. _____, you may have to wait for the next bus.', ARRAY['Therefore', 'For example', 'In addition', 'Otherwise'], 4, 'Nếu không đặt sớm thì có thể phải đợi chuyến sau. “Nếu không thì” là otherwise.'),
  ('However, therefore', 'The first test of the machine failed; _____, the team did not give up.', ARRAY['therefore', 'however', 'otherwise', 'for example'], 2, 'Thử nghiệm hỏng mà nhóm không bỏ cuộc là hai ý trái ngược, dùng however.'),
  ('However, therefore', 'The shop sells many kinds of drinks. _____, you can buy tea, coffee and fresh juice.', ARRAY['However', 'Otherwise', 'For example', 'Instead'], 3, 'Trà, cà phê và nước ép là ví dụ của “many kinds of drinks”, dùng for example.'),
  ('However, therefore', 'Ms. Lopez speaks four languages. _____, she is a good choice for our international team.', ARRAY['Therefore', 'However', 'Otherwise', 'For example'], 1, 'Biết bốn thứ tiếng là lý do, hợp với nhóm quốc tế là kết quả. Dùng therefore.'),
  ('However, therefore', 'The meeting was long, _____ we did not finish the list.', ARRAY['however', 'therefore', 'otherwise', 'but'], 4, 'Phía trước chỉ có dấu phẩy và phía sau không có dấu phẩy, nên cần từ nối hai câu là but. However cần dấu chấm hoặc dấu chấm phẩy phía trước.')
), added AS (
  INSERT INTO questions (part_id, lesson_id, prompt, explanation, source, visibility, status)
  SELECT parts.id, lessons.id, prompt, explanation, 'LuckySwan', 'public', 'reviewed'
  FROM data JOIN lessons ON lessons.title = data.title AND stage = 3
    JOIN parts ON parts.certificate_id = lessons.certificate_id AND parts.name = 'Part 5'
  RETURNING id, prompt
)
INSERT INTO options (question_id, label, content, is_correct)
SELECT added.id, chr(64 + place::int), content, place = answer
FROM added JOIN data USING (prompt), unnest(choices) WITH ORDINALITY AS each (content, place);
