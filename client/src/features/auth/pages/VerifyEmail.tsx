import { Link } from "react-router";
import { CodePage } from "../components/CodePage";

export function VerifyEmail() {
  return (
    <CodePage
      title="Check your email"
      startPage="/login"
      submitTo="/api/auth/verify-email"
      resendTo="/api/auth/resend-code"
      button="Confirm email"
      busyButton="Checking your code..."
      done="Your email is confirmed. Welcome!"
      footer={<>Wrong email? <Link to="/signup">Create another account</Link></>}
    />
  );
}
