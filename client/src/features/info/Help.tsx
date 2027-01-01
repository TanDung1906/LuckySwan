import { Link } from "react-router";
import { getLanguage } from "../../shared/language";
import "./info.css";

export const Help = () => (getLanguage() === "vi" ? <Vietnamese /> : <English />);

function English() {
  return (
    <main className="wrap info">
      <title>Help - LuckySwan</title>
      <h1>Help</h1>
      <p className="lead">Short answers to common questions.</p>
      <details>
        <summary>Is my score an official score?</summary>
        <p>No. It is our estimate from your correct answers. Only the real exam gives you an official score.</p>
      </details>
      <details>
        <summary>What do the flowers in Learn mean?</summary>
        <p>A leaf is a new lesson. Get 80% right and it grows a bud. Do well again on another day and the flower opens: now you know it. Later we ask you again, so you do not forget. A bad day never closes a flower.</p>
      </details>
      <details>
        <summary>Why do I see only the test?</summary>
        <p>The test shows your level, and then Learn and Words open. You can also skip it on the Today page. Then you start with the first lesson for beginners.</p>
      </details>
      <details>
        <summary>What do I do each day?</summary>
        <p>First we ask you what you learned before. Then you get one topic of new words and one new lesson, and you practice both together. On the weekend we go over the whole week, and on the last weekend of a month over the whole month.</p>
      </details>
      <details>
        <summary>I closed the page during a test. Is my work lost?</summary>
        <p>No. Every answer is saved at once. Open <Link to="/tests">Tests</Link> and go on. The short level test has no clock. In a full test, the clock of Reading does not stop while you are away.</p>
      </details>
      <details>
        <summary>Why does the full test fill my screen?</summary>
        <p>It works like the real exam, so you stay on one screen until the end. Leaving it, or using copy and paste, gives a warning. The third time your test is handed in, and what you answered is marked. If the page closes by accident, the first time does not count. A test is open on one device at a time.</p>
      </details>
      <details>
        <summary>Can I take a test again?</summary>
        <p>Yes, as often as you like. Each time you get other papers, until you have seen them all. The level test has 3 tries a day, with new questions. An empty paper gives a warning, and the second one closes the test for 3 days. You never lose a level.</p>
      </details>
      <details>
        <summary>The code did not come to my email.</summary>
        <p>Look in your spam folder. A code works for 3 minutes, then you can ask for a new one. After 3 codes you wait 24 hours.</p>
      </details>
      <details>
        <summary>I forgot my password.</summary>
        <p>Go to <Link to="/forgot-password">Forgot your password?</Link> We send a code to your email, and then you choose a new password.</p>
      </details>
      <p className="more">Did not find your answer? <Link className="button small" to="/contact">Write to us</Link></p>
    </main>
  );
}

function Vietnamese() {
  return (
    <main className="wrap info">
      <title>Trợ giúp - LuckySwan</title>
      <h1>Trợ giúp</h1>
      <p className="lead">Trả lời ngắn cho những câu hay gặp.</p>
      <details>
        <summary>Điểm ở đây có phải điểm chính thức không?</summary>
        <p>Không. Đây là điểm ước tính từ số câu bạn làm đúng. Chỉ kỳ thi thật mới cho điểm chính thức.</p>
      </details>
      <details>
        <summary>Những bông hoa trong Bài học nghĩa là gì?</summary>
        <p>Chiếc lá là bài mới. Làm đúng 80% thì lá mọc nụ. Hôm khác làm tốt lần nữa thì hoa nở, nghĩa là bạn đã thuộc. Sau đó mình vẫn hỏi lại để bạn không quên. Hôm nào làm chưa tốt thì hoa vẫn nở.</p>
      </details>
      <details>
        <summary>Sao mình chỉ thấy bài test?</summary>
        <p>Bài test cho biết trình độ của bạn, làm xong thì Bài học và Từ vựng sẽ mở. Bạn cũng có thể bỏ qua ở trang Hôm nay. Khi đó bạn học từ bài đầu tiên cho người mới.</p>
      </details>
      <details>
        <summary>Mỗi ngày mình học những gì?</summary>
        <p>Đầu tiên là kiểm tra bài cũ. Sau đó bạn học một chủ đề từ mới, một bài mới, rồi luyện cả hai cùng nhau. Cuối tuần ôn lại cả tuần, cuối tuần cuối cùng của tháng ôn lại cả tháng.</p>
      </details>
      <details>
        <summary>Mình lỡ đóng trang khi đang làm bài thi. Có mất bài không?</summary>
        <p>Không. Câu trả lời nào cũng được lưu ngay. Bạn mở <Link to="/tests">Thi thử</Link> rồi làm tiếp. Bài tìm mức và bài thi lên cấp không tính giờ. Riêng thi thử đầy đủ thì đồng hồ Reading vẫn chạy khi bạn đi vắng.</p>
      </details>
      <details>
        <summary>Sao thi thử đầy đủ lại hiện toàn màn hình?</summary>
        <p>Để giống thi thật, bạn ở nguyên một màn hình đến hết bài. Rời màn hình hoặc dùng copy, dán sẽ bị nhắc. Đến lần thứ ba thì bài tự nộp, các câu đã làm vẫn được chấm. Lỡ đóng trang thì lần đầu được bỏ qua. Mỗi bài chỉ mở trên một máy.</p>
      </details>
      <details>
        <summary>Mình thi thử lại được không?</summary>
        <p>Được, bao nhiêu lần cũng được. Mỗi lần là một đề khác, cho đến khi bạn làm hết các đề. Bài tìm mức và bài thi lên cấp làm được 3 lần mỗi ngày, câu hỏi luôn mới. Nộp giấy trắng lần đầu sẽ bị cảnh báo, lần hai thì bị khoá 3 ngày. Bạn không bao giờ bị tụt cấp.</p>
      </details>
      <details>
        <summary>Mình không nhận được mã trong email.</summary>
        <p>Bạn xem thử thư mục spam. Mỗi mã dùng được trong 3 phút, sau đó bạn xin mã mới. Hết 3 mã thì phải chờ 24 giờ.</p>
      </details>
      <details>
        <summary>Mình quên mật khẩu.</summary>
        <p>Bạn vào <Link to="/forgot-password">Quên mật khẩu?</Link> Chúng mình gửi mã tới email, rồi bạn đặt mật khẩu mới.</p>
      </details>
      <p className="more">Chưa thấy câu trả lời? <Link className="button small" to="/contact">Viết cho chúng mình</Link></p>
    </main>
  );
}
