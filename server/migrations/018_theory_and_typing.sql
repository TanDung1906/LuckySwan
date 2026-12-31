-- Eight lessons for the basics, more detail for the lessons that were there, and questions to type an answer. All written for LuckySwan.
UPDATE lessons SET body = data.body::jsonb FROM (VALUES
  (0, 'Subject and verb', $${
    "intro": "Câu tiếng Anh nào cũng cần hai thứ: ai hoặc cái gì (chủ ngữ), và làm gì hoặc thế nào (động từ). Tiếng Việt có thể nói “Mệt quá”, tiếng Anh phải nói “I am tired”.",
    "cards": [
      {
        "word": "chủ ngữ + động từ",
        "note": "ai làm gì",
        "examples": [
          "**The manager works** late.",
          "**We sell** shoes."
        ]
      },
      {
        "word": "chủ ngữ + am, is, are",
        "note": "ai thế nào, là gì, ở đâu",
        "examples": [
          "**She is** busy.",
          "**The files are** on the desk."
        ]
      },
      {
        "word": "he, she, it",
        "note": "động từ thêm s hoặc es",
        "examples": [
          "He **opens** the shop at eight."
        ]
      },
      {
        "word": "I, you, we, they",
        "note": "động từ giữ nguyên",
        "examples": [
          "They **open** the shop at eight."
        ]
      },
      {
        "word": "động từ + tân ngữ",
        "note": "người hoặc vật nhận hành động đứng sau động từ",
        "examples": [
          "I **read the email**."
        ]
      }
    ],
    "details": [
      {
        "title": "Thứ tự các phần trong câu",
        "text": "Thứ tự thường gặp là: ai + làm gì + cái gì + ở đâu + khi nào. Thời gian có thể đưa lên đầu câu, còn chủ ngữ vẫn đứng trước động từ.",
        "examples": [
          "**Ms. Lee** sends **the report** to the office **every Friday**.",
          "**Every Friday**, Ms. Lee sends the report."
        ]
      },
      {
        "title": "Khi nào thêm s, khi nào thêm es",
        "text": "Hầu hết động từ thêm s. Động từ kết thúc bằng o, s, sh, ch, x thì thêm es. Kết thúc bằng phụ âm + y thì đổi y thành ies. Have đổi thành has.",
        "examples": [
          "He **goes** home.",
          "She **watches** the news.",
          "He **studies** English.",
          "It **has** two doors."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She very busy.",
        "right": "She is very busy.",
        "why": "Busy là tính từ, trước nó phải có is."
      },
      {
        "wrong": "He work here.",
        "right": "He works here.",
        "why": "He, she, it thì động từ thêm s."
      },
      {
        "wrong": "Is raining.",
        "right": "It is raining.",
        "why": "Tiếng Anh vẫn cần chủ ngữ it khi nói về thời tiết."
      }
    ],
    "tip": "Gặp câu dài, tìm động từ trước, rồi hỏi “ai làm việc đó?”. Tìm được hai thứ này là hiểu được nửa câu."
  }$$),
  (0, 'Yes/no and wh- questions', $${
    "intro": "Muốn hỏi, tiếng Anh đưa từ phụ lên trước chủ ngữ. Hỏi có hay không thì bắt đầu bằng từ phụ. Hỏi ai, gì, đâu, khi nào thì thêm từ hỏi lên đầu.",
    "cards": [
      {
        "word": "Is, are, was, were ...?",
        "note": "đổi chỗ với chủ ngữ",
        "examples": [
          "**Is she** in the office?",
          "**Were they** late?"
        ]
      },
      {
        "word": "Do, does, did ...?",
        "note": "dùng với động từ thường, động từ sau giữ nguyên",
        "examples": [
          "**Do you work** here?",
          "**Did he call** you?"
        ]
      },
      {
        "word": "who, what, where, when",
        "note": "ai, cái gì, ở đâu, khi nào",
        "examples": [
          "**Where does she** live?",
          "**When is** the meeting?"
        ]
      },
      {
        "word": "why, how, which",
        "note": "vì sao, thế nào, cái nào",
        "examples": [
          "**Why are you** late?",
          "**How do I** get there?"
        ]
      },
      {
        "word": "how much, how many, how long",
        "note": "bao nhiêu, bao lâu",
        "examples": [
          "**How long does** it take?"
        ]
      }
    ],
    "details": [
      {
        "title": "Bốn bước để đặt câu hỏi",
        "text": "Lấy câu “She works in Da Nang”.\n1. Động từ thường, chủ ngữ she, nên mượn does.\n2. Đưa does lên trước she.\n3. Works trở về work, vì does đã mang s.\n4. Muốn hỏi nơi chốn thì bỏ “in Da Nang” và thêm where lên đầu.",
        "examples": [
          "**Does she work** in Da Nang?",
          "**Where does she work**?"
        ]
      },
      {
        "title": "Khi who hoặc what là chủ ngữ",
        "text": "Hỏi “ai làm việc đó?” thì who đứng luôn vào chỗ chủ ngữ, không cần do hay does.",
        "examples": [
          "**Who works** on Sunday?",
          "**What happened** yesterday?"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Where you live?",
        "right": "Where do you live?",
        "why": "Thiếu do."
      },
      {
        "wrong": "Does she works here?",
        "right": "Does she work here?",
        "why": "Đã có does thì work không thêm s."
      },
      {
        "wrong": "When the meeting is?",
        "right": "When is the meeting?",
        "why": "Is phải đứng trước chủ ngữ."
      }
    ],
    "tip": "Trong Part 2, nghe thật kỹ từ đầu tiên. Nghe Where thì chờ một nơi chốn, nghe When thì chờ thời gian. Câu hỏi có từ hỏi không trả lời bằng yes hay no."
  }$$),
  (0, 'One or many', $${
    "intro": "Tiếng Việt nói “một cái ghế, hai cái ghế”, từ ghế không đổi. Tiếng Anh thì đổi: one chair, two chairs.",
    "cards": [
      {
        "word": "+ s",
        "note": "hầu hết các từ",
        "examples": [
          "one desk, **two desks**"
        ]
      },
      {
        "word": "+ es",
        "note": "từ kết thúc bằng s, sh, ch, x",
        "examples": [
          "one box, **three boxes**"
        ]
      },
      {
        "word": "y → ies",
        "note": "trước y là phụ âm",
        "examples": [
          "one company, **two companies**"
        ]
      },
      {
        "word": "f, fe → ves",
        "note": "một số từ hay gặp",
        "examples": [
          "one shelf, **two shelves**"
        ]
      },
      {
        "word": "từ đổi hẳn",
        "note": "phải nhớ",
        "examples": [
          "one person, **two people**",
          "one child, **two children**",
          "one man, **two men**"
        ]
      },
      {
        "word": "không có số nhiều",
        "note": "luôn viết như một",
        "examples": [
          "some **information**, some **furniture**, some **equipment**"
        ]
      }
    ],
    "details": [
      {
        "title": "Danh từ quyết định động từ",
        "text": "Danh từ số ít đi với is, has, works. Danh từ số nhiều đi với are, have, work. Chữ s chỉ nằm ở một bên: danh từ có s thì động từ thường không có s.",
        "examples": [
          "**The shelf is** full.",
          "**The shelves are** full."
        ]
      },
      {
        "title": "Những từ dễ nhầm",
        "text": "People trông như số ít nhưng là số nhiều. News có s nhưng là số ít. Information, advice, equipment, luggage không bao giờ thêm s.",
        "examples": [
          "**People are** waiting.",
          "The **news is** good.",
          "This **equipment is** new."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "two box",
        "right": "two boxes",
        "why": "Box kết thúc bằng x nên thêm es."
      },
      {
        "wrong": "many informations",
        "right": "much information",
        "why": "Information không đếm được."
      },
      {
        "wrong": "Every employees has a card.",
        "right": "Every employee has a card.",
        "why": "Sau every là danh từ số ít."
      }
    ],
    "tip": "Thấy two, many, several, these, a few thì danh từ sau đó phải là số nhiều. Thấy a, an, each, every, this thì là một."
  }$$),
  (0, 'A, an, the, this, that', $${
    "intro": "Trước một danh từ thường có một từ nhỏ. A và an là “một cái nào đó”. The là “cái mà hai ta đều biết”.",
    "cards": [
      {
        "word": "a",
        "note": "trước âm phụ âm",
        "examples": [
          "**a** desk, **a** uniform"
        ]
      },
      {
        "word": "an",
        "note": "trước âm nguyên âm",
        "examples": [
          "**an** office, **an** hour"
        ]
      },
      {
        "word": "the",
        "note": "cái đã nhắc tới, hoặc chỉ có một",
        "examples": [
          "I bought a book. **The** book is good."
        ]
      },
      {
        "word": "không có gì",
        "note": "nói chung, số nhiều hoặc không đếm được",
        "examples": [
          "**Books** are expensive.",
          "I like **music**."
        ]
      },
      {
        "word": "this, these",
        "note": "gần, một và nhiều",
        "examples": [
          "**this** letter, **these** letters"
        ]
      },
      {
        "word": "that, those",
        "note": "xa, một và nhiều",
        "examples": [
          "**that** car, **those** cars"
        ]
      }
    ],
    "details": [
      {
        "title": "Khi nào chắc chắn dùng the",
        "text": "Dùng the khi:\n1. Cái đó đã được nhắc tới.\n2. Chỉ có một, như the sun, the president.\n3. Có phần phía sau cho biết là cái nào.\n4. Trước the first, the last, the best.",
        "examples": [
          "**The** report on your desk is mine.",
          "She is **the best** designer here."
        ]
      },
      {
        "title": "Không dùng a với thứ không đếm được",
        "text": "Không nói a water hay an advice. Nói some water, a piece of advice.",
        "examples": [
          "I need **some advice**.",
          "He gave me **a piece of advice**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She is teacher.",
        "right": "She is a teacher.",
        "why": "Nói nghề nghiệp của một người phải có a hoặc an."
      },
      {
        "wrong": "a hour",
        "right": "an hour",
        "why": "Chữ h trong hour không đọc."
      },
      {
        "wrong": "this documents",
        "right": "these documents",
        "why": "Danh từ số nhiều đi với these."
      }
    ],
    "tip": "Chọn a hay an theo cách đọc, không theo chữ viết. Hour bắt đầu bằng âm “ao” nên là an hour. University bắt đầu bằng âm “iu” nên là a university."
  }$$),
  (0, 'In, on, at', $${
    "intro": "Ba từ này nói về nơi chốn và thời gian. Dễ nhớ: in là rộng, on hẹp hơn, at là một điểm.",
    "cards": [
      {
        "word": "in + nơi",
        "note": "bên trong, thành phố, đất nước",
        "examples": [
          "**in** the box, **in** Hanoi"
        ]
      },
      {
        "word": "on + nơi",
        "note": "trên bề mặt, tầng nhà, tên đường",
        "examples": [
          "**on** the table, **on** the second floor"
        ]
      },
      {
        "word": "at + nơi",
        "note": "một điểm, một địa chỉ",
        "examples": [
          "**at** the door, **at** 25 Main Street"
        ]
      },
      {
        "word": "in + thời gian",
        "note": "tháng, năm, mùa, buổi",
        "examples": [
          "**in** May, **in** 2026, **in** the morning"
        ]
      },
      {
        "word": "on + thời gian",
        "note": "ngày, thứ",
        "examples": [
          "**on** Monday, **on** May 5"
        ]
      },
      {
        "word": "at + thời gian",
        "note": "giờ",
        "examples": [
          "**at** 9 o'clock, **at** noon, **at** night"
        ]
      }
    ],
    "details": [
      {
        "title": "Những từ không cần in, on, at",
        "text": "Trước next, last, this, every, tomorrow, yesterday thì không thêm gì.",
        "examples": [
          "See you **next Monday**.",
          "She called **this morning**."
        ]
      },
      {
        "title": "In còn có nghĩa “sau bao lâu nữa”",
        "text": "In + khoảng thời gian cho biết việc sẽ xảy ra sau chừng đó. Within là trong vòng, có thể sớm hơn.",
        "examples": [
          "The train leaves **in ten minutes**.",
          "Please reply **within two days**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "in Monday",
        "right": "on Monday",
        "why": "Thứ và ngày đi với on."
      },
      {
        "wrong": "at the morning",
        "right": "in the morning",
        "why": "Buổi sáng, chiều, tối đi với in. Riêng night đi với at."
      },
      {
        "wrong": "on next week",
        "right": "next week",
        "why": "Trước next không cần giới từ."
      }
    ],
    "tip": "Trong câu có thứ hoặc ngày cụ thể thì chọn on, dù phía sau có thêm morning: on Monday morning."
  }$$),
  (0, 'There is, there are', $${
    "intro": "Muốn nói “có cái gì ở đâu”, tiếng Anh dùng there is hoặc there are. Đừng dùng have cho nghĩa này.",
    "cards": [
      {
        "word": "there is + một",
        "note": "một cái, hoặc không đếm được",
        "examples": [
          "**There is** a bank near here.",
          "**There is** some coffee."
        ]
      },
      {
        "word": "there are + nhiều",
        "note": "từ hai cái trở lên",
        "examples": [
          "**There are** two exits."
        ]
      },
      {
        "word": "there is not, there are not",
        "note": "không có",
        "examples": [
          "**There are not any** seats left."
        ]
      },
      {
        "word": "Is there, are there ...?",
        "note": "có ... không?",
        "examples": [
          "**Is there** a printer here?"
        ]
      },
      {
        "word": "there was, there were",
        "note": "đã có",
        "examples": [
          "**There was** a problem yesterday."
        ]
      }
    ],
    "details": [
      {
        "title": "There is khác have thế nào",
        "text": "There is nói ở một nơi có cái gì. Have nói ai sở hữu cái gì, nên phải có người hoặc vật làm chủ ngữ.",
        "examples": [
          "**There are** ten rooms in this hotel.",
          "**This hotel has** ten rooms."
        ]
      },
      {
        "title": "There đi với các thì khác",
        "text": "There đứng trước be ở mọi thì, kể cả sau will và have.",
        "examples": [
          "**There will be** a party on Friday.",
          "**There have been** many changes."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "In my office have a kitchen.",
        "right": "There is a kitchen in my office.",
        "why": "Nói ở đâu có gì thì dùng there is."
      },
      {
        "wrong": "There is two emails.",
        "right": "There are two emails.",
        "why": "Two emails là số nhiều."
      },
      {
        "wrong": "There have a meeting.",
        "right": "There is a meeting.",
        "why": "There đi với be, không đi với have như vậy."
      }
    ],
    "tip": "Nhìn danh từ ngay sau chỗ trống để chọn is hay are. Thấy yesterday, last week thì chọn was hoặc were."
  }$$),
  (0, 'Numbers, times, prices', $${
    "intro": "Số, giờ và giá tiền có trong gần như mọi bài nghe. Người ta đọc nhanh, nên học cả cách viết lẫn cách nói.",
    "cards": [
      {
        "word": "giờ",
        "note": "a quarter past là hơn 15 phút, half past là hơn 30 phút, a quarter to là kém 15 phút",
        "examples": [
          "7:15, **a quarter past seven**",
          "7:30, **half past seven**",
          "7:45, **a quarter to eight**"
        ]
      },
      {
        "word": "giá tiền",
        "note": "đọc đô la trước, xu sau",
        "examples": [
          "$12.50, **twelve dollars and fifty cents**",
          "$12.50, **twelve fifty**"
        ]
      },
      {
        "word": "-teen và -ty",
        "note": "teen nhấn sau, ty nhấn trước",
        "examples": [
          "**thirteen**, 13",
          "**thirty**, 30"
        ]
      },
      {
        "word": "số thứ tự",
        "note": "dùng cho ngày và tầng",
        "examples": [
          "the **first**, **second**, **third**, **fifth** floor"
        ]
      },
      {
        "word": "số lớn",
        "note": "dấu phẩy ngăn hàng nghìn",
        "examples": [
          "1,500, **one thousand five hundred**"
        ]
      },
      {
        "word": "nửa, hai lần",
        "note": "half, twice, double",
        "examples": [
          "**half** the price, **twice** a week"
        ]
      }
    ],
    "details": [
      {
        "title": "Hundred và thousand có thêm s không?",
        "text": "Có số đứng trước thì không thêm s: two hundred. Nói chung chung “hàng trăm” thì có s và có of.",
        "examples": [
          "**two hundred** guests",
          "**hundreds of** guests"
        ]
      },
      {
        "title": "Khi số đứng trước danh từ như một tính từ",
        "text": "Nối bằng gạch ngang và danh từ ở giữa không thêm s.",
        "examples": [
          "a **two-hour** meeting",
          "a **ten-dollar** coupon"
        ]
      },
      {
        "title": "Cách nói giảm giá",
        "text": "Off là bớt đi. 20% off nghĩa là bớt 20%, còn trả 80%. Up to là nhiều nhất tới mức đó.",
        "examples": [
          "All shoes are **20 percent off**.",
          "Save **up to** 50 percent."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "three hundreds people",
        "right": "three hundred people",
        "why": "Có số đứng trước thì hundred không thêm s."
      },
      {
        "wrong": "a two-days trip",
        "right": "a two-day trip",
        "why": "Trong cụm có gạch ngang, day không thêm s."
      },
      {
        "wrong": "on the floor three",
        "right": "on the third floor",
        "why": "Tầng dùng số thứ tự."
      }
    ],
    "tip": "Bài nghe hay đổi cách nói. Nghe a quarter to three mà đáp án ghi 2:45 thì vẫn là một."
  }$$),
  (0, 'People, office, shopping', $${
    "intro": "Đây là những từ gặp trong hầu hết đề TOEIC. Học theo cụm và theo cảnh thì nhớ lâu hơn học từng từ riêng.",
    "cards": [
      {
        "word": "người trong công ty",
        "note": "sếp, đồng nghiệp, nhân viên, khách",
        "examples": [
          "**manager**, **coworker**, **employee**, **client**"
        ]
      },
      {
        "word": "đồ văn phòng",
        "note": "máy in, máy photo, tủ hồ sơ",
        "examples": [
          "**printer**, **copier**, **filing cabinet**"
        ]
      },
      {
        "word": "việc ở văn phòng",
        "note": "họp, báo cáo, hạn chót",
        "examples": [
          "**attend a meeting**",
          "**write a report**",
          "**meet a deadline**"
        ]
      },
      {
        "word": "mua hàng",
        "note": "hóa đơn, hoàn tiền, đổi hàng",
        "examples": [
          "**receipt**, **refund**, **exchange**"
        ]
      },
      {
        "word": "trả tiền",
        "note": "giảm giá, trả bằng thẻ",
        "examples": [
          "**get a discount**",
          "**pay by credit card**"
        ]
      },
      {
        "word": "giao hàng",
        "note": "đặt hàng, giao, còn hàng",
        "examples": [
          "**place an order**",
          "**deliver**",
          "**in stock**"
        ]
      }
    ],
    "details": [
      {
        "title": "Những cặp dễ nhầm",
        "text": "Customer mua hàng ở cửa hàng, client thuê dịch vụ của một công ty.\nReceipt đưa sau khi đã trả tiền, bill và invoice đưa để đòi tiền.\nBorrow là mượn về, lend là cho mượn.",
        "examples": [
          "Can I **borrow** your pen?",
          "Can you **lend** me your pen?"
        ]
      },
      {
        "title": "Động từ đi cùng danh từ nào",
        "text": "Học cả cụm: make an appointment (đặt hẹn), take a break (nghỉ giải lao), fill out a form (điền đơn), place an order (đặt hàng). Dịch từng từ thì hay sai.",
        "examples": [
          "Please **fill out** this form.",
          "I would like to **make an appointment**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "do an appointment",
        "right": "make an appointment",
        "why": "Đặt hẹn đi với make."
      },
      {
        "wrong": "pay the bill with cash card",
        "right": "pay the bill by credit card",
        "why": "Thẻ tín dụng là credit card, trả bằng thẻ là by credit card."
      },
      {
        "wrong": "Can you borrow me a pen?",
        "right": "Can you lend me a pen?",
        "why": "Cho mượn là lend."
      }
    ],
    "tip": "Nghe được một từ như receipt hay refund là đoán được cảnh: khách đang ở cửa hàng. Đoán cảnh trước, rồi mới nghe chi tiết."
  }$$)
) AS data (stage, title, body) WHERE lessons.stage = data.stage AND lessons.title = data.title;

UPDATE lessons SET body = body || data.more::jsonb FROM (VALUES
  (0, 'Be and other verbs', $${
    "details": [
      {
        "title": "Chọn từ phụ nào?",
        "text": "Nhìn động từ chính:\n1. Là am, is, are thì tự nó làm từ phụ.\n2. Là động từ thường ở hiện tại thì mượn do hoặc does.\n3. Là động từ thường ở quá khứ thì mượn did.\n4. Đã có have, will, can thì dùng luôn từ đó.",
        "examples": [
          "He **is not** ready.",
          "He **does not eat** meat.",
          "He **did not eat** lunch.",
          "He **cannot come**."
        ]
      },
      {
        "title": "Also, too, either",
        "text": "Câu khẳng định dùng too, câu phủ định dùng either.",
        "examples": [
          "I like it, **too**.",
          "I don't like it, **either**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She not works here.",
        "right": "She does not work here.",
        "why": "Động từ thường cần does not, rồi work giữ nguyên."
      },
      {
        "wrong": "He didn't went.",
        "right": "He didn't go.",
        "why": "Did đã mang quá khứ nên go giữ nguyên."
      }
    ]
  }$$),
  (0, 'Can, must, should', $${
    "details": [
      {
        "title": "Hai chữ phủ định khác nhau",
        "text": "Must not là cấm làm. Do not have to là không bắt buộc, làm cũng được.",
        "examples": [
          "You **must not** smoke here.",
          "You **do not have to** wear a tie."
        ]
      },
      {
        "title": "Hỏi và nhờ lịch sự",
        "text": "Could và would nhẹ nhàng hơn can và will.",
        "examples": [
          "**Could** you open the window?",
          "**Would** you like some tea?"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She can sings.",
        "right": "She can sing.",
        "why": "Sau can là nguyên mẫu, không thêm s."
      },
      {
        "wrong": "He must to leave.",
        "right": "He must leave.",
        "why": "Must không đi với to. Have to mới có to."
      }
    ]
  }$$),
  (3, 'Nouns and their endings', $${
    "details": [
      {
        "title": "Chỗ nào cần danh từ?",
        "text": "Danh từ đứng ở bốn chỗ:\n1. Sau a, the, my, this.\n2. Sau tính từ.\n3. Sau giới từ như of, for, with.\n4. Làm chủ ngữ hoặc tân ngữ của động từ.",
        "examples": [
          "We need **your approval**.",
          "It was **a quick decision**.",
          "Thank you **for your help**."
        ]
      },
      {
        "title": "Người hay việc?",
        "text": "Cùng một gốc có thể có hai danh từ, một chỉ người, một chỉ việc. Dịch câu để chọn.",
        "examples": [
          "The **applicant** arrived early.",
          "The **application** arrived late."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "We need your approve.",
        "right": "We need your approval.",
        "why": "Sau your là danh từ."
      },
      {
        "wrong": "The develop of the city",
        "right": "The development of the city",
        "why": "Giữa the và of là danh từ."
      }
    ]
  }$$),
  (3, 'Adjectives, -ing and -ed', $${
    "details": [
      {
        "title": "Hai chỗ đứng của tính từ",
        "text": "Tính từ đứng trước danh từ, hoặc đứng sau be, become, seem, look, feel, remain.",
        "examples": [
          "an **important** letter",
          "The letter **is important**.",
          "She **looks tired**."
        ]
      },
      {
        "title": "-ing gây ra, -ed cảm thấy",
        "text": "Vật hay việc gây ra cảm xúc thì dùng -ing. Người có cảm xúc đó thì dùng -ed.",
        "examples": [
          "The news was **surprising**.",
          "We were **surprised**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I am boring with this job.",
        "right": "I am bored with this job.",
        "why": "Người cảm thấy chán: bored. Boring là “tôi làm người khác chán”."
      },
      {
        "wrong": "a five-years-old car",
        "right": "a five-year-old car",
        "why": "Trong cụm có gạch ngang, year không thêm s."
      }
    ]
  }$$),
  (3, 'Adverbs', $${
    "details": [
      {
        "title": "Trạng từ đứng ở đâu?",
        "text": "Bỏ trạng từ ra, câu vẫn đủ. Nó hay đứng:\n1. Giữa chủ ngữ và động từ.\n2. Giữa be hoặc have và động từ.\n3. Sau tân ngữ.\n4. Trước tính từ hoặc trạng từ khác.",
        "examples": [
          "She **quickly** answered.",
          "The room was **recently** painted.",
          "He read the report **carefully**.",
          "It is **extremely** cold."
        ]
      },
      {
        "title": "Những từ không theo luật -ly",
        "text": "Fast, hard, late, early vừa là tính từ vừa là trạng từ. Hardly là hầu như không, lately là gần đây, khác hẳn nghĩa gốc. Friendly, costly, timely có -ly nhưng là tính từ.",
        "examples": [
          "He works **hard**.",
          "He **hardly** works.",
          "a **timely** reply"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She speaks English good.",
        "right": "She speaks English well.",
        "why": "Bổ nghĩa cho speaks phải là trạng từ. Trạng từ của good là well."
      },
      {
        "wrong": "He drives very fastly.",
        "right": "He drives very fast.",
        "why": "Fast không thêm -ly."
      }
    ]
  }$$),
  (3, 'Verbs', $${
    "details": [
      {
        "title": "Một câu chỉ có một động từ chính",
        "text": "Câu chưa có động từ thì chỗ trống cần động từ chia theo chủ ngữ và thời gian. Câu đã có động từ rồi thì chỗ trống thường là to + động từ, -ing hoặc phân từ.",
        "examples": [
          "The shop **opens** at ten.",
          "The shop **opening** next week is ours."
        ]
      },
      {
        "title": "Câu ra lệnh",
        "text": "Câu bắt đầu bằng Please hoặc không có chủ ngữ thì dùng nguyên mẫu.",
        "examples": [
          "**Please turn** off the lights.",
          "**Send** the form today."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Please to wait here.",
        "right": "Please wait here.",
        "why": "Sau please là nguyên mẫu."
      },
      {
        "wrong": "She has wrote the letter.",
        "right": "She has written the letter.",
        "why": "Sau has là quá khứ phân từ."
      }
    ]
  }$$),
  (3, 'Count and noncount nouns', $${
    "details": [
      {
        "title": "Những từ TOEIC hay hỏi",
        "text": "Không đếm được: information, advice, equipment, furniture, luggage, baggage, merchandise, research, access, permission. Những từ này không có a và không có s.",
        "examples": [
          "some **advice**",
          "new **equipment**"
        ]
      },
      {
        "title": "A few khác few",
        "text": "A few và a little là có một ít, đủ dùng. Few và little là gần như không có.",
        "examples": [
          "I have **a few** friends here.",
          "**Few** people know this place."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "an advice",
        "right": "some advice",
        "why": "Advice không đếm được."
      },
      {
        "wrong": "much customers",
        "right": "many customers",
        "why": "Customers đếm được nên dùng many."
      }
    ]
  }$$),
  (3, 'I, my, me', $${
    "details": [
      {
        "title": "Nhìn chỗ đứng để chọn",
        "text": "Trước động từ dùng I, he, she, we, they.\nTrước danh từ dùng my, his, her, our, their.\nSau động từ hoặc giới từ dùng me, him, her, us, them.",
        "examples": [
          "**She** called.",
          "**Her** phone rang.",
          "I called **her**."
        ]
      },
      {
        "title": "Its và it's",
        "text": "Its là của nó. It's là it is.",
        "examples": [
          "The company changed **its** name.",
          "**It's** a new name."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Me and my boss went there.",
        "right": "My boss and I went there.",
        "why": "Làm chủ ngữ thì dùng I."
      },
      {
        "wrong": "The company moved it's office.",
        "right": "The company moved its office.",
        "why": "Của nó là its, không có dấu phẩy trên."
      }
    ]
  }$$),
  (3, 'Mine and myself', $${
    "details": [
      {
        "title": "Khi nào dùng mine",
        "text": "Mine thay cho my + danh từ, nên sau nó không còn danh từ nữa.",
        "examples": [
          "This is **my** desk, and that is **yours**."
        ]
      },
      {
        "title": "Hai cách dùng myself",
        "text": "Cách một: người làm và người nhận là một. Cách hai: nhấn mạnh tự tay làm, bỏ đi câu vẫn đủ.",
        "examples": [
          "He cut **himself**.",
          "The president **herself** opened the store."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "That car is my.",
        "right": "That car is mine.",
        "why": "Không có danh từ phía sau thì dùng mine."
      },
      {
        "wrong": "He did it by hisself.",
        "right": "He did it by himself.",
        "why": "Đúng chính tả là himself."
      }
    ]
  }$$),
  (3, 'Each, every, most, few', $${
    "details": [
      {
        "title": "Có of hay không?",
        "text": "Nói chung thì không có of: most people. Nói một nhóm cụ thể thì có of the: most of the people here. Every không đi với of.",
        "examples": [
          "**Most** hotels have Wi-Fi.",
          "**Most of the** hotels in this city are full."
        ]
      },
      {
        "title": "Another, other, the other",
        "text": "Another + một: một cái khác nữa.\nOther + nhiều: những cái khác.\nThe other: cái còn lại.",
        "examples": [
          "I need **another** chair.",
          "**Other** guests are waiting.",
          "One is red, **the other** is blue."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Most of employees agree.",
        "right": "Most employees agree.",
        "why": "Không có the thì bỏ of."
      },
      {
        "wrong": "Almost customers paid.",
        "right": "Almost all customers paid.",
        "why": "Almost phải đi với all hoặc every."
      }
    ]
  }$$),
  (3, 'Present simple and continuous', $${
    "details": [
      {
        "title": "Nhìn từ chỉ thời gian",
        "text": "Always, usually, often, every day đi với hiện tại đơn. Now, right now, currently, at the moment đi với hiện tại tiếp diễn.",
        "examples": [
          "She **usually takes** the bus.",
          "She **is taking** the bus **now**."
        ]
      },
      {
        "title": "Vị trí của always, usually, often",
        "text": "Đứng trước động từ thường, nhưng đứng sau am, is, are.",
        "examples": [
          "He **often travels**.",
          "He **is often** late."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I am knowing him.",
        "right": "I know him.",
        "why": "Know không dùng dạng -ing."
      },
      {
        "wrong": "She is work now.",
        "right": "She is working now.",
        "why": "Đang làm: is + -ing."
      }
    ]
  }$$),
  (3, 'Past simple, present perfect', $${
    "details": [
      {
        "title": "Có mốc thời gian đã xong hay không?",
        "text": "Yesterday, last week, in 2020, two days ago là mốc đã xong: dùng quá khứ đơn. Since, for, so far, recently, over the past year còn nối tới bây giờ: dùng have + phân từ.",
        "examples": [
          "We **moved in 2020**.",
          "We **have lived** here **since 2020**."
        ]
      },
      {
        "title": "Hành động đang dở bị chen ngang",
        "text": "Việc dài đang diễn ra dùng was, were + -ing. Việc ngắn chen vào dùng quá khứ đơn.",
        "examples": [
          "I **was eating** when he **called**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I have seen him yesterday.",
        "right": "I saw him yesterday.",
        "why": "Có yesterday thì dùng quá khứ đơn."
      },
      {
        "wrong": "She works here since May.",
        "right": "She has worked here since May.",
        "why": "Since đi với have, has + phân từ."
      }
    ]
  }$$),
  (3, 'Will, and time clauses', $${
    "details": [
      {
        "title": "Sau when, trong câu nói tương lai",
        "text": "Phần có when, before, after, until, as soon as dùng hiện tại, dù nói chuyện chưa xảy ra. Will chỉ nằm ở phần còn lại.",
        "examples": [
          "I **will call** you when I **arrive**.",
          "Please wait until she **comes**."
        ]
      },
      {
        "title": "By the time",
        "text": "By the time + hiện tại, phần còn lại dùng will have + phân từ.",
        "examples": [
          "By the time you **arrive**, we **will have finished**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I will call you when I will arrive.",
        "right": "I will call you when I arrive.",
        "why": "Sau when không dùng will."
      },
      {
        "wrong": "She will comes.",
        "right": "She will come.",
        "why": "Sau will là nguyên mẫu."
      }
    ]
  }$$),
  (3, 'Since, ago, already', $${
    "details": [
      {
        "title": "Since khác for",
        "text": "Since + một mốc, như since 2019, since Monday. For + một khoảng, như for two years.",
        "examples": [
          "**since** March",
          "**for** three months"
        ]
      },
      {
        "title": "Already, yet, still",
        "text": "Already dùng trong câu khẳng định. Yet dùng cuối câu phủ định và câu hỏi. Still đứng trước not hoặc trước động từ.",
        "examples": [
          "She has **already** left.",
          "She has not left **yet**.",
          "She **still** has not left."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I have worked here since two years.",
        "right": "I have worked here for two years.",
        "why": "Two years là một khoảng nên dùng for."
      },
      {
        "wrong": "He left before two days.",
        "right": "He left two days ago.",
        "why": "Cách đây hai ngày là two days ago."
      }
    ]
  }$$),
  (3, 'Find the real subject', $${
    "details": [
      {
        "title": "Cách tìm chủ ngữ thật",
        "text": "Gạch bỏ mọi thứ nằm giữa: cụm có of, in, for, with, và phần có who, which, that. Danh từ còn lại ở đầu quyết định động từ.",
        "examples": [
          "The **list** of names **is** on the desk.",
          "The **people** who live here **are** kind."
        ]
      },
      {
        "title": "Sau who, which, that",
        "text": "Động từ sau who, which, that chia theo danh từ đứng ngay trước nó.",
        "examples": [
          "the man **who works** here",
          "the men **who work** here"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The prices of the car is high.",
        "right": "The prices of the car are high.",
        "why": "Chủ ngữ là prices."
      },
      {
        "wrong": "The manager, along with two assistants, are here.",
        "right": "The manager, along with two assistants, is here.",
        "why": "Along with không cộng thêm vào chủ ngữ."
      }
    ]
  }$$),
  (3, 'Tricky subjects', $${
    "details": [
      {
        "title": "Phần của một tổng thể",
        "text": "Most of, some of, half of, a third of: động từ theo danh từ sau of. One of thì luôn số ít, each of cũng vậy.",
        "examples": [
          "Most of the **work is** done.",
          "Most of the **workers are** here.",
          "**One** of the workers **is** late."
        ]
      },
      {
        "title": "A number of và the number of",
        "text": "A number of là nhiều, dùng số nhiều. The number of là con số, dùng số ít.",
        "examples": [
          "**A number of** people **are** waiting.",
          "**The number of** visitors **is** growing."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Three hours are too long.",
        "right": "Three hours is too long.",
        "why": "Một khoảng thời gian coi là một."
      },
      {
        "wrong": "The number of visitors are growing.",
        "right": "The number of visitors is growing.",
        "why": "The number là một con số."
      }
    ]
  }$$),
  (3, 'See the passive', $${
    "details": [
      {
        "title": "Hỏi: chủ ngữ làm hay bị làm?",
        "text": "Chủ ngữ tự làm thì câu chủ động. Chủ ngữ nhận hành động thì câu bị động: be + quá khứ phân từ.",
        "examples": [
          "The chef **cooks** the soup.",
          "The soup **is cooked** by the chef."
        ]
      },
      {
        "title": "Khi nào có by",
        "text": "Chỉ cần by khi muốn nói ai làm. Không biết hoặc không quan trọng thì bỏ.",
        "examples": [
          "The window **was broken**.",
          "The book **was written by** a doctor."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The letter was send yesterday.",
        "right": "The letter was sent yesterday.",
        "why": "Sau was là quá khứ phân từ: sent."
      },
      {
        "wrong": "The meeting was cancel.",
        "right": "The meeting was canceled.",
        "why": "Bị hủy: was canceled."
      }
    ]
  }$$),
  (3, 'Passive in each tense', $${
    "details": [
      {
        "title": "Chỉ có be thay đổi",
        "text": "Quá khứ phân từ luôn giữ nguyên. Thời gian nằm ở be: is, was, will be, has been, is being.",
        "examples": [
          "It **is made** here.",
          "It **was made** in May.",
          "It **will be made** soon.",
          "It **has been made**."
        ]
      },
      {
        "title": "Has been khác has",
        "text": "Has + phân từ là chủ động. Has been + phân từ là bị động.",
        "examples": [
          "She **has sent** the bill.",
          "The bill **has been sent**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The order will ship tomorrow by us.",
        "right": "The order will be shipped tomorrow.",
        "why": "Đơn hàng được gửi đi: will be shipped."
      },
      {
        "wrong": "The room is cleaning now.",
        "right": "The room is being cleaned now.",
        "why": "Căn phòng đang được dọn: is being cleaned."
      }
    ]
  }$$),
  (3, 'Look for the object', $${
    "details": [
      {
        "title": "Mẹo nhìn phía sau chỗ trống",
        "text": "Sau chỗ trống có danh từ thì thường chọn chủ động. Sau chỗ trống là by, in, at, hoặc hết câu thì thường chọn bị động.",
        "examples": [
          "They **delivered the box**.",
          "The box **was delivered** at noon."
        ]
      },
      {
        "title": "Động từ có hai tân ngữ",
        "text": "Give, offer, send, show, award có thể bị động mà phía sau vẫn còn danh từ.",
        "examples": [
          "She **was offered a job**.",
          "We **were given two tickets**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The accident was happened at night.",
        "right": "The accident happened at night.",
        "why": "Happen không có bị động."
      },
      {
        "wrong": "The prices were risen.",
        "right": "The prices rose.",
        "why": "Rise không có bị động."
      }
    ]
  }$$),
  (3, 'Verbs with to', $${
    "details": [
      {
        "title": "To + nguyên mẫu nói về việc chưa làm",
        "text": "Want, hope, plan, decide, expect đều hướng về phía trước, nên đi với to.",
        "examples": [
          "We **plan to move** next year.",
          "She **decided to stay**."
        ]
      },
      {
        "title": "To để nói mục đích",
        "text": "To hoặc in order to nghĩa là “để”. Đầu câu hay cuối câu đều được.",
        "examples": [
          "**To save** money, he walks to work.",
          "Call us **to make** an appointment."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I want buy a car.",
        "right": "I want to buy a car.",
        "why": "Want cần to."
      },
      {
        "wrong": "He came here for to help.",
        "right": "He came here to help.",
        "why": "Nói mục đích chỉ cần to."
      }
    ]
  }$$),
  (3, 'Verbs with -ing', $${
    "details": [
      {
        "title": "Nhớ theo nhóm nghĩa",
        "text": "Thích hoặc ngại: enjoy, mind.\nDừng hoặc xong: finish, quit, stop, give up.\nTránh hoặc hoãn: avoid, postpone, put off.\nGợi ý hoặc cân nhắc: suggest, recommend, consider.",
        "examples": [
          "She **enjoys cooking**.",
          "Would you **mind waiting**?"
        ]
      },
      {
        "title": "To nào đi với -ing?",
        "text": "Trong look forward to, be used to, object to, chữ to là giới từ, nên sau nó là -ing.",
        "examples": [
          "I **look forward to meeting** you.",
          "He **is used to working** late."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I finished to write it.",
        "right": "I finished writing it.",
        "why": "Finish + -ing."
      },
      {
        "wrong": "I look forward to see you.",
        "right": "I look forward to seeing you.",
        "why": "To ở đây là giới từ."
      }
    ]
  }$$),
  (3, 'Ask someone to do it', $${
    "details": [
      {
        "title": "Có to hay không có to",
        "text": "Ask, tell, want, allow, advise, remind + người + to làm.\nMake, let, have + người + làm (không to).\nHelp + người + có to hay không đều được.",
        "examples": [
          "She **asked me to wait**.",
          "She **let me go**.",
          "He **helped me (to) carry** it."
        ]
      },
      {
        "title": "Nhờ người khác làm hộ",
        "text": "Have hoặc get + đồ vật + quá khứ phân từ: đồ vật được làm bởi người khác.",
        "examples": [
          "I **had my car repaired**.",
          "She **got her hair cut**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She made me to wait.",
        "right": "She made me wait.",
        "why": "Make + người + nguyên mẫu, không to."
      },
      {
        "wrong": "I want that you help me.",
        "right": "I want you to help me.",
        "why": "Want + người + to."
      }
    ]
  }$$),
  (3, 'Because or because of', $${
    "details": [
      {
        "title": "Nhìn xem phía sau có động từ không",
        "text": "Phía sau có chủ ngữ + động từ thì chọn because, although, since. Phía sau chỉ có cụm danh từ hoặc -ing thì chọn because of, despite, due to.",
        "examples": [
          "**because it rained**",
          "**because of the rain**",
          "**despite the rain**"
        ]
      },
      {
        "title": "Although không đi với but",
        "text": "Tiếng Việt nói “tuy ... nhưng”, tiếng Anh chỉ dùng một trong hai.",
        "examples": [
          "**Although** it was late, he kept working.",
          "It was late, **but** he kept working."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Because of it rained, we left.",
        "right": "Because it rained, we left.",
        "why": "Phía sau có chủ ngữ và động từ: because."
      },
      {
        "wrong": "Although he was tired, but he worked.",
        "right": "Although he was tired, he worked.",
        "why": "Bỏ but."
      }
    ]
  }$$),
  (3, 'By, until, for, since, during', $${
    "details": [
      {
        "title": "By và until đều là “đến”, nhưng khác",
        "text": "By: xong trước hoặc đúng lúc đó, việc làm một lần. Until: việc kéo dài liên tục tới lúc đó.",
        "examples": [
          "Finish it **by** Friday.",
          "Wait here **until** Friday."
        ]
      },
      {
        "title": "During, while, for",
        "text": "During + danh từ. While + câu hoặc -ing. For + khoảng thời gian.",
        "examples": [
          "**during** the meeting",
          "**while** we were meeting",
          "**for** two hours"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I will be here by five, then I go.",
        "right": "I will be here until five, then I go.",
        "why": "Ở liên tục tới năm giờ: until."
      },
      {
        "wrong": "He slept while the movie.",
        "right": "He slept during the movie.",
        "why": "The movie là danh từ: during."
      }
    ]
  }$$),
  (3, 'Both, either, neither', $${
    "details": [
      {
        "title": "Tìm người bạn đi cùng",
        "text": "Thấy both tìm and. Thấy either tìm or. Thấy neither tìm nor. Thấy not only tìm but also.",
        "examples": [
          "**both** cheap **and** good",
          "**either** today **or** tomorrow",
          "**neither** hot **nor** cold"
        ]
      },
      {
        "title": "Hai bên phải giống loại",
        "text": "Bên này là danh từ thì bên kia cũng là danh từ, bên này động từ thì bên kia động từ.",
        "examples": [
          "She can **both sing and dance**.",
          "He speaks **not only English but also French**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Either you and I will go.",
        "right": "Either you or I will go.",
        "why": "Either đi với or."
      },
      {
        "wrong": "Neither he or she came.",
        "right": "Neither he nor she came.",
        "why": "Neither đi với nor."
      }
    ]
  }$$),
  (3, 'However, therefore', $${
    "details": [
      {
        "title": "Dấu câu là manh mối",
        "text": "However, therefore, in addition thường đứng sau dấu chấm hoặc dấu chấm phẩy, và có dấu phẩy theo sau. But, so, and thì nối hai câu bằng một dấu phẩy.",
        "examples": [
          "It is small. **However**, it is strong.",
          "It is small, **but** it is strong."
        ]
      },
      {
        "title": "Chọn theo nghĩa của hai câu",
        "text": "Hai câu trái nhau: however, nevertheless.\nCâu sau là kết quả: therefore, as a result.\nThêm ý: in addition, moreover.\nNếu không thì: otherwise.",
        "examples": [
          "Leave now. **Otherwise**, you will be late."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "It rained, however we went out.",
        "right": "It rained. However, we went out.",
        "why": "However không nối hai câu bằng dấu phẩy."
      },
      {
        "wrong": "He was sick. However, he stayed home.",
        "right": "He was sick. Therefore, he stayed home.",
        "why": "Ở nhà là kết quả của bị ốm."
      }
    ]
  }$$),
  (3, 'Who, which, that', $${
    "details": [
      {
        "title": "Nhìn hai phía của chỗ trống",
        "text": "Trước chỗ trống là người thì chọn who hoặc that. Trước chỗ trống là vật thì chọn which hoặc that. Sau chỗ trống có động từ ngay thì đó là chủ ngữ.",
        "examples": [
          "the woman **who** called",
          "the car **which** he bought"
        ]
      },
      {
        "title": "Không dùng that sau dấu phẩy",
        "text": "Có dấu phẩy là thêm thông tin phụ, khi đó chỉ dùng who hoặc which.",
        "examples": [
          "My boss, **who** is from Spain, speaks four languages."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The man which called is my uncle.",
        "right": "The man who called is my uncle.",
        "why": "Người thì dùng who."
      },
      {
        "wrong": "The book that I bought it is good.",
        "right": "The book that I bought is good.",
        "why": "That đã thay cho it."
      }
    ]
  }$$),
  (3, 'Whose, where, when', $${
    "details": [
      {
        "title": "Sau whose luôn là danh từ",
        "text": "Whose thay cho his, her, its, their. Sau nó có ngay một danh từ.",
        "examples": [
          "the man **whose car** was stolen"
        ]
      },
      {
        "title": "Where khác which",
        "text": "Sau where và when là một câu đủ. Sau which còn thiếu chủ ngữ hoặc tân ngữ.",
        "examples": [
          "the shop **where I work**",
          "the shop **which sells** shoes"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "the man who car was stolen",
        "right": "the man whose car was stolen",
        "why": "Xe của người đó: whose."
      },
      {
        "wrong": "the hotel which we stayed",
        "right": "the hotel where we stayed",
        "why": "Sau đó là câu đủ, nói nơi chốn: where."
      }
    ]
  }$$),
  (3, 'Shorter with -ing and -ed', $${
    "details": [
      {
        "title": "Rút gọn thế nào",
        "text": "Bỏ who, which, that và bỏ be. Người hoặc vật tự làm thì còn lại -ing. Người hoặc vật bị làm thì còn lại quá khứ phân từ.",
        "examples": [
          "the man **who is standing** there → the man **standing** there",
          "the car **which was made** in Japan → the car **made** in Japan"
        ]
      },
      {
        "title": "Đừng nhầm với động từ chính",
        "text": "Trong câu đã có động từ chính rồi thì chỗ trống sau danh từ là -ing hoặc phân từ.",
        "examples": [
          "The letter **sent** yesterday **arrived** today."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "The man sit there is my boss.",
        "right": "The man sitting there is my boss.",
        "why": "Câu đã có is, nên dùng sitting."
      },
      {
        "wrong": "The products making here are cheap.",
        "right": "The products made here are cheap.",
        "why": "Sản phẩm được làm ra: made."
      }
    ]
  }$$),
  (3, 'If, types 1 and 2', $${
    "details": [
      {
        "title": "Chọn loại nào?",
        "text": "Loại 1: có thể xảy ra, dùng hiện tại và will.\nLoại 2: tưởng tượng, trái với hiện tại, dùng quá khứ và would.\nLoại 3: trái với quá khứ, dùng had + phân từ và would have.",
        "examples": [
          "If it **rains**, we **will stay**.",
          "If I **had** time, I **would go**.",
          "If he **had left** early, he **would have caught** the train."
        ]
      },
      {
        "title": "Unless = if not",
        "text": "Unless đã có nghĩa phủ định nên phía sau không thêm not.",
        "examples": [
          "You cannot enter **unless you have** a badge."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "If it will rain, we stay home.",
        "right": "If it rains, we will stay home.",
        "why": "Sau if không dùng will."
      },
      {
        "wrong": "If I have a car, I would drive.",
        "right": "If I had a car, I would drive.",
        "why": "Tưởng tượng: had đi với would."
      }
    ]
  }$$),
  (3, 'If sentences without if', $${
    "details": [
      {
        "title": "Vì sao câu lạ như vậy?",
        "text": "Bỏ if thì should, had, were nhảy lên đứng đầu câu. Đọc lại bằng if sẽ thấy quen.",
        "examples": [
          "If you should need help = **Should you need** help",
          "If I had known = **Had I known**"
        ]
      },
      {
        "title": "Hay gặp trong thư công việc",
        "text": "Should you have any questions, please contact us. Nghĩa là: nếu có câu hỏi, hãy liên hệ.",
        "examples": [
          "**Should you have** any questions, please call us."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Should you needs help, call me.",
        "right": "Should you need help, call me.",
        "why": "Sau should là nguyên mẫu."
      },
      {
        "wrong": "Had I knew, I would have come.",
        "right": "Had I known, I would have come.",
        "why": "Had + quá khứ phân từ."
      }
    ]
  }$$),
  (3, 'Suggest that he go', $${
    "details": [
      {
        "title": "Dấu hiệu",
        "text": "Thấy suggest, recommend, ask, require, insist + that, hoặc it is important that, thì động từ sau đó là nguyên mẫu với mọi chủ ngữ.",
        "examples": [
          "They asked **that he be** on time.",
          "It is important **that she sign** today."
        ]
      },
      {
        "title": "Khi insist và suggest mang nghĩa khác",
        "text": "Suggest nghĩa là “cho thấy” thì động từ chia bình thường.",
        "examples": [
          "The report **suggests that sales are** rising."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I suggest that he goes now.",
        "right": "I suggest that he go now.",
        "why": "Đề nghị: nguyên mẫu."
      },
      {
        "wrong": "It is necessary that the door is locked.",
        "right": "It is necessary that the door be locked.",
        "why": "Bị động: be + phân từ."
      }
    ]
  }$$),
  (3, 'Adjective + preposition', $${
    "details": [
      {
        "title": "Học cả cụm, đừng học rời",
        "text": "Dịch từng từ sang tiếng Việt sẽ sai. Ghi vào sổ cả cụm kèm một câu ngắn.",
        "examples": [
          "be **responsible for**",
          "be **familiar with**",
          "be **similar to**",
          "be **aware of**"
        ]
      },
      {
        "title": "Sau giới từ là danh từ hoặc -ing",
        "text": "Muốn thêm động từ sau cụm này thì động từ có đuôi -ing.",
        "examples": [
          "She is **responsible for training** new staff.",
          "I am **interested in learning** more."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "He is good in math.",
        "right": "He is good at math.",
        "why": "Giỏi về: good at."
      },
      {
        "wrong": "I am agree with you.",
        "right": "I agree with you.",
        "why": "Agree là động từ, không có am."
      }
    ]
  }$$),
  (3, 'Verb or noun + preposition', $${
    "details": [
      {
        "title": "Cùng động từ, khác giới từ, khác nghĩa",
        "text": "Apply for là xin (việc, thẻ). Apply to là áp dụng cho, hoặc nộp tới nơi nào. Look for là tìm, look after là chăm sóc, look into là xem xét.",
        "examples": [
          "She **applied for** the job.",
          "This rule **applies to** everyone."
        ]
      },
      {
        "title": "Những động từ không cần giới từ",
        "text": "Discuss, contact, enter, attend, reach, marry đi thẳng với tân ngữ.",
        "examples": [
          "Let's **discuss the plan**.",
          "Please **contact us**."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "We discussed about the plan.",
        "right": "We discussed the plan.",
        "why": "Discuss không cần about."
      },
      {
        "wrong": "I am waiting you.",
        "right": "I am waiting for you.",
        "why": "Wait cần for."
      }
    ]
  }$$),
  (3, 'Compare things', $${
    "details": [
      {
        "title": "Từ ngắn và từ dài",
        "text": "Từ một âm tiết thêm -er, -est. Từ dài dùng more, most. Từ kết thúc bằng y đổi thành ier, iest.",
        "examples": [
          "small, **smaller**, **the smallest**",
          "busy, **busier**, **the busiest**",
          "expensive, **more expensive**, **the most expensive**"
        ]
      },
      {
        "title": "Tìm dấu hiệu",
        "text": "Có than thì so sánh hơn. Có the, hoặc of all, in the world, ever thì so sánh nhất. Giữa as ... as thì giữ nguyên từ gốc.",
        "examples": [
          "Of all the rooms, this is **the quietest**.",
          "It is **as big as** mine."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "This one is more cheaper.",
        "right": "This one is cheaper.",
        "why": "Không dùng cả more và -er."
      },
      {
        "wrong": "He is taller me.",
        "right": "He is taller than me.",
        "why": "So sánh hơn cần than."
      }
    ]
  }$$),
  (3, 'Start with -ing or -ed', $${
    "details": [
      {
        "title": "Chủ ngữ phía sau dấu phẩy quyết định",
        "text": "Hỏi: chủ ngữ của câu chính tự làm việc đó hay bị làm? Tự làm thì -ing, bị làm thì quá khứ phân từ.",
        "examples": [
          "**Opening** the door, **she** saw a cat.",
          "**Written** in 1900, **the book** is still popular."
        ]
      },
      {
        "title": "Việc xảy ra trước",
        "text": "Muốn nói rõ việc này xong rồi mới tới việc kia, dùng having + phân từ.",
        "examples": [
          "**Having finished** the report, he went home."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Walking home, the rain started.",
        "right": "Walking home, I got caught in the rain.",
        "why": "Cơn mưa không đi bộ. Chủ ngữ phải là người đi."
      },
      {
        "wrong": "Locating in the center, the hotel is busy.",
        "right": "Located in the center, the hotel is busy.",
        "why": "Khách sạn được đặt ở đó: located."
      }
    ]
  }$$),
  (3, 'That, whether, what', $${
    "details": [
      {
        "title": "Phía sau đủ hay thiếu?",
        "text": "Sau that và whether là câu đủ. Sau what là câu còn thiếu chủ ngữ hoặc tân ngữ.",
        "examples": [
          "I know **that he left**.",
          "I know **what he wants**."
        ]
      },
      {
        "title": "That hay whether?",
        "text": "That nói điều chắc chắn. Whether nói điều chưa biết có hay không, hay đi với or not, ask, wonder, not sure.",
        "examples": [
          "I am sure **that** she will come.",
          "I am not sure **whether** she will come."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "I know that he wants.",
        "right": "I know what he wants.",
        "why": "Wants còn thiếu tân ngữ: what."
      },
      {
        "wrong": "Tell me where is the bank.",
        "right": "Tell me where the bank is.",
        "why": "Trong câu gián tiếp, chủ ngữ đứng trước động từ."
      }
    ]
  }$$),
  (3, 'When using, while waiting', $${
    "details": [
      {
        "title": "Vì sao không có chủ ngữ?",
        "text": "Hai phần có chung chủ ngữ thì phần có when, while, before, after bỏ chủ ngữ và be. Còn lại -ing hoặc phân từ.",
        "examples": [
          "While **(she was) waiting**, she read a book.",
          "When **(it is) heated**, the glue melts."
        ]
      },
      {
        "title": "As + phân từ",
        "text": "As planned, as expected, as discussed, as scheduled là các cụm hay gặp.",
        "examples": [
          "The train left **as scheduled**.",
          "**As discussed**, the price is $50."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "When use this machine, wear gloves.",
        "right": "When using this machine, wear gloves.",
        "why": "Không có chủ ngữ thì dùng -ing."
      },
      {
        "wrong": "Unless otherwise note, prices include tax.",
        "right": "Unless otherwise noted, prices include tax.",
        "why": "Được ghi chú: noted."
      }
    ]
  }$$),
  (6, 'Words that are close', $${
    "details": [
      {
        "title": "Cách học các từ gần nghĩa",
        "text": "Đừng học nghĩa tiếng Việt vì chúng giống nhau. Hãy nhớ từ đi cùng: raise + tân ngữ, rise không có tân ngữ; tell + người, say + lời nói.",
        "examples": [
          "Prices **rose**.",
          "They **raised** prices."
        ]
      },
      {
        "title": "Vài cặp hay ra",
        "text": "Affect là động từ, effect là danh từ. Borrow là mượn, lend là cho mượn. Advice là danh từ, advise là động từ.",
        "examples": [
          "It will **affect** sales.",
          "It had an **effect** on sales."
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "She said me the news.",
        "right": "She told me the news.",
        "why": "Tell đi với người."
      },
      {
        "wrong": "The price raised last week.",
        "right": "The price rose last week.",
        "why": "Không có tân ngữ thì dùng rise, quá khứ là rose."
      }
    ]
  }$$)
) AS data (stage, title, more) WHERE lessons.stage = data.stage AND lessons.title = data.title;

-- words: the choices of a choice, or every right answer that is typed
WITH data (stage, title, kind, prompt, words, answer, explanation) AS (VALUES
  (0, 'Subject and verb', 'choice', 'The store _____ at nine every morning.', ARRAY['open', 'opens', 'opening', 'to open'], 2::int, 'The store là một cửa hàng, giống it, nên động từ thêm s.'),
  (0, 'Subject and verb', 'choice', 'Our customers _____ very friendly.', ARRAY['is', 'am', 'are', 'be'], 3, 'Customers là số nhiều, dùng are.'),
  (0, 'Subject and verb', 'choice', '_____ is cold in this room.', ARRAY['It', 'He', 'There', 'They'], 1, 'Nói về nhiệt độ thì dùng it làm chủ ngữ.'),
  (0, 'Subject and verb', 'choice', 'Mr. Kim _____ the bus to work.', ARRAY['take', 'takes', 'taking', 'to take'], 2, 'Mr. Kim là một người, động từ thêm s.'),
  (0, 'Subject and verb', 'choice', 'My brother and I _____ in the same office.', ARRAY['works', 'working', 'work', 'to works'], 3, 'My brother and I là chúng tôi, động từ giữ nguyên.'),
  (0, 'Subject and verb', 'fill', 'She _____ (teach) English at a school in Hue.', ARRAY['teaches'], NULL, 'Teach kết thúc bằng ch nên thêm es.'),
  (0, 'Subject and verb', 'fill', 'The boxes _____ (be) in the back room.', ARRAY['are'], NULL, 'Boxes là số nhiều, dùng are.'),
  (0, 'Subject and verb', 'fill', 'He _____ (have) a meeting every Monday.', ARRAY['has'], NULL, 'He đi với has.'),
  (0, 'Subject and verb', 'fill', 'My parents _____ (live) near the airport.', ARRAY['live'], NULL, 'My parents là hai người, động từ giữ nguyên.'),
  (0, 'Subject and verb', 'fill', 'The train _____ (go) to the city center.', ARRAY['goes'], NULL, 'Go kết thúc bằng o nên thêm es.'),
  (0, 'Subject and verb', 'write', 'Cô ấy làm việc ở ngân hàng.
(she / work / at a bank)', ARRAY['She works at a bank.'], NULL, 'Chủ ngữ she, động từ thêm s, nơi chốn đứng sau.'),
  (0, 'Subject and verb', 'write', 'Chúng tôi rất bận hôm nay.
(we / be / very busy / today)', ARRAY['We are very busy today.', 'Today we are very busy.'], NULL, 'We đi với are. Tính từ busy đứng sau are.'),
  (0, 'Subject and verb', 'write', 'Anh ấy mở cửa hàng lúc tám giờ.
(he / open / the store / at eight)', ARRAY['He opens the store at eight.', 'He opens the store at eight o''clock.', 'At eight he opens the store.'], NULL, 'Ai + làm gì + cái gì + khi nào.'),
  (0, 'Subject and verb', 'write', 'Trời lạnh.
(it / be / cold)', ARRAY['It is cold.'], NULL, 'Nói về thời tiết thì chủ ngữ là it.'),
  (0, 'Yes/no and wh- questions', 'choice', '_____ do you go to work? By bus.', ARRAY['Who', 'How', 'When', 'What'], 2, 'Trả lời là đi bằng xe buýt, nên hỏi how.'),
  (0, 'Yes/no and wh- questions', 'choice', '_____ she speak Japanese?', ARRAY['Do', 'Is', 'Does', 'Are'], 3, 'She đi với does khi động từ là speak.'),
  (0, 'Yes/no and wh- questions', 'choice', 'Where _____ my keys?', ARRAY['is', 'are', 'do', 'does'], 2, 'Keys là số nhiều, dùng are.'),
  (0, 'Yes/no and wh- questions', 'choice', '_____ wrote this report?', ARRAY['Who', 'When', 'Where', 'How'], 1, 'Hỏi người viết. Who làm chủ ngữ nên không cần did.'),
  (0, 'Yes/no and wh- questions', 'choice', 'How _____ chairs do we need?', ARRAY['much', 'long', 'often', 'many'], 4, 'Chairs đếm được, dùng how many.'),
  (0, 'Yes/no and wh- questions', 'fill', '_____ you like coffee? Yes, I do.', ARRAY['Do'], NULL, 'Trả lời I do nên câu hỏi bắt đầu bằng do.'),
  (0, 'Yes/no and wh- questions', 'fill', '_____ is the bank? It is on Main Street.', ARRAY['Where'], NULL, 'Câu trả lời là nơi chốn.'),
  (0, 'Yes/no and wh- questions', 'fill', 'Did they _____ (arrive) on time?', ARRAY['arrive'], NULL, 'Sau did, động từ giữ nguyên.'),
  (0, 'Yes/no and wh- questions', 'fill', '_____ does the store open? At ten.', ARRAY['When', 'What time'], NULL, 'Câu trả lời là giờ.'),
  (0, 'Yes/no and wh- questions', 'fill', '_____ they at the airport now?', ARRAY['Are'], NULL, 'They đi với are, câu này không có động từ khác.'),
  (0, 'Yes/no and wh- questions', 'write', 'Bạn làm việc ở đâu?
(where / you / work)', ARRAY['Where do you work?'], NULL, 'Where + do + you + động từ nguyên mẫu.'),
  (0, 'Yes/no and wh- questions', 'write', 'Cô ấy có nói tiếng Anh không?
(she / speak / English)', ARRAY['Does she speak English?'], NULL, 'She đi với does, speak giữ nguyên.'),
  (0, 'Yes/no and wh- questions', 'write', 'Khi nào cuộc họp bắt đầu?
(when / the meeting / start)', ARRAY['When does the meeting start?'], NULL, 'The meeting giống it nên dùng does.'),
  (0, 'Yes/no and wh- questions', 'write', 'Vì sao họ đến muộn hôm qua?
(why / they / be / late / yesterday)', ARRAY['Why were they late yesterday?'], NULL, 'Hôm qua là quá khứ, they đi với were.'),
  (0, 'One or many', 'choice', 'We need two new _____.', ARRAY['printer', 'printers', 'print', 'printing'], 2, 'Two đi với danh từ số nhiều.'),
  (0, 'One or many', 'choice', 'There are several _____ in this city.', ARRAY['factory', 'factorys', 'factories', 'a factory'], 3, 'Trước y là phụ âm, đổi thành ies.'),
  (0, 'One or many', 'choice', 'Three _____ are waiting outside.', ARRAY['person', 'a person', 'people', 'persons''s'], 3, 'Số nhiều của person là people.'),
  (0, 'One or many', 'choice', 'All the _____ is in the storeroom.', ARRAY['equipment', 'equipments', 'machines', 'tools'], 1, 'Động từ is đi với danh từ không đếm được equipment.'),
  (0, 'One or many', 'choice', 'Each _____ gets a free drink.', ARRAY['guests', 'guest', 'a guest', 'the guests'], 2, 'Sau each là danh từ số ít.'),
  (0, 'One or many', 'fill', 'There are ten _____ (box) by the door.', ARRAY['boxes'], NULL, 'Box thêm es.'),
  (0, 'One or many', 'fill', 'Five _____ (woman) work in this team.', ARRAY['women'], NULL, 'Woman đổi thành women.'),
  (0, 'One or many', 'fill', 'Many _____ (company) sell online now.', ARRAY['companies'], NULL, 'Company đổi y thành ies.'),
  (0, 'One or many', 'fill', 'The _____ (child) are in the park.', ARRAY['children'], NULL, 'Động từ are nên cần số nhiều children.'),
  (0, 'One or many', 'fill', 'Please put the books on the two empty _____ (shelf).', ARRAY['shelves'], NULL, 'Shelf đổi thành shelves.'),
  (0, 'One or many', 'write', 'Tôi có hai cuộc họp hôm nay.
(I / have / two / meeting / today)', ARRAY['I have two meetings today.', 'Today I have two meetings.'], NULL, 'Two đi với meetings.'),
  (0, 'One or many', 'write', 'Nhiều người làm việc ở đây.
(many / person / work / here)', ARRAY['Many people work here.'], NULL, 'Số nhiều của person là people, động từ không thêm s.'),
  (0, 'One or many', 'write', 'Những cái hộp này nặng.
(these / box / be / heavy)', ARRAY['These boxes are heavy.'], NULL, 'These đi với boxes và are.'),
  (0, 'One or many', 'write', 'Mỗi nhân viên có một cái bàn.
(every / employee / have / a desk)', ARRAY['Every employee has a desk.'], NULL, 'Every đi với số ít, nên dùng has.'),
  (0, 'A, an, the, this, that', 'choice', 'He is _____ engineer.', ARRAY['a', 'an', 'some', 'these'], 2, 'Engineer bắt đầu bằng âm nguyên âm.'),
  (0, 'A, an, the, this, that', 'choice', 'Please sign _____ forms before you leave.', ARRAY['this', 'that', 'these', 'a'], 3, 'Forms là số nhiều, dùng these.'),
  (0, 'A, an, the, this, that', 'choice', 'I bought a camera last week, but _____ camera is already broken.', ARRAY['a', 'an', 'the', 'those'], 3, 'Cái máy ảnh đã được nhắc tới nên dùng the.'),
  (0, 'A, an, the, this, that', 'choice', 'She studies at _____ university in Hanoi.', ARRAY['an', 'a', 'these', 'those'], 2, 'University đọc bắt đầu bằng âm “iu”, dùng a.'),
  (0, 'A, an, the, this, that', 'choice', '_____ building over there is our new office.', ARRAY['Those', 'These', 'That', 'A'], 3, 'Một tòa nhà ở đằng xa, dùng that.'),
  (0, 'A, an, the, this, that', 'fill', 'The meeting takes _____ hour.', ARRAY['an', 'one'], NULL, 'Hour đọc bắt đầu bằng âm nguyên âm.'),
  (0, 'A, an, the, this, that', 'fill', 'Mr. Park is _____ first person to finish.', ARRAY['the'], NULL, 'Trước first dùng the.'),
  (0, 'A, an, the, this, that', 'fill', 'Look at _____ boxes here. They are all empty.', ARRAY['these'], NULL, 'Nhiều cái và ở gần đây: these.'),
  (0, 'A, an, the, this, that', 'fill', 'I have _____ uniform for work.', ARRAY['a'], NULL, 'Uniform đọc bắt đầu bằng âm “iu”.'),
  (0, 'A, an, the, this, that', 'fill', 'Who are _____ people over there?', ARRAY['those', 'the'], NULL, 'Nhiều người ở đằng xa: those.'),
  (0, 'A, an, the, this, that', 'write', 'Anh ấy là một kế toán.
(he / be / accountant)', ARRAY['He is an accountant.'], NULL, 'Nghề nghiệp cần an, vì accountant bắt đầu bằng nguyên âm.'),
  (0, 'A, an, the, this, that', 'write', 'Những bức thư này là của bạn.
(these / letter / be / for you)', ARRAY['These letters are for you.'], NULL, 'These đi với letters và are.'),
  (0, 'A, an, the, this, that', 'write', 'Cánh cửa đang mở.
(door / be / open)', ARRAY['The door is open.'], NULL, 'Hai người đều biết cửa nào nên dùng the.'),
  (0, 'A, an, the, this, that', 'write', 'Tôi cần một câu trả lời.
(I / need / answer)', ARRAY['I need an answer.'], NULL, 'Answer bắt đầu bằng âm nguyên âm, dùng an.'),
  (0, 'In, on, at', 'choice', 'The bank opens _____ 9 A.M.', ARRAY['in', 'on', 'at', 'to'], 3, 'Giờ đi với at.'),
  (0, 'In, on, at', 'choice', 'Her birthday is _____ July.', ARRAY['in', 'on', 'at', 'by'], 1, 'Tháng đi với in.'),
  (0, 'In, on, at', 'choice', 'The interview is _____ Friday morning.', ARRAY['in', 'on', 'at', 'of'], 2, 'Có thứ cụ thể nên dùng on.'),
  (0, 'In, on, at', 'choice', 'Our office is _____ the fifth floor.', ARRAY['in', 'at', 'to', 'on'], 4, 'Tầng nhà đi với on.'),
  (0, 'In, on, at', 'choice', 'He left the keys _____ his bag.', ARRAY['on', 'at', 'in', 'to'], 3, 'Bên trong túi: in.'),
  (0, 'In, on, at', 'fill', 'We are closed _____ Sundays.', ARRAY['on'], NULL, 'Thứ đi với on.'),
  (0, 'In, on, at', 'fill', 'The company started _____ 1998.', ARRAY['in'], NULL, 'Năm đi với in.'),
  (0, 'In, on, at', 'fill', 'Please meet me _____ the front door.', ARRAY['at'], NULL, 'Cửa trước là một điểm: at.'),
  (0, 'In, on, at', 'fill', 'There is a map _____ the wall.', ARRAY['on'], NULL, 'Trên bề mặt tường: on.'),
  (0, 'In, on, at', 'fill', 'It is quiet here _____ night.', ARRAY['at'], NULL, 'Cụm cố định at night.'),
  (0, 'In, on, at', 'write', 'Cuộc họp vào lúc ba giờ.
(the meeting / be / three o''clock)', ARRAY['The meeting is at three o''clock.'], NULL, 'Giờ đi với at.'),
  (0, 'In, on, at', 'write', 'Cô ấy sống ở Đà Nẵng.
(she / live / Da Nang)', ARRAY['She lives in Da Nang.'], NULL, 'Thành phố đi với in.'),
  (0, 'In, on, at', 'write', 'Chúng tôi bắt đầu vào thứ Hai.
(we / start / Monday)', ARRAY['We start on Monday.', 'On Monday we start.'], NULL, 'Thứ đi với on.'),
  (0, 'In, on, at', 'write', 'Điện thoại của bạn ở trên bàn.
(your phone / be / the desk)', ARRAY['Your phone is on the desk.'], NULL, 'Trên bề mặt: on.'),
  (0, 'There is, there are', 'choice', 'There _____ a parking lot behind the building.', ARRAY['are', 'is', 'have', 'has'], 2, 'Một bãi đỗ xe, dùng there is.'),
  (0, 'There is, there are', 'choice', '_____ any questions?', ARRAY['Is there', 'Has there', 'Are there', 'Do there'], 3, 'Questions là số nhiều, câu hỏi đưa are lên trước.'),
  (0, 'There is, there are', 'choice', 'There _____ many visitors last weekend.', ARRAY['was', 'is', 'are', 'were'], 4, 'Last weekend là quá khứ, visitors số nhiều.'),
  (0, 'There is, there are', 'choice', 'There will _____ a short break at noon.', ARRAY['is', 'be', 'are', 'being'], 2, 'Sau will dùng be.'),
  (0, 'There is, there are', 'choice', 'There is some _____ on the table.', ARRAY['chairs', 'books', 'water', 'cups'], 3, 'There is đi với danh từ không đếm được water.'),
  (0, 'There is, there are', 'fill', 'There _____ three elevators in this building.', ARRAY['are'], NULL, 'Three elevators là số nhiều.'),
  (0, 'There is, there are', 'fill', '_____ there a pharmacy near here?', ARRAY['Is'], NULL, 'A pharmacy là một nên hỏi Is there.'),
  (0, 'There is, there are', 'fill', 'There _____ a fire drill yesterday.', ARRAY['was'], NULL, 'Yesterday là quá khứ, một buổi tập.'),
  (0, 'There is, there are', 'fill', 'There will _____ a new manager next month.', ARRAY['be'], NULL, 'Sau will dùng be.'),
  (0, 'There is, there are', 'fill', 'There _____ no milk in the fridge now.', ARRAY['is'], NULL, 'Milk không đếm được, dùng is.'),
  (0, 'There is, there are', 'write', 'Có một nhà hàng ở tầng một.
(there / a restaurant / on the first floor)', ARRAY['There is a restaurant on the first floor.', 'On the first floor there is a restaurant.'], NULL, 'Một nhà hàng nên dùng there is.'),
  (0, 'There is, there are', 'write', 'Có năm người trong phòng.
(there / five / person / in the room)', ARRAY['There are five people in the room.', 'In the room there are five people.'], NULL, 'People là số nhiều, dùng there are.'),
  (0, 'There is, there are', 'write', 'Có máy in ở đây không?
(there / a printer / here)', ARRAY['Is there a printer here?'], NULL, 'Đưa is lên trước there.'),
  (0, 'There is, there are', 'write', 'Hôm qua đã có một vấn đề.
(there / a problem / yesterday)', ARRAY['There was a problem yesterday.', 'Yesterday there was a problem.'], NULL, 'Hôm qua là quá khứ, một vấn đề: was.'),
  (0, 'Numbers, times, prices', 'choice', 'The bus leaves at a quarter to nine. That is _____.', ARRAY['9:15', '8:45', '9:45', '8:15'], 2, 'A quarter to nine là chín giờ kém mười lăm.'),
  (0, 'Numbers, times, prices', 'choice', 'More than two _____ people came to the event.', ARRAY['hundreds', 'hundred', 'hundredth', 'hundred of'], 2, 'Có số two đứng trước nên không thêm s.'),
  (0, 'Numbers, times, prices', 'choice', 'We offer a _____ training course.', ARRAY['three-days', 'three days', 'three-day', 'third day'], 3, 'Số và danh từ nối bằng gạch ngang, không có s.'),
  (0, 'Numbers, times, prices', 'choice', 'The gift shop is on the _____ floor.', ARRAY['two', 'twice', 'second', 'seconds'], 3, 'Tầng dùng số thứ tự.'),
  (0, 'Numbers, times, prices', 'choice', 'A $40 shirt is 50 percent off. You pay _____.', ARRAY['$20', '$50', '$90', '$40'], 1, 'Bớt một nửa của 40 còn 20.'),
  (0, 'Numbers, times, prices', 'fill', 'It is 6:30. It is half _____ six.', ARRAY['past'], NULL, 'Hơn ba mươi phút là half past.'),
  (0, 'Numbers, times, prices', 'fill', 'The team meets twice _____ week.', ARRAY['a', 'per', 'every', 'each'], NULL, 'Hai lần một tuần là twice a week.'),
  (0, 'Numbers, times, prices', 'fill', 'Our office is on the _____ (five) floor.', ARRAY['fifth'], NULL, 'Số thứ tự của five là fifth.'),
  (0, 'Numbers, times, prices', 'fill', 'It is 10:45, a quarter _____ eleven.', ARRAY['to', 'before', 'of', 'till', 'until'], NULL, 'Kém mười lăm phút là a quarter to.'),
  (0, 'Numbers, times, prices', 'fill', 'She took a ten-_____ (minute) break.', ARRAY['minute'], NULL, 'Trong cụm có gạch ngang không thêm s.'),
  (0, 'Numbers, times, prices', 'write', 'Cuộc họp kéo dài hai tiếng.
(the meeting / last / two / hour)', ARRAY['The meeting lasts two hours.', 'The meeting lasts for two hours.'], NULL, 'The meeting đi với lasts, two đi với hours.'),
  (0, 'Numbers, times, prices', 'write', 'Vé giá mười lăm đô la.
(the ticket / cost / fifteen / dollar)', ARRAY['The ticket costs fifteen dollars.', 'The ticket costs 15 dollars.', 'The ticket costs $15.'], NULL, 'The ticket đi với costs, fifteen đi với dollars.'),
  (0, 'Numbers, times, prices', 'write', 'Cửa hàng ở tầng ba.
(the store / be / on / three / floor)', ARRAY['The store is on the third floor.', 'The store is on the 3rd floor.'], NULL, 'Tầng dùng số thứ tự third và có the.'),
  (0, 'Numbers, times, prices', 'write', 'Tất cả giày được giảm 20 phần trăm.
(all shoes / be / 20 percent / off)', ARRAY['All shoes are 20 percent off.', 'All shoes are 20% off.'], NULL, 'Shoes số nhiều dùng are, off đứng sau phần trăm.'),
  (0, 'People, office, shopping', 'choice', 'Keep your _____ if you want to return the item.', ARRAY['receipt', 'recipe', 'reception', 'deadline'], 1, 'Muốn trả hàng phải giữ hóa đơn. Recipe là công thức nấu ăn.'),
  (0, 'People, office, shopping', 'choice', 'We need to _____ the deadline on Friday.', ARRAY['arrive', 'meet', 'make up', 'borrow'], 2, 'Kịp hạn chót là meet the deadline.'),
  (0, 'People, office, shopping', 'choice', 'That shirt is out of _____ right now.', ARRAY['store', 'order form', 'stock', 'sale price'], 3, 'Out of stock là hết hàng.'),
  (0, 'People, office, shopping', 'choice', 'Please fill _____ this form at the front desk.', ARRAY['on', 'up', 'off', 'out'], 4, 'Điền đơn là fill out a form.'),
  (0, 'People, office, shopping', 'choice', 'My _____ and I share an office.', ARRAY['receipt', 'coworker', 'copier', 'refund'], 2, 'Người dùng chung phòng làm việc là đồng nghiệp.'),
  (0, 'People, office, shopping', 'fill', 'I would like to _____ an appointment with Dr. Lee.', ARRAY['make', 'schedule', 'book', 'arrange'], NULL, 'Đặt hẹn là make an appointment.'),
  (0, 'People, office, shopping', 'fill', 'The machine was broken, so the store gave me a full _____ (trả lại tiền).', ARRAY['refund'], NULL, 'Hoàn tiền là refund.'),
  (0, 'People, office, shopping', 'fill', 'Could you _____ (cho mượn) me your umbrella?', ARRAY['lend', 'loan'], NULL, 'Cho người khác mượn là lend.'),
  (0, 'People, office, shopping', 'fill', 'Is this jacket in _____ (còn hàng)?', ARRAY['stock'], NULL, 'Còn hàng là in stock.'),
  (0, 'People, office, shopping', 'fill', 'Let''s _____ a short break.', ARRAY['take', 'have'], NULL, 'Nghỉ giải lao là take a break.'),
  (0, 'People, office, shopping', 'write', 'Tôi muốn đặt một đơn hàng.
(I / would like to / place / order)', ARRAY['I would like to place an order.', 'I''d like to place an order.'], NULL, 'Đặt hàng là place an order.'),
  (0, 'People, office, shopping', 'write', 'Bạn có thể trả bằng thẻ tín dụng.
(you / can / pay / credit card)', ARRAY['You can pay by credit card.', 'You can pay with a credit card.'], NULL, 'Trả bằng thẻ là pay by credit card.'),
  (0, 'People, office, shopping', 'write', 'Sếp của tôi đang họp.
(my manager / be / in / meeting)', ARRAY['My manager is in a meeting.'], NULL, 'Đang họp là in a meeting.'),
  (0, 'People, office, shopping', 'write', 'Máy in bị hỏng.
(the printer / be / broken)', ARRAY['The printer is broken.'], NULL, 'Broken là tính từ, đứng sau is.'),
  (0, 'Be and other verbs', 'fill', 'She does not _____ (drive) to work.', ARRAY['drive'], NULL, 'Sau does not, động từ giữ nguyên.'),
  (0, 'Be and other verbs', 'fill', 'They _____ not sign the form yesterday.', ARRAY['did'], NULL, 'Quá khứ, động từ sign giữ nguyên: did not.'),
  (0, 'Be and other verbs', 'fill', 'You are the new assistant, _____ you?', ARRAY['aren''t', 'are not'], NULL, 'Câu chính có are, câu hỏi đuôi đổi thành aren''t.'),
  (0, 'Be and other verbs', 'fill', 'I don''t drink coffee, and she doesn''t, _____.', ARRAY['either'], NULL, 'Câu phủ định dùng either.'),
  (0, 'Be and other verbs', 'write', 'Anh ấy không làm việc vào Chủ nhật.
(he / not / work / on Sundays)', ARRAY['He does not work on Sundays.', 'He does not work on Sunday.'], NULL, 'He đi với does not, work giữ nguyên.'),
  (0, 'Be and other verbs', 'write', 'Họ đã không trả lời email.
(they / not / answer / the email)', ARRAY['They did not answer the email.'], NULL, 'Quá khứ phủ định: did not + nguyên mẫu.'),
  (0, 'Be and other verbs', 'write', 'Cô ấy không phải là quản lý.
(she / not / be / the manager)', ARRAY['She is not the manager.'], NULL, 'Be tự làm từ phụ, chỉ thêm not.'),
  (0, 'Can, must, should', 'fill', 'Employees must _____ (wear) a badge.', ARRAY['wear'], NULL, 'Sau must là nguyên mẫu.'),
  (0, 'Can, must, should', 'fill', 'She _____ to work late yesterday. (phải)', ARRAY['had'], NULL, 'Quá khứ của have to là had to.'),
  (0, 'Can, must, should', 'fill', 'You _____ not be late again, or you will lose your job. (nên, had ...)', ARRAY['had better'], NULL, 'Khuyên mạnh: had better not.'),
  (0, 'Can, must, should', 'fill', 'He used to _____ (live) in Hue.', ARRAY['live'], NULL, 'Used to + nguyên mẫu.'),
  (0, 'Can, must, should', 'write', 'Bạn nên nghỉ ngơi.
(you / should / rest)', ARRAY['You should rest.'], NULL, 'Should + nguyên mẫu.'),
  (0, 'Can, must, should', 'write', 'Tôi có thể dùng điện thoại của bạn không?
(can / I / use / your phone)', ARRAY['Can I use your phone?'], NULL, 'Đưa can lên trước chủ ngữ.'),
  (0, 'Can, must, should', 'write', 'Khách phải ký tên ở đây.
(visitors / must / sign / here)', ARRAY['Visitors must sign here.'], NULL, 'Must + nguyên mẫu, không có to.'),
  (3, 'Nouns and their endings', 'fill', 'Thank you for your _____ (cooperate).', ARRAY['cooperation'], NULL, 'Sau your cần danh từ, đuôi -ion.'),
  (3, 'Nouns and their endings', 'fill', 'The _____ (develop) of the new product took a year.', ARRAY['development'], NULL, 'Giữa the và of là danh từ.'),
  (3, 'Nouns and their endings', 'fill', 'We are proud of our _____ (creative).', ARRAY['creativity'], NULL, 'Sau our cần danh từ, đuôi -ity.'),
  (3, 'Nouns and their endings', 'fill', 'The _____ (employ) signed her contract. (người làm thuê)', ARRAY['employee'], NULL, 'Người được thuê là employee.'),
  (3, 'Nouns and their endings', 'write', 'Chúng tôi cần sự cho phép của bạn.
(we / need / your / permit)', ARRAY['We need your permission.'], NULL, 'Danh từ của permit với nghĩa sự cho phép là permission.'),
  (3, 'Nouns and their endings', 'write', 'Anh ấy đã đưa ra một quyết định.
(he / make / a / decide)', ARRAY['He made a decision.'], NULL, 'Đưa ra quyết định: make a decision, quá khứ là made.'),
  (3, 'Nouns and their endings', 'write', 'Khách sạn có một lễ tân mới.
(the hotel / have / a new / reception)', ARRAY['The hotel has a new receptionist.'], NULL, 'Người làm ở quầy lễ tân là receptionist.'),
  (3, 'Adjectives, -ing and -ed', 'fill', 'The movie was so _____ (excite) that nobody left.', ARRAY['exciting'], NULL, 'Phim gây hứng thú: -ing.'),
  (3, 'Adjectives, -ing and -ed', 'fill', 'Customers were _____ (please) with the service.', ARRAY['pleased'], NULL, 'Khách cảm thấy hài lòng: -ed.'),
  (3, 'Adjectives, -ing and -ed', 'fill', 'Mr. Ito is a very _____ (success) designer.', ARRAY['successful'], NULL, 'Trước danh từ designer cần tính từ, đuôi -ful.'),
  (3, 'Adjectives, -ing and -ed', 'fill', 'Your ticket is _____ (value) for one month. (còn hiệu lực)', ARRAY['valid'], NULL, 'Còn hiệu lực là valid. Valuable là có giá trị.'),
  (3, 'Adjectives, -ing and -ed', 'write', 'Chúng tôi quan tâm đến công việc này.
(we / be / interest / in this job)', ARRAY['We are interested in this job.'], NULL, 'Người cảm thấy quan tâm: interested in.'),
  (3, 'Adjectives, -ing and -ed', 'write', 'Đó là một cuộc họp dài và mệt mỏi.
(it / be / a long and / tire / meeting)', ARRAY['It was a long and tiring meeting.', 'It is a long and tiring meeting.'], NULL, 'Cuộc họp gây mệt: tiring.'),
  (3, 'Adjectives, -ing and -ed', 'write', 'Cô ấy trông mệt.
(she / look / tire)', ARRAY['She looks tired.'], NULL, 'Sau look là tính từ, người cảm thấy mệt: tired.'),
  (3, 'Adverbs', 'fill', 'Please read the contract _____ (careful).', ARRAY['carefully'], NULL, 'Bổ nghĩa cho read, dùng trạng từ.'),
  (3, 'Adverbs', 'fill', 'Sales have risen _____ (steady) this year.', ARRAY['steadily'], NULL, 'Bổ nghĩa cho risen. Steady đổi y thành ily.'),
  (3, 'Adverbs', 'fill', 'The box is not strong _____ to hold these books. (đủ)', ARRAY['enough'], NULL, 'Enough đứng sau tính từ.'),
  (3, 'Adverbs', 'fill', 'She plays the piano very _____ (good).', ARRAY['well'], NULL, 'Trạng từ của good là well.'),
  (3, 'Adverbs', 'write', 'Cô ấy trả lời nhanh chóng.
(she / answer / quick)', ARRAY['She answered quickly.', 'She answers quickly.', 'She quickly answered.'], NULL, 'Bổ nghĩa cho động từ: quickly.'),
  (3, 'Adverbs', 'write', 'Trời lạnh đến nỗi chúng tôi ở trong nhà.
(it / be / so / cold / we / stay inside)', ARRAY['It was so cold that we stayed inside.', 'It was so cold we stayed inside.'], NULL, 'So + tính từ + that + kết quả.'),
  (3, 'Adverbs', 'write', 'Anh ấy làm việc rất chăm.
(he / work / very / hard)', ARRAY['He works very hard.'], NULL, 'Hard là trạng từ, không thêm -ly.'),
  (3, 'Verbs', 'fill', 'Please _____ (return) the key to the front desk.', ARRAY['return'], NULL, 'Câu ra lệnh dùng nguyên mẫu.'),
  (3, 'Verbs', 'fill', 'The new system will _____ (simple) our work. (làm cho đơn giản)', ARRAY['simplify'], NULL, 'Sau will là động từ: simplify.'),
  (3, 'Verbs', 'fill', 'He has already _____ (write) three letters.', ARRAY['written'], NULL, 'Sau has là quá khứ phân từ.'),
  (3, 'Verbs', 'fill', 'We need to _____ (wide) the road. (mở rộng)', ARRAY['widen'], NULL, 'Sau to là động từ: widen.'),
  (3, 'Verbs', 'write', 'Vui lòng tắt điện thoại của bạn.
(please / turn off / your phone)', ARRAY['Please turn off your phone.', 'Please turn your phone off.'], NULL, 'Sau please là nguyên mẫu.'),
  (3, 'Verbs', 'write', 'Tôi đã gửi thư rồi.
(I / have / already / send / the letter)', ARRAY['I have already sent the letter.', 'I have sent the letter already.'], NULL, 'Have + quá khứ phân từ, sent.'),
  (3, 'Verbs', 'write', 'Cô ấy sẽ gọi cho bạn ngày mai.
(she / will / call / you / tomorrow)', ARRAY['She will call you tomorrow.', 'Tomorrow she will call you.'], NULL, 'Will + nguyên mẫu.'),
  (3, 'Count and noncount nouns', 'fill', 'How _____ money do we have left?', ARRAY['much'], NULL, 'Money không đếm được.'),
  (3, 'Count and noncount nouns', 'fill', 'We bought two new _____ of furniture. (món)', ARRAY['pieces'], NULL, 'Đếm furniture bằng piece, có two nên thêm s.'),
  (3, 'Count and noncount nouns', 'fill', 'Only a _____ people came, so we have many empty seats. (một vài)', ARRAY['few'], NULL, 'People đếm được: a few.'),
  (3, 'Count and noncount nouns', 'fill', 'Too _____ emails arrived this morning. (nhiều)', ARRAY['many'], NULL, 'Emails đếm được.'),
  (3, 'Count and noncount nouns', 'write', 'Tôi cần thêm thông tin.
(I / need / more / information)', ARRAY['I need more information.'], NULL, 'Information không thêm s.'),
  (3, 'Count and noncount nouns', 'write', 'Chúng tôi không có nhiều thời gian.
(we / not / have / much / time)', ARRAY['We do not have much time.'], NULL, 'Time không đếm được nên dùng much.'),
  (3, 'Count and noncount nouns', 'write', 'Anh ấy cho tôi một lời khuyên.
(he / give / me / piece / advice)', ARRAY['He gave me a piece of advice.'], NULL, 'Đếm advice bằng a piece of.'),
  (3, 'I, my, me', 'fill', 'Ms. Tran left _____ umbrella in the taxi. (của cô ấy)', ARRAY['her'], NULL, 'Trước danh từ umbrella dùng her.'),
  (3, 'I, my, me', 'fill', 'Please send the files to _____ (we).', ARRAY['us'], NULL, 'Sau giới từ to dùng us.'),
  (3, 'I, my, me', 'fill', 'Mr. Cole and _____ (I) will visit the factory.', ARRAY['I'], NULL, 'Làm chủ ngữ của will visit.'),
  (3, 'I, my, me', 'fill', 'The bank is closing two of _____ (it) branches.', ARRAY['its'], NULL, 'Của ngân hàng: its.'),
  (3, 'I, my, me', 'write', 'Họ đã bán ngôi nhà của họ.
(they / sell / they / house)', ARRAY['They sold their house.'], NULL, 'Trước house dùng their.'),
  (3, 'I, my, me', 'write', 'Vui lòng gọi cho anh ấy.
(please / call / he)', ARRAY['Please call him.'], NULL, 'Sau động từ call dùng him.'),
  (3, 'I, my, me', 'write', 'Sếp của chúng tôi thích ý tưởng của cô ấy.
(we / boss / like / she / idea)', ARRAY['Our boss likes her idea.', 'Our boss liked her idea.'], NULL, 'Trước danh từ dùng our và her.'),
  (3, 'Mine and myself', 'fill', 'This seat is mine, and that one is _____ (you).', ARRAY['yours'], NULL, 'Không có danh từ phía sau: yours.'),
  (3, 'Mine and myself', 'fill', 'Ms. Han fixed the printer _____ (she). (tự tay)', ARRAY['herself'], NULL, 'Nhấn mạnh cô ấy tự làm.'),
  (3, 'Mine and myself', 'fill', 'The workers introduced _____ (they) to the visitors.', ARRAY['themselves'], NULL, 'Người làm và người nhận là một: themselves.'),
  (3, 'Mine and myself', 'fill', 'I made this cake all by _____ (I).', ARRAY['myself'], NULL, 'By myself là một mình.'),
  (3, 'Mine and myself', 'write', 'Cái túi này là của tôi.
(this bag / be / I)', ARRAY['This bag is mine.'], NULL, 'Không có danh từ phía sau: mine.'),
  (3, 'Mine and myself', 'write', 'Anh ấy sống một mình.
(he / live / by / he)', ARRAY['He lives by himself.'], NULL, 'By himself là một mình.'),
  (3, 'Mine and myself', 'write', 'Chúng tôi đã tự làm trang web.
(we / make / the website / we)', ARRAY['We made the website ourselves.', 'We made the website by ourselves.', 'We ourselves made the website.'], NULL, 'Tự tay làm: ourselves.'),
  (3, 'Each, every, most, few', 'fill', 'Every _____ (employee) has a locker.', ARRAY['employee'], NULL, 'Sau every là số ít.'),
  (3, 'Each, every, most, few', 'fill', 'Almost _____ of the seats are taken. (tất cả)', ARRAY['all'], NULL, 'Almost all of the.'),
  (3, 'Each, every, most, few', 'fill', 'One of my sisters is a nurse. The _____ is a teacher. (tôi có hai chị em)', ARRAY['other'], NULL, 'Người còn lại: the other.'),
  (3, 'Each, every, most, few', 'fill', 'Do you have _____ questions for me? (some hay any)', ARRAY['any'], NULL, 'Câu hỏi thường dùng any.'),
  (3, 'Each, every, most, few', 'write', 'Mỗi phòng có một cửa sổ.
(each / room / have / a window)', ARRAY['Each room has a window.'], NULL, 'Each đi với số ít, dùng has.'),
  (3, 'Each, every, most, few', 'write', 'Hầu hết khách hàng trả bằng thẻ.
(most / customer / pay / by card)', ARRAY['Most customers pay by card.'], NULL, 'Most + danh từ số nhiều, không có of.'),
  (3, 'Each, every, most, few', 'write', 'Tôi muốn một ly cà phê nữa.
(I / would like / another / cup of coffee)', ARRAY['I would like another cup of coffee.', 'I''d like another cup of coffee.'], NULL, 'Another + danh từ số ít.'),
  (3, 'Present simple and continuous', 'fill', 'Mr. Diaz usually _____ (leave) the office at six.', ARRAY['leaves'], NULL, 'Usually là thói quen, he nên thêm s.'),
  (3, 'Present simple and continuous', 'fill', 'The technicians _____ (repair) the elevator right now.', ARRAY['are repairing'], NULL, 'Right now: are + -ing.'),
  (3, 'Present simple and continuous', 'fill', 'We _____ (need) more chairs today.', ARRAY['need'], NULL, 'Need không dùng dạng -ing.'),
  (3, 'Present simple and continuous', 'fill', 'The flight _____ (depart) at 7:40 tomorrow morning. (lịch bay)', ARRAY['departs'], NULL, 'Lịch trình dùng hiện tại đơn.'),
  (3, 'Present simple and continuous', 'write', 'Cô ấy đang nói chuyện điện thoại.
(she / talk / on the phone / now)', ARRAY['She is talking on the phone now.', 'She is talking on the phone.', 'She is now talking on the phone.', 'Now she is talking on the phone.'], NULL, 'Đang xảy ra: is + -ing.'),
  (3, 'Present simple and continuous', 'write', 'Tôi thường đi bộ đến chỗ làm.
(I / usually / walk / to work)', ARRAY['I usually walk to work.', 'Usually I walk to work.'], NULL, 'Thói quen dùng hiện tại đơn, usually đứng trước động từ.'),
  (3, 'Present simple and continuous', 'write', 'Họ có muốn cà phê không?
(they / want / coffee)', ARRAY['Do they want coffee?'], NULL, 'Want dùng hiện tại đơn, câu hỏi mượn do.'),
  (3, 'Past simple, present perfect', 'fill', 'We _____ (hire) ten people last month.', ARRAY['hired'], NULL, 'Last month: quá khứ đơn.'),
  (3, 'Past simple, present perfect', 'fill', 'Prices _____ (rise) since January.', ARRAY['have risen', 'have been rising'], NULL, 'Since: have + phân từ, rise có phân từ là risen.'),
  (3, 'Past simple, present perfect', 'fill', 'He _____ (drive) home when the rain started.', ARRAY['was driving'], NULL, 'Việc đang diễn ra bị chen ngang.'),
  (3, 'Past simple, present perfect', 'fill', 'Ms. Vo _____ (work) for this company for five years. She still works here.', ARRAY['has worked', 'has been working'], NULL, 'Còn tiếp tới bây giờ: has + phân từ.'),
  (3, 'Past simple, present perfect', 'write', 'Chúng tôi đã gặp nhau tuần trước.
(we / meet / last week)', ARRAY['We met last week.', 'Last week we met.'], NULL, 'Last week: quá khứ đơn, meet thành met.'),
  (3, 'Past simple, present perfect', 'write', 'Tôi chưa bao giờ đến Nhật Bản.
(I / never / be / to Japan)', ARRAY['I have never been to Japan.'], NULL, 'Kinh nghiệm tới bây giờ: have never been.'),
  (3, 'Past simple, present perfect', 'write', 'Cô ấy đã gửi báo cáo hôm qua.
(she / send / the report / yesterday)', ARRAY['She sent the report yesterday.', 'Yesterday she sent the report.'], NULL, 'Yesterday: quá khứ đơn, sent.'),
  (3, 'Will, and time clauses', 'fill', 'I will email you as soon as I _____ (get) the results.', ARRAY['get', 'have gotten', 'have got'], NULL, 'Sau as soon as dùng hiện tại.'),
  (3, 'Will, and time clauses', 'fill', 'The store _____ (open) again next Monday. (will)', ARRAY['will open'], NULL, 'Next Monday: will + nguyên mẫu.'),
  (3, 'Will, and time clauses', 'fill', 'Do not leave before the manager _____ (come) back.', ARRAY['comes'], NULL, 'Sau before dùng hiện tại, thêm s.'),
  (3, 'Will, and time clauses', 'fill', 'By next June, he will _____ (work) here for ten years.', ARRAY['have worked', 'have been working'], NULL, 'By + tương lai: will have + phân từ.'),
  (3, 'Will, and time clauses', 'write', 'Tôi sẽ gọi cho bạn khi tôi về nhà.
(I / will / call / you / when / I / get home)', ARRAY['I will call you when I get home.', 'When I get home, I will call you.'], NULL, 'Sau when dùng hiện tại.'),
  (3, 'Will, and time clauses', 'write', 'Chúng tôi sẽ đợi cho đến khi cô ấy đến.
(we / will / wait / until / she / arrive)', ARRAY['We will wait until she arrives.'], NULL, 'Sau until dùng hiện tại, thêm s.'),
  (3, 'Will, and time clauses', 'write', 'Cửa hàng sẽ đóng cửa ngày mai.
(the store / will / be / closed / tomorrow)', ARRAY['The store will be closed tomorrow.', 'Tomorrow the store will be closed.'], NULL, 'Will + be.'),
  (3, 'Since, ago, already', 'fill', 'The package arrived three days _____.', ARRAY['ago'], NULL, 'Arrived là quá khứ: three days ago.'),
  (3, 'Since, ago, already', 'fill', 'They have been married _____ 2015.', ARRAY['since'], NULL, '2015 là một mốc.'),
  (3, 'Since, ago, already', 'fill', 'Has the mail come _____? (chưa)', ARRAY['yet', 'already'], NULL, 'Cuối câu hỏi dùng yet.'),
  (3, 'Since, ago, already', 'fill', 'I have known her _____ a long time.', ARRAY['for'], NULL, 'A long time là một khoảng.'),
  (3, 'Since, ago, already', 'write', 'Tôi đã làm việc ở đây được hai năm.
(I / work / here / two years)', ARRAY['I have worked here for two years.', 'I have been working here for two years.'], NULL, 'Khoảng thời gian tới bây giờ: have worked + for.'),
  (3, 'Since, ago, already', 'write', 'Anh ấy đã rời đi một giờ trước.
(he / leave / one hour)', ARRAY['He left one hour ago.', 'He left an hour ago.'], NULL, 'Ago đi với quá khứ đơn.'),
  (3, 'Since, ago, already', 'write', 'Họ vẫn chưa trả lời.
(they / not / reply / yet)', ARRAY['They have not replied yet.', 'They have not yet replied.'], NULL, 'Not yet đi với have + phân từ.'),
  (3, 'Find the real subject', 'fill', 'The cost of these repairs _____ (be) very high now.', ARRAY['is'], NULL, 'Chủ ngữ là the cost.'),
  (3, 'Find the real subject', 'fill', 'The boxes in the hall _____ (belong) to Ms. Kay.', ARRAY['belong'], NULL, 'Chủ ngữ là the boxes.'),
  (3, 'Find the real subject', 'fill', 'Anyone who _____ (want) a ticket should call today.', ARRAY['wants'], NULL, 'Anyone là số ít.'),
  (3, 'Find the real subject', 'fill', 'There _____ (be) several reasons for the delay.', ARRAY['are', 'were'], NULL, 'Several reasons là số nhiều.'),
  (3, 'Find the real subject', 'write', 'Danh sách khách ở trên bàn.
(the list / of guests / be / on the desk)', ARRAY['The list of guests is on the desk.'], NULL, 'Chủ ngữ là the list.'),
  (3, 'Find the real subject', 'write', 'Những người làm việc ở đây rất thân thiện.
(the people / who / work / here / be / very friendly)', ARRAY['The people who work here are very friendly.'], NULL, 'People là số nhiều: work và are.'),
  (3, 'Find the real subject', 'write', 'Một trong các máy in bị hỏng.
(one / of the printers / be / broken)', ARRAY['One of the printers is broken.'], NULL, 'Chủ ngữ là one.'),
  (3, 'Tricky subjects', 'fill', 'Making good products _____ (take) time.', ARRAY['takes'], NULL, 'Chủ ngữ là making: số ít.'),
  (3, 'Tricky subjects', 'fill', 'Neither the driver nor the passengers _____ (be) hurt yesterday.', ARRAY['were'], NULL, 'Động từ theo danh từ gần nhất: passengers, quá khứ.'),
  (3, 'Tricky subjects', 'fill', 'Half of the money _____ (be) already spent.', ARRAY['is', 'was'], NULL, 'Theo danh từ sau of: money.'),
  (3, 'Tricky subjects', 'fill', 'A number of customers _____ (have) complained.', ARRAY['have'], NULL, 'A number of là số nhiều.'),
  (3, 'Tricky subjects', 'write', 'Hai mươi đô la là đủ.
(twenty dollars / be / enough)', ARRAY['Twenty dollars is enough.'], NULL, 'Một khoản tiền coi là một.'),
  (3, 'Tricky subjects', 'write', 'Học tiếng Anh cần thời gian.
(learn / English / take / time)', ARRAY['Learning English takes time.'], NULL, 'Động từ thêm -ing làm chủ ngữ, số ít.'),
  (3, 'Tricky subjects', 'write', 'Hầu hết công việc đã xong.
(most / of the work / be / finished)', ARRAY['Most of the work is finished.'], NULL, 'Theo danh từ sau of: work.'),
  (3, 'See the passive', 'fill', 'This bridge was _____ (build) in 1950.', ARRAY['built'], NULL, 'Phân từ của build là built.'),
  (3, 'See the passive', 'fill', 'Visitors are _____ (ask) to sign in.', ARRAY['asked'], NULL, 'Khách được yêu cầu: are asked to.'),
  (3, 'See the passive', 'fill', 'The prize was given _____ the president himself.', ARRAY['by'], NULL, 'Người thực hiện đứng sau by.'),
  (3, 'See the passive', 'fill', 'Smoking is not _____ (allow) here.', ARRAY['allowed'], NULL, 'Bị động: is not allowed.'),
  (3, 'See the passive', 'write', 'Bức thư đã được viết bởi cô Lee.
(the letter / be / write / by Ms. Lee)', ARRAY['The letter was written by Ms. Lee.'], NULL, 'Was + written + by.'),
  (3, 'See the passive', 'write', 'Tiếng Anh được nói ở đây.
(English / be / speak / here)', ARRAY['English is spoken here.'], NULL, 'Is + spoken.'),
  (3, 'See the passive', 'write', 'Cửa đã bị khóa.
(the door / be / lock)', ARRAY['The door was locked.', 'The door is locked.'], NULL, 'Be + locked.'),
  (3, 'Passive in each tense', 'fill', 'The results will _____ (announce) tomorrow.', ARRAY['be announced'], NULL, 'Kết quả được công bố: will be + phân từ.'),
  (3, 'Passive in each tense', 'fill', 'The road is _____ (repair) right now.', ARRAY['being repaired'], NULL, 'Đang được sửa: is being + phân từ.'),
  (3, 'Passive in each tense', 'fill', 'All the tickets have _____ (sell).', ARRAY['been sold'], NULL, 'Đã được bán: have been + phân từ.'),
  (3, 'Passive in each tense', 'fill', 'Payments must _____ (make) by Friday.', ARRAY['be made'], NULL, 'Must be + phân từ.'),
  (3, 'Passive in each tense', 'write', 'Đơn hàng của bạn đã được gửi.
(your order / have / be / ship)', ARRAY['Your order has been shipped.'], NULL, 'Has been + phân từ.'),
  (3, 'Passive in each tense', 'write', 'Cuộc họp sẽ được tổ chức vào thứ Hai.
(the meeting / will / be / hold / on Monday)', ARRAY['The meeting will be held on Monday.'], NULL, 'Will be + held.'),
  (3, 'Passive in each tense', 'write', 'Tòa nhà đang được sơn.
(the building / be / paint / now)', ARRAY['The building is being painted now.', 'The building is being painted.', 'The building is now being painted.'], NULL, 'Is being + phân từ.'),
  (3, 'Look for the object', 'fill', 'The guests _____ (arrive) at noon yesterday.', ARRAY['arrived'], NULL, 'Arrive không có bị động.'),
  (3, 'Look for the object', 'fill', 'He _____ (offer) a better job last week, and he took it.', ARRAY['was offered'], NULL, 'Anh ấy được mời: was offered.'),
  (3, 'Look for the object', 'fill', 'The company _____ (open) two new stores last year.', ARRAY['opened'], NULL, 'Có tân ngữ two new stores: chủ động.'),
  (3, 'Look for the object', 'fill', 'The keys _____ (find) under the desk this morning.', ARRAY['were found'], NULL, 'Không có tân ngữ, chìa khóa được tìm thấy.'),
  (3, 'Look for the object', 'write', 'Tai nạn đã xảy ra vào ban đêm.
(the accident / happen / at night)', ARRAY['The accident happened at night.'], NULL, 'Happen luôn chủ động.'),
  (3, 'Look for the object', 'write', 'Cô ấy đã được trao một giải thưởng.
(she / be / give / an award)', ARRAY['She was given an award.'], NULL, 'Give bị động vẫn còn danh từ phía sau.'),
  (3, 'Look for the object', 'write', 'Họ đã giao hàng hôm qua.
(they / deliver / the goods / yesterday)', ARRAY['They delivered the goods yesterday.', 'Yesterday they delivered the goods.'], NULL, 'Có tân ngữ the goods: chủ động.'),
  (3, 'Verbs with to', 'fill', 'We hope _____ (see) you again soon.', ARRAY['to see'], NULL, 'Hope + to.'),
  (3, 'Verbs with to', 'fill', 'She agreed _____ (help) us with the move.', ARRAY['to help'], NULL, 'Agree + to.'),
  (3, 'Verbs with to', 'fill', 'He decided not _____ (buy) the house.', ARRAY['to buy'], NULL, 'Phủ định: not to + nguyên mẫu.'),
  (3, 'Verbs with to', 'fill', 'I went to the bank _____ (open) an account.', ARRAY['to open', 'in order to open'], NULL, 'Mục đích: to + nguyên mẫu.'),
  (3, 'Verbs with to', 'write', 'Chúng tôi dự định mở một cửa hàng mới.
(we / plan / open / a new store)', ARRAY['We plan to open a new store.', 'We are planning to open a new store.'], NULL, 'Plan + to.'),
  (3, 'Verbs with to', 'write', 'Anh ấy muốn học tiếng Anh.
(he / want / learn / English)', ARRAY['He wants to learn English.'], NULL, 'Want + to, he thêm s.'),
  (3, 'Verbs with to', 'write', 'Tôi không biết cách dùng cái máy này.
(I / not / know / how / use / this machine)', ARRAY['I do not know how to use this machine.'], NULL, 'How + to + nguyên mẫu.'),
  (3, 'Verbs with -ing', 'fill', 'Would you mind _____ (close) the window?', ARRAY['closing'], NULL, 'Mind + -ing.'),
  (3, 'Verbs with -ing', 'fill', 'We are considering _____ (hire) another driver.', ARRAY['hiring'], NULL, 'Consider + -ing.'),
  (3, 'Verbs with -ing', 'fill', 'Thank you for _____ (come) today.', ARRAY['coming'], NULL, 'Sau giới từ for là -ing.'),
  (3, 'Verbs with -ing', 'fill', 'Remember _____ (lock) the door when you leave. (nhớ phải làm)', ARRAY['to lock'], NULL, 'Remember to: nhớ phải làm. Remember -ing: nhớ đã làm.'),
  (3, 'Verbs with -ing', 'write', 'Cô ấy thích nấu ăn.
(she / enjoy / cook)', ARRAY['She enjoys cooking.'], NULL, 'Enjoy + -ing.'),
  (3, 'Verbs with -ing', 'write', 'Tôi mong được gặp bạn.
(I / look forward to / meet / you)', ARRAY['I look forward to meeting you.', 'I am looking forward to meeting you.'], NULL, 'Look forward to + -ing.'),
  (3, 'Verbs with -ing', 'write', 'Họ đã hoàn thành việc sơn tường.
(they / finish / paint / the wall)', ARRAY['They finished painting the wall.'], NULL, 'Finish + -ing.'),
  (3, 'Ask someone to do it', 'fill', 'My boss asked me _____ (work) on Saturday.', ARRAY['to work'], NULL, 'Ask + người + to.'),
  (3, 'Ask someone to do it', 'fill', 'Please let me _____ (know) the time.', ARRAY['know'], NULL, 'Let + người + nguyên mẫu.'),
  (3, 'Ask someone to do it', 'fill', 'We had the roof _____ (fix) last month.', ARRAY['fixed'], NULL, 'Have + vật + quá khứ phân từ.'),
  (3, 'Ask someone to do it', 'fill', 'The guard did not allow us _____ (enter).', ARRAY['to enter'], NULL, 'Allow + người + to.'),
  (3, 'Ask someone to do it', 'write', 'Cô ấy nhắc tôi gọi cho khách hàng.
(she / remind / me / call / the client)', ARRAY['She reminded me to call the client.', 'She reminds me to call the client.'], NULL, 'Remind + người + to.'),
  (3, 'Ask someone to do it', 'write', 'Hãy để tôi giúp bạn.
(let / me / help / you)', ARRAY['Let me help you.'], NULL, 'Let + người + nguyên mẫu.'),
  (3, 'Ask someone to do it', 'write', 'Tôi đã mang xe đi sửa.
(I / have / my car / repair)', ARRAY['I had my car repaired.'], NULL, 'Have + vật + quá khứ phân từ.'),
  (3, 'Because or because of', 'fill', 'The flight was late because _____ the storm.', ARRAY['of'], NULL, 'Phía sau là cụm danh từ.'),
  (3, 'Because or because of', 'fill', '_____ the shop is small, it is always busy. (mặc dù)', ARRAY['Although', 'Though', 'Even though'], NULL, 'Phía sau có chủ ngữ và động từ.'),
  (3, 'Because or because of', 'fill', 'We went out _____ the cold weather. (mặc dù)', ARRAY['despite', 'in spite of'], NULL, 'Phía sau là cụm danh từ.'),
  (3, 'Because or because of', 'fill', 'He stayed home because he _____ (be) sick yesterday.', ARRAY['was'], NULL, 'Sau because là một câu đủ, quá khứ.'),
  (3, 'Because or because of', 'write', 'Trận đấu bị hủy vì mưa.
(the game / be / cancel / because of / the rain)', ARRAY['The game was canceled because of the rain.', 'Because of the rain, the game was canceled.', 'The game was cancelled because of the rain.'], NULL, 'Because of + cụm danh từ.'),
  (3, 'Because or because of', 'write', 'Tôi về nhà vì tôi mệt.
(I / go / home / because / I / be / tired)', ARRAY['I went home because I was tired.', 'Because I was tired, I went home.'], NULL, 'Because + chủ ngữ + động từ.'),
  (3, 'Because or because of', 'write', 'Mặc dù giá cao, chúng tôi đã mua nó.
(although / the price / be / high / we / buy / it)', ARRAY['Although the price was high, we bought it.', 'We bought it although the price was high.'], NULL, 'Although + câu đủ, không thêm but.'),
  (3, 'By, until, for, since, during', 'fill', 'Please return the books _____ Friday. (trễ nhất là)', ARRAY['by', 'before'], NULL, 'Hạn chót: by.'),
  (3, 'By, until, for, since, during', 'fill', 'The museum stays open _____ nine tonight.', ARRAY['until', 'till'], NULL, 'Mở liên tục tới chín giờ.'),
  (3, 'By, until, for, since, during', 'fill', 'Phones must be off _____ the show.', ARRAY['during', 'throughout'], NULL, 'The show là danh từ.'),
  (3, 'By, until, for, since, during', 'fill', 'It rained _____ three hours.', ARRAY['for'], NULL, 'Một khoảng thời gian.'),
  (3, 'By, until, for, since, during', 'write', 'Vui lòng gửi báo cáo trước thứ Sáu.
(please / send / the report / by)', ARRAY['Please send the report by Friday.'], NULL, 'Hạn chót dùng by.'),
  (3, 'By, until, for, since, during', 'write', 'Cô ấy sẽ ở đây đến thứ Hai.
(she / will / stay / here / until)', ARRAY['She will stay here until Monday.'], NULL, 'Việc kéo dài dùng until.'),
  (3, 'By, until, for, since, during', 'write', 'Đừng nói chuyện trong giờ thi.
(not / talk / during / the test)', ARRAY['Do not talk during the test.'], NULL, 'Cấm: do not + nguyên mẫu, during + danh từ.'),
  (3, 'Both, either, neither', 'fill', 'The room is both clean _____ quiet.', ARRAY['and'], NULL, 'Both ... and.'),
  (3, 'Both, either, neither', 'fill', 'You can pay _____ by cash or by card.', ARRAY['either'], NULL, 'Either ... or.'),
  (3, 'Both, either, neither', 'fill', 'Neither the phone _____ the printer works.', ARRAY['nor'], NULL, 'Neither ... nor.'),
  (3, 'Both, either, neither', 'fill', 'She not only writes songs _____ also sings them.', ARRAY['but'], NULL, 'Not only ... but also.'),
  (3, 'Both, either, neither', 'write', 'Cả trà lẫn cà phê đều miễn phí.
(both / tea / coffee / be / free)', ARRAY['Both tea and coffee are free.'], NULL, 'Both ... and, động từ số nhiều.'),
  (3, 'Both, either, neither', 'write', 'Bạn có thể gọi điện hoặc gửi email cho chúng tôi.
(you / can / either / call / email / us)', ARRAY['You can either call or email us.'], NULL, 'Either ... or, hai bên đều là động từ.'),
  (3, 'Both, either, neither', 'write', 'Khách sạn không rẻ cũng không sạch.
(the hotel / be / neither / cheap / clean)', ARRAY['The hotel is neither cheap nor clean.', 'The hotel was neither cheap nor clean.'], NULL, 'Neither ... nor đã mang nghĩa phủ định.'),
  (3, 'However, therefore', 'fill', 'The hotel was full. _____, we stayed with friends. (vì vậy)', ARRAY['Therefore', 'As a result', 'So', 'Consequently', 'Thus'], NULL, 'Câu sau là kết quả.'),
  (3, 'However, therefore', 'fill', 'The phone is old. _____, it still works well. (tuy nhiên)', ARRAY['However', 'Nevertheless', 'Nonetheless', 'Still'], NULL, 'Hai câu trái nhau.'),
  (3, 'However, therefore', 'fill', 'Take a map. _____, you may get lost. (nếu không)', ARRAY['Otherwise'], NULL, 'Nếu không làm vậy thì.'),
  (3, 'However, therefore', 'fill', 'The gym has a pool. In _____, it has a café. (thêm vào đó)', ARRAY['addition'], NULL, 'In addition.'),
  (3, 'However, therefore', 'write', 'Cửa hàng nhỏ. Tuy nhiên, nó rất nổi tiếng.
(the store / be / small / however / it / be / very popular)', ARRAY['The store is small. However, it is very popular.'], NULL, 'However đứng đầu câu thứ hai.'),
  (3, 'However, therefore', 'write', 'Trời mưa, nên chúng tôi ở nhà.
(it / rain / so / we / stay / home)', ARRAY['It rained, so we stayed home.', 'It was raining, so we stayed home.', 'It rained, so we stayed at home.'], NULL, 'So nối kết quả.'),
  (3, 'However, therefore', 'write', 'Hãy nhanh lên. Nếu không, bạn sẽ bị trễ.
(hurry up / otherwise / you / will / be / late)', ARRAY['Hurry up. Otherwise, you will be late.'], NULL, 'Otherwise nghĩa là nếu không.'),
  (3, 'Who, which, that', 'fill', 'The person _____ answered the phone was very kind.', ARRAY['who', 'that'], NULL, 'Người, làm chủ ngữ của answered.'),
  (3, 'Who, which, that', 'fill', 'This is the machine _____ makes the boxes.', ARRAY['which', 'that'], NULL, 'Vật, làm chủ ngữ của makes.'),
  (3, 'Who, which, that', 'fill', 'Mr. Lam, _____ runs the hotel, will meet you.', ARRAY['who'], NULL, 'Người, sau dấu phẩy không dùng that.'),
  (3, 'Who, which, that', 'fill', 'The clients with _____ we met yesterday want a new plan.', ARRAY['whom'], NULL, 'Người, sau giới từ dùng whom.'),
  (3, 'Who, which, that', 'write', 'Người phụ nữ sống ở đây là bác sĩ.
(the woman / who / live / here / be / a doctor)', ARRAY['The woman who lives here is a doctor.', 'The woman that lives here is a doctor.'], NULL, 'Who thay cho the woman, nên live thêm s.'),
  (3, 'Who, which, that', 'write', 'Tôi thích cuốn sách mà bạn đã cho tôi.
(I / like / the book / that / you / give / me)', ARRAY['I like the book that you gave me.', 'I like the book you gave me.', 'I like the book which you gave me.'], NULL, 'That thay cho the book, không thêm it.'),
  (3, 'Who, which, that', 'write', 'Đây là chuyến tàu đi Huế.
(this / be / the train / that / go / to Hue)', ARRAY['This is the train that goes to Hue.', 'This is the train which goes to Hue.'], NULL, 'That thay cho the train nên dùng goes.'),
  (3, 'Whose, where, when', 'fill', 'I know a writer _____ books are read all over the world.', ARRAY['whose'], NULL, 'Sách của người viết đó.'),
  (3, 'Whose, where, when', 'fill', 'This is the office _____ I had my interview.', ARRAY['where'], NULL, 'Nơi chốn, phía sau là câu đủ.'),
  (3, 'Whose, where, when', 'fill', 'Monday is the day _____ we clean the store.', ARRAY['when', 'that'], NULL, 'Thời gian, phía sau là câu đủ.'),
  (3, 'Whose, where, when', 'fill', 'She works for a company _____ sells tea.', ARRAY['which', 'that'], NULL, 'Phía sau thiếu chủ ngữ.'),
  (3, 'Whose, where, when', 'write', 'Đây là nhà hàng nơi chúng tôi gặp nhau.
(this / be / the restaurant / where / we / meet)', ARRAY['This is the restaurant where we met.', 'This is the restaurant where we meet.'], NULL, 'Where + câu đủ.'),
  (3, 'Whose, where, when', 'write', 'Tôi có một người bạn mà cha cô ấy là phi công.
(I / have / a friend / whose / father / be / a pilot)', ARRAY['I have a friend whose father is a pilot.'], NULL, 'Whose + danh từ father.'),
  (3, 'Whose, where, when', 'write', 'Bạn có nhớ ngày chúng ta bắt đầu không?
(you / remember / the day / when / we / start)', ARRAY['Do you remember the day when we started?', 'Do you remember the day we started?'], NULL, 'When + câu đủ.'),
  (3, 'Shorter with -ing and -ed', 'fill', 'The woman _____ (wear) a red hat is our guide.', ARRAY['wearing'], NULL, 'Người tự làm: -ing.'),
  (3, 'Shorter with -ing and -ed', 'fill', 'The photos _____ (take) by Ms. Do are beautiful.', ARRAY['taken'], NULL, 'Ảnh được chụp: taken.'),
  (3, 'Shorter with -ing and -ed', 'fill', 'Anyone _____ (want) a ticket should wait here.', ARRAY['wanting'], NULL, 'Người tự muốn: -ing.'),
  (3, 'Shorter with -ing and -ed', 'fill', 'The road _____ (lead) to the lake is closed.', ARRAY['leading'], NULL, 'Con đường dẫn tới: -ing.'),
  (3, 'Shorter with -ing and -ed', 'write', 'Người đàn ông đang đứng ở cửa là sếp của tôi.
(the man / stand / at the door / be / my boss)', ARRAY['The man standing at the door is my boss.', 'The man who is standing at the door is my boss.'], NULL, 'Rút gọn: standing.'),
  (3, 'Shorter with -ing and -ed', 'write', 'Những chiếc xe được làm ở Đức thì đắt.
(cars / make / in Germany / be / expensive)', ARRAY['Cars made in Germany are expensive.', 'The cars made in Germany are expensive.'], NULL, 'Xe được làm ra: made.'),
  (3, 'Shorter with -ing and -ed', 'write', 'Bức thư gửi hôm qua đã bị mất.
(the letter / send / yesterday / be / lost)', ARRAY['The letter sent yesterday was lost.', 'The letter sent yesterday is lost.'], NULL, 'Thư được gửi: sent.'),
  (3, 'If, types 1 and 2', 'fill', 'If you _____ (need) help, call this number.', ARRAY['need'], NULL, 'Có thể xảy ra: hiện tại đơn.'),
  (3, 'If, types 1 and 2', 'fill', 'If she were here, she _____ (know) what to do.', ARRAY['would know'], NULL, 'Tưởng tượng: would + nguyên mẫu.'),
  (3, 'If, types 1 and 2', 'fill', 'The store will refund your money if you _____ (have) a receipt.', ARRAY['have'], NULL, 'Sau if dùng hiện tại.'),
  (3, 'If, types 1 and 2', 'fill', 'If we had left earlier, we would have _____ (arrive) on time.', ARRAY['arrived'], NULL, 'Trái với quá khứ: would have + phân từ.'),
  (3, 'If, types 1 and 2', 'write', 'Nếu trời mưa, chúng tôi sẽ ở nhà.
(if / it / rain / we / will / stay / home)', ARRAY['If it rains, we will stay home.', 'We will stay home if it rains.', 'If it rains, we will stay at home.'], NULL, 'If + hiện tại, will + nguyên mẫu.'),
  (3, 'If, types 1 and 2', 'write', 'Nếu tôi có tiền, tôi sẽ mua nó. (nhưng tôi không có)
(if / I / have / money / I / would / buy / it)', ARRAY['If I had money, I would buy it.', 'I would buy it if I had money.'], NULL, 'Tưởng tượng: had, would buy.'),
  (3, 'If, types 1 and 2', 'write', 'Bạn không thể vào trừ khi bạn có vé.
(you / can / not / enter / unless / you / have / a ticket)', ARRAY['You cannot enter unless you have a ticket.', 'Unless you have a ticket, you cannot enter.'], NULL, 'Unless đã là phủ định.'),
  (3, 'If sentences without if', 'fill', 'Should you _____ (have) any problems, please contact us.', ARRAY['have'], NULL, 'Sau should là nguyên mẫu.'),
  (3, 'If sentences without if', 'fill', '_____ we known about the sale, we would have waited.', ARRAY['Had'], NULL, 'Bỏ if: Had + chủ ngữ + phân từ.'),
  (3, 'If sentences without if', 'fill', '_____ I you, I would take the job.', ARRAY['Were'], NULL, 'If I were you, bỏ if: Were I you.'),
  (3, 'If sentences without if', 'fill', 'Had he _____ (take) the train, he would have arrived on time.', ARRAY['taken'], NULL, 'Had + phân từ.'),
  (3, 'If sentences without if', 'write', 'Nếu bạn cần giúp đỡ, vui lòng gọi cho chúng tôi.
(should / you / need / help / please / call / us)', ARRAY['Should you need help, please call us.', 'Please call us should you need help.'], NULL, 'Should + chủ ngữ + nguyên mẫu.'),
  (3, 'If sentences without if', 'write', 'Nếu tôi đã biết, tôi đã đến rồi.
(had / I / know / I / would / have / come)', ARRAY['Had I known, I would have come.', 'I would have come had I known.'], NULL, 'Had + chủ ngữ + phân từ.'),
  (3, 'If sentences without if', 'write', 'Nếu tôi là bạn, tôi sẽ đợi.
(were / I / you / I / would / wait)', ARRAY['Were I you, I would wait.', 'I would wait were I you.'], NULL, 'Were + chủ ngữ.'),
  (3, 'Suggest that he go', 'fill', 'The doctor recommended that Mr. Bui _____ (rest) for a week.', ARRAY['rest', 'should rest'], NULL, 'Recommend that + nguyên mẫu.'),
  (3, 'Suggest that he go', 'fill', 'It is essential that every guest _____ (be) registered.', ARRAY['be', 'should be'], NULL, 'It is essential that + nguyên mẫu.'),
  (3, 'Suggest that he go', 'fill', 'The manager insisted that she _____ (not be) late again.', ARRAY['not be', 'should not be'], NULL, 'Phủ định: not + nguyên mẫu.'),
  (3, 'Suggest that he go', 'fill', 'We require that each visitor _____ (wear) a badge.', ARRAY['wear', 'should wear'], NULL, 'Require that + nguyên mẫu.'),
  (3, 'Suggest that he go', 'write', 'Tôi đề nghị anh ấy gọi cho khách hàng.
(I / suggest / that / he / call / the client)', ARRAY['I suggest that he call the client.', 'I suggest he call the client.', 'I suggest that he should call the client.', 'I suggested that he call the client.'], NULL, 'Suggest that + nguyên mẫu, không thêm s.'),
  (3, 'Suggest that he go', 'write', 'Điều quan trọng là cô ấy phải đúng giờ.
(it / be / important / that / she / be / on time)', ARRAY['It is important that she be on time.', 'It is important that she should be on time.'], NULL, 'It is important that + be.'),
  (3, 'Suggest that he go', 'write', 'Họ yêu cầu cuộc họp được dời lại.
(they / ask / that / the meeting / be / move)', ARRAY['They asked that the meeting be moved.', 'They ask that the meeting be moved.'], NULL, 'Bị động: be moved.'),
  (3, 'Adjective + preposition', 'fill', 'Our team is responsible _____ customer service.', ARRAY['for'], NULL, 'Responsible for.'),
  (3, 'Adjective + preposition', 'fill', 'This model is similar _____ the old one.', ARRAY['to'], NULL, 'Similar to.'),
  (3, 'Adjective + preposition', 'fill', 'Are you familiar _____ this software?', ARRAY['with'], NULL, 'Familiar with.'),
  (3, 'Adjective + preposition', 'fill', 'She is capable of _____ (lead) a large team.', ARRAY['leading'], NULL, 'Sau giới từ of là -ing.'),
  (3, 'Adjective + preposition', 'write', 'Cô ấy giỏi tiếng Anh.
(she / be / good / English)', ARRAY['She is good at English.'], NULL, 'Good at.'),
  (3, 'Adjective + preposition', 'write', 'Tôi chịu trách nhiệm về báo cáo.
(I / be / responsible / the report)', ARRAY['I am responsible for the report.'], NULL, 'Responsible for.'),
  (3, 'Adjective + preposition', 'write', 'Chúng tôi hài lòng với kết quả.
(we / be / satisfied / the results)', ARRAY['We are satisfied with the results.', 'We were satisfied with the results.'], NULL, 'Satisfied with.'),
  (3, 'Verb or noun + preposition', 'fill', 'Many people applied _____ the position.', ARRAY['for'], NULL, 'Xin việc: apply for.'),
  (3, 'Verb or noun + preposition', 'fill', 'Our success depends _____ our staff.', ARRAY['on', 'upon'], NULL, 'Depend on.'),
  (3, 'Verb or noun + preposition', 'fill', 'There was an increase _____ sales last year.', ARRAY['in'], NULL, 'Increase in.'),
  (3, 'Verb or noun + preposition', 'fill', 'Please reply _____ this email by noon.', ARRAY['to'], NULL, 'Reply to.'),
  (3, 'Verb or noun + preposition', 'write', 'Anh ấy xin lỗi vì đến muộn.
(he / apologize / be / late)', ARRAY['He apologized for being late.', 'He apologizes for being late.'], NULL, 'Apologize for + -ing.'),
  (3, 'Verb or noun + preposition', 'write', 'Chúng tôi đang đợi xe buýt.
(we / wait / the bus)', ARRAY['We are waiting for the bus.'], NULL, 'Wait for.'),
  (3, 'Verb or noun + preposition', 'write', 'Cô ấy đã tham gia cuộc thi.
(she / take part / the contest)', ARRAY['She took part in the contest.'], NULL, 'Take part in.'),
  (3, 'Compare things', 'fill', 'This printer is _____ (fast) than the old one.', ARRAY['faster'], NULL, 'Có than: so sánh hơn.'),
  (3, 'Compare things', 'fill', 'It is the _____ (good) restaurant in town.', ARRAY['best'], NULL, 'Có the và in town: so sánh nhất.'),
  (3, 'Compare things', 'fill', 'Our new office is not as _____ (large) as the old one.', ARRAY['large'], NULL, 'Giữa as ... as giữ nguyên.'),
  (3, 'Compare things', 'fill', 'Taking the train is much _____ (easy) than driving.', ARRAY['easier'], NULL, 'Có than. Much nhấn mạnh so sánh hơn.'),
  (3, 'Compare things', 'write', 'Khách sạn này rẻ hơn khách sạn kia.
(this hotel / be / cheap / than / that one)', ARRAY['This hotel is cheaper than that one.'], NULL, 'Cheap thêm -er.'),
  (3, 'Compare things', 'write', 'Đây là phòng lớn nhất.
(this / be / the / large / room)', ARRAY['This is the largest room.'], NULL, 'The + -est.'),
  (3, 'Compare things', 'write', 'Anh ấy bận như tôi.
(he / be / as / busy / as / I)', ARRAY['He is as busy as I am.', 'He is as busy as me.', 'He is as busy as I.'], NULL, 'As + từ gốc + as.'),
  (3, 'Start with -ing or -ed', 'fill', '_____ (feel) tired, he went to bed early.', ARRAY['Feeling'], NULL, 'Anh ấy tự cảm thấy: -ing.'),
  (3, 'Start with -ing or -ed', 'fill', '_____ (build) in 1890, the bridge is still in use.', ARRAY['Built'], NULL, 'Cây cầu được xây: built.'),
  (3, 'Start with -ing or -ed', 'fill', 'Not _____ (know) the way, we asked a driver.', ARRAY['knowing'], NULL, 'Chúng tôi không biết: not + -ing.'),
  (3, 'Start with -ing or -ed', 'fill', 'Having _____ (sign) the contract, they shook hands.', ARRAY['signed'], NULL, 'Having + phân từ.'),
  (3, 'Start with -ing or -ed', 'write', 'Cảm thấy mệt, cô ấy về nhà.
(feel / tired / she / go / home)', ARRAY['Feeling tired, she went home.'], NULL, 'Cô ấy tự cảm thấy: feeling.'),
  (3, 'Start with -ing or -ed', 'write', 'Nằm gần biển, khách sạn rất nổi tiếng.
(locate / near the beach / the hotel / be / very popular)', ARRAY['Located near the beach, the hotel is very popular.'], NULL, 'Khách sạn được đặt: located.'),
  (3, 'Start with -ing or -ed', 'write', 'Sau khi đã ăn xong, họ rời đi.
(having / eat / they / leave)', ARRAY['Having eaten, they left.'], NULL, 'Having + phân từ.'),
  (3, 'That, whether, what', 'fill', 'I don''t know _____ or not the store is open.', ARRAY['whether'], NULL, 'Đi với or not.'),
  (3, 'That, whether, what', 'fill', 'Please tell me _____ you need. (cái gì)', ARRAY['what'], NULL, 'Need còn thiếu tân ngữ.'),
  (3, 'That, whether, what', 'fill', 'The report shows _____ sales are growing.', ARRAY['that'], NULL, 'Điều chắc chắn, phía sau là câu đủ.'),
  (3, 'That, whether, what', 'fill', 'Do you know _____ the meeting starts? At two.', ARRAY['when', 'what time'], NULL, 'Hỏi thời gian.'),
  (3, 'That, whether, what', 'write', 'Tôi không biết cô ấy sống ở đâu.
(I / not / know / where / she / live)', ARRAY['I do not know where she lives.'], NULL, 'Chủ ngữ đứng trước động từ, không có does.'),
  (3, 'That, whether, what', 'write', 'Hãy cho tôi biết bạn muốn gì.
(tell / me / what / you / want)', ARRAY['Tell me what you want.'], NULL, 'What + phần còn thiếu.'),
  (3, 'That, whether, what', 'write', 'Tôi nghĩ rằng anh ấy đúng.
(I / think / that / he / be / right)', ARRAY['I think that he is right.', 'I think he is right.'], NULL, 'That + câu đủ.'),
  (3, 'When using, while waiting', 'fill', 'Be careful when _____ (open) the box.', ARRAY['opening'], NULL, 'Không có chủ ngữ, tự làm: -ing.'),
  (3, 'When using, while waiting', 'fill', 'Before _____ (leave) the office, please turn off the lights.', ARRAY['leaving'], NULL, 'Before + -ing.'),
  (3, 'When using, while waiting', 'fill', 'The show will begin as _____ (plan).', ARRAY['planned'], NULL, 'As planned: như đã định.'),
  (3, 'When using, while waiting', 'fill', 'Once _____ (sign), the contract cannot be changed.', ARRAY['signed'], NULL, 'Hợp đồng được ký: signed.'),
  (3, 'When using, while waiting', 'write', 'Tôi nghe nhạc trong khi chờ xe buýt.
(I / listen to music / while / wait for / the bus)', ARRAY['I listen to music while waiting for the bus.', 'I listened to music while waiting for the bus.', 'While waiting for the bus, I listen to music.', 'I listen to music while I wait for the bus.'], NULL, 'While + -ing.'),
  (3, 'When using, while waiting', 'write', 'Rửa tay trước khi ăn.
(wash / your hands / before / eat)', ARRAY['Wash your hands before eating.', 'Wash your hands before you eat.'], NULL, 'Before + -ing.'),
  (3, 'When using, while waiting', 'write', 'Cuộc họp đã bắt đầu như dự kiến.
(the meeting / start / as / schedule)', ARRAY['The meeting started as scheduled.'], NULL, 'As scheduled.'),
  (6, 'Words that are close', 'fill', 'Could you _____ me the way to the station? (nói cho biết)', ARRAY['tell', 'show'], NULL, 'Tell + người + điều gì.'),
  (6, 'Words that are close', 'fill', 'All staff can come _____ (accept hay except) Mr. Vu.', ARRAY['except'], NULL, 'Trừ ông Vu: except.'),
  (6, 'Words that are close', 'fill', 'The bus _____ (fare hay fee) went up again.', ARRAY['fare'], NULL, 'Tiền đi xe là fare.'),
  (6, 'Words that are close', 'fill', 'Send your form to the _____ (personal hay personnel) office.', ARRAY['personnel'], NULL, 'Phòng nhân sự: personnel.'),
  (6, 'Words that are close', 'write', 'Cô ấy nói với tôi sự thật.
(she / tell / me / the truth)', ARRAY['She told me the truth.', 'She tells me the truth.'], NULL, 'Tell + người.'),
  (6, 'Words that are close', 'write', 'Họ đã tăng giá.
(they / raise / the price)', ARRAY['They raised the price.'], NULL, 'Có tân ngữ nên dùng raise.'),
  (6, 'Words that are close', 'write', 'Tôi có thể mượn bút của bạn không?
(can / I / borrow / your pen)', ARRAY['Can I borrow your pen?'], NULL, 'Mượn về là borrow.')
), added AS (
  INSERT INTO questions (part_id, lesson_id, kind, prompt, accepted, explanation, source, visibility, status)
  SELECT parts.id, lessons.id, kind, prompt, CASE WHEN kind = 'choice' THEN '{}' ELSE words END, explanation, 'LuckySwan', 'public', 'reviewed'
  FROM data JOIN lessons USING (stage, title) JOIN parts ON parts.certificate_id = lessons.certificate_id AND parts.name = 'Part 5'
  RETURNING id, lesson_id, prompt, kind
)
INSERT INTO options (question_id, label, content, is_correct)
SELECT added.id, chr(64 + place::int), content, place = answer
FROM added JOIN lessons ON lessons.id = lesson_id JOIN data USING (stage, title, prompt), unnest(words) WITH ORDINALITY AS each (content, place)
WHERE added.kind = 'choice';
