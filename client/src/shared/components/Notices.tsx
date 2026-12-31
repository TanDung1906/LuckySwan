import { useSyncExternalStore } from "react";
import { closeNotice, getNotices, onNotices } from "../notify";
import { Cygnet } from "./Cygnet";
import { t } from "../language";

/** The corner where notify() shows its news. It is on the page once, in App. */
export function Notices() {
  const notices = useSyncExternalStore(onNotices, getNotices);
  return (
    <div className="notices" role="status">
      {notices.map(({ id, text, kind }) => (
        <div key={id} className={`notice ${kind}`}>
          <Cygnet />
          <p>{text}</p>
          <button type="button" aria-label={t("Close")} onClick={() => closeNotice(id)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" /></svg></button>
        </div>
      ))}
    </div>
  );
}
