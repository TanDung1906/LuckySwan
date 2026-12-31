-- The grammar lessons follow the thirteen chapters of a TOEIC reading book: one tense, one form or one kind of word in each. All texts and questions here are written for LuckySwan.
UPDATE lessons SET position = position + 1000 WHERE stage = 3;

WITH plan (position, level, group_name, title, old) AS (VALUES
  (1, 1, 'Sentence patterns', 'Verbs that need no object', 'Verbs that need no object'),
  (2, 1, 'Sentence patterns', 'Be, become, look, seem', 'Be, become, look, seem'),
  (3, 1, 'Sentence patterns', 'Verb + object', 'Verb + object'),
  (4, 2, 'Sentence patterns', 'Give someone something', 'Give someone something'),
  (5, 2, 'Sentence patterns', 'Keep the office clean', 'Keep the office clean'),
  (6, 2, 'Sentence patterns', 'Phrases and clauses', 'Phrases and clauses'),
  (7, 1, 'Nouns', 'What a noun does', 'What a noun does'),
  (8, 1, 'Nouns', 'Nouns and their endings', 'Nouns and their endings'),
  (9, 1, 'Nouns', 'Where nouns stand', 'Where nouns stand'),
  (10, 1, 'Nouns', 'Count and noncount nouns', 'Count and noncount nouns'),
  (11, 1, 'Nouns', 'Some and any', 'Some and any'),
  (12, 2, 'Nouns', 'Two nouns together', 'Two nouns together'),
  (13, 1, 'Pronouns', 'I, my, me', 'I, my, me'),
  (14, 2, 'Pronouns', 'Mine, yours, theirs', 'Mine and myself'),
  (15, 2, 'Pronouns', 'Myself, yourself', 'Myself, yourself'),
  (16, 2, 'Pronouns', 'This, that, those', 'This, that, those'),
  (17, 2, 'Pronouns', 'One, another, the other', 'One, another, the other'),
  (18, 2, 'Pronouns', 'Each, every, most, few', 'Each, every, most, few'),
  (19, 2, 'Pronouns', 'Much, many, few, little', 'Much, many, few, little'),
  (20, 1, 'Adjectives', 'Adjectives', 'Adjectives, -ing and -ed'),
  (21, 2, 'Adjectives', 'Interested or interesting', 'Interested or interesting'),
  (22, 2, 'Adjectives', 'Adjectives that look alike', 'Adjectives that look alike'),
  (23, 2, 'Adjectives', 'Adjective + preposition', 'Adjective + preposition'),
  (24, 1, 'Adverbs', 'Adverbs', 'Adverbs'),
  (25, 2, 'Adverbs', 'Always, hardly, hard', 'Always, hardly, hard'),
  (26, 2, 'Comparing', 'As fast as', 'As fast as'),
  (27, 1, 'Comparing', 'Cheaper, more expensive', 'Compare things'),
  (28, 1, 'Comparing', 'The cheapest, the most', 'The cheapest, the most'),
  (29, 3, 'Comparing', 'Fixed ways to compare', 'Fixed ways to compare'),
  (30, 1, 'Tenses', 'Verbs', 'Verbs'),
  (31, 1, 'Tenses', 'Present simple', 'Present simple and continuous'),
  (32, 1, 'Tenses', 'Present continuous', 'Present continuous'),
  (33, 1, 'Tenses', 'Past simple', 'Past simple, present perfect'),
  (34, 2, 'Tenses', 'Past continuous', 'Past continuous'),
  (35, 2, 'Tenses', 'Present perfect', 'Present perfect'),
  (36, 2, 'Tenses', 'Since, ago, already', 'Since, ago, already'),
  (37, 2, 'Tenses', 'I did or I have done', 'I did or I have done'),
  (38, 3, 'Tenses', 'Past perfect', 'Past perfect'),
  (39, 1, 'Tenses', 'Will and going to', 'Will and going to'),
  (40, 2, 'Tenses', 'When, until, as soon as', 'Will, and time clauses'),
  (41, 3, 'Tenses', 'Will be doing, will have done', 'Will be doing, will have done'),
  (42, 3, 'Tenses', 'Choose the tense', 'Choose the tense'),
  (43, 2, 'Active and passive', 'See the passive', 'See the passive'),
  (44, 2, 'Active and passive', 'Passive: now and past', 'Passive in each tense'),
  (45, 2, 'Active and passive', 'Passive with will, can, must', 'Passive with will, can, must'),
  (46, 3, 'Active and passive', 'Passive: being and been', 'Passive: being and been'),
  (47, 3, 'Active and passive', 'Passive with two parts', 'Passive with two parts'),
  (48, 2, 'Active and passive', 'Be interested in, be based on', 'Be interested in, be based on'),
  (49, 3, 'Active and passive', 'Look for the object', 'Look for the object'),
  (50, 2, 'To do', 'To do as a noun', 'To do as a noun'),
  (51, 2, 'To do', 'To do for a purpose', 'To do for a purpose'),
  (52, 2, 'To do', 'Verbs with to', 'Verbs with to'),
  (53, 2, 'To do', 'For someone to do, not to do', 'For someone to do, not to do'),
  (54, 2, 'To do', 'Too, enough, so that', 'Too, enough, so that'),
  (55, 3, 'To do', 'Ask someone to do it', 'Ask someone to do it'),
  (56, 2, 'Doing', 'Doing as a noun', 'Doing as a noun'),
  (57, 2, 'Doing', 'Verbs with -ing', 'Verbs with -ing'),
  (58, 3, 'Doing', 'Look forward to doing', 'Look forward to doing'),
  (59, 3, 'Doing', 'Stop doing or stop to do', 'Stop doing or stop to do'),
  (60, 3, '-ing and -ed', 'Rising prices, attached files', 'Rising prices, attached files'),
  (61, 4, '-ing and -ed', 'Start with -ing or -ed', 'Start with -ing or -ed'),
  (62, 4, '-ing and -ed', 'When using, while waiting', 'When using, while waiting'),
  (63, 1, 'Linking words', 'And, but, or, so', 'And, but, or, so'),
  (64, 2, 'Linking words', 'Both, either, neither', 'Both, either, neither'),
  (65, 2, 'Linking words', 'Because or because of', 'Because or because of'),
  (66, 2, 'Linking words', 'Although, so that, so ... that', 'Although, so that, so ... that'),
  (67, 3, 'Linking words', 'However, therefore', 'However, therefore'),
  (68, 4, 'Linking words', 'That, whether, what', 'That, whether, what'),
  (69, 1, 'Prepositions', 'In, on, at for time', 'In, on, at for time'),
  (70, 1, 'Prepositions', 'In, on, at for place', 'In, on, at for place'),
  (71, 2, 'Prepositions', 'By, until, for, since, during', 'By, until, for, since, during'),
  (72, 2, 'Prepositions', 'By, for, about, with', 'By, for, about, with'),
  (73, 3, 'Prepositions', 'According to, due to', 'According to, due to'),
  (74, 3, 'Prepositions', 'Verb or noun + preposition', 'Verb or noun + preposition'),
  (75, 2, 'Relative clauses', 'Who, which, that', 'Who, which, that'),
  (76, 3, 'Relative clauses', 'The person I met', 'The person I met'),
  (77, 3, 'Relative clauses', 'Whose', 'Whose, where, when'),
  (78, 3, 'Relative clauses', 'Where, when, why', 'Where, when, why'),
  (79, 4, 'Relative clauses', 'What or that', 'What or that'),
  (80, 3, 'Relative clauses', 'Shorter with -ing and -ed', 'Shorter with -ing and -ed'),
  (81, 2, 'If and wishes', 'If, type 1', 'If, types 1 and 2'),
  (82, 2, 'If and wishes', 'If, type 2', 'If, type 2'),
  (83, 3, 'If and wishes', 'If, type 3', 'If, type 3'),
  (84, 4, 'If and wishes', 'If ... should, were to', 'If ... should, were to'),
  (85, 4, 'If and wishes', 'If, mixed times', 'If, mixed times'),
  (86, 3, 'If and wishes', 'I wish', 'I wish'),
  (87, 4, 'If and wishes', 'If sentences without if', 'If sentences without if'),
  (88, 4, 'If and wishes', 'Suggest that he go', 'Suggest that he go'),
  (89, 2, 'Subject and verb', 'Find the real subject', 'Find the real subject'),
  (90, 3, 'Subject and verb', 'Tricky subjects', 'Tricky subjects'),
  (91, 3, 'Subject and verb', 'A and B, A or B', 'A and B, A or B'),
  (92, 3, 'Subject and verb', 'Tenses in two clauses', 'Tenses in two clauses')
), kept AS (
  UPDATE lessons SET position = plan.position, level = plan.level, group_name = plan.group_name, title = plan.title
  FROM plan WHERE stage = 3 AND lessons.title = plan.old RETURNING lessons.title
)
INSERT INTO lessons (certificate_id, stage, position, level, group_name, title)
SELECT certificates.id, 3, plan.position, plan.level, plan.group_name, plan.title
FROM plan JOIN certificates ON certificates.name = 'TOEIC' WHERE plan.title NOT IN (SELECT title FROM kept);

UPDATE lessons SET body = data.body::jsonb FROM (VALUES
  (3, 'Adjectives', $${
    "intro": "Tính từ tả người hoặc vật: đẹp, đắt, thành công. Nó chỉ đứng ở vài chỗ quen, nên nhìn chỗ trống là biết có cần tính từ không.",
    "cards": [
      {
        "word": "tính từ + danh từ",
        "note": "đứng ngay trước danh từ",
        "examples": [
          "a **successful** meeting",
          "**new** employees"
        ]
      },
      {
        "word": "be + tính từ",
        "note": "sau am, is, are, was, were",
        "examples": [
          "The room is **quiet**."
        ]
      },
      {
        "word": "look, seem, become, feel + tính từ",
        "note": "sau các động từ chỉ trạng thái",
        "examples": [
          "She looks **busy**."
        ]
      },
      {
        "word": "something + tính từ",
        "note": "riêng something, anything, nothing thì tính từ đứng sau",
        "examples": [
          "Is there anything **new**?"
        ]
      },
      {
        "word": "số + danh từ số ít + tính từ",
        "note": "nối bằng gạch ngang thì danh từ không thêm s",
        "examples": [
          "a **ten-minute** break",
          "a **five-year-old** car"
        ]
      }
    ],
    "details": [
      {
        "title": "Đuôi hay gặp",
        "text": "Nhận ra đuôi là chọn được mà không cần dịch.",
        "examples": [
          "help**ful**",
          "danger**ous**",
          "act**ive**",
          "person**al**",
          "comfort**able**",
          "econom**ic**"
        ]
      },
      {
        "title": "Hai tính từ gần giống, nghĩa khác",
        "text": "TOEIC thích các cặp này.",
        "examples": [
          "**considerable** (đáng kể) và **considerate** (chu đáo)",
          "**economic** (thuộc kinh tế) và **economical** (tiết kiệm)",
          "**successful** (thành công) và **successive** (liên tiếp)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She is a carefully driver.",
        "right": "She is a careful driver.",
        "why": "Trước danh từ driver phải là tính từ."
      },
      {
        "wrong": "a five-years-old car",
        "right": "a five-year-old car",
        "why": "Nối bằng gạch ngang thì year không thêm s."
      }
    ],
    "tip": "Hỏi: chỗ trống có tả một danh từ không? Có thì chọn tính từ, thường kết thúc bằng ful, ous, ive, al, able, ic."
  }$$),
  (3, 'Interested or interesting', $${
    "intro": "Bored và boring cùng một gốc nhưng nghĩa ngược chiều. Chọn sai là câu “tôi chán” thành “tôi là người gây chán”.",
    "cards": [
      {
        "word": "V-ed",
        "note": "cảm xúc của người",
        "examples": [
          "I am **interested** in the job.",
          "The staff were **tired**."
        ]
      },
      {
        "word": "V-ing",
        "note": "thứ gây ra cảm xúc",
        "examples": [
          "The job is **interesting**.",
          "It was a **tiring** day."
        ]
      },
      {
        "word": "danh từ + V-ed",
        "note": "vật bị làm gì đó",
        "examples": [
          "the **damaged** box",
          "a **used** car"
        ]
      },
      {
        "word": "danh từ + V-ing",
        "note": "vật đang hoặc tự làm gì",
        "examples": [
          "the **growing** company",
          "**rising** prices"
        ]
      }
    ],
    "details": [
      {
        "title": "Các cặp nên thuộc",
        "text": "Học theo cặp, dùng cả câu mẫu.",
        "examples": [
          "excited / exciting",
          "surprised / surprising",
          "confused / confusing",
          "disappointed / disappointing",
          "satisfied / satisfying",
          "exhausted / exhausting"
        ]
      },
      {
        "title": "Người vẫn dùng ing được",
        "text": "Khi người đó làm người khác thấy vậy.",
        "examples": [
          "He is a **boring** speaker. (nói chuyện làm người khác chán)",
          "He is **bored**. (anh ấy đang chán)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I am boring in this class.",
        "right": "I am bored in this class.",
        "why": "I am boring nghĩa là tôi là người nhạt nhẽo."
      },
      {
        "wrong": "The news was surprised.",
        "right": "The news was surprising.",
        "why": "Tin tức không có cảm xúc, nó gây ngạc nhiên."
      }
    ],
    "tip": "Hỏi: người này có cảm giác đó không? Có thì ed. Vật này gây ra cảm giác thì ing."
  }$$),
  (3, 'Mine, yours, theirs', $${
    "intro": "Mine nghĩa là “cái của tôi”. Từ này thay cho cả cụm my book, my office, nên sau nó không có danh từ nữa.",
    "cards": [
      {
        "word": "my, your, his, her, our, their + danh từ",
        "note": "phải có danh từ phía sau",
        "examples": [
          "This is **my desk**."
        ]
      },
      {
        "word": "mine, yours, his, hers, ours, theirs",
        "note": "đứng một mình",
        "examples": [
          "This desk is **mine**."
        ]
      },
      {
        "word": "a friend of mine",
        "note": "một người trong số nhiều người của tôi",
        "examples": [
          "A colleague **of ours** lives there."
        ]
      },
      {
        "word": "its",
        "note": "của nó, chỉ đứng trước danh từ",
        "examples": [
          "The company changed **its** name."
        ]
      }
    ],
    "details": [
      {
        "title": "Dùng để so sánh",
        "text": "Mine, yours giúp khỏi lặp lại danh từ.",
        "examples": [
          "My office is small, but **yours** is large. (yours = your office)"
        ]
      },
      {
        "title": "Không có dấu phẩy trên",
        "text": "Yours, hers, ours, theirs không bao giờ có dấu '. It's nghĩa là it is, còn của nó là its.",
        "examples": [
          "The car is **hers**.",
          "**It's** late.",
          "The dog hurt **its** leg."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "This book is my.",
        "right": "This book is mine.",
        "why": "Không có danh từ phía sau thì dùng mine."
      },
      {
        "wrong": "a friend of me",
        "right": "a friend of mine",
        "why": "Sau of trong cụm này dùng mine."
      }
    ],
    "tip": "Nhìn sau chỗ trống. Có danh từ thì my, your, their. Không có thì mine, yours, theirs."
  }$$),
  (3, 'Myself, yourself', $${
    "intro": "Myself, yourself dùng khi người làm và người nhận là một, hoặc để nhấn mạnh “tự mình làm”.",
    "cards": [
      {
        "word": "myself, yourself, himself, herself, itself",
        "note": "số ít: self",
        "examples": [
          "He taught **himself** English."
        ]
      },
      {
        "word": "ourselves, yourselves, themselves",
        "note": "số nhiều: selves",
        "examples": [
          "They introduced **themselves**."
        ]
      },
      {
        "word": "by + myself",
        "note": "một mình, không ai giúp",
        "examples": [
          "I finished it **by myself**."
        ]
      },
      {
        "word": "đứng cuối hoặc sau chủ ngữ",
        "note": "nhấn mạnh, bỏ đi câu vẫn đủ",
        "examples": [
          "The manager **herself** called me."
        ]
      }
    ],
    "details": [
      {
        "title": "Không đứng làm chủ ngữ",
        "text": "Myself không thay được cho I.",
        "examples": [
          "Sai: Mai and **myself** will go. Đúng: Mai and **I** will go."
        ]
      },
      {
        "title": "Cụm nên thuộc",
        "text": "Vài động từ hay đi với self.",
        "examples": [
          "**enjoy yourself** (chơi vui nhé)",
          "**help yourself to** (cứ tự nhiên dùng)",
          "**introduce yourself**",
          "**make yourself at home**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "He did it hisself.",
        "right": "He did it himself.",
        "why": "Him + self, không phải his + self."
      },
      {
        "wrong": "They hurt theirselves.",
        "right": "They hurt themselves.",
        "why": "Them + selves."
      }
    ],
    "tip": "Bỏ chỗ trống đi mà câu vẫn đủ nghĩa thì chọn dạng self để nhấn mạnh."
  }$$),
  (3, 'Present simple', $${
    "intro": "Thì hiện tại đơn dùng cho thói quen, sự thật và lịch cố định. Đây là thì gặp nhiều nhất trong thông báo và email công ty.",
    "cards": [
      {
        "word": "I, you, we, they + V",
        "note": "động từ giữ nguyên",
        "examples": [
          "We **open** at nine."
        ]
      },
      {
        "word": "he, she, it + V-s hoặc V-es",
        "note": "thêm s hoặc es",
        "examples": [
          "The shop **opens** at nine."
        ]
      },
      {
        "word": "do not, does not + V",
        "note": "câu phủ định, động từ về nguyên mẫu",
        "examples": [
          "She **does not work** on Sundays."
        ]
      },
      {
        "word": "Do, Does + chủ ngữ + V?",
        "note": "câu hỏi",
        "examples": [
          "**Does** the bus **stop** here?"
        ]
      },
      {
        "word": "always, usually, often, every day",
        "note": "từ báo hiệu",
        "examples": [
          "He **usually** takes the train."
        ]
      }
    ],
    "details": [
      {
        "title": "Lịch tàu xe, giờ mở cửa",
        "text": "Dù nói về ngày mai, lịch cố định vẫn dùng hiện tại đơn.",
        "examples": [
          "The train **leaves** at 6 a.m. tomorrow.",
          "The course **starts** next Monday."
        ]
      },
      {
        "title": "Động từ không dùng tiếp diễn",
        "text": "Know, need, want, own, like, belong, seem chỉ tình trạng nên dùng hiện tại đơn dù nói về lúc này.",
        "examples": [
          "I **need** help now.",
          "She **owns** two shops."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She doesn't works here.",
        "right": "She doesn't work here.",
        "why": "Đã có does thì động từ không thêm s nữa."
      },
      {
        "wrong": "He go to work by bus.",
        "right": "He goes to work by bus.",
        "why": "He, she, it thì động từ thêm s hoặc es."
      }
    ],
    "tip": "Thấy every, usually, always, often thì nghĩ ngay đến hiện tại đơn, rồi xem chủ ngữ có cần s không."
  }$$),
  (3, 'Present continuous', $${
    "intro": "Thì hiện tại tiếp diễn dùng cho việc đang xảy ra ngay lúc này, việc tạm thời, và lịch hẹn đã sắp.",
    "cards": [
      {
        "word": "am, is, are + V-ing",
        "note": "đang làm",
        "examples": [
          "They **are waiting** outside."
        ]
      },
      {
        "word": "am, is, are + not + V-ing",
        "note": "không đang làm",
        "examples": [
          "He **is not working** today."
        ]
      },
      {
        "word": "Is, Are + chủ ngữ + V-ing?",
        "note": "câu hỏi",
        "examples": [
          "**Are** you **looking** for someone?"
        ]
      },
      {
        "word": "now, right now, at the moment, currently, this week",
        "note": "từ báo hiệu",
        "examples": [
          "The copier is **currently** being used."
        ]
      },
      {
        "word": "lịch hẹn riêng",
        "note": "việc sắp tới đã sắp xong",
        "examples": [
          "I **am meeting** a client tomorrow."
        ]
      }
    ],
    "details": [
      {
        "title": "Thói quen và tạm thời",
        "text": "Hiện tại đơn là bình thường, tiếp diễn là lúc này khác bình thường.",
        "examples": [
          "She **works** in Hanoi, but this month she **is working** in Hue."
        ]
      },
      {
        "title": "Cách thêm ing",
        "text": "Bỏ e cuối; gấp đôi phụ âm với từ ngắn.",
        "examples": [
          "make → **making**",
          "sit → **sitting**",
          "plan → **planning**",
          "lie → **lying**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I am agree with you.",
        "right": "I agree with you.",
        "why": "Agree là động từ thường và chỉ tình trạng."
      },
      {
        "wrong": "She working now.",
        "right": "She is working now.",
        "why": "Phải có am, is, are trước V-ing."
      }
    ],
    "tip": "Thấy now, currently, at the moment thì chọn am, is, are + V-ing. Thấy Look! hoặc Listen! cũng vậy."
  }$$),
  (3, 'Past simple', $${
    "intro": "Thì quá khứ đơn dùng cho việc đã xong tại một lúc cụ thể: hôm qua, tuần trước, năm 2010.",
    "cards": [
      {
        "word": "V-ed",
        "note": "động từ thường",
        "examples": [
          "We **opened** the store in 2015."
        ]
      },
      {
        "word": "động từ bất quy tắc",
        "note": "phải học thuộc",
        "examples": [
          "go → **went**",
          "send → **sent**",
          "buy → **bought**",
          "meet → **met**"
        ]
      },
      {
        "word": "was, were",
        "note": "be ở quá khứ",
        "examples": [
          "The meeting **was** short.",
          "They **were** late."
        ]
      },
      {
        "word": "did not + V",
        "note": "phủ định, động từ về nguyên mẫu",
        "examples": [
          "She **did not come**."
        ]
      },
      {
        "word": "Did + chủ ngữ + V?",
        "note": "câu hỏi",
        "examples": [
          "**Did** you **get** my email?"
        ]
      }
    ],
    "details": [
      {
        "title": "Chuỗi việc nối nhau",
        "text": "Các việc xảy ra lần lượt đều dùng quá khứ đơn.",
        "examples": [
          "He **came** in, **sat** down and **opened** his laptop."
        ]
      },
      {
        "title": "Bốn mươi động từ hay gặp trong TOEIC",
        "text": "Học mỗi ngày vài từ.",
        "examples": [
          "begin → **began**",
          "choose → **chose**",
          "grow → **grew**",
          "hold → **held**",
          "leave → **left**",
          "lose → **lost**",
          "pay → **paid**",
          "rise → **rose**",
          "spend → **spent**",
          "take → **took**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I didn't went.",
        "right": "I didn't go.",
        "why": "Đã có did thì động từ về nguyên mẫu."
      },
      {
        "wrong": "We have met last week.",
        "right": "We met last week.",
        "why": "Last week là lúc cụ thể nên dùng quá khứ đơn."
      }
    ],
    "tip": "Thấy yesterday, last week, ago, in 2010 thì chọn quá khứ đơn, dù câu dài đến đâu."
  }$$),
  (3, 'Past continuous', $${
    "intro": "Thì quá khứ tiếp diễn tả một việc đang dở dang tại một lúc trong quá khứ, thường khi một việc khác xen vào.",
    "cards": [
      {
        "word": "was, were + V-ing",
        "note": "lúc đó đang làm",
        "examples": [
          "At nine, I **was driving** to work."
        ]
      },
      {
        "word": "while + quá khứ tiếp diễn",
        "note": "trong khi đang",
        "examples": [
          "**While** we **were eating**, the lights went out."
        ]
      },
      {
        "word": "when + quá khứ đơn",
        "note": "việc ngắn xen vào",
        "examples": [
          "I was reading **when** the phone **rang**."
        ]
      },
      {
        "word": "hai việc cùng lúc",
        "note": "cả hai đều tiếp diễn",
        "examples": [
          "He **was cooking** while she **was working**."
        ]
      }
    ],
    "details": [
      {
        "title": "While hay when",
        "text": "Sau while thường là việc dài. Sau when thường là việc ngắn.",
        "examples": [
          "**While** I was waiting, I read a book.",
          "I was waiting **when** she arrived."
        ]
      },
      {
        "title": "Khi nào không dùng",
        "text": "Chỉ kể một việc đã xong thì dùng quá khứ đơn.",
        "examples": [
          "Sai: I was finishing the report yesterday (đã xong). Đúng: I **finished** the report yesterday."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "While I slept, the phone was ringing once.",
        "right": "While I was sleeping, the phone rang once.",
        "why": "Việc dài là ngủ, việc ngắn là chuông reo."
      },
      {
        "wrong": "They was working.",
        "right": "They were working.",
        "why": "They đi với were."
      }
    ],
    "tip": "Việc dài đang dở dùng was, were + V-ing. Việc ngắn xen ngang dùng quá khứ đơn."
  }$$),
  (3, 'Present perfect', $${
    "intro": "Thì hiện tại hoàn thành nối quá khứ với bây giờ: việc bắt đầu trước đây và còn tiếp, hoặc đã xong mà kết quả còn quan trọng.",
    "cards": [
      {
        "word": "have, has + V3",
        "note": "đã làm",
        "examples": [
          "We **have received** your order."
        ]
      },
      {
        "word": "since + mốc",
        "note": "từ lúc nào",
        "examples": [
          "She **has worked** here **since** 2020."
        ]
      },
      {
        "word": "for + khoảng",
        "note": "được bao lâu",
        "examples": [
          "They **have lived** here **for** ten years."
        ]
      },
      {
        "word": "already, yet, just, recently, so far",
        "note": "từ báo hiệu",
        "examples": [
          "The train **has just left**."
        ]
      },
      {
        "word": "ever, never",
        "note": "đã bao giờ, chưa bao giờ",
        "examples": [
          "**Have** you **ever been** to Korea?"
        ]
      }
    ],
    "details": [
      {
        "title": "Khác với quá khứ đơn",
        "text": "Có lúc cụ thể trong quá khứ thì dùng quá khứ đơn. Không nói lúc nào thì dùng hiện tại hoàn thành.",
        "examples": [
          "I **sent** it yesterday.",
          "I **have sent** it."
        ]
      },
      {
        "title": "Have been + V-ing",
        "text": "Nhấn mạnh việc kéo dài và còn đang làm.",
        "examples": [
          "It **has been raining** since morning.",
          "We **have been waiting** for an hour."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I have seen him yesterday.",
        "right": "I saw him yesterday.",
        "why": "Yesterday là lúc cụ thể."
      },
      {
        "wrong": "She works here since 2020.",
        "right": "She has worked here since 2020.",
        "why": "Since + mốc cần hiện tại hoàn thành."
      }
    ],
    "tip": "Có since, for, recently, so far, over the past ten years mà việc còn liên quan tới bây giờ thì chọn have, has + V3."
  }$$),
  (3, 'Past perfect', $${
    "intro": "Khi có hai việc trong quá khứ, việc xảy ra trước dùng quá khứ hoàn thành. Nó là “quá khứ của quá khứ”.",
    "cards": [
      {
        "word": "had + V3",
        "note": "việc xảy ra trước",
        "examples": [
          "The bus **had left** when we arrived."
        ]
      },
      {
        "word": "before, by the time + quá khứ đơn",
        "note": "việc kia xảy ra trước đó",
        "examples": [
          "**By the time** he came, we **had finished**."
        ]
      },
      {
        "word": "after + had V3",
        "note": "sau khi đã",
        "examples": [
          "**After** she **had checked** the file, she sent it."
        ]
      },
      {
        "word": "already, never, just",
        "note": "hay đi kèm",
        "examples": [
          "They **had already** closed."
        ]
      }
    ],
    "details": [
      {
        "title": "Dùng cho đúng thứ tự",
        "text": "Không có had, người đọc hiểu hai việc xảy ra nối nhau.",
        "examples": [
          "When I arrived, she **left**. (tôi đến rồi cô ấy đi)",
          "When I arrived, she **had left**. (cô ấy đi trước đó rồi)"
        ]
      },
      {
        "title": "By the time với tương lai",
        "text": "By the time + hiện tại đơn thì vế kia là will have + V3.",
        "examples": [
          "By the time you **get** here, we **will have finished**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "When we got there, the movie already started.",
        "right": "When we got there, the movie had already started.",
        "why": "Phim bắt đầu trước khi chúng tôi đến."
      },
      {
        "wrong": "I had seen him yesterday.",
        "right": "I saw him yesterday.",
        "why": "Chỉ có một việc trong quá khứ thì không cần had."
      }
    ],
    "tip": "Thấy by the time + quá khứ đơn thì vế kia gần như luôn là had + V3."
  }$$),
  (3, 'Will and going to', $${
    "intro": "Có hai cách chính để nói về tương lai. Will cho lời hứa, quyết định ngay lúc nói và thông báo. Be going to cho kế hoạch đã định và việc có dấu hiệu.",
    "cards": [
      {
        "word": "will + V",
        "note": "hứa, quyết định ngay, thông báo",
        "examples": [
          "I **will call** you back."
        ]
      },
      {
        "word": "will not, won't + V",
        "note": "phủ định",
        "examples": [
          "The store **won't open** tomorrow."
        ]
      },
      {
        "word": "am, is, are going to + V",
        "note": "đã định trước, có dấu hiệu",
        "examples": [
          "We **are going to move** next month."
        ]
      },
      {
        "word": "tomorrow, next week, soon, in two days",
        "note": "từ báo hiệu",
        "examples": [
          "The results will be ready **in two days**."
        ]
      }
    ],
    "details": [
      {
        "title": "Will hay going to",
        "text": "Quyết định ngay khi nói: will. Đã có kế hoạch: going to.",
        "examples": [
          "The phone is ringing. I**'ll get** it.",
          "I bought paint. I**'m going to paint** the room."
        ]
      },
      {
        "title": "In + thời gian",
        "text": "In two days là hai ngày nữa, dùng với tương lai. Within two days là trong vòng hai ngày.",
        "examples": [
          "She will be back **in** an hour.",
          "Please reply **within** a week."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I will to call you.",
        "right": "I will call you.",
        "why": "Sau will là động từ nguyên, không có to."
      },
      {
        "wrong": "We going to move.",
        "right": "We are going to move.",
        "why": "Phải có am, is, are trước going to."
      }
    ],
    "tip": "Trong đề TOEIC, will gặp nhiều hơn. Thấy next, tomorrow, soon mà trong lựa chọn có will + động từ nguyên thì thường là nó."
  }$$),
  (3, 'Will be doing, will have done', $${
    "intro": "Hai thì tương lai nâng cao. Một cái tả việc sẽ đang diễn ra tại một lúc, một cái tả việc sẽ xong trước một mốc.",
    "cards": [
      {
        "word": "will be + V-ing",
        "note": "lúc đó sẽ đang làm",
        "examples": [
          "At ten tomorrow, I **will be flying** to Seoul."
        ]
      },
      {
        "word": "will have + V3",
        "note": "trước mốc đó sẽ xong",
        "examples": [
          "By Friday, we **will have finished** the plan."
        ]
      },
      {
        "word": "this time tomorrow, at ten tomorrow",
        "note": "báo will be + V-ing",
        "examples": [
          "**This time tomorrow** we'll be sitting on the beach."
        ]
      },
      {
        "word": "by + mốc tương lai, by the time + hiện tại đơn",
        "note": "báo will have + V3",
        "examples": [
          "**By 2030**, the city **will have built** two bridges."
        ]
      }
    ],
    "details": [
      {
        "title": "Lịch sự và thông báo",
        "text": "Will be + V-ing còn dùng để báo lịch một cách nhẹ nhàng.",
        "examples": [
          "We **will be closing** in ten minutes.",
          "Dr. Han **will be speaking** at noon."
        ]
      },
      {
        "title": "By khác until",
        "text": "By là chậm nhất vào lúc đó, đi với việc hoàn thành. Until là kéo dài đến lúc đó.",
        "examples": [
          "I will have finished **by** six.",
          "I will be working **until** six."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "By next year, I will work here for ten years.",
        "right": "By next year, I will have worked here for ten years.",
        "why": "By + mốc tương lai và for + khoảng cần will have + V3."
      },
      {
        "wrong": "At nine tonight I will be watch a movie.",
        "right": "At nine tonight I will be watching a movie.",
        "why": "Will be + V-ing."
      }
    ],
    "tip": "Có by + một mốc trong tương lai thì chọn will have + V3. Đây là dạng TOEIC hỏi nhiều nhất trong hai dạng."
  }$$),
  (3, 'When, until, as soon as', $${
    "intro": "Sau các từ chỉ thời gian như when, before, until, tiếng Anh dùng hiện tại đơn dù đang nói về tương lai. Đây là bẫy rất quen của Part 5.",
    "cards": [
      {
        "word": "when, before, after, until, as soon as, once",
        "note": "vế này dùng hiện tại đơn",
        "examples": [
          "I will call you **when** I **arrive**."
        ]
      },
      {
        "word": "vế còn lại",
        "note": "dùng will hoặc câu bảo làm",
        "examples": [
          "We **will start** as soon as she comes.",
          "**Turn off** the lights before you leave."
        ]
      },
      {
        "word": "once",
        "note": "ngay khi, một khi",
        "examples": [
          "**Once** you sign, we will ship the order."
        ]
      },
      {
        "word": "when + have V3",
        "note": "nhấn mạnh đã xong",
        "examples": [
          "Call me when you **have finished**."
        ]
      }
    ],
    "details": [
      {
        "title": "Until và by the time",
        "text": "Until: tiếp tục cho đến lúc. By the time: trước lúc đó đã xong.",
        "examples": [
          "Wait here **until** I come back.",
          "**By the time** I come back, you will have finished."
        ]
      },
      {
        "title": "When hỏi thì khác",
        "text": "When là từ để hỏi thì vẫn dùng will.",
        "examples": [
          "**When will** he arrive? (câu hỏi)",
          "I'll tell him **when he arrives**. (từ nối)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I will call you when I will arrive.",
        "right": "I will call you when I arrive.",
        "why": "Sau when chỉ thời gian không dùng will."
      },
      {
        "wrong": "We will wait until she will come.",
        "right": "We will wait until she comes.",
        "why": "Sau until dùng hiện tại đơn."
      }
    ],
    "tip": "Chỉ được có một will trong câu, và nó không bao giờ đứng ngay sau when, before, after, until, as soon as."
  }$$),
  (3, 'Choose the tense', $${
    "intro": "Bài này trộn tất cả các thì. Trong đề thật không ai nói trước đang hỏi thì nào, nên bạn phải tự tìm dấu hiệu.",
    "cards": [
      {
        "word": "bước 1",
        "note": "tìm từ chỉ thời gian trong cả câu",
        "examples": [
          "yesterday, since, by next week, currently"
        ]
      },
      {
        "word": "bước 2",
        "note": "không có thì nhìn động từ ở vế kia",
        "examples": [
          "When he **called**, I ... → quá khứ"
        ]
      },
      {
        "word": "bước 3",
        "note": "xem chủ động hay bị động",
        "examples": [
          "The letter ... sent → bị động"
        ]
      },
      {
        "word": "bước 4",
        "note": "xem số ít hay số nhiều",
        "examples": [
          "The **reports have**, the **report has**"
        ]
      }
    ],
    "details": [
      {
        "title": "Bảng dấu hiệu",
        "text": "Học thuộc bảng này là làm được phần lớn câu về thì.",
        "examples": [
          "every day, usually → **hiện tại đơn**",
          "now, currently → **hiện tại tiếp diễn**",
          "ago, last, yesterday → **quá khứ đơn**",
          "since, so far, recently → **hiện tại hoàn thành**",
          "by the time + quá khứ → **had V3**",
          "next, soon → **will**",
          "by + tương lai → **will have V3**"
        ]
      },
      {
        "title": "Khi có hai dấu hiệu",
        "text": "Chọn theo dấu hiệu nằm cùng vế với chỗ trống.",
        "examples": [
          "She **has worked** here since she **graduated** in 2018. (has worked: since; graduated: 2018)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nhìn since là chọn has cho cả hai vế.",
        "right": "Vế sau since dùng quá khứ đơn.",
        "why": "Since là mốc trong quá khứ: since he joined."
      },
      {
        "wrong": "Chọn thì theo nghĩa tiếng Việt.",
        "right": "Chọn theo dấu hiệu trong câu.",
        "why": "Chữ “đã” trong tiếng Việt ứng với ba, bốn thì tiếng Anh."
      }
    ],
    "tip": "Khoanh từ chỉ thời gian trước khi nhìn lựa chọn. Một từ này loại được ngay hai đáp án."
  }$$),
  (3, 'Passive: now and past', $${
    "intro": "Câu bị động dùng khi người nghe cần biết việc gì được làm, không cần biết ai làm. Bài này tập hai thì dễ nhất: hiện tại và quá khứ.",
    "cards": [
      {
        "word": "am, is, are + V3",
        "note": "được làm (thường xuyên)",
        "examples": [
          "The rooms **are cleaned** every day."
        ]
      },
      {
        "word": "was, were + V3",
        "note": "đã được làm (lúc cụ thể)",
        "examples": [
          "The package **was sent** yesterday."
        ]
      },
      {
        "word": "by + người",
        "note": "thêm khi cần nói ai làm",
        "examples": [
          "The logo was designed **by** Ms. Kato."
        ]
      },
      {
        "word": "not đứng sau be",
        "note": "phủ định",
        "examples": [
          "Breakfast **is not included**."
        ]
      },
      {
        "word": "Be đứng đầu",
        "note": "câu hỏi",
        "examples": [
          "**Was** the bill **paid**?"
        ]
      }
    ],
    "details": [
      {
        "title": "Đổi từ chủ động",
        "text": "Đưa tân ngữ lên đầu, thêm be đúng thì, động từ thành V3.",
        "examples": [
          "They **clean** the rooms daily. → The rooms **are cleaned** daily.",
          "Someone **stole** my bag. → My bag **was stolen**."
        ]
      },
      {
        "title": "Cụm bị động hay gặp",
        "text": "Trong email công ty, các cụm này lặp đi lặp lại.",
        "examples": [
          "**is expected to**",
          "**is located in**",
          "**is required to**",
          "**was founded in**",
          "**is included in**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The letter was send yesterday.",
        "right": "The letter was sent yesterday.",
        "why": "Sau was cần V3."
      },
      {
        "wrong": "The hotel locates near the station.",
        "right": "The hotel is located near the station.",
        "why": "Nói vị trí dùng is located."
      }
    ],
    "tip": "Chủ ngữ là vật và sau chỗ trống không có tân ngữ thì nghĩ đến bị động: be + V3."
  }$$),
  (3, 'Passive: being and been', $${
    "intro": "Hai chữ nhỏ, hai nghĩa khác nhau: being là đang được làm, been là đã được làm xong. Cả Part 1 và Part 5 đều hay hỏi.",
    "cards": [
      {
        "word": "am, is, are being + V3",
        "note": "đang được làm lúc này",
        "examples": [
          "The road **is being repaired**."
        ]
      },
      {
        "word": "was, were being + V3",
        "note": "lúc đó đang được làm",
        "examples": [
          "The room **was being cleaned** when we came."
        ]
      },
      {
        "word": "have, has been + V3",
        "note": "đã được làm, kết quả còn",
        "examples": [
          "The order **has been shipped**."
        ]
      },
      {
        "word": "had been + V3",
        "note": "đã được làm trước việc khác",
        "examples": [
          "The seats **had been sold** before we called."
        ]
      }
    ],
    "details": [
      {
        "title": "Đếm số phần",
        "text": "Bị động tiếp diễn có be + being + V3. Bị động hoàn thành có have + been + V3. Thiếu một phần là sai.",
        "examples": [
          "is + being + built",
          "has + been + built"
        ]
      },
      {
        "title": "Chủ động rất giống",
        "text": "Has been + V-ing là chủ động, has been + V3 là bị động.",
        "examples": [
          "She **has been working**. (cô ấy làm)",
          "The work **has been done**. (việc được làm)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The house is been painted.",
        "right": "The house is being painted.",
        "why": "Sau is dùng being."
      },
      {
        "wrong": "The report has being sent.",
        "right": "The report has been sent.",
        "why": "Sau has dùng been."
      }
    ],
    "tip": "Thấy have, has, had ở trước thì điền been. Thấy is, are, was, were ở trước thì điền being."
  }$$),
  (3, 'Passive with will, can, must', $${
    "intro": "Sau will, can, must, should, câu bị động luôn có cùng một khuôn: be + V3. Học một khuôn dùng được cho tất cả.",
    "cards": [
      {
        "word": "will be + V3",
        "note": "sẽ được làm",
        "examples": [
          "The results **will be announced** soon."
        ]
      },
      {
        "word": "can be, may be + V3",
        "note": "có thể được làm",
        "examples": [
          "Tickets **can be bought** online."
        ]
      },
      {
        "word": "must be, should be + V3",
        "note": "phải, nên được làm",
        "examples": [
          "Forms **must be signed**."
        ]
      },
      {
        "word": "need to be, have to be + V3",
        "note": "cần, phải được làm",
        "examples": [
          "The room **needs to be cleaned**."
        ]
      }
    ],
    "details": [
      {
        "title": "Chủ động hay bị động",
        "text": "Nhìn sau chỗ trống. Có tân ngữ thì chủ động, không có thì thường là bị động.",
        "examples": [
          "You must **sign the form**.",
          "The form must **be signed**."
        ]
      },
      {
        "title": "Will have been + V3",
        "text": "Dạng nâng cao: sẽ được làm xong trước một mốc.",
        "examples": [
          "The road **will have been repaired** by May."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The package will sent today.",
        "right": "The package will be sent today.",
        "why": "Thiếu be."
      },
      {
        "wrong": "Orders can be place online.",
        "right": "Orders can be placed online.",
        "why": "Sau be cần V3."
      }
    ],
    "tip": "Sau will, can, must mà thấy lựa chọn có be + V3 và không có tân ngữ phía sau thì chọn nó."
  }$$),
  (3, 'If, type 1', $${
    "intro": "Câu if loại 1 nói về việc có thể xảy ra thật: nếu trời mưa, chúng tôi sẽ ở nhà. Đây là loại gặp nhiều nhất trong TOEIC.",
    "cards": [
      {
        "word": "if + hiện tại đơn, will + V",
        "note": "nếu... thì sẽ",
        "examples": [
          "**If** it **rains**, we **will stay** home."
        ]
      },
      {
        "word": "if + hiện tại đơn, câu bảo làm",
        "note": "nếu... thì hãy",
        "examples": [
          "**If** you **need** help, **call** me."
        ]
      },
      {
        "word": "if + hiện tại đơn, can, may, should",
        "note": "nếu... thì có thể, nên",
        "examples": [
          "If you're tired, you **should rest**."
        ]
      },
      {
        "word": "unless",
        "note": "trừ khi, bằng if not",
        "examples": [
          "We'll be late **unless** we leave now."
        ]
      }
    ],
    "details": [
      {
        "title": "Hai vế đổi chỗ được",
        "text": "If đứng đầu thì có dấu phẩy, đứng giữa thì không.",
        "examples": [
          "**If** you order today, you get a gift.",
          "You get a gift **if** you order today."
        ]
      },
      {
        "title": "Các từ giống if",
        "text": "Dùng y như if, vế sau vẫn là hiện tại đơn.",
        "examples": [
          "**as long as** (miễn là)",
          "**provided that** (với điều kiện là)",
          "**in case** (phòng khi)",
          "**even if** (cho dù)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "If it will rain, we will stay.",
        "right": "If it rains, we will stay.",
        "why": "Vế if không dùng will."
      },
      {
        "wrong": "Unless you don't hurry, you'll be late.",
        "right": "Unless you hurry, you'll be late.",
        "why": "Unless đã có nghĩa “không”."
      }
    ],
    "tip": "Vế có if không dùng will. Tìm will ở vế kia, thấy rồi thì vế if dùng hiện tại đơn."
  }$$),
  (3, 'If, type 2', $${
    "intro": "Câu if loại 2 nói về điều không có thật ở hiện tại: nếu tôi giàu (nhưng tôi không giàu). Hình thức là quá khứ, nghĩa là hiện tại.",
    "cards": [
      {
        "word": "if + quá khứ đơn, would + V",
        "note": "nếu (không thật)... thì sẽ",
        "examples": [
          "If I **had** time, I **would learn** Japanese."
        ]
      },
      {
        "word": "if + were",
        "note": "be luôn dùng were, kể cả với I, he, she",
        "examples": [
          "If I **were** you, I would accept."
        ]
      },
      {
        "word": "could, might",
        "note": "thay cho would",
        "examples": [
          "If we had a car, we **could** drive there."
        ]
      },
      {
        "word": "If I were you",
        "note": "cách khuyên rất hay dùng",
        "examples": [
          "**If I were you**, I'd ask for help."
        ]
      }
    ],
    "details": [
      {
        "title": "Loại 1 và loại 2",
        "text": "Có thể xảy ra thì loại 1. Tưởng tượng thì loại 2.",
        "examples": [
          "If I **win** the prize, I **will** buy a car. (có thể trúng)",
          "If I **won** a million dollars, I **would** stop working. (chỉ tưởng tượng)"
        ]
      },
      {
        "title": "Wish cũng vậy",
        "text": "Ước điều trái với hiện tại thì lùi về quá khứ.",
        "examples": [
          "I **wish** I **knew** the answer.",
          "I wish it **were** Friday."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "If I would have money, I would buy it.",
        "right": "If I had money, I would buy it.",
        "why": "Vế if không dùng would."
      },
      {
        "wrong": "If I am you, I would go.",
        "right": "If I were you, I would go.",
        "why": "Điều không thật dùng were."
      }
    ],
    "tip": "Thấy would hoặc could ở vế kia, không có have phía sau, thì vế if dùng quá khứ đơn."
  }$$),
  (3, 'If, type 3', $${
    "intro": "Câu if loại 3 nói về điều không có thật trong quá khứ: nếu hôm qua tôi đã gọi (nhưng tôi không gọi). Thường mang ý tiếc hoặc trách.",
    "cards": [
      {
        "word": "if + had V3, would have + V3",
        "note": "nếu đã... thì đã",
        "examples": [
          "If we **had left** earlier, we **would have caught** the train."
        ]
      },
      {
        "word": "could have, might have + V3",
        "note": "đã có thể, có lẽ đã",
        "examples": [
          "He **could have joined** us if he had had time."
        ]
      },
      {
        "word": "hadn't + V3",
        "note": "nếu đã không",
        "examples": [
          "If it **hadn't rained**, we would have gone out."
        ]
      },
      {
        "word": "should have + V3",
        "note": "đáng lẽ đã nên",
        "examples": [
          "You **should have told** me."
        ]
      }
    ],
    "details": [
      {
        "title": "Loại trộn",
        "text": "Nguyên nhân ở quá khứ, kết quả ở hiện tại: if + had V3, would + V.",
        "examples": [
          "If I **had taken** that job, I **would live** in Seoul now."
        ]
      },
      {
        "title": "Bỏ if, đảo had",
        "text": "Had + chủ ngữ + V3 đứng đầu câu có nghĩa y như if.",
        "examples": [
          "**Had I known**, I would have called. = **If I had known**, I would have called."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "If I would have known, I would have come.",
        "right": "If I had known, I would have come.",
        "why": "Vế if không dùng would."
      },
      {
        "wrong": "If he had came, we would have won.",
        "right": "If he had come, we would have won.",
        "why": "Had + V3: come → came → come."
      }
    ],
    "tip": "Hai vế đi thành cặp: would have + V3 ở vế này thì had + V3 ở vế kia. Thấy một bên là biết bên còn lại."
  }$$),
  (3, 'Cheaper, more expensive', $${
    "intro": "So sánh hơn dùng khi đặt hai thứ cạnh nhau: rẻ hơn, đắt hơn, nhanh hơn. Dấu hiệu lớn nhất là chữ than.",
    "cards": [
      {
        "word": "tính từ ngắn + er + than",
        "note": "rẻ hơn, nhanh hơn",
        "examples": [
          "This one is **cheaper than** that one."
        ]
      },
      {
        "word": "more + tính từ dài + than",
        "note": "đắt hơn, quan trọng hơn",
        "examples": [
          "Taxis are **more expensive than** buses."
        ]
      },
      {
        "word": "less + tính từ + than",
        "note": "ít hơn, kém hơn",
        "examples": [
          "It is **less crowded** on Mondays."
        ]
      },
      {
        "word": "much, far, even, a lot + so sánh hơn",
        "note": "hơn nhiều",
        "examples": [
          "The new room is **much larger**."
        ]
      },
      {
        "word": "better, worse, more, less, farther",
        "note": "dạng bất quy tắc",
        "examples": [
          "Your idea is **better** than mine."
        ]
      }
    ],
    "details": [
      {
        "title": "The... the...",
        "text": "Càng... càng...: cả hai vế dùng the + so sánh hơn.",
        "examples": [
          "**The sooner** you order, **the faster** it arrives."
        ]
      },
      {
        "title": "Khi nào thêm er, khi nào dùng more",
        "text": "Một âm tiết hoặc kết thúc bằng y: thêm er. Từ hai âm tiết trở lên: more.",
        "examples": [
          "big → **bigger**",
          "busy → **busier**",
          "careful → **more careful**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "more cheaper",
        "right": "cheaper",
        "why": "Không dùng more và er cùng lúc."
      },
      {
        "wrong": "very faster",
        "right": "much faster",
        "why": "Very không đi với so sánh hơn. Dùng much hoặc far."
      }
    ],
    "tip": "Thấy than thì tìm er hoặc more. Thấy much, far, even, still ngay trước chỗ trống cũng chọn so sánh hơn."
  }$$),
  (3, 'The cheapest, the most', $${
    "intro": "So sánh nhất dùng khi một thứ đứng đầu trong ba thứ trở lên: rẻ nhất, quan trọng nhất.",
    "cards": [
      {
        "word": "the + tính từ ngắn + est",
        "note": "rẻ nhất, cao nhất",
        "examples": [
          "It is **the tallest** building in the city."
        ]
      },
      {
        "word": "the most + tính từ dài",
        "note": "quan trọng nhất",
        "examples": [
          "This is **the most important** step."
        ]
      },
      {
        "word": "the least + tính từ",
        "note": "ít nhất, kém nhất",
        "examples": [
          "We chose **the least expensive** plan."
        ]
      },
      {
        "word": "in + nơi, of + nhóm",
        "note": "dấu hiệu",
        "examples": [
          "the best **in** town",
          "the youngest **of** the three"
        ]
      },
      {
        "word": "I have ever + V3",
        "note": "tôi từng",
        "examples": [
          "the best coffee **I have ever had**"
        ]
      }
    ],
    "details": [
      {
        "title": "Bỏ the khi có từ sở hữu",
        "text": "My, our, the company's đã thay cho the.",
        "examples": [
          "**our largest** customer",
          "**the company's most popular** product"
        ]
      },
      {
        "title": "One of the + nhất + số nhiều",
        "text": "Danh từ phía sau luôn là số nhiều, động từ là số ít.",
        "examples": [
          "**One of the biggest companies** in Asia **is** hiring."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "He is the most tall in the team.",
        "right": "He is the tallest in the team.",
        "why": "Tall là tính từ ngắn nên thêm est."
      },
      {
        "wrong": "one of the best hotel",
        "right": "one of the best hotels",
        "why": "Sau one of the phải là số nhiều."
      }
    ],
    "tip": "Thấy the ngay trước chỗ trống và có in, of hoặc ever phía sau thì chọn dạng est hoặc most."
  }$$),
  (3, 'As fast as', $${
    "intro": "As ... as nói hai thứ bằng nhau: nhanh bằng, nhiều bằng. Ở giữa luôn là dạng gốc, không có er hay more.",
    "cards": [
      {
        "word": "as + tính từ + as",
        "note": "bằng",
        "examples": [
          "The bus is **as fast as** the train."
        ]
      },
      {
        "word": "as + trạng từ + as",
        "note": "làm bằng",
        "examples": [
          "She types **as quickly as** he does."
        ]
      },
      {
        "word": "not as ... as",
        "note": "không bằng",
        "examples": [
          "It is **not as cold as** yesterday."
        ]
      },
      {
        "word": "as many + số nhiều + as, as much + không đếm được + as",
        "note": "nhiều bằng",
        "examples": [
          "We have **as many chairs as** guests."
        ]
      },
      {
        "word": "twice, three times as ... as",
        "note": "gấp hai, gấp ba",
        "examples": [
          "Rent is **twice as high as** before."
        ]
      }
    ],
    "details": [
      {
        "title": "Tính từ hay trạng từ",
        "text": "Bỏ hai chữ as rồi đọc lại câu. Sau be thì tính từ, sau động từ thường thì trạng từ.",
        "examples": [
          "He is **careful** → as careful as.",
          "He drives **carefully** → as carefully as."
        ]
      },
      {
        "title": "Cụm nên thuộc",
        "text": "Các cụm này có mặt khắp email.",
        "examples": [
          "**as soon as possible**",
          "**as long as**",
          "**as well as**",
          "**the same as**",
          "**as far as I know**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "as faster as",
        "right": "as fast as",
        "why": "Giữa as và as là dạng gốc."
      },
      {
        "wrong": "the same than mine",
        "right": "the same as mine",
        "why": "The same đi với as."
      }
    ],
    "tip": "Thấy một chữ as thì tìm chữ as thứ hai. Giữa hai chữ là dạng gốc."
  }$$),
  (3, 'Verbs that need no object', $${
    "intro": "Mẫu câu 1 trong năm mẫu câu tiếng Anh: chỉ cần chủ ngữ và động từ là đủ nghĩa. Biết mẫu này, bạn không bị lừa bởi cụm phía sau.",
    "cards": [
      {
        "word": "S + V",
        "note": "chủ ngữ + động từ, đã đủ câu",
        "examples": [
          "Prices **rose**.",
          "The train **arrived**."
        ]
      },
      {
        "word": "S + V + cụm chỉ nơi, lúc, cách",
        "note": "cụm thêm vào, bỏ đi vẫn đúng",
        "examples": [
          "Prices **rose** sharply last year."
        ]
      },
      {
        "word": "There + be + S",
        "note": "cũng là mẫu 1, chủ ngữ đứng sau",
        "examples": [
          "There **is** a problem."
        ]
      }
    ],
    "details": [
      {
        "title": "Các động từ hay gặp",
        "text": "Những từ này không bao giờ có tân ngữ nên cũng không có dạng bị động.",
        "examples": [
          "**arrive, come, go, rise, fall, happen, occur, work, live, wait, expire, participate**"
        ]
      },
      {
        "title": "Cặp dễ nhầm",
        "text": "Một từ cần tân ngữ, một từ không.",
        "examples": [
          "**rise** (tăng) và **raise something** (nâng cái gì)",
          "**lie** (nằm) và **lay something** (đặt cái gì)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The accident was happened last night.",
        "right": "The accident happened last night.",
        "why": "Happen không có dạng bị động."
      },
      {
        "wrong": "The company rose its prices.",
        "right": "The company raised its prices.",
        "why": "Có tân ngữ its prices nên dùng raise."
      }
    ],
    "tip": "Sau động từ là trạng từ hoặc giới từ, không có danh từ đứng ngay sau, thì đó là động từ không cần tân ngữ."
  }$$),
  (3, 'Be, become, look, seem', $${
    "intro": "Mẫu câu 2: chủ ngữ + động từ nối + phần nói chủ ngữ là ai, thế nào. Sau động từ nối là tính từ hoặc danh từ, không phải trạng từ.",
    "cards": [
      {
        "word": "be, become, get + tính từ hoặc danh từ",
        "note": "là, trở nên",
        "examples": [
          "She **became** a manager.",
          "It **got** cold."
        ]
      },
      {
        "word": "look, sound, smell, taste, feel + tính từ",
        "note": "trông, nghe, có mùi, có vị, thấy",
        "examples": [
          "The plan **sounds** good."
        ]
      },
      {
        "word": "seem, appear, remain, stay + tính từ",
        "note": "có vẻ, vẫn",
        "examples": [
          "Prices **remain** high."
        ]
      }
    ],
    "details": [
      {
        "title": "Một từ hai cách dùng",
        "text": "Look at là hành động nhìn nên đi với trạng từ. Look là trông có vẻ thì đi với tính từ.",
        "examples": [
          "He **looked carefully** at the map.",
          "He **looked careful**."
        ]
      },
      {
        "title": "Thêm like trước danh từ",
        "text": "Look, sound, smell, taste, feel cần like nếu sau là danh từ.",
        "examples": [
          "It **looks like** a hotel.",
          "That **sounds like** a good idea."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The soup tastes well.",
        "right": "The soup tastes good.",
        "why": "Taste là động từ nối nên đi với tính từ."
      },
      {
        "wrong": "The price remained stably.",
        "right": "The price remained stable.",
        "why": "Remain đi với tính từ."
      }
    ],
    "tip": "Thay động từ bằng be. Câu vẫn có nghĩa thì đó là động từ nối, chọn tính từ."
  }$$),
  (3, 'Verb + object', $${
    "intro": "Mẫu câu 3, gặp nhiều nhất: ai làm cái gì. Tân ngữ đứng ngay sau động từ, không có giới từ ở giữa.",
    "cards": [
      {
        "word": "S + V + danh từ",
        "note": "làm gì",
        "examples": [
          "We **signed the contract**."
        ]
      },
      {
        "word": "S + V + to do",
        "note": "muốn, định, quyết định",
        "examples": [
          "They **decided to wait**."
        ]
      },
      {
        "word": "S + V + doing",
        "note": "thích, xong, tránh",
        "examples": [
          "He **finished writing** it."
        ]
      },
      {
        "word": "S + V + that ...",
        "note": "nói rằng, nghĩ rằng",
        "examples": [
          "She **said that** it was free."
        ]
      }
    ],
    "details": [
      {
        "title": "Không thêm giới từ",
        "text": "Tiếng Việt nói “thảo luận về”, tiếng Anh thì không có about.",
        "examples": [
          "**discuss** the plan",
          "**attend** the meeting",
          "**contact** us",
          "**enter** the building"
        ]
      },
      {
        "title": "Phải có giới từ",
        "text": "Các từ này không cần tân ngữ, muốn thêm thì phải qua giới từ.",
        "examples": [
          "**listen to** music",
          "**wait for** the bus",
          "**participate in** the event",
          "**look at** the chart"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "We discussed about the budget.",
        "right": "We discussed the budget.",
        "why": "Discuss có tân ngữ ngay, không cần about."
      },
      {
        "wrong": "Please contact with us.",
        "right": "Please contact us.",
        "why": "Contact không đi với with khi là động từ."
      }
    ],
    "tip": "Gặp discuss, attend, contact, reach, enter, answer, marry, approach thì đừng thêm giới từ."
  }$$),
  (3, 'Give someone something', $${
    "intro": "Mẫu câu 4: một động từ có hai tân ngữ, đưa cho ai cái gì. Có hai cách nói, chỉ khác chỗ của to hoặc for.",
    "cards": [
      {
        "word": "V + người + vật",
        "note": "người đứng trước, không có giới từ",
        "examples": [
          "She **gave me a map**."
        ]
      },
      {
        "word": "V + vật + to + người",
        "note": "với give, send, show, offer, lend, tell",
        "examples": [
          "She **gave a map to me**."
        ]
      },
      {
        "word": "V + vật + for + người",
        "note": "với buy, make, get, find, cook",
        "examples": [
          "He **bought a gift for her**."
        ]
      }
    ],
    "details": [
      {
        "title": "Các động từ hay gặp",
        "text": "Trong email công ty.",
        "examples": [
          "**offer** you a discount",
          "**send** us the form",
          "**award** him a prize",
          "**grant** her a loan"
        ]
      },
      {
        "title": "Không dùng được mẫu này",
        "text": "Explain, describe, suggest, announce phải có to trước người.",
        "examples": [
          "She **explained the rule to us**.",
          "Không nói: She explained us the rule."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "He gave to me the key.",
        "right": "He gave me the key.",
        "why": "Người đứng ngay sau động từ thì không có to."
      },
      {
        "wrong": "Please explain me the problem.",
        "right": "Please explain the problem to me.",
        "why": "Explain không đi với người ngay sau."
      }
    ],
    "tip": "Nhìn hai danh từ sau động từ. Người đứng trước vật thì không có to hoặc for."
  }$$),
  (3, 'Keep the office clean', $${
    "intro": "Mẫu câu 5: làm cho cái gì trở nên thế nào. Sau tân ngữ là tính từ, danh từ hoặc động từ nói về tân ngữ đó.",
    "cards": [
      {
        "word": "keep, make, find, leave + vật + tính từ",
        "note": "giữ, làm, thấy, để",
        "examples": [
          "Please **keep the door open**."
        ]
      },
      {
        "word": "call, name, elect, appoint + người + danh từ",
        "note": "gọi, đặt tên, bầu, bổ nhiệm",
        "examples": [
          "They **elected her president**."
        ]
      },
      {
        "word": "ask, want, allow + người + to do",
        "note": "nhờ, muốn, cho phép",
        "examples": [
          "We **asked him to wait**."
        ]
      },
      {
        "word": "have, make, let + người + do",
        "note": "nhờ, bắt, để",
        "examples": [
          "I'll **have him call** you."
        ]
      }
    ],
    "details": [
      {
        "title": "Make it easy to do",
        "text": "It thay cho cụm to do phía sau.",
        "examples": [
          "The app **makes it easy to pay**.",
          "I **found it hard to hear** him."
        ]
      },
      {
        "title": "Tính từ hay trạng từ",
        "text": "Tả tân ngữ thì tính từ. Tả cách làm thì trạng từ.",
        "examples": [
          "He found the work **easy**. (việc dễ)",
          "He found the office **easily**. (tìm ra dễ dàng)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Keep the room cleanly.",
        "right": "Keep the room clean.",
        "why": "Tả căn phòng nên dùng tính từ."
      },
      {
        "wrong": "The app makes easy to pay.",
        "right": "The app makes it easy to pay.",
        "why": "Thiếu it."
      }
    ],
    "tip": "Đặt be vào giữa tân ngữ và chỗ trống. Nghe đúng (the office is clean) thì chọn tính từ, không chọn trạng từ."
  }$$),
  (3, 'Phrases and clauses', $${
    "intro": "Cụm từ không có động từ chính, mệnh đề thì có chủ ngữ và động từ. Phân biệt được hai thứ này là giải được nửa số câu Part 5.",
    "cards": [
      {
        "word": "cụm từ (phrase)",
        "note": "nhóm từ, không có chủ ngữ + động từ",
        "examples": [
          "**in the afternoon**",
          "**to work here**"
        ]
      },
      {
        "word": "mệnh đề chính",
        "note": "đứng một mình được",
        "examples": [
          "**The meeting will start.**"
        ]
      },
      {
        "word": "mệnh đề phụ",
        "note": "có từ nối ở đầu, không đứng một mình",
        "examples": [
          "**because it was raining**",
          "**that prices will rise**"
        ]
      }
    ],
    "details": [
      {
        "title": "Chọn giới từ hay liên từ",
        "text": "Phía sau là cụm danh từ thì giới từ. Phía sau có chủ ngữ + động từ thì liên từ.",
        "examples": [
          "**during** the meeting",
          "**while** we were meeting"
        ]
      },
      {
        "title": "Mệnh đề làm việc của một danh từ",
        "text": "Cả mệnh đề có thể làm chủ ngữ hoặc tân ngữ.",
        "examples": [
          "He knows **that the company makes phones**.",
          "**What she said** is true."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Because the rain, we stayed.",
        "right": "Because of the rain, we stayed.",
        "why": "The rain là cụm từ nên dùng because of."
      },
      {
        "wrong": "The store opened last year is popular it sells tea.",
        "right": "The store is popular because it sells tea.",
        "why": "Hai động từ phải có từ nối."
      }
    ],
    "tip": "Đếm động từ đã chia trong câu. Có hai động từ thì phải có một từ nối. Có một động từ thì không được thêm từ nối."
  }$$),
  (3, 'What a noun does', $${
    "intro": "Danh từ gọi tên người, vật, ý tưởng. Trong câu, nó làm bốn việc. Nhìn chỗ trống đang làm việc nào là biết có cần danh từ không.",
    "cards": [
      {
        "word": "chủ ngữ",
        "note": "ai, cái gì làm",
        "examples": [
          "**Employees** need training."
        ]
      },
      {
        "word": "tân ngữ của động từ",
        "note": "làm cái gì",
        "examples": [
          "She sent the **invoice**."
        ]
      },
      {
        "word": "tân ngữ của giới từ",
        "note": "đứng sau in, of, for, with",
        "examples": [
          "Thank you for your **help**."
        ]
      },
      {
        "word": "bổ ngữ",
        "note": "sau be, become",
        "examples": [
          "He is an **engineer**."
        ]
      }
    ],
    "details": [
      {
        "title": "Danh từ chỉ người và chỉ việc",
        "text": "Cùng gốc, TOEIC hay để cả hai trong lựa chọn. Dịch câu để chọn.",
        "examples": [
          "**applicant** (người nộp) và **application** (đơn)",
          "**competitor** (đối thủ) và **competition** (cuộc thi)",
          "**assistant** (trợ lý) và **assistance** (sự giúp đỡ)"
        ]
      },
      {
        "title": "Danh từ người thường cần a, the hoặc số nhiều",
        "text": "Đếm được nên không đứng trơ một mình.",
        "examples": [
          "He is **an accountant**.",
          "We hired **two accountants**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She is accountant.",
        "right": "She is an accountant.",
        "why": "Nghề nghiệp đếm được nên cần an."
      },
      {
        "wrong": "I need your assist.",
        "right": "I need your assistance.",
        "why": "Sau your cần danh từ."
      }
    ],
    "tip": "Hỏi: chỗ trống là ai hay cái gì? Trả lời được thì cần danh từ."
  }$$),
  (3, 'Where nouns stand', $${
    "intro": "Không cần hiểu nghĩa cũng biết chỗ nào cần danh từ. Có năm vị trí, thuộc là làm được câu từ loại trong vài giây.",
    "cards": [
      {
        "word": "a, an, the + danh từ",
        "note": "sau mạo từ",
        "examples": [
          "**the** arrival"
        ]
      },
      {
        "word": "my, your, its, Mr. Kim's + danh từ",
        "note": "sau từ sở hữu",
        "examples": [
          "**its** success"
        ]
      },
      {
        "word": "tính từ + danh từ",
        "note": "sau tính từ",
        "examples": [
          "a careful **review**"
        ]
      },
      {
        "word": "this, some, many, each + danh từ",
        "note": "sau từ chỉ định, số lượng",
        "examples": [
          "**each** department"
        ]
      },
      {
        "word": "giới từ + danh từ",
        "note": "sau giới từ",
        "examples": [
          "**without** permission"
        ]
      }
    ],
    "details": [
      {
        "title": "The + chỗ trống + of",
        "text": "Mẫu này gặp nhiều nhất.",
        "examples": [
          "the **completion** of the project",
          "the **quality** of our service"
        ]
      },
      {
        "title": "Có thêm một danh từ phía sau",
        "text": "Nếu sau chỗ trống còn danh từ thì chỗ trống thường là tính từ, trừ cụm hai danh từ.",
        "examples": [
          "the **final** decision",
          "the **application** form"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "after careful consider",
        "right": "after careful consideration",
        "why": "Sau tính từ careful cần danh từ."
      },
      {
        "wrong": "the important of training",
        "right": "the importance of training",
        "why": "Giữa the và of cần danh từ."
      }
    ],
    "tip": "Che mọi thứ, chỉ nhìn từ ngay trước và ngay sau chỗ trống. Trước là the, sau là of thì chắc chắn là danh từ."
  }$$),
  (3, 'Some and any', $${
    "intro": "Some và any đều nghĩa là một ít, một vài. Khác nhau ở loại câu.",
    "cards": [
      {
        "word": "some",
        "note": "câu khẳng định",
        "examples": [
          "We have **some** questions."
        ]
      },
      {
        "word": "any",
        "note": "câu phủ định và câu hỏi",
        "examples": [
          "I don't have **any** cash.",
          "Are there **any** seats?"
        ]
      },
      {
        "word": "some trong câu mời, xin",
        "note": "mong câu trả lời là có",
        "examples": [
          "Would you like **some** tea?"
        ]
      },
      {
        "word": "any trong câu khẳng định",
        "note": "bất kỳ",
        "examples": [
          "Call me at **any** time."
        ]
      }
    ],
    "details": [
      {
        "title": "Các từ ghép",
        "text": "Something, anyone, somewhere cũng theo quy tắc này.",
        "examples": [
          "I didn't see **anyone**.",
          "There is **something** in the box."
        ]
      },
      {
        "title": "No và none",
        "text": "No + danh từ = not any. None đứng một mình.",
        "examples": [
          "We have **no** time.",
          "I looked for tickets, but there were **none**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I don't have some money.",
        "right": "I don't have any money.",
        "why": "Câu phủ định dùng any."
      },
      {
        "wrong": "We don't have no paper.",
        "right": "We don't have any paper.",
        "why": "Không dùng hai lần phủ định."
      }
    ],
    "tip": "Thấy not, never, hardly, without, if hoặc câu hỏi thì nghĩ đến any."
  }$$),
  (3, 'Two nouns together', $${
    "intro": "Trong tiếng Anh, danh từ có thể tả một danh từ khác: application form là mẫu đơn xin. Từ đầu nói loại gì, từ sau mới là vật chính.",
    "cards": [
      {
        "word": "danh từ + danh từ",
        "note": "từ đầu gần như luôn số ít",
        "examples": [
          "a **job** interview",
          "a **shoe** store"
        ]
      },
      {
        "word": "số nhiều ở từ sau",
        "note": "chỉ từ cuối thêm s",
        "examples": [
          "application **forms**",
          "ticket **prices**"
        ]
      },
      {
        "word": "vài từ đầu có s",
        "note": "học thuộc",
        "examples": [
          "**sales** report",
          "**savings** account",
          "**customs** office",
          "**sports** center"
        ]
      }
    ],
    "details": [
      {
        "title": "Cụm TOEIC hay hỏi",
        "text": "Đọc cả cụm cho quen.",
        "examples": [
          "**customer satisfaction**",
          "**safety regulations**",
          "**expiration date**",
          "**office supplies**",
          "**product development**",
          "**performance evaluation**",
          "**staff meeting**",
          "**growth rate**"
        ]
      },
      {
        "title": "Khác với sở hữu 's",
        "text": "'s nói vật của ai. Danh từ ghép nói loại gì.",
        "examples": [
          "the **manager's** office (phòng của quản lý)",
          "**office** furniture (đồ dùng văn phòng)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "shoes store",
        "right": "shoe store",
        "why": "Từ đầu ở dạng số ít."
      },
      {
        "wrong": "customers satisfaction",
        "right": "customer satisfaction",
        "why": "Từ đầu ở dạng số ít."
      }
    ],
    "tip": "Trong lựa chọn có cả tính từ và danh từ, hãy nghĩ xem có phải cụm hai danh từ quen không."
  }$$),
  (3, 'This, that, those', $${
    "intro": "This, these chỉ vật ở gần. That, those chỉ vật ở xa. Trong TOEIC, that và those còn dùng để khỏi lặp lại danh từ.",
    "cards": [
      {
        "word": "this + số ít, these + số nhiều",
        "note": "gần",
        "examples": [
          "**this** form",
          "**these** forms"
        ]
      },
      {
        "word": "that + số ít, those + số nhiều",
        "note": "xa",
        "examples": [
          "**that** building",
          "**those** cars"
        ]
      },
      {
        "word": "that of, those of",
        "note": "thay cho danh từ đã nói",
        "examples": [
          "Our prices are lower than **those of** other stores."
        ]
      },
      {
        "word": "those who + động từ",
        "note": "những người mà",
        "examples": [
          "**Those who** arrive late must wait."
        ]
      }
    ],
    "details": [
      {
        "title": "Vì sao phải có that of",
        "text": "Phải so sánh thứ cùng loại.",
        "examples": [
          "The weather here is better than **that of** London. (that = the weather)"
        ]
      },
      {
        "title": "Those who và anyone who",
        "text": "Nghĩa gần giống nhau nhưng those đi với động từ số nhiều.",
        "examples": [
          "**Those** who **want** a ticket",
          "**Anyone** who **wants** a ticket"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Our service is better than other hotels.",
        "right": "Our service is better than that of other hotels.",
        "why": "Phải so dịch vụ với dịch vụ."
      },
      {
        "wrong": "This documents are old.",
        "right": "These documents are old.",
        "why": "Documents là số nhiều."
      }
    ],
    "tip": "So sánh hai vật cùng loại: danh từ trước là số ít thì that of, số nhiều thì those of."
  }$$),
  (3, 'One, another, the other', $${
    "intro": "Bốn từ này đều nghĩa là “cái khác”, chọn từ nào tùy xem còn lại bao nhiêu cái và có xác định không.",
    "cards": [
      {
        "word": "one ... the other",
        "note": "có hai cái: cái này, cái còn lại",
        "examples": [
          "I have two pens. **One** is red, **the other** is blue."
        ]
      },
      {
        "word": "another + số ít",
        "note": "thêm một cái khác nữa",
        "examples": [
          "Would you like **another** cup?"
        ]
      },
      {
        "word": "other + số nhiều",
        "note": "những cái khác, không nói rõ",
        "examples": [
          "**other** companies"
        ]
      },
      {
        "word": "others",
        "note": "đứng một mình, những cái khác",
        "examples": [
          "Some stayed, and **others** left."
        ]
      },
      {
        "word": "the others",
        "note": "tất cả những cái còn lại",
        "examples": [
          "Three came. **The others** did not."
        ]
      }
    ],
    "details": [
      {
        "title": "Each other và one another",
        "text": "Lẫn nhau, luôn làm tân ngữ.",
        "examples": [
          "They help **each other**."
        ]
      },
      {
        "title": "Another + số + số nhiều",
        "text": "Trường hợp đặc biệt: thêm từng ấy nữa.",
        "examples": [
          "We need **another ten minutes**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "another companies",
        "right": "other companies",
        "why": "Another chỉ đi với số ít."
      },
      {
        "wrong": "Some people like tea, and other like coffee.",
        "right": "Some people like tea, and others like coffee.",
        "why": "Không có danh từ phía sau nên dùng others."
      }
    ],
    "tip": "Sau chỗ trống có danh từ số ít thì another, có danh từ số nhiều thì other, không có danh từ thì others hoặc the other."
  }$$),
  (3, 'Much, many, few, little', $${
    "intro": "Chọn từ chỉ số lượng theo danh từ phía sau: đếm được số nhiều hay không đếm được.",
    "cards": [
      {
        "word": "many, few, a few, several, a number of + số nhiều",
        "note": "nhiều, ít, vài",
        "examples": [
          "**many** customers",
          "**a few** seats"
        ]
      },
      {
        "word": "much, little, a little, a great deal of + không đếm được",
        "note": "nhiều, ít",
        "examples": [
          "**much** time",
          "**a little** water"
        ]
      },
      {
        "word": "a lot of, plenty of, most, all, some + cả hai",
        "note": "nhiều, hầu hết",
        "examples": [
          "**plenty of** chairs",
          "**plenty of** space"
        ]
      },
      {
        "word": "few, little khác a few, a little",
        "note": "không có a là gần như không có",
        "examples": [
          "We have **little** time. (hầu như hết giờ)"
        ]
      }
    ],
    "details": [
      {
        "title": "The number of và a number of",
        "text": "A number of = nhiều, động từ số nhiều. The number of = con số, động từ số ít.",
        "examples": [
          "**A number of** people **are** waiting.",
          "**The number of** people **is** growing."
        ]
      },
      {
        "title": "Fewer và less",
        "text": "So sánh hơn của few và little.",
        "examples": [
          "**fewer** mistakes",
          "**less** money"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "We don't have many information.",
        "right": "We don't have much information.",
        "why": "Information không đếm được."
      },
      {
        "wrong": "less people",
        "right": "fewer people",
        "why": "People đếm được, số nhiều."
      }
    ],
    "tip": "Gạch chân danh từ trước. Có s thì loại much và little. Không có s thì loại many và few."
  }$$),
  (3, 'Adjectives that look alike', $${
    "intro": "Có những tính từ cùng gốc, viết gần giống nhau nhưng nghĩa khác hẳn. Đề hay đặt cả hai vào lựa chọn, chỉ có nghĩa mới giúp được.",
    "cards": [
      {
        "word": "considerable / considerate",
        "note": "đáng kể / chu đáo",
        "examples": [
          "a **considerable** amount",
          "a **considerate** host"
        ]
      },
      {
        "word": "confident / confidential",
        "note": "tự tin / bí mật",
        "examples": [
          "I'm **confident** we'll win.",
          "**confidential** files"
        ]
      },
      {
        "word": "responsible / responsive",
        "note": "chịu trách nhiệm / phản hồi nhanh",
        "examples": [
          "**responsible** for sales",
          "**responsive** to customers"
        ]
      },
      {
        "word": "economic / economical",
        "note": "thuộc kinh tế / tiết kiệm",
        "examples": [
          "**economic** growth",
          "an **economical** car"
        ]
      },
      {
        "word": "successful / successive",
        "note": "thành công / liên tiếp",
        "examples": [
          "a **successful** event",
          "three **successive** years"
        ]
      }
    ],
    "details": [
      {
        "title": "Thêm vài cặp",
        "text": "Học bằng cụm ngắn.",
        "examples": [
          "**reliable** source (đáng tin) và **reliant** on (phụ thuộc vào)",
          "**beneficial** effect (có lợi) và **beneficent**",
          "**comprehensive** plan (toàn diện) và **comprehensible** text (dễ hiểu)",
          "**historic** event (có tính lịch sử lớn) và **historical** data (thuộc về lịch sử)"
        ]
      },
      {
        "title": "Cụm tính từ hay gặp",
        "text": "Tính từ đi với giới từ thành cụm cố định.",
        "examples": [
          "be **aware of**",
          "be **eligible for**",
          "be **subject to**",
          "be **likely to**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "a confident report (báo cáo mật)",
        "right": "a confidential report",
        "why": "Confident là tự tin, dùng cho người."
      },
      {
        "wrong": "It was considerable of you to help.",
        "right": "It was considerate of you to help.",
        "why": "Chu đáo là considerate."
      }
    ],
    "tip": "Cả bốn lựa chọn đều là tính từ thì đừng nhìn ngữ pháp nữa, dịch danh từ đứng cạnh."
  }$$),
  (3, 'Always, hardly, hard', $${
    "intro": "Trạng từ chỉ mức thường xuyên có chỗ đứng cố định. Và có những cặp trạng từ thêm ly là đổi nghĩa hoàn toàn: hard là chăm, hardly là hầu như không.",
    "cards": [
      {
        "word": "trước động từ thường",
        "note": "always, usually, often, sometimes, rarely, never",
        "examples": [
          "She **always arrives** early."
        ]
      },
      {
        "word": "sau be",
        "note": "đứng sau am, is, are, was",
        "examples": [
          "He is **often** late."
        ]
      },
      {
        "word": "giữa trợ động từ và động từ",
        "note": "sau have, will, can",
        "examples": [
          "I have **never** been there."
        ]
      },
      {
        "word": "cùng dạng với tính từ",
        "note": "fast, hard, early, late, high, daily",
        "examples": [
          "He works **hard**.",
          "a **hard** job"
        ]
      }
    ],
    "details": [
      {
        "title": "Các cặp đổi nghĩa",
        "text": "Học thuộc cả hai.",
        "examples": [
          "**hard** (chăm) / **hardly** (hầu như không)",
          "**late** (trễ) / **lately** (gần đây)",
          "**high** (cao) / **highly** (rất)",
          "**near** (gần) / **nearly** (gần như)",
          "**short** (ngắn) / **shortly** (sắp)"
        ]
      },
      {
        "title": "Từ mang nghĩa phủ định",
        "text": "Hardly, rarely, seldom, scarcely đã có nghĩa không, đừng thêm not.",
        "examples": [
          "I can **hardly** hear you."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "He works hardly.",
        "right": "He works hard.",
        "why": "Hardly nghĩa là hầu như không."
      },
      {
        "wrong": "She arrives always early.",
        "right": "She always arrives early.",
        "why": "Always đứng trước động từ thường."
      }
    ],
    "tip": "Thấy cả hard và hardly, late và lately trong lựa chọn thì phải dịch. Có ly thường là nghĩa khác."
  }$$),
  (3, 'Fixed ways to compare', $${
    "intro": "Ngoài hơn và nhất, có những cụm so sánh cố định. TOEIC thích hỏi vì phải thuộc cả cụm mới làm được.",
    "cards": [
      {
        "word": "the + hơn ..., the + hơn ...",
        "note": "càng ... càng ...",
        "examples": [
          "**The more** you practice, **the better** you get."
        ]
      },
      {
        "word": "hơn + and + hơn",
        "note": "ngày càng",
        "examples": [
          "Prices are getting **higher and higher**."
        ]
      },
      {
        "word": "twice, three times as ... as",
        "note": "gấp mấy lần",
        "examples": [
          "It is **twice as big as** mine."
        ]
      },
      {
        "word": "no later than, no longer, more than",
        "note": "không muộn hơn, không còn, hơn",
        "examples": [
          "Reply **no later than** Friday."
        ]
      },
      {
        "word": "would rather ... than ...",
        "note": "thà ... hơn là ...",
        "examples": [
          "I **would rather** walk **than** wait."
        ]
      }
    ],
    "details": [
      {
        "title": "Prefer đi với to",
        "text": "Superior, inferior, prior, prefer dùng to, không dùng than.",
        "examples": [
          "I prefer tea **to** coffee.",
          "This model is **superior to** that one."
        ]
      },
      {
        "title": "Dùng so sánh hơn mà nghĩa là nhất",
        "text": "No other ... than, better than any other.",
        "examples": [
          "She is **better than any other** player. (giỏi nhất)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The more you wait, the price gets higher.",
        "right": "The longer you wait, the higher the price gets.",
        "why": "Cả hai vế đều the + so sánh hơn."
      },
      {
        "wrong": "I prefer walking than driving.",
        "right": "I prefer walking to driving.",
        "why": "Prefer đi với to."
      }
    ],
    "tip": "Thấy the + so sánh hơn ở đầu câu và có dấu phẩy, vế sau cũng phải là the + so sánh hơn."
  }$$),
  (3, 'I did or I have done', $${
    "intro": "Đây là cặp thì hay bị hỏi nhất. Tiếng Việt đều nói “đã”, tiếng Anh thì phải xem có nói rõ lúc nào không.",
    "cards": [
      {
        "word": "quá khứ đơn",
        "note": "có lúc cụ thể, đã kết thúc",
        "examples": [
          "I **lost** my key yesterday."
        ]
      },
      {
        "word": "hiện tại hoàn thành",
        "note": "không nói lúc nào, còn liên quan bây giờ",
        "examples": [
          "I **have lost** my key. (giờ vẫn chưa có)"
        ]
      },
      {
        "word": "for ở cả hai",
        "note": "xem đã xong hay còn tiếp",
        "examples": [
          "I **lived** there for two years. (đã chuyển đi)",
          "I **have lived** here for two years. (vẫn ở)"
        ]
      }
    ],
    "details": [
      {
        "title": "Since nối hai thì",
        "text": "Vế chính hiện tại hoàn thành, vế since quá khứ đơn.",
        "examples": [
          "I **have known** her since we **were** children."
        ]
      },
      {
        "title": "Hỏi bằng gì",
        "text": "When đi với quá khứ đơn. How long đi với hiện tại hoàn thành.",
        "examples": [
          "**When did** you arrive?",
          "**How long have** you been here?"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "When have you bought it?",
        "right": "When did you buy it?",
        "why": "When hỏi lúc cụ thể nên dùng quá khứ đơn."
      },
      {
        "wrong": "I have finished it two hours ago.",
        "right": "I finished it two hours ago.",
        "why": "Ago đi với quá khứ đơn."
      }
    ],
    "tip": "Tìm yesterday, ago, last, in 2015, when: có thì quá khứ đơn, không cần nghĩ thêm."
  }$$),
  (3, 'Passive with two parts', $${
    "intro": "Câu có hai tân ngữ (cho ai cái gì) đổi được thành hai câu bị động. Vì vậy đôi khi sau bị động vẫn còn một danh từ, đừng vội chọn chủ động.",
    "cards": [
      {
        "word": "người + be given, sent, offered + vật",
        "note": "được cho, được gửi",
        "examples": [
          "**She was offered** a job."
        ]
      },
      {
        "word": "vật + be given, sent + to + người",
        "note": "vật lên đầu",
        "examples": [
          "**A job was offered to** her."
        ]
      },
      {
        "word": "be asked, told, allowed, required + to do",
        "note": "được nhờ, được phép, phải",
        "examples": [
          "Guests **are asked to** wait here."
        ]
      },
      {
        "word": "be called, named, elected, kept + bổ ngữ",
        "note": "được gọi là, được giữ",
        "examples": [
          "The door **was kept open**."
        ]
      }
    ],
    "details": [
      {
        "title": "Bỏ to rồi thêm lại",
        "text": "Make, see, hear không có to ở chủ động nhưng có to ở bị động.",
        "examples": [
          "They **made him wait**. → He **was made to wait**."
        ]
      },
      {
        "title": "Cụm trong thông báo",
        "text": "Gặp ở biển báo và email.",
        "examples": [
          "You **are invited to** attend.",
          "Passengers **are advised to** arrive early.",
          "Employees **are encouraged to** apply."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She was given to a prize.",
        "right": "She was given a prize.",
        "why": "Người lên đầu thì vật đứng ngay sau, không có to."
      },
      {
        "wrong": "Visitors are asked wait here.",
        "right": "Visitors are asked to wait here.",
        "why": "Be asked + to do."
      }
    ],
    "tip": "Chủ ngữ là người, động từ là give, offer, award, send: hỏi người đó cho hay được cho."
  }$$),
  (3, 'Be interested in, be based on', $${
    "intro": "Nhiều cụm bị động không đi với by mà đi với in, on, with, to. Học thuộc cả cụm như một từ.",
    "cards": [
      {
        "word": "be interested in, be involved in",
        "note": "quan tâm, tham gia",
        "examples": [
          "I'm **interested in** the job."
        ]
      },
      {
        "word": "be satisfied with, be pleased with, be covered with",
        "note": "hài lòng, vui, phủ đầy",
        "examples": [
          "She was **pleased with** the result."
        ]
      },
      {
        "word": "be based on",
        "note": "dựa trên",
        "examples": [
          "The film is **based on** a book."
        ]
      },
      {
        "word": "be known for, be qualified for",
        "note": "nổi tiếng vì, đủ điều kiện",
        "examples": [
          "He is **known for** his honesty."
        ]
      },
      {
        "word": "be related to, be used to, be committed to",
        "note": "liên quan, quen, cam kết",
        "examples": [
          "We are **committed to** quality."
        ]
      }
    ],
    "details": [
      {
        "title": "Known có nhiều giới từ",
        "text": "Đổi giới từ là đổi nghĩa.",
        "examples": [
          "known **for** (nổi tiếng vì)",
          "known **as** (được biết là)",
          "known **to** (được ai biết)"
        ]
      },
      {
        "title": "To ở đây là giới từ",
        "text": "Sau be used to, be committed to là danh từ hoặc doing.",
        "examples": [
          "I'm used to **working** at night."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "interested about",
        "right": "interested in",
        "why": "Interested đi với in."
      },
      {
        "wrong": "satisfied by the service",
        "right": "satisfied with the service",
        "why": "Satisfied đi với with."
      }
    ],
    "tip": "Che phần giữa, đọc cặp be + V3 + giới từ. Chỗ trống là giới từ thì chọn theo cụm, đừng chọn by theo thói quen."
  }$$),
  (3, 'To do as a noun', $${
    "intro": "To do có thể đứng ở chỗ của danh từ: làm chủ ngữ, tân ngữ hoặc đứng sau be. Nghĩa là “việc làm gì đó”.",
    "cards": [
      {
        "word": "V + to do",
        "note": "tân ngữ",
        "examples": [
          "We want **to help**."
        ]
      },
      {
        "word": "be + to do",
        "note": "mục tiêu, việc cần làm là",
        "examples": [
          "Our goal is **to open** ten stores."
        ]
      },
      {
        "word": "It is + tính từ + to do",
        "note": "it đứng thay ở đầu câu",
        "examples": [
          "**It is** important **to be** on time."
        ]
      },
      {
        "word": "find it + tính từ + to do",
        "note": "it thay cho tân ngữ",
        "examples": [
          "I found **it** hard **to choose**."
        ]
      }
    ],
    "details": [
      {
        "title": "To do ở đầu câu",
        "text": "Đúng nhưng nặng, nên người ta dùng it.",
        "examples": [
          "**To find** a job is not easy. = **It** is not easy **to find** a job."
        ]
      },
      {
        "title": "How, what, where + to do",
        "text": "Từ hỏi + to do làm tân ngữ.",
        "examples": [
          "I don't know **what to say**.",
          "Please show me **how to use** it."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Our goal is reduce costs.",
        "right": "Our goal is to reduce costs.",
        "why": "Sau is cần to do."
      },
      {
        "wrong": "It is important be careful.",
        "right": "It is important to be careful.",
        "why": "It is + tính từ + to do."
      }
    ],
    "tip": "Thấy goal, plan, purpose, dream, job + is thì chỗ trống sau is thường là to do."
  }$$),
  (3, 'To do for a purpose', $${
    "intro": "To do còn trả lời câu hỏi “để làm gì”. Nó cũng đứng sau danh từ để nói danh từ đó dùng làm gì.",
    "cards": [
      {
        "word": "to do, in order to do",
        "note": "để làm gì",
        "examples": [
          "I called **to ask** about the job."
        ]
      },
      {
        "word": "in order not to do, so as not to do",
        "note": "để khỏi",
        "examples": [
          "We left early **so as not to be** late."
        ]
      },
      {
        "word": "danh từ + to do",
        "note": "để làm",
        "examples": [
          "a room **to rent**",
          "a chance **to learn**"
        ]
      },
      {
        "word": "the first, the only, the best + to do",
        "note": "người đầu tiên làm",
        "examples": [
          "She was **the first to arrive**."
        ]
      }
    ],
    "details": [
      {
        "title": "To do đứng đầu câu",
        "text": "Có dấu phẩy phía sau, nghĩa là để.",
        "examples": [
          "**To get** a refund, bring your receipt."
        ]
      },
      {
        "title": "Đừng nhầm với for",
        "text": "For + danh từ hoặc doing nói công dụng của vật, to do nói mục đích của người.",
        "examples": [
          "a machine **for cutting** paper",
          "I went out **to buy** paper."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I came here for to learn.",
        "right": "I came here to learn.",
        "why": "Không dùng for to."
      },
      {
        "wrong": "To getting a discount, use this card.",
        "right": "To get a discount, use this card.",
        "why": "To + động từ nguyên."
      }
    ],
    "tip": "Câu đã đủ chủ ngữ, động từ, tân ngữ mà còn chỗ trống động từ ở cuối, nghĩ đến to do: để làm gì."
  }$$),
  (3, 'For someone to do, not to do', $${
    "intro": "To do cũng có chủ ngữ riêng và dạng phủ định riêng. Cả hai đều đứng ngay trước to.",
    "cards": [
      {
        "word": "for + người + to do",
        "note": "ai làm việc đó",
        "examples": [
          "It is hard **for me to wake up** early."
        ]
      },
      {
        "word": "of + người + to do",
        "note": "sau tính từ tả tính cách",
        "examples": [
          "It was kind **of you to help**."
        ]
      },
      {
        "word": "not to do, never to do",
        "note": "không làm",
        "examples": [
          "He promised **not to be** late."
        ]
      }
    ],
    "details": [
      {
        "title": "Người làm đã rõ thì bỏ đi",
        "text": "Không cần for + người nếu ai cũng hiểu.",
        "examples": [
          "It is dangerous **to swim** here. (cho mọi người)"
        ]
      },
      {
        "title": "Not đứng ở đâu",
        "text": "Not đứng trước to, không đứng giữa to và động từ.",
        "examples": [
          "Try **not to worry**.",
          "I decided **not to go**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "It is hard to me to read this.",
        "right": "It is hard for me to read this.",
        "why": "Dùng for + người."
      },
      {
        "wrong": "He told me to not wait.",
        "right": "He told me not to wait.",
        "why": "Not đứng trước to."
      }
    ],
    "tip": "Tính từ tả việc (easy, hard, important) thì for. Tính từ tả người (kind, nice, careless, wise) thì of."
  }$$),
  (3, 'Too, enough, so that', $${
    "intro": "Too là quá đến mức không làm được. Enough là đủ để làm được. Khác nhau ở chỗ đứng.",
    "cards": [
      {
        "word": "too + tính từ + to do",
        "note": "quá ... nên không thể",
        "examples": [
          "It's **too late to call**."
        ]
      },
      {
        "word": "tính từ + enough + to do",
        "note": "đủ ... để",
        "examples": [
          "She is **old enough to drive**."
        ]
      },
      {
        "word": "enough + danh từ + to do",
        "note": "đủ cái gì để",
        "examples": [
          "We have **enough time to eat**."
        ]
      },
      {
        "word": "so + tính từ + that",
        "note": "... đến nỗi",
        "examples": [
          "It was **so cold that** we left."
        ]
      }
    ],
    "details": [
      {
        "title": "Đổi qua lại",
        "text": "Too ... to đổi được thành so ... that ... can't.",
        "examples": [
          "The box is **too heavy to lift**. = The box is **so heavy that** I **can't** lift it."
        ]
      },
      {
        "title": "Such + danh từ",
        "text": "Có danh từ thì such thay cho so.",
        "examples": [
          "It was **such a good movie that** I saw it twice."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "enough big",
        "right": "big enough",
        "why": "Enough đứng sau tính từ."
      },
      {
        "wrong": "It is too expensive that I can't buy it.",
        "right": "It is too expensive to buy.",
        "why": "Too đi với to do, so mới đi với that."
      }
    ],
    "tip": "Enough đứng sau tính từ nhưng đứng trước danh từ. Too luôn đứng trước tính từ."
  }$$),
  (3, 'Doing as a noun', $${
    "intro": "V-ing có thể đứng như danh từ: việc làm gì đó. Nó làm chủ ngữ, tân ngữ và nhất là đứng sau giới từ.",
    "cards": [
      {
        "word": "V-ing + động từ số ít",
        "note": "làm chủ ngữ",
        "examples": [
          "**Working** here **is** fun."
        ]
      },
      {
        "word": "V + V-ing",
        "note": "tân ngữ của enjoy, avoid, finish",
        "examples": [
          "We **enjoy meeting** people."
        ]
      },
      {
        "word": "giới từ + V-ing",
        "note": "sau in, of, by, for, without, before, after",
        "examples": [
          "Thank you **for coming**."
        ]
      }
    ],
    "details": [
      {
        "title": "V-ing hay danh từ thường",
        "text": "Có tân ngữ phía sau thì V-ing. Có the hoặc of thì danh từ.",
        "examples": [
          "after **completing the form**",
          "after the **completion of** the form"
        ]
      },
      {
        "title": "Dạng phủ định và người làm",
        "text": "Not đứng trước V-ing. Người làm dùng sở hữu.",
        "examples": [
          "I'm sorry for **not calling**.",
          "We appreciate **your helping** us."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Thank you for come.",
        "right": "Thank you for coming.",
        "why": "Sau for là V-ing."
      },
      {
        "wrong": "Reading many books help you.",
        "right": "Reading many books helps you.",
        "why": "V-ing làm chủ ngữ là số ít."
      }
    ],
    "tip": "Sau giới từ mà cần động từ thì luôn là V-ing."
  }$$),
  (3, 'Look forward to doing', $${
    "intro": "Có những cụm luôn đi với V-ing. Vài cụm có chữ to rất dễ lừa, vì to ở đây là giới từ.",
    "cards": [
      {
        "word": "look forward to, be used to, object to + doing",
        "note": "mong, quen, phản đối",
        "examples": [
          "I **look forward to meeting** you."
        ]
      },
      {
        "word": "be busy, have trouble, spend time + doing",
        "note": "bận, gặp khó, dành thời gian",
        "examples": [
          "She **is busy preparing** lunch."
        ]
      },
      {
        "word": "It is no use, be worth + doing",
        "note": "vô ích, đáng",
        "examples": [
          "The museum **is worth visiting**."
        ]
      },
      {
        "word": "can't help, feel like, How about + doing",
        "note": "không nhịn được, muốn, hay là",
        "examples": [
          "**How about taking** a taxi?"
        ]
      }
    ],
    "details": [
      {
        "title": "Used to có ba nghĩa",
        "text": "Nhìn trước used có be không.",
        "examples": [
          "I **used to live** here. (trước kia)",
          "I **am used to living** here. (quen)",
          "It **is used to cut** paper. (được dùng để)"
        ]
      },
      {
        "title": "Cụm TOEIC hay gặp",
        "text": "Đều là to + doing.",
        "examples": [
          "be committed **to serving**",
          "be dedicated **to helping**",
          "in addition **to selling**",
          "contribute **to improving**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I look forward to see you.",
        "right": "I look forward to seeing you.",
        "why": "To là giới từ nên dùng V-ing."
      },
      {
        "wrong": "He is busy to work.",
        "right": "He is busy working.",
        "why": "Be busy + V-ing."
      }
    ],
    "tip": "Thử thay phần sau to bằng danh từ. Được (look forward to the trip) thì to là giới từ, dùng V-ing."
  }$$),
  (3, 'Stop doing or stop to do', $${
    "intro": "Vài động từ đi được với cả to do và doing. Với begin, like thì nghĩa như nhau. Với remember, forget, stop, try thì nghĩa đổi hẳn.",
    "cards": [
      {
        "word": "begin, start, like, love, continue",
        "note": "hai dạng, nghĩa gần như nhau",
        "examples": [
          "It **started to rain**. = It **started raining**."
        ]
      },
      {
        "word": "remember, forget + to do",
        "note": "việc chưa làm, cần làm",
        "examples": [
          "**Remember to lock** the door."
        ]
      },
      {
        "word": "remember, forget + doing",
        "note": "việc đã làm rồi",
        "examples": [
          "I **remember locking** the door."
        ]
      },
      {
        "word": "stop + doing, stop + to do",
        "note": "thôi làm, dừng lại để làm",
        "examples": [
          "He **stopped smoking**.",
          "He **stopped to smoke**."
        ]
      },
      {
        "word": "try + to do, try + doing",
        "note": "cố gắng, thử",
        "examples": [
          "**Try to come** early.",
          "**Try using** this key."
        ]
      }
    ],
    "details": [
      {
        "title": "Regret cũng vậy",
        "text": "Regret to say là tiếc phải báo, regret doing là hối hận đã làm.",
        "examples": [
          "We **regret to inform** you that the flight is canceled.",
          "I **regret buying** this phone."
        ]
      },
      {
        "title": "Need + doing",
        "text": "Vật cần được làm, nghĩa bị động.",
        "examples": [
          "The car **needs washing**. = The car **needs to be washed**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Don't forget calling me tomorrow.",
        "right": "Don't forget to call me tomorrow.",
        "why": "Việc chưa làm nên dùng to do."
      },
      {
        "wrong": "Please stop to talk. (đừng nói nữa)",
        "right": "Please stop talking.",
        "why": "Thôi làm gì: stop + doing."
      }
    ],
    "tip": "To do hướng về phía trước (chưa làm). Doing nhìn lại phía sau (đã làm)."
  }$$),
  (3, 'Rising prices, attached files', $${
    "intro": "V-ing và V3 có thể đứng như tính từ trước danh từ. V-ing là tự làm, V3 là bị làm. Nhiều cụm trong số này là cụm cố định của TOEIC.",
    "cards": [
      {
        "word": "V-ing + danh từ",
        "note": "danh từ tự làm việc đó",
        "examples": [
          "**rising** prices",
          "a **leading** company"
        ]
      },
      {
        "word": "V3 + danh từ",
        "note": "danh từ bị làm việc đó",
        "examples": [
          "the **attached** file",
          "a **revised** plan"
        ]
      },
      {
        "word": "danh từ + V-ing hoặc V3 + cụm",
        "note": "đứng sau khi có thêm phần phía sau",
        "examples": [
          "the man **standing** there",
          "the plan **revised** by Kim"
        ]
      }
    ],
    "details": [
      {
        "title": "Cụm V-ing hay gặp",
        "text": "Đọc cả cụm.",
        "examples": [
          "**existing** customers",
          "**remaining** work",
          "**upcoming** event",
          "**opening** remarks",
          "a **challenging** task",
          "**missing** luggage"
        ]
      },
      {
        "title": "Cụm V3 hay gặp",
        "text": "Đọc cả cụm.",
        "examples": [
          "a **limited** time",
          "**qualified** applicants",
          "an **experienced** worker",
          "the **enclosed** form",
          "**detailed** information",
          "a **complicated** problem",
          "the **proposed** budget"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "the attaching file",
        "right": "the attached file",
        "why": "File bị đính kèm nên dùng V3."
      },
      {
        "wrong": "an experiencing teacher",
        "right": "an experienced teacher",
        "why": "Giàu kinh nghiệm: experienced."
      }
    ],
    "tip": "Đặt thử câu: prices rise (giá tự tăng) thì rising. Someone attached the file (file bị đính kèm) thì attached."
  }$$),
  (3, 'And, but, or, so', $${
    "intro": "Bốn từ này nối hai phần ngang hàng. Hai bên phải cùng loại: danh từ với danh từ, động từ với động từ, câu với câu.",
    "cards": [
      {
        "word": "and",
        "note": "và, thêm vào",
        "examples": [
          "fast **and** cheap"
        ]
      },
      {
        "word": "but, yet",
        "note": "nhưng",
        "examples": [
          "It is small **but** comfortable."
        ]
      },
      {
        "word": "or",
        "note": "hoặc, nếu không thì",
        "examples": [
          "Call **or** email us.",
          "Hurry, **or** you'll be late."
        ]
      },
      {
        "word": "so",
        "note": "nên, nối hai câu",
        "examples": [
          "It rained, **so** we stayed."
        ]
      }
    ],
    "details": [
      {
        "title": "Cùng dạng",
        "text": "Bên này doing thì bên kia doing, bên này to do thì bên kia (to) do.",
        "examples": [
          "She likes **reading** and **swimming**.",
          "You need **to sign** and **return** it."
        ]
      },
      {
        "title": "So và so that",
        "text": "So: kết quả. So that: mục đích.",
        "examples": [
          "I was late, **so** I ran.",
          "I ran **so that** I wouldn't be late."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The room is clean and quietly.",
        "right": "The room is clean and quiet.",
        "why": "Hai bên and phải cùng là tính từ."
      },
      {
        "wrong": "Because it rained, so we stayed.",
        "right": "Because it rained, we stayed.",
        "why": "Dùng because thì bỏ so."
      }
    ],
    "tip": "Chỗ trống đứng cạnh and hoặc or thì nhìn sang phía bên kia, chọn đúng loại từ như vậy."
  }$$),
  (3, 'Although, so that, so ... that', $${
    "intro": "Ba nhóm liên từ hay hỏi trong Part 5: dù, để, và đến nỗi. Sau tất cả đều là chủ ngữ + động từ.",
    "cards": [
      {
        "word": "although, though, even though",
        "note": "dù",
        "examples": [
          "**Although** it was late, he kept working."
        ]
      },
      {
        "word": "while, whereas",
        "note": "trong khi, còn",
        "examples": [
          "Tom likes tea, **while** Ann likes coffee."
        ]
      },
      {
        "word": "so that, in order that",
        "note": "để",
        "examples": [
          "Speak up **so that** we can hear you."
        ]
      },
      {
        "word": "so ... that, such ... that",
        "note": "đến nỗi",
        "examples": [
          "It was **so** loud **that** I left."
        ]
      }
    ],
    "details": [
      {
        "title": "Although hay despite",
        "text": "Sau although là câu, sau despite là danh từ hoặc V-ing.",
        "examples": [
          "**Although it rained**",
          "**Despite the rain**",
          "**In spite of raining**"
        ]
      },
      {
        "title": "Không dùng hai từ nối",
        "text": "Tiếng Việt nói “dù ... nhưng ...”, tiếng Anh chỉ dùng một.",
        "examples": [
          "**Although** he is young, he is wise. (không có but)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Although he was tired, but he worked.",
        "right": "Although he was tired, he worked.",
        "why": "Đã có although thì bỏ but."
      },
      {
        "wrong": "Despite it was cold, we went out.",
        "right": "Although it was cold, we went out.",
        "why": "Sau despite không phải là câu."
      }
    ],
    "tip": "Hai vế trái ngược nhau thì although. Vế sau có can, could, will thì thường là so that."
  }$$),
  (3, 'In, on, at for time', $${
    "intro": "Ba giới từ, từ rộng đến hẹp: in cho khoảng dài, on cho ngày, at cho giờ.",
    "cards": [
      {
        "word": "in + tháng, năm, mùa, buổi",
        "note": "in May, in 2024, in summer, in the morning",
        "examples": [
          "We open **in May**."
        ]
      },
      {
        "word": "on + ngày, thứ, ngày tháng",
        "note": "on Monday, on May 3, on weekdays",
        "examples": [
          "See you **on Friday**."
        ]
      },
      {
        "word": "at + giờ, lúc",
        "note": "at six, at noon, at night, at the end of",
        "examples": [
          "It starts **at nine**."
        ]
      },
      {
        "word": "in + khoảng thời gian",
        "note": "sau bao lâu nữa",
        "examples": [
          "I'll be back **in** ten minutes."
        ]
      }
    ],
    "details": [
      {
        "title": "Không cần giới từ",
        "text": "Trước this, last, next, every, tomorrow, yesterday thì bỏ.",
        "examples": [
          "We met **last week**. (không có in)"
        ]
      },
      {
        "title": "On time và in time",
        "text": "On time: đúng giờ. In time: kịp lúc.",
        "examples": [
          "The bus came **on time**.",
          "We arrived **in time** to see the show."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "in Monday",
        "right": "on Monday",
        "why": "Thứ trong tuần dùng on."
      },
      {
        "wrong": "on next Friday",
        "right": "next Friday",
        "why": "Trước next không có giới từ."
      }
    ],
    "tip": "Có tên thứ hoặc ngày cụ thể thì luôn là on, kể cả khi có morning: on Monday morning."
  }$$),
  (3, 'In, on, at for place', $${
    "intro": "Cùng ba từ đó cho nơi chốn: in là bên trong, on là trên bề mặt, at là tại một điểm.",
    "cards": [
      {
        "word": "in + không gian, thành phố, nước",
        "note": "bên trong",
        "examples": [
          "**in** the box",
          "**in** Hue"
        ]
      },
      {
        "word": "on + bề mặt, tầng, đường",
        "note": "trên",
        "examples": [
          "**on** the desk",
          "**on** the third floor"
        ]
      },
      {
        "word": "at + điểm, địa chỉ, sự kiện",
        "note": "tại",
        "examples": [
          "**at** the door",
          "**at** 12 Main Street",
          "**at** the party"
        ]
      },
      {
        "word": "next to, between, behind, across from, in front of",
        "note": "cạnh, giữa, sau, đối diện, trước",
        "examples": [
          "It's **across from** the bank."
        ]
      }
    ],
    "details": [
      {
        "title": "Between và among",
        "text": "Between cho hai bên, among cho nhóm từ ba trở lên.",
        "examples": [
          "**between** the two buildings",
          "**among** the guests"
        ]
      },
      {
        "title": "Giới từ chỉ hướng",
        "text": "Có chuyển động.",
        "examples": [
          "go **to**",
          "walk **into** the room",
          "drive **through** the tunnel",
          "walk **along** the river",
          "**toward** the door"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "in the second floor",
        "right": "on the second floor",
        "why": "Tầng dùng on."
      },
      {
        "wrong": "She is at Paris.",
        "right": "She is in Paris.",
        "why": "Thành phố dùng in."
      }
    ],
    "tip": "Rất cần cho Part 1. Nghe giới từ rồi nhìn xem vật có đúng ở chỗ đó không."
  }$$),
  (3, 'By, for, about, with', $${
    "intro": "Các giới từ này nói cách làm, mục đích, chủ đề, lý do. Chúng ngắn nhưng mang nhiều nghĩa.",
    "cards": [
      {
        "word": "by",
        "note": "bằng cách, bằng phương tiện, bởi",
        "examples": [
          "**by** email",
          "**by** bus",
          "**by** calling us"
        ]
      },
      {
        "word": "with",
        "note": "bằng dụng cụ, cùng với",
        "examples": [
          "cut it **with** a knife",
          "work **with** a team"
        ]
      },
      {
        "word": "for",
        "note": "để, cho, vì",
        "examples": [
          "a gift **for** you",
          "thank you **for** your help"
        ]
      },
      {
        "word": "about, on, regarding, concerning",
        "note": "về",
        "examples": [
          "a book **on** history",
          "a question **regarding** your bill"
        ]
      },
      {
        "word": "as",
        "note": "với vai trò là",
        "examples": [
          "She works **as** a nurse."
        ]
      }
    ],
    "details": [
      {
        "title": "As và like",
        "text": "As: đúng là như vậy. Like: chỉ giống thôi.",
        "examples": [
          "He works **as** a manager. (là quản lý)",
          "He acts **like** a manager. (làm như quản lý)"
        ]
      },
      {
        "title": "By nói mức chênh lệch",
        "text": "Đi với tăng, giảm.",
        "examples": [
          "Sales rose **by** 10 percent."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "by the bus",
        "right": "by bus",
        "why": "Phương tiện sau by không có the."
      },
      {
        "wrong": "She works like a teacher. (cô ấy là giáo viên)",
        "right": "She works as a teacher.",
        "why": "Vai trò thật thì dùng as."
      }
    ],
    "tip": "Cách đi lại, cách gửi, cách trả tiền dùng by và không có the: by train, by mail, by credit card."
  }$$),
  (3, 'According to, due to', $${
    "intro": "Nhiều giới từ gồm hai, ba chữ đi liền nhau, hoặc kết thúc bằng ing. Phía sau chúng vẫn luôn là danh từ hoặc V-ing.",
    "cards": [
      {
        "word": "according to",
        "note": "theo",
        "examples": [
          "**According to** the report, sales are up."
        ]
      },
      {
        "word": "because of, due to, owing to, on account of",
        "note": "vì",
        "examples": [
          "closed **due to** snow"
        ]
      },
      {
        "word": "in spite of, instead of, in addition to",
        "note": "mặc dù, thay vì, ngoài ra",
        "examples": [
          "**Instead of** driving, we walked."
        ]
      },
      {
        "word": "including, following, regarding, excluding",
        "note": "kể cả, sau, về, trừ",
        "examples": [
          "five people, **including** me"
        ]
      },
      {
        "word": "on behalf of, in case of, as of, prior to",
        "note": "thay mặt, trong trường hợp, kể từ, trước",
        "examples": [
          "**on behalf of** the team"
        ]
      }
    ],
    "details": [
      {
        "title": "Cặp giới từ và liên từ",
        "text": "Nghĩa giống, cách dùng khác.",
        "examples": [
          "**because of** the rain / **because** it rained",
          "**in case of** fire / **in case** there is a fire",
          "**prior to** the meeting / **before** we meet"
        ]
      },
      {
        "title": "Giới từ kết thúc bằng ing",
        "text": "Trông như động từ nhưng không phải.",
        "examples": [
          "**Following** the speech, there will be a dinner. (Sau bài phát biểu)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "According the news",
        "right": "According to the news",
        "why": "Thiếu to."
      },
      {
        "wrong": "due to it was raining",
        "right": "because it was raining",
        "why": "Phía sau là câu nên dùng because."
      }
    ],
    "tip": "Phía sau chỗ trống không có động từ thì chọn nhóm này, đừng chọn because, although, if."
  }$$),
  (3, 'The person I met', $${
    "intro": "Who, which, that có thể là tân ngữ của câu phụ: người mà tôi gặp, cuốn sách mà tôi mua. Khi đó sau nó là một chủ ngữ mới.",
    "cards": [
      {
        "word": "người + who, whom, that + S + V",
        "note": "người mà ai đó",
        "examples": [
          "the woman **who(m) I met**"
        ]
      },
      {
        "word": "vật + which, that + S + V",
        "note": "vật mà ai đó",
        "examples": [
          "the report **which she wrote**"
        ]
      },
      {
        "word": "bỏ được who, which, that",
        "note": "khi nó là tân ngữ",
        "examples": [
          "the report **she wrote**"
        ]
      },
      {
        "word": "giới từ + whom, which",
        "note": "giới từ lên trước thì không dùng who, that",
        "examples": [
          "the person **to whom** I spoke"
        ]
      }
    ],
    "details": [
      {
        "title": "Đừng lặp lại tân ngữ",
        "text": "Which đã thay cho it rồi.",
        "examples": [
          "Sai: the book which I bought **it**. Đúng: the book which I bought."
        ]
      },
      {
        "title": "That không đứng sau dấu phẩy hoặc giới từ",
        "text": "Hai chỗ này phải dùng which hoặc whom.",
        "examples": [
          "Our hotel, **which** opened in May, ...",
          "the room **in which** we met"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "the man which I met",
        "right": "the man whom I met",
        "why": "Người thì dùng who hoặc whom."
      },
      {
        "wrong": "the car that I bought it",
        "right": "the car that I bought",
        "why": "Bỏ it vì that đã là tân ngữ."
      }
    ],
    "tip": "Nhìn ngay sau chỗ trống. Là động từ thì who, which làm chủ ngữ. Là chủ ngữ mới (I, we, the company) thì whom, which, that làm tân ngữ."
  }$$),
  (3, 'Whose', $${
    "intro": "Whose nghĩa là “của người đó, của vật đó”. Nó thay cho his, her, their, its và luôn đứng ngay trước một danh từ.",
    "cards": [
      {
        "word": "danh từ + whose + danh từ + V",
        "note": "người mà ... của họ",
        "examples": [
          "a man **whose car** broke down"
        ]
      },
      {
        "word": "dùng cho cả vật",
        "note": "công ty, thành phố, sản phẩm",
        "examples": [
          "a company **whose sales** are growing"
        ]
      },
      {
        "word": "không có the, a phía sau",
        "note": "whose đã thay chỗ đó",
        "examples": [
          "**whose** office, không phải whose the office"
        ]
      }
    ],
    "details": [
      {
        "title": "Whose và who's",
        "text": "Who's là who is hoặc who has.",
        "examples": [
          "the woman **whose** bag was stolen",
          "the woman **who's** speaking"
        ]
      },
      {
        "title": "Phân biệt với which, who",
        "text": "Sau who là động từ, sau whose là danh từ.",
        "examples": [
          "the man **who works** here",
          "the man **whose wife works** here"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "the woman who her son is a doctor",
        "right": "the woman whose son is a doctor",
        "why": "Whose thay cho her."
      },
      {
        "wrong": "a man whose the car",
        "right": "a man whose car",
        "why": "Sau whose không có the."
      }
    ],
    "tip": "Sau chỗ trống là danh từ không có the, a, my thì thử whose. Đọc lại bằng “của”."
  }$$),
  (3, 'Where, when, why', $${
    "intro": "Where, when, why nối một danh từ chỉ nơi, lúc, lý do với một câu đã đủ thành phần.",
    "cards": [
      {
        "word": "nơi + where + câu đủ",
        "note": "nơi mà",
        "examples": [
          "the hotel **where** we stayed"
        ]
      },
      {
        "word": "lúc + when + câu đủ",
        "note": "lúc mà",
        "examples": [
          "the day **when** I started"
        ]
      },
      {
        "word": "the reason + why + câu đủ",
        "note": "lý do tại sao",
        "examples": [
          "the reason **why** he left"
        ]
      },
      {
        "word": "how",
        "note": "cách mà, không đi cùng the way",
        "examples": [
          "Tell me **how** you did it."
        ]
      }
    ],
    "details": [
      {
        "title": "Bằng giới từ + which",
        "text": "Where = in which, at which. When = on which, in which.",
        "examples": [
          "the room **where** we met = the room **in which** we met"
        ]
      },
      {
        "title": "Bẫy lớn nhất",
        "text": "Danh từ chỉ nơi không có nghĩa là luôn dùng where.",
        "examples": [
          "the city **where** I live",
          "the city **which** I visited (visited thiếu tân ngữ)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "the hotel which we stayed",
        "right": "the hotel where we stayed",
        "why": "We stayed đã đủ, nên dùng where hoặc which ... at."
      },
      {
        "wrong": "the way how he works",
        "right": "the way he works",
        "why": "The way và how không đi cùng nhau."
      }
    ],
    "tip": "Câu phía sau thiếu chủ ngữ hoặc tân ngữ thì which. Đủ hết rồi thì where, when."
  }$$),
  (3, 'What or that', $${
    "intro": "What nghĩa là “cái mà”, bên trong đã có danh từ. Vì vậy trước what không có danh từ, sau what câu bị thiếu.",
    "cards": [
      {
        "word": "what + câu thiếu",
        "note": "cái mà, điều mà",
        "examples": [
          "**What** she said is true."
        ]
      },
      {
        "word": "động từ + what + câu thiếu",
        "note": "làm tân ngữ",
        "examples": [
          "I know **what** you need."
        ]
      },
      {
        "word": "danh từ + that, which + câu thiếu",
        "note": "có danh từ phía trước",
        "examples": [
          "the thing **that** you need"
        ]
      },
      {
        "word": "động từ + that + câu đủ",
        "note": "rằng",
        "examples": [
          "I know **that** you need help."
        ]
      }
    ],
    "details": [
      {
        "title": "Bảng chọn",
        "text": "Nhìn hai bên chỗ trống.",
        "examples": [
          "có danh từ + câu thiếu → **that, which**",
          "không danh từ + câu thiếu → **what**",
          "không danh từ + câu đủ → **that**"
        ]
      },
      {
        "title": "What làm chủ ngữ",
        "text": "Cả cụm là một thứ nên động từ số ít.",
        "examples": [
          "**What** we need **is** more time."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The thing what I want",
        "right": "The thing that I want",
        "why": "Có danh từ the thing thì không dùng what."
      },
      {
        "wrong": "I know that you want.",
        "right": "I know what you want.",
        "why": "Want thiếu tân ngữ nên dùng what."
      }
    ],
    "tip": "Hai câu hỏi: trước có danh từ không, sau có thiếu gì không. Không danh từ và câu thiếu thì what."
  }$$),
  (3, 'If ... should, were to', $${
    "intro": "Khi nói về việc ít có khả năng xảy ra trong tương lai, tiếng Anh thêm should hoặc were to vào vế if. Email công ty rất hay dùng để nghe lịch sự.",
    "cards": [
      {
        "word": "If + S + should + V",
        "note": "lỡ như, nếu có",
        "examples": [
          "**If** you **should have** any questions, call us."
        ]
      },
      {
        "word": "Should + S + V",
        "note": "bỏ if, đảo should",
        "examples": [
          "**Should you have** any questions, call us."
        ]
      },
      {
        "word": "If + S + were to + V",
        "note": "giả sử, khó xảy ra",
        "examples": [
          "**If** it **were to close**, we would move."
        ]
      },
      {
        "word": "vế còn lại",
        "note": "should đi với will hoặc câu bảo làm, were to đi với would",
        "examples": [
          "please call",
          "we **will** help"
        ]
      }
    ],
    "details": [
      {
        "title": "Ba kiểu đảo",
        "text": "Bỏ if thì đưa trợ động từ lên đầu.",
        "examples": [
          "**Should** you need help",
          "**Were** I rich",
          "**Had** I known"
        ]
      },
      {
        "title": "Câu cuối thư quen thuộc",
        "text": "Thuộc là làm được ngay.",
        "examples": [
          "**Should you need further information**, please do not hesitate to contact us."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Should you will need help, call me.",
        "right": "Should you need help, call me.",
        "why": "Đã có should thì bỏ will."
      },
      {
        "wrong": "Should she needs a room",
        "right": "Should she need a room",
        "why": "Sau should động từ giữ nguyên."
      }
    ],
    "tip": "Câu bắt đầu bằng Should mà không có dấu hỏi là câu if đã bỏ if. Động từ phía sau giữ nguyên."
  }$$),
  (3, 'If, mixed times', $${
    "intro": "Câu if trộn: nguyên nhân ở quá khứ, kết quả ở bây giờ. Hai vế khác thì nhau nên phải nhìn từ chỉ thời gian.",
    "cards": [
      {
        "word": "If + had V3, would + V + now",
        "note": "nếu trước kia đã ..., bây giờ sẽ",
        "examples": [
          "If I **had saved** money, I **would be** rich **now**."
        ]
      },
      {
        "word": "If + quá khứ đơn, would have + V3",
        "note": "nếu tính vốn vậy, trước kia đã",
        "examples": [
          "If she **were** careful, she **wouldn't have made** that mistake."
        ]
      },
      {
        "word": "dấu hiệu",
        "note": "now, today, still ở vế chính",
        "examples": [
          "... you **would** still be here **today**."
        ]
      }
    ],
    "details": [
      {
        "title": "So ba câu",
        "text": "Cùng một ý, khác thời gian.",
        "examples": [
          "If I had eaten, I **would have felt** better. (hôm qua)",
          "If I had eaten, I **would feel** better **now**. (bây giờ)"
        ]
      },
      {
        "title": "Bỏ if cũng được",
        "text": "Đảo had lên đầu.",
        "examples": [
          "**Had** we left earlier, we **would be** home by now."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "If I had studied law, I would have been a lawyer now.",
        "right": "If I had studied law, I would be a lawyer now.",
        "why": "Có now nên dùng would + V."
      },
      {
        "wrong": "If he took the medicine yesterday, he would be fine now.",
        "right": "If he had taken the medicine yesterday, he would be fine now.",
        "why": "Yesterday nên vế if là had + V3."
      }
    ],
    "tip": "Vế if là had + V3 nhưng cuối câu có now, today thì vế chính là would + V, không phải would have."
  }$$),
  (3, 'I wish', $${
    "intro": "I wish dùng để ước điều trái với thực tế. Cứ lùi một thì so với thời điểm mình ước.",
    "cards": [
      {
        "word": "wish + quá khứ đơn",
        "note": "ước cho bây giờ",
        "examples": [
          "I **wish** I **had** a car. (giờ không có)"
        ]
      },
      {
        "word": "wish + had V3",
        "note": "tiếc chuyện đã qua",
        "examples": [
          "I **wish** I **had studied** harder."
        ]
      },
      {
        "word": "wish + would, could",
        "note": "mong điều sẽ khác",
        "examples": [
          "I **wish** it **would stop** raining."
        ]
      },
      {
        "word": "wish to do, wish you + danh từ",
        "note": "muốn, chúc",
        "examples": [
          "We **wish to thank** you.",
          "I **wish** you luck."
        ]
      }
    ],
    "details": [
      {
        "title": "If only cũng vậy",
        "text": "Mạnh hơn I wish.",
        "examples": [
          "**If only** I **knew** the answer!"
        ]
      },
      {
        "title": "Wish và hope",
        "text": "Hope cho điều có thể xảy ra, dùng thì bình thường.",
        "examples": [
          "I **hope** you **feel** better soon.",
          "I **wish** I **were** taller."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I wish I have more time.",
        "right": "I wish I had more time.",
        "why": "Ước cho bây giờ: lùi về quá khứ đơn."
      },
      {
        "wrong": "I wish I bought it yesterday.",
        "right": "I wish I had bought it yesterday.",
        "why": "Tiếc chuyện hôm qua: had + V3."
      }
    ],
    "tip": "Tìm từ chỉ thời gian: now thì quá khứ đơn, yesterday hoặc last thì had + V3."
  }$$),
  (3, 'A and B, A or B', $${
    "intro": "Khi chủ ngữ có hai phần, từ nối ở giữa quyết định động từ là số ít hay số nhiều.",
    "cards": [
      {
        "word": "A and B, both A and B",
        "note": "số nhiều",
        "examples": [
          "Tom **and** Ann **are** here."
        ]
      },
      {
        "word": "either A or B, neither A nor B, not only A but also B",
        "note": "theo B, phần gần động từ",
        "examples": [
          "Neither the staff nor the **manager is** here."
        ]
      },
      {
        "word": "A as well as B, A together with B, A along with B",
        "note": "theo A, phần đứng đầu",
        "examples": [
          "The **manager**, as well as the staff, **is** here."
        ]
      }
    ],
    "details": [
      {
        "title": "And mà vẫn số ít",
        "text": "Khi hai phần là một thứ hoặc một người.",
        "examples": [
          "**Bread and butter is** cheap.",
          "**The owner and chef is** Mr. Bui. (một người)"
        ]
      },
      {
        "title": "Each, every đứng đầu",
        "text": "Dù có and vẫn số ít.",
        "examples": [
          "**Every** man and woman **has** a seat."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Neither the manager nor the workers was there.",
        "right": "Neither the manager nor the workers were there.",
        "why": "Theo phần gần nhất: workers."
      },
      {
        "wrong": "The teacher, along with her students, are here.",
        "right": "The teacher, along with her students, is here.",
        "why": "Theo phần đầu: the teacher."
      }
    ],
    "tip": "Thấy or, nor, but also: nhìn từ ngay trước động từ. Thấy as well as, with: nhìn từ đầu tiên."
  }$$),
  (3, 'Tenses in two clauses', $${
    "intro": "Khi câu có hai vế, thì của vế phụ thường phải hợp với vế chính. Vế chính ở quá khứ thì vế phụ lùi lại một bước.",
    "cards": [
      {
        "word": "chính hiện tại + phụ thì nào cũng được",
        "note": "tùy nghĩa",
        "examples": [
          "He **says** he **will** come.",
          "He **says** he **came**."
        ]
      },
      {
        "word": "chính quá khứ + phụ quá khứ",
        "note": "cùng lúc",
        "examples": [
          "She **said** she **was** tired."
        ]
      },
      {
        "word": "chính quá khứ + phụ had V3",
        "note": "việc trước đó",
        "examples": [
          "He **said** he **had lost** it."
        ]
      },
      {
        "word": "chính quá khứ + phụ would",
        "note": "việc sau đó",
        "examples": [
          "They **promised** they **would** call."
        ]
      }
    ],
    "details": [
      {
        "title": "Ngoại lệ",
        "text": "Sự thật luôn đúng và thói quen thì vẫn giữ hiện tại.",
        "examples": [
          "The guide said that the sun **rises** at five here.",
          "We learned that water **boils** at 100 degrees."
        ]
      },
      {
        "title": "Bảng lùi thì",
        "text": "Dùng khi kể lại lời người khác.",
        "examples": [
          "is → **was**",
          "will → **would**",
          "can → **could**",
          "have done → **had done**",
          "did → **had done**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "He said he will come.",
        "right": "He said he would come.",
        "why": "Said là quá khứ nên will thành would."
      },
      {
        "wrong": "She thought it is free.",
        "right": "She thought it was free.",
        "why": "Thought là quá khứ nên is thành was."
      }
    ],
    "tip": "Nhìn động từ của vế chính trước. Là said, thought, knew thì loại ngay will và hiện tại đơn ở vế phụ."
  }$$),
  (6, 'Read the picture', $${
    "intro": "Part 1 có 6 tranh. Mỗi tranh bạn nghe 4 câu A, B, C, D, không có chữ để đọc, và chọn câu tả đúng nhất. Nhìn kỹ tranh trước khi máy đọc là đã làm được nửa bài.",
    "cards": [
      {
        "word": "một người",
        "note": "nhìn: đang làm gì, tay cầm gì, mặc gì, ở đâu",
        "examples": [
          "She is **typing** on a keyboard.",
          "He is **wearing** a helmet."
        ]
      },
      {
        "word": "nhiều người",
        "note": "nhìn việc chung trước, rồi điểm khác nhau của từng người",
        "examples": [
          "They are **sitting** around a table.",
          "One of the men is **pointing** at a map."
        ]
      },
      {
        "word": "đồ vật, phong cảnh",
        "note": "nhìn: vật gì, nằm ở đâu, đang ở tình trạng nào",
        "examples": [
          "Some boxes **have been stacked** by the door.",
          "A bicycle **is parked** near the wall."
        ]
      },
      {
        "word": "từ chỉ vị trí",
        "note": "on, under, next to, in front of, behind, along",
        "examples": [
          "The chairs are **next to** the window.",
          "Trees grow **along** the road."
        ]
      }
    ],
    "details": [
      {
        "title": "Ba bước cho mỗi tranh",
        "text": "Bước 1: có người hay không. Bước 2: hành động hoặc vị trí rõ nhất là gì. Bước 3: nghe từng câu và loại ngay câu có người, vật hoặc hành động không có trong tranh.",
        "examples": [
          "Tranh một người đọc sách: **reading**, **book**, **sitting**.",
          "Tranh bàn trống: **table**, **chairs**, **empty**."
        ]
      },
      {
        "title": "Chỉ chọn điều nhìn thấy",
        "text": "Câu đúng luôn là điều nhìn thấy được. Câu đoán về nghề nghiệp, lý do hoặc việc sắp làm thường là câu sai.",
        "examples": [
          "Nhìn thấy: She is **holding** a cup.",
          "Chỉ là đoán: She is **waiting for** her manager."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn câu có từ mình nhận ra đầu tiên.",
        "right": "Nghe hết 4 câu rồi mới chọn.",
        "why": "Câu sai hay dùng đúng tên đồ vật trong tranh nhưng sai hành động."
      },
      {
        "wrong": "Bỏ qua hậu cảnh.",
        "right": "Liếc cả phía sau và hai bên tranh.",
        "why": "Nhiều câu đúng tả cái cây, cái ghế hoặc tòa nhà ở phía sau."
      }
    ],
    "tip": "Trước khi nghe, nói thầm trong đầu 2 hoặc 3 từ tiếng Anh về tranh: người, việc, vật. Nghe thấy các từ đó là có hướng chọn ngay."
  }$$),
  (6, 'Verbs for pictures', $${
    "intro": "Từ quyết định đáp án Part 1 thường là động từ. Danh từ trong cả 4 câu có thể đều đúng, chỉ có một hành động đúng.",
    "cards": [
      {
        "word": "hold, carry",
        "note": "cầm, giữ; mang đi",
        "examples": [
          "He is **holding** a pen.",
          "She is **carrying** a box."
        ]
      },
      {
        "word": "look at, examine, point at",
        "note": "nhìn, xem kỹ, chỉ vào",
        "examples": [
          "They are **examining** a document.",
          "He is **pointing at** a screen."
        ]
      },
      {
        "word": "lean, bend, reach",
        "note": "dựa, cúi, với tay",
        "examples": [
          "A man is **leaning against** the wall.",
          "She is **reaching for** a book."
        ]
      },
      {
        "word": "arrange, stack, load",
        "note": "xếp ngay ngắn, chất chồng, chất lên xe",
        "examples": [
          "Workers are **loading** a truck.",
          "Chairs are **stacked** in the corner."
        ]
      },
      {
        "word": "line up, face, cross",
        "note": "xếp hàng, quay mặt về, băng qua",
        "examples": [
          "People are **lined up** at the counter.",
          "Pedestrians are **crossing** the street."
        ]
      }
    ],
    "details": [
      {
        "title": "Wear khác put on",
        "text": "Is wearing là đã mặc hoặc đội sẵn. Is putting on là đang làm động tác mặc vào. Trong tranh gần như luôn là wearing.",
        "examples": [
          "She is **wearing** glasses. (đeo sẵn)",
          "She is **putting on** glasses. (đang đeo lên)"
        ]
      },
      {
        "title": "Từ rộng thay cho từ hẹp",
        "text": "Câu đúng hay gọi vật bằng tên chung: thay car bằng vehicle, thay guitar bằng instrument, thay desk bằng furniture.",
        "examples": [
          "Tranh có ô tô: Some **vehicles** are parked.",
          "Tranh đàn guitar: He is playing an **instrument**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Thấy áo khoác, nghe “putting on a coat”, chọn luôn.",
        "right": "Hỏi: đang mặc vào, hay đã mặc rồi?",
        "why": "Đã mặc rồi phải là wearing."
      },
      {
        "wrong": "Nghe “working” thì nghĩ chỉ là làm việc văn phòng.",
        "right": "Working dùng cho mọi loại việc, cả sửa xe và làm vườn.",
        "why": "He is working on a car nghĩa là đang sửa xe."
      }
    ],
    "tip": "Học động từ theo cặp với đồ vật: pour coffee, sweep the floor, water the plants. Khi nghe sẽ nhận ra cả cụm."
  }$$),
  (6, 'Doing or done', $${
    "intro": "Có ba mẫu câu rất hay gặp trong Part 1. Phân biệt được “đang được làm” với “đã làm xong” là tránh được bẫy lớn nhất của tranh đồ vật.",
    "cards": [
      {
        "word": "is, are + V-ing",
        "note": "người đang làm",
        "examples": [
          "A man **is painting** the fence."
        ]
      },
      {
        "word": "is, are being + V3",
        "note": "vật đang được ai đó làm, trong tranh phải có người làm",
        "examples": [
          "The fence **is being painted**."
        ]
      },
      {
        "word": "has, have been + V3",
        "note": "việc đã xong, giờ nhìn thấy kết quả",
        "examples": [
          "The table **has been set** for dinner."
        ]
      },
      {
        "word": "is, are + V3",
        "note": "tình trạng bây giờ",
        "examples": [
          "The lights **are turned** on.",
          "The shop **is closed**."
        ]
      }
    ],
    "details": [
      {
        "title": "Nghe ra tiếng being",
        "text": "Being đọc là /biːɪŋ/, nghe dài hơn. Been đọc ngắn: /bɪn/ hoặc /biːn/. Chỉ một âm khác nhau mà nghĩa đổi hẳn.",
        "examples": [
          "The boxes are **being** moved. (có người đang chuyển)",
          "The boxes have **been** moved. (đã chuyển xong)"
        ]
      },
      {
        "title": "Vài ngoại lệ của being",
        "text": "Being displayed vẫn đúng khi không có người, vì hàng đang được trưng bày.",
        "examples": [
          "Shoes **are being displayed** in the window.",
          "Some paintings **are on display**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Tranh bàn đã dọn sẵn, chọn “The table is being set”.",
        "right": "The table has been set.",
        "why": "Không ai đang dọn, chỉ có kết quả."
      },
      {
        "wrong": "Nghe “is being repaired” chỉ nhìn cái xe.",
        "right": "Tìm người đang sửa trong tranh.",
        "why": "Không có người sửa thì câu này sai."
      }
    ],
    "tip": "Tranh không có người mà nghe thấy “being” thì gần như chắc chắn là câu sai."
  }$$),
  (6, 'Traps in pictures', $${
    "intro": "Câu sai trong Part 1 không ngẫu nhiên. Chúng chỉ có vài kiểu, và nhớ được kiểu bẫy thì loại rất nhanh.",
    "cards": [
      {
        "word": "đúng vật, sai hành động",
        "note": "nghe đúng tên đồ vật nhưng việc làm không đúng",
        "examples": [
          "Tranh: cầm sách. Câu sai: He is **buying** a book."
        ]
      },
      {
        "word": "đúng hành động, sai vật",
        "note": "việc đúng nhưng vật khác",
        "examples": [
          "Tranh: rửa xe. Câu sai: She is washing the **dishes**."
        ]
      },
      {
        "word": "vật không có trong tranh",
        "note": "loại ngay",
        "examples": [
          "Câu sai: There is a **vase** on the desk."
        ]
      },
      {
        "word": "sai vị trí",
        "note": "vật đúng, chỗ sai",
        "examples": [
          "Tranh: mèo dưới bàn. Câu sai: A cat is **on** the table."
        ]
      },
      {
        "word": "từ nghe giống nhau",
        "note": "walking và working, copy và coffee",
        "examples": [
          "Tranh: uống coffee. Câu sai: He is making **copies**."
        ]
      }
    ],
    "details": [
      {
        "title": "Bẫy tất cả và một người",
        "text": "Tranh nhiều người, câu nói they nghĩa là tất cả cùng làm. Chỉ một người làm thì câu đó sai.",
        "examples": [
          "**They are** all standing. (mọi người đều phải đứng)",
          "**One of them is** standing. (chỉ một người)"
        ]
      },
      {
        "title": "Khi nghe không kịp",
        "text": "Bỏ câu đó và nhìn sang tranh sau. Tiếc một câu sẽ mất luôn câu kế tiếp.",
        "examples": [
          "Chọn nhanh A, B, C hoặc D rồi **đi tiếp**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn câu dài và khó nhất.",
        "right": "Chọn câu tả đúng tranh, dù rất đơn giản.",
        "why": "Độ dài không nói lên câu đúng."
      },
      {
        "wrong": "Bỏ trống khi không nghe được.",
        "right": "Luôn tô một đáp án.",
        "why": "TOEIC không trừ điểm câu sai."
      }
    ],
    "tip": "Mỗi câu nghe xong, tự nói: đúng, sai hoặc chưa chắc. Cuối cùng chọn câu “đúng”, không có thì chọn câu “chưa chắc”."
  }$$),
  (6, 'Wh- questions', $${
    "intro": "Part 2 có 25 câu. Bạn nghe một câu hỏi và 3 câu trả lời, không có gì để đọc. Câu hỏi bắt đầu bằng từ để hỏi rất nhiều, và chỉ cần nghe đúng từ đầu tiên.",
    "cards": [
      {
        "word": "Who",
        "note": "hỏi người: tên, chức vụ, phòng ban",
        "examples": [
          "**Who** is leading the meeting? – **Ms. Park**, I think."
        ]
      },
      {
        "word": "When",
        "note": "hỏi lúc nào",
        "examples": [
          "**When** does the store open? – **At ten** on Sundays."
        ]
      },
      {
        "word": "Where",
        "note": "hỏi ở đâu",
        "examples": [
          "**Where** should I put this? – **On my desk**, please."
        ]
      },
      {
        "word": "Why",
        "note": "hỏi vì sao",
        "examples": [
          "**Why** is the office closed? – **It's a holiday**."
        ]
      },
      {
        "word": "What, Which",
        "note": "hỏi cái gì, cái nào",
        "examples": [
          "**Which** printer is broken? – **The one** by the door."
        ]
      },
      {
        "word": "How",
        "note": "thế nào, bao nhiêu, bao lâu",
        "examples": [
          "**How long** is the flight? – **About two hours**."
        ]
      }
    ],
    "details": [
      {
        "title": "Câu hỏi Wh- không trả lời Yes hoặc No",
        "text": "Câu bắt đầu bằng Yes, No, Sure hoặc Of course là sai ngay với câu hỏi có từ để hỏi.",
        "examples": [
          "When will it arrive? – Yes, it will. (sai)",
          "When will it arrive? – **Tomorrow morning**."
        ]
      },
      {
        "title": "How có nhiều loại",
        "text": "Nghe cả từ đi sau how: how many hỏi số lượng, how much hỏi giá, how often hỏi mấy lần, how far hỏi bao xa, how about là gợi ý.",
        "examples": [
          "**How often** do you travel? – **Twice a month**.",
          "**How about** lunch? – **Sounds good**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe when thành where.",
        "right": "Where kết thúc bằng âm r nhẹ, when kết thúc bằng n.",
        "why": "Đây là cặp TOEIC hay gài nhất, câu sai sẽ trả lời đúng cho từ kia."
      },
      {
        "wrong": "Why lúc nào cũng phải trả lời bằng because.",
        "right": "Câu trả lời thường bỏ because.",
        "why": "Why are you late? – The traffic was terrible."
      }
    ],
    "tip": "Nghe xong từ đầu tiên, nhắc thầm nó trong lúc nghe 3 câu trả lời: “where, where, where”."
  }$$),
  (6, 'Yes/no and tag questions', $${
    "intro": "Câu hỏi bắt đầu bằng do, is, have, can, will là câu hỏi có hoặc không. Câu hỏi đuôi như “..., isn't it?” cũng trả lời y như vậy.",
    "cards": [
      {
        "word": "Do, Does, Did",
        "note": "hỏi việc làm",
        "examples": [
          "**Did** you send the email? – **Yes**, this morning."
        ]
      },
      {
        "word": "Is, Are, Was",
        "note": "hỏi tình trạng, đang làm",
        "examples": [
          "**Is** the manager in? – **No**, she's at lunch."
        ]
      },
      {
        "word": "Have, Has",
        "note": "hỏi đã làm chưa",
        "examples": [
          "**Have** you met Mr. Cho? – **Not yet**."
        ]
      },
      {
        "word": "câu hỏi đuôi",
        "note": "nói một điều rồi hỏi lại cho chắc",
        "examples": [
          "The bus stops here, **doesn't it**? – **Yes**, every ten minutes."
        ]
      },
      {
        "word": "Don't, Isn't, Haven't",
        "note": "hỏi phủ định, trả lời như câu hỏi thường",
        "examples": [
          "**Isn't** the bank closed? – **No**, it's open until five."
        ]
      }
    ],
    "details": [
      {
        "title": "Trả lời không cần Yes hoặc No",
        "text": "Khoảng nửa số câu trả lời đúng bỏ hẳn Yes, No và nói thẳng thông tin.",
        "examples": [
          "Do you have this in blue? – **Let me check**.",
          "Is there a pharmacy nearby? – **There's one on Main Street**."
        ]
      },
      {
        "title": "Yes nhưng vế sau sai",
        "text": "Câu trả lời sai hay mở đầu bằng Yes rồi nói sang chuyện khác. Phải nghe cả vế sau.",
        "examples": [
          "Did you call the client? – Sai: Yes, **it's a big company**.",
          "Đúng: Yes, **an hour ago**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Don't you like it? – “Yes” nghĩa là đúng, tôi không thích.",
        "right": "“Yes” nghĩa là tôi thích.",
        "why": "Tiếng Anh trả lời theo sự việc, khác tiếng Việt."
      },
      {
        "wrong": "Nghe câu hỏi đuôi và chỉ chú ý phần đuôi.",
        "right": "Nghe phần trước dấu phẩy.",
        "why": "Nội dung cần hỏi nằm hết ở phần trước."
      }
    ],
    "tip": "Bỏ qua phần not trong câu hỏi. Điều đó đúng thì Yes, sai thì No."
  }$$),
  (6, 'A or B questions', $${
    "intro": "Câu hỏi lựa chọn có chữ or ở giữa: cái này hay cái kia. Câu trả lời thường chọn một, chọn cả hai, hoặc không chọn cái nào.",
    "cards": [
      {
        "word": "chọn một",
        "note": "nói lại một trong hai bằng từ khác",
        "examples": [
          "Tea **or** coffee? – **Coffee**, please."
        ]
      },
      {
        "word": "cái nào cũng được",
        "note": "either, whichever, it doesn't matter",
        "examples": [
          "Friday or Saturday? – **Either** is fine."
        ]
      },
      {
        "word": "cả hai",
        "note": "both",
        "examples": [
          "Fax or email? – **Both**, please."
        ]
      },
      {
        "word": "không cái nào",
        "note": "neither",
        "examples": [
          "The red one or the blue one? – **Neither**, thanks."
        ]
      },
      {
        "word": "cái thứ ba",
        "note": "đưa ra lựa chọn mới",
        "examples": [
          "Bus or train? – **Actually, I'll drive**."
        ]
      }
    ],
    "details": [
      {
        "title": "Không trả lời Yes hoặc No",
        "text": "Người hỏi muốn biết cái nào, nên Yes, No thường sai. Riêng or trong lời mời như “tea or anything” thì vẫn trả lời được.",
        "examples": [
          "Will you pay now or later? – **Now, if possible**."
        ]
      },
      {
        "title": "Hai câu ghép bằng or",
        "text": "Đôi khi hai vế đều là câu đầy đủ. Hãy tóm mỗi vế còn một từ.",
        "examples": [
          "Should we **meet here**, or do you want to **go out**? – **Let's go out**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn câu lặp lại đúng một từ trong câu hỏi.",
        "right": "Kiểm tra câu đó có thật sự chọn không.",
        "why": "Câu sai rất hay lặp lại từ đã nghe."
      },
      {
        "wrong": "Nghe either là nghĩ đến “hoặc”.",
        "right": "Either is fine nghĩa là cái nào cũng được.",
        "why": "Đây là một trong các câu trả lời đúng hay gặp nhất."
      }
    ],
    "tip": "Nghe thấy or thì nhớ hai lựa chọn, đừng nhớ cả câu."
  }$$),
  (6, 'Statements', $${
    "intro": "Không phải câu nào trong Part 2 cũng là câu hỏi. Có câu chỉ kể một chuyện, và bạn chọn lời đáp hợp lý nhất. Đây là dạng khó vì không có từ để hỏi.",
    "cards": [
      {
        "word": "nói một vấn đề",
        "note": "đáp: đưa cách giải quyết",
        "examples": [
          "The printer isn't working. – **I'll call the technician**."
        ]
      },
      {
        "word": "báo tin",
        "note": "đáp: khen, ngạc nhiên hoặc hỏi thêm",
        "examples": [
          "I got the job! – **Congratulations!**"
        ]
      },
      {
        "word": "nêu ý kiến",
        "note": "đáp: đồng ý hoặc không",
        "examples": [
          "This room is too small. – **Let's use the one upstairs**."
        ]
      },
      {
        "word": "nhờ, nhắc",
        "note": "đáp: nhận lời",
        "examples": [
          "Please lock the door when you leave. – **I'll make sure to**."
        ]
      }
    ],
    "details": [
      {
        "title": "Lời đáp hay là một câu hỏi",
        "text": "Đáp lại bằng câu hỏi rất tự nhiên và hay là đáp án đúng.",
        "examples": [
          "I can't find my keys. – **Did you check your bag?**",
          "The client canceled. – **Really? Why?**"
        ]
      },
      {
        "title": "Loại câu lạc đề",
        "text": "Câu sai hay lấy một từ trong câu nói rồi kể chuyện khác. Hãy hỏi: hai câu này có phải một cuộc nói chuyện không?",
        "examples": [
          "The train is late. – Sai: **I trained** him last week."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Tìm từ để hỏi trong một câu kể.",
        "right": "Nghe cả câu và tìm ý chính.",
        "why": "Câu kể không có who, when, where để dựa vào."
      },
      {
        "wrong": "Chọn câu có Yes vì thấy an toàn.",
        "right": "Yes vẫn đúng được, nhưng vế sau phải hợp.",
        "why": "Đồng ý với một ý kiến có thể bắt đầu bằng Yes hoặc I agree."
      }
    ],
    "tip": "Nghe xong, tự hỏi: “Người này muốn mình làm gì?”. Câu trả lời đúng thường giúp, đồng ý hoặc hỏi lại."
  }$$),
  (6, 'Offers and requests', $${
    "intro": "Có câu nghe như câu hỏi nhưng thật ra là lời nhờ, lời mời hoặc lời đề nghị. Câu trả lời đúng là nhận lời hoặc từ chối lịch sự.",
    "cards": [
      {
        "word": "Could you, Can you, Would you",
        "note": "nhờ bạn làm",
        "examples": [
          "**Could you** open the window? – **Sure**, no problem."
        ]
      },
      {
        "word": "Would you like, Do you want",
        "note": "mời",
        "examples": [
          "**Would you like** some coffee? – **Yes, please**."
        ]
      },
      {
        "word": "Can I, Shall I, Let me",
        "note": "đề nghị giúp",
        "examples": [
          "**Shall I** carry that? – **Thanks**, that would help."
        ]
      },
      {
        "word": "Why don't we, Let's, How about",
        "note": "rủ, gợi ý",
        "examples": [
          "**Why don't we** take a break? – **Good idea**."
        ]
      },
      {
        "word": "Do you mind, Would you mind + V-ing",
        "note": "có phiền không",
        "examples": [
          "**Would you mind** waiting? – **Not at all**."
        ]
      }
    ],
    "details": [
      {
        "title": "Từ chối thường không nói No",
        "text": "Người bản ngữ nói sorry hoặc I'm afraid rồi đưa lý do.",
        "examples": [
          "Can you join us for lunch? – **I'm afraid I have a meeting**.",
          "Could you help me? – **Sorry, I'm on my way out**."
        ]
      },
      {
        "title": "Mind thì ngược lại",
        "text": "Do you mind hỏi “bạn có phiền không”. Không phiền nghĩa là đồng ý: Not at all, Of course not.",
        "examples": [
          "Do you mind if I sit here? – **Of course not**. (mời ngồi)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Why don't we eat out? – Because...",
        "right": "Why don't we eat out? – Sounds great.",
        "why": "Why don't we là lời rủ, không hỏi lý do."
      },
      {
        "wrong": "Would you mind helping me? – Yes = đồng ý.",
        "right": "Not at all = đồng ý.",
        "why": "Yes nghĩa là có phiền."
      }
    ],
    "tip": "Nghe thấy “Could you”, “Why don't we” là nghĩ ngay đến sure, no problem, good idea, I'd love to, sorry."
  }$$),
  (6, 'Indirect answers', $${
    "intro": "Khi hỏi “Cuộc họp lúc mấy giờ?”, người ta có thể đáp “Bạn xem email chưa?”. Không có giờ nào cả, nhưng đó vẫn là câu trả lời hợp lý. TOEIC mới rất thích kiểu này.",
    "cards": [
      {
        "word": "không biết",
        "note": "nói mình không rõ",
        "examples": [
          "Who won the contract? – **I haven't heard yet**."
        ]
      },
      {
        "word": "hỏi người khác",
        "note": "chỉ sang người biết",
        "examples": [
          "Where are the forms? – **Ask Jenny at the front desk**."
        ]
      },
      {
        "word": "hỏi lại",
        "note": "cần thêm thông tin",
        "examples": [
          "Can I take Friday off? – **Is it for something urgent?**"
        ]
      },
      {
        "word": "báo chuyện đã đổi",
        "note": "câu hỏi không còn đúng",
        "examples": [
          "When does the workshop start? – **It's been canceled**."
        ]
      },
      {
        "word": "đưa lý do thay câu trả lời",
        "note": "người nghe tự hiểu",
        "examples": [
          "Are you coming to the party? – **I have to work late**."
        ]
      }
    ],
    "details": [
      {
        "title": "Các câu “tôi không biết” nên thuộc",
        "text": "Những câu này đúng với gần như mọi câu hỏi, nên gặp là để ý ngay.",
        "examples": [
          "**I'm not sure.**",
          "**It hasn't been decided yet.**",
          "**Let me check.**",
          "**It depends on the price.**"
        ]
      },
      {
        "title": "Tự nối hai câu",
        "text": "Tưởng tượng lý do giữa câu hỏi và câu đáp. Nối được thì đúng.",
        "examples": [
          "Do you want dessert? – **I'm on a diet**. (nên không ăn)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Loại câu trả lời vì không thấy giờ, không thấy tên.",
        "right": "Hỏi xem câu đó có hợp trong cuộc nói chuyện không.",
        "why": "Câu gián tiếp hay là đáp án của các câu khó."
      },
      {
        "wrong": "Chọn ngay câu có từ giống câu hỏi.",
        "right": "Nghi ngờ câu lặp từ.",
        "why": "Câu gián tiếp thường không lặp từ nào."
      }
    ],
    "tip": "Không có câu nào trả lời thẳng thì tìm câu kiểu “tôi không biết”, “hỏi người khác” hoặc “đã đổi rồi”."
  }$$),
  (6, 'Words that sound the same', $${
    "intro": "Bẫy lâu đời nhất của Part 2 là dùng từ nghe giống từ trong câu hỏi. Người nghe được có một từ sẽ bám vào nó và chọn sai.",
    "cards": [
      {
        "word": "từ đồng âm",
        "note": "đọc y như nhau, nghĩa khác",
        "examples": [
          "**their** và **there**",
          "**meet** và **meat**",
          "**weather** và **whether**"
        ]
      },
      {
        "word": "từ gần giống",
        "note": "khác một âm",
        "examples": [
          "**copy** và **coffee**",
          "**walk** và **work**",
          "**train** và **rain**"
        ]
      },
      {
        "word": "một từ nhiều nghĩa",
        "note": "cùng một từ, chuyện khác",
        "examples": [
          "**book** a table (đặt bàn) và read a **book**",
          "turn **left** và she **left**"
        ]
      },
      {
        "word": "từ cùng chủ đề",
        "note": "không giống âm nhưng cùng chuyện",
        "examples": [
          "Hỏi **doctor**, câu sai có **medicine**"
        ]
      }
    ],
    "details": [
      {
        "title": "Vì sao bẫy này hiệu quả",
        "text": "Khi nghe không kịp, não bám vào âm quen. Tập nghe cụm và ý chính sẽ không bị kéo theo một từ.",
        "examples": [
          "Did you **book** the flight? – Sai: It's a good **book**.",
          "Đúng: **Yes, for Monday**."
        ]
      },
      {
        "title": "Không phải lúc nào lặp từ cũng sai",
        "text": "Câu đúng vẫn lặp từ được khi trả lời đúng ý. Vì vậy chỉ nghi ngờ, đừng loại ngay.",
        "examples": [
          "Is this **seat** taken? – No, the **seat** is free."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn câu có “coffee” vì câu hỏi có “copy”.",
        "right": "Hai từ khác nhau: /ˈkɒpi/ và /ˈkɒfi/.",
        "why": "Một âm khác là khác nghĩa hoàn toàn."
      },
      {
        "wrong": "Nghe “left” là nghĩ đến bên trái.",
        "right": "Left còn là quá khứ của leave: đã rời đi.",
        "why": "He left an hour ago nghĩa là anh ấy đi một tiếng trước."
      }
    ],
    "tip": "Nghe thấy từ lặp lại y hệt hoặc na ná, hãy nghi ngờ trước, rồi kiểm tra nghĩa cả câu."
  }$$),
  (6, 'Read the questions first', $${
    "intro": "Part 3 có 13 đoạn hội thoại, mỗi đoạn 3 câu hỏi in sẵn. Người điểm cao không giỏi nghe hơn quá nhiều, họ biết trước mình cần nghe cái gì.",
    "cards": [
      {
        "word": "đọc 3 câu hỏi trước",
        "note": "trong lúc máy đọc phần hướng dẫn hoặc đọc câu hỏi cũ",
        "examples": [
          "**What** does the **man** want? (nghe lời người nam)"
        ]
      },
      {
        "word": "gạch từ khóa bằng mắt",
        "note": "tên, giờ, ai nói, từ để hỏi",
        "examples": [
          "What will the **woman** do **next**?"
        ]
      },
      {
        "word": "liếc 4 lựa chọn",
        "note": "nếu ngắn thì đọc luôn",
        "examples": [
          "Tuesday, Wednesday, Thursday, Friday: chuẩn bị nghe **ngày**"
        ]
      },
      {
        "word": "câu hỏi theo thứ tự",
        "note": "câu 1 ở đầu đoạn, câu 3 ở cuối đoạn",
        "examples": [
          "Câu cuối hay là **do next**"
        ]
      }
    ],
    "details": [
      {
        "title": "Nhịp làm bài",
        "text": "Nghe đoạn thứ nhất và chọn ngay trong lúc nghe. Khi máy đọc lại câu hỏi thì đã sang đọc 3 câu của đoạn sau. Mỗi đoạn bạn luôn đi trước máy một bước.",
        "examples": [
          "**Nghe** đoạn 1, **chọn** luôn, **đọc trước** câu hỏi đoạn 2."
        ]
      },
      {
        "title": "Biến câu hỏi thành một từ",
        "text": "Nhớ cả câu rất nặng. Hãy rút mỗi câu còn một từ.",
        "examples": [
          "Where do the speakers most likely work? → **chỗ làm**",
          "Why is the man calling? → **lý do gọi**",
          "What will the woman send? → **gửi gì**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Ngồi nghe máy đọc câu hỏi.",
        "right": "Dùng thời gian đó đọc trước đoạn sau.",
        "why": "Mỗi đoạn có gần 30 giây trống, đó là thời gian quý nhất của Part 3."
      },
      {
        "wrong": "Bỏ lỡ một câu rồi cứ nghĩ mãi.",
        "right": "Tô đại một câu và đọc đoạn sau.",
        "why": "Tiếc một câu có thể mất thêm ba câu."
      }
    ],
    "tip": "Đọc câu hỏi thôi, lựa chọn chỉ lướt. Nếu chỉ kịp đọc 3 câu hỏi thì vẫn đủ để nghe đúng chỗ."
  }$$),
  (6, 'Who, where, why', $${
    "intro": "Ba câu hỏi hay gặp nhất ở đầu đoạn: họ là ai, đang ở đâu, và gọi để làm gì. Đáp án nằm trong một, hai câu đầu tiên.",
    "cards": [
      {
        "word": "Who is the man?",
        "note": "nghe nghề nghiệp, công việc",
        "examples": [
          "I'm calling from **the front desk**. → a hotel clerk"
        ]
      },
      {
        "word": "Where are the speakers?",
        "note": "nghe từ chỉ nơi",
        "examples": [
          "Your **table** is ready. → at a restaurant"
        ]
      },
      {
        "word": "Why is the woman calling?",
        "note": "nghe câu “I'm calling to...”",
        "examples": [
          "**I'm calling to** change my appointment. → to reschedule"
        ]
      },
      {
        "word": "What are they discussing?",
        "note": "chủ đề chính của cả đoạn",
        "examples": [
          "Have you seen **the new office plan**? → an office move"
        ]
      }
    ],
    "details": [
      {
        "title": "Gom từ theo nơi",
        "text": "Ít khi người nói tự gọi tên nơi mình đứng. Bạn đoán từ hai, ba từ cùng chủ đề.",
        "examples": [
          "**boarding pass, gate, delayed** → airport",
          "**prescription, medicine** → pharmacy",
          "**check in, room key** → hotel"
        ]
      },
      {
        "title": "Cụm báo mục đích",
        "text": "Nghe thấy các cụm này là câu trả lời đến ngay sau.",
        "examples": [
          "**I'm calling about** my order.",
          "**I'd like to** make a reservation.",
          "**I was wondering if** you could help me."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe “hospital” là chọn bệnh viện.",
        "right": "Kiểm tra họ đang ở đó, hay chỉ nhắc đến.",
        "why": "Có thể một tài xế đang chở khách đến bệnh viện."
      },
      {
        "wrong": "Trả lời nhầm người nam thành người nữ.",
        "right": "Đọc kỹ man hay woman trong câu hỏi.",
        "why": "Lựa chọn sai thường đúng với người còn lại."
      }
    ],
    "tip": "Hai câu đầu tiên của đoạn trả lời câu hỏi về nơi, người và chủ đề. Đừng để lỡ đoạn mở đầu."
  }$$),
  (6, 'Problems and details', $${
    "intro": "Giữa đoạn hội thoại thường có một rắc rối: hàng trễ, máy hỏng, hết phòng. TOEIC hỏi rắc rối là gì và các chi tiết như giờ, giá, số lượng.",
    "cards": [
      {
        "word": "What is the problem?",
        "note": "nghe sau but, unfortunately, I'm afraid",
        "examples": [
          "**Unfortunately**, the item is out of stock."
        ]
      },
      {
        "word": "What is the man concerned about?",
        "note": "nghe worried, concerned, not sure",
        "examples": [
          "I'm **worried** the room is too small."
        ]
      },
      {
        "word": "When, How much, How many",
        "note": "nghe con số, và số nào là số cuối cùng",
        "examples": [
          "It was fifty dollars, but now it's **forty**."
        ]
      },
      {
        "word": "What does the woman ask for?",
        "note": "nghe could you, I need, please",
        "examples": [
          "**Could you** send me the invoice?"
        ]
      }
    ],
    "details": [
      {
        "title": "Các rắc rối hay gặp",
        "text": "Biết trước danh sách này thì nghe rất nhanh.",
        "examples": [
          "hàng **hết** (out of stock)",
          "giao **trễ** (delayed)",
          "máy **hỏng** (not working)",
          "**trùng lịch** (schedule conflict)",
          "tính tiền **sai** (billing error)"
        ]
      },
      {
        "title": "Cẩn thận với hai con số",
        "text": "Đoạn hội thoại hay nói hai giờ hoặc hai giá, và chỉ một số đúng với câu hỏi.",
        "examples": [
          "The meeting was at two, **but it's been moved to three**. → bây giờ là **three**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn con số nghe được đầu tiên.",
        "right": "Đợi hết câu xem có but hoặc instead không.",
        "why": "Số đầu hay là số cũ."
      },
      {
        "wrong": "Chọn từ y hệt trong đoạn.",
        "right": "Tìm lựa chọn cùng ý với từ khác.",
        "why": "The copier is broken thường thành “Some equipment is not working”."
      }
    ],
    "tip": "Nghe thấy but, however, actually thì tập trung ngay. Thông tin quan trọng luôn ở phía sau."
  }$$),
  (6, 'What happens next', $${
    "intro": "Câu cuối của mỗi đoạn rất hay hỏi: ai sẽ làm gì tiếp theo, hoặc ai được đề nghị làm gì. Đáp án nằm ở hai câu cuối.",
    "cards": [
      {
        "word": "What will the woman do next?",
        "note": "nghe I'll, let me, I'm going to",
        "examples": [
          "**I'll** call the manager now. → make a phone call"
        ]
      },
      {
        "word": "What does the man suggest?",
        "note": "nghe why don't you, you should, how about",
        "examples": [
          "**Why don't you** try our website? → visit a website"
        ]
      },
      {
        "word": "What does the woman offer to do?",
        "note": "nghe I can, let me, would you like me to",
        "examples": [
          "**I can** drive you there. → give a ride"
        ]
      },
      {
        "word": "What is the man asked to do?",
        "note": "nghe could you, please, you'll need to",
        "examples": [
          "**Please** fill out this form. → complete a form"
        ]
      }
    ],
    "details": [
      {
        "title": "Ai nói và ai làm",
        "text": "Câu hỏi về việc nam sẽ làm có thể nằm trong lời của nữ: nữ nhờ, nam đồng ý.",
        "examples": [
          "Nữ: **Could you email me the list?** Nam: Sure. → Nam sẽ **send a list**."
        ]
      },
      {
        "title": "Lựa chọn viết lại bằng từ khác",
        "text": "Lựa chọn thường ngắn và chung hơn lời nói.",
        "examples": [
          "call him → **contact a colleague**",
          "look it up → **check some information**",
          "show you around → **give a tour**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn việc đã làm xong.",
        "right": "Tìm việc sắp làm.",
        "why": "Lựa chọn sai hay là việc xảy ra trước đó, nghe rất quen."
      },
      {
        "wrong": "Thôi nghe khi đã chọn được hai câu.",
        "right": "Nghe đến tận từ cuối.",
        "why": "Câu thứ ba gần như luôn ở cuối đoạn."
      }
    ],
    "tip": "Đến câu cuối, hãy nghe động từ sau I'll. Đó gần như luôn là đáp án."
  }$$),
  (6, 'When plans change', $${
    "intro": "Nhiều đoạn hội thoại xoay quanh một lịch bị đổi. Bạn phải theo được lịch cũ, lịch mới và lý do.",
    "cards": [
      {
        "word": "reschedule, postpone, put off",
        "note": "dời lịch, hoãn lại",
        "examples": [
          "The interview has been **postponed** until Friday."
        ]
      },
      {
        "word": "cancel, call off",
        "note": "hủy",
        "examples": [
          "The picnic was **called off** because of rain."
        ]
      },
      {
        "word": "move up, bring forward",
        "note": "dời sớm lên",
        "examples": [
          "They **moved** the deadline **up** to Monday."
        ]
      },
      {
        "word": "instead, rather than",
        "note": "thay vào đó",
        "examples": [
          "Let's meet at my office **instead**."
        ]
      },
      {
        "word": "make it, available",
        "note": "đến được, rảnh",
        "examples": [
          "I can't **make it** at three. Are you **available** at four?"
        ]
      }
    ],
    "details": [
      {
        "title": "Lý do đổi lịch",
        "text": "Lý do hay đứng ngay sau câu xin đổi.",
        "examples": [
          "Can we move the meeting? **My flight was delayed.**",
          "I need to cancel. **Something came up.**"
        ]
      },
      {
        "title": "Until, by và instead",
        "text": "Postponed until Friday là diễn ra vào thứ Sáu. Finish by Friday là xong chậm nhất thứ Sáu.",
        "examples": [
          "The opening is delayed **until** May.",
          "Please reply **by** noon."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Hiểu “move up” là hoãn lại.",
        "right": "Move up a meeting là họp sớm hơn.",
        "why": "Hoãn lại là push back hoặc postpone."
      },
      {
        "wrong": "Nhớ giờ đầu tiên và quên giờ sau.",
        "right": "Ghi trong đầu: cũ → mới.",
        "why": "Câu hỏi hay hỏi giờ mới, và có cả giờ cũ trong lựa chọn."
      }
    ],
    "tip": "Nghe hai giờ hoặc hai ngày thì hỏi: cái nào cũ, cái nào mới. Sau but, now, instead là cái mới."
  }$$),
  (6, 'Same idea, other words', $${
    "intro": "Lựa chọn đúng hiếm khi lặp lại nguyên lời nói. TOEIC nói một kiểu và viết một kiểu khác. Đây là kỹ năng tăng điểm nhiều nhất từ mức 500.",
    "cards": [
      {
        "word": "từ cùng nghĩa",
        "note": "đổi từ, giữ ý",
        "examples": [
          "buy → **purchase**",
          "fix → **repair**",
          "begin → **start**"
        ]
      },
      {
        "word": "từ chung hơn",
        "note": "thay tên cụ thể bằng tên nhóm",
        "examples": [
          "laptop → **a device**",
          "sofa → **furniture**",
          "pizza → **food**"
        ]
      },
      {
        "word": "đổi cách nói",
        "note": "đổi cả câu",
        "examples": [
          "We're out of it. → **It is not available.**",
          "It's too expensive. → **The price is high.**"
        ]
      },
      {
        "word": "gộp nhiều chi tiết",
        "note": "nhiều việc nhỏ thành một ý",
        "examples": [
          "name, phone, address → **contact information**"
        ]
      }
    ],
    "details": [
      {
        "title": "Cặp nên thuộc",
        "text": "Các cặp này lặp lại trong rất nhiều đề.",
        "examples": [
          "call → **contact**",
          "free → **complimentary**",
          "join → **attend**",
          "boss → **supervisor**",
          "meeting → **appointment**",
          "change the date → **reschedule**"
        ]
      },
      {
        "title": "Từ y hệt là dấu hiệu nghi ngờ",
        "text": "Lựa chọn dùng đúng từ đã nghe thường sai ý. Lựa chọn dùng từ khác mà đúng ý mới là đáp án.",
        "examples": [
          "Nói: The **train** was delayed. Sai: He missed a **training** session. Đúng: **His transportation was late.**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Loại lựa chọn vì không nghe thấy từ đó.",
        "right": "Hỏi: ý này có được nói không?",
        "why": "Đáp án đúng thường không có từ nào giống lời nói."
      },
      {
        "wrong": "Học từ đơn lẻ, chỉ có nghĩa tiếng Việt.",
        "right": "Học theo cặp: purchase = buy.",
        "why": "TOEIC kiểm tra đúng mối liên hệ này."
      }
    ],
    "tip": "Học từ mới thì học luôn một từ cùng nghĩa. Mỗi cặp như thế là một câu TOEIC."
  }$$),
  (6, 'What the speaker means', $${
    "intro": "Dạng này trích một câu trong đoạn và hỏi người nói có ý gì. Nghĩa từng chữ thì dễ, ý thật nằm ở câu đứng ngay trước và sau.",
    "cards": [
      {
        "word": "What does the man mean when he says...",
        "note": "hỏi ý thật",
        "examples": [
          "Do you need a ride? – **I drove today.** → không cần"
        ]
      },
      {
        "word": "What does the woman imply...",
        "note": "hỏi điều không nói thẳng",
        "examples": [
          "Can you help? – **I'm leaving in five minutes.** → không giúp được"
        ]
      },
      {
        "word": "Why does the man say...",
        "note": "hỏi mục đích: từ chối, an ủi, gợi ý, ngạc nhiên",
        "examples": [
          "**It's only a ten-minute walk.** → gợi ý đi bộ"
        ]
      },
      {
        "word": "ngữ điệu",
        "note": "lên giọng ngạc nhiên hoặc nghi ngờ",
        "examples": [
          "**Already?** → nhanh hơn mình nghĩ"
        ]
      }
    ],
    "details": [
      {
        "title": "Hai câu hỏi để tìm ý",
        "text": "Người kia vừa nói gì? Và câu này là đồng ý, từ chối hay cảnh báo?",
        "examples": [
          "A: Let's order more chairs. B: **There are only ten guests.** → không cần thêm ghế"
        ]
      },
      {
        "title": "Cùng một câu, nhiều ý",
        "text": "Một câu có thể mang ý khác hẳn trong chuyện khác, nên đừng đoán khi chưa nghe.",
        "examples": [
          "**It's eight o'clock.** → trễ rồi",
          "**It's eight o'clock.** → còn sớm"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn lựa chọn dịch đúng từng chữ.",
        "right": "Chọn lựa chọn nói đúng ý trong chuyện đó.",
        "why": "Nghĩa từng chữ gần như luôn là bẫy."
      },
      {
        "wrong": "Chỉ nghe câu được trích.",
        "right": "Nghe cả câu trước đó.",
        "why": "Câu trước cho biết người nói đang đáp lại chuyện gì."
      }
    ],
    "tip": "Đọc trước câu trích trong ngoặc kép. Khi nghe gần đến câu đó, chú ý câu ngay trước nó."
  }$$),
  (6, 'Charts and pictures', $${
    "intro": "Cuối Part 3 có vài đoạn đi kèm bảng giá, lịch, bản đồ hoặc phiếu giảm giá. Câu hỏi bắt đầu bằng “Look at the graphic”.",
    "cards": [
      {
        "word": "bảng, lịch",
        "note": "tìm cột có trong lựa chọn, nghe cột còn lại",
        "examples": [
          "Lựa chọn là **tên phòng**, nghe **giờ**"
        ]
      },
      {
        "word": "bản đồ",
        "note": "nghe từ chỉ vị trí",
        "examples": [
          "next to, across from, between, at the corner of"
        ]
      },
      {
        "word": "phiếu giảm giá",
        "note": "nghe điều kiện: số lượng, ngày, loại hàng",
        "examples": [
          "10% off **over $50**"
        ]
      },
      {
        "word": "biểu đồ",
        "note": "nghe highest, lowest, second, increase",
        "examples": [
          "Sales were **lowest** in March."
        ]
      }
    ],
    "details": [
      {
        "title": "Bốn bước",
        "text": "Bước 1: xem hình nói về gì. Bước 2: xem 4 lựa chọn là cột nào. Bước 3: nghe thông tin ở cột kia. Bước 4: dò sang ngang.",
        "examples": [
          "Lựa chọn: Gate 1, 2, 3, 4. Nghe: “We're flying to **Osaka**”. Dò dòng Osaka → **Gate 3**."
        ]
      },
      {
        "title": "Lời nói có thể sửa hình",
        "text": "Người nói hay báo một chỗ trong hình đã đổi. Khi đó làm theo lời nói.",
        "examples": [
          "“The nine o'clock talk **has been moved to Room B**.” → bỏ thông tin cũ trên lịch"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nhìn hình và trả lời trước khi nghe.",
        "right": "Chờ nghe thông tin nối với hình.",
        "why": "Hình không bao giờ đủ để trả lời."
      },
      {
        "wrong": "Đọc hết mọi con số trong hình.",
        "right": "Chỉ xem tiêu đề, tên cột và 4 lựa chọn.",
        "why": "Bạn chỉ có vài giây."
      }
    ],
    "tip": "Lựa chọn cho giá thì bạn sẽ nghe tên. Lựa chọn cho tên thì bạn sẽ nghe giá. Luôn phải ghép hai thông tin."
  }$$),
  (6, 'Three speakers', $${
    "intro": "Đề mới có một hoặc hai đoạn có ba người nói. Máy báo trước: “with three speakers”. Hai người cùng giới nên dễ lẫn.",
    "cards": [
      {
        "word": "báo trước",
        "note": "“Questions 44 through 46 refer to the following conversation **with three speakers**.”",
        "examples": [
          "nghe thấy là chuẩn bị tinh thần"
        ]
      },
      {
        "word": "gọi tên nhau",
        "note": "tên cho biết ai đang nói với ai",
        "examples": [
          "**Maria**, this is our new designer, **Tom**."
        ]
      },
      {
        "word": "What do the men say about...",
        "note": "hỏi điều cả hai người cùng nói",
        "examples": [
          "I love it. – **Me too.**"
        ]
      },
      {
        "word": "ý kiến khác nhau",
        "note": "một người đồng ý, một người không",
        "examples": [
          "I'd rather wait. – **Actually, I think we should buy it now.**"
        ]
      }
    ],
    "details": [
      {
        "title": "Men và man, women và woman",
        "text": "Câu hỏi ghi the men là cả hai nam. Ghi one of the men là chỉ một người.",
        "examples": [
          "What do **the women** agree on?",
          "What does **one of the men** offer to do?"
        ]
      },
      {
        "title": "Cụm báo đồng ý",
        "text": "Đồng ý giữa hai người cùng giới là chỗ hay hỏi.",
        "examples": [
          "**Same here.**",
          "**I agree.**",
          "**So do I.**",
          "**That's what I was thinking.**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Lo lắng khi nghe giọng thứ ba.",
        "right": "Nghe nội dung như bình thường.",
        "why": "Ba câu hỏi vẫn theo thứ tự đầu, giữa, cuối."
      },
      {
        "wrong": "Lẫn the men thành the man.",
        "right": "Đọc kỹ chữ e hay a.",
        "why": "Một chữ cái đổi hẳn câu hỏi."
      }
    ],
    "tip": "Đừng cố nhớ từng người. Câu hỏi chỉ cần: nữ nói gì, nam nói gì, và hai người có cùng ý không."
  }$$),
  (6, 'Speaker and listeners', $${
    "intro": "Part 4 có 10 bài nói, chỉ một người nói. Hai câu hỏi hay gặp đầu tiên: người nói là ai và đang nói với ai.",
    "cards": [
      {
        "word": "Who is the speaker?",
        "note": "nghe câu giới thiệu",
        "examples": [
          "**I'm** Dana Lee, **your tour guide** today."
        ]
      },
      {
        "word": "Who are the listeners?",
        "note": "nghe người nói gọi họ là gì, nhờ họ làm gì",
        "examples": [
          "Attention, **shoppers**.",
          "Welcome aboard, **passengers**."
        ]
      },
      {
        "word": "Where is the announcement made?",
        "note": "nghe từ của nơi đó",
        "examples": [
          "The next **train** will arrive at **platform** two."
        ]
      },
      {
        "word": "What type of business",
        "note": "nghe món hàng hoặc dịch vụ",
        "examples": [
          "Thank you for calling **Bright Dental**."
        ]
      }
    ],
    "details": [
      {
        "title": "Đoán người nghe qua từ xưng hô",
        "text": "You và your cho biết người nghe là ai.",
        "examples": [
          "**your** first day at the company → nhân viên mới",
          "**your** seat belts → hành khách",
          "**your** purchase → khách hàng"
        ]
      },
      {
        "title": "Tin nhắn thoại",
        "text": "Đầu tin có tên người gọi và người nhận. Hai tên khác nhau, đừng lẫn.",
        "examples": [
          "**Hi, Mr. Ito. This is Clara** from the bank. → người nói: Clara, người nghe: Mr. Ito"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nhầm người nói thành người nghe.",
        "right": "Đọc kỹ speaker hay listeners.",
        "why": "Hai câu hỏi trông giống nhau, và lựa chọn có cả hai."
      },
      {
        "wrong": "Bỏ lỡ câu đầu vì còn nghĩ câu cũ.",
        "right": "Dừng câu cũ ngay khi bài mới bắt đầu.",
        "why": "Câu đầu thường trả lời luôn câu hỏi đầu tiên."
      }
    ],
    "tip": "Câu đầu tiên thường có đủ: ai nói, ở đâu, về việc gì. Phải sẵn sàng trước khi bài nói bắt đầu."
  }$$),
  (6, 'Kinds of talks', $${
    "intro": "Bài nói trong Part 4 chỉ có vài loại, mỗi loại đi theo một khuôn quen. Biết khuôn là đoán được đoạn sau nói gì.",
    "cards": [
      {
        "word": "tin nhắn thoại",
        "note": "tên → lý do gọi → nhờ gọi lại",
        "examples": [
          "This is... **I'm calling about**... **Please call me back** at..."
        ]
      },
      {
        "word": "thông báo",
        "note": "chú ý → có chuyện gì → cần làm gì",
        "examples": [
          "**Attention**, passengers. Flight 20 is delayed. **Please** stay near the gate."
        ]
      },
      {
        "word": "quảng cáo",
        "note": "vấn đề → sản phẩm → ưu đãi → cách mua",
        "examples": [
          "**Looking for** a new sofa? ... **50% off** this week only."
        ]
      },
      {
        "word": "tin tức, thời tiết, giao thông",
        "note": "chào → tin chính → sắp tới",
        "examples": [
          "**In local news**, ... **Stay tuned** for the weather."
        ]
      },
      {
        "word": "giới thiệu người, mở cuộc họp",
        "note": "chào → người đó là ai → mời lên",
        "examples": [
          "**Please welcome** Dr. Kim."
        ]
      }
    ],
    "details": [
      {
        "title": "Hướng dẫn tham quan",
        "text": "Khuôn: chào mừng → sẽ xem gì → quy định → bắt đầu. Quy định thường là câu hỏi.",
        "examples": [
          "**Please do not touch** the paintings.",
          "**We'll begin** in the main hall."
        ]
      },
      {
        "title": "Máy trả lời tự động",
        "text": "Nghe con số đi với việc bạn cần.",
        "examples": [
          "**To** check your order, **press one**.",
          "Our office is **closed** until Monday."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe từng từ một.",
        "right": "Nghe theo khuôn: đầu, giữa, cuối.",
        "why": "Biết khuôn thì lỡ một câu vẫn theo được."
      },
      {
        "wrong": "Nghĩ quảng cáo chỉ hỏi về sản phẩm.",
        "right": "Chú ý ngày hết hạn và cách nhận ưu đãi.",
        "why": "Đây là hai chi tiết hay hỏi nhất trong quảng cáo."
      }
    ],
    "tip": "Nghe câu đầu, gọi tên loại bài ngay trong đầu. Sau đó bạn biết phần ưu đãi, lời nhờ hoặc bước tiếp theo nằm ở đâu."
  }$$),
  (6, 'Words that show a change', $${
    "intro": "Trong bài nói dài, có những từ nhỏ báo rằng điều quan trọng sắp tới. Nghe được chúng thì bạn biết lúc nào cần tập trung.",
    "cards": [
      {
        "word": "but, however, unfortunately",
        "note": "ngược lại, tin không vui",
        "examples": [
          "The tour is popular. **However**, tickets are limited."
        ]
      },
      {
        "word": "so, therefore, that's why",
        "note": "kết quả",
        "examples": [
          "The road is closed, **so** please use Oak Street."
        ]
      },
      {
        "word": "because, due to, since",
        "note": "lý do",
        "examples": [
          "Flights are delayed **due to** heavy snow."
        ]
      },
      {
        "word": "first, next, finally",
        "note": "thứ tự",
        "examples": [
          "**First**, sign in. **Next**, get your badge."
        ]
      },
      {
        "word": "also, in addition, plus",
        "note": "thêm ý",
        "examples": [
          "**Plus**, delivery is free."
        ]
      },
      {
        "word": "remember, don't forget, please note",
        "note": "nhắc nhở",
        "examples": [
          "**Don't forget** to bring your ID."
        ]
      }
    ],
    "details": [
      {
        "title": "Từ báo thay đổi giờ hoặc nơi",
        "text": "Thông tin sau các từ này thay cho thông tin trước.",
        "examples": [
          "**instead**, **now**, **has been changed to**",
          "The talk is **now** in Room 5."
        ]
      },
      {
        "title": "Từ báo sắp hết",
        "text": "Nghe thấy là câu hỏi cuối cùng sắp có đáp án.",
        "examples": [
          "**Before we begin**, ...",
          "**Finally**, ...",
          "**If you have any questions**, ..."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe đều đều từ đầu đến cuối.",
        "right": "Tập trung mạnh ở however, so, please.",
        "why": "Không ai nghe được 100%, hãy dồn sức vào chỗ có đáp án."
      },
      {
        "wrong": "Hiểu since luôn là “từ khi”.",
        "right": "Since còn nghĩa là “vì”.",
        "why": "Since it's raining, we'll meet inside: vì trời mưa."
      }
    ],
    "tip": "Câu trả lời thường nằm trong vòng một câu sau các từ này."
  }$$),
  (6, 'Purpose and details', $${
    "intro": "Sau câu hỏi về người nói, Part 4 hỏi mục đích của bài và các chi tiết: khi nào, ở đâu, bao nhiêu, người nghe phải làm gì.",
    "cards": [
      {
        "word": "What is the purpose of the message?",
        "note": "nghe I'm calling to, I'd like to announce",
        "examples": [
          "**I'm calling to** confirm your appointment."
        ]
      },
      {
        "word": "What is being advertised?",
        "note": "nghe tên hàng và tính chất",
        "examples": [
          "Our new **headphones** are light and strong."
        ]
      },
      {
        "word": "What are listeners asked to do?",
        "note": "nghe please, make sure, you'll need to",
        "examples": [
          "**Please** turn off your phones."
        ]
      },
      {
        "word": "What will happen on Friday?",
        "note": "nghe đúng ngày trong câu hỏi",
        "examples": [
          "**This Friday**, the library will hold a book fair."
        ]
      },
      {
        "word": "What does the speaker say about...?",
        "note": "nghe tên vật hoặc người đó",
        "examples": [
          "**The parking area** will be closed."
        ]
      }
    ],
    "details": [
      {
        "title": "Đáp án đi theo thứ tự",
        "text": "Câu 1 ở đầu, câu 2 ở giữa, câu 3 ở cuối. Chọn xong câu 1 thì chuyển mắt sang câu 2 ngay.",
        "examples": [
          "**Đầu**: ai, mục đích.",
          "**Giữa**: chi tiết.",
          "**Cuối**: lời nhờ hoặc bước tiếp theo."
        ]
      },
      {
        "title": "Lời nhờ có nhiều dáng",
        "text": "Không phải lúc nào cũng có please.",
        "examples": [
          "**Be sure to** arrive early.",
          "**You can** sign up online.",
          "**We ask that** you wait here."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn chi tiết đúng nhưng không phải điều được hỏi.",
        "right": "Đọc lại câu hỏi trước khi tô.",
        "why": "Cả bốn lựa chọn thường đều có trong bài nói."
      },
      {
        "wrong": "Chờ nghe lại lần hai.",
        "right": "Chọn ngay lúc nghe.",
        "why": "TOEIC chỉ phát một lần."
      }
    ],
    "tip": "Ngày, giờ và tên riêng trong câu hỏi là mốc. Nghe đến mốc là đáp án ở ngay bên cạnh."
  }$$),
  (6, 'Charts in talks', $${
    "intro": "Cuối Part 4 có hai hoặc ba bài nói đi kèm lịch, bảng giá, bản đồ hoặc biểu đồ. Cách làm giống Part 3, chỉ khác là một người nói.",
    "cards": [
      {
        "word": "lịch chương trình",
        "note": "nghe tên hoạt động, tìm giờ hoặc phòng",
        "examples": [
          "The **marketing** talk → **2 P.M.**"
        ]
      },
      {
        "word": "bản đồ",
        "note": "nghe điểm mốc rồi vị trí",
        "examples": [
          "**Across from** the café is the gift shop."
        ]
      },
      {
        "word": "bảng giá, danh sách",
        "note": "nghe loại khách chọn",
        "examples": [
          "We'll take the **medium** size."
        ]
      },
      {
        "word": "biểu đồ",
        "note": "nghe so sánh",
        "examples": [
          "This month was our **best** one."
        ]
      }
    ],
    "details": [
      {
        "title": "Câu có hình thường không phải câu đầu",
        "text": "Trong ba câu, câu hỏi về hình hay ở giữa hoặc cuối. Hai câu kia nghe như bài thường.",
        "examples": [
          "Câu 95: mục đích. Câu 96: **Look at the graphic**. Câu 97: việc cần làm."
        ]
      },
      {
        "title": "Từ so sánh hay dùng với biểu đồ",
        "text": "Nghe đúng một từ này là chọn được cột.",
        "examples": [
          "**highest**, **lowest**",
          "**second** highest",
          "**twice as many**",
          "**the same as** last month"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe thấy một tên có trong hình là chọn ngay.",
        "right": "Chờ đến câu nói về đúng điều được hỏi.",
        "why": "Bài nói thường nhắc hai, ba tên trong hình."
      },
      {
        "wrong": "Quên thông tin thay đổi.",
        "right": "Chú ý has been changed, will be replaced.",
        "why": "Lịch in sẵn có thể sai ở đúng dòng được hỏi."
      }
    ],
    "tip": "Trước khi nghe, chỉ hỏi một câu: 4 lựa chọn nằm ở cột nào? Tai sẽ nghe cột còn lại."
  }$$),
  (6, 'What to check first', $${
    "intro": "Part 5 có 30 câu, làm trong khoảng 10 phút. Nửa số câu không cần dịch: nhìn 4 lựa chọn là biết câu hỏi về cái gì.",
    "cards": [
      {
        "word": "4 lựa chọn cùng gốc",
        "note": "hỏi loại từ: nhìn chỗ trống, không cần dịch",
        "examples": [
          "care, careful, carefully, caring"
        ]
      },
      {
        "word": "cùng một động từ",
        "note": "hỏi thì, chủ động hay bị động, số ít hay số nhiều",
        "examples": [
          "send, sent, is sent, will send"
        ]
      },
      {
        "word": "4 từ khác hẳn nhau",
        "note": "hỏi nghĩa: phải đọc cả câu",
        "examples": [
          "approve, deliver, attend, reduce"
        ]
      },
      {
        "word": "giới từ, từ nối",
        "note": "xem sau chỗ trống là cụm danh từ hay cả câu",
        "examples": [
          "because, despite, during, while"
        ]
      },
      {
        "word": "đại từ",
        "note": "xem vị trí: chủ ngữ, tân ngữ hay đứng trước danh từ",
        "examples": [
          "he, him, his, himself"
        ]
      }
    ],
    "details": [
      {
        "title": "Quy trình cho một câu",
        "text": "Một: nhìn lựa chọn và gọi tên dạng. Hai: nhìn từ ngay trước và sau chỗ trống. Ba: chỉ khi chưa ra mới đọc cả câu.",
        "examples": [
          "The staff worked _____ to finish. (quick, quickly, quicker, quickness) → sau động từ → **quickly**"
        ]
      },
      {
        "title": "Dạng thì: tìm từ chỉ thời gian",
        "text": "Yesterday, last, ago đi với quá khứ. Next, tomorrow, soon đi với tương lai. Since, for, recently đi với hiện tại hoàn thành.",
        "examples": [
          "She _____ here **since 2020**. → **has worked**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Dịch cả câu trước, rồi mới nhìn lựa chọn.",
        "right": "Nhìn lựa chọn trước.",
        "why": "Câu loại từ chỉ mất 5 giây nếu không dịch."
      },
      {
        "wrong": "Chọn từ mình biết nghĩa.",
        "right": "Chọn từ hợp vị trí.",
        "why": "Bốn từ cùng gốc đều cùng nghĩa, chỉ khác chỗ đứng."
      }
    ],
    "tip": "Nhìn 4 lựa chọn trước, đọc câu sau. Thứ tự này tiết kiệm được nhiều phút nhất."
  }$$),
  (6, 'Look around the gap', $${
    "intro": "Hai hoặc ba từ quanh chỗ trống thường đủ để chọn. Đây là cách làm nhanh các câu về loại từ.",
    "cards": [
      {
        "word": "a, an, the, his + _____",
        "note": "cần danh từ",
        "examples": [
          "the **decision**",
          "his **arrival**"
        ]
      },
      {
        "word": "a, the + _____ + danh từ",
        "note": "cần tính từ",
        "examples": [
          "a **successful** meeting"
        ]
      },
      {
        "word": "be + _____ + V3 hoặc tính từ",
        "note": "cần trạng từ",
        "examples": [
          "is **carefully** checked",
          "is **extremely** busy"
        ]
      },
      {
        "word": "động từ + tân ngữ + _____",
        "note": "cần trạng từ",
        "examples": [
          "finished the work **quickly**"
        ]
      },
      {
        "word": "giới từ + _____",
        "note": "danh từ hoặc V-ing",
        "examples": [
          "before **leaving**",
          "for **approval**"
        ]
      }
    ],
    "details": [
      {
        "title": "Đuôi từ cho biết loại từ",
        "text": "Danh từ: tion, ment, ness, ity, ance. Tính từ: ful, ous, ive, al, able. Trạng từ: ly.",
        "examples": [
          "develop**ment**",
          "effect**ive**",
          "recent**ly**"
        ]
      },
      {
        "title": "Khi câu có dấu phẩy và cụm dài",
        "text": "Bỏ phần giữa hai dấu phẩy và cụm giới từ, câu còn lại rất ngắn.",
        "examples": [
          "The manager, who joined in May, _____ the plan. → The manager _____ the plan. → cần **động từ**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The new policy was a _____ → chọn successful vì quen.",
        "right": "Sau a và cuối câu là danh từ: a success.",
        "why": "A successful cần thêm một danh từ phía sau."
      },
      {
        "wrong": "Thấy ly là trạng từ.",
        "right": "Friendly, costly, timely là tính từ.",
        "why": "A friendly manager, a timely answer."
      }
    ],
    "tip": "Nhìn bên phải trước: có danh từ ngay sau không? Rồi nhìn bên trái: có a, the, be hay giới từ không?"
  }$$),
  (6, 'Cross out wrong answers', $${
    "intro": "Không chắc đáp án đúng thì đi tìm đáp án sai. Loại được hai lựa chọn là cơ hội đúng tăng từ 25% lên 50%.",
    "cards": [
      {
        "word": "loại theo ngữ pháp",
        "note": "sai vị trí thì sai chắc chắn",
        "examples": [
          "They _____ : bỏ is, has, works"
        ]
      },
      {
        "word": "loại theo số",
        "note": "chủ ngữ số nhiều bỏ động từ số ít",
        "examples": [
          "The **reports** **are** ready. (bỏ is)"
        ]
      },
      {
        "word": "loại theo thời gian",
        "note": "có last week thì bỏ tương lai",
        "examples": [
          "**Last week** we **met**. (bỏ will meet)"
        ]
      },
      {
        "word": "loại hai từ cùng nghĩa",
        "note": "hai lựa chọn giống nhau hoàn toàn thì thường cả hai đều sai",
        "examples": [
          "start và begin cùng xuất hiện"
        ]
      },
      {
        "word": "loại từ không đi cùng",
        "note": "sai giới từ, sai bạn đi kèm",
        "examples": [
          "**depend** đi với **on**, bỏ in, at, for"
        ]
      }
    ],
    "details": [
      {
        "title": "Khi còn hai lựa chọn",
        "text": "Đặt từng từ vào câu và hỏi: ai làm, làm gì, có tân ngữ không? Động từ cần tân ngữ mà câu không có thì bỏ.",
        "examples": [
          "The price _____ last month. (raised hay rose) → không có tân ngữ → **rose**"
        ]
      },
      {
        "title": "Đoán có cách",
        "text": "Không còn thời gian thì tô cùng một chữ cho mọi câu còn lại, vì không bị trừ điểm.",
        "examples": [
          "Còn 5 câu và 20 giây: tô **B** cả 5 câu."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Bỏ trống câu khó.",
        "right": "Luôn tô một đáp án.",
        "why": "Sai không bị trừ điểm."
      },
      {
        "wrong": "Đổi đáp án vì lo lắng.",
        "right": "Chỉ đổi khi thấy lý do rõ ràng.",
        "why": "Chỉ vì thấy không yên tâm thì chưa phải là lý do."
      }
    ],
    "tip": "Gạch chắc chắn trước, đoán sau. Đừng ngồi nhìn cả 4 lựa chọn cùng lúc."
  }$$),
  (6, 'Work fast', $${
    "intro": "Reading có 100 câu trong 75 phút. Part 5 làm nhanh thì Part 7 mới có đủ thời gian. Mục tiêu: khoảng 20 giây mỗi câu.",
    "cards": [
      {
        "word": "5 giây",
        "note": "câu loại từ",
        "examples": [
          "nhìn quanh chỗ trống, chọn, đi tiếp"
        ]
      },
      {
        "word": "10 đến 20 giây",
        "note": "câu thì, từ nối, đại từ",
        "examples": [
          "tìm dấu hiệu thời gian hoặc xem sau chỗ trống là gì"
        ]
      },
      {
        "word": "30 giây",
        "note": "câu từ vựng",
        "examples": [
          "đọc cả câu một lần"
        ]
      },
      {
        "word": "quá 40 giây",
        "note": "dừng lại",
        "examples": [
          "tô câu có vẻ hợp nhất, đánh dấu, đi tiếp"
        ]
      }
    ],
    "details": [
      {
        "title": "Học thuộc cụm để khỏi nghĩ",
        "text": "Nhiều câu là cụm cố định: thấy một nửa là biết nửa kia.",
        "examples": [
          "**in charge** of",
          "**on behalf** of",
          "**be responsible** for",
          "**take advantage** of",
          "**in accordance** with"
        ]
      },
      {
        "title": "Khi nào nên đọc cả câu",
        "text": "Từ vựng, từ nối, và các câu có hai vế thì phải đọc cả câu. Loại từ thì không.",
        "examples": [
          "_____ it rained, the event went well. → đọc cả hai vế → **Although**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Làm chậm cho chắc cả Part 5.",
        "right": "Làm nhanh, giữ 55 phút cho Part 7.",
        "why": "Một câu Part 7 bỏ trống cũng mất điểm bằng một câu Part 5."
      },
      {
        "wrong": "Dừng 2 phút cho một từ lạ.",
        "right": "Đoán theo cụm rồi đi tiếp.",
        "why": "Từ không biết thì nhìn lâu cũng không biết thêm."
      }
    ],
    "tip": "Làm 10 câu liền không dừng rồi mới xem đáp án. Tập như thế thì vào phòng thi không bị cuống."
  }$$),
  (6, 'Grammar or meaning', $${
    "intro": "Part 6 có 4 đoạn văn, mỗi đoạn 4 chỗ trống. Một số chỗ làm y như Part 5, một số chỗ phải đọc cả đoạn mới chọn được.",
    "cards": [
      {
        "word": "chỗ trống ngữ pháp",
        "note": "chỉ cần câu chứa chỗ trống",
        "examples": [
          "loại từ, đại từ, giới từ"
        ]
      },
      {
        "word": "chỗ trống thì",
        "note": "phải xem các câu trước và sau",
        "examples": [
          "Đoạn kể việc sắp tới thì dùng **will**."
        ]
      },
      {
        "word": "chỗ trống từ vựng",
        "note": "xem cả đoạn đang nói về gì",
        "examples": [
          "Đoạn về đơn hàng: **shipment**, không phải trip."
        ]
      },
      {
        "word": "chỗ trống cả câu",
        "note": "xem câu ngay trước và ngay sau",
        "examples": [
          "Có “However” sau đó thì ý phải ngược lại."
        ]
      }
    ],
    "details": [
      {
        "title": "Thì trong Part 6 khó hơn Part 5",
        "text": "Câu có chỗ trống thường không có từ chỉ thời gian. Dấu hiệu nằm ở ngày viết thư hoặc câu bên cạnh.",
        "examples": [
          "Thư ngày **May 2**: The event _____ on May 20. → **will be held**"
        ]
      },
      {
        "title": "Làm theo thứ tự nào",
        "text": "Làm chỗ ngữ pháp trước, câu cả câu để sau cùng, vì lúc đó bạn đã hiểu đoạn.",
        "examples": [
          "ngữ pháp → từ vựng → thì → cả câu"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chỉ đọc câu có chỗ trống.",
        "right": "Đọc thêm một câu trước và một câu sau.",
        "why": "Hai lựa chọn thường đều đúng ngữ pháp, chỉ khác khi đọc cả đoạn."
      },
      {
        "wrong": "Dành 5 phút cho một đoạn.",
        "right": "Khoảng 2 phút cho mỗi đoạn.",
        "why": "4 đoạn, tổng cộng 8 đến 10 phút."
      }
    ],
    "tip": "Đọc lướt tiêu đề và câu đầu của đoạn trước khi điền. 10 giây này giúp cả 4 câu."
  }$$),
  (6, 'Link two sentences', $${
    "intro": "Có chỗ trống đứng đầu câu, sau nó là dấu phẩy. Bạn chọn từ nối cho hai câu, và phải biết hai câu liên hệ với nhau thế nào.",
    "cards": [
      {
        "word": "However, Nevertheless",
        "note": "ngược lại",
        "examples": [
          "Sales were low. **However**, profits rose."
        ]
      },
      {
        "word": "Therefore, As a result, Consequently",
        "note": "kết quả",
        "examples": [
          "The road is closed. **Therefore**, deliveries will be late."
        ]
      },
      {
        "word": "In addition, Furthermore, Moreover",
        "note": "thêm ý cùng chiều",
        "examples": [
          "The room is large. **In addition**, it has a kitchen."
        ]
      },
      {
        "word": "For example, In particular",
        "note": "ví dụ, nhấn mạnh",
        "examples": [
          "We offer many classes. **For example**, you can learn to cook."
        ]
      },
      {
        "word": "Otherwise, Instead",
        "note": "nếu không thì; thay vào đó",
        "examples": [
          "Please reply by Friday. **Otherwise**, your seat will be given away."
        ]
      },
      {
        "word": "Then, Afterward, Meanwhile",
        "note": "thứ tự; trong lúc đó",
        "examples": [
          "Fill out the form. **Then**, take it to the desk."
        ]
      }
    ],
    "details": [
      {
        "title": "Trạng từ nối khác liên từ",
        "text": "However, therefore cần dấu chấm trước và dấu phẩy sau. Although, because nối hai vế trong một câu.",
        "examples": [
          "It rained. **However**, we went out.",
          "**Although** it rained, we went out."
        ]
      },
      {
        "title": "Hai từ dễ lẫn",
        "text": "Instead là làm việc khác thay thế. Otherwise là chuyện xấu xảy ra nếu không làm.",
        "examples": [
          "Don't call. **Instead**, send an email.",
          "Save your work. **Otherwise**, you may lose it."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn However vì hay gặp.",
        "right": "Chỉ chọn khi hai câu ngược nhau.",
        "why": "Đáp án hay đổi, phải đọc cả hai câu."
      },
      {
        "wrong": "Dùng Therefore khi câu sau là lý do.",
        "right": "Câu sau phải là kết quả.",
        "why": "Kết quả đứng sau therefore, lý do đứng sau because."
      }
    ],
    "tip": "Che từ nối đi, đọc hai câu và tự hỏi: cùng chiều, ngược chiều, hay nguyên nhân và kết quả?"
  }$$),
  (6, 'Who is it, what is this', $${
    "intro": "Trong đoạn văn, người ta không lặp lại tên mãi mà dùng they, it, this, these. Chỗ trống đại từ trong Part 6 hỏi bạn: từ này thay cho ai, cái gì?",
    "cards": [
      {
        "word": "it, they",
        "note": "thay cho vật hoặc người đã nhắc",
        "examples": [
          "We bought a printer. **It** works well."
        ]
      },
      {
        "word": "this, these",
        "note": "thay cho ý vừa nói hoặc vật ở gần",
        "examples": [
          "Orders doubled in May. **This** surprised everyone."
        ]
      },
      {
        "word": "such",
        "note": "như vậy, loại đó",
        "examples": [
          "We value loyal customers. **Such** customers get discounts."
        ]
      },
      {
        "word": "one, ones, another",
        "note": "một cái cùng loại",
        "examples": [
          "This model is old. We need a new **one**."
        ]
      },
      {
        "word": "we, you, they",
        "note": "người viết, người đọc, người khác",
        "examples": [
          "Thank you for your order. **We** will ship it today."
        ]
      }
    ],
    "details": [
      {
        "title": "Ai viết, ai đọc",
        "text": "Trong thư công ty, we và our là người viết, you và your là người nhận. Xem chữ ký cuối thư để chắc.",
        "examples": [
          "Từ khách sạn gửi khách: **Your** room is ready. **Our** staff will help you."
        ]
      },
      {
        "title": "This đi với một danh từ mới",
        "text": "This + danh từ gói cả câu trước thành một từ. Đây là chỗ hỏi từ vựng rất hay.",
        "examples": [
          "The store will close early on Fridays. **This change** begins in June."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The company will move its offices. They...",
        "right": "It hoặc The company.",
        "why": "Trong đề thi, một công ty thường được coi là số ít."
      },
      {
        "wrong": "Chọn their vì dịch là “của họ” mà không tìm họ là ai.",
        "right": "Tìm danh từ số nhiều trước đó.",
        "why": "Không có ai số nhiều thì their sai."
      }
    ],
    "tip": "Tìm danh từ gần nhất phía trước cùng số ít hoặc số nhiều. Đặt nó vào chỗ trống và đọc lại."
  }$$),
  (6, 'Choose a whole sentence', $${
    "intro": "Mỗi đoạn Part 6 có một chỗ trống phải chọn cả một câu. Cả 4 câu đều đúng ngữ pháp, chỉ một câu hợp với đoạn.",
    "cards": [
      {
        "word": "câu trước",
        "note": "câu mới phải nói tiếp chuyện của câu trước",
        "examples": [
          "Trước: We are hiring. → **Two positions are open.**"
        ]
      },
      {
        "word": "câu sau",
        "note": "từ như it, this, they ở câu sau phải có chỗ để chỉ về",
        "examples": [
          "Sau: **It** includes lunch. → câu mới phải có một vật hoặc sự kiện"
        ]
      },
      {
        "word": "vị trí trong đoạn",
        "note": "đầu đoạn: giới thiệu; giữa: chi tiết; cuối: lời mời, cảm ơn",
        "examples": [
          "Cuối thư: **We look forward to seeing you.**"
        ]
      },
      {
        "word": "từ nối",
        "note": "also, however, then trong lựa chọn phải hợp với câu trước",
        "examples": [
          "**It also** has a garden. → trước đó đã khen một điểm"
        ]
      }
    ],
    "details": [
      {
        "title": "Ba câu hỏi kiểm tra",
        "text": "Có cùng chủ đề không? Từ it, they, this chỉ vào đâu? Đặt vào thì câu sau có còn liền mạch không?",
        "examples": [
          "The museum will close in July. **[It will reopen in September with a new wing.]** Visitors can still use the café."
        ]
      },
      {
        "title": "Câu sai trông như thế nào",
        "text": "Câu sai có từ quen trong đoạn nhưng nói điều mâu thuẫn hoặc điều đã nói rồi.",
        "examples": [
          "Đoạn nói **vé miễn phí**. Câu sai: Tickets cost five dollars."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn câu có nhiều từ giống trong đoạn.",
        "right": "Chọn câu nối được cả trước và sau.",
        "why": "Lặp từ là bẫy, y như trong Part 2."
      },
      {
        "wrong": "Làm câu này đầu tiên.",
        "right": "Làm sau khi xong 3 chỗ trống kia.",
        "why": "Lúc đó bạn đã hiểu cả đoạn."
      }
    ],
    "tip": "Đọc hai câu ở hai bên chỗ trống, rồi loại các câu nói sang chuyện khác."
  }$$),
  (6, 'See the kind of text', $${
    "intro": "Part 7 có 54 câu, là phần dài nhất. Biết bài là loại gì thì biết ngay thông tin quan trọng nằm ở đâu.",
    "cards": [
      {
        "word": "email, thư",
        "note": "To, From, Subject, câu đầu nêu lý do",
        "examples": [
          "**I am writing to** ask about my order."
        ]
      },
      {
        "word": "thông báo, ghi nhớ nội bộ",
        "note": "ngày bắt đầu, ai phải làm gì",
        "examples": [
          "**Effective May 1**, all staff must wear badges."
        ]
      },
      {
        "word": "quảng cáo",
        "note": "hàng gì, ưu đãi, điều kiện, liên hệ",
        "examples": [
          "**Offer ends** June 30."
        ]
      },
      {
        "word": "bài báo",
        "note": "đoạn đầu tóm ý chính, có tên và số liệu",
        "examples": [
          "Hanoi's largest bookstore **will open** next month."
        ]
      },
      {
        "word": "bảng, hóa đơn, lịch",
        "note": "chỉ tìm, không đọc hết",
        "examples": [
          "Total, Date, Quantity"
        ]
      },
      {
        "word": "tin nhắn, trò chuyện",
        "note": "giờ gửi, ý ngắn, có câu hỏi “means”",
        "examples": [
          "Tom (9:15): **Sure thing.**"
        ]
      }
    ],
    "details": [
      {
        "title": "Đọc theo hình dạng",
        "text": "Nhìn tiêu đề, chữ in đậm, ngày, chữ ký trước khi đọc nội dung. Bạn có dàn ý trong 5 giây.",
        "examples": [
          "To: all staff",
          "Subject: **Parking**",
          "Date: **March 3** → thông báo về chỗ đỗ xe cho nhân viên"
        ]
      },
      {
        "title": "Mỗi loại có câu hỏi quen",
        "text": "Email: why was it written. Quảng cáo: what is offered. Bài báo: what is the article about.",
        "examples": [
          "Biết trước câu hỏi thì vừa đọc vừa thấy đáp án."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Đọc bảng từng ô một.",
        "right": "Đọc tên cột, rồi tìm ô cần.",
        "why": "Bảng để tra, không phải để đọc."
      },
      {
        "wrong": "Bỏ qua dòng ghi chú nhỏ cuối bài.",
        "right": "Luôn liếc dấu * và chữ nhỏ.",
        "why": "Ngoại lệ và điều kiện nằm ở đó, và rất hay được hỏi."
      }
    ],
    "tip": "Dòng “Questions 147–148 refer to the following...” đã nói cho bạn biết loại bài. Đừng bỏ qua dòng này."
  }$$),
  (6, 'Find the right place', $${
    "intro": "Bạn không cần đọc hết bài để trả lời câu hỏi chi tiết. Bạn cần tìm đúng chỗ, rồi đọc kỹ chỗ đó.",
    "cards": [
      {
        "word": "từ khóa dễ thấy",
        "note": "tên riêng, số, ngày, chữ hoa",
        "examples": [
          "What will happen on **May 5**? → tìm May 5"
        ]
      },
      {
        "word": "từ khóa đổi dạng",
        "note": "trong bài viết bằng từ khác",
        "examples": [
          "cost → **price, fee, $**",
          "contact → **call, email**"
        ]
      },
      {
        "word": "thứ tự câu hỏi",
        "note": "thường đi theo thứ tự trong bài",
        "examples": [
          "Câu 1 ở đầu, câu cuối ở cuối."
        ]
      },
      {
        "word": "đọc quanh",
        "note": "đọc câu trước và câu sau từ khóa",
        "examples": [
          "Đáp án ít khi nằm đúng trong câu có từ khóa."
        ]
      }
    ],
    "details": [
      {
        "title": "Quét và đọc kỹ",
        "text": "Quét: mắt chạy tìm một từ, 5 giây. Đọc kỹ: 2 đến 3 câu quanh chỗ đó. Hai việc khác nhau, làm lần lượt.",
        "examples": [
          "When does the **sale end**? → quét ngày tháng → đọc câu có ngày đó"
        ]
      },
      {
        "title": "Không thấy từ khóa thì sao",
        "text": "Đổi sang từ cùng nghĩa hoặc nhìn đoạn văn: mỗi đoạn một ý.",
        "examples": [
          "Hỏi **complain**, bài viết: I was **disappointed** with the service."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Đọc từ đầu lại cho mỗi câu hỏi.",
        "right": "Nhớ mỗi đoạn nói gì sau lần lướt đầu.",
        "why": "Đọc lại 3 lần là hết giờ."
      },
      {
        "wrong": "Thấy từ khóa là chọn ngay.",
        "right": "Đọc hết câu rồi mới chọn.",
        "why": "Trong bài có thể có hai ngày hoặc hai tên giống nhau."
      }
    ],
    "tip": "Đọc câu hỏi trước, chọn một từ khóa, để mắt chạy theo hình chữ chứ không đọc."
  }$$),
  (6, 'Find the proof', $${
    "intro": "Mỗi đáp án đúng trong Part 7 đều có một câu trong bài làm bằng chứng. Không chỉ ra được câu đó thì chưa chọn.",
    "cards": [
      {
        "word": "câu làm bằng chứng",
        "note": "một hoặc hai câu trong bài nói đúng ý của lựa chọn",
        "examples": [
          "Lựa chọn: It is free. Bài: There is **no charge**."
        ]
      },
      {
        "word": "đúng một nửa",
        "note": "nửa đầu đúng, nửa sau sai",
        "examples": [
          "Bài: opens Monday. Lựa chọn: opens Monday **and Tuesday**."
        ]
      },
      {
        "word": "có trong bài, sai câu hỏi",
        "note": "chi tiết thật nhưng trả lời câu khác",
        "examples": [
          "Hỏi lý do, lựa chọn cho ngày tháng."
        ]
      },
      {
        "word": "không nói đến",
        "note": "nghe hợp lý nhưng bài không viết",
        "examples": [
          "Lựa chọn đoán theo hiểu biết ngoài đời."
        ]
      }
    ],
    "details": [
      {
        "title": "Kiểm từng phần của lựa chọn",
        "text": "Tách lựa chọn thành ai, làm gì, khi nào. Chỉ cần một phần sai là bỏ.",
        "examples": [
          "“**All** customers get a **free** gift” → bài: “the **first 50** customers” → bỏ"
        ]
      },
      {
        "title": "Cẩn thận từ mạnh",
        "text": "All, always, never, only, must hay làm lựa chọn sai, vì bài thường nói nhẹ hơn.",
        "examples": [
          "Bài: Most rooms have a view. Sai: **All** rooms have a view."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn theo cảm giác vì nghe hợp lý.",
        "right": "Chọn theo câu trong bài.",
        "why": "TOEIC chỉ hỏi điều bài viết, không hỏi điều bạn biết."
      },
      {
        "wrong": "Đọc lại cả bài để kiểm tra.",
        "right": "Chỉ đọc lại câu bằng chứng.",
        "why": "Nhanh hơn và chắc hơn."
      }
    ],
    "tip": "Đặt ngón tay hoặc con trỏ vào câu làm bằng chứng trước khi tô. Tập như vậy vài tuần sẽ thành thói quen."
  }$$),
  (6, 'Same idea in the text', $${
    "intro": "Giống như phần nghe, lựa chọn đúng trong Part 7 viết lại ý trong bài bằng từ khác. Ai nhận ra hai câu cùng ý thì điểm lên rất nhanh.",
    "cards": [
      {
        "word": "từ cùng nghĩa",
        "note": "đổi từ",
        "examples": [
          "purchase → **buy**",
          "complimentary → **free**",
          "annual → **every year**"
        ]
      },
      {
        "word": "từ chung hơn",
        "note": "nhóm thay cho tên",
        "examples": [
          "sandwiches and drinks → **refreshments**",
          "buses → **transportation**"
        ]
      },
      {
        "word": "đổi câu chủ động, bị động",
        "note": "đổi vai",
        "examples": [
          "We will repair the road. → The road **will be repaired**."
        ]
      },
      {
        "word": "con số thành lời",
        "note": "tính một chút",
        "examples": [
          "founded in 1990 → **over 30 years** in business",
          "12 months → **a year**"
        ]
      }
    ],
    "details": [
      {
        "title": "Cặp hay gặp trong Part 7",
        "text": "Học theo cặp, gặp lại rất nhiều.",
        "examples": [
          "reschedule → **change the time**",
          "defective → **not working properly**",
          "valid until → **expires on**",
          "submit → **turn in**",
          "vacant → **not occupied**"
        ]
      },
      {
        "title": "Phủ định đổi thành khẳng định",
        "text": "Not open thành closed, not required thành optional.",
        "examples": [
          "Registration is **not required**. → You can come **without signing up**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Tìm lựa chọn có từ y hệt.",
        "right": "Tìm lựa chọn có ý y hệt.",
        "why": "Từ y hệt thường là bẫy."
      },
      {
        "wrong": "Bỏ lựa chọn vì có từ lạ.",
        "right": "Đoán từ đó theo bài.",
        "why": "Từ lạ trong lựa chọn đúng thường cùng nghĩa với một từ trong bài."
      }
    ],
    "tip": "Khi học bài mới, gạch câu trong bài và câu trong lựa chọn cạnh nhau. Đó là cách học từ TOEIC hiệu quả nhất."
  }$$),
  (6, 'Main idea and purpose', $${
    "intro": "Câu hỏi đầu tiên của mỗi bài thường hỏi bài viết để làm gì hoặc nói về cái gì. Câu trả lời hay nằm trong hai câu đầu.",
    "cards": [
      {
        "word": "What is the purpose of...",
        "note": "hỏi lý do viết",
        "examples": [
          "**I am writing to** request a refund."
        ]
      },
      {
        "word": "Why was the email sent",
        "note": "giống câu trên",
        "examples": [
          "**This is to confirm** your booking."
        ]
      },
      {
        "word": "What is the article mainly about",
        "note": "ý chung của cả bài",
        "examples": [
          "tiêu đề và đoạn đầu"
        ]
      },
      {
        "word": "What is being advertised",
        "note": "hàng hoặc dịch vụ",
        "examples": [
          "tiêu đề và câu mời mua"
        ]
      }
    ],
    "details": [
      {
        "title": "Khi mục đích nằm ở giữa",
        "text": "Thư lịch sự hay cảm ơn trước rồi mới vào việc. Tìm however, unfortunately, please.",
        "examples": [
          "Thank you for shopping with us. **Unfortunately**, the item you ordered is out of stock. → để báo **hết hàng**"
        ]
      },
      {
        "title": "Rộng quá, hẹp quá",
        "text": "Lựa chọn sai hoặc chỉ nói một chi tiết nhỏ, hoặc nói rộng hơn bài.",
        "examples": [
          "Bài về **giờ mở cửa mới**. Hẹp quá: ngày thứ Hai. Rộng quá: lịch sử cửa hàng."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn một chi tiết có thật trong bài.",
        "right": "Chọn ý bao trùm cả bài.",
        "why": "Chi tiết đúng vẫn sai nếu câu hỏi hỏi ý chính."
      },
      {
        "wrong": "Trả lời câu này khi chưa đọc gì.",
        "right": "Đọc hai câu đầu và câu cuối.",
        "why": "Nếu chưa rõ thì làm sau các câu chi tiết."
      }
    ],
    "tip": "Lựa chọn về mục đích bắt đầu bằng động từ: to request, to announce, to complain, to confirm. Học thuộc nhóm này."
  }$$),
  (6, 'Details', $${
    "intro": "Câu hỏi chi tiết hỏi ai, khi nào, ở đâu, bao nhiêu, phải làm gì. Đây là câu dễ lấy điểm nhất trong Part 7 nếu tìm đúng chỗ.",
    "cards": [
      {
        "word": "According to the...",
        "note": "bài có nói thẳng",
        "examples": [
          "**According to the notice**, what should visitors bring?"
        ]
      },
      {
        "word": "When, Where, How much",
        "note": "quét ngày, nơi, số",
        "examples": [
          "tìm **$, %, A.M., ngày tháng**"
        ]
      },
      {
        "word": "What must, should... do",
        "note": "tìm must, need to, please, be sure to",
        "examples": [
          "All guests **must** show a ticket."
        ]
      },
      {
        "word": "How can...",
        "note": "tìm cách làm: visit, call, email",
        "examples": [
          "**To register**, visit our website."
        ]
      }
    ],
    "details": [
      {
        "title": "Điều kiện đi kèm",
        "text": "If, only, unless, except làm đổi câu trả lời.",
        "examples": [
          "Free delivery **only** for orders over $30. → đơn 20 đô **không** được miễn phí"
        ]
      },
      {
        "title": "Con số có bẫy",
        "text": "Bài thường có vài số cùng loại: giá thường và giá giảm, giờ mở và giờ đóng.",
        "examples": [
          "Regular price **$40**, members **$30**. → hỏi thành viên trả bao nhiêu: **$30**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Đọc lướt câu hỏi.",
        "right": "Đọc kỹ từ để hỏi và tên người.",
        "why": "Hỏi người gửi mà trả lời người nhận là lỗi rất hay gặp."
      },
      {
        "wrong": "Dừng ở số đầu tiên thấy được.",
        "right": "Xem hết các số cùng loại.",
        "why": "Số thứ hai mới là đáp án trong nhiều câu."
      }
    ],
    "tip": "Từ khóa trong câu hỏi → quét → đọc 2 câu → tìm lựa chọn cùng ý. Bốn bước, chưa tới một phút."
  }$$),
  (6, 'What it suggests', $${
    "intro": "Câu có imply, suggest, infer, most likely hỏi điều bài không viết thẳng. Bạn phải ghép hai chi tiết, nhưng không được đoán xa.",
    "cards": [
      {
        "word": "What is suggested about...",
        "note": "điều bài cho thấy",
        "examples": [
          "Bài: “our **second** store” → công ty **đã có** một cửa hàng"
        ]
      },
      {
        "word": "What can be inferred",
        "note": "rút ra từ chi tiết",
        "examples": [
          "Bài: “As always, thank you” → khách **quen**"
        ]
      },
      {
        "word": "Who most likely is...",
        "note": "đoán nghề từ việc làm",
        "examples": [
          "Bài: checks patients → **a doctor**"
        ]
      },
      {
        "word": "What is probably true",
        "note": "gần như chắc chắn, có dấu hiệu",
        "examples": [
          "Bài: “I'll drive this time” → lần trước **không** lái"
        ]
      }
    ],
    "details": [
      {
        "title": "Một bước, không phải hai",
        "text": "Đáp án chỉ cách bài đúng một bước suy ra. Phải tưởng tượng thêm câu chuyện là đã sai.",
        "examples": [
          "Bài: We are **expanding** our kitchen. Đúng: việc kinh doanh đang tốt lên. Sai: họ sẽ mở nhà hàng ở nước ngoài."
        ]
      },
      {
        "title": "Kiểm lại bằng câu hỏi ngược",
        "text": "Thử nói điều ngược lại. Nó mâu thuẫn với bài thì lựa chọn đúng.",
        "examples": [
          "Đúng: She has worked there before. Ngược lại: chưa từng làm → mâu thuẫn với “**return** to the team”"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Loại lựa chọn vì bài không viết đúng như vậy.",
        "right": "Câu loại này luôn không viết thẳng.",
        "why": "Tìm chi tiết dẫn tới nó."
      },
      {
        "wrong": "Chọn điều nghe hay và lớn lao.",
        "right": "Chọn điều nhỏ, chắc, có dấu hiệu.",
        "why": "Đáp án thường rất khiêm tốn."
      }
    ],
    "tip": "Từ khóa nhỏ như again, still, already, another, first, as usual chứa rất nhiều điều ngầm."
  }$$),
  (6, 'Not and except', $${
    "intro": "Câu có NOT hoặc EXCEPT hỏi điều không có trong bài. Ba lựa chọn đúng, một lựa chọn sai, và bạn chọn cái sai.",
    "cards": [
      {
        "word": "What is NOT mentioned",
        "note": "ba cái có trong bài, tìm cái không có",
        "examples": [
          "gạch từng cái đã thấy"
        ]
      },
      {
        "word": "All of the following EXCEPT",
        "note": "tất cả trừ một",
        "examples": [
          "giống câu trên"
        ]
      },
      {
        "word": "What is NOT true",
        "note": "một cái mâu thuẫn với bài",
        "examples": [
          "so từng lựa chọn"
        ]
      },
      {
        "word": "danh sách trong bài",
        "note": "dấu chấm đầu dòng, dấu phẩy, and",
        "examples": [
          "Breakfast, parking **and** Internet are included."
        ]
      }
    ],
    "details": [
      {
        "title": "Khi nào làm",
        "text": "Câu này tốn thời gian nhất vì phải kiểm bốn điều. Làm sau cùng trong bài đó, lúc đã quen bài.",
        "examples": [
          "Làm câu chi tiết trước → câu **NOT** sau cùng"
        ]
      },
      {
        "title": "Thông tin có thể nằm gọn hoặc rải rác",
        "text": "Nằm trong một danh sách thì rất nhanh. Rải rác thì mỗi đoạn một ý.",
        "examples": [
          "Requirements: a degree, two years of experience, a driver's license. → thiếu **foreign language**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Quên chữ NOT và chọn điều đúng đầu tiên.",
        "right": "Khoanh chữ NOT trong đầu.",
        "why": "Lựa chọn A thường có thật trong bài để bẫy người đọc vội."
      },
      {
        "wrong": "Không thấy từ đó nên cho là không có.",
        "right": "Tìm cả từ cùng nghĩa.",
        "why": "Bài viết “wireless Internet”, lựa chọn viết “online access”."
      }
    ],
    "tip": "Tìm ba, bỏ một. Mỗi lần thấy một lựa chọn trong bài thì gạch nó đi."
  }$$),
  (6, 'Word meaning in a text', $${
    "intro": "Dạng này đưa một từ trong bài và hỏi từ nào gần nghĩa nhất. Từ được hỏi thường quen nhưng có nhiều nghĩa.",
    "cards": [
      {
        "word": "the word “...” is closest in meaning to",
        "note": "hỏi nghĩa trong câu đó",
        "examples": [
          "We will **cover** the cost. → **pay for**"
        ]
      },
      {
        "word": "từ quen, nghĩa lạ",
        "note": "nghĩa phụ mới là đáp án",
        "examples": [
          "**address** a problem → **deal with**",
          "**run** a company → **manage**"
        ]
      },
      {
        "word": "thay vào câu",
        "note": "từ đúng thay vào mà câu vẫn đủ nghĩa",
        "examples": [
          "**meet** the deadline → **satisfy**"
        ]
      }
    ],
    "details": [
      {
        "title": "Từ nhiều nghĩa hay hỏi",
        "text": "Học cả nghĩa thứ hai của từ quen.",
        "examples": [
          "**term**: thời hạn, điều khoản",
          "**subject to**: có thể bị",
          "**outstanding**: xuất sắc, chưa trả",
          "**party**: bên, nhóm người",
          "**balance**: số tiền còn lại",
          "**issue**: vấn đề, số báo"
        ]
      },
      {
        "title": "Không cần đọc cả bài",
        "text": "Câu này chỉ cần câu chứa từ đó, có khi thêm một câu trước. Làm trong 20 giây.",
        "examples": [
          "Your balance is **outstanding**. Please pay by Friday. → **unpaid**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chọn nghĩa đầu tiên học được.",
        "right": "Chọn nghĩa hợp câu đó.",
        "why": "Nghĩa quen nhất thường được đặt làm bẫy."
      },
      {
        "wrong": "Bỏ qua vì không biết từ.",
        "right": "Đoán nghĩa từ câu xung quanh.",
        "why": "Câu bên cạnh thường giải thích hoặc nêu hậu quả."
      }
    ],
    "tip": "Che từ đó đi, tự điền một từ mình nghĩ ra, rồi tìm lựa chọn gần nhất."
  }$$),
  (6, 'Put a sentence in', $${
    "intro": "Dạng này cho một câu và bốn vị trí [1], [2], [3], [4] trong bài. Bạn chọn chỗ mà câu đó nằm vừa nhất.",
    "cards": [
      {
        "word": "từ chỉ ngược về trước",
        "note": "this, these, it, they, such, there",
        "examples": [
          "“**These** rooms have sea views.” → câu trước phải nhắc tới các phòng"
        ]
      },
      {
        "word": "từ nối",
        "note": "also, however, for example, then",
        "examples": [
          "“**However**, tickets are limited.” → câu trước phải là điều ngược lại"
        ]
      },
      {
        "word": "the + danh từ",
        "note": "vật đã được nhắc",
        "examples": [
          "“**The** award was given...” → câu trước có an award"
        ]
      },
      {
        "word": "thứ tự thời gian",
        "note": "first, later, finally, năm",
        "examples": [
          "xếp theo dòng thời gian của bài"
        ]
      }
    ],
    "details": [
      {
        "title": "Các bước",
        "text": "Một: gạch từ dính trong câu. Hai: xem câu trước mỗi vị trí. Ba: đọc cả ba câu liền nhau để kiểm tra.",
        "examples": [
          "Câu cho sẵn: “**She** previously worked in Tokyo.” → vị trí ngay sau câu giới thiệu **Ms. Ito**"
        ]
      },
      {
        "title": "Làm cùng lúc với câu chi tiết",
        "text": "Đọc trước câu cho sẵn, rồi vừa đọc bài vừa thử ở mỗi vị trí.",
        "examples": [
          "Không phải đọc lại bài lần thứ hai."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Chỉ xem câu trước vị trí.",
        "right": "Xem cả câu sau.",
        "why": "Chèn sai sẽ cắt đôi hai câu đang dính nhau."
      },
      {
        "wrong": "Chọn chỗ có cùng một từ.",
        "right": "Chọn chỗ câu đọc trôi chảy.",
        "why": "Cùng từ chưa chắc cùng ý."
      }
    ],
    "tip": "Tìm trong câu cho sẵn một từ “dính” với câu trước. Tìm được nó là biết vị trí."
  }$$),
  (6, 'Chats', $${
    "intro": "Đề mới có hai bài trò chuyện: tin nhắn hai người và trò chuyện nhiều người. Câu ngắn, dễ đọc, nhưng có câu hỏi ý thật của một tin nhắn.",
    "cards": [
      {
        "word": "At 10:14, what does Ms. Lee mean when she writes",
        "note": "đọc tin ngay trước lúc đó",
        "examples": [
          "“Can you cover my shift?” – “**You bet.**” → đồng ý"
        ]
      },
      {
        "word": "ai làm gì",
        "note": "mỗi người một việc, đừng lẫn tên",
        "examples": [
          "Tom: I'll call them. **Ana**: I'll print it."
        ]
      },
      {
        "word": "vấn đề và cách giải quyết",
        "note": "đầu bài có vấn đề, cuối bài có việc sẽ làm",
        "examples": [
          "I'm stuck in traffic. → Start without me."
        ]
      },
      {
        "word": "câu nói ngắn",
        "note": "nghĩa theo chuyện",
        "examples": [
          "**Got it.**",
          "**Will do.**",
          "**No worries.**",
          "**I'm on it.**"
        ]
      }
    ],
    "details": [
      {
        "title": "Các câu ngắn nên thuộc",
        "text": "Những câu này hay bị hỏi ý.",
        "examples": [
          "**That works.** (được đấy)",
          "**Not a chance.** (không đời nào)",
          "**You can say that again.** (đồng ý hẳn)",
          "**Never mind.** (thôi bỏ đi)",
          "**I'll see what I can do.** (để tôi thử)"
        ]
      },
      {
        "title": "Giờ gửi có ích",
        "text": "Giờ gửi giúp tìm đúng tin và biết việc nào trước, việc nào sau.",
        "examples": [
          "9:02 hỏi, 9:03 đáp: tin 9:03 trả lời tin **9:02**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Dịch từng chữ của tin nhắn.",
        "right": "Hỏi: người này đồng ý, từ chối hay ngạc nhiên?",
        "why": "“Sure thing” nghĩa là đồng ý, không phải “điều chắc chắn”."
      },
      {
        "wrong": "Chỉ đọc đúng tin được hỏi.",
        "right": "Đọc tin ngay trước nó.",
        "why": "Tin trước là câu hỏi, tin được hỏi là câu trả lời."
      }
    ],
    "tip": "Đọc như đọc tin nhắn thật: ai nhắn, nhắn cho ai, xin điều gì."
  }$$),
  (6, 'Two and three texts', $${
    "intro": "25 câu cuối dùng hai hoặc ba bài liên quan nhau, ví dụ quảng cáo, đơn hàng và email phàn nàn. Mỗi nhóm có 5 câu, trong đó một hoặc hai câu phải ghép thông tin.",
    "cards": [
      {
        "word": "bài đôi",
        "note": "2 nhóm, câu 176–185",
        "examples": [
          "email + lịch trình"
        ]
      },
      {
        "word": "bài ba",
        "note": "3 nhóm, câu 186–200",
        "examples": [
          "quảng cáo + hóa đơn + email"
        ]
      },
      {
        "word": "câu ghép",
        "note": "mỗi bài cho một nửa thông tin",
        "examples": [
          "Bài 1: màu xanh là loại **lớn**. Bài 2: cô ấy mua màu **xanh**. → cô ấy mua loại **lớn**"
        ]
      },
      {
        "word": "điểm chung",
        "note": "cùng tên, cùng ngày, cùng mã hàng",
        "examples": [
          "tìm từ có mặt ở cả hai bài"
        ]
      }
    ],
    "details": [
      {
        "title": "Cách nhận ra câu ghép",
        "text": "Tìm thấy thông tin mà lựa chọn không có đúng từ đó thì phải sang bài kia tra tiếp.",
        "examples": [
          "Email: “I'll take the **morning** class.” Lựa chọn là **tên giáo viên** → sang lịch, tìm lớp buổi sáng."
        ]
      },
      {
        "title": "Thứ tự làm",
        "text": "Đọc lướt loại và tiêu đề của cả hai, ba bài. Làm câu chỉ cần một bài trước, câu ghép sau.",
        "examples": [
          "Câu hỏi ghi “**According to the first e-mail**” → chỉ cần một bài."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Đọc kỹ cả ba bài rồi mới xem câu hỏi.",
        "right": "Lướt, đọc câu hỏi, rồi tìm.",
        "why": "Ba bài dài khoảng 500 từ, đọc hai lần là hết giờ."
      },
      {
        "wrong": "Chọn thông tin cũ.",
        "right": "Xem bài sau có sửa bài trước không.",
        "why": "Email sau thường đổi ngày hoặc số lượng của bài đầu."
      }
    ],
    "tip": "Trước khi trả lời, hỏi: các bài này nối với nhau bằng gì? Thường là một tên người, một ngày hoặc một món hàng."
  }$$),
  (6, 'Use your time', $${
    "intro": "Rất nhiều người không làm kịp 15 đến 20 câu cuối. Chia thời gian từ đầu sẽ giữ được chỗ điểm này.",
    "cards": [
      {
        "word": "Part 5",
        "note": "30 câu",
        "examples": [
          "khoảng **10 phút**"
        ]
      },
      {
        "word": "Part 6",
        "note": "16 câu",
        "examples": [
          "khoảng **8 đến 10 phút**"
        ]
      },
      {
        "word": "Part 7, bài đơn",
        "note": "29 câu",
        "examples": [
          "khoảng **25 đến 28 phút**"
        ]
      },
      {
        "word": "Part 7, bài đôi và ba",
        "note": "25 câu",
        "examples": [
          "khoảng **25 đến 28 phút**"
        ]
      }
    ],
    "details": [
      {
        "title": "Hai mốc để xem đồng hồ",
        "text": "Sau 20 phút: phải xong Part 6. Khi còn 28 phút: bắt đầu câu 176. Trễ mốc thì bỏ câu khó, không cố.",
        "examples": [
          "phút **20** → câu 147",
          "còn **28 phút** → câu 176"
        ]
      },
      {
        "title": "Bỏ câu nào trước",
        "text": "Bỏ câu NOT và câu suy luận của bài dài. Giữ câu mục đích, câu chi tiết và câu nghĩa của từ vì chúng nhanh.",
        "examples": [
          "giữ: **purpose, when, where, closest in meaning**",
          "bỏ sau: **NOT, suggested**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Làm lần lượt và kẹt ở một bài khó.",
        "right": "Mỗi câu quá một phút rưỡi thì tô tạm và đi tiếp.",
        "why": "Bài sau có thể dễ hơn nhiều."
      },
      {
        "wrong": "Tập đọc không bấm giờ mãi.",
        "right": "Lúc đầu hiểu cho chắc, sau đó tập có bấm giờ.",
        "why": "Đúng nhưng chậm vẫn mất điểm trong phòng thi."
      }
    ],
    "tip": "Khi còn 5 phút, dừng đọc và tô hết các câu trống. Không bao giờ nộp bài có ô trắng."
  }$$)
) AS data (stage, title, body) WHERE lessons.stage = data.stage AND lessons.title = data.title;

-- Questions of the lessons that were split go to the lesson they practice.
UPDATE questions SET lesson_id = lessons.id FROM (VALUES
  ('The new manager introduced _____ to the team this morning.', 'Myself, yourself'),
  ('Mr. Tanaka prepared the whole report by _____.', 'Myself, yourself'),
  ('Please help _____ to coffee and snacks in the lobby.', 'Myself, yourself'),
  ('Mr. Park is not at his desk because he _____ with a client right now.', 'Present continuous'),
  ('The elevator is out of order, so everyone _____ the stairs today.', 'Present continuous'),
  ('Look! The workers _____ a new sign on the building.', 'Present continuous'),
  ('The new branch _____ next month.', 'Will and going to'),
  ('The conference room is _____ right now, so please use Room 3.', 'Passive: being and been'),
  ('All orders _____ within two days of payment.', 'Passive with will, can, must'),
  ('The hotel _____ we stayed last summer is now closed.', 'Where, when, why'),
  ('Friday is the day _____ most employees work from home.', 'Where, when, why'),
  ('The museum _____ we visited yesterday was free.', 'Where, when, why'),
  ('If I had more time, I _____ a cooking class.', 'If, type 2'),
  ('The movie was so _____ (excite) that nobody left.', 'Interested or interesting'),
  ('Customers were _____ (please) with the service.', 'Interested or interesting'),
  ('Your ticket is _____ (value) for one month. (còn hiệu lực)', 'Adjectives that look alike'),
  ('Chúng tôi quan tâm đến công việc này.
(we / be / interest / in this job)', 'Interested or interesting'),
  ('Đó là một cuộc họp dài và mệt mỏi.
(it / be / a long and / tire / meeting)', 'Interested or interesting'),
  ('Cô ấy trông mệt.
(she / look / tire)', 'Interested or interesting'),
  ('Ms. Han fixed the printer _____ (she). (tự tay)', 'Myself, yourself'),
  ('The workers introduced _____ (they) to the visitors.', 'Myself, yourself'),
  ('I made this cake all by _____ (I).', 'Myself, yourself'),
  ('Anh ấy sống một mình.
(he / live / by / he)', 'Myself, yourself'),
  ('Chúng tôi đã tự làm trang web.
(we / make / the website / we)', 'Myself, yourself'),
  ('The technicians _____ (repair) the elevator right now.', 'Present continuous'),
  ('Cô ấy đang nói chuyện điện thoại.
(she / talk / on the phone / now)', 'Present continuous'),
  ('Prices _____ (rise) since January.', 'Present perfect'),
  ('He _____ (drive) home when the rain started.', 'Past continuous'),
  ('Ms. Vo _____ (work) for this company for five years. She still works here.', 'Present perfect'),
  ('Tôi chưa bao giờ đến Nhật Bản.
(I / never / be / to Japan)', 'Present perfect'),
  ('The store _____ (open) again next Monday. (will)', 'Will and going to'),
  ('By next June, he will _____ (work) here for ten years.', 'Will be doing, will have done'),
  ('Cửa hàng sẽ đóng cửa ngày mai.
(the store / will / be / closed / tomorrow)', 'Will and going to'),
  ('The results will _____ (announce) tomorrow.', 'Passive with will, can, must'),
  ('The road is _____ (repair) right now.', 'Passive: being and been'),
  ('All the tickets have _____ (sell).', 'Passive: being and been'),
  ('Payments must _____ (make) by Friday.', 'Passive with will, can, must'),
  ('Đơn hàng của bạn đã được gửi.
(your order / have / be / ship)', 'Passive: being and been'),
  ('Cuộc họp sẽ được tổ chức vào thứ Hai.
(the meeting / will / be / hold / on Monday)', 'Passive with will, can, must'),
  ('Tòa nhà đang được sơn.
(the building / be / paint / now)', 'Passive: being and been'),
  ('This is the office _____ I had my interview.', 'Where, when, why'),
  ('Monday is the day _____ we clean the store.', 'Where, when, why'),
  ('She works for a company _____ sells tea.', 'Who, which, that'),
  ('Đây là nhà hàng nơi chúng tôi gặp nhau.
(this / be / the restaurant / where / we / meet)', 'Where, when, why'),
  ('Bạn có nhớ ngày chúng ta bắt đầu không?
(you / remember / the day / when / we / start)', 'Where, when, why'),
  ('If she were here, she _____ (know) what to do.', 'If, type 2'),
  ('If we had left earlier, we would have _____ (arrive) on time.', 'If, type 3'),
  ('Nếu tôi có tiền, tôi sẽ mua nó. (nhưng tôi không có)
(if / I / have / money / I / would / buy / it)', 'If, type 2'),
  ('It is the _____ (good) restaurant in town.', 'The cheapest, the most'),
  ('Our new office is not as _____ (large) as the old one.', 'As fast as'),
  ('Đây là phòng lớn nhất.
(this / be / the / large / room)', 'The cheapest, the most'),
  ('Anh ấy bận như tôi.
(he / be / as / busy / as / I)', 'As fast as')
) AS data (prompt, title) JOIN lessons ON lessons.stage = 3 AND lessons.title = data.title WHERE questions.source = 'LuckySwan' AND questions.prompt = data.prompt;

-- words: the choices of a choice, or every right answer that is typed
WITH data (stage, title, kind, prompt, words, answer, explanation) AS (VALUES
  (3, 'Adjectives', 'choice', 'We are looking for a _____ place to hold the party.', ARRAY['comfort', 'comfortably', 'comfortable', 'comforting to'], 3::int, 'Trước danh từ place cần tính từ.'),
  (3, 'Adjectives', 'choice', 'The new software is very _____.', ARRAY['use', 'useful', 'usefully', 'user'], 2, 'Sau is very cần tính từ.'),
  (3, 'Adjectives', 'choice', 'Did you notice anything _____ about the report?', ARRAY['strange', 'strangely', 'stranger', 'strangeness'], 1, 'Sau anything dùng tính từ: anything strange.'),
  (3, 'Adjectives', 'choice', 'All visitors must take a _____ training course.', ARRAY['two-days', 'two-day', 'two day''s', 'two-daily'], 2, 'Hai từ nối bằng gạch ngang, day không thêm s.'),
  (3, 'Adjectives', 'choice', 'The soup smells _____.', ARRAY['deliciously', 'delicacy', 'taste', 'delicious'], 4, 'Smell là động từ trạng thái, sau nó dùng tính từ.'),
  (3, 'Adjectives', 'fill', 'Please be _____ (care) with the glass boxes.', ARRAY['careful'], NULL, 'Sau be cần tính từ.'),
  (3, 'Adjectives', 'fill', 'It was a very _____ (use) meeting.', ARRAY['useful'], NULL, 'Trước danh từ meeting cần tính từ.'),
  (3, 'Adjectives', 'fill', 'Driving in the snow can be _____ (danger).', ARRAY['dangerous'], NULL, 'Sau be cần tính từ, đuôi ous.'),
  (3, 'Adjectives', 'fill', 'Their prices are _____ (reason). (hợp lý)', ARRAY['reasonable'], NULL, 'Reasonable là hợp lý, đuôi able.'),
  (3, 'Adjectives', 'fill', 'He has a _____ (nation) sales award.', ARRAY['national'], NULL, 'Trước danh từ award cần tính từ, đuôi al.'),
  (3, 'Adjectives', 'write', 'Đó là một thành phố đẹp.
(it / be / a / beautiful / city)', ARRAY['It is a beautiful city.'], NULL, 'Tính từ đứng trước danh từ.'),
  (3, 'Adjectives', 'write', 'Văn phòng mới trông rộng.
(the new office / look / large)', ARRAY['The new office looks large.'], NULL, 'Look + tính từ. Office số ít nên thêm s.'),
  (3, 'Adjectives', 'write', 'Tôi cần một thứ gì đó rẻ.
(I / need / something / cheap)', ARRAY['I need something cheap.'], NULL, 'Tính từ đứng sau something.'),
  (3, 'Adjectives', 'write', 'Chúng tôi có một giờ nghỉ mười phút.
(we / have / a / ten-minute / break)', ARRAY['We have a ten-minute break.'], NULL, 'Ten-minute, minute không thêm s.'),
  (3, 'Interested or interesting', 'choice', 'The guests were _____ with the service.', ARRAY['disappointing', 'disappoint', 'disappointed', 'disappointment'], 3, 'Khách có cảm xúc nên dùng ed.'),
  (3, 'Interested or interesting', 'choice', 'The instructions were so _____ that nobody could follow them.', ARRAY['confusing', 'confused', 'confuse', 'confusedly'], 1, 'Hướng dẫn gây rối nên dùng ing.'),
  (3, 'Interested or interesting', 'choice', 'We received several _____ packages last week.', ARRAY['damaging', 'damaged', 'damage', 'damages'], 2, 'Gói hàng bị hỏng nên dùng ed.'),
  (3, 'Interested or interesting', 'choice', 'It was an _____ trip, and everyone slept on the bus.', ARRAY['exhausted', 'exhaust', 'exhaustion', 'exhausting'], 4, 'Chuyến đi gây mệt nên dùng ing.'),
  (3, 'Interested or interesting', 'choice', 'Anyone _____ in the position should call Ms. Baker.', ARRAY['interesting', 'interest', 'interested', 'interests'], 3, 'Người quan tâm: interested in.'),
  (3, 'Interested or interesting', 'fill', 'The results were _____ (surprise). Nobody expected them.', ARRAY['surprising'], NULL, 'Kết quả gây ngạc nhiên nên dùng ing.'),
  (3, 'Interested or interesting', 'fill', 'I was _____ (confuse) by the map.', ARRAY['confused'], NULL, 'Tôi có cảm xúc nên dùng ed.'),
  (3, 'Interested or interesting', 'fill', 'She gave an _____ (interest) talk about design.', ARRAY['interesting'], NULL, 'Bài nói gây thích thú nên dùng ing.'),
  (3, 'Interested or interesting', 'fill', 'The children are _____ (excite) about the trip.', ARRAY['excited'], NULL, 'Trẻ em có cảm xúc nên dùng ed.'),
  (3, 'Interested or interesting', 'fill', 'Fuel costs are a _____ (grow) problem.', ARRAY['growing'], NULL, 'Vấn đề đang lớn dần nên dùng ing.'),
  (3, 'Interested or interesting', 'write', 'Tôi chán.
(I / be / bore)', ARRAY['I am bored.'], NULL, 'Cảm xúc của người thì dùng ed.'),
  (3, 'Interested or interesting', 'write', 'Bộ phim thú vị.
(the movie / be / interest)', ARRAY['The movie is interesting.', 'The movie was interesting.'], NULL, 'Vật gây cảm xúc thì dùng ing.'),
  (3, 'Interested or interesting', 'write', 'Khách hàng hài lòng.
(the customers / be / satisfy)', ARRAY['The customers are satisfied.', 'The customers were satisfied.'], NULL, 'Satisfy thêm ed thành satisfied.'),
  (3, 'Interested or interesting', 'write', 'Đó là một ngày mệt mỏi.
(it / be / a / tire / day)', ARRAY['It was a tiring day.', 'It is a tiring day.'], NULL, 'Ngày gây mệt nên dùng tiring.'),
  (3, 'Mine, yours, theirs', 'choice', 'Our products are cheaper than _____.', ARRAY['they', 'their', 'them', 'theirs'], 4, 'Theirs = their products.'),
  (3, 'Mine, yours, theirs', 'choice', 'Is this umbrella _____ or Mr. Kim''s?', ARRAY['your', 'yours', 'you', 'yourself'], 2, 'Sau chỗ trống không có danh từ nên dùng yours.'),
  (3, 'Mine, yours, theirs', 'choice', 'The hotel has improved _____ service this year.', ARRAY['its', 'it''s', 'it', 'itself'], 1, 'Trước danh từ service cần từ chỉ sở hữu: its.'),
  (3, 'Mine, yours, theirs', 'choice', 'An old classmate of _____ works at this bank.', ARRAY['her', 'she', 'hers', 'herself'], 3, 'Cụm a classmate of hers.'),
  (3, 'Mine, yours, theirs', 'choice', 'Please send me _____ address.', ARRAY['yours', 'you', 'yourself', 'your'], 4, 'Có danh từ address phía sau nên dùng your.'),
  (3, 'Mine, yours, theirs', 'fill', 'Your seat is in row 3 and _____ (I) is in row 7.', ARRAY['mine'], NULL, 'Mine = my seat.'),
  (3, 'Mine, yours, theirs', 'fill', 'The company moved _____ (it) office last year.', ARRAY['its'], NULL, 'Trước danh từ office dùng its.'),
  (3, 'Mine, yours, theirs', 'fill', 'These tickets are _____ (they).', ARRAY['theirs'], NULL, 'Không có danh từ phía sau nên dùng theirs.'),
  (3, 'Mine, yours, theirs', 'write', 'Cái ghế này là của cô ấy.
(this chair / be / she)', ARRAY['This chair is hers.'], NULL, 'Đứng một mình thì dùng hers.'),
  (3, 'Mine, yours, theirs', 'write', 'Một người bạn của tôi làm ở đây.
(a friend / of / I / work / here)', ARRAY['A friend of mine works here.'], NULL, 'A friend of mine, số ít nên works.'),
  (3, 'Myself, yourself', 'choice', 'Ms. Ito designed the logo _____.', ARRAY['her', 'hers', 'she', 'herself'], 4, 'Bỏ chỗ trống câu vẫn đủ nên dùng herself để nhấn mạnh.'),
  (3, 'Myself, yourself', 'choice', 'I prefer to check the numbers _____.', ARRAY['myself', 'my', 'mine', 'I'], 1, 'Tự mình kiểm tra.'),
  (3, 'Myself, yourself', 'choice', 'The guests enjoyed _____ at the garden party.', ARRAY['them', 'theirs', 'themselves', 'their'], 3, 'Enjoy themselves là chơi vui.'),
  (3, 'Myself, yourself', 'choice', 'Nobody helped him. He did it by _____.', ARRAY['him', 'himself', 'his', 'he'], 2, 'By himself là một mình.'),
  (3, 'Myself, yourself', 'choice', 'Mr. Vu and _____ will meet the client tomorrow.', ARRAY['me', 'myself', 'mine', 'I'], 4, 'Đây là chủ ngữ nên dùng I.'),
  (3, 'Myself, yourself', 'fill', 'Please make _____ (you) at home. (nói với một người)', ARRAY['yourself'], NULL, 'Make yourself at home là cứ tự nhiên như ở nhà.'),
  (3, 'Myself, yourself', 'fill', 'The computer turns _____ (it) off at night.', ARRAY['itself'], NULL, 'Máy tự tắt chính nó.'),
  (3, 'Myself, yourself', 'fill', 'We painted the office _____ (we).', ARRAY['ourselves'], NULL, 'Tự chúng tôi làm.'),
  (3, 'Myself, yourself', 'write', 'Cô ấy đi du lịch một mình.
(she / travel / by / she)', ARRAY['She travels by herself.', 'She is traveling by herself.', 'She traveled by herself.'], NULL, 'By herself là một mình.'),
  (3, 'Myself, yourself', 'write', 'Họ tự giới thiệu.
(they / introduce / they)', ARRAY['They introduced themselves.', 'They introduce themselves.'], NULL, 'Người làm và người nhận là một nên dùng themselves.'),
  (3, 'Present simple', 'choice', 'Ms. Tran _____ the sales report every Friday.', ARRAY['send', 'sends', 'sending', 'is sent'], 2, 'Every Friday là thói quen, Ms. Tran là một người nên thêm s.'),
  (3, 'Present simple', 'choice', 'The museum _____ on Mondays.', ARRAY['is not opening', 'not open', 'does not open', 'do not open'], 3, 'Lịch cố định, chủ ngữ số ít: does not + động từ nguyên.'),
  (3, 'Present simple', 'choice', 'How often _____ the elevator need service?', ARRAY['does', 'do', 'is', 'has'], 1, 'The elevator là số ít, câu hỏi dùng does.'),
  (3, 'Present simple', 'choice', 'These two boxes _____ to the marketing team.', ARRAY['belongs', 'is belonging', 'belonging', 'belong'], 4, 'Belong chỉ tình trạng, boxes là số nhiều.'),
  (3, 'Present simple', 'choice', 'Our flight _____ at 8:15 tomorrow morning.', ARRAY['departing', 'depart', 'departs', 'to depart'], 3, 'Lịch bay cố định dùng hiện tại đơn.'),
  (3, 'Present simple', 'fill', 'The office _____ (close) at six every day.', ARRAY['closes'], NULL, 'Every day là thói quen, office số ít nên thêm s.'),
  (3, 'Present simple', 'fill', 'Water _____ (freeze) at zero degrees.', ARRAY['freezes'], NULL, 'Sự thật dùng hiện tại đơn.'),
  (3, 'Present simple', 'fill', 'Mr. Ha _____ (not, like) cold weather.', ARRAY['doesn''t like', 'does not like'], NULL, 'Mr. Ha là một người: doesn''t + động từ nguyên.'),
  (3, 'Present simple', 'fill', 'My colleagues often _____ (eat) lunch together.', ARRAY['eat'], NULL, 'Colleagues là số nhiều nên động từ giữ nguyên.'),
  (3, 'Present simple', 'fill', 'She _____ (study) English every evening.', ARRAY['studies'], NULL, 'Phụ âm + y đổi thành ies.'),
  (3, 'Present simple', 'write', 'Xe buýt này có dừng ở đây không?
(this bus / stop / here)', ARRAY['Does this bus stop here?'], NULL, 'Does + chủ ngữ + động từ nguyên.'),
  (3, 'Present simple', 'write', 'Chúng tôi không làm việc vào Chủ nhật.
(we / not / work / on Sundays)', ARRAY['We don''t work on Sundays.', 'We do not work on Sundays.'], NULL, 'We đi với don''t.'),
  (3, 'Present simple', 'write', 'Cửa hàng mở cửa lúc chín giờ.
(the store / open / at nine)', ARRAY['The store opens at nine.', 'The store opens at nine o''clock.'], NULL, 'Store số ít nên thêm s.'),
  (3, 'Present continuous', 'choice', 'Please be quiet. The manager _____ on the phone.', ARRAY['talks', 'talk', 'is talking', 'talked'], 3, 'Việc đang diễn ra lúc này.'),
  (3, 'Present continuous', 'choice', 'We _____ a new menu this month, so please give us your ideas.', ARRAY['are testing', 'tests', 'tested by', 'be testing'], 1, 'This month là việc tạm thời, we đi với are.'),
  (3, 'Present continuous', 'choice', 'The company is currently _____ for a new accountant.', ARRAY['look', 'looks', 'looked', 'looking'], 4, 'Is currently + V-ing.'),
  (3, 'Present continuous', 'choice', '_____ Ms. Bui meeting the visitors at the airport tomorrow?', ARRAY['Does', 'Is', 'Do', 'Has'], 2, 'Lịch hẹn đã sắp: Is + chủ ngữ + V-ing.'),
  (3, 'Present continuous', 'choice', 'I _____ what you mean.', ARRAY['am understanding', 'understanding', 'understand', 'understands'], 3, 'Understand chỉ tình trạng nên không dùng tiếp diễn.'),
  (3, 'Present continuous', 'fill', 'Look! It _____ (snow).', ARRAY['is snowing', '''s snowing'], NULL, 'Look! báo việc đang xảy ra.'),
  (3, 'Present continuous', 'fill', 'They _____ (build) a bridge near my house this year.', ARRAY['are building', '''re building'], NULL, 'Việc tạm thời trong năm nay.'),
  (3, 'Present continuous', 'fill', 'Mr. Cho is _____ (write) an email at the moment.', ARRAY['writing'], NULL, 'Write bỏ e rồi thêm ing.'),
  (3, 'Present continuous', 'fill', 'Why _____ you waiting outside? (điền be)', ARRAY['are'], NULL, 'You đi với are.'),
  (3, 'Present continuous', 'fill', 'I _____ (not, use) this chair. Please take it.', ARRAY['am not using', '''m not using'], NULL, 'Lúc này tôi không dùng.'),
  (3, 'Present continuous', 'write', 'Họ đang đợi xe buýt.
(they / wait / for the bus)', ARRAY['They are waiting for the bus.'], NULL, 'Are + V-ing.'),
  (3, 'Present continuous', 'write', 'Bạn đang làm gì vậy?
(what / you / do)', ARRAY['What are you doing?'], NULL, 'Từ để hỏi + are + you + V-ing.'),
  (3, 'Present continuous', 'write', 'Hôm nay cô ấy không làm việc.
(she / not / work / today)', ARRAY['She is not working today.', 'She isn''t working today.'], NULL, 'Is not + V-ing.'),
  (3, 'Present continuous', 'write', 'Tối nay tôi sẽ ăn tối với một khách hàng. (đã hẹn)
(I / have / dinner / with a client / tonight)', ARRAY['I am having dinner with a client tonight.'], NULL, 'Lịch hẹn đã sắp dùng tiếp diễn. Have bỏ e thêm ing.'),
  (3, 'Past simple', 'choice', 'The team _____ the project two days ago.', ARRAY['finishes', 'has finished', 'finished', 'will finish'], 3, 'Two days ago là lúc cụ thể trong quá khứ.'),
  (3, 'Past simple', 'choice', 'Did Mr. Lam _____ the contract yesterday?', ARRAY['sign', 'signed', 'signs', 'signing'], 1, 'Sau did là động từ nguyên.'),
  (3, 'Past simple', 'choice', 'Sales _____ sharply last quarter.', ARRAY['rise', 'rose', 'risen', 'have risen'], 2, 'Last quarter là quá khứ. Rise → rose.'),
  (3, 'Past simple', 'choice', 'There _____ only five people at the meeting last night.', ARRAY['was', 'are', 'been', 'were'], 4, 'Five people là số nhiều, last night là quá khứ.'),
  (3, 'Past simple', 'choice', 'The store did not _____ any umbrellas last month.', ARRAY['sold', 'sells', 'sell', 'selling'], 3, 'Sau did not là động từ nguyên.'),
  (3, 'Past simple', 'fill', 'We _____ (buy) a new printer last week.', ARRAY['bought'], NULL, 'Buy → bought.'),
  (3, 'Past simple', 'fill', 'The train _____ (leave) ten minutes ago.', ARRAY['left'], NULL, 'Leave → left.'),
  (3, 'Past simple', 'fill', 'She _____ (not, call) me yesterday.', ARRAY['did not call', 'didn''t call'], NULL, 'Did not + động từ nguyên.'),
  (3, 'Past simple', 'fill', 'My first job _____ (be) in a bakery.', ARRAY['was'], NULL, 'Job là số ít, quá khứ của be là was.'),
  (3, 'Past simple', 'fill', 'They _____ (hold) the event in Da Nang in 2019.', ARRAY['held'], NULL, 'Hold → held.'),
  (3, 'Past simple', 'write', 'Bạn có nhận được email của tôi không?
(you / get / my email)', ARRAY['Did you get my email?'], NULL, 'Did + chủ ngữ + động từ nguyên.'),
  (3, 'Past simple', 'write', 'Hôm qua tôi không đi làm.
(I / not / go / to work / yesterday)', ARRAY['I did not go to work yesterday.', 'I didn''t go to work yesterday.'], NULL, 'Did not + động từ nguyên.'),
  (3, 'Past simple', 'write', 'Công ty mở văn phòng đầu tiên năm 2010.
(the company / open / its first office / in 2010)', ARRAY['The company opened its first office in 2010.'], NULL, 'In 2010 là lúc cụ thể.'),
  (3, 'Past continuous', 'choice', 'The storm began while the workers _____ the roof.', ARRAY['repair', 'were repairing', 'are repairing', 'repaired by'], 2, 'Sau while là việc đang dở trong quá khứ.'),
  (3, 'Past continuous', 'choice', 'I was leaving the building when I _____ Mr. Lee.', ARRAY['was seeing', 'see', 'saw', 'seen'], 3, 'Việc ngắn xen vào dùng quá khứ đơn.'),
  (3, 'Past continuous', 'choice', 'What _____ you doing at eight last night?', ARRAY['were', 'did', 'was', 'are'], 1, 'You đi với were, lúc cụ thể trong quá khứ.'),
  (3, 'Past continuous', 'choice', 'While Ms. Dinh was speaking, everyone _____ notes.', ARRAY['is taking', 'take', 'takes', 'was taking'], 4, 'Hai việc cùng lúc trong quá khứ, everyone là số ít.'),
  (3, 'Past continuous', 'choice', 'The computer crashed while I _____ the file.', ARRAY['am saving', 'was saving', 'have saved', 'save'], 2, 'Đang lưu dở thì máy hỏng.'),
  (3, 'Past continuous', 'fill', 'She fell while she _____ (run) for the bus.', ARRAY['was running'], NULL, 'Việc dài đang dở: was + V-ing. Run gấp đôi n.'),
  (3, 'Past continuous', 'fill', 'We were having lunch when the fire alarm _____ (ring).', ARRAY['rang'], NULL, 'Việc ngắn xen vào: ring → rang.'),
  (3, 'Past continuous', 'fill', 'At this time yesterday, they _____ (fly) to Tokyo.', ARRAY['were flying'], NULL, 'Đang diễn ra tại một lúc trong quá khứ.'),
  (3, 'Past continuous', 'fill', 'It _____ (rain) when I woke up.', ARRAY['was raining'], NULL, 'Trời đang mưa lúc tôi thức dậy.'),
  (3, 'Past continuous', 'fill', 'He cut his hand while he _____ (open) the box.', ARRAY['was opening'], NULL, 'Việc dài sau while.'),
  (3, 'Past continuous', 'write', 'Lúc bạn gọi, tôi đang lái xe.
(I / drive / when / you / call)', ARRAY['I was driving when you called.', 'When you called, I was driving.'], NULL, 'Lái xe là việc dài, gọi là việc ngắn.'),
  (3, 'Past continuous', 'write', 'Họ đang làm gì lúc mười giờ?
(what / they / do / at ten)', ARRAY['What were they doing at ten?', 'What were they doing at ten o''clock?'], NULL, 'They đi với were.'),
  (3, 'Past continuous', 'write', 'Trời đang mưa sáng nay lúc chúng tôi rời đi.
(it / rain / when / we / leave / this morning)', ARRAY['It was raining when we left this morning.'], NULL, 'Mưa đang dở, rời đi là việc ngắn.'),
  (3, 'Past continuous', 'write', 'Trong khi tôi đang đợi, tôi đọc một cuốn sách.
(while / I / wait / I / read / a book)', ARRAY['While I was waiting, I read a book.'], NULL, 'Sau while là việc đang dở. Read ở quá khứ viết giống hiện tại.'),
  (3, 'Present perfect', 'choice', 'Mr. Quang _____ for this company since 2012.', ARRAY['works', 'worked', 'has worked', 'is working'], 3, 'Since 2012 và còn tiếp: has + V3.'),
  (3, 'Present perfect', 'choice', 'The price of coffee _____ over the past three years.', ARRAY['has doubled', 'doubles', 'is doubling', 'double'], 1, 'Over the past three years đi với hiện tại hoàn thành.'),
  (3, 'Present perfect', 'choice', 'We have not _____ a reply yet.', ARRAY['receive', 'receiving', 'receives', 'received'], 4, 'Have not + V3.'),
  (3, 'Present perfect', 'choice', 'The visitors have _____ arrived. They are in the lobby.', ARRAY['yet', 'just', 'ever', 'since'], 2, 'Just đứng giữa have và V3: vừa mới.'),
  (3, 'Present perfect', 'choice', 'How long _____ you been a member of the gym?', ARRAY['did', 'are', 'have', 'do'], 3, 'How long + have you been.'),
  (3, 'Present perfect', 'fill', 'I _____ (never, be) to Australia.', ARRAY['have never been', '''ve never been'], NULL, 'Never đứng giữa have và V3.'),
  (3, 'Present perfect', 'fill', 'The company _____ (hire) twenty people so far this year.', ARRAY['has hired'], NULL, 'So far đi với hiện tại hoàn thành.'),
  (3, 'Present perfect', 'fill', 'They have _____ (know) each other for years.', ARRAY['known'], NULL, 'Know → knew → known.'),
  (3, 'Present perfect', 'fill', 'It has been _____ (rain) since this morning.', ARRAY['raining'], NULL, 'Has been + V-ing: còn đang mưa.'),
  (3, 'Present perfect', 'fill', '_____ (you, finish) the report yet?', ARRAY['Have you finished'], NULL, 'Yet trong câu hỏi: Have you + V3.'),
  (3, 'Present perfect', 'write', 'Chúng tôi đã sống ở đây mười năm (vẫn còn sống).
(we / live / here / for ten years)', ARRAY['We have lived here for ten years.', 'We have been living here for ten years.'], NULL, 'For ten years và còn tiếp.'),
  (3, 'Present perfect', 'write', 'Bạn đã bao giờ đến Hàn Quốc chưa?
(you / ever / be / to Korea)', ARRAY['Have you ever been to Korea?'], NULL, 'Have you ever + V3.'),
  (3, 'Present perfect', 'write', 'Cô ấy vừa mới rời văn phòng.
(she / just / leave / the office)', ARRAY['She has just left the office.'], NULL, 'Has just + V3.'),
  (3, 'Present perfect', 'write', 'Tôi vẫn chưa gặp quản lý mới.
(I / not / meet / the new manager / yet)', ARRAY['I have not met the new manager yet.', 'I haven''t met the new manager yet.'], NULL, 'Haven''t + V3 + yet.'),
  (3, 'Past perfect', 'choice', 'By the time the police arrived, the thief _____.', ARRAY['escapes', 'has escaped', 'had escaped', 'escaping'], 3, 'Việc trốn xảy ra trước khi cảnh sát đến.'),
  (3, 'Past perfect', 'choice', 'Mr. Kent _____ in sales for ten years before he became a manager.', ARRAY['had worked', 'works', 'has worked', 'is working'], 1, 'Làm việc trước, lên quản lý sau.'),
  (3, 'Past perfect', 'choice', 'She realized that she _____ her passport at home.', ARRAY['leaves', 'has left', 'will leave', 'had left'], 4, 'Quên hộ chiếu xảy ra trước lúc nhận ra.'),
  (3, 'Past perfect', 'choice', 'The tickets had _____ sold out when we tried to buy some.', ARRAY['yet', 'already', 'since', 'ever'], 2, 'Had already + V3.'),
  (3, 'Past perfect', 'choice', 'After the guests _____, we cleaned the hall.', ARRAY['have left', 'leave', 'had left', 'will leave'], 3, 'Khách về trước, dọn sau.'),
  (3, 'Past perfect', 'fill', 'When I got to the bank, it had _____ (close).', ARRAY['closed'], NULL, 'Had + V3.'),
  (3, 'Past perfect', 'fill', 'He was tired because he _____ (not, sleep) well.', ARRAY['had not slept', 'hadn''t slept'], NULL, 'Ngủ không ngon xảy ra trước lúc mệt.'),
  (3, 'Past perfect', 'fill', 'By the time we arrived, they _____ (eat) everything.', ARRAY['had eaten'], NULL, 'Ăn hết trước khi chúng tôi đến.'),
  (3, 'Past perfect', 'fill', 'I had never _____ (fly) before that trip.', ARRAY['flown'], NULL, 'Fly → flew → flown.'),
  (3, 'Past perfect', 'fill', 'She said she _____ (send) the package the day before.', ARRAY['had sent'], NULL, 'Gửi trước lúc nói.'),
  (3, 'Past perfect', 'write', 'Khi chúng tôi đến, cuộc họp đã bắt đầu rồi.
(when / we / arrive / the meeting / already / start)', ARRAY['When we arrived, the meeting had already started.'], NULL, 'Cuộc họp bắt đầu trước nên dùng had + V3.'),
  (3, 'Past perfect', 'write', 'Tôi không mua được vé vì chúng đã bán hết.
(I / could not / buy / a ticket / because / they / sell out)', ARRAY['I could not buy a ticket because they had sold out.', 'I couldn''t buy a ticket because they had sold out.'], NULL, 'Bán hết xảy ra trước.'),
  (3, 'Past perfect', 'write', 'Cô ấy đã rời đi trước khi tôi gọi.
(she / leave / before / I / call)', ARRAY['She had left before I called.', 'She left before I called.'], NULL, 'Có before thì had không bắt buộc, nhưng had rõ hơn.'),
  (3, 'Past perfect', 'write', 'Anh ấy chưa bao giờ làm quản lý trước đó.
(he / never / be / a manager / before that)', ARRAY['He had never been a manager before that.'], NULL, 'Had never + V3.'),
  (3, 'Will and going to', 'choice', 'The new library _____ next spring.', ARRAY['opened', 'has opened', 'will open', 'opening'], 3, 'Next spring là tương lai.'),
  (3, 'Will and going to', 'choice', 'Don''t worry. I _____ you with those bags.', ARRAY['will help', 'helped', 'help to', 'am help'], 1, 'Lời đề nghị ngay lúc nói dùng will.'),
  (3, 'Will and going to', 'choice', 'We are going _____ a farewell party for Ms. Reyes.', ARRAY['have', 'having', 'had', 'to have'], 4, 'Be going to + động từ nguyên.'),
  (3, 'Will and going to', 'choice', 'The manager will _____ the winner tomorrow.', ARRAY['announces', 'announce', 'announced', 'announcing'], 2, 'Sau will là động từ nguyên.'),
  (3, 'Will and going to', 'choice', 'Look at those clouds! It _____ rain.', ARRAY['will be', 'goes to', 'is going to', 'has gone to'], 3, 'Có dấu hiệu nên dùng is going to.'),
  (3, 'Will and going to', 'fill', 'The doctor will _____ (be) with you in five minutes.', ARRAY['be'], NULL, 'Sau will là động từ nguyên.'),
  (3, 'Will and going to', 'fill', 'They are going to _____ (hire) two designers.', ARRAY['hire'], NULL, 'Going to + động từ nguyên.'),
  (3, 'Will and going to', 'fill', 'I promise I _____ (not, be) late again. (dùng will)', ARRAY['won''t be', 'will not be'], NULL, 'Lời hứa: won''t + động từ nguyên.'),
  (3, 'Will and going to', 'fill', 'She is going _____ (visit) our factory next week.', ARRAY['to visit'], NULL, 'Is going to + động từ.'),
  (3, 'Will and going to', 'fill', 'Your order _____ (arrive) in two days. (dùng will)', ARRAY['will arrive'], NULL, 'In two days là tương lai.'),
  (3, 'Will and going to', 'write', 'Tôi sẽ gửi cho bạn địa chỉ.
(I / will / send / you / the address)', ARRAY['I will send you the address.', 'I''ll send you the address.'], NULL, 'Will + động từ nguyên.'),
  (3, 'Will and going to', 'write', 'Chúng tôi định mở một cửa hàng mới.
(we / be going to / open / a new store)', ARRAY['We are going to open a new store.', 'We''re going to open a new store.'], NULL, 'Kế hoạch đã định.'),
  (3, 'Will and going to', 'write', 'Bạn sẽ đến bữa tiệc chứ?
(will / you / come / to the party)', ARRAY['Will you come to the party?'], NULL, 'Will đứng trước chủ ngữ trong câu hỏi.'),
  (3, 'Will and going to', 'write', 'Cuộc họp sẽ không kéo dài.
(the meeting / will / not / be / long)', ARRAY['The meeting will not be long.', 'The meeting won''t be long.'], NULL, 'Will not be + tính từ.'),
  (3, 'Will be doing, will have done', 'choice', 'By the end of this month, we _____ 500 orders.', ARRAY['ship', 'will have shipped', 'have shipping', 'shipped'], 2, 'By + mốc tương lai: will have + V3.'),
  (3, 'Will be doing, will have done', 'choice', 'At this time tomorrow, Ms. Lund _____ her new team.', ARRAY['trained', 'has trained', 'will be training', 'trains by'], 3, 'Lúc đó sẽ đang diễn ra.'),
  (3, 'Will be doing, will have done', 'choice', 'By the time you read this letter, I _____ the country.', ARRAY['will have left', 'leave', 'am leaving', 'leaving'], 1, 'By the time + hiện tại đơn, vế kia dùng will have + V3.'),
  (3, 'Will be doing, will have done', 'choice', 'The restaurant will be _____ early on Friday for a private event.', ARRAY['close', 'closes', 'closed by', 'closing'], 4, 'Thông báo lịch: will be + V-ing.'),
  (3, 'Will be doing, will have done', 'choice', 'Next month, Mr. Osei will have _____ here for twenty years.', ARRAY['working', 'works', 'worked', 'work'], 3, 'Will have + V3.'),
  (3, 'Will be doing, will have done', 'fill', 'By June, she will have _____ (complete) her training.', ARRAY['completed'], NULL, 'Will have + V3.'),
  (3, 'Will be doing, will have done', 'fill', 'Don''t call at eight. We will be _____ (have) dinner.', ARRAY['having'], NULL, 'Will be + V-ing.'),
  (3, 'Will be doing, will have done', 'fill', 'By 2030, prices will _____ (rise) by ten percent. (đã tăng xong)', ARRAY['have risen'], NULL, 'By 2030: will have + V3, rise → risen.'),
  (3, 'Will be doing, will have done', 'fill', 'This time next week, I will _____ (travel) in Japan. (đang)', ARRAY['be traveling', 'be travelling'], NULL, 'Lúc đó sẽ đang diễn ra.'),
  (3, 'Will be doing, will have done', 'write', 'Trước thứ Sáu chúng tôi sẽ hoàn thành xong báo cáo.
(we / will / finish / the report / by Friday)', ARRAY['We will have finished the report by Friday.', 'By Friday, we will have finished the report.'], NULL, 'By Friday nên dùng will have + V3.'),
  (3, 'Will be doing, will have done', 'write', 'Lúc chín giờ sáng mai tôi sẽ đang lái xe.
(I / will / drive / at nine / tomorrow morning)', ARRAY['I will be driving at nine tomorrow morning.', 'At nine tomorrow morning, I will be driving.'], NULL, 'Đang diễn ra tại một lúc trong tương lai.'),
  (3, 'Will be doing, will have done', 'write', 'Cửa hàng sẽ đóng cửa trong mười phút nữa. (thông báo)
(the store / will / close / in ten minutes)', ARRAY['The store will be closing in ten minutes.', 'The store will close in ten minutes.'], NULL, 'Will be closing nghe nhẹ nhàng hơn will close.'),
  (3, 'When, until, as soon as', 'choice', 'We will send the invoice as soon as the goods _____.', ARRAY['will arrive', 'arrive', 'arrived', 'arriving'], 2, 'Sau as soon as dùng hiện tại đơn.'),
  (3, 'When, until, as soon as', 'choice', '_____ you receive the package, please check it for damage.', ARRAY['Until', 'During', 'Once', 'Unless'], 3, 'Once: ngay khi nhận được.'),
  (3, 'When, until, as soon as', 'choice', 'Mr. Bell will stay here _____ the repairs are finished.', ARRAY['until', 'by', 'during', 'since'], 1, 'Ở lại cho đến khi xong.'),
  (3, 'When, until, as soon as', 'choice', 'Please lock the door _____ you leave the building.', ARRAY['while', 'until', 'since', 'before'], 4, 'Khóa cửa trước khi rời đi.'),
  (3, 'When, until, as soon as', 'choice', 'When the client _____ tomorrow, show him to Room 4.', ARRAY['will come', 'comes', 'came', 'is come'], 2, 'Nói về tương lai nhưng sau when dùng hiện tại đơn.'),
  (3, 'When, until, as soon as', 'fill', 'I will let you know when the parts _____ (be) ready.', ARRAY['are'], NULL, 'Sau when dùng hiện tại đơn, parts là số nhiều.'),
  (3, 'When, until, as soon as', 'fill', 'Please wait until your name _____ (be) called.', ARRAY['is'], NULL, 'Sau until dùng hiện tại đơn.'),
  (3, 'When, until, as soon as', 'fill', 'Once the road _____ (open), traffic will be better.', ARRAY['opens'], NULL, 'Sau once dùng hiện tại đơn.'),
  (3, 'When, until, as soon as', 'write', 'Hãy gọi cho tôi trước khi bạn đến.
(call / me / before / you / come)', ARRAY['Call me before you come.', 'Please call me before you come.'], NULL, 'Sau before dùng hiện tại đơn.'),
  (3, 'When, until, as soon as', 'write', 'Chúng tôi sẽ bắt đầu ngay khi mọi người sẵn sàng.
(we / will / start / as soon as / everyone / be / ready)', ARRAY['We will start as soon as everyone is ready.', 'As soon as everyone is ready, we will start.'], NULL, 'Everyone là số ít nên dùng is.'),
  (3, 'Choose the tense', 'choice', 'Ms. Chu _____ three novels since she moved to Paris.', ARRAY['writes', 'wrote', 'has written', 'is writing'], 3, 'Since + quá khứ đơn, vế kia dùng hiện tại hoàn thành.'),
  (3, 'Choose the tense', 'choice', 'The cafeteria _____ last month for repairs.', ARRAY['closed', 'closes', 'has closed', 'is closing'], 1, 'Last month là lúc cụ thể trong quá khứ.'),
  (3, 'Choose the tense', 'choice', 'By the time the rain stopped, the game _____.', ARRAY['ends', 'will end', 'has ended', 'had ended'], 4, 'By the time + quá khứ đơn: had + V3.'),
  (3, 'Choose the tense', 'choice', 'The technician is currently _____ the network problem.', ARRAY['fix', 'fixing', 'fixed', 'fixes'], 2, 'Is currently + V-ing.'),
  (3, 'Choose the tense', 'choice', 'We _____ the winner as soon as we count the votes.', ARRAY['announced', 'have announced', 'will announce', 'announcing'], 3, 'Sau as soon as là hiện tại đơn, vế chính dùng will.'),
  (3, 'Choose the tense', 'fill', 'Mr. Dang usually _____ (arrive) at eight, but today he came at ten.', ARRAY['arrives'], NULL, 'Usually là thói quen.'),
  (3, 'Choose the tense', 'fill', 'Nobody _____ (answer) the phone yesterday afternoon.', ARRAY['answered'], NULL, 'Yesterday là quá khứ đơn.'),
  (3, 'Choose the tense', 'fill', 'Our sales _____ (increase) since the new advertisement.', ARRAY['have increased'], NULL, 'Since đi với hiện tại hoàn thành, sales số nhiều.'),
  (3, 'Choose the tense', 'fill', 'By next Friday, the workers will _____ (finish) the roof.', ARRAY['have finished'], NULL, 'By + tương lai: will have + V3.'),
  (3, 'Choose the tense', 'fill', 'I _____ (take) a shower when you rang the bell.', ARRAY['was taking'], NULL, 'Việc đang dở lúc chuông reo.'),
  (3, 'Choose the tense', 'write', 'Cô ấy làm việc ở đây từ năm 2018.
(she / work / here / since 2018)', ARRAY['She has worked here since 2018.', 'She has been working here since 2018.'], NULL, 'Since + mốc cần hiện tại hoàn thành.'),
  (3, 'Choose the tense', 'write', 'Hôm qua chúng tôi đã gửi hóa đơn.
(we / send / the invoice / yesterday)', ARRAY['We sent the invoice yesterday.'], NULL, 'Yesterday dùng quá khứ đơn.'),
  (3, 'Choose the tense', 'write', 'Tôi sẽ gọi bạn khi tôi xong.
(I / will / call / you / when / I / finish)', ARRAY['I will call you when I finish.', 'I''ll call you when I finish.', 'I will call you when I am finished.'], NULL, 'Sau when dùng hiện tại đơn.'),
  (3, 'Choose the tense', 'write', 'Lúc này họ đang kiểm tra máy móc.
(they / check / the machines / at the moment)', ARRAY['They are checking the machines at the moment.'], NULL, 'At the moment dùng hiện tại tiếp diễn.'),
  (3, 'Passive: now and past', 'choice', 'All the meals _____ in our own kitchen.', ARRAY['prepare', 'are preparing', 'are prepared', 'preparing'], 3, 'Bữa ăn được nấu, thói quen: are + V3.'),
  (3, 'Passive: now and past', 'choice', 'The contract _____ by both companies last Friday.', ARRAY['was signed', 'signed', 'is signed', 'was signing'], 1, 'Last Friday và có by: was + V3.'),
  (3, 'Passive: now and past', 'choice', 'Employees _____ to wear a badge at all times.', ARRAY['require', 'are requiring', 'requiring', 'are required'], 4, 'Nhân viên bị yêu cầu: are required to.'),
  (3, 'Passive: now and past', 'choice', 'The first store _____ in 1998.', ARRAY['opens', 'was opened', 'is opened', 'opening'], 2, 'In 1998 là quá khứ, cửa hàng được mở.'),
  (3, 'Passive: now and past', 'choice', 'Lunch is _____ in the price of the tour.', ARRAY['including', 'include', 'included', 'includes'], 3, 'Is included in là được bao gồm trong.'),
  (3, 'Passive: now and past', 'fill', 'The windows are _____ (wash) every month.', ARRAY['washed'], NULL, 'Are + V3.'),
  (3, 'Passive: now and past', 'fill', 'My bike was _____ (steal) last night.', ARRAY['stolen'], NULL, 'Steal → stole → stolen.'),
  (3, 'Passive: now and past', 'fill', 'The company _____ (found) in 1975. (được thành lập)', ARRAY['was founded'], NULL, 'Quá khứ bị động: was + V3.'),
  (3, 'Passive: now and past', 'fill', 'The cars _____ (make) in Germany. (hiện tại)', ARRAY['are made'], NULL, 'Cars số nhiều: are + V3.'),
  (3, 'Passive: now and past', 'write', 'Email đã được gửi hôm qua.
(the email / send / yesterday)', ARRAY['The email was sent yesterday.'], NULL, 'Quá khứ bị động: was + V3.'),
  (3, 'Passive: now and past', 'write', 'Văn phòng nằm ở trung tâm thành phố.
(the office / be / locate / in the city center)', ARRAY['The office is located in the city center.'], NULL, 'Is located in chỉ vị trí.'),
  (3, 'Passive: now and past', 'write', 'Bữa sáng không được bao gồm.
(breakfast / be / not / include)', ARRAY['Breakfast is not included.', 'Breakfast isn''t included.'], NULL, 'Not đứng sau is.'),
  (3, 'Passive: being and been', 'choice', 'The elevator is _____ inspected, so please take the stairs.', ARRAY['been', 'be', 'being', 'to be'], 3, 'Đang được kiểm tra: is being + V3.'),
  (3, 'Passive: being and been', 'choice', 'Your application has _____ accepted. Congratulations!', ARRAY['been', 'being', 'be', 'was'], 1, 'Đã được chấp nhận: has been + V3.'),
  (3, 'Passive: being and been', 'choice', 'Two new bridges _____ in this city since 2015.', ARRAY['are built', 'were building', 'have built', 'have been built'], 4, 'Since 2015 và bị động: have been + V3.'),
  (3, 'Passive: being and been', 'choice', 'The files were _____ copied when the power went out.', ARRAY['been', 'being', 'be', 'have'], 2, 'Lúc đó đang được chép: were being + V3.'),
  (3, 'Passive: being and been', 'choice', 'All of the seats have already been _____.', ARRAY['reserving', 'reserve', 'reserved', 'reserves'], 3, 'Have been + V3.'),
  (3, 'Passive: being and been', 'fill', 'Our website is _____ (update) right now. (hai từ)', ARRAY['being updated'], NULL, 'Đang được cập nhật: being + V3.'),
  (3, 'Passive: being and been', 'fill', 'The meeting has _____ (cancel). (hai từ)', ARRAY['been canceled', 'been cancelled'], NULL, 'Has been + V3.'),
  (3, 'Passive: being and been', 'fill', 'The old building is being _____ (tear) down.', ARRAY['torn'], NULL, 'Being + V3: tear → tore → torn.'),
  (3, 'Passive: being and been', 'fill', 'The invoices have not been _____ (pay) yet.', ARRAY['paid'], NULL, 'Been + V3: pay → paid.'),
  (3, 'Passive: being and been', 'write', 'Vấn đề đã được giải quyết.
(the problem / have / be / solve)', ARRAY['The problem has been solved.'], NULL, 'Has been + V3.'),
  (3, 'Passive: being and been', 'write', 'Phòng họp đang được dọn.
(the meeting room / be / clean / now)', ARRAY['The meeting room is being cleaned now.', 'The meeting room is being cleaned.'], NULL, 'Is being + V3.'),
  (3, 'Passive: being and been', 'write', 'Tất cả vé đã được bán.
(all the tickets / have / be / sell)', ARRAY['All the tickets have been sold.'], NULL, 'Tickets số nhiều nên dùng have been.'),
  (3, 'Passive: being and been', 'write', 'Xe của tôi đang được sửa.
(my car / be / repair)', ARRAY['My car is being repaired.'], NULL, 'Is being + V3.'),
  (3, 'Passive with will, can, must', 'choice', 'Applications must _____ by March 31.', ARRAY['submit', 'be submitted', 'submitted', 'be submitting'], 2, 'Đơn phải được nộp: must be + V3.'),
  (3, 'Passive with will, can, must', 'choice', 'Refunds _____ only with a receipt.', ARRAY['can give', 'giving', 'can be giving', 'can be given'], 4, 'Tiền hoàn được trả: can be + V3.'),
  (3, 'Passive with will, can, must', 'choice', 'The new schedule will _____ on the bulletin board.', ARRAY['be posted', 'post', 'posted', 'be posting'], 1, 'Lịch được dán: will be + V3.'),
  (3, 'Passive with will, can, must', 'choice', 'This medicine should be _____ after meals.', ARRAY['take', 'took', 'taken', 'taking'], 3, 'Be + V3: take → taken.'),
  (3, 'Passive with will, can, must', 'choice', 'You should _____ the contract carefully before signing it.', ARRAY['be read', 'read', 'reading', 'be reading by'], 2, 'Có tân ngữ the contract nên là chủ động.'),
  (3, 'Passive with will, can, must', 'fill', 'Your car will be _____ (repair) by tomorrow.', ARRAY['repaired'], NULL, 'Will be + V3.'),
  (3, 'Passive with will, can, must', 'fill', 'The windows need to be _____ (replace).', ARRAY['replaced'], NULL, 'Need to be + V3.'),
  (3, 'Passive with will, can, must', 'fill', 'Phones must _____ (turn) off during the show.', ARRAY['be turned'], NULL, 'Must be + V3.'),
  (3, 'Passive with will, can, must', 'fill', 'The meeting may _____ (hold) online.', ARRAY['be held'], NULL, 'May be + V3: hold → held.'),
  (3, 'Passive with will, can, must', 'write', 'Vé có thể được mua trên mạng.
(tickets / can / buy / online)', ARRAY['Tickets can be bought online.'], NULL, 'Can be + V3: buy → bought.'),
  (3, 'Passive with will, can, must', 'write', 'Mẫu đơn phải được ký.
(the form / must / sign)', ARRAY['The form must be signed.'], NULL, 'Must be + V3.'),
  (3, 'Passive with will, can, must', 'write', 'Người thắng sẽ được thông báo ngày mai.
(the winner / will / announce / tomorrow)', ARRAY['The winner will be announced tomorrow.'], NULL, 'Will be + V3.'),
  (3, 'Passive with will, can, must', 'write', 'Căn phòng cần được dọn.
(the room / need / clean)', ARRAY['The room needs to be cleaned.'], NULL, 'Room số ít: needs to be + V3.'),
  (3, 'If, type 1', 'choice', 'If the shipment _____ late, we will give you a discount.', ARRAY['will be', 'is', 'was being', 'be'], 2, 'Vế if dùng hiện tại đơn, shipment số ít.'),
  (3, 'If, type 1', 'choice', 'You will not be allowed to enter _____ you show your ID.', ARRAY['if', 'because', 'unless', 'so'], 3, 'Trừ khi bạn đưa giấy tờ.'),
  (3, 'If, type 1', 'choice', 'If you have any questions, _____ the front desk.', ARRAY['contact', 'contacting', 'will contact', 'contacts'], 1, 'Vế sau là câu bảo làm: động từ nguyên.'),
  (3, 'If, type 1', 'choice', 'You may use the room _____ you clean it afterward.', ARRAY['unless', 'so that', 'even', 'as long as'], 4, 'Miễn là bạn dọn lại.'),
  (3, 'If, type 1', 'choice', 'If Ms. Pham accepts the offer, she _____ in June.', ARRAY['starts by', 'started', 'will start', 'would start'], 3, 'Loại 1: vế chính dùng will.'),
  (3, 'If, type 1', 'fill', 'If the store _____ (be) closed, go to the one on Main Street.', ARRAY['is'], NULL, 'Vế if dùng hiện tại đơn.'),
  (3, 'If, type 1', 'fill', 'If you order now, you _____ (get) it tomorrow. (dùng will)', ARRAY['will get'], NULL, 'Vế chính dùng will.'),
  (3, 'If, type 1', 'fill', 'We will cancel the picnic if it _____ (rain).', ARRAY['rains'], NULL, 'It số ít nên thêm s.'),
  (3, 'If, type 1', 'write', 'Nếu bạn cần giúp đỡ, hãy gọi cho tôi.
(if / you / need / help / call / me)', ARRAY['If you need help, call me.', 'If you need help, please call me.', 'Call me if you need help.'], NULL, 'Hiện tại đơn + câu bảo làm.'),
  (3, 'If, type 1', 'write', 'Chúng ta sẽ trễ nếu chúng ta không đi bây giờ.
(we / will / be / late / if / we / not / leave / now)', ARRAY['We will be late if we don''t leave now.', 'We will be late if we do not leave now.', 'If we don''t leave now, we will be late.'], NULL, 'Vế if dùng hiện tại đơn phủ định.'),
  (3, 'If, type 2', 'choice', 'If the hotel _____ closer to the airport, we would stay there.', ARRAY['is', 'were', 'will be', 'being'], 2, 'Vế kia có would stay nên là loại 2: were.'),
  (3, 'If, type 2', 'choice', 'If I had a larger budget, I _____ more staff.', ARRAY['will hire', 'hire', 'would hire', 'hired'], 3, 'If + had, vế chính dùng would.'),
  (3, 'If, type 2', 'choice', 'If I _____ you, I would talk to the manager.', ARRAY['were', 'am', 'be', 'will be'], 1, 'If I were you.'),
  (3, 'If, type 2', 'choice', 'We could finish faster if we _____ more people.', ARRAY['have', 'will have', 'having', 'had'], 4, 'Vế kia có could nên vế if dùng quá khứ đơn.'),
  (3, 'If, type 2', 'choice', 'I wish I _____ how to fix this machine.', ARRAY['know', 'knew', 'will know', 'knowing'], 2, 'Wish + quá khứ cho điều trái hiện tại.'),
  (3, 'If, type 2', 'fill', 'If she _____ (live) here, we would see her more often.', ARRAY['lived'], NULL, 'Loại 2: vế if dùng quá khứ đơn.'),
  (3, 'If, type 2', 'fill', 'If I _____ (be) the boss, I would change that rule.', ARRAY['were'], NULL, 'Loại 2: were cho mọi chủ ngữ.'),
  (3, 'If, type 2', 'fill', 'What would you do if you _____ (lose) your job?', ARRAY['lost'], NULL, 'Would ở vế kia, vế if dùng quá khứ: lose → lost.'),
  (3, 'If, type 2', 'fill', 'If the room were bigger, we _____ (can) invite more guests.', ARRAY['could'], NULL, 'Loại 2: can thành could.'),
  (3, 'If, type 2', 'fill', 'I would help you if I _____ (not, be) so busy.', ARRAY['were not', 'weren''t'], NULL, 'Loại 2: were not.'),
  (3, 'If, type 2', 'write', 'Nếu tôi là bạn, tôi sẽ nhận công việc đó.
(if / I / be / you / I / would / take / the job)', ARRAY['If I were you, I would take the job.', 'If I were you, I''d take the job.', 'I would take the job if I were you.'], NULL, 'If I were you, I would + động từ nguyên.'),
  (3, 'If, type 2', 'write', 'Nếu tôi biết câu trả lời, tôi sẽ nói cho bạn. (nhưng tôi không biết)
(if / I / know / the answer / I / would / tell / you)', ARRAY['If I knew the answer, I would tell you.', 'I would tell you if I knew the answer.'], NULL, 'Know thành knew.'),
  (3, 'If, type 2', 'write', 'Nếu cô ấy có xe, cô ấy có thể đến sớm hơn. (nhưng cô ấy không có)
(if / she / have / a car / she / could / come / earlier)', ARRAY['If she had a car, she could come earlier.', 'She could come earlier if she had a car.'], NULL, 'Have thành had, dùng could.'),
  (3, 'If, type 2', 'write', 'Tôi ước tôi có nhiều thời gian hơn.
(I / wish / I / have / more time)', ARRAY['I wish I had more time.'], NULL, 'Wish + quá khứ đơn.'),
  (3, 'If, type 3', 'choice', 'If you had called earlier, I _____ you a seat.', ARRAY['will save', 'would have saved', 'save', 'would saving'], 2, 'Vế if có had + V3 nên vế chính là would have + V3.'),
  (3, 'If, type 3', 'choice', 'We would have finished on time if the printer _____.', ARRAY['does not break', 'would not break', 'had not broken', 'has not broken'], 3, 'Vế kia là would have + V3 nên vế if dùng had + V3.'),
  (3, 'If, type 3', 'choice', 'If Mr. Gray had checked the map, he _____ lost.', ARRAY['would not have gotten', 'will not get', 'does not get', 'had not gotten'], 1, 'Loại 3: would not have + V3.'),
  (3, 'If, type 3', 'choice', 'You _____ have told us about the delay sooner.', ARRAY['must', 'will', 'can', 'should'], 4, 'Should have + V3: đáng lẽ nên.'),
  (3, 'If, type 3', 'choice', 'If I had _____ about the sale, I would have gone.', ARRAY['know', 'knew', 'knowing', 'known'], 4, 'Had + V3: know → known.'),
  (3, 'If, type 3', 'fill', 'If they had asked, we would have _____ (help) them.', ARRAY['helped'], NULL, 'Would have + V3.'),
  (3, 'If, type 3', 'fill', 'She would have passed if she _____ (study) harder.', ARRAY['had studied'], NULL, 'Loại 3: vế if dùng had + V3.'),
  (3, 'If, type 3', 'fill', 'If the weather had _____ (be) better, more people would have come.', ARRAY['been'], NULL, 'Had + V3: be → been.'),
  (3, 'If, type 3', 'fill', 'I should have _____ (bring) an umbrella.', ARRAY['brought'], NULL, 'Should have + V3: bring → brought.'),
  (3, 'If, type 3', 'write', 'Nếu tôi đã biết, tôi đã gọi cho bạn.
(if / I / know / I / would / call / you)', ARRAY['If I had known, I would have called you.', 'I would have called you if I had known.'], NULL, 'Had + V3 và would have + V3.'),
  (3, 'If, type 3', 'write', 'Đáng lẽ chúng ta nên đi sớm hơn.
(we / should / leave / earlier)', ARRAY['We should have left earlier.'], NULL, 'Should have + V3.'),
  (3, 'If, type 3', 'write', 'Nếu trời không mưa, chúng tôi đã đi ra ngoài. (chuyện hôm qua)
(if / it / not / rain / we / would / go out)', ARRAY['If it had not rained, we would have gone out.', 'If it hadn''t rained, we would have gone out.', 'We would have gone out if it hadn''t rained.'], NULL, 'Loại 3: hadn''t + V3, would have + V3.'),
  (3, 'Cheaper, more expensive', 'choice', 'The second test was _____ than the first one.', ARRAY['easy', 'easiest', 'easier', 'more easy'], 3, 'Có than. Easy kết thúc bằng y nên thành easier.'),
  (3, 'Cheaper, more expensive', 'choice', 'This model is _____ more reliable than the older one.', ARRAY['very', 'much', 'so', 'too'], 2, 'Much đứng trước so sánh hơn.'),
  (3, 'Cheaper, more expensive', 'choice', 'Working from home is _____ convenient for many parents.', ARRAY['more', 'most', 'much', 'than'], 1, 'So sánh ngầm với đi làm: more convenient.'),
  (3, 'Cheaper, more expensive', 'choice', 'The earlier you book, _____ the ticket will be.', ARRAY['cheap', 'cheapest', 'cheaper than', 'the cheaper'], 4, 'The + so sánh hơn, the + so sánh hơn.'),
  (3, 'Cheaper, more expensive', 'choice', 'Sales this year were _____ than we expected.', ARRAY['good', 'better', 'best', 'well'], 2, 'Có than: good thành better.'),
  (3, 'Cheaper, more expensive', 'fill', 'Your suitcase is _____ (heavy) than mine.', ARRAY['heavier'], NULL, 'Heavy đổi y thành ier.'),
  (3, 'Cheaper, more expensive', 'fill', 'The new road is far _____ (safe) than the old one.', ARRAY['safer'], NULL, 'Safe thêm r.'),
  (3, 'Cheaper, more expensive', 'fill', 'This chair is more _____ (comfort) than that one.', ARRAY['comfortable'], NULL, 'More + tính từ dài.'),
  (3, 'Cheaper, more expensive', 'write', 'Tàu nhanh hơn xe buýt.
(the train / be / fast / than / the bus)', ARRAY['The train is faster than the bus.'], NULL, 'Tính từ ngắn thêm er.'),
  (3, 'Cheaper, more expensive', 'write', 'Cuốn sách này thú vị hơn nhiều.
(this book / be / much / interesting)', ARRAY['This book is much more interesting.'], NULL, 'Much more + tính từ dài.'),
  (3, 'The cheapest, the most', 'choice', 'This is the _____ hotel in the whole city.', ARRAY['old', 'older', 'oldest', 'more old'], 3, 'Có the và in the whole city.'),
  (3, 'The cheapest, the most', 'choice', 'Of all the applicants, Ms. Rao is the _____ qualified.', ARRAY['more', 'most', 'much', 'very'], 2, 'Of all the applicants: so sánh nhất.'),
  (3, 'The cheapest, the most', 'choice', 'It was the most boring movie I have _____ seen.', ARRAY['never', 'yet', 'already', 'ever'], 4, 'So sánh nhất + I have ever + V3.'),
  (3, 'The cheapest, the most', 'choice', 'Seoul is one of the busiest _____ in Asia.', ARRAY['cities', 'city', 'city''s', 'citys'], 1, 'One of the + nhất + danh từ số nhiều.'),
  (3, 'The cheapest, the most', 'choice', 'We bought the _____ expensive printer because our budget was small.', ARRAY['less', 'least', 'little', 'fewer'], 2, 'Ngân sách nhỏ nên mua cái ít đắt nhất: the least.'),
  (3, 'The cheapest, the most', 'fill', 'Friday is our _____ (busy) day of the week.', ARRAY['busiest'], NULL, 'Busy đổi y thành iest.'),
  (3, 'The cheapest, the most', 'fill', 'This is the _____ (bad) traffic I have ever seen.', ARRAY['worst'], NULL, 'Bad → worse → worst.'),
  (3, 'The cheapest, the most', 'fill', 'What is the _____ (easy) way to get there?', ARRAY['easiest'], NULL, 'Easy đổi y thành iest.'),
  (3, 'The cheapest, the most', 'fill', 'Safety is the _____ important thing. (quan trọng nhất)', ARRAY['most'], NULL, 'The most + tính từ dài.'),
  (3, 'The cheapest, the most', 'write', 'Đây là nhà hàng tốt nhất trong thành phố.
(this / be / the / good / restaurant / in the city)', ARRAY['This is the best restaurant in the city.'], NULL, 'Good → best.'),
  (3, 'The cheapest, the most', 'write', 'Anh ấy là một trong những nhân viên trẻ nhất.
(he / be / one of / the / young / employee)', ARRAY['He is one of the youngest employees.'], NULL, 'Sau one of the là danh từ số nhiều.'),
  (3, 'The cheapest, the most', 'write', 'Đó là bước quan trọng nhất.
(it / be / the / important / step)', ARRAY['It is the most important step.'], NULL, 'Tính từ dài dùng the most.'),
  (3, 'As fast as', 'choice', 'Please reply as _____ as possible.', ARRAY['sooner', 'soon', 'soonest', 'more soon'], 2, 'As soon as possible.'),
  (3, 'As fast as', 'choice', 'The new software does not work as _____ as we hoped.', ARRAY['good', 'better', 'best', 'well'], 4, 'Sau động từ work cần trạng từ: well.'),
  (3, 'As fast as', 'choice', 'This month we sold twice _____ many tickets as last month.', ARRAY['as', 'so', 'more', 'than'], 1, 'Twice as many ... as.'),
  (3, 'As fast as', 'choice', 'My salary is the same _____ yours.', ARRAY['than', 'like', 'as', 'with'], 3, 'The same as.'),
  (3, 'As fast as', 'choice', 'The hall is not as _____ as the one we used last year.', ARRAY['larger', 'large', 'largely', 'largest'], 2, 'Not as + dạng gốc + as, sau is là tính từ.'),
  (3, 'As fast as', 'fill', 'Your office is as _____ (big) as mine.', ARRAY['big'], NULL, 'Giữa as và as là dạng gốc.'),
  (3, 'As fast as', 'fill', 'He works as _____ (hard) as his brother.', ARRAY['hard'], NULL, 'Trạng từ của hard vẫn là hard.'),
  (3, 'As fast as', 'fill', 'We do not have as _____ time as they do. (much hay many)', ARRAY['much'], NULL, 'Time không đếm được nên dùng much.'),
  (3, 'As fast as', 'fill', 'She speaks English as _____ (fluent) as a native speaker.', ARRAY['fluently'], NULL, 'Sau động từ speaks cần trạng từ.'),
  (3, 'As fast as', 'write', 'Hãy gọi cho tôi càng sớm càng tốt.
(please / call / me / as / soon / possible)', ARRAY['Please call me as soon as possible.'], NULL, 'As soon as possible.'),
  (3, 'As fast as', 'write', 'Khách sạn này không đắt bằng khách sạn kia.
(this hotel / be / not / as / expensive / as / that one)', ARRAY['This hotel is not as expensive as that one.', 'This hotel isn''t as expensive as that one.'], NULL, 'Not as + dạng gốc + as.'),
  (3, 'As fast as', 'write', 'Phòng này rộng gấp đôi phòng tôi.
(this room / be / twice / as / large / as / my room)', ARRAY['This room is twice as large as my room.', 'This room is twice as large as mine.'], NULL, 'Twice as + dạng gốc + as.'),
  (3, 'Verbs that need no object', 'choice', 'The number of visitors _____ last summer.', ARRAY['was risen', 'raised', 'rose', 'raising'], 3, 'Không có tân ngữ nên dùng rise, quá khứ là rose.'),
  (3, 'Verbs that need no object', 'choice', 'The accident _____ at the corner of Pine Street.', ARRAY['occurred', 'was occurred', 'occurring', 'has been occurred'], 1, 'Occur không có dạng bị động.'),
  (3, 'Verbs that need no object', 'choice', 'Our lease _____ at the end of June.', ARRAY['is expired', 'expire', 'expiring', 'expires'], 4, 'Lease số ít, expire không cần tân ngữ.'),
  (3, 'Verbs that need no object', 'fill', 'The visitors _____ (arrive) an hour ago.', ARRAY['arrived'], NULL, 'Arrive không cần tân ngữ, an hour ago là quá khứ.'),
  (3, 'Verbs that need no object', 'fill', 'The store decided to _____ (rise hay raise) its prices.', ARRAY['raise'], NULL, 'Có tân ngữ its prices nên dùng raise.'),
  (3, 'Verbs that need no object', 'fill', 'Sales _____ (fall) by ten percent last month.', ARRAY['fell'], NULL, 'Fall → fell.'),
  (3, 'Verbs that need no object', 'write', 'Giá đã tăng năm ngoái.
(prices / rise / last year)', ARRAY['Prices rose last year.'], NULL, 'Rise → rose, không cần tân ngữ.'),
  (3, 'Verbs that need no object', 'write', 'Tai nạn đã xảy ra sáng nay.
(the accident / happen / this morning)', ARRAY['The accident happened this morning.'], NULL, 'Happen không dùng bị động.'),
  (3, 'Be, become, look, seem', 'choice', 'The new schedule seems _____ to everyone.', ARRAY['reasonably', 'reason', 'reasonable', 'reasoning'], 3, 'Seem đi với tính từ.'),
  (3, 'Be, become, look, seem', 'choice', 'Oil prices have remained _____ for two months.', ARRAY['steady', 'steadily', 'steadiness', 'steadied by'], 1, 'Remain đi với tính từ.'),
  (3, 'Be, become, look, seem', 'choice', 'Mr. Aoki _____ carefully at the contract before he signed it.', ARRAY['seemed', 'looked', 'became', 'remained'], 2, 'Có at và trạng từ carefully nên là hành động nhìn.'),
  (3, 'Be, become, look, seem', 'fill', 'Your idea sounds _____ (interest).', ARRAY['interesting'], NULL, 'Sound đi với tính từ, ý tưởng gây thích thú.'),
  (3, 'Be, become, look, seem', 'fill', 'Please remain _____ (seat) until the bus stops.', ARRAY['seated'], NULL, 'Remain seated là ngồi yên tại chỗ.'),
  (3, 'Be, become, look, seem', 'fill', 'That building looks _____ a school. (giống như)', ARRAY['like'], NULL, 'Sau look là danh từ thì thêm like.'),
  (3, 'Be, become, look, seem', 'write', 'Bạn trông mệt.
(you / look / tired)', ARRAY['You look tired.'], NULL, 'Look + tính từ.'),
  (3, 'Be, become, look, seem', 'write', 'Cô ấy đã trở thành giám đốc năm 2020.
(she / become / the director / in 2020)', ARRAY['She became the director in 2020.'], NULL, 'Become → became, sau đó là danh từ.'),
  (3, 'Verb + object', 'choice', 'More than 300 people _____ the opening ceremony.', ARRAY['attended', 'participated', 'went', 'attended to'], 1, 'Có tân ngữ ngay sau nên dùng attend.'),
  (3, 'Verb + object', 'choice', 'The managers will _____ the new policy on Monday.', ARRAY['discuss about', 'discussion', 'discuss', 'talk'], 3, 'Discuss không cần about, talk thì cần.'),
  (3, 'Verb + object', 'choice', 'All employees must participate _____ the safety training.', ARRAY['on', 'in', 'at', 'for'], 2, 'Participate in.'),
  (3, 'Verb + object', 'fill', 'Please listen _____ (giới từ) the recording.', ARRAY['to'], NULL, 'Listen to.'),
  (3, 'Verb + object', 'fill', 'The guests entered _____ (the room / into the room).', ARRAY['the room'], NULL, 'Enter không cần giới từ.'),
  (3, 'Verb + object', 'fill', 'We are waiting _____ (giới từ) the results.', ARRAY['for'], NULL, 'Wait for.'),
  (3, 'Verb + object', 'write', 'Chúng tôi đã thảo luận về vấn đề đó.
(we / discuss / the problem)', ARRAY['We discussed the problem.'], NULL, 'Discuss không có about.'),
  (3, 'Verb + object', 'write', 'Hãy liên hệ với chúng tôi.
(please / contact / we)', ARRAY['Please contact us.'], NULL, 'Contact đi thẳng với tân ngữ us.'),
  (3, 'Give someone something', 'choice', 'The bank _____ Ms. Ellis a loan for her business.', ARRAY['explained', 'granted', 'announced', 'described'], 2, 'Chỉ grant đi được với người + vật.'),
  (3, 'Give someone something', 'choice', 'We will send a free sample _____ every customer.', ARRAY['for', 'at', 'to', 'by'], 3, 'Send vật to người.'),
  (3, 'Give someone something', 'choice', 'The hotel offers _____ a free breakfast.', ARRAY['its guests', 'to its guests', 'for its guests', 'its guests to'], 1, 'Người đứng ngay sau offer thì không có giới từ.'),
  (3, 'Give someone something', 'fill', 'Please show _____ (I) your passport.', ARRAY['me'], NULL, 'Tân ngữ của show là me.'),
  (3, 'Give someone something', 'fill', 'She made a cake _____ (to hay for) us.', ARRAY['for'], NULL, 'Make vật for người.'),
  (3, 'Give someone something', 'fill', 'Could you explain this chart _____ (we)? (hai từ)', ARRAY['to us'], NULL, 'Explain vật to người.'),
  (3, 'Give someone something', 'write', 'Anh ấy đã gửi cho tôi một email.
(he / send / I / an email)', ARRAY['He sent me an email.', 'He sent an email to me.'], NULL, 'Người trước vật thì không có to.'),
  (3, 'Give someone something', 'write', 'Công ty tặng nhân viên một phần thưởng.
(the company / give / the employees / a bonus)', ARRAY['The company gave the employees a bonus.', 'The company gives the employees a bonus.', 'The company gave a bonus to the employees.'], NULL, 'Người trước vật thì không có to.'),
  (3, 'Keep the office clean', 'choice', 'The noise made it _____ to hear the speaker.', ARRAY['difficulty', 'difficult', 'difficultly', 'difficulties'], 2, 'Make it + tính từ + to do.'),
  (3, 'Keep the office clean', 'choice', 'Most users find the new system _____.', ARRAY['conveniently', 'convenience', 'convenient', 'conveniences'], 3, 'Tả new system nên dùng tính từ.'),
  (3, 'Keep the office clean', 'choice', 'The board appointed Mr. Diallo _____ of the sales team.', ARRAY['leads', 'leading', 'led', 'leader'], 4, 'Appoint người + danh từ chỉ chức vụ.'),
  (3, 'Keep the office clean', 'fill', 'Please leave the window _____ (open).', ARRAY['open'], NULL, 'Tả cửa sổ: tính từ open.'),
  (3, 'Keep the office clean', 'fill', 'The good news made everyone _____ (happiness).', ARRAY['happy'], NULL, 'Make người + tính từ.'),
  (3, 'Keep the office clean', 'fill', 'We found _____ easy to use the machine. (một từ)', ARRAY['it'], NULL, 'Find it + tính từ + to do.'),
  (3, 'Keep the office clean', 'write', 'Hãy giữ văn phòng sạch sẽ.
(please / keep / the office / clean)', ARRAY['Please keep the office clean.'], NULL, 'Keep + vật + tính từ.'),
  (3, 'Keep the office clean', 'write', 'Họ đặt tên con chó là Max.
(they / name / the dog / Max)', ARRAY['They named the dog Max.'], NULL, 'Name + vật + tên.'),
  (3, 'Phrases and clauses', 'choice', '_____ the store was closed, we went home.', ARRAY['During', 'Because of', 'Since', 'Despite'], 3, 'Phía sau có chủ ngữ + động từ nên cần liên từ.'),
  (3, 'Phrases and clauses', 'choice', 'The file _____ on your desk this morning.', ARRAY['which was', 'was', 'to be', 'being'], 2, 'Câu chưa có động từ chính.'),
  (3, 'Phrases and clauses', 'choice', 'We enjoyed the trip _____ the bad weather.', ARRAY['although', 'because', 'while', 'despite'], 4, 'The bad weather là cụm danh từ nên cần giới từ.'),
  (3, 'Phrases and clauses', 'fill', 'The shop closed _____ (because / because of) the owner was ill.', ARRAY['because'], NULL, 'Phía sau có chủ ngữ + động từ.'),
  (3, 'Phrases and clauses', 'fill', 'I read a book _____ (during / while) the flight.', ARRAY['during'], NULL, 'The flight là cụm danh từ.'),
  (3, 'Phrases and clauses', 'fill', 'She knows _____ the price will go up. (từ nối, bốn chữ cái)', ARRAY['that'], NULL, 'That mở đầu mệnh đề làm tân ngữ.'),
  (3, 'Phrases and clauses', 'write', 'Tôi biết rằng anh ấy đúng.
(I / know / that / he / be / right)', ARRAY['I know that he is right.', 'I know he is right.'], NULL, 'That + mệnh đề làm tân ngữ của know.'),
  (3, 'Phrases and clauses', 'write', 'Chúng tôi ở nhà vì trời mưa.
(we / stay / home / because / it / rain)', ARRAY['We stayed home because it was raining.', 'We stayed home because it rained.'], NULL, 'Because + chủ ngữ + động từ.'),
  (3, 'What a noun does', 'choice', 'All _____ must bring two photos to the interview.', ARRAY['applications', 'apply', 'applicants', 'applied'], 3, 'Người nộp đơn mới mang ảnh được.'),
  (3, 'What a noun does', 'choice', 'Ms. Novak works as a _____ for a law firm.', ARRAY['consultant', 'consultation', 'consult', 'consulting'], 1, 'Works as a + người.'),
  (3, 'What a noun does', 'choice', 'Thank you for your _____ in this matter.', ARRAY['assistant', 'assist', 'assisted', 'assistance'], 4, 'Cảm ơn sự giúp đỡ, không phải người trợ lý.'),
  (3, 'What a noun does', 'fill', 'The company has many _____ (compete) in Asia. (đối thủ)', ARRAY['competitors'], NULL, 'Many + số nhiều, chỉ công ty đối thủ.'),
  (3, 'What a noun does', 'fill', 'Their _____ (decide) surprised everyone.', ARRAY['decision'], NULL, 'Sau their cần danh từ, làm chủ ngữ.'),
  (3, 'What a noun does', 'fill', 'Mr. Ortiz is the _____ (own) of this shop.', ARRAY['owner'], NULL, 'Người sở hữu: owner.'),
  (3, 'What a noun does', 'write', 'Cô ấy là một nhà thiết kế.
(she / be / designer)', ARRAY['She is a designer.'], NULL, 'Nghề nghiệp cần a.'),
  (3, 'What a noun does', 'write', 'Cảm ơn sự kiên nhẫn của bạn.
(thank you / for / you / patience)', ARRAY['Thank you for your patience.'], NULL, 'Sau for là danh từ, your đứng trước danh từ.'),
  (3, 'Where nouns stand', 'choice', 'The _____ of the new airport will take five years.', ARRAY['construct', 'constructive', 'constructed', 'construction'], 4, 'The + danh từ + of.'),
  (3, 'Where nouns stand', 'choice', 'We offer free _____ on all orders over $50.', ARRAY['deliver', 'delivery', 'delivered', 'delivers'], 2, 'Sau tính từ free cần danh từ.'),
  (3, 'Where nouns stand', 'choice', 'No one may enter without _____.', ARRAY['permission', 'permit to', 'permitted', 'permissible'], 1, 'Sau giới từ without cần danh từ.'),
  (3, 'Where nouns stand', 'fill', 'Please read the safety _____ (instruct) before you start.', ARRAY['instructions'], NULL, 'Sau the safety cần danh từ, hướng dẫn thường ở số nhiều.'),
  (3, 'Where nouns stand', 'fill', 'The hotel is known for its _____ (clean).', ARRAY['cleanliness'], NULL, 'Sau its cần danh từ.'),
  (3, 'Where nouns stand', 'fill', 'We need your _____ (sign) on this form.', ARRAY['signature'], NULL, 'Sau your cần danh từ: chữ ký.'),
  (3, 'Where nouns stand', 'write', 'Chất lượng của dịch vụ rất tốt.
(the quality / of / the service / be / very good)', ARRAY['The quality of the service is very good.', 'The quality of the service was very good.'], NULL, 'Chủ ngữ là quality, số ít.'),
  (3, 'Where nouns stand', 'write', 'Bạn không thể vào mà không có sự cho phép.
(you / can / not / enter / without / permission)', ARRAY['You cannot enter without permission.', 'You can''t enter without permission.'], NULL, 'Without + danh từ.'),
  (3, 'Some and any', 'choice', 'The printer does not have _____ paper left.', ARRAY['some', 'any', 'no', 'none'], 2, 'Câu có not nên dùng any.'),
  (3, 'Some and any', 'choice', 'If you have _____ questions, please call the help desk.', ARRAY['any', 'none', 'much', 'no'], 1, 'Câu if thường dùng any.'),
  (3, 'Some and any', 'choice', 'Would you like _____ coffee while you wait?', ARRAY['none', 'many', 'a', 'some'], 4, 'Câu mời dùng some.'),
  (3, 'Some and any', 'fill', 'There is hardly _____ food in the kitchen. (some hay any)', ARRAY['any'], NULL, 'Hardly mang nghĩa phủ định.'),
  (3, 'Some and any', 'fill', 'You can choose _____ color you like. (bất kỳ)', ARRAY['any'], NULL, 'Any trong câu khẳng định là bất kỳ.'),
  (3, 'Some and any', 'fill', 'I bought _____ fruit at the market. (some hay any)', ARRAY['some'], NULL, 'Câu khẳng định dùng some.'),
  (3, 'Some and any', 'write', 'Chúng tôi không có câu hỏi nào.
(we / not / have / any / question)', ARRAY['We don''t have any questions.', 'We do not have any questions.'], NULL, 'Not ... any + số nhiều.'),
  (3, 'Some and any', 'write', 'Có ai trong phòng không?
(be / there / anyone / in the room)', ARRAY['Is there anyone in the room?'], NULL, 'Câu hỏi dùng anyone.'),
  (3, 'Two nouns together', 'choice', 'Please check the _____ date on the milk.', ARRAY['expire', 'expired by', 'expiration', 'expiring to'], 3, 'Cụm expiration date: ngày hết hạn.'),
  (3, 'Two nouns together', 'choice', 'Employee _____ has increased since the new break room opened.', ARRAY['productive', 'productivity', 'produce', 'productively'], 2, 'Cụm employee productivity, làm chủ ngữ.'),
  (3, 'Two nouns together', 'choice', 'All workers must follow the safety _____.', ARRAY['regulations', 'regulate', 'regulated', 'regulatory'], 1, 'Cụm safety regulations: quy định an toàn.'),
  (3, 'Two nouns together', 'fill', 'She filled out an _____ (apply) form.', ARRAY['application'], NULL, 'Application form: mẫu đơn.'),
  (3, 'Two nouns together', 'fill', 'The monthly _____ (sale) report is ready.', ARRAY['sales'], NULL, 'Sales report: báo cáo doanh số, sales có s.'),
  (3, 'Two nouns together', 'fill', 'Customer _____ (satisfy) is our first goal.', ARRAY['satisfaction'], NULL, 'Customer satisfaction: sự hài lòng của khách.'),
  (3, 'Two nouns together', 'write', 'Tôi có một buổi phỏng vấn xin việc ngày mai.
(I / have / a / job / interview / tomorrow)', ARRAY['I have a job interview tomorrow.'], NULL, 'Job interview, từ đầu ở số ít.'),
  (3, 'Two nouns together', 'write', 'Chúng tôi cần đồ dùng văn phòng.
(we / need / office / supply)', ARRAY['We need office supplies.'], NULL, 'Office supplies, từ sau ở số nhiều.'),
  (3, 'This, that, those', 'choice', 'The population of Tokyo is larger than _____ of Osaka.', ARRAY['those', 'that', 'this', 'it'], 2, 'That thay cho the population, số ít.'),
  (3, 'This, that, those', 'choice', '_____ who have finished the test may leave the room.', ARRAY['That', 'They', 'Those', 'This'], 3, 'Those who: những người mà.'),
  (3, 'This, that, those', 'choice', 'This year''s profits are higher than _____ of last year.', ARRAY['that', 'these', 'it', 'those'], 4, 'Those thay cho profits, số nhiều.'),
  (3, 'This, that, those', 'fill', 'Please sign both of _____ (this) papers.', ARRAY['these'], NULL, 'Papers là số nhiều.'),
  (3, 'This, that, those', 'fill', 'Those who _____ (want) to join should sign up today.', ARRAY['want'], NULL, 'Those là số nhiều nên want giữ nguyên.'),
  (3, 'This, that, those', 'fill', 'Her office is larger than _____ of the director.', ARRAY['that'], NULL, 'That thay cho office, số ít.'),
  (3, 'This, that, those', 'write', 'Những cái hộp này nặng.
(this / box / be / heavy)', ARRAY['These boxes are heavy.'], NULL, 'Số nhiều: these boxes are.'),
  (3, 'This, that, those', 'write', 'Những ai cần giúp đỡ nên gọi cho tôi.
(those / who / need / help / should / call / me)', ARRAY['Those who need help should call me.'], NULL, 'Those who + động từ số nhiều.'),
  (3, 'One, another, the other', 'choice', 'This plate is dirty. Could you bring me _____ one?', ARRAY['other', 'another', 'others', 'the others'], 2, 'One là số ít, chưa xác định: another one.'),
  (3, 'One, another, the other', 'choice', 'We have two offices. One is in Hanoi, and _____ is in Da Nang.', ARRAY['the other', 'another', 'others', 'other'], 1, 'Chỉ có hai cái: the other là cái còn lại.'),
  (3, 'One, another, the other', 'choice', 'Some of the staff take the bus, while _____ drive to work.', ARRAY['another', 'the other', 'others', 'other'], 3, 'Không có danh từ phía sau, số nhiều.'),
  (3, 'One, another, the other', 'fill', 'Please wait for _____ (another / other) five minutes.', ARRAY['another'], NULL, 'Another + số + danh từ số nhiều.'),
  (3, 'One, another, the other', 'fill', 'The two managers often help each _____.', ARRAY['other'], NULL, 'Each other: lẫn nhau.'),
  (3, 'One, another, the other', 'fill', 'Do you have this shirt in _____ (other / another) colors?', ARRAY['other'], NULL, 'Colors là số nhiều.'),
  (3, 'One, another, the other', 'write', 'Tôi có hai anh trai. Một người là bác sĩ, người còn lại là giáo viên.
(I / have / two brothers. / one / be / a doctor / and / the other / be / a teacher)', ARRAY['I have two brothers. One is a doctor, and the other is a teacher.', 'I have two brothers. One is a doctor and the other is a teacher.'], NULL, 'Hai người thì one và the other.'),
  (3, 'One, another, the other', 'write', 'Bạn có muốn một ly cà phê nữa không?
(would / you / like / another / cup of coffee)', ARRAY['Would you like another cup of coffee?'], NULL, 'Another + số ít: thêm một cái nữa.'),
  (3, 'Much, many, few, little', 'choice', 'The new system uses _____ electricity than the old one.', ARRAY['fewer', 'few', 'less', 'many'], 3, 'Electricity không đếm được.'),
  (3, 'Much, many, few, little', 'choice', '_____ customers have complained about the noise.', ARRAY['Much', 'Several', 'A little', 'Every'], 2, 'Customers là số nhiều đếm được.'),
  (3, 'Much, many, few, little', 'choice', 'There is _____ time left, so please hurry.', ARRAY['a few', 'few', 'many', 'little'], 4, 'Time không đếm được, gần như hết giờ.'),
  (3, 'Much, many, few, little', 'fill', 'How _____ luggage do you have? (much hay many)', ARRAY['much'], NULL, 'Luggage không đếm được.'),
  (3, 'Much, many, few, little', 'fill', 'A number of visitors _____ (be) waiting outside.', ARRAY['are', 'were'], NULL, 'A number of + số nhiều, động từ số nhiều.'),
  (3, 'Much, many, few, little', 'fill', 'We made _____ mistakes this year than last year. (fewer hay less)', ARRAY['fewer'], NULL, 'Mistakes đếm được.'),
  (3, 'Much, many, few, little', 'write', 'Tôi có vài câu hỏi.
(I / have / a few / question)', ARRAY['I have a few questions.'], NULL, 'A few + số nhiều.'),
  (3, 'Adjectives that look alike', 'choice', 'These files are _____ and may not leave the office.', ARRAY['confident', 'confidence', 'confidential', 'confidently'], 3, 'Tài liệu mật: confidential.'),
  (3, 'Adjectives that look alike', 'choice', 'Small cars are more _____ because they use less fuel.', ARRAY['economical', 'economic', 'economy', 'economist'], 1, 'Tiết kiệm: economical.'),
  (3, 'Adjectives that look alike', 'choice', 'Sales have grown for five _____ years.', ARRAY['successful', 'success', 'succeeding in', 'successive'], 4, 'Năm năm liên tiếp: successive.'),
  (3, 'Adjectives that look alike', 'fill', 'She is _____ (response) for training new staff.', ARRAY['responsible'], NULL, 'Responsible for: chịu trách nhiệm.'),
  (3, 'Adjectives that look alike', 'fill', 'A _____ (consider) number of people signed up. (đáng kể)', ARRAY['considerable'], NULL, 'Số lượng đáng kể: considerable.'),
  (3, 'Adjectives that look alike', 'fill', 'The guide gives a _____ (comprehend) list of hotels. (đầy đủ, toàn diện)', ARRAY['comprehensive'], NULL, 'Toàn diện: comprehensive.'),
  (3, 'Adjectives that look alike', 'write', 'Tôi chịu trách nhiệm về dự án này.
(I / be / responsible / for / this project)', ARRAY['I am responsible for this project.', 'I''m responsible for this project.'], NULL, 'Be responsible for.'),
  (3, 'Adjectives that look alike', 'write', 'Đó là một sự kiện thành công.
(it / be / a / success / event)', ARRAY['It was a successful event.', 'It is a successful event.'], NULL, 'Thành công: successful.'),
  (3, 'Always, hardly, hard', 'choice', 'The director is _____ respected in the industry.', ARRAY['high', 'highly', 'height', 'higher'], 2, 'Highly respected: rất được kính trọng.'),
  (3, 'Always, hardly, hard', 'choice', 'We have not seen Mr. Yamada _____.', ARRAY['late', 'later', 'lately', 'latest'], 3, 'Lately: gần đây, đi với hiện tại hoàn thành.'),
  (3, 'Always, hardly, hard', 'choice', 'The flight will be boarding _____.', ARRAY['shortly', 'short', 'shorten', 'shortage'], 1, 'Shortly: sắp, trong chốc lát.'),
  (3, 'Always, hardly, hard', 'fill', 'It was so dark that I could _____ (hard) see. (hầu như không)', ARRAY['hardly'], NULL, 'Hardly: hầu như không.'),
  (3, 'Always, hardly, hard', 'fill', 'The team worked _____ (hard) to finish on time.', ARRAY['hard'], NULL, 'Trạng từ của hard vẫn là hard.'),
  (3, 'Always, hardly, hard', 'fill', 'The hall was _____ (near) full. (gần như)', ARRAY['nearly'], NULL, 'Nearly: gần như.'),
  (3, 'Always, hardly, hard', 'write', 'Cô ấy không bao giờ đi trễ.
(she / be / never / late)', ARRAY['She is never late.'], NULL, 'Never đứng sau is.'),
  (3, 'Always, hardly, hard', 'write', 'Tôi thường ăn trưa lúc mười hai giờ.
(I / usually / have / lunch / at twelve)', ARRAY['I usually have lunch at twelve.', 'I usually have lunch at twelve o''clock.'], NULL, 'Usually đứng trước động từ thường.'),
  (3, 'Fixed ways to compare', 'choice', 'Applications must arrive no _____ than May 1.', ARRAY['late', 'later', 'latest', 'lately'], 2, 'No later than: chậm nhất là.'),
  (3, 'Fixed ways to compare', 'choice', 'The product is superior _____ any other on the market.', ARRAY['than', 'as', 'to', 'from'], 3, 'Superior đi với to.'),
  (3, 'Fixed ways to compare', 'choice', 'The harder they work, _____ they will finish.', ARRAY['the sooner', 'soon', 'soonest', 'as soon'], 1, 'The + so sánh hơn ở cả hai vế.'),
  (3, 'Fixed ways to compare', 'fill', 'It is getting colder and _____ (cold).', ARRAY['colder'], NULL, 'So sánh hơn and so sánh hơn: ngày càng.'),
  (3, 'Fixed ways to compare', 'fill', 'I would rather stay home _____ go out tonight.', ARRAY['than'], NULL, 'Would rather ... than.'),
  (3, 'Fixed ways to compare', 'fill', 'She prefers trains _____ planes.', ARRAY['to'], NULL, 'Prefer A to B.'),
  (3, 'Fixed ways to compare', 'write', 'Càng sớm càng tốt.
(the / soon / the / good)', ARRAY['The sooner, the better.'], NULL, 'The + so sánh hơn ở cả hai vế.'),
  (3, 'Fixed ways to compare', 'write', 'Thành phố ngày càng lớn hơn.
(the city / be / get / big / and / big)', ARRAY['The city is getting bigger and bigger.'], NULL, 'Bigger and bigger: ngày càng lớn.'),
  (3, 'I did or I have done', 'choice', 'Mr. Bauer _____ the company in 2009 and still works here.', ARRAY['has joined', 'joins', 'joined', 'was joined'], 3, 'In 2009 là lúc cụ thể.'),
  (3, 'I did or I have done', 'choice', 'The number of members _____ by 20 percent since January.', ARRAY['has grown', 'grew', 'grows', 'is growing'], 1, 'Since January đi với hiện tại hoàn thành.'),
  (3, 'I did or I have done', 'choice', 'When _____ the package arrive?', ARRAY['has', 'was', 'is', 'did'], 4, 'When hỏi lúc cụ thể: did + động từ nguyên.'),
  (3, 'I did or I have done', 'fill', 'We _____ (see) that movie last night.', ARRAY['saw'], NULL, 'Last night là quá khứ đơn.'),
  (3, 'I did or I have done', 'fill', 'I _____ (not, see) him since Monday.', ARRAY['have not seen', 'haven''t seen'], NULL, 'Since Monday đi với hiện tại hoàn thành.'),
  (3, 'I did or I have done', 'fill', 'She _____ (work) in Paris from 2010 to 2014.', ARRAY['worked'], NULL, 'Đã kết thúc năm 2014.'),
  (3, 'I did or I have done', 'write', 'Tôi đã gặp cô ấy hai ngày trước.
(I / meet / she / two days ago)', ARRAY['I met her two days ago.'], NULL, 'Ago đi với quá khứ đơn.'),
  (3, 'I did or I have done', 'write', 'Bạn đã ở đây bao lâu rồi?
(how long / you / be / here)', ARRAY['How long have you been here?'], NULL, 'How long + have you been.'),
  (3, 'Passive with two parts', 'choice', 'All new employees _____ a handbook on their first day.', ARRAY['give', 'are giving', 'have given', 'are given'], 4, 'Nhân viên được phát sổ tay.'),
  (3, 'Passive with two parts', 'choice', 'Passengers are _____ to keep their seat belts fastened.', ARRAY['advising', 'advised', 'advise', 'advice'], 2, 'Be advised to do: được khuyên.'),
  (3, 'Passive with two parts', 'choice', 'The prize was awarded _____ Dr. Meier.', ARRAY['to', 'for', 'by', 'at'], 1, 'Vật + be awarded to + người.'),
  (3, 'Passive with two parts', 'fill', 'I was _____ (tell) to come back tomorrow.', ARRAY['told'], NULL, 'Was told to do: được bảo.'),
  (3, 'Passive with two parts', 'fill', 'Visitors are not allowed _____ (take) photos.', ARRAY['to take'], NULL, 'Be allowed to do.'),
  (3, 'Passive with two parts', 'fill', 'He was _____ (offer) a better salary.', ARRAY['offered'], NULL, 'Người được đề nghị mức lương.'),
  (3, 'Passive with two parts', 'write', 'Cô ấy được trao một giải thưởng.
(she / give / a prize)', ARRAY['She was given a prize.'], NULL, 'Người lên đầu, vật đứng sau V3.'),
  (3, 'Passive with two parts', 'write', 'Bạn được mời tham dự bữa tiệc.
(you / invite / attend / the party)', ARRAY['You are invited to attend the party.', 'You were invited to attend the party.'], NULL, 'Be invited to do.'),
  (3, 'Be interested in, be based on', 'choice', 'The decision was based _____ the survey results.', ARRAY['in', 'on', 'with', 'to'], 2, 'Based on.'),
  (3, 'Be interested in, be based on', 'choice', 'Most guests were satisfied _____ their rooms.', ARRAY['for', 'about to', 'by of', 'with'], 4, 'Satisfied with.'),
  (3, 'Be interested in, be based on', 'choice', 'The town is known _____ its beautiful beaches.', ARRAY['for', 'as', 'to', 'with'], 1, 'Known for: nổi tiếng vì.'),
  (3, 'Be interested in, be based on', 'fill', 'Ms. Clark was involved _____ planning the event.', ARRAY['in'], NULL, 'Involved in: tham gia vào.'),
  (3, 'Be interested in, be based on', 'fill', 'The mountains are covered _____ snow.', ARRAY['with', 'in'], NULL, 'Covered with hoặc covered in đều đúng.'),
  (3, 'Be interested in, be based on', 'fill', 'We are committed to _____ (improve) our service.', ARRAY['improving'], NULL, 'Committed to + doing.'),
  (3, 'Be interested in, be based on', 'write', 'Tôi quan tâm đến vị trí này.
(I / be / interest / in / this position)', ARRAY['I am interested in this position.', 'I''m interested in this position.'], NULL, 'Interested in.'),
  (3, 'Be interested in, be based on', 'write', 'Câu chuyện dựa trên sự thật.
(the story / base / on / fact)', ARRAY['The story is based on fact.', 'The story is based on facts.', 'The story was based on fact.'], NULL, 'Based on.'),
  (3, 'To do as a noun', 'choice', 'The purpose of this meeting is _____ the new budget.', ARRAY['discuss', 'discussed', 'to discuss', 'discussion'], 3, 'Purpose is + to do.'),
  (3, 'To do as a noun', 'choice', '_____ is necessary to book in advance.', ARRAY['It', 'That', 'There', 'To'], 1, 'It is + tính từ + to do.'),
  (3, 'To do as a noun', 'choice', 'The clerk explained how _____ the form.', ARRAY['fill out', 'to fill out', 'filled out', 'filling out'], 2, 'How + to do.'),
  (3, 'To do as a noun', 'fill', 'Her job is _____ (answer) the phone.', ARRAY['to answer', 'answering'], NULL, 'Job is + to do hoặc doing.'),
  (3, 'To do as a noun', 'fill', 'It is not easy _____ (find) parking here.', ARRAY['to find'], NULL, 'It is + tính từ + to do.'),
  (3, 'To do as a noun', 'fill', 'I don''t know where _____ (go).', ARRAY['to go'], NULL, 'Where + to do.'),
  (3, 'To do as a noun', 'write', 'Kế hoạch của chúng tôi là mở một văn phòng mới.
(our plan / be / open / a new office)', ARRAY['Our plan is to open a new office.'], NULL, 'Plan is + to do.'),
  (3, 'To do as a noun', 'write', 'Học tiếng Anh không khó.
(it / be / not / difficult / learn / English)', ARRAY['It is not difficult to learn English.', 'It isn''t difficult to learn English.'], NULL, 'It is + tính từ + to do.'),
  (3, 'To do for a purpose', 'choice', '_____ a refund, please keep your receipt.', ARRAY['Receive', 'To receive', 'Received', 'Receives'], 2, 'Đầu câu có dấu phẩy, nghĩa là để nhận.'),
  (3, 'To do for a purpose', 'choice', 'The city needs more places _____ bicycles.', ARRAY['park', 'parked', 'parks', 'to park'], 4, 'Danh từ + to do.'),
  (3, 'To do for a purpose', 'choice', 'We changed the schedule in order _____ more visitors.', ARRAY['to attract', 'attracting', 'attract', 'attracted'], 1, 'In order to do.'),
  (3, 'To do for a purpose', 'fill', 'Mr. Rossi was the first person _____ (volunteer).', ARRAY['to volunteer'], NULL, 'The first + to do.'),
  (3, 'To do for a purpose', 'fill', 'She went to the bank _____ (open) an account.', ARRAY['to open'], NULL, 'To do: để làm gì.'),
  (3, 'To do for a purpose', 'fill', 'He spoke quietly so as not _____ (wake) the baby.', ARRAY['to wake'], NULL, 'So as not to do.'),
  (3, 'To do for a purpose', 'write', 'Tôi đến đây để gặp quản lý.
(I / come / here / meet / the manager)', ARRAY['I came here to meet the manager.', 'I come here to meet the manager.'], NULL, 'To do chỉ mục đích.'),
  (3, 'To do for a purpose', 'write', 'Để đặt chỗ, hãy gọi số này.
(make / a reservation / call / this number)', ARRAY['To make a reservation, call this number.', 'To make a reservation, please call this number.'], NULL, 'To do đầu câu nghĩa là để.'),
  (3, 'For someone to do, not to do', 'choice', 'It is necessary _____ all guests to register.', ARRAY['of', 'for', 'to', 'with'], 2, 'Necessary tả việc nên dùng for.'),
  (3, 'For someone to do, not to do', 'choice', 'It was careless _____ him to leave the door open.', ARRAY['for', 'by', 'with', 'of'], 4, 'Careless tả người nên dùng of.'),
  (3, 'For someone to do, not to do', 'choice', 'Please remember _____ the blue button.', ARRAY['not to press', 'to not pressing', 'don''t press', 'not pressing to'], 1, 'Not đứng trước to do.'),
  (3, 'For someone to do, not to do', 'fill', 'It is easy _____ children to learn songs.', ARRAY['for'], NULL, 'Easy tả việc nên dùng for.'),
  (3, 'For someone to do, not to do', 'fill', 'It was nice _____ you to call.', ARRAY['of'], NULL, 'Nice tả người nên dùng of.'),
  (3, 'For someone to do, not to do', 'fill', 'We decided _____ (not, buy) the car.', ARRAY['not to buy'], NULL, 'Not đứng trước to.'),
  (3, 'For someone to do, not to do', 'write', 'Bạn thật tử tế khi giúp tôi.
(it / be / kind / of you / help / I)', ARRAY['It was kind of you to help me.', 'It is kind of you to help me.'], NULL, 'Kind + of + người + to do.'),
  (3, 'For someone to do, not to do', 'write', 'Cô ấy hứa không đến trễ.
(she / promise / not / be / late)', ARRAY['She promised not to be late.'], NULL, 'Not to + động từ nguyên.'),
  (3, 'Too, enough, so that', 'choice', 'The hall is not _____ to hold 500 people.', ARRAY['enough large', 'large enough', 'too large', 'so large'], 2, 'Tính từ + enough + to do.'),
  (3, 'Too, enough, so that', 'choice', 'The coffee was _____ hot to drink.', ARRAY['so', 'very', 'too', 'enough'], 3, 'Too + tính từ + to do.'),
  (3, 'Too, enough, so that', 'choice', 'The speech was _____ long that some people fell asleep.', ARRAY['too', 'such', 'very', 'so'], 4, 'So + tính từ + that.'),
  (3, 'Too, enough, so that', 'fill', 'Do we have enough chairs _____ (seat) everyone?', ARRAY['to seat'], NULL, 'Enough + danh từ + to do.'),
  (3, 'Too, enough, so that', 'fill', 'He was _____ tired to work. (quá)', ARRAY['too'], NULL, 'Too + tính từ + to do.'),
  (3, 'Too, enough, so that', 'fill', 'It was _____ a good hotel that we stayed three more nights. (so hay such)', ARRAY['such'], NULL, 'Such + a + tính từ + danh từ.'),
  (3, 'Too, enough, so that', 'write', 'Căn phòng quá nhỏ để tổ chức cuộc họp.
(the room / be / too / small / hold / the meeting)', ARRAY['The room is too small to hold the meeting.', 'The room was too small to hold the meeting.'], NULL, 'Too + tính từ + to do.'),
  (3, 'Too, enough, so that', 'write', 'Chúng tôi có đủ tiền để mua nó.
(we / have / enough / money / buy / it)', ARRAY['We have enough money to buy it.'], NULL, 'Enough đứng trước danh từ.'),
  (3, 'Doing as a noun', 'choice', 'Ms. Sato is good at _____ problems.', ARRAY['solve', 'solution', 'solving', 'solved'], 3, 'Sau at, có tân ngữ problems nên dùng V-ing.'),
  (3, 'Doing as a noun', 'choice', '_____ the equipment regularly prevents accidents.', ARRAY['Checking', 'Checked', 'Check', 'Checks'], 1, 'Cần V-ing làm chủ ngữ, có tân ngữ the equipment.'),
  (3, 'Doing as a noun', 'choice', 'He left the office without _____ off the lights.', ARRAY['turn', 'turned', 'to turn', 'turning'], 4, 'Sau without là V-ing.'),
  (3, 'Doing as a noun', 'fill', 'Please call us before _____ (visit).', ARRAY['visiting'], NULL, 'Sau before là V-ing.'),
  (3, 'Doing as a noun', 'fill', 'Selling houses _____ (be) not easy.', ARRAY['is'], NULL, 'V-ing làm chủ ngữ là số ít.'),
  (3, 'Doing as a noun', 'fill', 'She apologized for _____ (be) late.', ARRAY['being'], NULL, 'Sau for là V-ing.'),
  (3, 'Doing as a noun', 'write', 'Cảm ơn bạn đã giúp tôi.
(thank you / for / help / me)', ARRAY['Thank you for helping me.'], NULL, 'Sau for là V-ing.'),
  (3, 'Doing as a noun', 'write', 'Đi bộ tốt cho bạn.
(walk / be / good / for you)', ARRAY['Walking is good for you.'], NULL, 'V-ing làm chủ ngữ, số ít.'),
  (3, 'Look forward to doing', 'choice', 'We look forward to _____ business with your company.', ARRAY['do', 'doing', 'done', 'does'], 2, 'Look forward to + V-ing.'),
  (3, 'Look forward to doing', 'choice', 'The staff had trouble _____ the new software.', ARRAY['to use', 'use', 'used', 'using'], 4, 'Have trouble + V-ing.'),
  (3, 'Look forward to doing', 'choice', 'This book is worth _____ twice.', ARRAY['reading', 'to read', 'read', 'reads'], 1, 'Be worth + V-ing.'),
  (3, 'Look forward to doing', 'fill', 'I am used to _____ (get) up early.', ARRAY['getting'], NULL, 'Be used to + V-ing: quen với.'),
  (3, 'Look forward to doing', 'fill', 'She used to _____ (work) in a hospital. (trước kia)', ARRAY['work'], NULL, 'Used to + động từ nguyên: trước kia.'),
  (3, 'Look forward to doing', 'fill', 'They spent two hours _____ (clean) the kitchen.', ARRAY['cleaning'], NULL, 'Spend time + V-ing.'),
  (3, 'Look forward to doing', 'write', 'Tôi mong gặp bạn.
(I / look forward to / meet / you)', ARRAY['I look forward to meeting you.', 'I am looking forward to meeting you.', 'I''m looking forward to meeting you.'], NULL, 'Look forward to + V-ing.'),
  (3, 'Look forward to doing', 'write', 'Cô ấy bận trả lời điện thoại.
(she / be / busy / answer / the phone)', ARRAY['She is busy answering the phone.'], NULL, 'Be busy + V-ing.'),
  (3, 'Stop doing or stop to do', 'choice', 'Please remember _____ off your computer before you leave.', ARRAY['turning', 'turned', 'to turn', 'turn'], 3, 'Việc cần làm nên dùng to do.'),
  (3, 'Stop doing or stop to do', 'choice', 'We regret _____ you that the position has been filled.', ARRAY['to inform', 'informing of', 'inform', 'informed'], 1, 'Regret to inform: rất tiếc phải báo.'),
  (3, 'Stop doing or stop to do', 'choice', 'The two companies stopped _____ each other''s ads and began to cooperate.', ARRAY['to copying', 'copying', 'copy', 'copied'], 2, 'Thôi không sao chép nữa.'),
  (3, 'Stop doing or stop to do', 'fill', 'I remember _____ (meet) him last year.', ARRAY['meeting'], NULL, 'Việc đã xảy ra nên dùng doing.'),
  (3, 'Stop doing or stop to do', 'fill', 'On the way home, we stopped _____ (buy) some fruit.', ARRAY['to buy'], NULL, 'Dừng lại để mua.'),
  (3, 'Stop doing or stop to do', 'fill', 'Don''t forget _____ (sign) the form.', ARRAY['to sign'], NULL, 'Việc chưa làm nên dùng to do.'),
  (3, 'Stop doing or stop to do', 'write', 'Đừng quên gửi email.
(do not / forget / send / the email)', ARRAY['Don''t forget to send the email.', 'Do not forget to send the email.'], NULL, 'Việc chưa làm: to do.'),
  (3, 'Stop doing or stop to do', 'write', 'Trời đã ngừng mưa.
(it / stop / rain)', ARRAY['It stopped raining.', 'It has stopped raining.'], NULL, 'Stop + doing: thôi không nữa.'),
  (3, 'Rising prices, attached files', 'choice', 'Please see the _____ schedule for more details.', ARRAY['attaching', 'attached', 'attach', 'attachment'], 2, 'Lịch được đính kèm: attached.'),
  (3, 'Rising prices, attached files', 'choice', 'We are looking for an _____ sales manager.', ARRAY['experiencing', 'experience', 'experiences', 'experienced'], 4, 'Giàu kinh nghiệm: experienced.'),
  (3, 'Rising prices, attached files', 'choice', 'The company is one of the _____ producers of rice in Asia.', ARRAY['leading', 'led', 'lead', 'leader'], 1, 'Hàng đầu: leading.'),
  (3, 'Rising prices, attached files', 'fill', 'This offer is for a _____ (limit) time only.', ARRAY['limited'], NULL, 'Limited time: thời gian có hạn.'),
  (3, 'Rising prices, attached files', 'fill', 'Please finish the _____ (remain) work today.', ARRAY['remaining'], NULL, 'Phần việc còn lại: remaining.'),
  (3, 'Rising prices, attached files', 'fill', 'We need _____ (detail) information about the product.', ARRAY['detailed'], NULL, 'Detailed information: thông tin chi tiết.'),
  (3, 'Rising prices, attached files', 'write', 'Vui lòng đọc tài liệu đính kèm.
(please / read / the / attach / document)', ARRAY['Please read the attached document.'], NULL, 'Tài liệu bị đính kèm: attached.'),
  (3, 'Rising prices, attached files', 'write', 'Giá tăng là một vấn đề.
(rise / price / be / a problem)', ARRAY['Rising prices are a problem.'], NULL, 'Prices tự tăng: rising, số nhiều nên are.'),
  (3, 'And, but, or, so', 'choice', 'The work must be done quickly and _____.', ARRAY['careful', 'care', 'carefully', 'caring'], 3, 'Quickly là trạng từ nên bên kia cũng là trạng từ.'),
  (3, 'And, but, or, so', 'choice', 'The hotel was full, _____ we stayed with a friend.', ARRAY['so', 'but', 'or', 'yet'], 1, 'Kết quả của việc khách sạn hết phòng.'),
  (3, 'And, but, or, so', 'choice', 'You may pay by cash _____ by credit card.', ARRAY['but', 'or', 'so', 'yet'], 2, 'Hoặc cách này hoặc cách kia.'),
  (3, 'And, but, or, so', 'fill', 'The job involves traveling and _____ (meet) clients.', ARRAY['meeting'], NULL, 'Cùng dạng với traveling.'),
  (3, 'And, but, or, so', 'fill', 'She is young _____ very experienced. (nhưng)', ARRAY['but', 'yet'], NULL, 'Hai ý trái nhau.'),
  (3, 'And, but, or, so', 'fill', 'Please check and _____ (sign) the form.', ARRAY['sign'], NULL, 'Cùng dạng với check.'),
  (3, 'And, but, or, so', 'write', 'Căn phòng nhỏ nhưng sạch.
(the room / be / small / but / clean)', ARRAY['The room is small but clean.'], NULL, 'Hai tính từ nối bằng but.'),
  (3, 'And, but, or, so', 'write', 'Tôi bị ốm nên tôi ở nhà.
(I / be / sick / so / I / stay / home)', ARRAY['I was sick, so I stayed home.', 'I was sick so I stayed home.'], NULL, 'So chỉ kết quả.'),
  (3, 'Although, so that, so ... that', 'choice', '_____ the product is expensive, it sells very well.', ARRAY['Despite', 'Although', 'Because of', 'So that'], 2, 'Hai vế trái ngược, phía sau là câu.'),
  (3, 'Although, so that, so ... that', 'choice', 'Please arrive early _____ we can start on time.', ARRAY['although', 'despite', 'whereas', 'so that'], 4, 'Mục đích, vế sau có can.'),
  (3, 'Although, so that, so ... that', 'choice', 'The line was so long _____ we decided to come back later.', ARRAY['that', 'than', 'as', 'which'], 1, 'So ... that: đến nỗi.'),
  (3, 'Although, so that, so ... that', 'fill', '_____ (Although / Despite) the delay, the show was a success.', ARRAY['Despite'], NULL, 'The delay là danh từ.'),
  (3, 'Although, so that, so ... that', 'fill', 'She wrote it down so _____ she would not forget.', ARRAY['that'], NULL, 'So that: để.'),
  (3, 'Although, so that, so ... that', 'fill', 'My office is noisy, _____ yours is quiet. (whereas / unless)', ARRAY['whereas'], NULL, 'Hai vế trái ngược.'),
  (3, 'Although, so that, so ... that', 'write', 'Dù trời lạnh, chúng tôi vẫn đi ra ngoài.
(although / it / be / cold / we / go out)', ARRAY['Although it was cold, we went out.', 'We went out although it was cold.'], NULL, 'Although + câu, không có but.'),
  (3, 'Although, so that, so ... that', 'write', 'Hãy nói chậm để tôi có thể hiểu.
(please / speak / slowly / so that / I / can / understand)', ARRAY['Please speak slowly so that I can understand.'], NULL, 'So that + câu có can.'),
  (3, 'In, on, at for time', 'choice', 'The bank opens _____ 8:30 on weekdays.', ARRAY['in', 'on', 'at', 'by to'], 3, 'Giờ dùng at.'),
  (3, 'In, on, at for time', 'choice', 'The workshop will be held _____ Tuesday afternoon.', ARRAY['on', 'in', 'at', 'for'], 1, 'Có tên thứ thì dùng on.'),
  (3, 'In, on, at for time', 'choice', 'The factory was built _____ 1965.', ARRAY['at', 'on', 'to', 'in'], 4, 'Năm dùng in.'),
  (3, 'In, on, at for time', 'fill', 'The conference is _____ March 12.', ARRAY['on'], NULL, 'Ngày cụ thể dùng on.'),
  (3, 'In, on, at for time', 'fill', 'It is quiet here _____ night.', ARRAY['at'], NULL, 'Cụm at night.'),
  (3, 'In, on, at for time', 'fill', 'The results will be ready _____ three days. (ba ngày nữa)', ARRAY['in'], NULL, 'In + khoảng thời gian: sau bao lâu nữa.'),
  (3, 'In, on, at for time', 'write', 'Cuộc họp bắt đầu lúc mười giờ.
(the meeting / start / at ten)', ARRAY['The meeting starts at ten.', 'The meeting starts at ten o''clock.'], NULL, 'Giờ dùng at.'),
  (3, 'In, on, at for time', 'write', 'Chúng tôi đóng cửa vào sáng Chủ nhật.
(we / be / closed / Sunday morning)', ARRAY['We are closed on Sunday morning.', 'We are closed on Sunday mornings.'], NULL, 'Có tên thứ thì dùng on.'),
  (3, 'In, on, at for place', 'choice', 'Your seat is _____ the window and the aisle.', ARRAY['among', 'between', 'across', 'through'], 2, 'Giữa hai bên: between.'),
  (3, 'In, on, at for place', 'choice', 'The restroom is _____ the second floor.', ARRAY['in', 'at', 'on', 'to'], 3, 'Tầng dùng on.'),
  (3, 'In, on, at for place', 'choice', 'A new café has opened _____ from the station.', ARRAY['across', 'along', 'among', 'above'], 1, 'Across from: đối diện.'),
  (3, 'In, on, at for place', 'fill', 'The pictures are hanging _____ the wall.', ARRAY['on'], NULL, 'Trên bề mặt: on.'),
  (3, 'In, on, at for place', 'fill', 'I''ll meet you _____ the bus stop.', ARRAY['at'], NULL, 'Một điểm: at.'),
  (3, 'In, on, at for place', 'fill', 'She was sitting _____ to the manager. (cạnh)', ARRAY['next'], NULL, 'Next to: bên cạnh.'),
  (3, 'In, on, at for place', 'write', 'Nhà hàng ở đối diện khách sạn.
(the restaurant / be / across from / the hotel)', ARRAY['The restaurant is across from the hotel.'], NULL, 'Across from: đối diện.'),
  (3, 'In, on, at for place', 'write', 'Văn phòng tôi ở tầng năm.
(my office / be / the fifth floor)', ARRAY['My office is on the fifth floor.'], NULL, 'Tầng dùng on.'),
  (3, 'By, for, about, with', 'choice', 'You can improve your score _____ practicing every day.', ARRAY['with', 'for', 'by', 'as'], 3, 'By + V-ing: bằng cách.'),
  (3, 'By, for, about, with', 'choice', 'Mr. Haas joined the firm _____ a legal adviser.', ARRAY['as', 'like', 'by', 'about'], 1, 'Vai trò thật: as.'),
  (3, 'By, for, about, with', 'choice', 'Please call us with any questions _____ your order.', ARRAY['regard', 'regarding', 'regards', 'regarded'], 2, 'Regarding: về.'),
  (3, 'By, for, about, with', 'fill', 'Exports increased _____ 15 percent.', ARRAY['by'], NULL, 'Mức chênh lệch: by.'),
  (3, 'By, for, about, with', 'fill', 'He opened the box _____ a knife.', ARRAY['with'], NULL, 'Dụng cụ: with.'),
  (3, 'By, for, about, with', 'fill', 'Thank you _____ your quick reply.', ARRAY['for'], NULL, 'Thank you for.'),
  (3, 'By, for, about, with', 'write', 'Tôi đi làm bằng tàu.
(I / go / to work / train)', ARRAY['I go to work by train.'], NULL, 'By + phương tiện, không có the.'),
  (3, 'By, for, about, with', 'write', 'Cô ấy làm việc với vai trò quản lý.
(she / work / as / manager)', ARRAY['She works as a manager.'], NULL, 'As + a + nghề.'),
  (3, 'According to, due to', 'choice', '_____ the weather report, it will snow tonight.', ARRAY['According', 'According to', 'Accordingly', 'In accordance'], 2, 'According to: theo.'),
  (3, 'According to, due to', 'choice', 'The outdoor concert was moved inside _____ heavy rain.', ARRAY['because', 'since', 'although', 'due to'], 4, 'Heavy rain là danh từ nên cần giới từ.'),
  (3, 'According to, due to', 'choice', '_____ the presentation, there will be time for questions.', ARRAY['Following', 'Followed', 'Follow', 'Follows'], 1, 'Following: sau.'),
  (3, 'According to, due to', 'fill', 'I would like to thank you on behalf _____ our staff.', ARRAY['of'], NULL, 'On behalf of: thay mặt.'),
  (3, 'According to, due to', 'fill', 'In addition _____ English, she speaks French.', ARRAY['to'], NULL, 'In addition to: ngoài ra.'),
  (3, 'According to, due to', 'fill', 'In case _____ fire, use the stairs.', ARRAY['of'], NULL, 'In case of + danh từ.'),
  (3, 'According to, due to', 'write', 'Theo bản đồ, khách sạn ở gần đây.
(according to / the map / the hotel / be / near here)', ARRAY['According to the map, the hotel is near here.'], NULL, 'According to + danh từ.'),
  (3, 'According to, due to', 'write', 'Chúng tôi đi tàu thay vì đi xe buýt.
(we / take / the train / instead of / the bus)', ARRAY['We took the train instead of the bus.', 'We take the train instead of the bus.'], NULL, 'Instead of + danh từ.'),
  (3, 'The person I met', 'choice', 'The candidate _____ we interviewed yesterday was excellent.', ARRAY['which', 'whose', 'whom', 'what'], 3, 'Chỉ người, phía sau là chủ ngữ we.'),
  (3, 'The person I met', 'choice', 'The laptop _____ I ordered has not arrived.', ARRAY['who', 'which', 'whose', 'what'], 2, 'Chỉ vật, làm tân ngữ của ordered.'),
  (3, 'The person I met', 'choice', 'The person to _____ you should send the form is Mr. Lim.', ARRAY['whom', 'who', 'that', 'which'], 1, 'Sau giới từ to, chỉ người: whom.'),
  (3, 'The person I met', 'fill', 'The photos _____ (which / who) she took are beautiful.', ARRAY['which'], NULL, 'Photos là vật.'),
  (3, 'The person I met', 'fill', 'The clients _____ (which / whom) we met were friendly.', ARRAY['whom'], NULL, 'Clients là người.'),
  (3, 'The person I met', 'fill', 'This is the room in _____ the meeting was held.', ARRAY['which'], NULL, 'Sau giới từ in, chỉ vật: which.'),
  (3, 'The person I met', 'write', 'Người phụ nữ mà tôi gặp là một bác sĩ.
(the woman / I / meet / be / a doctor)', ARRAY['The woman I met is a doctor.', 'The woman whom I met is a doctor.', 'The woman who I met is a doctor.', 'The woman that I met is a doctor.', 'The woman I met was a doctor.'], NULL, 'Who, whom, that làm tân ngữ nên bỏ được.'),
  (3, 'The person I met', 'write', 'Cuốn sách tôi mua rất thú vị.
(the book / I / buy / be / very interesting)', ARRAY['The book I bought is very interesting.', 'The book that I bought is very interesting.', 'The book which I bought is very interesting.', 'The book I bought was very interesting.'], NULL, 'That, which làm tân ngữ nên bỏ được.'),
  (3, 'Whose', 'choice', 'We work with a designer _____ style is very modern.', ARRAY['whose', 'that', 'who', 'which'], 1, 'Phong cách của người đó: whose style.'),
  (3, 'Whose', 'choice', 'The employee _____ won the award has worked here for ten years.', ARRAY['whose', 'whom', 'what', 'who'], 4, 'Phía sau là động từ won nên dùng who.'),
  (3, 'Whose', 'fill', 'I know a man _____ brother is a pilot.', ARRAY['whose'], NULL, 'Anh của người đó: whose.'),
  (3, 'Whose', 'fill', 'The company _____ makes these toys is Danish. (which / whose)', ARRAY['which'], NULL, 'Phía sau là động từ makes.'),
  (3, 'Whose', 'fill', 'A hotel _____ rooms have a sea view costs more.', ARRAY['whose'], NULL, 'Phòng của khách sạn: whose.'),
  (3, 'Whose', 'write', 'Tôi có một người bạn có bố là bác sĩ.
(I / have / a friend / whose / father / be / a doctor)', ARRAY['I have a friend whose father is a doctor.'], NULL, 'Whose + danh từ, không có the.'),
  (3, 'Whose', 'write', 'Những nhân viên có tên trong danh sách nên đến Phòng 2.
(employees / whose / name / be / on the list / should / go / to Room 2)', ARRAY['Employees whose names are on the list should go to Room 2.'], NULL, 'Whose names, số nhiều nên are.'),
  (3, 'Where, when, why', 'choice', 'This is the building _____ the conference will be held.', ARRAY['which', 'what', 'whose', 'where'], 4, 'Câu phía sau đã đủ, chỉ nơi.'),
  (3, 'Where, when, why', 'choice', 'Spring is the season _____ most tourists come.', ARRAY['when', 'where', 'which', 'who'], 1, 'Season là thời gian, câu phía sau đủ.'),
  (3, 'Where, when, why', 'choice', 'The museum _____ we visited was free.', ARRAY['where', 'which', 'when', 'what'], 2, 'Visited thiếu tân ngữ nên dùng which.'),
  (3, 'Where, when, why', 'fill', 'Please tell me the reason _____ you were late.', ARRAY['why'], NULL, 'The reason why.'),
  (3, 'Where, when, why', 'fill', 'I remember the day _____ we first met.', ARRAY['when'], NULL, 'Day là thời gian.'),
  (3, 'Where, when, why', 'fill', 'The shop _____ I bought this bag has closed.', ARRAY['where'], NULL, 'Bought đã có tân ngữ this bag nên dùng where.'),
  (3, 'Where, when, why', 'write', 'Đây là văn phòng nơi tôi làm việc.
(this / be / the office / where / I / work)', ARRAY['This is the office where I work.'], NULL, 'I work đã đủ nên dùng where.'),
  (3, 'Where, when, why', 'write', 'Tôi không biết lý do tại sao cô ấy rời đi.
(I / not / know / the reason / why / she / leave)', ARRAY['I don''t know the reason why she left.', 'I do not know the reason why she left.'], NULL, 'The reason why + câu đủ.'),
  (3, 'What or that', 'choice', '_____ the customers want is better service.', ARRAY['That', 'Which', 'What', 'Who'], 3, 'Không có danh từ phía trước, want thiếu tân ngữ.'),
  (3, 'What or that', 'choice', 'He said _____ the meeting was canceled.', ARRAY['what', 'that', 'which', 'who'], 2, 'Câu phía sau đã đủ nên dùng that.'),
  (3, 'What or that', 'choice', 'Please send me everything _____ you have about the project.', ARRAY['that', 'what', 'who', 'whose'], 1, 'Có everything phía trước nên dùng that.'),
  (3, 'What or that', 'fill', 'I don''t understand _____ he is saying. (what / that)', ARRAY['what'], NULL, 'Saying thiếu tân ngữ.'),
  (3, 'What or that', 'fill', 'The good news is _____ we got the contract. (what / that)', ARRAY['that'], NULL, 'Câu phía sau đã đủ.'),
  (3, 'What or that', 'fill', 'What we need _____ (be) more practice.', ARRAY['is'], NULL, 'What ... làm chủ ngữ là số ít.'),
  (3, 'What or that', 'write', 'Đó là điều tôi muốn.
(that / be / what / I / want)', ARRAY['That is what I want.', 'That''s what I want.'], NULL, 'What = cái mà.'),
  (3, 'What or that', 'write', 'Tôi nghĩ rằng cô ấy đúng.
(I / think / that / she / be / right)', ARRAY['I think that she is right.', 'I think she is right.'], NULL, 'That + câu đủ.'),
  (3, 'If ... should, were to', 'choice', '_____ you need any assistance, please contact the front desk.', ARRAY['Should', 'Would', 'Did', 'If were'], 1, 'Đảo should, bỏ if.'),
  (3, 'If ... should, were to', 'choice', 'Should the package _____ late, we will refund the shipping cost.', ARRAY['arrives', 'arrived', 'arrive', 'arriving'], 3, 'Sau should là động từ nguyên.'),
  (3, 'If ... should, were to', 'choice', 'If the factory _____ to close, many people would lose their jobs.', ARRAY['is', 'were', 'will', 'be'], 2, 'If + were to + động từ nguyên.'),
  (3, 'If ... should, were to', 'fill', 'Should you _____ (have) any problems, let us know.', ARRAY['have'], NULL, 'Sau should là động từ nguyên.'),
  (3, 'If ... should, were to', 'fill', 'If it should rain, the party _____ be held inside. (will / had)', ARRAY['will'], NULL, 'Should đi với will.'),
  (3, 'If ... should, were to', 'fill', '_____ you change your mind, please call me. (nếu, năm bỏ if)', ARRAY['Should'], NULL, 'Đảo should lên đầu.'),
  (3, 'If ... should, were to', 'write', 'Nếu bạn có bất kỳ câu hỏi nào, hãy gọi cho chúng tôi. (bắt đầu bằng should)
(should / you / have / any / question / please / call / us)', ARRAY['Should you have any questions, please call us.'], NULL, 'Should + chủ ngữ + động từ nguyên.'),
  (3, 'If ... should, were to', 'write', 'Lỡ như chuyến tàu trễ, tôi sẽ gọi cho bạn.
(if / the train / should / be / late / I / will / call / you)', ARRAY['If the train should be late, I will call you.', 'If the train should be late, I''ll call you.'], NULL, 'If ... should + động từ nguyên, vế sau will.'),
  (3, 'If, mixed times', 'choice', 'If we had bought that house, we _____ near the beach now.', ARRAY['would have lived', 'would live', 'will live', 'had lived'], 2, 'Có now nên kết quả ở hiện tại.'),
  (3, 'If, mixed times', 'choice', 'If he _____ the company in 2010, he would be a director today.', ARRAY['joins', 'has joined', 'had joined', 'would join'], 3, 'In 2010 là quá khứ: had + V3.'),
  (3, 'If, mixed times', 'choice', 'Had she taken the earlier train, she _____ here by now.', ARRAY['would be', 'will be', 'had been', 'was'], 1, 'By now: kết quả ở hiện tại.'),
  (3, 'If, mixed times', 'fill', 'If I had gone to bed early, I would not _____ (be) tired now.', ARRAY['be'], NULL, 'Would not + động từ nguyên vì có now.'),
  (3, 'If, mixed times', 'fill', 'If they had _____ (fix) the roof last year, it would not leak today.', ARRAY['fixed'], NULL, 'Had + V3.'),
  (3, 'If, mixed times', 'fill', 'If you _____ (tell) me yesterday, I would know what to do now.', ARRAY['had told'], NULL, 'Yesterday nên dùng had + V3.'),
  (3, 'If, mixed times', 'write', 'Nếu tôi đã ăn sáng, bây giờ tôi sẽ không đói.
(if / I / have / breakfast / I / would / not / be / hungry / now)', ARRAY['If I had had breakfast, I would not be hungry now.', 'If I had had breakfast, I wouldn''t be hungry now.'], NULL, 'Had + V3 (had had), vế chính would + V.'),
  (3, 'If, mixed times', 'write', 'Nếu chúng tôi đã mua vé, bây giờ chúng tôi sẽ ở buổi hòa nhạc.
(if / we / buy / tickets / we / would / be / at the concert / now)', ARRAY['If we had bought tickets, we would be at the concert now.'], NULL, 'Had + V3, vế chính would + V vì có now.'),
  (3, 'I wish', 'choice', 'I wish our office _____ closer to the station.', ARRAY['is', 'will be', 'were', 'has been'], 3, 'Ước cho bây giờ: were.'),
  (3, 'I wish', 'choice', 'Ms. Costa wishes she _____ the job offer last year.', ARRAY['accepts', 'had accepted', 'accepted', 'would accept'], 2, 'Last year nên dùng had + V3.'),
  (3, 'I wish', 'choice', 'We _____ to inform you that the store will close early today.', ARRAY['wish', 'hope that', 'want you', 'would'], 1, 'Wish to do: xin được, muốn.'),
  (3, 'I wish', 'fill', 'I wish I _____ (can) speak French.', ARRAY['could'], NULL, 'Lùi một thì: can thành could.'),
  (3, 'I wish', 'fill', 'He wishes he _____ (not, sell) his house last month.', ARRAY['had not sold', 'hadn''t sold'], NULL, 'Last month nên dùng had not + V3.'),
  (3, 'I wish', 'fill', 'I hope the weather _____ (be) nice tomorrow.', ARRAY['is', 'will be'], NULL, 'Hope dùng thì bình thường.'),
  (3, 'I wish', 'write', 'Tôi ước tôi biết tên cô ấy.
(I / wish / I / know / her name)', ARRAY['I wish I knew her name.'], NULL, 'Ước cho bây giờ: knew.'),
  (3, 'I wish', 'write', 'Tôi ước tôi đã gọi cho bạn hôm qua.
(I / wish / I / call / you / yesterday)', ARRAY['I wish I had called you yesterday.'], NULL, 'Tiếc chuyện hôm qua: had + V3.'),
  (3, 'A and B, A or B', 'choice', 'Both the printer and the scanner _____ out of order.', ARRAY['is', 'are', 'was', 'be'], 2, 'Both A and B là số nhiều.'),
  (3, 'A and B, A or B', 'choice', 'Either the guide or the visitors _____ mistaken about the time.', ARRAY['is', 'was', 'has', 'are'], 4, 'Theo phần gần động từ: visitors.'),
  (3, 'A and B, A or B', 'choice', 'The director, together with two assistants, _____ to attend.', ARRAY['plans', 'plan', 'planning', 'are planning'], 1, 'Theo phần đầu: the director.'),
  (3, 'A and B, A or B', 'fill', 'Not only the shoes but also the bag _____ (be) on sale. (hiện tại)', ARRAY['is'], NULL, 'Theo phần gần động từ: the bag.'),
  (3, 'A and B, A or B', 'fill', 'Neither my boss nor I _____ (know) the answer. (hiện tại)', ARRAY['know'], NULL, 'Theo phần gần động từ: I.'),
  (3, 'A and B, A or B', 'fill', 'Every door and window _____ (have) been checked.', ARRAY['has'], NULL, 'Every đi với số ít.'),
  (3, 'A and B, A or B', 'write', 'Cả Lan và Minh đều làm việc ở đây.
(both / Lan / and / Minh / work / here)', ARRAY['Both Lan and Minh work here.'], NULL, 'Both A and B là số nhiều.'),
  (3, 'A and B, A or B', 'write', 'Cả quản lý lẫn nhân viên đều không ở đây. (dùng neither ... nor)
(neither / the manager / nor / the workers / be / here)', ARRAY['Neither the manager nor the workers are here.', 'Neither the manager nor the workers were here.'], NULL, 'Theo phần gần động từ: workers.'),
  (3, 'Tenses in two clauses', 'choice', 'The clerk told us that the store _____ soon.', ARRAY['will close', 'would close', 'closes by', 'is closed to'], 2, 'Told là quá khứ nên dùng would.'),
  (3, 'Tenses in two clauses', 'choice', 'Mr. Finch said that he _____ the report the day before.', ARRAY['finishes', 'will finish', 'has finished', 'had finished'], 4, 'Việc xảy ra trước lúc nói: had + V3.'),
  (3, 'Tenses in two clauses', 'choice', 'The agent says the tickets _____ available next week.', ARRAY['will be', 'had been', 'would have been', 'being'], 1, 'Says là hiện tại, next week là tương lai.'),
  (3, 'Tenses in two clauses', 'fill', 'I thought you _____ (be) at home.', ARRAY['were'], NULL, 'Thought là quá khứ, you đi với were.'),
  (3, 'Tenses in two clauses', 'fill', 'They promised they _____ (will) help us.', ARRAY['would'], NULL, 'Promised là quá khứ nên will thành would.'),
  (3, 'Tenses in two clauses', 'fill', 'She said she _____ (can) not hear me.', ARRAY['could'], NULL, 'Can thành could.'),
  (3, 'Tenses in two clauses', 'write', 'Anh ấy nói anh ấy bận.
(he / say / he / be / busy)', ARRAY['He said he was busy.', 'He said that he was busy.', 'He says he is busy.'], NULL, 'Said là quá khứ nên is thành was.'),
  (3, 'Tenses in two clauses', 'write', 'Cô ấy nói cô ấy sẽ gọi lại.
(she / say / she / will / call back)', ARRAY['She said she would call back.', 'She said that she would call back.', 'She says she will call back.'], NULL, 'Said là quá khứ nên will thành would.'),
  (6, 'Traps in pictures', 'choice', 'Tranh: một người đàn ông đang đọc báo trên ghế dài. Câu nào _____ với tranh?', ARRAY['He is sitting on a bench.', 'He is buying a newspaper.', 'He is fixing a bench.', 'He is folding a map.'], 1, 'Người đọc báo trên ghế dài thì đang ngồi. Ba câu kia có vật đúng hoặc gần đúng nhưng sai hành động.'),
  (6, 'Traps in pictures', 'choice', 'Tranh: bàn ăn đã bày sẵn, không có người. Câu nào _____ với tranh?', ARRAY['The table is being set.', 'The table has been set.', 'People are eating.', 'A waiter is taking an order.'], 2, 'Không có người nên bỏ câu có being và hai câu có người.'),
  (6, 'Traps in pictures', 'choice', 'Tranh: ba người đứng, một người ngồi. Câu nào _____ với tranh?', ARRAY['They are all standing.', 'Nobody is sitting.', 'One of them is sitting.', 'They are all sitting.'], 3, 'Chỉ một người ngồi. All và nobody đều sai.'),
  (6, 'Traps in pictures', 'choice', 'Tranh: một cô gái đang đội mũ sẵn. Câu nào _____ với tranh?', ARRAY['She is putting on a hat.', 'She is buying a hat.', 'She is wearing a hat.', 'She is taking off a hat.'], 3, 'Mũ đã ở trên đầu nên dùng wearing.'),
  (6, 'Traps in pictures', 'choice', 'Tranh: xe đạp dựa vào tường. Câu nào _____ với tranh?', ARRAY['A bicycle is being repaired.', 'A man is riding a bicycle.', 'A bicycle is on the roof.', 'A bicycle is leaning against a wall.'], 4, 'Leaning against là dựa vào. Không có ai đi hoặc sửa xe.'),
  (6, 'Traps in pictures', 'choice', 'Tranh: kệ đầy sách, không có người. Câu nào _____ với tranh?', ARRAY['Books are being moved.', 'Books have been placed on shelves.', 'A woman is reading.', 'The shelves are empty.'], 2, 'Sách đã được xếp lên kệ, không có người nên không dùng being.'),
  (6, 'Traps in pictures', 'fill', 'Tranh có người đang cầm một cái ô: He is _____ (hold) an umbrella.', ARRAY['holding'], NULL, 'Đang làm thì dùng is + V-ing.'),
  (6, 'Traps in pictures', 'fill', 'Tranh có thùng hàng đã xếp chồng: The boxes have been _____ (stack).', ARRAY['stacked'], NULL, 'Việc đã xong: have been + V3.'),
  (6, 'Traps in pictures', 'fill', 'Tranh có người đang sơn tường: The wall is _____ painted. (một từ)', ARRAY['being'], NULL, 'Có người đang sơn nên tường đang được sơn: is being painted.'),
  (6, 'Traps in pictures', 'fill', 'Tranh có con mèo ở dưới ghế: The cat is _____ the chair.', ARRAY['under', 'underneath', 'beneath'], NULL, 'Ở dưới là under.'),
  (6, 'Traps in pictures', 'write', 'Cô ấy đang nhìn vào màn hình.
(she / look at / a screen)', ARRAY['She is looking at a screen.'], NULL, 'Tả người đang làm: is + V-ing.'),
  (6, 'Traps in pictures', 'write', 'Những cái ghế đã được xếp ngay ngắn.
(the chairs / have / arrange)', ARRAY['The chairs have been arranged.'], NULL, 'Việc đã xong: have been + V3.'),
  (6, 'Traps in pictures', 'write', 'Vài chiếc xe đang đỗ dọc đường.
(some cars / be / park / along the street)', ARRAY['Some cars are parked along the street.'], NULL, 'Tình trạng bây giờ: are + V3.'),
  (6, 'A or B questions', 'choice', 'Would you like a window seat or an aisle seat? – _____', ARRAY['Yes, I would.', 'It''s a nice view.', 'An aisle seat, please.', 'At gate nine.'], 3, 'Câu hỏi chọn ghế, câu trả lời chọn một trong hai.'),
  (6, 'A or B questions', 'choice', 'Should we leave today or tomorrow? – _____', ARRAY['Whichever you prefer.', 'Yes, we should.', 'I live downtown.', 'He left yesterday.'], 1, 'Whichever you prefer nghĩa là tùy bạn, cái nào cũng được.'),
  (6, 'A or B questions', 'choice', 'Is the meeting in room A or room B? – _____', ARRAY['It was very useful.', 'Yes, it is.', 'At two o''clock.', 'It''s been moved to the lobby.'], 4, 'Câu trả lời đưa ra nơi thứ ba, vẫn đúng ý câu hỏi ở đâu.'),
  (6, 'A or B questions', 'choice', 'Do you want the report printed or emailed? – _____', ARRAY['It''s ten pages.', 'Both, if you don''t mind.', 'The printer is new.', 'No, I don''t.'], 2, 'Both là muốn cả hai.'),
  (6, 'A or B questions', 'choice', 'Did Ms. Ono or Mr. Diaz call? – _____', ARRAY['Neither of them did.', 'At the call center.', 'Yes, please.', 'I''ll call you back.'], 1, 'Neither là không ai trong hai người.'),
  (6, 'A or B questions', 'choice', 'Shall we walk or take a taxi? – _____', ARRAY['The taxi was late.', 'About five dollars.', 'Yes, we shall.', 'It''s close, so let''s walk.'], 4, 'Chọn walk và nói lý do.'),
  (6, 'A or B questions', 'fill', 'Friday or Monday? – _____ day is fine with me. (ngày nào trong hai ngày cũng được)', ARRAY['Either'], NULL, 'Either + danh từ số ít: một trong hai, cái nào cũng được.'),
  (6, 'A or B questions', 'fill', 'Red or blue? – I like _____ of them. (cả hai)', ARRAY['both'], NULL, 'Both of them là cả hai.'),
  (6, 'A or B questions', 'fill', 'Do you want soup _____ salad?', ARRAY['or'], NULL, 'Câu hỏi lựa chọn dùng or.'),
  (6, 'A or B questions', 'fill', 'Tea or coffee? – _____, thanks. I''m not thirsty. (không cái nào)', ARRAY['Neither'], NULL, 'Neither là không chọn cái nào.'),
  (6, 'A or B questions', 'write', 'Bạn muốn trả tiền bây giờ hay sau?
(would you like / pay / now / later)', ARRAY['Would you like to pay now or later?'], NULL, 'Would like + to + động từ, nối bằng or.'),
  (6, 'A or B questions', 'write', 'Cái nào cũng được.
(either / be / fine)', ARRAY['Either is fine.', 'Either one is fine.'], NULL, 'Either dùng như số ít nên đi với is.'),
  (6, 'A or B questions', 'write', 'Chúng ta nên gặp ở đây hay ở văn phòng?
(should / meet / here / at the office)', ARRAY['Should we meet here or at the office?'], NULL, 'Should đứng trước chủ ngữ trong câu hỏi.'),
  (6, 'Statements', 'choice', 'I can''t open this file. – _____', ARRAY['Try updating the program.', 'Yes, it''s open until six.', 'She filed it yesterday.', 'In the top drawer.'], 1, 'Người nói gặp vấn đề, câu đáp đưa cách giải quyết.'),
  (6, 'Statements', 'choice', 'The new restaurant was very crowded. – _____', ARRAY['I rested at home.', 'Next time, let''s make a reservation.', 'The menu is in English.', 'It''s a large cloud.'], 2, 'Câu đáp đưa ý cho lần sau. Các câu khác chỉ nhặt từ nghe giống.'),
  (6, 'Statements', 'choice', 'I''ve been promoted to manager. – _____', ARRAY['It was a big promotion sale.', 'He manages the store.', 'Congratulations!', 'Sometime in May.'], 3, 'Tin vui thì chúc mừng.'),
  (6, 'Statements', 'choice', 'We''re almost out of paper. – _____', ARRAY['The paper was well written.', 'He went out.', 'About ten pages.', 'I''ll order some more.'], 4, 'Sắp hết giấy thì đặt thêm.'),
  (6, 'Statements', 'choice', 'It''s getting cold in here. – _____', ARRAY['Shall I close the window?', 'I have a cold drink.', 'It''s over there.', 'Yes, I got it.'], 1, 'Đáp bằng một lời đề nghị giúp.'),
  (6, 'Statements', 'fill', 'The copier is broken again. – I''ll _____ (call) the technician.', ARRAY['call'], NULL, 'Sau will dùng động từ nguyên.'),
  (6, 'Statements', 'fill', 'I passed the exam! – _____! (Chúc mừng)', ARRAY['Congratulations'], NULL, 'Congratulations luôn có s.'),
  (6, 'Statements', 'fill', 'The meeting is at nine. – Thanks for _____ (let) me know.', ARRAY['letting'], NULL, 'Sau giới từ for dùng V-ing.'),
  (6, 'Statements', 'write', 'Bạn đã kiểm tra túi của mình chưa?
(you / check / your bag)', ARRAY['Did you check your bag?', 'Have you checked your bag?'], NULL, 'Đáp lại bằng câu hỏi là cách rất tự nhiên.'),
  (6, 'Statements', 'write', 'Để tôi giúp bạn.
(let / me / help / you)', ARRAY['Let me help you.'], NULL, 'Let + người + động từ nguyên.'),
  (6, 'Statements', 'write', 'Tôi cũng nghĩ vậy.
(I / think so / too)', ARRAY['I think so too.', 'I think so, too.'], NULL, 'Câu đồng ý hay gặp trong Part 2.'),
  (6, 'Offers and requests', 'choice', 'Could you send me the file? – _____', ARRAY['It''s a nail file.', 'Sure, right away.', 'Yes, I sent him home.', 'On the first floor.'], 2, 'Lời nhờ thì nhận lời: Sure.'),
  (6, 'Offers and requests', 'choice', 'Why don''t we meet on Thursday instead? – _____', ARRAY['Because it''s late.', 'I met him there.', 'That works for me.', 'Three meters.'], 3, 'Why don''t we là lời rủ. That works for me nghĩa là tôi thấy được.'),
  (6, 'Offers and requests', 'choice', 'Would you like some help with those boxes? – _____', ARRAY['They''re heavy boxes.', 'I like boxing.', 'No, he didn''t.', 'That would be great.'], 4, 'Lời đề nghị giúp, câu đáp nhận lời.'),
  (6, 'Offers and requests', 'choice', 'Do you mind if I turn on the fan? – _____', ARRAY['Not at all.', 'I''m a big fan.', 'It''s your turn.', 'Turn left here.'], 1, 'Not at all là không phiền, tức là đồng ý.'),
  (6, 'Offers and requests', 'choice', 'Can you work this weekend? – _____', ARRAY['It works well.', 'I''m afraid I''ll be out of town.', 'Last weekend.', 'A week ago.'], 2, 'Từ chối lịch sự bằng I''m afraid và lý do.'),
  (6, 'Offers and requests', 'fill', 'Would you mind _____ (close) the door?', ARRAY['closing'], NULL, 'Sau mind dùng V-ing.'),
  (6, 'Offers and requests', 'fill', 'Why don''t we _____ (take) a taxi?', ARRAY['take'], NULL, 'Why don''t we + động từ nguyên.'),
  (6, 'Offers and requests', 'fill', 'Would you like _____ (join) us for dinner?', ARRAY['to join'], NULL, 'Would like + to + động từ.'),
  (6, 'Offers and requests', 'fill', 'How about _____ (meet) at noon?', ARRAY['meeting'], NULL, 'Sau about dùng V-ing.'),
  (6, 'Offers and requests', 'write', 'Bạn có thể giúp tôi không?
(could / you / help / me)', ARRAY['Could you help me?', 'Could you please help me?', 'Could you help me, please?'], NULL, 'Could you là cách nhờ lịch sự.'),
  (6, 'Offers and requests', 'write', 'Hãy nghỉ một chút đi.
(let''s / take / a break)', ARRAY['Let''s take a break.'], NULL, 'Let''s + động từ nguyên để rủ.'),
  (6, 'Offers and requests', 'write', 'Bạn có muốn uống cà phê không?
(would you like / some coffee)', ARRAY['Would you like some coffee?'], NULL, 'Lời mời dùng some, không dùng any.'),
  (6, 'Indirect answers', 'choice', 'When will the new software be installed? – _____', ARRAY['A software company.', 'It hasn''t been decided yet.', 'Yes, it will.', 'The store is new.'], 2, 'Chưa quyết định, vẫn là lời đáp cho câu hỏi khi nào.'),
  (6, 'Indirect answers', 'choice', 'Who''s giving the speech tonight? – _____', ARRAY['It was a gift.', 'Yes, she is.', 'Didn''t you see the program?', 'At the hotel.'], 3, 'Hỏi lại, ý là xem chương trình sẽ biết.'),
  (6, 'Indirect answers', 'choice', 'Are you going to the concert on Friday? – _____', ARRAY['Tickets are sold out.', 'The concert hall.', 'Yes, last Friday.', 'He sang well.'], 1, 'Hết vé nên không đi. Người nghe tự hiểu.'),
  (6, 'Indirect answers', 'choice', 'How much does this lamp cost? – _____', ARRAY['It''s very light.', 'In the coast area.', 'Yes, a lot.', 'The price tag is on the bottom.'], 4, 'Chỉ chỗ xem giá thay cho nói giá.'),
  (6, 'Indirect answers', 'choice', 'Where should we hold the staff party? – _____', ARRAY['Hold the line, please.', 'What''s our budget?', 'It was fun.', 'In December.'], 2, 'Cần biết ngân sách mới chọn được chỗ.'),
  (6, 'Indirect answers', 'choice', 'Has the package arrived? – _____', ARRAY['I just got here myself.', 'It''s a package tour.', 'By plane.', 'At the arrival gate.'], 1, 'Tôi vừa đến nên không biết.'),
  (6, 'Indirect answers', 'fill', 'When is the deadline? – I''m not _____. (không chắc)', ARRAY['sure', 'certain'], NULL, 'I''m not sure là cách nói không biết rất hay gặp.'),
  (6, 'Indirect answers', 'fill', 'Which hotel is better? – It _____ (depend) on your budget.', ARRAY['depends'], NULL, 'It số ít nên thêm s. Depend đi với on.'),
  (6, 'Indirect answers', 'fill', 'Has the date been set? – It hasn''t been _____ (decide) yet.', ARRAY['decided'], NULL, 'Câu bị động: been + V3.'),
  (6, 'Indirect answers', 'write', 'Để tôi kiểm tra.
(let / me / check)', ARRAY['Let me check.'], NULL, 'Câu đáp dùng được cho rất nhiều câu hỏi.'),
  (6, 'Indirect answers', 'write', 'Tôi chưa nghe gì cả.
(I / haven''t / hear / yet)', ARRAY['I haven''t heard yet.', 'I haven''t heard anything yet.'], NULL, 'Haven''t + V3, hear thành heard.'),
  (6, 'Indirect answers', 'write', 'Bạn nên hỏi quản lý.
(you / should / ask / the manager)', ARRAY['You should ask the manager.'], NULL, 'Should + động từ nguyên.'),
  (6, 'Words that sound the same', 'choice', 'Could you make a copy of this form? – _____', ARRAY['Yes, with milk, please.', 'Of course. How many?', 'The farm is far away.', 'I like coffee.'], 2, 'Copy là bản sao. Coffee và farm chỉ nghe giống copy và form.'),
  (6, 'Words that sound the same', 'choice', 'Did you book a table? – _____', ARRAY['It''s a good book.', 'On the table.', 'Yes, for seven o''clock.', 'The library is closed.'], 3, 'Book ở đây là đặt chỗ.'),
  (6, 'Words that sound the same', 'choice', 'What''s the weather like there? – _____', ARRAY['I don''t know whether he''ll come.', 'They''re my parents.', 'I like it.', 'Rainy and cold.'], 4, 'Hỏi thời tiết. Whether và they''re chỉ là từ đồng âm.'),
  (6, 'Words that sound the same', 'choice', 'When did Mr. Hall leave? – _____', ARRAY['About an hour ago.', 'On the left.', 'In the hall.', 'He lives here.'], 1, 'Leave là rời đi. Left, hall, lives đều là bẫy âm.'),
  (6, 'Words that sound the same', 'choice', 'Is there a fair in town this week? – _____', ARRAY['The bus fare went up.', 'That''s not fair.', 'Yes, at the exhibition center.', 'I feel weak.'], 3, 'Fair ở đây là hội chợ. Fare là tiền vé, weak là yếu.'),
  (6, 'Words that sound the same', 'fill', 'Let''s _____ at the station at six. (meet hay meat)', ARRAY['meet'], NULL, 'Meet là gặp, meat là thịt. Hai từ đọc giống nhau.'),
  (6, 'Words that sound the same', 'fill', 'I don''t know _____ he will come. (whether hay weather)', ARRAY['whether'], NULL, 'Whether là liệu có, weather là thời tiết.'),
  (6, 'Words that sound the same', 'fill', 'The bus _____ is two dollars. (fare hay fair)', ARRAY['fare'], NULL, 'Fare là tiền vé xe, fair là hội chợ hoặc công bằng.'),
  (6, 'Words that sound the same', 'fill', 'Please _____ down your name. (write hay right)', ARRAY['write'], NULL, 'Write là viết, right là đúng hoặc bên phải.'),
  (6, 'Words that sound the same', 'write', 'Tôi đã đặt một phòng.
(I / book / a room)', ARRAY['I booked a room.', 'I have booked a room.', 'I''ve booked a room.'], NULL, 'Book làm động từ nghĩa là đặt trước.'),
  (6, 'Words that sound the same', 'write', 'Cô ấy đã rời đi một giờ trước.
(she / leave / an hour ago)', ARRAY['She left an hour ago.'], NULL, 'Quá khứ của leave là left.'),
  (6, 'Words that sound the same', 'write', 'Rẽ trái ở ngân hàng.
(turn / left / at the bank)', ARRAY['Turn left at the bank.'], NULL, 'Left ở đây là bên trái.'),
  (6, 'Same idea, other words', 'choice', '“We''re out of that size.” Câu này cùng ý với: The size is not _____.', ARRAY['available', 'expensive', 'popular', 'correct'], 1, 'Out of nghĩa là hết hàng, tức là không còn.'),
  (6, 'Same idea, other words', 'choice', '“Lunch is on us.” Câu này cùng ý với: The meal is _____.', ARRAY['late', 'free', 'cold', 'large'], 2, 'On us nghĩa là chúng tôi trả tiền, bạn được miễn phí.'),
  (6, 'Same idea, other words', 'choice', '“Can we push the meeting back?” Người nói muốn _____ the meeting.', ARRAY['join', 'cancel', 'delay', 'record'], 3, 'Push back là lùi lại, giống delay hoặc postpone.'),
  (6, 'Same idea, other words', 'choice', '“I''ll give you a hand.” Người nói sẽ _____ you.', ARRAY['call', 'pay', 'leave', 'help'], 4, 'Give a hand là giúp một tay.'),
  (6, 'Same idea, other words', 'choice', '“The laptop won''t turn on.” Cùng ý: A _____ is not working.', ARRAY['device', 'vehicle', 'building', 'document'], 1, 'Laptop là một thiết bị. Từ chung hơn thay cho tên cụ thể.'),
  (6, 'Same idea, other words', 'choice', '“Please write your name, phone and address.” Người nghe phải đưa _____.', ARRAY['a payment', 'contact information', 'a photo', 'an opinion'], 2, 'Ba chi tiết gộp lại thành thông tin liên hệ.'),
  (6, 'Same idea, other words', 'fill', 'Viết từ cùng nghĩa với buy, bắt đầu bằng p: They will _____ new computers.', ARRAY['purchase'], NULL, 'Purchase là từ trang trọng của buy.'),
  (6, 'Same idea, other words', 'fill', 'Viết từ cùng nghĩa với boss, bắt đầu bằng s: Please ask your _____.', ARRAY['supervisor', 'superior'], NULL, 'Supervisor là người quản lý trực tiếp.'),
  (6, 'Same idea, other words', 'fill', 'Viết từ cùng nghĩa với fix, bắt đầu bằng r: A technician will _____ the printer.', ARRAY['repair'], NULL, 'Repair là sửa chữa.'),
  (6, 'Same idea, other words', 'fill', 'Viết từ cùng nghĩa với free (không mất tiền), bắt đầu bằng c: Guests get a _____ breakfast.', ARRAY['complimentary'], NULL, 'Complimentary là miễn phí, hay gặp ở khách sạn.'),
  (6, 'Same idea, other words', 'write', 'Viết lại, dùng available:
We don''t have a room. (no rooms / be / available)', ARRAY['No rooms are available.', 'There are no rooms available.', 'There are no available rooms.'], NULL, 'No rooms là số nhiều nên dùng are.'),
  (6, 'Same idea, other words', 'write', 'Viết lại, dùng postpone:
They moved the meeting to a later day. (they / postpone / the meeting)', ARRAY['They postponed the meeting.'], NULL, 'Postpone là hoãn sang lúc khác.'),
  (6, 'Same idea, other words', 'write', 'Viết lại, dùng help:
She gave me a hand. (she / help / me)', ARRAY['She helped me.'], NULL, 'Give someone a hand là giúp.'),
  (6, 'What the speaker means', 'choice', 'A: Can you review my report today? B: “I have three meetings this afternoon.” B muốn nói B _____.', ARRAY['likes meetings', 'wrote three reports', 'is too busy', 'will review it now'], 3, 'Kể ba cuộc họp là cách từ chối: đang bận.'),
  (6, 'What the speaker means', 'choice', 'A: Should we take a taxi to the hotel? B: “It''s just across the street.” B muốn nói họ _____.', ARRAY['can walk', 'are lost', 'need a map', 'should wait'], 1, 'Ngay bên kia đường nên đi bộ được.'),
  (6, 'What the speaker means', 'choice', 'A: I''m nervous about the presentation. B: “You''ve done this many times.” B muốn _____ A.', ARRAY['warn', 'encourage', 'replace', 'question'], 2, 'Nhắc rằng đã làm nhiều lần là động viên.'),
  (6, 'What the speaker means', 'choice', 'A: Let''s have the event outside. B: “Have you seen the forecast?” B muốn nói _____.', ARRAY['the event is popular', 'the place is far', 'tickets are sold out', 'the weather may be bad'], 4, 'Forecast là dự báo thời tiết. Hỏi vậy là cảnh báo trời xấu.'),
  (6, 'What the speaker means', 'choice', 'A: The repair costs 400 dollars. B: “A new one is 420.” B muốn nói họ nên _____.', ARRAY['repair it', 'buy a new one', 'ask for a refund', 'wait a year'], 2, 'Mua mới chỉ đắt hơn 20 đô nên mua mới hợp lý hơn.'),
  (6, 'Words that show a change', 'choice', 'The gym is open daily. _____, the pool will be closed this week.', ARRAY['However', 'Therefore', 'Because', 'So that'], 1, 'Hai ý ngược nhau: mở cửa nhưng hồ bơi đóng.'),
  (6, 'Words that show a change', 'choice', 'The elevator is broken, _____ please use the stairs.', ARRAY['but', 'because', 'so', 'although'], 3, 'Vế sau là kết quả của vế trước.'),
  (6, 'Words that show a change', 'choice', 'The game was canceled _____ heavy rain.', ARRAY['because', 'due to', 'however', 'so'], 2, 'Sau chỗ trống là cụm danh từ nên dùng due to.'),
  (6, 'Words that show a change', 'choice', '_____, enter your password. Next, click the green button.', ARRAY['Finally', 'Instead', 'However', 'First'], 4, 'Trước next là bước đầu tiên.'),
  (6, 'Words that show a change', 'choice', 'The seminar will not be in Room 2. It is in the main hall _____.', ARRAY['instead', 'also', 'since', 'first'], 1, 'Instead báo nơi mới thay cho nơi cũ.'),
  (6, 'Words that show a change', 'choice', '_____ that all visitors must wear a badge.', ARRAY['Although', 'Because', 'Please note', 'In addition'], 3, 'Please note that dùng để nhắc điều quan trọng.'),
  (6, 'Words that show a change', 'fill', 'We are closed today. _____, we will open early tomorrow. (tuy nhiên)', ARRAY['However'], NULL, 'However đứng đầu câu, sau nó có dấu phẩy.'),
  (6, 'Words that show a change', 'fill', 'Don''t forget _____ (bring) your ID card.', ARRAY['to bring'], NULL, 'Don''t forget + to + động từ: nhắc việc cần làm.'),
  (6, 'Words that show a change', 'fill', 'The road is closed, _____ we have to take another way. (vì vậy)', ARRAY['so'], NULL, 'So nối nguyên nhân với kết quả.'),
  (6, 'Words that show a change', 'fill', '_____ addition, members get free parking.', ARRAY['In'], NULL, 'In addition là thêm vào đó.'),
  (6, 'Words that show a change', 'write', 'Chuyến bay bị trễ vì tuyết.
(the flight / be / delay / due to / snow)', ARRAY['The flight is delayed due to snow.', 'The flight was delayed due to snow.', 'The flight has been delayed due to snow.'], NULL, 'Due to đi với danh từ.'),
  (6, 'Words that show a change', 'write', 'Đừng quên tắt đèn.
(don''t / forget / turn off / the lights)', ARRAY['Don''t forget to turn off the lights.', 'Don''t forget to turn the lights off.'], NULL, 'Forget to + động từ là quên làm việc cần làm.'),
  (6, 'Words that show a change', 'write', 'Cuộc họp bây giờ ở Phòng 5.
(the meeting / be / now / in Room 5)', ARRAY['The meeting is now in Room 5.', 'The meeting is in Room 5 now.'], NULL, 'Now báo thông tin mới thay thông tin cũ.'),
  (6, 'Link two sentences', 'choice', 'The hotel is close to the beach. _____, it offers free breakfast.', ARRAY['However', 'In addition', 'Otherwise', 'Instead'], 2, 'Hai ý tốt cùng chiều nên là thêm ý.'),
  (6, 'Link two sentences', 'choice', 'Please arrive by 8:45. _____, you will not be allowed to enter.', ARRAY['For example', 'Meanwhile', 'Otherwise', 'Moreover'], 3, 'Nếu không đến đúng giờ thì không được vào.'),
  (6, 'Link two sentences', 'choice', 'The old system was slow. _____, we decided to replace it.', ARRAY['As a result', 'Nevertheless', 'In particular', 'Otherwise'], 1, 'Quyết định thay là kết quả của việc chậm.'),
  (6, 'Link two sentences', 'choice', 'The first store opened in May. _____, a second one is being built.', ARRAY['Otherwise', 'For example', 'Instead', 'Meanwhile'], 4, 'Trong lúc đó, một việc khác đang diễn ra.'),
  (6, 'Link two sentences', 'choice', 'We do not accept cash. _____, please pay by card.', ARRAY['Moreover', 'Instead', 'However', 'For example'], 2, 'Làm việc khác thay cho việc không được.'),
  (6, 'Link two sentences', 'fill', 'The meeting room is too small. _____, we will use the hall. (vì vậy, bắt đầu bằng T)', ARRAY['Therefore', 'Thus'], NULL, 'Câu sau là kết quả của câu trước.'),
  (6, 'Link two sentences', 'fill', 'The product is expensive. _____, it sells very well. (tuy nhiên)', ARRAY['However', 'Nevertheless', 'Nonetheless'], NULL, 'Hai ý ngược nhau.'),
  (6, 'Link two sentences', 'fill', 'We sell many drinks. _____ example, you can try our iced tea.', ARRAY['For'], NULL, 'For example là ví dụ.'),
  (6, 'Link two sentences', 'write', 'Hãy đặt chỗ sớm. Nếu không, bạn sẽ không có chỗ.
Viết câu thứ hai. (otherwise / you / will / not have / a seat)', ARRAY['Otherwise, you will not have a seat.', 'Otherwise, you won''t have a seat.'], NULL, 'Otherwise đứng đầu câu, sau nó có dấu phẩy.'),
  (6, 'Link two sentences', 'write', 'Kết quả là chúng tôi đã đổi lịch.
(as a result / we / change / the schedule)', ARRAY['As a result, we changed the schedule.', 'As a result, we have changed the schedule.'], NULL, 'As a result báo kết quả.'),
  (6, 'Same idea in the text', 'choice', 'Bài: “Admission is complimentary for children.” Children can enter _____.', ARRAY['for free', 'in groups', 'after noon', 'with a coupon'], 1, 'Complimentary là miễn phí.'),
  (6, 'Same idea in the text', 'choice', 'Bài: “The offer is valid until June 30.” The offer _____ on June 30.', ARRAY['begins', 'is announced', 'expires', 'is extended'], 3, 'Còn hiệu lực đến ngày đó, tức là hết hạn vào ngày đó.'),
  (6, 'Same idea in the text', 'choice', 'Bài: “Registration is not required.” Visitors _____ sign up.', ARRAY['must always', 'do not have to', 'are not allowed to', 'forgot to'], 2, 'Not required nghĩa là không bắt buộc.'),
  (6, 'Same idea in the text', 'choice', 'Bài: “Ms. Lin has run the shop since 2005.” Ms. Lin is the _____ of the shop.', ARRAY['customer', 'designer', 'neighbor', 'operator'], 4, 'Run a shop là điều hành cửa hàng.'),
  (6, 'Same idea in the text', 'choice', 'Bài: “The blender arrived with a cracked lid.” The item was _____.', ARRAY['late', 'expensive', 'damaged', 'missing'], 3, 'Nắp bị nứt nghĩa là hàng bị hỏng.'),
  (6, 'Same idea in the text', 'choice', 'Bài: “We hold the fair annually.” The fair takes place _____.', ARRAY['every month', 'once a year', 'twice a week', 'every ten years'], 2, 'Annually là mỗi năm một lần.'),
  (6, 'Same idea in the text', 'fill', 'Viết từ cùng nghĩa với annual, bắt đầu bằng y: a _____ event', ARRAY['yearly'], NULL, 'Yearly là hằng năm.'),
  (6, 'Same idea in the text', 'fill', 'Viết từ cùng nghĩa với not open, bắt đầu bằng c: The office is _____ on Sundays.', ARRAY['closed'], NULL, 'Closed là đóng cửa.'),
  (6, 'Same idea in the text', 'fill', 'Viết từ cùng nghĩa với turn in, bắt đầu bằng s: Please _____ your report by Friday.', ARRAY['submit'], NULL, 'Submit là nộp.'),
  (6, 'Same idea in the text', 'write', 'Viết lại ở dạng bị động:
We will repair the road. (the road / will / repair)', ARRAY['The road will be repaired.'], NULL, 'Will be + V3.'),
  (6, 'Same idea in the text', 'write', 'Viết lại, dùng free:
There is no charge for parking. (parking / be / free)', ARRAY['Parking is free.'], NULL, 'No charge là không tính tiền.'),
  (6, 'Same idea in the text', 'write', 'Viết lại, dùng don''t have to:
Registration is not required. (you / not have to / register)', ARRAY['You don''t have to register.'], NULL, 'Not required bằng don''t have to.'),
  (6, 'Word meaning in a text', 'choice', '“We will address your concerns at the meeting.” Address gần nghĩa nhất với _____.', ARRAY['write to', 'deal with', 'live at', 'speak of'], 2, 'Address a concern là giải quyết, xử lý mối lo.'),
  (6, 'Word meaning in a text', 'choice', '“The balance is due on May 1.” Balance gần nghĩa nhất với _____.', ARRAY['equal weight', 'calm state', 'remaining amount', 'scale'], 3, 'Nói về tiền thì balance là số còn phải trả.'),
  (6, 'Word meaning in a text', 'choice', '“Prices are subject to change.” Subject to gần nghĩa nhất với _____.', ARRAY['likely to have', 'the topic of', 'against', 'free from'], 1, 'Subject to change là có thể bị thay đổi.'),
  (6, 'Word meaning in a text', 'choice', '“Our staff will handle the arrangements.” Handle gần nghĩa nhất với _____.', ARRAY['touch', 'hold', 'sell', 'take care of'], 4, 'Handle ở đây là lo liệu.'),
  (6, 'Word meaning in a text', 'choice', '“The hall can hold 200 guests.” Hold gần nghĩa nhất với _____.', ARRAY['carry', 'accommodate', 'delay', 'own'], 2, 'Sức chứa của phòng: accommodate là chứa được.'),
  (6, 'Word meaning in a text', 'choice', '“She has a keen interest in design.” Keen gần nghĩa nhất với _____.', ARRAY['sharp', 'cold', 'strong', 'recent'], 3, 'Keen interest là sự quan tâm lớn.'),
  (6, 'Word meaning in a text', 'choice', '“Please note the terms of the contract.” Terms gần nghĩa nhất với _____.', ARRAY['conditions', 'words', 'periods', 'names'], 1, 'Terms của hợp đồng là các điều khoản.'),
  (6, 'Put a sentence in', 'choice', 'Câu cho sẵn: “This change will save time.” Câu nào hợp nhất để đứng ngay trước nó?', ARRAY['We will use online forms from now on.', 'The office is on the third floor.', 'Lunch is at noon.', 'Mr. Vu likes coffee.'], 1, 'This change phải chỉ về một thay đổi vừa nhắc: dùng biểu mẫu trên mạng.'),
  (6, 'Put a sentence in', 'choice', 'Câu cho sẵn: “However, the park will stay open.” Câu nào hợp nhất để đứng ngay trước nó?', ARRAY['The park has many trees.', 'The museum next to it will close for repairs.', 'Bring a warm coat.', 'The park opened in 1990.'], 2, 'However cần một ý ngược lại: bảo tàng đóng cửa.'),
  (6, 'Put a sentence in', 'choice', 'Câu cho sẵn: “They were painted by local students.” Câu nào hợp nhất để đứng ngay trước nó?', ARRAY['The lobby is quiet.', 'Ms. Ha is a teacher.', 'Ten new pictures hang in the lobby.', 'The school is nearby.'], 3, 'They là số nhiều và được vẽ ra: các bức tranh.'),
  (6, 'Put a sentence in', 'choice', 'Câu cho sẵn: “There, guests can enjoy live music.” Câu nào hợp nhất để đứng ngay trước nó?', ARRAY['Tickets cost ten dollars.', 'The band has four members.', 'Rooms are cleaned daily.', 'The hotel also has a rooftop garden.'], 4, 'There chỉ một nơi vừa được nhắc: khu vườn trên sân thượng.'),
  (6, 'Put a sentence in', 'choice', 'Câu cho sẵn: “He also led the team in Busan.” Câu nào hợp nhất để đứng ngay trước nó?', ARRAY['Mr. Cho managed our Seoul office for five years.', 'Busan is a port city.', 'The team meets on Mondays.', 'Our office is new.'], 1, 'He là Mr. Cho, also là thêm một kinh nghiệm nữa.'),
  (6, 'Chats', 'choice', 'A: “Can you send me the file by noon?” B: “Will do.” B muốn nói B _____.', ARRAY['is not sure', 'already sent it', 'needs help', 'will send it'], 4, 'Will do nghĩa là tôi sẽ làm.'),
  (6, 'Chats', 'choice', 'A: “Sorry I missed your call.” B: “No worries.” B muốn nói _____.', ARRAY['B is worried', 'it is not a problem', 'the call was long', 'A should call again'], 2, 'No worries là không sao đâu.'),
  (6, 'Chats', 'choice', 'A: “The client loved the design!” B: “That''s a relief.” B cảm thấy _____.', ARRAY['angry', 'bored', 'glad', 'confused'], 3, 'A relief là nhẹ cả người, tức là mừng.'),
  (6, 'Chats', 'choice', 'A: “Is Friday at 3 okay?” B: “That works.” B muốn nói _____.', ARRAY['the time is fine', 'the machine is fixed', 'B works on Friday', 'B is too busy'], 1, 'That works là giờ đó được.'),
  (6, 'Chats', 'choice', 'A: “Who can fix the projector?” B: “I''m on it.” B muốn nói B _____.', ARRAY['is standing on it', 'will take care of it', 'does not know', 'bought it'], 2, 'I''m on it nghĩa là tôi đang lo việc đó.'),
  (6, 'Chats', 'choice', 'A: “Could we finish everything today?” B: “Not a chance.” B muốn nói việc đó _____.', ARRAY['is finished', 'is a good idea', 'is impossible', 'is important'], 3, 'Not a chance là không thể nào.')
), added AS (
  INSERT INTO questions (part_id, lesson_id, kind, prompt, accepted, explanation, source, visibility, status)
  SELECT parts.id, lessons.id, kind, prompt, CASE WHEN kind = 'choice' THEN '{}' ELSE words END, explanation, 'LuckySwan', 'public', 'reviewed'
  FROM data JOIN lessons USING (stage, title) JOIN parts ON parts.certificate_id = lessons.certificate_id AND parts.name = CASE WHEN stage = 6 THEN lessons.group_name ELSE 'Part 5' END
  RETURNING id, lesson_id, prompt, kind
)
INSERT INTO options (question_id, label, content, is_correct)
SELECT added.id, chr(64 + place::int), content, place = answer
FROM added JOIN lessons ON lessons.id = lesson_id JOIN data USING (stage, title, prompt), unnest(words) WITH ORDINALITY AS each (content, place)
WHERE added.kind = 'choice';
