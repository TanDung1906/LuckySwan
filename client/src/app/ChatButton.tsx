import { Cygnet } from "../shared/components/Cygnet";
import { notify } from "../shared/notify";

/** shortcut: only the button, open the real chat here once it exists */
export function ChatButton() {
  return (
    <button type="button" className="chat-button" aria-label="Chat with the duckling" onClick={() => notify("Chat is coming soon.")}>
      <Cygnet sleepy />
    </button>
  );
}
