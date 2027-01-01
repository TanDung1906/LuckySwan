import { Link } from "react-router";
import { getLanguage } from "../../shared/language";
import "./info.css";

/** Keep this page true: change it together with what the server saves. */
export const Privacy = () => (getLanguage() === "vi" ? <Vietnamese /> : <English />);

function English() {
  return (
    <main className="wrap info">
      <title>Privacy - LuckySwan</title>
      <h1>Privacy</h1>
      <p className="lead">We save only what the site needs to work. We do not sell it and we show no ads.</p>
      <h2>What we save</h2>
      <ul>
        <li><strong>Your account:</strong> your name, your email, your phone number if you gave one, and the certificate, language and voice you chose. We never save your password itself, only a scrambled form of it.</li>
        <li><strong>Your study:</strong> the tests you take, your answers and when you gave them.</li>
        <li><strong>Your messages:</strong> what you write on the Contact page and the email for our answer.</li>
        <li><strong>A record of actions:</strong> for example when you sign in or set a new password. It helps us find problems, and we remove it after about 90 days.</li>
        <li><strong>Sign-in limits:</strong> to stop password guessing, we count tries by email and IP address. We keep them only in scrambled form, for about 1 day.</li>
      </ul>
      <h2>Cookies</h2>
      <p>We use one cookie. It keeps you signed in for up to 1 day, or 30 days if you choose “Keep me signed in”. Your browser also remembers your language. We use no cookies to follow you.</p>
      <h2>Who else is involved</h2>
      <ul>
        <li>Gmail sends our emails, so Google handles your email address and the code in them.</li>
        <li>The letters on this site come from Google Fonts, so Google can see your IP address.</li>
      </ul>
      <h2>Who can see your data</h2>
      <p>The people who run LuckySwan can see your account and your study. Other learners cannot see anything about you.</p>
      <h2>Remove your data</h2>
      <p>Write to us on the <Link to="/contact">Contact</Link> page and we remove your account with everything in it.</p>
    </main>
  );
}

function Vietnamese() {
  return (
    <main className="wrap info">
      <title>Quyền riêng tư - LuckySwan</title>
      <h1>Quyền riêng tư</h1>
      <p className="lead">Chúng mình chỉ lưu những gì trang web cần để chạy. Không bán dữ liệu và không có quảng cáo.</p>
      <h2>Chúng mình lưu gì</h2>
      <ul>
        <li><strong>Tài khoản:</strong> tên, email, số điện thoại nếu bạn có điền, chứng chỉ, ngôn ngữ và giọng đọc bạn chọn. Mật khẩu không bao giờ được lưu nguyên văn, chỉ lưu bản đã xáo trộn.</li>
        <li><strong>Việc học:</strong> những bài bạn làm, câu trả lời và thời điểm trả lời.</li>
        <li><strong>Tin nhắn:</strong> những gì bạn viết ở trang Liên hệ và email để chúng mình trả lời.</li>
        <li><strong>Nhật ký thao tác:</strong> ví dụ khi bạn đăng nhập hoặc đặt mật khẩu mới. Nhật ký giúp tìm lỗi và được xoá sau khoảng 90 ngày.</li>
        <li><strong>Giới hạn đăng nhập:</strong> để chặn đoán mật khẩu, chúng mình đếm số lần thử theo email và địa chỉ IP. Chỉ lưu bản đã xáo trộn, trong khoảng 1 ngày.</li>
      </ul>
      <h2>Cookie</h2>
      <p>Chúng mình dùng một cookie để giữ bạn đăng nhập tối đa 1 ngày, hoặc 30 ngày nếu bạn chọn “Giữ đăng nhập”. Trình duyệt cũng nhớ ngôn ngữ bạn chọn. Không có cookie nào để theo dõi bạn.</p>
      <h2>Còn ai liên quan</h2>
      <ul>
        <li>Gmail gửi email cho chúng mình, nên Google xử lý địa chỉ email của bạn và mã trong thư.</li>
        <li>Phông chữ của trang lấy từ Google Fonts, nên Google có thể thấy địa chỉ IP của bạn.</li>
      </ul>
      <h2>Ai xem được dữ liệu của bạn</h2>
      <p>Người quản lý LuckySwan xem được tài khoản và việc học của bạn. Người học khác không xem được gì về bạn.</p>
      <h2>Xoá dữ liệu</h2>
      <p>Bạn viết cho chúng mình ở trang <Link to="/contact">Liên hệ</Link>, chúng mình sẽ xoá tài khoản cùng mọi thứ trong đó.</p>
    </main>
  );
}
