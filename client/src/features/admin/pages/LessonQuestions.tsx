import { useState } from "react";
import { Link, useParams } from "react-router";
import { levels, stages } from "../../../shared/stages";
import { LessonQuestion, type Question } from "../components/LessonQuestion";
import { SearchBox } from "../../../shared/components/SearchBox";
import { useData } from "../use-data";
import "../admin.css";

/** All questions of one lesson, to read, correct or hide. */
export function LessonQuestions() {
  const { lessonId } = useParams();
  const [search, setSearch] = useState("");
  const { data, error, load } = useData<{ title: string; level: number; stage: number; questions: Question[] }>(`/api/admin/lessons/${lessonId}`);
  const found = data?.questions.filter((one) =>
    [one.prompt, one.passage, one.source, one.explanation, ...one.accepted, ...one.choices.map(({ content }) => content)].join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  const hidden = data?.questions.filter((one) => one.isHidden).length ?? 0;

  return (
    <>
      <title>{`${data?.title ?? "Lesson"} - LuckySwan admin`}</title>
      <div className="title-line">
        <Link className="back" to="/admin/lessons" aria-label="Back to lessons">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
        </Link>
        <h1>{data?.title}</h1>
      </div>
      <p className="error" role="alert">{error}</p>
      {data && (
        <>
          <p className="soft">
            {levels[data.level - 1]?.name}, {stages[data.stage]?.name}. {data.questions.length - hidden} questions{hidden > 0 && `, ${hidden} hidden`}.
          </p>
          <div className="filters"><SearchBox label="Find words in a question" onSearch={setSearch} /></div>
          {found?.length === 0 && <p className="soft">No question matches.</p>}
          <ul className="lesson-questions">{found?.map((one) => <LessonQuestion key={one.id} question={one} onChanged={load} />)}</ul>
        </>
      )}
    </>
  );
}
