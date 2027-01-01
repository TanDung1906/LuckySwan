import { Navigate, Route, Routes } from "react-router";
import { LessonQuestions } from "../features/admin/pages/LessonQuestions";
import { Lessons } from "../features/admin/pages/Lessons";
import { Logs } from "../features/admin/pages/Logs";
import { Messages } from "../features/admin/pages/Messages";
import { Notices } from "../features/admin/pages/Notices";
import { Overview } from "../features/admin/pages/Overview";
import { Papers } from "../features/admin/pages/Papers";
import { Questions } from "../features/admin/pages/Questions";
import { Review } from "../features/admin/pages/Review";
import { ToCheck } from "../features/admin/pages/ToCheck";
import { Users } from "../features/admin/pages/Users";
import { Words } from "../features/admin/pages/Words";
import { AdminLayout } from "./AdminLayout";

/** Everything for admins. App.tsx loads this file only under /admin, so learners do not download it. */
export default function AdminPages() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route path="papers" element={<Papers />} />
        <Route path="papers/:testId" element={<Review />} />
        <Route path="to-check" element={<ToCheck />} />
        <Route path="questions" element={<Questions />} />
        <Route path="lessons" element={<Lessons />} />
        <Route path="lessons/:lessonId" element={<LessonQuestions />} />
        <Route path="words" element={<Words />} />
        <Route path="users" element={<Users />} />
        <Route path="notices" element={<Notices />} />
        <Route path="messages" element={<Messages />} />
        <Route path="logs" element={<Logs />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}
