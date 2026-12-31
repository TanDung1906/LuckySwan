import { useData } from "../use-data";

/** What the AI answers when it solves the question itself. The admin decides, so nothing is chosen for them. */
export function Suggestion({ id }: { id: number }) {
  const { data, error } = useData<{ answer: string; explanation: string }>(`/api/admin/questions/${id}/suggestion`);
  return (
    <div className="suggestion" role="status">
      {data ? (
        <>
          <strong>The AI thinks the answer is <mark>{data.answer}</mark></strong>
          <p lang="vi">{data.explanation}</p>
          <p className="soft">This is only a hint, the AI can be wrong. Follow the answer key in the book.</p>
        </>
      ) : (
        <p className="soft">{error ? "The AI cannot answer right now. Open this question again later." : "The AI is solving this question..."}</p>
      )}
    </div>
  );
}
