-- The lessons about sounds and words. All texts and questions here are written for LuckySwan. The questions with sound are in storage/books/sounds.
UPDATE lessons SET body = data.body::jsonb FROM (VALUES
  (4, 'Long and short vowels', $${
    "intro": "Tiếng Việt không phân biệt nguyên âm dài và ngắn, nên ship và sheep nghe rất giống nhau. Trong TOEIC, nhầm một âm là hiểu sang từ khác.",
    "cards": [
      {
        "word": "/ɪ/ và /iː/",
        "note": "/ɪ/ ngắn, miệng thả lỏng; /iː/ dài, miệng kéo ngang như cười",
        "examples": [
          "**ship**, **sheep**",
          "**fill**, **feel**"
        ]
      },
      {
        "word": "/ʊ/ và /uː/",
        "note": "/ʊ/ ngắn, môi hơi tròn; /uː/ dài, môi chu ra",
        "examples": [
          "**full**, **fool**",
          "**pull**, **pool**"
        ]
      },
      {
        "word": "/æ/ và /e/",
        "note": "/æ/ mở miệng rộng, giữa a và e; /e/ mở vừa",
        "examples": [
          "**bad**, **bed**",
          "**sat**, **set**"
        ]
      },
      {
        "word": "/ʌ/ và /ɑː/",
        "note": "/ʌ/ ngắn như ơ-ă; /ɑː/ dài, mở rộng miệng",
        "examples": [
          "**cup**, **cop**",
          "**luck**, **lock**"
        ]
      }
    ],
    "details": [
      {
        "title": "Chữ viết giúp bạn đoán",
        "text": "Nhìn chữ thường đoán được âm.",
        "examples": [
          "**ee**, **ea** thường là /iː/: m**ee**t, s**ea**t",
          "**i** giữa hai phụ âm thường là /ɪ/: s**i**t, f**i**ll",
          "**oo** có thể là /uː/ (f**oo**d) hoặc /ʊ/ (b**oo**k)"
        ]
      },
      {
        "title": "Cách luyện",
        "text": "Bấm nghe cặp từ, đọc theo ba lần, đặt tay lên cằm để thấy miệng mở khác nhau.",
        "examples": [
          "**live** here, **leave** here"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "đọc leave giống live",
        "right": "leave /liːv/, live /lɪv/",
        "why": "Leave dài, live ngắn. “I live here” và “I leave here” khác hẳn nghĩa."
      },
      {
        "wrong": "đọc bad giống bed",
        "right": "bad /bæd/, bed /bed/",
        "why": "Bad mở miệng rộng hơn hẳn."
      }
    ],
    "tip": "Nghe độ dài trước. Âm kéo dài và căng là /iː/ hoặc /uː/, âm ngắn và lỏng là /ɪ/ hoặc /ʊ/."
  }$$),
  (4, 'Double vowels', $${
    "intro": "Nguyên âm đôi bắt đầu ở một âm rồi trượt sang âm khác. Người Việt hay đọc cụt thành một âm, nên lúc nghe cũng dễ lẫn.",
    "cards": [
      {
        "word": "/eɪ/",
        "note": "như ây, trượt từ e sang i",
        "examples": [
          "**late**, **pay**, **train**"
        ]
      },
      {
        "word": "/aɪ/",
        "note": "như ai",
        "examples": [
          "**light**, **buy**, **time**"
        ]
      },
      {
        "word": "/oʊ/",
        "note": "như ơ-u, môi tròn dần",
        "examples": [
          "**boat**, **phone**, **show**"
        ]
      },
      {
        "word": "/aʊ/",
        "note": "như ao, au",
        "examples": [
          "**now**, **house**, **down**"
        ]
      },
      {
        "word": "/ɔɪ/",
        "note": "như oi",
        "examples": [
          "**boy**, **join**, **noise**"
        ]
      }
    ],
    "details": [
      {
        "title": "Các cặp dễ lẫn",
        "text": "Một bên trượt, một bên không.",
        "examples": [
          "**late** và **let**",
          "**coat** và **caught**",
          "**pain** và **pen**"
        ]
      },
      {
        "title": "Chữ e câm ở cuối",
        "text": "Có e câm thì nguyên âm phía trước thường đọc đúng tên chữ cái.",
        "examples": [
          "pl**a**ne, t**i**me, ph**o**ne"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "đọc phone thành “phôn”",
        "right": "/foʊn/",
        "why": "Âm o phải trượt sang u."
      },
      {
        "wrong": "đọc late thành “lết”",
        "right": "/leɪt/",
        "why": "“Lết” là let."
      }
    ],
    "tip": "Để ý miệng người nói có “trượt” không. Late có trượt, let thì không."
  }$$),
  (4, 'Hard consonants', $${
    "intro": "Một số phụ âm tiếng Anh không có trong tiếng Việt. Bạn cần nghe ra chúng trước, rồi đọc theo.",
    "cards": [
      {
        "word": "/θ/ và /ð/",
        "note": "lưỡi đặt giữa hai hàm răng rồi thổi hơi; /ð/ có rung cổ",
        "examples": [
          "**think**, **three**",
          "**this**, **they**"
        ]
      },
      {
        "word": "/ʃ/ và /s/",
        "note": "/ʃ/ chu môi, như “suỵt”; /s/ môi kéo ngang",
        "examples": [
          "**she**, **show**",
          "**see**, **so**"
        ]
      },
      {
        "word": "/tʃ/ và /dʒ/",
        "note": "/tʃ/ bật hơi mạnh như “ch”; /dʒ/ giống vậy nhưng rung cổ",
        "examples": [
          "**choose**, **lunch**",
          "**job**, **manager**"
        ]
      },
      {
        "word": "/z/",
        "note": "như s nhưng rung cổ, tiếng vo ve của ong",
        "examples": [
          "**zero**, **busy**, **prize**"
        ]
      },
      {
        "word": "/v/ và /w/",
        "note": "/v/ răng chạm môi dưới; /w/ môi tròn, răng không chạm",
        "examples": [
          "**vest**, **west**"
        ]
      }
    ],
    "details": [
      {
        "title": "Chữ s không phải lúc nào cũng là /s/",
        "text": "Giữa hai nguyên âm, s thường đọc /z/.",
        "examples": [
          "bu**s**y, vi**s**it, rea**s**on"
        ]
      },
      {
        "title": "Chữ ch có ba cách đọc",
        "text": "Đa số là /tʃ/, vài từ là /k/ hoặc /ʃ/.",
        "examples": [
          "**ch**eck, lun**ch**",
          "s**ch**edule, me**ch**anic (/k/)",
          "ma**ch**ine, bro**ch**ure (/ʃ/)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "đọc think thành “thinh” hoặc “tink”",
        "right": "/θɪŋk/",
        "why": "Lưỡi phải ló ra giữa hai hàm răng."
      },
      {
        "wrong": "đọc she giống see",
        "right": "she /ʃiː/, see /siː/",
        "why": "She chu môi."
      }
    ],
    "tip": "Đặt tay lên cổ: /z/, /v/, /ð/, /dʒ/ làm cổ rung. /s/, /f/, /θ/, /tʃ/ thì không."
  }$$),
  (4, 'Last sounds: s, t, d, k', $${
    "intro": "Tiếng Việt không bật âm cuối, nên người Việt hay bỏ mất chúng. Tiếng Anh thì âm cuối cho biết số nhiều, thì quá khứ và cả nghĩa của từ.",
    "cards": [
      {
        "word": "âm cuối đổi nghĩa",
        "note": "nghe đến hết từ",
        "examples": [
          "**why**, **white**, **wife**, **wine**"
        ]
      },
      {
        "word": "s cuối: /s/",
        "note": "sau âm không rung p, t, k, f",
        "examples": [
          "cup**s**, minute**s**, desk**s**"
        ]
      },
      {
        "word": "s cuối: /z/",
        "note": "sau nguyên âm và âm rung",
        "examples": [
          "day**s**, job**s**, car**s**"
        ]
      },
      {
        "word": "es: /ɪz/",
        "note": "sau s, z, sh, ch, ge: thêm một tiếng",
        "examples": [
          "box**es**, meeting ro**oms** và pag**es**"
        ]
      },
      {
        "word": "ed cuối",
        "note": "/t/, /d/, hoặc /ɪd/ sau t và d",
        "examples": [
          "work**ed** /t/",
          "call**ed** /d/",
          "want**ed** /ɪd/"
        ]
      }
    ],
    "details": [
      {
        "title": "ed đọc ba cách",
        "text": "Nhìn âm cuối của động từ gốc.",
        "examples": [
          "sau p, k, s, sh, ch, f: /t/, như fini**shed**",
          "sau t, d: thêm một tiếng /ɪd/, như nee**ded**",
          "còn lại: /d/, như open**ed**"
        ]
      },
      {
        "title": "Nguyên âm dài hơn trước âm rung",
        "text": "Đây là cách người bản xứ phân biệt khi âm cuối quá nhẹ.",
        "examples": [
          "**bad** dài hơn **bat**",
          "**ride** dài hơn **write**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "đọc worked thành “work-ít”",
        "right": "/wɜːrkt/, một tiếng",
        "why": "Chỉ sau t và d mới thêm tiếng /ɪd/."
      },
      {
        "wrong": "đọc price, prize, pride giống nhau",
        "right": "nghe đến âm cuối",
        "why": "Ba từ chỉ khác nhau ở âm cuối."
      }
    ],
    "tip": "Gặp lựa chọn chỉ khác nhau ở s hoặc ed, hãy nghe cả từ đi sau: hai âm này hay nối sang từ đó."
  }$$),
  (4, 'Sounds you mix up', $${
    "intro": "Part 1 và Part 2 rất hay bẫy bằng từ nghe giống nhau. Bạn nghe walk, đáp án sai có work. Bài này gom các cặp TOEIC hay dùng.",
    "cards": [
      {
        "word": "walk và work",
        "note": "walk /wɔːk/, work /wɜːrk/ có r cong lưỡi",
        "examples": [
          "They **walk** to **work**."
        ]
      },
      {
        "word": "copy và coffee",
        "note": "copy /p/ bật môi, coffee /f/ răng chạm môi",
        "examples": [
          "Make a **copy**, then have a **coffee**."
        ]
      },
      {
        "word": "l và r",
        "note": "/l/ lưỡi chạm nướu trên, /r/ lưỡi cong và không chạm",
        "examples": [
          "**light**, **right**",
          "**collect**, **correct**"
        ]
      },
      {
        "word": "số ten và teen",
        "note": "teen nhấn mạnh ở cuối, ty nhấn ở đầu",
        "examples": [
          "thir**teen**, **thir**ty"
        ]
      },
      {
        "word": "can và can't",
        "note": "can nói lướt /kən/, can't rõ và dài /kænt/",
        "examples": [
          "I **can** go. I **can't** go."
        ]
      }
    ],
    "details": [
      {
        "title": "Các cặp hay ra thi",
        "text": "Đọc to từng cặp.",
        "examples": [
          "**file**, **pile**",
          "**lunch**, **launch**",
          "**price**, **prize**",
          "**train**, **rain**",
          "**glasses**, **grass**",
          "**fair**, **fire**"
        ]
      },
      {
        "title": "Đồng âm: cùng âm, khác chữ",
        "text": "Phải nhờ ngữ cảnh.",
        "examples": [
          "**meet**, **meat**",
          "**weak**, **week**",
          "**write**, **right**",
          "**their**, **there**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Nghe “fifteen” ghi 50",
        "right": "fifteen là 15",
        "why": "teen nhấn ở cuối và kéo dài, ty ngắn và nhấn ở đầu."
      },
      {
        "wrong": "Nghe “I can go” tưởng là can't",
        "right": "can đọc lướt",
        "why": "Nếu can nghe rõ và mạnh thì thường là can't."
      }
    ],
    "tip": "Nghe thấy một từ y hệt hoặc na ná từ trong câu hỏi thì cẩn thận: ở Part 2, đó thường là câu sai."
  }$$),
  (4, 'Word stress', $${
    "intro": "Mỗi từ tiếng Anh dài có một phần đọc to, cao và dài hơn: đó là trọng âm. Nhấn sai chỗ, người nghe có thể không nhận ra từ. Biết trọng âm cũng giúp bạn nghe ra từ.",
    "cards": [
      {
        "word": "danh từ, tính từ hai phần",
        "note": "thường nhấn phần đầu",
        "examples": [
          "**OF**fice, **HAP**py, **MAR**ket"
        ]
      },
      {
        "word": "động từ hai phần",
        "note": "thường nhấn phần sau",
        "examples": [
          "re**CEIVE**, at**TEND**, de**CIDE**"
        ]
      },
      {
        "word": "đuôi tion, sion, ic, ity, ical",
        "note": "nhấn ngay trước đuôi",
        "examples": [
          "infor**MA**tion, eco**NOM**ic, a**BIL**ity"
        ]
      },
      {
        "word": "đuôi ee, eer",
        "note": "nhấn vào chính đuôi",
        "examples": [
          "employ**EE**, engi**NEER**"
        ]
      },
      {
        "word": "từ ghép",
        "note": "danh từ ghép nhấn từ đầu",
        "examples": [
          "**AIR**port, **BOOK**store"
        ]
      }
    ],
    "details": [
      {
        "title": "Một chữ, hai cách nhấn",
        "text": "Danh từ nhấn đầu, động từ nhấn sau.",
        "examples": [
          "the **RE**cord (hồ sơ), to re**CORD** (ghi lại)",
          "a **PRE**sent (món quà), to pre**SENT** (trình bày)",
          "an **IN**crease, to in**CREASE**"
        ]
      },
      {
        "title": "Cùng gốc nhưng trọng âm chạy",
        "text": "Học từ mới thì học luôn chỗ nhấn.",
        "examples": [
          "**PHO**tograph, pho**TO**grapher, photo**GRAPH**ic"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "OF-fi-cial",
        "right": "of-FI-cial",
        "why": "Đuôi cial nhấn ngay trước nó."
      },
      {
        "wrong": "DE-ve-lop",
        "right": "de-VE-lop",
        "why": "Develop nhấn phần thứ hai."
      }
    ],
    "tip": "Tìm phần nghe to và dài nhất. Các phần còn lại thường nghe rất nhẹ, giống âm ơ."
  }$$),
  (4, 'Sentence stress', $${
    "intro": "Người bản xứ không đọc đều mọi từ. Từ mang ý chính được nhấn, từ ngữ pháp thì lướt. Chỉ nghe các từ được nhấn, bạn đã hiểu phần lớn câu.",
    "cards": [
      {
        "word": "từ được nhấn",
        "note": "danh từ, động từ chính, tính từ, trạng từ, từ để hỏi",
        "examples": [
          "The **SHIP**ment ar**RIVED** **YES**terday."
        ]
      },
      {
        "word": "từ nói lướt",
        "note": "a, the, of, to, and, is, are, can, have, he, him",
        "examples": [
          "a **CUP** of **TEA**"
        ]
      },
      {
        "word": "từ phủ định",
        "note": "luôn được nhấn",
        "examples": [
          "I did**N'T** see it.",
          "**NO**, there are **NONE**."
        ]
      },
      {
        "word": "nhấn để sửa ý",
        "note": "nhấn vào chỗ muốn sửa",
        "examples": [
          "Not **MON**day. **TUES**day."
        ]
      }
    ],
    "details": [
      {
        "title": "Nhịp của câu",
        "text": "Khoảng cách giữa hai chỗ nhấn gần bằng nhau, nên từ ở giữa bị nói nhanh lên.",
        "examples": [
          "**DOGS** eat **BONES**.",
          "The **DOGS** will have **EAT**en the **BONES**."
        ]
      },
      {
        "title": "Nhấn đổi thì ý đổi",
        "text": "Nghe từ nào mạnh nhất để biết người nói muốn gì.",
        "examples": [
          "**I** ordered two. (tôi, không phải ai khác)",
          "I ordered **TWO**. (hai, không phải ba)"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "cố nghe rõ the, of, to",
        "right": "bỏ qua chúng",
        "why": "Chúng nhẹ có chủ ý và ít khi quyết định đáp án."
      },
      {
        "wrong": "đọc mọi từ mạnh như nhau",
        "right": "nhấn từ mang ý chính",
        "why": "Đọc đều làm câu khó nghe."
      }
    ],
    "tip": "Đừng cố nghe từng từ. Bắt các từ to và rõ, rồi ghép lại thành ý."
  }$$),
  (4, 'Linked sounds', $${
    "intro": "Khi nói nhanh, âm cuối của từ này dính vào từ sau. “Turn it on” nghe như một từ dài. Biết quy tắc nối thì bạn mới tách lại được.",
    "cards": [
      {
        "word": "phụ âm + nguyên âm",
        "note": "dính liền",
        "examples": [
          "turn**_o**ff, pick**_i**t**_u**p, an**_a**pple"
        ]
      },
      {
        "word": "hai âm giống nhau",
        "note": "chỉ đọc một lần, kéo dài",
        "examples": [
          "nex**t_t**ime, bi**g_g**roup"
        ]
      },
      {
        "word": "nguyên âm + nguyên âm",
        "note": "chen thêm /w/ hoặc /j/ nhẹ",
        "examples": [
          "go **out** nghe như go-wout",
          "I **am** nghe như I-yam"
        ]
      },
      {
        "word": "t, d + you",
        "note": "thành ch, j",
        "examples": [
          "did**_you** nghe như “di-jou”",
          "mee**t_you** nghe như “mee-chou”"
        ]
      }
    ],
    "details": [
      {
        "title": "Cụm nối gặp suốt ngày",
        "text": "Đọc liền từng cụm.",
        "examples": [
          "**fill it out**",
          "**check it in**",
          "**a cup of tea**",
          "**an hour ago**",
          "**look at it**"
        ]
      },
      {
        "title": "Gonna, wanna",
        "text": "Nói thân mật mới rút như vậy, viết thì không.",
        "examples": [
          "going to nghe như **gonna**",
          "want to nghe như **wanna**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "nghe “an ice” thành “a nice”",
        "right": "dựa vào nghĩa của câu",
        "why": "Hai cụm này đọc gần như giống nhau."
      },
      {
        "wrong": "ngắt sau mỗi từ khi đọc",
        "right": "đọc liền theo cụm",
        "why": "Đọc rời làm bạn không nhận ra câu nói nhanh."
      }
    ],
    "tip": "Nghe một từ lạ rất dài, hãy thử tách nó thành hai hoặc ba từ quen."
  }$$),
  (4, 'Weak and lost sounds', $${
    "intro": "Nhiều từ nhỏ và nhiều âm gần như biến mất khi nói nhanh. Chúng không biến mất thật, chỉ rất nhẹ. Bài này chỉ những chỗ hay “mất”.",
    "cards": [
      {
        "word": "từ nhỏ thành âm ơ",
        "note": "a, the, of, to, for, and, can, was",
        "examples": [
          "a cup **of** tea",
          "ready **to** go",
          "salt **and** pepper"
        ]
      },
      {
        "word": "t, d mất giữa các phụ âm",
        "note": "không bật ra",
        "examples": [
          "nex**t** week",
          "las**t** month",
          "san**d**wich"
        ]
      },
      {
        "word": "h của he, him, her mất",
        "note": "khi không đứng đầu câu",
        "examples": [
          "tell **h**im",
          "give **h**er"
        ]
      },
      {
        "word": "dạng rút gọn",
        "note": "'ll, 've, 'd, 's rất ngắn",
        "examples": [
          "I**'ll** call.",
          "They**'ve** left.",
          "He**'d** like tea."
        ]
      }
    ],
    "details": [
      {
        "title": "T giữa hai nguyên âm",
        "text": "Người Mỹ đọc giống d nhẹ. Người Anh giữ t hoặc nuốt nó.",
        "examples": [
          "wa**t**er",
          "mee**t**ing",
          "be**tt**er",
          "wri**t**er nghe như ri**d**er"
        ]
      },
      {
        "title": "'d có hai nghĩa",
        "text": "Nhìn từ sau nó.",
        "examples": [
          "He**'d** go = he **would** go",
          "He**'d** gone = he **had** gone"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "nghe “I'll” thành “I”",
        "right": "I'll /aɪl/ có l nhẹ ở cuối",
        "why": "Mất 'll thì câu tương lai thành hiện tại."
      },
      {
        "wrong": "nghe “next week” chờ âm t",
        "right": "/neks wiːk/",
        "why": "T giữa hai phụ âm thường không bật."
      }
    ],
    "tip": "Dùng ngữ pháp để bù âm bị mất. Nghe “they been here” thì chắc chắn là they've been."
  }$$),
  (5, 'Write what you hear', $${
    "intro": "Chép chính tả là cách tiến bộ nhanh nhất cho phần nghe. Nó chỉ cho bạn đúng chỗ tai đang bỏ sót: âm cuối, từ nhỏ, từ nối.",
    "cards": [
      {
        "word": "lần 1",
        "note": "nghe cả câu, chưa viết",
        "examples": [
          "Nắm ý chính."
        ]
      },
      {
        "word": "lần 2",
        "note": "viết những gì nghe được, chỗ trống để lại",
        "examples": [
          "The ___ **arrived** ___ **Monday**."
        ]
      },
      {
        "word": "lần 3",
        "note": "nghe riêng chỗ trống",
        "examples": [
          "The **order** arrived **on** Monday."
        ]
      },
      {
        "word": "lần 4",
        "note": "dùng ngữ pháp kiểm tra",
        "examples": [
          "số nhiều, thì, a hay the"
        ]
      }
    ],
    "details": [
      {
        "title": "Ba lỗi hay gặp",
        "text": "Tự soát sau khi viết.",
        "examples": [
          "thiếu **s**, **ed** ở cuối",
          "thiếu từ nhỏ: **a, the, to, of**",
          "viết đúng âm nhưng sai từ: **their**, **there**"
        ]
      },
      {
        "title": "Khi nào thì đủ",
        "text": "Viết đúng cả câu ở lần nghe thứ hai thì tăng lên câu dài hơn.",
        "examples": [
          "Ngày mới học: câu 4 đến 6 từ",
          "Sau đó: câu 8 đến 12 từ"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "dừng lại ngay ở từ đầu tiên không biết",
        "right": "bỏ trống và nghe tiếp",
        "why": "Dừng lại là mất cả phần sau."
      },
      {
        "wrong": "nhìn lời trước khi nghe",
        "right": "nghe ít nhất hai lần rồi mới xem",
        "why": "Xem trước thì mắt làm việc thay cho tai."
      }
    ],
    "tip": "Sai chỗ nào, nghe lại đúng chỗ đó ba lần rồi đọc theo. Đó mới là lúc bạn học được."
  }$$),
  (5, 'Say it after the speaker', $${
    "intro": "Nói theo (shadowing) là nghe một câu rồi lặp lại ngay, giống hệt giọng, nhịp và chỗ nối. Miệng nói được âm nào thì tai nghe ra âm đó.",
    "cards": [
      {
        "word": "bước 1",
        "note": "nghe và hiểu câu",
        "examples": [
          "Đọc lời nếu cần."
        ]
      },
      {
        "word": "bước 2",
        "note": "nghe từng câu, dừng, nhại lại",
        "examples": [
          "Bắt chước cả chỗ **nhấn** và chỗ **lướt**."
        ]
      },
      {
        "word": "bước 3",
        "note": "nói cùng lúc với người nói",
        "examples": [
          "Chậm hơn khoảng nửa giây."
        ]
      },
      {
        "word": "bước 4",
        "note": "ghi âm và so với bản gốc",
        "examples": [
          "Chỉ sửa **một** lỗi mỗi lần."
        ]
      }
    ],
    "details": [
      {
        "title": "Mỗi ngày bao nhiêu là đủ",
        "text": "Ít nhưng đều.",
        "examples": [
          "một đoạn 30 giây, lặp 5 lần",
          "giữ một đoạn 3 ngày rồi mới đổi"
        ]
      },
      {
        "title": "Chọn đoạn nào",
        "text": "Bạn phải hiểu gần hết, tốc độ vừa.",
        "examples": [
          "Part 1 và Part 2 khi mới bắt đầu",
          "Part 3 và Part 4 khi đã quen"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "đọc thầm trong đầu",
        "right": "nói thành tiếng",
        "why": "Cơ miệng phải tập thì mới nhanh."
      },
      {
        "wrong": "chọn đoạn quá khó",
        "right": "chọn đoạn hiểu trên 90%",
        "why": "Quá khó thì bạn chỉ nhại âm, không học được gì."
      }
    ],
    "tip": "Trong bài tập dưới đây: nghe câu, nói theo thành tiếng hai lần, rồi mới gõ từ còn thiếu."
  }$$),
  (5, 'Four accents', $${
    "intro": "Bài thi TOEIC có bốn giọng: Mỹ, Canada, Anh và Úc. Từ vẫn vậy, chỉ vài âm đổi. Biết trước những chỗ đổi thì bạn không còn bất ngờ.",
    "cards": [
      {
        "word": "Mỹ và Canada",
        "note": "đọc rõ r; t giữa hai nguyên âm thành d nhẹ",
        "examples": [
          "ca**r**, wo**r**ke**r**",
          "wa**t**er như wa-der"
        ]
      },
      {
        "word": "Anh",
        "note": "bỏ r cuối; a trong ask, bath đọc dài “a”",
        "examples": [
          "ca**r** như “ka”",
          "**a**sk, cl**a**ss"
        ]
      },
      {
        "word": "Úc",
        "note": "bỏ r như Anh; ây nghe gần ai",
        "examples": [
          "d**ay** hơi giống “dai”",
          "m**a**te"
        ]
      },
      {
        "word": "o ngắn",
        "note": "Mỹ đọc như a, Anh và Úc đọc như o",
        "examples": [
          "h**o**t, j**o**b, b**o**x"
        ]
      }
    ],
    "details": [
      {
        "title": "Từ đọc khác hẳn",
        "text": "Các từ này hay có trong bài thi.",
        "examples": [
          "**schedule**: Mỹ “ske-”, Anh “she-”",
          "**advertisement**: Mỹ nhấn phần ba, Anh nhấn phần hai",
          "**garage**: Mỹ nhấn cuối, Anh nhấn đầu",
          "**vitamin**: Mỹ “vai-”, Anh “vi-”"
        ]
      },
      {
        "title": "Can và can't",
        "text": "Giọng Anh dễ phân biệt hơn.",
        "examples": [
          "Mỹ: can /kən/, can't /kænt/",
          "Anh: can't /kɑːnt/, âm a dài"
        ]
      },
      {
        "title": "Từ dùng khác",
        "text": "Cùng một vật nhưng khác từ.",
        "examples": [
          "**elevator** (Mỹ), **lift** (Anh)",
          "**apartment**, **flat**",
          "**truck**, **lorry**",
          "**vacation**, **holiday**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "chỉ luyện giọng Mỹ",
        "right": "mỗi tuần nghe đủ bốn giọng",
        "why": "Trong bài thi, bốn giọng xuất hiện xen kẽ."
      },
      {
        "wrong": "nghe “today” giọng Úc thành “to die”",
        "right": "ây của giọng Úc gần giống ai",
        "why": "Dựa vào ngữ cảnh, đây là lỗi nghe kinh điển."
      }
    ],
    "tip": "Nghe vài từ đầu để nhận giọng. Nghe car không có r thì tiếp theo đừng chờ âm r nữa."
  }$$),
  (5, 'Words in phrases', $${
    "intro": "Từ tiếng Anh đi thành cụm cố định. Người ta nói make a decision chứ không nói do a decision. Học cả cụm thì vừa làm Part 5 nhanh, vừa nói đúng.",
    "cards": [
      {
        "word": "make",
        "note": "tạo ra",
        "examples": [
          "make a **decision**, a **reservation**, an **effort**, a **profit**"
        ]
      },
      {
        "word": "do",
        "note": "làm việc, hoạt động",
        "examples": [
          "do **business**, **research**, the **work**"
        ]
      },
      {
        "word": "take",
        "note": "dùng, lấy, tham gia",
        "examples": [
          "take a **break**, **notes**, **part in**, **place**"
        ]
      },
      {
        "word": "động từ + giới từ",
        "note": "giới từ cố định",
        "examples": [
          "apply **for**, depend **on**, consist **of**, result **in**"
        ]
      },
      {
        "word": "tính từ + giới từ",
        "note": "giới từ cố định",
        "examples": [
          "responsible **for**, interested **in**, familiar **with**"
        ]
      }
    ],
    "details": [
      {
        "title": "Cụm hay ra ở Part 5",
        "text": "Học 5 cụm mỗi ngày, đặt câu với từng cụm.",
        "examples": [
          "**meet** a deadline",
          "**conduct** a survey",
          "**place** an order",
          "**submit** a report",
          "**attend** a conference",
          "**fill** a position"
        ]
      },
      {
        "title": "Trạng từ đi với tính từ, động từ",
        "text": "Chúng cũng có cặp quen.",
        "examples": [
          "**highly** recommended",
          "**readily** available",
          "**conveniently** located",
          "increase **significantly**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "do a decision",
        "right": "make a decision",
        "why": "Decision đi với make."
      },
      {
        "wrong": "responsible of",
        "right": "responsible for",
        "why": "Responsible luôn đi với for."
      },
      {
        "wrong": "discuss about the plan",
        "right": "discuss the plan",
        "why": "Discuss không cần giới từ."
      }
    ],
    "tip": "Bốn lựa chọn cùng loại từ, nghĩa gần nhau: nhìn từ đứng ngay trước và sau chỗ trống, tìm cụm quen."
  }$$),
  (5, 'Word families', $${
    "intro": "Một gốc từ sinh ra cả họ: decide, decision, decisive, decisively. Biết một từ, bạn đoán được ba từ. Gần một phần ba Part 5 hỏi đúng chỗ này.",
    "cards": [
      {
        "word": "đuôi danh từ",
        "note": "tion, ment, ness, ity, ance",
        "examples": [
          "deci**sion**, agree**ment**, ill**ness**, abil**ity**"
        ]
      },
      {
        "word": "đuôi chỉ người",
        "note": "er, or, ist, ant, ee",
        "examples": [
          "manag**er**, special**ist**, applic**ant**, employ**ee**"
        ]
      },
      {
        "word": "đuôi tính từ",
        "note": "ful, ous, ive, al, able, ic",
        "examples": [
          "use**ful**, act**ive**, person**al**, reli**able**"
        ]
      },
      {
        "word": "đuôi động từ",
        "note": "ize, ify, en, ate",
        "examples": [
          "organ**ize**, simpl**ify**, short**en**"
        ]
      },
      {
        "word": "đuôi trạng từ",
        "note": "tính từ + ly",
        "examples": [
          "quick**ly**, final**ly**"
        ]
      }
    ],
    "details": [
      {
        "title": "Đầu từ đổi nghĩa",
        "text": "Các tiền tố hay gặp.",
        "examples": [
          "**un**able, **in**correct, **im**possible, **ir**regular: không",
          "**re**write: làm lại",
          "**over**work: quá mức",
          "**mis**understand: sai"
        ]
      },
      {
        "title": "Từ đánh lừa",
        "text": "Đuôi không đúng quy luật, cần nhớ riêng.",
        "examples": [
          "friend**ly**, week**ly**, time**ly** là tính từ",
          "approv**al**, propos**al**, arriv**al** là danh từ",
          "represent**ative** là danh từ chỉ người"
        ]
      },
      {
        "title": "Người hay việc",
        "text": "Cả hai đều là danh từ, phải xem nghĩa.",
        "examples": [
          "**applicant** nộp **application**",
          "**consultant** làm **consultation**",
          "**attendant** và **attendance**"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "We need your approve.",
        "right": "We need your approval.",
        "why": "Sau your cần danh từ approval."
      },
      {
        "wrong": "She is a friendly.",
        "right": "She is a friendly person.",
        "why": "Friendly là tính từ dù có đuôi ly."
      }
    ],
    "tip": "Bốn lựa chọn cùng gốc: không cần dịch cả câu. Xem chỗ trống cần danh từ, động từ, tính từ hay trạng từ, rồi nhìn đuôi."
  }$$),
  (5, 'Words by topic', $${
    "intro": "TOEIC chỉ xoay quanh khoảng vài chục chủ đề công việc và đời sống. Học từ theo chủ đề thì lúc nghe một từ, đầu bạn đã chờ sẵn các từ còn lại.",
    "cards": [
      {
        "word": "Tuyển dụng",
        "note": "hiring",
        "examples": [
          "**candidate**, **resume**, **interview**, **position**, **qualified**"
        ]
      },
      {
        "word": "Đặt hàng",
        "note": "orders",
        "examples": [
          "**invoice**, **shipment**, **warehouse**, **in stock**, **refund**"
        ]
      },
      {
        "word": "Họp",
        "note": "meetings",
        "examples": [
          "**agenda**, **attend**, **postpone**, **presentation**"
        ]
      },
      {
        "word": "Đi lại",
        "note": "travel",
        "examples": [
          "**itinerary**, **boarding pass**, **fare**, **delay**"
        ]
      },
      {
        "word": "Tiền nong",
        "note": "money",
        "examples": [
          "**budget**, **expense**, **receipt**, **payment**"
        ]
      }
    ],
    "details": [
      {
        "title": "Học mỗi ngày ở trang Words",
        "text": "Trang Words có 50 chủ đề, mỗi ngày một chủ đề 12 từ và tự nhắc bạn ôn đúng lúc sắp quên.",
        "examples": [
          "Bài này là phần làm đề với các từ đó."
        ]
      },
      {
        "title": "Cách nhớ một từ",
        "text": "Học câu, đừng học từ rời.",
        "examples": [
          "nghe, đọc to, đặt **một câu của bạn**",
          "ôn sau 1, 3, 7, 16 ngày"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "chép 50 từ một ngày rồi thôi",
        "right": "12 từ mỗi ngày và ôn đều",
        "why": "Không ôn thì sau một tuần còn lại rất ít."
      },
      {
        "wrong": "học một từ một nghĩa",
        "right": "học theo chủ đề",
        "why": "Book là sách, nhưng book a room là đặt phòng."
      }
    ],
    "tip": "Nhận ra chủ đề trong 5 giây đầu của Part 3, Part 4. Nghe itinerary là biết đang nói chuyện đi lại."
  }$$)
) AS data (stage, title, body) WHERE lessons.stage = data.stage AND lessons.title = data.title;

-- words: the choices of a choice, or every right answer that is typed
WITH data (stage, title, kind, prompt, words, answer, explanation) AS (VALUES
  (5, 'Words in phrases', 'choice', 'The company will _____ a survey of its customers next month.', ARRAY['make up', 'conduct', 'take part', 'perform on'], 2::int, 'Cụm quen: conduct a survey.'),
  (5, 'Words in phrases', 'choice', 'We must work late to _____ the deadline.', ARRAY['meet', 'catch', 'reach to', 'see'], 1, 'Cụm quen: meet the deadline, kịp hạn.'),
  (5, 'Words in phrases', 'choice', 'Ms. Lee is responsible _____ training new staff.', ARRAY['of', 'to', 'with', 'for'], 4, 'Responsible for: chịu trách nhiệm về.'),
  (5, 'Words in phrases', 'choice', 'The new hotel is _____ located near the airport.', ARRAY['conveniently', 'highly', 'exactly to', 'strongly'], 1, 'Conveniently located: ở vị trí thuận tiện.'),
  (5, 'Words in phrases', 'choice', 'The conference will take _____ in Singapore.', ARRAY['part', 'place', 'care', 'note'], 2, 'Take place: diễn ra.'),
  (5, 'Words in phrases', 'fill', 'We need to _____ a decision by Friday.', ARRAY['make'], NULL, 'Decision đi với make.'),
  (5, 'Words in phrases', 'fill', 'Are you familiar _____ this software?', ARRAY['with'], NULL, 'Familiar with: quen với.'),
  (5, 'Words in phrases', 'fill', 'Five people applied _____ the job.', ARRAY['for'], NULL, 'Apply for a job: ứng tuyển.'),
  (5, 'Words in phrases', 'fill', 'The price depends _____ the size.', ARRAY['on'], NULL, 'Depend on: phụ thuộc vào.'),
  (5, 'Words in phrases', 'fill', 'Let''s _____ a short break.', ARRAY['take'], NULL, 'Take a break: nghỉ giải lao.'),
  (5, 'Words in phrases', 'write', 'Tôi muốn đặt chỗ.
(I / would like / make / a reservation)', ARRAY['I would like to make a reservation.'], NULL, 'Make a reservation: đặt chỗ.'),
  (5, 'Words in phrases', 'write', 'Anh ấy tham gia cuộc họp.
(he / take part in / the meeting) (quá khứ)', ARRAY['He took part in the meeting.'], NULL, 'Take part in: tham gia.'),
  (5, 'Words in phrases', 'write', 'Họ đã đặt một đơn hàng lớn.
(they / place / a large order) (quá khứ)', ARRAY['They placed a large order.'], NULL, 'Place an order: đặt hàng.'),
  (5, 'Words in phrases', 'write', 'Chúng tôi quan tâm đến sản phẩm của bạn.
(we / be / interested in / your products)', ARRAY['We are interested in your products.'], NULL, 'Interested in: quan tâm đến.'),
  (5, 'Word families', 'choice', 'The _____ of the new bridge took two years.', ARRAY['construct', 'constructive', 'construction', 'constructively'], 3, 'The ... of: cần danh từ, đuôi tion.'),
  (5, 'Word families', 'choice', 'All _____ must send a resume by May 1.', ARRAY['application', 'applicants', 'apply', 'applying'], 2, 'Người nộp hồ sơ là applicants.'),
  (5, 'Word families', 'choice', 'The new system is more _____ than the old one.', ARRAY['reliable', 'reliably', 'rely', 'reliability'], 1, 'Sau be và more cần tính từ.'),
  (5, 'Word families', 'choice', 'Please read the instructions _____.', ARRAY['care', 'careful', 'carefulness', 'carefully'], 4, 'Bổ nghĩa cho read cần trạng từ.'),
  (5, 'Word families', 'choice', 'We need the manager''s _____ before we start.', ARRAY['approve', 'approved', 'approval', 'approvingly'], 3, 'Sau sở hữu cách cần danh từ, approval là danh từ.'),
  (5, 'Word families', 'fill', 'Their _____ (decide) surprised everyone.', ARRAY['decision'], NULL, 'Sau their cần danh từ.'),
  (5, 'Word families', 'fill', 'She spoke very _____ (clear).', ARRAY['clearly'], NULL, 'Bổ nghĩa cho spoke cần trạng từ.'),
  (5, 'Word families', 'fill', 'This tool is very _____ (help).', ARRAY['helpful'], NULL, 'Sau be cần tính từ.'),
  (5, 'Word families', 'fill', 'We hope to _____ (short) the waiting time.', ARRAY['shorten'], NULL, 'Sau to cần động từ, đuôi en.'),
  (5, 'Word families', 'fill', 'Mr. Dan is the _____ (own) of the shop.', ARRAY['owner'], NULL, 'Người sở hữu: owner.'),
  (5, 'Word families', 'write', 'Họ đã ký một thỏa thuận.
(they / sign / an / agreement) (quá khứ)', ARRAY['They signed an agreement.'], NULL, 'Agree thêm ment thành danh từ.'),
  (5, 'Word families', 'write', 'Doanh số tăng nhanh.
(sales / increase / quickly) (quá khứ)', ARRAY['Sales increased quickly.'], NULL, 'Quickly bổ nghĩa cho increased.'),
  (5, 'Word families', 'write', 'Cô ấy là một nhân viên đáng tin cậy.
(she / be / a / reliable / employee)', ARRAY['She is a reliable employee.'], NULL, 'Tính từ reliable đứng trước danh từ employee.'),
  (5, 'Words by topic', 'choice', 'The _____ for tomorrow''s meeting has five items.', ARRAY['agenda', 'itinerary', 'receipt', 'fare'], 1, 'Agenda: danh sách việc cần bàn trong cuộc họp.'),
  (5, 'Words by topic', 'choice', 'We cannot ship the lamp because it is not in _____.', ARRAY['shelf', 'stock', 'budget', 'record'], 2, 'In stock: còn hàng.'),
  (5, 'Words by topic', 'choice', 'Keep your _____ in case you want to return the shoes.', ARRAY['invitation', 'resume', 'receipt', 'deadline'], 3, 'Receipt: hóa đơn mua hàng, cần khi trả hàng.'),
  (5, 'Words by topic', 'choice', 'The travel agent sent us an _____ with all our flights and hotels.', ARRAY['agenda', 'inventory', 'invoice', 'itinerary'], 4, 'Itinerary: lịch trình chuyến đi.'),
  (5, 'Words by topic', 'fill', 'The interview went well, and she got the _____. (vị trí công việc) (p...)', ARRAY['position'], NULL, 'Position: vị trí công việc.'),
  (5, 'Words by topic', 'fill', 'The meeting was _____ (postpone) until next week.', ARRAY['postponed'], NULL, 'Was + V3: bị hoãn.'),
  (5, 'Words by topic', 'fill', 'He asked for a _____ because the radio was broken. (hoàn tiền) (r...)', ARRAY['refund'], NULL, 'Refund: tiền hoàn lại.'),
  (5, 'Words by topic', 'write', 'Lô hàng sẽ đến vào thứ Hai.
(the shipment / arrive / on Monday) (tương lai)', ARRAY['The shipment will arrive on Monday.'], NULL, 'Shipment: lô hàng.'),
  (5, 'Words by topic', 'write', 'Chúng ta phải giảm chi phí.
(we / must / reduce / expenses)', ARRAY['We must reduce expenses.'], NULL, 'Expense: chi phí.'),
  (5, 'Words by topic', 'write', 'Cô ấy đã nộp hồ sơ hôm qua.
(she / submit / her resume / yesterday)', ARRAY['She submitted her resume yesterday.'], NULL, 'Submit: nộp, gấp đôi t.')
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
