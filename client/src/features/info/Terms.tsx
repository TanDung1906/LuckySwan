import { getLanguage } from "../../shared/language";
import "./info.css";

/** shortcut: plain house rules, let someone who knows the law read them before the site opens to everyone */
export const Terms = () => (getLanguage() === "vi" ? <Vietnamese /> : <English />);

function English() {
  return (
    <main className="wrap info">
      <title>Terms - LuckySwan</title>
      <h1>Terms</h1>
      <p className="lead">A few simple rules for using LuckySwan.</p>
      <h2>Your account</h2>
      <p>Use your own email and keep your password to yourself. One account is for one person.</p>
      <h2>Fair use</h2>
      <ul>
        <li>Use the tests for your own study. Do not copy them, sell them or put them on other sites.</li>
        <li>Do not try to break the site or open other people’s accounts.</li>
        <li>We can block an account that breaks these rules.</li>
      </ul>
      <h2>Scores</h2>
      <p>Our scores are estimates. We cannot promise that you will get the same score in a real test.</p>
      <h2>The site</h2>
      <p>We are still building LuckySwan. Pages can change, and the site can be closed for a while when we repair it.</p>
      <h2>Trademarks</h2>
      <p>TOEIC is a trademark of ETS. LuckySwan is not affiliated with ETS, and ETS has not checked or approved this site.</p>
    </main>
  );
}

function Vietnamese() {
  return (
    <main className="wrap info">
      <title>Điều khoản - LuckySwan</title>
      <h1>Điều khoản</h1>
      <p className="lead">Vài quy định đơn giản khi dùng LuckySwan.</p>
      <h2>Tài khoản của bạn</h2>
      <p>Dùng email của chính bạn và giữ mật khẩu cho riêng mình. Mỗi tài khoản dành cho một người.</p>
      <h2>Dùng đúng cách</h2>
      <ul>
        <li>Đề thi dùng để tự học. Không sao chép, bán hoặc đăng lên trang khác.</li>
        <li>Không tìm cách phá trang web hoặc mở tài khoản của người khác.</li>
        <li>Chúng mình có thể khoá tài khoản vi phạm.</li>
      </ul>
      <h2>Điểm số</h2>
      <p>Điểm ở đây là điểm ước tính. Chúng mình không hứa bạn sẽ được đúng điểm đó khi thi thật.</p>
      <h2>Trang web</h2>
      <p>LuckySwan vẫn đang được xây. Các trang có thể thay đổi, và web có thể tạm đóng khi sửa chữa.</p>
      <h2>Nhãn hiệu</h2>
      <p>TOEIC là nhãn hiệu của ETS. LuckySwan không liên kết với ETS, và ETS chưa kiểm tra hay phê duyệt trang này.</p>
    </main>
  );
}
