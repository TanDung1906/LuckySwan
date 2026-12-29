import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";

/** For sign-in and sign-up. Someone who is already signed in goes to Today. */
export function SignedOutPages() {
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/auth/me").then(
      (response) => response.ok && navigate("/", { replace: true }),
      () => {}, // The server cannot be reached. The form will say so when it is sent.
    );
  }, [navigate]);

  return <Outlet />;
}
