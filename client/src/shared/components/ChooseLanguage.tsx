import { post } from "../api";
import { getLanguage, type Language, setLanguage, t } from "../language";
import { notify } from "../notify";

/** Vietnamese or English. A signed-in learner keeps the choice on every device. */
export function ChooseLanguage({ signedIn = false }: { signedIn?: boolean }) {
  const now = getLanguage();
  async function choose(language: Language) {
    if (language === now) return;
    setLanguage(language);
    if (!signedIn) return;
    const { status } = await post("/api/auth/language", { language });
    if (status === 204) return;
    setLanguage(now);
    notify(t("We could not change the language. Try again."), "error");
  }
  return (
    <div className="languages" role="group" aria-label={t("Language")}>
      <button type="button" lang="vi" aria-pressed={now === "vi"} aria-label="Tiếng Việt" title="Tiếng Việt" onClick={() => choose("vi")}><VietnamFace /><span>VI</span></button>
      <button type="button" lang="en" aria-pressed={now === "en"} aria-label="English" title="English" onClick={() => choose("en")}><BritainFace /><span>EN</span></button>
    </div>
  );
}

function VietnamFace() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#e5393f" />
      <path d="M20 6.5L24 15.4L33.6 16.4L26.4 22.8L28.5 32.3L20 27.4L11.5 32.3L13.6 22.8L6.4 16.4L16 15.4Z" fill="#ffd95e" stroke="#ffd95e" strokeWidth="3" strokeLinejoin="round" />
      <Face />
    </svg>
  );
}

function BritainFace() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <clipPath id="round-flag"><circle cx="20" cy="20" r="19" /></clipPath>
      <g clipPath="url(#round-flag)">
        <path d="M0 0H40V40H0Z" fill="#3f5fb0" />
        <path d="M0 0L40 40M40 0L0 40" stroke="#fff" strokeWidth="8" />
        <path d="M0 0L40 40M40 0L0 40" stroke="#e5393f" strokeWidth="3" />
        <path d="M20 0V40M0 20H40" stroke="#fff" strokeWidth="14" />
        <path d="M20 0V40M0 20H40" stroke="#e5393f" strokeWidth="7.5" />
        <ellipse cx="20" cy="20.5" rx="11" ry="9" fill="#fff" />
      </g>
      <Face />
    </svg>
  );
}

const Face = () => (
  <>
    <circle cx="16" cy="19" r="1.9" fill="#3b1a28" />
    <circle cx="24" cy="19" r="1.9" fill="#3b1a28" />
    <ellipse cx="13.3" cy="22.6" rx="2" ry="1.3" fill="#ff9db0" />
    <ellipse cx="26.7" cy="22.6" rx="2" ry="1.3" fill="#ff9db0" />
    <path d="M17.7 21.8Q20 24.6 22.3 21.8" fill="none" stroke="#3b1a28" strokeWidth="1.5" strokeLinecap="round" />
  </>
);
