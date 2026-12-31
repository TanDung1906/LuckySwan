import { Link } from "react-router";
import { t } from "../shared/language";

export function NotFound() {
  return (
    <main className="wrap not-ready">
      <title>{`${t("Not found")} - LuckySwan`}</title>
      <h1>{t("We do not have this page")}</h1>
      <p className="soft">{t("The link may be old, or the address has a mistake.")}</p>
      <Link className="button main" to="/">{t("Back to Today")}</Link>
    </main>
  );
}
