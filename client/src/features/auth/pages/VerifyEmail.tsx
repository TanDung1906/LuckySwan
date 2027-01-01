import { Link } from "react-router";
import { CodePage } from "../components/CodePage";
import { t } from "../../../shared/language";

export function VerifyEmail() {
  return (
    <CodePage
      title={t("Check your email")}
      intro={(email) => t("We sent an email to {email}. Enter the 6-digit code from it.", { email })}
      startPage="/login"
      submitTo="/api/auth/verify-email"
      resendTo="/api/auth/resend-code"
      button={t("Confirm email")}
      busyButton={t("Checking your code...")}
      done={t("Your email is confirmed. Welcome!")}
      footer={<>{t("Wrong email?")} <Link className="button small" to="/signup">{t("Create another account")}</Link></>}
    />
  );
}
