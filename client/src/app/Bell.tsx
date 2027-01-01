import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { post, tellSignedOut } from "../shared/api";
import { showDay, t } from "../shared/language";

/** title and text are only there for a message that an admin wrote. */
type Notice = { id: string; kind: "blank_warning" | "blank_ban" | "message"; day: string; isNew: boolean; until: string | null; title: string | null; text: string | null };

/** What the site tells the learner. A dot shows something new, and opening the list marks it as read. */
export function Bell() {
  const { pathname } = useLocation();
  const [notices, setNotices] = useState<Notice[]>([]);
  const count = notices.filter((notice) => notice.isNew).length;

  // Every page asks again, because a notice can come from what was just done.
  useEffect(() => {
    let isHere = true;
    fetch("/api/notices")
      .then((response) => {
        if (response.status === 401) tellSignedOut();
        return response;
      })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then((data) => { if (isHere) setNotices(data.notices); })
      .catch(() => {}); // the bell is an extra, the page works without it
    return () => { isHere = false; };
  }, [pathname]);

  async function toggle(isOpen: boolean) {
    if (isOpen) {
      if (count) await post("/api/notices/read", {});
    } else setNotices((now) => now.map((notice) => ({ ...notice, isNew: false })));
  }
  return (
    <>
      <button type="button" className="bell" popoverTarget="notices" aria-label={count ? t("Notices, {n} new", { n: count }) : t("Notices")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a6 6 0 0 0-6 6c0 5-2 6.5-2 7.5h16c0-1-2-2.5-2-7.5a6 6 0 0 0-6-6zM9.8 20a2.4 2.4 0 0 0 4.4 0" /></svg>
        {count > 0 && <span aria-hidden="true">{count}</span>}
      </button>
      <div id="notices" popover="auto" role="region" aria-label={t("Notices")} onToggle={(event) => toggle(event.newState === "open")}>
        <h2>{t("Notices")}</h2>
        {notices.length === 0 ? <p className="soft">{t("Nothing new.")}</p> : (
          <ul>
            {notices.map(({ id, kind, day, isNew, until, title, text }) => (
              <li key={id} className={isNew ? "new" : ""}>
                <strong>{title ?? (kind === "blank_ban" ? t("The level test is closed for 3 days") : t("You handed in an empty paper"))}</strong>
                <p>{text ?? (kind === "blank_ban" ? t("This was your second empty paper. You can try again on {date}.", { date: showDay(until!) }) : t("This is a warning. Next time the level test closes for 3 days."))}</p>
                <time className="soft" dateTime={day}>{showDay(day)}</time>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
