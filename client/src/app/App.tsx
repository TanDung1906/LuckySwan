import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Home } from "../features/home/Home";
import { Landing } from "../features/home/Landing";
import { ForgotPassword } from "../features/auth/pages/ForgotPassword";
import { Login } from "../features/auth/pages/Login";
import { ResetPassword } from "../features/auth/pages/ResetPassword";
import { Signup } from "../features/auth/pages/Signup";
import { VerifyEmail } from "../features/auth/pages/VerifyEmail";
import { Day } from "../features/learn/Day";
import { Learn } from "../features/learn/Learn";
import { Lesson } from "../features/learn/Lesson";
import { ReviewOf } from "../features/learn/ReviewOf";
import { WordsPath } from "../features/learn/WordsPath";
import { WordsTopic } from "../features/learn/WordsTopic";
import { About } from "../features/info/About";
import { Contact } from "../features/info/Contact";
import { Help } from "../features/info/Help";
import { Privacy } from "../features/info/Privacy";
import { Terms } from "../features/info/Terms";
import { Attempt } from "../features/tests/pages/Attempt";
import { LevelCheck } from "../features/tests/pages/LevelCheck";
import { Tests } from "../features/tests/pages/Tests";
import { RunningDuckling } from "../shared/components/Cygnet";
import { t, useLanguage } from "../shared/language";
import { Notices } from "../shared/components/Notices";
import { AfterTest } from "./AfterTest";
import { AppLayout } from "./AppLayout";
import { NotFound } from "./NotFound";
import { PageFade } from "./PageFade";
import { SignedOutPages } from "./SignedOutPages";

const AdminPages = lazy(() => import("./AdminPages"));

export function App() {
  useLanguage();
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
            <Route path="/admin/*" element={<Suspense fallback={<div className="loading" role="status"><RunningDuckling />{t("Loading your page...")}</div>}><AdminPages /></Suspense>} />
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
              <Route element={<AfterTest />}>
                <Route path="/today" element={<Day />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/:lessonId" element={<Lesson />} />
                <Route path="/tests/review" element={<ReviewOf />} />
                <Route path="/words" element={<WordsPath />} />
                <Route path="/words/:number" element={<WordsTopic />} />
              </Route>
              <Route path="/tests" element={<Tests />} />
              <Route path="/tests/level" element={<LevelCheck />} />
              <Route path="/tests/:attemptId" element={<Attempt />} />
              <Route path="/placement-test" element={<Navigate to="/tests" replace />} />
              <Route path="/progress" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        )}
      </PageFade>
      <Notices />
    </BrowserRouter>
  );
}
