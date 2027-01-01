import type { ReactNode } from "react";
import { Cygnet } from "../../../shared/components/Cygnet";

/** Covers the whole exam, so nobody reads the questions behind it. */
export function ExamStop({ title, action, link, onAction, children }: { title: string; action?: string; link?: ReactNode; onAction: () => void; children: ReactNode }) {
  return (
    <div className="exam-stop" role="alertdialog" aria-labelledby="stop-title" aria-describedby="stop-text">
      <div>
        <Cygnet />
        <h1 id="stop-title">{title}</h1>
        <div id="stop-text">{children}</div>
        <div className="stop-buttons">
          {link}
          {action && <button type="button" className="main" autoFocus onClick={onAction}>{action}</button>}
        </div>
      </div>
    </div>
  );
}
