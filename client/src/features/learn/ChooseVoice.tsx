import { useOutletContext } from "react-router";
import { post } from "../../shared/api";
import { notify } from "../../shared/notify";
import type { Accent, UserContext } from "../../shared/user";
import { t, type Text } from "../../shared/language";

const names: Record<Accent, Text> = { us: "American", uk: "British" };

/** The accent of every sound in Learn and Words. The account remembers it. */
export function ChooseVoice({ onChoose }: { onChoose: (accent: Accent) => void }) {
  const { user, setUser } = useOutletContext<UserContext>();
  async function choose(accent: Accent) {
    setUser({ ...user, accent });
    onChoose(accent);
    const { status } = await post("/api/words/accent", { accent });
    if (status === 204) return notify(t(accent === "us" ? "You hear the American voice now." : "You hear the British voice now."));
    setUser(user);
    notify(t("We could not save the voice. Try again."), "error");
  }
  return (
    <label className="voice">
      {t("Voice")}
      <select value={user.accent} onChange={(event) => choose(event.target.value as Accent)}>
        {Object.entries(names).map(([accent, name]) => <option key={accent} value={accent}>{t(name)}</option>)}
      </select>
    </label>
  );
}
