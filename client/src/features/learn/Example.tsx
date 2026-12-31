import { useOutletContext } from "react-router";
import type { UserContext } from "../../shared/user";
import { canSpeak, speak } from "./speak";
import { t } from "../../shared/language";

/** Reads the text in the accent the learner chose. `sound` is the address of its recording, without the accent. */
export function Listen({ text, label = t("Listen"), sound }: { text: string; label?: string; sound?: string }) {
  const { user } = useOutletContext<UserContext>();
  return (sound || canSpeak) && <button type="button" className="listen" aria-label={label} onClick={() => speak(text, user.accent, sound)}><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1v12l10-6z" /></svg></button>;
}

/** A sentence with a button to hear it. **...** marks the words to look at. */
export function Example({ text, sound }: { text: string; sound?: string }) {
  return (
    <p className="example" lang="en">
      <Listen text={text.replaceAll("**", "")} sound={sound} />
      <span>{text.split("**").map((piece, index) => (index % 2 ? <mark key={index}>{piece}</mark> : piece))}</span>
    </p>
  );
}
