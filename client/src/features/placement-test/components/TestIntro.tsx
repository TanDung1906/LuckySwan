import { useState } from "react";
import { useAsk } from "../../../shared/components/use-ask";
import type { Placement } from "../types";

type Props = { placement: Placement; onStart: () => Promise<void> };

export function TestIntro({ placement, onStart }: Props) {
  const [starting, setStarting] = useState(false);
  const [ask, popup] = useAsk();
  const count = (skill: string) => placement.questions.filter((question) => question.skill === skill).length;

  return (
    <main className="wrap test-intro">
      {popup}
      <h1>TOEIC placement test</h1>
      <p className="soft">Paper: {placement.title}</p>
      <dl>
        <div>
          <dt>Listening</dt>
          <dd>{count("listening")} questions. {placement.hasAudio ? "The sound plays once. You cannot pause it or go back." : "This paper has no sound."}</dd>
        </div>
        <div>
          <dt>Reading</dt>
          <dd>{count("reading")} questions in 75 minutes. It starts right after Listening, and then you cannot change your Listening answers.</dd>
        </div>
      </dl>
      <p>You can take this test once. Find a quiet place{placement.hasAudio && ", put on your headphones"} and keep enough time to finish.</p>
      <button
        type="button"
        className="main"
        disabled={starting}
        onClick={async () => {
          if (!(await ask({ title: "Start the placement test?", text: "You can take it only once, and it needs about 2 hours.", action: "Start" }))) return;
          setStarting(true);
          await onStart();
          setStarting(false);
        }}
      >
        Start the test
      </button>
    </main>
  );
}
