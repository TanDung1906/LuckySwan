import { Link } from "react-router";
import { DucklingFromSide } from "../../shared/components/Cygnet";
import { getLanguage } from "../../shared/language";
import "./info.css";

export const About = () => (getLanguage() === "vi" ? <Vietnamese /> : <English />);

function English() {
  return (
    <main className="wrap info">
      <title>About us - LuckySwan</title>
      <h1>About us</h1>
      <p className="lead">LuckySwan helps you get ready for TOEIC, a little every day.</p>
      <svg className="info-duck" viewBox="-6 -24 86 88" aria-hidden="true"><DucklingFromSide /></svg>
      <h2>Why we made it</h2>
      <p>LuckySwan began as the personal project of one developer in Vietnam, who wanted to learn code and English at the same time. Most practice sites gave a score and stopped there. We wanted a place that also shows which parts are weak and what to do next.</p>
      <h2>Why a swan</h2>
      <p>Everyone starts as a duckling. Ours already wears a swan ring and keeps swimming. With enough small days, it will be a swan too.</p>
      <h2>What you can do now</h2>
      <ul>
        <li>Take a full test to find your level.</li>
        <li>Learn one small lesson and one topic of words a day, and see each answer at once.</li>
        <li>Test yourself again with a clock, like on the real day.</li>
      </ul>
      <h2>What comes later</h2>
      <p>A goal with a date, more practice for your weak parts, speaking with the duckling, and IELTS.</p>
      <h2>Where the words come from</h2>
      <p>Our words are chosen from the <a href="https://www.newgeneralservicelist.com">New General Service List 1.2</a> (Browne, Culligan and Phillips) and the TOEIC Service List 1.2 (Browne and Culligan), under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. We sorted them into our own topics and added a few phrases. Our word list is shared under the same licence.</p>
      <p><Link className="button main" to="/">Start</Link></p>
    </main>
  );
}

function Vietnamese() {
  return (
    <main className="wrap info">
      <title>Giới thiệu - LuckySwan</title>
      <h1>Giới thiệu</h1>
      <p className="lead">LuckySwan giúp bạn luyện thi TOEIC, mỗi ngày một chút.</p>
      <svg className="info-duck" viewBox="-6 -24 86 88" aria-hidden="true"><DucklingFromSide /></svg>
      <h2>Vì sao có trang web này</h2>
      <p>LuckySwan bắt đầu từ dự án cá nhân của một lập trình viên ở Việt Nam, muốn học code và tiếng Anh cùng một lúc. Phần lớn trang luyện thi cho điểm rồi dừng ở đó. Chúng mình muốn một nơi chỉ ra cả phần còn yếu và việc nên làm tiếp theo.</p>
      <h2>Vì sao là thiên nga</h2>
      <p>Ai cũng bắt đầu là một chú vịt con. Vịt con của chúng mình đeo sẵn phao thiên nga và cứ thế bơi. Đủ những ngày nhỏ, vịt con cũng sẽ thành thiên nga.</p>
      <h2>Bây giờ bạn làm được gì</h2>
      <ul>
        <li>Làm một đề đầy đủ để biết trình độ.</li>
        <li>Mỗi ngày học một bài nhỏ và một chủ đề từ vựng, làm xong thấy đáp án ngay.</li>
        <li>Thi thử lại có tính giờ, như ngày thi thật.</li>
      </ul>
      <h2>Sắp tới có gì</h2>
      <p>Đặt mục tiêu theo ngày, luyện thêm phần còn yếu, nói chuyện với vịt con, và IELTS.</p>
      <h2>Nguồn từ vựng</h2>
      <p>Từ vựng được chọn từ <a href="https://www.newgeneralservicelist.com">New General Service List 1.2</a> (Browne, Culligan và Phillips) và TOEIC Service List 1.2 (Browne và Culligan), theo giấy phép <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Chúng mình xếp lại theo chủ đề riêng và thêm một số cụm từ. Danh sách từ của chúng mình được chia sẻ theo cùng giấy phép.</p>
      <p><Link className="button main" to="/">Bắt đầu</Link></p>
    </main>
  );
}
