import { Link } from "react-router";
import { Field } from "../../../shared/components/Field";
import { useForm } from "../../../shared/use-form";
import { CodePage } from "../components/CodePage";
import { passwordAgain, rules } from "../rules";
import { t } from "../../../shared/language";

const resetRules = { password: rules.password, passwordAgain };

export function ResetPassword() {
  const { values, field, check } = useForm(resetRules);

  return (
    <CodePage
      title={t("Set a new password")}
      intro={(email) => t("If {email} has an account, we sent it a 6-digit code.", { email })}
      startPage="/forgot-password"
      submitTo="/api/auth/reset-password"
      resendTo="/api/auth/forgot-password"
      button={t("Save new password")}
      busyButton={t("Saving...")}
      done={t("Your new password is saved.")}
      checkFields={check}
      fieldValues={{ password: values.password }}
      footer={<>{t("Wrong email?")} <Link className="button small" to="/forgot-password">{t("Enter it again")}</Link></>}
    >
      <Field
        label={t("New password")}
        type="password"
        autoComplete="new-password"
        required
        hint={t("Use at least 8 characters.")}
        {...field("password")}
      />
      <Field label={t("New password again")} type="password" autoComplete="new-password" required {...field("passwordAgain")} />
    </CodePage>
  );
}
