import { meaningOf } from "../language";

/** A name the learner reads in English in both languages. The mouse, or Tab, shows what it means. A phone shows it below. */
export function EnglishName({ children }: { children: string }) {
  const meaning = meaningOf(children);
  return <span className="english" lang="en">{children}{meaning && <span className="gloss" lang="vi">{meaning}</span>}</span>;
}
