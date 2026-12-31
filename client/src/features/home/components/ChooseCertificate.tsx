import { useEffect, useRef, useState } from "react";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { t, tName } from "../../../shared/language";

type Certificate = { id: number; name: string; description: string; isReady: boolean };
type Props = { current: string | null; onChoose: (name: string) => void; onClose: () => void };

/** A pop-up with the certificates. It is open while it is on the page. */
export function ChooseCertificate({ current, onChoose, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [certificates, setCertificates] = useState<Certificate[]>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    dialog.current?.showModal();
    async function load() {
      const response = await fetch("/api/certificates");
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setCertificates(await response.json());
    }
    load().catch(() => setError(t("We could not load the certificates. Close this and try again.")));
  }, []);

  async function choose(id: number) {
    if (saving) return;
    setError("");
    setSaving(true);
    const { status, data } = await post<{ certificate: string }>("/api/certificates/current", { id });
    setSaving(false);
    if (status === 200 && data) {
      notify(t("You are studying for {certificate}.", { certificate: data.certificate }));
      onChoose(data.certificate);
    } else setError(t("We could not save your choice. Try again in a moment."));
  }

  return (
    <dialog ref={dialog} className="choose" aria-labelledby="choose-title" onClose={onClose}>
      <h2 id="choose-title">{t("Which certificate do you want?")}</h2>
      <p className="soft">{t("You can change it later.")}</p>
      {!certificates && !error && <p className="choose-wait" role="status"><RunningDuckling />{t("Loading...")}</p>}
      {certificates?.map(({ id, name, description, isReady }) => (
        <button key={id} type="button" className="certificate" disabled={!isReady} aria-pressed={name === current} onClick={() => choose(id)}>
          <strong>{name}</strong>
          <span>{tName(description)}</span>
          {!isReady && <span>{t("Coming later")}</span>}
        </button>
      ))}
      <p className="error" role="alert">{error}</p>
      <button type="button" className="choose-close" onClick={() => dialog.current?.close()}>
        {current ? t("Keep my choice") : t("Choose later")}
      </button>
    </dialog>
  );
}
