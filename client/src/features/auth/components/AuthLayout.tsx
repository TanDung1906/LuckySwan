import { type ReactNode, useState } from "react";
import { Logo } from "../../../shared/components/Logo";
import "../auth.css";

type Props = {
  title: string;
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
        <img src={scene} alt="" />
      </div>
      <main className="auth-form">
        <h1>{title}</h1>
        {divider && (
          <>
            <button type="button" onClick={() => setGoogleClicked(true)}>
              Continue with Google
            </button>
            <p className="soft" role="status">
              {googleClicked && "Google sign-in is not ready yet. Please use your email."}
            </p>
            <p className="soft divider">{divider}</p>
          </>
        )}
        {children}
      </main>
    </div>
  );
}
