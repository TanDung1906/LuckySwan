import { Link } from "react-router";
import { Field } from "../../../shared/components/Field";
import { useForm } from "../../../shared/use-form";
import { CodePage } from "../components/CodePage";
import { passwordAgain, rules } from "../rules";

const resetRules = { password: rules.password, passwordAgain };

export function ResetPassword() {
  const { values, field, check } = useForm(resetRules);

  return (
    <CodePage
      title="Set a new password"
      startPage="/forgot-password"
      submitTo="/api/auth/reset-password"
      resendTo="/api/auth/forgot-password"
      button="Save new password"
      busyButton="Saving..."
      done="Your new password is saved."
      checkFields={check}
      fieldValues={{ password: values.password }}
      footer={<>Wrong email? <Link to="/forgot-password">Enter it again</Link></>}
    >
      <Field
        label="New password"
        type="password"
        autoComplete="new-password"
        required
        hint="Use at least 8 characters."
        {...field("password")}
      />
      <Field label="New password again" type="password" autoComplete="new-password" required {...field("passwordAgain")} />
    </CodePage>
  );
}
