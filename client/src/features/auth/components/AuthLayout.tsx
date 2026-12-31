import { type ReactNode, useState } from "react";
import { Logo } from "../../../shared/components/Logo";
import { ChooseLanguage } from "../../../shared/components/ChooseLanguage";
import { t } from "../../../shared/language";
import "../auth.css";

type Props = {
  title: string;
  /** SVG code from our own assets. It sits in the page, not in an <img>, so auth.css can move the chick. */
  scene: string;
  /** Text under the Google button. Leave it out to hide both. */
  divider?: string;
  children: ReactNode;
};

export function AuthLayout({ title, scene, divider, children }: Props) {
  const [googleClicked, setGoogleClicked] = useState(false);

  return (
    <div className="auth">
      <title>{`${title} - LuckySwan`}</title>
      <div className="auth-scene">
        <Logo />
        <div className="scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
      </div>
      <main className="auth-form">
        <ChooseLanguage />
        <h1>{title}</h1>
        {divider && (
          <>
            <button type="button" onClick={() => setGoogleClicked(true)}>
              {t("Continue with Google")}
            </button>
            <p className="soft" role="status">
              {googleClicked && t("Google sign-in is not ready yet. Please use your email.")}
            </p>
            <p className="soft divider">{divider}</p>
          </>
        )}
        {children}
      </main>
    </div>
  );
}
