-- The rest of the grammar lessons, and questions for the ones the books say little about. All written for LuckySwan.
-- Questions from books are private: see server/src/modules/lessons/import.ts.
WITH data (title, body) AS (VALUES
  ('Be and other verbs', $$ {
    "intro": "Muốn nói “không”, muốn hỏi hay nói “cũng vậy”, tiếng Anh cần một từ phụ đứng trước động từ. Chọn từ phụ theo động từ chính.",
    "cards": [
      {"word": "am, is, are, was, were", "note": "chỉ cần thêm not", "examples": ["The shop **is not** open today."]},
      {"word": "do, does, did", "note": "đi với động từ thường, động từ sau nó giữ nguyên mẫu", "examples": ["She **does not work** on Sunday.", "They **did not call** us."]},
      {"word": "have, has", "note": "rồi tới quá khứ phân từ", "examples": ["He **has not finished** the report."]},
      {"word": "câu hỏi đuôi", "note": "dùng lại từ phụ của câu chính và đổi ngược nghĩa", "examples": ["She **has** left, **hasn't** she?"]},
      {"word": "so did she, nor do I", "note": "cũng vậy, cũng không: từ phụ đứng trước chủ ngữ", "examples": ["He came late and **so did she**."]}
    ],
    "tip": "Đã có does hoặc did thì động từ phía sau không còn s hay ed nữa: does not work, did not work."
  } $$::jsonb),
  ('Can, must, should', $$ {
    "intro": "Các từ này đứng trước động từ nguyên mẫu và không bao giờ thêm s. Mỗi từ cho biết khả năng, lời khuyên hay sự bắt buộc.",
    "cards": [
      {"word": "can, may", "note": "có thể", "examples": ["You **can park** here.", "It **may rain** tonight."]},
      {"word": "must, have to", "note": "phải", "examples": ["Visitors **must sign** in.", "She **has to leave** now."]},
      {"word": "should, had better", "note": "nên, phủ định là had better not", "examples": ["You **should rest**.", "You **had better not** be late."]},
      {"word": "must be, can't be", "note": "chắc là, không thể là", "examples": ["He **must be** tired.", "That **can't be** right."]},
      {"word": "used to", "note": "trước đây thường, nay không còn", "examples": ["I **used to live** in Hue."]},
      {"word": "should have, could have", "note": "đáng lẽ nên, đáng lẽ có thể, nhưng đã không xảy ra", "examples": ["He **should have studied** harder."]}
    ],
    "tip": "Nhìn động từ ngay sau chỗ trống. Nguyên mẫu không có to thì chọn can, may, must, should. Ought và have cần thêm to."
  } $$::jsonb),
  ('Nouns and their endings', $$ {
    "intro": "Danh từ gọi tên người, vật hoặc việc. Nhìn đuôi của từ là đoán được, kể cả khi chưa biết nghĩa.",
    "cards": [
      {"word": "-tion, -sion", "note": "sự việc", "examples": ["Thank you for your **cooperation**."]},
      {"word": "-ment, -ness, -ity", "note": "sự việc hoặc tính chất", "examples": ["The **development** of the city is fast."]},
      {"word": "-er, -or, -ee", "note": "người", "examples": ["Every **employee** has a card."]},
      {"word": "the ___ of", "note": "giữa the và of là danh từ", "examples": ["the **growth** of the company"]},
      {"word": "a, my, several ___", "note": "sau các từ này, cụm từ kết thúc bằng danh từ", "examples": ["We received several **complaints**."]}
    ],
    "tip": "Sau a, the, my, this mà phía sau không còn danh từ nào thì chỗ trống cần danh từ. Có hai danh từ thì xét nghĩa và số ít, số nhiều."
  } $$::jsonb),
  ('Adjectives, -ing and -ed', $$ {
    "intro": "Tính từ tả danh từ. Nó đứng trước danh từ, hoặc sau be, feel, look, become.",
    "cards": [
      {"word": "-able, -al, -ful, -ive", "note": "đuôi hay gặp của tính từ", "examples": ["a **considerable** amount", "a **central** hotel"]},
      {"word": "-ing", "note": "thứ gây ra cảm giác", "examples": ["The movie was **boring**."]},
      {"word": "-ed", "note": "người có cảm giác, hoặc vật bị làm gì", "examples": ["She was **bored**.", "**polluted** water"]},
      {"word": "something + tính từ", "note": "tính từ đứng phía sau", "examples": ["Is there **anything new**?"]},
      {"word": "seven-year-old", "note": "đứng trước danh từ thì year không thêm s", "examples": ["a **seven-year-old** girl"]}
    ],
    "tip": "Tự hỏi: danh từ này gây ra cảm giác hay nhận cảm giác? Gây ra thì -ing, nhận thì -ed."
  } $$::jsonb),
  ('Adverbs', $$ {
    "intro": "Trạng từ bổ nghĩa cho động từ, tính từ hoặc cả câu. Phần lớn là tính từ thêm -ly.",
    "cards": [
      {"word": "động từ + -ly", "note": "làm việc đó thế nào", "examples": ["She speaks **quietly**."]},
      {"word": "-ly + tính từ", "note": "mức độ", "examples": ["It is **terribly** cold."]},
      {"word": "-ly, câu", "note": "nói cho cả câu", "examples": ["**Interestingly**, nobody asked."]},
      {"word": "hard, hardly", "note": "chăm chỉ, hầu như không", "examples": ["He works **hard**.", "He **hardly** works."]},
      {"word": "hard enough", "note": "enough đứng sau tính từ và trạng từ", "examples": ["You studied **hard enough**."]},
      {"word": "so ... that", "note": "đến mức mà", "examples": ["It was **so hard that** we stopped."]}
    ],
    "tip": "Bỏ chỗ trống đi mà câu vẫn đủ ý thì thường cần trạng từ. Friendly và costly có -ly nhưng là tính từ."
  } $$::jsonb),
  ('Verbs', $$ {
    "intro": "Mỗi câu cần một động từ chính. Dạng của nó do từ đứng ngay trước quyết định.",
    "cards": [
      {"word": "will, can, to + nguyên mẫu", "note": "không s, không ed", "examples": ["These pills will **ease** your pain."]},
      {"word": "have, has + quá khứ phân từ", "note": "việc đã xong", "examples": ["He has **chosen** a new job."]},
      {"word": "A, B and C", "note": "các động từ nối nhau phải cùng dạng", "examples": ["I **came**, **saw** and **left**."]},
      {"word": "-ize, -ify, -en", "note": "đuôi hay gặp của động từ", "examples": ["We need to **simplify** the form."]}
    ],
    "tip": "Đếm động từ trong câu trước. Câu chưa có động từ chính thì chỗ trống phải là động từ, không phải danh từ hay tính từ."
  } $$::jsonb),
  ('Count and noncount nouns', $$ {
    "intro": "Có danh từ đếm được từng cái, có danh từ thì không. Danh từ không đếm được không có số nhiều và không đi với a.",
    "cards": [
      {"word": "không đếm được", "note": "hay gặp: information, advice, equipment, furniture, money, luggage", "examples": ["We need more **information**."]},
      {"word": "many, few", "note": "rồi tới danh từ đếm được số nhiều", "examples": ["There are **many books** here."]},
      {"word": "much, little", "note": "rồi tới danh từ không đếm được", "examples": ["We don't have **much time**."]},
      {"word": "a cup of, a piece of", "note": "cách đếm thứ không đếm được", "examples": ["**a cup of** tea", "**a piece of** advice"]}
    ],
    "tip": "Thấy informations, advices hay equipments trong đáp án thì loại ngay."
  } $$::jsonb),
  ('I, my, me', $$ {
    "intro": "Cùng một người nhưng từ thay đổi theo chỗ đứng trong câu.",
    "cards": [
      {"word": "I, he, she, we, they", "note": "chủ ngữ, đứng trước động từ", "examples": ["**They** work here."]},
      {"word": "my, his, her, our, their", "note": "luôn có danh từ phía sau", "examples": ["**their** homework"]},
      {"word": "me, him, her, us, them", "note": "sau động từ hoặc sau giới từ", "examples": ["Please call **us**.", "I sent it to **them**."]}
    ],
    "tip": "Nhìn phía sau chỗ trống. Có động từ thì cần chủ ngữ, có danh từ thì cần my hoặc their, không có gì thì cần me hoặc them."
  } $$::jsonb),
  ('Mine and myself', $$ {
    "intro": "Mine thay cho cả cụm “my + danh từ”. Myself dùng khi người làm và người nhận là một, hoặc để nói “tự mình”.",
    "cards": [
      {"word": "mine, yours, hers, ours, theirs", "note": "phía sau không có danh từ", "examples": ["This desk is **mine**. That one is **yours**."]},
      {"word": "myself, himself, themselves", "note": "tân ngữ trùng với chủ ngữ", "examples": ["She introduced **herself**."]},
      {"word": "by myself", "note": "một mình, tự làm", "examples": ["He finished it **by himself**."]},
      {"word": "each other", "note": "hai người làm cho nhau", "examples": ["They call **each other** every day."]}
    ],
    "tip": "Muốn chọn -self, tìm chủ ngữ và xem có cùng một người không. Không cùng thì dùng me, him, them."
  } $$::jsonb),
  ('Each, every, most, few', $$ {
    "intro": "Các từ này nói số lượng. Mỗi từ chỉ đi với một loại danh từ, nên nhìn danh từ phía sau là chọn được.",
    "cards": [
      {"word": "each, every", "note": "rồi tới danh từ số ít", "examples": ["**Every person** was busy.", "The bus comes **every 30 minutes**."]},
      {"word": "most, all", "note": "rồi tới danh từ số nhiều", "examples": ["**Most employees** work hard.", "**Most of the** employees work hard."]},
      {"word": "almost", "note": "đứng trước all, every", "examples": ["**Almost all** of the seats are taken."]},
      {"word": "another, the other", "note": "thêm một cái nữa, cái còn lại trong hai cái", "examples": ["One is red, **the other** is blue."]},
      {"word": "some, any", "note": "some trong câu khẳng định và lời mời, any trong câu phủ định và câu hỏi", "examples": ["Would you like **some** tea?", "I don't have **any** money."]}
    ],
    "tip": "Most of phải có the, my hoặc these phía sau: most of the employees. Không có of thì bỏ luôn the: most employees."
  } $$::jsonb),
  ('Present simple and continuous', $$ {
    "intro": "Hiện tại đơn nói việc lặp lại hoặc luôn đúng. Hiện tại tiếp diễn nói việc đang xảy ra lúc này.",
    "cards": [
      {"word": "hiện tại đơn", "note": "đi với usually, often, every day", "examples": ["The office **opens** at 8 every day."]},
      {"word": "hiện tại tiếp diễn", "note": "đi với now, right now, at the moment", "examples": ["She **is talking** on the phone right now."]},
      {"word": "lịch trình", "note": "giờ tàu, giờ họp dùng hiện tại đơn", "examples": ["The train **leaves** at 6 p.m. tomorrow."]},
      {"word": "kế hoạch đã hẹn", "note": "dùng tiếp diễn", "examples": ["We **are meeting** the client on Friday."]},
      {"word": "know, want, need, own", "note": "hầu như không dùng dạng tiếp diễn", "examples": ["I **need** your help now."]}
    ],
    "tip": "Tìm từ chỉ thời gian trước. Chủ ngữ là he, she, it hoặc một danh từ số ít thì động từ hiện tại đơn thêm s."
  } $$::jsonb),
  ('Past simple, present perfect', $$ {
    "intro": "Quá khứ đơn nói việc xong ở một lúc đã rõ. Hiện tại hoàn thành nối quá khứ với bây giờ.",
    "cards": [
      {"word": "quá khứ đơn", "note": "đi với yesterday, last week, two months ago", "examples": ["We **met** two months ago."]},
      {"word": "hiện tại hoàn thành", "note": "đi với so far, over the past ten years, since, for", "examples": ["Sales **have grown** over the past ten years."]},
      {"word": "was, were + -ing", "note": "việc đang diễn ra thì có việc khác xen vào", "examples": ["She **was cooking** when I got home."]}
    ],
    "tip": "Có mốc đã qua như last week thì chọn quá khứ đơn, không chọn have. Có over the past thì ngược lại."
  } $$::jsonb),
  ('Will, and time clauses', $$ {
    "intro": "Nói về tương lai thì dùng will. Nhưng ngay sau when, after, before, as soon as, until lại dùng hiện tại.",
    "cards": [
      {"word": "will + nguyên mẫu", "note": "việc sẽ xảy ra", "examples": ["The store **will open** next week."]},
      {"word": "when, as soon as + hiện tại", "note": "không dùng will dù nói về tương lai", "examples": ["I will call you when he **arrives**."]},
      {"word": "after, before, until + hiện tại", "note": "cũng vậy", "examples": ["Please wait until the manager **comes** back."]}
    ],
    "tip": "Câu có hai vế thì will chỉ nằm ở một vế, vế không có when."
  } $$::jsonb),
  ('Since, ago, already', $$ {
    "intro": "Các từ này cho biết cần dùng thì nào. Thấy từ là chọn được động từ, và ngược lại.",
    "cards": [
      {"word": "ago", "note": "cách đây, đứng sau khoảng thời gian, dùng quá khứ đơn", "examples": ["She left **two hours ago**."]},
      {"word": "since", "note": "từ mốc đó tới nay, dùng hiện tại hoàn thành", "examples": ["He **has worked** here **since** 2020."]},
      {"word": "for", "note": "trong khoảng đó tới nay", "examples": ["We **have known** her **for** ten years."]},
      {"word": "already, yet", "note": "đã rồi, chưa. Yet dùng trong câu phủ định và câu hỏi", "examples": ["I have **already** paid.", "He hasn't replied **yet**."]},
      {"word": "anymore", "note": "không còn nữa, đứng cuối câu phủ định", "examples": ["She doesn't work here **anymore**."]}
    ],
    "tip": "Ago không bao giờ đi với have hoặc has."
  } $$::jsonb),
  ('Find the real subject', $$ {
    "intro": "Động từ theo chủ ngữ thật, không theo danh từ đứng gần nó. Đề hay chèn một cụm dài vào giữa để đánh lừa.",
    "cards": [
      {"word": "danh từ + of, in, for ...", "note": "chủ ngữ là danh từ đầu tiên", "examples": ["The **price** of these phones **is** high."]},
      {"word": "together with, along with, as well as", "note": "phần này không tính vào chủ ngữ", "examples": ["**Ms. Kim**, together with her team, **is** here."]},
      {"word": "who, which, that", "note": "động từ sau nó theo danh từ đứng trước", "examples": ["the **books** which **are** on the table"]},
      {"word": "there is, there are", "note": "động từ theo danh từ phía sau", "examples": ["There **are** two **chairs**."]}
    ],
    "tip": "Gạch bỏ cụm có giới từ và phần giữa hai dấu phẩy. Danh từ còn lại là chủ ngữ."
  } $$::jsonb),
  ('Tricky subjects', $$ {
    "intro": "Có những chủ ngữ trông như số nhiều mà lại là số ít, hoặc ngược lại.",
    "cards": [
      {"word": "physics, economics, news", "note": "có s nhưng là số ít", "examples": ["The **news is** good."]},
      {"word": "động từ -ing", "note": "một việc, là số ít", "examples": ["**Teaching** children **is** fun."]},
      {"word": "tiền, thời gian, khoảng cách", "note": "coi như một khoản, là số ít", "examples": ["**Fifty dollars is** too much."]},
      {"word": "most of, a third of, some of", "note": "theo danh từ sau of", "examples": ["A third of the **students have** passed.", "Most of the **work is** done."]},
      {"word": "either ... or, neither ... nor", "note": "theo danh từ đứng gần động từ", "examples": ["Neither the boss nor the **workers are** here."]}
    ],
    "tip": "Each, every, everyone, one of luôn đi với động từ số ít."
  } $$::jsonb),
  ('See the passive', $$ {
    "intro": "Câu bị động nói chủ ngữ được làm gì hoặc bị làm gì. Dấu hiệu là be + quá khứ phân từ.",
    "cards": [
      {"word": "be + quá khứ phân từ", "note": "được làm, bị làm", "examples": ["The room **is cleaned** every day."]},
      {"word": "by", "note": "người làm việc đó", "examples": ["The mistake was corrected **by Mr. Lee**."]},
      {"word": "be allowed to, be asked to", "note": "được phép, được yêu cầu", "examples": ["Guests **are allowed to** park here."]},
      {"word": "be seen doing", "note": "bị nhìn thấy đang làm gì", "examples": ["He **was seen washing** his car."]}
    ],
    "tip": "Tự hỏi: chủ ngữ tự làm việc này không? Phòng không tự dọn được, nên phải là is cleaned."
  } $$::jsonb),
  ('Passive in each tense', $$ {
    "intro": "Quá khứ phân từ luôn giữ nguyên. Chỉ có be thay đổi theo thì.",
    "cards": [
      {"word": "is, are + phân từ", "note": "hiện tại", "examples": ["Orders **are sent** every day."]},
      {"word": "was, were + phân từ", "note": "quá khứ", "examples": ["The game **was cancelled** yesterday."]},
      {"word": "will, can, must + be + phân từ", "note": "sau từ phụ, be giữ nguyên mẫu", "examples": ["The rules **must be followed**."]},
      {"word": "has, have been + phân từ", "note": "đã được làm, tính tới nay", "examples": ["The form **has been sent**."]},
      {"word": "is, are being + phân từ", "note": "đang được làm", "examples": ["The road **is being repaired** now."]}
    ],
    "tip": "Làm hai bước. Xem chủ ngữ làm hay bị làm trước, rồi mới nhìn từ chỉ thời gian để chọn be."
  } $$::jsonb),
  ('Look for the object', $$ {
    "intro": "Tân ngữ là thứ nhận hành động. Sau động từ có tân ngữ thì thường là câu chủ động, không có thì thường là bị động.",
    "cards": [
      {"word": "có tân ngữ phía sau", "note": "chủ động", "examples": ["The team **finished the report**."]},
      {"word": "không có tân ngữ", "note": "bị động", "examples": ["The report **was finished** on time."]},
      {"word": "happen, arrive, disappear, retire, rise", "note": "không có tân ngữ và không bao giờ bị động", "examples": ["The boat **disappeared** last night."]},
      {"word": "give, offer, send", "note": "có hai tân ngữ, nên câu bị động vẫn còn một danh từ phía sau", "examples": ["He **was given** a prize."]}
    ],
    "tip": "Nhìn ngay sau chỗ trống. Có một danh từ nhận hành động thì chọn chủ động, có by hoặc giới từ thì thử bị động trước."
  } $$::jsonb),
  ('Verbs with to', $$ {
    "intro": "Sau một số động từ, động từ thứ hai có to. Nhiều động từ trong nhóm này hướng về tương lai.",
    "cards": [
      {"word": "want, expect, hope, plan, decide", "note": "rồi tới to + nguyên mẫu", "examples": ["He **expects to arrive** soon."]},
      {"word": "agree, refuse, promise, seem", "note": "cũng vậy", "examples": ["She **agreed to help** us."]},
      {"word": "be about to, be likely to", "note": "sắp làm, có khả năng sẽ", "examples": ["The film is **about to start**."]},
      {"word": "to để nói mục đích", "note": "để làm gì", "examples": ["They came here **to buy** clothes."]},
      {"word": "how to, which ... to", "note": "từ hỏi rồi tới to", "examples": ["I don't know **how to use** it."]}
    ],
    "tip": "Phủ định thì đặt not trước to: decide not to go."
  } $$::jsonb),
  ('Verbs with -ing', $$ {
    "intro": "Sau một số động từ và sau mọi giới từ, động từ thứ hai thêm -ing.",
    "cards": [
      {"word": "enjoy, finish, avoid, mind", "note": "rồi tới -ing", "examples": ["I **enjoy walking** in the park."]},
      {"word": "consider, suggest, practice, give up", "note": "cũng vậy", "examples": ["She is **considering taking** a new job."]},
      {"word": "giới từ + -ing", "note": "for, about, without, before", "examples": ["He is responsible **for making** the schedule."]},
      {"word": "look forward to + -ing", "note": "chữ to này là giới từ", "examples": ["We look forward **to seeing** you."]},
      {"word": "remember, forget", "note": "-ing là việc đã làm, to là việc cần làm", "examples": ["I **remember locking** the door.", "**Remember to lock** the door."]}
    ],
    "tip": "Gặp to thì xem nó đi với cụm nào. Look forward to, be used to, object to đi với -ing."
  } $$::jsonb),
  ('Ask someone to do it', $$ {
    "intro": "Khi bảo, nhờ hoặc cho phép ai làm gì, dạng của động từ sau người đó tùy vào động từ đầu tiên.",
    "cards": [
      {"word": "ask, tell, allow, remind, want + người + to", "note": "đa số đi với to", "examples": ["She **asked me to wait**."]},
      {"word": "make, let, have + người + nguyên mẫu", "note": "không có to", "examples": ["The boss **let us leave** early."]},
      {"word": "help + người", "note": "có to hay không đều được", "examples": ["He **helped me carry** the box."]},
      {"word": "have, get + vật + quá khứ phân từ", "note": "nhờ người khác làm cho", "examples": ["I **had my car repaired**."]}
    ],
    "tip": "Sau have, xem đó là người hay vật. Người làm thì nguyên mẫu, vật được làm thì quá khứ phân từ."
  } $$::jsonb),
  ('Who, which, that', $$ {
    "intro": "Các từ này nối thêm một phần tả danh từ đứng ngay trước nó.",
    "cards": [
      {"word": "who", "note": "người", "examples": ["the woman **who works** here"]},
      {"word": "which", "note": "vật", "examples": ["the brushes **which you ordered**"]},
      {"word": "that", "note": "người hoặc vật, không đứng sau dấu phẩy", "examples": ["the book **that I bought**", "all **that** you have to do"]},
      {"word": "whom", "note": "người, đứng sau giới từ", "examples": ["the man **to whom** you spoke"]}
    ],
    "tip": "Làm hai bước. Danh từ phía trước là người hay vật? Trước chỗ trống có dấu phẩy hoặc giới từ không? Có thì loại that."
  } $$::jsonb),
  ('Whose, where, when', $$ {
    "intro": "Whose, where, when cũng nối thêm phần tả danh từ, nhưng câu phía sau đã đủ chủ ngữ và tân ngữ.",
    "cards": [
      {"word": "whose", "note": "của người đó hoặc vật đó, rồi tới danh từ", "examples": ["a woman **whose son** is a doctor"]},
      {"word": "where", "note": "sau danh từ chỉ nơi chốn, bằng in which hoặc at which", "examples": ["the village **where he was born**"]},
      {"word": "when", "note": "sau danh từ chỉ thời gian", "examples": ["the day **when we met**"]},
      {"word": "which", "note": "câu phía sau còn thiếu chủ ngữ hoặc tân ngữ", "examples": ["the village **which he visited**"]}
    ],
    "tip": "Đọc phần sau chỗ trống. Đủ ý thì chọn where hoặc when, còn thiếu thì chọn which."
  } $$::jsonb),
  ('Shorter with -ing and -ed', $$ {
    "intro": "Có thể bỏ who is, which was để câu gọn hơn. Chỉ còn lại -ing hoặc quá khứ phân từ đứng ngay sau danh từ.",
    "cards": [
      {"word": "danh từ + -ing", "note": "danh từ tự làm việc đó", "examples": ["the man **wearing** a red jacket"]},
      {"word": "danh từ + quá khứ phân từ", "note": "danh từ được làm, bị làm", "examples": ["the pictures **taken** by Ms. Lee"]}
    ],
    "tip": "Tìm động từ chính trước. Câu đã có động từ chính thì chỗ trống sau danh từ là -ing hoặc phân từ, không phải is hay was."
  } $$::jsonb),
  ('If, types 1 and 2', $$ {
    "intro": "If nói điều kiện. Thì của vế if cho biết điều đó có thể xảy ra hay chỉ là tưởng tượng.",
    "cards": [
      {"word": "if + hiện tại, will + nguyên mẫu", "note": "loại 1, có thể xảy ra", "examples": ["If it **rains**, we **will stay** home."]},
      {"word": "if + quá khứ, would + nguyên mẫu", "note": "loại 2, không có thật ở hiện tại", "examples": ["If I **had** a car, I **would drive** to work."]},
      {"word": "if + had + phân từ, would have + phân từ", "note": "loại 3, không có thật trong quá khứ", "examples": ["If he **had had** time, he **would have joined** us."]},
      {"word": "unless", "note": "trừ khi, đã có nghĩa phủ định", "examples": ["We will be late **unless** we leave now."]},
      {"word": "in case", "note": "phòng khi", "examples": ["Take an umbrella **in case** it rains."]}
    ],
    "tip": "Nhìn vế kia để biết loại. Có will thì vế if ở hiện tại, có would thì vế if ở quá khứ. Trong vế if không dùng will hay would."
  } $$::jsonb),
  ('If sentences without if', $$ {
    "intro": "Trong văn trang trọng, có thể bỏ if và đưa should, had, were lên đầu câu. Nghĩa vẫn là nếu.",
    "cards": [
      {"word": "Should + chủ ngữ + nguyên mẫu", "note": "nếu lỡ có, hay gặp trong thư công ty", "examples": ["**Should you need** help, please call us."]},
      {"word": "Had + chủ ngữ + quá khứ phân từ", "note": "nếu lúc đó đã", "examples": ["**Had we known**, we would have waited."]},
      {"word": "Were + chủ ngữ", "note": "nếu bây giờ là, không có thật", "examples": ["**Were I** the manager, I would say yes."]}
    ],
    "tip": "Chỗ trống ở đầu câu và phía sau là chủ ngữ với động từ nguyên mẫu, như you have, thì nghĩ tới should."
  } $$::jsonb),
  ('Suggest that he go', $$ {
    "intro": "Sau một số từ mang ý đề nghị, yêu cầu, động từ trong vế that luôn là nguyên mẫu, dù chủ ngữ là he hay she.",
    "cards": [
      {"word": "suggest, recommend, ask", "note": "đề nghị", "examples": ["I suggest that he **go** home."]},
      {"word": "require, insist, demand", "note": "yêu cầu", "examples": ["The rule requires that every visitor **sign** in."]},
      {"word": "it is important, necessary, essential", "note": "điều quan trọng là phải", "examples": ["It is necessary that she **be** on time."]},
      {"word": "not + nguyên mẫu, be + phân từ", "note": "phủ định và bị động", "examples": ["He insists that phones **not be used** here."]}
    ],
    "tip": "Thấy suggest that, require that mà chủ ngữ số ít thì đừng thêm s cho động từ."
  } $$::jsonb),
  ('Adjective + preposition', $$ {
    "intro": "Mỗi tính từ hay đi cùng một giới từ riêng. Học cả cụm, đừng dịch từng chữ.",
    "cards": [
      {"word": "for", "note": "responsible, famous, ready, eligible", "examples": ["She is **responsible for** the budget."]},
      {"word": "with", "note": "satisfied, familiar, pleased, busy", "examples": ["We are **satisfied with** the results."]},
      {"word": "to", "note": "opposed, accustomed, similar, close", "examples": ["This phone is **similar to** mine."]},
      {"word": "of", "note": "aware, full, capable, afraid", "examples": ["Are you **aware of** the change?"]},
      {"word": "in, from, about", "note": "interested in, different from, worried about", "examples": ["He is **interested in** art."]}
    ],
    "tip": "Sau giới từ là danh từ hoặc động từ thêm -ing: interested in learning."
  } $$::jsonb),
  ('Verb or noun + preposition', $$ {
    "intro": "Động từ và danh từ cũng có giới từ riêng đi kèm. Đề hay cho bốn động từ gần nghĩa, và chỉ một từ hợp với giới từ trong câu.",
    "cards": [
      {"word": "apologize for, apply for, wait for", "note": "đi với for", "examples": ["We **apologize for** the delay."]},
      {"word": "object to, reply to, belong to", "note": "đi với to", "examples": ["She **objected to** the plan."]},
      {"word": "depend on, focus on", "note": "đi với on", "examples": ["It **depends on** the weather."]},
      {"word": "resign from, prohibit ... from", "note": "đi với from", "examples": ["He **resigned from** the company."]},
      {"word": "take part in, participate in", "note": "đi với in", "examples": ["All students **take part in** sports."]},
      {"word": "an increase in, a demand for, a solution to", "note": "danh từ và giới từ", "examples": ["There is **a demand for** new homes."]}
    ],
    "tip": "Nhìn giới từ sau chỗ trống trước, rồi loại các từ không đi được với nó."
  } $$::jsonb),
  ('Compare things', $$ {
    "intro": "So sánh có ba kiểu: bằng nhau, hơn và nhất. Mỗi kiểu có một từ báo hiệu riêng.",
    "cards": [
      {"word": "as ... as", "note": "bằng nhau, ở giữa là từ ở dạng thường", "examples": ["This box is **as big as** that one."]},
      {"word": "-er than, more ... than", "note": "hơn", "examples": ["This room is **larger than** mine."]},
      {"word": "the -est, the most", "note": "nhất, hay đi với of all, in, ever", "examples": ["It is **the best** hotel in town."]},
      {"word": "good, bad, many, little", "note": "better, worse, more, less rồi best, worst, most, least", "examples": ["Today is **better** than yesterday."]},
      {"word": "much, far, even + so sánh hơn", "note": "nhấn mạnh, không dùng very", "examples": ["It is **much** cheaper."]},
      {"word": "the ..., the ...", "note": "càng ... càng", "examples": ["**The longer** you wait, **the higher** the price."]}
    ],
    "tip": "Tìm từ báo hiệu trước. Có than thì chọn so sánh hơn, có the và of all thì chọn nhất, có as thì tìm as còn lại."
  } $$::jsonb),
  ('Start with -ing or -ed', $$ {
    "intro": "Nhiều câu mở đầu bằng một cụm không có chủ ngữ. Người hoặc vật trong cụm đó chính là chủ ngữ sau dấu phẩy.",
    "cards": [
      {"word": "-ing ..., chủ ngữ", "note": "chủ ngữ tự làm hoặc tự cảm thấy", "examples": ["**Feeling** tired, he left early."]},
      {"word": "quá khứ phân từ ..., chủ ngữ", "note": "chủ ngữ được làm, bị làm", "examples": ["**Seen** from a distance, the house looks small."]},
      {"word": "having + phân từ", "note": "việc xong trước", "examples": ["**Having finished** the report, she went home."]},
      {"word": "not + -ing", "note": "phủ định đặt not lên trước", "examples": ["**Not knowing** what to do, he waited."]},
      {"word": "with + danh từ + phân từ", "note": "tình trạng đi kèm", "examples": ["She sat **with her eyes closed**."]}
    ],
    "tip": "Lấy chủ ngữ sau dấu phẩy ghép vào cụm đầu. Nó tự làm thì -ing, nó bị làm thì quá khứ phân từ."
  } $$::jsonb),
  ('That, whether, what', $$ {
    "intro": "Các từ này mở đầu một câu nhỏ nằm trong câu lớn. Chọn bằng cách xem câu nhỏ đủ ý hay còn thiếu.",
    "cards": [
      {"word": "that", "note": "rằng, câu sau đủ ý", "examples": ["I know **that he is busy**."]},
      {"word": "whether, if", "note": "có hay không, câu sau đủ ý", "examples": ["I don't know **whether he will come**."]},
      {"word": "what", "note": "điều mà, câu sau thiếu chủ ngữ hoặc tân ngữ", "examples": ["**What he says** is true."]},
      {"word": "where, when, how, why", "note": "câu sau đủ ý, chỉ hỏi thêm một điều", "examples": ["Tell me **when I should call**.", "I know **how to play**."]},
      {"word": "whatever", "note": "bất cứ điều gì", "examples": ["Take **whatever you need**."]}
    ],
    "tip": "Câu hỏi nằm trong câu khác thì không đảo: I don't know what it is, không phải what is it."
  } $$::jsonb),
  ('When using, while waiting', $$ {
    "intro": "Khi hai vế cùng chủ ngữ, có thể bỏ chủ ngữ và be sau when, while, before, after, if, as.",
    "cards": [
      {"word": "when, while + -ing", "note": "chủ ngữ tự làm", "examples": ["Wear gloves **when using** this machine."]},
      {"word": "before, after + -ing", "note": "trước khi, sau khi làm", "examples": ["Lock the door **before leaving**."]},
      {"word": "when, if, as + quá khứ phân từ", "note": "chủ ngữ được làm, bị làm", "examples": ["**When asked** about it, he said nothing.", "**as discussed** in the meeting"]}
    ],
    "tip": "During là giới từ và chỉ đi với danh từ: during the meeting. Muốn dùng -ing thì chọn while."
  } $$::jsonb),
  ('Words that are close', $$ {
    "intro": "Bốn đáp án cùng loại từ và gần nghĩa nhau thì ngữ pháp không giúp được. Hãy tìm từ hay đi cùng trong câu.",
    "cards": [
      {"word": "say, tell, speak, talk", "note": "say điều gì, tell ai, speak một thứ tiếng, talk to ai", "examples": ["She **told me** the truth.", "He **speaks French**."]},
      {"word": "fee, fare, fine, charge", "note": "phí dịch vụ, tiền vé, tiền phạt, tiền phải trả", "examples": ["The bus **fare** went up."]},
      {"word": "personal, personnel", "note": "cá nhân, nhân sự", "examples": ["Send it to the **personnel** department."]},
      {"word": "accept, except", "note": "nhận, ngoại trừ", "examples": ["We **accept** credit cards."]},
      {"word": "các cụm hay gặp", "note": "học cả cụm", "examples": ["**take effect**", "**upon request**", "**in person**", "**reserve a room**", "**work overtime**"]}
    ],
    "tip": "Nhìn danh từ hoặc giới từ sát chỗ trống trước. Mỗi khi gặp một cụm mới, nhớ cả cụm chứ đừng nhớ từng chữ."
  } $$::jsonb)
)
UPDATE lessons SET body = data.body FROM data, certificates
WHERE lessons.title = data.title AND certificates.id = lessons.certificate_id AND certificates.name = 'TOEIC';

