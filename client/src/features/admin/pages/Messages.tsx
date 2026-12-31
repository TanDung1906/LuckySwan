import { useAsk } from "../../../shared/components/use-ask";
import { act } from "../../../shared/notify";
import { useData } from "../use-data";
import { formatTime } from "../words";
import "../admin.css";

type Message = { id: string; createdAt: string; email: string; name: string | null; text: string; done: boolean };

/** What people wrote on the Contact page. */
export function Messages() {
  const { data, error, load } = useData<Message[]>("/api/admin/messages");
  const [ask, popup] = useAsk();

  async function change(message: Message, action: "done" | "reopen" | "remove", news: string) {
    await act(`/api/admin/messages/${message.id}/${action}`, {}, news);
    await load();
  }

  return (
    <>
      <title>Messages - LuckySwan admin</title>
      {popup}
      <div className="row-line"><h1>Messages</h1><button onClick={load}>Refresh</button></div>
      <p className="error" role="alert">{error}</p>
      {data?.length === 0 && <p className="soft">No messages yet. They come from the Contact page.</p>}
      {data?.map((message) => (
        <section key={message.id} className={message.done ? "message soft" : "message"}>
          <p className="row-line">
            <span><strong>{message.name ?? "Visitor"}</strong> <span className="soft">{message.email}</span></span>
            <span className="soft">{message.done && "Done. "}{formatTime(message.createdAt)}</span>
          </p>
          <p className="message-text">{message.text}</p>
          <div className="actions">
            <a className="button" href={`mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent("Your message to LuckySwan")}`}>Answer</a>
            {message.done ? (
              <button onClick={() => change(message, "reopen", "The message is open again.")}>Open again</button>
            ) : (
              <button onClick={() => change(message, "done", "The message is done.")}>Done</button>
            )}
            <button
              onClick={async () => {
                if (await ask({ title: "Remove this message?", text: "You cannot get it back.", action: "Remove" })) await change(message, "remove", "The message is removed.");
              }}
            >
              Remove
            </button>
          </div>
        </section>
      ))}
    </>
  );
}
