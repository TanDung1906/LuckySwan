import { Navigate, Outlet, useOutletContext } from "react-router";
import type { UserContext } from "../shared/user";

/** Learning starts after the first test, or when the learner skips it. The server refuses these pages too. */
export function AfterTest() {
  const context = useOutletContext<UserContext>();
  return context.user.canLearn ? <Outlet context={context} /> : <Navigate to="/" replace />;
}
