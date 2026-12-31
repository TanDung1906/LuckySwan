import { Example } from "./Example";
import type { LessonBody } from "./types";

/** What a lesson teaches, before the practice. */
export function LessonText({ title, body }: { title: string; body: LessonBody }) {
  return (
    <>
      <h1>{title}</h1>
      <p lang="vi">{body.intro}</p>
      <div className="cards">
        {body.cards.map(({ word, note, examples }) => (
          <div key={word}>
            <h2>{word}</h2>
            <p lang="vi">{note}</p>
            {examples.map((example) => <Example key={example} text={example} />)}
          </div>
        ))}
      </div>
      {body.details?.map(({ title: point, text, examples }) => (
        <section className="detail" key={point} lang="vi">
          <h2>{point}</h2>
          <p>{text}</p>
          {examples?.map((example) => <Example key={example} text={example} />)}
        </section>
      ))}
      {body.mistakes && (
        <section className="detail" lang="vi">
          <h2>Lỗi hay gặp</h2>
          <ul className="mistakes">
            {body.mistakes.map(({ wrong, right, why }) => (
              <li key={wrong}><s lang="en">{wrong}</s><strong lang="en">{right}</strong><span>{why}</span></li>
            ))}
          </ul>
        </section>
      )}
      <p lang="vi"><strong>Khi làm bài:</strong> {body.tip}</p>
    </>
  );
}