WITH data (title, prompt, choices, answer, explanation) AS (VALUES
  ('Verbs', 'The new software will _____ the ordering process.', ARRAY['simple', 'simplify', 'simply', 'simplicity'], 2, 'Sau will là động từ nguyên mẫu. Đuôi -ify là đuôi động từ: simplify.'),
  ('Verbs', 'Our staff members _____ every customer request within one day.', ARRAY['answer', 'answering', 'to answer', 'answerable'], 1, 'Câu chưa có động từ chính. “Staff members” là số nhiều nên dùng answer.'),
  ('Verbs', 'Ms. Chen called the hotel, booked two rooms and _____ a car.', ARRAY['rents', 'renting', 'to rent', 'rented'], 4, 'Ba việc nối nhau phải cùng dạng: called, booked và rented.'),

  ('I, my, me', 'Mr. Lopez asked the visitors to follow _____ to the meeting room.', ARRAY['he', 'his', 'him', 'himself'], 3, 'Sau động từ follow cần tân ngữ: him.'),
  ('I, my, me', '_____ are planning to open a second shop in May.', ARRAY['They', 'Their', 'Them', 'Theirs'], 1, 'Chỗ trống đứng trước động từ are, nên cần chủ ngữ: they.'),
  ('I, my, me', 'Ms. Hall forgot to put _____ name on the form.', ARRAY['she', 'hers', 'herself', 'her'], 4, 'Phía sau có danh từ name nên cần her.'),

  ('Mine and myself', 'My office is on the second floor, and _____ is on the third.', ARRAY['your', 'yours', 'you', 'yourself'], 2, 'Phía sau không có danh từ. Yours thay cho your office.'),
  ('Mine and myself', 'The new manager introduced _____ to the team this morning.', ARRAY['she', 'her', 'herself', 'hers'], 3, 'Người giới thiệu và người được giới thiệu là một, nên dùng herself.'),
  ('Mine and myself', 'Mr. Tanaka prepared the whole report by _____.', ARRAY['himself', 'he', 'his', 'him'], 1, 'By himself nghĩa là tự mình làm, không ai giúp.'),
  ('Mine and myself', 'These files are not ours, so they must be _____.', ARRAY['their', 'them', 'they', 'theirs'], 4, 'Phía sau không có danh từ. Theirs thay cho their files.'),
  ('Mine and myself', 'Please help _____ to coffee and snacks in the lobby.', ARRAY['you', 'yourselves', 'your', 'yours'], 2, 'Help yourself to là cứ tự nhiên dùng. Mời nhiều người thì dùng yourselves.'),
  ('Mine and myself', 'A colleague of _____ recommended this restaurant.', ARRAY['my', 'me', 'mine', 'myself'], 3, 'Cụm cố định: a colleague of mine, một đồng nghiệp của tôi.'),

  ('Present simple and continuous', 'The store usually _____ at nine o''clock on weekdays.', ARRAY['opens', 'open', 'is opening', 'opening'], 1, 'Usually cho biết việc lặp lại, dùng hiện tại đơn. “The store” là số ít nên thêm s.'),
  ('Present simple and continuous', 'Mr. Park is not at his desk because he _____ with a client right now.', ARRAY['meets', 'meet', 'is meeting', 'met'], 3, 'Right now cho biết việc đang diễn ra: is meeting.'),
  ('Present simple and continuous', 'The elevator is out of order, so everyone _____ the stairs today.', ARRAY['use', 'is using', 'are using', 'using'], 2, 'Việc tạm thời trong hôm nay thì dùng tiếp diễn. Everyone là số ít nên đi với is.'),
  ('Present simple and continuous', 'This train _____ at every station on the line.', ARRAY['stop', 'stopping', 'are stopping', 'stops'], 4, 'Đây là việc luôn như vậy, dùng hiện tại đơn. “This train” là số ít nên thêm s.'),
  ('Present simple and continuous', 'Ms. Diaz _____ three bakeries in this city.', ARRAY['owns', 'own', 'is owning', 'owning'], 1, 'Own (sở hữu) không dùng dạng tiếp diễn. Ms. Diaz là số ít nên thêm s.'),
  ('Present simple and continuous', 'Look! The workers _____ a new sign on the building.', ARRAY['puts up', 'putting up', 'are putting up', 'has put up'], 3, 'Look! cho biết việc đang diễn ra trước mắt: are putting up.'),
  ('Present simple and continuous', 'The bank _____ on Sundays, so please come on Monday.', ARRAY['do not open', 'does not open', 'is not open it', 'not opens'], 2, 'On Sundays là việc lặp lại, dùng hiện tại đơn. Phủ định của số ít là does not + nguyên mẫu.'),

  ('Will, and time clauses', 'I will send you the file as soon as I _____ it.', ARRAY['will finish', 'finish', 'finished', 'finishing'], 2, 'Sau as soon as nói về tương lai, dùng hiện tại đơn.'),
  ('Will, and time clauses', 'The new branch _____ next month.', ARRAY['opened', 'has opened', 'opening', 'will open'], 4, 'Next month là tương lai: will open.'),
  ('Will, and time clauses', 'Please turn off the lights before you _____ the office.', ARRAY['leave', 'will leave', 'left', 'leaving'], 1, 'Sau before + chủ ngữ, nói về tương lai thì dùng hiện tại đơn.'),
  ('Will, and time clauses', 'We will not start the meeting until everyone _____ here.', ARRAY['will be', 'be', 'is', 'are'], 3, 'Sau until không dùng will. Everyone là số ít nên dùng is.'),
  ('Will, and time clauses', 'When the package arrives, the front desk _____ you.', ARRAY['called', 'will call', 'has called', 'calling'], 2, 'Vế có when đã ở hiện tại, vế còn lại dùng will.'),
  ('Will, and time clauses', 'After the guests _____ tomorrow, we will clean the hall.', ARRAY['left', 'will leave', 'leaving', 'leave'], 4, 'Sau after nói về tương lai, dùng hiện tại đơn. Guests là số nhiều nên không thêm s.'),
  ('Will, and time clauses', 'Mr. Reed will retire when he _____ 65 next year.', ARRAY['turns', 'will turn', 'turned', 'turning'], 1, 'Sau when nói về tương lai, dùng hiện tại đơn. He nên thêm s.'),

  ('Since, ago, already', 'The accounting team has not sent the invoice _____.', ARRAY['already', 'ago', 'yet', 'since'], 3, 'Câu phủ định với has not: “vẫn chưa” là yet, đứng cuối câu.'),

  ('Find the real subject', 'The list of new products _____ on the website.', ARRAY['are', 'is', 'have', 'were'], 2, 'Chủ ngữ là the list, số ít. Of new products chỉ tả thêm.'),
  ('Find the real subject', 'The employees at the front desk _____ a uniform.', ARRAY['wears', 'is wearing', 'wear', 'has worn'], 3, 'Chủ ngữ là the employees, số nhiều. At the front desk chỉ tả thêm.'),
  ('Find the real subject', 'Ms. Grant, along with two assistants, _____ the trade show every year.', ARRAY['attends', 'attend', 'are attending', 'have attended'], 1, 'Along with two assistants không tính vào chủ ngữ. Ms. Grant là số ít và có every year: attends.'),
  ('Find the real subject', 'The results of the customer survey _____ better than last year.', ARRAY['is', 'was', 'has been', 'are'], 4, 'Chủ ngữ là the results, số nhiều. Survey chỉ là danh từ đứng gần để đánh lừa.'),
  ('Find the real subject', 'The man who manages these hotels _____ in Singapore.', ARRAY['live', 'lives', 'are living', 'have lived'], 2, 'Chủ ngữ là the man, số ít. Who manages these hotels chỉ tả thêm.'),

  ('Passive in each tense', 'The conference room is _____ right now, so please use Room 3.', ARRAY['cleaning', 'being cleaned', 'been cleaned', 'to clean'], 2, 'Phòng đang được dọn ngay lúc này: is being + quá khứ phân từ.'),
  ('Passive in each tense', 'All orders _____ within two days of payment.', ARRAY['will ship', 'have shipping', 'will be shipped', 'be shipped'], 3, 'Đơn hàng được gửi đi: will + be + quá khứ phân từ.'),

  ('Look for the object', 'The company _____ a new office in Da Nang last month.', ARRAY['was opened', 'opened', 'has been opened', 'is opened'], 2, 'Phía sau có tân ngữ “a new office” nên là câu chủ động. Last month là quá khứ đơn.'),
  ('Look for the object', 'The new office _____ last month.', ARRAY['opening', 'has opened', 'be opened', 'was opened'], 4, 'Phía sau không có tân ngữ, và văn phòng được mở ra: was opened. Has không đi với last month.'),
  ('Look for the object', 'A small accident _____ in the parking lot yesterday.', ARRAY['happened', 'was happened', 'has been happened', 'happening'], 1, 'Happen không có tân ngữ nên không bao giờ dùng bị động.'),
  ('Look for the object', 'Every new employee _____ a free laptop on the first day.', ARRAY['gives', 'giving', 'is given', 'has given'], 3, 'Nhân viên được phát máy. Give có hai tân ngữ nên câu bị động vẫn còn danh từ phía sau.'),
  ('Look for the object', 'The technician _____ the printer this morning.', ARRAY['was repaired', 'repaired', 'is repaired', 'has been repaired'], 2, 'Phía sau có tân ngữ “the printer” nên là câu chủ động: repaired.'),

  ('Who, which, that', 'The engineer _____ designed this bridge is from Korea.', ARRAY['which', 'whom', 'who', 'whose'], 3, 'The engineer là người và chỗ trống làm chủ ngữ của designed: who.'),
  ('Who, which, that', 'The report, _____ was sent yesterday, has two mistakes.', ARRAY['which', 'that', 'who', 'what'], 1, 'The report là vật. Sau dấu phẩy không dùng that nên chọn which.'),

  ('Whose, where, when', 'The hotel _____ we stayed last summer is now closed.', ARRAY['which', 'where', 'whose', 'when'], 2, '“We stayed last summer” đã đủ ý và the hotel là nơi chốn: where.'),
  ('Whose, where, when', 'Customers _____ orders are late will get a discount.', ARRAY['who', 'whom', 'which', 'whose'], 4, 'Đơn hàng của khách: whose + danh từ orders.'),
  ('Whose, where, when', 'Friday is the day _____ most employees work from home.', ARRAY['when', 'where', 'which', 'whose'], 1, 'Câu phía sau đã đủ ý và the day là thời gian: when.'),
  ('Whose, where, when', 'The museum _____ we visited yesterday was free.', ARRAY['where', 'when', 'which', 'whose'], 3, 'Visited còn thiếu tân ngữ, nên dùng which. Where chỉ dùng khi câu sau đã đủ ý.'),

  ('Shorter with -ing and -ed', 'The products _____ in this factory are sold in Japan.', ARRAY['make', 'made', 'making', 'are made'], 2, 'Sản phẩm được làm ra, và câu đã có động từ chính là are sold: made.'),
  ('Shorter with -ing and -ed', 'Anyone _____ to join the trip should sign up by Friday.', ARRAY['wishes', 'wished', 'is wishing', 'wishing'], 4, 'Câu đã có động từ chính là should sign up. Người tự muốn nên dùng wishing.'),
  ('Shorter with -ing and -ed', 'The documents _____ to this email are private.', ARRAY['attached', 'attaching', 'attach', 'are attached'], 1, 'Tài liệu được đính kèm, bị động: attached.'),
  ('Shorter with -ing and -ed', 'Passengers _____ to London should go to Gate 5.', ARRAY['travel', 'traveled', 'traveling', 'are traveling'], 3, 'Hành khách tự đi và câu đã có động từ chính là should go: traveling.'),

  ('If, types 1 and 2', 'If you _____ before Friday, you will get a discount.', ARRAY['will order', 'order', 'ordered', 'ordering'], 2, 'Vế kia có will get, nên vế if dùng hiện tại đơn.'),
  ('If, types 1 and 2', 'If I had more time, I _____ a cooking class.', ARRAY['will take', 'take', 'took', 'would take'], 4, 'Vế if ở quá khứ (had) nói điều không có thật, vế kia dùng would + nguyên mẫu.'),
  ('If, types 1 and 2', 'We will miss the train _____ we leave now.', ARRAY['unless', 'if', 'because of', 'in case'], 1, 'Trừ khi đi ngay thì sẽ lỡ tàu: unless.'),

  ('If sentences without if', '_____ you have any questions, please contact our office.', ARRAY['Had', 'Were', 'Should', 'Would'], 3, 'Should you have nghĩa là if you should have, nếu bạn có. Động từ have ở nguyên mẫu nên không dùng had.'),
  ('If sentences without if', '_____ we known about the delay, we would have taken another flight.', ARRAY['Had', 'Should', 'Were', 'Have'], 1, 'Vế kia có would have taken. If we had known bỏ if thành had we known.'),
  ('If sentences without if', '_____ I in your position, I would accept the offer.', ARRAY['Should', 'Were', 'Had', 'Am'], 2, 'If I were bỏ if thành were I. Điều này không có thật ở hiện tại nên vế kia dùng would.'),
  ('If sentences without if', 'Should the machine _____ working, press the red button.', ARRAY['stops', 'stopped', 'stopping', 'stop'], 4, 'Sau should + chủ ngữ, động từ giữ nguyên mẫu: stop.'),
  ('If sentences without if', 'Had the order arrived on time, we _____ the customer.', ARRAY['will not lose', 'would not have lost', 'do not lose', 'had not lost'], 2, 'Had the order arrived nói điều không có thật trong quá khứ, vế kia dùng would have + quá khứ phân từ.'),
  ('If sentences without if', 'Please call this number should you _____ any help.', ARRAY['needed', 'needs', 'need', 'needing'], 3, 'Phần có should có thể nằm cuối câu. Sau should you là nguyên mẫu: need.'),
  ('If sentences without if', '_____ Mr. Bell checked the address, the package would not have been lost.', ARRAY['Had', 'Should', 'Were', 'If'], 1, 'Vế kia có would not have been lost, nên là had + chủ ngữ + quá khứ phân từ. Nếu dùng if thì phải là if Mr. Bell had checked.'),
  ('If sentences without if', 'Were the price lower, more people _____ this car.', ARRAY['will buy', 'buy', 'bought', 'would buy'], 4, 'Were the price lower nghĩa là nếu giá thấp hơn, không có thật ở hiện tại, nên dùng would + nguyên mẫu.'),

  ('Suggest that he go', 'The doctor suggested that Mr. Ross _____ more water.', ARRAY['drinks', 'drink', 'drinking', 'to drink'], 2, 'Sau suggest that, động từ giữ nguyên mẫu dù chủ ngữ là số ít.'),
  ('Suggest that he go', 'It is important that every form _____ signed.', ARRAY['is being', 'are', 'be', 'being'], 3, 'Sau it is important that dùng nguyên mẫu. Mẫu bị động là be signed.'),
  ('Suggest that he go', 'The manager asked that the meeting _____ to Monday.', ARRAY['be moved', 'moves', 'moving', 'to move'], 1, 'Ask that mang ý yêu cầu nên dùng nguyên mẫu. Cuộc họp được dời: be moved.'),
  ('Suggest that he go', 'We recommend that she _____ early to avoid the traffic.', ARRAY['leaves', 'left', 'leaving', 'leave'], 4, 'Sau recommend that, động từ giữ nguyên mẫu: she leave.'),
  ('Suggest that he go', 'Hotel rules require that guests _____ smoke in their rooms.', ARRAY['do not', 'not', 'are not', 'not to'], 2, 'Phủ định sau require that chỉ cần not + nguyên mẫu: not smoke.'),

  ('Adjective + preposition', 'Ms. Ito is responsible _____ the company website.', ARRAY['of', 'to', 'for', 'with'], 3, 'Responsible for là chịu trách nhiệm về.'),
  ('Adjective + preposition', 'All drivers should be familiar _____ the safety rules.', ARRAY['with', 'to', 'of', 'in'], 1, 'Người quen thuộc với điều gì thì dùng familiar with.'),
  ('Adjective + preposition', 'Employees who have worked here for a year are eligible _____ a bonus.', ARRAY['of', 'for', 'in', 'about'], 2, 'Eligible for là đủ điều kiện nhận.'),
  ('Adjective + preposition', 'Please make sure all visitors are aware _____ the new rules.', ARRAY['with', 'to', 'for', 'of'], 4, 'Aware of là biết về điều gì.'),

  ('When using, while waiting', 'Please wear safety glasses when _____ this machine.', ARRAY['use', 'using', 'used', 'uses'], 2, 'Bỏ chủ ngữ you sau when thì động từ thêm -ing: when using.'),
  ('When using, while waiting', 'Mr. Shah read a magazine _____ waiting for his flight.', ARRAY['during', 'since', 'while', 'for'], 3, 'While + -ing: trong lúc đang chờ. During chỉ đi với danh từ.'),
  ('When using, while waiting', 'Check the address carefully before _____ the package.', ARRAY['sending', 'send', 'sent', 'to send'], 1, 'Sau before, khi không có chủ ngữ thì động từ thêm -ing.'),
  ('When using, while waiting', 'As _____ in yesterday''s meeting, the office will close early on Friday.', ARRAY['discuss', 'discussing', 'to discuss', 'discussed'], 4, 'As discussed nghĩa là như đã được bàn, dùng quá khứ phân từ.'),
  ('When using, while waiting', 'If _____ in a cool place, this medicine lasts for two years.', ARRAY['keep', 'kept', 'keeping', 'to keep'], 2, 'Thuốc được giữ ở nơi mát, bị động: if kept.'),
  ('When using, while waiting', 'After _____ the contract, both sides shook hands.', ARRAY['sign', 'signed', 'signing', 'signs'], 3, 'Sau after, khi không có chủ ngữ thì động từ thêm -ing.')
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
