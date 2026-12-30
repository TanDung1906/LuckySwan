import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "../features/home/Home";
import { ForgotPassword } from "../features/auth/pages/ForgotPassword";
import { Login } from "../features/auth/pages/Login";
import { ResetPassword } from "../features/auth/pages/ResetPassword";
import { Signup } from "../features/auth/pages/Signup";
import { VerifyEmail } from "../features/auth/pages/VerifyEmail";
import { PlacementTest } from "../features/placement-test/PlacementTest";
import { AppLayout } from "./AppLayout";
import { NotReady } from "./NotReady";
import { PageFade } from "./PageFade";
import { SignedOutPages } from "./SignedOutPages";

export function App() {
  return (
    <BrowserRouter>
      <PageFade>
        {(location) => (
          <Routes location={location}>
            <Route element={<SignedOutPages />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>
            <Route path="/verify" element={<VerifyEmail />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/placement-test" element={<PlacementTest />} />
              <Route path="*" element={<NotReady />} />
            </Route>
          </Routes>
        )}
      </PageFade>
    </BrowserRouter>
  );
}
