import type { ReactNode } from "react";
import { Link, useOutletContext } from "react-router";
import { DucklingFromSide } from "../../shared/components/Cygnet";
import { Egg } from "../../shared/components/Egg";
import { getLanguage, t } from "../../shared/language";
import type { User } from "../../shared/user";
import swanFamily from "../../shared/assets/swan-family.svg";
import "./info.css";

const site = "https://www.newgeneralservicelist.com";
const licence = <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>;

export const About = () => (getLanguage() === "vi" ? <Vietnamese /> : <English />);

function English() {
  return (
    <main className="about">
      <title>About us - LuckySwan</title>
      <Lake>
        <h1>Everyone starts as a duckling</h1>
        <p>This one already wears a swan ring and keeps swimming. With enough small days, it will be a swan too.</p>
        <p>LuckySwan helps you get ready for your English exam, a little every day.</p>
      </Lake>
      <div className="wrap about-text">
        <section>
          <h2>Why I made it</h2>
          <p>LuckySwan is my personal project. I am a developer in Vietnam, and I wanted to learn code and English at the same time.</p>
          <p>Most practice sites gave me a score and stopped there. I wanted a place that also shows which parts are weak and what to do next.</p>
        </section>
        <section>
          <h2>What you can do now</h2>
          <ul>
            <li>Take a short test to find your level.</li>
            <li>Learn one small lesson and one topic of words a day, and see each answer at once.</li>
            <li>Take a full test with a clock, like on the real day.</li>
          </ul>
          <Begin />
        </section>
        <section>
          <h2>What comes next</h2>
          <p>More practice for the parts where you are weak.</p>
        </section>
        <section>
          <h2>Where the words come from</h2>
          <p>The words are chosen from the <a href={site}>New General Service List 1.2</a> (Browne, Culligan and Phillips) and the <a href={`${site}/toeic-service-list`}>TOEIC Service List 1.2</a> (Browne and Culligan), under {licence}. I sorted them into my own topics and added a few phrases. My word list is shared under the same licence.</p>
        </section>
      </div>
    </main>
  );
}

function Vietnamese() {
  return (
    <main className="about">
      <title>Giới thiệu - LuckySwan</title>
      <Lake>
        <h1>Ai cũng bắt đầu là một chú vịt con</h1>
        <p>Chú vịt này đeo sẵn phao thiên nga và cứ thế bơi. Đủ những ngày nhỏ, vịt con cũng sẽ thành thiên nga.</p>
        <p>LuckySwan giúp bạn luyện thi chứng chỉ tiếng Anh, mỗi ngày một chút.</p>
      </Lake>
      <div className="wrap about-text">
        <section>
          <h2>Vì sao mình làm trang này</h2>
          <p>LuckySwan là dự án cá nhân của mình. Mình là lập trình viên ở Việt Nam, muốn học code và tiếng Anh cùng một lúc.</p>
          <p>Phần lớn trang luyện thi cho mình điểm rồi dừng ở đó. Mình muốn một nơi chỉ ra cả phần còn yếu và việc nên làm tiếp theo.</p>
        </section>
        <section>
          <h2>Bây giờ bạn làm được gì</h2>
          <ul>
            <li>Làm bài kiểm tra ngắn để biết trình độ.</li>
            <li>Mỗi ngày học một bài nhỏ và một chủ đề từ vựng, làm xong thấy đáp án ngay.</li>
            <li>Thi thử đầy đủ có tính giờ, như ngày thi thật.</li>
          </ul>
          <Begin />
        </section>
        <section>
          <h2>Sắp tới có gì</h2>
          <p>Thêm bài luyện cho những phần bạn còn yếu.</p>
        </section>
        <section>
          <h2>Nguồn từ vựng</h2>
          <p>Từ vựng được chọn từ <a href={site}>New General Service List 1.2</a> (Browne, Culligan và Phillips) và <a href={`${site}/toeic-service-list`}>TOEIC Service List 1.2</a> (Browne và Culligan), theo giấy phép {licence}. Mình xếp lại theo chủ đề riêng và thêm một số cụm từ. Danh sách từ của mình được chia sẻ theo cùng giấy phép.</p>
        </section>
      </div>
    </main>
  );
}

/** The story of the app on the water: an egg, a duckling, and a swan. */
function Lake({ children }: { children: ReactNode }) {
  return (
    <div className="about-top">
      <div className="wrap">
        <div>{children}</div>
        <div className="about-birds" aria-hidden="true">
          <Egg />
          <svg viewBox="-6 -24 90 90"><DucklingFromSide /></svg>
          <img src={`${swanFamily}#alone`} alt="" />
        </div>
      </div>
    </div>
  );
}

/** Goes where the words on it say, for each kind of reader. */
function Begin() {
  const { user } = useOutletContext<{ user?: User }>();
  if (!user) return <Link className="button main" to="/signup">{t("Create account")}</Link>;
  return user.canLearn
    ? <Link className="button main" to="/today">{t("Start today's lesson")}</Link>
    : <Link className="button main" to="/">{t("Back to Today")}</Link>;
}
