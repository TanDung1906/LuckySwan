-- One lesson for each question word, like the chapters of a TOEIC listening book. All texts here are written for LuckySwan.
UPDATE lessons SET position = position + 1000 WHERE stage = 6;
UPDATE lessons SET position = position - 1000 + CASE WHEN position < 1005 THEN 0 WHEN position < 1007 THEN 6 ELSE 7 END WHERE stage = 6;
UPDATE lessons SET title = 'All question words' WHERE stage = 6 AND title = 'Wh- questions';
UPDATE lessons SET title = 'Yes/no questions' WHERE stage = 6 AND title = 'Yes/no and tag questions';

INSERT INTO lessons (certificate_id, stage, position, level, group_name, title, body)
SELECT certificates.id, 6, data.* FROM certificates, (VALUES
  (5, 1, 'Part 2', 'Who and whose', $${
    "intro": "Who hỏi người. Câu trả lời là tên, chức vụ, phòng ban hoặc công ty. Whose hỏi vật này của ai.",
    "cards": [
      {
        "word": "tên người",
        "note": "trả lời thẳng nhất",
        "examples": [
          "Who called? – **Ms. Lopez**."
        ]
      },
      {
        "word": "chức vụ, phòng ban",
        "note": "rất hay gặp",
        "examples": [
          "Who handles refunds? – **The front desk**."
        ]
      },
      {
        "word": "I, someone, no one",
        "note": "đại từ cũng chỉ người",
        "examples": [
          "Who left the lights on? – **I did**. Sorry."
        ]
      },
      {
        "word": "whose + vật",
        "note": "trả lời bằng sở hữu",
        "examples": [
          "Whose coat is this? – It's **Dan's**."
        ]
      }
    ],
    "details": [
      {
        "title": "Who's và whose nghe giống hệt nhau",
        "text": "Nghe từ đứng ngay sau.",
        "examples": [
          "**Who's** coming? (ai đang đến)",
          "**Whose car** is that? (xe của ai)"
        ]
      },
      {
        "title": "Không biết cũng là đáp án",
        "text": "Nhiều câu đúng chỉ nói là chưa biết.",
        "examples": [
          "Who will replace Ann? – **It hasn't been decided**.",
          "Who's the new clerk? – **I haven't met her yet**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe tên người là chọn ngay",
        "right": "Xem người đó có trả lời câu hỏi không",
        "why": "Câu sai hay có tên người nhưng nói chuyện khác."
      },
      {
        "wrong": "Bỏ câu có tên phòng ban",
        "right": "Phòng ban trả lời được cho who",
        "why": "Who approves this? – The legal team."
      }
    ],
    "tip": "Nghe who thì chờ một người. Câu trả lời là nơi chốn hoặc thời gian là sai, trừ khi nơi đó là một phòng ban."
  }$$::jsonb),
  (6, 1, 'Part 2', 'Where', $${
    "intro": "Where hỏi nơi chốn. Câu trả lời thường có in, on, at, next to hoặc chỉ đường.",
    "cards": [
      {
        "word": "giới từ + nơi",
        "note": "dạng phổ biến nhất",
        "examples": [
          "Where's the copier? – **Next to the elevator**."
        ]
      },
      {
        "word": "chỉ đường",
        "note": "lối đi",
        "examples": [
          "Where's the bank? – **Two blocks down** on the left."
        ]
      },
      {
        "word": "hỏi nguồn",
        "note": "mua, lấy ở đâu",
        "examples": [
          "Where did you get that bag? – **At the airport**."
        ]
      },
      {
        "word": "chỉ sang người khác",
        "note": "người đó biết",
        "examples": [
          "Where's the file? – **Ask Tom**. He had it last."
        ]
      }
    ],
    "details": [
      {
        "title": "Where và when",
        "text": "Cặp bẫy số một của Part 2. Câu sai thường trả lời đúng cho từ còn lại.",
        "examples": [
          "**Where** is the meeting? – In room 5.",
          "**When** is the meeting? – At five."
        ]
      },
      {
        "title": "Người giữ đồ cũng là nơi",
        "text": "Đồ đang ở chỗ một người.",
        "examples": [
          "Where's the key? – **Mr. Han has it**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Where's the meeting? – At three.",
        "right": "At the main office.",
        "why": "At three trả lời cho when."
      },
      {
        "wrong": "Chờ đúng chữ in, on, at",
        "right": "Câu trả lời có thể không có giới từ",
        "why": "“Mr. Han has it” vẫn trả lời where."
      }
    ],
    "tip": "Nhắc thầm “where, nơi nào” trong lúc nghe ba câu trả lời."
  }$$::jsonb),
  (7, 1, 'Part 2', 'When', $${
    "intro": "When và What time hỏi lúc nào. Câu trả lời là giờ, ngày, hoặc một mốc như sau cuộc họp.",
    "cards": [
      {
        "word": "giờ, ngày",
        "note": "mốc rõ",
        "examples": [
          "When does it open? – **At nine**."
        ]
      },
      {
        "word": "mốc theo việc khác",
        "note": "after, before, as soon as",
        "examples": [
          "When can we leave? – **As soon as Kim arrives**."
        ]
      },
      {
        "word": "khoảng chừng",
        "note": "sometime, by, not until",
        "examples": [
          "When is it due? – **Not until Friday**."
        ]
      },
      {
        "word": "quá khứ",
        "note": "ago, last",
        "examples": [
          "When did you move? – **Two years ago**."
        ]
      }
    ],
    "details": [
      {
        "title": "Not until nghĩa là phải đến lúc đó mới",
        "text": "Không phải câu phủ định.",
        "examples": [
          "The store does**n't** open **until ten**. = Mười giờ mới mở."
        ]
      },
      {
        "title": "When khác How long",
        "text": "When hỏi mốc, how long hỏi khoảng.",
        "examples": [
          "**When** did it start? – At two.",
          "**How long** did it take? – Two hours."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "When did it arrive? – Tomorrow.",
        "right": "Yesterday afternoon.",
        "why": "Did là quá khứ nên không thể là tomorrow."
      },
      {
        "wrong": "When will it end? – For an hour.",
        "right": "In an hour.",
        "why": "For an hour trả lời cho how long."
      }
    ],
    "tip": "Nghe thêm động từ phụ: did thì câu trả lời ở quá khứ, will hoặc is thì ở tương lai."
  }$$::jsonb),
  (8, 2, 'Part 2', 'Why', $${
    "intro": "Why hỏi lý do. Câu trả lời đúng rất hay bỏ because, nên phải nghe nghĩa.",
    "cards": [
      {
        "word": "because, because of",
        "note": "lý do rõ",
        "examples": [
          "Why are you late? – **Because of** the snow."
        ]
      },
      {
        "word": "to + động từ",
        "note": "mục đích",
        "examples": [
          "Why did he call? – **To** change the date."
        ]
      },
      {
        "word": "câu thường",
        "note": "không có because",
        "examples": [
          "Why is it closed? – **It's a holiday**."
        ]
      },
      {
        "word": "Why don't we, Why don't you",
        "note": "lời rủ, gợi ý",
        "examples": [
          "Why don't we take a taxi? – **Good idea**."
        ]
      }
    ],
    "details": [
      {
        "title": "Why don't có hai nghĩa",
        "text": "Đa số là gợi ý, vài câu hỏi lý do thật.",
        "examples": [
          "**Why don't you** ask Mina? (gợi ý)",
          "**Why didn't you** call me? (hỏi lý do)"
        ]
      },
      {
        "title": "Because cũng có thể là bẫy",
        "text": "Câu có because nhưng nói chuyện khác vẫn sai.",
        "examples": [
          "Why was Ann absent? – Because the store is big. (sai)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Thấy because là chọn",
        "right": "Nghe hết lý do phía sau",
        "why": "Lý do phải khớp câu hỏi."
      },
      {
        "wrong": "Why don't we eat out? – Because I'm busy.",
        "right": "I'd love to.",
        "why": "Đây là lời rủ, không phải hỏi lý do."
      }
    ],
    "tip": "Sau câu trả lời, thử thêm “bởi vì” ở đầu. Hợp nghĩa thì đó là đáp án."
  }$$::jsonb),
  (9, 2, 'Part 2', 'What and which', $${
    "intro": "What rất rộng nên phải nghe cả từ đi sau. Which hỏi chọn cái nào trong một nhóm.",
    "cards": [
      {
        "word": "what + danh từ",
        "note": "nghe danh từ",
        "examples": [
          "**What time**, **what color**, **what kind**, **what floor**"
        ]
      },
      {
        "word": "what ... think",
        "note": "ý kiến",
        "examples": [
          "What did you think of the talk? – **Very useful**."
        ]
      },
      {
        "word": "what about, what if",
        "note": "gợi ý",
        "examples": [
          "What about meeting at noon? – **That works for me**."
        ]
      },
      {
        "word": "which + the one",
        "note": "câu trả lời hay có the one",
        "examples": [
          "Which bag is yours? – **The one** on the chair."
        ]
      }
    ],
    "details": [
      {
        "title": "What hỏi được nhiều thứ",
        "text": "Học theo cụm.",
        "examples": [
          "What's the **price**? – Ten dollars.",
          "What's the **problem**? – It won't start.",
          "What does he **do**? – He's an accountant.",
          "What's the **weather** like? – Cold."
        ]
      },
      {
        "title": "Which đi với both, neither, either",
        "text": "Câu trả lời có thể không chọn cái nào.",
        "examples": [
          "Which day is better? – **Either is fine**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "What does she do? – She's reading.",
        "right": "She's a nurse.",
        "why": "What does she do hỏi nghề nghiệp."
      },
      {
        "wrong": "Chỉ nghe what rồi chọn",
        "right": "Nghe thêm một từ sau what",
        "why": "What một mình chưa cho biết hỏi gì."
      }
    ],
    "tip": "Với what, đáp án nằm ở từ ngay sau nó: what time là giờ, what floor là tầng."
  }$$::jsonb),
  (10, 2, 'Part 2', 'How', $${
    "intro": "How một mình hỏi cách làm hoặc tình trạng. Thêm một từ sau how thì thành câu hỏi khác hẳn.",
    "cards": [
      {
        "word": "how",
        "note": "cách làm, phương tiện, tình trạng",
        "examples": [
          "How do you get here? – **By bus**.",
          "How was the trip? – **Tiring**."
        ]
      },
      {
        "word": "how many, how much",
        "note": "số lượng, giá",
        "examples": [
          "How much is it? – **Thirty dollars**."
        ]
      },
      {
        "word": "how long, how often",
        "note": "bao lâu, mấy lần",
        "examples": [
          "How often do you meet? – **Every Monday**."
        ]
      },
      {
        "word": "how far, how soon",
        "note": "bao xa, bao lâu nữa",
        "examples": [
          "How soon can you come? – **In ten minutes**."
        ]
      },
      {
        "word": "how about",
        "note": "gợi ý",
        "examples": [
          "How about a break? – **Sure**."
        ]
      }
    ],
    "details": [
      {
        "title": "How long và how often",
        "text": "Hay bị đổi chỗ cho nhau.",
        "examples": [
          "**How long** did you stay? – For a week.",
          "**How often** do you go? – Twice a year."
        ]
      },
      {
        "title": "How come nghĩa là why",
        "text": "Dùng khi nói chuyện.",
        "examples": [
          "**How come** you're still here? – I missed the bus."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "How long is the class? – Twice a week.",
        "right": "About an hour.",
        "why": "Twice a week trả lời cho how often."
      },
      {
        "wrong": "How do you like the soup? – I cook it slowly.",
        "right": "It's delicious.",
        "why": "How do you like hỏi ý kiến, không hỏi cách nấu."
      }
    ],
    "tip": "Ghi nhớ hai từ đầu thay vì một: how long, how many, how soon."
  }$$::jsonb),
  (13, 2, 'Part 2', 'Tag and negative questions', $${
    "intro": "“Isn't it?”, “Didn't you?” làm người học rối vì có not. Mẹo: bỏ not đi rồi trả lời như câu thường.",
    "cards": [
      {
        "word": "câu hỏi đuôi",
        "note": "thêm ở cuối để xác nhận",
        "examples": [
          "You sent it, **didn't you**? – Yes, this morning."
        ]
      },
      {
        "word": "câu hỏi phủ định",
        "note": "bắt đầu bằng Isn't, Don't, Haven't",
        "examples": [
          "**Isn't** the store open? – No, not on Sundays."
        ]
      },
      {
        "word": "yes",
        "note": "việc đó có xảy ra",
        "examples": [
          "**Haven't** you eaten? – **Yes**, I have. (đã ăn)"
        ]
      },
      {
        "word": "no",
        "note": "việc đó không xảy ra",
        "examples": [
          "**Haven't** you eaten? – **No**, not yet. (chưa ăn)"
        ]
      }
    ],
    "details": [
      {
        "title": "Ngược với tiếng Việt",
        "text": "Tiếng Việt nói “Vâng, tôi chưa ăn”. Tiếng Anh nói No.",
        "examples": [
          "Aren't you coming? – **No**, I'm too busy."
        ]
      },
      {
        "title": "Câu đúng hay bỏ yes và no",
        "text": "Nghe thông tin phía sau.",
        "examples": [
          "The bus is late again, isn't it? – **It's the traffic**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Haven't you finished? – Yes, not yet.",
        "right": "No, not yet.",
        "why": "Chưa xong thì phải là No."
      },
      {
        "wrong": "Rối vì phần đuôi",
        "right": "Chỉ nghe phần trước dấu phẩy",
        "why": "Đuôi chỉ để xác nhận, không thêm nghĩa."
      }
    ],
    "tip": "Bỏ not và bỏ phần đuôi. “You didn't call, did you?” chỉ còn “You called?”. Có gọi thì Yes, không gọi thì No."
  }$$::jsonb)
) AS data (position, level, group_name, title, body) WHERE certificates.name = 'TOEIC';
