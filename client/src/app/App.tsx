import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "../features/home/Home";
import { Landing } from "../features/home/Landing";
import { ForgotPassword } from "../features/auth/pages/ForgotPassword";
import { Login } from "../features/auth/pages/Login";
import { ResetPassword } from "../features/auth/pages/ResetPassword";
import { Signup } from "../features/auth/pages/Signup";
import { VerifyEmail } from "../features/auth/pages/VerifyEmail";
import { PlacementTest } from "../features/placement-test/PlacementTest";
import { Logs } from "../features/admin/pages/Logs";
import { Messages } from "../features/admin/pages/Messages";
import { Overview } from "../features/admin/pages/Overview";
import { Papers } from "../features/admin/pages/Papers";
import { Questions } from "../features/admin/pages/Questions";
import { Review } from "../features/admin/pages/Review";
import { ToCheck } from "../features/admin/pages/ToCheck";
import { Users } from "../features/admin/pages/Users";
import { Learn } from "../features/learn/Learn";
import { Lesson } from "../features/learn/Lesson";
import { DailyWords } from "../features/learn/DailyWords";
import { About } from "../features/info/About";
import { Contact } from "../features/info/Contact";
import { Help } from "../features/info/Help";
import { Privacy } from "../features/info/Privacy";
import { Terms } from "../features/info/Terms";
import { Attempt } from "../features/tests/pages/Attempt";
import { Tests } from "../features/tests/pages/Tests";
import { Notices } from "../shared/components/Notices";
import { AdminLayout } from "./AdminLayout";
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
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Overview />} />
              <Route path="papers" element={<Papers />} />
              <Route path="papers/:testId" element={<Review />} />
              <Route path="to-check" element={<ToCheck />} />
              <Route path="questions" element={<Questions />} />
              <Route path="users" element={<Users />} />
              <Route path="messages" element={<Messages />} />
              <Route path="logs" element={<Logs />} />
            </Route>
            <Route element={<AppLayout isOpen />}>
              <Route path="/about" element={<About />} />
              <Route path="/help" element={<Help />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Route>
            <Route element={<AppLayout visitorPage={<Landing />} />}>
              <Route path="/" element={<Home />} />
            </Route>
            <Route element={<AppLayout />}>
              <Route path="/placement-test" element={<PlacementTest />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/learn/:lessonId" element={<Lesson />} />
              <Route path="/words" element={<DailyWords />} />
              <Route path="/tests" element={<Tests />} />
              <Route path="/tests/:attemptId" element={<Attempt />} />
              <Route path="*" element={<NotReady />} />
            </Route>
          </Routes>
        )}
      </PageFade>
      <Notices />
    </BrowserRouter>
  );
}
